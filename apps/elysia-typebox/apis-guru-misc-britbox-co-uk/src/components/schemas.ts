import { t } from 'elysia'

export const AccessTokenSchema = t.Object(
  {
    accountCreated: t.Optional(
      t.Boolean({
        description:
          "When a `UserAccount` token is issued during a single-sign-on flow\na user may have been automatically registered if they didn't\nhave an account already. If this occurs then `accountCreated`\nwill be `true`.\n",
      }),
    ),
    expirationDate: t.Date({ description: 'The timestamp this token expires.' }),
    refreshable: t.Boolean({ description: 'True if this token can be refreshed, false if not.' }),
    type: t.UnionEnum(['UserAccount', 'UserProfile'], {
      description: 'The type of the token.',
      default: undefined,
    }),
    value: t.String({ description: 'The token value used for authenticated requests.' }),
  },
  { additionalProperties: false },
)

export const AddressSchema = t.Object(
  {
    addressLine1: t.Optional(t.String({ description: 'The first line of the street address.' })),
    addressLine2: t.Optional(t.String({ description: 'The second line of the street address.' })),
    city: t.Optional(t.String({ description: 'The city name.' })),
    country: t.Optional(t.String({ description: 'The country name or code.' })),
    postcode: t.Optional(t.String({ description: 'The postal or zip code.' })),
    state: t.Optional(t.String({ description: 'The state name or abbreviation.' })),
  },
  { additionalProperties: false },
)

export const ExclusionRuleSchema = t.Object(
  {
    description: t.Optional(t.String()),
    device: t.Optional(
      t.String({ description: 'The device type that the exclusion rules apply to.' }),
    ),
    excludeAirplay: t.Optional(t.Boolean({ description: 'Prevent airplay from an apple device.' })),
    excludeChromecast: t.Optional(t.Boolean({ description: 'Prevent chromecasting.' })),
    excludeDelivery: t.Optional(
      t.UnionEnum(['Stream', 'Download', 'StreamOrDownload', 'ProgressiveDownload', 'None'], {
        default: undefined,
      }),
    ),
    excludeMinResolution: t.Optional(
      t.UnionEnum(['SD', 'HD-720', 'HD-1080', 'HD-4K', 'External', 'Unknown'], {
        default: undefined,
      }),
    ),
  },
  {
    additionalProperties: false,
    description: 'Defines playback exclusion rules for an Offer or Entitlement.',
  },
)

export const OfferRightsSchema = t.Object(
  {
    deliveryType: t.UnionEnum(
      ['Stream', 'Download', 'StreamOrDownload', 'ProgressiveDownload', 'None'],
      { default: undefined },
    ),
    exclusionRules: t.Optional(
      t.Array(ExclusionRuleSchema, { description: 'Any specific playback exclusion rules.' }),
    ),
    maxDownloads: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum number of allowed downloads.',
      }),
    ),
    maxPlays: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum number of allowed plays.',
      }),
    ),
    ownership: t.UnionEnum(['Subscription', 'Free', 'Rent', 'Own', 'None'], { default: undefined }),
    playPeriod: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The length of time in minutes which the rental will last once played for the first time.',
      }),
    ),
    rentalPeriod: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The length of time in minutes which the rental will last once purchased.',
      }),
    ),
    resolution: t.UnionEnum(['SD', 'HD-720', 'HD-1080', 'HD-4K', 'External', 'Unknown'], {
      default: undefined,
    }),
    scopes: t.Array(t.String()),
  },
  { description: 'The base type for both Offer and Entitlement.' },
)

export const ClassificationSummarySchema = t.Object({
  code: t.String({ description: 'The unique code for a classification.' }),
  name: t.String({ description: 'The name of the classification for display.' }),
})

export const EntitlementSchema = t.Intersect([
  OfferRightsSchema,
  t.Object({
    activationDate: t.Optional(
      t.Date({
        description:
          'The date of activation. If no date is defined the entitlement has not be activated.',
      }),
    ),
    classification: t.Optional(ClassificationSummarySchema),
    creationDate: t.Optional(t.Date({ description: 'The date the entitlement was created.' })),
    expirationDate: t.Optional(t.Date({ description: 'The date the entitlement expires.' })),
    itemId: t.Optional(t.String({ description: 'The id of the item this entitlement is for.' })),
    itemType: t.Optional(
      t.UnionEnum(
        [
          'movie',
          'show',
          'season',
          'episode',
          'program',
          'link',
          'trailer',
          'channel',
          'customAsset',
        ],
        { description: 'The type of item this entitlement is for.', default: undefined },
      ),
    ),
    mediaDuration: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The duration of the entitled media.',
      }),
    ),
    planId: t.Optional(t.String({ description: 'The id of the plan this entitlement is for.' })),
    playCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'How many times the media has been played.',
      }),
    ),
    remainingDownloads: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'How many more downloads of this media are available.',
      }),
    ),
  }),
])

export const ProfileSummarySchema = t.Object({
  color: t.Optional(t.String({ description: 'Hex color value assigned to the profile.' })),
  heroAutoplay: t.Optional(
    t.Boolean({ description: 'Gets the Hero row clip auto playback enabled' }),
  ),
  heroWithAudio: t.Optional(
    t.Boolean({ description: 'Gets the Hero row clip auto playback audio enabled' }),
  ),
  id: t.String({ description: 'The id of the profile.' }),
  isActive: t.Boolean({
    description:
      'Whether the profile is active or not.\n\n**DEPRECATED** - Always true. Inactive profiles are no longer returned.\n',
  }),
  languageCode: t.Optional(
    t.String({
      description:
        'The code of the preferred language for the profile.\nMust be a valid ISO language code e.g. "en-US" and must match the code of\none of the languages specified in the app config.\nSee https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes\n',
    }),
  ),
  marketingEnabled: t.Boolean({
    description:
      'Whether the profile has opted in or out of marketing material.\n\n**DEPRECATED** - Marketing material is no longer tied to profiles, only account. See `Account.marketingEnabled`.\n',
  }),
  maxRatingContentFilter: t.Optional(ClassificationSummarySchema),
  minRatingPlaybackGuard: t.Optional(ClassificationSummarySchema),
  name: t.String({ description: 'The unique name of the profile.' }),
  pinEnabled: t.Boolean({ description: 'Whether a pin is required to enter the profile.' }),
  purchaseEnabled: t.Boolean({
    description: 'Whether the profile can make purchases with the account payment options.',
  }),
  segments: t.Array(t.String(), { description: 'The segments a profile has been placed under' }),
})

export const SubscriptionSchema = t.Object(
  {
    code: t.String({ description: 'The unique subscription code.' }),
    endDate: t.Optional(
      t.Date({
        description:
          'The end date of a subscription.\n\nAfter this date the subscription will become expired. If this is a recurring\nsubscription which has not been cancelled then the account holder will be\nautomatically charged and a new subscription will be activated.\n\nSome subscriptions may not have an end date, in which case this\nproperty will not exist.\n',
      }),
    ),
    id: t.Optional(t.String({ description: 'Unique identifier for the subscription.' })),
    isTrialPeriod: t.Boolean({
      description: 'True if a subscription is in its trial period, false if not.',
    }),
    planId: t.String({ description: 'The plan a subscription belongs to.' }),
    startDate: t.Date({ description: 'The start date of a subscription.' }),
    status: t.UnionEnum(['Active', 'Cancelled', 'Lapsed', 'Expired', 'None'], {
      description: 'The status of a subscription.',
      default: undefined,
    }),
  },
  { additionalProperties: false },
)

export const AccountSchema = t.Object({
  address: t.Optional(AddressSchema),
  defaultPaymentInstrumentId: t.Optional(
    t.String({
      description:
        'The id of the payment instrument to use by default for account transactions.\n\n **DEPRECATED** The property `defaultPaymentMethodId` is now preferred.\n',
    }),
  ),
  defaultPaymentMethodId: t.Optional(
    t.String({
      description: 'The id of the payment method to use by default for account transactions.',
    }),
  ),
  emailVerified: t.Optional(
    t.Boolean({
      description:
        'Whether the email address has been verified.\n\nUsers who receive an emailed verification url click the link to verify their email address.\n',
    }),
  ),
  entitlements: t.Optional(
    t.Array(EntitlementSchema, {
      description: 'The list of entitlements to playback specific items.',
    }),
  ),
  firstName: t.Optional(t.String({ description: 'The first name of the account holder.' })),
  id: t.String({ description: 'The id of the account.' }),
  isFirstTimeSubscriber: t.Optional(
    t.Boolean({ description: 'Whether the account has the very first subscription.' }),
  ),
  lastName: t.Optional(t.String({ description: 'The last name of the account holder.' })),
  marketingEnabled: t.Boolean({
    description: 'Whether the account has opted in or out of marketing material.',
  }),
  minRatingPlaybackGuard: t.Optional(
    t.String({
      description:
        'The classification rating defining the minimum rating level a user should be\nforced to enter the account pin code for playback. Anything at this rating\nlevel or above will require the pin for playback.\n\ne.g. AUOFLC-MA15+\n\nIf you want to disable this guard pass an empty string or `null`.\n',
    }),
  ),
  pinEnabled: t.Boolean({ description: 'When an account level pin is defined this will be true.' }),
  primaryProfileId: t.String({ description: 'The id of the primary profile.' }),
  profiles: t.Array(ProfileSummarySchema, {
    description: 'The list of profiles under this account.',
  }),
  segments: t.Optional(
    t.Array(t.String(), { description: 'The segments an account has been placed under' }),
  ),
  subscriptionCode: t.String({
    description:
      'The active subscription code for an account.\n\nThe value of this should be passed to any endpoints accepting a `sub` query parameter.\n',
  }),
  subscriptions: t.Optional(
    t.Array(SubscriptionSchema, {
      description: 'The list of subscriptions, if any, the account has signed up to.',
    }),
  ),
  trackingEnabled: t.Boolean({
    description: 'Whether usage tracking is associated with the account or anonymous.',
  }),
  usedFreeTrial: t.Optional(
    t.Boolean({
      description: 'Whether the account has used up their free trial period of a plan.',
    }),
  ),
})

export const DeviceRegistrationWindowSchema = t.Object(
  {
    endDate: t.Date({
      description:
        'The end date of the current period.\n\nThis is based on the value of `startDate` plus the number of days defined by  `periodDays`.\n',
    }),
    limit: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The maximum de/registrations that can be made in a period.',
    }),
    periodDays: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The number of days a de/registration period runs for.',
    }),
    remaining: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The remaining de/registrations that can be made in the current period.',
    }),
    startDate: t.Date({
      description:
        'The start date of the current period.\n\nThis is based on the earliest device de/registrations in the past N days, where\nN is defined by `periodDays`.\n\nIf no device has been de/registered then start date will be from the current date.\n',
    }),
  },
  { additionalProperties: false },
)

export const DeviceSchema = t.Object(
  {
    id: t.String({ description: 'The unique identifier for this device e.g. serial number.' }),
    name: t.String({ description: 'The human recognisable name for this device.' }),
    registrationDate: t.Date({ description: 'The date this device was registered.' }),
    type: t.String({ description: 'The device type e.g. web_browser.' }),
  },
  { additionalProperties: false },
)

export const AccountDevicesSchema = t.Object(
  {
    deregistrationWindow: t.Optional(DeviceRegistrationWindowSchema),
    devices: t.Array(DeviceSchema, { description: 'The array of registered playack devices.' }),
    maxRegistered: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'The maximum number of playback devices that can be registered\nunder an account at a single time.\n\nIf there is no maximum defined this value will be `-1`.\n',
    }),
    registrationWindow: t.Optional(DeviceRegistrationWindowSchema),
  },
  { additionalProperties: false },
)

export const AccountNonceSchema = t.Object(
  { value: t.String({ description: 'The nonce value.' }) },
  { additionalProperties: false },
)

export const AccountTokenByCodeRequestSchema = t.Object(
  {
    code: t.String({ description: 'The generated device authorization code.' }),
    id: t.String({ description: 'The unique identifier for the device e.g. serial number.' }),
    scopes: t.Array(
      t.UnionEnum(['Catalog', 'Commerce', 'Settings', 'Playback'], { default: undefined }),
      { description: 'The scope(s) of the token(s) required.' },
    ),
  },
  { additionalProperties: false },
)

export const AccountTokenRequestSchema = t.Object(
  {
    cookieType: t.Optional(
      t.UnionEnum(['Session', 'Persistent'], {
        description:
          "If you specify a cookie type then a content filter cookie will be returned\nalong with the token(s). This is only intended for web based clients which\nneed to pass the cookies to a server to render a page based on the user's\ncontent filters e.g subscription code.\n\nIf type `Session` the cookie will be session based.\nIf type `Persistent` the cookie will have a medium term lifespan.\nIf undefined no cookies will be set.\n",
        default: undefined,
      }),
    ),
    email: t.String({ description: 'The email associated with the account.' }),
    password: t.String({ description: 'The password associated with the account.' }),
    scopes: t.Array(
      t.UnionEnum(['Catalog', 'Commerce', 'Settings', 'Playback'], { default: undefined }),
      {
        description:
          'The scope(s) of the tokens required.\nFor each scope listed an Account and Profile token of that scope will be returned\n',
      },
    ),
  },
  { additionalProperties: false, example: { email: '', password: '', scopes: ['Catalog'] } },
)

export const AccountUpdateRequestSchema = t.Object(
  {
    address: t.Optional(AddressSchema),
    defaultPaymentInstrumentId: t.Optional(
      t.String({
        description:
          'The id of the payment instrument to use by default for account transactions.\n\n**DEPRECATED** The property `defaultPaymentMethodId` is now preferred.\n',
      }),
    ),
    defaultPaymentMethodId: t.Optional(
      t.String({
        description: 'The id of the payment method to use by default for account transactions.',
      }),
    ),
    firstName: t.Optional(t.String({ description: 'The first name of the account holder.' })),
    lastName: t.Optional(t.String({ description: 'The last name of the account holder.' })),
    minRatingPlaybackGuard: t.Optional(
      t.String({
        description:
          'The classification rating defining the minimum rating level a user should be\nforced to enter the account pin code for playback. Anything at this rating\nlevel or above will require the pin for playback.\n\ne.g. AUOFLC-MA15+\n\nIf you want to disable this guard pass an empty string or `null`.\n',
      }),
    ),
    segments: t.Optional(
      t.Array(t.String(), { description: 'The segments an account should be placed under' }),
    ),
    trackingEnabled: t.Optional(
      t.Boolean({
        description: 'Whether usage tracking is associated with an account or anonymous.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const AddPaymentMethodRequestSchema = t.Object(
  {
    makeDefault: t.Optional(
      t.Boolean({
        description:
          'Whether this payment method should become the account default when \nmaking purchases.\n\nNote that if this is the first payment method of type Card being added to an\naccount then it will become the default whether this property is true or false.\n',
      }),
    ),
    token: t.String({
      description:
        'The payment provider token representing a payment method, obtained by\nsubmitting payment method details to your third party provider.\n',
    }),
    type: t.Literal('Card', { description: 'The type of payment method.' }),
  },
  { additionalProperties: false },
)

export const ClassificationSchema = t.Intersect([
  ClassificationSummarySchema,
  t.Object({
    advisoryText: t.Optional(t.String({ description: 'Parental advisort text.' })),
    images: t.Record(t.String(), t.String({ format: 'uri' })),
    level: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'The level of this classification when compared with its siblings.\nA higher level means a greater restriction.\nEach classification in a system should have a unique level.\n',
    }),
    system: t.String({ description: 'The parent system code of the classification.' }),
  }),
])

export const ThemeColorSchema = t.Object(
  {
    name: t.String({ description: 'The name of the theme color.' }),
    opacity: t.Optional(
      t.Number({
        format: 'float',
        minimum: 0,
        maximum: 1,
        description:
          'The opacity of the theme color from 0 to 1.\n\nWhen omitted, no opacity level is to be applied to the color, or in other words we\nassume the color has an opacity of 1\n',
      }),
    ),
    value: t.String({ description: 'The hex value of the theme color.' }),
  },
  { additionalProperties: false },
)

export const ThemeSchema = t.Object(
  {
    colors: t.Array(ThemeColorSchema, { description: 'The list of colors defined for the theme.' }),
    type: t.UnionEnum(['Background', 'Text', 'Custom'], {
      description: 'The type of theme.',
      default: undefined,
    }),
  },
  { additionalProperties: false },
)

export const AppConfigDisplaySchema = t.Object(
  { themes: t.Array(ThemeSchema, { description: 'An array of globally configured themes.' }) },
  { additionalProperties: false },
)

export const AppConfigGeneralSchema = t.Object(
  {
    currencyCode: t.Optional(t.String({ description: 'The currency code to target.' })),
    customFields: t.Optional(
      t.Object({}, { description: 'A map of custom configuration fields.' }),
    ),
    defaultTimeZone: t.Optional(
      t.String({ description: 'The default time zone of the site. e.g. "Etc/GMT"' }),
    ),
    facebookAppId: t.Optional(
      t.String({ description: 'The Facebook application id associated with an environment.' }),
    ),
    gaToken: t.Optional(
      t.String({ description: 'A Google Analytics token to track applicaton user events.' }),
    ),
    itemImageTypes: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'A map of default item image types where the key is the item types.',
      }),
    ),
    mandatorySignIn: t.Optional(
      t.Boolean({ description: 'Whether to require sign in for customers to access content.' }),
    ),
    maxUserRating: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum value allowed for user ratings.',
      }),
    ),
    stripeKey: t.Optional(
      t.String({ description: 'The public Stripe key to use for payment transactions.' }),
    ),
    websiteUrl: t.Optional(
      t.String({ format: 'uri', description: 'The url of the primary website.' }),
    ),
  },
  { additionalProperties: false },
)

export const LanguageSchema = t.Object(
  {
    code: t.String({
      description:
        'The ISO language code of the language e.g. "en-US".\nSee https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes\n',
    }),
    label: t.String({ description: 'Display label for the language.' }),
    title: t.String({ description: 'Display title for the language.' }),
  },
  { additionalProperties: false },
)

export const AppConfigI18nSchema = t.Object(
  { languages: t.Array(LanguageSchema, { description: 'An array of available languages.' }) },
  { additionalProperties: false },
)

export const AppConfigLinearSchema = t.Object(
  {
    scheduleCacheMaxAgeMinutes: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum minutes of schedule cache time.',
      }),
    ),
    viewingWindowDaysAfter: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Number of available upcoming day schedules.',
      }),
    ),
    viewingWindowDaysBefore: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Number of available day schedules in the past.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const OfferSchema = t.Intersect([
  OfferRightsSchema,
  t.Object({
    availability: t.UnionEnum(['Available', 'ComingSoon'], { default: undefined }),
    customFields: t.Optional(
      t.Object({}, { description: 'A map of custom fields defined by a curator for an offer.' }),
    ),
    endDate: t.Optional(t.Date()),
    id: t.Optional(t.String()),
    name: t.Optional(t.String()),
    price: t.Number({ format: 'float' }),
    startDate: t.Optional(t.Date()),
    subscriptionCode: t.Optional(
      t.String({
        description: 'The code of the subscription this offer is offered under, if any.',
      }),
    ),
  }),
])

export const ItemSummarySchema = t.Object({
  advisoryText: t.Optional(
    t.String({ description: 'Advisory text about this item, related to the classification' }),
  ),
  availableEpisodeCount: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The number of available episodes in the season, if the item is a season.',
    }),
  ),
  availableSeasonCount: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The number of available seasons in the show, if the item is a show.',
    }),
  ),
  averageUserRating: t.Optional(
    t.Number({
      format: 'int32',
      minimum: 0,
      description:
        'The average user rating.\nWhen based on user ratings from our system this will be out of 10.\n',
    }),
  ),
  badge: t.Optional(t.String({ description: 'The badge this item has.' })),
  channelShortCode: t.Optional(
    t.String({ description: 'The channel short code, if the item is a channel.' }),
  ),
  classification: t.Optional(ClassificationSummarySchema),
  contextualTitle: t.Optional(
    t.String({
      description:
        'A contextually relative title to display after a parent title.\nMostly applicable to Season, Episode and Trailer.\n',
    }),
  ),
  customFields: t.Optional(
    t.Object({}, { description: 'A map of custom fields defined by a curator for an item.' }),
  ),
  customId: t.Optional(
    t.String({
      description:
        'A custom identifier for this item.\nFor example the id for this item under a different content system.\n',
    }),
  ),
  duration: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: 0,
      maximum: 2147483647,
      description: 'The duration of the media in seconds.',
    }),
  ),
  episodeCount: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The number of episodes in the season, if the item is a season.',
    }),
  ),
  episodeName: t.Optional(t.String({ description: 'The full name of an episode.' })),
  episodeNumber: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The number of an episode, if the item is an episode.',
    }),
  ),
  genres: t.Optional(
    t.Array(t.String(), { description: 'The array of genres this item belongs to.' }),
  ),
  hasClosedCaptions: t.Optional(
    t.Boolean({ description: 'Whether closed captioning is available.' }),
  ),
  id: t.String({ description: 'Unique identifier for an Item' }),
  images: t.Optional(t.Record(t.String(), t.String({ format: 'uri' }))),
  offers: t.Optional(
    t.Array(OfferSchema, { description: 'The array of available offers for this item.' }),
  ),
  path: t.String({
    description:
      'The path to the detail page of this item. Can be used to load the item detail page via the /page endpoint.',
  }),
  releaseYear: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The year this item was released',
    }),
  ),
  scopes: t.Optional(t.Array(t.String(), { description: 'The scopes for this item' })),
  seasonId: t.Optional(
    t.String({
      description: 'The identifier of the season this item belongs to, if the item is an episode.',
    }),
  ),
  seasonNumber: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The number of a season, if the item is a season.',
    }),
  ),
  shortDescription: t.Optional(t.String({ description: 'A truncated description of the item' })),
  showId: t.Optional(
    t.String({
      description:
        'The identifier of the show this item belongs to, if the item is a season or episode.',
    }),
  ),
  showTitle: t.Optional(t.String()),
  subtype: t.Optional(
    t.String({
      description:
        'Subtype of the item. Mainly used to identify different types when `type`\nis `customAsset`\n',
    }),
  ),
  tagline: t.Optional(t.String({ description: 'The tagline of the item' })),
  themes: t.Optional(t.Array(ThemeSchema, { description: 'Gets themes associated with the item' })),
  title: t.String({ description: 'The display title of the item.' }),
  type: t.UnionEnum(
    ['movie', 'show', 'season', 'episode', 'program', 'link', 'trailer', 'channel', 'customAsset'],
    { description: 'The type of item', default: undefined },
  ),
  watchPath: t.Optional(
    t.String({
      description:
        'The path to watch this item, if the item is a watchable type, e.g. a `movie`, `program` and `episode`.',
    }),
  ),
})

export const ContinueWatchingListDataExpansionSchema = t.Object(
  {
    episode: t.Optional(ItemSummarySchema),
    season: t.Optional(ItemSummarySchema),
    show: t.Optional(ItemSummarySchema),
  },
  { additionalProperties: false },
)

export const ContinueWatchingListDataSchema = t.Object(
  {
    itemInclusions: t.Optional(
      t.Record(t.String(), ContinueWatchingListDataExpansionSchema, {
        description:
          'Object where keys are itemIds for the items in the list and values are objects\ncontaining additional items (either episode/season/show) that were requested\nin the "include" query option.\n\nFor example if you request the ContinueWatching list with "season" items in\nthe list, you can specify `include=episode` and then the specific next episode\nwill be returned in this object.\n',
      }),
    ),
  },
  { additionalProperties: false, description: 'List data for ContinueWatching List' },
)

export const ListDataSchema = t.Object(
  { ContinueWatching: t.Optional(ContinueWatchingListDataSchema) },
  {
    additionalProperties: false,
    description:
      'Extra data to accompany ItemList content. The (single) key in the object is\nthe list name and the data changes depending on the list\n',
  },
)

export const PaginationAuthSchema = t.Object({
  scope: t.UnionEnum(['Catalog', 'Commerce', 'Settings'], {
    description: 'The token scope required.',
    default: undefined,
  }),
  type: t.UnionEnum(['UserAccount', 'UserProfile'], {
    description: 'The token type required to load the list.',
    default: undefined,
  }),
})

export const PaginationOptionsSchema = t.Object(
  {
    completed: t.Optional(
      t.Boolean({
        description:
          "Items filtered by whether they've been fully watched or not.\n\nOnly available on the `/account/profile/watched/list` endpoint currently.\n",
      }),
    ),
    itemType: t.Optional(
      t.UnionEnum(
        [
          'movie',
          'show',
          'season',
          'episode',
          'program',
          'link',
          'trailer',
          'channel',
          'customAsset',
        ],
        { description: 'Specific item type filter.', default: undefined },
      ),
    ),
    maxRating: t.Optional(
      t.String({
        description: "The maximum rating (inclusive) of items returned, e.g. 'AUOFLC-PG'.",
      }),
    ),
    order: t.Optional(
      t.UnionEnum(['asc', 'desc'], {
        description: 'The applied sort order if any.',
        default: undefined,
      }),
    ),
    orderBy: t.Optional(
      t.UnionEnum(['a-z', 'release-year', 'date-added'], {
        description: 'The applied sort ordering property if any.',
        default: undefined,
      }),
    ),
    pageSize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of items to return in a list page.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const PaginationSchema = t.Object(
  {
    authorization: t.Optional(PaginationAuthSchema),
    next: t.Optional(
      t.String({ description: 'Path to load next page of data, or null if not available' }),
    ),
    options: t.Optional(PaginationOptionsSchema),
    page: t.Integer({
      format: 'int32',
      minimum: 0,
      maximum: 2147483647,
      description:
        'The current page number.\n\nA value of 0 indicates that the fist page has not yet been loaded. This is\nuseful when wanting to return the paging metadata to indicate how to\nload in the first page.\n',
    }),
    previous: t.Optional(
      t.String({ description: 'Path to load previous page of data, or null if not available.' }),
    ),
    size: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -1,
        maximum: 2147483647,
        description:
          'The current page size.\n\nA value of -1 indicates that the size has not yet been determined. This may\narise when embedding secure list pagination info in a page which must be cached\nby a CDN. For example a Bookmarks list.\n',
      }),
    ),
    total: t.Integer({
      format: 'int32',
      minimum: -1,
      maximum: 2147483647,
      description:
        'The total number of pages available given the current page size.\n\nA value of -1 indicates that the total has not yet been determined. This may\narise when embedding secure list pagination info in a page which must be cached\nby a CDN. For example a Bookmarks list.\n',
    }),
  },
  { additionalProperties: false },
)

export const ItemListSchema = t.Object(
  {
    customFields: t.Optional(
      t.Object({}, { description: 'A map of custom fields defined by a curator for a list.' }),
    ),
    description: t.Optional(t.String({ description: 'A full description of this list.' })),
    id: t.String({ description: 'The id of this list' }),
    images: t.Optional(t.Record(t.String(), t.String({ format: 'uri' }))),
    itemTypes: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'movie',
            'show',
            'season',
            'episode',
            'program',
            'link',
            'trailer',
            'channel',
            'customAsset',
          ],
          { default: undefined },
        ),
        { description: 'The types of items in the list' },
      ),
    ),
    items: t.Array(ItemSummarySchema, { description: 'A list of items' }),
    listData: t.Optional(ListDataSchema),
    paging: PaginationSchema,
    parameter: t.Optional(
      t.String({
        description:
          'If this list is parameterized, then this contains the parameter of the list in the format `name:value`.\nFor example the Movies Genre list will take a parameter `genre` with a given value. e.g. `genre:action` or `genre:drama`.',
      }),
    ),
    path: t.String({ description: 'The path of this list' }),
    shortDescription: t.Optional(t.String({ description: 'A short description of this list.' })),
    size: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The total size of the list',
    }),
    tagline: t.Optional(t.String({ description: 'The tagline of the item.' })),
    themes: t.Optional(t.Array(ThemeSchema)),
    title: t.Optional(t.String({ description: 'The title of this list' })),
  },
  { additionalProperties: false, description: 'A pageable list of items.' },
)

export const NavContentSchema = t.Object({
  imageType: t.Optional(
    t.String({
      description:
        'The image type to target when rendering items of the list.\n\ne.g wallpaper, poster, hero3x1, logo.\n',
    }),
  ),
  list: t.Optional(ItemListSchema),
  title: t.Optional(t.String({ description: 'The title of the embedded navigation content.' })),
})

export const NavEntrySchema = t.Recursive((Self) =>
  t.Object(
    {
      children: t.Optional(t.Array(Self, { description: 'Child nav entries.' })),
      content: t.Optional(NavContentSchema),
      customFields: t.Optional(
        t.Object(
          {},
          { description: 'A map of custom fields defined by a curator for a nav entry.' },
        ),
      ),
      depth: t.Integer({
        format: 'int32',
        minimum: 0,
        maximum: 2147483647,
        description: 'The depth of the NavEntry (top level is 0)',
      }),
      featured: t.Optional(
        t.Boolean({
          description:
            'True if this is a featured menu item.\n\nFeatured menu items may have a more prominent presentation than others in the navigation.\n',
        }),
      ),
      icon: t.Optional(t.String({ description: 'The icon for this nav entry.' })),
      label: t.Optional(t.String({ description: 'The text label for this nav entry.' })),
      path: t.Optional(
        t.String({
          description:
            "The path this nav entry links to.\nMay be undefined if the nav entry is not clickable e.g. a nav heading.\nIf the value begins with `http` then it's an external url.\n",
        }),
      ),
    },
    { additionalProperties: false },
  ),
)

export const NavigationSchema = t.Object(
  {
    account: t.Optional(NavEntrySchema),
    copyright: t.Optional(t.String({ description: 'Copyright information.' })),
    customFields: t.Optional(
      t.Object({}, { description: 'A map of custom fields defined by a curator for navigation.' }),
    ),
    footer: t.Optional(NavEntrySchema),
    header: t.Array(NavEntrySchema, { description: 'The header navigation.' }),
    mobile: t.Optional(NavEntrySchema),
  },
  { additionalProperties: false },
)

export const AppConfigPlaybackSchema = t.Object(
  {
    chainPlayCountdown: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'The number of seconds before autoplay of next video.\n\nIf set to 0 there will be no autoplay.\n',
    }),
    chainPlaySqueezeback: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'The number of seconds before the end of playback when the current video\nshould be minimized and user options are presented within the video player.\n\nIf set to 0 there will be no squeezeback.\n',
    }),
    chainPlayTimeout: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'The number of minutes of user inactivity before autoplay is paused.\n\nIf set to 0 there will be no autoplay timeout.\n',
    }),
    heartbeatFrequency: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'How often a heartbeat should be renewed during playback.',
    }),
    viewEventPoints: t.Array(t.Number({ minimum: 0, maximum: 1 }), {
      description:
        'An array of percentage points in which to fire off plabyack view events.\nFor example a value of 0.5 would indicate that an event should be\nfired when the user is half way through the video.\nOften known as quartiles when four equaly spread event points.\n',
    }),
  },
  { additionalProperties: false },
)

export const PageSummarySchema = t.Object({
  id: t.String({ description: 'Unique identifier for the page.' }),
  isStatic: t.Boolean({
    description:
      "True if this page is static and doesn't have any dynamic content to load.\n\nStatic pages don't need to go back to the page endpoint to load page content\ninstead the page summary loaded with the sitemap should be enough to determine\nthe page template type and render based on this.\n",
  }),
  isSystemPage: t.Boolean({
    description:
      "True if this page is a system page type.\n\n**DEPRECATED** This property doesn't have any real use in client applications\nanymore so shouldn't be used. It especially shouldn't be used to determine if\na page is static or not. Use the `isStatic` property instead.\n",
  }),
  key: t.Optional(t.String({ description: 'Key used to lookup a known page.' })),
  path: t.String({ description: 'Unique path for the page.' }),
  template: t.String({ description: 'Identifier for of the page template to render this page.' }),
  title: t.String({ description: 'Title of the page.' }),
})

export const PlanSchema = t.Object(
  {
    alias: t.String({ description: 'An alias for a plan.' }),
    benefits: t.Array(t.String(), { description: 'The list of benefits to display for a plan.' }),
    billingPeriodFrequency: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'Given the `billingPeriodType` this is how frequently it will run. e.g. every 2 weeks.',
    }),
    billingPeriodType: t.UnionEnum(['day', 'week', 'month', 'year', 'none'], {
      description: 'The type of billing period used.',
      default: undefined,
    }),
    currency: t.String({ description: 'The currency a plan is offered in.' }),
    customFields: t.Optional(
      t.Object({}, { description: 'A map of custom fields defined by a curator for a plan.' }),
    ),
    hasTrialPeriod: t.Boolean({ description: 'True if a plan has a trial period, false if not.' }),
    id: t.String({ description: 'The identifier of a plan.' }),
    isActive: t.Boolean({ description: 'True if a plan is active, false if its retired.' }),
    isFeatured: t.Boolean({
      description: 'True if a plan should be highlighted as featured, false if not.',
    }),
    isPrivate: t.Boolean({
      description:
        'True if a plan should not be presented in the primary plan options, false if not.',
    }),
    price: t.Optional(
      t.Number({
        format: 'float',
        description: 'The price of a plan. If a free plan then undefined.',
      }),
    ),
    revenueType: t.UnionEnum(['TVOD', 'SVOD'], {
      description: 'The revenue type a plan targets.',
      default: undefined,
    }),
    subscriptionCode: t.String({ description: 'The subscription code a plan targets.' }),
    tagline: t.String({ description: 'The short tagline for a plan.' }),
    termsAndConditions: t.String({ description: 'The terms and conditions for a plan.' }),
    title: t.String({ description: 'The title of a plan.' }),
    trialPeriodDays: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'How many days a trial period runs for a plan. Only valid if `hasTrialPeriod` is true.',
    }),
    type: t.UnionEnum(['Free', 'Subscription'], {
      description: 'The type of plan.',
      default: undefined,
    }),
  },
  { additionalProperties: false },
)

export const AppConfigSubscriptionSchema = t.Object(
  {
    plans: t.Optional(
      t.Array(PlanSchema, { description: 'The available public plans a user can subscribe to.' }),
    ),
  },
  { additionalProperties: false },
)

export const AppConfigSchema = t.Object(
  {
    classification: t.Optional(
      t.Record(t.String(), ClassificationSchema, {
        description: 'The map of classification ratings.',
      }),
    ),
    display: t.Optional(AppConfigDisplaySchema),
    general: t.Optional(AppConfigGeneralSchema),
    i18n: t.Optional(AppConfigI18nSchema),
    linear: t.Optional(AppConfigLinearSchema),
    navigation: t.Optional(NavigationSchema),
    playback: t.Optional(AppConfigPlaybackSchema),
    sitemap: t.Optional(t.Array(PageSummarySchema)),
    subscription: t.Optional(AppConfigSubscriptionSchema),
  },
  { additionalProperties: false },
)

export const BookmarkSchema = t.Object(
  {
    creationDate: t.Date({ description: 'The date the bookmark was created.' }),
    itemId: t.String({ description: 'The id of the item bookmarked.' }),
  },
  { additionalProperties: false },
)

export const BtPlanListItemSchema = t.Object(
  {
    amount: t.Optional(
      t.Number({
        format: 'float',
        description: 'The price of a plan. If a free plan then undefined.',
      }),
    ),
    ctaText: t.String({ description: 'The textual description.' }),
    currency: t.String({ description: 'The currency a plan is offered in.' }),
    description: t.String({ description: 'The textual description.' }),
    ees07PlanDescription: t.Optional(t.String()),
    ees07PlanTitle: t.Optional(t.String()),
    ees07Title: t.Optional(t.String()),
    headerText: t.String({ description: 'The textual description.' }),
    heroText: t.String({ description: 'The textual description.' }),
    id: t.String({ description: 'The identifier of a plan.' }),
    interval: t.Optional(
      t.UnionEnum(['day', 'week', 'month', 'year', 'none'], {
        description: 'The type of billing period used.',
        default: undefined,
      }),
    ),
    intervalCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Given the `interval` this is how frequently it will run. e.g. every 2 weeks.',
      }),
    ),
    longText: t.String({ description: 'The textual description.' }),
    nickname: t.String({ description: 'The title of a plan.' }),
    noThanksText: t.Optional(t.String()),
    product: t.String({ description: 'The product of a plan.' }),
    switchingText: t.Optional(t.String()),
    termsAndConditionsItunes: t.Optional(t.String()),
    termsAndConditionsStripe: t.Optional(t.String()),
    trialPeriodDays: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'How many days a trial period runs for a plan. Only valid if `hasTrialPeriod` is true.',
    }),
  },
  { additionalProperties: false },
)

export const BtPlansSchema = t.Object(
  { plans: t.Array(BtPlanListItemSchema, { description: 'The list of available plans.' }) },
  { additionalProperties: false },
)

export const BtValidateTokenResponseSchema = t.Object({})

export const ChangePasswordRequestSchema = t.Object(
  {
    password: t.String({ description: 'The new password for the account.' }),
    profileToken: t.String({ description: 'The ITV profile token.' }),
  },
  { additionalProperties: false },
)

export const ChangePinRequestSchema = t.Object(
  { pin: t.String({ description: 'The new pin to set.' }) },
  { additionalProperties: false },
)

export const PersonSchema = t.Object({
  name: t.String({ description: 'The name of the person.' }),
  path: t.String({ description: 'The path to the person' }),
})

export const CreditSchema = t.Intersect([
  PersonSchema,
  t.Object({
    character: t.Optional(t.String({ description: 'The name of the character.' })),
    role: t.UnionEnum(
      [
        'actor',
        'associateproducer',
        'coactor',
        'director',
        'executiveproducer',
        'filminglocation',
        'guest',
        'narrator',
        'other',
        'presenter',
        'producer',
        'productmanager',
        'thememusicby',
        'voice',
        'writer',
      ],
      { description: 'The type of role the credit performed, e.g. actor.', default: undefined },
    ),
  }),
])

export const DeviceAuthorizationCodeSchema = t.Object(
  { code: t.String({ description: 'The generated device authorization code.' }) },
  { additionalProperties: false },
)

export const DeviceRegistrationRequestSchema = t.Object(
  {
    id: t.String({ description: 'The unique identifier for this device e.g. serial number.' }),
    name: t.String({ description: 'A human recognisable name for this device.' }),
    type: t.String({ description: 'The device type e.g. web_browser.' }),
  },
  { additionalProperties: false },
)

export const EeBtEligibilitySchema = t.Object(
  {
    eligible: t.Boolean({ description: 'Whether or not user is eligible' }),
    plan: t.Optional(t.String({ description: 'The identifier of a plan.' })),
    source: t.Optional(t.String({ description: 'Stripe etc.' })),
  },
  { additionalProperties: false },
)

export const EeCreatePinRequestSchema = t.Object(
  {
    accessToken: t.String({
      description: 'EE API authorization Token received from GET /ee/token/create.',
    }),
    msisdn: t.String({ description: 'The msisdn.' }),
    trackingHeader: t.Optional(t.String({ description: 'trackingHeader' })),
  },
  {
    additionalProperties: false,
    example: {
      accessToken: 'wxg0fG4GQjBQVjAT0AhKxSkrxFbs',
      msisdn: '447931234567',
      trackingHeader: '1234E682-2C74-46A4-B8B3-5BBD3B3E165D',
    },
  },
)

export const EeCreatePinResponseSchema = t.Object(
  {
    pinReference: t.String({ description: 'The pinReference.' }),
    trackingHeader: t.String({ description: 'trackingHeader' }),
  },
  { additionalProperties: false },
)

export const EeCreateTokenResponseSchema = t.Object(
  {
    accessToken: t.Optional(
      t.String({ description: 'The authentication token for later use to call EE endpoints.' }),
    ),
    expiresIn: t.Optional(t.Number()),
    tokenType: t.Optional(t.String()),
  },
  { additionalProperties: false },
)

export const EeIdentityRequestSchema = t.Object(
  {
    accessToken: t.String({
      description: 'EE API authorization Token received from GET /ee/token/create.',
    }),
    sessionId: t.String({ description: 'The sessionId returned in the ee/session response.' }),
  },
  {
    additionalProperties: false,
    example: {
      accessToken: 'wxg0fG4GQjBQVjAT0AhKxSkrxFbs',
      sessionId: '7897E682-2C74-46A4-B8B3-5BBD3B3E165D',
    },
  },
)

export const EeIdentityResponseSchema = t.Object(
  {
    brand: t.Optional(t.String({ description: 'The operator brand.' })),
    brandCode: t.Optional(t.String({ description: 'The brand code.' })),
    msisdn: t.String({ description: 'The msisdn.' }),
    trackingHeader: t.String({ description: 'trackingHeader' }),
  },
  { additionalProperties: false },
)

export const EeOfferItemSchema = t.Object(
  { name: t.String({ description: 'The identifier of an offer.' }) },
  { additionalProperties: false },
)

export const EeOffersRequestSchema = t.Object(
  {
    accessToken: t.String({
      description: 'EE API authorization Token received from GET /ee/token/create.',
    }),
    msisdn: t.String({ description: 'The msisdn.' }),
    trackingHeader: t.Optional(t.String({ description: 'trackingHeader.' })),
  },
  {
    additionalProperties: false,
    example: {
      accessToken: 'wxg0fG4GQjBQVjAT0AhKxSkrxFbs',
      msisdn: '447931234567',
      trackingHeader: '1234E682-2C74-46A4-B8B3-5BBD3B3E165D',
    },
  },
)

export const EeOffersResponseSchema = t.Object(
  { eligibleOffers: t.Array(EeOfferItemSchema, { description: 'The list of eligible offers.' }) },
  { additionalProperties: false },
)

export const EePlanListItemSchema = t.Object(
  {
    amount: t.Optional(
      t.Number({
        format: 'float',
        description: 'The price of a plan. If a free plan then undefined.',
      }),
    ),
    ctaText: t.String({ description: 'The textual description.' }),
    currency: t.String({ description: 'The currency a plan is offered in.' }),
    description: t.String({ description: 'The textual description.' }),
    headerText: t.String({ description: 'The textual description.' }),
    heroText: t.String({ description: 'The textual description.' }),
    id: t.String({ description: 'The identifier of a plan.' }),
    interval: t.Optional(
      t.UnionEnum(['day', 'week', 'month', 'year', 'none'], {
        description: 'The type of billing period used.',
        default: undefined,
      }),
    ),
    intervalCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Given the `interval` this is how frequently it will run. e.g. every 2 weeks.',
      }),
    ),
    longText: t.String({ description: 'The textual description.' }),
    nickname: t.String({ description: 'The title of a plan.' }),
    product: t.String({ description: 'The product of a plan.' }),
    trialPeriodDays: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'How many days a trial period runs for a plan. Only valid if `hasTrialPeriod` is true.',
    }),
  },
  { additionalProperties: false },
)

export const EePlansSchema = t.Object(
  { plans: t.Array(EePlanListItemSchema, { description: 'The list of available plans.' }) },
  { additionalProperties: false },
)

export const EeSessionIdRequestSchema = t.Object(
  {
    accessToken: t.String({
      description: 'EE API authorization Token received from GET /ee/token/create.',
    }),
    clientIP: t.String({ description: 'The IP address of the requesting device.' }),
  },
  {
    additionalProperties: false,
    example: { accessToken: 'xxxDDxBoHnNG1qYWutsRqE0dHxxx', clientIP: '123.456.789' },
  },
)

export const EeSessionIdResponseSchema = t.Object(
  { sessionId: t.String({ description: 'The assigned SessionId.' }) },
  { additionalProperties: false },
)

export const EeValidatePinRequestSchema = t.Object(
  {
    accessToken: t.String({
      description: 'EE API authorization Token received from GET /ee/token/create.',
    }),
    pin: t.String({ description: 'The pin entered by a user. 6 digits' }),
    pinReference: t.String({ description: 'The pinReference.' }),
    trackingHeader: t.Optional(
      t.String({
        description:
          'Tracking header to be able to search logs for a specific user requests. If not provided it will be generated. FE should store it for later user.',
      }),
    ),
  },
  {
    additionalProperties: false,
    example: {
      accessToken: 'wxg0fG4GQjBQVjAT0AhKxSkrxFbs',
      pin: '123456',
      pinReference: '9897222307534',
      trackingHeader: '1234E682-2C74-46A4-B8B3-5BBD3B3E165D',
    },
  },
)

export const EeValidatePinResponseSchema = t.Object(
  {
    pinValid: t.Optional(t.String({ description: 'The validation status.' })),
    trackingHeader: t.String({ description: 'trackingHeader' }),
  },
  { additionalProperties: false },
)

export const ItemClipFileSchema = t.Object({
  channels: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The number of audio channels.',
    }),
  ),
  deliveryType: t.UnionEnum(['Stream', 'Progressive', 'Download'], {
    description: 'The way in which the media file is delivered.',
    default: undefined,
  }),
  drm: t.String({
    description: "The type of drm used to encrypt the media. 'None' if unencrypted.",
  }),
  format: t.String({ description: 'The format the media was encoded in.' }),
  height: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
    description: 'The height of the video media.',
  }),
  language: t.String({ description: "The language code for the media, e.g. 'en'." }),
  name: t.String({ description: 'The name of the media file.' }),
  resolution: t.UnionEnum(['SD', 'HD-720', 'HD-1080', 'HD-4K', 'External', 'Unknown'], {
    description: 'The resolution of the video media.',
    default: undefined,
  }),
  url: t.String({ format: 'uri', description: 'The url to access the media file.' }),
  width: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
    description: 'The width of the video media.',
  }),
})

export const ItemClipFilesSchema = t.Object({
  clips: t.Array(ItemClipFileSchema, { description: 'Array of item clip file.' }),
  id: t.String({ description: 'Unique identifier for an Item' }),
})

export const ItemClipFilesListSchema = t.Object(
  { items: t.Array(ItemClipFilesSchema, { description: 'A list of items' }) },
  { additionalProperties: false, description: 'A list of items with its clip files.' },
)

export const ItemCustomMetadataSchema = t.Object(
  {
    name: t.String({ description: 'The name of the custom metadata.' }),
    value: t.String({ description: 'The value of the custom metadata.' }),
  },
  { description: 'Custom metadata associated with an item.' },
)

export const ItemDetailSchema = t.Recursive((Self) =>
  t.Intersect([
    ItemSummarySchema,
    t.Object({
      copyright: t.Optional(t.String({ description: 'Copyright information about this item' })),
      credits: t.Optional(
        t.Array(CreditSchema, { description: 'A list of credits associated with this item.' }),
      ),
      customMetadata: t.Optional(
        t.Array(ItemCustomMetadataSchema, {
          description:
            'An ordered list of custom name-value-pair item metadata.\n\nUsually displayed on an item detail page.\n',
        }),
      ),
      description: t.Optional(t.String({ description: 'The description of this item.' })),
      distributor: t.Optional(t.String({ description: 'The distributor of this item.' })),
      episodes: t.Optional(ItemListSchema),
      eventDate: t.Optional(
        t.Date({
          description: 'The optional date of an event.\nSpecific to a Program item type.\n',
        }),
      ),
      genrePaths: t.Optional(
        t.Array(t.String(), {
          description:
            'An array of genre paths mapping to the values within the `genres` array from ItemSummary.\n',
        }),
      ),
      location: t.Optional(
        t.String({
          description:
            'The optional location (e.g. city) of an event.\nSpecific to a Program item type.\n',
        }),
      ),
      season: t.Optional(Self),
      seasons: t.Optional(ItemListSchema),
      show: t.Optional(Self),
      totalUserRatings: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: 0,
          maximum: 2147483647,
          description: 'The total number of users who have rated this item.',
        }),
      ),
      trailers: t.Optional(
        t.Array(ItemSummarySchema, {
          description: 'A list of trailers associated with this item.',
        }),
      ),
      venue: t.Optional(
        t.String({
          description: 'The optional venue of an event.\nSpecific to a Program item type.\n',
        }),
      ),
    }),
  ]),
)

export const ItemDownloadableSchema = t.Object({
  downloadable: t.Boolean({ description: 'is the item downloadable?' }),
  id: t.String({ description: 'Unique identifier for an Item' }),
})

export const ItemDownloadableListSchema = t.Object(
  { items: t.Array(ItemDownloadableSchema, { description: 'A list of items' }) },
  { additionalProperties: false, description: 'A list of items downloadable data.' },
)

export const ItemDownloadableRequestSchema = t.Object(
  { ids: t.String({ description: 'Comma-separated list of AXIS item ids.' }) },
  { additionalProperties: false, example: { ids: '1234,2345,3456' } },
)

export const ItemPurchaseSchema = t.Object(
  {
    id: t.String({ description: 'The identifier of the purchased item.' }),
    ownership: t.UnionEnum(['Subscription', 'Free', 'Rent', 'Own', 'None'], {
      description: 'The ownership of the purchased item.',
      default: undefined,
    }),
    resolution: t.UnionEnum(['SD', 'HD-720', 'HD-1080', 'HD-4K', 'External', 'Unknown'], {
      description: 'The resolution of the purchased item.',
      default: undefined,
    }),
    title: t.String({ description: 'The title of the purchased item.' }),
    type: t.UnionEnum(
      [
        'movie',
        'show',
        'season',
        'episode',
        'program',
        'link',
        'trailer',
        'channel',
        'customAsset',
      ],
      { description: 'The type of item purchased.', default: undefined },
    ),
  },
  { additionalProperties: false },
)

export const ItemScheduleSchema = t.Object({
  blackout: t.Optional(
    t.Boolean({
      description: 'True if this schedule represents time when the channel is completely off air.',
    }),
  ),
  channelId: t.String({ description: 'The id of the channel item this schedule belongs to.' }),
  endDate: t.Date({ description: 'The date and time this schedule ends.' }),
  featured: t.Optional(t.Boolean({ description: 'True if this is a featured item schedule.' })),
  id: t.String(),
  live: t.Optional(t.Boolean({ description: 'True if this is a live event.' })),
  repeat: t.Optional(
    t.Boolean({ description: 'True if this has been aired previously on the same channel.' }),
  ),
  startDate: t.Date({ description: 'The date and time this schedule starts.' }),
})

export const ItemScheduleListSchema = t.Object(
  {
    channelId: t.String({ description: 'The id of the channel the schedules belong to.' }),
    endDate: t.Date({ description: 'The date and time this list of schedules ends.' }),
    schedules: t.Array(ItemScheduleSchema, { description: 'The list of item schedules.' }),
    startDate: t.Date({ description: 'The date and time this list of schedules starts.' }),
  },
  { additionalProperties: false },
)

export const ItvAssignBtTokenRequestSchema = t.Object(
  {
    profileToken: t.String({ description: 'The ITV profile token' }),
    token: t.String({ description: 'The validated userToken.' }),
  },
  { additionalProperties: false },
)

export const ItvAssignMsisdnRequestSchema = t.Object(
  {
    eeProductId: t.String({ description: 'Product id from /ee/offers' }),
    msisdn: t.String({ description: 'The validated msisdn.' }),
    profileToken: t.String({ description: 'The ITV profile token' }),
    trackingHeader: t.String({ description: 'trackingHeader' }),
  },
  { additionalProperties: false },
)

export const ItvBillingHistoryRecordSchema = t.Object(
  {
    card: t.Object({}, { description: 'The card info.' }),
    charge: t.Object({}, { description: 'The amount charged.' }),
    invoice: t.Object({}, { description: 'The object with invoice details.' }),
    subscription: t.Object({}, { description: 'The object with subscription payment details.' }),
  },
  { additionalProperties: false },
)

export const ItvBillingHistorySchema = t.Object(
  {
    payment_history: t.Array(ItvBillingHistoryRecordSchema, {
      description: 'The array of objects with subscription payment details.',
    }),
  },
  { additionalProperties: false },
)

export const ItvBillingHistoryRequestSchema = t.Object(
  { profileToken: t.String({ description: 'The ITV profile token.' }) },
  { additionalProperties: false },
)

export const ItvCancelSubscriptionRequestSchema = t.Object(
  { profileToken: t.String({ description: 'The ITV profile token.' }) },
  { additionalProperties: false },
)

export const ItvCardDetailsSchema = t.Object(
  {
    card_type: t.String({ description: 'The payment card type (Visa/Mastercard/etc).' }),
    exp_month: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Expiry date month.',
    }),
    exp_year: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Expiry date year.',
    }),
    last4: t.String({ description: 'The last 4 digit of card number.' }),
  },
  { additionalProperties: false },
)

export const ItvChangeCardDetailsRequestSchema = t.Object(
  {
    cardToken: t.String({ description: 'The credit card token.' }),
    profileToken: t.String({ description: 'The ITV profile token.' }),
  },
  { additionalProperties: false },
)

export const ItvChangeEmailRequestSchema = t.Object(
  {
    email: t.String({ description: 'New email address for account/profile.' }),
    profileToken: t.String({ description: 'The ITV profile token.' }),
  },
  { additionalProperties: false },
)

export const ItvChangeMarketingRequestSchema = t.Object(
  {
    emailOptIn: t.Boolean({ description: 'Updated marketing preferences for account/profile.' }),
    profileToken: t.String({ description: 'The ITV profile token.' }),
  },
  { additionalProperties: false },
)

export const ItvCurrentSubscriptionSchema = t.Object(
  {
    cancelAtPeriodEnd: t.Boolean({ description: 'The cancellation period end flag.' }),
    collectionMethod: t.String({ description: 'The description of payment collection method.' }),
    created: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The creation timestamp.',
    }),
    currentPeriodEnd: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The end of period timestamp.',
    }),
    currentPeriodStart: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The start of period timestamp.',
    }),
    plan: t.Object({}, { description: 'The plan used during subsribing.' }),
    status: t.String({ description: 'The status of subscription.' }),
  },
  { additionalProperties: false },
)

export const ItvDeleteAccountRequestSchema = t.Object(
  { profileToken: t.String({ description: 'The ITV profile token.' }) },
  { additionalProperties: false },
)

export const ItvEntitlementSchema = t.Object(
  {
    card_type: t.Optional(t.Date({ description: 'Start of subscription.' })),
    expiry: t.Date({ description: 'Expiry of subscription.' }),
    plan: t.Object({}, { description: 'Purchased plan data.' }),
    source: t.String({ description: 'Source platform of purchase.' }),
    subscriptionId: t.String({ description: 'Id of subscription.' }),
  },
  { additionalProperties: false },
)

export const ItvEntitlementCancelationSchema = t.Object(
  {
    cancelled_at: t.Date({ description: 'Cancelation datetime.' }),
    itvId: t.String({ description: 'Itv internal id.' }),
    source: t.String({ description: 'Source platform of cancelation.' }),
    subscriptionId: t.String({ description: 'Id of subscription.' }),
  },
  { additionalProperties: false },
)

export const ItvEntitlementCurrentSchema = t.Object(
  { source: t.String({ description: 'one of “itunes”, “stripe”, “amazon”, “google”' }) },
  { additionalProperties: false },
)

export const ItvEntitlementPlanSchema = t.Object(
  {
    cost: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Source platform of purchase.',
    }),
    interval: t.UnionEnum(['day', 'week', 'month', 'year', 'none'], {
      description: 'The type of billing period used.',
      default: undefined,
    }),
    trialLength: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Given the `interval` this is how frequently it will run. e.g. every 2 weeks.',
    }),
    type: t.String({ description: 'Type of the plan.' }),
  },
  { additionalProperties: false },
)

export const ItvEntitlementsHistorySchema = t.Object(
  {
    cancellations: t.Array(ItvEntitlementCancelationSchema, {
      description: 'The results of availability checks.',
    }),
    entitlements: t.Array(ItvEntitlementSchema, {
      description: 'The results of availability checks.',
    }),
  },
  { additionalProperties: false },
)

export const ItvFeatureFlagSchema = t.Object(
  {
    enabled: t.Boolean({ description: 'Is the feature enabled?' }),
    flag: t.Optional(t.String({ description: 'Feature flag data.' })),
  },
  { additionalProperties: false },
)

export const ItvGetCardDetailsRequestSchema = t.Object(
  { profileToken: t.String({ description: 'The ITV profile token.' }) },
  { additionalProperties: false },
)

export const ItvGetDiscountResponseSchema = t.Object(
  {
    currency: t.Optional(t.String({ description: 'Payment currency.' })),
    description: t.Optional(t.String({ description: 'Description' })),
    headline: t.Optional(t.String({ description: 'Headline' })),
    id: t.String({ description: 'The if of a discount for a user.' }),
    initialCost: t.Optional(t.Number({ description: 'The initial cost.' })),
    longDescription: t.Optional(t.String({ description: 'Long description' })),
    nickname: t.Optional(t.String({ description: 'Discount nickname.' })),
    offerdurationperiod: t.Optional(
      t.String({ description: 'How long the descount will be valid for.' }),
    ),
    shortDescription: t.Optional(t.String({ description: 'Short description' })),
  },
  { additionalProperties: false },
)

export const ItvGooglePaySubscriptionRequestSchema = t.Object(
  {
    purchaseToken: t.String({ description: 'the unique identifier for this purchase' }),
    subscriptionItem: t.String({ description: 'the SKU of the item from the play console' }),
  },
  { additionalProperties: false },
)

export const ItvHadEntitlementSchema = t.Object(
  {
    hasHadEntitlements: t.Boolean({
      description: 'whether the user has been previously entitlement',
    }),
  },
  { additionalProperties: false },
)

export const ItvPinAuthRequestSchema = t.Object(
  {
    cookieType: t.Optional(
      t.UnionEnum(['Session', 'Persistent'], {
        description:
          "If you specify a cookie type then a content filter cookie will be returned\nalong with the token(s). This is only intended for web based clients which\nneed to pass the cookies to a server to render a page based on the user's\ncontent filters e.g subscription code.\n\nIf type `Session` the cookie will be session based.\nIf type `Persistent` the cookie will have a medium term lifespan.\nIf undefined no cookies will be set.\n",
        default: undefined,
      }),
    ),
    pin: t.String({ description: 'The 4-digit parental control pin.' }),
    scopes: t.Optional(
      t.Array(
        t.UnionEnum(['Catalog', 'Commerce', 'Settings', 'Playback'], { default: undefined }),
        { description: 'The scope(s) of the token(s) required.' },
      ),
    ),
  },
  { additionalProperties: false },
)

export const ItvPlanListItemSchema = t.Object(
  {
    amount: t.Number({
      format: 'float',
      description: 'The price of a plan. If a free plan then undefined.',
    }),
    currency: t.String({ description: 'The currency a plan is offered in.' }),
    description: t.String({ description: 'The textual description.' }),
    id: t.String({ description: 'The identifier of a plan.' }),
    interval: t.UnionEnum(['day', 'week', 'month', 'year', 'none'], {
      description: 'The type of billing period used.',
      default: undefined,
    }),
    intervalCount: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Given the `interval` this is how frequently it will run. e.g. every 2 weeks.',
    }),
    nickname: t.String({ description: 'The title of a plan.' }),
    product: t.String({ description: 'The product description.' }),
    savingLabel: t.Optional(t.String({ description: 'The saving label.' })),
    switchingText: t.Optional(t.String({ description: 'The text to switch for.' })),
    trialPeriodDays: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'How many days a trial period runs for a plan. Only valid if `hasTrialPeriod` is true.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const ItvPlansSchema = t.Object(
  { plans: t.Array(ItvPlanListItemSchema, { description: 'The list of available plans.' }) },
  { additionalProperties: false },
)

export const ItvProfileTokenSchema = t.Object(
  { profileToken: t.String({ description: 'The ITV profile token.' }) },
  { additionalProperties: false },
)

export const ItvProfileTokenRequestSchema = t.Object(
  { password: t.String({ description: 'The password.' }) },
  { additionalProperties: false },
)

export const ItvPurchaseSchema = t.Object(
  {
    customerId: t.Optional(t.String({ description: 'The identifier of user in payment system.' })),
    planId: t.String({ description: 'The identifier of subscription plan.' }),
    subscriptionId: t.Optional(
      t.String({ description: 'The identifier of subscription in payment system.' }),
    ),
  },
  { additionalProperties: false },
)

export const ItvPurchaseRequestSchema = t.Object(
  {
    cardToken: t.String({ description: 'The credit card token.' }),
    planId: t.String({ description: 'The identifier of the plan to purchase.' }),
    profileToken: t.String({ description: 'The ITV profile token.' }),
    voucher: t.Optional(t.String({ description: 'A coupon/voucher for a discount.' })),
  },
  { additionalProperties: false },
)

export const ItvPurchaseStrongRequestSchema = t.Object(
  {
    paymentMethodFromToken: t.Optional(t.String({ description: 'A paymentMethodFromToken.' })),
    paymentMethodId: t.Optional(t.String({ description: 'A paymentMethodId from Stripe.' })),
    planId: t.String({ description: 'The identifier of the plan to purchase.' }),
    profileToken: t.String({ description: 'The ITV profile token.' }),
    voucher: t.Optional(t.String({ description: 'A coupon/voucher for a discount.' })),
  },
  { additionalProperties: false },
)

export const ItvPurchaseStrongResponseSchema = t.Object(
  {
    clientSecret: t.Optional(t.String({ description: 'clientSecret.' })),
    customerId: t.Optional(t.String({ description: 'The identifier of user in payment system.' })),
    intentId: t.Optional(t.String({ description: 'IntentId.' })),
    intentType: t.Optional(t.String({ description: 'intentType.' })),
    planId: t.Optional(t.String({ description: 'The identifier of subscription plan.' })),
    status: t.Optional(t.String({ description: 'Status.' })),
    subscriptionId: t.Optional(
      t.String({ description: 'The identifier of subscription in payment system.' }),
    ),
  },
  { additionalProperties: false },
)

export const ItvPurchaseWithOfferRequestSchema = t.Object(
  {
    couponId: t.String({
      description:
        'A coupon/voucher for a discount. Can be retrieved from GET itv/voucher/{platform} endpoint',
    }),
    paymentMethodFromToken: t.Optional(t.String({ description: 'A paymentMethodFromToken.' })),
    paymentMethodId: t.Optional(t.String({ description: 'A paymentMethodId from Stripe.' })),
    planId: t.String({ description: 'The identifier of the plan to purchase.' }),
    profileToken: t.String({ description: 'The ITV profile token.' }),
  },
  { additionalProperties: false },
)

export const ItvPurchaseWithOfferResponseSchema = t.Object(
  {
    clientSecret: t.Optional(t.String({ description: 'clientSecret.' })),
    customerId: t.Optional(t.String({ description: 'The identifier of user in payment system.' })),
    intentId: t.Optional(t.String({ description: 'IntentId.' })),
    intentType: t.Optional(t.String({ description: 'intentType.' })),
    paymentMethodId: t.Optional(t.String({ description: 'Payment Method ID' })),
    status: t.Optional(t.String({ description: 'Status.' })),
    subscriptionId: t.Optional(
      t.String({ description: 'The identifier of subscription in payment system.' }),
    ),
  },
  { additionalProperties: false },
)

export const ItvRokuTransactionRequestSchema = t.Object(
  { profileToken: t.String({ description: 'The ITV profile token.' }) },
  { additionalProperties: false },
)

export const ItvSubscriptionFullPriceRenewalSchema = t.Object(
  {
    fullPriceRenewal: t.Boolean({ description: 'full price renewal state.' }),
    reason: t.String({ description: 'reason of full price renewal state.' }),
  },
  { additionalProperties: false },
)

export const ItvSubscriptionStateSchema = t.Object(
  {
    effective_entitlements: t.Array(ItvEntitlementSchema, {
      description: 'The array of entitlement objects.',
    }),
    failed_availability_checks: t.Array(t.String(), {
      description: 'The results of availability checks.',
    }),
    purchased: t.Array(t.String(), { description: 'The array of entitlement names.' }),
    source: t.String({ description: 'The payment provider (stripe/itunes)' }),
  },
  { additionalProperties: false },
)

export const ItvSubscriptionStatusResponseSchema = t.Object(
  {
    is_active: t.Boolean({
      description: 'Defines whether last payment intent was successful or not.',
    }),
  },
  { additionalProperties: false },
)

export const ItvUpdateIntentStrongRequestSchema = t.Object(
  {
    paymentMethodFromToken: t.Optional(t.String({ description: 'A paymentMethodFromToken.' })),
    paymentMethodId: t.Optional(t.String({ description: 'The paymentMethodId from Stripe.' })),
    profileToken: t.String({ description: 'The ITV profile token.' }),
  },
  { additionalProperties: false },
)

export const ItvUpdateIntentStrongResponseSchema = t.Object(
  {
    clientSecret: t.Optional(t.String({ description: 'ClientSecret.' })),
    intentId: t.Optional(t.String({ description: 'IntentId.' })),
    intentType: t.Optional(t.String({ description: 'IntentType.' })),
    status: t.Optional(t.String({ description: 'Status.' })),
  },
  { additionalProperties: false },
)

export const ItvUpdatePaymentStrongRequestSchema = t.Object(
  {
    paymentMethodFromToken: t.Optional(t.String({ description: 'A paymentMethodFromToken.' })),
    paymentMethodId: t.Optional(t.String({ description: 'The paymentMethodId from Stripe.' })),
    profileToken: t.String({ description: 'The ITV profile token.' }),
  },
  { additionalProperties: false },
)

export const ItvUpdateProfileRequestSchema = t.Object(
  {
    dateOfBirth: t.Optional(t.String({ description: 'The date of birth.' })),
    email: t.Optional(t.String({ description: 'The email address.' })),
    firstName: t.Optional(t.String({ description: 'Last name.' })),
    lastName: t.Optional(t.String({ description: 'First name.' })),
    postcode: t.Optional(t.String({ description: 'The postal code.' })),
    profileToken: t.String({ description: 'The ITV profile token.' }),
    title: t.Optional(t.String({ description: 'The title.' })),
  },
  { additionalProperties: false },
)

export const ItvUpgradePlanRequestSchema = t.Object(
  { planId: t.String({ description: 'The identifier of the plan to purchase.' }) },
  { additionalProperties: false },
)

export const ItvVoucherDisplaySchema = t.Object({
  currency: t.Optional(t.String({ description: 'Currency.' })),
  discountPrice: t.Optional(t.String({ description: 'Discount price.' })),
  duration: t.Optional(t.String({ description: 'Duration.' })),
  durationInMonths: t.Optional(t.Number({ format: 'integer', description: 'Duration in months.' })),
  headlineLabel: t.Optional(t.String({ description: 'Headline label.' })),
  initialCost: t.Optional(t.Number({ format: 'float', description: 'InitialCost.' })),
  longDescription: t.Optional(t.String({ description: 'Long description.' })),
  percentOff: t.Optional(t.Number({ format: 'float', description: 'Percent off.' })),
  savingLabel: t.Optional(t.String({ description: 'SavingLabel.' })),
  shortDescription: t.Optional(t.String({ description: 'Short description.' })),
})

export const ItvVoucherLinksHrefSchema = t.Object({
  href: t.String({ description: 'The voucher link.' }),
})

export const ItvVoucherLinksSchema = t.Object({
  redeem: ItvVoucherLinksHrefSchema,
  self: ItvVoucherLinksHrefSchema,
})

export const ItvVoucherSchema = t.Object(
  {
    display: ItvVoucherDisplaySchema,
    id: t.String({ description: 'The coupon/voucher.' }),
    links: ItvVoucherLinksSchema,
    offerType: t.UnionEnum(['stripe', 'talon one'], {
      description: 'The voucher offer type.',
      default: undefined,
    }),
  },
  { additionalProperties: false },
)

export const ItvVoucherRequestSchema = t.Object(
  { voucher: t.String({ description: 'The voucher.' }) },
  { additionalProperties: false },
)

export const MediaFileSchema = t.Object(
  {
    channels: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of audio channels.',
      }),
    ),
    deliveryType: t.UnionEnum(['Stream', 'Progressive', 'Download'], {
      description: 'The way in which the media file is delivered.',
      default: undefined,
    }),
    drm: t.String({
      description: "The type of drm used to encrypt the media. 'None' if unencrypted.",
    }),
    format: t.String({ description: 'The format the media was encoded in.' }),
    height: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The height of the video media.',
    }),
    language: t.String({ description: "The language code for the media, e.g. 'en'." }),
    name: t.String({ description: 'The name of the media file.' }),
    resolution: t.UnionEnum(['SD', 'HD-720', 'HD-1080', 'HD-4K', 'External', 'Unknown'], {
      description: 'The resolution of the video media.',
      default: undefined,
    }),
    url: t.String({ format: 'uri', description: 'The url to access the media file.' }),
    width: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The width of the video media.',
    }),
  },
  { additionalProperties: false },
)

export const NextPlaybackItemSchema = t.Object(
  {
    firstWatchedDate: t.Optional(
      t.Date({
        description:
          'Time when the item corresponding to the itemId passed in by the client was\nfirst watched by the user. Will be `undefined` if the user has never\nwatched the item.\n\nIt can be used to identify the scenario where the user has never watched a\nshow and we are suggesting they watch the first episode (i.e. it is\nmissing in this scenario)\n\n**This will only be populated when a `showId` is passed in**\n',
      }),
    ),
    lastWatchedDate: t.Optional(
      t.Date({
        description:
          'Time when the item corresponding to the itemId passed in by the client was\nlast watched by the user. Will be `undefined` if the user has never\nwatched the item.\n\nIt can be used to identify the scenario where the user has never watched a\nshow and we are suggesting they watch the first episode (i.e. it is\nmissing in this scenario)\n\n**This will only be populated when a `showId` is passed in**\n',
      }),
    ),
    next: t.Optional(ItemDetailSchema),
    sourceItemId: t.String({
      description: 'The id of the item used to determine the next item to play.',
    }),
    suggestionType: t.Optional(
      t.UnionEnum(['StartWatching', 'ContinueWatching', 'RestartWatching', 'Sequential', 'None'], {
        description:
          'Field indicating the type or reason behind the suggestion.\n\nId Type   | Show Watched Status| Value            | Description\n----------|--------------------|------------------|---------------------------------\nshowId    | Unwatched          | StartWatching    |\nshowId    | Completely watched | RestartWatching  |\nshowId    | Partly watched     | ContinueWatching | Suggested episode partly watched\nshowId    | Partly watched     | Sequential       | Suggested episode unwatched\nepisodeId | Any                | Sequential       | Next episode in show\n',
        default: undefined,
      }),
    ),
  },
  { additionalProperties: false },
)

export const PageEntrySchema = t.Object(
  {
    customFields: t.Optional(
      t.Object(
        {},
        { description: 'A map of custom fields defined by a curator for a page entry.' },
      ),
    ),
    id: t.String({ description: 'The unique identifier for a page entry.' }),
    images: t.Optional(
      t.Record(t.String(), t.String({ format: 'uri' }), {
        description:
          'The images for the page entry if any.\n\nFor example the images of an `ImageEntry`.\n',
      }),
    ),
    item: t.Optional(ItemSummarySchema),
    list: t.Optional(ItemListSchema),
    people: t.Optional(
      t.Array(PersonSchema, {
        description: "If 'type' is 'PeopleEntry' then this is the array of people to present.",
      }),
    ),
    template: t.String({
      description: 'Template type used to present the content of the PageEntry.',
    }),
    text: t.Optional(
      t.String({
        description: "If 'type' is 'TextEntry' then this is the text to be represented.",
      }),
    ),
    title: t.String({ description: 'The name of the Page Entry.' }),
    type: t.UnionEnum(
      [
        'ItemEntry',
        'ItemDetailEntry',
        'ListEntry',
        'ListDetailEntry',
        'UserEntry',
        'TextEntry',
        'ImageEntry',
        'CustomEntry',
        'PeopleEntry',
      ],
      {
        description:
          'The type of PageEntry. Used to help identify what type of content will be presented.',
        default: undefined,
      },
    ),
  },
  {
    additionalProperties: false,
    description:
      'Represents an entry of a Page.\nDefines what specific piece of content should be presented e.g. an Item or ItemList.\nAlso defines what visual template should be used to render that content.\n',
  },
)

export const PageMetadataSchema = t.Object(
  {
    description: t.Optional(t.String()),
    keywords: t.Optional(t.Array(t.String())),
    segments: t.Optional(t.Array(t.String())),
  },
  {
    additionalProperties: false,
    description: 'Metadata associated with a page. Primarily intended for SEO usage.',
  },
)

export const PageSchema = t.Intersect([
  PageSummarySchema,
  t.Object({
    customFields: t.Optional(
      t.Object({}, { description: 'A map of custom fields defined by a curator for a page.' }),
    ),
    entries: t.Array(PageEntrySchema, { description: 'Entries of a page' }),
    item: t.Optional(ItemDetailSchema),
    list: t.Optional(ItemListSchema),
    metadata: t.Optional(PageMetadataSchema),
    themes: t.Optional(t.Array(ThemeSchema)),
  }),
])

export const PasswordResetEmailRequestSchema = t.Object(
  {
    email: t.String({
      description: 'The email address of the primary account profile to reset the password for.',
    }),
  },
  { additionalProperties: false },
)

export const PasswordResetRequestSchema = t.Object(
  {
    password: t.String({ description: 'The new password for the account.' }),
    resetToken: t.String({ description: 'The ITV reset token.' }),
  },
  { additionalProperties: false },
)

export const PaymentMethodSchema = t.Object(
  {
    balance: t.Optional(
      t.Number({
        format: 'float',
        description: 'The balance of the wallet if the payment method is a wallet.',
      }),
    ),
    brand: t.Optional(
      t.UnionEnum(['Visa', 'MasterCard', 'AmericanExpress', 'Other'], {
        description: 'The brand of the card if the payment method is a card.',
        default: undefined,
      }),
    ),
    currency: t.Optional(
      t.String({
        description: 'The currency code of the wallet if the payment method is a wallet.',
      }),
    ),
    description: t.String({
      description:
        'A short description of a payment method.\n\nIf the payment method is of type `Wallet` this will be "My Wallet"\n\nFor `Card` type payment methods the format of this description may differ\ndepending on the payment gateway in use. In the case of Stripe, this will\nbe in the format "Visa (**** 4242, exp 08/19)"\n',
    }),
    expiryMonth: t.Optional(
      t.Number({
        format: 'int32',
        description: 'The expiry month of the card if the payment method is a card.',
      }),
    ),
    expiryYear: t.Optional(
      t.Number({
        format: 'int32',
        description: 'The expiry year of the card if the payment method is a card.',
      }),
    ),
    id: t.String({ description: 'The unique identifier of a payment method.' }),
    lastDigits: t.Optional(
      t.Number({
        format: 'int32',
        description:
          'The last digits of the card if the payment method is a card.\nDepending on the payment gateway in use this value may be undefined.\n',
      }),
    ),
    type: t.UnionEnum(['Card', 'Wallet'], {
      description: 'The type of payment method.',
      default: undefined,
    }),
  },
  { additionalProperties: false },
)

export const PlanPurchaseSchema = t.Object(
  {
    id: t.Optional(t.String({ description: 'The identifier of the purchased plan.' })),
    price: t.Optional(
      t.Number({ format: 'float', description: 'The price of the purchased plan.' }),
    ),
    subscriptionId: t.Optional(
      t.String({ description: 'The identifier of the subscription membership to the plan.' }),
    ),
    title: t.String({ description: 'The title of the purchased plan.' }),
    type: t.UnionEnum(['Free', 'Subscription'], {
      description: 'The type of plan purchased.',
      default: undefined,
    }),
  },
  { additionalProperties: false },
)

export const ProfileCreationRequestSchema = t.Object(
  {
    languageCode: t.Optional(
      t.String({
        description:
          'The code of the preferred language for the profile.\nMust be a valid ISO language code e.g. "en-US" and must match the code of\none of the languages specified in the app config.\nSee https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes\n',
      }),
    ),
    name: t.String({ minLength: 1, description: 'The unique name of the profile.' }),
    pinEnabled: t.Optional(
      t.Boolean({
        description:
          'Whether an account pin is required to enter the profile.\n\nIf no account pin is defined this has no impact.\n',
        default: false,
      }),
    ),
    purchaseEnabled: t.Optional(
      t.Boolean({
        description: 'Whether the profile can make purchases with the account payment options.',
        default: true,
      }),
    ),
    segments: t.Optional(
      t.Array(t.String(), { description: 'The segments a profile should be placed under' }),
    ),
  },
  { additionalProperties: false },
)

export const WatchedSchema = t.Object(
  {
    firstWatchedDate: t.Date(),
    isFullyWatched: t.Optional(
      t.Boolean({
        description: 'True - if the item is fully watched, False - otherwise.',
        default: false,
      }),
    ),
    itemId: t.Optional(t.String({ description: 'The id of the item watched.' })),
    lastWatchedDate: t.Date(),
    position: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The last playhead position watched for the item.',
    }),
  },
  { additionalProperties: false },
)

export const ProfileDetailSchema = t.Intersect([
  ProfileSummarySchema,
  t.Object({
    bookmarked: t.Record(t.String(), t.Date(), {
      description: 'A map of bookmarked itemIds => created date',
    }),
    rated: t.Record(
      t.String(),
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      { description: 'A map of rated itemIds => rating out of 10' },
    ),
    watched: t.Record(t.String(), WatchedSchema, {
      description: 'A map of watched itemIds => last watched position',
    }),
  }),
])

export const ProfileTokenRequestSchema = t.Object(
  {
    cookieType: t.Optional(
      t.UnionEnum(['Session', 'Persistent'], {
        description:
          "If you specify a cookie type then a content filter cookie will be returned\nalong with the token(s). This is only intended for web based clients which\nneed to pass the cookies to a server to render a page based on the user's\ncontent filters e.g subscription code.\n\nIf type `Session` the cookie will be session based.\nIf type `Persistent` the cookie will have a medium term lifespan.\nIf undefined no cookies will be set.\n",
        default: undefined,
      }),
    ),
    pin: t.Optional(t.String({ description: 'The pin associated with this profile, if any.' })),
    profileId: t.String({
      description: 'The id of the profile the token should grant access rights to.',
    }),
    scopes: t.Array(t.UnionEnum(['Catalog', 'Commerce', 'Settings'], { default: undefined }), {
      description: 'The scope(s) of the token(s) required.',
    }),
  },
  { additionalProperties: false },
)

export const ProfileUpdateRequestSchema = t.Object(
  {
    heroAutoplay: t.Optional(
      t.Boolean({ description: 'Sets the Hero row clip auto playback enabled' }),
    ),
    heroWithAudio: t.Optional(
      t.Boolean({ description: 'Sets the Hero row clip auto playback audio enabled' }),
    ),
    languageCode: t.Optional(
      t.String({
        description:
          'The code of the preferred language for the profile.\nMust be a valid ISO language code e.g. "en-US" and must match the code of\none of the languages specified in the app config.\nSee https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes\n',
      }),
    ),
    name: t.Optional(t.String({ minLength: 1, description: 'The unique name of the profile.' })),
    pinEnabled: t.Optional(
      t.Boolean({
        description:
          'Whether an account pin is required to enter the profile.\n\nIf no account pin is defined this has no impact.\n',
      }),
    ),
    purchaseEnabled: t.Optional(
      t.Boolean({
        description: 'Whether the profile can make purchases with the account payment options.',
      }),
    ),
    segments: t.Optional(
      t.Array(t.String(), { description: 'The segments a profile should be placed under' }),
    ),
  },
  { additionalProperties: false },
)

export const PurchaseSchema = t.Object(
  {
    authorizationDate: t.Optional(t.Date({ description: 'The date the purchase was authorized.' })),
    creationDate: t.Date({ description: 'The date the purchase was created.' }),
    currency: t.String({ description: 'The currency code used to make the purchase.' }),
    id: t.String({ description: 'The identifier of the purchase.' }),
    item: t.Optional(ItemPurchaseSchema),
    paymentMethodId: t.Optional(
      t.String({ description: 'The identifier of the payment method used to make the purchase.' }),
    ),
    plan: t.Optional(PlanPurchaseSchema),
    total: t.Number({ format: 'float', description: 'The total cost of the purchase.' }),
  },
  { additionalProperties: false },
)

export const PurchaseRequestSchema = t.Object(
  {
    itemId: t.Optional(
      t.String({
        description:
          'The identifier of the item to purchase.\nBoth `itemId` and `offerId` are required for item purchases.\n',
      }),
    ),
    offerId: t.Optional(
      t.String({
        description:
          'The identifier of the item offer to purchase.\nBoth `itemId` and `offerId` are required for item purchases.\n',
      }),
    ),
    paymentMethodId: t.Optional(
      t.String({
        description:
          'The identifier of the payment method to use.\nIf omitted, or if purchasing a plan, the default payment method will be used.\n',
      }),
    ),
    planId: t.Optional(t.String({ description: 'The identifier of the plan to purchase.' })),
  },
  { additionalProperties: false },
)

export const RegistrationRequestSchema = t.Object(
  {
    email: t.String(),
    firstName: t.Optional(t.String()),
    languageCode: t.Optional(
      t.String({
        description:
          'The code of the preferred language for the primary profile.\nMust be a valid ISO language code e.g. "en-US" and must match the code of\none of the languages specified in the app config.\nSee https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes\n',
      }),
    ),
    lastName: t.Optional(t.String()),
    marketing: t.Optional(
      t.Boolean({
        description: 'Whether to receive marketing material or not. Default to true.',
        default: true,
      }),
    ),
    password: t.String(),
    pin: t.Optional(t.String({ description: 'The primary account pin.' })),
    segments: t.Optional(
      t.Array(t.String(), { description: 'The segments to apply to the primary profile.' }),
    ),
  },
  { additionalProperties: false },
)

export const RokuPlanListItemSchema = t.Object(
  {
    amount: t.Number({
      format: 'float',
      description: 'The price of a plan. If a free plan then undefined.',
    }),
    currency: t.String({ description: 'The currency a plan is offered in.' }),
    description: t.String({ description: 'The textual description.' }),
    interval: t.UnionEnum(['day', 'week', 'month', 'year', 'none'], {
      description: 'The type of billing period used.',
      default: undefined,
    }),
    intervalCount: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Given the `interval` this is how frequently it will run. e.g. every 2 weeks.',
    }),
    nickname: t.String({ description: 'The title of a plan.' }),
    product: t.String({ description: 'The product of a plan.' }),
    productCode: t.String({ description: 'The identifier of a plan.' }),
    savingLabel: t.String({ description: 'NA.' }),
    trialPeriodDays: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'How many days a trial period runs for a plan. Only valid if `hasTrialPeriod` is true.',
    }),
  },
  { additionalProperties: false },
)

export const RokuPlansSchema = t.Object(
  {
    plans: t.Array(RokuPlanListItemSchema, { description: 'The list of available plans.' }),
    termsAndConditions: t.String({ description: 'Details of terms and conditions of the plan.' }),
  },
  { additionalProperties: false },
)

export const SamsungPreviewSectionTileSchema = t.Object(
  {
    action_data: t.String({
      description: 'Data to send to the application when the tile is clicked',
    }),
    display_from: t.Optional(t.Date({ description: 'Time to begin showing the tile' })),
    display_until: t.Optional(t.Date({ description: 'Time to stop showing the tile' })),
    image_ratio: t.String({
      description:
        'Thumbnail image aspect ratio\n  "16:9"\n  "4:3"\n  "1:1" (default)\n  "2:3"\n  The thumbnail height is fixed at 250 px on presentation.\n',
    }),
    image_url: t.String({ format: 'uri', description: 'Thumbnail image URL' }),
    is_playable: t.Boolean({
      description: 'If "true", a "Play" icon is shown over the thumbnail image',
    }),
    position: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Section position. If specified, sections are shown in ascending position order',
      }),
    ),
    subtitle: t.Optional(t.String({ description: 'Tile subtitle' })),
    title: t.Optional(t.String({ description: 'Tile title' })),
  },
  { additionalProperties: false },
)

export const SamsungPreviewSectionSchema = t.Object(
  {
    position: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Section position. If specified, sections are shown in ascending position order.',
      }),
    ),
    tiles: t.Array(SamsungPreviewSectionTileSchema, { description: 'Tiles within the section' }),
    title: t.Optional(t.String({ description: 'Section title' })),
  },
  { additionalProperties: false },
)

export const SamsungPreviewSchema = t.Object(
  {
    expires: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'For public preview only\nIf specified, the time at which the preview content is updated.\nThe time is at most 1 week into the future. By default, the preview\ncontent is updated every 10 minutes, whenever the TV is switched on,\nor the JSON file changes.\n',
      }),
    ),
    expires_only: t.Optional(
      t.Boolean({
        description:
          'For public preview only\nIf this value is "true", the preview content is updated only at\nthe time specified by the "expires" parameter.\n',
        default: false,
      }),
    ),
    sections: t.Array(SamsungPreviewSectionSchema, { description: 'Preview sections' }),
  },
  { additionalProperties: false },
)

export const SearchResultsSchema = t.Object(
  {
    items: t.Optional(ItemListSchema),
    movies: t.Optional(ItemListSchema),
    other: t.Optional(ItemListSchema),
    people: t.Optional(
      t.Array(PersonSchema, { description: 'The list of people relevant to the search term.' }),
    ),
    term: t.String({ description: 'The search term.' }),
    total: t.Integer({
      format: 'int32',
      minimum: 0,
      maximum: 2147483647,
      description: 'The total number of results.',
    }),
    tv: t.Optional(ItemListSchema),
  },
  { additionalProperties: false },
)

export const ServiceErrorSchema = t.Object(
  {
    code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'An optional code classifying the error. Should be taken in the context of the http status code.',
      }),
    ),
    message: t.String({ description: 'A description of the error.' }),
  },
  { additionalProperties: false },
)

export const SingleSignOnRequestSchema = t.Object(
  {
    cookieType: t.Optional(
      t.UnionEnum(['Session', 'Persistent'], {
        description:
          "If you specify a cookie type then a content filter cookie will be returned\nalong with the token(s). This is only intended for web based clients which\nneed to pass the cookies to a server to render a page based on the user's\ncontent filters e.g subscription code.\n\nIf type `Session` the cookie will be session based.\nIf type `Persistent` the cookie will have a medium term lifespan.\nIf undefined no cookies will be set.\n",
        default: undefined,
      }),
    ),
    linkAccounts: t.Optional(
      t.Boolean({
        description:
          'When a user attempts to sign in using single-sign-on, we may find an account created\npreviously through the manual sign up flow with the same email. If this is the\ncase then an option to link the two accounts can be made available.\n\nIf this flag is set to true then accounts will be linked automatically.\n\nIf this flag is not set or set to false and an existing account is found \nthen an http 401 with subcode `6001` will be returned. Client apps can then present the\noption to link the accounts. If the user decides to accept, then the same call\ncan be repeated with this flag set to true.\n',
      }),
    ),
    provider: t.Literal('Facebook', { description: 'The third party single-sign-on provider.' }),
    scopes: t.Optional(
      t.Array(
        t.UnionEnum(['Catalog', 'Commerce', 'Settings', 'Playback'], { default: undefined }),
        {
          description:
            'The scope(s) of the tokens required.\nFor each scope listed an Account and Profile token of that scope will be returned.\n',
        },
      ),
    ),
    token: t.String({
      description:
        'A token from the third party single-sign-on provider e.g. an identity token from Facebook.',
    }),
  },
  { additionalProperties: false },
)

export const SubscriptionDetailsSchema = t.Object(
  { itvData_purchased: t.Object({}, { description: 'The ITV purchased subscription data.' }) },
  { additionalProperties: false },
)

export const TokenRefreshRequestSchema = t.Object(
  {
    cookieType: t.Optional(
      t.UnionEnum(['Session', 'Persistent'], {
        description:
          "If you specify a cookie type then a content filter cookie will be returned\nalong with the token(s). This is only intended for web based clients which\nneed to pass the cookies to a server to render a page based on the user's\ncontent filters e.g subscription code.\n\nIf type `Session` the cookie will be session based.\nIf type `Persistent` the cookie will have a medium term lifespan.\nIf undefined no cookies will be set.\n",
        default: undefined,
      }),
    ),
    token: t.String({ description: 'The token to refresh.' }),
  },
  { additionalProperties: false },
)

export const UserRatingSchema = t.Object(
  {
    itemId: t.String({ description: 'The id of the item rated.' }),
    rating: t.Integer({
      format: 'int32',
      minimum: 1,
      maximum: 10,
      description: 'The rating out of 10',
    }),
  },
  { additionalProperties: false },
)
