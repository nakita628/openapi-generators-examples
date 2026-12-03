import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AccessTokenSchema = v.strictObject({
  accountCreated: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "When a `UserAccount` token is issued during a single-sign-on flow\na user may have been automatically registered if they didn't\nhave an account already. If this occurs then `accountCreated`\nwill be `true`.\n",
      ),
    ),
  ),
  expirationDate: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The timestamp this token expires.'),
  ),
  refreshable: v.pipe(
    v.boolean(),
    v.description('True if this token can be refreshed, false if not.'),
  ),
  type: v.pipe(v.picklist(['UserAccount', 'UserProfile']), v.description('The type of the token.')),
  value: v.pipe(v.string(), v.description('The token value used for authenticated requests.')),
})

export type AccessToken = v.InferOutput<typeof AccessTokenSchema>

export const AddressSchema = v.partial(
  v.strictObject({
    addressLine1: v.pipe(v.string(), v.description('The first line of the street address.')),
    addressLine2: v.pipe(v.string(), v.description('The second line of the street address.')),
    city: v.pipe(v.string(), v.description('The city name.')),
    country: v.pipe(v.string(), v.description('The country name or code.')),
    postcode: v.pipe(v.string(), v.description('The postal or zip code.')),
    state: v.pipe(v.string(), v.description('The state name or abbreviation.')),
  }),
)

export type Address = v.InferOutput<typeof AddressSchema>

export const ExclusionRuleSchema = v.pipe(
  v.partial(
    v.strictObject({
      description: v.string(),
      device: v.pipe(
        v.string(),
        v.description('The device type that the exclusion rules apply to.'),
      ),
      excludeAirplay: v.pipe(v.boolean(), v.description('Prevent airplay from an apple device.')),
      excludeChromecast: v.pipe(v.boolean(), v.description('Prevent chromecasting.')),
      excludeDelivery: v.picklist([
        'Stream',
        'Download',
        'StreamOrDownload',
        'ProgressiveDownload',
        'None',
      ]),
      excludeMinResolution: v.picklist(['SD', 'HD-720', 'HD-1080', 'HD-4K', 'External', 'Unknown']),
    }),
  ),
  v.description('Defines playback exclusion rules for an Offer or Entitlement.'),
)

export type ExclusionRule = v.InferOutput<typeof ExclusionRuleSchema>

export const OfferRightsSchema = v.pipe(
  v.object({
    deliveryType: v.picklist([
      'Stream',
      'Download',
      'StreamOrDownload',
      'ProgressiveDownload',
      'None',
    ]),
    exclusionRules: v.optional(
      v.pipe(v.array(ExclusionRuleSchema), v.description('Any specific playback exclusion rules.')),
    ),
    maxDownloads: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The maximum number of allowed downloads.'),
      ),
    ),
    maxPlays: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The maximum number of allowed plays.'),
      ),
    ),
    ownership: v.picklist(['Subscription', 'Free', 'Rent', 'Own', 'None']),
    playPeriod: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The length of time in minutes which the rental will last once played for the first time.',
        ),
      ),
    ),
    rentalPeriod: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The length of time in minutes which the rental will last once purchased.'),
      ),
    ),
    resolution: v.picklist(['SD', 'HD-720', 'HD-1080', 'HD-4K', 'External', 'Unknown']),
    scopes: v.array(v.string()),
  }),
  v.description('The base type for both Offer and Entitlement.'),
)

export type OfferRights = v.InferOutput<typeof OfferRightsSchema>

export const ClassificationSummarySchema = v.object({
  code: v.pipe(v.string(), v.description('The unique code for a classification.')),
  name: v.pipe(v.string(), v.description('The name of the classification for display.')),
})

export type ClassificationSummary = v.InferOutput<typeof ClassificationSummarySchema>

export const EntitlementSchema = v.intersect([
  OfferRightsSchema,
  v.partial(
    v.object({
      activationDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date of activation. If no date is defined the entitlement has not be activated.',
        ),
      ),
      classification: ClassificationSummarySchema,
      creationDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date the entitlement was created.'),
      ),
      expirationDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date the entitlement expires.'),
      ),
      itemId: v.pipe(v.string(), v.description('The id of the item this entitlement is for.')),
      itemType: v.pipe(
        v.picklist([
          'movie',
          'show',
          'season',
          'episode',
          'program',
          'link',
          'trailer',
          'channel',
          'customAsset',
        ]),
        v.description('The type of item this entitlement is for.'),
      ),
      mediaDuration: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The duration of the entitled media.'),
      ),
      planId: v.pipe(v.string(), v.description('The id of the plan this entitlement is for.')),
      playCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('How many times the media has been played.'),
      ),
      remainingDownloads: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('How many more downloads of this media are available.'),
      ),
    }),
  ),
])

export type Entitlement = v.InferOutput<typeof EntitlementSchema>

export const ProfileSummarySchema = v.object({
  color: v.optional(v.pipe(v.string(), v.description('Hex color value assigned to the profile.'))),
  heroAutoplay: v.optional(
    v.pipe(v.boolean(), v.description('Gets the Hero row clip auto playback enabled')),
  ),
  heroWithAudio: v.optional(
    v.pipe(v.boolean(), v.description('Gets the Hero row clip auto playback audio enabled')),
  ),
  id: v.pipe(v.string(), v.description('The id of the profile.')),
  isActive: v.pipe(
    v.boolean(),
    v.description(
      'Whether the profile is active or not.\n\n**DEPRECATED** - Always true. Inactive profiles are no longer returned.\n',
    ),
  ),
  languageCode: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The code of the preferred language for the profile.\nMust be a valid ISO language code e.g. "en-US" and must match the code of\none of the languages specified in the app config.\nSee https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes\n',
      ),
    ),
  ),
  marketingEnabled: v.pipe(
    v.boolean(),
    v.description(
      'Whether the profile has opted in or out of marketing material.\n\n**DEPRECATED** - Marketing material is no longer tied to profiles, only account. See `Account.marketingEnabled`.\n',
    ),
  ),
  maxRatingContentFilter: v.optional(ClassificationSummarySchema),
  minRatingPlaybackGuard: v.optional(ClassificationSummarySchema),
  name: v.pipe(v.string(), v.description('The unique name of the profile.')),
  pinEnabled: v.pipe(v.boolean(), v.description('Whether a pin is required to enter the profile.')),
  purchaseEnabled: v.pipe(
    v.boolean(),
    v.description('Whether the profile can make purchases with the account payment options.'),
  ),
  segments: v.pipe(
    v.array(v.string()),
    v.description('The segments a profile has been placed under'),
  ),
})

export type ProfileSummary = v.InferOutput<typeof ProfileSummarySchema>

export const SubscriptionSchema = v.strictObject({
  code: v.pipe(v.string(), v.description('The unique subscription code.')),
  endDate: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The end date of a subscription.\n\nAfter this date the subscription will become expired. If this is a recurring\nsubscription which has not been cancelled then the account holder will be\nautomatically charged and a new subscription will be activated.\n\nSome subscriptions may not have an end date, in which case this\nproperty will not exist.\n',
      ),
    ),
  ),
  id: v.optional(v.pipe(v.string(), v.description('Unique identifier for the subscription.'))),
  isTrialPeriod: v.pipe(
    v.boolean(),
    v.description('True if a subscription is in its trial period, false if not.'),
  ),
  planId: v.pipe(v.string(), v.description('The plan a subscription belongs to.')),
  startDate: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The start date of a subscription.'),
  ),
  status: v.pipe(
    v.picklist(['Active', 'Cancelled', 'Lapsed', 'Expired', 'None']),
    v.description('The status of a subscription.'),
  ),
})

export type Subscription = v.InferOutput<typeof SubscriptionSchema>

export const AccountSchema = v.pipe(
  v.looseObject({
    address: v.optional(AddressSchema),
    defaultPaymentInstrumentId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The id of the payment instrument to use by default for account transactions.\n\n **DEPRECATED** The property `defaultPaymentMethodId` is now preferred.\n',
        ),
      ),
    ),
    defaultPaymentMethodId: v.optional(
      v.pipe(
        v.string(),
        v.description('The id of the payment method to use by default for account transactions.'),
      ),
    ),
    emailVerified: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether the email address has been verified.\n\nUsers who receive an emailed verification url click the link to verify their email address.\n',
        ),
      ),
    ),
    entitlements: v.optional(
      v.pipe(
        v.array(EntitlementSchema),
        v.description('The list of entitlements to playback specific items.'),
      ),
    ),
    firstName: v.optional(
      v.pipe(v.string(), v.description('The first name of the account holder.')),
    ),
    id: v.pipe(v.string(), v.description('The id of the account.')),
    isFirstTimeSubscriber: v.optional(
      v.pipe(v.boolean(), v.description('Whether the account has the very first subscription.')),
    ),
    lastName: v.optional(v.pipe(v.string(), v.description('The last name of the account holder.'))),
    marketingEnabled: v.pipe(
      v.boolean(),
      v.description('Whether the account has opted in or out of marketing material.'),
    ),
    minRatingPlaybackGuard: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The classification rating defining the minimum rating level a user should be\nforced to enter the account pin code for playback. Anything at this rating\nlevel or above will require the pin for playback.\n\ne.g. AUOFLC-MA15+\n\nIf you want to disable this guard pass an empty string or `null`.\n',
        ),
      ),
    ),
    pinEnabled: v.pipe(
      v.boolean(),
      v.description('When an account level pin is defined this will be true.'),
    ),
    primaryProfileId: v.pipe(v.string(), v.description('The id of the primary profile.')),
    profiles: v.pipe(
      v.array(ProfileSummarySchema),
      v.description('The list of profiles under this account.'),
    ),
    segments: v.optional(
      v.pipe(v.array(v.string()), v.description('The segments an account has been placed under')),
    ),
    subscriptionCode: v.pipe(
      v.string(),
      v.description(
        'The active subscription code for an account.\n\nThe value of this should be passed to any endpoints accepting a `sub` query parameter.\n',
      ),
    ),
    subscriptions: v.optional(
      v.pipe(
        v.array(SubscriptionSchema),
        v.description('The list of subscriptions, if any, the account has signed up to.'),
      ),
    ),
    trackingEnabled: v.pipe(
      v.boolean(),
      v.description('Whether usage tracking is associated with the account or anonymous.'),
    ),
    usedFreeTrial: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether the account has used up their free trial period of a plan.'),
      ),
    ),
  }),
  v.check((input) => ['email'].every((key) => key in input)),
)

export type Account = v.InferOutput<typeof AccountSchema>

export const DeviceRegistrationWindowSchema = v.strictObject({
  endDate: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The end date of the current period.\n\nThis is based on the value of `startDate` plus the number of days defined by  `periodDays`.\n',
    ),
  ),
  limit: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('The maximum de/registrations that can be made in a period.'),
  ),
  periodDays: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('The number of days a de/registration period runs for.'),
  ),
  remaining: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('The remaining de/registrations that can be made in the current period.'),
  ),
  startDate: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The start date of the current period.\n\nThis is based on the earliest device de/registrations in the past N days, where\nN is defined by `periodDays`.\n\nIf no device has been de/registered then start date will be from the current date.\n',
    ),
  ),
})

export type DeviceRegistrationWindow = v.InferOutput<typeof DeviceRegistrationWindowSchema>

export const DeviceSchema = v.strictObject({
  id: v.pipe(
    v.string(),
    v.description('The unique identifier for this device e.g. serial number.'),
  ),
  name: v.pipe(v.string(), v.description('The human recognisable name for this device.')),
  registrationDate: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The date this device was registered.'),
  ),
  type: v.pipe(v.string(), v.description('The device type e.g. web_browser.')),
})

export type Device = v.InferOutput<typeof DeviceSchema>

export const AccountDevicesSchema = v.strictObject({
  deregistrationWindow: v.optional(DeviceRegistrationWindowSchema),
  devices: v.pipe(v.array(DeviceSchema), v.description('The array of registered playack devices.')),
  maxRegistered: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description(
      'The maximum number of playback devices that can be registered\nunder an account at a single time.\n\nIf there is no maximum defined this value will be `-1`.\n',
    ),
  ),
  registrationWindow: v.optional(DeviceRegistrationWindowSchema),
})

export type AccountDevices = v.InferOutput<typeof AccountDevicesSchema>

export const AccountNonceSchema = v.strictObject({
  value: v.pipe(v.string(), v.description('The nonce value.')),
})

export type AccountNonce = v.InferOutput<typeof AccountNonceSchema>

export const AccountTokenByCodeRequestSchema = v.strictObject({
  code: v.pipe(v.string(), v.description('The generated device authorization code.')),
  id: v.pipe(v.string(), v.description('The unique identifier for the device e.g. serial number.')),
  scopes: v.pipe(
    v.array(v.picklist(['Catalog', 'Commerce', 'Settings', 'Playback'])),
    v.description('The scope(s) of the token(s) required.'),
  ),
})

export type AccountTokenByCodeRequest = v.InferOutput<typeof AccountTokenByCodeRequestSchema>

export const AccountTokenRequestSchema = v.pipe(
  v.strictObject({
    cookieType: v.optional(
      v.pipe(
        v.picklist(['Session', 'Persistent']),
        v.description(
          "If you specify a cookie type then a content filter cookie will be returned\nalong with the token(s). This is only intended for web based clients which\nneed to pass the cookies to a server to render a page based on the user's\ncontent filters e.g subscription code.\n\nIf type `Session` the cookie will be session based.\nIf type `Persistent` the cookie will have a medium term lifespan.\nIf undefined no cookies will be set.\n",
        ),
      ),
    ),
    email: v.pipe(v.string(), v.description('The email associated with the account.')),
    password: v.pipe(v.string(), v.description('The password associated with the account.')),
    scopes: v.pipe(
      v.array(v.picklist(['Catalog', 'Commerce', 'Settings', 'Playback'])),
      v.description(
        'The scope(s) of the tokens required.\nFor each scope listed an Account and Profile token of that scope will be returned\n',
      ),
    ),
  }),
  v.metadata({ examples: [{ email: '', password: '', scopes: ['Catalog'] }] }),
)

export type AccountTokenRequest = v.InferOutput<typeof AccountTokenRequestSchema>

export const AccountUpdateRequestSchema = v.partial(
  v.strictObject({
    address: AddressSchema,
    defaultPaymentInstrumentId: v.pipe(
      v.string(),
      v.description(
        'The id of the payment instrument to use by default for account transactions.\n\n**DEPRECATED** The property `defaultPaymentMethodId` is now preferred.\n',
      ),
    ),
    defaultPaymentMethodId: v.pipe(
      v.string(),
      v.description('The id of the payment method to use by default for account transactions.'),
    ),
    firstName: v.pipe(v.string(), v.description('The first name of the account holder.')),
    lastName: v.pipe(v.string(), v.description('The last name of the account holder.')),
    minRatingPlaybackGuard: v.pipe(
      v.string(),
      v.description(
        'The classification rating defining the minimum rating level a user should be\nforced to enter the account pin code for playback. Anything at this rating\nlevel or above will require the pin for playback.\n\ne.g. AUOFLC-MA15+\n\nIf you want to disable this guard pass an empty string or `null`.\n',
      ),
    ),
    segments: v.pipe(
      v.array(v.string()),
      v.description('The segments an account should be placed under'),
    ),
    trackingEnabled: v.pipe(
      v.boolean(),
      v.description('Whether usage tracking is associated with an account or anonymous.'),
    ),
  }),
)

export type AccountUpdateRequest = v.InferOutput<typeof AccountUpdateRequestSchema>

export const AddPaymentMethodRequestSchema = v.strictObject({
  makeDefault: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Whether this payment method should become the account default when \nmaking purchases.\n\nNote that if this is the first payment method of type Card being added to an\naccount then it will become the default whether this property is true or false.\n',
      ),
    ),
  ),
  token: v.pipe(
    v.string(),
    v.description(
      'The payment provider token representing a payment method, obtained by\nsubmitting payment method details to your third party provider.\n',
    ),
  ),
  type: v.pipe(v.literal('Card'), v.description('The type of payment method.')),
})

export type AddPaymentMethodRequest = v.InferOutput<typeof AddPaymentMethodRequestSchema>

export const ClassificationSchema = v.intersect([
  ClassificationSummarySchema,
  v.object({
    advisoryText: v.optional(v.pipe(v.string(), v.description('Parental advisort text.'))),
    images: v.record(v.string(), v.pipe(v.string(), v.url())),
    level: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'The level of this classification when compared with its siblings.\nA higher level means a greater restriction.\nEach classification in a system should have a unique level.\n',
      ),
    ),
    system: v.pipe(v.string(), v.description('The parent system code of the classification.')),
  }),
])

export type Classification = v.InferOutput<typeof ClassificationSchema>

export const ThemeColorSchema = v.strictObject({
  name: v.pipe(v.string(), v.description('The name of the theme color.')),
  opacity: v.optional(
    v.pipe(
      v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
        v.minValue(0),
        v.maxValue(1),
      ),
      v.description(
        'The opacity of the theme color from 0 to 1.\n\nWhen omitted, no opacity level is to be applied to the color, or in other words we\nassume the color has an opacity of 1\n',
      ),
    ),
  ),
  value: v.pipe(v.string(), v.description('The hex value of the theme color.')),
})

export type ThemeColor = v.InferOutput<typeof ThemeColorSchema>

export const ThemeSchema = v.strictObject({
  colors: v.pipe(
    v.array(ThemeColorSchema),
    v.description('The list of colors defined for the theme.'),
  ),
  type: v.pipe(v.picklist(['Background', 'Text', 'Custom']), v.description('The type of theme.')),
})

export type Theme = v.InferOutput<typeof ThemeSchema>

export const AppConfigDisplaySchema = v.strictObject({
  themes: v.pipe(v.array(ThemeSchema), v.description('An array of globally configured themes.')),
})

export type AppConfigDisplay = v.InferOutput<typeof AppConfigDisplaySchema>

export const AppConfigGeneralSchema = v.partial(
  v.strictObject({
    currencyCode: v.pipe(v.string(), v.description('The currency code to target.')),
    customFields: v.pipe(v.any(), v.description('A map of custom configuration fields.')),
    defaultTimeZone: v.pipe(
      v.string(),
      v.description('The default time zone of the site. e.g. "Etc/GMT"'),
    ),
    facebookAppId: v.pipe(
      v.string(),
      v.description('The Facebook application id associated with an environment.'),
    ),
    gaToken: v.pipe(
      v.string(),
      v.description('A Google Analytics token to track applicaton user events.'),
    ),
    itemImageTypes: v.pipe(
      v.record(v.string(), v.string()),
      v.description('A map of default item image types where the key is the item types.'),
    ),
    mandatorySignIn: v.pipe(
      v.boolean(),
      v.description('Whether to require sign in for customers to access content.'),
    ),
    maxUserRating: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The maximum value allowed for user ratings.'),
    ),
    stripeKey: v.pipe(
      v.string(),
      v.description('The public Stripe key to use for payment transactions.'),
    ),
    websiteUrl: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description('The url of the primary website.'),
    ),
  }),
)

export type AppConfigGeneral = v.InferOutput<typeof AppConfigGeneralSchema>

export const LanguageSchema = v.strictObject({
  code: v.pipe(
    v.string(),
    v.description(
      'The ISO language code of the language e.g. "en-US".\nSee https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes\n',
    ),
  ),
  label: v.pipe(v.string(), v.description('Display label for the language.')),
  title: v.pipe(v.string(), v.description('Display title for the language.')),
})

export type Language = v.InferOutput<typeof LanguageSchema>

export const AppConfigI18nSchema = v.strictObject({
  languages: v.pipe(v.array(LanguageSchema), v.description('An array of available languages.')),
})

export type AppConfigI18n = v.InferOutput<typeof AppConfigI18nSchema>

export const AppConfigLinearSchema = v.partial(
  v.strictObject({
    scheduleCacheMaxAgeMinutes: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The maximum minutes of schedule cache time.'),
    ),
    viewingWindowDaysAfter: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Number of available upcoming day schedules.'),
    ),
    viewingWindowDaysBefore: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Number of available day schedules in the past.'),
    ),
  }),
)

export type AppConfigLinear = v.InferOutput<typeof AppConfigLinearSchema>

export const OfferSchema = v.intersect([
  OfferRightsSchema,
  v.object({
    availability: v.picklist(['Available', 'ComingSoon']),
    customFields: v.optional(
      v.pipe(v.any(), v.description('A map of custom fields defined by a curator for an offer.')),
    ),
    endDate: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    id: v.optional(v.string()),
    name: v.optional(v.string()),
    price: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    startDate: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    subscriptionCode: v.optional(
      v.pipe(
        v.string(),
        v.description('The code of the subscription this offer is offered under, if any.'),
      ),
    ),
  }),
])

export type Offer = v.InferOutput<typeof OfferSchema>

export const ItemSummarySchema = v.object({
  advisoryText: v.optional(
    v.pipe(
      v.string(),
      v.description('Advisory text about this item, related to the classification'),
    ),
  ),
  availableEpisodeCount: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The number of available episodes in the season, if the item is a season.'),
    ),
  ),
  availableSeasonCount: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The number of available seasons in the show, if the item is a show.'),
    ),
  ),
  averageUserRating: v.optional(
    v.pipe(
      v.pipe(v.number(), v.minValue(0)),
      v.description(
        'The average user rating.\nWhen based on user ratings from our system this will be out of 10.\n',
      ),
    ),
  ),
  badge: v.optional(v.pipe(v.string(), v.description('The badge this item has.'))),
  channelShortCode: v.optional(
    v.pipe(v.string(), v.description('The channel short code, if the item is a channel.')),
  ),
  classification: v.optional(ClassificationSummarySchema),
  contextualTitle: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'A contextually relative title to display after a parent title.\nMostly applicable to Season, Episode and Trailer.\n',
      ),
    ),
  ),
  customFields: v.optional(
    v.pipe(v.any(), v.description('A map of custom fields defined by a curator for an item.')),
  ),
  customId: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'A custom identifier for this item.\nFor example the id for this item under a different content system.\n',
      ),
    ),
  ),
  duration: v.optional(
    v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
      ),
      v.description('The duration of the media in seconds.'),
    ),
  ),
  episodeCount: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The number of episodes in the season, if the item is a season.'),
    ),
  ),
  episodeName: v.optional(v.pipe(v.string(), v.description('The full name of an episode.'))),
  episodeNumber: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The number of an episode, if the item is an episode.'),
    ),
  ),
  genres: v.optional(
    v.pipe(v.array(v.string()), v.description('The array of genres this item belongs to.')),
  ),
  hasClosedCaptions: v.optional(
    v.pipe(v.boolean(), v.description('Whether closed captioning is available.')),
  ),
  id: v.pipe(v.string(), v.description('Unique identifier for an Item')),
  images: v.optional(v.record(v.string(), v.pipe(v.string(), v.url()))),
  offers: v.optional(
    v.pipe(v.array(OfferSchema), v.description('The array of available offers for this item.')),
  ),
  path: v.pipe(
    v.string(),
    v.description(
      'The path to the detail page of this item. Can be used to load the item detail page via the /page endpoint.',
    ),
  ),
  releaseYear: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The year this item was released'),
    ),
  ),
  scopes: v.optional(v.pipe(v.array(v.string()), v.description('The scopes for this item'))),
  seasonId: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The identifier of the season this item belongs to, if the item is an episode.',
      ),
    ),
  ),
  seasonNumber: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The number of a season, if the item is a season.'),
    ),
  ),
  shortDescription: v.optional(
    v.pipe(v.string(), v.description('A truncated description of the item')),
  ),
  showId: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The identifier of the show this item belongs to, if the item is a season or episode.',
      ),
    ),
  ),
  showTitle: v.optional(v.string()),
  subtype: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Subtype of the item. Mainly used to identify different types when `type`\nis `customAsset`\n',
      ),
    ),
  ),
  tagline: v.optional(v.pipe(v.string(), v.description('The tagline of the item'))),
  themes: v.optional(
    v.pipe(v.array(ThemeSchema), v.description('Gets themes associated with the item')),
  ),
  title: v.pipe(v.string(), v.description('The display title of the item.')),
  type: v.pipe(
    v.picklist([
      'movie',
      'show',
      'season',
      'episode',
      'program',
      'link',
      'trailer',
      'channel',
      'customAsset',
    ]),
    v.description('The type of item'),
  ),
  watchPath: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The path to watch this item, if the item is a watchable type, e.g. a `movie`, `program` and `episode`.',
      ),
    ),
  ),
})

export type ItemSummary = v.InferOutput<typeof ItemSummarySchema>

export const ContinueWatchingListDataExpansionSchema = v.partial(
  v.strictObject({
    episode: ItemSummarySchema,
    season: ItemSummarySchema,
    show: ItemSummarySchema,
  }),
)

export type ContinueWatchingListDataExpansion = v.InferOutput<
  typeof ContinueWatchingListDataExpansionSchema
>

export const ContinueWatchingListDataSchema = v.pipe(
  v.partial(
    v.strictObject({
      itemInclusions: v.pipe(
        v.record(v.string(), ContinueWatchingListDataExpansionSchema),
        v.description(
          'Object where keys are itemIds for the items in the list and values are objects\ncontaining additional items (either episode/season/show) that were requested\nin the "include" query option.\n\nFor example if you request the ContinueWatching list with "season" items in\nthe list, you can specify `include=episode` and then the specific next episode\nwill be returned in this object.\n',
        ),
      ),
    }),
  ),
  v.description('List data for ContinueWatching List'),
)

export type ContinueWatchingListData = v.InferOutput<typeof ContinueWatchingListDataSchema>

export const ListDataSchema = v.pipe(
  v.partial(v.strictObject({ ContinueWatching: ContinueWatchingListDataSchema })),
  v.description(
    'Extra data to accompany ItemList content. The (single) key in the object is\nthe list name and the data changes depending on the list\n',
  ),
)

export type ListData = v.InferOutput<typeof ListDataSchema>

export const PaginationAuthSchema = v.object({
  scope: v.pipe(
    v.picklist(['Catalog', 'Commerce', 'Settings']),
    v.description('The token scope required.'),
  ),
  type: v.pipe(
    v.picklist(['UserAccount', 'UserProfile']),
    v.description('The token type required to load the list.'),
  ),
})

export type PaginationAuth = v.InferOutput<typeof PaginationAuthSchema>

export const PaginationOptionsSchema = v.partial(
  v.strictObject({
    completed: v.pipe(
      v.boolean(),
      v.description(
        "Items filtered by whether they've been fully watched or not.\n\nOnly available on the `/account/profile/watched/list` endpoint currently.\n",
      ),
    ),
    itemType: v.pipe(
      v.picklist([
        'movie',
        'show',
        'season',
        'episode',
        'program',
        'link',
        'trailer',
        'channel',
        'customAsset',
      ]),
      v.description('Specific item type filter.'),
    ),
    maxRating: v.pipe(
      v.string(),
      v.description("The maximum rating (inclusive) of items returned, e.g. 'AUOFLC-PG'."),
    ),
    order: v.pipe(v.picklist(['asc', 'desc']), v.description('The applied sort order if any.')),
    orderBy: v.pipe(
      v.picklist(['a-z', 'release-year', 'date-added']),
      v.description('The applied sort ordering property if any.'),
    ),
    pageSize: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The number of items to return in a list page.'),
    ),
  }),
)

export type PaginationOptions = v.InferOutput<typeof PaginationOptionsSchema>

export const PaginationSchema = v.strictObject({
  authorization: v.optional(PaginationAuthSchema),
  next: v.optional(
    v.pipe(v.string(), v.description('Path to load next page of data, or null if not available')),
  ),
  options: v.optional(PaginationOptionsSchema),
  page: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647), v.minValue(0)),
    v.description(
      'The current page number.\n\nA value of 0 indicates that the fist page has not yet been loaded. This is\nuseful when wanting to return the paging metadata to indicate how to\nload in the first page.\n',
    ),
  ),
  previous: v.optional(
    v.pipe(
      v.string(),
      v.description('Path to load previous page of data, or null if not available.'),
    ),
  ),
  size: v.optional(
    v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(-1),
      ),
      v.description(
        'The current page size.\n\nA value of -1 indicates that the size has not yet been determined. This may\narise when embedding secure list pagination info in a page which must be cached\nby a CDN. For example a Bookmarks list.\n',
      ),
    ),
  ),
  total: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(-1),
    ),
    v.description(
      'The total number of pages available given the current page size.\n\nA value of -1 indicates that the total has not yet been determined. This may\narise when embedding secure list pagination info in a page which must be cached\nby a CDN. For example a Bookmarks list.\n',
    ),
  ),
})

export type Pagination = v.InferOutput<typeof PaginationSchema>

export const ItemListSchema = v.pipe(
  v.strictObject({
    customFields: v.optional(
      v.pipe(v.any(), v.description('A map of custom fields defined by a curator for a list.')),
    ),
    description: v.optional(v.pipe(v.string(), v.description('A full description of this list.'))),
    id: v.pipe(v.string(), v.description('The id of this list')),
    images: v.optional(v.record(v.string(), v.pipe(v.string(), v.url()))),
    itemTypes: v.optional(
      v.pipe(
        v.array(
          v.picklist([
            'movie',
            'show',
            'season',
            'episode',
            'program',
            'link',
            'trailer',
            'channel',
            'customAsset',
          ]),
        ),
        v.description('The types of items in the list'),
      ),
    ),
    items: v.pipe(v.array(ItemSummarySchema), v.description('A list of items')),
    listData: v.optional(ListDataSchema),
    paging: PaginationSchema,
    parameter: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'If this list is parameterized, then this contains the parameter of the list in the format `name:value`.\nFor example the Movies Genre list will take a parameter `genre` with a given value. e.g. `genre:action` or `genre:drama`.',
        ),
      ),
    ),
    path: v.pipe(v.string(), v.description('The path of this list')),
    shortDescription: v.optional(
      v.pipe(v.string(), v.description('A short description of this list.')),
    ),
    size: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The total size of the list'),
    ),
    tagline: v.optional(v.pipe(v.string(), v.description('The tagline of the item.'))),
    themes: v.optional(v.array(ThemeSchema)),
    title: v.optional(v.pipe(v.string(), v.description('The title of this list'))),
  }),
  v.description('A pageable list of items.'),
)

export type ItemList = v.InferOutput<typeof ItemListSchema>

export const NavContentSchema = v.partial(
  v.object({
    imageType: v.pipe(
      v.string(),
      v.description(
        'The image type to target when rendering items of the list.\n\ne.g wallpaper, poster, hero3x1, logo.\n',
      ),
    ),
    list: ItemListSchema,
    title: v.pipe(v.string(), v.description('The title of the embedded navigation content.')),
  }),
)

export type NavContent = v.InferOutput<typeof NavContentSchema>

type NavEntryType = {
  children?: NavEntryType[] | undefined
  content?: v.InferOutput<typeof NavContentSchema> | undefined
  customFields?: { [key: string]: unknown } | undefined
  depth: number
  featured?: boolean | undefined
  icon?: string | undefined
  label?: string | undefined
  path?: string | undefined
}

export const NavEntrySchema: v.GenericSchema<NavEntryType> = v.strictObject({
  children: v.optional(
    v.pipe(v.array(v.lazy(() => NavEntrySchema)), v.description('Child nav entries.')),
  ),
  content: v.optional(NavContentSchema),
  customFields: v.optional(
    v.pipe(v.any(), v.description('A map of custom fields defined by a curator for a nav entry.')),
  ),
  depth: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647), v.minValue(0)),
    v.description('The depth of the NavEntry (top level is 0)'),
  ),
  featured: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'True if this is a featured menu item.\n\nFeatured menu items may have a more prominent presentation than others in the navigation.\n',
      ),
    ),
  ),
  icon: v.optional(v.pipe(v.string(), v.description('The icon for this nav entry.'))),
  label: v.optional(v.pipe(v.string(), v.description('The text label for this nav entry.'))),
  path: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "The path this nav entry links to.\nMay be undefined if the nav entry is not clickable e.g. a nav heading.\nIf the value begins with `http` then it's an external url.\n",
      ),
    ),
  ),
})

export type NavEntry = v.InferOutput<typeof NavEntrySchema>

export const NavigationSchema = v.strictObject({
  account: v.optional(NavEntrySchema),
  copyright: v.optional(v.pipe(v.string(), v.description('Copyright information.'))),
  customFields: v.optional(
    v.pipe(v.any(), v.description('A map of custom fields defined by a curator for navigation.')),
  ),
  footer: v.optional(NavEntrySchema),
  header: v.pipe(v.array(NavEntrySchema), v.description('The header navigation.')),
  mobile: v.optional(NavEntrySchema),
})

export type Navigation = v.InferOutput<typeof NavigationSchema>

export const AppConfigPlaybackSchema = v.strictObject({
  chainPlayCountdown: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description(
      'The number of seconds before autoplay of next video.\n\nIf set to 0 there will be no autoplay.\n',
    ),
  ),
  chainPlaySqueezeback: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description(
      'The number of seconds before the end of playback when the current video\nshould be minimized and user options are presented within the video player.\n\nIf set to 0 there will be no squeezeback.\n',
    ),
  ),
  chainPlayTimeout: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description(
      'The number of minutes of user inactivity before autoplay is paused.\n\nIf set to 0 there will be no autoplay timeout.\n',
    ),
  ),
  heartbeatFrequency: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('How often a heartbeat should be renewed during playback.'),
  ),
  viewEventPoints: v.pipe(
    v.array(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
    v.description(
      'An array of percentage points in which to fire off plabyack view events.\nFor example a value of 0.5 would indicate that an event should be\nfired when the user is half way through the video.\nOften known as quartiles when four equaly spread event points.\n',
    ),
  ),
})

export type AppConfigPlayback = v.InferOutput<typeof AppConfigPlaybackSchema>

export const PageSummarySchema = v.object({
  id: v.pipe(v.string(), v.description('Unique identifier for the page.')),
  isStatic: v.pipe(
    v.boolean(),
    v.description(
      "True if this page is static and doesn't have any dynamic content to load.\n\nStatic pages don't need to go back to the page endpoint to load page content\ninstead the page summary loaded with the sitemap should be enough to determine\nthe page template type and render based on this.\n",
    ),
  ),
  isSystemPage: v.pipe(
    v.boolean(),
    v.description(
      "True if this page is a system page type.\n\n**DEPRECATED** This property doesn't have any real use in client applications\nanymore so shouldn't be used. It especially shouldn't be used to determine if\na page is static or not. Use the `isStatic` property instead.\n",
    ),
  ),
  key: v.optional(v.pipe(v.string(), v.description('Key used to lookup a known page.'))),
  path: v.pipe(v.string(), v.description('Unique path for the page.')),
  template: v.pipe(
    v.string(),
    v.description('Identifier for of the page template to render this page.'),
  ),
  title: v.pipe(v.string(), v.description('Title of the page.')),
})

export type PageSummary = v.InferOutput<typeof PageSummarySchema>

export const PlanSchema = v.strictObject({
  alias: v.pipe(v.string(), v.description('An alias for a plan.')),
  benefits: v.pipe(
    v.array(v.string()),
    v.description('The list of benefits to display for a plan.'),
  ),
  billingPeriodFrequency: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description(
      'Given the `billingPeriodType` this is how frequently it will run. e.g. every 2 weeks.',
    ),
  ),
  billingPeriodType: v.pipe(
    v.picklist(['day', 'week', 'month', 'year', 'none']),
    v.description('The type of billing period used.'),
  ),
  currency: v.pipe(v.string(), v.description('The currency a plan is offered in.')),
  customFields: v.optional(
    v.pipe(v.any(), v.description('A map of custom fields defined by a curator for a plan.')),
  ),
  hasTrialPeriod: v.pipe(
    v.boolean(),
    v.description('True if a plan has a trial period, false if not.'),
  ),
  id: v.pipe(v.string(), v.description('The identifier of a plan.')),
  isActive: v.pipe(v.boolean(), v.description('True if a plan is active, false if its retired.')),
  isFeatured: v.pipe(
    v.boolean(),
    v.description('True if a plan should be highlighted as featured, false if not.'),
  ),
  isPrivate: v.pipe(
    v.boolean(),
    v.description(
      'True if a plan should not be presented in the primary plan options, false if not.',
    ),
  ),
  price: v.optional(
    v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The price of a plan. If a free plan then undefined.'),
    ),
  ),
  revenueType: v.pipe(
    v.picklist(['TVOD', 'SVOD']),
    v.description('The revenue type a plan targets.'),
  ),
  subscriptionCode: v.pipe(v.string(), v.description('The subscription code a plan targets.')),
  tagline: v.pipe(v.string(), v.description('The short tagline for a plan.')),
  termsAndConditions: v.pipe(v.string(), v.description('The terms and conditions for a plan.')),
  title: v.pipe(v.string(), v.description('The title of a plan.')),
  trialPeriodDays: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description(
      'How many days a trial period runs for a plan. Only valid if `hasTrialPeriod` is true.',
    ),
  ),
  type: v.pipe(v.picklist(['Free', 'Subscription']), v.description('The type of plan.')),
})

export type Plan = v.InferOutput<typeof PlanSchema>

export const AppConfigSubscriptionSchema = v.partial(
  v.strictObject({
    plans: v.pipe(
      v.array(PlanSchema),
      v.description('The available public plans a user can subscribe to.'),
    ),
  }),
)

export type AppConfigSubscription = v.InferOutput<typeof AppConfigSubscriptionSchema>

export const AppConfigSchema = v.partial(
  v.strictObject({
    classification: v.pipe(
      v.record(v.string(), ClassificationSchema),
      v.description('The map of classification ratings.'),
    ),
    display: AppConfigDisplaySchema,
    general: AppConfigGeneralSchema,
    i18n: AppConfigI18nSchema,
    linear: AppConfigLinearSchema,
    navigation: NavigationSchema,
    playback: AppConfigPlaybackSchema,
    sitemap: v.array(PageSummarySchema),
    subscription: AppConfigSubscriptionSchema,
  }),
)

export type AppConfig = v.InferOutput<typeof AppConfigSchema>

export const BookmarkSchema = v.strictObject({
  creationDate: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The date the bookmark was created.'),
  ),
  itemId: v.pipe(v.string(), v.description('The id of the item bookmarked.')),
})

export type Bookmark = v.InferOutput<typeof BookmarkSchema>

export const BtPlanListItemSchema = v.strictObject({
  amount: v.optional(
    v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The price of a plan. If a free plan then undefined.'),
    ),
  ),
  ctaText: v.pipe(v.string(), v.description('The textual description.')),
  currency: v.pipe(v.string(), v.description('The currency a plan is offered in.')),
  description: v.pipe(v.string(), v.description('The textual description.')),
  ees07PlanDescription: v.optional(v.string()),
  ees07PlanTitle: v.optional(v.string()),
  ees07Title: v.optional(v.string()),
  headerText: v.pipe(v.string(), v.description('The textual description.')),
  heroText: v.pipe(v.string(), v.description('The textual description.')),
  id: v.pipe(v.string(), v.description('The identifier of a plan.')),
  interval: v.optional(
    v.pipe(
      v.picklist(['day', 'week', 'month', 'year', 'none']),
      v.description('The type of billing period used.'),
    ),
  ),
  intervalCount: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Given the `interval` this is how frequently it will run. e.g. every 2 weeks.'),
    ),
  ),
  longText: v.pipe(v.string(), v.description('The textual description.')),
  nickname: v.pipe(v.string(), v.description('The title of a plan.')),
  noThanksText: v.optional(v.string()),
  product: v.pipe(v.string(), v.description('The product of a plan.')),
  switchingText: v.optional(v.string()),
  termsAndConditionsItunes: v.optional(v.string()),
  termsAndConditionsStripe: v.optional(v.string()),
  trialPeriodDays: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description(
      'How many days a trial period runs for a plan. Only valid if `hasTrialPeriod` is true.',
    ),
  ),
})

export type BtPlanListItem = v.InferOutput<typeof BtPlanListItemSchema>

export const BtPlansSchema = v.strictObject({
  plans: v.pipe(v.array(BtPlanListItemSchema), v.description('The list of available plans.')),
})

export type BtPlans = v.InferOutput<typeof BtPlansSchema>

export const BtValidateTokenResponseSchema = v.object({})

export type BtValidateTokenResponse = v.InferOutput<typeof BtValidateTokenResponseSchema>

export const ChangePasswordRequestSchema = v.strictObject({
  password: v.pipe(v.string(), v.description('The new password for the account.')),
  profileToken: v.pipe(v.string(), v.description('The ITV profile token.')),
})

export type ChangePasswordRequest = v.InferOutput<typeof ChangePasswordRequestSchema>

export const ChangePinRequestSchema = v.strictObject({
  pin: v.pipe(v.string(), v.description('The new pin to set.')),
})

export type ChangePinRequest = v.InferOutput<typeof ChangePinRequestSchema>

export const PersonSchema = v.object({
  name: v.pipe(v.string(), v.description('The name of the person.')),
  path: v.pipe(v.string(), v.description('The path to the person')),
})

export type Person = v.InferOutput<typeof PersonSchema>

export const CreditSchema = v.intersect([
  PersonSchema,
  v.object({
    character: v.optional(v.pipe(v.string(), v.description('The name of the character.'))),
    role: v.pipe(
      v.picklist([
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
      ]),
      v.description('The type of role the credit performed, e.g. actor.'),
    ),
  }),
])

export type Credit = v.InferOutput<typeof CreditSchema>

export const DeviceAuthorizationCodeSchema = v.strictObject({
  code: v.pipe(v.string(), v.description('The generated device authorization code.')),
})

export type DeviceAuthorizationCode = v.InferOutput<typeof DeviceAuthorizationCodeSchema>

export const DeviceRegistrationRequestSchema = v.strictObject({
  id: v.pipe(
    v.string(),
    v.description('The unique identifier for this device e.g. serial number.'),
  ),
  name: v.pipe(v.string(), v.description('A human recognisable name for this device.')),
  type: v.pipe(v.string(), v.description('The device type e.g. web_browser.')),
})

export type DeviceRegistrationRequest = v.InferOutput<typeof DeviceRegistrationRequestSchema>

export const EeBtEligibilitySchema = v.strictObject({
  eligible: v.pipe(v.boolean(), v.description('Whether or not user is eligible')),
  plan: v.optional(v.pipe(v.string(), v.description('The identifier of a plan.'))),
  source: v.optional(v.pipe(v.string(), v.description('Stripe etc.'))),
})

export type EeBtEligibility = v.InferOutput<typeof EeBtEligibilitySchema>

export const EeCreatePinRequestSchema = v.pipe(
  v.strictObject({
    accessToken: v.pipe(
      v.string(),
      v.description('EE API authorization Token received from GET /ee/token/create.'),
    ),
    msisdn: v.pipe(v.string(), v.description('The msisdn.')),
    trackingHeader: v.optional(v.pipe(v.string(), v.description('trackingHeader'))),
  }),
  v.metadata({
    examples: [
      {
        accessToken: 'wxg0fG4GQjBQVjAT0AhKxSkrxFbs',
        msisdn: '447931234567',
        trackingHeader: '1234E682-2C74-46A4-B8B3-5BBD3B3E165D',
      },
    ],
  }),
)

export type EeCreatePinRequest = v.InferOutput<typeof EeCreatePinRequestSchema>

export const EeCreatePinResponseSchema = v.strictObject({
  pinReference: v.pipe(v.string(), v.description('The pinReference.')),
  trackingHeader: v.pipe(v.string(), v.description('trackingHeader')),
})

export type EeCreatePinResponse = v.InferOutput<typeof EeCreatePinResponseSchema>

export const EeCreateTokenResponseSchema = v.pipe(
  v.strictObject({
    accessToken: v.optional(
      v.pipe(
        v.string(),
        v.description('The authentication token for later use to call EE endpoints.'),
      ),
    ),
    expiresIn: v.optional(v.number()),
    tokenType: v.optional(v.string()),
  }),
  v.check((input) => ['token'].every((key) => key in input)),
)

export type EeCreateTokenResponse = v.InferOutput<typeof EeCreateTokenResponseSchema>

export const EeIdentityRequestSchema = v.pipe(
  v.strictObject({
    accessToken: v.pipe(
      v.string(),
      v.description('EE API authorization Token received from GET /ee/token/create.'),
    ),
    sessionId: v.pipe(
      v.string(),
      v.description('The sessionId returned in the ee/session response.'),
    ),
  }),
  v.metadata({
    examples: [
      {
        accessToken: 'wxg0fG4GQjBQVjAT0AhKxSkrxFbs',
        sessionId: '7897E682-2C74-46A4-B8B3-5BBD3B3E165D',
      },
    ],
  }),
)

export type EeIdentityRequest = v.InferOutput<typeof EeIdentityRequestSchema>

export const EeIdentityResponseSchema = v.strictObject({
  brand: v.optional(v.pipe(v.string(), v.description('The operator brand.'))),
  brandCode: v.optional(v.pipe(v.string(), v.description('The brand code.'))),
  msisdn: v.pipe(v.string(), v.description('The msisdn.')),
  trackingHeader: v.pipe(v.string(), v.description('trackingHeader')),
})

export type EeIdentityResponse = v.InferOutput<typeof EeIdentityResponseSchema>

export const EeOfferItemSchema = v.strictObject({
  name: v.pipe(v.string(), v.description('The identifier of an offer.')),
})

export type EeOfferItem = v.InferOutput<typeof EeOfferItemSchema>

export const EeOffersRequestSchema = v.pipe(
  v.strictObject({
    accessToken: v.pipe(
      v.string(),
      v.description('EE API authorization Token received from GET /ee/token/create.'),
    ),
    msisdn: v.pipe(v.string(), v.description('The msisdn.')),
    trackingHeader: v.optional(v.pipe(v.string(), v.description('trackingHeader.'))),
  }),
  v.metadata({
    examples: [
      {
        accessToken: 'wxg0fG4GQjBQVjAT0AhKxSkrxFbs',
        msisdn: '447931234567',
        trackingHeader: '1234E682-2C74-46A4-B8B3-5BBD3B3E165D',
      },
    ],
  }),
)

export type EeOffersRequest = v.InferOutput<typeof EeOffersRequestSchema>

export const EeOffersResponseSchema = v.strictObject({
  eligibleOffers: v.pipe(v.array(EeOfferItemSchema), v.description('The list of eligible offers.')),
})

export type EeOffersResponse = v.InferOutput<typeof EeOffersResponseSchema>

export const EePlanListItemSchema = v.strictObject({
  amount: v.optional(
    v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The price of a plan. If a free plan then undefined.'),
    ),
  ),
  ctaText: v.pipe(v.string(), v.description('The textual description.')),
  currency: v.pipe(v.string(), v.description('The currency a plan is offered in.')),
  description: v.pipe(v.string(), v.description('The textual description.')),
  headerText: v.pipe(v.string(), v.description('The textual description.')),
  heroText: v.pipe(v.string(), v.description('The textual description.')),
  id: v.pipe(v.string(), v.description('The identifier of a plan.')),
  interval: v.optional(
    v.pipe(
      v.picklist(['day', 'week', 'month', 'year', 'none']),
      v.description('The type of billing period used.'),
    ),
  ),
  intervalCount: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Given the `interval` this is how frequently it will run. e.g. every 2 weeks.'),
    ),
  ),
  longText: v.pipe(v.string(), v.description('The textual description.')),
  nickname: v.pipe(v.string(), v.description('The title of a plan.')),
  product: v.pipe(v.string(), v.description('The product of a plan.')),
  trialPeriodDays: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description(
      'How many days a trial period runs for a plan. Only valid if `hasTrialPeriod` is true.',
    ),
  ),
})

export type EePlanListItem = v.InferOutput<typeof EePlanListItemSchema>

export const EePlansSchema = v.strictObject({
  plans: v.pipe(v.array(EePlanListItemSchema), v.description('The list of available plans.')),
})

export type EePlans = v.InferOutput<typeof EePlansSchema>

export const EeSessionIdRequestSchema = v.pipe(
  v.strictObject({
    accessToken: v.pipe(
      v.string(),
      v.description('EE API authorization Token received from GET /ee/token/create.'),
    ),
    clientIP: v.pipe(v.string(), v.description('The IP address of the requesting device.')),
  }),
  v.metadata({
    examples: [{ accessToken: 'xxxDDxBoHnNG1qYWutsRqE0dHxxx', clientIP: '123.456.789' }],
  }),
)

export type EeSessionIdRequest = v.InferOutput<typeof EeSessionIdRequestSchema>

export const EeSessionIdResponseSchema = v.strictObject({
  sessionId: v.pipe(v.string(), v.description('The assigned SessionId.')),
})

export type EeSessionIdResponse = v.InferOutput<typeof EeSessionIdResponseSchema>

export const EeValidatePinRequestSchema = v.pipe(
  v.strictObject({
    accessToken: v.pipe(
      v.string(),
      v.description('EE API authorization Token received from GET /ee/token/create.'),
    ),
    pin: v.pipe(v.string(), v.description('The pin entered by a user. 6 digits')),
    pinReference: v.pipe(v.string(), v.description('The pinReference.')),
    trackingHeader: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Tracking header to be able to search logs for a specific user requests. If not provided it will be generated. FE should store it for later user.',
        ),
      ),
    ),
  }),
  v.metadata({
    examples: [
      {
        accessToken: 'wxg0fG4GQjBQVjAT0AhKxSkrxFbs',
        pin: '123456',
        pinReference: '9897222307534',
        trackingHeader: '1234E682-2C74-46A4-B8B3-5BBD3B3E165D',
      },
    ],
  }),
)

export type EeValidatePinRequest = v.InferOutput<typeof EeValidatePinRequestSchema>

export const EeValidatePinResponseSchema = v.pipe(
  v.strictObject({
    pinValid: v.optional(v.pipe(v.string(), v.description('The validation status.'))),
    trackingHeader: v.pipe(v.string(), v.description('trackingHeader')),
  }),
  v.check((input) => ['validationStatus'].every((key) => key in input)),
)

export type EeValidatePinResponse = v.InferOutput<typeof EeValidatePinResponseSchema>

export const ItemClipFileSchema = v.looseObject({
  channels: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The number of audio channels.'),
    ),
  ),
  deliveryType: v.pipe(
    v.picklist(['Stream', 'Progressive', 'Download']),
    v.description('The way in which the media file is delivered.'),
  ),
  drm: v.pipe(
    v.string(),
    v.description("The type of drm used to encrypt the media. 'None' if unencrypted."),
  ),
  format: v.pipe(v.string(), v.description('The format the media was encoded in.')),
  height: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('The height of the video media.'),
  ),
  language: v.pipe(v.string(), v.description("The language code for the media, e.g. 'en'.")),
  name: v.pipe(v.string(), v.description('The name of the media file.')),
  resolution: v.pipe(
    v.picklist(['SD', 'HD-720', 'HD-1080', 'HD-4K', 'External', 'Unknown']),
    v.description('The resolution of the video media.'),
  ),
  url: v.pipe(v.pipe(v.string(), v.url()), v.description('The url to access the media file.')),
  width: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('The width of the video media.'),
  ),
})

export type ItemClipFile = v.InferOutput<typeof ItemClipFileSchema>

export const ItemClipFilesSchema = v.object({
  clips: v.pipe(v.array(ItemClipFileSchema), v.description('Array of item clip file.')),
  id: v.pipe(v.string(), v.description('Unique identifier for an Item')),
})

export type ItemClipFiles = v.InferOutput<typeof ItemClipFilesSchema>

export const ItemClipFilesListSchema = v.pipe(
  v.strictObject({ items: v.pipe(v.array(ItemClipFilesSchema), v.description('A list of items')) }),
  v.description('A list of items with its clip files.'),
)

export type ItemClipFilesList = v.InferOutput<typeof ItemClipFilesListSchema>

export const ItemCustomMetadataSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.description('The name of the custom metadata.')),
    value: v.pipe(v.string(), v.description('The value of the custom metadata.')),
  }),
  v.description('Custom metadata associated with an item.'),
)

export type ItemCustomMetadata = v.InferOutput<typeof ItemCustomMetadataSchema>

type ItemDetailType = v.InferOutput<typeof ItemSummarySchema> & {
  copyright?: string | undefined
  credits?: v.InferOutput<typeof CreditSchema>[] | undefined
  customMetadata?: v.InferOutput<typeof ItemCustomMetadataSchema>[] | undefined
  description?: string | undefined
  distributor?: string | undefined
  episodes?: v.InferOutput<typeof ItemListSchema> | undefined
  eventDate?: string | undefined
  genrePaths?: string[] | undefined
  location?: string | undefined
  season?: ItemDetailType | undefined
  seasons?: v.InferOutput<typeof ItemListSchema> | undefined
  show?: ItemDetailType | undefined
  totalUserRatings?: number | undefined
  trailers?: v.InferOutput<typeof ItemSummarySchema>[] | undefined
  venue?: string | undefined
}

export const ItemDetailSchema: v.GenericSchema<ItemDetailType> = v.intersect([
  ItemSummarySchema,
  v.partial(
    v.object({
      copyright: v.pipe(v.string(), v.description('Copyright information about this item')),
      credits: v.pipe(
        v.array(CreditSchema),
        v.description('A list of credits associated with this item.'),
      ),
      customMetadata: v.pipe(
        v.array(ItemCustomMetadataSchema),
        v.description(
          'An ordered list of custom name-value-pair item metadata.\n\nUsually displayed on an item detail page.\n',
        ),
      ),
      description: v.pipe(v.string(), v.description('The description of this item.')),
      distributor: v.pipe(v.string(), v.description('The distributor of this item.')),
      episodes: ItemListSchema,
      eventDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The optional date of an event.\nSpecific to a Program item type.\n'),
      ),
      genrePaths: v.pipe(
        v.array(v.string()),
        v.description(
          'An array of genre paths mapping to the values within the `genres` array from ItemSummary.\n',
        ),
      ),
      location: v.pipe(
        v.string(),
        v.description(
          'The optional location (e.g. city) of an event.\nSpecific to a Program item type.\n',
        ),
      ),
      season: v.lazy(() => ItemDetailSchema),
      seasons: ItemListSchema,
      show: v.lazy(() => ItemDetailSchema),
      totalUserRatings: v.pipe(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        v.description('The total number of users who have rated this item.'),
      ),
      trailers: v.pipe(
        v.array(ItemSummarySchema),
        v.description('A list of trailers associated with this item.'),
      ),
      venue: v.pipe(
        v.string(),
        v.description('The optional venue of an event.\nSpecific to a Program item type.\n'),
      ),
    }),
  ),
])

export type ItemDetail = v.InferOutput<typeof ItemDetailSchema>

export const ItemDownloadableSchema = v.object({
  downloadable: v.pipe(v.boolean(), v.description('is the item downloadable?')),
  id: v.pipe(v.string(), v.description('Unique identifier for an Item')),
})

export type ItemDownloadable = v.InferOutput<typeof ItemDownloadableSchema>

export const ItemDownloadableListSchema = v.pipe(
  v.strictObject({
    items: v.pipe(v.array(ItemDownloadableSchema), v.description('A list of items')),
  }),
  v.description('A list of items downloadable data.'),
)

export type ItemDownloadableList = v.InferOutput<typeof ItemDownloadableListSchema>

export const ItemDownloadableRequestSchema = v.pipe(
  v.strictObject({
    ids: v.pipe(v.string(), v.description('Comma-separated list of AXIS item ids.')),
  }),
  v.metadata({ examples: [{ ids: '1234,2345,3456' }] }),
)

export type ItemDownloadableRequest = v.InferOutput<typeof ItemDownloadableRequestSchema>

export const ItemPurchaseSchema = v.strictObject({
  id: v.pipe(v.string(), v.description('The identifier of the purchased item.')),
  ownership: v.pipe(
    v.picklist(['Subscription', 'Free', 'Rent', 'Own', 'None']),
    v.description('The ownership of the purchased item.'),
  ),
  resolution: v.pipe(
    v.picklist(['SD', 'HD-720', 'HD-1080', 'HD-4K', 'External', 'Unknown']),
    v.description('The resolution of the purchased item.'),
  ),
  title: v.pipe(v.string(), v.description('The title of the purchased item.')),
  type: v.pipe(
    v.picklist([
      'movie',
      'show',
      'season',
      'episode',
      'program',
      'link',
      'trailer',
      'channel',
      'customAsset',
    ]),
    v.description('The type of item purchased.'),
  ),
})

export type ItemPurchase = v.InferOutput<typeof ItemPurchaseSchema>

export const ItemScheduleSchema = v.looseObject({
  blackout: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'True if this schedule represents time when the channel is completely off air.',
      ),
    ),
  ),
  channelId: v.pipe(
    v.string(),
    v.description('The id of the channel item this schedule belongs to.'),
  ),
  endDate: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The date and time this schedule ends.'),
  ),
  featured: v.optional(
    v.pipe(v.boolean(), v.description('True if this is a featured item schedule.')),
  ),
  id: v.string(),
  live: v.optional(v.pipe(v.boolean(), v.description('True if this is a live event.'))),
  repeat: v.optional(
    v.pipe(
      v.boolean(),
      v.description('True if this has been aired previously on the same channel.'),
    ),
  ),
  startDate: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The date and time this schedule starts.'),
  ),
})

export type ItemSchedule = v.InferOutput<typeof ItemScheduleSchema>

export const ItemScheduleListSchema = v.strictObject({
  channelId: v.pipe(v.string(), v.description('The id of the channel the schedules belong to.')),
  endDate: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The date and time this list of schedules ends.'),
  ),
  schedules: v.pipe(v.array(ItemScheduleSchema), v.description('The list of item schedules.')),
  startDate: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The date and time this list of schedules starts.'),
  ),
})

export type ItemScheduleList = v.InferOutput<typeof ItemScheduleListSchema>

export const ItvAssignBtTokenRequestSchema = v.strictObject({
  profileToken: v.pipe(v.string(), v.description('The ITV profile token')),
  token: v.pipe(v.string(), v.description('The validated userToken.')),
})

export type ItvAssignBtTokenRequest = v.InferOutput<typeof ItvAssignBtTokenRequestSchema>

export const ItvAssignMsisdnRequestSchema = v.strictObject({
  eeProductId: v.pipe(v.string(), v.description('Product id from /ee/offers')),
  msisdn: v.pipe(v.string(), v.description('The validated msisdn.')),
  profileToken: v.pipe(v.string(), v.description('The ITV profile token')),
  trackingHeader: v.pipe(v.string(), v.description('trackingHeader')),
})

export type ItvAssignMsisdnRequest = v.InferOutput<typeof ItvAssignMsisdnRequestSchema>

export const ItvBillingHistoryRecordSchema = v.strictObject({
  card: v.pipe(v.object({}), v.description('The card info.')),
  charge: v.pipe(v.object({}), v.description('The amount charged.')),
  invoice: v.pipe(v.object({}), v.description('The object with invoice details.')),
  subscription: v.pipe(
    v.object({}),
    v.description('The object with subscription payment details.'),
  ),
})

export type ItvBillingHistoryRecord = v.InferOutput<typeof ItvBillingHistoryRecordSchema>

export const ItvBillingHistorySchema = v.strictObject({
  payment_history: v.pipe(
    v.array(ItvBillingHistoryRecordSchema),
    v.description('The array of objects with subscription payment details.'),
  ),
})

export type ItvBillingHistory = v.InferOutput<typeof ItvBillingHistorySchema>

export const ItvBillingHistoryRequestSchema = v.strictObject({
  profileToken: v.pipe(v.string(), v.description('The ITV profile token.')),
})

export type ItvBillingHistoryRequest = v.InferOutput<typeof ItvBillingHistoryRequestSchema>

export const ItvCancelSubscriptionRequestSchema = v.strictObject({
  profileToken: v.pipe(v.string(), v.description('The ITV profile token.')),
})

export type ItvCancelSubscriptionRequest = v.InferOutput<typeof ItvCancelSubscriptionRequestSchema>

export const ItvCardDetailsSchema = v.strictObject({
  card_type: v.pipe(v.string(), v.description('The payment card type (Visa/Mastercard/etc).')),
  exp_month: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('Expiry date month.'),
  ),
  exp_year: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('Expiry date year.'),
  ),
  last4: v.pipe(v.string(), v.description('The last 4 digit of card number.')),
})

export type ItvCardDetails = v.InferOutput<typeof ItvCardDetailsSchema>

export const ItvChangeCardDetailsRequestSchema = v.strictObject({
  cardToken: v.pipe(v.string(), v.description('The credit card token.')),
  profileToken: v.pipe(v.string(), v.description('The ITV profile token.')),
})

export type ItvChangeCardDetailsRequest = v.InferOutput<typeof ItvChangeCardDetailsRequestSchema>

export const ItvChangeEmailRequestSchema = v.strictObject({
  email: v.pipe(v.string(), v.description('New email address for account/profile.')),
  profileToken: v.pipe(v.string(), v.description('The ITV profile token.')),
})

export type ItvChangeEmailRequest = v.InferOutput<typeof ItvChangeEmailRequestSchema>

export const ItvChangeMarketingRequestSchema = v.strictObject({
  emailOptIn: v.pipe(
    v.boolean(),
    v.description('Updated marketing preferences for account/profile.'),
  ),
  profileToken: v.pipe(v.string(), v.description('The ITV profile token.')),
})

export type ItvChangeMarketingRequest = v.InferOutput<typeof ItvChangeMarketingRequestSchema>

export const ItvCurrentSubscriptionSchema = v.strictObject({
  cancelAtPeriodEnd: v.pipe(v.boolean(), v.description('The cancellation period end flag.')),
  collectionMethod: v.pipe(
    v.string(),
    v.description('The description of payment collection method.'),
  ),
  created: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('The creation timestamp.'),
  ),
  currentPeriodEnd: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('The end of period timestamp.'),
  ),
  currentPeriodStart: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('The start of period timestamp.'),
  ),
  plan: v.pipe(v.object({}), v.description('The plan used during subsribing.')),
  status: v.pipe(v.string(), v.description('The status of subscription.')),
})

export type ItvCurrentSubscription = v.InferOutput<typeof ItvCurrentSubscriptionSchema>

export const ItvDeleteAccountRequestSchema = v.strictObject({
  profileToken: v.pipe(v.string(), v.description('The ITV profile token.')),
})

export type ItvDeleteAccountRequest = v.InferOutput<typeof ItvDeleteAccountRequestSchema>

export const ItvEntitlementSchema = v.pipe(
  v.strictObject({
    card_type: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Start of subscription.'),
      ),
    ),
    expiry: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Expiry of subscription.'),
    ),
    plan: v.pipe(v.object({}), v.description('Purchased plan data.')),
    source: v.pipe(v.string(), v.description('Source platform of purchase.')),
    subscriptionId: v.pipe(v.string(), v.description('Id of subscription.')),
  }),
  v.check((input) => ['start'].every((key) => key in input)),
)

export type ItvEntitlement = v.InferOutput<typeof ItvEntitlementSchema>

export const ItvEntitlementCancelationSchema = v.strictObject({
  cancelled_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Cancelation datetime.'),
  ),
  itvId: v.pipe(v.string(), v.description('Itv internal id.')),
  source: v.pipe(v.string(), v.description('Source platform of cancelation.')),
  subscriptionId: v.pipe(v.string(), v.description('Id of subscription.')),
})

export type ItvEntitlementCancelation = v.InferOutput<typeof ItvEntitlementCancelationSchema>

export const ItvEntitlementCurrentSchema = v.strictObject({
  source: v.pipe(v.string(), v.description('one of “itunes”, “stripe”, “amazon”, “google”')),
})

export type ItvEntitlementCurrent = v.InferOutput<typeof ItvEntitlementCurrentSchema>

export const ItvEntitlementPlanSchema = v.strictObject({
  cost: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('Source platform of purchase.'),
  ),
  interval: v.pipe(
    v.picklist(['day', 'week', 'month', 'year', 'none']),
    v.description('The type of billing period used.'),
  ),
  trialLength: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('Given the `interval` this is how frequently it will run. e.g. every 2 weeks.'),
  ),
  type: v.pipe(v.string(), v.description('Type of the plan.')),
})

export type ItvEntitlementPlan = v.InferOutput<typeof ItvEntitlementPlanSchema>

export const ItvEntitlementsHistorySchema = v.strictObject({
  cancellations: v.pipe(
    v.array(ItvEntitlementCancelationSchema),
    v.description('The results of availability checks.'),
  ),
  entitlements: v.pipe(
    v.array(ItvEntitlementSchema),
    v.description('The results of availability checks.'),
  ),
})

export type ItvEntitlementsHistory = v.InferOutput<typeof ItvEntitlementsHistorySchema>

export const ItvFeatureFlagSchema = v.strictObject({
  enabled: v.pipe(v.boolean(), v.description('Is the feature enabled?')),
  flag: v.optional(v.pipe(v.string(), v.description('Feature flag data.'))),
})

export type ItvFeatureFlag = v.InferOutput<typeof ItvFeatureFlagSchema>

export const ItvGetCardDetailsRequestSchema = v.strictObject({
  profileToken: v.pipe(v.string(), v.description('The ITV profile token.')),
})

export type ItvGetCardDetailsRequest = v.InferOutput<typeof ItvGetCardDetailsRequestSchema>

export const ItvGetDiscountResponseSchema = v.strictObject({
  currency: v.optional(v.pipe(v.string(), v.description('Payment currency.'))),
  description: v.optional(v.pipe(v.string(), v.description('Description'))),
  headline: v.optional(v.pipe(v.string(), v.description('Headline'))),
  id: v.pipe(v.string(), v.description('The if of a discount for a user.')),
  initialCost: v.optional(v.pipe(v.number(), v.description('The initial cost.'))),
  longDescription: v.optional(v.pipe(v.string(), v.description('Long description'))),
  nickname: v.optional(v.pipe(v.string(), v.description('Discount nickname.'))),
  offerdurationperiod: v.optional(
    v.pipe(v.string(), v.description('How long the descount will be valid for.')),
  ),
  shortDescription: v.optional(v.pipe(v.string(), v.description('Short description'))),
})

export type ItvGetDiscountResponse = v.InferOutput<typeof ItvGetDiscountResponseSchema>

export const ItvGooglePaySubscriptionRequestSchema = v.strictObject({
  purchaseToken: v.pipe(v.string(), v.description('the unique identifier for this purchase')),
  subscriptionItem: v.pipe(v.string(), v.description('the SKU of the item from the play console')),
})

export type ItvGooglePaySubscriptionRequest = v.InferOutput<
  typeof ItvGooglePaySubscriptionRequestSchema
>

export const ItvHadEntitlementSchema = v.strictObject({
  hasHadEntitlements: v.pipe(
    v.boolean(),
    v.description('whether the user has been previously entitlement'),
  ),
})

export type ItvHadEntitlement = v.InferOutput<typeof ItvHadEntitlementSchema>

export const ItvPinAuthRequestSchema = v.strictObject({
  cookieType: v.optional(
    v.pipe(
      v.picklist(['Session', 'Persistent']),
      v.description(
        "If you specify a cookie type then a content filter cookie will be returned\nalong with the token(s). This is only intended for web based clients which\nneed to pass the cookies to a server to render a page based on the user's\ncontent filters e.g subscription code.\n\nIf type `Session` the cookie will be session based.\nIf type `Persistent` the cookie will have a medium term lifespan.\nIf undefined no cookies will be set.\n",
      ),
    ),
  ),
  pin: v.pipe(v.string(), v.description('The 4-digit parental control pin.')),
  scopes: v.optional(
    v.pipe(
      v.array(v.picklist(['Catalog', 'Commerce', 'Settings', 'Playback'])),
      v.description('The scope(s) of the token(s) required.'),
    ),
  ),
})

export type ItvPinAuthRequest = v.InferOutput<typeof ItvPinAuthRequestSchema>

export const ItvPlanListItemSchema = v.strictObject({
  amount: v.pipe(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
    v.description('The price of a plan. If a free plan then undefined.'),
  ),
  currency: v.pipe(v.string(), v.description('The currency a plan is offered in.')),
  description: v.pipe(v.string(), v.description('The textual description.')),
  id: v.pipe(v.string(), v.description('The identifier of a plan.')),
  interval: v.pipe(
    v.picklist(['day', 'week', 'month', 'year', 'none']),
    v.description('The type of billing period used.'),
  ),
  intervalCount: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('Given the `interval` this is how frequently it will run. e.g. every 2 weeks.'),
  ),
  nickname: v.pipe(v.string(), v.description('The title of a plan.')),
  product: v.pipe(v.string(), v.description('The product description.')),
  savingLabel: v.optional(v.pipe(v.string(), v.description('The saving label.'))),
  switchingText: v.optional(v.pipe(v.string(), v.description('The text to switch for.'))),
  trialPeriodDays: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'How many days a trial period runs for a plan. Only valid if `hasTrialPeriod` is true.',
      ),
    ),
  ),
})

export type ItvPlanListItem = v.InferOutput<typeof ItvPlanListItemSchema>

export const ItvPlansSchema = v.strictObject({
  plans: v.pipe(v.array(ItvPlanListItemSchema), v.description('The list of available plans.')),
})

export type ItvPlans = v.InferOutput<typeof ItvPlansSchema>

export const ItvProfileTokenSchema = v.strictObject({
  profileToken: v.pipe(v.string(), v.description('The ITV profile token.')),
})

export type ItvProfileToken = v.InferOutput<typeof ItvProfileTokenSchema>

export const ItvProfileTokenRequestSchema = v.strictObject({
  password: v.pipe(v.string(), v.description('The password.')),
})

export type ItvProfileTokenRequest = v.InferOutput<typeof ItvProfileTokenRequestSchema>

export const ItvPurchaseSchema = v.strictObject({
  customerId: v.optional(
    v.pipe(v.string(), v.description('The identifier of user in payment system.')),
  ),
  planId: v.pipe(v.string(), v.description('The identifier of subscription plan.')),
  subscriptionId: v.optional(
    v.pipe(v.string(), v.description('The identifier of subscription in payment system.')),
  ),
})

export type ItvPurchase = v.InferOutput<typeof ItvPurchaseSchema>

export const ItvPurchaseRequestSchema = v.strictObject({
  cardToken: v.pipe(v.string(), v.description('The credit card token.')),
  planId: v.pipe(v.string(), v.description('The identifier of the plan to purchase.')),
  profileToken: v.pipe(v.string(), v.description('The ITV profile token.')),
  voucher: v.optional(v.pipe(v.string(), v.description('A coupon/voucher for a discount.'))),
})

export type ItvPurchaseRequest = v.InferOutput<typeof ItvPurchaseRequestSchema>

export const ItvPurchaseStrongRequestSchema = v.strictObject({
  paymentMethodFromToken: v.optional(
    v.pipe(v.string(), v.description('A paymentMethodFromToken.')),
  ),
  paymentMethodId: v.optional(v.pipe(v.string(), v.description('A paymentMethodId from Stripe.'))),
  planId: v.pipe(v.string(), v.description('The identifier of the plan to purchase.')),
  profileToken: v.pipe(v.string(), v.description('The ITV profile token.')),
  voucher: v.optional(v.pipe(v.string(), v.description('A coupon/voucher for a discount.'))),
})

export type ItvPurchaseStrongRequest = v.InferOutput<typeof ItvPurchaseStrongRequestSchema>

export const ItvPurchaseStrongResponseSchema = v.partial(
  v.strictObject({
    clientSecret: v.pipe(v.string(), v.description('clientSecret.')),
    customerId: v.pipe(v.string(), v.description('The identifier of user in payment system.')),
    intentId: v.pipe(v.string(), v.description('IntentId.')),
    intentType: v.pipe(v.string(), v.description('intentType.')),
    planId: v.pipe(v.string(), v.description('The identifier of subscription plan.')),
    status: v.pipe(v.string(), v.description('Status.')),
    subscriptionId: v.pipe(
      v.string(),
      v.description('The identifier of subscription in payment system.'),
    ),
  }),
)

export type ItvPurchaseStrongResponse = v.InferOutput<typeof ItvPurchaseStrongResponseSchema>

export const ItvPurchaseWithOfferRequestSchema = v.strictObject({
  couponId: v.pipe(
    v.string(),
    v.description(
      'A coupon/voucher for a discount. Can be retrieved from GET itv/voucher/{platform} endpoint',
    ),
  ),
  paymentMethodFromToken: v.optional(
    v.pipe(v.string(), v.description('A paymentMethodFromToken.')),
  ),
  paymentMethodId: v.optional(v.pipe(v.string(), v.description('A paymentMethodId from Stripe.'))),
  planId: v.pipe(v.string(), v.description('The identifier of the plan to purchase.')),
  profileToken: v.pipe(v.string(), v.description('The ITV profile token.')),
})

export type ItvPurchaseWithOfferRequest = v.InferOutput<typeof ItvPurchaseWithOfferRequestSchema>

export const ItvPurchaseWithOfferResponseSchema = v.partial(
  v.strictObject({
    clientSecret: v.pipe(v.string(), v.description('clientSecret.')),
    customerId: v.pipe(v.string(), v.description('The identifier of user in payment system.')),
    intentId: v.pipe(v.string(), v.description('IntentId.')),
    intentType: v.pipe(v.string(), v.description('intentType.')),
    paymentMethodId: v.pipe(v.string(), v.description('Payment Method ID')),
    status: v.pipe(v.string(), v.description('Status.')),
    subscriptionId: v.pipe(
      v.string(),
      v.description('The identifier of subscription in payment system.'),
    ),
  }),
)

export type ItvPurchaseWithOfferResponse = v.InferOutput<typeof ItvPurchaseWithOfferResponseSchema>

export const ItvRokuTransactionRequestSchema = v.strictObject({
  profileToken: v.pipe(v.string(), v.description('The ITV profile token.')),
})

export type ItvRokuTransactionRequest = v.InferOutput<typeof ItvRokuTransactionRequestSchema>

export const ItvSubscriptionFullPriceRenewalSchema = v.strictObject({
  fullPriceRenewal: v.pipe(v.boolean(), v.description('full price renewal state.')),
  reason: v.pipe(v.string(), v.description('reason of full price renewal state.')),
})

export type ItvSubscriptionFullPriceRenewal = v.InferOutput<
  typeof ItvSubscriptionFullPriceRenewalSchema
>

export const ItvSubscriptionStateSchema = v.strictObject({
  effective_entitlements: v.pipe(
    v.array(ItvEntitlementSchema),
    v.description('The array of entitlement objects.'),
  ),
  failed_availability_checks: v.pipe(
    v.array(v.string()),
    v.description('The results of availability checks.'),
  ),
  purchased: v.pipe(v.array(v.string()), v.description('The array of entitlement names.')),
  source: v.pipe(v.string(), v.description('The payment provider (stripe/itunes)')),
})

export type ItvSubscriptionState = v.InferOutput<typeof ItvSubscriptionStateSchema>

export const ItvSubscriptionStatusResponseSchema = v.strictObject({
  is_active: v.pipe(
    v.boolean(),
    v.description('Defines whether last payment intent was successful or not.'),
  ),
})

export type ItvSubscriptionStatusResponse = v.InferOutput<
  typeof ItvSubscriptionStatusResponseSchema
>

export const ItvUpdateIntentStrongRequestSchema = v.strictObject({
  paymentMethodFromToken: v.optional(
    v.pipe(v.string(), v.description('A paymentMethodFromToken.')),
  ),
  paymentMethodId: v.optional(
    v.pipe(v.string(), v.description('The paymentMethodId from Stripe.')),
  ),
  profileToken: v.pipe(v.string(), v.description('The ITV profile token.')),
})

export type ItvUpdateIntentStrongRequest = v.InferOutput<typeof ItvUpdateIntentStrongRequestSchema>

export const ItvUpdateIntentStrongResponseSchema = v.partial(
  v.strictObject({
    clientSecret: v.pipe(v.string(), v.description('ClientSecret.')),
    intentId: v.pipe(v.string(), v.description('IntentId.')),
    intentType: v.pipe(v.string(), v.description('IntentType.')),
    status: v.pipe(v.string(), v.description('Status.')),
  }),
)

export type ItvUpdateIntentStrongResponse = v.InferOutput<
  typeof ItvUpdateIntentStrongResponseSchema
>

export const ItvUpdatePaymentStrongRequestSchema = v.strictObject({
  paymentMethodFromToken: v.optional(
    v.pipe(v.string(), v.description('A paymentMethodFromToken.')),
  ),
  paymentMethodId: v.optional(
    v.pipe(v.string(), v.description('The paymentMethodId from Stripe.')),
  ),
  profileToken: v.pipe(v.string(), v.description('The ITV profile token.')),
})

export type ItvUpdatePaymentStrongRequest = v.InferOutput<
  typeof ItvUpdatePaymentStrongRequestSchema
>

export const ItvUpdateProfileRequestSchema = v.strictObject({
  dateOfBirth: v.optional(v.pipe(v.string(), v.description('The date of birth.'))),
  email: v.optional(v.pipe(v.string(), v.description('The email address.'))),
  firstName: v.optional(v.pipe(v.string(), v.description('Last name.'))),
  lastName: v.optional(v.pipe(v.string(), v.description('First name.'))),
  postcode: v.optional(v.pipe(v.string(), v.description('The postal code.'))),
  profileToken: v.pipe(v.string(), v.description('The ITV profile token.')),
  title: v.optional(v.pipe(v.string(), v.description('The title.'))),
})

export type ItvUpdateProfileRequest = v.InferOutput<typeof ItvUpdateProfileRequestSchema>

export const ItvUpgradePlanRequestSchema = v.strictObject({
  planId: v.pipe(v.string(), v.description('The identifier of the plan to purchase.')),
})

export type ItvUpgradePlanRequest = v.InferOutput<typeof ItvUpgradePlanRequestSchema>

export const ItvVoucherDisplaySchema = v.pipe(
  v.looseObject({
    currency: v.optional(v.pipe(v.string(), v.description('Currency.'))),
    discountPrice: v.optional(v.pipe(v.string(), v.description('Discount price.'))),
    duration: v.optional(v.pipe(v.string(), v.description('Duration.'))),
    durationInMonths: v.optional(v.pipe(v.number(), v.description('Duration in months.'))),
    headlineLabel: v.optional(v.pipe(v.string(), v.description('Headline label.'))),
    initialCost: v.optional(
      v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('InitialCost.'),
      ),
    ),
    longDescription: v.optional(v.pipe(v.string(), v.description('Long description.'))),
    percentOff: v.optional(
      v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('Percent off.'),
      ),
    ),
    savingLabel: v.optional(v.pipe(v.string(), v.description('SavingLabel.'))),
    shortDescription: v.optional(v.pipe(v.string(), v.description('Short description.'))),
  }),
  v.check((input) => ['type'].every((key) => key in input)),
)

export type ItvVoucherDisplay = v.InferOutput<typeof ItvVoucherDisplaySchema>

export const ItvVoucherLinksHrefSchema = v.looseObject({
  href: v.pipe(v.string(), v.description('The voucher link.')),
})

export type ItvVoucherLinksHref = v.InferOutput<typeof ItvVoucherLinksHrefSchema>

export const ItvVoucherLinksSchema = v.looseObject({
  redeem: ItvVoucherLinksHrefSchema,
  self: ItvVoucherLinksHrefSchema,
})

export type ItvVoucherLinks = v.InferOutput<typeof ItvVoucherLinksSchema>

export const ItvVoucherSchema = v.strictObject({
  display: ItvVoucherDisplaySchema,
  id: v.pipe(v.string(), v.description('The coupon/voucher.')),
  links: ItvVoucherLinksSchema,
  offerType: v.pipe(v.picklist(['stripe', 'talon one']), v.description('The voucher offer type.')),
})

export type ItvVoucher = v.InferOutput<typeof ItvVoucherSchema>

export const ItvVoucherRequestSchema = v.strictObject({
  voucher: v.pipe(v.string(), v.description('The voucher.')),
})

export type ItvVoucherRequest = v.InferOutput<typeof ItvVoucherRequestSchema>

export const MediaFileSchema = v.strictObject({
  channels: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The number of audio channels.'),
    ),
  ),
  deliveryType: v.pipe(
    v.picklist(['Stream', 'Progressive', 'Download']),
    v.description('The way in which the media file is delivered.'),
  ),
  drm: v.pipe(
    v.string(),
    v.description("The type of drm used to encrypt the media. 'None' if unencrypted."),
  ),
  format: v.pipe(v.string(), v.description('The format the media was encoded in.')),
  height: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('The height of the video media.'),
  ),
  language: v.pipe(v.string(), v.description("The language code for the media, e.g. 'en'.")),
  name: v.pipe(v.string(), v.description('The name of the media file.')),
  resolution: v.pipe(
    v.picklist(['SD', 'HD-720', 'HD-1080', 'HD-4K', 'External', 'Unknown']),
    v.description('The resolution of the video media.'),
  ),
  url: v.pipe(v.pipe(v.string(), v.url()), v.description('The url to access the media file.')),
  width: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('The width of the video media.'),
  ),
})

export type MediaFile = v.InferOutput<typeof MediaFileSchema>

export const NextPlaybackItemSchema = v.strictObject({
  firstWatchedDate: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Time when the item corresponding to the itemId passed in by the client was\nfirst watched by the user. Will be `undefined` if the user has never\nwatched the item.\n\nIt can be used to identify the scenario where the user has never watched a\nshow and we are suggesting they watch the first episode (i.e. it is\nmissing in this scenario)\n\n**This will only be populated when a `showId` is passed in**\n',
      ),
    ),
  ),
  lastWatchedDate: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Time when the item corresponding to the itemId passed in by the client was\nlast watched by the user. Will be `undefined` if the user has never\nwatched the item.\n\nIt can be used to identify the scenario where the user has never watched a\nshow and we are suggesting they watch the first episode (i.e. it is\nmissing in this scenario)\n\n**This will only be populated when a `showId` is passed in**\n',
      ),
    ),
  ),
  next: v.optional(ItemDetailSchema),
  sourceItemId: v.pipe(
    v.string(),
    v.description('The id of the item used to determine the next item to play.'),
  ),
  suggestionType: v.optional(
    v.pipe(
      v.picklist(['StartWatching', 'ContinueWatching', 'RestartWatching', 'Sequential', 'None']),
      v.description(
        'Field indicating the type or reason behind the suggestion.\n\nId Type   | Show Watched Status| Value            | Description\n----------|--------------------|------------------|---------------------------------\nshowId    | Unwatched          | StartWatching    |\nshowId    | Completely watched | RestartWatching  |\nshowId    | Partly watched     | ContinueWatching | Suggested episode partly watched\nshowId    | Partly watched     | Sequential       | Suggested episode unwatched\nepisodeId | Any                | Sequential       | Next episode in show\n',
      ),
    ),
  ),
})

export type NextPlaybackItem = v.InferOutput<typeof NextPlaybackItemSchema>

export const PageEntrySchema = v.pipe(
  v.strictObject({
    customFields: v.optional(
      v.pipe(
        v.any(),
        v.description('A map of custom fields defined by a curator for a page entry.'),
      ),
    ),
    id: v.pipe(v.string(), v.description('The unique identifier for a page entry.')),
    images: v.optional(
      v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.url())),
        v.description(
          'The images for the page entry if any.\n\nFor example the images of an `ImageEntry`.\n',
        ),
      ),
    ),
    item: v.optional(ItemSummarySchema),
    list: v.optional(ItemListSchema),
    people: v.optional(
      v.pipe(
        v.array(PersonSchema),
        v.description("If 'type' is 'PeopleEntry' then this is the array of people to present."),
      ),
    ),
    template: v.pipe(
      v.string(),
      v.description('Template type used to present the content of the PageEntry.'),
    ),
    text: v.optional(
      v.pipe(
        v.string(),
        v.description("If 'type' is 'TextEntry' then this is the text to be represented."),
      ),
    ),
    title: v.pipe(v.string(), v.description('The name of the Page Entry.')),
    type: v.pipe(
      v.picklist([
        'ItemEntry',
        'ItemDetailEntry',
        'ListEntry',
        'ListDetailEntry',
        'UserEntry',
        'TextEntry',
        'ImageEntry',
        'CustomEntry',
        'PeopleEntry',
      ]),
      v.description(
        'The type of PageEntry. Used to help identify what type of content will be presented.',
      ),
    ),
  }),
  v.description(
    'Represents an entry of a Page.\nDefines what specific piece of content should be presented e.g. an Item or ItemList.\nAlso defines what visual template should be used to render that content.\n',
  ),
)

export type PageEntry = v.InferOutput<typeof PageEntrySchema>

export const PageMetadataSchema = v.pipe(
  v.partial(
    v.strictObject({
      description: v.string(),
      keywords: v.array(v.string()),
      segments: v.array(v.string()),
    }),
  ),
  v.description('Metadata associated with a page. Primarily intended for SEO usage.'),
)

export type PageMetadata = v.InferOutput<typeof PageMetadataSchema>

export const PageSchema = v.intersect([
  PageSummarySchema,
  v.object({
    customFields: v.optional(
      v.pipe(v.any(), v.description('A map of custom fields defined by a curator for a page.')),
    ),
    entries: v.pipe(v.array(PageEntrySchema), v.description('Entries of a page')),
    item: v.optional(ItemDetailSchema),
    list: v.optional(ItemListSchema),
    metadata: v.optional(PageMetadataSchema),
    themes: v.optional(v.array(ThemeSchema)),
  }),
])

export type Page = v.InferOutput<typeof PageSchema>

export const PasswordResetEmailRequestSchema = v.strictObject({
  email: v.pipe(
    v.string(),
    v.description('The email address of the primary account profile to reset the password for.'),
  ),
})

export type PasswordResetEmailRequest = v.InferOutput<typeof PasswordResetEmailRequestSchema>

export const PasswordResetRequestSchema = v.strictObject({
  password: v.pipe(v.string(), v.description('The new password for the account.')),
  resetToken: v.pipe(v.string(), v.description('The ITV reset token.')),
})

export type PasswordResetRequest = v.InferOutput<typeof PasswordResetRequestSchema>

export const PaymentMethodSchema = v.strictObject({
  balance: v.optional(
    v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The balance of the wallet if the payment method is a wallet.'),
    ),
  ),
  brand: v.optional(
    v.pipe(
      v.picklist(['Visa', 'MasterCard', 'AmericanExpress', 'Other']),
      v.description('The brand of the card if the payment method is a card.'),
    ),
  ),
  currency: v.optional(
    v.pipe(
      v.string(),
      v.description('The currency code of the wallet if the payment method is a wallet.'),
    ),
  ),
  description: v.pipe(
    v.string(),
    v.description(
      'A short description of a payment method.\n\nIf the payment method is of type `Wallet` this will be "My Wallet"\n\nFor `Card` type payment methods the format of this description may differ\ndepending on the payment gateway in use. In the case of Stripe, this will\nbe in the format "Visa (**** 4242, exp 08/19)"\n',
    ),
  ),
  expiryMonth: v.optional(
    v.pipe(
      v.number(),
      v.description('The expiry month of the card if the payment method is a card.'),
    ),
  ),
  expiryYear: v.optional(
    v.pipe(
      v.number(),
      v.description('The expiry year of the card if the payment method is a card.'),
    ),
  ),
  id: v.pipe(v.string(), v.description('The unique identifier of a payment method.')),
  lastDigits: v.optional(
    v.pipe(
      v.number(),
      v.description(
        'The last digits of the card if the payment method is a card.\nDepending on the payment gateway in use this value may be undefined.\n',
      ),
    ),
  ),
  type: v.pipe(v.picklist(['Card', 'Wallet']), v.description('The type of payment method.')),
})

export type PaymentMethod = v.InferOutput<typeof PaymentMethodSchema>

export const PlanPurchaseSchema = v.strictObject({
  id: v.optional(v.pipe(v.string(), v.description('The identifier of the purchased plan.'))),
  price: v.optional(
    v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The price of the purchased plan.'),
    ),
  ),
  subscriptionId: v.optional(
    v.pipe(v.string(), v.description('The identifier of the subscription membership to the plan.')),
  ),
  title: v.pipe(v.string(), v.description('The title of the purchased plan.')),
  type: v.pipe(v.picklist(['Free', 'Subscription']), v.description('The type of plan purchased.')),
})

export type PlanPurchase = v.InferOutput<typeof PlanPurchaseSchema>

export const ProfileCreationRequestSchema = v.strictObject({
  languageCode: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The code of the preferred language for the profile.\nMust be a valid ISO language code e.g. "en-US" and must match the code of\none of the languages specified in the app config.\nSee https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes\n',
      ),
    ),
  ),
  name: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1)),
    v.description('The unique name of the profile.'),
  ),
  pinEnabled: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Whether an account pin is required to enter the profile.\n\nIf no account pin is defined this has no impact.\n',
    ),
  ),
  purchaseEnabled: v.pipe(
    v.optional(v.boolean(), true),
    v.description('Whether the profile can make purchases with the account payment options.'),
  ),
  segments: v.optional(
    v.pipe(v.array(v.string()), v.description('The segments a profile should be placed under')),
  ),
})

export type ProfileCreationRequest = v.InferOutput<typeof ProfileCreationRequestSchema>

export const WatchedSchema = v.strictObject({
  firstWatchedDate: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  isFullyWatched: v.pipe(
    v.optional(v.boolean(), false),
    v.description('True - if the item is fully watched, False - otherwise.'),
  ),
  itemId: v.optional(v.pipe(v.string(), v.description('The id of the item watched.'))),
  lastWatchedDate: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  position: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('The last playhead position watched for the item.'),
  ),
})

export type Watched = v.InferOutput<typeof WatchedSchema>

export const ProfileDetailSchema = v.intersect([
  ProfileSummarySchema,
  v.object({
    bookmarked: v.pipe(
      v.record(
        v.string(),
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('A map of bookmarked itemIds => created date'),
    ),
    rated: v.pipe(
      v.record(
        v.string(),
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      v.description('A map of rated itemIds => rating out of 10'),
    ),
    watched: v.pipe(
      v.record(v.string(), WatchedSchema),
      v.description('A map of watched itemIds => last watched position'),
    ),
  }),
])

export type ProfileDetail = v.InferOutput<typeof ProfileDetailSchema>

export const ProfileTokenRequestSchema = v.strictObject({
  cookieType: v.optional(
    v.pipe(
      v.picklist(['Session', 'Persistent']),
      v.description(
        "If you specify a cookie type then a content filter cookie will be returned\nalong with the token(s). This is only intended for web based clients which\nneed to pass the cookies to a server to render a page based on the user's\ncontent filters e.g subscription code.\n\nIf type `Session` the cookie will be session based.\nIf type `Persistent` the cookie will have a medium term lifespan.\nIf undefined no cookies will be set.\n",
      ),
    ),
  ),
  pin: v.optional(
    v.pipe(v.string(), v.description('The pin associated with this profile, if any.')),
  ),
  profileId: v.pipe(
    v.string(),
    v.description('The id of the profile the token should grant access rights to.'),
  ),
  scopes: v.pipe(
    v.array(v.picklist(['Catalog', 'Commerce', 'Settings'])),
    v.description('The scope(s) of the token(s) required.'),
  ),
})

export type ProfileTokenRequest = v.InferOutput<typeof ProfileTokenRequestSchema>

export const ProfileUpdateRequestSchema = v.partial(
  v.strictObject({
    heroAutoplay: v.pipe(
      v.boolean(),
      v.description('Sets the Hero row clip auto playback enabled'),
    ),
    heroWithAudio: v.pipe(
      v.boolean(),
      v.description('Sets the Hero row clip auto playback audio enabled'),
    ),
    languageCode: v.pipe(
      v.string(),
      v.description(
        'The code of the preferred language for the profile.\nMust be a valid ISO language code e.g. "en-US" and must match the code of\none of the languages specified in the app config.\nSee https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes\n',
      ),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('The unique name of the profile.'),
    ),
    pinEnabled: v.pipe(
      v.boolean(),
      v.description(
        'Whether an account pin is required to enter the profile.\n\nIf no account pin is defined this has no impact.\n',
      ),
    ),
    purchaseEnabled: v.pipe(
      v.boolean(),
      v.description('Whether the profile can make purchases with the account payment options.'),
    ),
    segments: v.pipe(
      v.array(v.string()),
      v.description('The segments a profile should be placed under'),
    ),
  }),
)

export type ProfileUpdateRequest = v.InferOutput<typeof ProfileUpdateRequestSchema>

export const PurchaseSchema = v.strictObject({
  authorizationDate: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date the purchase was authorized.'),
    ),
  ),
  creationDate: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The date the purchase was created.'),
  ),
  currency: v.pipe(v.string(), v.description('The currency code used to make the purchase.')),
  id: v.pipe(v.string(), v.description('The identifier of the purchase.')),
  item: v.optional(ItemPurchaseSchema),
  paymentMethodId: v.optional(
    v.pipe(
      v.string(),
      v.description('The identifier of the payment method used to make the purchase.'),
    ),
  ),
  plan: v.optional(PlanPurchaseSchema),
  total: v.pipe(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
    v.description('The total cost of the purchase.'),
  ),
})

export type Purchase = v.InferOutput<typeof PurchaseSchema>

export const PurchaseRequestSchema = v.partial(
  v.strictObject({
    itemId: v.pipe(
      v.string(),
      v.description(
        'The identifier of the item to purchase.\nBoth `itemId` and `offerId` are required for item purchases.\n',
      ),
    ),
    offerId: v.pipe(
      v.string(),
      v.description(
        'The identifier of the item offer to purchase.\nBoth `itemId` and `offerId` are required for item purchases.\n',
      ),
    ),
    paymentMethodId: v.pipe(
      v.string(),
      v.description(
        'The identifier of the payment method to use.\nIf omitted, or if purchasing a plan, the default payment method will be used.\n',
      ),
    ),
    planId: v.pipe(v.string(), v.description('The identifier of the plan to purchase.')),
  }),
)

export type PurchaseRequest = v.InferOutput<typeof PurchaseRequestSchema>

export const RegistrationRequestSchema = v.strictObject({
  email: v.string(),
  firstName: v.optional(v.string()),
  languageCode: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The code of the preferred language for the primary profile.\nMust be a valid ISO language code e.g. "en-US" and must match the code of\none of the languages specified in the app config.\nSee https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes\n',
      ),
    ),
  ),
  lastName: v.optional(v.string()),
  marketing: v.pipe(
    v.optional(v.boolean(), true),
    v.description('Whether to receive marketing material or not. Default to true.'),
  ),
  password: v.string(),
  pin: v.optional(v.pipe(v.string(), v.description('The primary account pin.'))),
  segments: v.optional(
    v.pipe(v.array(v.string()), v.description('The segments to apply to the primary profile.')),
  ),
})

export type RegistrationRequest = v.InferOutput<typeof RegistrationRequestSchema>

export const RokuPlanListItemSchema = v.strictObject({
  amount: v.pipe(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
    v.description('The price of a plan. If a free plan then undefined.'),
  ),
  currency: v.pipe(v.string(), v.description('The currency a plan is offered in.')),
  description: v.pipe(v.string(), v.description('The textual description.')),
  interval: v.pipe(
    v.picklist(['day', 'week', 'month', 'year', 'none']),
    v.description('The type of billing period used.'),
  ),
  intervalCount: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('Given the `interval` this is how frequently it will run. e.g. every 2 weeks.'),
  ),
  nickname: v.pipe(v.string(), v.description('The title of a plan.')),
  product: v.pipe(v.string(), v.description('The product of a plan.')),
  productCode: v.pipe(v.string(), v.description('The identifier of a plan.')),
  savingLabel: v.pipe(v.string(), v.description('NA.')),
  trialPeriodDays: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description(
      'How many days a trial period runs for a plan. Only valid if `hasTrialPeriod` is true.',
    ),
  ),
})

export type RokuPlanListItem = v.InferOutput<typeof RokuPlanListItemSchema>

export const RokuPlansSchema = v.strictObject({
  plans: v.pipe(v.array(RokuPlanListItemSchema), v.description('The list of available plans.')),
  termsAndConditions: v.pipe(
    v.string(),
    v.description('Details of terms and conditions of the plan.'),
  ),
})

export type RokuPlans = v.InferOutput<typeof RokuPlansSchema>

export const SamsungPreviewSectionTileSchema = v.strictObject({
  action_data: v.pipe(
    v.string(),
    v.description('Data to send to the application when the tile is clicked'),
  ),
  display_from: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Time to begin showing the tile'),
    ),
  ),
  display_until: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Time to stop showing the tile'),
    ),
  ),
  image_ratio: v.pipe(
    v.string(),
    v.description(
      'Thumbnail image aspect ratio\n  "16:9"\n  "4:3"\n  "1:1" (default)\n  "2:3"\n  The thumbnail height is fixed at 250 px on presentation.\n',
    ),
  ),
  image_url: v.pipe(v.pipe(v.string(), v.url()), v.description('Thumbnail image URL')),
  is_playable: v.pipe(
    v.boolean(),
    v.description('If "true", a "Play" icon is shown over the thumbnail image'),
  ),
  position: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'Section position. If specified, sections are shown in ascending position order',
      ),
    ),
  ),
  subtitle: v.optional(v.pipe(v.string(), v.description('Tile subtitle'))),
  title: v.optional(v.pipe(v.string(), v.description('Tile title'))),
})

export type SamsungPreviewSectionTile = v.InferOutput<typeof SamsungPreviewSectionTileSchema>

export const SamsungPreviewSectionSchema = v.strictObject({
  position: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'Section position. If specified, sections are shown in ascending position order.',
      ),
    ),
  ),
  tiles: v.pipe(
    v.array(SamsungPreviewSectionTileSchema),
    v.description('Tiles within the section'),
  ),
  title: v.optional(v.pipe(v.string(), v.description('Section title'))),
})

export type SamsungPreviewSection = v.InferOutput<typeof SamsungPreviewSectionSchema>

export const SamsungPreviewSchema = v.strictObject({
  expires: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'For public preview only\nIf specified, the time at which the preview content is updated.\nThe time is at most 1 week into the future. By default, the preview\ncontent is updated every 10 minutes, whenever the TV is switched on,\nor the JSON file changes.\n',
      ),
    ),
  ),
  expires_only: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'For public preview only\nIf this value is "true", the preview content is updated only at\nthe time specified by the "expires" parameter.\n',
    ),
  ),
  sections: v.pipe(v.array(SamsungPreviewSectionSchema), v.description('Preview sections')),
})

export type SamsungPreview = v.InferOutput<typeof SamsungPreviewSchema>

export const SearchResultsSchema = v.strictObject({
  items: v.optional(ItemListSchema),
  movies: v.optional(ItemListSchema),
  other: v.optional(ItemListSchema),
  people: v.optional(
    v.pipe(v.array(PersonSchema), v.description('The list of people relevant to the search term.')),
  ),
  term: v.pipe(v.string(), v.description('The search term.')),
  total: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647), v.minValue(0)),
    v.description('The total number of results.'),
  ),
  tv: v.optional(ItemListSchema),
})

export type SearchResults = v.InferOutput<typeof SearchResultsSchema>

export const ServiceErrorSchema = v.strictObject({
  code: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'An optional code classifying the error. Should be taken in the context of the http status code.',
      ),
    ),
  ),
  message: v.pipe(v.string(), v.description('A description of the error.')),
})

export type ServiceError = v.InferOutput<typeof ServiceErrorSchema>

export const SingleSignOnRequestSchema = v.strictObject({
  cookieType: v.optional(
    v.pipe(
      v.picklist(['Session', 'Persistent']),
      v.description(
        "If you specify a cookie type then a content filter cookie will be returned\nalong with the token(s). This is only intended for web based clients which\nneed to pass the cookies to a server to render a page based on the user's\ncontent filters e.g subscription code.\n\nIf type `Session` the cookie will be session based.\nIf type `Persistent` the cookie will have a medium term lifespan.\nIf undefined no cookies will be set.\n",
      ),
    ),
  ),
  linkAccounts: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'When a user attempts to sign in using single-sign-on, we may find an account created\npreviously through the manual sign up flow with the same email. If this is the\ncase then an option to link the two accounts can be made available.\n\nIf this flag is set to true then accounts will be linked automatically.\n\nIf this flag is not set or set to false and an existing account is found \nthen an http 401 with subcode `6001` will be returned. Client apps can then present the\noption to link the accounts. If the user decides to accept, then the same call\ncan be repeated with this flag set to true.\n',
      ),
    ),
  ),
  provider: v.pipe(
    v.literal('Facebook'),
    v.description('The third party single-sign-on provider.'),
  ),
  scopes: v.optional(
    v.pipe(
      v.array(v.picklist(['Catalog', 'Commerce', 'Settings', 'Playback'])),
      v.description(
        'The scope(s) of the tokens required.\nFor each scope listed an Account and Profile token of that scope will be returned.\n',
      ),
    ),
  ),
  token: v.pipe(
    v.string(),
    v.description(
      'A token from the third party single-sign-on provider e.g. an identity token from Facebook.',
    ),
  ),
})

export type SingleSignOnRequest = v.InferOutput<typeof SingleSignOnRequestSchema>

export const SubscriptionDetailsSchema = v.strictObject({
  itvData_purchased: v.pipe(v.object({}), v.description('The ITV purchased subscription data.')),
})

export type SubscriptionDetails = v.InferOutput<typeof SubscriptionDetailsSchema>

export const TokenRefreshRequestSchema = v.strictObject({
  cookieType: v.optional(
    v.pipe(
      v.picklist(['Session', 'Persistent']),
      v.description(
        "If you specify a cookie type then a content filter cookie will be returned\nalong with the token(s). This is only intended for web based clients which\nneed to pass the cookies to a server to render a page based on the user's\ncontent filters e.g subscription code.\n\nIf type `Session` the cookie will be session based.\nIf type `Persistent` the cookie will have a medium term lifespan.\nIf undefined no cookies will be set.\n",
      ),
    ),
  ),
  token: v.pipe(v.string(), v.description('The token to refresh.')),
})

export type TokenRefreshRequest = v.InferOutput<typeof TokenRefreshRequestSchema>

export const UserRatingSchema = v.strictObject({
  itemId: v.pipe(v.string(), v.description('The id of the item rated.')),
  rating: v.pipe(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(10),
    ),
    v.description('The rating out of 10'),
  ),
})

export type UserRating = v.InferOutput<typeof UserRatingSchema>

export const DeviceParamsSchema = v.optional(v.string(), 'web_browser')
export const FeatureFlagsParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => {
    if (typeof input !== 'string') return input
    const text = input
    return text === '' ? [] : text.split(',')
  }),
  v.unknown(),
  v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
  v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
)
export const ItemTypeParamsSchema = v.picklist([
  'movie',
  'show',
  'season',
  'episode',
  'program',
  'link',
  'trailer',
  'channel',
  'customAsset',
])
export const LanguageParamsSchema = v.string()
export const ListOrderParamsSchema = v.optional(v.picklist(['asc', 'desc']), 'desc')
export const ListOrderByParamsSchema = v.picklist(['a-z', 'release-year', 'date-added'])
export const MediaFileDeliveryParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => {
    if (typeof input !== 'string') return input
    const text = input
    return text === '' ? [] : text.split(',')
  }),
  v.unknown(),
  v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
  v.array(v.picklist(['stream', 'progressive', 'download'])),
)
export const MediaFileFormatsParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => {
    if (typeof input !== 'string') return input
    const text = input
    return text === '' ? [] : text.split(',')
  }),
  v.unknown(),
  v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
  v.array(v.picklist(['mp4', 'mpd', 'hls', 'external'])),
)
export const MediaFileResolutionParamsSchema = v.picklist([
  'HD-4K',
  'HD-1080',
  'HD-720',
  'SD',
  'External',
])
export const SegmentsParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => {
    if (typeof input !== 'string') return input
    const text = input
    return text === '' ? [] : text.split(',')
  }),
  v.unknown(),
  v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
  v.array(v.string()),
)
export const SubscriptionParamsSchema = v.string()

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
  content: { 'application/json': { schema: ItemDownloadableRequestSchema } },
  description: 'The item Axis ids joined string with comma.',
  required: true,
}

export const getAccountHandler = defineHandler({
  query: v.partial(
    v.object({
      ff: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      ),
      lang: v.string(),
    }),
  ),
  response: AccountSchema,
})

export const patchAccountHandler = defineHandler({
  query: v.partial(
    v.object({
      ff: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      ),
      lang: v.string(),
    }),
  ),
  json: AccountUpdateRequestSchema,
})

export const getAccountBillingMethodsHandler = defineHandler({
  query: v.partial(
    v.object({
      ff: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      ),
      lang: v.string(),
    }),
  ),
  response: v.array(PaymentMethodSchema),
})

export const postAccountBillingMethodsHandler = defineHandler({
  query: v.partial(
    v.object({
      ff: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      ),
      lang: v.string(),
    }),
  ),
  json: AddPaymentMethodRequestSchema,
  response: PaymentMethodSchema,
})

export const getAccountBillingMethodsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      ff: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      ),
      lang: v.string(),
    }),
  ),
  response: PaymentMethodSchema,
})

export const deleteAccountBillingMethodsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      ff: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      ),
      lang: v.string(),
    }),
  ),
})

export const getAccountBillingPurchasesHandler = defineHandler({
  query: v.partial(
    v.object({
      ff: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      ),
      lang: v.string(),
    }),
  ),
  response: v.array(PurchaseSchema),
})

export const postAccountBillingPurchasesHandler = defineHandler({
  query: v.partial(
    v.object({
      ff: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      ),
      lang: v.string(),
    }),
  ),
  json: PurchaseRequestSchema,
  response: EntitlementSchema,
})

export const putAccountBillingSubscriptionsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      planId: v.string(),
      ff: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      ),
      lang: v.string(),
    }),
  ),
})

export const deleteAccountBillingSubscriptionsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      ff: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      ),
      lang: v.string(),
    }),
  ),
})

export const getAccountDevicesHandler = defineHandler({
  query: v.partial(
    v.object({
      ff: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      ),
      lang: v.string(),
    }),
  ),
  response: AccountDevicesSchema,
})

export const postAccountDevicesHandler = defineHandler({
  query: v.partial(
    v.object({
      ff: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      ),
      lang: v.string(),
    }),
  ),
  json: DeviceRegistrationRequestSchema,
  response: DeviceSchema,
})

export const postAccountDevicesAuthorizationHandler = defineHandler({
  query: v.partial(
    v.object({
      ff: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      ),
      lang: v.string(),
    }),
  ),
  json: DeviceAuthorizationCodeSchema,
})

export const getAccountDevicesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      ff: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      ),
      lang: v.string(),
    }),
  ),
  response: DeviceSchema,
})

export const deleteAccountDevicesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      ff: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      ),
      lang: v.string(),
    }),
  ),
})

export const putAccountDevicesIdNameHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    name: v.string(),
    ff: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      ),
    ),
    lang: v.optional(v.string()),
  }),
})

export const getAccountEntitlementsHandler = defineHandler({
  query: v.partial(
    v.object({
      ff: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      ),
      lang: v.string(),
    }),
  ),
  response: v.array(EntitlementSchema),
})

export const getAccountItemsIdVideosHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    delivery: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.picklist(['stream', 'progressive', 'download'])),
    ),
    resolution: v.picklist(['HD-4K', 'HD-1080', 'HD-720', 'SD', 'External']),
    formats: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['mp4', 'mpd', 'hls', 'external'])),
      ),
    ),
    device: v.optional(v.string(), 'web_browser'),
    sub: v.optional(v.string()),
    segments: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    ff: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      ),
    ),
    lang: v.optional(v.string()),
  }),
  response: v.array(MediaFileSchema),
})

export const getAccountItemsIdVideosGuardedHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    delivery: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.picklist(['stream', 'progressive', 'download'])),
    ),
    resolution: v.picklist(['HD-4K', 'HD-1080', 'HD-720', 'SD', 'External']),
    formats: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['mp4', 'mpd', 'hls', 'external'])),
      ),
    ),
    device: v.optional(v.string(), 'web_browser'),
    sub: v.optional(v.string()),
    segments: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    ff: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      ),
    ),
    lang: v.optional(v.string()),
  }),
  response: v.array(MediaFileSchema),
})

export const getAccountNonceHandler = defineHandler({
  query: v.partial(
    v.object({
      ff: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      ),
      lang: v.string(),
    }),
  ),
  response: AccountNonceSchema,
})

export const putAccountPasswordHandler = defineHandler({
  query: v.partial(
    v.object({
      ff: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      ),
      lang: v.string(),
    }),
  ),
  json: ChangePasswordRequestSchema,
})

export const putAccountPinHandler = defineHandler({
  query: v.partial(
    v.object({
      ff: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      ),
      lang: v.string(),
    }),
  ),
  json: ChangePinRequestSchema,
})

export const getAccountProfileHandler = defineHandler({
  query: v.partial(
    v.object({
      ff: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      ),
      lang: v.string(),
    }),
  ),
  response: ProfileDetailSchema,
})

export const getAccountProfileBookmarksHandler = defineHandler({
  query: v.partial(
    v.object({
      ff: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      ),
      lang: v.string(),
    }),
  ),
  response: v.record(
    v.string(),
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export const getAccountProfileBookmarksListHandler = defineHandler({
  query: v.object({
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
      ),
    ),
    page_size: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(50),
      ),
    ),
    order: v.optional(v.picklist(['asc', 'desc']), 'desc'),
    item_type: v.optional(
      v.picklist([
        'movie',
        'show',
        'season',
        'episode',
        'program',
        'link',
        'trailer',
        'channel',
        'customAsset',
      ]),
    ),
    device: v.optional(v.string(), 'web_browser'),
    sub: v.optional(v.string()),
    segments: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    ff: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      ),
    ),
    lang: v.optional(v.string()),
  }),
  response: ItemListSchema,
})

export const getAccountProfileBookmarksItemIdHandler = defineHandler({
  param: v.object({ itemId: v.string() }),
  query: v.partial(
    v.object({
      ff: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      ),
      lang: v.string(),
    }),
  ),
  response: BookmarkSchema,
})

export const putAccountProfileBookmarksItemIdHandler = defineHandler({
  param: v.object({ itemId: v.string() }),
  query: v.partial(
    v.object({
      ff: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      ),
      lang: v.string(),
    }),
  ),
  response: BookmarkSchema,
})

export const deleteAccountProfileBookmarksItemIdHandler = defineHandler({
  param: v.object({ itemId: v.string() }),
  query: v.partial(
    v.object({
      ff: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      ),
      lang: v.string(),
    }),
  ),
})

export const getAccountProfileContinueWatchingListHandler = defineHandler({
  query: v.object({
    show_item_type: v.optional(v.picklist(['episode', 'season', 'show']), 'episode'),
    include: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['episode', 'season', 'show'])),
      ),
      [],
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    page_size: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(50),
        ),
        '12',
      ),
      v.metadata({ default: 12 }),
    ),
    max_rating: v.optional(v.string()),
    device: v.optional(v.string(), 'web_browser'),
    sub: v.optional(v.string()),
    segments: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    ff: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      ),
    ),
    lang: v.optional(v.string()),
  }),
  response: ItemListSchema,
})

export const getAccountProfileItemsItemIdNextHandler = defineHandler({
  param: v.object({ itemId: v.string() }),
  query: v.object({
    max_rating: v.optional(v.string()),
    expand: v.optional(v.picklist(['parent', 'ancestors'])),
    device: v.optional(v.string(), 'web_browser'),
    sub: v.optional(v.string()),
    segments: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    ff: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      ),
    ),
    lang: v.optional(v.string()),
  }),
  response: NextPlaybackItemSchema,
})

export const getAccountProfileRatingsHandler = defineHandler({
  query: v.partial(
    v.object({
      ff: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      ),
      lang: v.string(),
    }),
  ),
  response: v.record(
    v.string(),
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
})

export const getAccountProfileRatingsListHandler = defineHandler({
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    page_size: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(50),
        ),
        '12',
      ),
      v.metadata({ default: 12 }),
    ),
    order: v.optional(v.picklist(['asc', 'desc']), 'desc'),
    order_by: v.optional(v.picklist(['date-added', 'date-modified']), 'date-added'),
    item_type: v.optional(
      v.picklist([
        'movie',
        'show',
        'season',
        'episode',
        'program',
        'link',
        'trailer',
        'channel',
        'customAsset',
      ]),
    ),
    device: v.optional(v.string(), 'web_browser'),
    sub: v.optional(v.string()),
    segments: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    ff: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      ),
    ),
    lang: v.optional(v.string()),
  }),
  response: ItemListSchema,
})

export const getAccountProfileRatingsItemIdHandler = defineHandler({
  param: v.object({ itemId: v.string() }),
  query: v.partial(
    v.object({
      ff: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      ),
      lang: v.string(),
    }),
  ),
  response: UserRatingSchema,
})

export const putAccountProfileRatingsItemIdHandler = defineHandler({
  param: v.object({ itemId: v.string() }),
  query: v.object({
    rating: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 10 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(10),
    ),
    ff: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      ),
    ),
    lang: v.optional(v.string()),
  }),
  response: UserRatingSchema,
})

export const getAccountProfileWatchedHandler = defineHandler({
  query: v.partial(
    v.object({
      ff: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      ),
      lang: v.string(),
    }),
  ),
  response: v.record(v.string(), WatchedSchema),
})

export const deleteAccountProfileWatchedHandler = defineHandler({
  query: v.partial(
    v.object({
      item_ids: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('itemId to delete'))),
        v.minLength(1),
      ),
      ff: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      ),
      lang: v.string(),
    }),
  ),
})

export const getAccountProfileWatchedListHandler = defineHandler({
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    page_size: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(50),
        ),
        '12',
      ),
      v.metadata({ default: 12 }),
    ),
    completed: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    order: v.optional(v.picklist(['asc', 'desc']), 'desc'),
    order_by: v.optional(v.picklist(['date-added', 'date-modified']), 'date-added'),
    item_type: v.optional(
      v.picklist([
        'movie',
        'show',
        'season',
        'episode',
        'program',
        'link',
        'trailer',
        'channel',
        'customAsset',
      ]),
    ),
    device: v.optional(v.string(), 'web_browser'),
    sub: v.optional(v.string()),
    segments: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    ff: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      ),
    ),
    lang: v.optional(v.string()),
  }),
  response: ItemListSchema,
})

export const getAccountProfileWatchedItemIdHandler = defineHandler({
  param: v.object({ itemId: v.string() }),
  query: v.partial(
    v.object({
      ff: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      ),
      lang: v.string(),
    }),
  ),
  response: WatchedSchema,
})

export const putAccountProfileWatchedItemIdHandler = defineHandler({
  param: v.object({ itemId: v.string() }),
  query: v.object({
    position: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(0),
    ),
    ff: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      ),
    ),
    lang: v.optional(v.string()),
  }),
  response: WatchedSchema,
})

export const postAccountProfilesHandler = defineHandler({
  query: v.partial(
    v.object({
      ff: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      ),
      lang: v.string(),
    }),
  ),
  json: ProfileCreationRequestSchema,
  response: ProfileDetailSchema,
})

export const getAccountProfilesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      ff: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      ),
      lang: v.string(),
    }),
  ),
  response: ProfileSummarySchema,
})

export const deleteAccountProfilesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      ff: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      ),
      lang: v.string(),
    }),
  ),
})

export const patchAccountProfilesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      ff: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      ),
      lang: v.string(),
    }),
  ),
  json: ProfileUpdateRequestSchema,
})

export const postAccountRequestEmailVerificationHandler = defineHandler({
  query: v.partial(
    v.object({
      ff: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      ),
      lang: v.string(),
    }),
  ),
})

export const postAuthorizationHandler = defineHandler({
  query: v.partial(
    v.object({
      ff: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      ),
      lang: v.string(),
    }),
  ),
  json: AccountTokenRequestSchema,
  response: v.array(AccessTokenSchema),
})

export const deleteAuthorizationHandler = defineHandler({
  query: v.partial(
    v.object({
      ff: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      ),
      lang: v.string(),
    }),
  ),
})

export const postAuthorizationDeviceHandler = defineHandler({
  query: v.partial(
    v.object({
      ff: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      ),
      lang: v.string(),
    }),
  ),
  json: AccountTokenByCodeRequestSchema,
  response: v.array(AccessTokenSchema),
})

export const postAuthorizationDeviceCodeHandler = defineHandler({
  query: v.partial(
    v.object({
      ff: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      ),
      lang: v.string(),
    }),
  ),
  json: DeviceRegistrationRequestSchema,
  response: DeviceAuthorizationCodeSchema,
})

export const postAuthorizationProfileHandler = defineHandler({
  query: v.partial(
    v.object({
      ff: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      ),
      lang: v.string(),
    }),
  ),
  json: ProfileTokenRequestSchema,
  response: v.array(AccessTokenSchema),
})

export const postAuthorizationRefreshHandler = defineHandler({
  query: v.partial(
    v.object({
      ff: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      ),
      lang: v.string(),
    }),
  ),
  json: TokenRefreshRequestSchema,
  response: AccessTokenSchema,
})

export const postAuthorizationSsoHandler = defineHandler({
  query: v.partial(
    v.object({
      ff: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      ),
      lang: v.string(),
    }),
  ),
  json: SingleSignOnRequestSchema,
  response: v.array(AccessTokenSchema),
})

export const getBtPlanTokenHandler = defineHandler({
  param: v.object({ token: v.string() }),
  query: v.partial(v.object({ lang: v.string() })),
  response: BtPlanListItemSchema,
})

export const getBtPlansHandler = defineHandler({
  query: v.partial(v.object({ lang: v.string() })),
  response: BtPlansSchema,
})

export const postBtTokenAssignHandler = defineHandler({
  query: v.partial(v.object({ lang: v.string() })),
  json: ItvAssignBtTokenRequestSchema,
})

export const getBtTokenValidateHandler = defineHandler({
  query: v.object({
    id: v.string(),
    ff: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      ),
    ),
    lang: v.optional(v.string()),
  }),
})

export const getCheckSubscriptionIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: SubscriptionDetailsSchema,
})

export const getConfigHandler = defineHandler({
  query: v.object({
    include: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'classification',
            'playback',
            'sitemap',
            'navigation',
            'subscription',
            'general',
            'display',
            'i18n',
            'linear',
          ]),
        ),
      ),
    ),
    system: v.optional(v.string()),
    device: v.optional(v.string(), 'web_browser'),
    sub: v.optional(v.string()),
    segments: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    ff: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      ),
    ),
    lang: v.optional(v.string()),
  }),
  response: AppConfigSchema,
})

export const getEeBtEligibilityHandler = defineHandler({
  query: v.partial(v.object({ lang: v.string() })),
  response: EeBtEligibilitySchema,
})

export const postEeMsisdnHandler = defineHandler({
  query: v.partial(v.object({ lang: v.string() })),
  json: ItvAssignMsisdnRequestSchema,
})

export const postEeOffersHandler = defineHandler({
  query: v.partial(
    v.object({
      ff: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      ),
      lang: v.string(),
    }),
  ),
  json: EeOffersRequestSchema,
  response: EeOffersResponseSchema,
})

export const putEePinHandler = defineHandler({
  query: v.partial(
    v.object({
      ff: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      ),
      lang: v.string(),
    }),
  ),
  json: EeCreatePinRequestSchema,
  response: EeCreatePinResponseSchema,
})

export const postEePinHandler = defineHandler({
  query: v.partial(
    v.object({
      ff: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      ),
      lang: v.string(),
    }),
  ),
  json: EeValidatePinRequestSchema,
  response: EeValidatePinResponseSchema,
})

export const getEePlansHandler = defineHandler({
  query: v.partial(v.object({ lang: v.string() })),
  response: EePlansSchema,
})

export const getEePlansIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(v.object({ lang: v.string() })),
  response: EePlanListItemSchema,
})

export const getEeTokenCreateHandler = defineHandler({ response: EeCreateTokenResponseSchema })

export const getItemsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    max_rating: v.optional(v.string()),
    expand: v.optional(v.picklist(['all', 'children', 'ancestors', 'parent'])),
    select_season: v.optional(v.picklist(['first', 'latest'])),
    use_custom_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    device: v.optional(v.string(), 'web_browser'),
    sub: v.optional(v.string()),
    segments: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    ff: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      ),
    ),
    lang: v.optional(v.string()),
  }),
  response: ItemDetailSchema,
})

export const getItemsIdChildrenHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    page_size: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100),
        ),
        '12',
      ),
      v.metadata({ default: 12 }),
    ),
    max_rating: v.optional(v.string()),
    order: v.optional(v.picklist(['asc', 'desc']), 'desc'),
    device: v.optional(v.string(), 'web_browser'),
    sub: v.optional(v.string()),
    segments: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    ff: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      ),
    ),
    lang: v.optional(v.string()),
  }),
  response: ItemListSchema,
})

export const getItemsIdRelatedHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    page_size: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100),
        ),
        '12',
      ),
      v.metadata({ default: 12 }),
    ),
    max_rating: v.optional(v.string()),
    device: v.optional(v.string(), 'web_browser'),
    sub: v.optional(v.string()),
    segments: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    ff: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      ),
    ),
    lang: v.optional(v.string()),
  }),
  response: ItemListSchema,
})

export const getItemsIdVideosHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    delivery: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.picklist(['stream', 'progressive', 'download'])),
    ),
    resolution: v.picklist(['HD-4K', 'HD-1080', 'HD-720', 'SD', 'External']),
    formats: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['mp4', 'mpd', 'hls', 'external'])),
      ),
    ),
    device: v.optional(v.string(), 'web_browser'),
    sub: v.optional(v.string()),
    segments: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    ff: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      ),
    ),
    lang: v.optional(v.string()),
  }),
  response: v.array(MediaFileSchema),
})

export const getItemsItemIdNextHandler = defineHandler({
  param: v.object({ itemId: v.string() }),
  query: v.object({
    max_rating: v.optional(v.string()),
    expand: v.optional(v.picklist(['parent', 'ancestors'])),
    device: v.optional(v.string(), 'web_browser'),
    segments: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    ff: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      ),
    ),
    lang: v.optional(v.string()),
  }),
  response: NextPlaybackItemSchema,
})

export const postItvBillinghistoryPlatformHandler = defineHandler({
  param: v.object({ platform: v.string() }),
  query: v.partial(v.object({ lang: v.string() })),
  json: ItvBillingHistoryRequestSchema,
  response: ItvBillingHistorySchema,
})

export const putItvCardsPlatformHandler = defineHandler({
  param: v.object({ platform: v.string() }),
  query: v.partial(v.object({ lang: v.string() })),
  json: ItvChangeCardDetailsRequestSchema,
})

export const postItvCardsPlatformHandler = defineHandler({
  param: v.object({ platform: v.string() }),
  query: v.partial(v.object({ lang: v.string() })),
  json: ItvGetCardDetailsRequestSchema,
  response: ItvCardDetailsSchema,
})

export const postItvChangeemailHandler = defineHandler({
  query: v.partial(
    v.object({
      ff: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      ),
      lang: v.string(),
    }),
  ),
  json: ItvChangeEmailRequestSchema,
})

export const postItvChangemarketingHandler = defineHandler({
  query: v.partial(
    v.object({
      ff: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      ),
      lang: v.string(),
    }),
  ),
  json: ItvChangeMarketingRequestSchema,
})

export const postItvDeleteaccountHandler = defineHandler({
  query: v.partial(
    v.object({
      ff: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      ),
      lang: v.string(),
    }),
  ),
  json: ItvDeleteAccountRequestSchema,
})

export const getItvEntitlementsCurrentHandler = defineHandler({
  query: v.partial(v.object({ lang: v.string() })),
  response: ItvEntitlementCurrentSchema,
})

export const getItvEntitlementsHistoryHandler = defineHandler({
  query: v.partial(v.object({ lang: v.string() })),
  response: ItvEntitlementsHistorySchema,
})

export const getItvFeatureFlagFeatureHandler = defineHandler({
  param: v.object({ feature: v.string() }),
  query: v.partial(v.object({ lang: v.string() })),
  response: ItvFeatureFlagSchema,
})

export const postItvGooglepaySubscriptionHandler = defineHandler({
  query: v.partial(v.object({ lang: v.string() })),
  json: ItvGooglePaySubscriptionRequestSchema,
})

export const getItvHadEntitlementsHandler = defineHandler({
  query: v.partial(v.object({ lang: v.string() })),
  response: ItvHadEntitlementSchema,
})

export const postItvItemsClipsHandler = defineHandler({
  query: v.partial(
    v.object({
      ff: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      ),
      lang: v.string(),
    }),
  ),
  json: ItemDownloadableRequestSchema,
  response: ItemClipFilesListSchema,
})

export const postItvItemsDownloadableHandler = defineHandler({
  query: v.partial(
    v.object({
      ff: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      ),
      lang: v.string(),
    }),
  ),
  json: ItemDownloadableRequestSchema,
  response: ItemDownloadableListSchema,
})

export const getItvItemsummaryExternalIdHandler = defineHandler({
  param: v.object({ externalId: v.string() }),
})

export const getItvPageHandler = defineHandler({
  query: v.object({
    path: v.string(),
    list_page_size: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100),
        ),
        '12',
      ),
      v.metadata({ default: 12 }),
    ),
    list_page_size_large: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
    max_list_prefetch: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 15 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
          v.maxValue(15),
        ),
        '2',
      ),
      v.metadata({ default: 2 }),
    ),
    item_detail_expand: v.optional(v.picklist(['all', 'children', 'ancestors'])),
    item_detail_select_season: v.optional(v.picklist(['first', 'latest'])),
    text_entry_format: v.optional(v.picklist(['markdown', 'html']), 'markdown'),
    max_rating: v.optional(v.string()),
    device: v.optional(v.string(), 'web_browser'),
    sub: v.optional(v.string()),
    segments: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    ff: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      ),
    ),
    lang: v.optional(v.string()),
  }),
  response: PageSchema,
})

export const postItvPinauthorizationHandler = defineHandler({
  query: v.partial(
    v.object({
      ff: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      ),
      lang: v.string(),
    }),
  ),
  json: ItvPinAuthRequestSchema,
  response: v.array(AccessTokenSchema),
})

export const postItvPlanPlatformHandler = defineHandler({
  param: v.object({ platform: v.string() }),
  query: v.partial(v.object({ lang: v.string() })),
  json: ItvUpgradePlanRequestSchema,
})

export const getItvPlansPlatformHandler = defineHandler({
  param: v.object({ platform: v.string() }),
  query: v.partial(v.object({ lang: v.string() })),
  response: ItvPlansSchema,
})

export const getItvProfileHandler = defineHandler({
  query: v.partial(v.object({ lang: v.string() })),
  response: v.object({}),
})

export const putItvProfileHandler = defineHandler({
  query: v.partial(
    v.object({
      ff: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      ),
      lang: v.string(),
    }),
  ),
  json: ItvUpdateProfileRequestSchema,
})

export const getItvProfileRecommendationListHandler = defineHandler({
  query: v.object({
    item_types: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('item type name'))),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    page_size: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(50),
        ),
        '12',
      ),
      v.metadata({ default: 12 }),
    ),
    device: v.optional(v.string(), 'web_browser'),
    sub: v.optional(v.string()),
    segments: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    ff: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      ),
    ),
    lang: v.optional(v.string()),
  }),
  response: ItemListSchema,
})

export const postItvProfiletokenHandler = defineHandler({
  query: v.partial(v.object({ lang: v.string() })),
  json: ItvProfileTokenRequestSchema,
  response: ItvProfileTokenSchema,
})

export const getItvPurchasePlatformHandler = defineHandler({
  param: v.object({ platform: v.string() }),
  query: v.partial(v.object({ lang: v.string() })),
  response: ItvCurrentSubscriptionSchema,
})

export const postItvPurchasePlatformHandler = defineHandler({
  param: v.object({ platform: v.string() }),
  query: v.partial(v.object({ lang: v.string() })),
  json: ItvPurchaseRequestSchema,
  response: ItvPurchaseSchema,
})

export const deleteItvPurchasePlatformHandler = defineHandler({
  param: v.object({ platform: v.string() }),
  query: v.partial(v.object({ lang: v.string() })),
  json: ItvCancelSubscriptionRequestSchema,
})

export const postItvPurchasePlatformStrongHandler = defineHandler({
  param: v.object({ platform: v.string() }),
  query: v.partial(v.object({ lang: v.string() })),
  json: ItvPurchaseStrongRequestSchema,
  response: ItvPurchaseStrongResponseSchema,
})

export const postItvPurchasePlatformWithofferHandler = defineHandler({
  param: v.object({ platform: v.string() }),
  query: v.partial(v.object({ lang: v.string() })),
  json: ItvPurchaseWithOfferRequestSchema,
  response: ItvPurchaseWithOfferResponseSchema,
})

export const postItvResubscribePlatformHandler = defineHandler({
  param: v.object({ platform: v.string() }),
  query: v.object({ planId: v.string(), lang: v.optional(v.string()) }),
  response: v.object({}),
})

export const getItvRokuPlansHandler = defineHandler({
  query: v.partial(v.object({ lang: v.string() })),
  response: RokuPlansSchema,
})

export const postItvRokuTransactionTransactionidHandler = defineHandler({
  param: v.object({ transactionid: v.string() }),
  query: v.partial(v.object({ lang: v.string() })),
  json: ItvRokuTransactionRequestSchema,
})

export const getItvSaveOfferHandler = defineHandler({
  query: v.partial(v.object({ lang: v.string() })),
  response: ItvGetDiscountResponseSchema,
})

export const postItvSaveOfferHandler = defineHandler({
  query: v.partial(v.object({ lang: v.string() })),
  json: v.string(),
})

export const getItvSubscriptionFullpricerenewalHandler = defineHandler({
  query: v.partial(v.object({ lang: v.string() })),
  response: ItvSubscriptionFullPriceRenewalSchema,
})

export const getItvSubscriptionStatusPlatformHandler = defineHandler({
  param: v.object({ platform: v.string() }),
  query: v.partial(v.object({ lang: v.string() })),
  response: ItvSubscriptionStatusResponseSchema,
})

export const getItvSubscriptionstateHandler = defineHandler({
  query: v.partial(v.object({ lang: v.string() })),
  response: ItvSubscriptionStateSchema,
})

export const getItvUpcominginvoiceHandler = defineHandler({
  query: v.partial(v.object({ lang: v.string() })),
  response: ItvGetDiscountResponseSchema,
})

export const putItvUpdateIntentStrongPlatformHandler = defineHandler({
  param: v.object({ platform: v.string() }),
  query: v.partial(v.object({ lang: v.string() })),
  json: ItvUpdateIntentStrongRequestSchema,
  response: ItvUpdateIntentStrongResponseSchema,
})

export const putItvUpdatePaymentStrongPlatformHandler = defineHandler({
  param: v.object({ platform: v.string() }),
  query: v.partial(v.object({ lang: v.string() })),
  json: ItvUpdatePaymentStrongRequestSchema,
})

export const getItvVoucherPlanIdVoucherIdHandler = defineHandler({
  param: v.object({ voucherId: v.string(), planId: v.string() }),
  query: v.partial(v.object({ lang: v.string() })),
  response: ItvVoucherSchema,
})

export const postItvVoucherPlatformHandler = defineHandler({
  param: v.object({ platform: v.string() }),
  query: v.partial(v.object({ lang: v.string() })),
  json: ItvVoucherRequestSchema,
  response: ItvVoucherSchema,
})

export const getListsHandler = defineHandler({
  query: v.object({
    ids: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
    page_size: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100),
        ),
        '12',
      ),
      v.metadata({ default: 12 }),
    ),
    max_rating: v.optional(v.string()),
    order: v.optional(v.picklist(['asc', 'desc']), 'desc'),
    order_by: v.optional(v.picklist(['a-z', 'release-year', 'date-added'])),
    item_type: v.optional(
      v.picklist([
        'movie',
        'show',
        'season',
        'episode',
        'program',
        'link',
        'trailer',
        'channel',
        'customAsset',
      ]),
    ),
    device: v.optional(v.string(), 'web_browser'),
    sub: v.optional(v.string()),
    segments: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    ff: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      ),
    ),
    lang: v.optional(v.string()),
  }),
  response: v.array(ItemListSchema),
})

export const getListsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    page_size: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100),
        ),
        '12',
      ),
      v.metadata({ default: 12 }),
    ),
    max_rating: v.optional(v.string()),
    order: v.optional(v.picklist(['asc', 'desc']), 'desc'),
    order_by: v.optional(v.picklist(['a-z', 'release-year', 'date-added'])),
    param: v.optional(v.string()),
    item_type: v.optional(
      v.picklist([
        'movie',
        'show',
        'season',
        'episode',
        'program',
        'link',
        'trailer',
        'channel',
        'customAsset',
      ]),
    ),
    device: v.optional(v.string(), 'web_browser'),
    sub: v.optional(v.string()),
    segments: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    ff: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      ),
    ),
    lang: v.optional(v.string()),
  }),
  response: ItemListSchema,
})

export const getPageHandler = defineHandler({
  query: v.object({
    path: v.string(),
    list_page_size: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100),
        ),
        '12',
      ),
      v.metadata({ default: 12 }),
    ),
    list_page_size_large: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
    max_list_prefetch: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 15 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
          v.maxValue(15),
        ),
        '2',
      ),
      v.metadata({ default: 2 }),
    ),
    item_detail_expand: v.optional(v.picklist(['all', 'children', 'ancestors'])),
    item_detail_select_season: v.optional(v.picklist(['first', 'latest'])),
    text_entry_format: v.optional(v.picklist(['markdown', 'html']), 'markdown'),
    max_rating: v.optional(v.string()),
    device: v.optional(v.string(), 'web_browser'),
    sub: v.optional(v.string()),
    segments: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    ff: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      ),
    ),
    lang: v.optional(v.string()),
  }),
  response: PageSchema,
})

export const getPlansIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    device: v.optional(v.string(), 'web_browser'),
    sub: v.optional(v.string()),
    segments: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    ff: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      ),
    ),
    lang: v.optional(v.string()),
  }),
  response: PlanSchema,
})

export const postRegisterHandler = defineHandler({
  query: v.partial(
    v.object({
      ff: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      ),
      lang: v.string(),
    }),
  ),
  json: RegistrationRequestSchema,
  response: v.array(AccessTokenSchema),
})

export const postRequestPasswordResetHandler = defineHandler({
  query: v.partial(
    v.object({
      ff: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      ),
      lang: v.string(),
    }),
  ),
  json: PasswordResetEmailRequestSchema,
})

export const postResetPasswordHandler = defineHandler({
  query: v.partial(
    v.object({
      ff: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      ),
      lang: v.string(),
    }),
  ),
  json: PasswordResetRequestSchema,
})

export const getSamsungPreviewHandler = defineHandler({ response: SamsungPreviewSchema })

export const getSchedulesHandler = defineHandler({
  query: v.object({
    channels: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
    date: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    hour: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 0, maximum: 23 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(0),
      v.maxValue(23),
    ),
    duration: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -24, maximum: 24 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(-24),
      v.maxValue(24),
    ),
    intersect: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    device: v.optional(v.string(), 'web_browser'),
    sub: v.optional(v.string()),
    segments: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    ff: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      ),
    ),
    lang: v.optional(v.string()),
  }),
  response: v.array(ItemScheduleListSchema),
})

export const getSearchHandler = defineHandler({
  query: v.object({
    term: v.string(),
    include: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['tv', 'movies', 'people', 'other'])),
      ),
    ),
    group: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    max_results: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(50),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    max_rating: v.optional(v.string()),
    device: v.optional(v.string(), 'web_browser'),
    sub: v.optional(v.string()),
    segments: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    ff: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      ),
    ),
    lang: v.optional(v.string()),
  }),
  response: SearchResultsSchema,
})

export const postVerifyEmailHandler = defineHandler({
  query: v.partial(
    v.object({
      ff: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      ),
      lang: v.string(),
    }),
  ),
})
