import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AccessTokenSchema = z.strictObject({
  accountCreated: z
    .boolean()
    .meta({
      description:
        "When a `UserAccount` token is issued during a single-sign-on flow\na user may have been automatically registered if they didn't\nhave an account already. If this occurs then `accountCreated`\nwill be `true`.\n",
    })
    .exactOptional(),
  expirationDate: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The timestamp this token expires.' }),
  refreshable: z
    .boolean()
    .meta({ description: 'True if this token can be refreshed, false if not.' }),
  type: z.enum(['UserAccount', 'UserProfile']).meta({ description: 'The type of the token.' }),
  value: z.string().meta({ description: 'The token value used for authenticated requests.' }),
})

export type AccessToken = z.infer<typeof AccessTokenSchema>

export const AddressSchema = z.strictObject({
  addressLine1: z
    .string()
    .meta({ description: 'The first line of the street address.' })
    .exactOptional(),
  addressLine2: z
    .string()
    .meta({ description: 'The second line of the street address.' })
    .exactOptional(),
  city: z.string().meta({ description: 'The city name.' }).exactOptional(),
  country: z.string().meta({ description: 'The country name or code.' }).exactOptional(),
  postcode: z.string().meta({ description: 'The postal or zip code.' }).exactOptional(),
  state: z.string().meta({ description: 'The state name or abbreviation.' }).exactOptional(),
})

export type Address = z.infer<typeof AddressSchema>

export const ExclusionRuleSchema = z
  .strictObject({
    description: z.string().exactOptional(),
    device: z
      .string()
      .meta({ description: 'The device type that the exclusion rules apply to.' })
      .exactOptional(),
    excludeAirplay: z
      .boolean()
      .meta({ description: 'Prevent airplay from an apple device.' })
      .exactOptional(),
    excludeChromecast: z.boolean().meta({ description: 'Prevent chromecasting.' }).exactOptional(),
    excludeDelivery: z
      .enum(['Stream', 'Download', 'StreamOrDownload', 'ProgressiveDownload', 'None'])
      .exactOptional(),
    excludeMinResolution: z
      .enum(['SD', 'HD-720', 'HD-1080', 'HD-4K', 'External', 'Unknown'])
      .exactOptional(),
  })
  .meta({ description: 'Defines playback exclusion rules for an Offer or Entitlement.' })

export type ExclusionRule = z.infer<typeof ExclusionRuleSchema>

export const OfferRightsSchema = z
  .object({
    deliveryType: z.enum(['Stream', 'Download', 'StreamOrDownload', 'ProgressiveDownload', 'None']),
    exclusionRules: z
      .array(ExclusionRuleSchema)
      .meta({ description: 'Any specific playback exclusion rules.' })
      .exactOptional(),
    maxDownloads: z
      .int32()
      .meta({ description: 'The maximum number of allowed downloads.' })
      .exactOptional(),
    maxPlays: z
      .int32()
      .meta({ description: 'The maximum number of allowed plays.' })
      .exactOptional(),
    ownership: z.enum(['Subscription', 'Free', 'Rent', 'Own', 'None']),
    playPeriod: z
      .int32()
      .meta({
        description:
          'The length of time in minutes which the rental will last once played for the first time.',
      })
      .exactOptional(),
    rentalPeriod: z
      .int32()
      .meta({
        description: 'The length of time in minutes which the rental will last once purchased.',
      })
      .exactOptional(),
    resolution: z.enum(['SD', 'HD-720', 'HD-1080', 'HD-4K', 'External', 'Unknown']),
    scopes: z.array(z.string()),
  })
  .meta({ description: 'The base type for both Offer and Entitlement.' })

export type OfferRights = z.infer<typeof OfferRightsSchema>

export const ClassificationSummarySchema = z.object({
  code: z.string().meta({ description: 'The unique code for a classification.' }),
  name: z.string().meta({ description: 'The name of the classification for display.' }),
})

export type ClassificationSummary = z.infer<typeof ClassificationSummarySchema>

export const EntitlementSchema = z.intersection(
  OfferRightsSchema,
  z.object({
    activationDate: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date of activation. If no date is defined the entitlement has not be activated.',
      })
      .exactOptional(),
    classification: ClassificationSummarySchema.exactOptional(),
    creationDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the entitlement was created.' })
      .exactOptional(),
    expirationDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the entitlement expires.' })
      .exactOptional(),
    itemId: z
      .string()
      .meta({ description: 'The id of the item this entitlement is for.' })
      .exactOptional(),
    itemType: z
      .enum([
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
      .meta({ description: 'The type of item this entitlement is for.' })
      .exactOptional(),
    mediaDuration: z
      .int32()
      .meta({ description: 'The duration of the entitled media.' })
      .exactOptional(),
    planId: z
      .string()
      .meta({ description: 'The id of the plan this entitlement is for.' })
      .exactOptional(),
    playCount: z
      .int32()
      .meta({ description: 'How many times the media has been played.' })
      .exactOptional(),
    remainingDownloads: z
      .int32()
      .meta({ description: 'How many more downloads of this media are available.' })
      .exactOptional(),
  }),
)

export type Entitlement = z.infer<typeof EntitlementSchema>

export const ProfileSummarySchema = z.object({
  color: z
    .string()
    .meta({ description: 'Hex color value assigned to the profile.' })
    .exactOptional(),
  heroAutoplay: z
    .boolean()
    .meta({ description: 'Gets the Hero row clip auto playback enabled' })
    .exactOptional(),
  heroWithAudio: z
    .boolean()
    .meta({ description: 'Gets the Hero row clip auto playback audio enabled' })
    .exactOptional(),
  id: z.string().meta({ description: 'The id of the profile.' }),
  isActive: z
    .boolean()
    .meta({
      description:
        'Whether the profile is active or not.\n\n**DEPRECATED** - Always true. Inactive profiles are no longer returned.\n',
    }),
  languageCode: z
    .string()
    .meta({
      description:
        'The code of the preferred language for the profile.\nMust be a valid ISO language code e.g. "en-US" and must match the code of\none of the languages specified in the app config.\nSee https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes\n',
    })
    .exactOptional(),
  marketingEnabled: z
    .boolean()
    .meta({
      description:
        'Whether the profile has opted in or out of marketing material.\n\n**DEPRECATED** - Marketing material is no longer tied to profiles, only account. See `Account.marketingEnabled`.\n',
    }),
  maxRatingContentFilter: ClassificationSummarySchema.exactOptional(),
  minRatingPlaybackGuard: ClassificationSummarySchema.exactOptional(),
  name: z.string().meta({ description: 'The unique name of the profile.' }),
  pinEnabled: z.boolean().meta({ description: 'Whether a pin is required to enter the profile.' }),
  purchaseEnabled: z
    .boolean()
    .meta({
      description: 'Whether the profile can make purchases with the account payment options.',
    }),
  segments: z
    .array(z.string())
    .meta({ description: 'The segments a profile has been placed under' }),
})

export type ProfileSummary = z.infer<typeof ProfileSummarySchema>

export const SubscriptionSchema = z.strictObject({
  code: z.string().meta({ description: 'The unique subscription code.' }),
  endDate: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The end date of a subscription.\n\nAfter this date the subscription will become expired. If this is a recurring\nsubscription which has not been cancelled then the account holder will be\nautomatically charged and a new subscription will be activated.\n\nSome subscriptions may not have an end date, in which case this\nproperty will not exist.\n',
    })
    .exactOptional(),
  id: z.string().meta({ description: 'Unique identifier for the subscription.' }).exactOptional(),
  isTrialPeriod: z
    .boolean()
    .meta({ description: 'True if a subscription is in its trial period, false if not.' }),
  planId: z.string().meta({ description: 'The plan a subscription belongs to.' }),
  startDate: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The start date of a subscription.' }),
  status: z
    .enum(['Active', 'Cancelled', 'Lapsed', 'Expired', 'None'])
    .meta({ description: 'The status of a subscription.' }),
})

export type Subscription = z.infer<typeof SubscriptionSchema>

export const AccountSchema = z
  .looseObject({
    address: AddressSchema.exactOptional(),
    defaultPaymentInstrumentId: z
      .string()
      .meta({
        description:
          'The id of the payment instrument to use by default for account transactions.\n\n **DEPRECATED** The property `defaultPaymentMethodId` is now preferred.\n',
      })
      .exactOptional(),
    defaultPaymentMethodId: z
      .string()
      .meta({
        description: 'The id of the payment method to use by default for account transactions.',
      })
      .exactOptional(),
    emailVerified: z
      .boolean()
      .meta({
        description:
          'Whether the email address has been verified.\n\nUsers who receive an emailed verification url click the link to verify their email address.\n',
      })
      .exactOptional(),
    entitlements: z
      .array(EntitlementSchema)
      .meta({ description: 'The list of entitlements to playback specific items.' })
      .exactOptional(),
    firstName: z
      .string()
      .meta({ description: 'The first name of the account holder.' })
      .exactOptional(),
    id: z.string().meta({ description: 'The id of the account.' }),
    isFirstTimeSubscriber: z
      .boolean()
      .meta({ description: 'Whether the account has the very first subscription.' })
      .exactOptional(),
    lastName: z
      .string()
      .meta({ description: 'The last name of the account holder.' })
      .exactOptional(),
    marketingEnabled: z
      .boolean()
      .meta({ description: 'Whether the account has opted in or out of marketing material.' }),
    minRatingPlaybackGuard: z
      .string()
      .meta({
        description:
          'The classification rating defining the minimum rating level a user should be\nforced to enter the account pin code for playback. Anything at this rating\nlevel or above will require the pin for playback.\n\ne.g. AUOFLC-MA15+\n\nIf you want to disable this guard pass an empty string or `null`.\n',
      })
      .exactOptional(),
    pinEnabled: z
      .boolean()
      .meta({ description: 'When an account level pin is defined this will be true.' }),
    primaryProfileId: z.string().meta({ description: 'The id of the primary profile.' }),
    profiles: z
      .array(ProfileSummarySchema)
      .meta({ description: 'The list of profiles under this account.' }),
    segments: z
      .array(z.string())
      .meta({ description: 'The segments an account has been placed under' })
      .exactOptional(),
    subscriptionCode: z
      .string()
      .meta({
        description:
          'The active subscription code for an account.\n\nThe value of this should be passed to any endpoints accepting a `sub` query parameter.\n',
      }),
    subscriptions: z
      .array(SubscriptionSchema)
      .meta({ description: 'The list of subscriptions, if any, the account has signed up to.' })
      .exactOptional(),
    trackingEnabled: z
      .boolean()
      .meta({ description: 'Whether usage tracking is associated with the account or anonymous.' }),
    usedFreeTrial: z
      .boolean()
      .meta({ description: 'Whether the account has used up their free trial period of a plan.' })
      .exactOptional(),
  })
  .refine((val) => ['email'].every((key) => key in val))

export type Account = z.infer<typeof AccountSchema>

export const DeviceRegistrationWindowSchema = z.strictObject({
  endDate: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The end date of the current period.\n\nThis is based on the value of `startDate` plus the number of days defined by  `periodDays`.\n',
    }),
  limit: z
    .int32()
    .meta({ description: 'The maximum de/registrations that can be made in a period.' }),
  periodDays: z
    .int32()
    .meta({ description: 'The number of days a de/registration period runs for.' }),
  remaining: z
    .int32()
    .meta({
      description: 'The remaining de/registrations that can be made in the current period.',
    }),
  startDate: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The start date of the current period.\n\nThis is based on the earliest device de/registrations in the past N days, where\nN is defined by `periodDays`.\n\nIf no device has been de/registered then start date will be from the current date.\n',
    }),
})

export type DeviceRegistrationWindow = z.infer<typeof DeviceRegistrationWindowSchema>

export const DeviceSchema = z.strictObject({
  id: z.string().meta({ description: 'The unique identifier for this device e.g. serial number.' }),
  name: z.string().meta({ description: 'The human recognisable name for this device.' }),
  registrationDate: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The date this device was registered.' }),
  type: z.string().meta({ description: 'The device type e.g. web_browser.' }),
})

export type Device = z.infer<typeof DeviceSchema>

export const AccountDevicesSchema = z.strictObject({
  deregistrationWindow: DeviceRegistrationWindowSchema.exactOptional(),
  devices: z.array(DeviceSchema).meta({ description: 'The array of registered playack devices.' }),
  maxRegistered: z
    .int32()
    .meta({
      description:
        'The maximum number of playback devices that can be registered\nunder an account at a single time.\n\nIf there is no maximum defined this value will be `-1`.\n',
    }),
  registrationWindow: DeviceRegistrationWindowSchema.exactOptional(),
})

export type AccountDevices = z.infer<typeof AccountDevicesSchema>

export const AccountNonceSchema = z.strictObject({
  value: z.string().meta({ description: 'The nonce value.' }),
})

export type AccountNonce = z.infer<typeof AccountNonceSchema>

export const AccountTokenByCodeRequestSchema = z.strictObject({
  code: z.string().meta({ description: 'The generated device authorization code.' }),
  id: z.string().meta({ description: 'The unique identifier for the device e.g. serial number.' }),
  scopes: z
    .array(z.enum(['Catalog', 'Commerce', 'Settings', 'Playback']))
    .meta({ description: 'The scope(s) of the token(s) required.' }),
})

export type AccountTokenByCodeRequest = z.infer<typeof AccountTokenByCodeRequestSchema>

export const AccountTokenRequestSchema = z
  .strictObject({
    cookieType: z
      .enum(['Session', 'Persistent'])
      .meta({
        description:
          "If you specify a cookie type then a content filter cookie will be returned\nalong with the token(s). This is only intended for web based clients which\nneed to pass the cookies to a server to render a page based on the user's\ncontent filters e.g subscription code.\n\nIf type `Session` the cookie will be session based.\nIf type `Persistent` the cookie will have a medium term lifespan.\nIf undefined no cookies will be set.\n",
      })
      .exactOptional(),
    email: z.string().meta({ description: 'The email associated with the account.' }),
    password: z.string().meta({ description: 'The password associated with the account.' }),
    scopes: z
      .array(z.enum(['Catalog', 'Commerce', 'Settings', 'Playback']))
      .meta({
        description:
          'The scope(s) of the tokens required.\nFor each scope listed an Account and Profile token of that scope will be returned\n',
      }),
  })
  .meta({ examples: [{ email: '', password: '', scopes: ['Catalog'] }] })

export type AccountTokenRequest = z.infer<typeof AccountTokenRequestSchema>

export const AccountUpdateRequestSchema = z.strictObject({
  address: AddressSchema.exactOptional(),
  defaultPaymentInstrumentId: z
    .string()
    .meta({
      description:
        'The id of the payment instrument to use by default for account transactions.\n\n**DEPRECATED** The property `defaultPaymentMethodId` is now preferred.\n',
    })
    .exactOptional(),
  defaultPaymentMethodId: z
    .string()
    .meta({
      description: 'The id of the payment method to use by default for account transactions.',
    })
    .exactOptional(),
  firstName: z
    .string()
    .meta({ description: 'The first name of the account holder.' })
    .exactOptional(),
  lastName: z
    .string()
    .meta({ description: 'The last name of the account holder.' })
    .exactOptional(),
  minRatingPlaybackGuard: z
    .string()
    .meta({
      description:
        'The classification rating defining the minimum rating level a user should be\nforced to enter the account pin code for playback. Anything at this rating\nlevel or above will require the pin for playback.\n\ne.g. AUOFLC-MA15+\n\nIf you want to disable this guard pass an empty string or `null`.\n',
    })
    .exactOptional(),
  segments: z
    .array(z.string())
    .meta({ description: 'The segments an account should be placed under' })
    .exactOptional(),
  trackingEnabled: z
    .boolean()
    .meta({ description: 'Whether usage tracking is associated with an account or anonymous.' })
    .exactOptional(),
})

export type AccountUpdateRequest = z.infer<typeof AccountUpdateRequestSchema>

export const AddPaymentMethodRequestSchema = z.strictObject({
  makeDefault: z
    .boolean()
    .meta({
      description:
        'Whether this payment method should become the account default when \nmaking purchases.\n\nNote that if this is the first payment method of type Card being added to an\naccount then it will become the default whether this property is true or false.\n',
    })
    .exactOptional(),
  token: z
    .string()
    .meta({
      description:
        'The payment provider token representing a payment method, obtained by\nsubmitting payment method details to your third party provider.\n',
    }),
  type: z.literal('Card').meta({ description: 'The type of payment method.' }),
})

export type AddPaymentMethodRequest = z.infer<typeof AddPaymentMethodRequestSchema>

export const ClassificationSchema = z.intersection(
  ClassificationSummarySchema,
  z.object({
    advisoryText: z.string().meta({ description: 'Parental advisort text.' }).exactOptional(),
    images: z.record(z.string(), z.url()),
    level: z
      .int32()
      .meta({
        description:
          'The level of this classification when compared with its siblings.\nA higher level means a greater restriction.\nEach classification in a system should have a unique level.\n',
      }),
    system: z.string().meta({ description: 'The parent system code of the classification.' }),
  }),
)

export type Classification = z.infer<typeof ClassificationSchema>

export const ThemeColorSchema = z.strictObject({
  name: z.string().meta({ description: 'The name of the theme color.' }),
  opacity: z
    .float32()
    .min(0)
    .max(1)
    .meta({
      description:
        'The opacity of the theme color from 0 to 1.\n\nWhen omitted, no opacity level is to be applied to the color, or in other words we\nassume the color has an opacity of 1\n',
    })
    .exactOptional(),
  value: z.string().meta({ description: 'The hex value of the theme color.' }),
})

export type ThemeColor = z.infer<typeof ThemeColorSchema>

export const ThemeSchema = z.strictObject({
  colors: z
    .array(ThemeColorSchema)
    .meta({ description: 'The list of colors defined for the theme.' }),
  type: z.enum(['Background', 'Text', 'Custom']).meta({ description: 'The type of theme.' }),
})

export type Theme = z.infer<typeof ThemeSchema>

export const AppConfigDisplaySchema = z.strictObject({
  themes: z.array(ThemeSchema).meta({ description: 'An array of globally configured themes.' }),
})

export type AppConfigDisplay = z.infer<typeof AppConfigDisplaySchema>

export const AppConfigGeneralSchema = z.strictObject({
  currencyCode: z.string().meta({ description: 'The currency code to target.' }).exactOptional(),
  customFields: z
    .any()
    .meta({ description: 'A map of custom configuration fields.' })
    .exactOptional(),
  defaultTimeZone: z
    .string()
    .meta({ description: 'The default time zone of the site. e.g. "Etc/GMT"' })
    .exactOptional(),
  facebookAppId: z
    .string()
    .meta({ description: 'The Facebook application id associated with an environment.' })
    .exactOptional(),
  gaToken: z
    .string()
    .meta({ description: 'A Google Analytics token to track applicaton user events.' })
    .exactOptional(),
  itemImageTypes: z
    .record(z.string(), z.string())
    .meta({ description: 'A map of default item image types where the key is the item types.' })
    .exactOptional(),
  mandatorySignIn: z
    .boolean()
    .meta({ description: 'Whether to require sign in for customers to access content.' })
    .exactOptional(),
  maxUserRating: z
    .int32()
    .meta({ description: 'The maximum value allowed for user ratings.' })
    .exactOptional(),
  stripeKey: z
    .string()
    .meta({ description: 'The public Stripe key to use for payment transactions.' })
    .exactOptional(),
  websiteUrl: z.url().meta({ description: 'The url of the primary website.' }).exactOptional(),
})

export type AppConfigGeneral = z.infer<typeof AppConfigGeneralSchema>

export const LanguageSchema = z.strictObject({
  code: z
    .string()
    .meta({
      description:
        'The ISO language code of the language e.g. "en-US".\nSee https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes\n',
    }),
  label: z.string().meta({ description: 'Display label for the language.' }),
  title: z.string().meta({ description: 'Display title for the language.' }),
})

export type Language = z.infer<typeof LanguageSchema>

export const AppConfigI18nSchema = z.strictObject({
  languages: z.array(LanguageSchema).meta({ description: 'An array of available languages.' }),
})

export type AppConfigI18n = z.infer<typeof AppConfigI18nSchema>

export const AppConfigLinearSchema = z.strictObject({
  scheduleCacheMaxAgeMinutes: z
    .int32()
    .meta({ description: 'The maximum minutes of schedule cache time.' })
    .exactOptional(),
  viewingWindowDaysAfter: z
    .int32()
    .meta({ description: 'Number of available upcoming day schedules.' })
    .exactOptional(),
  viewingWindowDaysBefore: z
    .int32()
    .meta({ description: 'Number of available day schedules in the past.' })
    .exactOptional(),
})

export type AppConfigLinear = z.infer<typeof AppConfigLinearSchema>

export const OfferSchema = z.intersection(
  OfferRightsSchema,
  z.object({
    availability: z.enum(['Available', 'ComingSoon']),
    customFields: z
      .any()
      .meta({ description: 'A map of custom fields defined by a curator for an offer.' })
      .exactOptional(),
    endDate: z.iso.datetime({ offset: true }).exactOptional(),
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    price: z.float32(),
    startDate: z.iso.datetime({ offset: true }).exactOptional(),
    subscriptionCode: z
      .string()
      .meta({ description: 'The code of the subscription this offer is offered under, if any.' })
      .exactOptional(),
  }),
)

export type Offer = z.infer<typeof OfferSchema>

export const ItemSummarySchema = z.object({
  advisoryText: z
    .string()
    .meta({ description: 'Advisory text about this item, related to the classification' })
    .exactOptional(),
  availableEpisodeCount: z
    .int32()
    .meta({
      description: 'The number of available episodes in the season, if the item is a season.',
    })
    .exactOptional(),
  availableSeasonCount: z
    .int32()
    .meta({ description: 'The number of available seasons in the show, if the item is a show.' })
    .exactOptional(),
  averageUserRating: z
    .number()
    .min(0)
    .meta({
      description:
        'The average user rating.\nWhen based on user ratings from our system this will be out of 10.\n',
    })
    .exactOptional(),
  badge: z.string().meta({ description: 'The badge this item has.' }).exactOptional(),
  channelShortCode: z
    .string()
    .meta({ description: 'The channel short code, if the item is a channel.' })
    .exactOptional(),
  classification: ClassificationSummarySchema.exactOptional(),
  contextualTitle: z
    .string()
    .meta({
      description:
        'A contextually relative title to display after a parent title.\nMostly applicable to Season, Episode and Trailer.\n',
    })
    .exactOptional(),
  customFields: z
    .any()
    .meta({ description: 'A map of custom fields defined by a curator for an item.' })
    .exactOptional(),
  customId: z
    .string()
    .meta({
      description:
        'A custom identifier for this item.\nFor example the id for this item under a different content system.\n',
    })
    .exactOptional(),
  duration: z
    .int32()
    .min(0)
    .meta({ description: 'The duration of the media in seconds.' })
    .exactOptional(),
  episodeCount: z
    .int32()
    .meta({ description: 'The number of episodes in the season, if the item is a season.' })
    .exactOptional(),
  episodeName: z.string().meta({ description: 'The full name of an episode.' }).exactOptional(),
  episodeNumber: z
    .int32()
    .meta({ description: 'The number of an episode, if the item is an episode.' })
    .exactOptional(),
  genres: z
    .array(z.string())
    .meta({ description: 'The array of genres this item belongs to.' })
    .exactOptional(),
  hasClosedCaptions: z
    .boolean()
    .meta({ description: 'Whether closed captioning is available.' })
    .exactOptional(),
  id: z.string().meta({ description: 'Unique identifier for an Item' }),
  images: z.record(z.string(), z.url()).exactOptional(),
  offers: z
    .array(OfferSchema)
    .meta({ description: 'The array of available offers for this item.' })
    .exactOptional(),
  path: z
    .string()
    .meta({
      description:
        'The path to the detail page of this item. Can be used to load the item detail page via the /page endpoint.',
    }),
  releaseYear: z.int32().meta({ description: 'The year this item was released' }).exactOptional(),
  scopes: z.array(z.string()).meta({ description: 'The scopes for this item' }).exactOptional(),
  seasonId: z
    .string()
    .meta({
      description: 'The identifier of the season this item belongs to, if the item is an episode.',
    })
    .exactOptional(),
  seasonNumber: z
    .int32()
    .meta({ description: 'The number of a season, if the item is a season.' })
    .exactOptional(),
  shortDescription: z
    .string()
    .meta({ description: 'A truncated description of the item' })
    .exactOptional(),
  showId: z
    .string()
    .meta({
      description:
        'The identifier of the show this item belongs to, if the item is a season or episode.',
    })
    .exactOptional(),
  showTitle: z.string().exactOptional(),
  subtype: z
    .string()
    .meta({
      description:
        'Subtype of the item. Mainly used to identify different types when `type`\nis `customAsset`\n',
    })
    .exactOptional(),
  tagline: z.string().meta({ description: 'The tagline of the item' }).exactOptional(),
  themes: z
    .array(ThemeSchema)
    .meta({ description: 'Gets themes associated with the item' })
    .exactOptional(),
  title: z.string().meta({ description: 'The display title of the item.' }),
  type: z
    .enum([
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
    .meta({ description: 'The type of item' }),
  watchPath: z
    .string()
    .meta({
      description:
        'The path to watch this item, if the item is a watchable type, e.g. a `movie`, `program` and `episode`.',
    })
    .exactOptional(),
})

export type ItemSummary = z.infer<typeof ItemSummarySchema>

export const ContinueWatchingListDataExpansionSchema = z.strictObject({
  episode: ItemSummarySchema.exactOptional(),
  season: ItemSummarySchema.exactOptional(),
  show: ItemSummarySchema.exactOptional(),
})

export type ContinueWatchingListDataExpansion = z.infer<
  typeof ContinueWatchingListDataExpansionSchema
>

export const ContinueWatchingListDataSchema = z
  .strictObject({
    itemInclusions: z
      .record(z.string(), ContinueWatchingListDataExpansionSchema)
      .meta({
        description:
          'Object where keys are itemIds for the items in the list and values are objects\ncontaining additional items (either episode/season/show) that were requested\nin the "include" query option.\n\nFor example if you request the ContinueWatching list with "season" items in\nthe list, you can specify `include=episode` and then the specific next episode\nwill be returned in this object.\n',
      })
      .exactOptional(),
  })
  .meta({ description: 'List data for ContinueWatching List' })

export type ContinueWatchingListData = z.infer<typeof ContinueWatchingListDataSchema>

export const ListDataSchema = z
  .strictObject({ ContinueWatching: ContinueWatchingListDataSchema.exactOptional() })
  .meta({
    description:
      'Extra data to accompany ItemList content. The (single) key in the object is\nthe list name and the data changes depending on the list\n',
  })

export type ListData = z.infer<typeof ListDataSchema>

export const PaginationAuthSchema = z.object({
  scope: z
    .enum(['Catalog', 'Commerce', 'Settings'])
    .meta({ description: 'The token scope required.' }),
  type: z
    .enum(['UserAccount', 'UserProfile'])
    .meta({ description: 'The token type required to load the list.' }),
})

export type PaginationAuth = z.infer<typeof PaginationAuthSchema>

export const PaginationOptionsSchema = z.strictObject({
  completed: z
    .boolean()
    .meta({
      description:
        "Items filtered by whether they've been fully watched or not.\n\nOnly available on the `/account/profile/watched/list` endpoint currently.\n",
    })
    .exactOptional(),
  itemType: z
    .enum([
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
    .meta({ description: 'Specific item type filter.' })
    .exactOptional(),
  maxRating: z
    .string()
    .meta({ description: "The maximum rating (inclusive) of items returned, e.g. 'AUOFLC-PG'." })
    .exactOptional(),
  order: z
    .enum(['asc', 'desc'])
    .meta({ description: 'The applied sort order if any.' })
    .exactOptional(),
  orderBy: z
    .enum(['a-z', 'release-year', 'date-added'])
    .meta({ description: 'The applied sort ordering property if any.' })
    .exactOptional(),
  pageSize: z
    .int32()
    .meta({ description: 'The number of items to return in a list page.' })
    .exactOptional(),
})

export type PaginationOptions = z.infer<typeof PaginationOptionsSchema>

export const PaginationSchema = z.strictObject({
  authorization: PaginationAuthSchema.exactOptional(),
  next: z
    .string()
    .meta({ description: 'Path to load next page of data, or null if not available' })
    .exactOptional(),
  options: PaginationOptionsSchema.exactOptional(),
  page: z
    .int32()
    .min(0)
    .meta({
      description:
        'The current page number.\n\nA value of 0 indicates that the fist page has not yet been loaded. This is\nuseful when wanting to return the paging metadata to indicate how to\nload in the first page.\n',
    }),
  previous: z
    .string()
    .meta({ description: 'Path to load previous page of data, or null if not available.' })
    .exactOptional(),
  size: z
    .int32()
    .min(-1)
    .meta({
      description:
        'The current page size.\n\nA value of -1 indicates that the size has not yet been determined. This may\narise when embedding secure list pagination info in a page which must be cached\nby a CDN. For example a Bookmarks list.\n',
    })
    .exactOptional(),
  total: z
    .int32()
    .min(-1)
    .meta({
      description:
        'The total number of pages available given the current page size.\n\nA value of -1 indicates that the total has not yet been determined. This may\narise when embedding secure list pagination info in a page which must be cached\nby a CDN. For example a Bookmarks list.\n',
    }),
})

export type Pagination = z.infer<typeof PaginationSchema>

export const ItemListSchema = z
  .strictObject({
    customFields: z
      .any()
      .meta({ description: 'A map of custom fields defined by a curator for a list.' })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'A full description of this list.' })
      .exactOptional(),
    id: z.string().meta({ description: 'The id of this list' }),
    images: z.record(z.string(), z.url()).exactOptional(),
    itemTypes: z
      .array(
        z.enum([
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
      )
      .meta({ description: 'The types of items in the list' })
      .exactOptional(),
    items: z.array(ItemSummarySchema).meta({ description: 'A list of items' }),
    listData: ListDataSchema.exactOptional(),
    paging: PaginationSchema,
    parameter: z
      .string()
      .meta({
        description:
          'If this list is parameterized, then this contains the parameter of the list in the format `name:value`.\nFor example the Movies Genre list will take a parameter `genre` with a given value. e.g. `genre:action` or `genre:drama`.',
      })
      .exactOptional(),
    path: z.string().meta({ description: 'The path of this list' }),
    shortDescription: z
      .string()
      .meta({ description: 'A short description of this list.' })
      .exactOptional(),
    size: z.int32().meta({ description: 'The total size of the list' }),
    tagline: z.string().meta({ description: 'The tagline of the item.' }).exactOptional(),
    themes: z.array(ThemeSchema).exactOptional(),
    title: z.string().meta({ description: 'The title of this list' }).exactOptional(),
  })
  .meta({ description: 'A pageable list of items.' })

export type ItemList = z.infer<typeof ItemListSchema>

export const NavContentSchema = z.object({
  imageType: z
    .string()
    .meta({
      description:
        'The image type to target when rendering items of the list.\n\ne.g wallpaper, poster, hero3x1, logo.\n',
    })
    .exactOptional(),
  list: ItemListSchema.exactOptional(),
  title: z
    .string()
    .meta({ description: 'The title of the embedded navigation content.' })
    .exactOptional(),
})

export type NavContent = z.infer<typeof NavContentSchema>

type NavEntryType = {
  children?: NavEntryType[]
  content?: z.infer<typeof NavContentSchema>
  customFields?: { [key: string]: unknown }
  depth: number
  featured?: boolean
  icon?: string
  label?: string
  path?: string
}

export const NavEntrySchema: z.ZodType<NavEntryType> = z.strictObject({
  children: z
    .array(z.lazy(() => NavEntrySchema))
    .meta({ description: 'Child nav entries.' })
    .exactOptional(),
  content: NavContentSchema.exactOptional(),
  customFields: z
    .any()
    .meta({ description: 'A map of custom fields defined by a curator for a nav entry.' })
    .exactOptional(),
  depth: z.int32().min(0).meta({ description: 'The depth of the NavEntry (top level is 0)' }),
  featured: z
    .boolean()
    .meta({
      description:
        'True if this is a featured menu item.\n\nFeatured menu items may have a more prominent presentation than others in the navigation.\n',
    })
    .exactOptional(),
  icon: z.string().meta({ description: 'The icon for this nav entry.' }).exactOptional(),
  label: z.string().meta({ description: 'The text label for this nav entry.' }).exactOptional(),
  path: z
    .string()
    .meta({
      description:
        "The path this nav entry links to.\nMay be undefined if the nav entry is not clickable e.g. a nav heading.\nIf the value begins with `http` then it's an external url.\n",
    })
    .exactOptional(),
})

export type NavEntry = z.infer<typeof NavEntrySchema>

export const NavigationSchema = z.strictObject({
  account: NavEntrySchema.exactOptional(),
  copyright: z.string().meta({ description: 'Copyright information.' }).exactOptional(),
  customFields: z
    .any()
    .meta({ description: 'A map of custom fields defined by a curator for navigation.' })
    .exactOptional(),
  footer: NavEntrySchema.exactOptional(),
  header: z.array(NavEntrySchema).meta({ description: 'The header navigation.' }),
  mobile: NavEntrySchema.exactOptional(),
})

export type Navigation = z.infer<typeof NavigationSchema>

export const AppConfigPlaybackSchema = z.strictObject({
  chainPlayCountdown: z
    .int32()
    .meta({
      description:
        'The number of seconds before autoplay of next video.\n\nIf set to 0 there will be no autoplay.\n',
    }),
  chainPlaySqueezeback: z
    .int32()
    .meta({
      description:
        'The number of seconds before the end of playback when the current video\nshould be minimized and user options are presented within the video player.\n\nIf set to 0 there will be no squeezeback.\n',
    }),
  chainPlayTimeout: z
    .int32()
    .meta({
      description:
        'The number of minutes of user inactivity before autoplay is paused.\n\nIf set to 0 there will be no autoplay timeout.\n',
    }),
  heartbeatFrequency: z
    .int32()
    .meta({ description: 'How often a heartbeat should be renewed during playback.' }),
  viewEventPoints: z
    .array(z.number().min(0).max(1))
    .meta({
      description:
        'An array of percentage points in which to fire off plabyack view events.\nFor example a value of 0.5 would indicate that an event should be\nfired when the user is half way through the video.\nOften known as quartiles when four equaly spread event points.\n',
    }),
})

export type AppConfigPlayback = z.infer<typeof AppConfigPlaybackSchema>

export const PageSummarySchema = z.object({
  id: z.string().meta({ description: 'Unique identifier for the page.' }),
  isStatic: z
    .boolean()
    .meta({
      description:
        "True if this page is static and doesn't have any dynamic content to load.\n\nStatic pages don't need to go back to the page endpoint to load page content\ninstead the page summary loaded with the sitemap should be enough to determine\nthe page template type and render based on this.\n",
    }),
  isSystemPage: z
    .boolean()
    .meta({
      description:
        "True if this page is a system page type.\n\n**DEPRECATED** This property doesn't have any real use in client applications\nanymore so shouldn't be used. It especially shouldn't be used to determine if\na page is static or not. Use the `isStatic` property instead.\n",
    }),
  key: z.string().meta({ description: 'Key used to lookup a known page.' }).exactOptional(),
  path: z.string().meta({ description: 'Unique path for the page.' }),
  template: z
    .string()
    .meta({ description: 'Identifier for of the page template to render this page.' }),
  title: z.string().meta({ description: 'Title of the page.' }),
})

export type PageSummary = z.infer<typeof PageSummarySchema>

export const PlanSchema = z.strictObject({
  alias: z.string().meta({ description: 'An alias for a plan.' }),
  benefits: z
    .array(z.string())
    .meta({ description: 'The list of benefits to display for a plan.' }),
  billingPeriodFrequency: z
    .int32()
    .meta({
      description:
        'Given the `billingPeriodType` this is how frequently it will run. e.g. every 2 weeks.',
    }),
  billingPeriodType: z
    .enum(['day', 'week', 'month', 'year', 'none'])
    .meta({ description: 'The type of billing period used.' }),
  currency: z.string().meta({ description: 'The currency a plan is offered in.' }),
  customFields: z
    .any()
    .meta({ description: 'A map of custom fields defined by a curator for a plan.' })
    .exactOptional(),
  hasTrialPeriod: z
    .boolean()
    .meta({ description: 'True if a plan has a trial period, false if not.' }),
  id: z.string().meta({ description: 'The identifier of a plan.' }),
  isActive: z.boolean().meta({ description: 'True if a plan is active, false if its retired.' }),
  isFeatured: z
    .boolean()
    .meta({ description: 'True if a plan should be highlighted as featured, false if not.' }),
  isPrivate: z
    .boolean()
    .meta({
      description:
        'True if a plan should not be presented in the primary plan options, false if not.',
    }),
  price: z
    .float32()
    .meta({ description: 'The price of a plan. If a free plan then undefined.' })
    .exactOptional(),
  revenueType: z.enum(['TVOD', 'SVOD']).meta({ description: 'The revenue type a plan targets.' }),
  subscriptionCode: z.string().meta({ description: 'The subscription code a plan targets.' }),
  tagline: z.string().meta({ description: 'The short tagline for a plan.' }),
  termsAndConditions: z.string().meta({ description: 'The terms and conditions for a plan.' }),
  title: z.string().meta({ description: 'The title of a plan.' }),
  trialPeriodDays: z
    .int32()
    .meta({
      description:
        'How many days a trial period runs for a plan. Only valid if `hasTrialPeriod` is true.',
    }),
  type: z.enum(['Free', 'Subscription']).meta({ description: 'The type of plan.' }),
})

export type Plan = z.infer<typeof PlanSchema>

export const AppConfigSubscriptionSchema = z.strictObject({
  plans: z
    .array(PlanSchema)
    .meta({ description: 'The available public plans a user can subscribe to.' })
    .exactOptional(),
})

export type AppConfigSubscription = z.infer<typeof AppConfigSubscriptionSchema>

export const AppConfigSchema = z.strictObject({
  classification: z
    .record(z.string(), ClassificationSchema)
    .meta({ description: 'The map of classification ratings.' })
    .exactOptional(),
  display: AppConfigDisplaySchema.exactOptional(),
  general: AppConfigGeneralSchema.exactOptional(),
  i18n: AppConfigI18nSchema.exactOptional(),
  linear: AppConfigLinearSchema.exactOptional(),
  navigation: NavigationSchema.exactOptional(),
  playback: AppConfigPlaybackSchema.exactOptional(),
  sitemap: z.array(PageSummarySchema).exactOptional(),
  subscription: AppConfigSubscriptionSchema.exactOptional(),
})

export type AppConfig = z.infer<typeof AppConfigSchema>

export const BookmarkSchema = z.strictObject({
  creationDate: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The date the bookmark was created.' }),
  itemId: z.string().meta({ description: 'The id of the item bookmarked.' }),
})

export type Bookmark = z.infer<typeof BookmarkSchema>

export const BtPlanListItemSchema = z.strictObject({
  amount: z
    .float32()
    .meta({ description: 'The price of a plan. If a free plan then undefined.' })
    .exactOptional(),
  ctaText: z.string().meta({ description: 'The textual description.' }),
  currency: z.string().meta({ description: 'The currency a plan is offered in.' }),
  description: z.string().meta({ description: 'The textual description.' }),
  ees07PlanDescription: z.string().exactOptional(),
  ees07PlanTitle: z.string().exactOptional(),
  ees07Title: z.string().exactOptional(),
  headerText: z.string().meta({ description: 'The textual description.' }),
  heroText: z.string().meta({ description: 'The textual description.' }),
  id: z.string().meta({ description: 'The identifier of a plan.' }),
  interval: z
    .enum(['day', 'week', 'month', 'year', 'none'])
    .meta({ description: 'The type of billing period used.' })
    .exactOptional(),
  intervalCount: z
    .int32()
    .meta({
      description: 'Given the `interval` this is how frequently it will run. e.g. every 2 weeks.',
    })
    .exactOptional(),
  longText: z.string().meta({ description: 'The textual description.' }),
  nickname: z.string().meta({ description: 'The title of a plan.' }),
  noThanksText: z.string().exactOptional(),
  product: z.string().meta({ description: 'The product of a plan.' }),
  switchingText: z.string().exactOptional(),
  termsAndConditionsItunes: z.string().exactOptional(),
  termsAndConditionsStripe: z.string().exactOptional(),
  trialPeriodDays: z
    .int32()
    .meta({
      description:
        'How many days a trial period runs for a plan. Only valid if `hasTrialPeriod` is true.',
    }),
})

export type BtPlanListItem = z.infer<typeof BtPlanListItemSchema>

export const BtPlansSchema = z.strictObject({
  plans: z.array(BtPlanListItemSchema).meta({ description: 'The list of available plans.' }),
})

export type BtPlans = z.infer<typeof BtPlansSchema>

export const BtValidateTokenResponseSchema = z.object({})

export type BtValidateTokenResponse = z.infer<typeof BtValidateTokenResponseSchema>

export const ChangePasswordRequestSchema = z.strictObject({
  password: z.string().meta({ description: 'The new password for the account.' }),
  profileToken: z.string().meta({ description: 'The ITV profile token.' }),
})

export type ChangePasswordRequest = z.infer<typeof ChangePasswordRequestSchema>

export const ChangePinRequestSchema = z.strictObject({
  pin: z.string().meta({ description: 'The new pin to set.' }),
})

export type ChangePinRequest = z.infer<typeof ChangePinRequestSchema>

export const PersonSchema = z.object({
  name: z.string().meta({ description: 'The name of the person.' }),
  path: z.string().meta({ description: 'The path to the person' }),
})

export type Person = z.infer<typeof PersonSchema>

export const CreditSchema = z.intersection(
  PersonSchema,
  z.object({
    character: z.string().meta({ description: 'The name of the character.' }).exactOptional(),
    role: z
      .enum([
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
      ])
      .meta({ description: 'The type of role the credit performed, e.g. actor.' }),
  }),
)

export type Credit = z.infer<typeof CreditSchema>

export const DeviceAuthorizationCodeSchema = z.strictObject({
  code: z.string().meta({ description: 'The generated device authorization code.' }),
})

export type DeviceAuthorizationCode = z.infer<typeof DeviceAuthorizationCodeSchema>

export const DeviceRegistrationRequestSchema = z.strictObject({
  id: z.string().meta({ description: 'The unique identifier for this device e.g. serial number.' }),
  name: z.string().meta({ description: 'A human recognisable name for this device.' }),
  type: z.string().meta({ description: 'The device type e.g. web_browser.' }),
})

export type DeviceRegistrationRequest = z.infer<typeof DeviceRegistrationRequestSchema>

export const EeBtEligibilitySchema = z.strictObject({
  eligible: z.boolean().meta({ description: 'Whether or not user is eligible' }),
  plan: z.string().meta({ description: 'The identifier of a plan.' }).exactOptional(),
  source: z.string().meta({ description: 'Stripe etc.' }).exactOptional(),
})

export type EeBtEligibility = z.infer<typeof EeBtEligibilitySchema>

export const EeCreatePinRequestSchema = z
  .strictObject({
    accessToken: z
      .string()
      .meta({ description: 'EE API authorization Token received from GET /ee/token/create.' }),
    msisdn: z.string().meta({ description: 'The msisdn.' }),
    trackingHeader: z.string().meta({ description: 'trackingHeader' }).exactOptional(),
  })
  .meta({
    examples: [
      {
        accessToken: 'wxg0fG4GQjBQVjAT0AhKxSkrxFbs',
        msisdn: '447931234567',
        trackingHeader: '1234E682-2C74-46A4-B8B3-5BBD3B3E165D',
      },
    ],
  })

export type EeCreatePinRequest = z.infer<typeof EeCreatePinRequestSchema>

export const EeCreatePinResponseSchema = z.strictObject({
  pinReference: z.string().meta({ description: 'The pinReference.' }),
  trackingHeader: z.string().meta({ description: 'trackingHeader' }),
})

export type EeCreatePinResponse = z.infer<typeof EeCreatePinResponseSchema>

export const EeCreateTokenResponseSchema = z
  .strictObject({
    accessToken: z
      .string()
      .meta({ description: 'The authentication token for later use to call EE endpoints.' })
      .exactOptional(),
    expiresIn: z.number().exactOptional(),
    tokenType: z.string().exactOptional(),
  })
  .refine((val) => ['token'].every((key) => key in val))

export type EeCreateTokenResponse = z.infer<typeof EeCreateTokenResponseSchema>

export const EeIdentityRequestSchema = z
  .strictObject({
    accessToken: z
      .string()
      .meta({ description: 'EE API authorization Token received from GET /ee/token/create.' }),
    sessionId: z
      .string()
      .meta({ description: 'The sessionId returned in the ee/session response.' }),
  })
  .meta({
    examples: [
      {
        accessToken: 'wxg0fG4GQjBQVjAT0AhKxSkrxFbs',
        sessionId: '7897E682-2C74-46A4-B8B3-5BBD3B3E165D',
      },
    ],
  })

export type EeIdentityRequest = z.infer<typeof EeIdentityRequestSchema>

export const EeIdentityResponseSchema = z.strictObject({
  brand: z.string().meta({ description: 'The operator brand.' }).exactOptional(),
  brandCode: z.string().meta({ description: 'The brand code.' }).exactOptional(),
  msisdn: z.string().meta({ description: 'The msisdn.' }),
  trackingHeader: z.string().meta({ description: 'trackingHeader' }),
})

export type EeIdentityResponse = z.infer<typeof EeIdentityResponseSchema>

export const EeOfferItemSchema = z.strictObject({
  name: z.string().meta({ description: 'The identifier of an offer.' }),
})

export type EeOfferItem = z.infer<typeof EeOfferItemSchema>

export const EeOffersRequestSchema = z
  .strictObject({
    accessToken: z
      .string()
      .meta({ description: 'EE API authorization Token received from GET /ee/token/create.' }),
    msisdn: z.string().meta({ description: 'The msisdn.' }),
    trackingHeader: z.string().meta({ description: 'trackingHeader.' }).exactOptional(),
  })
  .meta({
    examples: [
      {
        accessToken: 'wxg0fG4GQjBQVjAT0AhKxSkrxFbs',
        msisdn: '447931234567',
        trackingHeader: '1234E682-2C74-46A4-B8B3-5BBD3B3E165D',
      },
    ],
  })

export type EeOffersRequest = z.infer<typeof EeOffersRequestSchema>

export const EeOffersResponseSchema = z.strictObject({
  eligibleOffers: z.array(EeOfferItemSchema).meta({ description: 'The list of eligible offers.' }),
})

export type EeOffersResponse = z.infer<typeof EeOffersResponseSchema>

export const EePlanListItemSchema = z.strictObject({
  amount: z
    .float32()
    .meta({ description: 'The price of a plan. If a free plan then undefined.' })
    .exactOptional(),
  ctaText: z.string().meta({ description: 'The textual description.' }),
  currency: z.string().meta({ description: 'The currency a plan is offered in.' }),
  description: z.string().meta({ description: 'The textual description.' }),
  headerText: z.string().meta({ description: 'The textual description.' }),
  heroText: z.string().meta({ description: 'The textual description.' }),
  id: z.string().meta({ description: 'The identifier of a plan.' }),
  interval: z
    .enum(['day', 'week', 'month', 'year', 'none'])
    .meta({ description: 'The type of billing period used.' })
    .exactOptional(),
  intervalCount: z
    .int32()
    .meta({
      description: 'Given the `interval` this is how frequently it will run. e.g. every 2 weeks.',
    })
    .exactOptional(),
  longText: z.string().meta({ description: 'The textual description.' }),
  nickname: z.string().meta({ description: 'The title of a plan.' }),
  product: z.string().meta({ description: 'The product of a plan.' }),
  trialPeriodDays: z
    .int32()
    .meta({
      description:
        'How many days a trial period runs for a plan. Only valid if `hasTrialPeriod` is true.',
    }),
})

export type EePlanListItem = z.infer<typeof EePlanListItemSchema>

export const EePlansSchema = z.strictObject({
  plans: z.array(EePlanListItemSchema).meta({ description: 'The list of available plans.' }),
})

export type EePlans = z.infer<typeof EePlansSchema>

export const EeSessionIdRequestSchema = z
  .strictObject({
    accessToken: z
      .string()
      .meta({ description: 'EE API authorization Token received from GET /ee/token/create.' }),
    clientIP: z.string().meta({ description: 'The IP address of the requesting device.' }),
  })
  .meta({ examples: [{ accessToken: 'xxxDDxBoHnNG1qYWutsRqE0dHxxx', clientIP: '123.456.789' }] })

export type EeSessionIdRequest = z.infer<typeof EeSessionIdRequestSchema>

export const EeSessionIdResponseSchema = z.strictObject({
  sessionId: z.string().meta({ description: 'The assigned SessionId.' }),
})

export type EeSessionIdResponse = z.infer<typeof EeSessionIdResponseSchema>

export const EeValidatePinRequestSchema = z
  .strictObject({
    accessToken: z
      .string()
      .meta({ description: 'EE API authorization Token received from GET /ee/token/create.' }),
    pin: z.string().meta({ description: 'The pin entered by a user. 6 digits' }),
    pinReference: z.string().meta({ description: 'The pinReference.' }),
    trackingHeader: z
      .string()
      .meta({
        description:
          'Tracking header to be able to search logs for a specific user requests. If not provided it will be generated. FE should store it for later user.',
      })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        accessToken: 'wxg0fG4GQjBQVjAT0AhKxSkrxFbs',
        pin: '123456',
        pinReference: '9897222307534',
        trackingHeader: '1234E682-2C74-46A4-B8B3-5BBD3B3E165D',
      },
    ],
  })

export type EeValidatePinRequest = z.infer<typeof EeValidatePinRequestSchema>

export const EeValidatePinResponseSchema = z
  .strictObject({
    pinValid: z.string().meta({ description: 'The validation status.' }).exactOptional(),
    trackingHeader: z.string().meta({ description: 'trackingHeader' }),
  })
  .refine((val) => ['validationStatus'].every((key) => key in val))

export type EeValidatePinResponse = z.infer<typeof EeValidatePinResponseSchema>

export const ItemClipFileSchema = z.looseObject({
  channels: z.int32().meta({ description: 'The number of audio channels.' }).exactOptional(),
  deliveryType: z
    .enum(['Stream', 'Progressive', 'Download'])
    .meta({ description: 'The way in which the media file is delivered.' }),
  drm: z
    .string()
    .meta({ description: "The type of drm used to encrypt the media. 'None' if unencrypted." }),
  format: z.string().meta({ description: 'The format the media was encoded in.' }),
  height: z.int32().meta({ description: 'The height of the video media.' }),
  language: z.string().meta({ description: "The language code for the media, e.g. 'en'." }),
  name: z.string().meta({ description: 'The name of the media file.' }),
  resolution: z
    .enum(['SD', 'HD-720', 'HD-1080', 'HD-4K', 'External', 'Unknown'])
    .meta({ description: 'The resolution of the video media.' }),
  url: z.url().meta({ description: 'The url to access the media file.' }),
  width: z.int32().meta({ description: 'The width of the video media.' }),
})

export type ItemClipFile = z.infer<typeof ItemClipFileSchema>

export const ItemClipFilesSchema = z.object({
  clips: z.array(ItemClipFileSchema).meta({ description: 'Array of item clip file.' }),
  id: z.string().meta({ description: 'Unique identifier for an Item' }),
})

export type ItemClipFiles = z.infer<typeof ItemClipFilesSchema>

export const ItemClipFilesListSchema = z
  .strictObject({ items: z.array(ItemClipFilesSchema).meta({ description: 'A list of items' }) })
  .meta({ description: 'A list of items with its clip files.' })

export type ItemClipFilesList = z.infer<typeof ItemClipFilesListSchema>

export const ItemCustomMetadataSchema = z
  .object({
    name: z.string().meta({ description: 'The name of the custom metadata.' }),
    value: z.string().meta({ description: 'The value of the custom metadata.' }),
  })
  .meta({ description: 'Custom metadata associated with an item.' })

export type ItemCustomMetadata = z.infer<typeof ItemCustomMetadataSchema>

type ItemDetailType = z.infer<typeof ItemSummarySchema> & {
  copyright?: string
  credits?: z.infer<typeof CreditSchema>[]
  customMetadata?: z.infer<typeof ItemCustomMetadataSchema>[]
  description?: string
  distributor?: string
  episodes?: z.infer<typeof ItemListSchema>
  eventDate?: string
  genrePaths?: string[]
  location?: string
  season?: ItemDetailType
  seasons?: z.infer<typeof ItemListSchema>
  show?: ItemDetailType
  totalUserRatings?: number
  trailers?: z.infer<typeof ItemSummarySchema>[]
  venue?: string
}

export const ItemDetailSchema: z.ZodType<ItemDetailType> = z.intersection(
  ItemSummarySchema,
  z.object({
    copyright: z
      .string()
      .meta({ description: 'Copyright information about this item' })
      .exactOptional(),
    credits: z
      .array(CreditSchema)
      .meta({ description: 'A list of credits associated with this item.' })
      .exactOptional(),
    customMetadata: z
      .array(ItemCustomMetadataSchema)
      .meta({
        description:
          'An ordered list of custom name-value-pair item metadata.\n\nUsually displayed on an item detail page.\n',
      })
      .exactOptional(),
    description: z.string().meta({ description: 'The description of this item.' }).exactOptional(),
    distributor: z.string().meta({ description: 'The distributor of this item.' }).exactOptional(),
    episodes: ItemListSchema.exactOptional(),
    eventDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The optional date of an event.\nSpecific to a Program item type.\n' })
      .exactOptional(),
    genrePaths: z
      .array(z.string())
      .meta({
        description:
          'An array of genre paths mapping to the values within the `genres` array from ItemSummary.\n',
      })
      .exactOptional(),
    location: z
      .string()
      .meta({
        description:
          'The optional location (e.g. city) of an event.\nSpecific to a Program item type.\n',
      })
      .exactOptional(),
    season: z.lazy(() => ItemDetailSchema).exactOptional(),
    seasons: ItemListSchema.exactOptional(),
    show: z.lazy(() => ItemDetailSchema).exactOptional(),
    totalUserRatings: z
      .int32()
      .min(0)
      .meta({ description: 'The total number of users who have rated this item.' })
      .exactOptional(),
    trailers: z
      .array(ItemSummarySchema)
      .meta({ description: 'A list of trailers associated with this item.' })
      .exactOptional(),
    venue: z
      .string()
      .meta({ description: 'The optional venue of an event.\nSpecific to a Program item type.\n' })
      .exactOptional(),
  }),
)

export type ItemDetail = z.infer<typeof ItemDetailSchema>

export const ItemDownloadableSchema = z.object({
  downloadable: z.boolean().meta({ description: 'is the item downloadable?' }),
  id: z.string().meta({ description: 'Unique identifier for an Item' }),
})

export type ItemDownloadable = z.infer<typeof ItemDownloadableSchema>

export const ItemDownloadableListSchema = z
  .strictObject({ items: z.array(ItemDownloadableSchema).meta({ description: 'A list of items' }) })
  .meta({ description: 'A list of items downloadable data.' })

export type ItemDownloadableList = z.infer<typeof ItemDownloadableListSchema>

export const ItemDownloadableRequestSchema = z
  .strictObject({ ids: z.string().meta({ description: 'Comma-separated list of AXIS item ids.' }) })
  .meta({ examples: [{ ids: '1234,2345,3456' }] })

export type ItemDownloadableRequest = z.infer<typeof ItemDownloadableRequestSchema>

export const ItemPurchaseSchema = z.strictObject({
  id: z.string().meta({ description: 'The identifier of the purchased item.' }),
  ownership: z
    .enum(['Subscription', 'Free', 'Rent', 'Own', 'None'])
    .meta({ description: 'The ownership of the purchased item.' }),
  resolution: z
    .enum(['SD', 'HD-720', 'HD-1080', 'HD-4K', 'External', 'Unknown'])
    .meta({ description: 'The resolution of the purchased item.' }),
  title: z.string().meta({ description: 'The title of the purchased item.' }),
  type: z
    .enum([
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
    .meta({ description: 'The type of item purchased.' }),
})

export type ItemPurchase = z.infer<typeof ItemPurchaseSchema>

export const ItemScheduleSchema = z.looseObject({
  blackout: z
    .boolean()
    .meta({
      description: 'True if this schedule represents time when the channel is completely off air.',
    })
    .exactOptional(),
  channelId: z
    .string()
    .meta({ description: 'The id of the channel item this schedule belongs to.' }),
  endDate: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The date and time this schedule ends.' }),
  featured: z
    .boolean()
    .meta({ description: 'True if this is a featured item schedule.' })
    .exactOptional(),
  id: z.string(),
  live: z.boolean().meta({ description: 'True if this is a live event.' }).exactOptional(),
  repeat: z
    .boolean()
    .meta({ description: 'True if this has been aired previously on the same channel.' })
    .exactOptional(),
  startDate: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The date and time this schedule starts.' }),
})

export type ItemSchedule = z.infer<typeof ItemScheduleSchema>

export const ItemScheduleListSchema = z.strictObject({
  channelId: z.string().meta({ description: 'The id of the channel the schedules belong to.' }),
  endDate: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The date and time this list of schedules ends.' }),
  schedules: z.array(ItemScheduleSchema).meta({ description: 'The list of item schedules.' }),
  startDate: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The date and time this list of schedules starts.' }),
})

export type ItemScheduleList = z.infer<typeof ItemScheduleListSchema>

export const ItvAssignBtTokenRequestSchema = z.strictObject({
  profileToken: z.string().meta({ description: 'The ITV profile token' }),
  token: z.string().meta({ description: 'The validated userToken.' }),
})

export type ItvAssignBtTokenRequest = z.infer<typeof ItvAssignBtTokenRequestSchema>

export const ItvAssignMsisdnRequestSchema = z.strictObject({
  eeProductId: z.string().meta({ description: 'Product id from /ee/offers' }),
  msisdn: z.string().meta({ description: 'The validated msisdn.' }),
  profileToken: z.string().meta({ description: 'The ITV profile token' }),
  trackingHeader: z.string().meta({ description: 'trackingHeader' }),
})

export type ItvAssignMsisdnRequest = z.infer<typeof ItvAssignMsisdnRequestSchema>

export const ItvBillingHistoryRecordSchema = z.strictObject({
  card: z.object({}).meta({ description: 'The card info.' }),
  charge: z.object({}).meta({ description: 'The amount charged.' }),
  invoice: z.object({}).meta({ description: 'The object with invoice details.' }),
  subscription: z.object({}).meta({ description: 'The object with subscription payment details.' }),
})

export type ItvBillingHistoryRecord = z.infer<typeof ItvBillingHistoryRecordSchema>

export const ItvBillingHistorySchema = z.strictObject({
  payment_history: z
    .array(ItvBillingHistoryRecordSchema)
    .meta({ description: 'The array of objects with subscription payment details.' }),
})

export type ItvBillingHistory = z.infer<typeof ItvBillingHistorySchema>

export const ItvBillingHistoryRequestSchema = z.strictObject({
  profileToken: z.string().meta({ description: 'The ITV profile token.' }),
})

export type ItvBillingHistoryRequest = z.infer<typeof ItvBillingHistoryRequestSchema>

export const ItvCancelSubscriptionRequestSchema = z.strictObject({
  profileToken: z.string().meta({ description: 'The ITV profile token.' }),
})

export type ItvCancelSubscriptionRequest = z.infer<typeof ItvCancelSubscriptionRequestSchema>

export const ItvCardDetailsSchema = z.strictObject({
  card_type: z.string().meta({ description: 'The payment card type (Visa/Mastercard/etc).' }),
  exp_month: z.int32().meta({ description: 'Expiry date month.' }),
  exp_year: z.int32().meta({ description: 'Expiry date year.' }),
  last4: z.string().meta({ description: 'The last 4 digit of card number.' }),
})

export type ItvCardDetails = z.infer<typeof ItvCardDetailsSchema>

export const ItvChangeCardDetailsRequestSchema = z.strictObject({
  cardToken: z.string().meta({ description: 'The credit card token.' }),
  profileToken: z.string().meta({ description: 'The ITV profile token.' }),
})

export type ItvChangeCardDetailsRequest = z.infer<typeof ItvChangeCardDetailsRequestSchema>

export const ItvChangeEmailRequestSchema = z.strictObject({
  email: z.string().meta({ description: 'New email address for account/profile.' }),
  profileToken: z.string().meta({ description: 'The ITV profile token.' }),
})

export type ItvChangeEmailRequest = z.infer<typeof ItvChangeEmailRequestSchema>

export const ItvChangeMarketingRequestSchema = z.strictObject({
  emailOptIn: z
    .boolean()
    .meta({ description: 'Updated marketing preferences for account/profile.' }),
  profileToken: z.string().meta({ description: 'The ITV profile token.' }),
})

export type ItvChangeMarketingRequest = z.infer<typeof ItvChangeMarketingRequestSchema>

export const ItvCurrentSubscriptionSchema = z.strictObject({
  cancelAtPeriodEnd: z.boolean().meta({ description: 'The cancellation period end flag.' }),
  collectionMethod: z
    .string()
    .meta({ description: 'The description of payment collection method.' }),
  created: z.int32().meta({ description: 'The creation timestamp.' }),
  currentPeriodEnd: z.int32().meta({ description: 'The end of period timestamp.' }),
  currentPeriodStart: z.int32().meta({ description: 'The start of period timestamp.' }),
  plan: z.object({}).meta({ description: 'The plan used during subsribing.' }),
  status: z.string().meta({ description: 'The status of subscription.' }),
})

export type ItvCurrentSubscription = z.infer<typeof ItvCurrentSubscriptionSchema>

export const ItvDeleteAccountRequestSchema = z.strictObject({
  profileToken: z.string().meta({ description: 'The ITV profile token.' }),
})

export type ItvDeleteAccountRequest = z.infer<typeof ItvDeleteAccountRequestSchema>

export const ItvEntitlementSchema = z
  .strictObject({
    card_type: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Start of subscription.' })
      .exactOptional(),
    expiry: z.iso.datetime({ offset: true }).meta({ description: 'Expiry of subscription.' }),
    plan: z.object({}).meta({ description: 'Purchased plan data.' }),
    source: z.string().meta({ description: 'Source platform of purchase.' }),
    subscriptionId: z.string().meta({ description: 'Id of subscription.' }),
  })
  .refine((val) => ['start'].every((key) => key in val))

export type ItvEntitlement = z.infer<typeof ItvEntitlementSchema>

export const ItvEntitlementCancelationSchema = z.strictObject({
  cancelled_at: z.iso.datetime({ offset: true }).meta({ description: 'Cancelation datetime.' }),
  itvId: z.string().meta({ description: 'Itv internal id.' }),
  source: z.string().meta({ description: 'Source platform of cancelation.' }),
  subscriptionId: z.string().meta({ description: 'Id of subscription.' }),
})

export type ItvEntitlementCancelation = z.infer<typeof ItvEntitlementCancelationSchema>

export const ItvEntitlementCurrentSchema = z.strictObject({
  source: z.string().meta({ description: 'one of “itunes”, “stripe”, “amazon”, “google”' }),
})

export type ItvEntitlementCurrent = z.infer<typeof ItvEntitlementCurrentSchema>

export const ItvEntitlementPlanSchema = z.strictObject({
  cost: z.int32().meta({ description: 'Source platform of purchase.' }),
  interval: z
    .enum(['day', 'week', 'month', 'year', 'none'])
    .meta({ description: 'The type of billing period used.' }),
  trialLength: z
    .int32()
    .meta({
      description: 'Given the `interval` this is how frequently it will run. e.g. every 2 weeks.',
    }),
  type: z.string().meta({ description: 'Type of the plan.' }),
})

export type ItvEntitlementPlan = z.infer<typeof ItvEntitlementPlanSchema>

export const ItvEntitlementsHistorySchema = z.strictObject({
  cancellations: z
    .array(ItvEntitlementCancelationSchema)
    .meta({ description: 'The results of availability checks.' }),
  entitlements: z
    .array(ItvEntitlementSchema)
    .meta({ description: 'The results of availability checks.' }),
})

export type ItvEntitlementsHistory = z.infer<typeof ItvEntitlementsHistorySchema>

export const ItvFeatureFlagSchema = z.strictObject({
  enabled: z.boolean().meta({ description: 'Is the feature enabled?' }),
  flag: z.string().meta({ description: 'Feature flag data.' }).exactOptional(),
})

export type ItvFeatureFlag = z.infer<typeof ItvFeatureFlagSchema>

export const ItvGetCardDetailsRequestSchema = z.strictObject({
  profileToken: z.string().meta({ description: 'The ITV profile token.' }),
})

export type ItvGetCardDetailsRequest = z.infer<typeof ItvGetCardDetailsRequestSchema>

export const ItvGetDiscountResponseSchema = z.strictObject({
  currency: z.string().meta({ description: 'Payment currency.' }).exactOptional(),
  description: z.string().meta({ description: 'Description' }).exactOptional(),
  headline: z.string().meta({ description: 'Headline' }).exactOptional(),
  id: z.string().meta({ description: 'The if of a discount for a user.' }),
  initialCost: z.number().meta({ description: 'The initial cost.' }).exactOptional(),
  longDescription: z.string().meta({ description: 'Long description' }).exactOptional(),
  nickname: z.string().meta({ description: 'Discount nickname.' }).exactOptional(),
  offerdurationperiod: z
    .string()
    .meta({ description: 'How long the descount will be valid for.' })
    .exactOptional(),
  shortDescription: z.string().meta({ description: 'Short description' }).exactOptional(),
})

export type ItvGetDiscountResponse = z.infer<typeof ItvGetDiscountResponseSchema>

export const ItvGooglePaySubscriptionRequestSchema = z.strictObject({
  purchaseToken: z.string().meta({ description: 'the unique identifier for this purchase' }),
  subscriptionItem: z.string().meta({ description: 'the SKU of the item from the play console' }),
})

export type ItvGooglePaySubscriptionRequest = z.infer<typeof ItvGooglePaySubscriptionRequestSchema>

export const ItvHadEntitlementSchema = z.strictObject({
  hasHadEntitlements: z
    .boolean()
    .meta({ description: 'whether the user has been previously entitlement' }),
})

export type ItvHadEntitlement = z.infer<typeof ItvHadEntitlementSchema>

export const ItvPinAuthRequestSchema = z.strictObject({
  cookieType: z
    .enum(['Session', 'Persistent'])
    .meta({
      description:
        "If you specify a cookie type then a content filter cookie will be returned\nalong with the token(s). This is only intended for web based clients which\nneed to pass the cookies to a server to render a page based on the user's\ncontent filters e.g subscription code.\n\nIf type `Session` the cookie will be session based.\nIf type `Persistent` the cookie will have a medium term lifespan.\nIf undefined no cookies will be set.\n",
    })
    .exactOptional(),
  pin: z.string().meta({ description: 'The 4-digit parental control pin.' }),
  scopes: z
    .array(z.enum(['Catalog', 'Commerce', 'Settings', 'Playback']))
    .meta({ description: 'The scope(s) of the token(s) required.' })
    .exactOptional(),
})

export type ItvPinAuthRequest = z.infer<typeof ItvPinAuthRequestSchema>

export const ItvPlanListItemSchema = z.strictObject({
  amount: z.float32().meta({ description: 'The price of a plan. If a free plan then undefined.' }),
  currency: z.string().meta({ description: 'The currency a plan is offered in.' }),
  description: z.string().meta({ description: 'The textual description.' }),
  id: z.string().meta({ description: 'The identifier of a plan.' }),
  interval: z
    .enum(['day', 'week', 'month', 'year', 'none'])
    .meta({ description: 'The type of billing period used.' }),
  intervalCount: z
    .int32()
    .meta({
      description: 'Given the `interval` this is how frequently it will run. e.g. every 2 weeks.',
    }),
  nickname: z.string().meta({ description: 'The title of a plan.' }),
  product: z.string().meta({ description: 'The product description.' }),
  savingLabel: z.string().meta({ description: 'The saving label.' }).exactOptional(),
  switchingText: z.string().meta({ description: 'The text to switch for.' }).exactOptional(),
  trialPeriodDays: z
    .int32()
    .meta({
      description:
        'How many days a trial period runs for a plan. Only valid if `hasTrialPeriod` is true.',
    })
    .exactOptional(),
})

export type ItvPlanListItem = z.infer<typeof ItvPlanListItemSchema>

export const ItvPlansSchema = z.strictObject({
  plans: z.array(ItvPlanListItemSchema).meta({ description: 'The list of available plans.' }),
})

export type ItvPlans = z.infer<typeof ItvPlansSchema>

export const ItvProfileTokenSchema = z.strictObject({
  profileToken: z.string().meta({ description: 'The ITV profile token.' }),
})

export type ItvProfileToken = z.infer<typeof ItvProfileTokenSchema>

export const ItvProfileTokenRequestSchema = z.strictObject({
  password: z.string().meta({ description: 'The password.' }),
})

export type ItvProfileTokenRequest = z.infer<typeof ItvProfileTokenRequestSchema>

export const ItvPurchaseSchema = z.strictObject({
  customerId: z
    .string()
    .meta({ description: 'The identifier of user in payment system.' })
    .exactOptional(),
  planId: z.string().meta({ description: 'The identifier of subscription plan.' }),
  subscriptionId: z
    .string()
    .meta({ description: 'The identifier of subscription in payment system.' })
    .exactOptional(),
})

export type ItvPurchase = z.infer<typeof ItvPurchaseSchema>

export const ItvPurchaseRequestSchema = z.strictObject({
  cardToken: z.string().meta({ description: 'The credit card token.' }),
  planId: z.string().meta({ description: 'The identifier of the plan to purchase.' }),
  profileToken: z.string().meta({ description: 'The ITV profile token.' }),
  voucher: z.string().meta({ description: 'A coupon/voucher for a discount.' }).exactOptional(),
})

export type ItvPurchaseRequest = z.infer<typeof ItvPurchaseRequestSchema>

export const ItvPurchaseStrongRequestSchema = z.strictObject({
  paymentMethodFromToken: z
    .string()
    .meta({ description: 'A paymentMethodFromToken.' })
    .exactOptional(),
  paymentMethodId: z
    .string()
    .meta({ description: 'A paymentMethodId from Stripe.' })
    .exactOptional(),
  planId: z.string().meta({ description: 'The identifier of the plan to purchase.' }),
  profileToken: z.string().meta({ description: 'The ITV profile token.' }),
  voucher: z.string().meta({ description: 'A coupon/voucher for a discount.' }).exactOptional(),
})

export type ItvPurchaseStrongRequest = z.infer<typeof ItvPurchaseStrongRequestSchema>

export const ItvPurchaseStrongResponseSchema = z.strictObject({
  clientSecret: z.string().meta({ description: 'clientSecret.' }).exactOptional(),
  customerId: z
    .string()
    .meta({ description: 'The identifier of user in payment system.' })
    .exactOptional(),
  intentId: z.string().meta({ description: 'IntentId.' }).exactOptional(),
  intentType: z.string().meta({ description: 'intentType.' }).exactOptional(),
  planId: z.string().meta({ description: 'The identifier of subscription plan.' }).exactOptional(),
  status: z.string().meta({ description: 'Status.' }).exactOptional(),
  subscriptionId: z
    .string()
    .meta({ description: 'The identifier of subscription in payment system.' })
    .exactOptional(),
})

export type ItvPurchaseStrongResponse = z.infer<typeof ItvPurchaseStrongResponseSchema>

export const ItvPurchaseWithOfferRequestSchema = z.strictObject({
  couponId: z
    .string()
    .meta({
      description:
        'A coupon/voucher for a discount. Can be retrieved from GET itv/voucher/{platform} endpoint',
    }),
  paymentMethodFromToken: z
    .string()
    .meta({ description: 'A paymentMethodFromToken.' })
    .exactOptional(),
  paymentMethodId: z
    .string()
    .meta({ description: 'A paymentMethodId from Stripe.' })
    .exactOptional(),
  planId: z.string().meta({ description: 'The identifier of the plan to purchase.' }),
  profileToken: z.string().meta({ description: 'The ITV profile token.' }),
})

export type ItvPurchaseWithOfferRequest = z.infer<typeof ItvPurchaseWithOfferRequestSchema>

export const ItvPurchaseWithOfferResponseSchema = z.strictObject({
  clientSecret: z.string().meta({ description: 'clientSecret.' }).exactOptional(),
  customerId: z
    .string()
    .meta({ description: 'The identifier of user in payment system.' })
    .exactOptional(),
  intentId: z.string().meta({ description: 'IntentId.' }).exactOptional(),
  intentType: z.string().meta({ description: 'intentType.' }).exactOptional(),
  paymentMethodId: z.string().meta({ description: 'Payment Method ID' }).exactOptional(),
  status: z.string().meta({ description: 'Status.' }).exactOptional(),
  subscriptionId: z
    .string()
    .meta({ description: 'The identifier of subscription in payment system.' })
    .exactOptional(),
})

export type ItvPurchaseWithOfferResponse = z.infer<typeof ItvPurchaseWithOfferResponseSchema>

export const ItvRokuTransactionRequestSchema = z.strictObject({
  profileToken: z.string().meta({ description: 'The ITV profile token.' }),
})

export type ItvRokuTransactionRequest = z.infer<typeof ItvRokuTransactionRequestSchema>

export const ItvSubscriptionFullPriceRenewalSchema = z.strictObject({
  fullPriceRenewal: z.boolean().meta({ description: 'full price renewal state.' }),
  reason: z.string().meta({ description: 'reason of full price renewal state.' }),
})

export type ItvSubscriptionFullPriceRenewal = z.infer<typeof ItvSubscriptionFullPriceRenewalSchema>

export const ItvSubscriptionStateSchema = z.strictObject({
  effective_entitlements: z
    .array(ItvEntitlementSchema)
    .meta({ description: 'The array of entitlement objects.' }),
  failed_availability_checks: z
    .array(z.string())
    .meta({ description: 'The results of availability checks.' }),
  purchased: z.array(z.string()).meta({ description: 'The array of entitlement names.' }),
  source: z.string().meta({ description: 'The payment provider (stripe/itunes)' }),
})

export type ItvSubscriptionState = z.infer<typeof ItvSubscriptionStateSchema>

export const ItvSubscriptionStatusResponseSchema = z.strictObject({
  is_active: z
    .boolean()
    .meta({ description: 'Defines whether last payment intent was successful or not.' }),
})

export type ItvSubscriptionStatusResponse = z.infer<typeof ItvSubscriptionStatusResponseSchema>

export const ItvUpdateIntentStrongRequestSchema = z.strictObject({
  paymentMethodFromToken: z
    .string()
    .meta({ description: 'A paymentMethodFromToken.' })
    .exactOptional(),
  paymentMethodId: z
    .string()
    .meta({ description: 'The paymentMethodId from Stripe.' })
    .exactOptional(),
  profileToken: z.string().meta({ description: 'The ITV profile token.' }),
})

export type ItvUpdateIntentStrongRequest = z.infer<typeof ItvUpdateIntentStrongRequestSchema>

export const ItvUpdateIntentStrongResponseSchema = z.strictObject({
  clientSecret: z.string().meta({ description: 'ClientSecret.' }).exactOptional(),
  intentId: z.string().meta({ description: 'IntentId.' }).exactOptional(),
  intentType: z.string().meta({ description: 'IntentType.' }).exactOptional(),
  status: z.string().meta({ description: 'Status.' }).exactOptional(),
})

export type ItvUpdateIntentStrongResponse = z.infer<typeof ItvUpdateIntentStrongResponseSchema>

export const ItvUpdatePaymentStrongRequestSchema = z.strictObject({
  paymentMethodFromToken: z
    .string()
    .meta({ description: 'A paymentMethodFromToken.' })
    .exactOptional(),
  paymentMethodId: z
    .string()
    .meta({ description: 'The paymentMethodId from Stripe.' })
    .exactOptional(),
  profileToken: z.string().meta({ description: 'The ITV profile token.' }),
})

export type ItvUpdatePaymentStrongRequest = z.infer<typeof ItvUpdatePaymentStrongRequestSchema>

export const ItvUpdateProfileRequestSchema = z.strictObject({
  dateOfBirth: z.string().meta({ description: 'The date of birth.' }).exactOptional(),
  email: z.string().meta({ description: 'The email address.' }).exactOptional(),
  firstName: z.string().meta({ description: 'Last name.' }).exactOptional(),
  lastName: z.string().meta({ description: 'First name.' }).exactOptional(),
  postcode: z.string().meta({ description: 'The postal code.' }).exactOptional(),
  profileToken: z.string().meta({ description: 'The ITV profile token.' }),
  title: z.string().meta({ description: 'The title.' }).exactOptional(),
})

export type ItvUpdateProfileRequest = z.infer<typeof ItvUpdateProfileRequestSchema>

export const ItvUpgradePlanRequestSchema = z.strictObject({
  planId: z.string().meta({ description: 'The identifier of the plan to purchase.' }),
})

export type ItvUpgradePlanRequest = z.infer<typeof ItvUpgradePlanRequestSchema>

export const ItvVoucherDisplaySchema = z
  .looseObject({
    currency: z.string().meta({ description: 'Currency.' }).exactOptional(),
    discountPrice: z.string().meta({ description: 'Discount price.' }).exactOptional(),
    duration: z.string().meta({ description: 'Duration.' }).exactOptional(),
    durationInMonths: z.number().meta({ description: 'Duration in months.' }).exactOptional(),
    headlineLabel: z.string().meta({ description: 'Headline label.' }).exactOptional(),
    initialCost: z.float32().meta({ description: 'InitialCost.' }).exactOptional(),
    longDescription: z.string().meta({ description: 'Long description.' }).exactOptional(),
    percentOff: z.float32().meta({ description: 'Percent off.' }).exactOptional(),
    savingLabel: z.string().meta({ description: 'SavingLabel.' }).exactOptional(),
    shortDescription: z.string().meta({ description: 'Short description.' }).exactOptional(),
  })
  .refine((val) => ['type'].every((key) => key in val))

export type ItvVoucherDisplay = z.infer<typeof ItvVoucherDisplaySchema>

export const ItvVoucherLinksHrefSchema = z.looseObject({
  href: z.string().meta({ description: 'The voucher link.' }),
})

export type ItvVoucherLinksHref = z.infer<typeof ItvVoucherLinksHrefSchema>

export const ItvVoucherLinksSchema = z.looseObject({
  redeem: ItvVoucherLinksHrefSchema,
  self: ItvVoucherLinksHrefSchema,
})

export type ItvVoucherLinks = z.infer<typeof ItvVoucherLinksSchema>

export const ItvVoucherSchema = z.strictObject({
  display: ItvVoucherDisplaySchema,
  id: z.string().meta({ description: 'The coupon/voucher.' }),
  links: ItvVoucherLinksSchema,
  offerType: z.enum(['stripe', 'talon one']).meta({ description: 'The voucher offer type.' }),
})

export type ItvVoucher = z.infer<typeof ItvVoucherSchema>

export const ItvVoucherRequestSchema = z.strictObject({
  voucher: z.string().meta({ description: 'The voucher.' }),
})

export type ItvVoucherRequest = z.infer<typeof ItvVoucherRequestSchema>

export const MediaFileSchema = z.strictObject({
  channels: z.int32().meta({ description: 'The number of audio channels.' }).exactOptional(),
  deliveryType: z
    .enum(['Stream', 'Progressive', 'Download'])
    .meta({ description: 'The way in which the media file is delivered.' }),
  drm: z
    .string()
    .meta({ description: "The type of drm used to encrypt the media. 'None' if unencrypted." }),
  format: z.string().meta({ description: 'The format the media was encoded in.' }),
  height: z.int32().meta({ description: 'The height of the video media.' }),
  language: z.string().meta({ description: "The language code for the media, e.g. 'en'." }),
  name: z.string().meta({ description: 'The name of the media file.' }),
  resolution: z
    .enum(['SD', 'HD-720', 'HD-1080', 'HD-4K', 'External', 'Unknown'])
    .meta({ description: 'The resolution of the video media.' }),
  url: z.url().meta({ description: 'The url to access the media file.' }),
  width: z.int32().meta({ description: 'The width of the video media.' }),
})

export type MediaFile = z.infer<typeof MediaFileSchema>

export const NextPlaybackItemSchema = z.strictObject({
  firstWatchedDate: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'Time when the item corresponding to the itemId passed in by the client was\nfirst watched by the user. Will be `undefined` if the user has never\nwatched the item.\n\nIt can be used to identify the scenario where the user has never watched a\nshow and we are suggesting they watch the first episode (i.e. it is\nmissing in this scenario)\n\n**This will only be populated when a `showId` is passed in**\n',
    })
    .exactOptional(),
  lastWatchedDate: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'Time when the item corresponding to the itemId passed in by the client was\nlast watched by the user. Will be `undefined` if the user has never\nwatched the item.\n\nIt can be used to identify the scenario where the user has never watched a\nshow and we are suggesting they watch the first episode (i.e. it is\nmissing in this scenario)\n\n**This will only be populated when a `showId` is passed in**\n',
    })
    .exactOptional(),
  next: ItemDetailSchema.exactOptional(),
  sourceItemId: z
    .string()
    .meta({ description: 'The id of the item used to determine the next item to play.' }),
  suggestionType: z
    .enum(['StartWatching', 'ContinueWatching', 'RestartWatching', 'Sequential', 'None'])
    .meta({
      description:
        'Field indicating the type or reason behind the suggestion.\n\nId Type   | Show Watched Status| Value            | Description\n----------|--------------------|------------------|---------------------------------\nshowId    | Unwatched          | StartWatching    |\nshowId    | Completely watched | RestartWatching  |\nshowId    | Partly watched     | ContinueWatching | Suggested episode partly watched\nshowId    | Partly watched     | Sequential       | Suggested episode unwatched\nepisodeId | Any                | Sequential       | Next episode in show\n',
    })
    .exactOptional(),
})

export type NextPlaybackItem = z.infer<typeof NextPlaybackItemSchema>

export const PageEntrySchema = z
  .strictObject({
    customFields: z
      .any()
      .meta({ description: 'A map of custom fields defined by a curator for a page entry.' })
      .exactOptional(),
    id: z.string().meta({ description: 'The unique identifier for a page entry.' }),
    images: z
      .record(z.string(), z.url())
      .meta({
        description:
          'The images for the page entry if any.\n\nFor example the images of an `ImageEntry`.\n',
      })
      .exactOptional(),
    item: ItemSummarySchema.exactOptional(),
    list: ItemListSchema.exactOptional(),
    people: z
      .array(PersonSchema)
      .meta({
        description: "If 'type' is 'PeopleEntry' then this is the array of people to present.",
      })
      .exactOptional(),
    template: z
      .string()
      .meta({ description: 'Template type used to present the content of the PageEntry.' }),
    text: z
      .string()
      .meta({ description: "If 'type' is 'TextEntry' then this is the text to be represented." })
      .exactOptional(),
    title: z.string().meta({ description: 'The name of the Page Entry.' }),
    type: z
      .enum([
        'ItemEntry',
        'ItemDetailEntry',
        'ListEntry',
        'ListDetailEntry',
        'UserEntry',
        'TextEntry',
        'ImageEntry',
        'CustomEntry',
        'PeopleEntry',
      ])
      .meta({
        description:
          'The type of PageEntry. Used to help identify what type of content will be presented.',
      }),
  })
  .meta({
    description:
      'Represents an entry of a Page.\nDefines what specific piece of content should be presented e.g. an Item or ItemList.\nAlso defines what visual template should be used to render that content.\n',
  })

export type PageEntry = z.infer<typeof PageEntrySchema>

export const PageMetadataSchema = z
  .strictObject({
    description: z.string().exactOptional(),
    keywords: z.array(z.string()).exactOptional(),
    segments: z.array(z.string()).exactOptional(),
  })
  .meta({ description: 'Metadata associated with a page. Primarily intended for SEO usage.' })

export type PageMetadata = z.infer<typeof PageMetadataSchema>

export const PageSchema = z.intersection(
  PageSummarySchema,
  z.object({
    customFields: z
      .any()
      .meta({ description: 'A map of custom fields defined by a curator for a page.' })
      .exactOptional(),
    entries: z.array(PageEntrySchema).meta({ description: 'Entries of a page' }),
    item: ItemDetailSchema.exactOptional(),
    list: ItemListSchema.exactOptional(),
    metadata: PageMetadataSchema.exactOptional(),
    themes: z.array(ThemeSchema).exactOptional(),
  }),
)

export type Page = z.infer<typeof PageSchema>

export const PasswordResetEmailRequestSchema = z.strictObject({
  email: z
    .string()
    .meta({
      description: 'The email address of the primary account profile to reset the password for.',
    }),
})

export type PasswordResetEmailRequest = z.infer<typeof PasswordResetEmailRequestSchema>

export const PasswordResetRequestSchema = z.strictObject({
  password: z.string().meta({ description: 'The new password for the account.' }),
  resetToken: z.string().meta({ description: 'The ITV reset token.' }),
})

export type PasswordResetRequest = z.infer<typeof PasswordResetRequestSchema>

export const PaymentMethodSchema = z.strictObject({
  balance: z
    .float32()
    .meta({ description: 'The balance of the wallet if the payment method is a wallet.' })
    .exactOptional(),
  brand: z
    .enum(['Visa', 'MasterCard', 'AmericanExpress', 'Other'])
    .meta({ description: 'The brand of the card if the payment method is a card.' })
    .exactOptional(),
  currency: z
    .string()
    .meta({ description: 'The currency code of the wallet if the payment method is a wallet.' })
    .exactOptional(),
  description: z
    .string()
    .meta({
      description:
        'A short description of a payment method.\n\nIf the payment method is of type `Wallet` this will be "My Wallet"\n\nFor `Card` type payment methods the format of this description may differ\ndepending on the payment gateway in use. In the case of Stripe, this will\nbe in the format "Visa (**** 4242, exp 08/19)"\n',
    }),
  expiryMonth: z
    .number()
    .meta({ description: 'The expiry month of the card if the payment method is a card.' })
    .exactOptional(),
  expiryYear: z
    .number()
    .meta({ description: 'The expiry year of the card if the payment method is a card.' })
    .exactOptional(),
  id: z.string().meta({ description: 'The unique identifier of a payment method.' }),
  lastDigits: z
    .number()
    .meta({
      description:
        'The last digits of the card if the payment method is a card.\nDepending on the payment gateway in use this value may be undefined.\n',
    })
    .exactOptional(),
  type: z.enum(['Card', 'Wallet']).meta({ description: 'The type of payment method.' }),
})

export type PaymentMethod = z.infer<typeof PaymentMethodSchema>

export const PlanPurchaseSchema = z.strictObject({
  id: z.string().meta({ description: 'The identifier of the purchased plan.' }).exactOptional(),
  price: z.float32().meta({ description: 'The price of the purchased plan.' }).exactOptional(),
  subscriptionId: z
    .string()
    .meta({ description: 'The identifier of the subscription membership to the plan.' })
    .exactOptional(),
  title: z.string().meta({ description: 'The title of the purchased plan.' }),
  type: z.enum(['Free', 'Subscription']).meta({ description: 'The type of plan purchased.' }),
})

export type PlanPurchase = z.infer<typeof PlanPurchaseSchema>

export const ProfileCreationRequestSchema = z.strictObject({
  languageCode: z
    .string()
    .meta({
      description:
        'The code of the preferred language for the profile.\nMust be a valid ISO language code e.g. "en-US" and must match the code of\none of the languages specified in the app config.\nSee https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes\n',
    })
    .exactOptional(),
  name: z.string().min(1).meta({ description: 'The unique name of the profile.' }),
  pinEnabled: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Whether an account pin is required to enter the profile.\n\nIf no account pin is defined this has no impact.\n',
    })
    .exactOptional(),
  purchaseEnabled: z
    .boolean()
    .default(true)
    .meta({
      description: 'Whether the profile can make purchases with the account payment options.',
    })
    .exactOptional(),
  segments: z
    .array(z.string())
    .meta({ description: 'The segments a profile should be placed under' })
    .exactOptional(),
})

export type ProfileCreationRequest = z.infer<typeof ProfileCreationRequestSchema>

export const WatchedSchema = z.strictObject({
  firstWatchedDate: z.iso.datetime({ offset: true }),
  isFullyWatched: z
    .boolean()
    .default(false)
    .meta({ description: 'True - if the item is fully watched, False - otherwise.' })
    .exactOptional(),
  itemId: z.string().meta({ description: 'The id of the item watched.' }).exactOptional(),
  lastWatchedDate: z.iso.datetime({ offset: true }),
  position: z.int32().meta({ description: 'The last playhead position watched for the item.' }),
})

export type Watched = z.infer<typeof WatchedSchema>

export const ProfileDetailSchema = z.intersection(
  ProfileSummarySchema,
  z.object({
    bookmarked: z
      .record(z.string(), z.iso.datetime({ offset: true }))
      .meta({ description: 'A map of bookmarked itemIds => created date' }),
    rated: z
      .record(z.string(), z.int32())
      .meta({ description: 'A map of rated itemIds => rating out of 10' }),
    watched: z
      .record(z.string(), WatchedSchema)
      .meta({ description: 'A map of watched itemIds => last watched position' }),
  }),
)

export type ProfileDetail = z.infer<typeof ProfileDetailSchema>

export const ProfileTokenRequestSchema = z.strictObject({
  cookieType: z
    .enum(['Session', 'Persistent'])
    .meta({
      description:
        "If you specify a cookie type then a content filter cookie will be returned\nalong with the token(s). This is only intended for web based clients which\nneed to pass the cookies to a server to render a page based on the user's\ncontent filters e.g subscription code.\n\nIf type `Session` the cookie will be session based.\nIf type `Persistent` the cookie will have a medium term lifespan.\nIf undefined no cookies will be set.\n",
    })
    .exactOptional(),
  pin: z
    .string()
    .meta({ description: 'The pin associated with this profile, if any.' })
    .exactOptional(),
  profileId: z
    .string()
    .meta({ description: 'The id of the profile the token should grant access rights to.' }),
  scopes: z
    .array(z.enum(['Catalog', 'Commerce', 'Settings']))
    .meta({ description: 'The scope(s) of the token(s) required.' }),
})

export type ProfileTokenRequest = z.infer<typeof ProfileTokenRequestSchema>

export const ProfileUpdateRequestSchema = z.strictObject({
  heroAutoplay: z
    .boolean()
    .meta({ description: 'Sets the Hero row clip auto playback enabled' })
    .exactOptional(),
  heroWithAudio: z
    .boolean()
    .meta({ description: 'Sets the Hero row clip auto playback audio enabled' })
    .exactOptional(),
  languageCode: z
    .string()
    .meta({
      description:
        'The code of the preferred language for the profile.\nMust be a valid ISO language code e.g. "en-US" and must match the code of\none of the languages specified in the app config.\nSee https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes\n',
    })
    .exactOptional(),
  name: z.string().min(1).meta({ description: 'The unique name of the profile.' }).exactOptional(),
  pinEnabled: z
    .boolean()
    .meta({
      description:
        'Whether an account pin is required to enter the profile.\n\nIf no account pin is defined this has no impact.\n',
    })
    .exactOptional(),
  purchaseEnabled: z
    .boolean()
    .meta({
      description: 'Whether the profile can make purchases with the account payment options.',
    })
    .exactOptional(),
  segments: z
    .array(z.string())
    .meta({ description: 'The segments a profile should be placed under' })
    .exactOptional(),
})

export type ProfileUpdateRequest = z.infer<typeof ProfileUpdateRequestSchema>

export const PurchaseSchema = z.strictObject({
  authorizationDate: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The date the purchase was authorized.' })
    .exactOptional(),
  creationDate: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The date the purchase was created.' }),
  currency: z.string().meta({ description: 'The currency code used to make the purchase.' }),
  id: z.string().meta({ description: 'The identifier of the purchase.' }),
  item: ItemPurchaseSchema.exactOptional(),
  paymentMethodId: z
    .string()
    .meta({ description: 'The identifier of the payment method used to make the purchase.' })
    .exactOptional(),
  plan: PlanPurchaseSchema.exactOptional(),
  total: z.float32().meta({ description: 'The total cost of the purchase.' }),
})

export type Purchase = z.infer<typeof PurchaseSchema>

export const PurchaseRequestSchema = z.strictObject({
  itemId: z
    .string()
    .meta({
      description:
        'The identifier of the item to purchase.\nBoth `itemId` and `offerId` are required for item purchases.\n',
    })
    .exactOptional(),
  offerId: z
    .string()
    .meta({
      description:
        'The identifier of the item offer to purchase.\nBoth `itemId` and `offerId` are required for item purchases.\n',
    })
    .exactOptional(),
  paymentMethodId: z
    .string()
    .meta({
      description:
        'The identifier of the payment method to use.\nIf omitted, or if purchasing a plan, the default payment method will be used.\n',
    })
    .exactOptional(),
  planId: z
    .string()
    .meta({ description: 'The identifier of the plan to purchase.' })
    .exactOptional(),
})

export type PurchaseRequest = z.infer<typeof PurchaseRequestSchema>

export const RegistrationRequestSchema = z.strictObject({
  email: z.string(),
  firstName: z.string().exactOptional(),
  languageCode: z
    .string()
    .meta({
      description:
        'The code of the preferred language for the primary profile.\nMust be a valid ISO language code e.g. "en-US" and must match the code of\none of the languages specified in the app config.\nSee https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes\n',
    })
    .exactOptional(),
  lastName: z.string().exactOptional(),
  marketing: z
    .boolean()
    .default(true)
    .meta({ description: 'Whether to receive marketing material or not. Default to true.' })
    .exactOptional(),
  password: z.string(),
  pin: z.string().meta({ description: 'The primary account pin.' }).exactOptional(),
  segments: z
    .array(z.string())
    .meta({ description: 'The segments to apply to the primary profile.' })
    .exactOptional(),
})

export type RegistrationRequest = z.infer<typeof RegistrationRequestSchema>

export const RokuPlanListItemSchema = z.strictObject({
  amount: z.float32().meta({ description: 'The price of a plan. If a free plan then undefined.' }),
  currency: z.string().meta({ description: 'The currency a plan is offered in.' }),
  description: z.string().meta({ description: 'The textual description.' }),
  interval: z
    .enum(['day', 'week', 'month', 'year', 'none'])
    .meta({ description: 'The type of billing period used.' }),
  intervalCount: z
    .int32()
    .meta({
      description: 'Given the `interval` this is how frequently it will run. e.g. every 2 weeks.',
    }),
  nickname: z.string().meta({ description: 'The title of a plan.' }),
  product: z.string().meta({ description: 'The product of a plan.' }),
  productCode: z.string().meta({ description: 'The identifier of a plan.' }),
  savingLabel: z.string().meta({ description: 'NA.' }),
  trialPeriodDays: z
    .int32()
    .meta({
      description:
        'How many days a trial period runs for a plan. Only valid if `hasTrialPeriod` is true.',
    }),
})

export type RokuPlanListItem = z.infer<typeof RokuPlanListItemSchema>

export const RokuPlansSchema = z.strictObject({
  plans: z.array(RokuPlanListItemSchema).meta({ description: 'The list of available plans.' }),
  termsAndConditions: z
    .string()
    .meta({ description: 'Details of terms and conditions of the plan.' }),
})

export type RokuPlans = z.infer<typeof RokuPlansSchema>

export const SamsungPreviewSectionTileSchema = z.strictObject({
  action_data: z
    .string()
    .meta({ description: 'Data to send to the application when the tile is clicked' }),
  display_from: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Time to begin showing the tile' })
    .exactOptional(),
  display_until: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Time to stop showing the tile' })
    .exactOptional(),
  image_ratio: z
    .string()
    .meta({
      description:
        'Thumbnail image aspect ratio\n  "16:9"\n  "4:3"\n  "1:1" (default)\n  "2:3"\n  The thumbnail height is fixed at 250 px on presentation.\n',
    }),
  image_url: z.url().meta({ description: 'Thumbnail image URL' }),
  is_playable: z
    .boolean()
    .meta({ description: 'If "true", a "Play" icon is shown over the thumbnail image' }),
  position: z
    .int32()
    .meta({
      description: 'Section position. If specified, sections are shown in ascending position order',
    })
    .exactOptional(),
  subtitle: z.string().meta({ description: 'Tile subtitle' }).exactOptional(),
  title: z.string().meta({ description: 'Tile title' }).exactOptional(),
})

export type SamsungPreviewSectionTile = z.infer<typeof SamsungPreviewSectionTileSchema>

export const SamsungPreviewSectionSchema = z.strictObject({
  position: z
    .int32()
    .meta({
      description:
        'Section position. If specified, sections are shown in ascending position order.',
    })
    .exactOptional(),
  tiles: z.array(SamsungPreviewSectionTileSchema).meta({ description: 'Tiles within the section' }),
  title: z.string().meta({ description: 'Section title' }).exactOptional(),
})

export type SamsungPreviewSection = z.infer<typeof SamsungPreviewSectionSchema>

export const SamsungPreviewSchema = z.strictObject({
  expires: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'For public preview only\nIf specified, the time at which the preview content is updated.\nThe time is at most 1 week into the future. By default, the preview\ncontent is updated every 10 minutes, whenever the TV is switched on,\nor the JSON file changes.\n',
    })
    .exactOptional(),
  expires_only: z
    .boolean()
    .default(false)
    .meta({
      description:
        'For public preview only\nIf this value is "true", the preview content is updated only at\nthe time specified by the "expires" parameter.\n',
    })
    .exactOptional(),
  sections: z.array(SamsungPreviewSectionSchema).meta({ description: 'Preview sections' }),
})

export type SamsungPreview = z.infer<typeof SamsungPreviewSchema>

export const SearchResultsSchema = z.strictObject({
  items: ItemListSchema.exactOptional(),
  movies: ItemListSchema.exactOptional(),
  other: ItemListSchema.exactOptional(),
  people: z
    .array(PersonSchema)
    .meta({ description: 'The list of people relevant to the search term.' })
    .exactOptional(),
  term: z.string().meta({ description: 'The search term.' }),
  total: z.int32().min(0).meta({ description: 'The total number of results.' }),
  tv: ItemListSchema.exactOptional(),
})

export type SearchResults = z.infer<typeof SearchResultsSchema>

export const ServiceErrorSchema = z.strictObject({
  code: z
    .int32()
    .meta({
      description:
        'An optional code classifying the error. Should be taken in the context of the http status code.',
    })
    .exactOptional(),
  message: z.string().meta({ description: 'A description of the error.' }),
})

export type ServiceError = z.infer<typeof ServiceErrorSchema>

export const SingleSignOnRequestSchema = z.strictObject({
  cookieType: z
    .enum(['Session', 'Persistent'])
    .meta({
      description:
        "If you specify a cookie type then a content filter cookie will be returned\nalong with the token(s). This is only intended for web based clients which\nneed to pass the cookies to a server to render a page based on the user's\ncontent filters e.g subscription code.\n\nIf type `Session` the cookie will be session based.\nIf type `Persistent` the cookie will have a medium term lifespan.\nIf undefined no cookies will be set.\n",
    })
    .exactOptional(),
  linkAccounts: z
    .boolean()
    .meta({
      description:
        'When a user attempts to sign in using single-sign-on, we may find an account created\npreviously through the manual sign up flow with the same email. If this is the\ncase then an option to link the two accounts can be made available.\n\nIf this flag is set to true then accounts will be linked automatically.\n\nIf this flag is not set or set to false and an existing account is found \nthen an http 401 with subcode `6001` will be returned. Client apps can then present the\noption to link the accounts. If the user decides to accept, then the same call\ncan be repeated with this flag set to true.\n',
    })
    .exactOptional(),
  provider: z.literal('Facebook').meta({ description: 'The third party single-sign-on provider.' }),
  scopes: z
    .array(z.enum(['Catalog', 'Commerce', 'Settings', 'Playback']))
    .meta({
      description:
        'The scope(s) of the tokens required.\nFor each scope listed an Account and Profile token of that scope will be returned.\n',
    })
    .exactOptional(),
  token: z
    .string()
    .meta({
      description:
        'A token from the third party single-sign-on provider e.g. an identity token from Facebook.',
    }),
})

export type SingleSignOnRequest = z.infer<typeof SingleSignOnRequestSchema>

export const SubscriptionDetailsSchema = z.strictObject({
  itvData_purchased: z.object({}).meta({ description: 'The ITV purchased subscription data.' }),
})

export type SubscriptionDetails = z.infer<typeof SubscriptionDetailsSchema>

export const TokenRefreshRequestSchema = z.strictObject({
  cookieType: z
    .enum(['Session', 'Persistent'])
    .meta({
      description:
        "If you specify a cookie type then a content filter cookie will be returned\nalong with the token(s). This is only intended for web based clients which\nneed to pass the cookies to a server to render a page based on the user's\ncontent filters e.g subscription code.\n\nIf type `Session` the cookie will be session based.\nIf type `Persistent` the cookie will have a medium term lifespan.\nIf undefined no cookies will be set.\n",
    })
    .exactOptional(),
  token: z.string().meta({ description: 'The token to refresh.' }),
})

export type TokenRefreshRequest = z.infer<typeof TokenRefreshRequestSchema>

export const UserRatingSchema = z.strictObject({
  itemId: z.string().meta({ description: 'The id of the item rated.' }),
  rating: z.int32().min(1).max(10).meta({ description: 'The rating out of 10' }),
})

export type UserRating = z.infer<typeof UserRatingSchema>

export const DeviceParamsSchema = z.string().default('web_browser')
export const FeatureFlagsParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
  ),
)
export const ItemTypeParamsSchema = z.enum([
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
export const LanguageParamsSchema = z.string()
export const ListOrderParamsSchema = z.enum(['asc', 'desc']).default('desc')
export const ListOrderByParamsSchema = z.enum(['a-z', 'release-year', 'date-added'])
export const MediaFileDeliveryParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(z.enum(['stream', 'progressive', 'download'])),
  ),
)
export const MediaFileFormatsParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(z.enum(['mp4', 'mpd', 'hls', 'external'])),
  ),
)
export const MediaFileResolutionParamsSchema = z.enum([
  'HD-4K',
  'HD-1080',
  'HD-720',
  'SD',
  'External',
])
export const SegmentsParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(z.string()),
  ),
)
export const SubscriptionParamsSchema = z.string()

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
  query: z.object({
    ff: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      )
      .exactOptional(),
    lang: z.string().exactOptional(),
  }),
  response: AccountSchema,
})

export const patchAccountHandler = defineHandler({
  query: z.object({
    ff: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      )
      .exactOptional(),
    lang: z.string().exactOptional(),
  }),
  json: AccountUpdateRequestSchema,
})

export const getAccountBillingMethodsHandler = defineHandler({
  query: z.object({
    ff: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      )
      .exactOptional(),
    lang: z.string().exactOptional(),
  }),
  response: z.array(PaymentMethodSchema),
})

export const postAccountBillingMethodsHandler = defineHandler({
  query: z.object({
    ff: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      )
      .exactOptional(),
    lang: z.string().exactOptional(),
  }),
  json: AddPaymentMethodRequestSchema,
  response: PaymentMethodSchema,
})

export const getAccountBillingMethodsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    ff: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      )
      .exactOptional(),
    lang: z.string().exactOptional(),
  }),
  response: PaymentMethodSchema,
})

export const deleteAccountBillingMethodsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    ff: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      )
      .exactOptional(),
    lang: z.string().exactOptional(),
  }),
})

export const getAccountBillingPurchasesHandler = defineHandler({
  query: z.object({
    ff: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      )
      .exactOptional(),
    lang: z.string().exactOptional(),
  }),
  response: z.array(PurchaseSchema),
})

export const postAccountBillingPurchasesHandler = defineHandler({
  query: z.object({
    ff: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      )
      .exactOptional(),
    lang: z.string().exactOptional(),
  }),
  json: PurchaseRequestSchema,
  response: EntitlementSchema,
})

export const putAccountBillingSubscriptionsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    planId: z.string().exactOptional(),
    ff: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      )
      .exactOptional(),
    lang: z.string().exactOptional(),
  }),
})

export const deleteAccountBillingSubscriptionsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    ff: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      )
      .exactOptional(),
    lang: z.string().exactOptional(),
  }),
})

export const getAccountDevicesHandler = defineHandler({
  query: z.object({
    ff: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      )
      .exactOptional(),
    lang: z.string().exactOptional(),
  }),
  response: AccountDevicesSchema,
})

export const postAccountDevicesHandler = defineHandler({
  query: z.object({
    ff: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      )
      .exactOptional(),
    lang: z.string().exactOptional(),
  }),
  json: DeviceRegistrationRequestSchema,
  response: DeviceSchema,
})

export const postAccountDevicesAuthorizationHandler = defineHandler({
  query: z.object({
    ff: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      )
      .exactOptional(),
    lang: z.string().exactOptional(),
  }),
  json: DeviceAuthorizationCodeSchema,
})

export const getAccountDevicesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    ff: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      )
      .exactOptional(),
    lang: z.string().exactOptional(),
  }),
  response: DeviceSchema,
})

export const deleteAccountDevicesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    ff: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      )
      .exactOptional(),
    lang: z.string().exactOptional(),
  }),
})

export const putAccountDevicesIdNameHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    name: z.string(),
    ff: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      )
      .exactOptional(),
    lang: z.string().exactOptional(),
  }),
})

export const getAccountEntitlementsHandler = defineHandler({
  query: z.object({
    ff: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      )
      .exactOptional(),
    lang: z.string().exactOptional(),
  }),
  response: z.array(EntitlementSchema),
})

export const getAccountItemsIdVideosHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    delivery: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.enum(['stream', 'progressive', 'download'])),
    ),
    resolution: z.enum(['HD-4K', 'HD-1080', 'HD-720', 'SD', 'External']),
    formats: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['mp4', 'mpd', 'hls', 'external'])),
      )
      .exactOptional(),
    device: z.string().default('web_browser').exactOptional(),
    sub: z.string().exactOptional(),
    segments: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    ff: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      )
      .exactOptional(),
    lang: z.string().exactOptional(),
  }),
  response: z.array(MediaFileSchema),
})

export const getAccountItemsIdVideosGuardedHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    delivery: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.enum(['stream', 'progressive', 'download'])),
    ),
    resolution: z.enum(['HD-4K', 'HD-1080', 'HD-720', 'SD', 'External']),
    formats: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['mp4', 'mpd', 'hls', 'external'])),
      )
      .exactOptional(),
    device: z.string().default('web_browser').exactOptional(),
    sub: z.string().exactOptional(),
    segments: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    ff: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      )
      .exactOptional(),
    lang: z.string().exactOptional(),
  }),
  response: z.array(MediaFileSchema),
})

export const getAccountNonceHandler = defineHandler({
  query: z.object({
    ff: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      )
      .exactOptional(),
    lang: z.string().exactOptional(),
  }),
  response: AccountNonceSchema,
})

export const putAccountPasswordHandler = defineHandler({
  query: z.object({
    ff: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      )
      .exactOptional(),
    lang: z.string().exactOptional(),
  }),
  json: ChangePasswordRequestSchema,
})

export const putAccountPinHandler = defineHandler({
  query: z.object({
    ff: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      )
      .exactOptional(),
    lang: z.string().exactOptional(),
  }),
  json: ChangePinRequestSchema,
})

export const getAccountProfileHandler = defineHandler({
  query: z.object({
    ff: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      )
      .exactOptional(),
    lang: z.string().exactOptional(),
  }),
  response: ProfileDetailSchema,
})

export const getAccountProfileBookmarksHandler = defineHandler({
  query: z.object({
    ff: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      )
      .exactOptional(),
    lang: z.string().exactOptional(),
  }),
  response: z.record(z.string(), z.iso.datetime({ offset: true })),
})

export const getAccountProfileBookmarksListHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1),
      )
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(50),
      )
      .exactOptional(),
    order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
    item_type: z
      .enum([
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
      .exactOptional(),
    device: z.string().default('web_browser').exactOptional(),
    sub: z.string().exactOptional(),
    segments: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    ff: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      )
      .exactOptional(),
    lang: z.string().exactOptional(),
  }),
  response: ItemListSchema,
})

export const getAccountProfileBookmarksItemIdHandler = defineHandler({
  param: z.object({ itemId: z.string() }),
  query: z.object({
    ff: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      )
      .exactOptional(),
    lang: z.string().exactOptional(),
  }),
  response: BookmarkSchema,
})

export const putAccountProfileBookmarksItemIdHandler = defineHandler({
  param: z.object({ itemId: z.string() }),
  query: z.object({
    ff: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      )
      .exactOptional(),
    lang: z.string().exactOptional(),
  }),
  response: BookmarkSchema,
})

export const deleteAccountProfileBookmarksItemIdHandler = defineHandler({
  param: z.object({ itemId: z.string() }),
  query: z.object({
    ff: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      )
      .exactOptional(),
    lang: z.string().exactOptional(),
  }),
})

export const getAccountProfileContinueWatchingListHandler = defineHandler({
  query: z.object({
    show_item_type: z.enum(['episode', 'season', 'show']).default('episode').exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['episode', 'season', 'show'])),
      )
      .default([])
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1),
      )
      .default(1)
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(50),
      )
      .default(12)
      .exactOptional(),
    max_rating: z.string().exactOptional(),
    device: z.string().default('web_browser').exactOptional(),
    sub: z.string().exactOptional(),
    segments: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    ff: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      )
      .exactOptional(),
    lang: z.string().exactOptional(),
  }),
  response: ItemListSchema,
})

export const getAccountProfileItemsItemIdNextHandler = defineHandler({
  param: z.object({ itemId: z.string() }),
  query: z.object({
    max_rating: z.string().exactOptional(),
    expand: z.enum(['parent', 'ancestors']).exactOptional(),
    device: z.string().default('web_browser').exactOptional(),
    sub: z.string().exactOptional(),
    segments: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    ff: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      )
      .exactOptional(),
    lang: z.string().exactOptional(),
  }),
  response: NextPlaybackItemSchema,
})

export const getAccountProfileRatingsHandler = defineHandler({
  query: z.object({
    ff: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      )
      .exactOptional(),
    lang: z.string().exactOptional(),
  }),
  response: z.record(z.string(), z.int32()),
})

export const getAccountProfileRatingsListHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1),
      )
      .default(1)
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(50),
      )
      .default(12)
      .exactOptional(),
    order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
    order_by: z.enum(['date-added', 'date-modified']).default('date-added').exactOptional(),
    item_type: z
      .enum([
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
      .exactOptional(),
    device: z.string().default('web_browser').exactOptional(),
    sub: z.string().exactOptional(),
    segments: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    ff: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      )
      .exactOptional(),
    lang: z.string().exactOptional(),
  }),
  response: ItemListSchema,
})

export const getAccountProfileRatingsItemIdHandler = defineHandler({
  param: z.object({ itemId: z.string() }),
  query: z.object({
    ff: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      )
      .exactOptional(),
    lang: z.string().exactOptional(),
  }),
  response: UserRatingSchema,
})

export const putAccountProfileRatingsItemIdHandler = defineHandler({
  param: z.object({ itemId: z.string() }),
  query: z.object({
    rating: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32().min(1).max(10),
    ),
    ff: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      )
      .exactOptional(),
    lang: z.string().exactOptional(),
  }),
  response: UserRatingSchema,
})

export const getAccountProfileWatchedHandler = defineHandler({
  query: z.object({
    ff: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      )
      .exactOptional(),
    lang: z.string().exactOptional(),
  }),
  response: z.record(z.string(), WatchedSchema),
})

export const deleteAccountProfileWatchedHandler = defineHandler({
  query: z.object({
    item_ids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().min(1).meta({ description: 'itemId to delete' })).min(1),
      )
      .exactOptional(),
    ff: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      )
      .exactOptional(),
    lang: z.string().exactOptional(),
  }),
})

export const getAccountProfileWatchedListHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1),
      )
      .default(1)
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(50),
      )
      .default(12)
      .exactOptional(),
    completed: z.stringbool().exactOptional(),
    order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
    order_by: z.enum(['date-added', 'date-modified']).default('date-added').exactOptional(),
    item_type: z
      .enum([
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
      .exactOptional(),
    device: z.string().default('web_browser').exactOptional(),
    sub: z.string().exactOptional(),
    segments: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    ff: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      )
      .exactOptional(),
    lang: z.string().exactOptional(),
  }),
  response: ItemListSchema,
})

export const getAccountProfileWatchedItemIdHandler = defineHandler({
  param: z.object({ itemId: z.string() }),
  query: z.object({
    ff: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      )
      .exactOptional(),
    lang: z.string().exactOptional(),
  }),
  response: WatchedSchema,
})

export const putAccountProfileWatchedItemIdHandler = defineHandler({
  param: z.object({ itemId: z.string() }),
  query: z.object({
    position: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32().min(0),
    ),
    ff: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      )
      .exactOptional(),
    lang: z.string().exactOptional(),
  }),
  response: WatchedSchema,
})

export const postAccountProfilesHandler = defineHandler({
  query: z.object({
    ff: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      )
      .exactOptional(),
    lang: z.string().exactOptional(),
  }),
  json: ProfileCreationRequestSchema,
  response: ProfileDetailSchema,
})

export const getAccountProfilesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    ff: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      )
      .exactOptional(),
    lang: z.string().exactOptional(),
  }),
  response: ProfileSummarySchema,
})

export const deleteAccountProfilesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    ff: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      )
      .exactOptional(),
    lang: z.string().exactOptional(),
  }),
})

export const patchAccountProfilesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    ff: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      )
      .exactOptional(),
    lang: z.string().exactOptional(),
  }),
  json: ProfileUpdateRequestSchema,
})

export const postAccountRequestEmailVerificationHandler = defineHandler({
  query: z.object({
    ff: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      )
      .exactOptional(),
    lang: z.string().exactOptional(),
  }),
})

export const postAuthorizationHandler = defineHandler({
  query: z.object({
    ff: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      )
      .exactOptional(),
    lang: z.string().exactOptional(),
  }),
  json: AccountTokenRequestSchema,
  response: z.array(AccessTokenSchema),
})

export const deleteAuthorizationHandler = defineHandler({
  query: z.object({
    ff: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      )
      .exactOptional(),
    lang: z.string().exactOptional(),
  }),
})

export const postAuthorizationDeviceHandler = defineHandler({
  query: z.object({
    ff: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      )
      .exactOptional(),
    lang: z.string().exactOptional(),
  }),
  json: AccountTokenByCodeRequestSchema,
  response: z.array(AccessTokenSchema),
})

export const postAuthorizationDeviceCodeHandler = defineHandler({
  query: z.object({
    ff: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      )
      .exactOptional(),
    lang: z.string().exactOptional(),
  }),
  json: DeviceRegistrationRequestSchema,
  response: DeviceAuthorizationCodeSchema,
})

export const postAuthorizationProfileHandler = defineHandler({
  query: z.object({
    ff: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      )
      .exactOptional(),
    lang: z.string().exactOptional(),
  }),
  json: ProfileTokenRequestSchema,
  response: z.array(AccessTokenSchema),
})

export const postAuthorizationRefreshHandler = defineHandler({
  query: z.object({
    ff: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      )
      .exactOptional(),
    lang: z.string().exactOptional(),
  }),
  json: TokenRefreshRequestSchema,
  response: AccessTokenSchema,
})

export const postAuthorizationSsoHandler = defineHandler({
  query: z.object({
    ff: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      )
      .exactOptional(),
    lang: z.string().exactOptional(),
  }),
  json: SingleSignOnRequestSchema,
  response: z.array(AccessTokenSchema),
})

export const getBtPlanTokenHandler = defineHandler({
  param: z.object({ token: z.string() }),
  query: z.object({ lang: z.string().exactOptional() }),
  response: BtPlanListItemSchema,
})

export const getBtPlansHandler = defineHandler({
  query: z.object({ lang: z.string().exactOptional() }),
  response: BtPlansSchema,
})

export const postBtTokenAssignHandler = defineHandler({
  query: z.object({ lang: z.string().exactOptional() }),
  json: ItvAssignBtTokenRequestSchema,
})

export const getBtTokenValidateHandler = defineHandler({
  query: z.object({
    id: z.string(),
    ff: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      )
      .exactOptional(),
    lang: z.string().exactOptional(),
  }),
})

export const getCheckSubscriptionIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: SubscriptionDetailsSchema,
})

export const getConfigHandler = defineHandler({
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    system: z.string().exactOptional(),
    device: z.string().default('web_browser').exactOptional(),
    sub: z.string().exactOptional(),
    segments: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    ff: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      )
      .exactOptional(),
    lang: z.string().exactOptional(),
  }),
  response: AppConfigSchema,
})

export const getEeBtEligibilityHandler = defineHandler({
  query: z.object({ lang: z.string().exactOptional() }),
  response: EeBtEligibilitySchema,
})

export const postEeMsisdnHandler = defineHandler({
  query: z.object({ lang: z.string().exactOptional() }),
  json: ItvAssignMsisdnRequestSchema,
})

export const postEeOffersHandler = defineHandler({
  query: z.object({
    ff: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      )
      .exactOptional(),
    lang: z.string().exactOptional(),
  }),
  json: EeOffersRequestSchema,
  response: EeOffersResponseSchema,
})

export const putEePinHandler = defineHandler({
  query: z.object({
    ff: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      )
      .exactOptional(),
    lang: z.string().exactOptional(),
  }),
  json: EeCreatePinRequestSchema,
  response: EeCreatePinResponseSchema,
})

export const postEePinHandler = defineHandler({
  query: z.object({
    ff: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      )
      .exactOptional(),
    lang: z.string().exactOptional(),
  }),
  json: EeValidatePinRequestSchema,
  response: EeValidatePinResponseSchema,
})

export const getEePlansHandler = defineHandler({
  query: z.object({ lang: z.string().exactOptional() }),
  response: EePlansSchema,
})

export const getEePlansIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ lang: z.string().exactOptional() }),
  response: EePlanListItemSchema,
})

export const getEeTokenCreateHandler = defineHandler({ response: EeCreateTokenResponseSchema })

export const getItemsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    max_rating: z.string().exactOptional(),
    expand: z.enum(['all', 'children', 'ancestors', 'parent']).exactOptional(),
    select_season: z.enum(['first', 'latest']).exactOptional(),
    use_custom_id: z.stringbool().exactOptional(),
    device: z.string().default('web_browser').exactOptional(),
    sub: z.string().exactOptional(),
    segments: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    ff: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      )
      .exactOptional(),
    lang: z.string().exactOptional(),
  }),
  response: ItemDetailSchema,
})

export const getItemsIdChildrenHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1),
      )
      .default(1)
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(12)
      .exactOptional(),
    max_rating: z.string().exactOptional(),
    order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
    device: z.string().default('web_browser').exactOptional(),
    sub: z.string().exactOptional(),
    segments: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    ff: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      )
      .exactOptional(),
    lang: z.string().exactOptional(),
  }),
  response: ItemListSchema,
})

export const getItemsIdRelatedHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1),
      )
      .default(1)
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(12)
      .exactOptional(),
    max_rating: z.string().exactOptional(),
    device: z.string().default('web_browser').exactOptional(),
    sub: z.string().exactOptional(),
    segments: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    ff: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      )
      .exactOptional(),
    lang: z.string().exactOptional(),
  }),
  response: ItemListSchema,
})

export const getItemsIdVideosHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    delivery: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.enum(['stream', 'progressive', 'download'])),
    ),
    resolution: z.enum(['HD-4K', 'HD-1080', 'HD-720', 'SD', 'External']),
    formats: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['mp4', 'mpd', 'hls', 'external'])),
      )
      .exactOptional(),
    device: z.string().default('web_browser').exactOptional(),
    sub: z.string().exactOptional(),
    segments: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    ff: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      )
      .exactOptional(),
    lang: z.string().exactOptional(),
  }),
  response: z.array(MediaFileSchema),
})

export const getItemsItemIdNextHandler = defineHandler({
  param: z.object({ itemId: z.string() }),
  query: z.object({
    max_rating: z.string().exactOptional(),
    expand: z.enum(['parent', 'ancestors']).exactOptional(),
    device: z.string().default('web_browser').exactOptional(),
    segments: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    ff: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      )
      .exactOptional(),
    lang: z.string().exactOptional(),
  }),
  response: NextPlaybackItemSchema,
})

export const postItvBillinghistoryPlatformHandler = defineHandler({
  param: z.object({ platform: z.string() }),
  query: z.object({ lang: z.string().exactOptional() }),
  json: ItvBillingHistoryRequestSchema,
  response: ItvBillingHistorySchema,
})

export const putItvCardsPlatformHandler = defineHandler({
  param: z.object({ platform: z.string() }),
  query: z.object({ lang: z.string().exactOptional() }),
  json: ItvChangeCardDetailsRequestSchema,
})

export const postItvCardsPlatformHandler = defineHandler({
  param: z.object({ platform: z.string() }),
  query: z.object({ lang: z.string().exactOptional() }),
  json: ItvGetCardDetailsRequestSchema,
  response: ItvCardDetailsSchema,
})

export const postItvChangeemailHandler = defineHandler({
  query: z.object({
    ff: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      )
      .exactOptional(),
    lang: z.string().exactOptional(),
  }),
  json: ItvChangeEmailRequestSchema,
})

export const postItvChangemarketingHandler = defineHandler({
  query: z.object({
    ff: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      )
      .exactOptional(),
    lang: z.string().exactOptional(),
  }),
  json: ItvChangeMarketingRequestSchema,
})

export const postItvDeleteaccountHandler = defineHandler({
  query: z.object({
    ff: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      )
      .exactOptional(),
    lang: z.string().exactOptional(),
  }),
  json: ItvDeleteAccountRequestSchema,
})

export const getItvEntitlementsCurrentHandler = defineHandler({
  query: z.object({ lang: z.string().exactOptional() }),
  response: ItvEntitlementCurrentSchema,
})

export const getItvEntitlementsHistoryHandler = defineHandler({
  query: z.object({ lang: z.string().exactOptional() }),
  response: ItvEntitlementsHistorySchema,
})

export const getItvFeatureFlagFeatureHandler = defineHandler({
  param: z.object({ feature: z.string() }),
  query: z.object({ lang: z.string().exactOptional() }),
  response: ItvFeatureFlagSchema,
})

export const postItvGooglepaySubscriptionHandler = defineHandler({
  query: z.object({ lang: z.string().exactOptional() }),
  json: ItvGooglePaySubscriptionRequestSchema,
})

export const getItvHadEntitlementsHandler = defineHandler({
  query: z.object({ lang: z.string().exactOptional() }),
  response: ItvHadEntitlementSchema,
})

export const postItvItemsClipsHandler = defineHandler({
  query: z.object({
    ff: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      )
      .exactOptional(),
    lang: z.string().exactOptional(),
  }),
  json: ItemDownloadableRequestSchema,
  response: ItemClipFilesListSchema,
})

export const postItvItemsDownloadableHandler = defineHandler({
  query: z.object({
    ff: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      )
      .exactOptional(),
    lang: z.string().exactOptional(),
  }),
  json: ItemDownloadableRequestSchema,
  response: ItemDownloadableListSchema,
})

export const getItvItemsummaryExternalIdHandler = defineHandler({
  param: z.object({ externalId: z.string() }),
})

export const getItvPageHandler = defineHandler({
  query: z.object({
    path: z.string(),
    list_page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(12)
      .exactOptional(),
    list_page_size_large: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(50)
      .exactOptional(),
    max_list_prefetch: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0).max(15),
      )
      .default(2)
      .exactOptional(),
    item_detail_expand: z.enum(['all', 'children', 'ancestors']).exactOptional(),
    item_detail_select_season: z.enum(['first', 'latest']).exactOptional(),
    text_entry_format: z.enum(['markdown', 'html']).default('markdown').exactOptional(),
    max_rating: z.string().exactOptional(),
    device: z.string().default('web_browser').exactOptional(),
    sub: z.string().exactOptional(),
    segments: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    ff: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      )
      .exactOptional(),
    lang: z.string().exactOptional(),
  }),
  response: PageSchema,
})

export const postItvPinauthorizationHandler = defineHandler({
  query: z.object({
    ff: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      )
      .exactOptional(),
    lang: z.string().exactOptional(),
  }),
  json: ItvPinAuthRequestSchema,
  response: z.array(AccessTokenSchema),
})

export const postItvPlanPlatformHandler = defineHandler({
  param: z.object({ platform: z.string() }),
  query: z.object({ lang: z.string().exactOptional() }),
  json: ItvUpgradePlanRequestSchema,
})

export const getItvPlansPlatformHandler = defineHandler({
  param: z.object({ platform: z.string() }),
  query: z.object({ lang: z.string().exactOptional() }),
  response: ItvPlansSchema,
})

export const getItvProfileHandler = defineHandler({
  query: z.object({ lang: z.string().exactOptional() }),
  response: z.object({}),
})

export const putItvProfileHandler = defineHandler({
  query: z.object({
    ff: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      )
      .exactOptional(),
    lang: z.string().exactOptional(),
  }),
  json: ItvUpdateProfileRequestSchema,
})

export const getItvProfileRecommendationListHandler = defineHandler({
  query: z.object({
    item_types: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().min(1).meta({ description: 'item type name' })),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1),
      )
      .default(1)
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(50),
      )
      .default(12)
      .exactOptional(),
    device: z.string().default('web_browser').exactOptional(),
    sub: z.string().exactOptional(),
    segments: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    ff: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      )
      .exactOptional(),
    lang: z.string().exactOptional(),
  }),
  response: ItemListSchema,
})

export const postItvProfiletokenHandler = defineHandler({
  query: z.object({ lang: z.string().exactOptional() }),
  json: ItvProfileTokenRequestSchema,
  response: ItvProfileTokenSchema,
})

export const getItvPurchasePlatformHandler = defineHandler({
  param: z.object({ platform: z.string() }),
  query: z.object({ lang: z.string().exactOptional() }),
  response: ItvCurrentSubscriptionSchema,
})

export const postItvPurchasePlatformHandler = defineHandler({
  param: z.object({ platform: z.string() }),
  query: z.object({ lang: z.string().exactOptional() }),
  json: ItvPurchaseRequestSchema,
  response: ItvPurchaseSchema,
})

export const deleteItvPurchasePlatformHandler = defineHandler({
  param: z.object({ platform: z.string() }),
  query: z.object({ lang: z.string().exactOptional() }),
  json: ItvCancelSubscriptionRequestSchema,
})

export const postItvPurchasePlatformStrongHandler = defineHandler({
  param: z.object({ platform: z.string() }),
  query: z.object({ lang: z.string().exactOptional() }),
  json: ItvPurchaseStrongRequestSchema,
  response: ItvPurchaseStrongResponseSchema,
})

export const postItvPurchasePlatformWithofferHandler = defineHandler({
  param: z.object({ platform: z.string() }),
  query: z.object({ lang: z.string().exactOptional() }),
  json: ItvPurchaseWithOfferRequestSchema,
  response: ItvPurchaseWithOfferResponseSchema,
})

export const postItvResubscribePlatformHandler = defineHandler({
  param: z.object({ platform: z.string() }),
  query: z.object({ planId: z.string(), lang: z.string().exactOptional() }),
  response: z.object({}),
})

export const getItvRokuPlansHandler = defineHandler({
  query: z.object({ lang: z.string().exactOptional() }),
  response: RokuPlansSchema,
})

export const postItvRokuTransactionTransactionidHandler = defineHandler({
  param: z.object({ transactionid: z.string() }),
  query: z.object({ lang: z.string().exactOptional() }),
  json: ItvRokuTransactionRequestSchema,
})

export const getItvSaveOfferHandler = defineHandler({
  query: z.object({ lang: z.string().exactOptional() }),
  response: ItvGetDiscountResponseSchema,
})

export const postItvSaveOfferHandler = defineHandler({
  query: z.object({ lang: z.string().exactOptional() }),
  json: z.string(),
})

export const getItvSubscriptionFullpricerenewalHandler = defineHandler({
  query: z.object({ lang: z.string().exactOptional() }),
  response: ItvSubscriptionFullPriceRenewalSchema,
})

export const getItvSubscriptionStatusPlatformHandler = defineHandler({
  param: z.object({ platform: z.string() }),
  query: z.object({ lang: z.string().exactOptional() }),
  response: ItvSubscriptionStatusResponseSchema,
})

export const getItvSubscriptionstateHandler = defineHandler({
  query: z.object({ lang: z.string().exactOptional() }),
  response: ItvSubscriptionStateSchema,
})

export const getItvUpcominginvoiceHandler = defineHandler({
  query: z.object({ lang: z.string().exactOptional() }),
  response: ItvGetDiscountResponseSchema,
})

export const putItvUpdateIntentStrongPlatformHandler = defineHandler({
  param: z.object({ platform: z.string() }),
  query: z.object({ lang: z.string().exactOptional() }),
  json: ItvUpdateIntentStrongRequestSchema,
  response: ItvUpdateIntentStrongResponseSchema,
})

export const putItvUpdatePaymentStrongPlatformHandler = defineHandler({
  param: z.object({ platform: z.string() }),
  query: z.object({ lang: z.string().exactOptional() }),
  json: ItvUpdatePaymentStrongRequestSchema,
})

export const getItvVoucherPlanIdVoucherIdHandler = defineHandler({
  param: z.object({ voucherId: z.string(), planId: z.string() }),
  query: z.object({ lang: z.string().exactOptional() }),
  response: ItvVoucherSchema,
})

export const postItvVoucherPlatformHandler = defineHandler({
  param: z.object({ platform: z.string() }),
  query: z.object({ lang: z.string().exactOptional() }),
  json: ItvVoucherRequestSchema,
  response: ItvVoucherSchema,
})

export const getListsHandler = defineHandler({
  query: z.object({
    ids: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(12)
      .exactOptional(),
    max_rating: z.string().exactOptional(),
    order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
    order_by: z.enum(['a-z', 'release-year', 'date-added']).exactOptional(),
    item_type: z
      .enum([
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
      .exactOptional(),
    device: z.string().default('web_browser').exactOptional(),
    sub: z.string().exactOptional(),
    segments: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    ff: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      )
      .exactOptional(),
    lang: z.string().exactOptional(),
  }),
  response: z.array(ItemListSchema),
})

export const getListsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1),
      )
      .default(1)
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(12)
      .exactOptional(),
    max_rating: z.string().exactOptional(),
    order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
    order_by: z.enum(['a-z', 'release-year', 'date-added']).exactOptional(),
    param: z.string().exactOptional(),
    item_type: z
      .enum([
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
      .exactOptional(),
    device: z.string().default('web_browser').exactOptional(),
    sub: z.string().exactOptional(),
    segments: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    ff: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      )
      .exactOptional(),
    lang: z.string().exactOptional(),
  }),
  response: ItemListSchema,
})

export const getPageHandler = defineHandler({
  query: z.object({
    path: z.string(),
    list_page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(12)
      .exactOptional(),
    list_page_size_large: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(50)
      .exactOptional(),
    max_list_prefetch: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0).max(15),
      )
      .default(2)
      .exactOptional(),
    item_detail_expand: z.enum(['all', 'children', 'ancestors']).exactOptional(),
    item_detail_select_season: z.enum(['first', 'latest']).exactOptional(),
    text_entry_format: z.enum(['markdown', 'html']).default('markdown').exactOptional(),
    max_rating: z.string().exactOptional(),
    device: z.string().default('web_browser').exactOptional(),
    sub: z.string().exactOptional(),
    segments: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    ff: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      )
      .exactOptional(),
    lang: z.string().exactOptional(),
  }),
  response: PageSchema,
})

export const getPlansIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    device: z.string().default('web_browser').exactOptional(),
    sub: z.string().exactOptional(),
    segments: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    ff: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      )
      .exactOptional(),
    lang: z.string().exactOptional(),
  }),
  response: PlanSchema,
})

export const postRegisterHandler = defineHandler({
  query: z.object({
    ff: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      )
      .exactOptional(),
    lang: z.string().exactOptional(),
  }),
  json: RegistrationRequestSchema,
  response: z.array(AccessTokenSchema),
})

export const postRequestPasswordResetHandler = defineHandler({
  query: z.object({
    ff: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      )
      .exactOptional(),
    lang: z.string().exactOptional(),
  }),
  json: PasswordResetEmailRequestSchema,
})

export const postResetPasswordHandler = defineHandler({
  query: z.object({
    ff: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      )
      .exactOptional(),
    lang: z.string().exactOptional(),
  }),
  json: PasswordResetRequestSchema,
})

export const getSamsungPreviewHandler = defineHandler({ response: SamsungPreviewSchema })

export const getSchedulesHandler = defineHandler({
  query: z.object({
    channels: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
    date: z.iso.date(),
    hour: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32().min(0).max(23),
    ),
    duration: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32().min(-24).max(24),
    ),
    intersect: z.stringbool().default(false).exactOptional(),
    device: z.string().default('web_browser').exactOptional(),
    sub: z.string().exactOptional(),
    segments: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    ff: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      )
      .exactOptional(),
    lang: z.string().exactOptional(),
  }),
  response: z.array(ItemScheduleListSchema),
})

export const getSearchHandler = defineHandler({
  query: z.object({
    term: z.string(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['tv', 'movies', 'people', 'other'])),
      )
      .exactOptional(),
    group: z.stringbool().exactOptional(),
    max_results: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(50),
      )
      .default(20)
      .exactOptional(),
    max_rating: z.string().exactOptional(),
    device: z.string().default('web_browser').exactOptional(),
    sub: z.string().exactOptional(),
    segments: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    ff: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      )
      .exactOptional(),
    lang: z.string().exactOptional(),
  }),
  response: SearchResultsSchema,
})

export const postVerifyEmailHandler = defineHandler({
  query: z.object({
    ff: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      )
      .exactOptional(),
    lang: z.string().exactOptional(),
  }),
})
