import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const AccessTokenSchema = type({
  'accountCreated?': type('boolean').describe(
    "When a `UserAccount` token is issued during a single-sign-on flow\na user may have been automatically registered if they didn't\nhave an account already. If this occurs then `accountCreated`\nwill be `true`.\n",
  ),
  expirationDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp this token expires.'),
  refreshable: type('boolean').describe('True if this token can be refreshed, false if not.'),
  type: type("'UserAccount' | 'UserProfile'").describe('The type of the token.'),
  value: type('string').describe('The token value used for authenticated requests.'),
  '+': 'reject',
})

export type AccessToken = typeof AccessTokenSchema.infer

export const AddressSchema = type({
  'addressLine1?': type('string').describe('The first line of the street address.'),
  'addressLine2?': type('string').describe('The second line of the street address.'),
  'city?': type('string').describe('The city name.'),
  'country?': type('string').describe('The country name or code.'),
  'postcode?': type('string').describe('The postal or zip code.'),
  'state?': type('string').describe('The state name or abbreviation.'),
  '+': 'reject',
})

export type Address = typeof AddressSchema.infer

export const ExclusionRuleSchema = type({
  'description?': 'string',
  'device?': type('string').describe('The device type that the exclusion rules apply to.'),
  'excludeAirplay?': type('boolean').describe('Prevent airplay from an apple device.'),
  'excludeChromecast?': type('boolean').describe('Prevent chromecasting.'),
  'excludeDelivery?': "'Stream' | 'Download' | 'StreamOrDownload' | 'ProgressiveDownload' | 'None'",
  'excludeMinResolution?': "'SD' | 'HD-720' | 'HD-1080' | 'HD-4K' | 'External' | 'Unknown'",
  '+': 'reject',
}).describe('Defines playback exclusion rules for an Offer or Entitlement.')

export type ExclusionRule = typeof ExclusionRuleSchema.infer

export const OfferRightsSchema = type({
  deliveryType: "'Stream' | 'Download' | 'StreamOrDownload' | 'ProgressiveDownload' | 'None'",
  'exclusionRules?': type(ExclusionRuleSchema)
    .array()
    .describe('Any specific playback exclusion rules.'),
  'maxDownloads?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of allowed downloads.',
  ),
  'maxPlays?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of allowed plays.',
  ),
  ownership: "'Subscription' | 'Free' | 'Rent' | 'Own' | 'None'",
  'playPeriod?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The length of time in minutes which the rental will last once played for the first time.',
  ),
  'rentalPeriod?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The length of time in minutes which the rental will last once purchased.',
  ),
  resolution: "'SD' | 'HD-720' | 'HD-1080' | 'HD-4K' | 'External' | 'Unknown'",
  scopes: 'string[]',
}).describe('The base type for both Offer and Entitlement.')

export type OfferRights = typeof OfferRightsSchema.infer

export const ClassificationSummarySchema = type({
  code: type('string').describe('The unique code for a classification.'),
  name: type('string').describe('The name of the classification for display.'),
})

export type ClassificationSummary = typeof ClassificationSummarySchema.infer

export const EntitlementSchema = type(OfferRightsSchema).and(
  type({
    'activationDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'The date of activation. If no date is defined the entitlement has not be activated.',
    ),
    'classification?': ClassificationSummarySchema,
    'creationDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The date the entitlement was created.'),
    'expirationDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The date the entitlement expires.'),
    'itemId?': type('string').describe('The id of the item this entitlement is for.'),
    'itemType?': type(
      "'movie' | 'show' | 'season' | 'episode' | 'program' | 'link' | 'trailer' | 'channel' | 'customAsset'",
    ).describe('The type of item this entitlement is for.'),
    'mediaDuration?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'The duration of the entitled media.',
    ),
    'planId?': type('string').describe('The id of the plan this entitlement is for.'),
    'playCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'How many times the media has been played.',
    ),
    'remainingDownloads?': type(
      'number.integer >= -2147483648 & number.integer <= 2147483647',
    ).describe('How many more downloads of this media are available.'),
  }),
)

export type Entitlement = typeof EntitlementSchema.infer

export const ProfileSummarySchema = type({
  'color?': type('string').describe('Hex color value assigned to the profile.'),
  'heroAutoplay?': type('boolean').describe('Gets the Hero row clip auto playback enabled'),
  'heroWithAudio?': type('boolean').describe('Gets the Hero row clip auto playback audio enabled'),
  id: type('string').describe('The id of the profile.'),
  isActive: type('boolean').describe(
    'Whether the profile is active or not.\n\n**DEPRECATED** - Always true. Inactive profiles are no longer returned.\n',
  ),
  'languageCode?': type('string').describe(
    'The code of the preferred language for the profile.\nMust be a valid ISO language code e.g. "en-US" and must match the code of\none of the languages specified in the app config.\nSee https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes\n',
  ),
  marketingEnabled: type('boolean').describe(
    'Whether the profile has opted in or out of marketing material.\n\n**DEPRECATED** - Marketing material is no longer tied to profiles, only account. See `Account.marketingEnabled`.\n',
  ),
  'maxRatingContentFilter?': ClassificationSummarySchema,
  'minRatingPlaybackGuard?': ClassificationSummarySchema,
  name: type('string').describe('The unique name of the profile.'),
  pinEnabled: type('boolean').describe('Whether a pin is required to enter the profile.'),
  purchaseEnabled: type('boolean').describe(
    'Whether the profile can make purchases with the account payment options.',
  ),
  segments: type('string[]').describe('The segments a profile has been placed under'),
})

export type ProfileSummary = typeof ProfileSummarySchema.infer

export const SubscriptionSchema = type({
  code: type('string').describe('The unique subscription code.'),
  'endDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The end date of a subscription.\n\nAfter this date the subscription will become expired. If this is a recurring\nsubscription which has not been cancelled then the account holder will be\nautomatically charged and a new subscription will be activated.\n\nSome subscriptions may not have an end date, in which case this\nproperty will not exist.\n',
  ),
  'id?': type('string').describe('Unique identifier for the subscription.'),
  isTrialPeriod: type('boolean').describe(
    'True if a subscription is in its trial period, false if not.',
  ),
  planId: type('string').describe('The plan a subscription belongs to.'),
  startDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The start date of a subscription.'),
  status: type("'Active' | 'Cancelled' | 'Lapsed' | 'Expired' | 'None'").describe(
    'The status of a subscription.',
  ),
  '+': 'reject',
})

export type Subscription = typeof SubscriptionSchema.infer

export const AccountSchema = type({
  'address?': AddressSchema,
  'defaultPaymentInstrumentId?': type('string').describe(
    'The id of the payment instrument to use by default for account transactions.\n\n **DEPRECATED** The property `defaultPaymentMethodId` is now preferred.\n',
  ),
  'defaultPaymentMethodId?': type('string').describe(
    'The id of the payment method to use by default for account transactions.',
  ),
  'emailVerified?': type('boolean').describe(
    'Whether the email address has been verified.\n\nUsers who receive an emailed verification url click the link to verify their email address.\n',
  ),
  'entitlements?': type(EntitlementSchema)
    .array()
    .describe('The list of entitlements to playback specific items.'),
  'firstName?': type('string').describe('The first name of the account holder.'),
  id: type('string').describe('The id of the account.'),
  'isFirstTimeSubscriber?': type('boolean').describe(
    'Whether the account has the very first subscription.',
  ),
  'lastName?': type('string').describe('The last name of the account holder.'),
  marketingEnabled: type('boolean').describe(
    'Whether the account has opted in or out of marketing material.',
  ),
  'minRatingPlaybackGuard?': type('string').describe(
    'The classification rating defining the minimum rating level a user should be\nforced to enter the account pin code for playback. Anything at this rating\nlevel or above will require the pin for playback.\n\ne.g. AUOFLC-MA15+\n\nIf you want to disable this guard pass an empty string or `null`.\n',
  ),
  pinEnabled: type('boolean').describe('When an account level pin is defined this will be true.'),
  primaryProfileId: type('string').describe('The id of the primary profile.'),
  profiles: type(ProfileSummarySchema).array().describe('The list of profiles under this account.'),
  'segments?': type('string[]').describe('The segments an account has been placed under'),
  subscriptionCode: type('string').describe(
    'The active subscription code for an account.\n\nThe value of this should be passed to any endpoints accepting a `sub` query parameter.\n',
  ),
  'subscriptions?': type(SubscriptionSchema)
    .array()
    .describe('The list of subscriptions, if any, the account has signed up to.'),
  trackingEnabled: type('boolean').describe(
    'Whether usage tracking is associated with the account or anonymous.',
  ),
  'usedFreeTrial?': type('boolean').describe(
    'Whether the account has used up their free trial period of a plan.',
  ),
  email: 'unknown',
  '+': 'delete',
})

export type Account = typeof AccountSchema.infer

export const DeviceRegistrationWindowSchema = type({
  endDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The end date of the current period.\n\nThis is based on the value of `startDate` plus the number of days defined by  `periodDays`.\n',
  ),
  limit: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum de/registrations that can be made in a period.',
  ),
  periodDays: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of days a de/registration period runs for.',
  ),
  remaining: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The remaining de/registrations that can be made in the current period.',
  ),
  startDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The start date of the current period.\n\nThis is based on the earliest device de/registrations in the past N days, where\nN is defined by `periodDays`.\n\nIf no device has been de/registered then start date will be from the current date.\n',
  ),
  '+': 'reject',
})

export type DeviceRegistrationWindow = typeof DeviceRegistrationWindowSchema.infer

export const DeviceSchema = type({
  id: type('string').describe('The unique identifier for this device e.g. serial number.'),
  name: type('string').describe('The human recognisable name for this device.'),
  registrationDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date this device was registered.'),
  type: type('string').describe('The device type e.g. web_browser.'),
  '+': 'reject',
})

export type Device = typeof DeviceSchema.infer

export const AccountDevicesSchema = type({
  'deregistrationWindow?': DeviceRegistrationWindowSchema,
  devices: type(DeviceSchema).array().describe('The array of registered playack devices.'),
  maxRegistered: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of playback devices that can be registered\nunder an account at a single time.\n\nIf there is no maximum defined this value will be `-1`.\n',
  ),
  'registrationWindow?': DeviceRegistrationWindowSchema,
  '+': 'reject',
})

export type AccountDevices = typeof AccountDevicesSchema.infer

export const AccountNonceSchema = type({
  value: type('string').describe('The nonce value.'),
  '+': 'reject',
})

export type AccountNonce = typeof AccountNonceSchema.infer

export const AccountTokenByCodeRequestSchema = type({
  code: type('string').describe('The generated device authorization code.'),
  id: type('string').describe('The unique identifier for the device e.g. serial number.'),
  scopes: type("'Catalog' | 'Commerce' | 'Settings' | 'Playback'")
    .array()
    .describe('The scope(s) of the token(s) required.'),
  '+': 'reject',
})

export type AccountTokenByCodeRequest = typeof AccountTokenByCodeRequestSchema.infer

export const AccountTokenRequestSchema = type({
  'cookieType?': type("'Session' | 'Persistent'").describe(
    "If you specify a cookie type then a content filter cookie will be returned\nalong with the token(s). This is only intended for web based clients which\nneed to pass the cookies to a server to render a page based on the user's\ncontent filters e.g subscription code.\n\nIf type `Session` the cookie will be session based.\nIf type `Persistent` the cookie will have a medium term lifespan.\nIf undefined no cookies will be set.\n",
  ),
  email: type('string').describe('The email associated with the account.'),
  password: type('string').describe('The password associated with the account.'),
  scopes: type("'Catalog' | 'Commerce' | 'Settings' | 'Playback'")
    .array()
    .describe(
      'The scope(s) of the tokens required.\nFor each scope listed an Account and Profile token of that scope will be returned\n',
    ),
  '+': 'reject',
})

export type AccountTokenRequest = typeof AccountTokenRequestSchema.infer

export const AccountUpdateRequestSchema = type({
  'address?': AddressSchema,
  'defaultPaymentInstrumentId?': type('string').describe(
    'The id of the payment instrument to use by default for account transactions.\n\n**DEPRECATED** The property `defaultPaymentMethodId` is now preferred.\n',
  ),
  'defaultPaymentMethodId?': type('string').describe(
    'The id of the payment method to use by default for account transactions.',
  ),
  'firstName?': type('string').describe('The first name of the account holder.'),
  'lastName?': type('string').describe('The last name of the account holder.'),
  'minRatingPlaybackGuard?': type('string').describe(
    'The classification rating defining the minimum rating level a user should be\nforced to enter the account pin code for playback. Anything at this rating\nlevel or above will require the pin for playback.\n\ne.g. AUOFLC-MA15+\n\nIf you want to disable this guard pass an empty string or `null`.\n',
  ),
  'segments?': type('string[]').describe('The segments an account should be placed under'),
  'trackingEnabled?': type('boolean').describe(
    'Whether usage tracking is associated with an account or anonymous.',
  ),
  '+': 'reject',
})

export type AccountUpdateRequest = typeof AccountUpdateRequestSchema.infer

export const AddPaymentMethodRequestSchema = type({
  'makeDefault?': type('boolean').describe(
    'Whether this payment method should become the account default when \nmaking purchases.\n\nNote that if this is the first payment method of type Card being added to an\naccount then it will become the default whether this property is true or false.\n',
  ),
  token: type('string').describe(
    'The payment provider token representing a payment method, obtained by\nsubmitting payment method details to your third party provider.\n',
  ),
  type: type("'Card'").describe('The type of payment method.'),
  '+': 'reject',
})

export type AddPaymentMethodRequest = typeof AddPaymentMethodRequestSchema.infer

export const ClassificationSchema = type(ClassificationSummarySchema).and(
  type({
    'advisoryText?': type('string').describe('Parental advisort text.'),
    images: type({ '[string]': 'string.url' }),
    level: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'The level of this classification when compared with its siblings.\nA higher level means a greater restriction.\nEach classification in a system should have a unique level.\n',
    ),
    system: type('string').describe('The parent system code of the classification.'),
  }),
)

export type Classification = typeof ClassificationSchema.infer

export const ThemeColorSchema = type({
  name: type('string').describe('The name of the theme color.'),
  'opacity?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .atLeast(0)
    .atMost(1)
    .describe(
      'The opacity of the theme color from 0 to 1.\n\nWhen omitted, no opacity level is to be applied to the color, or in other words we\nassume the color has an opacity of 1\n',
    ),
  value: type('string').describe('The hex value of the theme color.'),
  '+': 'reject',
})

export type ThemeColor = typeof ThemeColorSchema.infer

export const ThemeSchema = type({
  colors: type(ThemeColorSchema).array().describe('The list of colors defined for the theme.'),
  type: type("'Background' | 'Text' | 'Custom'").describe('The type of theme.'),
  '+': 'reject',
})

export type Theme = typeof ThemeSchema.infer

export const AppConfigDisplaySchema = type({
  themes: type(ThemeSchema).array().describe('An array of globally configured themes.'),
  '+': 'reject',
})

export type AppConfigDisplay = typeof AppConfigDisplaySchema.infer

export const AppConfigGeneralSchema = type({
  'currencyCode?': type('string').describe('The currency code to target.'),
  'customFields?': type('unknown').describe('A map of custom configuration fields.'),
  'defaultTimeZone?': type('string').describe('The default time zone of the site. e.g. "Etc/GMT"'),
  'facebookAppId?': type('string').describe(
    'The Facebook application id associated with an environment.',
  ),
  'gaToken?': type('string').describe('A Google Analytics token to track applicaton user events.'),
  'itemImageTypes?': type({ '[string]': 'string' }).describe(
    'A map of default item image types where the key is the item types.',
  ),
  'mandatorySignIn?': type('boolean').describe(
    'Whether to require sign in for customers to access content.',
  ),
  'maxUserRating?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum value allowed for user ratings.',
  ),
  'stripeKey?': type('string').describe('The public Stripe key to use for payment transactions.'),
  'websiteUrl?': type('string.url').describe('The url of the primary website.'),
  '+': 'reject',
})

export type AppConfigGeneral = typeof AppConfigGeneralSchema.infer

export const LanguageSchema = type({
  code: type('string').describe(
    'The ISO language code of the language e.g. "en-US".\nSee https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes\n',
  ),
  label: type('string').describe('Display label for the language.'),
  title: type('string').describe('Display title for the language.'),
  '+': 'reject',
})

export type Language = typeof LanguageSchema.infer

export const AppConfigI18nSchema = type({
  languages: type(LanguageSchema).array().describe('An array of available languages.'),
  '+': 'reject',
})

export type AppConfigI18n = typeof AppConfigI18nSchema.infer

export const AppConfigLinearSchema = type({
  'scheduleCacheMaxAgeMinutes?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The maximum minutes of schedule cache time.'),
  'viewingWindowDaysAfter?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Number of available upcoming day schedules.'),
  'viewingWindowDaysBefore?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Number of available day schedules in the past.'),
  '+': 'reject',
})

export type AppConfigLinear = typeof AppConfigLinearSchema.infer

export const OfferSchema = type(OfferRightsSchema).and(
  type({
    availability: "'Available' | 'ComingSoon'",
    'customFields?': type('unknown').describe(
      'A map of custom fields defined by a curator for an offer.',
    ),
    'endDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'id?': 'string',
    'name?': 'string',
    price: type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
    'startDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'subscriptionCode?': type('string').describe(
      'The code of the subscription this offer is offered under, if any.',
    ),
  }),
)

export type Offer = typeof OfferSchema.infer

export const ItemSummarySchema = type({
  'advisoryText?': type('string').describe(
    'Advisory text about this item, related to the classification',
  ),
  'availableEpisodeCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The number of available episodes in the season, if the item is a season.'),
  'availableSeasonCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The number of available seasons in the show, if the item is a show.'),
  'averageUserRating?': type('number >= 0').describe(
    'The average user rating.\nWhen based on user ratings from our system this will be out of 10.\n',
  ),
  'badge?': type('string').describe('The badge this item has.'),
  'channelShortCode?': type('string').describe('The channel short code, if the item is a channel.'),
  'classification?': ClassificationSummarySchema,
  'contextualTitle?': type('string').describe(
    'A contextually relative title to display after a parent title.\nMostly applicable to Season, Episode and Trailer.\n',
  ),
  'customFields?': type('unknown').describe(
    'A map of custom fields defined by a curator for an item.',
  ),
  'customId?': type('string').describe(
    'A custom identifier for this item.\nFor example the id for this item under a different content system.\n',
  ),
  'duration?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
  ).describe('The duration of the media in seconds.'),
  'episodeCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of episodes in the season, if the item is a season.',
  ),
  'episodeName?': type('string').describe('The full name of an episode.'),
  'episodeNumber?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of an episode, if the item is an episode.',
  ),
  'genres?': type('string[]').describe('The array of genres this item belongs to.'),
  'hasClosedCaptions?': type('boolean').describe('Whether closed captioning is available.'),
  id: type('string').describe('Unique identifier for an Item'),
  'images?': type({ '[string]': 'string.url' }),
  'offers?': type(OfferSchema).array().describe('The array of available offers for this item.'),
  path: type('string').describe(
    'The path to the detail page of this item. Can be used to load the item detail page via the /page endpoint.',
  ),
  'releaseYear?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The year this item was released',
  ),
  'scopes?': type('string[]').describe('The scopes for this item'),
  'seasonId?': type('string').describe(
    'The identifier of the season this item belongs to, if the item is an episode.',
  ),
  'seasonNumber?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of a season, if the item is a season.',
  ),
  'shortDescription?': type('string').describe('A truncated description of the item'),
  'showId?': type('string').describe(
    'The identifier of the show this item belongs to, if the item is a season or episode.',
  ),
  'showTitle?': 'string',
  'subtype?': type('string').describe(
    'Subtype of the item. Mainly used to identify different types when `type`\nis `customAsset`\n',
  ),
  'tagline?': type('string').describe('The tagline of the item'),
  'themes?': type(ThemeSchema).array().describe('Gets themes associated with the item'),
  title: type('string').describe('The display title of the item.'),
  type: type(
    "'movie' | 'show' | 'season' | 'episode' | 'program' | 'link' | 'trailer' | 'channel' | 'customAsset'",
  ).describe('The type of item'),
  'watchPath?': type('string').describe(
    'The path to watch this item, if the item is a watchable type, e.g. a `movie`, `program` and `episode`.',
  ),
})

export type ItemSummary = typeof ItemSummarySchema.infer

export const ContinueWatchingListDataExpansionSchema = type({
  'episode?': ItemSummarySchema,
  'season?': ItemSummarySchema,
  'show?': ItemSummarySchema,
  '+': 'reject',
})

export type ContinueWatchingListDataExpansion = typeof ContinueWatchingListDataExpansionSchema.infer

export const ContinueWatchingListDataSchema = type({
  'itemInclusions?': type({ '[string]': ContinueWatchingListDataExpansionSchema }).describe(
    'Object where keys are itemIds for the items in the list and values are objects\ncontaining additional items (either episode/season/show) that were requested\nin the "include" query option.\n\nFor example if you request the ContinueWatching list with "season" items in\nthe list, you can specify `include=episode` and then the specific next episode\nwill be returned in this object.\n',
  ),
  '+': 'reject',
}).describe('List data for ContinueWatching List')

export type ContinueWatchingListData = typeof ContinueWatchingListDataSchema.infer

export const ListDataSchema = type({
  'ContinueWatching?': ContinueWatchingListDataSchema,
  '+': 'reject',
}).describe(
  'Extra data to accompany ItemList content. The (single) key in the object is\nthe list name and the data changes depending on the list\n',
)

export type ListData = typeof ListDataSchema.infer

export const PaginationAuthSchema = type({
  scope: type("'Catalog' | 'Commerce' | 'Settings'").describe('The token scope required.'),
  type: type("'UserAccount' | 'UserProfile'").describe('The token type required to load the list.'),
})

export type PaginationAuth = typeof PaginationAuthSchema.infer

export const PaginationOptionsSchema = type({
  'completed?': type('boolean').describe(
    "Items filtered by whether they've been fully watched or not.\n\nOnly available on the `/account/profile/watched/list` endpoint currently.\n",
  ),
  'itemType?': type(
    "'movie' | 'show' | 'season' | 'episode' | 'program' | 'link' | 'trailer' | 'channel' | 'customAsset'",
  ).describe('Specific item type filter.'),
  'maxRating?': type('string').describe(
    "The maximum rating (inclusive) of items returned, e.g. 'AUOFLC-PG'.",
  ),
  'order?': type("'asc' | 'desc'").describe('The applied sort order if any.'),
  'orderBy?': type("'a-z' | 'release-year' | 'date-added'").describe(
    'The applied sort ordering property if any.',
  ),
  'pageSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of items to return in a list page.',
  ),
  '+': 'reject',
})

export type PaginationOptions = typeof PaginationOptionsSchema.infer

export const PaginationSchema = type({
  'authorization?': PaginationAuthSchema,
  'next?': type('string').describe('Path to load next page of data, or null if not available'),
  'options?': PaginationOptionsSchema,
  page: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
  ).describe(
    'The current page number.\n\nA value of 0 indicates that the fist page has not yet been loaded. This is\nuseful when wanting to return the paging metadata to indicate how to\nload in the first page.\n',
  ),
  'previous?': type('string').describe(
    'Path to load previous page of data, or null if not available.',
  ),
  'size?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -1',
  ).describe(
    'The current page size.\n\nA value of -1 indicates that the size has not yet been determined. This may\narise when embedding secure list pagination info in a page which must be cached\nby a CDN. For example a Bookmarks list.\n',
  ),
  total: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -1',
  ).describe(
    'The total number of pages available given the current page size.\n\nA value of -1 indicates that the total has not yet been determined. This may\narise when embedding secure list pagination info in a page which must be cached\nby a CDN. For example a Bookmarks list.\n',
  ),
  '+': 'reject',
})

export type Pagination = typeof PaginationSchema.infer

export const ItemListSchema = type({
  'customFields?': type('unknown').describe(
    'A map of custom fields defined by a curator for a list.',
  ),
  'description?': type('string').describe('A full description of this list.'),
  id: type('string').describe('The id of this list'),
  'images?': type({ '[string]': 'string.url' }),
  'itemTypes?': type(
    "'movie' | 'show' | 'season' | 'episode' | 'program' | 'link' | 'trailer' | 'channel' | 'customAsset'",
  )
    .array()
    .describe('The types of items in the list'),
  items: type(ItemSummarySchema).array().describe('A list of items'),
  'listData?': ListDataSchema,
  paging: PaginationSchema,
  'parameter?': type('string').describe(
    'If this list is parameterized, then this contains the parameter of the list in the format `name:value`.\nFor example the Movies Genre list will take a parameter `genre` with a given value. e.g. `genre:action` or `genre:drama`.',
  ),
  path: type('string').describe('The path of this list'),
  'shortDescription?': type('string').describe('A short description of this list.'),
  size: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total size of the list',
  ),
  'tagline?': type('string').describe('The tagline of the item.'),
  'themes?': type(ThemeSchema).array(),
  'title?': type('string').describe('The title of this list'),
  '+': 'reject',
}).describe('A pageable list of items.')

export type ItemList = typeof ItemListSchema.infer

export const NavContentSchema = type({
  'imageType?': type('string').describe(
    'The image type to target when rendering items of the list.\n\ne.g wallpaper, poster, hero3x1, logo.\n',
  ),
  'list?': ItemListSchema,
  'title?': type('string').describe('The title of the embedded navigation content.'),
})

export type NavContent = typeof NavContentSchema.infer

export const NavEntrySchema = scope({
  NavContentSchema: NavContentSchema,
  NavEntrySchema: {
    'children?': ['NavEntrySchema[]', '@', 'Child nav entries.'],
    'content?': 'NavContentSchema',
    'customFields?': [
      'unknown',
      '@',
      'A map of custom fields defined by a curator for a nav entry.',
    ],
    depth: [
      'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
      '@',
      'The depth of the NavEntry (top level is 0)',
    ],
    'featured?': [
      'boolean',
      '@',
      'True if this is a featured menu item.\n\nFeatured menu items may have a more prominent presentation than others in the navigation.\n',
    ],
    'icon?': ['string', '@', 'The icon for this nav entry.'],
    'label?': ['string', '@', 'The text label for this nav entry.'],
    'path?': [
      'string',
      '@',
      "The path this nav entry links to.\nMay be undefined if the nav entry is not clickable e.g. a nav heading.\nIf the value begins with `http` then it's an external url.\n",
    ],
    '+': 'reject',
  },
}).export().NavEntrySchema

export type NavEntry = typeof NavEntrySchema.infer

export const NavigationSchema = type({
  'account?': NavEntrySchema,
  'copyright?': type('string').describe('Copyright information.'),
  'customFields?': type('unknown').describe(
    'A map of custom fields defined by a curator for navigation.',
  ),
  'footer?': NavEntrySchema,
  header: type(NavEntrySchema).array().describe('The header navigation.'),
  'mobile?': NavEntrySchema,
  '+': 'reject',
})

export type Navigation = typeof NavigationSchema.infer

export const AppConfigPlaybackSchema = type({
  chainPlayCountdown: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of seconds before autoplay of next video.\n\nIf set to 0 there will be no autoplay.\n',
  ),
  chainPlaySqueezeback: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'The number of seconds before the end of playback when the current video\nshould be minimized and user options are presented within the video player.\n\nIf set to 0 there will be no squeezeback.\n',
  ),
  chainPlayTimeout: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of minutes of user inactivity before autoplay is paused.\n\nIf set to 0 there will be no autoplay timeout.\n',
  ),
  heartbeatFrequency: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'How often a heartbeat should be renewed during playback.',
  ),
  viewEventPoints: type('number >= 0 & number <= 1')
    .array()
    .describe(
      'An array of percentage points in which to fire off plabyack view events.\nFor example a value of 0.5 would indicate that an event should be\nfired when the user is half way through the video.\nOften known as quartiles when four equaly spread event points.\n',
    ),
  '+': 'reject',
})

export type AppConfigPlayback = typeof AppConfigPlaybackSchema.infer

export const PageSummarySchema = type({
  id: type('string').describe('Unique identifier for the page.'),
  isStatic: type('boolean').describe(
    "True if this page is static and doesn't have any dynamic content to load.\n\nStatic pages don't need to go back to the page endpoint to load page content\ninstead the page summary loaded with the sitemap should be enough to determine\nthe page template type and render based on this.\n",
  ),
  isSystemPage: type('boolean').describe(
    "True if this page is a system page type.\n\n**DEPRECATED** This property doesn't have any real use in client applications\nanymore so shouldn't be used. It especially shouldn't be used to determine if\na page is static or not. Use the `isStatic` property instead.\n",
  ),
  'key?': type('string').describe('Key used to lookup a known page.'),
  path: type('string').describe('Unique path for the page.'),
  template: type('string').describe('Identifier for of the page template to render this page.'),
  title: type('string').describe('Title of the page.'),
})

export type PageSummary = typeof PageSummarySchema.infer

export const PlanSchema = type({
  alias: type('string').describe('An alias for a plan.'),
  benefits: type('string[]').describe('The list of benefits to display for a plan.'),
  billingPeriodFrequency: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Given the `billingPeriodType` this is how frequently it will run. e.g. every 2 weeks.',
  ),
  billingPeriodType: type("'day' | 'week' | 'month' | 'year' | 'none'").describe(
    'The type of billing period used.',
  ),
  currency: type('string').describe('The currency a plan is offered in.'),
  'customFields?': type('unknown').describe(
    'A map of custom fields defined by a curator for a plan.',
  ),
  hasTrialPeriod: type('boolean').describe('True if a plan has a trial period, false if not.'),
  id: type('string').describe('The identifier of a plan.'),
  isActive: type('boolean').describe('True if a plan is active, false if its retired.'),
  isFeatured: type('boolean').describe(
    'True if a plan should be highlighted as featured, false if not.',
  ),
  isPrivate: type('boolean').describe(
    'True if a plan should not be presented in the primary plan options, false if not.',
  ),
  'price?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The price of a plan. If a free plan then undefined.'),
  revenueType: type("'TVOD' | 'SVOD'").describe('The revenue type a plan targets.'),
  subscriptionCode: type('string').describe('The subscription code a plan targets.'),
  tagline: type('string').describe('The short tagline for a plan.'),
  termsAndConditions: type('string').describe('The terms and conditions for a plan.'),
  title: type('string').describe('The title of a plan.'),
  trialPeriodDays: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'How many days a trial period runs for a plan. Only valid if `hasTrialPeriod` is true.',
  ),
  type: type("'Free' | 'Subscription'").describe('The type of plan.'),
  '+': 'reject',
})

export type Plan = typeof PlanSchema.infer

export const AppConfigSubscriptionSchema = type({
  'plans?': type(PlanSchema)
    .array()
    .describe('The available public plans a user can subscribe to.'),
  '+': 'reject',
})

export type AppConfigSubscription = typeof AppConfigSubscriptionSchema.infer

export const AppConfigSchema = type({
  'classification?': type({ '[string]': ClassificationSchema }).describe(
    'The map of classification ratings.',
  ),
  'display?': AppConfigDisplaySchema,
  'general?': AppConfigGeneralSchema,
  'i18n?': AppConfigI18nSchema,
  'linear?': AppConfigLinearSchema,
  'navigation?': NavigationSchema,
  'playback?': AppConfigPlaybackSchema,
  'sitemap?': type(PageSummarySchema).array(),
  'subscription?': AppConfigSubscriptionSchema,
  '+': 'reject',
})

export type AppConfig = typeof AppConfigSchema.infer

export const BookmarkSchema = type({
  creationDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the bookmark was created.'),
  itemId: type('string').describe('The id of the item bookmarked.'),
  '+': 'reject',
})

export type Bookmark = typeof BookmarkSchema.infer

export const BtPlanListItemSchema = type({
  'amount?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The price of a plan. If a free plan then undefined.'),
  ctaText: type('string').describe('The textual description.'),
  currency: type('string').describe('The currency a plan is offered in.'),
  description: type('string').describe('The textual description.'),
  'ees07PlanDescription?': 'string',
  'ees07PlanTitle?': 'string',
  'ees07Title?': 'string',
  headerText: type('string').describe('The textual description.'),
  heroText: type('string').describe('The textual description.'),
  id: type('string').describe('The identifier of a plan.'),
  'interval?': type("'day' | 'week' | 'month' | 'year' | 'none'").describe(
    'The type of billing period used.',
  ),
  'intervalCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Given the `interval` this is how frequently it will run. e.g. every 2 weeks.',
  ),
  longText: type('string').describe('The textual description.'),
  nickname: type('string').describe('The title of a plan.'),
  'noThanksText?': 'string',
  product: type('string').describe('The product of a plan.'),
  'switchingText?': 'string',
  'termsAndConditionsItunes?': 'string',
  'termsAndConditionsStripe?': 'string',
  trialPeriodDays: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'How many days a trial period runs for a plan. Only valid if `hasTrialPeriod` is true.',
  ),
  '+': 'reject',
})

export type BtPlanListItem = typeof BtPlanListItemSchema.infer

export const BtPlansSchema = type({
  plans: type(BtPlanListItemSchema).array().describe('The list of available plans.'),
  '+': 'reject',
})

export type BtPlans = typeof BtPlansSchema.infer

export const BtValidateTokenResponseSchema = type({})

export type BtValidateTokenResponse = typeof BtValidateTokenResponseSchema.infer

export const ChangePasswordRequestSchema = type({
  password: type('string').describe('The new password for the account.'),
  profileToken: type('string').describe('The ITV profile token.'),
  '+': 'reject',
})

export type ChangePasswordRequest = typeof ChangePasswordRequestSchema.infer

export const ChangePinRequestSchema = type({
  pin: type('string').describe('The new pin to set.'),
  '+': 'reject',
})

export type ChangePinRequest = typeof ChangePinRequestSchema.infer

export const PersonSchema = type({
  name: type('string').describe('The name of the person.'),
  path: type('string').describe('The path to the person'),
})

export type Person = typeof PersonSchema.infer

export const CreditSchema = type(PersonSchema).and(
  type({
    'character?': type('string').describe('The name of the character.'),
    role: type(
      "'actor' | 'associateproducer' | 'coactor' | 'director' | 'executiveproducer' | 'filminglocation' | 'guest' | 'narrator' | 'other' | 'presenter' | 'producer' | 'productmanager' | 'thememusicby' | 'voice' | 'writer'",
    ).describe('The type of role the credit performed, e.g. actor.'),
  }),
)

export type Credit = typeof CreditSchema.infer

export const DeviceAuthorizationCodeSchema = type({
  code: type('string').describe('The generated device authorization code.'),
  '+': 'reject',
})

export type DeviceAuthorizationCode = typeof DeviceAuthorizationCodeSchema.infer

export const DeviceRegistrationRequestSchema = type({
  id: type('string').describe('The unique identifier for this device e.g. serial number.'),
  name: type('string').describe('A human recognisable name for this device.'),
  type: type('string').describe('The device type e.g. web_browser.'),
  '+': 'reject',
})

export type DeviceRegistrationRequest = typeof DeviceRegistrationRequestSchema.infer

export const EeBtEligibilitySchema = type({
  eligible: type('boolean').describe('Whether or not user is eligible'),
  'plan?': type('string').describe('The identifier of a plan.'),
  'source?': type('string').describe('Stripe etc.'),
  '+': 'reject',
})

export type EeBtEligibility = typeof EeBtEligibilitySchema.infer

export const EeCreatePinRequestSchema = type({
  accessToken: type('string').describe(
    'EE API authorization Token received from GET /ee/token/create.',
  ),
  msisdn: type('string').describe('The msisdn.'),
  'trackingHeader?': type('string').describe('trackingHeader'),
  '+': 'reject',
})

export type EeCreatePinRequest = typeof EeCreatePinRequestSchema.infer

export const EeCreatePinResponseSchema = type({
  pinReference: type('string').describe('The pinReference.'),
  trackingHeader: type('string').describe('trackingHeader'),
  '+': 'reject',
})

export type EeCreatePinResponse = typeof EeCreatePinResponseSchema.infer

export const EeCreateTokenResponseSchema = type({
  'accessToken?': type('string').describe(
    'The authentication token for later use to call EE endpoints.',
  ),
  'expiresIn?': 'number',
  'tokenType?': 'string',
  token: 'unknown',
  '+': 'reject',
})

export type EeCreateTokenResponse = typeof EeCreateTokenResponseSchema.infer

export const EeIdentityRequestSchema = type({
  accessToken: type('string').describe(
    'EE API authorization Token received from GET /ee/token/create.',
  ),
  sessionId: type('string').describe('The sessionId returned in the ee/session response.'),
  '+': 'reject',
})

export type EeIdentityRequest = typeof EeIdentityRequestSchema.infer

export const EeIdentityResponseSchema = type({
  'brand?': type('string').describe('The operator brand.'),
  'brandCode?': type('string').describe('The brand code.'),
  msisdn: type('string').describe('The msisdn.'),
  trackingHeader: type('string').describe('trackingHeader'),
  '+': 'reject',
})

export type EeIdentityResponse = typeof EeIdentityResponseSchema.infer

export const EeOfferItemSchema = type({
  name: type('string').describe('The identifier of an offer.'),
  '+': 'reject',
})

export type EeOfferItem = typeof EeOfferItemSchema.infer

export const EeOffersRequestSchema = type({
  accessToken: type('string').describe(
    'EE API authorization Token received from GET /ee/token/create.',
  ),
  msisdn: type('string').describe('The msisdn.'),
  'trackingHeader?': type('string').describe('trackingHeader.'),
  '+': 'reject',
})

export type EeOffersRequest = typeof EeOffersRequestSchema.infer

export const EeOffersResponseSchema = type({
  eligibleOffers: type(EeOfferItemSchema).array().describe('The list of eligible offers.'),
  '+': 'reject',
})

export type EeOffersResponse = typeof EeOffersResponseSchema.infer

export const EePlanListItemSchema = type({
  'amount?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The price of a plan. If a free plan then undefined.'),
  ctaText: type('string').describe('The textual description.'),
  currency: type('string').describe('The currency a plan is offered in.'),
  description: type('string').describe('The textual description.'),
  headerText: type('string').describe('The textual description.'),
  heroText: type('string').describe('The textual description.'),
  id: type('string').describe('The identifier of a plan.'),
  'interval?': type("'day' | 'week' | 'month' | 'year' | 'none'").describe(
    'The type of billing period used.',
  ),
  'intervalCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Given the `interval` this is how frequently it will run. e.g. every 2 weeks.',
  ),
  longText: type('string').describe('The textual description.'),
  nickname: type('string').describe('The title of a plan.'),
  product: type('string').describe('The product of a plan.'),
  trialPeriodDays: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'How many days a trial period runs for a plan. Only valid if `hasTrialPeriod` is true.',
  ),
  '+': 'reject',
})

export type EePlanListItem = typeof EePlanListItemSchema.infer

export const EePlansSchema = type({
  plans: type(EePlanListItemSchema).array().describe('The list of available plans.'),
  '+': 'reject',
})

export type EePlans = typeof EePlansSchema.infer

export const EeSessionIdRequestSchema = type({
  accessToken: type('string').describe(
    'EE API authorization Token received from GET /ee/token/create.',
  ),
  clientIP: type('string').describe('The IP address of the requesting device.'),
  '+': 'reject',
})

export type EeSessionIdRequest = typeof EeSessionIdRequestSchema.infer

export const EeSessionIdResponseSchema = type({
  sessionId: type('string').describe('The assigned SessionId.'),
  '+': 'reject',
})

export type EeSessionIdResponse = typeof EeSessionIdResponseSchema.infer

export const EeValidatePinRequestSchema = type({
  accessToken: type('string').describe(
    'EE API authorization Token received from GET /ee/token/create.',
  ),
  pin: type('string').describe('The pin entered by a user. 6 digits'),
  pinReference: type('string').describe('The pinReference.'),
  'trackingHeader?': type('string').describe(
    'Tracking header to be able to search logs for a specific user requests. If not provided it will be generated. FE should store it for later user.',
  ),
  '+': 'reject',
})

export type EeValidatePinRequest = typeof EeValidatePinRequestSchema.infer

export const EeValidatePinResponseSchema = type({
  'pinValid?': type('string').describe('The validation status.'),
  trackingHeader: type('string').describe('trackingHeader'),
  validationStatus: 'unknown',
  '+': 'reject',
})

export type EeValidatePinResponse = typeof EeValidatePinResponseSchema.infer

export const ItemClipFileSchema = type({
  'channels?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of audio channels.',
  ),
  deliveryType: type("'Stream' | 'Progressive' | 'Download'").describe(
    'The way in which the media file is delivered.',
  ),
  drm: type('string').describe("The type of drm used to encrypt the media. 'None' if unencrypted."),
  format: type('string').describe('The format the media was encoded in.'),
  height: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The height of the video media.',
  ),
  language: type('string').describe("The language code for the media, e.g. 'en'."),
  name: type('string').describe('The name of the media file.'),
  resolution: type("'SD' | 'HD-720' | 'HD-1080' | 'HD-4K' | 'External' | 'Unknown'").describe(
    'The resolution of the video media.',
  ),
  url: type('string.url').describe('The url to access the media file.'),
  width: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The width of the video media.',
  ),
  '+': 'delete',
})

export type ItemClipFile = typeof ItemClipFileSchema.infer

export const ItemClipFilesSchema = type({
  clips: type(ItemClipFileSchema).array().describe('Array of item clip file.'),
  id: type('string').describe('Unique identifier for an Item'),
})

export type ItemClipFiles = typeof ItemClipFilesSchema.infer

export const ItemClipFilesListSchema = type({
  items: type(ItemClipFilesSchema).array().describe('A list of items'),
  '+': 'reject',
}).describe('A list of items with its clip files.')

export type ItemClipFilesList = typeof ItemClipFilesListSchema.infer

export const ItemCustomMetadataSchema = type({
  name: type('string').describe('The name of the custom metadata.'),
  value: type('string').describe('The value of the custom metadata.'),
}).describe('Custom metadata associated with an item.')

export type ItemCustomMetadata = typeof ItemCustomMetadataSchema.infer

export const ItemDetailSchema = scope({
  ItemSummarySchema: ItemSummarySchema,
  CreditSchema: CreditSchema,
  ItemCustomMetadataSchema: ItemCustomMetadataSchema,
  ItemListSchema: ItemListSchema,
  ItemDetailSchema: [
    'ItemSummarySchema',
    '&',
    {
      'copyright?': ['string', '@', 'Copyright information about this item'],
      'credits?': ['CreditSchema[]', '@', 'A list of credits associated with this item.'],
      'customMetadata?': [
        'ItemCustomMetadataSchema[]',
        '@',
        'An ordered list of custom name-value-pair item metadata.\n\nUsually displayed on an item detail page.\n',
      ],
      'description?': ['string', '@', 'The description of this item.'],
      'distributor?': ['string', '@', 'The distributor of this item.'],
      'episodes?': 'ItemListSchema',
      'eventDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The optional date of an event.\nSpecific to a Program item type.\n'),
      'genrePaths?': [
        'string[]',
        '@',
        'An array of genre paths mapping to the values within the `genres` array from ItemSummary.\n',
      ],
      'location?': [
        'string',
        '@',
        'The optional location (e.g. city) of an event.\nSpecific to a Program item type.\n',
      ],
      'season?': 'ItemDetailSchema',
      'seasons?': 'ItemListSchema',
      'show?': 'ItemDetailSchema',
      'totalUserRatings?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
        '@',
        'The total number of users who have rated this item.',
      ],
      'trailers?': ['ItemSummarySchema[]', '@', 'A list of trailers associated with this item.'],
      'venue?': [
        'string',
        '@',
        'The optional venue of an event.\nSpecific to a Program item type.\n',
      ],
    },
  ],
}).export().ItemDetailSchema

export type ItemDetail = typeof ItemDetailSchema.infer

export const ItemDownloadableSchema = type({
  downloadable: type('boolean').describe('is the item downloadable?'),
  id: type('string').describe('Unique identifier for an Item'),
})

export type ItemDownloadable = typeof ItemDownloadableSchema.infer

export const ItemDownloadableListSchema = type({
  items: type(ItemDownloadableSchema).array().describe('A list of items'),
  '+': 'reject',
}).describe('A list of items downloadable data.')

export type ItemDownloadableList = typeof ItemDownloadableListSchema.infer

export const ItemDownloadableRequestSchema = type({
  ids: type('string').describe('Comma-separated list of AXIS item ids.'),
  '+': 'reject',
})

export type ItemDownloadableRequest = typeof ItemDownloadableRequestSchema.infer

export const ItemPurchaseSchema = type({
  id: type('string').describe('The identifier of the purchased item.'),
  ownership: type("'Subscription' | 'Free' | 'Rent' | 'Own' | 'None'").describe(
    'The ownership of the purchased item.',
  ),
  resolution: type("'SD' | 'HD-720' | 'HD-1080' | 'HD-4K' | 'External' | 'Unknown'").describe(
    'The resolution of the purchased item.',
  ),
  title: type('string').describe('The title of the purchased item.'),
  type: type(
    "'movie' | 'show' | 'season' | 'episode' | 'program' | 'link' | 'trailer' | 'channel' | 'customAsset'",
  ).describe('The type of item purchased.'),
  '+': 'reject',
})

export type ItemPurchase = typeof ItemPurchaseSchema.infer

export const ItemScheduleSchema = type({
  'blackout?': type('boolean').describe(
    'True if this schedule represents time when the channel is completely off air.',
  ),
  channelId: type('string').describe('The id of the channel item this schedule belongs to.'),
  endDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time this schedule ends.'),
  'featured?': type('boolean').describe('True if this is a featured item schedule.'),
  id: 'string',
  'live?': type('boolean').describe('True if this is a live event.'),
  'repeat?': type('boolean').describe(
    'True if this has been aired previously on the same channel.',
  ),
  startDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time this schedule starts.'),
  '+': 'delete',
})

export type ItemSchedule = typeof ItemScheduleSchema.infer

export const ItemScheduleListSchema = type({
  channelId: type('string').describe('The id of the channel the schedules belong to.'),
  endDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time this list of schedules ends.'),
  schedules: type(ItemScheduleSchema).array().describe('The list of item schedules.'),
  startDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time this list of schedules starts.'),
  '+': 'reject',
})

export type ItemScheduleList = typeof ItemScheduleListSchema.infer

export const ItvAssignBtTokenRequestSchema = type({
  profileToken: type('string').describe('The ITV profile token'),
  token: type('string').describe('The validated userToken.'),
  '+': 'reject',
})

export type ItvAssignBtTokenRequest = typeof ItvAssignBtTokenRequestSchema.infer

export const ItvAssignMsisdnRequestSchema = type({
  eeProductId: type('string').describe('Product id from /ee/offers'),
  msisdn: type('string').describe('The validated msisdn.'),
  profileToken: type('string').describe('The ITV profile token'),
  trackingHeader: type('string').describe('trackingHeader'),
  '+': 'reject',
})

export type ItvAssignMsisdnRequest = typeof ItvAssignMsisdnRequestSchema.infer

export const ItvBillingHistoryRecordSchema = type({
  card: type({}).describe('The card info.'),
  charge: type({}).describe('The amount charged.'),
  invoice: type({}).describe('The object with invoice details.'),
  subscription: type({}).describe('The object with subscription payment details.'),
  '+': 'reject',
})

export type ItvBillingHistoryRecord = typeof ItvBillingHistoryRecordSchema.infer

export const ItvBillingHistorySchema = type({
  payment_history: type(ItvBillingHistoryRecordSchema)
    .array()
    .describe('The array of objects with subscription payment details.'),
  '+': 'reject',
})

export type ItvBillingHistory = typeof ItvBillingHistorySchema.infer

export const ItvBillingHistoryRequestSchema = type({
  profileToken: type('string').describe('The ITV profile token.'),
  '+': 'reject',
})

export type ItvBillingHistoryRequest = typeof ItvBillingHistoryRequestSchema.infer

export const ItvCancelSubscriptionRequestSchema = type({
  profileToken: type('string').describe('The ITV profile token.'),
  '+': 'reject',
})

export type ItvCancelSubscriptionRequest = typeof ItvCancelSubscriptionRequestSchema.infer

export const ItvCardDetailsSchema = type({
  card_type: type('string').describe('The payment card type (Visa/Mastercard/etc).'),
  exp_month: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Expiry date month.',
  ),
  exp_year: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Expiry date year.',
  ),
  last4: type('string').describe('The last 4 digit of card number.'),
  '+': 'reject',
})

export type ItvCardDetails = typeof ItvCardDetailsSchema.infer

export const ItvChangeCardDetailsRequestSchema = type({
  cardToken: type('string').describe('The credit card token.'),
  profileToken: type('string').describe('The ITV profile token.'),
  '+': 'reject',
})

export type ItvChangeCardDetailsRequest = typeof ItvChangeCardDetailsRequestSchema.infer

export const ItvChangeEmailRequestSchema = type({
  email: type('string').describe('New email address for account/profile.'),
  profileToken: type('string').describe('The ITV profile token.'),
  '+': 'reject',
})

export type ItvChangeEmailRequest = typeof ItvChangeEmailRequestSchema.infer

export const ItvChangeMarketingRequestSchema = type({
  emailOptIn: type('boolean').describe('Updated marketing preferences for account/profile.'),
  profileToken: type('string').describe('The ITV profile token.'),
  '+': 'reject',
})

export type ItvChangeMarketingRequest = typeof ItvChangeMarketingRequestSchema.infer

export const ItvCurrentSubscriptionSchema = type({
  cancelAtPeriodEnd: type('boolean').describe('The cancellation period end flag.'),
  collectionMethod: type('string').describe('The description of payment collection method.'),
  created: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The creation timestamp.',
  ),
  currentPeriodEnd: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The end of period timestamp.',
  ),
  currentPeriodStart: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The start of period timestamp.',
  ),
  plan: type({}).describe('The plan used during subsribing.'),
  status: type('string').describe('The status of subscription.'),
  '+': 'reject',
})

export type ItvCurrentSubscription = typeof ItvCurrentSubscriptionSchema.infer

export const ItvDeleteAccountRequestSchema = type({
  profileToken: type('string').describe('The ITV profile token.'),
  '+': 'reject',
})

export type ItvDeleteAccountRequest = typeof ItvDeleteAccountRequestSchema.infer

export const ItvEntitlementSchema = type({
  'card_type?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Start of subscription.'),
  expiry: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Expiry of subscription.'),
  plan: type({}).describe('Purchased plan data.'),
  source: type('string').describe('Source platform of purchase.'),
  subscriptionId: type('string').describe('Id of subscription.'),
  start: 'unknown',
  '+': 'reject',
})

export type ItvEntitlement = typeof ItvEntitlementSchema.infer

export const ItvEntitlementCancelationSchema = type({
  cancelled_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Cancelation datetime.'),
  itvId: type('string').describe('Itv internal id.'),
  source: type('string').describe('Source platform of cancelation.'),
  subscriptionId: type('string').describe('Id of subscription.'),
  '+': 'reject',
})

export type ItvEntitlementCancelation = typeof ItvEntitlementCancelationSchema.infer

export const ItvEntitlementCurrentSchema = type({
  source: type('string').describe('one of “itunes”, “stripe”, “amazon”, “google”'),
  '+': 'reject',
})

export type ItvEntitlementCurrent = typeof ItvEntitlementCurrentSchema.infer

export const ItvEntitlementPlanSchema = type({
  cost: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Source platform of purchase.',
  ),
  interval: type("'day' | 'week' | 'month' | 'year' | 'none'").describe(
    'The type of billing period used.',
  ),
  trialLength: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Given the `interval` this is how frequently it will run. e.g. every 2 weeks.',
  ),
  type: type('string').describe('Type of the plan.'),
  '+': 'reject',
})

export type ItvEntitlementPlan = typeof ItvEntitlementPlanSchema.infer

export const ItvEntitlementsHistorySchema = type({
  cancellations: type(ItvEntitlementCancelationSchema)
    .array()
    .describe('The results of availability checks.'),
  entitlements: type(ItvEntitlementSchema).array().describe('The results of availability checks.'),
  '+': 'reject',
})

export type ItvEntitlementsHistory = typeof ItvEntitlementsHistorySchema.infer

export const ItvFeatureFlagSchema = type({
  enabled: type('boolean').describe('Is the feature enabled?'),
  'flag?': type('string').describe('Feature flag data.'),
  '+': 'reject',
})

export type ItvFeatureFlag = typeof ItvFeatureFlagSchema.infer

export const ItvGetCardDetailsRequestSchema = type({
  profileToken: type('string').describe('The ITV profile token.'),
  '+': 'reject',
})

export type ItvGetCardDetailsRequest = typeof ItvGetCardDetailsRequestSchema.infer

export const ItvGetDiscountResponseSchema = type({
  'currency?': type('string').describe('Payment currency.'),
  'description?': type('string').describe('Description'),
  'headline?': type('string').describe('Headline'),
  id: type('string').describe('The if of a discount for a user.'),
  'initialCost?': type('number').describe('The initial cost.'),
  'longDescription?': type('string').describe('Long description'),
  'nickname?': type('string').describe('Discount nickname.'),
  'offerdurationperiod?': type('string').describe('How long the descount will be valid for.'),
  'shortDescription?': type('string').describe('Short description'),
  '+': 'reject',
})

export type ItvGetDiscountResponse = typeof ItvGetDiscountResponseSchema.infer

export const ItvGooglePaySubscriptionRequestSchema = type({
  purchaseToken: type('string').describe('the unique identifier for this purchase'),
  subscriptionItem: type('string').describe('the SKU of the item from the play console'),
  '+': 'reject',
})

export type ItvGooglePaySubscriptionRequest = typeof ItvGooglePaySubscriptionRequestSchema.infer

export const ItvHadEntitlementSchema = type({
  hasHadEntitlements: type('boolean').describe('whether the user has been previously entitlement'),
  '+': 'reject',
})

export type ItvHadEntitlement = typeof ItvHadEntitlementSchema.infer

export const ItvPinAuthRequestSchema = type({
  'cookieType?': type("'Session' | 'Persistent'").describe(
    "If you specify a cookie type then a content filter cookie will be returned\nalong with the token(s). This is only intended for web based clients which\nneed to pass the cookies to a server to render a page based on the user's\ncontent filters e.g subscription code.\n\nIf type `Session` the cookie will be session based.\nIf type `Persistent` the cookie will have a medium term lifespan.\nIf undefined no cookies will be set.\n",
  ),
  pin: type('string').describe('The 4-digit parental control pin.'),
  'scopes?': type("'Catalog' | 'Commerce' | 'Settings' | 'Playback'")
    .array()
    .describe('The scope(s) of the token(s) required.'),
  '+': 'reject',
})

export type ItvPinAuthRequest = typeof ItvPinAuthRequestSchema.infer

export const ItvPlanListItemSchema = type({
  amount: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The price of a plan. If a free plan then undefined.'),
  currency: type('string').describe('The currency a plan is offered in.'),
  description: type('string').describe('The textual description.'),
  id: type('string').describe('The identifier of a plan.'),
  interval: type("'day' | 'week' | 'month' | 'year' | 'none'").describe(
    'The type of billing period used.',
  ),
  intervalCount: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Given the `interval` this is how frequently it will run. e.g. every 2 weeks.',
  ),
  nickname: type('string').describe('The title of a plan.'),
  product: type('string').describe('The product description.'),
  'savingLabel?': type('string').describe('The saving label.'),
  'switchingText?': type('string').describe('The text to switch for.'),
  'trialPeriodDays?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'How many days a trial period runs for a plan. Only valid if `hasTrialPeriod` is true.',
  ),
  '+': 'reject',
})

export type ItvPlanListItem = typeof ItvPlanListItemSchema.infer

export const ItvPlansSchema = type({
  plans: type(ItvPlanListItemSchema).array().describe('The list of available plans.'),
  '+': 'reject',
})

export type ItvPlans = typeof ItvPlansSchema.infer

export const ItvProfileTokenSchema = type({
  profileToken: type('string').describe('The ITV profile token.'),
  '+': 'reject',
})

export type ItvProfileToken = typeof ItvProfileTokenSchema.infer

export const ItvProfileTokenRequestSchema = type({
  password: type('string').describe('The password.'),
  '+': 'reject',
})

export type ItvProfileTokenRequest = typeof ItvProfileTokenRequestSchema.infer

export const ItvPurchaseSchema = type({
  'customerId?': type('string').describe('The identifier of user in payment system.'),
  planId: type('string').describe('The identifier of subscription plan.'),
  'subscriptionId?': type('string').describe('The identifier of subscription in payment system.'),
  '+': 'reject',
})

export type ItvPurchase = typeof ItvPurchaseSchema.infer

export const ItvPurchaseRequestSchema = type({
  cardToken: type('string').describe('The credit card token.'),
  planId: type('string').describe('The identifier of the plan to purchase.'),
  profileToken: type('string').describe('The ITV profile token.'),
  'voucher?': type('string').describe('A coupon/voucher for a discount.'),
  '+': 'reject',
})

export type ItvPurchaseRequest = typeof ItvPurchaseRequestSchema.infer

export const ItvPurchaseStrongRequestSchema = type({
  'paymentMethodFromToken?': type('string').describe('A paymentMethodFromToken.'),
  'paymentMethodId?': type('string').describe('A paymentMethodId from Stripe.'),
  planId: type('string').describe('The identifier of the plan to purchase.'),
  profileToken: type('string').describe('The ITV profile token.'),
  'voucher?': type('string').describe('A coupon/voucher for a discount.'),
  '+': 'reject',
})

export type ItvPurchaseStrongRequest = typeof ItvPurchaseStrongRequestSchema.infer

export const ItvPurchaseStrongResponseSchema = type({
  'clientSecret?': type('string').describe('clientSecret.'),
  'customerId?': type('string').describe('The identifier of user in payment system.'),
  'intentId?': type('string').describe('IntentId.'),
  'intentType?': type('string').describe('intentType.'),
  'planId?': type('string').describe('The identifier of subscription plan.'),
  'status?': type('string').describe('Status.'),
  'subscriptionId?': type('string').describe('The identifier of subscription in payment system.'),
  '+': 'reject',
})

export type ItvPurchaseStrongResponse = typeof ItvPurchaseStrongResponseSchema.infer

export const ItvPurchaseWithOfferRequestSchema = type({
  couponId: type('string').describe(
    'A coupon/voucher for a discount. Can be retrieved from GET itv/voucher/{platform} endpoint',
  ),
  'paymentMethodFromToken?': type('string').describe('A paymentMethodFromToken.'),
  'paymentMethodId?': type('string').describe('A paymentMethodId from Stripe.'),
  planId: type('string').describe('The identifier of the plan to purchase.'),
  profileToken: type('string').describe('The ITV profile token.'),
  '+': 'reject',
})

export type ItvPurchaseWithOfferRequest = typeof ItvPurchaseWithOfferRequestSchema.infer

export const ItvPurchaseWithOfferResponseSchema = type({
  'clientSecret?': type('string').describe('clientSecret.'),
  'customerId?': type('string').describe('The identifier of user in payment system.'),
  'intentId?': type('string').describe('IntentId.'),
  'intentType?': type('string').describe('intentType.'),
  'paymentMethodId?': type('string').describe('Payment Method ID'),
  'status?': type('string').describe('Status.'),
  'subscriptionId?': type('string').describe('The identifier of subscription in payment system.'),
  '+': 'reject',
})

export type ItvPurchaseWithOfferResponse = typeof ItvPurchaseWithOfferResponseSchema.infer

export const ItvRokuTransactionRequestSchema = type({
  profileToken: type('string').describe('The ITV profile token.'),
  '+': 'reject',
})

export type ItvRokuTransactionRequest = typeof ItvRokuTransactionRequestSchema.infer

export const ItvSubscriptionFullPriceRenewalSchema = type({
  fullPriceRenewal: type('boolean').describe('full price renewal state.'),
  reason: type('string').describe('reason of full price renewal state.'),
  '+': 'reject',
})

export type ItvSubscriptionFullPriceRenewal = typeof ItvSubscriptionFullPriceRenewalSchema.infer

export const ItvSubscriptionStateSchema = type({
  effective_entitlements: type(ItvEntitlementSchema)
    .array()
    .describe('The array of entitlement objects.'),
  failed_availability_checks: type('string[]').describe('The results of availability checks.'),
  purchased: type('string[]').describe('The array of entitlement names.'),
  source: type('string').describe('The payment provider (stripe/itunes)'),
  '+': 'reject',
})

export type ItvSubscriptionState = typeof ItvSubscriptionStateSchema.infer

export const ItvSubscriptionStatusResponseSchema = type({
  is_active: type('boolean').describe('Defines whether last payment intent was successful or not.'),
  '+': 'reject',
})

export type ItvSubscriptionStatusResponse = typeof ItvSubscriptionStatusResponseSchema.infer

export const ItvUpdateIntentStrongRequestSchema = type({
  'paymentMethodFromToken?': type('string').describe('A paymentMethodFromToken.'),
  'paymentMethodId?': type('string').describe('The paymentMethodId from Stripe.'),
  profileToken: type('string').describe('The ITV profile token.'),
  '+': 'reject',
})

export type ItvUpdateIntentStrongRequest = typeof ItvUpdateIntentStrongRequestSchema.infer

export const ItvUpdateIntentStrongResponseSchema = type({
  'clientSecret?': type('string').describe('ClientSecret.'),
  'intentId?': type('string').describe('IntentId.'),
  'intentType?': type('string').describe('IntentType.'),
  'status?': type('string').describe('Status.'),
  '+': 'reject',
})

export type ItvUpdateIntentStrongResponse = typeof ItvUpdateIntentStrongResponseSchema.infer

export const ItvUpdatePaymentStrongRequestSchema = type({
  'paymentMethodFromToken?': type('string').describe('A paymentMethodFromToken.'),
  'paymentMethodId?': type('string').describe('The paymentMethodId from Stripe.'),
  profileToken: type('string').describe('The ITV profile token.'),
  '+': 'reject',
})

export type ItvUpdatePaymentStrongRequest = typeof ItvUpdatePaymentStrongRequestSchema.infer

export const ItvUpdateProfileRequestSchema = type({
  'dateOfBirth?': type('string').describe('The date of birth.'),
  'email?': type('string').describe('The email address.'),
  'firstName?': type('string').describe('Last name.'),
  'lastName?': type('string').describe('First name.'),
  'postcode?': type('string').describe('The postal code.'),
  profileToken: type('string').describe('The ITV profile token.'),
  'title?': type('string').describe('The title.'),
  '+': 'reject',
})

export type ItvUpdateProfileRequest = typeof ItvUpdateProfileRequestSchema.infer

export const ItvUpgradePlanRequestSchema = type({
  planId: type('string').describe('The identifier of the plan to purchase.'),
  '+': 'reject',
})

export type ItvUpgradePlanRequest = typeof ItvUpgradePlanRequestSchema.infer

export const ItvVoucherDisplaySchema = type({
  'currency?': type('string').describe('Currency.'),
  'discountPrice?': type('string').describe('Discount price.'),
  'duration?': type('string').describe('Duration.'),
  'durationInMonths?': type('number').describe('Duration in months.'),
  'headlineLabel?': type('string').describe('Headline label.'),
  'initialCost?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('InitialCost.'),
  'longDescription?': type('string').describe('Long description.'),
  'percentOff?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Percent off.'),
  'savingLabel?': type('string').describe('SavingLabel.'),
  'shortDescription?': type('string').describe('Short description.'),
  type: 'unknown',
  '+': 'delete',
})

export type ItvVoucherDisplay = typeof ItvVoucherDisplaySchema.infer

export const ItvVoucherLinksHrefSchema = type({
  href: type('string').describe('The voucher link.'),
  '+': 'delete',
})

export type ItvVoucherLinksHref = typeof ItvVoucherLinksHrefSchema.infer

export const ItvVoucherLinksSchema = type({
  redeem: ItvVoucherLinksHrefSchema,
  self: ItvVoucherLinksHrefSchema,
  '+': 'delete',
})

export type ItvVoucherLinks = typeof ItvVoucherLinksSchema.infer

export const ItvVoucherSchema = type({
  display: ItvVoucherDisplaySchema,
  id: type('string').describe('The coupon/voucher.'),
  links: ItvVoucherLinksSchema,
  offerType: type("'stripe' | 'talon one'").describe('The voucher offer type.'),
  '+': 'reject',
})

export type ItvVoucher = typeof ItvVoucherSchema.infer

export const ItvVoucherRequestSchema = type({
  voucher: type('string').describe('The voucher.'),
  '+': 'reject',
})

export type ItvVoucherRequest = typeof ItvVoucherRequestSchema.infer

export const MediaFileSchema = type({
  'channels?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of audio channels.',
  ),
  deliveryType: type("'Stream' | 'Progressive' | 'Download'").describe(
    'The way in which the media file is delivered.',
  ),
  drm: type('string').describe("The type of drm used to encrypt the media. 'None' if unencrypted."),
  format: type('string').describe('The format the media was encoded in.'),
  height: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The height of the video media.',
  ),
  language: type('string').describe("The language code for the media, e.g. 'en'."),
  name: type('string').describe('The name of the media file.'),
  resolution: type("'SD' | 'HD-720' | 'HD-1080' | 'HD-4K' | 'External' | 'Unknown'").describe(
    'The resolution of the video media.',
  ),
  url: type('string.url').describe('The url to access the media file.'),
  width: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The width of the video media.',
  ),
  '+': 'reject',
})

export type MediaFile = typeof MediaFileSchema.infer

export const NextPlaybackItemSchema = type({
  'firstWatchedDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Time when the item corresponding to the itemId passed in by the client was\nfirst watched by the user. Will be `undefined` if the user has never\nwatched the item.\n\nIt can be used to identify the scenario where the user has never watched a\nshow and we are suggesting they watch the first episode (i.e. it is\nmissing in this scenario)\n\n**This will only be populated when a `showId` is passed in**\n',
  ),
  'lastWatchedDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Time when the item corresponding to the itemId passed in by the client was\nlast watched by the user. Will be `undefined` if the user has never\nwatched the item.\n\nIt can be used to identify the scenario where the user has never watched a\nshow and we are suggesting they watch the first episode (i.e. it is\nmissing in this scenario)\n\n**This will only be populated when a `showId` is passed in**\n',
  ),
  'next?': ItemDetailSchema,
  sourceItemId: type('string').describe(
    'The id of the item used to determine the next item to play.',
  ),
  'suggestionType?': type(
    "'StartWatching' | 'ContinueWatching' | 'RestartWatching' | 'Sequential' | 'None'",
  ).describe(
    'Field indicating the type or reason behind the suggestion.\n\nId Type   | Show Watched Status| Value            | Description\n----------|--------------------|------------------|---------------------------------\nshowId    | Unwatched          | StartWatching    |\nshowId    | Completely watched | RestartWatching  |\nshowId    | Partly watched     | ContinueWatching | Suggested episode partly watched\nshowId    | Partly watched     | Sequential       | Suggested episode unwatched\nepisodeId | Any                | Sequential       | Next episode in show\n',
  ),
  '+': 'reject',
})

export type NextPlaybackItem = typeof NextPlaybackItemSchema.infer

export const PageEntrySchema = type({
  'customFields?': type('unknown').describe(
    'A map of custom fields defined by a curator for a page entry.',
  ),
  id: type('string').describe('The unique identifier for a page entry.'),
  'images?': type({ '[string]': 'string.url' }).describe(
    'The images for the page entry if any.\n\nFor example the images of an `ImageEntry`.\n',
  ),
  'item?': ItemSummarySchema,
  'list?': ItemListSchema,
  'people?': type(PersonSchema)
    .array()
    .describe("If 'type' is 'PeopleEntry' then this is the array of people to present."),
  template: type('string').describe('Template type used to present the content of the PageEntry.'),
  'text?': type('string').describe(
    "If 'type' is 'TextEntry' then this is the text to be represented.",
  ),
  title: type('string').describe('The name of the Page Entry.'),
  type: type(
    "'ItemEntry' | 'ItemDetailEntry' | 'ListEntry' | 'ListDetailEntry' | 'UserEntry' | 'TextEntry' | 'ImageEntry' | 'CustomEntry' | 'PeopleEntry'",
  ).describe(
    'The type of PageEntry. Used to help identify what type of content will be presented.',
  ),
  '+': 'reject',
}).describe(
  'Represents an entry of a Page.\nDefines what specific piece of content should be presented e.g. an Item or ItemList.\nAlso defines what visual template should be used to render that content.\n',
)

export type PageEntry = typeof PageEntrySchema.infer

export const PageMetadataSchema = type({
  'description?': 'string',
  'keywords?': 'string[]',
  'segments?': 'string[]',
  '+': 'reject',
}).describe('Metadata associated with a page. Primarily intended for SEO usage.')

export type PageMetadata = typeof PageMetadataSchema.infer

export const PageSchema = type(PageSummarySchema).and(
  type({
    'customFields?': type('unknown').describe(
      'A map of custom fields defined by a curator for a page.',
    ),
    entries: type(PageEntrySchema).array().describe('Entries of a page'),
    'item?': ItemDetailSchema,
    'list?': ItemListSchema,
    'metadata?': PageMetadataSchema,
    'themes?': type(ThemeSchema).array(),
  }),
)

export type Page = typeof PageSchema.infer

export const PasswordResetEmailRequestSchema = type({
  email: type('string').describe(
    'The email address of the primary account profile to reset the password for.',
  ),
  '+': 'reject',
})

export type PasswordResetEmailRequest = typeof PasswordResetEmailRequestSchema.infer

export const PasswordResetRequestSchema = type({
  password: type('string').describe('The new password for the account.'),
  resetToken: type('string').describe('The ITV reset token.'),
  '+': 'reject',
})

export type PasswordResetRequest = typeof PasswordResetRequestSchema.infer

export const PaymentMethodSchema = type({
  'balance?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The balance of the wallet if the payment method is a wallet.'),
  'brand?': type("'Visa' | 'MasterCard' | 'AmericanExpress' | 'Other'").describe(
    'The brand of the card if the payment method is a card.',
  ),
  'currency?': type('string').describe(
    'The currency code of the wallet if the payment method is a wallet.',
  ),
  description: type('string').describe(
    'A short description of a payment method.\n\nIf the payment method is of type `Wallet` this will be "My Wallet"\n\nFor `Card` type payment methods the format of this description may differ\ndepending on the payment gateway in use. In the case of Stripe, this will\nbe in the format "Visa (**** 4242, exp 08/19)"\n',
  ),
  'expiryMonth?': type('number').describe(
    'The expiry month of the card if the payment method is a card.',
  ),
  'expiryYear?': type('number').describe(
    'The expiry year of the card if the payment method is a card.',
  ),
  id: type('string').describe('The unique identifier of a payment method.'),
  'lastDigits?': type('number').describe(
    'The last digits of the card if the payment method is a card.\nDepending on the payment gateway in use this value may be undefined.\n',
  ),
  type: type("'Card' | 'Wallet'").describe('The type of payment method.'),
  '+': 'reject',
})

export type PaymentMethod = typeof PaymentMethodSchema.infer

export const PlanPurchaseSchema = type({
  'id?': type('string').describe('The identifier of the purchased plan.'),
  'price?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The price of the purchased plan.'),
  'subscriptionId?': type('string').describe(
    'The identifier of the subscription membership to the plan.',
  ),
  title: type('string').describe('The title of the purchased plan.'),
  type: type("'Free' | 'Subscription'").describe('The type of plan purchased.'),
  '+': 'reject',
})

export type PlanPurchase = typeof PlanPurchaseSchema.infer

export const ProfileCreationRequestSchema = type({
  'languageCode?': type('string').describe(
    'The code of the preferred language for the profile.\nMust be a valid ISO language code e.g. "en-US" and must match the code of\none of the languages specified in the app config.\nSee https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes\n',
  ),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The unique name of the profile.'),
  'pinEnabled?': type('boolean').describe(
    'Whether an account pin is required to enter the profile.\n\nIf no account pin is defined this has no impact.\n',
  ),
  'purchaseEnabled?': type('boolean').describe(
    'Whether the profile can make purchases with the account payment options.',
  ),
  'segments?': type('string[]').describe('The segments a profile should be placed under'),
  '+': 'reject',
})

export type ProfileCreationRequest = typeof ProfileCreationRequestSchema.infer

export const WatchedSchema = type({
  firstWatchedDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'isFullyWatched?': type('boolean').describe(
    'True - if the item is fully watched, False - otherwise.',
  ),
  'itemId?': type('string').describe('The id of the item watched.'),
  lastWatchedDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  position: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The last playhead position watched for the item.',
  ),
  '+': 'reject',
})

export type Watched = typeof WatchedSchema.infer

export const ProfileDetailSchema = type(ProfileSummarySchema).and(
  type({
    bookmarked: type({
      '[string]': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    }).describe('A map of bookmarked itemIds => created date'),
    rated: type({
      '[string]': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    }).describe('A map of rated itemIds => rating out of 10'),
    watched: type({ '[string]': WatchedSchema }).describe(
      'A map of watched itemIds => last watched position',
    ),
  }),
)

export type ProfileDetail = typeof ProfileDetailSchema.infer

export const ProfileTokenRequestSchema = type({
  'cookieType?': type("'Session' | 'Persistent'").describe(
    "If you specify a cookie type then a content filter cookie will be returned\nalong with the token(s). This is only intended for web based clients which\nneed to pass the cookies to a server to render a page based on the user's\ncontent filters e.g subscription code.\n\nIf type `Session` the cookie will be session based.\nIf type `Persistent` the cookie will have a medium term lifespan.\nIf undefined no cookies will be set.\n",
  ),
  'pin?': type('string').describe('The pin associated with this profile, if any.'),
  profileId: type('string').describe(
    'The id of the profile the token should grant access rights to.',
  ),
  scopes: type("'Catalog' | 'Commerce' | 'Settings'")
    .array()
    .describe('The scope(s) of the token(s) required.'),
  '+': 'reject',
})

export type ProfileTokenRequest = typeof ProfileTokenRequestSchema.infer

export const ProfileUpdateRequestSchema = type({
  'heroAutoplay?': type('boolean').describe('Sets the Hero row clip auto playback enabled'),
  'heroWithAudio?': type('boolean').describe('Sets the Hero row clip auto playback audio enabled'),
  'languageCode?': type('string').describe(
    'The code of the preferred language for the profile.\nMust be a valid ISO language code e.g. "en-US" and must match the code of\none of the languages specified in the app config.\nSee https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes\n',
  ),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The unique name of the profile.'),
  'pinEnabled?': type('boolean').describe(
    'Whether an account pin is required to enter the profile.\n\nIf no account pin is defined this has no impact.\n',
  ),
  'purchaseEnabled?': type('boolean').describe(
    'Whether the profile can make purchases with the account payment options.',
  ),
  'segments?': type('string[]').describe('The segments a profile should be placed under'),
  '+': 'reject',
})

export type ProfileUpdateRequest = typeof ProfileUpdateRequestSchema.infer

export const PurchaseSchema = type({
  'authorizationDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the purchase was authorized.'),
  creationDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the purchase was created.'),
  currency: type('string').describe('The currency code used to make the purchase.'),
  id: type('string').describe('The identifier of the purchase.'),
  'item?': ItemPurchaseSchema,
  'paymentMethodId?': type('string').describe(
    'The identifier of the payment method used to make the purchase.',
  ),
  'plan?': PlanPurchaseSchema,
  total: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The total cost of the purchase.'),
  '+': 'reject',
})

export type Purchase = typeof PurchaseSchema.infer

export const PurchaseRequestSchema = type({
  'itemId?': type('string').describe(
    'The identifier of the item to purchase.\nBoth `itemId` and `offerId` are required for item purchases.\n',
  ),
  'offerId?': type('string').describe(
    'The identifier of the item offer to purchase.\nBoth `itemId` and `offerId` are required for item purchases.\n',
  ),
  'paymentMethodId?': type('string').describe(
    'The identifier of the payment method to use.\nIf omitted, or if purchasing a plan, the default payment method will be used.\n',
  ),
  'planId?': type('string').describe('The identifier of the plan to purchase.'),
  '+': 'reject',
})

export type PurchaseRequest = typeof PurchaseRequestSchema.infer

export const RegistrationRequestSchema = type({
  email: 'string',
  'firstName?': 'string',
  'languageCode?': type('string').describe(
    'The code of the preferred language for the primary profile.\nMust be a valid ISO language code e.g. "en-US" and must match the code of\none of the languages specified in the app config.\nSee https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes\n',
  ),
  'lastName?': 'string',
  'marketing?': type('boolean').describe(
    'Whether to receive marketing material or not. Default to true.',
  ),
  password: 'string',
  'pin?': type('string').describe('The primary account pin.'),
  'segments?': type('string[]').describe('The segments to apply to the primary profile.'),
  '+': 'reject',
})

export type RegistrationRequest = typeof RegistrationRequestSchema.infer

export const RokuPlanListItemSchema = type({
  amount: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The price of a plan. If a free plan then undefined.'),
  currency: type('string').describe('The currency a plan is offered in.'),
  description: type('string').describe('The textual description.'),
  interval: type("'day' | 'week' | 'month' | 'year' | 'none'").describe(
    'The type of billing period used.',
  ),
  intervalCount: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Given the `interval` this is how frequently it will run. e.g. every 2 weeks.',
  ),
  nickname: type('string').describe('The title of a plan.'),
  product: type('string').describe('The product of a plan.'),
  productCode: type('string').describe('The identifier of a plan.'),
  savingLabel: type('string').describe('NA.'),
  trialPeriodDays: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'How many days a trial period runs for a plan. Only valid if `hasTrialPeriod` is true.',
  ),
  '+': 'reject',
})

export type RokuPlanListItem = typeof RokuPlanListItemSchema.infer

export const RokuPlansSchema = type({
  plans: type(RokuPlanListItemSchema).array().describe('The list of available plans.'),
  termsAndConditions: type('string').describe('Details of terms and conditions of the plan.'),
  '+': 'reject',
})

export type RokuPlans = typeof RokuPlansSchema.infer

export const SamsungPreviewSectionTileSchema = type({
  action_data: type('string').describe('Data to send to the application when the tile is clicked'),
  'display_from?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time to begin showing the tile'),
  'display_until?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time to stop showing the tile'),
  image_ratio: type('string').describe(
    'Thumbnail image aspect ratio\n  "16:9"\n  "4:3"\n  "1:1" (default)\n  "2:3"\n  The thumbnail height is fixed at 250 px on presentation.\n',
  ),
  image_url: type('string.url').describe('Thumbnail image URL'),
  is_playable: type('boolean').describe(
    'If "true", a "Play" icon is shown over the thumbnail image',
  ),
  'position?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Section position. If specified, sections are shown in ascending position order',
  ),
  'subtitle?': type('string').describe('Tile subtitle'),
  'title?': type('string').describe('Tile title'),
  '+': 'reject',
})

export type SamsungPreviewSectionTile = typeof SamsungPreviewSectionTileSchema.infer

export const SamsungPreviewSectionSchema = type({
  'position?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Section position. If specified, sections are shown in ascending position order.',
  ),
  tiles: type(SamsungPreviewSectionTileSchema).array().describe('Tiles within the section'),
  'title?': type('string').describe('Section title'),
  '+': 'reject',
})

export type SamsungPreviewSection = typeof SamsungPreviewSectionSchema.infer

export const SamsungPreviewSchema = type({
  'expires?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'For public preview only\nIf specified, the time at which the preview content is updated.\nThe time is at most 1 week into the future. By default, the preview\ncontent is updated every 10 minutes, whenever the TV is switched on,\nor the JSON file changes.\n',
    ),
  'expires_only?': type('boolean').describe(
    'For public preview only\nIf this value is "true", the preview content is updated only at\nthe time specified by the "expires" parameter.\n',
  ),
  sections: type(SamsungPreviewSectionSchema).array().describe('Preview sections'),
  '+': 'reject',
})

export type SamsungPreview = typeof SamsungPreviewSchema.infer

export const SearchResultsSchema = type({
  'items?': ItemListSchema,
  'movies?': ItemListSchema,
  'other?': ItemListSchema,
  'people?': type(PersonSchema).array().describe('The list of people relevant to the search term.'),
  term: type('string').describe('The search term.'),
  total: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
  ).describe('The total number of results.'),
  'tv?': ItemListSchema,
  '+': 'reject',
})

export type SearchResults = typeof SearchResultsSchema.infer

export const ServiceErrorSchema = type({
  'code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An optional code classifying the error. Should be taken in the context of the http status code.',
  ),
  message: type('string').describe('A description of the error.'),
  '+': 'reject',
})

export type ServiceError = typeof ServiceErrorSchema.infer

export const SingleSignOnRequestSchema = type({
  'cookieType?': type("'Session' | 'Persistent'").describe(
    "If you specify a cookie type then a content filter cookie will be returned\nalong with the token(s). This is only intended for web based clients which\nneed to pass the cookies to a server to render a page based on the user's\ncontent filters e.g subscription code.\n\nIf type `Session` the cookie will be session based.\nIf type `Persistent` the cookie will have a medium term lifespan.\nIf undefined no cookies will be set.\n",
  ),
  'linkAccounts?': type('boolean').describe(
    'When a user attempts to sign in using single-sign-on, we may find an account created\npreviously through the manual sign up flow with the same email. If this is the\ncase then an option to link the two accounts can be made available.\n\nIf this flag is set to true then accounts will be linked automatically.\n\nIf this flag is not set or set to false and an existing account is found \nthen an http 401 with subcode `6001` will be returned. Client apps can then present the\noption to link the accounts. If the user decides to accept, then the same call\ncan be repeated with this flag set to true.\n',
  ),
  provider: type("'Facebook'").describe('The third party single-sign-on provider.'),
  'scopes?': type("'Catalog' | 'Commerce' | 'Settings' | 'Playback'")
    .array()
    .describe(
      'The scope(s) of the tokens required.\nFor each scope listed an Account and Profile token of that scope will be returned.\n',
    ),
  token: type('string').describe(
    'A token from the third party single-sign-on provider e.g. an identity token from Facebook.',
  ),
  '+': 'reject',
})

export type SingleSignOnRequest = typeof SingleSignOnRequestSchema.infer

export const SubscriptionDetailsSchema = type({
  itvData_purchased: type({}).describe('The ITV purchased subscription data.'),
  '+': 'reject',
})

export type SubscriptionDetails = typeof SubscriptionDetailsSchema.infer

export const TokenRefreshRequestSchema = type({
  'cookieType?': type("'Session' | 'Persistent'").describe(
    "If you specify a cookie type then a content filter cookie will be returned\nalong with the token(s). This is only intended for web based clients which\nneed to pass the cookies to a server to render a page based on the user's\ncontent filters e.g subscription code.\n\nIf type `Session` the cookie will be session based.\nIf type `Persistent` the cookie will have a medium term lifespan.\nIf undefined no cookies will be set.\n",
  ),
  token: type('string').describe('The token to refresh.'),
  '+': 'reject',
})

export type TokenRefreshRequest = typeof TokenRefreshRequestSchema.infer

export const UserRatingSchema = type({
  itemId: type('string').describe('The id of the item rated.'),
  rating: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 10',
  ).describe('The rating out of 10'),
  '+': 'reject',
})

export type UserRating = typeof UserRatingSchema.infer

export const DeviceParamsSchema = type('string')
export const FeatureFlagsParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown').pipe(
    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
    type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
  ),
)
export const ItemTypeParamsSchema = type(
  "'movie' | 'show' | 'season' | 'episode' | 'program' | 'link' | 'trailer' | 'channel' | 'customAsset'",
)
export const LanguageParamsSchema = type('string')
export const ListOrderParamsSchema = type("'asc' | 'desc'")
export const ListOrderByParamsSchema = type("'a-z' | 'release-year' | 'date-added'")
export const MediaFileDeliveryParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown').pipe(
    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
    type("'stream' | 'progressive' | 'download'").array(),
  ),
)
export const MediaFileFormatsParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown').pipe(
    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
    type("'mp4' | 'mpd' | 'hls' | 'external'").array(),
  ),
)
export const MediaFileResolutionParamsSchema = type(
  "'HD-4K' | 'HD-1080' | 'HD-720' | 'SD' | 'External'",
)
export const SegmentsParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown')
    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
    .to('string[]'),
)
export const SubscriptionParamsSchema = type('string')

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
  query: {
    '~standard': type({
      'ff?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
      ),
      'lang?': 'string',
    })['~standard'],
  },
  response: { '~standard': AccountSchema['~standard'] },
})

export const patchAccountHandler = defineHandler({
  query: {
    '~standard': type({
      'ff?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
      ),
      'lang?': 'string',
    })['~standard'],
  },
  json: { '~standard': AccountUpdateRequestSchema['~standard'] },
})

export const getAccountBillingMethodsHandler = defineHandler({
  query: {
    '~standard': type({
      'ff?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
      ),
      'lang?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(PaymentMethodSchema).array()['~standard'] },
})

export const postAccountBillingMethodsHandler = defineHandler({
  query: {
    '~standard': type({
      'ff?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
      ),
      'lang?': 'string',
    })['~standard'],
  },
  json: { '~standard': AddPaymentMethodRequestSchema['~standard'] },
  response: { '~standard': PaymentMethodSchema['~standard'] },
})

export const getAccountBillingMethodsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'ff?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
      ),
      'lang?': 'string',
    })['~standard'],
  },
  response: { '~standard': PaymentMethodSchema['~standard'] },
})

export const deleteAccountBillingMethodsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'ff?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
      ),
      'lang?': 'string',
    })['~standard'],
  },
})

export const getAccountBillingPurchasesHandler = defineHandler({
  query: {
    '~standard': type({
      'ff?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
      ),
      'lang?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(PurchaseSchema).array()['~standard'] },
})

export const postAccountBillingPurchasesHandler = defineHandler({
  query: {
    '~standard': type({
      'ff?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
      ),
      'lang?': 'string',
    })['~standard'],
  },
  json: { '~standard': PurchaseRequestSchema['~standard'] },
  response: { '~standard': EntitlementSchema['~standard'] },
})

export const putAccountBillingSubscriptionsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'planId?': 'string',
      'ff?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
      ),
      'lang?': 'string',
    })['~standard'],
  },
})

export const deleteAccountBillingSubscriptionsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'ff?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
      ),
      'lang?': 'string',
    })['~standard'],
  },
})

export const getAccountDevicesHandler = defineHandler({
  query: {
    '~standard': type({
      'ff?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
      ),
      'lang?': 'string',
    })['~standard'],
  },
  response: { '~standard': AccountDevicesSchema['~standard'] },
})

export const postAccountDevicesHandler = defineHandler({
  query: {
    '~standard': type({
      'ff?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
      ),
      'lang?': 'string',
    })['~standard'],
  },
  json: { '~standard': DeviceRegistrationRequestSchema['~standard'] },
  response: { '~standard': DeviceSchema['~standard'] },
})

export const postAccountDevicesAuthorizationHandler = defineHandler({
  query: {
    '~standard': type({
      'ff?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
      ),
      'lang?': 'string',
    })['~standard'],
  },
  json: { '~standard': DeviceAuthorizationCodeSchema['~standard'] },
})

export const getAccountDevicesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'ff?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
      ),
      'lang?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeviceSchema['~standard'] },
})

export const deleteAccountDevicesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'ff?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
      ),
      'lang?': 'string',
    })['~standard'],
  },
})

export const putAccountDevicesIdNameHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      name: 'string',
      'ff?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
      ),
      'lang?': 'string',
    })['~standard'],
  },
})

export const getAccountEntitlementsHandler = defineHandler({
  query: {
    '~standard': type({
      'ff?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
      ),
      'lang?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(EntitlementSchema).array()['~standard'] },
})

export const getAccountItemsIdVideosHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      delivery: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'stream' | 'progressive' | 'download'").array(),
      ),
      resolution: "'HD-4K' | 'HD-1080' | 'HD-720' | 'SD' | 'External'",
      'formats?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'mp4' | 'mpd' | 'hls' | 'external'").array(),
      ),
      'device?': 'string',
      'sub?': 'string',
      'segments?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'ff?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
      ),
      'lang?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(MediaFileSchema).array()['~standard'] },
})

export const getAccountItemsIdVideosGuardedHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      delivery: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'stream' | 'progressive' | 'download'").array(),
      ),
      resolution: "'HD-4K' | 'HD-1080' | 'HD-720' | 'SD' | 'External'",
      'formats?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'mp4' | 'mpd' | 'hls' | 'external'").array(),
      ),
      'device?': 'string',
      'sub?': 'string',
      'segments?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'ff?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
      ),
      'lang?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(MediaFileSchema).array()['~standard'] },
})

export const getAccountNonceHandler = defineHandler({
  query: {
    '~standard': type({
      'ff?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
      ),
      'lang?': 'string',
    })['~standard'],
  },
  response: { '~standard': AccountNonceSchema['~standard'] },
})

export const putAccountPasswordHandler = defineHandler({
  query: {
    '~standard': type({
      'ff?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
      ),
      'lang?': 'string',
    })['~standard'],
  },
  json: { '~standard': ChangePasswordRequestSchema['~standard'] },
})

export const putAccountPinHandler = defineHandler({
  query: {
    '~standard': type({
      'ff?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
      ),
      'lang?': 'string',
    })['~standard'],
  },
  json: { '~standard': ChangePinRequestSchema['~standard'] },
})

export const getAccountProfileHandler = defineHandler({
  query: {
    '~standard': type({
      'ff?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
      ),
      'lang?': 'string',
    })['~standard'],
  },
  response: { '~standard': ProfileDetailSchema['~standard'] },
})

export const getAccountProfileBookmarksHandler = defineHandler({
  query: {
    '~standard': type({
      'ff?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
      ),
      'lang?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      '[string]': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
})

export const getAccountProfileBookmarksListHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 50',
        ),
      'order?': "'asc' | 'desc'",
      'item_type?':
        "'movie' | 'show' | 'season' | 'episode' | 'program' | 'link' | 'trailer' | 'channel' | 'customAsset'",
      'device?': 'string',
      'sub?': 'string',
      'segments?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'ff?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
      ),
      'lang?': 'string',
    })['~standard'],
  },
  response: { '~standard': ItemListSchema['~standard'] },
})

export const getAccountProfileBookmarksItemIdHandler = defineHandler({
  param: { '~standard': type({ itemId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'ff?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
      ),
      'lang?': 'string',
    })['~standard'],
  },
  response: { '~standard': BookmarkSchema['~standard'] },
})

export const putAccountProfileBookmarksItemIdHandler = defineHandler({
  param: { '~standard': type({ itemId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'ff?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
      ),
      'lang?': 'string',
    })['~standard'],
  },
  response: { '~standard': BookmarkSchema['~standard'] },
})

export const deleteAccountProfileBookmarksItemIdHandler = defineHandler({
  param: { '~standard': type({ itemId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'ff?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
      ),
      'lang?': 'string',
    })['~standard'],
  },
})

export const getAccountProfileContinueWatchingListHandler = defineHandler({
  query: {
    '~standard': type({
      'show_item_type?': "'episode' | 'season' | 'show'",
      'include?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'episode' | 'season' | 'show'").array(),
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 50',
        ),
      'max_rating?': 'string',
      'device?': 'string',
      'sub?': 'string',
      'segments?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'ff?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
      ),
      'lang?': 'string',
    })['~standard'],
  },
  response: { '~standard': ItemListSchema['~standard'] },
})

export const getAccountProfileItemsItemIdNextHandler = defineHandler({
  param: { '~standard': type({ itemId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'max_rating?': 'string',
      'expand?': "'parent' | 'ancestors'",
      'device?': 'string',
      'sub?': 'string',
      'segments?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'ff?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
      ),
      'lang?': 'string',
    })['~standard'],
  },
  response: { '~standard': NextPlaybackItemSchema['~standard'] },
})

export const getAccountProfileRatingsHandler = defineHandler({
  query: {
    '~standard': type({
      'ff?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
      ),
      'lang?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      '[string]': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    })['~standard'],
  },
})

export const getAccountProfileRatingsListHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 50',
        ),
      'order?': "'asc' | 'desc'",
      'order_by?': "'date-added' | 'date-modified'",
      'item_type?':
        "'movie' | 'show' | 'season' | 'episode' | 'program' | 'link' | 'trailer' | 'channel' | 'customAsset'",
      'device?': 'string',
      'sub?': 'string',
      'segments?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'ff?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
      ),
      'lang?': 'string',
    })['~standard'],
  },
  response: { '~standard': ItemListSchema['~standard'] },
})

export const getAccountProfileRatingsItemIdHandler = defineHandler({
  param: { '~standard': type({ itemId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'ff?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
      ),
      'lang?': 'string',
    })['~standard'],
  },
  response: { '~standard': UserRatingSchema['~standard'] },
})

export const putAccountProfileRatingsItemIdHandler = defineHandler({
  param: { '~standard': type({ itemId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      rating: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 10',
        ),
      'ff?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
      ),
      'lang?': 'string',
    })['~standard'],
  },
  response: { '~standard': UserRatingSchema['~standard'] },
})

export const getAccountProfileWatchedHandler = defineHandler({
  query: {
    '~standard': type({
      'ff?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
      ),
      'lang?': 'string',
    })['~standard'],
  },
  response: { '~standard': type({ '[string]': WatchedSchema })['~standard'] },
})

export const deleteAccountProfileWatchedHandler = defineHandler({
  query: {
    '~standard': type({
      'item_ids?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .describe('itemId to delete'),
          ).array(),
        ).and(type('unknown[] >= 1')),
      ),
      'ff?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
      ),
      'lang?': 'string',
    })['~standard'],
  },
})

export const getAccountProfileWatchedListHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 50',
        ),
      'completed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'order?': "'asc' | 'desc'",
      'order_by?': "'date-added' | 'date-modified'",
      'item_type?':
        "'movie' | 'show' | 'season' | 'episode' | 'program' | 'link' | 'trailer' | 'channel' | 'customAsset'",
      'device?': 'string',
      'sub?': 'string',
      'segments?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'ff?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
      ),
      'lang?': 'string',
    })['~standard'],
  },
  response: { '~standard': ItemListSchema['~standard'] },
})

export const getAccountProfileWatchedItemIdHandler = defineHandler({
  param: { '~standard': type({ itemId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'ff?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
      ),
      'lang?': 'string',
    })['~standard'],
  },
  response: { '~standard': WatchedSchema['~standard'] },
})

export const putAccountProfileWatchedItemIdHandler = defineHandler({
  param: { '~standard': type({ itemId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      position: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      'ff?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
      ),
      'lang?': 'string',
    })['~standard'],
  },
  response: { '~standard': WatchedSchema['~standard'] },
})

export const postAccountProfilesHandler = defineHandler({
  query: {
    '~standard': type({
      'ff?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
      ),
      'lang?': 'string',
    })['~standard'],
  },
  json: { '~standard': ProfileCreationRequestSchema['~standard'] },
  response: { '~standard': ProfileDetailSchema['~standard'] },
})

export const getAccountProfilesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'ff?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
      ),
      'lang?': 'string',
    })['~standard'],
  },
  response: { '~standard': ProfileSummarySchema['~standard'] },
})

export const deleteAccountProfilesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'ff?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
      ),
      'lang?': 'string',
    })['~standard'],
  },
})

export const patchAccountProfilesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'ff?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
      ),
      'lang?': 'string',
    })['~standard'],
  },
  json: { '~standard': ProfileUpdateRequestSchema['~standard'] },
})

export const postAccountRequestEmailVerificationHandler = defineHandler({
  query: {
    '~standard': type({
      'ff?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
      ),
      'lang?': 'string',
    })['~standard'],
  },
})

export const postAuthorizationHandler = defineHandler({
  query: {
    '~standard': type({
      'ff?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
      ),
      'lang?': 'string',
    })['~standard'],
  },
  json: { '~standard': AccountTokenRequestSchema['~standard'] },
  response: { '~standard': type(AccessTokenSchema).array()['~standard'] },
})

export const deleteAuthorizationHandler = defineHandler({
  query: {
    '~standard': type({
      'ff?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
      ),
      'lang?': 'string',
    })['~standard'],
  },
})

export const postAuthorizationDeviceHandler = defineHandler({
  query: {
    '~standard': type({
      'ff?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
      ),
      'lang?': 'string',
    })['~standard'],
  },
  json: { '~standard': AccountTokenByCodeRequestSchema['~standard'] },
  response: { '~standard': type(AccessTokenSchema).array()['~standard'] },
})

export const postAuthorizationDeviceCodeHandler = defineHandler({
  query: {
    '~standard': type({
      'ff?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
      ),
      'lang?': 'string',
    })['~standard'],
  },
  json: { '~standard': DeviceRegistrationRequestSchema['~standard'] },
  response: { '~standard': DeviceAuthorizationCodeSchema['~standard'] },
})

export const postAuthorizationProfileHandler = defineHandler({
  query: {
    '~standard': type({
      'ff?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
      ),
      'lang?': 'string',
    })['~standard'],
  },
  json: { '~standard': ProfileTokenRequestSchema['~standard'] },
  response: { '~standard': type(AccessTokenSchema).array()['~standard'] },
})

export const postAuthorizationRefreshHandler = defineHandler({
  query: {
    '~standard': type({
      'ff?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
      ),
      'lang?': 'string',
    })['~standard'],
  },
  json: { '~standard': TokenRefreshRequestSchema['~standard'] },
  response: { '~standard': AccessTokenSchema['~standard'] },
})

export const postAuthorizationSsoHandler = defineHandler({
  query: {
    '~standard': type({
      'ff?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
      ),
      'lang?': 'string',
    })['~standard'],
  },
  json: { '~standard': SingleSignOnRequestSchema['~standard'] },
  response: { '~standard': type(AccessTokenSchema).array()['~standard'] },
})

export const getBtPlanTokenHandler = defineHandler({
  param: { '~standard': type({ token: 'string' })['~standard'] },
  query: { '~standard': type({ 'lang?': 'string' })['~standard'] },
  response: { '~standard': BtPlanListItemSchema['~standard'] },
})

export const getBtPlansHandler = defineHandler({
  query: { '~standard': type({ 'lang?': 'string' })['~standard'] },
  response: { '~standard': BtPlansSchema['~standard'] },
})

export const postBtTokenAssignHandler = defineHandler({
  query: { '~standard': type({ 'lang?': 'string' })['~standard'] },
  json: { '~standard': ItvAssignBtTokenRequestSchema['~standard'] },
})

export const getBtTokenValidateHandler = defineHandler({
  query: {
    '~standard': type({
      id: 'string',
      'ff?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
      ),
      'lang?': 'string',
    })['~standard'],
  },
})

export const getCheckSubscriptionIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': SubscriptionDetailsSchema['~standard'] },
})

export const getConfigHandler = defineHandler({
  query: {
    '~standard': type({
      'include?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'classification' | 'playback' | 'sitemap' | 'navigation' | 'subscription' | 'general' | 'display' | 'i18n' | 'linear'",
        ).array(),
      ),
      'system?': 'string',
      'device?': 'string',
      'sub?': 'string',
      'segments?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'ff?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
      ),
      'lang?': 'string',
    })['~standard'],
  },
  response: { '~standard': AppConfigSchema['~standard'] },
})

export const getEeBtEligibilityHandler = defineHandler({
  query: { '~standard': type({ 'lang?': 'string' })['~standard'] },
  response: { '~standard': EeBtEligibilitySchema['~standard'] },
})

export const postEeMsisdnHandler = defineHandler({
  query: { '~standard': type({ 'lang?': 'string' })['~standard'] },
  json: { '~standard': ItvAssignMsisdnRequestSchema['~standard'] },
})

export const postEeOffersHandler = defineHandler({
  query: {
    '~standard': type({
      'ff?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
      ),
      'lang?': 'string',
    })['~standard'],
  },
  json: { '~standard': EeOffersRequestSchema['~standard'] },
  response: { '~standard': EeOffersResponseSchema['~standard'] },
})

export const putEePinHandler = defineHandler({
  query: {
    '~standard': type({
      'ff?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
      ),
      'lang?': 'string',
    })['~standard'],
  },
  json: { '~standard': EeCreatePinRequestSchema['~standard'] },
  response: { '~standard': EeCreatePinResponseSchema['~standard'] },
})

export const postEePinHandler = defineHandler({
  query: {
    '~standard': type({
      'ff?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
      ),
      'lang?': 'string',
    })['~standard'],
  },
  json: { '~standard': EeValidatePinRequestSchema['~standard'] },
  response: { '~standard': EeValidatePinResponseSchema['~standard'] },
})

export const getEePlansHandler = defineHandler({
  query: { '~standard': type({ 'lang?': 'string' })['~standard'] },
  response: { '~standard': EePlansSchema['~standard'] },
})

export const getEePlansIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'lang?': 'string' })['~standard'] },
  response: { '~standard': EePlanListItemSchema['~standard'] },
})

export const getEeTokenCreateHandler = defineHandler({
  response: { '~standard': EeCreateTokenResponseSchema['~standard'] },
})

export const getItemsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'max_rating?': 'string',
      'expand?': "'all' | 'children' | 'ancestors' | 'parent'",
      'select_season?': "'first' | 'latest'",
      'use_custom_id?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'device?': 'string',
      'sub?': 'string',
      'segments?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'ff?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
      ),
      'lang?': 'string',
    })['~standard'],
  },
  response: { '~standard': ItemDetailSchema['~standard'] },
})

export const getItemsIdChildrenHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'max_rating?': 'string',
      'order?': "'asc' | 'desc'",
      'device?': 'string',
      'sub?': 'string',
      'segments?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'ff?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
      ),
      'lang?': 'string',
    })['~standard'],
  },
  response: { '~standard': ItemListSchema['~standard'] },
})

export const getItemsIdRelatedHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'max_rating?': 'string',
      'device?': 'string',
      'sub?': 'string',
      'segments?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'ff?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
      ),
      'lang?': 'string',
    })['~standard'],
  },
  response: { '~standard': ItemListSchema['~standard'] },
})

export const getItemsIdVideosHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      delivery: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'stream' | 'progressive' | 'download'").array(),
      ),
      resolution: "'HD-4K' | 'HD-1080' | 'HD-720' | 'SD' | 'External'",
      'formats?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'mp4' | 'mpd' | 'hls' | 'external'").array(),
      ),
      'device?': 'string',
      'sub?': 'string',
      'segments?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'ff?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
      ),
      'lang?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(MediaFileSchema).array()['~standard'] },
})

export const getItemsItemIdNextHandler = defineHandler({
  param: { '~standard': type({ itemId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'max_rating?': 'string',
      'expand?': "'parent' | 'ancestors'",
      'device?': 'string',
      'segments?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'ff?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
      ),
      'lang?': 'string',
    })['~standard'],
  },
  response: { '~standard': NextPlaybackItemSchema['~standard'] },
})

export const postItvBillinghistoryPlatformHandler = defineHandler({
  param: { '~standard': type({ platform: 'string' })['~standard'] },
  query: { '~standard': type({ 'lang?': 'string' })['~standard'] },
  json: { '~standard': ItvBillingHistoryRequestSchema['~standard'] },
  response: { '~standard': ItvBillingHistorySchema['~standard'] },
})

export const putItvCardsPlatformHandler = defineHandler({
  param: { '~standard': type({ platform: 'string' })['~standard'] },
  query: { '~standard': type({ 'lang?': 'string' })['~standard'] },
  json: { '~standard': ItvChangeCardDetailsRequestSchema['~standard'] },
})

export const postItvCardsPlatformHandler = defineHandler({
  param: { '~standard': type({ platform: 'string' })['~standard'] },
  query: { '~standard': type({ 'lang?': 'string' })['~standard'] },
  json: { '~standard': ItvGetCardDetailsRequestSchema['~standard'] },
  response: { '~standard': ItvCardDetailsSchema['~standard'] },
})

export const postItvChangeemailHandler = defineHandler({
  query: {
    '~standard': type({
      'ff?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
      ),
      'lang?': 'string',
    })['~standard'],
  },
  json: { '~standard': ItvChangeEmailRequestSchema['~standard'] },
})

export const postItvChangemarketingHandler = defineHandler({
  query: {
    '~standard': type({
      'ff?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
      ),
      'lang?': 'string',
    })['~standard'],
  },
  json: { '~standard': ItvChangeMarketingRequestSchema['~standard'] },
})

export const postItvDeleteaccountHandler = defineHandler({
  query: {
    '~standard': type({
      'ff?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
      ),
      'lang?': 'string',
    })['~standard'],
  },
  json: { '~standard': ItvDeleteAccountRequestSchema['~standard'] },
})

export const getItvEntitlementsCurrentHandler = defineHandler({
  query: { '~standard': type({ 'lang?': 'string' })['~standard'] },
  response: { '~standard': ItvEntitlementCurrentSchema['~standard'] },
})

export const getItvEntitlementsHistoryHandler = defineHandler({
  query: { '~standard': type({ 'lang?': 'string' })['~standard'] },
  response: { '~standard': ItvEntitlementsHistorySchema['~standard'] },
})

export const getItvFeatureFlagFeatureHandler = defineHandler({
  param: { '~standard': type({ feature: 'string' })['~standard'] },
  query: { '~standard': type({ 'lang?': 'string' })['~standard'] },
  response: { '~standard': ItvFeatureFlagSchema['~standard'] },
})

export const postItvGooglepaySubscriptionHandler = defineHandler({
  query: { '~standard': type({ 'lang?': 'string' })['~standard'] },
  json: { '~standard': ItvGooglePaySubscriptionRequestSchema['~standard'] },
})

export const getItvHadEntitlementsHandler = defineHandler({
  query: { '~standard': type({ 'lang?': 'string' })['~standard'] },
  response: { '~standard': ItvHadEntitlementSchema['~standard'] },
})

export const postItvItemsClipsHandler = defineHandler({
  query: {
    '~standard': type({
      'ff?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
      ),
      'lang?': 'string',
    })['~standard'],
  },
  json: { '~standard': ItemDownloadableRequestSchema['~standard'] },
  response: { '~standard': ItemClipFilesListSchema['~standard'] },
})

export const postItvItemsDownloadableHandler = defineHandler({
  query: {
    '~standard': type({
      'ff?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
      ),
      'lang?': 'string',
    })['~standard'],
  },
  json: { '~standard': ItemDownloadableRequestSchema['~standard'] },
  response: { '~standard': ItemDownloadableListSchema['~standard'] },
})

export const getItvItemsummaryExternalIdHandler = defineHandler({
  param: { '~standard': type({ externalId: 'string' })['~standard'] },
})

export const getItvPageHandler = defineHandler({
  query: {
    '~standard': type({
      path: 'string',
      'list_page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'list_page_size_large?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'max_list_prefetch?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 15',
        ),
      'item_detail_expand?': "'all' | 'children' | 'ancestors'",
      'item_detail_select_season?': "'first' | 'latest'",
      'text_entry_format?': "'markdown' | 'html'",
      'max_rating?': 'string',
      'device?': 'string',
      'sub?': 'string',
      'segments?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'ff?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
      ),
      'lang?': 'string',
    })['~standard'],
  },
  response: { '~standard': PageSchema['~standard'] },
})

export const postItvPinauthorizationHandler = defineHandler({
  query: {
    '~standard': type({
      'ff?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
      ),
      'lang?': 'string',
    })['~standard'],
  },
  json: { '~standard': ItvPinAuthRequestSchema['~standard'] },
  response: { '~standard': type(AccessTokenSchema).array()['~standard'] },
})

export const postItvPlanPlatformHandler = defineHandler({
  param: { '~standard': type({ platform: 'string' })['~standard'] },
  query: { '~standard': type({ 'lang?': 'string' })['~standard'] },
  json: { '~standard': ItvUpgradePlanRequestSchema['~standard'] },
})

export const getItvPlansPlatformHandler = defineHandler({
  param: { '~standard': type({ platform: 'string' })['~standard'] },
  query: { '~standard': type({ 'lang?': 'string' })['~standard'] },
  response: { '~standard': ItvPlansSchema['~standard'] },
})

export const getItvProfileHandler = defineHandler({
  query: { '~standard': type({ 'lang?': 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const putItvProfileHandler = defineHandler({
  query: {
    '~standard': type({
      'ff?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
      ),
      'lang?': 'string',
    })['~standard'],
  },
  json: { '~standard': ItvUpdateProfileRequestSchema['~standard'] },
})

export const getItvProfileRecommendationListHandler = defineHandler({
  query: {
    '~standard': type({
      'item_types?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .describe('item type name'),
        ).array(),
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 50',
        ),
      'device?': 'string',
      'sub?': 'string',
      'segments?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'ff?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
      ),
      'lang?': 'string',
    })['~standard'],
  },
  response: { '~standard': ItemListSchema['~standard'] },
})

export const postItvProfiletokenHandler = defineHandler({
  query: { '~standard': type({ 'lang?': 'string' })['~standard'] },
  json: { '~standard': ItvProfileTokenRequestSchema['~standard'] },
  response: { '~standard': ItvProfileTokenSchema['~standard'] },
})

export const getItvPurchasePlatformHandler = defineHandler({
  param: { '~standard': type({ platform: 'string' })['~standard'] },
  query: { '~standard': type({ 'lang?': 'string' })['~standard'] },
  response: { '~standard': ItvCurrentSubscriptionSchema['~standard'] },
})

export const postItvPurchasePlatformHandler = defineHandler({
  param: { '~standard': type({ platform: 'string' })['~standard'] },
  query: { '~standard': type({ 'lang?': 'string' })['~standard'] },
  json: { '~standard': ItvPurchaseRequestSchema['~standard'] },
  response: { '~standard': ItvPurchaseSchema['~standard'] },
})

export const deleteItvPurchasePlatformHandler = defineHandler({
  param: { '~standard': type({ platform: 'string' })['~standard'] },
  query: { '~standard': type({ 'lang?': 'string' })['~standard'] },
  json: { '~standard': ItvCancelSubscriptionRequestSchema['~standard'] },
})

export const postItvPurchasePlatformStrongHandler = defineHandler({
  param: { '~standard': type({ platform: 'string' })['~standard'] },
  query: { '~standard': type({ 'lang?': 'string' })['~standard'] },
  json: { '~standard': ItvPurchaseStrongRequestSchema['~standard'] },
  response: { '~standard': ItvPurchaseStrongResponseSchema['~standard'] },
})

export const postItvPurchasePlatformWithofferHandler = defineHandler({
  param: { '~standard': type({ platform: 'string' })['~standard'] },
  query: { '~standard': type({ 'lang?': 'string' })['~standard'] },
  json: { '~standard': ItvPurchaseWithOfferRequestSchema['~standard'] },
  response: { '~standard': ItvPurchaseWithOfferResponseSchema['~standard'] },
})

export const postItvResubscribePlatformHandler = defineHandler({
  param: { '~standard': type({ platform: 'string' })['~standard'] },
  query: { '~standard': type({ planId: 'string', 'lang?': 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getItvRokuPlansHandler = defineHandler({
  query: { '~standard': type({ 'lang?': 'string' })['~standard'] },
  response: { '~standard': RokuPlansSchema['~standard'] },
})

export const postItvRokuTransactionTransactionidHandler = defineHandler({
  param: { '~standard': type({ transactionid: 'string' })['~standard'] },
  query: { '~standard': type({ 'lang?': 'string' })['~standard'] },
  json: { '~standard': ItvRokuTransactionRequestSchema['~standard'] },
})

export const getItvSaveOfferHandler = defineHandler({
  query: { '~standard': type({ 'lang?': 'string' })['~standard'] },
  response: { '~standard': ItvGetDiscountResponseSchema['~standard'] },
})

export const postItvSaveOfferHandler = defineHandler({
  query: { '~standard': type({ 'lang?': 'string' })['~standard'] },
  json: { '~standard': type('string')['~standard'] },
})

export const getItvSubscriptionFullpricerenewalHandler = defineHandler({
  query: { '~standard': type({ 'lang?': 'string' })['~standard'] },
  response: { '~standard': ItvSubscriptionFullPriceRenewalSchema['~standard'] },
})

export const getItvSubscriptionStatusPlatformHandler = defineHandler({
  param: { '~standard': type({ platform: 'string' })['~standard'] },
  query: { '~standard': type({ 'lang?': 'string' })['~standard'] },
  response: { '~standard': ItvSubscriptionStatusResponseSchema['~standard'] },
})

export const getItvSubscriptionstateHandler = defineHandler({
  query: { '~standard': type({ 'lang?': 'string' })['~standard'] },
  response: { '~standard': ItvSubscriptionStateSchema['~standard'] },
})

export const getItvUpcominginvoiceHandler = defineHandler({
  query: { '~standard': type({ 'lang?': 'string' })['~standard'] },
  response: { '~standard': ItvGetDiscountResponseSchema['~standard'] },
})

export const putItvUpdateIntentStrongPlatformHandler = defineHandler({
  param: { '~standard': type({ platform: 'string' })['~standard'] },
  query: { '~standard': type({ 'lang?': 'string' })['~standard'] },
  json: { '~standard': ItvUpdateIntentStrongRequestSchema['~standard'] },
  response: { '~standard': ItvUpdateIntentStrongResponseSchema['~standard'] },
})

export const putItvUpdatePaymentStrongPlatformHandler = defineHandler({
  param: { '~standard': type({ platform: 'string' })['~standard'] },
  query: { '~standard': type({ 'lang?': 'string' })['~standard'] },
  json: { '~standard': ItvUpdatePaymentStrongRequestSchema['~standard'] },
})

export const getItvVoucherPlanIdVoucherIdHandler = defineHandler({
  param: { '~standard': type({ voucherId: 'string', planId: 'string' })['~standard'] },
  query: { '~standard': type({ 'lang?': 'string' })['~standard'] },
  response: { '~standard': ItvVoucherSchema['~standard'] },
})

export const postItvVoucherPlatformHandler = defineHandler({
  param: { '~standard': type({ platform: 'string' })['~standard'] },
  query: { '~standard': type({ 'lang?': 'string' })['~standard'] },
  json: { '~standard': ItvVoucherRequestSchema['~standard'] },
  response: { '~standard': ItvVoucherSchema['~standard'] },
})

export const getListsHandler = defineHandler({
  query: {
    '~standard': type({
      ids: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'max_rating?': 'string',
      'order?': "'asc' | 'desc'",
      'order_by?': "'a-z' | 'release-year' | 'date-added'",
      'item_type?':
        "'movie' | 'show' | 'season' | 'episode' | 'program' | 'link' | 'trailer' | 'channel' | 'customAsset'",
      'device?': 'string',
      'sub?': 'string',
      'segments?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'ff?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
      ),
      'lang?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(ItemListSchema).array()['~standard'] },
})

export const getListsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'max_rating?': 'string',
      'order?': "'asc' | 'desc'",
      'order_by?': "'a-z' | 'release-year' | 'date-added'",
      'param?': 'string',
      'item_type?':
        "'movie' | 'show' | 'season' | 'episode' | 'program' | 'link' | 'trailer' | 'channel' | 'customAsset'",
      'device?': 'string',
      'sub?': 'string',
      'segments?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'ff?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
      ),
      'lang?': 'string',
    })['~standard'],
  },
  response: { '~standard': ItemListSchema['~standard'] },
})

export const getPageHandler = defineHandler({
  query: {
    '~standard': type({
      path: 'string',
      'list_page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'list_page_size_large?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'max_list_prefetch?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 15',
        ),
      'item_detail_expand?': "'all' | 'children' | 'ancestors'",
      'item_detail_select_season?': "'first' | 'latest'",
      'text_entry_format?': "'markdown' | 'html'",
      'max_rating?': 'string',
      'device?': 'string',
      'sub?': 'string',
      'segments?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'ff?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
      ),
      'lang?': 'string',
    })['~standard'],
  },
  response: { '~standard': PageSchema['~standard'] },
})

export const getPlansIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'device?': 'string',
      'sub?': 'string',
      'segments?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'ff?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
      ),
      'lang?': 'string',
    })['~standard'],
  },
  response: { '~standard': PlanSchema['~standard'] },
})

export const postRegisterHandler = defineHandler({
  query: {
    '~standard': type({
      'ff?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
      ),
      'lang?': 'string',
    })['~standard'],
  },
  json: { '~standard': RegistrationRequestSchema['~standard'] },
  response: { '~standard': type(AccessTokenSchema).array()['~standard'] },
})

export const postRequestPasswordResetHandler = defineHandler({
  query: {
    '~standard': type({
      'ff?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
      ),
      'lang?': 'string',
    })['~standard'],
  },
  json: { '~standard': PasswordResetEmailRequestSchema['~standard'] },
})

export const postResetPasswordHandler = defineHandler({
  query: {
    '~standard': type({
      'ff?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
      ),
      'lang?': 'string',
    })['~standard'],
  },
  json: { '~standard': PasswordResetRequestSchema['~standard'] },
})

export const getSamsungPreviewHandler = defineHandler({
  response: { '~standard': SamsungPreviewSchema['~standard'] },
})

export const getSchedulesHandler = defineHandler({
  query: {
    '~standard': type({
      channels: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      hour: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 23',
        ),
      duration: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -24 & number.integer <= 24',
        ),
      'intersect?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'device?': 'string',
      'sub?': 'string',
      'segments?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'ff?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
      ),
      'lang?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(ItemScheduleListSchema).array()['~standard'] },
})

export const getSearchHandler = defineHandler({
  query: {
    '~standard': type({
      term: 'string',
      'include?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'tv' | 'movies' | 'people' | 'other'").array(),
      ),
      'group?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 50',
        ),
      'max_rating?': 'string',
      'device?': 'string',
      'sub?': 'string',
      'segments?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'ff?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
      ),
      'lang?': 'string',
    })['~standard'],
  },
  response: { '~standard': SearchResultsSchema['~standard'] },
})

export const postVerifyEmailHandler = defineHandler({
  query: {
    '~standard': type({
      'ff?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
      ),
      'lang?': 'string',
    })['~standard'],
  },
})
