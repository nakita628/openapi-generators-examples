import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const AccessTokenSchema = Type.Object(
  {
    accountCreated: Type.Optional(
      Type.Boolean({
        description:
          "When a `UserAccount` token is issued during a single-sign-on flow\na user may have been automatically registered if they didn't\nhave an account already. If this occurs then `accountCreated`\nwill be `true`.\n",
      }),
    ),
    expirationDate: Type.String({
      format: 'date-time',
      description: 'The timestamp this token expires.',
    }),
    refreshable: Type.Boolean({
      description: 'True if this token can be refreshed, false if not.',
    }),
    type: Type.Union([Type.Literal('UserAccount'), Type.Literal('UserProfile')], {
      description: 'The type of the token.',
    }),
    value: Type.String({ description: 'The token value used for authenticated requests.' }),
  },
  { ref: 'AccessToken', additionalProperties: false },
)

export type AccessToken = Static<typeof AccessTokenSchema>

export const AddressSchema = Type.Object(
  {
    addressLine1: Type.Optional(
      Type.String({ description: 'The first line of the street address.' }),
    ),
    addressLine2: Type.Optional(
      Type.String({ description: 'The second line of the street address.' }),
    ),
    city: Type.Optional(Type.String({ description: 'The city name.' })),
    country: Type.Optional(Type.String({ description: 'The country name or code.' })),
    postcode: Type.Optional(Type.String({ description: 'The postal or zip code.' })),
    state: Type.Optional(Type.String({ description: 'The state name or abbreviation.' })),
  },
  { ref: 'Address', additionalProperties: false },
)

export type Address = Static<typeof AddressSchema>

export const ExclusionRuleSchema = Type.Object(
  {
    description: Type.Optional(Type.String()),
    device: Type.Optional(
      Type.String({ description: 'The device type that the exclusion rules apply to.' }),
    ),
    excludeAirplay: Type.Optional(
      Type.Boolean({ description: 'Prevent airplay from an apple device.' }),
    ),
    excludeChromecast: Type.Optional(Type.Boolean({ description: 'Prevent chromecasting.' })),
    excludeDelivery: Type.Optional(
      Type.Union([
        Type.Literal('Stream'),
        Type.Literal('Download'),
        Type.Literal('StreamOrDownload'),
        Type.Literal('ProgressiveDownload'),
        Type.Literal('None'),
      ]),
    ),
    excludeMinResolution: Type.Optional(
      Type.Union([
        Type.Literal('SD'),
        Type.Literal('HD-720'),
        Type.Literal('HD-1080'),
        Type.Literal('HD-4K'),
        Type.Literal('External'),
        Type.Literal('Unknown'),
      ]),
    ),
  },
  {
    ref: 'ExclusionRule',
    additionalProperties: false,
    description: 'Defines playback exclusion rules for an Offer or Entitlement.',
  },
)

export type ExclusionRule = Static<typeof ExclusionRuleSchema>

export const OfferRightsSchema = Type.Object(
  {
    deliveryType: Type.Union([
      Type.Literal('Stream'),
      Type.Literal('Download'),
      Type.Literal('StreamOrDownload'),
      Type.Literal('ProgressiveDownload'),
      Type.Literal('None'),
    ]),
    exclusionRules: Type.Optional(
      Type.Array(ExclusionRuleSchema, { description: 'Any specific playback exclusion rules.' }),
    ),
    maxDownloads: Type.Optional(
      Type.Integer({ description: 'The maximum number of allowed downloads.' }),
    ),
    maxPlays: Type.Optional(Type.Integer({ description: 'The maximum number of allowed plays.' })),
    ownership: Type.Union([
      Type.Literal('Subscription'),
      Type.Literal('Free'),
      Type.Literal('Rent'),
      Type.Literal('Own'),
      Type.Literal('None'),
    ]),
    playPeriod: Type.Optional(
      Type.Integer({
        description:
          'The length of time in minutes which the rental will last once played for the first time.',
      }),
    ),
    rentalPeriod: Type.Optional(
      Type.Integer({
        description: 'The length of time in minutes which the rental will last once purchased.',
      }),
    ),
    resolution: Type.Union([
      Type.Literal('SD'),
      Type.Literal('HD-720'),
      Type.Literal('HD-1080'),
      Type.Literal('HD-4K'),
      Type.Literal('External'),
      Type.Literal('Unknown'),
    ]),
    scopes: Type.Array(Type.String()),
  },
  { ref: 'OfferRights', description: 'The base type for both Offer and Entitlement.' },
)

export type OfferRights = Static<typeof OfferRightsSchema>

export const ClassificationSummarySchema = Type.Object(
  {
    code: Type.String({ description: 'The unique code for a classification.' }),
    name: Type.String({ description: 'The name of the classification for display.' }),
  },
  { ref: 'ClassificationSummary' },
)

export type ClassificationSummary = Static<typeof ClassificationSummarySchema>

export const EntitlementSchema = Type.Intersect(
  [
    OfferRightsSchema,
    Type.Object({
      activationDate: Type.Optional(
        Type.String({
          format: 'date-time',
          description:
            'The date of activation. If no date is defined the entitlement has not be activated.',
        }),
      ),
      classification: Type.Optional(ClassificationSummarySchema),
      creationDate: Type.Optional(
        Type.String({ format: 'date-time', description: 'The date the entitlement was created.' }),
      ),
      expirationDate: Type.Optional(
        Type.String({ format: 'date-time', description: 'The date the entitlement expires.' }),
      ),
      itemId: Type.Optional(
        Type.String({ description: 'The id of the item this entitlement is for.' }),
      ),
      itemType: Type.Optional(
        Type.Union(
          [
            Type.Literal('movie'),
            Type.Literal('show'),
            Type.Literal('season'),
            Type.Literal('episode'),
            Type.Literal('program'),
            Type.Literal('link'),
            Type.Literal('trailer'),
            Type.Literal('channel'),
            Type.Literal('customAsset'),
          ],
          { description: 'The type of item this entitlement is for.' },
        ),
      ),
      mediaDuration: Type.Optional(
        Type.Integer({ description: 'The duration of the entitled media.' }),
      ),
      planId: Type.Optional(
        Type.String({ description: 'The id of the plan this entitlement is for.' }),
      ),
      playCount: Type.Optional(
        Type.Integer({ description: 'How many times the media has been played.' }),
      ),
      remainingDownloads: Type.Optional(
        Type.Integer({ description: 'How many more downloads of this media are available.' }),
      ),
    }),
  ],
  { ref: 'Entitlement' },
)

export type Entitlement = Static<typeof EntitlementSchema>

export const ProfileSummarySchema = Type.Object(
  {
    color: Type.Optional(Type.String({ description: 'Hex color value assigned to the profile.' })),
    heroAutoplay: Type.Optional(
      Type.Boolean({ description: 'Gets the Hero row clip auto playback enabled' }),
    ),
    heroWithAudio: Type.Optional(
      Type.Boolean({ description: 'Gets the Hero row clip auto playback audio enabled' }),
    ),
    id: Type.String({ description: 'The id of the profile.' }),
    isActive: Type.Boolean({
      description:
        'Whether the profile is active or not.\n\n**DEPRECATED** - Always true. Inactive profiles are no longer returned.\n',
    }),
    languageCode: Type.Optional(
      Type.String({
        description:
          'The code of the preferred language for the profile.\nMust be a valid ISO language code e.g. "en-US" and must match the code of\none of the languages specified in the app config.\nSee https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes\n',
      }),
    ),
    marketingEnabled: Type.Boolean({
      description:
        'Whether the profile has opted in or out of marketing material.\n\n**DEPRECATED** - Marketing material is no longer tied to profiles, only account. See `Account.marketingEnabled`.\n',
    }),
    maxRatingContentFilter: Type.Optional(ClassificationSummarySchema),
    minRatingPlaybackGuard: Type.Optional(ClassificationSummarySchema),
    name: Type.String({ description: 'The unique name of the profile.' }),
    pinEnabled: Type.Boolean({ description: 'Whether a pin is required to enter the profile.' }),
    purchaseEnabled: Type.Boolean({
      description: 'Whether the profile can make purchases with the account payment options.',
    }),
    segments: Type.Array(Type.String(), {
      description: 'The segments a profile has been placed under',
    }),
  },
  { ref: 'ProfileSummary' },
)

export type ProfileSummary = Static<typeof ProfileSummarySchema>

export const SubscriptionSchema = Type.Object(
  {
    code: Type.String({ description: 'The unique subscription code.' }),
    endDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The end date of a subscription.\n\nAfter this date the subscription will become expired. If this is a recurring\nsubscription which has not been cancelled then the account holder will be\nautomatically charged and a new subscription will be activated.\n\nSome subscriptions may not have an end date, in which case this\nproperty will not exist.\n',
      }),
    ),
    id: Type.Optional(Type.String({ description: 'Unique identifier for the subscription.' })),
    isTrialPeriod: Type.Boolean({
      description: 'True if a subscription is in its trial period, false if not.',
    }),
    planId: Type.String({ description: 'The plan a subscription belongs to.' }),
    startDate: Type.String({
      format: 'date-time',
      description: 'The start date of a subscription.',
    }),
    status: Type.Union(
      [
        Type.Literal('Active'),
        Type.Literal('Cancelled'),
        Type.Literal('Lapsed'),
        Type.Literal('Expired'),
        Type.Literal('None'),
      ],
      { description: 'The status of a subscription.' },
    ),
  },
  { ref: 'Subscription', additionalProperties: false },
)

export type Subscription = Static<typeof SubscriptionSchema>

export const AccountSchema = Type.Object(
  {
    address: Type.Optional(AddressSchema),
    defaultPaymentInstrumentId: Type.Optional(
      Type.String({
        description:
          'The id of the payment instrument to use by default for account transactions.\n\n **DEPRECATED** The property `defaultPaymentMethodId` is now preferred.\n',
      }),
    ),
    defaultPaymentMethodId: Type.Optional(
      Type.String({
        description: 'The id of the payment method to use by default for account transactions.',
      }),
    ),
    emailVerified: Type.Optional(
      Type.Boolean({
        description:
          'Whether the email address has been verified.\n\nUsers who receive an emailed verification url click the link to verify their email address.\n',
      }),
    ),
    entitlements: Type.Optional(
      Type.Array(EntitlementSchema, {
        description: 'The list of entitlements to playback specific items.',
      }),
    ),
    firstName: Type.Optional(Type.String({ description: 'The first name of the account holder.' })),
    id: Type.String({ description: 'The id of the account.' }),
    isFirstTimeSubscriber: Type.Optional(
      Type.Boolean({ description: 'Whether the account has the very first subscription.' }),
    ),
    lastName: Type.Optional(Type.String({ description: 'The last name of the account holder.' })),
    marketingEnabled: Type.Boolean({
      description: 'Whether the account has opted in or out of marketing material.',
    }),
    minRatingPlaybackGuard: Type.Optional(
      Type.String({
        description:
          'The classification rating defining the minimum rating level a user should be\nforced to enter the account pin code for playback. Anything at this rating\nlevel or above will require the pin for playback.\n\ne.g. AUOFLC-MA15+\n\nIf you want to disable this guard pass an empty string or `null`.\n',
      }),
    ),
    pinEnabled: Type.Boolean({
      description: 'When an account level pin is defined this will be true.',
    }),
    primaryProfileId: Type.String({ description: 'The id of the primary profile.' }),
    profiles: Type.Array(ProfileSummarySchema, {
      description: 'The list of profiles under this account.',
    }),
    segments: Type.Optional(
      Type.Array(Type.String(), { description: 'The segments an account has been placed under' }),
    ),
    subscriptionCode: Type.String({
      description:
        'The active subscription code for an account.\n\nThe value of this should be passed to any endpoints accepting a `sub` query parameter.\n',
    }),
    subscriptions: Type.Optional(
      Type.Array(SubscriptionSchema, {
        description: 'The list of subscriptions, if any, the account has signed up to.',
      }),
    ),
    trackingEnabled: Type.Boolean({
      description: 'Whether usage tracking is associated with the account or anonymous.',
    }),
    usedFreeTrial: Type.Optional(
      Type.Boolean({
        description: 'Whether the account has used up their free trial period of a plan.',
      }),
    ),
    email: Type.Unknown(),
  },
  { ref: 'Account' },
)

export type Account = Static<typeof AccountSchema>

export const DeviceRegistrationWindowSchema = Type.Object(
  {
    endDate: Type.String({
      format: 'date-time',
      description:
        'The end date of the current period.\n\nThis is based on the value of `startDate` plus the number of days defined by  `periodDays`.\n',
    }),
    limit: Type.Integer({
      description: 'The maximum de/registrations that can be made in a period.',
    }),
    periodDays: Type.Integer({
      description: 'The number of days a de/registration period runs for.',
    }),
    remaining: Type.Integer({
      description: 'The remaining de/registrations that can be made in the current period.',
    }),
    startDate: Type.String({
      format: 'date-time',
      description:
        'The start date of the current period.\n\nThis is based on the earliest device de/registrations in the past N days, where\nN is defined by `periodDays`.\n\nIf no device has been de/registered then start date will be from the current date.\n',
    }),
  },
  { ref: 'DeviceRegistrationWindow', additionalProperties: false },
)

export type DeviceRegistrationWindow = Static<typeof DeviceRegistrationWindowSchema>

export const DeviceSchema = Type.Object(
  {
    id: Type.String({ description: 'The unique identifier for this device e.g. serial number.' }),
    name: Type.String({ description: 'The human recognisable name for this device.' }),
    registrationDate: Type.String({
      format: 'date-time',
      description: 'The date this device was registered.',
    }),
    type: Type.String({ description: 'The device type e.g. web_browser.' }),
  },
  { ref: 'Device', additionalProperties: false },
)

export type Device = Static<typeof DeviceSchema>

export const AccountDevicesSchema = Type.Object(
  {
    deregistrationWindow: Type.Optional(DeviceRegistrationWindowSchema),
    devices: Type.Array(DeviceSchema, { description: 'The array of registered playack devices.' }),
    maxRegistered: Type.Integer({
      description:
        'The maximum number of playback devices that can be registered\nunder an account at a single time.\n\nIf there is no maximum defined this value will be `-1`.\n',
    }),
    registrationWindow: Type.Optional(DeviceRegistrationWindowSchema),
  },
  { ref: 'AccountDevices', additionalProperties: false },
)

export type AccountDevices = Static<typeof AccountDevicesSchema>

export const AccountNonceSchema = Type.Object(
  { value: Type.String({ description: 'The nonce value.' }) },
  { ref: 'AccountNonce', additionalProperties: false },
)

export type AccountNonce = Static<typeof AccountNonceSchema>

export const AccountTokenByCodeRequestSchema = Type.Object(
  {
    code: Type.String({ description: 'The generated device authorization code.' }),
    id: Type.String({ description: 'The unique identifier for the device e.g. serial number.' }),
    scopes: Type.Array(
      Type.Union([
        Type.Literal('Catalog'),
        Type.Literal('Commerce'),
        Type.Literal('Settings'),
        Type.Literal('Playback'),
      ]),
      { description: 'The scope(s) of the token(s) required.' },
    ),
  },
  { ref: 'AccountTokenByCodeRequest', additionalProperties: false },
)

export type AccountTokenByCodeRequest = Static<typeof AccountTokenByCodeRequestSchema>

export const AccountTokenRequestSchema = Type.Object(
  {
    cookieType: Type.Optional(
      Type.Union([Type.Literal('Session'), Type.Literal('Persistent')], {
        description:
          "If you specify a cookie type then a content filter cookie will be returned\nalong with the token(s). This is only intended for web based clients which\nneed to pass the cookies to a server to render a page based on the user's\ncontent filters e.g subscription code.\n\nIf type `Session` the cookie will be session based.\nIf type `Persistent` the cookie will have a medium term lifespan.\nIf undefined no cookies will be set.\n",
      }),
    ),
    email: Type.String({ description: 'The email associated with the account.' }),
    password: Type.String({ description: 'The password associated with the account.' }),
    scopes: Type.Array(
      Type.Union([
        Type.Literal('Catalog'),
        Type.Literal('Commerce'),
        Type.Literal('Settings'),
        Type.Literal('Playback'),
      ]),
      {
        description:
          'The scope(s) of the tokens required.\nFor each scope listed an Account and Profile token of that scope will be returned\n',
      },
    ),
  },
  {
    ref: 'AccountTokenRequest',
    additionalProperties: false,
    examples: [{ email: '', password: '', scopes: ['Catalog'] }],
  },
)

export type AccountTokenRequest = Static<typeof AccountTokenRequestSchema>

export const AccountUpdateRequestSchema = Type.Object(
  {
    address: Type.Optional(AddressSchema),
    defaultPaymentInstrumentId: Type.Optional(
      Type.String({
        description:
          'The id of the payment instrument to use by default for account transactions.\n\n**DEPRECATED** The property `defaultPaymentMethodId` is now preferred.\n',
      }),
    ),
    defaultPaymentMethodId: Type.Optional(
      Type.String({
        description: 'The id of the payment method to use by default for account transactions.',
      }),
    ),
    firstName: Type.Optional(Type.String({ description: 'The first name of the account holder.' })),
    lastName: Type.Optional(Type.String({ description: 'The last name of the account holder.' })),
    minRatingPlaybackGuard: Type.Optional(
      Type.String({
        description:
          'The classification rating defining the minimum rating level a user should be\nforced to enter the account pin code for playback. Anything at this rating\nlevel or above will require the pin for playback.\n\ne.g. AUOFLC-MA15+\n\nIf you want to disable this guard pass an empty string or `null`.\n',
      }),
    ),
    segments: Type.Optional(
      Type.Array(Type.String(), { description: 'The segments an account should be placed under' }),
    ),
    trackingEnabled: Type.Optional(
      Type.Boolean({
        description: 'Whether usage tracking is associated with an account or anonymous.',
      }),
    ),
  },
  { ref: 'AccountUpdateRequest', additionalProperties: false },
)

export type AccountUpdateRequest = Static<typeof AccountUpdateRequestSchema>

export const AddPaymentMethodRequestSchema = Type.Object(
  {
    makeDefault: Type.Optional(
      Type.Boolean({
        description:
          'Whether this payment method should become the account default when \nmaking purchases.\n\nNote that if this is the first payment method of type Card being added to an\naccount then it will become the default whether this property is true or false.\n',
      }),
    ),
    token: Type.String({
      description:
        'The payment provider token representing a payment method, obtained by\nsubmitting payment method details to your third party provider.\n',
    }),
    type: Type.Literal('Card', { description: 'The type of payment method.' }),
  },
  { ref: 'AddPaymentMethodRequest', additionalProperties: false },
)

export type AddPaymentMethodRequest = Static<typeof AddPaymentMethodRequestSchema>

export const ClassificationSchema = Type.Intersect(
  [
    ClassificationSummarySchema,
    Type.Object({
      advisoryText: Type.Optional(Type.String({ description: 'Parental advisort text.' })),
      images: Type.Record(Type.String(), Type.String({ format: 'uri' })),
      level: Type.Integer({
        description:
          'The level of this classification when compared with its siblings.\nA higher level means a greater restriction.\nEach classification in a system should have a unique level.\n',
      }),
      system: Type.String({ description: 'The parent system code of the classification.' }),
    }),
  ],
  { ref: 'Classification' },
)

export type Classification = Static<typeof ClassificationSchema>

export const ThemeColorSchema = Type.Object(
  {
    name: Type.String({ description: 'The name of the theme color.' }),
    opacity: Type.Optional(
      Type.Number({
        minimum: 0,
        maximum: 1,
        description:
          'The opacity of the theme color from 0 to 1.\n\nWhen omitted, no opacity level is to be applied to the color, or in other words we\nassume the color has an opacity of 1\n',
      }),
    ),
    value: Type.String({ description: 'The hex value of the theme color.' }),
  },
  { ref: 'ThemeColor', additionalProperties: false },
)

export type ThemeColor = Static<typeof ThemeColorSchema>

export const ThemeSchema = Type.Object(
  {
    colors: Type.Array(ThemeColorSchema, {
      description: 'The list of colors defined for the theme.',
    }),
    type: Type.Union([Type.Literal('Background'), Type.Literal('Text'), Type.Literal('Custom')], {
      description: 'The type of theme.',
    }),
  },
  { ref: 'Theme', additionalProperties: false },
)

export type Theme = Static<typeof ThemeSchema>

export const AppConfigDisplaySchema = Type.Object(
  { themes: Type.Array(ThemeSchema, { description: 'An array of globally configured themes.' }) },
  { ref: 'AppConfigDisplay', additionalProperties: false },
)

export type AppConfigDisplay = Static<typeof AppConfigDisplaySchema>

export const AppConfigGeneralSchema = Type.Object(
  {
    currencyCode: Type.Optional(Type.String({ description: 'The currency code to target.' })),
    customFields: Type.Optional(Type.Any({ description: 'A map of custom configuration fields.' })),
    defaultTimeZone: Type.Optional(
      Type.String({ description: 'The default time zone of the site. e.g. "Etc/GMT"' }),
    ),
    facebookAppId: Type.Optional(
      Type.String({ description: 'The Facebook application id associated with an environment.' }),
    ),
    gaToken: Type.Optional(
      Type.String({ description: 'A Google Analytics token to track applicaton user events.' }),
    ),
    itemImageTypes: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'A map of default item image types where the key is the item types.',
      }),
    ),
    mandatorySignIn: Type.Optional(
      Type.Boolean({ description: 'Whether to require sign in for customers to access content.' }),
    ),
    maxUserRating: Type.Optional(
      Type.Integer({ description: 'The maximum value allowed for user ratings.' }),
    ),
    stripeKey: Type.Optional(
      Type.String({ description: 'The public Stripe key to use for payment transactions.' }),
    ),
    websiteUrl: Type.Optional(
      Type.String({ format: 'uri', description: 'The url of the primary website.' }),
    ),
  },
  { ref: 'AppConfigGeneral', additionalProperties: false },
)

export type AppConfigGeneral = Static<typeof AppConfigGeneralSchema>

export const LanguageSchema = Type.Object(
  {
    code: Type.String({
      description:
        'The ISO language code of the language e.g. "en-US".\nSee https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes\n',
    }),
    label: Type.String({ description: 'Display label for the language.' }),
    title: Type.String({ description: 'Display title for the language.' }),
  },
  { ref: 'Language', additionalProperties: false },
)

export type Language = Static<typeof LanguageSchema>

export const AppConfigI18nSchema = Type.Object(
  { languages: Type.Array(LanguageSchema, { description: 'An array of available languages.' }) },
  { ref: 'AppConfigI18n', additionalProperties: false },
)

export type AppConfigI18n = Static<typeof AppConfigI18nSchema>

export const AppConfigLinearSchema = Type.Object(
  {
    scheduleCacheMaxAgeMinutes: Type.Optional(
      Type.Integer({ description: 'The maximum minutes of schedule cache time.' }),
    ),
    viewingWindowDaysAfter: Type.Optional(
      Type.Integer({ description: 'Number of available upcoming day schedules.' }),
    ),
    viewingWindowDaysBefore: Type.Optional(
      Type.Integer({ description: 'Number of available day schedules in the past.' }),
    ),
  },
  { ref: 'AppConfigLinear', additionalProperties: false },
)

export type AppConfigLinear = Static<typeof AppConfigLinearSchema>

export const OfferSchema = Type.Intersect(
  [
    OfferRightsSchema,
    Type.Object({
      availability: Type.Union([Type.Literal('Available'), Type.Literal('ComingSoon')]),
      customFields: Type.Optional(
        Type.Any({ description: 'A map of custom fields defined by a curator for an offer.' }),
      ),
      endDate: Type.Optional(Type.String({ format: 'date-time' })),
      id: Type.Optional(Type.String()),
      name: Type.Optional(Type.String()),
      price: Type.Number(),
      startDate: Type.Optional(Type.String({ format: 'date-time' })),
      subscriptionCode: Type.Optional(
        Type.String({
          description: 'The code of the subscription this offer is offered under, if any.',
        }),
      ),
    }),
  ],
  { ref: 'Offer' },
)

export type Offer = Static<typeof OfferSchema>

export const ItemSummarySchema = Type.Object(
  {
    advisoryText: Type.Optional(
      Type.String({ description: 'Advisory text about this item, related to the classification' }),
    ),
    availableEpisodeCount: Type.Optional(
      Type.Integer({
        description: 'The number of available episodes in the season, if the item is a season.',
      }),
    ),
    availableSeasonCount: Type.Optional(
      Type.Integer({
        description: 'The number of available seasons in the show, if the item is a show.',
      }),
    ),
    averageUserRating: Type.Optional(
      Type.Number({
        minimum: 0,
        description:
          'The average user rating.\nWhen based on user ratings from our system this will be out of 10.\n',
      }),
    ),
    badge: Type.Optional(Type.String({ description: 'The badge this item has.' })),
    channelShortCode: Type.Optional(
      Type.String({ description: 'The channel short code, if the item is a channel.' }),
    ),
    classification: Type.Optional(ClassificationSummarySchema),
    contextualTitle: Type.Optional(
      Type.String({
        description:
          'A contextually relative title to display after a parent title.\nMostly applicable to Season, Episode and Trailer.\n',
      }),
    ),
    customFields: Type.Optional(
      Type.Any({ description: 'A map of custom fields defined by a curator for an item.' }),
    ),
    customId: Type.Optional(
      Type.String({
        description:
          'A custom identifier for this item.\nFor example the id for this item under a different content system.\n',
      }),
    ),
    duration: Type.Optional(
      Type.Integer({ minimum: 0, description: 'The duration of the media in seconds.' }),
    ),
    episodeCount: Type.Optional(
      Type.Integer({
        description: 'The number of episodes in the season, if the item is a season.',
      }),
    ),
    episodeName: Type.Optional(Type.String({ description: 'The full name of an episode.' })),
    episodeNumber: Type.Optional(
      Type.Integer({ description: 'The number of an episode, if the item is an episode.' }),
    ),
    genres: Type.Optional(
      Type.Array(Type.String(), { description: 'The array of genres this item belongs to.' }),
    ),
    hasClosedCaptions: Type.Optional(
      Type.Boolean({ description: 'Whether closed captioning is available.' }),
    ),
    id: Type.String({ description: 'Unique identifier for an Item' }),
    images: Type.Optional(Type.Record(Type.String(), Type.String({ format: 'uri' }))),
    offers: Type.Optional(
      Type.Array(OfferSchema, { description: 'The array of available offers for this item.' }),
    ),
    path: Type.String({
      description:
        'The path to the detail page of this item. Can be used to load the item detail page via the /page endpoint.',
    }),
    releaseYear: Type.Optional(Type.Integer({ description: 'The year this item was released' })),
    scopes: Type.Optional(Type.Array(Type.String(), { description: 'The scopes for this item' })),
    seasonId: Type.Optional(
      Type.String({
        description:
          'The identifier of the season this item belongs to, if the item is an episode.',
      }),
    ),
    seasonNumber: Type.Optional(
      Type.Integer({ description: 'The number of a season, if the item is a season.' }),
    ),
    shortDescription: Type.Optional(
      Type.String({ description: 'A truncated description of the item' }),
    ),
    showId: Type.Optional(
      Type.String({
        description:
          'The identifier of the show this item belongs to, if the item is a season or episode.',
      }),
    ),
    showTitle: Type.Optional(Type.String()),
    subtype: Type.Optional(
      Type.String({
        description:
          'Subtype of the item. Mainly used to identify different types when `type`\nis `customAsset`\n',
      }),
    ),
    tagline: Type.Optional(Type.String({ description: 'The tagline of the item' })),
    themes: Type.Optional(
      Type.Array(ThemeSchema, { description: 'Gets themes associated with the item' }),
    ),
    title: Type.String({ description: 'The display title of the item.' }),
    type: Type.Union(
      [
        Type.Literal('movie'),
        Type.Literal('show'),
        Type.Literal('season'),
        Type.Literal('episode'),
        Type.Literal('program'),
        Type.Literal('link'),
        Type.Literal('trailer'),
        Type.Literal('channel'),
        Type.Literal('customAsset'),
      ],
      { description: 'The type of item' },
    ),
    watchPath: Type.Optional(
      Type.String({
        description:
          'The path to watch this item, if the item is a watchable type, e.g. a `movie`, `program` and `episode`.',
      }),
    ),
  },
  { ref: 'ItemSummary' },
)

export type ItemSummary = Static<typeof ItemSummarySchema>

export const ContinueWatchingListDataExpansionSchema = Type.Object(
  {
    episode: Type.Optional(ItemSummarySchema),
    season: Type.Optional(ItemSummarySchema),
    show: Type.Optional(ItemSummarySchema),
  },
  { ref: 'ContinueWatchingListDataExpansion', additionalProperties: false },
)

export type ContinueWatchingListDataExpansion = Static<
  typeof ContinueWatchingListDataExpansionSchema
>

export const ContinueWatchingListDataSchema = Type.Object(
  {
    itemInclusions: Type.Optional(
      Type.Record(Type.String(), ContinueWatchingListDataExpansionSchema, {
        description:
          'Object where keys are itemIds for the items in the list and values are objects\ncontaining additional items (either episode/season/show) that were requested\nin the "include" query option.\n\nFor example if you request the ContinueWatching list with "season" items in\nthe list, you can specify `include=episode` and then the specific next episode\nwill be returned in this object.\n',
      }),
    ),
  },
  {
    ref: 'ContinueWatchingListData',
    additionalProperties: false,
    description: 'List data for ContinueWatching List',
  },
)

export type ContinueWatchingListData = Static<typeof ContinueWatchingListDataSchema>

export const ListDataSchema = Type.Object(
  { ContinueWatching: Type.Optional(ContinueWatchingListDataSchema) },
  {
    ref: 'ListData',
    additionalProperties: false,
    description:
      'Extra data to accompany ItemList content. The (single) key in the object is\nthe list name and the data changes depending on the list\n',
  },
)

export type ListData = Static<typeof ListDataSchema>

export const PaginationAuthSchema = Type.Object(
  {
    scope: Type.Union(
      [Type.Literal('Catalog'), Type.Literal('Commerce'), Type.Literal('Settings')],
      { description: 'The token scope required.' },
    ),
    type: Type.Union([Type.Literal('UserAccount'), Type.Literal('UserProfile')], {
      description: 'The token type required to load the list.',
    }),
  },
  { ref: 'PaginationAuth' },
)

export type PaginationAuth = Static<typeof PaginationAuthSchema>

export const PaginationOptionsSchema = Type.Object(
  {
    completed: Type.Optional(
      Type.Boolean({
        description:
          "Items filtered by whether they've been fully watched or not.\n\nOnly available on the `/account/profile/watched/list` endpoint currently.\n",
      }),
    ),
    itemType: Type.Optional(
      Type.Union(
        [
          Type.Literal('movie'),
          Type.Literal('show'),
          Type.Literal('season'),
          Type.Literal('episode'),
          Type.Literal('program'),
          Type.Literal('link'),
          Type.Literal('trailer'),
          Type.Literal('channel'),
          Type.Literal('customAsset'),
        ],
        { description: 'Specific item type filter.' },
      ),
    ),
    maxRating: Type.Optional(
      Type.String({
        description: "The maximum rating (inclusive) of items returned, e.g. 'AUOFLC-PG'.",
      }),
    ),
    order: Type.Optional(
      Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
        description: 'The applied sort order if any.',
      }),
    ),
    orderBy: Type.Optional(
      Type.Union([Type.Literal('a-z'), Type.Literal('release-year'), Type.Literal('date-added')], {
        description: 'The applied sort ordering property if any.',
      }),
    ),
    pageSize: Type.Optional(
      Type.Integer({ description: 'The number of items to return in a list page.' }),
    ),
  },
  { ref: 'PaginationOptions', additionalProperties: false },
)

export type PaginationOptions = Static<typeof PaginationOptionsSchema>

export const PaginationSchema = Type.Object(
  {
    authorization: Type.Optional(PaginationAuthSchema),
    next: Type.Optional(
      Type.String({ description: 'Path to load next page of data, or null if not available' }),
    ),
    options: Type.Optional(PaginationOptionsSchema),
    page: Type.Integer({
      minimum: 0,
      description:
        'The current page number.\n\nA value of 0 indicates that the fist page has not yet been loaded. This is\nuseful when wanting to return the paging metadata to indicate how to\nload in the first page.\n',
    }),
    previous: Type.Optional(
      Type.String({ description: 'Path to load previous page of data, or null if not available.' }),
    ),
    size: Type.Optional(
      Type.Integer({
        minimum: -1,
        description:
          'The current page size.\n\nA value of -1 indicates that the size has not yet been determined. This may\narise when embedding secure list pagination info in a page which must be cached\nby a CDN. For example a Bookmarks list.\n',
      }),
    ),
    total: Type.Integer({
      minimum: -1,
      description:
        'The total number of pages available given the current page size.\n\nA value of -1 indicates that the total has not yet been determined. This may\narise when embedding secure list pagination info in a page which must be cached\nby a CDN. For example a Bookmarks list.\n',
    }),
  },
  { ref: 'Pagination', additionalProperties: false },
)

export type Pagination = Static<typeof PaginationSchema>

export const ItemListSchema = Type.Object(
  {
    customFields: Type.Optional(
      Type.Any({ description: 'A map of custom fields defined by a curator for a list.' }),
    ),
    description: Type.Optional(Type.String({ description: 'A full description of this list.' })),
    id: Type.String({ description: 'The id of this list' }),
    images: Type.Optional(Type.Record(Type.String(), Type.String({ format: 'uri' }))),
    itemTypes: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('movie'),
          Type.Literal('show'),
          Type.Literal('season'),
          Type.Literal('episode'),
          Type.Literal('program'),
          Type.Literal('link'),
          Type.Literal('trailer'),
          Type.Literal('channel'),
          Type.Literal('customAsset'),
        ]),
        { description: 'The types of items in the list' },
      ),
    ),
    items: Type.Array(ItemSummarySchema, { description: 'A list of items' }),
    listData: Type.Optional(ListDataSchema),
    paging: PaginationSchema,
    parameter: Type.Optional(
      Type.String({
        description:
          'If this list is parameterized, then this contains the parameter of the list in the format `name:value`.\nFor example the Movies Genre list will take a parameter `genre` with a given value. e.g. `genre:action` or `genre:drama`.',
      }),
    ),
    path: Type.String({ description: 'The path of this list' }),
    shortDescription: Type.Optional(
      Type.String({ description: 'A short description of this list.' }),
    ),
    size: Type.Integer({ description: 'The total size of the list' }),
    tagline: Type.Optional(Type.String({ description: 'The tagline of the item.' })),
    themes: Type.Optional(Type.Array(ThemeSchema)),
    title: Type.Optional(Type.String({ description: 'The title of this list' })),
  },
  { ref: 'ItemList', additionalProperties: false, description: 'A pageable list of items.' },
)

export type ItemList = Static<typeof ItemListSchema>

export const NavContentSchema = Type.Object(
  {
    imageType: Type.Optional(
      Type.String({
        description:
          'The image type to target when rendering items of the list.\n\ne.g wallpaper, poster, hero3x1, logo.\n',
      }),
    ),
    list: Type.Optional(ItemListSchema),
    title: Type.Optional(
      Type.String({ description: 'The title of the embedded navigation content.' }),
    ),
  },
  { ref: 'NavContent' },
)

export type NavContent = Static<typeof NavContentSchema>

export const NavEntrySchema = Type.Cyclic(
  {
    NavEntrySchema: Type.Object(
      {
        children: Type.Optional(
          Type.Array(Type.Ref('NavEntrySchema'), { description: 'Child nav entries.' }),
        ),
        content: Type.Optional(NavContentSchema),
        customFields: Type.Optional(
          Type.Any({ description: 'A map of custom fields defined by a curator for a nav entry.' }),
        ),
        depth: Type.Integer({
          minimum: 0,
          description: 'The depth of the NavEntry (top level is 0)',
        }),
        featured: Type.Optional(
          Type.Boolean({
            description:
              'True if this is a featured menu item.\n\nFeatured menu items may have a more prominent presentation than others in the navigation.\n',
          }),
        ),
        icon: Type.Optional(Type.String({ description: 'The icon for this nav entry.' })),
        label: Type.Optional(Type.String({ description: 'The text label for this nav entry.' })),
        path: Type.Optional(
          Type.String({
            description:
              "The path this nav entry links to.\nMay be undefined if the nav entry is not clickable e.g. a nav heading.\nIf the value begins with `http` then it's an external url.\n",
          }),
        ),
      },
      { additionalProperties: false },
    ),
  },
  'NavEntrySchema',
  { ref: 'NavEntry' },
)

export type NavEntry = Static<typeof NavEntrySchema>

export const NavigationSchema = Type.Object(
  {
    account: Type.Optional(NavEntrySchema),
    copyright: Type.Optional(Type.String({ description: 'Copyright information.' })),
    customFields: Type.Optional(
      Type.Any({ description: 'A map of custom fields defined by a curator for navigation.' }),
    ),
    footer: Type.Optional(NavEntrySchema),
    header: Type.Array(NavEntrySchema, { description: 'The header navigation.' }),
    mobile: Type.Optional(NavEntrySchema),
  },
  { ref: 'Navigation', additionalProperties: false },
)

export type Navigation = Static<typeof NavigationSchema>

export const AppConfigPlaybackSchema = Type.Object(
  {
    chainPlayCountdown: Type.Integer({
      description:
        'The number of seconds before autoplay of next video.\n\nIf set to 0 there will be no autoplay.\n',
    }),
    chainPlaySqueezeback: Type.Integer({
      description:
        'The number of seconds before the end of playback when the current video\nshould be minimized and user options are presented within the video player.\n\nIf set to 0 there will be no squeezeback.\n',
    }),
    chainPlayTimeout: Type.Integer({
      description:
        'The number of minutes of user inactivity before autoplay is paused.\n\nIf set to 0 there will be no autoplay timeout.\n',
    }),
    heartbeatFrequency: Type.Integer({
      description: 'How often a heartbeat should be renewed during playback.',
    }),
    viewEventPoints: Type.Array(Type.Number({ minimum: 0, maximum: 1 }), {
      description:
        'An array of percentage points in which to fire off plabyack view events.\nFor example a value of 0.5 would indicate that an event should be\nfired when the user is half way through the video.\nOften known as quartiles when four equaly spread event points.\n',
    }),
  },
  { ref: 'AppConfigPlayback', additionalProperties: false },
)

export type AppConfigPlayback = Static<typeof AppConfigPlaybackSchema>

export const PageSummarySchema = Type.Object(
  {
    id: Type.String({ description: 'Unique identifier for the page.' }),
    isStatic: Type.Boolean({
      description:
        "True if this page is static and doesn't have any dynamic content to load.\n\nStatic pages don't need to go back to the page endpoint to load page content\ninstead the page summary loaded with the sitemap should be enough to determine\nthe page template type and render based on this.\n",
    }),
    isSystemPage: Type.Boolean({
      description:
        "True if this page is a system page type.\n\n**DEPRECATED** This property doesn't have any real use in client applications\nanymore so shouldn't be used. It especially shouldn't be used to determine if\na page is static or not. Use the `isStatic` property instead.\n",
    }),
    key: Type.Optional(Type.String({ description: 'Key used to lookup a known page.' })),
    path: Type.String({ description: 'Unique path for the page.' }),
    template: Type.String({
      description: 'Identifier for of the page template to render this page.',
    }),
    title: Type.String({ description: 'Title of the page.' }),
  },
  { ref: 'PageSummary' },
)

export type PageSummary = Static<typeof PageSummarySchema>

export const PlanSchema = Type.Object(
  {
    alias: Type.String({ description: 'An alias for a plan.' }),
    benefits: Type.Array(Type.String(), {
      description: 'The list of benefits to display for a plan.',
    }),
    billingPeriodFrequency: Type.Integer({
      description:
        'Given the `billingPeriodType` this is how frequently it will run. e.g. every 2 weeks.',
    }),
    billingPeriodType: Type.Union(
      [
        Type.Literal('day'),
        Type.Literal('week'),
        Type.Literal('month'),
        Type.Literal('year'),
        Type.Literal('none'),
      ],
      { description: 'The type of billing period used.' },
    ),
    currency: Type.String({ description: 'The currency a plan is offered in.' }),
    customFields: Type.Optional(
      Type.Any({ description: 'A map of custom fields defined by a curator for a plan.' }),
    ),
    hasTrialPeriod: Type.Boolean({
      description: 'True if a plan has a trial period, false if not.',
    }),
    id: Type.String({ description: 'The identifier of a plan.' }),
    isActive: Type.Boolean({ description: 'True if a plan is active, false if its retired.' }),
    isFeatured: Type.Boolean({
      description: 'True if a plan should be highlighted as featured, false if not.',
    }),
    isPrivate: Type.Boolean({
      description:
        'True if a plan should not be presented in the primary plan options, false if not.',
    }),
    price: Type.Optional(
      Type.Number({ description: 'The price of a plan. If a free plan then undefined.' }),
    ),
    revenueType: Type.Union([Type.Literal('TVOD'), Type.Literal('SVOD')], {
      description: 'The revenue type a plan targets.',
    }),
    subscriptionCode: Type.String({ description: 'The subscription code a plan targets.' }),
    tagline: Type.String({ description: 'The short tagline for a plan.' }),
    termsAndConditions: Type.String({ description: 'The terms and conditions for a plan.' }),
    title: Type.String({ description: 'The title of a plan.' }),
    trialPeriodDays: Type.Integer({
      description:
        'How many days a trial period runs for a plan. Only valid if `hasTrialPeriod` is true.',
    }),
    type: Type.Union([Type.Literal('Free'), Type.Literal('Subscription')], {
      description: 'The type of plan.',
    }),
  },
  { ref: 'Plan', additionalProperties: false },
)

export type Plan = Static<typeof PlanSchema>

export const AppConfigSubscriptionSchema = Type.Object(
  {
    plans: Type.Optional(
      Type.Array(PlanSchema, {
        description: 'The available public plans a user can subscribe to.',
      }),
    ),
  },
  { ref: 'AppConfigSubscription', additionalProperties: false },
)

export type AppConfigSubscription = Static<typeof AppConfigSubscriptionSchema>

export const AppConfigSchema = Type.Object(
  {
    classification: Type.Optional(
      Type.Record(Type.String(), ClassificationSchema, {
        description: 'The map of classification ratings.',
      }),
    ),
    display: Type.Optional(AppConfigDisplaySchema),
    general: Type.Optional(AppConfigGeneralSchema),
    i18n: Type.Optional(AppConfigI18nSchema),
    linear: Type.Optional(AppConfigLinearSchema),
    navigation: Type.Optional(NavigationSchema),
    playback: Type.Optional(AppConfigPlaybackSchema),
    sitemap: Type.Optional(Type.Array(PageSummarySchema)),
    subscription: Type.Optional(AppConfigSubscriptionSchema),
  },
  { ref: 'AppConfig', additionalProperties: false },
)

export type AppConfig = Static<typeof AppConfigSchema>

export const BookmarkSchema = Type.Object(
  {
    creationDate: Type.String({
      format: 'date-time',
      description: 'The date the bookmark was created.',
    }),
    itemId: Type.String({ description: 'The id of the item bookmarked.' }),
  },
  { ref: 'Bookmark', additionalProperties: false },
)

export type Bookmark = Static<typeof BookmarkSchema>

export const BtPlanListItemSchema = Type.Object(
  {
    amount: Type.Optional(
      Type.Number({ description: 'The price of a plan. If a free plan then undefined.' }),
    ),
    ctaText: Type.String({ description: 'The textual description.' }),
    currency: Type.String({ description: 'The currency a plan is offered in.' }),
    description: Type.String({ description: 'The textual description.' }),
    ees07PlanDescription: Type.Optional(Type.String()),
    ees07PlanTitle: Type.Optional(Type.String()),
    ees07Title: Type.Optional(Type.String()),
    headerText: Type.String({ description: 'The textual description.' }),
    heroText: Type.String({ description: 'The textual description.' }),
    id: Type.String({ description: 'The identifier of a plan.' }),
    interval: Type.Optional(
      Type.Union(
        [
          Type.Literal('day'),
          Type.Literal('week'),
          Type.Literal('month'),
          Type.Literal('year'),
          Type.Literal('none'),
        ],
        { description: 'The type of billing period used.' },
      ),
    ),
    intervalCount: Type.Optional(
      Type.Integer({
        description: 'Given the `interval` this is how frequently it will run. e.g. every 2 weeks.',
      }),
    ),
    longText: Type.String({ description: 'The textual description.' }),
    nickname: Type.String({ description: 'The title of a plan.' }),
    noThanksText: Type.Optional(Type.String()),
    product: Type.String({ description: 'The product of a plan.' }),
    switchingText: Type.Optional(Type.String()),
    termsAndConditionsItunes: Type.Optional(Type.String()),
    termsAndConditionsStripe: Type.Optional(Type.String()),
    trialPeriodDays: Type.Integer({
      description:
        'How many days a trial period runs for a plan. Only valid if `hasTrialPeriod` is true.',
    }),
  },
  { ref: 'BtPlanListItem', additionalProperties: false },
)

export type BtPlanListItem = Static<typeof BtPlanListItemSchema>

export const BtPlansSchema = Type.Object(
  { plans: Type.Array(BtPlanListItemSchema, { description: 'The list of available plans.' }) },
  { ref: 'BtPlans', additionalProperties: false },
)

export type BtPlans = Static<typeof BtPlansSchema>

export const BtValidateTokenResponseSchema = Type.Object({}, { ref: 'BtValidateTokenResponse' })

export type BtValidateTokenResponse = Static<typeof BtValidateTokenResponseSchema>

export const ChangePasswordRequestSchema = Type.Object(
  {
    password: Type.String({ description: 'The new password for the account.' }),
    profileToken: Type.String({ description: 'The ITV profile token.' }),
  },
  { ref: 'ChangePasswordRequest', additionalProperties: false },
)

export type ChangePasswordRequest = Static<typeof ChangePasswordRequestSchema>

export const ChangePinRequestSchema = Type.Object(
  { pin: Type.String({ description: 'The new pin to set.' }) },
  { ref: 'ChangePinRequest', additionalProperties: false },
)

export type ChangePinRequest = Static<typeof ChangePinRequestSchema>

export const PersonSchema = Type.Object(
  {
    name: Type.String({ description: 'The name of the person.' }),
    path: Type.String({ description: 'The path to the person' }),
  },
  { ref: 'Person' },
)

export type Person = Static<typeof PersonSchema>

export const CreditSchema = Type.Intersect(
  [
    PersonSchema,
    Type.Object({
      character: Type.Optional(Type.String({ description: 'The name of the character.' })),
      role: Type.Union(
        [
          Type.Literal('actor'),
          Type.Literal('associateproducer'),
          Type.Literal('coactor'),
          Type.Literal('director'),
          Type.Literal('executiveproducer'),
          Type.Literal('filminglocation'),
          Type.Literal('guest'),
          Type.Literal('narrator'),
          Type.Literal('other'),
          Type.Literal('presenter'),
          Type.Literal('producer'),
          Type.Literal('productmanager'),
          Type.Literal('thememusicby'),
          Type.Literal('voice'),
          Type.Literal('writer'),
        ],
        { description: 'The type of role the credit performed, e.g. actor.' },
      ),
    }),
  ],
  { ref: 'Credit' },
)

export type Credit = Static<typeof CreditSchema>

export const DeviceAuthorizationCodeSchema = Type.Object(
  { code: Type.String({ description: 'The generated device authorization code.' }) },
  { ref: 'DeviceAuthorizationCode', additionalProperties: false },
)

export type DeviceAuthorizationCode = Static<typeof DeviceAuthorizationCodeSchema>

export const DeviceRegistrationRequestSchema = Type.Object(
  {
    id: Type.String({ description: 'The unique identifier for this device e.g. serial number.' }),
    name: Type.String({ description: 'A human recognisable name for this device.' }),
    type: Type.String({ description: 'The device type e.g. web_browser.' }),
  },
  { ref: 'DeviceRegistrationRequest', additionalProperties: false },
)

export type DeviceRegistrationRequest = Static<typeof DeviceRegistrationRequestSchema>

export const EeBtEligibilitySchema = Type.Object(
  {
    eligible: Type.Boolean({ description: 'Whether or not user is eligible' }),
    plan: Type.Optional(Type.String({ description: 'The identifier of a plan.' })),
    source: Type.Optional(Type.String({ description: 'Stripe etc.' })),
  },
  { ref: 'EeBtEligibility', additionalProperties: false },
)

export type EeBtEligibility = Static<typeof EeBtEligibilitySchema>

export const EeCreatePinRequestSchema = Type.Object(
  {
    accessToken: Type.String({
      description: 'EE API authorization Token received from GET /ee/token/create.',
    }),
    msisdn: Type.String({ description: 'The msisdn.' }),
    trackingHeader: Type.Optional(Type.String({ description: 'trackingHeader' })),
  },
  {
    ref: 'EeCreatePinRequest',
    additionalProperties: false,
    examples: [
      {
        accessToken: 'wxg0fG4GQjBQVjAT0AhKxSkrxFbs',
        msisdn: '447931234567',
        trackingHeader: '1234E682-2C74-46A4-B8B3-5BBD3B3E165D',
      },
    ],
  },
)

export type EeCreatePinRequest = Static<typeof EeCreatePinRequestSchema>

export const EeCreatePinResponseSchema = Type.Object(
  {
    pinReference: Type.String({ description: 'The pinReference.' }),
    trackingHeader: Type.String({ description: 'trackingHeader' }),
  },
  { ref: 'EeCreatePinResponse', additionalProperties: false },
)

export type EeCreatePinResponse = Static<typeof EeCreatePinResponseSchema>

export const EeCreateTokenResponseSchema = Type.Object(
  {
    accessToken: Type.Optional(
      Type.String({ description: 'The authentication token for later use to call EE endpoints.' }),
    ),
    expiresIn: Type.Optional(Type.Number()),
    tokenType: Type.Optional(Type.String()),
    token: Type.Unknown(),
  },
  { ref: 'EeCreateTokenResponse', additionalProperties: false },
)

export type EeCreateTokenResponse = Static<typeof EeCreateTokenResponseSchema>

export const EeIdentityRequestSchema = Type.Object(
  {
    accessToken: Type.String({
      description: 'EE API authorization Token received from GET /ee/token/create.',
    }),
    sessionId: Type.String({ description: 'The sessionId returned in the ee/session response.' }),
  },
  {
    ref: 'EeIdentityRequest',
    additionalProperties: false,
    examples: [
      {
        accessToken: 'wxg0fG4GQjBQVjAT0AhKxSkrxFbs',
        sessionId: '7897E682-2C74-46A4-B8B3-5BBD3B3E165D',
      },
    ],
  },
)

export type EeIdentityRequest = Static<typeof EeIdentityRequestSchema>

export const EeIdentityResponseSchema = Type.Object(
  {
    brand: Type.Optional(Type.String({ description: 'The operator brand.' })),
    brandCode: Type.Optional(Type.String({ description: 'The brand code.' })),
    msisdn: Type.String({ description: 'The msisdn.' }),
    trackingHeader: Type.String({ description: 'trackingHeader' }),
  },
  { ref: 'EeIdentityResponse', additionalProperties: false },
)

export type EeIdentityResponse = Static<typeof EeIdentityResponseSchema>

export const EeOfferItemSchema = Type.Object(
  { name: Type.String({ description: 'The identifier of an offer.' }) },
  { ref: 'EeOfferItem', additionalProperties: false },
)

export type EeOfferItem = Static<typeof EeOfferItemSchema>

export const EeOffersRequestSchema = Type.Object(
  {
    accessToken: Type.String({
      description: 'EE API authorization Token received from GET /ee/token/create.',
    }),
    msisdn: Type.String({ description: 'The msisdn.' }),
    trackingHeader: Type.Optional(Type.String({ description: 'trackingHeader.' })),
  },
  {
    ref: 'EeOffersRequest',
    additionalProperties: false,
    examples: [
      {
        accessToken: 'wxg0fG4GQjBQVjAT0AhKxSkrxFbs',
        msisdn: '447931234567',
        trackingHeader: '1234E682-2C74-46A4-B8B3-5BBD3B3E165D',
      },
    ],
  },
)

export type EeOffersRequest = Static<typeof EeOffersRequestSchema>

export const EeOffersResponseSchema = Type.Object(
  {
    eligibleOffers: Type.Array(EeOfferItemSchema, { description: 'The list of eligible offers.' }),
  },
  { ref: 'EeOffersResponse', additionalProperties: false },
)

export type EeOffersResponse = Static<typeof EeOffersResponseSchema>

export const EePlanListItemSchema = Type.Object(
  {
    amount: Type.Optional(
      Type.Number({ description: 'The price of a plan. If a free plan then undefined.' }),
    ),
    ctaText: Type.String({ description: 'The textual description.' }),
    currency: Type.String({ description: 'The currency a plan is offered in.' }),
    description: Type.String({ description: 'The textual description.' }),
    headerText: Type.String({ description: 'The textual description.' }),
    heroText: Type.String({ description: 'The textual description.' }),
    id: Type.String({ description: 'The identifier of a plan.' }),
    interval: Type.Optional(
      Type.Union(
        [
          Type.Literal('day'),
          Type.Literal('week'),
          Type.Literal('month'),
          Type.Literal('year'),
          Type.Literal('none'),
        ],
        { description: 'The type of billing period used.' },
      ),
    ),
    intervalCount: Type.Optional(
      Type.Integer({
        description: 'Given the `interval` this is how frequently it will run. e.g. every 2 weeks.',
      }),
    ),
    longText: Type.String({ description: 'The textual description.' }),
    nickname: Type.String({ description: 'The title of a plan.' }),
    product: Type.String({ description: 'The product of a plan.' }),
    trialPeriodDays: Type.Integer({
      description:
        'How many days a trial period runs for a plan. Only valid if `hasTrialPeriod` is true.',
    }),
  },
  { ref: 'EePlanListItem', additionalProperties: false },
)

export type EePlanListItem = Static<typeof EePlanListItemSchema>

export const EePlansSchema = Type.Object(
  { plans: Type.Array(EePlanListItemSchema, { description: 'The list of available plans.' }) },
  { ref: 'EePlans', additionalProperties: false },
)

export type EePlans = Static<typeof EePlansSchema>

export const EeSessionIdRequestSchema = Type.Object(
  {
    accessToken: Type.String({
      description: 'EE API authorization Token received from GET /ee/token/create.',
    }),
    clientIP: Type.String({ description: 'The IP address of the requesting device.' }),
  },
  {
    ref: 'EeSessionIdRequest',
    additionalProperties: false,
    examples: [{ accessToken: 'xxxDDxBoHnNG1qYWutsRqE0dHxxx', clientIP: '123.456.789' }],
  },
)

export type EeSessionIdRequest = Static<typeof EeSessionIdRequestSchema>

export const EeSessionIdResponseSchema = Type.Object(
  { sessionId: Type.String({ description: 'The assigned SessionId.' }) },
  { ref: 'EeSessionIdResponse', additionalProperties: false },
)

export type EeSessionIdResponse = Static<typeof EeSessionIdResponseSchema>

export const EeValidatePinRequestSchema = Type.Object(
  {
    accessToken: Type.String({
      description: 'EE API authorization Token received from GET /ee/token/create.',
    }),
    pin: Type.String({ description: 'The pin entered by a user. 6 digits' }),
    pinReference: Type.String({ description: 'The pinReference.' }),
    trackingHeader: Type.Optional(
      Type.String({
        description:
          'Tracking header to be able to search logs for a specific user requests. If not provided it will be generated. FE should store it for later user.',
      }),
    ),
  },
  {
    ref: 'EeValidatePinRequest',
    additionalProperties: false,
    examples: [
      {
        accessToken: 'wxg0fG4GQjBQVjAT0AhKxSkrxFbs',
        pin: '123456',
        pinReference: '9897222307534',
        trackingHeader: '1234E682-2C74-46A4-B8B3-5BBD3B3E165D',
      },
    ],
  },
)

export type EeValidatePinRequest = Static<typeof EeValidatePinRequestSchema>

export const EeValidatePinResponseSchema = Type.Object(
  {
    pinValid: Type.Optional(Type.String({ description: 'The validation status.' })),
    trackingHeader: Type.String({ description: 'trackingHeader' }),
    validationStatus: Type.Unknown(),
  },
  { ref: 'EeValidatePinResponse', additionalProperties: false },
)

export type EeValidatePinResponse = Static<typeof EeValidatePinResponseSchema>

export const ItemClipFileSchema = Type.Object(
  {
    channels: Type.Optional(Type.Integer({ description: 'The number of audio channels.' })),
    deliveryType: Type.Union(
      [Type.Literal('Stream'), Type.Literal('Progressive'), Type.Literal('Download')],
      { description: 'The way in which the media file is delivered.' },
    ),
    drm: Type.String({
      description: "The type of drm used to encrypt the media. 'None' if unencrypted.",
    }),
    format: Type.String({ description: 'The format the media was encoded in.' }),
    height: Type.Integer({ description: 'The height of the video media.' }),
    language: Type.String({ description: "The language code for the media, e.g. 'en'." }),
    name: Type.String({ description: 'The name of the media file.' }),
    resolution: Type.Union(
      [
        Type.Literal('SD'),
        Type.Literal('HD-720'),
        Type.Literal('HD-1080'),
        Type.Literal('HD-4K'),
        Type.Literal('External'),
        Type.Literal('Unknown'),
      ],
      { description: 'The resolution of the video media.' },
    ),
    url: Type.String({ format: 'uri', description: 'The url to access the media file.' }),
    width: Type.Integer({ description: 'The width of the video media.' }),
  },
  { ref: 'ItemClipFile' },
)

export type ItemClipFile = Static<typeof ItemClipFileSchema>

export const ItemClipFilesSchema = Type.Object(
  {
    clips: Type.Array(ItemClipFileSchema, { description: 'Array of item clip file.' }),
    id: Type.String({ description: 'Unique identifier for an Item' }),
  },
  { ref: 'ItemClipFiles' },
)

export type ItemClipFiles = Static<typeof ItemClipFilesSchema>

export const ItemClipFilesListSchema = Type.Object(
  { items: Type.Array(ItemClipFilesSchema, { description: 'A list of items' }) },
  {
    ref: 'ItemClipFilesList',
    additionalProperties: false,
    description: 'A list of items with its clip files.',
  },
)

export type ItemClipFilesList = Static<typeof ItemClipFilesListSchema>

export const ItemCustomMetadataSchema = Type.Object(
  {
    name: Type.String({ description: 'The name of the custom metadata.' }),
    value: Type.String({ description: 'The value of the custom metadata.' }),
  },
  { ref: 'ItemCustomMetadata', description: 'Custom metadata associated with an item.' },
)

export type ItemCustomMetadata = Static<typeof ItemCustomMetadataSchema>

export const ItemDetailSchema = Type.Cyclic(
  {
    ItemDetailSchema: Type.Intersect([
      ItemSummarySchema,
      Type.Object({
        copyright: Type.Optional(
          Type.String({ description: 'Copyright information about this item' }),
        ),
        credits: Type.Optional(
          Type.Array(CreditSchema, { description: 'A list of credits associated with this item.' }),
        ),
        customMetadata: Type.Optional(
          Type.Array(ItemCustomMetadataSchema, {
            description:
              'An ordered list of custom name-value-pair item metadata.\n\nUsually displayed on an item detail page.\n',
          }),
        ),
        description: Type.Optional(Type.String({ description: 'The description of this item.' })),
        distributor: Type.Optional(Type.String({ description: 'The distributor of this item.' })),
        episodes: Type.Optional(ItemListSchema),
        eventDate: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'The optional date of an event.\nSpecific to a Program item type.\n',
          }),
        ),
        genrePaths: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'An array of genre paths mapping to the values within the `genres` array from ItemSummary.\n',
          }),
        ),
        location: Type.Optional(
          Type.String({
            description:
              'The optional location (e.g. city) of an event.\nSpecific to a Program item type.\n',
          }),
        ),
        season: Type.Optional(Type.Ref('ItemDetailSchema')),
        seasons: Type.Optional(ItemListSchema),
        show: Type.Optional(Type.Ref('ItemDetailSchema')),
        totalUserRatings: Type.Optional(
          Type.Integer({
            minimum: 0,
            description: 'The total number of users who have rated this item.',
          }),
        ),
        trailers: Type.Optional(
          Type.Array(ItemSummarySchema, {
            description: 'A list of trailers associated with this item.',
          }),
        ),
        venue: Type.Optional(
          Type.String({
            description: 'The optional venue of an event.\nSpecific to a Program item type.\n',
          }),
        ),
      }),
    ]),
  },
  'ItemDetailSchema',
  { ref: 'ItemDetail' },
)

export type ItemDetail = Static<typeof ItemDetailSchema>

export const ItemDownloadableSchema = Type.Object(
  {
    downloadable: Type.Boolean({ description: 'is the item downloadable?' }),
    id: Type.String({ description: 'Unique identifier for an Item' }),
  },
  { ref: 'ItemDownloadable' },
)

export type ItemDownloadable = Static<typeof ItemDownloadableSchema>

export const ItemDownloadableListSchema = Type.Object(
  { items: Type.Array(ItemDownloadableSchema, { description: 'A list of items' }) },
  {
    ref: 'ItemDownloadableList',
    additionalProperties: false,
    description: 'A list of items downloadable data.',
  },
)

export type ItemDownloadableList = Static<typeof ItemDownloadableListSchema>

export const ItemDownloadableRequestSchema = Type.Object(
  { ids: Type.String({ description: 'Comma-separated list of AXIS item ids.' }) },
  {
    ref: 'ItemDownloadableRequest',
    additionalProperties: false,
    examples: [{ ids: '1234,2345,3456' }],
  },
)

export type ItemDownloadableRequest = Static<typeof ItemDownloadableRequestSchema>

export const ItemPurchaseSchema = Type.Object(
  {
    id: Type.String({ description: 'The identifier of the purchased item.' }),
    ownership: Type.Union(
      [
        Type.Literal('Subscription'),
        Type.Literal('Free'),
        Type.Literal('Rent'),
        Type.Literal('Own'),
        Type.Literal('None'),
      ],
      { description: 'The ownership of the purchased item.' },
    ),
    resolution: Type.Union(
      [
        Type.Literal('SD'),
        Type.Literal('HD-720'),
        Type.Literal('HD-1080'),
        Type.Literal('HD-4K'),
        Type.Literal('External'),
        Type.Literal('Unknown'),
      ],
      { description: 'The resolution of the purchased item.' },
    ),
    title: Type.String({ description: 'The title of the purchased item.' }),
    type: Type.Union(
      [
        Type.Literal('movie'),
        Type.Literal('show'),
        Type.Literal('season'),
        Type.Literal('episode'),
        Type.Literal('program'),
        Type.Literal('link'),
        Type.Literal('trailer'),
        Type.Literal('channel'),
        Type.Literal('customAsset'),
      ],
      { description: 'The type of item purchased.' },
    ),
  },
  { ref: 'ItemPurchase', additionalProperties: false },
)

export type ItemPurchase = Static<typeof ItemPurchaseSchema>

export const ItemScheduleSchema = Type.Object(
  {
    blackout: Type.Optional(
      Type.Boolean({
        description:
          'True if this schedule represents time when the channel is completely off air.',
      }),
    ),
    channelId: Type.String({ description: 'The id of the channel item this schedule belongs to.' }),
    endDate: Type.String({
      format: 'date-time',
      description: 'The date and time this schedule ends.',
    }),
    featured: Type.Optional(
      Type.Boolean({ description: 'True if this is a featured item schedule.' }),
    ),
    id: Type.String(),
    live: Type.Optional(Type.Boolean({ description: 'True if this is a live event.' })),
    repeat: Type.Optional(
      Type.Boolean({ description: 'True if this has been aired previously on the same channel.' }),
    ),
    startDate: Type.String({
      format: 'date-time',
      description: 'The date and time this schedule starts.',
    }),
  },
  { ref: 'ItemSchedule' },
)

export type ItemSchedule = Static<typeof ItemScheduleSchema>

export const ItemScheduleListSchema = Type.Object(
  {
    channelId: Type.String({ description: 'The id of the channel the schedules belong to.' }),
    endDate: Type.String({
      format: 'date-time',
      description: 'The date and time this list of schedules ends.',
    }),
    schedules: Type.Array(ItemScheduleSchema, { description: 'The list of item schedules.' }),
    startDate: Type.String({
      format: 'date-time',
      description: 'The date and time this list of schedules starts.',
    }),
  },
  { ref: 'ItemScheduleList', additionalProperties: false },
)

export type ItemScheduleList = Static<typeof ItemScheduleListSchema>

export const ItvAssignBtTokenRequestSchema = Type.Object(
  {
    profileToken: Type.String({ description: 'The ITV profile token' }),
    token: Type.String({ description: 'The validated userToken.' }),
  },
  { ref: 'ItvAssignBtTokenRequest', additionalProperties: false },
)

export type ItvAssignBtTokenRequest = Static<typeof ItvAssignBtTokenRequestSchema>

export const ItvAssignMsisdnRequestSchema = Type.Object(
  {
    eeProductId: Type.String({ description: 'Product id from /ee/offers' }),
    msisdn: Type.String({ description: 'The validated msisdn.' }),
    profileToken: Type.String({ description: 'The ITV profile token' }),
    trackingHeader: Type.String({ description: 'trackingHeader' }),
  },
  { ref: 'ItvAssignMsisdnRequest', additionalProperties: false },
)

export type ItvAssignMsisdnRequest = Static<typeof ItvAssignMsisdnRequestSchema>

export const ItvBillingHistoryRecordSchema = Type.Object(
  {
    card: Type.Object({}, { description: 'The card info.' }),
    charge: Type.Object({}, { description: 'The amount charged.' }),
    invoice: Type.Object({}, { description: 'The object with invoice details.' }),
    subscription: Type.Object({}, { description: 'The object with subscription payment details.' }),
  },
  { ref: 'ItvBillingHistoryRecord', additionalProperties: false },
)

export type ItvBillingHistoryRecord = Static<typeof ItvBillingHistoryRecordSchema>

export const ItvBillingHistorySchema = Type.Object(
  {
    payment_history: Type.Array(ItvBillingHistoryRecordSchema, {
      description: 'The array of objects with subscription payment details.',
    }),
  },
  { ref: 'ItvBillingHistory', additionalProperties: false },
)

export type ItvBillingHistory = Static<typeof ItvBillingHistorySchema>

export const ItvBillingHistoryRequestSchema = Type.Object(
  { profileToken: Type.String({ description: 'The ITV profile token.' }) },
  { ref: 'ItvBillingHistoryRequest', additionalProperties: false },
)

export type ItvBillingHistoryRequest = Static<typeof ItvBillingHistoryRequestSchema>

export const ItvCancelSubscriptionRequestSchema = Type.Object(
  { profileToken: Type.String({ description: 'The ITV profile token.' }) },
  { ref: 'ItvCancelSubscriptionRequest', additionalProperties: false },
)

export type ItvCancelSubscriptionRequest = Static<typeof ItvCancelSubscriptionRequestSchema>

export const ItvCardDetailsSchema = Type.Object(
  {
    card_type: Type.String({ description: 'The payment card type (Visa/Mastercard/etc).' }),
    exp_month: Type.Integer({ description: 'Expiry date month.' }),
    exp_year: Type.Integer({ description: 'Expiry date year.' }),
    last4: Type.String({ description: 'The last 4 digit of card number.' }),
  },
  { ref: 'ItvCardDetails', additionalProperties: false },
)

export type ItvCardDetails = Static<typeof ItvCardDetailsSchema>

export const ItvChangeCardDetailsRequestSchema = Type.Object(
  {
    cardToken: Type.String({ description: 'The credit card token.' }),
    profileToken: Type.String({ description: 'The ITV profile token.' }),
  },
  { ref: 'ItvChangeCardDetailsRequest', additionalProperties: false },
)

export type ItvChangeCardDetailsRequest = Static<typeof ItvChangeCardDetailsRequestSchema>

export const ItvChangeEmailRequestSchema = Type.Object(
  {
    email: Type.String({ description: 'New email address for account/profile.' }),
    profileToken: Type.String({ description: 'The ITV profile token.' }),
  },
  { ref: 'ItvChangeEmailRequest', additionalProperties: false },
)

export type ItvChangeEmailRequest = Static<typeof ItvChangeEmailRequestSchema>

export const ItvChangeMarketingRequestSchema = Type.Object(
  {
    emailOptIn: Type.Boolean({ description: 'Updated marketing preferences for account/profile.' }),
    profileToken: Type.String({ description: 'The ITV profile token.' }),
  },
  { ref: 'ItvChangeMarketingRequest', additionalProperties: false },
)

export type ItvChangeMarketingRequest = Static<typeof ItvChangeMarketingRequestSchema>

export const ItvCurrentSubscriptionSchema = Type.Object(
  {
    cancelAtPeriodEnd: Type.Boolean({ description: 'The cancellation period end flag.' }),
    collectionMethod: Type.String({ description: 'The description of payment collection method.' }),
    created: Type.Integer({ description: 'The creation timestamp.' }),
    currentPeriodEnd: Type.Integer({ description: 'The end of period timestamp.' }),
    currentPeriodStart: Type.Integer({ description: 'The start of period timestamp.' }),
    plan: Type.Object({}, { description: 'The plan used during subsribing.' }),
    status: Type.String({ description: 'The status of subscription.' }),
  },
  { ref: 'ItvCurrentSubscription', additionalProperties: false },
)

export type ItvCurrentSubscription = Static<typeof ItvCurrentSubscriptionSchema>

export const ItvDeleteAccountRequestSchema = Type.Object(
  { profileToken: Type.String({ description: 'The ITV profile token.' }) },
  { ref: 'ItvDeleteAccountRequest', additionalProperties: false },
)

export type ItvDeleteAccountRequest = Static<typeof ItvDeleteAccountRequestSchema>

export const ItvEntitlementSchema = Type.Object(
  {
    card_type: Type.Optional(
      Type.String({ format: 'date-time', description: 'Start of subscription.' }),
    ),
    expiry: Type.String({ format: 'date-time', description: 'Expiry of subscription.' }),
    plan: Type.Object({}, { description: 'Purchased plan data.' }),
    source: Type.String({ description: 'Source platform of purchase.' }),
    subscriptionId: Type.String({ description: 'Id of subscription.' }),
    start: Type.Unknown(),
  },
  { ref: 'ItvEntitlement', additionalProperties: false },
)

export type ItvEntitlement = Static<typeof ItvEntitlementSchema>

export const ItvEntitlementCancelationSchema = Type.Object(
  {
    cancelled_at: Type.String({ format: 'date-time', description: 'Cancelation datetime.' }),
    itvId: Type.String({ description: 'Itv internal id.' }),
    source: Type.String({ description: 'Source platform of cancelation.' }),
    subscriptionId: Type.String({ description: 'Id of subscription.' }),
  },
  { ref: 'ItvEntitlementCancelation', additionalProperties: false },
)

export type ItvEntitlementCancelation = Static<typeof ItvEntitlementCancelationSchema>

export const ItvEntitlementCurrentSchema = Type.Object(
  { source: Type.String({ description: 'one of “itunes”, “stripe”, “amazon”, “google”' }) },
  { ref: 'ItvEntitlementCurrent', additionalProperties: false },
)

export type ItvEntitlementCurrent = Static<typeof ItvEntitlementCurrentSchema>

export const ItvEntitlementPlanSchema = Type.Object(
  {
    cost: Type.Integer({ description: 'Source platform of purchase.' }),
    interval: Type.Union(
      [
        Type.Literal('day'),
        Type.Literal('week'),
        Type.Literal('month'),
        Type.Literal('year'),
        Type.Literal('none'),
      ],
      { description: 'The type of billing period used.' },
    ),
    trialLength: Type.Integer({
      description: 'Given the `interval` this is how frequently it will run. e.g. every 2 weeks.',
    }),
    type: Type.String({ description: 'Type of the plan.' }),
  },
  { ref: 'ItvEntitlementPlan', additionalProperties: false },
)

export type ItvEntitlementPlan = Static<typeof ItvEntitlementPlanSchema>

export const ItvEntitlementsHistorySchema = Type.Object(
  {
    cancellations: Type.Array(ItvEntitlementCancelationSchema, {
      description: 'The results of availability checks.',
    }),
    entitlements: Type.Array(ItvEntitlementSchema, {
      description: 'The results of availability checks.',
    }),
  },
  { ref: 'ItvEntitlementsHistory', additionalProperties: false },
)

export type ItvEntitlementsHistory = Static<typeof ItvEntitlementsHistorySchema>

export const ItvFeatureFlagSchema = Type.Object(
  {
    enabled: Type.Boolean({ description: 'Is the feature enabled?' }),
    flag: Type.Optional(Type.String({ description: 'Feature flag data.' })),
  },
  { ref: 'ItvFeatureFlag', additionalProperties: false },
)

export type ItvFeatureFlag = Static<typeof ItvFeatureFlagSchema>

export const ItvGetCardDetailsRequestSchema = Type.Object(
  { profileToken: Type.String({ description: 'The ITV profile token.' }) },
  { ref: 'ItvGetCardDetailsRequest', additionalProperties: false },
)

export type ItvGetCardDetailsRequest = Static<typeof ItvGetCardDetailsRequestSchema>

export const ItvGetDiscountResponseSchema = Type.Object(
  {
    currency: Type.Optional(Type.String({ description: 'Payment currency.' })),
    description: Type.Optional(Type.String({ description: 'Description' })),
    headline: Type.Optional(Type.String({ description: 'Headline' })),
    id: Type.String({ description: 'The if of a discount for a user.' }),
    initialCost: Type.Optional(Type.Number({ description: 'The initial cost.' })),
    longDescription: Type.Optional(Type.String({ description: 'Long description' })),
    nickname: Type.Optional(Type.String({ description: 'Discount nickname.' })),
    offerdurationperiod: Type.Optional(
      Type.String({ description: 'How long the descount will be valid for.' }),
    ),
    shortDescription: Type.Optional(Type.String({ description: 'Short description' })),
  },
  { ref: 'ItvGetDiscountResponse', additionalProperties: false },
)

export type ItvGetDiscountResponse = Static<typeof ItvGetDiscountResponseSchema>

export const ItvGooglePaySubscriptionRequestSchema = Type.Object(
  {
    purchaseToken: Type.String({ description: 'the unique identifier for this purchase' }),
    subscriptionItem: Type.String({ description: 'the SKU of the item from the play console' }),
  },
  { ref: 'ItvGooglePaySubscriptionRequest', additionalProperties: false },
)

export type ItvGooglePaySubscriptionRequest = Static<typeof ItvGooglePaySubscriptionRequestSchema>

export const ItvHadEntitlementSchema = Type.Object(
  {
    hasHadEntitlements: Type.Boolean({
      description: 'whether the user has been previously entitlement',
    }),
  },
  { ref: 'ItvHadEntitlement', additionalProperties: false },
)

export type ItvHadEntitlement = Static<typeof ItvHadEntitlementSchema>

export const ItvPinAuthRequestSchema = Type.Object(
  {
    cookieType: Type.Optional(
      Type.Union([Type.Literal('Session'), Type.Literal('Persistent')], {
        description:
          "If you specify a cookie type then a content filter cookie will be returned\nalong with the token(s). This is only intended for web based clients which\nneed to pass the cookies to a server to render a page based on the user's\ncontent filters e.g subscription code.\n\nIf type `Session` the cookie will be session based.\nIf type `Persistent` the cookie will have a medium term lifespan.\nIf undefined no cookies will be set.\n",
      }),
    ),
    pin: Type.String({ description: 'The 4-digit parental control pin.' }),
    scopes: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('Catalog'),
          Type.Literal('Commerce'),
          Type.Literal('Settings'),
          Type.Literal('Playback'),
        ]),
        { description: 'The scope(s) of the token(s) required.' },
      ),
    ),
  },
  { ref: 'ItvPinAuthRequest', additionalProperties: false },
)

export type ItvPinAuthRequest = Static<typeof ItvPinAuthRequestSchema>

export const ItvPlanListItemSchema = Type.Object(
  {
    amount: Type.Number({ description: 'The price of a plan. If a free plan then undefined.' }),
    currency: Type.String({ description: 'The currency a plan is offered in.' }),
    description: Type.String({ description: 'The textual description.' }),
    id: Type.String({ description: 'The identifier of a plan.' }),
    interval: Type.Union(
      [
        Type.Literal('day'),
        Type.Literal('week'),
        Type.Literal('month'),
        Type.Literal('year'),
        Type.Literal('none'),
      ],
      { description: 'The type of billing period used.' },
    ),
    intervalCount: Type.Integer({
      description: 'Given the `interval` this is how frequently it will run. e.g. every 2 weeks.',
    }),
    nickname: Type.String({ description: 'The title of a plan.' }),
    product: Type.String({ description: 'The product description.' }),
    savingLabel: Type.Optional(Type.String({ description: 'The saving label.' })),
    switchingText: Type.Optional(Type.String({ description: 'The text to switch for.' })),
    trialPeriodDays: Type.Optional(
      Type.Integer({
        description:
          'How many days a trial period runs for a plan. Only valid if `hasTrialPeriod` is true.',
      }),
    ),
  },
  { ref: 'ItvPlanListItem', additionalProperties: false },
)

export type ItvPlanListItem = Static<typeof ItvPlanListItemSchema>

export const ItvPlansSchema = Type.Object(
  { plans: Type.Array(ItvPlanListItemSchema, { description: 'The list of available plans.' }) },
  { ref: 'ItvPlans', additionalProperties: false },
)

export type ItvPlans = Static<typeof ItvPlansSchema>

export const ItvProfileTokenSchema = Type.Object(
  { profileToken: Type.String({ description: 'The ITV profile token.' }) },
  { ref: 'ItvProfileToken', additionalProperties: false },
)

export type ItvProfileToken = Static<typeof ItvProfileTokenSchema>

export const ItvProfileTokenRequestSchema = Type.Object(
  { password: Type.String({ description: 'The password.' }) },
  { ref: 'ItvProfileTokenRequest', additionalProperties: false },
)

export type ItvProfileTokenRequest = Static<typeof ItvProfileTokenRequestSchema>

export const ItvPurchaseSchema = Type.Object(
  {
    customerId: Type.Optional(
      Type.String({ description: 'The identifier of user in payment system.' }),
    ),
    planId: Type.String({ description: 'The identifier of subscription plan.' }),
    subscriptionId: Type.Optional(
      Type.String({ description: 'The identifier of subscription in payment system.' }),
    ),
  },
  { ref: 'ItvPurchase', additionalProperties: false },
)

export type ItvPurchase = Static<typeof ItvPurchaseSchema>

export const ItvPurchaseRequestSchema = Type.Object(
  {
    cardToken: Type.String({ description: 'The credit card token.' }),
    planId: Type.String({ description: 'The identifier of the plan to purchase.' }),
    profileToken: Type.String({ description: 'The ITV profile token.' }),
    voucher: Type.Optional(Type.String({ description: 'A coupon/voucher for a discount.' })),
  },
  { ref: 'ItvPurchaseRequest', additionalProperties: false },
)

export type ItvPurchaseRequest = Static<typeof ItvPurchaseRequestSchema>

export const ItvPurchaseStrongRequestSchema = Type.Object(
  {
    paymentMethodFromToken: Type.Optional(
      Type.String({ description: 'A paymentMethodFromToken.' }),
    ),
    paymentMethodId: Type.Optional(Type.String({ description: 'A paymentMethodId from Stripe.' })),
    planId: Type.String({ description: 'The identifier of the plan to purchase.' }),
    profileToken: Type.String({ description: 'The ITV profile token.' }),
    voucher: Type.Optional(Type.String({ description: 'A coupon/voucher for a discount.' })),
  },
  { ref: 'ItvPurchaseStrongRequest', additionalProperties: false },
)

export type ItvPurchaseStrongRequest = Static<typeof ItvPurchaseStrongRequestSchema>

export const ItvPurchaseStrongResponseSchema = Type.Object(
  {
    clientSecret: Type.Optional(Type.String({ description: 'clientSecret.' })),
    customerId: Type.Optional(
      Type.String({ description: 'The identifier of user in payment system.' }),
    ),
    intentId: Type.Optional(Type.String({ description: 'IntentId.' })),
    intentType: Type.Optional(Type.String({ description: 'intentType.' })),
    planId: Type.Optional(Type.String({ description: 'The identifier of subscription plan.' })),
    status: Type.Optional(Type.String({ description: 'Status.' })),
    subscriptionId: Type.Optional(
      Type.String({ description: 'The identifier of subscription in payment system.' }),
    ),
  },
  { ref: 'ItvPurchaseStrongResponse', additionalProperties: false },
)

export type ItvPurchaseStrongResponse = Static<typeof ItvPurchaseStrongResponseSchema>

export const ItvPurchaseWithOfferRequestSchema = Type.Object(
  {
    couponId: Type.String({
      description:
        'A coupon/voucher for a discount. Can be retrieved from GET itv/voucher/{platform} endpoint',
    }),
    paymentMethodFromToken: Type.Optional(
      Type.String({ description: 'A paymentMethodFromToken.' }),
    ),
    paymentMethodId: Type.Optional(Type.String({ description: 'A paymentMethodId from Stripe.' })),
    planId: Type.String({ description: 'The identifier of the plan to purchase.' }),
    profileToken: Type.String({ description: 'The ITV profile token.' }),
  },
  { ref: 'ItvPurchaseWithOfferRequest', additionalProperties: false },
)

export type ItvPurchaseWithOfferRequest = Static<typeof ItvPurchaseWithOfferRequestSchema>

export const ItvPurchaseWithOfferResponseSchema = Type.Object(
  {
    clientSecret: Type.Optional(Type.String({ description: 'clientSecret.' })),
    customerId: Type.Optional(
      Type.String({ description: 'The identifier of user in payment system.' }),
    ),
    intentId: Type.Optional(Type.String({ description: 'IntentId.' })),
    intentType: Type.Optional(Type.String({ description: 'intentType.' })),
    paymentMethodId: Type.Optional(Type.String({ description: 'Payment Method ID' })),
    status: Type.Optional(Type.String({ description: 'Status.' })),
    subscriptionId: Type.Optional(
      Type.String({ description: 'The identifier of subscription in payment system.' }),
    ),
  },
  { ref: 'ItvPurchaseWithOfferResponse', additionalProperties: false },
)

export type ItvPurchaseWithOfferResponse = Static<typeof ItvPurchaseWithOfferResponseSchema>

export const ItvRokuTransactionRequestSchema = Type.Object(
  { profileToken: Type.String({ description: 'The ITV profile token.' }) },
  { ref: 'ItvRokuTransactionRequest', additionalProperties: false },
)

export type ItvRokuTransactionRequest = Static<typeof ItvRokuTransactionRequestSchema>

export const ItvSubscriptionFullPriceRenewalSchema = Type.Object(
  {
    fullPriceRenewal: Type.Boolean({ description: 'full price renewal state.' }),
    reason: Type.String({ description: 'reason of full price renewal state.' }),
  },
  { ref: 'ItvSubscriptionFullPriceRenewal', additionalProperties: false },
)

export type ItvSubscriptionFullPriceRenewal = Static<typeof ItvSubscriptionFullPriceRenewalSchema>

export const ItvSubscriptionStateSchema = Type.Object(
  {
    effective_entitlements: Type.Array(ItvEntitlementSchema, {
      description: 'The array of entitlement objects.',
    }),
    failed_availability_checks: Type.Array(Type.String(), {
      description: 'The results of availability checks.',
    }),
    purchased: Type.Array(Type.String(), { description: 'The array of entitlement names.' }),
    source: Type.String({ description: 'The payment provider (stripe/itunes)' }),
  },
  { ref: 'ItvSubscriptionState', additionalProperties: false },
)

export type ItvSubscriptionState = Static<typeof ItvSubscriptionStateSchema>

export const ItvSubscriptionStatusResponseSchema = Type.Object(
  {
    is_active: Type.Boolean({
      description: 'Defines whether last payment intent was successful or not.',
    }),
  },
  { ref: 'ItvSubscriptionStatusResponse', additionalProperties: false },
)

export type ItvSubscriptionStatusResponse = Static<typeof ItvSubscriptionStatusResponseSchema>

export const ItvUpdateIntentStrongRequestSchema = Type.Object(
  {
    paymentMethodFromToken: Type.Optional(
      Type.String({ description: 'A paymentMethodFromToken.' }),
    ),
    paymentMethodId: Type.Optional(
      Type.String({ description: 'The paymentMethodId from Stripe.' }),
    ),
    profileToken: Type.String({ description: 'The ITV profile token.' }),
  },
  { ref: 'ItvUpdateIntentStrongRequest', additionalProperties: false },
)

export type ItvUpdateIntentStrongRequest = Static<typeof ItvUpdateIntentStrongRequestSchema>

export const ItvUpdateIntentStrongResponseSchema = Type.Object(
  {
    clientSecret: Type.Optional(Type.String({ description: 'ClientSecret.' })),
    intentId: Type.Optional(Type.String({ description: 'IntentId.' })),
    intentType: Type.Optional(Type.String({ description: 'IntentType.' })),
    status: Type.Optional(Type.String({ description: 'Status.' })),
  },
  { ref: 'ItvUpdateIntentStrongResponse', additionalProperties: false },
)

export type ItvUpdateIntentStrongResponse = Static<typeof ItvUpdateIntentStrongResponseSchema>

export const ItvUpdatePaymentStrongRequestSchema = Type.Object(
  {
    paymentMethodFromToken: Type.Optional(
      Type.String({ description: 'A paymentMethodFromToken.' }),
    ),
    paymentMethodId: Type.Optional(
      Type.String({ description: 'The paymentMethodId from Stripe.' }),
    ),
    profileToken: Type.String({ description: 'The ITV profile token.' }),
  },
  { ref: 'ItvUpdatePaymentStrongRequest', additionalProperties: false },
)

export type ItvUpdatePaymentStrongRequest = Static<typeof ItvUpdatePaymentStrongRequestSchema>

export const ItvUpdateProfileRequestSchema = Type.Object(
  {
    dateOfBirth: Type.Optional(Type.String({ description: 'The date of birth.' })),
    email: Type.Optional(Type.String({ description: 'The email address.' })),
    firstName: Type.Optional(Type.String({ description: 'Last name.' })),
    lastName: Type.Optional(Type.String({ description: 'First name.' })),
    postcode: Type.Optional(Type.String({ description: 'The postal code.' })),
    profileToken: Type.String({ description: 'The ITV profile token.' }),
    title: Type.Optional(Type.String({ description: 'The title.' })),
  },
  { ref: 'ItvUpdateProfileRequest', additionalProperties: false },
)

export type ItvUpdateProfileRequest = Static<typeof ItvUpdateProfileRequestSchema>

export const ItvUpgradePlanRequestSchema = Type.Object(
  { planId: Type.String({ description: 'The identifier of the plan to purchase.' }) },
  { ref: 'ItvUpgradePlanRequest', additionalProperties: false },
)

export type ItvUpgradePlanRequest = Static<typeof ItvUpgradePlanRequestSchema>

export const ItvVoucherDisplaySchema = Type.Object(
  {
    currency: Type.Optional(Type.String({ description: 'Currency.' })),
    discountPrice: Type.Optional(Type.String({ description: 'Discount price.' })),
    duration: Type.Optional(Type.String({ description: 'Duration.' })),
    durationInMonths: Type.Optional(Type.Number({ description: 'Duration in months.' })),
    headlineLabel: Type.Optional(Type.String({ description: 'Headline label.' })),
    initialCost: Type.Optional(Type.Number({ description: 'InitialCost.' })),
    longDescription: Type.Optional(Type.String({ description: 'Long description.' })),
    percentOff: Type.Optional(Type.Number({ description: 'Percent off.' })),
    savingLabel: Type.Optional(Type.String({ description: 'SavingLabel.' })),
    shortDescription: Type.Optional(Type.String({ description: 'Short description.' })),
    type: Type.Unknown(),
  },
  { ref: 'ItvVoucherDisplay' },
)

export type ItvVoucherDisplay = Static<typeof ItvVoucherDisplaySchema>

export const ItvVoucherLinksHrefSchema = Type.Object(
  { href: Type.String({ description: 'The voucher link.' }) },
  { ref: 'ItvVoucherLinksHref' },
)

export type ItvVoucherLinksHref = Static<typeof ItvVoucherLinksHrefSchema>

export const ItvVoucherLinksSchema = Type.Object(
  { redeem: ItvVoucherLinksHrefSchema, self: ItvVoucherLinksHrefSchema },
  { ref: 'ItvVoucherLinks' },
)

export type ItvVoucherLinks = Static<typeof ItvVoucherLinksSchema>

export const ItvVoucherSchema = Type.Object(
  {
    display: ItvVoucherDisplaySchema,
    id: Type.String({ description: 'The coupon/voucher.' }),
    links: ItvVoucherLinksSchema,
    offerType: Type.Union([Type.Literal('stripe'), Type.Literal('talon one')], {
      description: 'The voucher offer type.',
    }),
  },
  { ref: 'ItvVoucher', additionalProperties: false },
)

export type ItvVoucher = Static<typeof ItvVoucherSchema>

export const ItvVoucherRequestSchema = Type.Object(
  { voucher: Type.String({ description: 'The voucher.' }) },
  { ref: 'ItvVoucherRequest', additionalProperties: false },
)

export type ItvVoucherRequest = Static<typeof ItvVoucherRequestSchema>

export const MediaFileSchema = Type.Object(
  {
    channels: Type.Optional(Type.Integer({ description: 'The number of audio channels.' })),
    deliveryType: Type.Union(
      [Type.Literal('Stream'), Type.Literal('Progressive'), Type.Literal('Download')],
      { description: 'The way in which the media file is delivered.' },
    ),
    drm: Type.String({
      description: "The type of drm used to encrypt the media. 'None' if unencrypted.",
    }),
    format: Type.String({ description: 'The format the media was encoded in.' }),
    height: Type.Integer({ description: 'The height of the video media.' }),
    language: Type.String({ description: "The language code for the media, e.g. 'en'." }),
    name: Type.String({ description: 'The name of the media file.' }),
    resolution: Type.Union(
      [
        Type.Literal('SD'),
        Type.Literal('HD-720'),
        Type.Literal('HD-1080'),
        Type.Literal('HD-4K'),
        Type.Literal('External'),
        Type.Literal('Unknown'),
      ],
      { description: 'The resolution of the video media.' },
    ),
    url: Type.String({ format: 'uri', description: 'The url to access the media file.' }),
    width: Type.Integer({ description: 'The width of the video media.' }),
  },
  { ref: 'MediaFile', additionalProperties: false },
)

export type MediaFile = Static<typeof MediaFileSchema>

export const NextPlaybackItemSchema = Type.Object(
  {
    firstWatchedDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Time when the item corresponding to the itemId passed in by the client was\nfirst watched by the user. Will be `undefined` if the user has never\nwatched the item.\n\nIt can be used to identify the scenario where the user has never watched a\nshow and we are suggesting they watch the first episode (i.e. it is\nmissing in this scenario)\n\n**This will only be populated when a `showId` is passed in**\n',
      }),
    ),
    lastWatchedDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Time when the item corresponding to the itemId passed in by the client was\nlast watched by the user. Will be `undefined` if the user has never\nwatched the item.\n\nIt can be used to identify the scenario where the user has never watched a\nshow and we are suggesting they watch the first episode (i.e. it is\nmissing in this scenario)\n\n**This will only be populated when a `showId` is passed in**\n',
      }),
    ),
    next: Type.Optional(ItemDetailSchema),
    sourceItemId: Type.String({
      description: 'The id of the item used to determine the next item to play.',
    }),
    suggestionType: Type.Optional(
      Type.Union(
        [
          Type.Literal('StartWatching'),
          Type.Literal('ContinueWatching'),
          Type.Literal('RestartWatching'),
          Type.Literal('Sequential'),
          Type.Literal('None'),
        ],
        {
          description:
            'Field indicating the type or reason behind the suggestion.\n\nId Type   | Show Watched Status| Value            | Description\n----------|--------------------|------------------|---------------------------------\nshowId    | Unwatched          | StartWatching    |\nshowId    | Completely watched | RestartWatching  |\nshowId    | Partly watched     | ContinueWatching | Suggested episode partly watched\nshowId    | Partly watched     | Sequential       | Suggested episode unwatched\nepisodeId | Any                | Sequential       | Next episode in show\n',
        },
      ),
    ),
  },
  { ref: 'NextPlaybackItem', additionalProperties: false },
)

export type NextPlaybackItem = Static<typeof NextPlaybackItemSchema>

export const PageEntrySchema = Type.Object(
  {
    customFields: Type.Optional(
      Type.Any({ description: 'A map of custom fields defined by a curator for a page entry.' }),
    ),
    id: Type.String({ description: 'The unique identifier for a page entry.' }),
    images: Type.Optional(
      Type.Record(Type.String(), Type.String({ format: 'uri' }), {
        description:
          'The images for the page entry if any.\n\nFor example the images of an `ImageEntry`.\n',
      }),
    ),
    item: Type.Optional(ItemSummarySchema),
    list: Type.Optional(ItemListSchema),
    people: Type.Optional(
      Type.Array(PersonSchema, {
        description: "If 'type' is 'PeopleEntry' then this is the array of people to present.",
      }),
    ),
    template: Type.String({
      description: 'Template type used to present the content of the PageEntry.',
    }),
    text: Type.Optional(
      Type.String({
        description: "If 'type' is 'TextEntry' then this is the text to be represented.",
      }),
    ),
    title: Type.String({ description: 'The name of the Page Entry.' }),
    type: Type.Union(
      [
        Type.Literal('ItemEntry'),
        Type.Literal('ItemDetailEntry'),
        Type.Literal('ListEntry'),
        Type.Literal('ListDetailEntry'),
        Type.Literal('UserEntry'),
        Type.Literal('TextEntry'),
        Type.Literal('ImageEntry'),
        Type.Literal('CustomEntry'),
        Type.Literal('PeopleEntry'),
      ],
      {
        description:
          'The type of PageEntry. Used to help identify what type of content will be presented.',
      },
    ),
  },
  {
    ref: 'PageEntry',
    additionalProperties: false,
    description:
      'Represents an entry of a Page.\nDefines what specific piece of content should be presented e.g. an Item or ItemList.\nAlso defines what visual template should be used to render that content.\n',
  },
)

export type PageEntry = Static<typeof PageEntrySchema>

export const PageMetadataSchema = Type.Object(
  {
    description: Type.Optional(Type.String()),
    keywords: Type.Optional(Type.Array(Type.String())),
    segments: Type.Optional(Type.Array(Type.String())),
  },
  {
    ref: 'PageMetadata',
    additionalProperties: false,
    description: 'Metadata associated with a page. Primarily intended for SEO usage.',
  },
)

export type PageMetadata = Static<typeof PageMetadataSchema>

export const PageSchema = Type.Intersect(
  [
    PageSummarySchema,
    Type.Object({
      customFields: Type.Optional(
        Type.Any({ description: 'A map of custom fields defined by a curator for a page.' }),
      ),
      entries: Type.Array(PageEntrySchema, { description: 'Entries of a page' }),
      item: Type.Optional(ItemDetailSchema),
      list: Type.Optional(ItemListSchema),
      metadata: Type.Optional(PageMetadataSchema),
      themes: Type.Optional(Type.Array(ThemeSchema)),
    }),
  ],
  { ref: 'Page' },
)

export type Page = Static<typeof PageSchema>

export const PasswordResetEmailRequestSchema = Type.Object(
  {
    email: Type.String({
      description: 'The email address of the primary account profile to reset the password for.',
    }),
  },
  { ref: 'PasswordResetEmailRequest', additionalProperties: false },
)

export type PasswordResetEmailRequest = Static<typeof PasswordResetEmailRequestSchema>

export const PasswordResetRequestSchema = Type.Object(
  {
    password: Type.String({ description: 'The new password for the account.' }),
    resetToken: Type.String({ description: 'The ITV reset token.' }),
  },
  { ref: 'PasswordResetRequest', additionalProperties: false },
)

export type PasswordResetRequest = Static<typeof PasswordResetRequestSchema>

export const PaymentMethodSchema = Type.Object(
  {
    balance: Type.Optional(
      Type.Number({ description: 'The balance of the wallet if the payment method is a wallet.' }),
    ),
    brand: Type.Optional(
      Type.Union(
        [
          Type.Literal('Visa'),
          Type.Literal('MasterCard'),
          Type.Literal('AmericanExpress'),
          Type.Literal('Other'),
        ],
        { description: 'The brand of the card if the payment method is a card.' },
      ),
    ),
    currency: Type.Optional(
      Type.String({
        description: 'The currency code of the wallet if the payment method is a wallet.',
      }),
    ),
    description: Type.String({
      description:
        'A short description of a payment method.\n\nIf the payment method is of type `Wallet` this will be "My Wallet"\n\nFor `Card` type payment methods the format of this description may differ\ndepending on the payment gateway in use. In the case of Stripe, this will\nbe in the format "Visa (**** 4242, exp 08/19)"\n',
    }),
    expiryMonth: Type.Optional(
      Type.Number({ description: 'The expiry month of the card if the payment method is a card.' }),
    ),
    expiryYear: Type.Optional(
      Type.Number({ description: 'The expiry year of the card if the payment method is a card.' }),
    ),
    id: Type.String({ description: 'The unique identifier of a payment method.' }),
    lastDigits: Type.Optional(
      Type.Number({
        description:
          'The last digits of the card if the payment method is a card.\nDepending on the payment gateway in use this value may be undefined.\n',
      }),
    ),
    type: Type.Union([Type.Literal('Card'), Type.Literal('Wallet')], {
      description: 'The type of payment method.',
    }),
  },
  { ref: 'PaymentMethod', additionalProperties: false },
)

export type PaymentMethod = Static<typeof PaymentMethodSchema>

export const PlanPurchaseSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'The identifier of the purchased plan.' })),
    price: Type.Optional(Type.Number({ description: 'The price of the purchased plan.' })),
    subscriptionId: Type.Optional(
      Type.String({ description: 'The identifier of the subscription membership to the plan.' }),
    ),
    title: Type.String({ description: 'The title of the purchased plan.' }),
    type: Type.Union([Type.Literal('Free'), Type.Literal('Subscription')], {
      description: 'The type of plan purchased.',
    }),
  },
  { ref: 'PlanPurchase', additionalProperties: false },
)

export type PlanPurchase = Static<typeof PlanPurchaseSchema>

export const ProfileCreationRequestSchema = Type.Object(
  {
    languageCode: Type.Optional(
      Type.String({
        description:
          'The code of the preferred language for the profile.\nMust be a valid ISO language code e.g. "en-US" and must match the code of\none of the languages specified in the app config.\nSee https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes\n',
      }),
    ),
    name: Type.String({ minLength: 1, description: 'The unique name of the profile.' }),
    pinEnabled: Type.Optional(
      Type.Boolean({
        description:
          'Whether an account pin is required to enter the profile.\n\nIf no account pin is defined this has no impact.\n',
        default: false,
      }),
    ),
    purchaseEnabled: Type.Optional(
      Type.Boolean({
        description: 'Whether the profile can make purchases with the account payment options.',
        default: true,
      }),
    ),
    segments: Type.Optional(
      Type.Array(Type.String(), { description: 'The segments a profile should be placed under' }),
    ),
  },
  { ref: 'ProfileCreationRequest', additionalProperties: false },
)

export type ProfileCreationRequest = Static<typeof ProfileCreationRequestSchema>

export const WatchedSchema = Type.Object(
  {
    firstWatchedDate: Type.String({ format: 'date-time' }),
    isFullyWatched: Type.Optional(
      Type.Boolean({
        description: 'True - if the item is fully watched, False - otherwise.',
        default: false,
      }),
    ),
    itemId: Type.Optional(Type.String({ description: 'The id of the item watched.' })),
    lastWatchedDate: Type.String({ format: 'date-time' }),
    position: Type.Integer({ description: 'The last playhead position watched for the item.' }),
  },
  { ref: 'Watched', additionalProperties: false },
)

export type Watched = Static<typeof WatchedSchema>

export const ProfileDetailSchema = Type.Intersect(
  [
    ProfileSummarySchema,
    Type.Object({
      bookmarked: Type.Record(Type.String(), Type.String({ format: 'date-time' }), {
        description: 'A map of bookmarked itemIds => created date',
      }),
      rated: Type.Record(Type.String(), Type.Integer(), {
        description: 'A map of rated itemIds => rating out of 10',
      }),
      watched: Type.Record(Type.String(), WatchedSchema, {
        description: 'A map of watched itemIds => last watched position',
      }),
    }),
  ],
  { ref: 'ProfileDetail' },
)

export type ProfileDetail = Static<typeof ProfileDetailSchema>

export const ProfileTokenRequestSchema = Type.Object(
  {
    cookieType: Type.Optional(
      Type.Union([Type.Literal('Session'), Type.Literal('Persistent')], {
        description:
          "If you specify a cookie type then a content filter cookie will be returned\nalong with the token(s). This is only intended for web based clients which\nneed to pass the cookies to a server to render a page based on the user's\ncontent filters e.g subscription code.\n\nIf type `Session` the cookie will be session based.\nIf type `Persistent` the cookie will have a medium term lifespan.\nIf undefined no cookies will be set.\n",
      }),
    ),
    pin: Type.Optional(
      Type.String({ description: 'The pin associated with this profile, if any.' }),
    ),
    profileId: Type.String({
      description: 'The id of the profile the token should grant access rights to.',
    }),
    scopes: Type.Array(
      Type.Union([Type.Literal('Catalog'), Type.Literal('Commerce'), Type.Literal('Settings')]),
      { description: 'The scope(s) of the token(s) required.' },
    ),
  },
  { ref: 'ProfileTokenRequest', additionalProperties: false },
)

export type ProfileTokenRequest = Static<typeof ProfileTokenRequestSchema>

export const ProfileUpdateRequestSchema = Type.Object(
  {
    heroAutoplay: Type.Optional(
      Type.Boolean({ description: 'Sets the Hero row clip auto playback enabled' }),
    ),
    heroWithAudio: Type.Optional(
      Type.Boolean({ description: 'Sets the Hero row clip auto playback audio enabled' }),
    ),
    languageCode: Type.Optional(
      Type.String({
        description:
          'The code of the preferred language for the profile.\nMust be a valid ISO language code e.g. "en-US" and must match the code of\none of the languages specified in the app config.\nSee https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes\n',
      }),
    ),
    name: Type.Optional(
      Type.String({ minLength: 1, description: 'The unique name of the profile.' }),
    ),
    pinEnabled: Type.Optional(
      Type.Boolean({
        description:
          'Whether an account pin is required to enter the profile.\n\nIf no account pin is defined this has no impact.\n',
      }),
    ),
    purchaseEnabled: Type.Optional(
      Type.Boolean({
        description: 'Whether the profile can make purchases with the account payment options.',
      }),
    ),
    segments: Type.Optional(
      Type.Array(Type.String(), { description: 'The segments a profile should be placed under' }),
    ),
  },
  { ref: 'ProfileUpdateRequest', additionalProperties: false },
)

export type ProfileUpdateRequest = Static<typeof ProfileUpdateRequestSchema>

export const PurchaseSchema = Type.Object(
  {
    authorizationDate: Type.Optional(
      Type.String({ format: 'date-time', description: 'The date the purchase was authorized.' }),
    ),
    creationDate: Type.String({
      format: 'date-time',
      description: 'The date the purchase was created.',
    }),
    currency: Type.String({ description: 'The currency code used to make the purchase.' }),
    id: Type.String({ description: 'The identifier of the purchase.' }),
    item: Type.Optional(ItemPurchaseSchema),
    paymentMethodId: Type.Optional(
      Type.String({
        description: 'The identifier of the payment method used to make the purchase.',
      }),
    ),
    plan: Type.Optional(PlanPurchaseSchema),
    total: Type.Number({ description: 'The total cost of the purchase.' }),
  },
  { ref: 'Purchase', additionalProperties: false },
)

export type Purchase = Static<typeof PurchaseSchema>

export const PurchaseRequestSchema = Type.Object(
  {
    itemId: Type.Optional(
      Type.String({
        description:
          'The identifier of the item to purchase.\nBoth `itemId` and `offerId` are required for item purchases.\n',
      }),
    ),
    offerId: Type.Optional(
      Type.String({
        description:
          'The identifier of the item offer to purchase.\nBoth `itemId` and `offerId` are required for item purchases.\n',
      }),
    ),
    paymentMethodId: Type.Optional(
      Type.String({
        description:
          'The identifier of the payment method to use.\nIf omitted, or if purchasing a plan, the default payment method will be used.\n',
      }),
    ),
    planId: Type.Optional(Type.String({ description: 'The identifier of the plan to purchase.' })),
  },
  { ref: 'PurchaseRequest', additionalProperties: false },
)

export type PurchaseRequest = Static<typeof PurchaseRequestSchema>

export const RegistrationRequestSchema = Type.Object(
  {
    email: Type.String(),
    firstName: Type.Optional(Type.String()),
    languageCode: Type.Optional(
      Type.String({
        description:
          'The code of the preferred language for the primary profile.\nMust be a valid ISO language code e.g. "en-US" and must match the code of\none of the languages specified in the app config.\nSee https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes\n',
      }),
    ),
    lastName: Type.Optional(Type.String()),
    marketing: Type.Optional(
      Type.Boolean({
        description: 'Whether to receive marketing material or not. Default to true.',
        default: true,
      }),
    ),
    password: Type.String(),
    pin: Type.Optional(Type.String({ description: 'The primary account pin.' })),
    segments: Type.Optional(
      Type.Array(Type.String(), { description: 'The segments to apply to the primary profile.' }),
    ),
  },
  { ref: 'RegistrationRequest', additionalProperties: false },
)

export type RegistrationRequest = Static<typeof RegistrationRequestSchema>

export const RokuPlanListItemSchema = Type.Object(
  {
    amount: Type.Number({ description: 'The price of a plan. If a free plan then undefined.' }),
    currency: Type.String({ description: 'The currency a plan is offered in.' }),
    description: Type.String({ description: 'The textual description.' }),
    interval: Type.Union(
      [
        Type.Literal('day'),
        Type.Literal('week'),
        Type.Literal('month'),
        Type.Literal('year'),
        Type.Literal('none'),
      ],
      { description: 'The type of billing period used.' },
    ),
    intervalCount: Type.Integer({
      description: 'Given the `interval` this is how frequently it will run. e.g. every 2 weeks.',
    }),
    nickname: Type.String({ description: 'The title of a plan.' }),
    product: Type.String({ description: 'The product of a plan.' }),
    productCode: Type.String({ description: 'The identifier of a plan.' }),
    savingLabel: Type.String({ description: 'NA.' }),
    trialPeriodDays: Type.Integer({
      description:
        'How many days a trial period runs for a plan. Only valid if `hasTrialPeriod` is true.',
    }),
  },
  { ref: 'RokuPlanListItem', additionalProperties: false },
)

export type RokuPlanListItem = Static<typeof RokuPlanListItemSchema>

export const RokuPlansSchema = Type.Object(
  {
    plans: Type.Array(RokuPlanListItemSchema, { description: 'The list of available plans.' }),
    termsAndConditions: Type.String({
      description: 'Details of terms and conditions of the plan.',
    }),
  },
  { ref: 'RokuPlans', additionalProperties: false },
)

export type RokuPlans = Static<typeof RokuPlansSchema>

export const SamsungPreviewSectionTileSchema = Type.Object(
  {
    action_data: Type.String({
      description: 'Data to send to the application when the tile is clicked',
    }),
    display_from: Type.Optional(
      Type.String({ format: 'date-time', description: 'Time to begin showing the tile' }),
    ),
    display_until: Type.Optional(
      Type.String({ format: 'date-time', description: 'Time to stop showing the tile' }),
    ),
    image_ratio: Type.String({
      description:
        'Thumbnail image aspect ratio\n  "16:9"\n  "4:3"\n  "1:1" (default)\n  "2:3"\n  The thumbnail height is fixed at 250 px on presentation.\n',
    }),
    image_url: Type.String({ format: 'uri', description: 'Thumbnail image URL' }),
    is_playable: Type.Boolean({
      description: 'If "true", a "Play" icon is shown over the thumbnail image',
    }),
    position: Type.Optional(
      Type.Integer({
        description:
          'Section position. If specified, sections are shown in ascending position order',
      }),
    ),
    subtitle: Type.Optional(Type.String({ description: 'Tile subtitle' })),
    title: Type.Optional(Type.String({ description: 'Tile title' })),
  },
  { ref: 'SamsungPreviewSectionTile', additionalProperties: false },
)

export type SamsungPreviewSectionTile = Static<typeof SamsungPreviewSectionTileSchema>

export const SamsungPreviewSectionSchema = Type.Object(
  {
    position: Type.Optional(
      Type.Integer({
        description:
          'Section position. If specified, sections are shown in ascending position order.',
      }),
    ),
    tiles: Type.Array(SamsungPreviewSectionTileSchema, { description: 'Tiles within the section' }),
    title: Type.Optional(Type.String({ description: 'Section title' })),
  },
  { ref: 'SamsungPreviewSection', additionalProperties: false },
)

export type SamsungPreviewSection = Static<typeof SamsungPreviewSectionSchema>

export const SamsungPreviewSchema = Type.Object(
  {
    expires: Type.Optional(
      Type.Integer({
        description:
          'For public preview only\nIf specified, the time at which the preview content is updated.\nThe time is at most 1 week into the future. By default, the preview\ncontent is updated every 10 minutes, whenever the TV is switched on,\nor the JSON file changes.\n',
      }),
    ),
    expires_only: Type.Optional(
      Type.Boolean({
        description:
          'For public preview only\nIf this value is "true", the preview content is updated only at\nthe time specified by the "expires" parameter.\n',
        default: false,
      }),
    ),
    sections: Type.Array(SamsungPreviewSectionSchema, { description: 'Preview sections' }),
  },
  { ref: 'SamsungPreview', additionalProperties: false },
)

export type SamsungPreview = Static<typeof SamsungPreviewSchema>

export const SearchResultsSchema = Type.Object(
  {
    items: Type.Optional(ItemListSchema),
    movies: Type.Optional(ItemListSchema),
    other: Type.Optional(ItemListSchema),
    people: Type.Optional(
      Type.Array(PersonSchema, { description: 'The list of people relevant to the search term.' }),
    ),
    term: Type.String({ description: 'The search term.' }),
    total: Type.Integer({ minimum: 0, description: 'The total number of results.' }),
    tv: Type.Optional(ItemListSchema),
  },
  { ref: 'SearchResults', additionalProperties: false },
)

export type SearchResults = Static<typeof SearchResultsSchema>

export const ServiceErrorSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Integer({
        description:
          'An optional code classifying the error. Should be taken in the context of the http status code.',
      }),
    ),
    message: Type.String({ description: 'A description of the error.' }),
  },
  { ref: 'ServiceError', additionalProperties: false },
)

export type ServiceError = Static<typeof ServiceErrorSchema>

export const SingleSignOnRequestSchema = Type.Object(
  {
    cookieType: Type.Optional(
      Type.Union([Type.Literal('Session'), Type.Literal('Persistent')], {
        description:
          "If you specify a cookie type then a content filter cookie will be returned\nalong with the token(s). This is only intended for web based clients which\nneed to pass the cookies to a server to render a page based on the user's\ncontent filters e.g subscription code.\n\nIf type `Session` the cookie will be session based.\nIf type `Persistent` the cookie will have a medium term lifespan.\nIf undefined no cookies will be set.\n",
      }),
    ),
    linkAccounts: Type.Optional(
      Type.Boolean({
        description:
          'When a user attempts to sign in using single-sign-on, we may find an account created\npreviously through the manual sign up flow with the same email. If this is the\ncase then an option to link the two accounts can be made available.\n\nIf this flag is set to true then accounts will be linked automatically.\n\nIf this flag is not set or set to false and an existing account is found \nthen an http 401 with subcode `6001` will be returned. Client apps can then present the\noption to link the accounts. If the user decides to accept, then the same call\ncan be repeated with this flag set to true.\n',
      }),
    ),
    provider: Type.Literal('Facebook', { description: 'The third party single-sign-on provider.' }),
    scopes: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('Catalog'),
          Type.Literal('Commerce'),
          Type.Literal('Settings'),
          Type.Literal('Playback'),
        ]),
        {
          description:
            'The scope(s) of the tokens required.\nFor each scope listed an Account and Profile token of that scope will be returned.\n',
        },
      ),
    ),
    token: Type.String({
      description:
        'A token from the third party single-sign-on provider e.g. an identity token from Facebook.',
    }),
  },
  { ref: 'SingleSignOnRequest', additionalProperties: false },
)

export type SingleSignOnRequest = Static<typeof SingleSignOnRequestSchema>

export const SubscriptionDetailsSchema = Type.Object(
  { itvData_purchased: Type.Object({}, { description: 'The ITV purchased subscription data.' }) },
  { ref: 'SubscriptionDetails', additionalProperties: false },
)

export type SubscriptionDetails = Static<typeof SubscriptionDetailsSchema>

export const TokenRefreshRequestSchema = Type.Object(
  {
    cookieType: Type.Optional(
      Type.Union([Type.Literal('Session'), Type.Literal('Persistent')], {
        description:
          "If you specify a cookie type then a content filter cookie will be returned\nalong with the token(s). This is only intended for web based clients which\nneed to pass the cookies to a server to render a page based on the user's\ncontent filters e.g subscription code.\n\nIf type `Session` the cookie will be session based.\nIf type `Persistent` the cookie will have a medium term lifespan.\nIf undefined no cookies will be set.\n",
      }),
    ),
    token: Type.String({ description: 'The token to refresh.' }),
  },
  { ref: 'TokenRefreshRequest', additionalProperties: false },
)

export type TokenRefreshRequest = Static<typeof TokenRefreshRequestSchema>

export const UserRatingSchema = Type.Object(
  {
    itemId: Type.String({ description: 'The id of the item rated.' }),
    rating: Type.Integer({ minimum: 1, maximum: 10, description: 'The rating out of 10' }),
  },
  { ref: 'UserRating', additionalProperties: false },
)

export type UserRating = Static<typeof UserRatingSchema>

export const DeviceParamsSchema = resolver(
  toStandardSchemaV1(Type.Optional(Type.String({ default: 'web_browser' }))),
)
export const FeatureFlagsParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(
      Type.Union([
        Type.Literal('all'),
        Type.Literal('idp'),
        Type.Literal('ldp'),
        Type.Literal('hb'),
        Type.Literal('rpt'),
        Type.Literal('cas'),
        Type.Literal('lrl'),
        Type.Literal('cd'),
      ]),
    ),
  ),
)
export const ItemTypeParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([
      Type.Literal('movie'),
      Type.Literal('show'),
      Type.Literal('season'),
      Type.Literal('episode'),
      Type.Literal('program'),
      Type.Literal('link'),
      Type.Literal('trailer'),
      Type.Literal('channel'),
      Type.Literal('customAsset'),
    ]),
  ),
)
export const LanguageParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ListOrderParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(Type.Union([Type.Literal('asc'), Type.Literal('desc')], { default: 'desc' })),
  ),
)
export const ListOrderByParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('a-z'), Type.Literal('release-year'), Type.Literal('date-added')]),
  ),
)
export const MediaFileDeliveryParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(
      Type.Union([Type.Literal('stream'), Type.Literal('progressive'), Type.Literal('download')]),
    ),
  ),
)
export const MediaFileFormatsParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(
      Type.Union([
        Type.Literal('mp4'),
        Type.Literal('mpd'),
        Type.Literal('hls'),
        Type.Literal('external'),
      ]),
    ),
  ),
)
export const MediaFileResolutionParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([
      Type.Literal('HD-4K'),
      Type.Literal('HD-1080'),
      Type.Literal('HD-720'),
      Type.Literal('SD'),
      Type.Literal('External'),
    ]),
  ),
)
export const SegmentsParamsSchema = resolver(toStandardSchemaV1(Type.Array(Type.String())))
export const SubscriptionParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const AccountAuthSecurityScheme = {
  description: 'Account JWT token',
  flows: {
    password: {
      scopes: {
        Catalog: 'Access all read only content',
        Commerce: 'Perform account level transactions',
        Playback: 'Allow playback of restricted content',
        Settings: 'Modify account settings',
      },
      tokenUrl: '/account/authorization',
    },
  },
  type: 'oauth2',
}
export const ProfileAuthSecurityScheme = {
  description: 'Profile JWT token',
  flows: {
    password: {
      scopes: { Catalog: 'Modify profile preferences and activity (bookmarks, watch list)' },
      tokenUrl: '/account/profile/authorization',
    },
  },
  type: 'oauth2',
}
export const ResetPasswordAuthSecurityScheme = {
  in: 'header',
  name: 'authorization',
  type: 'apiKey',
}
export const VerifyEmailAuthSecurityScheme = { in: 'header', name: 'authorization', type: 'apiKey' }

export const ItemDownloadableRequestRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(ItemDownloadableRequestSchema)) },
  },
  description: 'The item Axis ids joined string with comma.',
  required: true,
}
