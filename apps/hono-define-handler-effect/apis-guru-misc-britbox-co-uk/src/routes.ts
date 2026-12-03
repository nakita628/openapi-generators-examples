import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AccessTokenSchema = Schema.StructWithRest(
  Schema.Struct({
    accountCreated: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "When a `UserAccount` token is issued during a single-sign-on flow\na user may have been automatically registered if they didn't\nhave an account already. If this occurs then `accountCreated`\nwill be `true`.\n",
      }),
    ),
    expirationDate: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The timestamp this token expires.' }),
    refreshable: Schema.Boolean.annotate({
      description: 'True if this token can be refreshed, false if not.',
    }),
    type: Schema.Literals(['UserAccount', 'UserProfile']).annotate({
      description: 'The type of the token.',
    }),
    value: Schema.String.annotate({
      description: 'The token value used for authenticated requests.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['accountCreated', 'expirationDate', 'refreshable', 'type', 'value'].includes(key),
    ),
  ),
)

export type AccessToken = Schema.Schema.Type<typeof AccessTokenSchema>

export const AddressSchema = Schema.StructWithRest(
  Schema.Struct({
    addressLine1: Schema.optionalKey(
      Schema.String.annotate({ description: 'The first line of the street address.' }),
    ),
    addressLine2: Schema.optionalKey(
      Schema.String.annotate({ description: 'The second line of the street address.' }),
    ),
    city: Schema.optionalKey(Schema.String.annotate({ description: 'The city name.' })),
    country: Schema.optionalKey(
      Schema.String.annotate({ description: 'The country name or code.' }),
    ),
    postcode: Schema.optionalKey(
      Schema.String.annotate({ description: 'The postal or zip code.' }),
    ),
    state: Schema.optionalKey(
      Schema.String.annotate({ description: 'The state name or abbreviation.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['addressLine1', 'addressLine2', 'city', 'country', 'postcode', 'state'].includes(key),
    ),
  ),
)

export type Address = Schema.Schema.Type<typeof AddressSchema>

export const ExclusionRuleSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(Schema.String),
    device: Schema.optionalKey(
      Schema.String.annotate({ description: 'The device type that the exclusion rules apply to.' }),
    ),
    excludeAirplay: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Prevent airplay from an apple device.' }),
    ),
    excludeChromecast: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Prevent chromecasting.' }),
    ),
    excludeDelivery: Schema.optionalKey(
      Schema.Literals(['Stream', 'Download', 'StreamOrDownload', 'ProgressiveDownload', 'None']),
    ),
    excludeMinResolution: Schema.optionalKey(
      Schema.Literals(['SD', 'HD-720', 'HD-1080', 'HD-4K', 'External', 'Unknown']),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'description',
          'device',
          'excludeAirplay',
          'excludeChromecast',
          'excludeDelivery',
          'excludeMinResolution',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Defines playback exclusion rules for an Offer or Entitlement.' })

export type ExclusionRule = Schema.Schema.Type<typeof ExclusionRuleSchema>

export const OfferRightsSchema = Schema.Struct({
  deliveryType: Schema.Literals([
    'Stream',
    'Download',
    'StreamOrDownload',
    'ProgressiveDownload',
    'None',
  ]),
  exclusionRules: Schema.optionalKey(
    Schema.Array(ExclusionRuleSchema).annotate({
      description: 'Any specific playback exclusion rules.',
    }),
  ),
  maxDownloads: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The maximum number of allowed downloads.',
    }),
  ),
  maxPlays: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The maximum number of allowed plays.',
    }),
  ),
  ownership: Schema.Literals(['Subscription', 'Free', 'Rent', 'Own', 'None']),
  playPeriod: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The length of time in minutes which the rental will last once played for the first time.',
    }),
  ),
  rentalPeriod: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The length of time in minutes which the rental will last once purchased.',
    }),
  ),
  resolution: Schema.Literals(['SD', 'HD-720', 'HD-1080', 'HD-4K', 'External', 'Unknown']),
  scopes: Schema.Array(Schema.String),
}).annotate({ description: 'The base type for both Offer and Entitlement.' })

export type OfferRights = Schema.Schema.Type<typeof OfferRightsSchema>

export const ClassificationSummarySchema = Schema.Struct({
  code: Schema.String.annotate({ description: 'The unique code for a classification.' }),
  name: Schema.String.annotate({ description: 'The name of the classification for display.' }),
})

export type ClassificationSummary = Schema.Schema.Type<typeof ClassificationSummarySchema>

export const EntitlementSchema = (() => {
  const M0 = OfferRightsSchema
  const M1 = Schema.Struct({
    activationDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The date of activation. If no date is defined the entitlement has not be activated.',
      }),
    ),
    classification: Schema.optionalKey(ClassificationSummarySchema),
    creationDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The date the entitlement was created.' }),
    ),
    expirationDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The date the entitlement expires.' }),
    ),
    itemId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The id of the item this entitlement is for.' }),
    ),
    itemType: Schema.optionalKey(
      Schema.Literals([
        'movie',
        'show',
        'season',
        'episode',
        'program',
        'link',
        'trailer',
        'channel',
        'customAsset',
      ]).annotate({ description: 'The type of item this entitlement is for.' }),
    ),
    mediaDuration: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The duration of the entitled media.',
      }),
    ),
    planId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The id of the plan this entitlement is for.' }),
    ),
    playCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'How many times the media has been played.',
      }),
    ),
    remainingDownloads: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'How many more downloads of this media are available.',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type Entitlement = Schema.Schema.Type<typeof EntitlementSchema>

export const ProfileSummarySchema = Schema.Struct({
  color: Schema.optionalKey(
    Schema.String.annotate({ description: 'Hex color value assigned to the profile.' }),
  ),
  heroAutoplay: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Gets the Hero row clip auto playback enabled' }),
  ),
  heroWithAudio: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Gets the Hero row clip auto playback audio enabled' }),
  ),
  id: Schema.String.annotate({ description: 'The id of the profile.' }),
  isActive: Schema.Boolean.annotate({
    description:
      'Whether the profile is active or not.\n\n**DEPRECATED** - Always true. Inactive profiles are no longer returned.\n',
  }),
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The code of the preferred language for the profile.\nMust be a valid ISO language code e.g. "en-US" and must match the code of\none of the languages specified in the app config.\nSee https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes\n',
    }),
  ),
  marketingEnabled: Schema.Boolean.annotate({
    description:
      'Whether the profile has opted in or out of marketing material.\n\n**DEPRECATED** - Marketing material is no longer tied to profiles, only account. See `Account.marketingEnabled`.\n',
  }),
  maxRatingContentFilter: Schema.optionalKey(ClassificationSummarySchema),
  minRatingPlaybackGuard: Schema.optionalKey(ClassificationSummarySchema),
  name: Schema.String.annotate({ description: 'The unique name of the profile.' }),
  pinEnabled: Schema.Boolean.annotate({
    description: 'Whether a pin is required to enter the profile.',
  }),
  purchaseEnabled: Schema.Boolean.annotate({
    description: 'Whether the profile can make purchases with the account payment options.',
  }),
  segments: Schema.Array(Schema.String).annotate({
    description: 'The segments a profile has been placed under',
  }),
})

export type ProfileSummary = Schema.Schema.Type<typeof ProfileSummarySchema>

export const SubscriptionSchema = Schema.StructWithRest(
  Schema.Struct({
    code: Schema.String.annotate({ description: 'The unique subscription code.' }),
    endDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The end date of a subscription.\n\nAfter this date the subscription will become expired. If this is a recurring\nsubscription which has not been cancelled then the account holder will be\nautomatically charged and a new subscription will be activated.\n\nSome subscriptions may not have an end date, in which case this\nproperty will not exist.\n',
      }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({ description: 'Unique identifier for the subscription.' }),
    ),
    isTrialPeriod: Schema.Boolean.annotate({
      description: 'True if a subscription is in its trial period, false if not.',
    }),
    planId: Schema.String.annotate({ description: 'The plan a subscription belongs to.' }),
    startDate: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The start date of a subscription.' }),
    status: Schema.Literals(['Active', 'Cancelled', 'Lapsed', 'Expired', 'None']).annotate({
      description: 'The status of a subscription.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['code', 'endDate', 'id', 'isTrialPeriod', 'planId', 'startDate', 'status'].includes(key),
    ),
  ),
)

export type Subscription = Schema.Schema.Type<typeof SubscriptionSchema>

export const AccountSchema = Schema.StructWithRest(
  Schema.Struct({
    address: Schema.optionalKey(AddressSchema),
    defaultPaymentInstrumentId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The id of the payment instrument to use by default for account transactions.\n\n **DEPRECATED** The property `defaultPaymentMethodId` is now preferred.\n',
      }),
    ),
    defaultPaymentMethodId: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The id of the payment method to use by default for account transactions.',
      }),
    ),
    emailVerified: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Whether the email address has been verified.\n\nUsers who receive an emailed verification url click the link to verify their email address.\n',
      }),
    ),
    entitlements: Schema.optionalKey(
      Schema.Array(EntitlementSchema).annotate({
        description: 'The list of entitlements to playback specific items.',
      }),
    ),
    firstName: Schema.optionalKey(
      Schema.String.annotate({ description: 'The first name of the account holder.' }),
    ),
    id: Schema.String.annotate({ description: 'The id of the account.' }),
    isFirstTimeSubscriber: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether the account has the very first subscription.',
      }),
    ),
    lastName: Schema.optionalKey(
      Schema.String.annotate({ description: 'The last name of the account holder.' }),
    ),
    marketingEnabled: Schema.Boolean.annotate({
      description: 'Whether the account has opted in or out of marketing material.',
    }),
    minRatingPlaybackGuard: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The classification rating defining the minimum rating level a user should be\nforced to enter the account pin code for playback. Anything at this rating\nlevel or above will require the pin for playback.\n\ne.g. AUOFLC-MA15+\n\nIf you want to disable this guard pass an empty string or `null`.\n',
      }),
    ),
    pinEnabled: Schema.Boolean.annotate({
      description: 'When an account level pin is defined this will be true.',
    }),
    primaryProfileId: Schema.String.annotate({ description: 'The id of the primary profile.' }),
    profiles: Schema.Array(ProfileSummarySchema).annotate({
      description: 'The list of profiles under this account.',
    }),
    segments: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'The segments an account has been placed under',
      }),
    ),
    subscriptionCode: Schema.String.annotate({
      description:
        'The active subscription code for an account.\n\nThe value of this should be passed to any endpoints accepting a `sub` query parameter.\n',
    }),
    subscriptions: Schema.optionalKey(
      Schema.Array(SubscriptionSchema).annotate({
        description: 'The list of subscriptions, if any, the account has signed up to.',
      }),
    ),
    trackingEnabled: Schema.Boolean.annotate({
      description: 'Whether usage tracking is associated with the account or anonymous.',
    }),
    usedFreeTrial: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether the account has used up their free trial period of a plan.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => ['email'].every((key) => key in input)))

export type Account = Schema.Schema.Type<typeof AccountSchema>

export const DeviceRegistrationWindowSchema = Schema.StructWithRest(
  Schema.Struct({
    endDate: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The end date of the current period.\n\nThis is based on the value of `startDate` plus the number of days defined by  `periodDays`.\n',
    }),
    limit: Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The maximum de/registrations that can be made in a period.',
    }),
    periodDays: Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of days a de/registration period runs for.',
    }),
    remaining: Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The remaining de/registrations that can be made in the current period.',
    }),
    startDate: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The start date of the current period.\n\nThis is based on the earliest device de/registrations in the past N days, where\nN is defined by `periodDays`.\n\nIf no device has been de/registered then start date will be from the current date.\n',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['endDate', 'limit', 'periodDays', 'remaining', 'startDate'].includes(key),
    ),
  ),
)

export type DeviceRegistrationWindow = Schema.Schema.Type<typeof DeviceRegistrationWindowSchema>

export const DeviceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.annotate({
      description: 'The unique identifier for this device e.g. serial number.',
    }),
    name: Schema.String.annotate({ description: 'The human recognisable name for this device.' }),
    registrationDate: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date this device was registered.' }),
    type: Schema.String.annotate({ description: 'The device type e.g. web_browser.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['id', 'name', 'registrationDate', 'type'].includes(key)),
  ),
)

export type Device = Schema.Schema.Type<typeof DeviceSchema>

export const AccountDevicesSchema = Schema.StructWithRest(
  Schema.Struct({
    deregistrationWindow: Schema.optionalKey(DeviceRegistrationWindowSchema),
    devices: Schema.Array(DeviceSchema).annotate({
      description: 'The array of registered playack devices.',
    }),
    maxRegistered: Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The maximum number of playback devices that can be registered\nunder an account at a single time.\n\nIf there is no maximum defined this value will be `-1`.\n',
    }),
    registrationWindow: Schema.optionalKey(DeviceRegistrationWindowSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['deregistrationWindow', 'devices', 'maxRegistered', 'registrationWindow'].includes(key),
    ),
  ),
)

export type AccountDevices = Schema.Schema.Type<typeof AccountDevicesSchema>

export const AccountNonceSchema = Schema.StructWithRest(
  Schema.Struct({ value: Schema.String.annotate({ description: 'The nonce value.' }) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['value'].includes(key))))

export type AccountNonce = Schema.Schema.Type<typeof AccountNonceSchema>

export const AccountTokenByCodeRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    code: Schema.String.annotate({ description: 'The generated device authorization code.' }),
    id: Schema.String.annotate({
      description: 'The unique identifier for the device e.g. serial number.',
    }),
    scopes: Schema.Array(Schema.Literals(['Catalog', 'Commerce', 'Settings', 'Playback'])).annotate(
      { description: 'The scope(s) of the token(s) required.' },
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['code', 'id', 'scopes'].includes(key)),
  ),
)

export type AccountTokenByCodeRequest = Schema.Schema.Type<typeof AccountTokenByCodeRequestSchema>

export const AccountTokenRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    cookieType: Schema.optionalKey(
      Schema.Literals(['Session', 'Persistent']).annotate({
        description:
          "If you specify a cookie type then a content filter cookie will be returned\nalong with the token(s). This is only intended for web based clients which\nneed to pass the cookies to a server to render a page based on the user's\ncontent filters e.g subscription code.\n\nIf type `Session` the cookie will be session based.\nIf type `Persistent` the cookie will have a medium term lifespan.\nIf undefined no cookies will be set.\n",
      }),
    ),
    email: Schema.String.annotate({ description: 'The email associated with the account.' }),
    password: Schema.String.annotate({ description: 'The password associated with the account.' }),
    scopes: Schema.Array(Schema.Literals(['Catalog', 'Commerce', 'Settings', 'Playback'])).annotate(
      {
        description:
          'The scope(s) of the tokens required.\nFor each scope listed an Account and Profile token of that scope will be returned\n',
      },
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['cookieType', 'email', 'password', 'scopes'].includes(key),
      ),
    ),
  )
  .annotate({ jsonSchemaExamples: [{ email: '', password: '', scopes: ['Catalog'] }] })

export type AccountTokenRequest = Schema.Schema.Type<typeof AccountTokenRequestSchema>

export const AccountUpdateRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    address: Schema.optionalKey(AddressSchema),
    defaultPaymentInstrumentId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The id of the payment instrument to use by default for account transactions.\n\n**DEPRECATED** The property `defaultPaymentMethodId` is now preferred.\n',
      }),
    ),
    defaultPaymentMethodId: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The id of the payment method to use by default for account transactions.',
      }),
    ),
    firstName: Schema.optionalKey(
      Schema.String.annotate({ description: 'The first name of the account holder.' }),
    ),
    lastName: Schema.optionalKey(
      Schema.String.annotate({ description: 'The last name of the account holder.' }),
    ),
    minRatingPlaybackGuard: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The classification rating defining the minimum rating level a user should be\nforced to enter the account pin code for playback. Anything at this rating\nlevel or above will require the pin for playback.\n\ne.g. AUOFLC-MA15+\n\nIf you want to disable this guard pass an empty string or `null`.\n',
      }),
    ),
    segments: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'The segments an account should be placed under',
      }),
    ),
    trackingEnabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether usage tracking is associated with an account or anonymous.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'address',
        'defaultPaymentInstrumentId',
        'defaultPaymentMethodId',
        'firstName',
        'lastName',
        'minRatingPlaybackGuard',
        'segments',
        'trackingEnabled',
      ].includes(key),
    ),
  ),
)

export type AccountUpdateRequest = Schema.Schema.Type<typeof AccountUpdateRequestSchema>

export const AddPaymentMethodRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    makeDefault: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Whether this payment method should become the account default when \nmaking purchases.\n\nNote that if this is the first payment method of type Card being added to an\naccount then it will become the default whether this property is true or false.\n',
      }),
    ),
    token: Schema.String.annotate({
      description:
        'The payment provider token representing a payment method, obtained by\nsubmitting payment method details to your third party provider.\n',
    }),
    type: Schema.Literal('Card').annotate({ description: 'The type of payment method.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['makeDefault', 'token', 'type'].includes(key)),
  ),
)

export type AddPaymentMethodRequest = Schema.Schema.Type<typeof AddPaymentMethodRequestSchema>

export const ClassificationSchema = (() => {
  const M0 = ClassificationSummarySchema
  const M1 = Schema.Struct({
    advisoryText: Schema.optionalKey(
      Schema.String.annotate({ description: 'Parental advisort text.' }),
    ),
    images: Schema.Record(
      Schema.String,
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
    ),
    level: Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The level of this classification when compared with its siblings.\nA higher level means a greater restriction.\nEach classification in a system should have a unique level.\n',
    }),
    system: Schema.String.annotate({
      description: 'The parent system code of the classification.',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type Classification = Schema.Schema.Type<typeof ClassificationSchema>

export const ThemeColorSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.String.annotate({ description: 'The name of the theme color.' }),
    opacity: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(1),
      ).annotate({
        description:
          'The opacity of the theme color from 0 to 1.\n\nWhen omitted, no opacity level is to be applied to the color, or in other words we\nassume the color has an opacity of 1\n',
      }),
    ),
    value: Schema.String.annotate({ description: 'The hex value of the theme color.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['name', 'opacity', 'value'].includes(key)),
  ),
)

export type ThemeColor = Schema.Schema.Type<typeof ThemeColorSchema>

export const ThemeSchema = Schema.StructWithRest(
  Schema.Struct({
    colors: Schema.Array(ThemeColorSchema).annotate({
      description: 'The list of colors defined for the theme.',
    }),
    type: Schema.Literals(['Background', 'Text', 'Custom']).annotate({
      description: 'The type of theme.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['colors', 'type'].includes(key))),
)

export type Theme = Schema.Schema.Type<typeof ThemeSchema>

export const AppConfigDisplaySchema = Schema.StructWithRest(
  Schema.Struct({
    themes: Schema.Array(ThemeSchema).annotate({
      description: 'An array of globally configured themes.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['themes'].includes(key))))

export type AppConfigDisplay = Schema.Schema.Type<typeof AppConfigDisplaySchema>

export const AppConfigGeneralSchema = Schema.StructWithRest(
  Schema.Struct({
    currencyCode: Schema.optionalKey(
      Schema.String.annotate({ description: 'The currency code to target.' }),
    ),
    customFields: Schema.optionalKey(
      Schema.Unknown.annotate({ description: 'A map of custom configuration fields.' }),
    ),
    defaultTimeZone: Schema.optionalKey(
      Schema.String.annotate({ description: 'The default time zone of the site. e.g. "Etc/GMT"' }),
    ),
    facebookAppId: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The Facebook application id associated with an environment.',
      }),
    ),
    gaToken: Schema.optionalKey(
      Schema.String.annotate({
        description: 'A Google Analytics token to track applicaton user events.',
      }),
    ),
    itemImageTypes: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({
        description: 'A map of default item image types where the key is the item types.',
      }),
    ),
    mandatorySignIn: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether to require sign in for customers to access content.',
      }),
    ),
    maxUserRating: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The maximum value allowed for user ratings.',
      }),
    ),
    stripeKey: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The public Stripe key to use for payment transactions.',
      }),
    ),
    websiteUrl: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'The url of the primary website.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'currencyCode',
        'customFields',
        'defaultTimeZone',
        'facebookAppId',
        'gaToken',
        'itemImageTypes',
        'mandatorySignIn',
        'maxUserRating',
        'stripeKey',
        'websiteUrl',
      ].includes(key),
    ),
  ),
)

export type AppConfigGeneral = Schema.Schema.Type<typeof AppConfigGeneralSchema>

export const LanguageSchema = Schema.StructWithRest(
  Schema.Struct({
    code: Schema.String.annotate({
      description:
        'The ISO language code of the language e.g. "en-US".\nSee https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes\n',
    }),
    label: Schema.String.annotate({ description: 'Display label for the language.' }),
    title: Schema.String.annotate({ description: 'Display title for the language.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['code', 'label', 'title'].includes(key)),
  ),
)

export type Language = Schema.Schema.Type<typeof LanguageSchema>

export const AppConfigI18nSchema = Schema.StructWithRest(
  Schema.Struct({
    languages: Schema.Array(LanguageSchema).annotate({
      description: 'An array of available languages.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['languages'].includes(key))),
)

export type AppConfigI18n = Schema.Schema.Type<typeof AppConfigI18nSchema>

export const AppConfigLinearSchema = Schema.StructWithRest(
  Schema.Struct({
    scheduleCacheMaxAgeMinutes: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The maximum minutes of schedule cache time.',
      }),
    ),
    viewingWindowDaysAfter: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Number of available upcoming day schedules.',
      }),
    ),
    viewingWindowDaysBefore: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Number of available day schedules in the past.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['scheduleCacheMaxAgeMinutes', 'viewingWindowDaysAfter', 'viewingWindowDaysBefore'].includes(
        key,
      ),
    ),
  ),
)

export type AppConfigLinear = Schema.Schema.Type<typeof AppConfigLinearSchema>

export const OfferSchema = (() => {
  const M0 = OfferRightsSchema
  const M1 = Schema.Struct({
    availability: Schema.Literals(['Available', 'ComingSoon']),
    customFields: Schema.optionalKey(
      Schema.Unknown.annotate({
        description: 'A map of custom fields defined by a curator for an offer.',
      }),
    ),
    endDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    id: Schema.optionalKey(Schema.String),
    name: Schema.optionalKey(Schema.String),
    price: Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
    startDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    subscriptionCode: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The code of the subscription this offer is offered under, if any.',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type Offer = Schema.Schema.Type<typeof OfferSchema>

export const ItemSummarySchema = Schema.Struct({
  advisoryText: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Advisory text about this item, related to the classification',
    }),
  ),
  availableEpisodeCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of available episodes in the season, if the item is a season.',
    }),
  ),
  availableSeasonCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of available seasons in the show, if the item is a show.',
    }),
  ),
  averageUserRating: Schema.optionalKey(
    Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
      description:
        'The average user rating.\nWhen based on user ratings from our system this will be out of 10.\n',
    }),
  ),
  badge: Schema.optionalKey(Schema.String.annotate({ description: 'The badge this item has.' })),
  channelShortCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'The channel short code, if the item is a channel.' }),
  ),
  classification: Schema.optionalKey(ClassificationSummarySchema),
  contextualTitle: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A contextually relative title to display after a parent title.\nMostly applicable to Season, Episode and Trailer.\n',
    }),
  ),
  customFields: Schema.optionalKey(
    Schema.Unknown.annotate({
      description: 'A map of custom fields defined by a curator for an item.',
    }),
  ),
  customId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A custom identifier for this item.\nFor example the id for this item under a different content system.\n',
    }),
  ),
  duration: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: 'The duration of the media in seconds.',
    }),
  ),
  episodeCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of episodes in the season, if the item is a season.',
    }),
  ),
  episodeName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The full name of an episode.' }),
  ),
  episodeNumber: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of an episode, if the item is an episode.',
    }),
  ),
  genres: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The array of genres this item belongs to.',
    }),
  ),
  hasClosedCaptions: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether closed captioning is available.' }),
  ),
  id: Schema.String.annotate({ description: 'Unique identifier for an Item' }),
  images: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
    ),
  ),
  offers: Schema.optionalKey(
    Schema.Array(OfferSchema).annotate({
      description: 'The array of available offers for this item.',
    }),
  ),
  path: Schema.String.annotate({
    description:
      'The path to the detail page of this item. Can be used to load the item detail page via the /page endpoint.',
  }),
  releaseYear: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The year this item was released',
    }),
  ),
  scopes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'The scopes for this item' }),
  ),
  seasonId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The identifier of the season this item belongs to, if the item is an episode.',
    }),
  ),
  seasonNumber: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of a season, if the item is a season.',
    }),
  ),
  shortDescription: Schema.optionalKey(
    Schema.String.annotate({ description: 'A truncated description of the item' }),
  ),
  showId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The identifier of the show this item belongs to, if the item is a season or episode.',
    }),
  ),
  showTitle: Schema.optionalKey(Schema.String),
  subtype: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Subtype of the item. Mainly used to identify different types when `type`\nis `customAsset`\n',
    }),
  ),
  tagline: Schema.optionalKey(Schema.String.annotate({ description: 'The tagline of the item' })),
  themes: Schema.optionalKey(
    Schema.Array(ThemeSchema).annotate({ description: 'Gets themes associated with the item' }),
  ),
  title: Schema.String.annotate({ description: 'The display title of the item.' }),
  type: Schema.Literals([
    'movie',
    'show',
    'season',
    'episode',
    'program',
    'link',
    'trailer',
    'channel',
    'customAsset',
  ]).annotate({ description: 'The type of item' }),
  watchPath: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The path to watch this item, if the item is a watchable type, e.g. a `movie`, `program` and `episode`.',
    }),
  ),
})

export type ItemSummary = Schema.Schema.Type<typeof ItemSummarySchema>

export const ContinueWatchingListDataExpansionSchema = Schema.StructWithRest(
  Schema.Struct({
    episode: Schema.optionalKey(ItemSummarySchema),
    season: Schema.optionalKey(ItemSummarySchema),
    show: Schema.optionalKey(ItemSummarySchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['episode', 'season', 'show'].includes(key)),
  ),
)

export type ContinueWatchingListDataExpansion = Schema.Schema.Type<
  typeof ContinueWatchingListDataExpansionSchema
>

export const ContinueWatchingListDataSchema = Schema.StructWithRest(
  Schema.Struct({
    itemInclusions: Schema.optionalKey(
      Schema.Record(Schema.String, ContinueWatchingListDataExpansionSchema).annotate({
        description:
          'Object where keys are itemIds for the items in the list and values are objects\ncontaining additional items (either episode/season/show) that were requested\nin the "include" query option.\n\nFor example if you request the ContinueWatching list with "season" items in\nthe list, you can specify `include=episode` and then the specific next episode\nwill be returned in this object.\n',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['itemInclusions'].includes(key)),
    ),
  )
  .annotate({ description: 'List data for ContinueWatching List' })

export type ContinueWatchingListData = Schema.Schema.Type<typeof ContinueWatchingListDataSchema>

export const ListDataSchema = Schema.StructWithRest(
  Schema.Struct({ ContinueWatching: Schema.optionalKey(ContinueWatchingListDataSchema) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['ContinueWatching'].includes(key)),
    ),
  )
  .annotate({
    description:
      'Extra data to accompany ItemList content. The (single) key in the object is\nthe list name and the data changes depending on the list\n',
  })

export type ListData = Schema.Schema.Type<typeof ListDataSchema>

export const PaginationAuthSchema = Schema.Struct({
  scope: Schema.Literals(['Catalog', 'Commerce', 'Settings']).annotate({
    description: 'The token scope required.',
  }),
  type: Schema.Literals(['UserAccount', 'UserProfile']).annotate({
    description: 'The token type required to load the list.',
  }),
})

export type PaginationAuth = Schema.Schema.Type<typeof PaginationAuthSchema>

export const PaginationOptionsSchema = Schema.StructWithRest(
  Schema.Struct({
    completed: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Items filtered by whether they've been fully watched or not.\n\nOnly available on the `/account/profile/watched/list` endpoint currently.\n",
      }),
    ),
    itemType: Schema.optionalKey(
      Schema.Literals([
        'movie',
        'show',
        'season',
        'episode',
        'program',
        'link',
        'trailer',
        'channel',
        'customAsset',
      ]).annotate({ description: 'Specific item type filter.' }),
    ),
    maxRating: Schema.optionalKey(
      Schema.String.annotate({
        description: "The maximum rating (inclusive) of items returned, e.g. 'AUOFLC-PG'.",
      }),
    ),
    order: Schema.optionalKey(
      Schema.Literals(['asc', 'desc']).annotate({ description: 'The applied sort order if any.' }),
    ),
    orderBy: Schema.optionalKey(
      Schema.Literals(['a-z', 'release-year', 'date-added']).annotate({
        description: 'The applied sort ordering property if any.',
      }),
    ),
    pageSize: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The number of items to return in a list page.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['completed', 'itemType', 'maxRating', 'order', 'orderBy', 'pageSize'].includes(key),
    ),
  ),
)

export type PaginationOptions = Schema.Schema.Type<typeof PaginationOptionsSchema>

export const PaginationSchema = Schema.StructWithRest(
  Schema.Struct({
    authorization: Schema.optionalKey(PaginationAuthSchema),
    next: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Path to load next page of data, or null if not available',
      }),
    ),
    options: Schema.optionalKey(PaginationOptionsSchema),
    page: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description:
        'The current page number.\n\nA value of 0 indicates that the fist page has not yet been loaded. This is\nuseful when wanting to return the paging metadata to indicate how to\nload in the first page.\n',
    }),
    previous: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Path to load previous page of data, or null if not available.',
      }),
    ),
    size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(-1)).annotate({
        description:
          'The current page size.\n\nA value of -1 indicates that the size has not yet been determined. This may\narise when embedding secure list pagination info in a page which must be cached\nby a CDN. For example a Bookmarks list.\n',
      }),
    ),
    total: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(-1)).annotate({
      description:
        'The total number of pages available given the current page size.\n\nA value of -1 indicates that the total has not yet been determined. This may\narise when embedding secure list pagination info in a page which must be cached\nby a CDN. For example a Bookmarks list.\n',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['authorization', 'next', 'options', 'page', 'previous', 'size', 'total'].includes(key),
    ),
  ),
)

export type Pagination = Schema.Schema.Type<typeof PaginationSchema>

export const ItemListSchema = Schema.StructWithRest(
  Schema.Struct({
    customFields: Schema.optionalKey(
      Schema.Unknown.annotate({
        description: 'A map of custom fields defined by a curator for a list.',
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({ description: 'A full description of this list.' }),
    ),
    id: Schema.String.annotate({ description: 'The id of this list' }),
    images: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
    ),
    itemTypes: Schema.optionalKey(
      Schema.Array(
        Schema.Literals([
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
      ).annotate({ description: 'The types of items in the list' }),
    ),
    items: Schema.Array(ItemSummarySchema).annotate({ description: 'A list of items' }),
    listData: Schema.optionalKey(ListDataSchema),
    paging: PaginationSchema,
    parameter: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'If this list is parameterized, then this contains the parameter of the list in the format `name:value`.\nFor example the Movies Genre list will take a parameter `genre` with a given value. e.g. `genre:action` or `genre:drama`.',
      }),
    ),
    path: Schema.String.annotate({ description: 'The path of this list' }),
    shortDescription: Schema.optionalKey(
      Schema.String.annotate({ description: 'A short description of this list.' }),
    ),
    size: Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The total size of the list',
    }),
    tagline: Schema.optionalKey(
      Schema.String.annotate({ description: 'The tagline of the item.' }),
    ),
    themes: Schema.optionalKey(Schema.Array(ThemeSchema)),
    title: Schema.optionalKey(Schema.String.annotate({ description: 'The title of this list' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'customFields',
          'description',
          'id',
          'images',
          'itemTypes',
          'items',
          'listData',
          'paging',
          'parameter',
          'path',
          'shortDescription',
          'size',
          'tagline',
          'themes',
          'title',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A pageable list of items.' })

export type ItemList = Schema.Schema.Type<typeof ItemListSchema>

export const NavContentSchema = Schema.Struct({
  imageType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The image type to target when rendering items of the list.\n\ne.g wallpaper, poster, hero3x1, logo.\n',
    }),
  ),
  list: Schema.optionalKey(ItemListSchema),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'The title of the embedded navigation content.' }),
  ),
})

export type NavContent = Schema.Schema.Type<typeof NavContentSchema>

type NavEntryType = {
  children?: readonly NavEntryType[]
  content?: Schema.Schema.Type<typeof NavContentSchema>
  customFields?: { [key: string]: unknown }
  depth: number
  featured?: boolean
  icon?: string
  label?: string
  path?: string
}

export const NavEntrySchema: Schema.Codec<NavEntryType, unknown> = Schema.StructWithRest(
  Schema.Struct({
    children: Schema.optionalKey(
      Schema.Array(Schema.suspend(() => NavEntrySchema)).annotate({
        description: 'Child nav entries.',
      }),
    ),
    content: Schema.optionalKey(NavContentSchema),
    customFields: Schema.optionalKey(
      Schema.Unknown.annotate({
        description: 'A map of custom fields defined by a curator for a nav entry.',
      }),
    ),
    depth: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: 'The depth of the NavEntry (top level is 0)',
    }),
    featured: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'True if this is a featured menu item.\n\nFeatured menu items may have a more prominent presentation than others in the navigation.\n',
      }),
    ),
    icon: Schema.optionalKey(
      Schema.String.annotate({ description: 'The icon for this nav entry.' }),
    ),
    label: Schema.optionalKey(
      Schema.String.annotate({ description: 'The text label for this nav entry.' }),
    ),
    path: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The path this nav entry links to.\nMay be undefined if the nav entry is not clickable e.g. a nav heading.\nIf the value begins with `http` then it's an external url.\n",
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'children',
        'content',
        'customFields',
        'depth',
        'featured',
        'icon',
        'label',
        'path',
      ].includes(key),
    ),
  ),
)

export type NavEntry = Schema.Schema.Type<typeof NavEntrySchema>

export const NavigationSchema = Schema.StructWithRest(
  Schema.Struct({
    account: Schema.optionalKey(NavEntrySchema),
    copyright: Schema.optionalKey(
      Schema.String.annotate({ description: 'Copyright information.' }),
    ),
    customFields: Schema.optionalKey(
      Schema.Unknown.annotate({
        description: 'A map of custom fields defined by a curator for navigation.',
      }),
    ),
    footer: Schema.optionalKey(NavEntrySchema),
    header: Schema.Array(NavEntrySchema).annotate({ description: 'The header navigation.' }),
    mobile: Schema.optionalKey(NavEntrySchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['account', 'copyright', 'customFields', 'footer', 'header', 'mobile'].includes(key),
    ),
  ),
)

export type Navigation = Schema.Schema.Type<typeof NavigationSchema>

export const AppConfigPlaybackSchema = Schema.StructWithRest(
  Schema.Struct({
    chainPlayCountdown: Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The number of seconds before autoplay of next video.\n\nIf set to 0 there will be no autoplay.\n',
    }),
    chainPlaySqueezeback: Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The number of seconds before the end of playback when the current video\nshould be minimized and user options are presented within the video player.\n\nIf set to 0 there will be no squeezeback.\n',
    }),
    chainPlayTimeout: Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The number of minutes of user inactivity before autoplay is paused.\n\nIf set to 0 there will be no autoplay timeout.\n',
    }),
    heartbeatFrequency: Schema.Number.check(Schema.isInt32()).annotate({
      description: 'How often a heartbeat should be renewed during playback.',
    }),
    viewEventPoints: Schema.Array(
      Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
    ).annotate({
      description:
        'An array of percentage points in which to fire off plabyack view events.\nFor example a value of 0.5 would indicate that an event should be\nfired when the user is half way through the video.\nOften known as quartiles when four equaly spread event points.\n',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'chainPlayCountdown',
        'chainPlaySqueezeback',
        'chainPlayTimeout',
        'heartbeatFrequency',
        'viewEventPoints',
      ].includes(key),
    ),
  ),
)

export type AppConfigPlayback = Schema.Schema.Type<typeof AppConfigPlaybackSchema>

export const PageSummarySchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'Unique identifier for the page.' }),
  isStatic: Schema.Boolean.annotate({
    description:
      "True if this page is static and doesn't have any dynamic content to load.\n\nStatic pages don't need to go back to the page endpoint to load page content\ninstead the page summary loaded with the sitemap should be enough to determine\nthe page template type and render based on this.\n",
  }),
  isSystemPage: Schema.Boolean.annotate({
    description:
      "True if this page is a system page type.\n\n**DEPRECATED** This property doesn't have any real use in client applications\nanymore so shouldn't be used. It especially shouldn't be used to determine if\na page is static or not. Use the `isStatic` property instead.\n",
  }),
  key: Schema.optionalKey(
    Schema.String.annotate({ description: 'Key used to lookup a known page.' }),
  ),
  path: Schema.String.annotate({ description: 'Unique path for the page.' }),
  template: Schema.String.annotate({
    description: 'Identifier for of the page template to render this page.',
  }),
  title: Schema.String.annotate({ description: 'Title of the page.' }),
})

export type PageSummary = Schema.Schema.Type<typeof PageSummarySchema>

export const PlanSchema = Schema.StructWithRest(
  Schema.Struct({
    alias: Schema.String.annotate({ description: 'An alias for a plan.' }),
    benefits: Schema.Array(Schema.String).annotate({
      description: 'The list of benefits to display for a plan.',
    }),
    billingPeriodFrequency: Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Given the `billingPeriodType` this is how frequently it will run. e.g. every 2 weeks.',
    }),
    billingPeriodType: Schema.Literals(['day', 'week', 'month', 'year', 'none']).annotate({
      description: 'The type of billing period used.',
    }),
    currency: Schema.String.annotate({ description: 'The currency a plan is offered in.' }),
    customFields: Schema.optionalKey(
      Schema.Unknown.annotate({
        description: 'A map of custom fields defined by a curator for a plan.',
      }),
    ),
    hasTrialPeriod: Schema.Boolean.annotate({
      description: 'True if a plan has a trial period, false if not.',
    }),
    id: Schema.String.annotate({ description: 'The identifier of a plan.' }),
    isActive: Schema.Boolean.annotate({
      description: 'True if a plan is active, false if its retired.',
    }),
    isFeatured: Schema.Boolean.annotate({
      description: 'True if a plan should be highlighted as featured, false if not.',
    }),
    isPrivate: Schema.Boolean.annotate({
      description:
        'True if a plan should not be presented in the primary plan options, false if not.',
    }),
    price: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ).annotate({ description: 'The price of a plan. If a free plan then undefined.' }),
    ),
    revenueType: Schema.Literals(['TVOD', 'SVOD']).annotate({
      description: 'The revenue type a plan targets.',
    }),
    subscriptionCode: Schema.String.annotate({
      description: 'The subscription code a plan targets.',
    }),
    tagline: Schema.String.annotate({ description: 'The short tagline for a plan.' }),
    termsAndConditions: Schema.String.annotate({
      description: 'The terms and conditions for a plan.',
    }),
    title: Schema.String.annotate({ description: 'The title of a plan.' }),
    trialPeriodDays: Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'How many days a trial period runs for a plan. Only valid if `hasTrialPeriod` is true.',
    }),
    type: Schema.Literals(['Free', 'Subscription']).annotate({ description: 'The type of plan.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'alias',
        'benefits',
        'billingPeriodFrequency',
        'billingPeriodType',
        'currency',
        'customFields',
        'hasTrialPeriod',
        'id',
        'isActive',
        'isFeatured',
        'isPrivate',
        'price',
        'revenueType',
        'subscriptionCode',
        'tagline',
        'termsAndConditions',
        'title',
        'trialPeriodDays',
        'type',
      ].includes(key),
    ),
  ),
)

export type Plan = Schema.Schema.Type<typeof PlanSchema>

export const AppConfigSubscriptionSchema = Schema.StructWithRest(
  Schema.Struct({
    plans: Schema.optionalKey(
      Schema.Array(PlanSchema).annotate({
        description: 'The available public plans a user can subscribe to.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['plans'].includes(key))))

export type AppConfigSubscription = Schema.Schema.Type<typeof AppConfigSubscriptionSchema>

export const AppConfigSchema = Schema.StructWithRest(
  Schema.Struct({
    classification: Schema.optionalKey(
      Schema.Record(Schema.String, ClassificationSchema).annotate({
        description: 'The map of classification ratings.',
      }),
    ),
    display: Schema.optionalKey(AppConfigDisplaySchema),
    general: Schema.optionalKey(AppConfigGeneralSchema),
    i18n: Schema.optionalKey(AppConfigI18nSchema),
    linear: Schema.optionalKey(AppConfigLinearSchema),
    navigation: Schema.optionalKey(NavigationSchema),
    playback: Schema.optionalKey(AppConfigPlaybackSchema),
    sitemap: Schema.optionalKey(Schema.Array(PageSummarySchema)),
    subscription: Schema.optionalKey(AppConfigSubscriptionSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'classification',
        'display',
        'general',
        'i18n',
        'linear',
        'navigation',
        'playback',
        'sitemap',
        'subscription',
      ].includes(key),
    ),
  ),
)

export type AppConfig = Schema.Schema.Type<typeof AppConfigSchema>

export const BookmarkSchema = Schema.StructWithRest(
  Schema.Struct({
    creationDate: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date the bookmark was created.' }),
    itemId: Schema.String.annotate({ description: 'The id of the item bookmarked.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['creationDate', 'itemId'].includes(key)),
  ),
)

export type Bookmark = Schema.Schema.Type<typeof BookmarkSchema>

export const BtPlanListItemSchema = Schema.StructWithRest(
  Schema.Struct({
    amount: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ).annotate({ description: 'The price of a plan. If a free plan then undefined.' }),
    ),
    ctaText: Schema.String.annotate({ description: 'The textual description.' }),
    currency: Schema.String.annotate({ description: 'The currency a plan is offered in.' }),
    description: Schema.String.annotate({ description: 'The textual description.' }),
    ees07PlanDescription: Schema.optionalKey(Schema.String),
    ees07PlanTitle: Schema.optionalKey(Schema.String),
    ees07Title: Schema.optionalKey(Schema.String),
    headerText: Schema.String.annotate({ description: 'The textual description.' }),
    heroText: Schema.String.annotate({ description: 'The textual description.' }),
    id: Schema.String.annotate({ description: 'The identifier of a plan.' }),
    interval: Schema.optionalKey(
      Schema.Literals(['day', 'week', 'month', 'year', 'none']).annotate({
        description: 'The type of billing period used.',
      }),
    ),
    intervalCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Given the `interval` this is how frequently it will run. e.g. every 2 weeks.',
      }),
    ),
    longText: Schema.String.annotate({ description: 'The textual description.' }),
    nickname: Schema.String.annotate({ description: 'The title of a plan.' }),
    noThanksText: Schema.optionalKey(Schema.String),
    product: Schema.String.annotate({ description: 'The product of a plan.' }),
    switchingText: Schema.optionalKey(Schema.String),
    termsAndConditionsItunes: Schema.optionalKey(Schema.String),
    termsAndConditionsStripe: Schema.optionalKey(Schema.String),
    trialPeriodDays: Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'How many days a trial period runs for a plan. Only valid if `hasTrialPeriod` is true.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'amount',
        'ctaText',
        'currency',
        'description',
        'ees07PlanDescription',
        'ees07PlanTitle',
        'ees07Title',
        'headerText',
        'heroText',
        'id',
        'interval',
        'intervalCount',
        'longText',
        'nickname',
        'noThanksText',
        'product',
        'switchingText',
        'termsAndConditionsItunes',
        'termsAndConditionsStripe',
        'trialPeriodDays',
      ].includes(key),
    ),
  ),
)

export type BtPlanListItem = Schema.Schema.Type<typeof BtPlanListItemSchema>

export const BtPlansSchema = Schema.StructWithRest(
  Schema.Struct({
    plans: Schema.Array(BtPlanListItemSchema).annotate({
      description: 'The list of available plans.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['plans'].includes(key))))

export type BtPlans = Schema.Schema.Type<typeof BtPlansSchema>

export const BtValidateTokenResponseSchema = Schema.Struct({})

export type BtValidateTokenResponse = Schema.Schema.Type<typeof BtValidateTokenResponseSchema>

export const ChangePasswordRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    password: Schema.String.annotate({ description: 'The new password for the account.' }),
    profileToken: Schema.String.annotate({ description: 'The ITV profile token.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['password', 'profileToken'].includes(key)),
  ),
)

export type ChangePasswordRequest = Schema.Schema.Type<typeof ChangePasswordRequestSchema>

export const ChangePinRequestSchema = Schema.StructWithRest(
  Schema.Struct({ pin: Schema.String.annotate({ description: 'The new pin to set.' }) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['pin'].includes(key))))

export type ChangePinRequest = Schema.Schema.Type<typeof ChangePinRequestSchema>

export const PersonSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'The name of the person.' }),
  path: Schema.String.annotate({ description: 'The path to the person' }),
})

export type Person = Schema.Schema.Type<typeof PersonSchema>

export const CreditSchema = (() => {
  const M0 = PersonSchema
  const M1 = Schema.Struct({
    character: Schema.optionalKey(
      Schema.String.annotate({ description: 'The name of the character.' }),
    ),
    role: Schema.Literals([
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
    ]).annotate({ description: 'The type of role the credit performed, e.g. actor.' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type Credit = Schema.Schema.Type<typeof CreditSchema>

export const DeviceAuthorizationCodeSchema = Schema.StructWithRest(
  Schema.Struct({
    code: Schema.String.annotate({ description: 'The generated device authorization code.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['code'].includes(key))))

export type DeviceAuthorizationCode = Schema.Schema.Type<typeof DeviceAuthorizationCodeSchema>

export const DeviceRegistrationRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.annotate({
      description: 'The unique identifier for this device e.g. serial number.',
    }),
    name: Schema.String.annotate({ description: 'A human recognisable name for this device.' }),
    type: Schema.String.annotate({ description: 'The device type e.g. web_browser.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['id', 'name', 'type'].includes(key)),
  ),
)

export type DeviceRegistrationRequest = Schema.Schema.Type<typeof DeviceRegistrationRequestSchema>

export const EeBtEligibilitySchema = Schema.StructWithRest(
  Schema.Struct({
    eligible: Schema.Boolean.annotate({ description: 'Whether or not user is eligible' }),
    plan: Schema.optionalKey(Schema.String.annotate({ description: 'The identifier of a plan.' })),
    source: Schema.optionalKey(Schema.String.annotate({ description: 'Stripe etc.' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['eligible', 'plan', 'source'].includes(key)),
  ),
)

export type EeBtEligibility = Schema.Schema.Type<typeof EeBtEligibilitySchema>

export const EeCreatePinRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    accessToken: Schema.String.annotate({
      description: 'EE API authorization Token received from GET /ee/token/create.',
    }),
    msisdn: Schema.String.annotate({ description: 'The msisdn.' }),
    trackingHeader: Schema.optionalKey(Schema.String.annotate({ description: 'trackingHeader' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['accessToken', 'msisdn', 'trackingHeader'].includes(key)),
    ),
  )
  .annotate({
    jsonSchemaExamples: [
      {
        accessToken: 'wxg0fG4GQjBQVjAT0AhKxSkrxFbs',
        msisdn: '447931234567',
        trackingHeader: '1234E682-2C74-46A4-B8B3-5BBD3B3E165D',
      },
    ],
  })

export type EeCreatePinRequest = Schema.Schema.Type<typeof EeCreatePinRequestSchema>

export const EeCreatePinResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    pinReference: Schema.String.annotate({ description: 'The pinReference.' }),
    trackingHeader: Schema.String.annotate({ description: 'trackingHeader' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['pinReference', 'trackingHeader'].includes(key)),
  ),
)

export type EeCreatePinResponse = Schema.Schema.Type<typeof EeCreatePinResponseSchema>

export const EeCreateTokenResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    accessToken: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The authentication token for later use to call EE endpoints.',
      }),
    ),
    expiresIn: Schema.optionalKey(Schema.Number),
    tokenType: Schema.optionalKey(Schema.String),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => ['token'].every((key) => key in input)),
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['accessToken', 'expiresIn', 'tokenType'].includes(key)),
  ),
)

export type EeCreateTokenResponse = Schema.Schema.Type<typeof EeCreateTokenResponseSchema>

export const EeIdentityRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    accessToken: Schema.String.annotate({
      description: 'EE API authorization Token received from GET /ee/token/create.',
    }),
    sessionId: Schema.String.annotate({
      description: 'The sessionId returned in the ee/session response.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['accessToken', 'sessionId'].includes(key)),
    ),
  )
  .annotate({
    jsonSchemaExamples: [
      {
        accessToken: 'wxg0fG4GQjBQVjAT0AhKxSkrxFbs',
        sessionId: '7897E682-2C74-46A4-B8B3-5BBD3B3E165D',
      },
    ],
  })

export type EeIdentityRequest = Schema.Schema.Type<typeof EeIdentityRequestSchema>

export const EeIdentityResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    brand: Schema.optionalKey(Schema.String.annotate({ description: 'The operator brand.' })),
    brandCode: Schema.optionalKey(Schema.String.annotate({ description: 'The brand code.' })),
    msisdn: Schema.String.annotate({ description: 'The msisdn.' }),
    trackingHeader: Schema.String.annotate({ description: 'trackingHeader' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['brand', 'brandCode', 'msisdn', 'trackingHeader'].includes(key),
    ),
  ),
)

export type EeIdentityResponse = Schema.Schema.Type<typeof EeIdentityResponseSchema>

export const EeOfferItemSchema = Schema.StructWithRest(
  Schema.Struct({ name: Schema.String.annotate({ description: 'The identifier of an offer.' }) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['name'].includes(key))))

export type EeOfferItem = Schema.Schema.Type<typeof EeOfferItemSchema>

export const EeOffersRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    accessToken: Schema.String.annotate({
      description: 'EE API authorization Token received from GET /ee/token/create.',
    }),
    msisdn: Schema.String.annotate({ description: 'The msisdn.' }),
    trackingHeader: Schema.optionalKey(Schema.String.annotate({ description: 'trackingHeader.' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['accessToken', 'msisdn', 'trackingHeader'].includes(key)),
    ),
  )
  .annotate({
    jsonSchemaExamples: [
      {
        accessToken: 'wxg0fG4GQjBQVjAT0AhKxSkrxFbs',
        msisdn: '447931234567',
        trackingHeader: '1234E682-2C74-46A4-B8B3-5BBD3B3E165D',
      },
    ],
  })

export type EeOffersRequest = Schema.Schema.Type<typeof EeOffersRequestSchema>

export const EeOffersResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    eligibleOffers: Schema.Array(EeOfferItemSchema).annotate({
      description: 'The list of eligible offers.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['eligibleOffers'].includes(key))),
)

export type EeOffersResponse = Schema.Schema.Type<typeof EeOffersResponseSchema>

export const EePlanListItemSchema = Schema.StructWithRest(
  Schema.Struct({
    amount: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ).annotate({ description: 'The price of a plan. If a free plan then undefined.' }),
    ),
    ctaText: Schema.String.annotate({ description: 'The textual description.' }),
    currency: Schema.String.annotate({ description: 'The currency a plan is offered in.' }),
    description: Schema.String.annotate({ description: 'The textual description.' }),
    headerText: Schema.String.annotate({ description: 'The textual description.' }),
    heroText: Schema.String.annotate({ description: 'The textual description.' }),
    id: Schema.String.annotate({ description: 'The identifier of a plan.' }),
    interval: Schema.optionalKey(
      Schema.Literals(['day', 'week', 'month', 'year', 'none']).annotate({
        description: 'The type of billing period used.',
      }),
    ),
    intervalCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Given the `interval` this is how frequently it will run. e.g. every 2 weeks.',
      }),
    ),
    longText: Schema.String.annotate({ description: 'The textual description.' }),
    nickname: Schema.String.annotate({ description: 'The title of a plan.' }),
    product: Schema.String.annotate({ description: 'The product of a plan.' }),
    trialPeriodDays: Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'How many days a trial period runs for a plan. Only valid if `hasTrialPeriod` is true.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'amount',
        'ctaText',
        'currency',
        'description',
        'headerText',
        'heroText',
        'id',
        'interval',
        'intervalCount',
        'longText',
        'nickname',
        'product',
        'trialPeriodDays',
      ].includes(key),
    ),
  ),
)

export type EePlanListItem = Schema.Schema.Type<typeof EePlanListItemSchema>

export const EePlansSchema = Schema.StructWithRest(
  Schema.Struct({
    plans: Schema.Array(EePlanListItemSchema).annotate({
      description: 'The list of available plans.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['plans'].includes(key))))

export type EePlans = Schema.Schema.Type<typeof EePlansSchema>

export const EeSessionIdRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    accessToken: Schema.String.annotate({
      description: 'EE API authorization Token received from GET /ee/token/create.',
    }),
    clientIP: Schema.String.annotate({ description: 'The IP address of the requesting device.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['accessToken', 'clientIP'].includes(key)),
    ),
  )
  .annotate({
    jsonSchemaExamples: [{ accessToken: 'xxxDDxBoHnNG1qYWutsRqE0dHxxx', clientIP: '123.456.789' }],
  })

export type EeSessionIdRequest = Schema.Schema.Type<typeof EeSessionIdRequestSchema>

export const EeSessionIdResponseSchema = Schema.StructWithRest(
  Schema.Struct({ sessionId: Schema.String.annotate({ description: 'The assigned SessionId.' }) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['sessionId'].includes(key))),
)

export type EeSessionIdResponse = Schema.Schema.Type<typeof EeSessionIdResponseSchema>

export const EeValidatePinRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    accessToken: Schema.String.annotate({
      description: 'EE API authorization Token received from GET /ee/token/create.',
    }),
    pin: Schema.String.annotate({ description: 'The pin entered by a user. 6 digits' }),
    pinReference: Schema.String.annotate({ description: 'The pinReference.' }),
    trackingHeader: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Tracking header to be able to search logs for a specific user requests. If not provided it will be generated. FE should store it for later user.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['accessToken', 'pin', 'pinReference', 'trackingHeader'].includes(key),
      ),
    ),
  )
  .annotate({
    jsonSchemaExamples: [
      {
        accessToken: 'wxg0fG4GQjBQVjAT0AhKxSkrxFbs',
        pin: '123456',
        pinReference: '9897222307534',
        trackingHeader: '1234E682-2C74-46A4-B8B3-5BBD3B3E165D',
      },
    ],
  })

export type EeValidatePinRequest = Schema.Schema.Type<typeof EeValidatePinRequestSchema>

export const EeValidatePinResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    pinValid: Schema.optionalKey(Schema.String.annotate({ description: 'The validation status.' })),
    trackingHeader: Schema.String.annotate({ description: 'trackingHeader' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => ['validationStatus'].every((key) => key in input)),
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['pinValid', 'trackingHeader'].includes(key)),
  ),
)

export type EeValidatePinResponse = Schema.Schema.Type<typeof EeValidatePinResponseSchema>

export const ItemClipFileSchema = Schema.Struct({
  channels: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of audio channels.',
    }),
  ),
  deliveryType: Schema.Literals(['Stream', 'Progressive', 'Download']).annotate({
    description: 'The way in which the media file is delivered.',
  }),
  drm: Schema.String.annotate({
    description: "The type of drm used to encrypt the media. 'None' if unencrypted.",
  }),
  format: Schema.String.annotate({ description: 'The format the media was encoded in.' }),
  height: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The height of the video media.',
  }),
  language: Schema.String.annotate({ description: "The language code for the media, e.g. 'en'." }),
  name: Schema.String.annotate({ description: 'The name of the media file.' }),
  resolution: Schema.Literals(['SD', 'HD-720', 'HD-1080', 'HD-4K', 'External', 'Unknown']).annotate(
    { description: 'The resolution of the video media.' },
  ),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'The url to access the media file.',
  }),
  width: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The width of the video media.',
  }),
})

export type ItemClipFile = Schema.Schema.Type<typeof ItemClipFileSchema>

export const ItemClipFilesSchema = Schema.Struct({
  clips: Schema.Array(ItemClipFileSchema).annotate({ description: 'Array of item clip file.' }),
  id: Schema.String.annotate({ description: 'Unique identifier for an Item' }),
})

export type ItemClipFiles = Schema.Schema.Type<typeof ItemClipFilesSchema>

export const ItemClipFilesListSchema = Schema.StructWithRest(
  Schema.Struct({
    items: Schema.Array(ItemClipFilesSchema).annotate({ description: 'A list of items' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['items'].includes(key))))
  .annotate({ description: 'A list of items with its clip files.' })

export type ItemClipFilesList = Schema.Schema.Type<typeof ItemClipFilesListSchema>

export const ItemCustomMetadataSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'The name of the custom metadata.' }),
  value: Schema.String.annotate({ description: 'The value of the custom metadata.' }),
}).annotate({ description: 'Custom metadata associated with an item.' })

export type ItemCustomMetadata = Schema.Schema.Type<typeof ItemCustomMetadataSchema>

type ItemDetailType = Schema.Schema.Type<typeof ItemSummarySchema> & {
  copyright?: string
  credits?: readonly Schema.Schema.Type<typeof CreditSchema>[]
  customMetadata?: readonly Schema.Schema.Type<typeof ItemCustomMetadataSchema>[]
  description?: string
  distributor?: string
  episodes?: Schema.Schema.Type<typeof ItemListSchema>
  eventDate?: string
  genrePaths?: readonly string[]
  location?: string
  season?: ItemDetailType
  seasons?: Schema.Schema.Type<typeof ItemListSchema>
  show?: ItemDetailType
  totalUserRatings?: number
  trailers?: readonly Schema.Schema.Type<typeof ItemSummarySchema>[]
  venue?: string
}

export const ItemDetailSchema: Schema.Codec<ItemDetailType, unknown> = (() => {
  const M0 = ItemSummarySchema
  const M1 = Schema.Struct({
    copyright: Schema.optionalKey(
      Schema.String.annotate({ description: 'Copyright information about this item' }),
    ),
    credits: Schema.optionalKey(
      Schema.Array(CreditSchema).annotate({
        description: 'A list of credits associated with this item.',
      }),
    ),
    customMetadata: Schema.optionalKey(
      Schema.Array(ItemCustomMetadataSchema).annotate({
        description:
          'An ordered list of custom name-value-pair item metadata.\n\nUsually displayed on an item detail page.\n',
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({ description: 'The description of this item.' }),
    ),
    distributor: Schema.optionalKey(
      Schema.String.annotate({ description: 'The distributor of this item.' }),
    ),
    episodes: Schema.optionalKey(ItemListSchema),
    eventDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'The optional date of an event.\nSpecific to a Program item type.\n',
      }),
    ),
    genrePaths: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'An array of genre paths mapping to the values within the `genres` array from ItemSummary.\n',
      }),
    ),
    location: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The optional location (e.g. city) of an event.\nSpecific to a Program item type.\n',
      }),
    ),
    season: Schema.optionalKey(Schema.suspend(() => ItemDetailSchema)),
    seasons: Schema.optionalKey(ItemListSchema),
    show: Schema.optionalKey(Schema.suspend(() => ItemDetailSchema)),
    totalUserRatings: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description: 'The total number of users who have rated this item.',
      }),
    ),
    trailers: Schema.optionalKey(
      Schema.Array(ItemSummarySchema).annotate({
        description: 'A list of trailers associated with this item.',
      }),
    ),
    venue: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The optional venue of an event.\nSpecific to a Program item type.\n',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ItemDetail = Schema.Schema.Type<typeof ItemDetailSchema>

export const ItemDownloadableSchema = Schema.Struct({
  downloadable: Schema.Boolean.annotate({ description: 'is the item downloadable?' }),
  id: Schema.String.annotate({ description: 'Unique identifier for an Item' }),
})

export type ItemDownloadable = Schema.Schema.Type<typeof ItemDownloadableSchema>

export const ItemDownloadableListSchema = Schema.StructWithRest(
  Schema.Struct({
    items: Schema.Array(ItemDownloadableSchema).annotate({ description: 'A list of items' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['items'].includes(key))))
  .annotate({ description: 'A list of items downloadable data.' })

export type ItemDownloadableList = Schema.Schema.Type<typeof ItemDownloadableListSchema>

export const ItemDownloadableRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    ids: Schema.String.annotate({ description: 'Comma-separated list of AXIS item ids.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['ids'].includes(key))))
  .annotate({ jsonSchemaExamples: [{ ids: '1234,2345,3456' }] })

export type ItemDownloadableRequest = Schema.Schema.Type<typeof ItemDownloadableRequestSchema>

export const ItemPurchaseSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.annotate({ description: 'The identifier of the purchased item.' }),
    ownership: Schema.Literals(['Subscription', 'Free', 'Rent', 'Own', 'None']).annotate({
      description: 'The ownership of the purchased item.',
    }),
    resolution: Schema.Literals([
      'SD',
      'HD-720',
      'HD-1080',
      'HD-4K',
      'External',
      'Unknown',
    ]).annotate({ description: 'The resolution of the purchased item.' }),
    title: Schema.String.annotate({ description: 'The title of the purchased item.' }),
    type: Schema.Literals([
      'movie',
      'show',
      'season',
      'episode',
      'program',
      'link',
      'trailer',
      'channel',
      'customAsset',
    ]).annotate({ description: 'The type of item purchased.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['id', 'ownership', 'resolution', 'title', 'type'].includes(key),
    ),
  ),
)

export type ItemPurchase = Schema.Schema.Type<typeof ItemPurchaseSchema>

export const ItemScheduleSchema = Schema.Struct({
  blackout: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'True if this schedule represents time when the channel is completely off air.',
    }),
  ),
  channelId: Schema.String.annotate({
    description: 'The id of the channel item this schedule belongs to.',
  }),
  endDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date and time this schedule ends.' }),
  featured: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'True if this is a featured item schedule.' }),
  ),
  id: Schema.String,
  live: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'True if this is a live event.' }),
  ),
  repeat: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'True if this has been aired previously on the same channel.',
    }),
  ),
  startDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date and time this schedule starts.' }),
})

export type ItemSchedule = Schema.Schema.Type<typeof ItemScheduleSchema>

export const ItemScheduleListSchema = Schema.StructWithRest(
  Schema.Struct({
    channelId: Schema.String.annotate({
      description: 'The id of the channel the schedules belong to.',
    }),
    endDate: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date and time this list of schedules ends.' }),
    schedules: Schema.Array(ItemScheduleSchema).annotate({
      description: 'The list of item schedules.',
    }),
    startDate: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date and time this list of schedules starts.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['channelId', 'endDate', 'schedules', 'startDate'].includes(key),
    ),
  ),
)

export type ItemScheduleList = Schema.Schema.Type<typeof ItemScheduleListSchema>

export const ItvAssignBtTokenRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    profileToken: Schema.String.annotate({ description: 'The ITV profile token' }),
    token: Schema.String.annotate({ description: 'The validated userToken.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['profileToken', 'token'].includes(key)),
  ),
)

export type ItvAssignBtTokenRequest = Schema.Schema.Type<typeof ItvAssignBtTokenRequestSchema>

export const ItvAssignMsisdnRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    eeProductId: Schema.String.annotate({ description: 'Product id from /ee/offers' }),
    msisdn: Schema.String.annotate({ description: 'The validated msisdn.' }),
    profileToken: Schema.String.annotate({ description: 'The ITV profile token' }),
    trackingHeader: Schema.String.annotate({ description: 'trackingHeader' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['eeProductId', 'msisdn', 'profileToken', 'trackingHeader'].includes(key),
    ),
  ),
)

export type ItvAssignMsisdnRequest = Schema.Schema.Type<typeof ItvAssignMsisdnRequestSchema>

export const ItvBillingHistoryRecordSchema = Schema.StructWithRest(
  Schema.Struct({
    card: Schema.Struct({}).annotate({ description: 'The card info.' }),
    charge: Schema.Struct({}).annotate({ description: 'The amount charged.' }),
    invoice: Schema.Struct({}).annotate({ description: 'The object with invoice details.' }),
    subscription: Schema.Struct({}).annotate({
      description: 'The object with subscription payment details.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['card', 'charge', 'invoice', 'subscription'].includes(key)),
  ),
)

export type ItvBillingHistoryRecord = Schema.Schema.Type<typeof ItvBillingHistoryRecordSchema>

export const ItvBillingHistorySchema = Schema.StructWithRest(
  Schema.Struct({
    payment_history: Schema.Array(ItvBillingHistoryRecordSchema).annotate({
      description: 'The array of objects with subscription payment details.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['payment_history'].includes(key)),
  ),
)

export type ItvBillingHistory = Schema.Schema.Type<typeof ItvBillingHistorySchema>

export const ItvBillingHistoryRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    profileToken: Schema.String.annotate({ description: 'The ITV profile token.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['profileToken'].includes(key))),
)

export type ItvBillingHistoryRequest = Schema.Schema.Type<typeof ItvBillingHistoryRequestSchema>

export const ItvCancelSubscriptionRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    profileToken: Schema.String.annotate({ description: 'The ITV profile token.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['profileToken'].includes(key))),
)

export type ItvCancelSubscriptionRequest = Schema.Schema.Type<
  typeof ItvCancelSubscriptionRequestSchema
>

export const ItvCardDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    card_type: Schema.String.annotate({
      description: 'The payment card type (Visa/Mastercard/etc).',
    }),
    exp_month: Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Expiry date month.',
    }),
    exp_year: Schema.Number.check(Schema.isInt32()).annotate({ description: 'Expiry date year.' }),
    last4: Schema.String.annotate({ description: 'The last 4 digit of card number.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['card_type', 'exp_month', 'exp_year', 'last4'].includes(key),
    ),
  ),
)

export type ItvCardDetails = Schema.Schema.Type<typeof ItvCardDetailsSchema>

export const ItvChangeCardDetailsRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    cardToken: Schema.String.annotate({ description: 'The credit card token.' }),
    profileToken: Schema.String.annotate({ description: 'The ITV profile token.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['cardToken', 'profileToken'].includes(key)),
  ),
)

export type ItvChangeCardDetailsRequest = Schema.Schema.Type<
  typeof ItvChangeCardDetailsRequestSchema
>

export const ItvChangeEmailRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    email: Schema.String.annotate({ description: 'New email address for account/profile.' }),
    profileToken: Schema.String.annotate({ description: 'The ITV profile token.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['email', 'profileToken'].includes(key)),
  ),
)

export type ItvChangeEmailRequest = Schema.Schema.Type<typeof ItvChangeEmailRequestSchema>

export const ItvChangeMarketingRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    emailOptIn: Schema.Boolean.annotate({
      description: 'Updated marketing preferences for account/profile.',
    }),
    profileToken: Schema.String.annotate({ description: 'The ITV profile token.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['emailOptIn', 'profileToken'].includes(key)),
  ),
)

export type ItvChangeMarketingRequest = Schema.Schema.Type<typeof ItvChangeMarketingRequestSchema>

export const ItvCurrentSubscriptionSchema = Schema.StructWithRest(
  Schema.Struct({
    cancelAtPeriodEnd: Schema.Boolean.annotate({
      description: 'The cancellation period end flag.',
    }),
    collectionMethod: Schema.String.annotate({
      description: 'The description of payment collection method.',
    }),
    created: Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The creation timestamp.',
    }),
    currentPeriodEnd: Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The end of period timestamp.',
    }),
    currentPeriodStart: Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The start of period timestamp.',
    }),
    plan: Schema.Struct({}).annotate({ description: 'The plan used during subsribing.' }),
    status: Schema.String.annotate({ description: 'The status of subscription.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'cancelAtPeriodEnd',
        'collectionMethod',
        'created',
        'currentPeriodEnd',
        'currentPeriodStart',
        'plan',
        'status',
      ].includes(key),
    ),
  ),
)

export type ItvCurrentSubscription = Schema.Schema.Type<typeof ItvCurrentSubscriptionSchema>

export const ItvDeleteAccountRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    profileToken: Schema.String.annotate({ description: 'The ITV profile token.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['profileToken'].includes(key))),
)

export type ItvDeleteAccountRequest = Schema.Schema.Type<typeof ItvDeleteAccountRequestSchema>

export const ItvEntitlementSchema = Schema.StructWithRest(
  Schema.Struct({
    card_type: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Start of subscription.' }),
    ),
    expiry: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Expiry of subscription.' }),
    plan: Schema.Struct({}).annotate({ description: 'Purchased plan data.' }),
    source: Schema.String.annotate({ description: 'Source platform of purchase.' }),
    subscriptionId: Schema.String.annotate({ description: 'Id of subscription.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => ['start'].every((key) => key in input)),
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['card_type', 'expiry', 'plan', 'source', 'subscriptionId'].includes(key),
    ),
  ),
)

export type ItvEntitlement = Schema.Schema.Type<typeof ItvEntitlementSchema>

export const ItvEntitlementCancelationSchema = Schema.StructWithRest(
  Schema.Struct({
    cancelled_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Cancelation datetime.' }),
    itvId: Schema.String.annotate({ description: 'Itv internal id.' }),
    source: Schema.String.annotate({ description: 'Source platform of cancelation.' }),
    subscriptionId: Schema.String.annotate({ description: 'Id of subscription.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['cancelled_at', 'itvId', 'source', 'subscriptionId'].includes(key),
    ),
  ),
)

export type ItvEntitlementCancelation = Schema.Schema.Type<typeof ItvEntitlementCancelationSchema>

export const ItvEntitlementCurrentSchema = Schema.StructWithRest(
  Schema.Struct({
    source: Schema.String.annotate({
      description: 'one of “itunes”, “stripe”, “amazon”, “google”',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['source'].includes(key))))

export type ItvEntitlementCurrent = Schema.Schema.Type<typeof ItvEntitlementCurrentSchema>

export const ItvEntitlementPlanSchema = Schema.StructWithRest(
  Schema.Struct({
    cost: Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Source platform of purchase.',
    }),
    interval: Schema.Literals(['day', 'week', 'month', 'year', 'none']).annotate({
      description: 'The type of billing period used.',
    }),
    trialLength: Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Given the `interval` this is how frequently it will run. e.g. every 2 weeks.',
    }),
    type: Schema.String.annotate({ description: 'Type of the plan.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['cost', 'interval', 'trialLength', 'type'].includes(key)),
  ),
)

export type ItvEntitlementPlan = Schema.Schema.Type<typeof ItvEntitlementPlanSchema>

export const ItvEntitlementsHistorySchema = Schema.StructWithRest(
  Schema.Struct({
    cancellations: Schema.Array(ItvEntitlementCancelationSchema).annotate({
      description: 'The results of availability checks.',
    }),
    entitlements: Schema.Array(ItvEntitlementSchema).annotate({
      description: 'The results of availability checks.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['cancellations', 'entitlements'].includes(key)),
  ),
)

export type ItvEntitlementsHistory = Schema.Schema.Type<typeof ItvEntitlementsHistorySchema>

export const ItvFeatureFlagSchema = Schema.StructWithRest(
  Schema.Struct({
    enabled: Schema.Boolean.annotate({ description: 'Is the feature enabled?' }),
    flag: Schema.optionalKey(Schema.String.annotate({ description: 'Feature flag data.' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['enabled', 'flag'].includes(key)),
  ),
)

export type ItvFeatureFlag = Schema.Schema.Type<typeof ItvFeatureFlagSchema>

export const ItvGetCardDetailsRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    profileToken: Schema.String.annotate({ description: 'The ITV profile token.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['profileToken'].includes(key))),
)

export type ItvGetCardDetailsRequest = Schema.Schema.Type<typeof ItvGetCardDetailsRequestSchema>

export const ItvGetDiscountResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    currency: Schema.optionalKey(Schema.String.annotate({ description: 'Payment currency.' })),
    description: Schema.optionalKey(Schema.String.annotate({ description: 'Description' })),
    headline: Schema.optionalKey(Schema.String.annotate({ description: 'Headline' })),
    id: Schema.String.annotate({ description: 'The if of a discount for a user.' }),
    initialCost: Schema.optionalKey(Schema.Number.annotate({ description: 'The initial cost.' })),
    longDescription: Schema.optionalKey(
      Schema.String.annotate({ description: 'Long description' }),
    ),
    nickname: Schema.optionalKey(Schema.String.annotate({ description: 'Discount nickname.' })),
    offerdurationperiod: Schema.optionalKey(
      Schema.String.annotate({ description: 'How long the descount will be valid for.' }),
    ),
    shortDescription: Schema.optionalKey(
      Schema.String.annotate({ description: 'Short description' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'currency',
        'description',
        'headline',
        'id',
        'initialCost',
        'longDescription',
        'nickname',
        'offerdurationperiod',
        'shortDescription',
      ].includes(key),
    ),
  ),
)

export type ItvGetDiscountResponse = Schema.Schema.Type<typeof ItvGetDiscountResponseSchema>

export const ItvGooglePaySubscriptionRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    purchaseToken: Schema.String.annotate({
      description: 'the unique identifier for this purchase',
    }),
    subscriptionItem: Schema.String.annotate({
      description: 'the SKU of the item from the play console',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['purchaseToken', 'subscriptionItem'].includes(key)),
  ),
)

export type ItvGooglePaySubscriptionRequest = Schema.Schema.Type<
  typeof ItvGooglePaySubscriptionRequestSchema
>

export const ItvHadEntitlementSchema = Schema.StructWithRest(
  Schema.Struct({
    hasHadEntitlements: Schema.Boolean.annotate({
      description: 'whether the user has been previously entitlement',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['hasHadEntitlements'].includes(key)),
  ),
)

export type ItvHadEntitlement = Schema.Schema.Type<typeof ItvHadEntitlementSchema>

export const ItvPinAuthRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    cookieType: Schema.optionalKey(
      Schema.Literals(['Session', 'Persistent']).annotate({
        description:
          "If you specify a cookie type then a content filter cookie will be returned\nalong with the token(s). This is only intended for web based clients which\nneed to pass the cookies to a server to render a page based on the user's\ncontent filters e.g subscription code.\n\nIf type `Session` the cookie will be session based.\nIf type `Persistent` the cookie will have a medium term lifespan.\nIf undefined no cookies will be set.\n",
      }),
    ),
    pin: Schema.String.annotate({ description: 'The 4-digit parental control pin.' }),
    scopes: Schema.optionalKey(
      Schema.Array(Schema.Literals(['Catalog', 'Commerce', 'Settings', 'Playback'])).annotate({
        description: 'The scope(s) of the token(s) required.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['cookieType', 'pin', 'scopes'].includes(key)),
  ),
)

export type ItvPinAuthRequest = Schema.Schema.Type<typeof ItvPinAuthRequestSchema>

export const ItvPlanListItemSchema = Schema.StructWithRest(
  Schema.Struct({
    amount: Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The price of a plan. If a free plan then undefined.' }),
    currency: Schema.String.annotate({ description: 'The currency a plan is offered in.' }),
    description: Schema.String.annotate({ description: 'The textual description.' }),
    id: Schema.String.annotate({ description: 'The identifier of a plan.' }),
    interval: Schema.Literals(['day', 'week', 'month', 'year', 'none']).annotate({
      description: 'The type of billing period used.',
    }),
    intervalCount: Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Given the `interval` this is how frequently it will run. e.g. every 2 weeks.',
    }),
    nickname: Schema.String.annotate({ description: 'The title of a plan.' }),
    product: Schema.String.annotate({ description: 'The product description.' }),
    savingLabel: Schema.optionalKey(Schema.String.annotate({ description: 'The saving label.' })),
    switchingText: Schema.optionalKey(
      Schema.String.annotate({ description: 'The text to switch for.' }),
    ),
    trialPeriodDays: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'How many days a trial period runs for a plan. Only valid if `hasTrialPeriod` is true.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'amount',
        'currency',
        'description',
        'id',
        'interval',
        'intervalCount',
        'nickname',
        'product',
        'savingLabel',
        'switchingText',
        'trialPeriodDays',
      ].includes(key),
    ),
  ),
)

export type ItvPlanListItem = Schema.Schema.Type<typeof ItvPlanListItemSchema>

export const ItvPlansSchema = Schema.StructWithRest(
  Schema.Struct({
    plans: Schema.Array(ItvPlanListItemSchema).annotate({
      description: 'The list of available plans.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['plans'].includes(key))))

export type ItvPlans = Schema.Schema.Type<typeof ItvPlansSchema>

export const ItvProfileTokenSchema = Schema.StructWithRest(
  Schema.Struct({
    profileToken: Schema.String.annotate({ description: 'The ITV profile token.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['profileToken'].includes(key))),
)

export type ItvProfileToken = Schema.Schema.Type<typeof ItvProfileTokenSchema>

export const ItvProfileTokenRequestSchema = Schema.StructWithRest(
  Schema.Struct({ password: Schema.String.annotate({ description: 'The password.' }) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['password'].includes(key))))

export type ItvProfileTokenRequest = Schema.Schema.Type<typeof ItvProfileTokenRequestSchema>

export const ItvPurchaseSchema = Schema.StructWithRest(
  Schema.Struct({
    customerId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The identifier of user in payment system.' }),
    ),
    planId: Schema.String.annotate({ description: 'The identifier of subscription plan.' }),
    subscriptionId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The identifier of subscription in payment system.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['customerId', 'planId', 'subscriptionId'].includes(key)),
  ),
)

export type ItvPurchase = Schema.Schema.Type<typeof ItvPurchaseSchema>

export const ItvPurchaseRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    cardToken: Schema.String.annotate({ description: 'The credit card token.' }),
    planId: Schema.String.annotate({ description: 'The identifier of the plan to purchase.' }),
    profileToken: Schema.String.annotate({ description: 'The ITV profile token.' }),
    voucher: Schema.optionalKey(
      Schema.String.annotate({ description: 'A coupon/voucher for a discount.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['cardToken', 'planId', 'profileToken', 'voucher'].includes(key),
    ),
  ),
)

export type ItvPurchaseRequest = Schema.Schema.Type<typeof ItvPurchaseRequestSchema>

export const ItvPurchaseStrongRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    paymentMethodFromToken: Schema.optionalKey(
      Schema.String.annotate({ description: 'A paymentMethodFromToken.' }),
    ),
    paymentMethodId: Schema.optionalKey(
      Schema.String.annotate({ description: 'A paymentMethodId from Stripe.' }),
    ),
    planId: Schema.String.annotate({ description: 'The identifier of the plan to purchase.' }),
    profileToken: Schema.String.annotate({ description: 'The ITV profile token.' }),
    voucher: Schema.optionalKey(
      Schema.String.annotate({ description: 'A coupon/voucher for a discount.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['paymentMethodFromToken', 'paymentMethodId', 'planId', 'profileToken', 'voucher'].includes(
        key,
      ),
    ),
  ),
)

export type ItvPurchaseStrongRequest = Schema.Schema.Type<typeof ItvPurchaseStrongRequestSchema>

export const ItvPurchaseStrongResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    clientSecret: Schema.optionalKey(Schema.String.annotate({ description: 'clientSecret.' })),
    customerId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The identifier of user in payment system.' }),
    ),
    intentId: Schema.optionalKey(Schema.String.annotate({ description: 'IntentId.' })),
    intentType: Schema.optionalKey(Schema.String.annotate({ description: 'intentType.' })),
    planId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The identifier of subscription plan.' }),
    ),
    status: Schema.optionalKey(Schema.String.annotate({ description: 'Status.' })),
    subscriptionId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The identifier of subscription in payment system.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'clientSecret',
        'customerId',
        'intentId',
        'intentType',
        'planId',
        'status',
        'subscriptionId',
      ].includes(key),
    ),
  ),
)

export type ItvPurchaseStrongResponse = Schema.Schema.Type<typeof ItvPurchaseStrongResponseSchema>

export const ItvPurchaseWithOfferRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    couponId: Schema.String.annotate({
      description:
        'A coupon/voucher for a discount. Can be retrieved from GET itv/voucher/{platform} endpoint',
    }),
    paymentMethodFromToken: Schema.optionalKey(
      Schema.String.annotate({ description: 'A paymentMethodFromToken.' }),
    ),
    paymentMethodId: Schema.optionalKey(
      Schema.String.annotate({ description: 'A paymentMethodId from Stripe.' }),
    ),
    planId: Schema.String.annotate({ description: 'The identifier of the plan to purchase.' }),
    profileToken: Schema.String.annotate({ description: 'The ITV profile token.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['couponId', 'paymentMethodFromToken', 'paymentMethodId', 'planId', 'profileToken'].includes(
        key,
      ),
    ),
  ),
)

export type ItvPurchaseWithOfferRequest = Schema.Schema.Type<
  typeof ItvPurchaseWithOfferRequestSchema
>

export const ItvPurchaseWithOfferResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    clientSecret: Schema.optionalKey(Schema.String.annotate({ description: 'clientSecret.' })),
    customerId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The identifier of user in payment system.' }),
    ),
    intentId: Schema.optionalKey(Schema.String.annotate({ description: 'IntentId.' })),
    intentType: Schema.optionalKey(Schema.String.annotate({ description: 'intentType.' })),
    paymentMethodId: Schema.optionalKey(
      Schema.String.annotate({ description: 'Payment Method ID' }),
    ),
    status: Schema.optionalKey(Schema.String.annotate({ description: 'Status.' })),
    subscriptionId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The identifier of subscription in payment system.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'clientSecret',
        'customerId',
        'intentId',
        'intentType',
        'paymentMethodId',
        'status',
        'subscriptionId',
      ].includes(key),
    ),
  ),
)

export type ItvPurchaseWithOfferResponse = Schema.Schema.Type<
  typeof ItvPurchaseWithOfferResponseSchema
>

export const ItvRokuTransactionRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    profileToken: Schema.String.annotate({ description: 'The ITV profile token.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['profileToken'].includes(key))),
)

export type ItvRokuTransactionRequest = Schema.Schema.Type<typeof ItvRokuTransactionRequestSchema>

export const ItvSubscriptionFullPriceRenewalSchema = Schema.StructWithRest(
  Schema.Struct({
    fullPriceRenewal: Schema.Boolean.annotate({ description: 'full price renewal state.' }),
    reason: Schema.String.annotate({ description: 'reason of full price renewal state.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['fullPriceRenewal', 'reason'].includes(key)),
  ),
)

export type ItvSubscriptionFullPriceRenewal = Schema.Schema.Type<
  typeof ItvSubscriptionFullPriceRenewalSchema
>

export const ItvSubscriptionStateSchema = Schema.StructWithRest(
  Schema.Struct({
    effective_entitlements: Schema.Array(ItvEntitlementSchema).annotate({
      description: 'The array of entitlement objects.',
    }),
    failed_availability_checks: Schema.Array(Schema.String).annotate({
      description: 'The results of availability checks.',
    }),
    purchased: Schema.Array(Schema.String).annotate({
      description: 'The array of entitlement names.',
    }),
    source: Schema.String.annotate({ description: 'The payment provider (stripe/itunes)' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['effective_entitlements', 'failed_availability_checks', 'purchased', 'source'].includes(key),
    ),
  ),
)

export type ItvSubscriptionState = Schema.Schema.Type<typeof ItvSubscriptionStateSchema>

export const ItvSubscriptionStatusResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    is_active: Schema.Boolean.annotate({
      description: 'Defines whether last payment intent was successful or not.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['is_active'].includes(key))),
)

export type ItvSubscriptionStatusResponse = Schema.Schema.Type<
  typeof ItvSubscriptionStatusResponseSchema
>

export const ItvUpdateIntentStrongRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    paymentMethodFromToken: Schema.optionalKey(
      Schema.String.annotate({ description: 'A paymentMethodFromToken.' }),
    ),
    paymentMethodId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The paymentMethodId from Stripe.' }),
    ),
    profileToken: Schema.String.annotate({ description: 'The ITV profile token.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['paymentMethodFromToken', 'paymentMethodId', 'profileToken'].includes(key),
    ),
  ),
)

export type ItvUpdateIntentStrongRequest = Schema.Schema.Type<
  typeof ItvUpdateIntentStrongRequestSchema
>

export const ItvUpdateIntentStrongResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    clientSecret: Schema.optionalKey(Schema.String.annotate({ description: 'ClientSecret.' })),
    intentId: Schema.optionalKey(Schema.String.annotate({ description: 'IntentId.' })),
    intentType: Schema.optionalKey(Schema.String.annotate({ description: 'IntentType.' })),
    status: Schema.optionalKey(Schema.String.annotate({ description: 'Status.' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['clientSecret', 'intentId', 'intentType', 'status'].includes(key),
    ),
  ),
)

export type ItvUpdateIntentStrongResponse = Schema.Schema.Type<
  typeof ItvUpdateIntentStrongResponseSchema
>

export const ItvUpdatePaymentStrongRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    paymentMethodFromToken: Schema.optionalKey(
      Schema.String.annotate({ description: 'A paymentMethodFromToken.' }),
    ),
    paymentMethodId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The paymentMethodId from Stripe.' }),
    ),
    profileToken: Schema.String.annotate({ description: 'The ITV profile token.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['paymentMethodFromToken', 'paymentMethodId', 'profileToken'].includes(key),
    ),
  ),
)

export type ItvUpdatePaymentStrongRequest = Schema.Schema.Type<
  typeof ItvUpdatePaymentStrongRequestSchema
>

export const ItvUpdateProfileRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    dateOfBirth: Schema.optionalKey(Schema.String.annotate({ description: 'The date of birth.' })),
    email: Schema.optionalKey(Schema.String.annotate({ description: 'The email address.' })),
    firstName: Schema.optionalKey(Schema.String.annotate({ description: 'Last name.' })),
    lastName: Schema.optionalKey(Schema.String.annotate({ description: 'First name.' })),
    postcode: Schema.optionalKey(Schema.String.annotate({ description: 'The postal code.' })),
    profileToken: Schema.String.annotate({ description: 'The ITV profile token.' }),
    title: Schema.optionalKey(Schema.String.annotate({ description: 'The title.' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'dateOfBirth',
        'email',
        'firstName',
        'lastName',
        'postcode',
        'profileToken',
        'title',
      ].includes(key),
    ),
  ),
)

export type ItvUpdateProfileRequest = Schema.Schema.Type<typeof ItvUpdateProfileRequestSchema>

export const ItvUpgradePlanRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    planId: Schema.String.annotate({ description: 'The identifier of the plan to purchase.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['planId'].includes(key))))

export type ItvUpgradePlanRequest = Schema.Schema.Type<typeof ItvUpgradePlanRequestSchema>

export const ItvVoucherDisplaySchema = Schema.StructWithRest(
  Schema.Struct({
    currency: Schema.optionalKey(Schema.String.annotate({ description: 'Currency.' })),
    discountPrice: Schema.optionalKey(Schema.String.annotate({ description: 'Discount price.' })),
    duration: Schema.optionalKey(Schema.String.annotate({ description: 'Duration.' })),
    durationInMonths: Schema.optionalKey(
      Schema.Number.annotate({ description: 'Duration in months.' }),
    ),
    headlineLabel: Schema.optionalKey(Schema.String.annotate({ description: 'Headline label.' })),
    initialCost: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ).annotate({ description: 'InitialCost.' }),
    ),
    longDescription: Schema.optionalKey(
      Schema.String.annotate({ description: 'Long description.' }),
    ),
    percentOff: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ).annotate({ description: 'Percent off.' }),
    ),
    savingLabel: Schema.optionalKey(Schema.String.annotate({ description: 'SavingLabel.' })),
    shortDescription: Schema.optionalKey(
      Schema.String.annotate({ description: 'Short description.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => ['type'].every((key) => key in input)))

export type ItvVoucherDisplay = Schema.Schema.Type<typeof ItvVoucherDisplaySchema>

export const ItvVoucherLinksHrefSchema = Schema.Struct({
  href: Schema.String.annotate({ description: 'The voucher link.' }),
})

export type ItvVoucherLinksHref = Schema.Schema.Type<typeof ItvVoucherLinksHrefSchema>

export const ItvVoucherLinksSchema = Schema.Struct({
  redeem: ItvVoucherLinksHrefSchema,
  self: ItvVoucherLinksHrefSchema,
})

export type ItvVoucherLinks = Schema.Schema.Type<typeof ItvVoucherLinksSchema>

export const ItvVoucherSchema = Schema.StructWithRest(
  Schema.Struct({
    display: ItvVoucherDisplaySchema,
    id: Schema.String.annotate({ description: 'The coupon/voucher.' }),
    links: ItvVoucherLinksSchema,
    offerType: Schema.Literals(['stripe', 'talon one']).annotate({
      description: 'The voucher offer type.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['display', 'id', 'links', 'offerType'].includes(key)),
  ),
)

export type ItvVoucher = Schema.Schema.Type<typeof ItvVoucherSchema>

export const ItvVoucherRequestSchema = Schema.StructWithRest(
  Schema.Struct({ voucher: Schema.String.annotate({ description: 'The voucher.' }) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['voucher'].includes(key))))

export type ItvVoucherRequest = Schema.Schema.Type<typeof ItvVoucherRequestSchema>

export const MediaFileSchema = Schema.StructWithRest(
  Schema.Struct({
    channels: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'The number of audio channels.',
      }),
    ),
    deliveryType: Schema.Literals(['Stream', 'Progressive', 'Download']).annotate({
      description: 'The way in which the media file is delivered.',
    }),
    drm: Schema.String.annotate({
      description: "The type of drm used to encrypt the media. 'None' if unencrypted.",
    }),
    format: Schema.String.annotate({ description: 'The format the media was encoded in.' }),
    height: Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The height of the video media.',
    }),
    language: Schema.String.annotate({
      description: "The language code for the media, e.g. 'en'.",
    }),
    name: Schema.String.annotate({ description: 'The name of the media file.' }),
    resolution: Schema.Literals([
      'SD',
      'HD-720',
      'HD-1080',
      'HD-4K',
      'External',
      'Unknown',
    ]).annotate({ description: 'The resolution of the video media.' }),
    url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'The url to access the media file.',
    }),
    width: Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The width of the video media.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'channels',
        'deliveryType',
        'drm',
        'format',
        'height',
        'language',
        'name',
        'resolution',
        'url',
        'width',
      ].includes(key),
    ),
  ),
)

export type MediaFile = Schema.Schema.Type<typeof MediaFileSchema>

export const NextPlaybackItemSchema = Schema.StructWithRest(
  Schema.Struct({
    firstWatchedDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'Time when the item corresponding to the itemId passed in by the client was\nfirst watched by the user. Will be `undefined` if the user has never\nwatched the item.\n\nIt can be used to identify the scenario where the user has never watched a\nshow and we are suggesting they watch the first episode (i.e. it is\nmissing in this scenario)\n\n**This will only be populated when a `showId` is passed in**\n',
      }),
    ),
    lastWatchedDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'Time when the item corresponding to the itemId passed in by the client was\nlast watched by the user. Will be `undefined` if the user has never\nwatched the item.\n\nIt can be used to identify the scenario where the user has never watched a\nshow and we are suggesting they watch the first episode (i.e. it is\nmissing in this scenario)\n\n**This will only be populated when a `showId` is passed in**\n',
      }),
    ),
    next: Schema.optionalKey(ItemDetailSchema),
    sourceItemId: Schema.String.annotate({
      description: 'The id of the item used to determine the next item to play.',
    }),
    suggestionType: Schema.optionalKey(
      Schema.Literals([
        'StartWatching',
        'ContinueWatching',
        'RestartWatching',
        'Sequential',
        'None',
      ]).annotate({
        description:
          'Field indicating the type or reason behind the suggestion.\n\nId Type   | Show Watched Status| Value            | Description\n----------|--------------------|------------------|---------------------------------\nshowId    | Unwatched          | StartWatching    |\nshowId    | Completely watched | RestartWatching  |\nshowId    | Partly watched     | ContinueWatching | Suggested episode partly watched\nshowId    | Partly watched     | Sequential       | Suggested episode unwatched\nepisodeId | Any                | Sequential       | Next episode in show\n',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['firstWatchedDate', 'lastWatchedDate', 'next', 'sourceItemId', 'suggestionType'].includes(
        key,
      ),
    ),
  ),
)

export type NextPlaybackItem = Schema.Schema.Type<typeof NextPlaybackItemSchema>

export const PageEntrySchema = Schema.StructWithRest(
  Schema.Struct({
    customFields: Schema.optionalKey(
      Schema.Unknown.annotate({
        description: 'A map of custom fields defined by a curator for a page entry.',
      }),
    ),
    id: Schema.String.annotate({ description: 'The unique identifier for a page entry.' }),
    images: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ).annotate({
        description:
          'The images for the page entry if any.\n\nFor example the images of an `ImageEntry`.\n',
      }),
    ),
    item: Schema.optionalKey(ItemSummarySchema),
    list: Schema.optionalKey(ItemListSchema),
    people: Schema.optionalKey(
      Schema.Array(PersonSchema).annotate({
        description: "If 'type' is 'PeopleEntry' then this is the array of people to present.",
      }),
    ),
    template: Schema.String.annotate({
      description: 'Template type used to present the content of the PageEntry.',
    }),
    text: Schema.optionalKey(
      Schema.String.annotate({
        description: "If 'type' is 'TextEntry' then this is the text to be represented.",
      }),
    ),
    title: Schema.String.annotate({ description: 'The name of the Page Entry.' }),
    type: Schema.Literals([
      'ItemEntry',
      'ItemDetailEntry',
      'ListEntry',
      'ListDetailEntry',
      'UserEntry',
      'TextEntry',
      'ImageEntry',
      'CustomEntry',
      'PeopleEntry',
    ]).annotate({
      description:
        'The type of PageEntry. Used to help identify what type of content will be presented.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'customFields',
          'id',
          'images',
          'item',
          'list',
          'people',
          'template',
          'text',
          'title',
          'type',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'Represents an entry of a Page.\nDefines what specific piece of content should be presented e.g. an Item or ItemList.\nAlso defines what visual template should be used to render that content.\n',
  })

export type PageEntry = Schema.Schema.Type<typeof PageEntrySchema>

export const PageMetadataSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(Schema.String),
    keywords: Schema.optionalKey(Schema.Array(Schema.String)),
    segments: Schema.optionalKey(Schema.Array(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['description', 'keywords', 'segments'].includes(key)),
    ),
  )
  .annotate({ description: 'Metadata associated with a page. Primarily intended for SEO usage.' })

export type PageMetadata = Schema.Schema.Type<typeof PageMetadataSchema>

export const PageSchema = (() => {
  const M0 = PageSummarySchema
  const M1 = Schema.Struct({
    customFields: Schema.optionalKey(
      Schema.Unknown.annotate({
        description: 'A map of custom fields defined by a curator for a page.',
      }),
    ),
    entries: Schema.Array(PageEntrySchema).annotate({ description: 'Entries of a page' }),
    item: Schema.optionalKey(ItemDetailSchema),
    list: Schema.optionalKey(ItemListSchema),
    metadata: Schema.optionalKey(PageMetadataSchema),
    themes: Schema.optionalKey(Schema.Array(ThemeSchema)),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type Page = Schema.Schema.Type<typeof PageSchema>

export const PasswordResetEmailRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    email: Schema.String.annotate({
      description: 'The email address of the primary account profile to reset the password for.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['email'].includes(key))))

export type PasswordResetEmailRequest = Schema.Schema.Type<typeof PasswordResetEmailRequestSchema>

export const PasswordResetRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    password: Schema.String.annotate({ description: 'The new password for the account.' }),
    resetToken: Schema.String.annotate({ description: 'The ITV reset token.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['password', 'resetToken'].includes(key)),
  ),
)

export type PasswordResetRequest = Schema.Schema.Type<typeof PasswordResetRequestSchema>

export const PaymentMethodSchema = Schema.StructWithRest(
  Schema.Struct({
    balance: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ).annotate({ description: 'The balance of the wallet if the payment method is a wallet.' }),
    ),
    brand: Schema.optionalKey(
      Schema.Literals(['Visa', 'MasterCard', 'AmericanExpress', 'Other']).annotate({
        description: 'The brand of the card if the payment method is a card.',
      }),
    ),
    currency: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The currency code of the wallet if the payment method is a wallet.',
      }),
    ),
    description: Schema.String.annotate({
      description:
        'A short description of a payment method.\n\nIf the payment method is of type `Wallet` this will be "My Wallet"\n\nFor `Card` type payment methods the format of this description may differ\ndepending on the payment gateway in use. In the case of Stripe, this will\nbe in the format "Visa (**** 4242, exp 08/19)"\n',
    }),
    expiryMonth: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'The expiry month of the card if the payment method is a card.',
      }),
    ),
    expiryYear: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'The expiry year of the card if the payment method is a card.',
      }),
    ),
    id: Schema.String.annotate({ description: 'The unique identifier of a payment method.' }),
    lastDigits: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'The last digits of the card if the payment method is a card.\nDepending on the payment gateway in use this value may be undefined.\n',
      }),
    ),
    type: Schema.Literals(['Card', 'Wallet']).annotate({
      description: 'The type of payment method.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'balance',
        'brand',
        'currency',
        'description',
        'expiryMonth',
        'expiryYear',
        'id',
        'lastDigits',
        'type',
      ].includes(key),
    ),
  ),
)

export type PaymentMethod = Schema.Schema.Type<typeof PaymentMethodSchema>

export const PlanPurchaseSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The identifier of the purchased plan.' }),
    ),
    price: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ).annotate({ description: 'The price of the purchased plan.' }),
    ),
    subscriptionId: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The identifier of the subscription membership to the plan.',
      }),
    ),
    title: Schema.String.annotate({ description: 'The title of the purchased plan.' }),
    type: Schema.Literals(['Free', 'Subscription']).annotate({
      description: 'The type of plan purchased.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['id', 'price', 'subscriptionId', 'title', 'type'].includes(key),
    ),
  ),
)

export type PlanPurchase = Schema.Schema.Type<typeof PlanPurchaseSchema>

export const ProfileCreationRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    languageCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The code of the preferred language for the profile.\nMust be a valid ISO language code e.g. "en-US" and must match the code of\none of the languages specified in the app config.\nSee https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes\n',
      }),
    ),
    name: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'The unique name of the profile.' }),
    pinEnabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description:
        'Whether an account pin is required to enter the profile.\n\nIf no account pin is defined this has no impact.\n',
    }),
    purchaseEnabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
      { description: 'Whether the profile can make purchases with the account payment options.' },
    ),
    segments: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'The segments a profile should be placed under',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['languageCode', 'name', 'pinEnabled', 'purchaseEnabled', 'segments'].includes(key),
    ),
  ),
)

export type ProfileCreationRequest = Schema.Schema.Type<typeof ProfileCreationRequestSchema>

export const WatchedSchema = Schema.StructWithRest(
  Schema.Struct({
    firstWatchedDate: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    isFullyWatched: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
      { description: 'True - if the item is fully watched, False - otherwise.' },
    ),
    itemId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The id of the item watched.' }),
    ),
    lastWatchedDate: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    position: Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The last playhead position watched for the item.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['firstWatchedDate', 'isFullyWatched', 'itemId', 'lastWatchedDate', 'position'].includes(key),
    ),
  ),
)

export type Watched = Schema.Schema.Type<typeof WatchedSchema>

export const ProfileDetailSchema = (() => {
  const M0 = ProfileSummarySchema
  const M1 = Schema.Struct({
    bookmarked: Schema.Record(
      Schema.String,
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'A map of bookmarked itemIds => created date' }),
    rated: Schema.Record(Schema.String, Schema.Number.check(Schema.isInt32())).annotate({
      description: 'A map of rated itemIds => rating out of 10',
    }),
    watched: Schema.Record(Schema.String, WatchedSchema).annotate({
      description: 'A map of watched itemIds => last watched position',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ProfileDetail = Schema.Schema.Type<typeof ProfileDetailSchema>

export const ProfileTokenRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    cookieType: Schema.optionalKey(
      Schema.Literals(['Session', 'Persistent']).annotate({
        description:
          "If you specify a cookie type then a content filter cookie will be returned\nalong with the token(s). This is only intended for web based clients which\nneed to pass the cookies to a server to render a page based on the user's\ncontent filters e.g subscription code.\n\nIf type `Session` the cookie will be session based.\nIf type `Persistent` the cookie will have a medium term lifespan.\nIf undefined no cookies will be set.\n",
      }),
    ),
    pin: Schema.optionalKey(
      Schema.String.annotate({ description: 'The pin associated with this profile, if any.' }),
    ),
    profileId: Schema.String.annotate({
      description: 'The id of the profile the token should grant access rights to.',
    }),
    scopes: Schema.Array(Schema.Literals(['Catalog', 'Commerce', 'Settings'])).annotate({
      description: 'The scope(s) of the token(s) required.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['cookieType', 'pin', 'profileId', 'scopes'].includes(key)),
  ),
)

export type ProfileTokenRequest = Schema.Schema.Type<typeof ProfileTokenRequestSchema>

export const ProfileUpdateRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    heroAutoplay: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Sets the Hero row clip auto playback enabled' }),
    ),
    heroWithAudio: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Sets the Hero row clip auto playback audio enabled',
      }),
    ),
    languageCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The code of the preferred language for the profile.\nMust be a valid ISO language code e.g. "en-US" and must match the code of\none of the languages specified in the app config.\nSee https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes\n',
      }),
    ),
    name: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'The unique name of the profile.' }),
    ),
    pinEnabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Whether an account pin is required to enter the profile.\n\nIf no account pin is defined this has no impact.\n',
      }),
    ),
    purchaseEnabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether the profile can make purchases with the account payment options.',
      }),
    ),
    segments: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'The segments a profile should be placed under',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'heroAutoplay',
        'heroWithAudio',
        'languageCode',
        'name',
        'pinEnabled',
        'purchaseEnabled',
        'segments',
      ].includes(key),
    ),
  ),
)

export type ProfileUpdateRequest = Schema.Schema.Type<typeof ProfileUpdateRequestSchema>

export const PurchaseSchema = Schema.StructWithRest(
  Schema.Struct({
    authorizationDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The date the purchase was authorized.' }),
    ),
    creationDate: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date the purchase was created.' }),
    currency: Schema.String.annotate({
      description: 'The currency code used to make the purchase.',
    }),
    id: Schema.String.annotate({ description: 'The identifier of the purchase.' }),
    item: Schema.optionalKey(ItemPurchaseSchema),
    paymentMethodId: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The identifier of the payment method used to make the purchase.',
      }),
    ),
    plan: Schema.optionalKey(PlanPurchaseSchema),
    total: Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The total cost of the purchase.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'authorizationDate',
        'creationDate',
        'currency',
        'id',
        'item',
        'paymentMethodId',
        'plan',
        'total',
      ].includes(key),
    ),
  ),
)

export type Purchase = Schema.Schema.Type<typeof PurchaseSchema>

export const PurchaseRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    itemId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The identifier of the item to purchase.\nBoth `itemId` and `offerId` are required for item purchases.\n',
      }),
    ),
    offerId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The identifier of the item offer to purchase.\nBoth `itemId` and `offerId` are required for item purchases.\n',
      }),
    ),
    paymentMethodId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The identifier of the payment method to use.\nIf omitted, or if purchasing a plan, the default payment method will be used.\n',
      }),
    ),
    planId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The identifier of the plan to purchase.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['itemId', 'offerId', 'paymentMethodId', 'planId'].includes(key),
    ),
  ),
)

export type PurchaseRequest = Schema.Schema.Type<typeof PurchaseRequestSchema>

export const RegistrationRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    email: Schema.String,
    firstName: Schema.optionalKey(Schema.String),
    languageCode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The code of the preferred language for the primary profile.\nMust be a valid ISO language code e.g. "en-US" and must match the code of\none of the languages specified in the app config.\nSee https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes\n',
      }),
    ),
    lastName: Schema.optionalKey(Schema.String),
    marketing: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
      description: 'Whether to receive marketing material or not. Default to true.',
    }),
    password: Schema.String,
    pin: Schema.optionalKey(Schema.String.annotate({ description: 'The primary account pin.' })),
    segments: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'The segments to apply to the primary profile.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'email',
        'firstName',
        'languageCode',
        'lastName',
        'marketing',
        'password',
        'pin',
        'segments',
      ].includes(key),
    ),
  ),
)

export type RegistrationRequest = Schema.Schema.Type<typeof RegistrationRequestSchema>

export const RokuPlanListItemSchema = Schema.StructWithRest(
  Schema.Struct({
    amount: Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The price of a plan. If a free plan then undefined.' }),
    currency: Schema.String.annotate({ description: 'The currency a plan is offered in.' }),
    description: Schema.String.annotate({ description: 'The textual description.' }),
    interval: Schema.Literals(['day', 'week', 'month', 'year', 'none']).annotate({
      description: 'The type of billing period used.',
    }),
    intervalCount: Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Given the `interval` this is how frequently it will run. e.g. every 2 weeks.',
    }),
    nickname: Schema.String.annotate({ description: 'The title of a plan.' }),
    product: Schema.String.annotate({ description: 'The product of a plan.' }),
    productCode: Schema.String.annotate({ description: 'The identifier of a plan.' }),
    savingLabel: Schema.String.annotate({ description: 'NA.' }),
    trialPeriodDays: Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'How many days a trial period runs for a plan. Only valid if `hasTrialPeriod` is true.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'amount',
        'currency',
        'description',
        'interval',
        'intervalCount',
        'nickname',
        'product',
        'productCode',
        'savingLabel',
        'trialPeriodDays',
      ].includes(key),
    ),
  ),
)

export type RokuPlanListItem = Schema.Schema.Type<typeof RokuPlanListItemSchema>

export const RokuPlansSchema = Schema.StructWithRest(
  Schema.Struct({
    plans: Schema.Array(RokuPlanListItemSchema).annotate({
      description: 'The list of available plans.',
    }),
    termsAndConditions: Schema.String.annotate({
      description: 'Details of terms and conditions of the plan.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['plans', 'termsAndConditions'].includes(key)),
  ),
)

export type RokuPlans = Schema.Schema.Type<typeof RokuPlansSchema>

export const SamsungPreviewSectionTileSchema = Schema.StructWithRest(
  Schema.Struct({
    action_data: Schema.String.annotate({
      description: 'Data to send to the application when the tile is clicked',
    }),
    display_from: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Time to begin showing the tile' }),
    ),
    display_until: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Time to stop showing the tile' }),
    ),
    image_ratio: Schema.String.annotate({
      description:
        'Thumbnail image aspect ratio\n  "16:9"\n  "4:3"\n  "1:1" (default)\n  "2:3"\n  The thumbnail height is fixed at 250 px on presentation.\n',
    }),
    image_url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'Thumbnail image URL',
    }),
    is_playable: Schema.Boolean.annotate({
      description: 'If "true", a "Play" icon is shown over the thumbnail image',
    }),
    position: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'Section position. If specified, sections are shown in ascending position order',
      }),
    ),
    subtitle: Schema.optionalKey(Schema.String.annotate({ description: 'Tile subtitle' })),
    title: Schema.optionalKey(Schema.String.annotate({ description: 'Tile title' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'action_data',
        'display_from',
        'display_until',
        'image_ratio',
        'image_url',
        'is_playable',
        'position',
        'subtitle',
        'title',
      ].includes(key),
    ),
  ),
)

export type SamsungPreviewSectionTile = Schema.Schema.Type<typeof SamsungPreviewSectionTileSchema>

export const SamsungPreviewSectionSchema = Schema.StructWithRest(
  Schema.Struct({
    position: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'Section position. If specified, sections are shown in ascending position order.',
      }),
    ),
    tiles: Schema.Array(SamsungPreviewSectionTileSchema).annotate({
      description: 'Tiles within the section',
    }),
    title: Schema.optionalKey(Schema.String.annotate({ description: 'Section title' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['position', 'tiles', 'title'].includes(key)),
  ),
)

export type SamsungPreviewSection = Schema.Schema.Type<typeof SamsungPreviewSectionSchema>

export const SamsungPreviewSchema = Schema.StructWithRest(
  Schema.Struct({
    expires: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'For public preview only\nIf specified, the time at which the preview content is updated.\nThe time is at most 1 week into the future. By default, the preview\ncontent is updated every 10 minutes, whenever the TV is switched on,\nor the JSON file changes.\n',
        }),
    ),
    expires_only: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description:
        'For public preview only\nIf this value is "true", the preview content is updated only at\nthe time specified by the "expires" parameter.\n',
    }),
    sections: Schema.Array(SamsungPreviewSectionSchema).annotate({
      description: 'Preview sections',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['expires', 'expires_only', 'sections'].includes(key)),
  ),
)

export type SamsungPreview = Schema.Schema.Type<typeof SamsungPreviewSchema>

export const SearchResultsSchema = Schema.StructWithRest(
  Schema.Struct({
    items: Schema.optionalKey(ItemListSchema),
    movies: Schema.optionalKey(ItemListSchema),
    other: Schema.optionalKey(ItemListSchema),
    people: Schema.optionalKey(
      Schema.Array(PersonSchema).annotate({
        description: 'The list of people relevant to the search term.',
      }),
    ),
    term: Schema.String.annotate({ description: 'The search term.' }),
    total: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: 'The total number of results.',
    }),
    tv: Schema.optionalKey(ItemListSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['items', 'movies', 'other', 'people', 'term', 'total', 'tv'].includes(key),
    ),
  ),
)

export type SearchResults = Schema.Schema.Type<typeof SearchResultsSchema>

export const ServiceErrorSchema = Schema.StructWithRest(
  Schema.Struct({
    code: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'An optional code classifying the error. Should be taken in the context of the http status code.',
      }),
    ),
    message: Schema.String.annotate({ description: 'A description of the error.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['code', 'message'].includes(key)),
  ),
)

export type ServiceError = Schema.Schema.Type<typeof ServiceErrorSchema>

export const SingleSignOnRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    cookieType: Schema.optionalKey(
      Schema.Literals(['Session', 'Persistent']).annotate({
        description:
          "If you specify a cookie type then a content filter cookie will be returned\nalong with the token(s). This is only intended for web based clients which\nneed to pass the cookies to a server to render a page based on the user's\ncontent filters e.g subscription code.\n\nIf type `Session` the cookie will be session based.\nIf type `Persistent` the cookie will have a medium term lifespan.\nIf undefined no cookies will be set.\n",
      }),
    ),
    linkAccounts: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'When a user attempts to sign in using single-sign-on, we may find an account created\npreviously through the manual sign up flow with the same email. If this is the\ncase then an option to link the two accounts can be made available.\n\nIf this flag is set to true then accounts will be linked automatically.\n\nIf this flag is not set or set to false and an existing account is found \nthen an http 401 with subcode `6001` will be returned. Client apps can then present the\noption to link the accounts. If the user decides to accept, then the same call\ncan be repeated with this flag set to true.\n',
      }),
    ),
    provider: Schema.Literal('Facebook').annotate({
      description: 'The third party single-sign-on provider.',
    }),
    scopes: Schema.optionalKey(
      Schema.Array(Schema.Literals(['Catalog', 'Commerce', 'Settings', 'Playback'])).annotate({
        description:
          'The scope(s) of the tokens required.\nFor each scope listed an Account and Profile token of that scope will be returned.\n',
      }),
    ),
    token: Schema.String.annotate({
      description:
        'A token from the third party single-sign-on provider e.g. an identity token from Facebook.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['cookieType', 'linkAccounts', 'provider', 'scopes', 'token'].includes(key),
    ),
  ),
)

export type SingleSignOnRequest = Schema.Schema.Type<typeof SingleSignOnRequestSchema>

export const SubscriptionDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    itvData_purchased: Schema.Struct({}).annotate({
      description: 'The ITV purchased subscription data.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['itvData_purchased'].includes(key)),
  ),
)

export type SubscriptionDetails = Schema.Schema.Type<typeof SubscriptionDetailsSchema>

export const TokenRefreshRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    cookieType: Schema.optionalKey(
      Schema.Literals(['Session', 'Persistent']).annotate({
        description:
          "If you specify a cookie type then a content filter cookie will be returned\nalong with the token(s). This is only intended for web based clients which\nneed to pass the cookies to a server to render a page based on the user's\ncontent filters e.g subscription code.\n\nIf type `Session` the cookie will be session based.\nIf type `Persistent` the cookie will have a medium term lifespan.\nIf undefined no cookies will be set.\n",
      }),
    ),
    token: Schema.String.annotate({ description: 'The token to refresh.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['cookieType', 'token'].includes(key)),
  ),
)

export type TokenRefreshRequest = Schema.Schema.Type<typeof TokenRefreshRequestSchema>

export const UserRatingSchema = Schema.StructWithRest(
  Schema.Struct({
    itemId: Schema.String.annotate({ description: 'The id of the item rated.' }),
    rating: Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(10),
    ).annotate({ description: 'The rating out of 10' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['itemId', 'rating'].includes(key)),
  ),
)

export type UserRating = Schema.Schema.Type<typeof UserRatingSchema>

export const DeviceParamsSchema = Schema.String.pipe(
  Schema.withDecodingDefaultType(Effect.succeed('web_browser')),
)
export const FeatureFlagsParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => {
        if (typeof input !== 'string') return input
        const text = input
        return text === '' ? [] : text.split(',')
      },
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(
        Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
      ),
    ),
  ),
)
export const ItemTypeParamsSchema = Schema.Literals([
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
export const LanguageParamsSchema = Schema.String
export const ListOrderParamsSchema = Schema.Literals(['asc', 'desc']).pipe(
  Schema.withDecodingDefaultType(Effect.succeed('desc')),
)
export const ListOrderByParamsSchema = Schema.Literals(['a-z', 'release-year', 'date-added'])
export const MediaFileDeliveryParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => {
        if (typeof input !== 'string') return input
        const text = input
        return text === '' ? [] : text.split(',')
      },
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(Schema.Literals(['stream', 'progressive', 'download']))),
    ),
  ),
)
export const MediaFileFormatsParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => {
        if (typeof input !== 'string') return input
        const text = input
        return text === '' ? [] : text.split(',')
      },
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(Schema.Literals(['mp4', 'mpd', 'hls', 'external']))),
    ),
  ),
)
export const MediaFileResolutionParamsSchema = Schema.Literals([
  'HD-4K',
  'HD-1080',
  'HD-720',
  'SD',
  'External',
])
export const SegmentsParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => {
        if (typeof input !== 'string') return input
        const text = input
        return text === '' ? [] : text.split(',')
      },
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(Schema.String)),
    ),
  ),
)
export const SubscriptionParamsSchema = Schema.String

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
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ff: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        ),
      ),
      lang: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AccountSchema),
})

export const patchAccountHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ff: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        ),
      ),
      lang: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(AccountUpdateRequestSchema),
})

export const getAccountBillingMethodsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ff: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        ),
      ),
      lang: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PaymentMethodSchema)),
})

export const postAccountBillingMethodsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ff: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        ),
      ),
      lang: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(AddPaymentMethodRequestSchema),
  response: Schema.toStandardSchemaV1(PaymentMethodSchema),
})

export const getAccountBillingMethodsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ff: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        ),
      ),
      lang: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaymentMethodSchema),
})

export const deleteAccountBillingMethodsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ff: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        ),
      ),
      lang: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getAccountBillingPurchasesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ff: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        ),
      ),
      lang: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PurchaseSchema)),
})

export const postAccountBillingPurchasesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ff: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        ),
      ),
      lang: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(PurchaseRequestSchema),
  response: Schema.toStandardSchemaV1(EntitlementSchema),
})

export const putAccountBillingSubscriptionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      planId: Schema.optionalKey(Schema.String),
      ff: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        ),
      ),
      lang: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const deleteAccountBillingSubscriptionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ff: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        ),
      ),
      lang: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getAccountDevicesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ff: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        ),
      ),
      lang: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AccountDevicesSchema),
})

export const postAccountDevicesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ff: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        ),
      ),
      lang: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(DeviceRegistrationRequestSchema),
  response: Schema.toStandardSchemaV1(DeviceSchema),
})

export const postAccountDevicesAuthorizationHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ff: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        ),
      ),
      lang: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(DeviceAuthorizationCodeSchema),
})

export const getAccountDevicesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ff: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        ),
      ),
      lang: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(DeviceSchema),
})

export const deleteAccountDevicesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ff: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        ),
      ),
      lang: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const putAccountDevicesIdNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String,
      ff: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        ),
      ),
      lang: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getAccountEntitlementsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ff: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        ),
      ),
      lang: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(EntitlementSchema)),
})

export const getAccountItemsIdVideosHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      delivery: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.Literals(['stream', 'progressive', 'download']))),
      ),
      resolution: Schema.Literals(['HD-4K', 'HD-1080', 'HD-720', 'SD', 'External']),
      formats: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['mp4', 'mpd', 'hls', 'external']))),
        ),
      ),
      device: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('web_browser'))),
      sub: Schema.optionalKey(Schema.String),
      segments: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      ff: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        ),
      ),
      lang: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(MediaFileSchema)),
})

export const getAccountItemsIdVideosGuardedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      delivery: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.Literals(['stream', 'progressive', 'download']))),
      ),
      resolution: Schema.Literals(['HD-4K', 'HD-1080', 'HD-720', 'SD', 'External']),
      formats: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['mp4', 'mpd', 'hls', 'external']))),
        ),
      ),
      device: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('web_browser'))),
      sub: Schema.optionalKey(Schema.String),
      segments: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      ff: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        ),
      ),
      lang: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(MediaFileSchema)),
})

export const getAccountNonceHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ff: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        ),
      ),
      lang: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AccountNonceSchema),
})

export const putAccountPasswordHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ff: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        ),
      ),
      lang: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ChangePasswordRequestSchema),
})

export const putAccountPinHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ff: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        ),
      ),
      lang: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ChangePinRequestSchema),
})

export const getAccountProfileHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ff: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        ),
      ),
      lang: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProfileDetailSchema),
})

export const getAccountProfileBookmarksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ff: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        ),
      ),
      lang: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Record(
      Schema.String,
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
})

export const getAccountProfileBookmarksListHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
      ),
      page_size: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(50),
          ),
      ),
      order: Schema.Literals(['asc', 'desc']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('desc')),
      ),
      item_type: Schema.optionalKey(
        Schema.Literals([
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
      device: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('web_browser'))),
      sub: Schema.optionalKey(Schema.String),
      segments: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      ff: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        ),
      ),
      lang: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ItemListSchema),
})

export const getAccountProfileBookmarksItemIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ itemId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ff: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        ),
      ),
      lang: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(BookmarkSchema),
})

export const putAccountProfileBookmarksItemIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ itemId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ff: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        ),
      ),
      lang: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(BookmarkSchema),
})

export const deleteAccountProfileBookmarksItemIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ itemId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ff: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        ),
      ),
      lang: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getAccountProfileContinueWatchingListHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      show_item_type: Schema.Literals(['episode', 'season', 'show']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('episode')),
      ),
      include: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.Literals(['episode', 'season', 'show']))),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(50))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(12))),
      max_rating: Schema.optionalKey(Schema.String),
      device: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('web_browser'))),
      sub: Schema.optionalKey(Schema.String),
      segments: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      ff: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        ),
      ),
      lang: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ItemListSchema),
})

export const getAccountProfileItemsItemIdNextHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ itemId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      max_rating: Schema.optionalKey(Schema.String),
      expand: Schema.optionalKey(Schema.Literals(['parent', 'ancestors'])),
      device: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('web_browser'))),
      sub: Schema.optionalKey(Schema.String),
      segments: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      ff: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        ),
      ),
      lang: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(NextPlaybackItemSchema),
})

export const getAccountProfileRatingsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ff: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        ),
      ),
      lang: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Record(Schema.String, Schema.Number.check(Schema.isInt32())),
  ),
})

export const getAccountProfileRatingsListHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(50))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(12))),
      order: Schema.Literals(['asc', 'desc']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('desc')),
      ),
      order_by: Schema.Literals(['date-added', 'date-modified']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('date-added')),
      ),
      item_type: Schema.optionalKey(
        Schema.Literals([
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
      device: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('web_browser'))),
      sub: Schema.optionalKey(Schema.String),
      segments: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      ff: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        ),
      ),
      lang: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ItemListSchema),
})

export const getAccountProfileRatingsItemIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ itemId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ff: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        ),
      ),
      lang: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserRatingSchema),
})

export const putAccountProfileRatingsItemIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ itemId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      rating: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(10)),
      ff: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        ),
      ),
      lang: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserRatingSchema),
})

export const getAccountProfileWatchedHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ff: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        ),
      ),
      lang: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Record(Schema.String, WatchedSchema)),
})

export const deleteAccountProfileWatchedHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      item_ids: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ).annotate({ description: 'itemId to delete' }),
            ).check(Schema.isMinLength(1)),
          ),
        ),
      ),
      ff: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        ),
      ),
      lang: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getAccountProfileWatchedListHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(50))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(12))),
      completed: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      order: Schema.Literals(['asc', 'desc']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('desc')),
      ),
      order_by: Schema.Literals(['date-added', 'date-modified']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('date-added')),
      ),
      item_type: Schema.optionalKey(
        Schema.Literals([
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
      device: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('web_browser'))),
      sub: Schema.optionalKey(Schema.String),
      segments: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      ff: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        ),
      ),
      lang: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ItemListSchema),
})

export const getAccountProfileWatchedItemIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ itemId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ff: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        ),
      ),
      lang: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(WatchedSchema),
})

export const putAccountProfileWatchedItemIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ itemId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      position: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
      ff: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        ),
      ),
      lang: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(WatchedSchema),
})

export const postAccountProfilesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ff: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        ),
      ),
      lang: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ProfileCreationRequestSchema),
  response: Schema.toStandardSchemaV1(ProfileDetailSchema),
})

export const getAccountProfilesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ff: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        ),
      ),
      lang: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProfileSummarySchema),
})

export const deleteAccountProfilesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ff: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        ),
      ),
      lang: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const patchAccountProfilesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ff: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        ),
      ),
      lang: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ProfileUpdateRequestSchema),
})

export const postAccountRequestEmailVerificationHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ff: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        ),
      ),
      lang: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postAuthorizationHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ff: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        ),
      ),
      lang: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(AccountTokenRequestSchema),
  response: Schema.toStandardSchemaV1(Schema.Array(AccessTokenSchema)),
})

export const deleteAuthorizationHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ff: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        ),
      ),
      lang: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postAuthorizationDeviceHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ff: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        ),
      ),
      lang: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(AccountTokenByCodeRequestSchema),
  response: Schema.toStandardSchemaV1(Schema.Array(AccessTokenSchema)),
})

export const postAuthorizationDeviceCodeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ff: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        ),
      ),
      lang: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(DeviceRegistrationRequestSchema),
  response: Schema.toStandardSchemaV1(DeviceAuthorizationCodeSchema),
})

export const postAuthorizationProfileHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ff: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        ),
      ),
      lang: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ProfileTokenRequestSchema),
  response: Schema.toStandardSchemaV1(Schema.Array(AccessTokenSchema)),
})

export const postAuthorizationRefreshHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ff: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        ),
      ),
      lang: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(TokenRefreshRequestSchema),
  response: Schema.toStandardSchemaV1(AccessTokenSchema),
})

export const postAuthorizationSsoHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ff: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        ),
      ),
      lang: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(SingleSignOnRequestSchema),
  response: Schema.toStandardSchemaV1(Schema.Array(AccessTokenSchema)),
})

export const getBtPlanTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(BtPlanListItemSchema),
})

export const getBtPlansHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(BtPlansSchema),
})

export const postBtTokenAssignHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })),
  json: Schema.toStandardSchemaV1(ItvAssignBtTokenRequestSchema),
})

export const getBtTokenValidateHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String,
      ff: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        ),
      ),
      lang: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getCheckSubscriptionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(SubscriptionDetailsSchema),
})

export const getConfigHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
      ),
      system: Schema.optionalKey(Schema.String),
      device: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('web_browser'))),
      sub: Schema.optionalKey(Schema.String),
      segments: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      ff: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        ),
      ),
      lang: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AppConfigSchema),
})

export const getEeBtEligibilityHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(EeBtEligibilitySchema),
})

export const postEeMsisdnHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })),
  json: Schema.toStandardSchemaV1(ItvAssignMsisdnRequestSchema),
})

export const postEeOffersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ff: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        ),
      ),
      lang: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(EeOffersRequestSchema),
  response: Schema.toStandardSchemaV1(EeOffersResponseSchema),
})

export const putEePinHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ff: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        ),
      ),
      lang: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(EeCreatePinRequestSchema),
  response: Schema.toStandardSchemaV1(EeCreatePinResponseSchema),
})

export const postEePinHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ff: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        ),
      ),
      lang: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(EeValidatePinRequestSchema),
  response: Schema.toStandardSchemaV1(EeValidatePinResponseSchema),
})

export const getEePlansHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(EePlansSchema),
})

export const getEePlansIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(EePlanListItemSchema),
})

export const getEeTokenCreateHandler = defineHandler({
  response: Schema.toStandardSchemaV1(EeCreateTokenResponseSchema),
})

export const getItemsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      max_rating: Schema.optionalKey(Schema.String),
      expand: Schema.optionalKey(Schema.Literals(['all', 'children', 'ancestors', 'parent'])),
      select_season: Schema.optionalKey(Schema.Literals(['first', 'latest'])),
      use_custom_id: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      device: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('web_browser'))),
      sub: Schema.optionalKey(Schema.String),
      segments: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      ff: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        ),
      ),
      lang: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ItemDetailSchema),
})

export const getItemsIdChildrenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(12))),
      max_rating: Schema.optionalKey(Schema.String),
      order: Schema.Literals(['asc', 'desc']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('desc')),
      ),
      device: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('web_browser'))),
      sub: Schema.optionalKey(Schema.String),
      segments: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      ff: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        ),
      ),
      lang: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ItemListSchema),
})

export const getItemsIdRelatedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(12))),
      max_rating: Schema.optionalKey(Schema.String),
      device: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('web_browser'))),
      sub: Schema.optionalKey(Schema.String),
      segments: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      ff: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        ),
      ),
      lang: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ItemListSchema),
})

export const getItemsIdVideosHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      delivery: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.Literals(['stream', 'progressive', 'download']))),
      ),
      resolution: Schema.Literals(['HD-4K', 'HD-1080', 'HD-720', 'SD', 'External']),
      formats: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['mp4', 'mpd', 'hls', 'external']))),
        ),
      ),
      device: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('web_browser'))),
      sub: Schema.optionalKey(Schema.String),
      segments: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      ff: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        ),
      ),
      lang: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(MediaFileSchema)),
})

export const getItemsItemIdNextHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ itemId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      max_rating: Schema.optionalKey(Schema.String),
      expand: Schema.optionalKey(Schema.Literals(['parent', 'ancestors'])),
      device: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('web_browser'))),
      segments: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      ff: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        ),
      ),
      lang: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(NextPlaybackItemSchema),
})

export const postItvBillinghistoryPlatformHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ platform: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })),
  json: Schema.toStandardSchemaV1(ItvBillingHistoryRequestSchema),
  response: Schema.toStandardSchemaV1(ItvBillingHistorySchema),
})

export const putItvCardsPlatformHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ platform: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })),
  json: Schema.toStandardSchemaV1(ItvChangeCardDetailsRequestSchema),
})

export const postItvCardsPlatformHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ platform: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })),
  json: Schema.toStandardSchemaV1(ItvGetCardDetailsRequestSchema),
  response: Schema.toStandardSchemaV1(ItvCardDetailsSchema),
})

export const postItvChangeemailHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ff: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        ),
      ),
      lang: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ItvChangeEmailRequestSchema),
})

export const postItvChangemarketingHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ff: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        ),
      ),
      lang: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ItvChangeMarketingRequestSchema),
})

export const postItvDeleteaccountHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ff: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        ),
      ),
      lang: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ItvDeleteAccountRequestSchema),
})

export const getItvEntitlementsCurrentHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(ItvEntitlementCurrentSchema),
})

export const getItvEntitlementsHistoryHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(ItvEntitlementsHistorySchema),
})

export const getItvFeatureFlagFeatureHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ feature: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(ItvFeatureFlagSchema),
})

export const postItvGooglepaySubscriptionHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })),
  json: Schema.toStandardSchemaV1(ItvGooglePaySubscriptionRequestSchema),
})

export const getItvHadEntitlementsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(ItvHadEntitlementSchema),
})

export const postItvItemsClipsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ff: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        ),
      ),
      lang: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ItemDownloadableRequestSchema),
  response: Schema.toStandardSchemaV1(ItemClipFilesListSchema),
})

export const postItvItemsDownloadableHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ff: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        ),
      ),
      lang: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ItemDownloadableRequestSchema),
  response: Schema.toStandardSchemaV1(ItemDownloadableListSchema),
})

export const getItvItemsummaryExternalIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ externalId: Schema.String })),
})

export const getItvPageHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      path: Schema.String,
      list_page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(12))),
      list_page_size_large: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
      max_list_prefetch: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(15))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(2))),
      item_detail_expand: Schema.optionalKey(Schema.Literals(['all', 'children', 'ancestors'])),
      item_detail_select_season: Schema.optionalKey(Schema.Literals(['first', 'latest'])),
      text_entry_format: Schema.Literals(['markdown', 'html']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('markdown')),
      ),
      max_rating: Schema.optionalKey(Schema.String),
      device: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('web_browser'))),
      sub: Schema.optionalKey(Schema.String),
      segments: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      ff: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        ),
      ),
      lang: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PageSchema),
})

export const postItvPinauthorizationHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ff: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        ),
      ),
      lang: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ItvPinAuthRequestSchema),
  response: Schema.toStandardSchemaV1(Schema.Array(AccessTokenSchema)),
})

export const postItvPlanPlatformHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ platform: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })),
  json: Schema.toStandardSchemaV1(ItvUpgradePlanRequestSchema),
})

export const getItvPlansPlatformHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ platform: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(ItvPlansSchema),
})

export const getItvProfileHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const putItvProfileHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ff: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        ),
      ),
      lang: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ItvUpdateProfileRequestSchema),
})

export const getItvProfileRecommendationListHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      item_types: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ).annotate({ description: 'item type name' }),
            ),
          ),
        ),
      ),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(50))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(12))),
      device: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('web_browser'))),
      sub: Schema.optionalKey(Schema.String),
      segments: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      ff: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        ),
      ),
      lang: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ItemListSchema),
})

export const postItvProfiletokenHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })),
  json: Schema.toStandardSchemaV1(ItvProfileTokenRequestSchema),
  response: Schema.toStandardSchemaV1(ItvProfileTokenSchema),
})

export const getItvPurchasePlatformHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ platform: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(ItvCurrentSubscriptionSchema),
})

export const postItvPurchasePlatformHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ platform: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })),
  json: Schema.toStandardSchemaV1(ItvPurchaseRequestSchema),
  response: Schema.toStandardSchemaV1(ItvPurchaseSchema),
})

export const deleteItvPurchasePlatformHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ platform: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })),
  json: Schema.toStandardSchemaV1(ItvCancelSubscriptionRequestSchema),
})

export const postItvPurchasePlatformStrongHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ platform: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })),
  json: Schema.toStandardSchemaV1(ItvPurchaseStrongRequestSchema),
  response: Schema.toStandardSchemaV1(ItvPurchaseStrongResponseSchema),
})

export const postItvPurchasePlatformWithofferHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ platform: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })),
  json: Schema.toStandardSchemaV1(ItvPurchaseWithOfferRequestSchema),
  response: Schema.toStandardSchemaV1(ItvPurchaseWithOfferResponseSchema),
})

export const postItvResubscribePlatformHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ platform: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ planId: Schema.String, lang: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getItvRokuPlansHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(RokuPlansSchema),
})

export const postItvRokuTransactionTransactionidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ transactionid: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })),
  json: Schema.toStandardSchemaV1(ItvRokuTransactionRequestSchema),
})

export const getItvSaveOfferHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(ItvGetDiscountResponseSchema),
})

export const postItvSaveOfferHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })),
  json: Schema.toStandardSchemaV1(Schema.String),
})

export const getItvSubscriptionFullpricerenewalHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(ItvSubscriptionFullPriceRenewalSchema),
})

export const getItvSubscriptionStatusPlatformHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ platform: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(ItvSubscriptionStatusResponseSchema),
})

export const getItvSubscriptionstateHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(ItvSubscriptionStateSchema),
})

export const getItvUpcominginvoiceHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(ItvGetDiscountResponseSchema),
})

export const putItvUpdateIntentStrongPlatformHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ platform: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })),
  json: Schema.toStandardSchemaV1(ItvUpdateIntentStrongRequestSchema),
  response: Schema.toStandardSchemaV1(ItvUpdateIntentStrongResponseSchema),
})

export const putItvUpdatePaymentStrongPlatformHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ platform: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })),
  json: Schema.toStandardSchemaV1(ItvUpdatePaymentStrongRequestSchema),
})

export const getItvVoucherPlanIdVoucherIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ voucherId: Schema.String, planId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(ItvVoucherSchema),
})

export const postItvVoucherPlatformHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ platform: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.optionalKey(Schema.String) })),
  json: Schema.toStandardSchemaV1(ItvVoucherRequestSchema),
  response: Schema.toStandardSchemaV1(ItvVoucherSchema),
})

export const getListsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ids: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
      page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(12))),
      max_rating: Schema.optionalKey(Schema.String),
      order: Schema.Literals(['asc', 'desc']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('desc')),
      ),
      order_by: Schema.optionalKey(Schema.Literals(['a-z', 'release-year', 'date-added'])),
      item_type: Schema.optionalKey(
        Schema.Literals([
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
      device: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('web_browser'))),
      sub: Schema.optionalKey(Schema.String),
      segments: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      ff: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        ),
      ),
      lang: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ItemListSchema)),
})

export const getListsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(12))),
      max_rating: Schema.optionalKey(Schema.String),
      order: Schema.Literals(['asc', 'desc']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('desc')),
      ),
      order_by: Schema.optionalKey(Schema.Literals(['a-z', 'release-year', 'date-added'])),
      param: Schema.optionalKey(Schema.String),
      item_type: Schema.optionalKey(
        Schema.Literals([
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
      device: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('web_browser'))),
      sub: Schema.optionalKey(Schema.String),
      segments: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      ff: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        ),
      ),
      lang: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ItemListSchema),
})

export const getPageHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      path: Schema.String,
      list_page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(12))),
      list_page_size_large: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
      max_list_prefetch: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(15))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(2))),
      item_detail_expand: Schema.optionalKey(Schema.Literals(['all', 'children', 'ancestors'])),
      item_detail_select_season: Schema.optionalKey(Schema.Literals(['first', 'latest'])),
      text_entry_format: Schema.Literals(['markdown', 'html']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('markdown')),
      ),
      max_rating: Schema.optionalKey(Schema.String),
      device: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('web_browser'))),
      sub: Schema.optionalKey(Schema.String),
      segments: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      ff: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        ),
      ),
      lang: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PageSchema),
})

export const getPlansIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      device: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('web_browser'))),
      sub: Schema.optionalKey(Schema.String),
      segments: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      ff: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        ),
      ),
      lang: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PlanSchema),
})

export const postRegisterHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ff: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        ),
      ),
      lang: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(RegistrationRequestSchema),
  response: Schema.toStandardSchemaV1(Schema.Array(AccessTokenSchema)),
})

export const postRequestPasswordResetHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ff: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        ),
      ),
      lang: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(PasswordResetEmailRequestSchema),
})

export const postResetPasswordHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ff: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        ),
      ),
      lang: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(PasswordResetRequestSchema),
})

export const getSamsungPreviewHandler = defineHandler({
  response: Schema.toStandardSchemaV1(SamsungPreviewSchema),
})

export const getSchedulesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      channels: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
      date: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      hour: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(23)),
      duration: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isInt32(),
          Schema.isGreaterThanOrEqualTo(-24),
          Schema.isLessThanOrEqualTo(24),
        ),
      intersect: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      device: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('web_browser'))),
      sub: Schema.optionalKey(Schema.String),
      segments: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      ff: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        ),
      ),
      lang: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ItemScheduleListSchema)),
})

export const getSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      term: Schema.String,
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['tv', 'movies', 'people', 'other']))),
        ),
      ),
      group: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      max_results: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(50))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
      max_rating: Schema.optionalKey(Schema.String),
      device: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('web_browser'))),
      sub: Schema.optionalKey(Schema.String),
      segments: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      ff: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        ),
      ),
      lang: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(SearchResultsSchema),
})

export const postVerifyEmailHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ff: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        ),
      ),
      lang: Schema.optionalKey(Schema.String),
    }),
  ),
})
