import { Schema, SchemaTransformation } from 'effect'

export const AccessSchema = Schema.Struct({
  access: Schema.Array(Schema.String).annotate({
    description: 'The approved access restrictions for this app',
  }),
  appId: Schema.String.annotate({ description: 'The id of the app that owns this access key' }),
  date: Schema.Union([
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
      description: 'The time (in milliseconds) of when the user agreed to the access request',
    }),
  ip: Schema.String.annotate({
    description: 'The ip address of the user agreeing to the access request',
  }),
  isValid: Schema.Boolean.annotate({
    description: 'True if this access is up to date with the current version of the app',
  }),
  userId: Schema.String.annotate({ description: 'The id for this user' }),
})
  .annotate({ description: '' })
  .annotate({ identifier: 'Access' })

export type Access = Schema.Schema.Type<typeof AccessSchema>

export const AccountSchema = Schema.Struct({
  accountName: Schema.String.annotate({ description: 'The name of the Stripe account' }),
  country: Schema.String.annotate({ description: 'The country for this Stripe account' }),
  defaultCurrency: Schema.String.annotate({
    description: 'The default currency for this Stripe account',
  }),
  stripeId: Schema.String.annotate({ description: 'The id of the Stripe account' }),
})
  .annotate({ description: 'The connected Stripe account for a developer' })
  .annotate({ identifier: 'Account' })

export type Account = Schema.Schema.Type<typeof AccountSchema>

export const AccountsSchema = Schema.Struct({
  accounts: Schema.Array(AccountSchema).annotate({
    description: 'An array of connected Stripe accounts',
  }),
  developerId: Schema.String.annotate({ description: 'The id of the developer' }),
})
  .annotate({ description: "A developer's connected Stripe accounts" })
  .annotate({ identifier: 'Accounts' })

export type Accounts = Schema.Schema.Type<typeof AccountsSchema>

export const RestrictionsSchema = Schema.Struct({
  own: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        "A custom object containing fields paired with an array value of restrictions. Restricts the users that may own this app. Example: {'country':['Canada','Mexico']}",
    }),
  ),
  view: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        "A custom object containing fields paired with an array value of restrictions. Restricts the users that may view this app. Example: {'country':['Canada','Mexico']}",
    }),
  ),
})
  .annotate({ description: 'Resticts users from accessing this app' })
  .annotate({ identifier: 'Restrictions' })

export type Restrictions = Schema.Schema.Type<typeof RestrictionsSchema>

export const ModelSchema = Schema.Struct({
  billingPeriod: Schema.optionalKey(
    Schema.Literals(['daily', 'weekly', 'monthly', 'annually']).annotate({
      description:
        'The billingPeriod along with the billingPeriodUnit make up the time between billing cycles',
    }),
  ),
  billingPeriodUnit: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The billingPeriod along with the billingPeriodUnit make up the time between billing cycles',
    }),
  ),
  commission: Schema.Number.check(Schema.isInt()).annotate({
    description:
      "The marketplace commission applied to this app's model multiplied by 100 to include two digits for fractions of a percent",
  }),
  currency: Schema.String.annotate({ description: 'The ISO 4217 currency code for this price' }),
  customData: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'A custom JSON object that you can create and attach to this record',
    }),
  ),
  feePayer: Schema.Literals(['developer', 'marketplace']).annotate({
    description: 'The payee that will be paying for any payment processing fees',
  }),
  license: Schema.Literal('single').annotate({
    description:
      'The license model type. Single allows a purchase to a single user or organization',
  }),
  modelId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The id that uniquely identifies this model' }),
  ),
  price: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The price of this app in cents',
  }),
  subtype: Schema.optionalKey(
    Schema.Literals(['usage', 'seat']).annotate({ description: 'The pricing model subtype' }),
  ),
  trial: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The maximum number of free trial days available',
  }),
  type: Schema.Literals(['free', 'single', 'recurring']).annotate({
    description:
      'The pricing model type. Free has no cost, single has a one time purchase cost and recurring requires a monthly subscription',
  }),
})
  .annotate({ description: 'The model that describes the cost and pricing for apps' })
  .annotate({ identifier: 'Model' })

export type Model = Schema.Schema.Type<typeof ModelSchema>

export const OwnershipSchema = Schema.Struct({
  appId: Schema.String.annotate({ description: 'The id of the app that is owned' }),
  customData: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'A custom JSON object that you can create and attach to this record',
    }),
  ),
  date: Schema.Union([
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
    .annotate({ description: 'The date (in millis) of when this app was owned' }),
  developerId: Schema.String.annotate({ description: 'The id of the developer for this app' }),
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
      .annotate({ description: 'The date (in millis) of when this app ownership expires' }),
  ),
  model: ModelSchema,
  ownershipId: Schema.String.annotate({ description: 'The id of this ownership' }),
  ownershipStatus: Schema.Literals(['pending', 'active', 'uninstalled', 'cancelled']).annotate({
    description: 'The current ownership status for this app',
  }),
  ownershipType: Schema.Literals(['full', 'subscription', 'trial']).annotate({
    description: 'The current ownership type for this app',
  }),
  uninstallDate: Schema.optionalKey(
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
      .annotate({ description: 'The date (in millis) of when this app was uninstalled' }),
  ),
  userId: Schema.String.annotate({ description: 'The id of the user that owns this app' }),
})
  .annotate({ description: '' })
  .annotate({ identifier: 'Ownership' })

export type Ownership = Schema.Schema.Type<typeof OwnershipSchema>

export const ProfanitySchema = Schema.Struct({
  end: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The ending location of the profanity',
  }),
  start: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The starting location of the profanity',
  }),
  word: Schema.String.annotate({ description: 'The profane word' }),
})
  .annotate({ description: 'Profanity found in this review' })
  .annotate({ identifier: 'Profanity' })

export type Profanity = Schema.Schema.Type<typeof ProfanitySchema>

export const StatusSchema = Schema.Struct({
  profanity: Schema.Array(ProfanitySchema).annotate({
    description: 'A list of profanity found in this review',
  }),
  reason: Schema.Literals(['profanity', 'spam']).annotate({
    description: 'Text describing the reason for the current status',
  }),
  value: Schema.Literals(['pending', 'spam', 'flagged', 'approved']).annotate({
    description: 'The current status value',
  }),
})
  .annotate({ description: 'The current status of this review' })
  .annotate({ identifier: 'Status' })

export type Status = Schema.Schema.Type<typeof StatusSchema>

export const AppSchema = Schema.Struct({
  access: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A custom defined list of access requirements',
    }),
  ),
  allow: RestrictionsSchema,
  appId: Schema.String.annotate({ description: 'The id of this app' }),
  attributes: Schema.Struct({}).annotate({
    description: 'A custom defined list of app attributes',
  }),
  created: Schema.Union([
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
    .annotate({ description: 'The date (in millis) that this app was created' }),
  customData: Schema.Struct({}).annotate({
    description: 'A custom JSON object that you can create and attach to this record',
  }),
  developerId: Schema.String.annotate({
    description: 'The id of the developer that owns this app',
  }),
  isLive: Schema.Boolean.annotate({ description: 'True if this is the live version of the app' }),
  lastUpdated: Schema.Union([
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
    .annotate({ description: 'The date (in millis) that this app was last modified' }),
  model: Schema.Array(ModelSchema).annotate({
    description: 'The models that describes the cost and pricing for this app',
  }),
  name: Schema.String.annotate({ description: 'The name of this app' }),
  ownership: Schema.optionalKey(OwnershipSchema),
  randomize: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'A random number that changes hourly and is used for achieving a random sort order when displaying apps',
  }),
  rating: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(500),
  ).annotate({
    description:
      'The average review rating for this app. Reviews are rated from 100 (one star) to 500 (five star)',
  }),
  restrict: RestrictionsSchema,
  reviewCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of approved reviews for this app.',
    }),
  ),
  safeName: Schema.Array(Schema.String).annotate({
    description:
      'URL safe aliases that can be used to identify this app even after name changes. The current alias is always at position 0.',
  }),
  statistics: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'A field containing summary stats about the app and is specially designed to allow apps to be sorted by popularity',
    }),
  ),
  status: StatusSchema,
  submittedDate: Schema.optionalKey(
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
      .annotate({ description: 'The date (in millis) that this app was submitted for approval' }),
  ),
  type: Schema.optionalKey(Schema.String.annotate({ description: 'The type for this app' })),
  version: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The version number for this app',
  }),
})
  .annotate({ description: 'An app' })
  .annotate({ identifier: 'App' })

export type App = Schema.Schema.Type<typeof AppSchema>

export const AppPagesSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total number of results',
  }),
  list: Schema.Array(AppSchema).annotate({ description: 'An array of apps for the current page' }),
  pageNumber: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The current page number for this result set',
    }),
  ),
  pages: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The total number of pages available for this result set',
    }),
  ),
})
  .annotate({ description: 'Pages of app results' })
  .annotate({ identifier: 'AppPages' })

export type AppPages = Schema.Schema.Type<typeof AppPagesSchema>

export const DataTotalSchema = Schema.StructWithRest(
  Schema.Struct({
    $field: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({ description: 'The totals for the field' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => ['$appId'].every((key) => key in input)))
  .annotate({ description: 'The totals for the field' })
  .annotate({ identifier: 'DataTotal' })

export type DataTotal = Schema.Schema.Type<typeof DataTotalSchema>

export const AppTotalSchema = Schema.Struct({ $appId: DataTotalSchema })
  .annotate({ description: 'The totals for the app' })
  .annotate({ identifier: 'AppTotal' })

export type AppTotal = Schema.Schema.Type<typeof AppTotalSchema>

export const ParentSchema = Schema.Struct({ status: Schema.optionalKey(StatusSchema) })
  .annotate({ description: 'Details of the live version of this app' })
  .annotate({ identifier: 'Parent' })

export type Parent = Schema.Schema.Type<typeof ParentSchema>

export const AppVersionSchema = Schema.Struct({
  access: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A custom defined list of access requirements',
    }),
  ),
  allow: RestrictionsSchema,
  appId: Schema.String.annotate({ description: 'The id of this app' }),
  attributes: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'A custom defined list of app attributes' }),
  ),
  created: Schema.Union([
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
    .annotate({ description: 'The date (in millis) that this app was created' }),
  customData: Schema.Struct({}).annotate({
    description: 'A custom JSON object that you can create and attach to this record',
  }),
  developerId: Schema.String.annotate({
    description: 'The id of the developer that owns this app',
  }),
  isLatestVersion: Schema.Boolean.annotate({
    description: 'True if this is the latest version of this app',
  }),
  isLive: Schema.Boolean.annotate({ description: 'True if this is the live version of the app' }),
  lastUpdated: Schema.Union([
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
    .annotate({ description: 'The date (in millis) that this app was last modified' }),
  model: Schema.Array(ModelSchema).annotate({
    description: 'The models that describes the cost and pricing for this app',
  }),
  name: Schema.String.annotate({ description: 'The name of this app' }),
  parent: ParentSchema,
  rating: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(500),
    ).annotate({
      description:
        'The average review rating for this app. Reviews are rated from 100 (one star) to 500 (five star)',
    }),
  ),
  restrict: RestrictionsSchema,
  reviewCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of approved reviews for this app.',
    }),
  ),
  safeName: Schema.Array(Schema.String).annotate({
    description:
      'URL safe aliases that can be used to identify this app even after name changes. The current alias is always at position 0.',
  }),
  status: StatusSchema,
  type: Schema.optionalKey(Schema.String.annotate({ description: 'The type for this app' })),
  version: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The version number for this app',
  }),
})
  .annotate({ description: 'An AppVersion' })
  .annotate({ identifier: 'AppVersion' })

export type AppVersion = Schema.Schema.Type<typeof AppVersionSchema>

export const AppEntrySchema = Schema.Struct({
  appId: Schema.String.annotate({ description: 'The id of the app involved in this action' }),
  date: Schema.Union([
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
    .annotate({ description: 'The date (in millis) of when this action was performed' }),
})
  .annotate({ description: '' })
  .annotate({ identifier: 'App_Entry' })

export type AppEntry = Schema.Schema.Type<typeof AppEntrySchema>

export const AttributesSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'The name of this attribute' }),
  type: Schema.Literals(['text', 'select', 'multi']).annotate({
    description: 'The type of this attribute',
  }),
  values: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A comma seperated list of values allowed for this attribute',
    }),
  ),
})
  .annotate({ description: 'An app attribute' })
  .annotate({ identifier: 'Attributes' })

export type Attributes = Schema.Schema.Type<typeof AttributesSchema>

export const CardSchema = Schema.Struct({
  address_city: Schema.optionalKey(
    Schema.String.annotate({ description: "The card holder's city" }),
  ),
  address_country: Schema.optionalKey(
    Schema.String.annotate({ description: "The card holder's country" }),
  ),
  address_line1: Schema.optionalKey(
    Schema.String.annotate({ description: "The card holder's street address" }),
  ),
  address_line2: Schema.optionalKey(
    Schema.String.annotate({ description: "The card holder's street address" }),
  ),
  address_state: Schema.optionalKey(
    Schema.String.annotate({ description: "The card holder's city state/province" }),
  ),
  address_zip: Schema.optionalKey(
    Schema.String.annotate({ description: "The card holder's zip/postal code" }),
  ),
  brand: Schema.String.annotate({ description: 'The brand of the credit card. Example: Visa' }),
  cardId: Schema.String.annotate({ description: 'The id for this credit card' }),
  exp_month: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The two digit expiration month',
  }),
  exp_year: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The four digit expiration year',
  }),
  isDefault: Schema.Boolean.annotate({ description: 'True if this is the default credit card' }),
  last4: Schema.String.annotate({ description: 'The last 4 digits of the credit card number' }),
  name: Schema.String.annotate({ description: "The card holder's full name" }),
})
  .annotate({ description: '' })
  .annotate({ identifier: 'Card' })

export type Card = Schema.Schema.Type<typeof CardSchema>

export const CardsSchema = Schema.Struct({
  cards: Schema.Array(CardSchema).annotate({
    description: 'An array of credit cards added by this user',
  }),
  userId: Schema.String.annotate({ description: 'The id of this user' }),
})
  .annotate({ description: "A User's credit card details" })
  .annotate({ identifier: 'Cards' })

export type Cards = Schema.Schema.Type<typeof CardsSchema>

export const CategorySchema = Schema.Struct({
  description: Schema.String.annotate({ description: 'The description of this category' }),
  name: Schema.String.annotate({ description: 'The name of this category' }),
})
  .annotate({ description: 'The category supported by this category group' })
  .annotate({ identifier: 'Category' })

export type Category = Schema.Schema.Type<typeof CategorySchema>

export const CategoryGroupsSchema = Schema.Struct({
  categories: Schema.Array(CategorySchema).annotate({
    description: 'The categories supported by this category group',
  }),
  name: Schema.String.annotate({ description: 'The name of this category group' }),
})
  .annotate({ description: 'The category groups supported by this marketplace' })
  .annotate({ identifier: 'CategoryGroups' })

export type CategoryGroups = Schema.Schema.Type<typeof CategoryGroupsSchema>

export const DeveloperSchema = Schema.Struct({
  created: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The time (in millis) of when this developer was created',
  }),
  customData: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'A custom JSON object that you can create and attach to this record',
    }),
  ),
  developerId: Schema.String.annotate({ description: 'The id of this developer' }),
  email: Schema.optionalKey(Schema.String.annotate({ description: "The developer's email" })),
  name: Schema.optionalKey(Schema.String.annotate({ description: "The developer's name" })),
  type: Schema.optionalKey(Schema.String.annotate({ description: 'The type for this developer' })),
})
  .annotate({ description: 'A Developer' })
  .annotate({ identifier: 'Developer' })

export type Developer = Schema.Schema.Type<typeof DeveloperSchema>

export const DeveloperAccountSchema = Schema.Struct({
  customData: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'A custom JSON object that you can create and attach to this record',
    }),
  ),
  developerAccountId: Schema.String.annotate({ description: 'The id of this developer account' }),
  developerId: Schema.String.annotate({
    description: 'The id of the developer that this account belongs to',
  }),
  email: Schema.optionalKey(Schema.String.annotate({ description: 'The contact email address' })),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name for the account' })),
})
  .annotate({ description: 'A Developer Account' })
  .annotate({ identifier: 'DeveloperAccount' })

export type DeveloperAccount = Schema.Schema.Type<typeof DeveloperAccountSchema>

export const DeveloperAccountPagesSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total number of results',
  }),
  list: Schema.Array(DeveloperAccountSchema).annotate({
    description: 'An array of developerAccounts for the current page',
  }),
  pageNumber: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The current page number for this result set',
  }),
  pages: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total number of pages available for this result set',
  }),
})
  .annotate({ description: 'Pages of developerAccount results' })
  .annotate({ identifier: 'DeveloperAccountPages' })

export type DeveloperAccountPages = Schema.Schema.Type<typeof DeveloperAccountPagesSchema>

export const DeveloperPagesSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total number of results',
  }),
  list: Schema.Array(DeveloperSchema).annotate({
    description: 'An array of developers for the current page',
  }),
  pageNumber: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The current page number for this result set',
  }),
  pages: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total number of pages available for this result set',
  }),
})
  .annotate({ description: 'Pages of developer results' })
  .annotate({ identifier: 'DeveloperPages' })

export type DeveloperPages = Schema.Schema.Type<typeof DeveloperPagesSchema>

export const DeveloperTokenSchema = Schema.Struct({
  developerId: Schema.String.annotate({
    description: 'The id of the developer connecting their Stripe account',
  }),
  expires: Schema.Union([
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
    .annotate({ description: 'The time (in milliseconds) when this URL expires' }),
  targetUrl: Schema.String.annotate({
    description: 'The URL that this developer can use to connect their Stripe account',
  }),
})
  .annotate({ description: '' })
  .annotate({ identifier: 'DeveloperToken' })

export type DeveloperToken = Schema.Schema.Type<typeof DeveloperTokenSchema>

export const UserSchema = Schema.Struct({
  created: Schema.Union([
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
    .annotate({ description: 'The date (in millis) of when this user was created' }),
  customData: Schema.Struct({}).annotate({
    description: 'A custom JSON object that you can create and attach to this record',
  }),
  email: Schema.optionalKey(Schema.String.annotate({ description: "The user's email" })),
  name: Schema.optionalKey(Schema.String.annotate({ description: "The user's name" })),
  type: Schema.optionalKey(Schema.String.annotate({ description: 'The type for this user' })),
  userId: Schema.String.annotate({ description: 'The id of this user' }),
})
  .annotate({ description: 'A User' })
  .annotate({ identifier: 'User' })

export type User = Schema.Schema.Type<typeof UserSchema>

export const UserAccountSchema = Schema.Struct({
  customData: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'A custom JSON object that you can create and attach to this record',
    }),
  ),
  email: Schema.optionalKey(Schema.String.annotate({ description: 'The contact email address' })),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name for the account' })),
  userAccountId: Schema.String.annotate({ description: 'The id of this user account' }),
  userId: Schema.String.annotate({
    description: 'The id of this user that this account belongs to',
  }),
})
  .annotate({ description: 'A User Account' })
  .annotate({ identifier: 'UserAccount' })

export type UserAccount = Schema.Schema.Type<typeof UserAccountSchema>

export const ReviewSchema = Schema.Struct({
  appId: Schema.String.annotate({ description: 'The Id of the App that owns this review' }),
  customData: Schema.String.annotate({
    description: 'A custom JSON object that you can create and attach to this record',
  }),
  description: Schema.String.annotate({
    description: "The review's description. Limited to 2000 characters.",
  }),
  headline: Schema.String.annotate({
    description: "The review's headline. Limited to 50 characters.",
  }),
  rating: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'The rating given within this review. The rating is represented as an integer between 100 and 500 (1 - 5 stars)',
  }),
  reportDate: Schema.Union([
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
    .annotate({ description: 'The date (in millis) this Review was posted' }),
  reviewId: Schema.String.annotate({ description: 'The id for this review.' }),
  status: StatusSchema,
  type: Schema.optionalKey(Schema.String.annotate({ description: 'The type for this review' })),
  user: Schema.optionalKey(UserSchema),
  userAccount: Schema.optionalKey(UserAccountSchema),
  userAccountId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The id of the user account that posted this review' }),
  ),
  userId: Schema.String.annotate({ description: 'The id of the User that posted this review' }),
})
  .annotate({ description: 'A Review' })
  .annotate({ identifier: 'Review' })

export type Review = Schema.Schema.Type<typeof ReviewSchema>

export const TransactionSchema = Schema.Struct({
  amount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total amount paid in cents',
  }),
  appId: Schema.String.annotate({
    description: 'The id of the app involved with this transaction',
  }),
  customData: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'A custom JSON object that you can create and attach to this record',
    }),
  ),
  date: Schema.Union([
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
    .annotate({ description: 'The date (in millis) of when this transaction occurred' }),
  developerAmount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The total amount paid to the developer in cents',
    }),
  ),
  developerId: Schema.String.annotate({
    description: 'The id of the developer involved with this transaction',
  }),
  feeAmount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The total amount paid to payment processing fees in cents',
    }),
  ),
  marketplaceAmount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The total amount paid to the marketplace owner in cents',
    }),
  ),
  ownershipId: Schema.String.annotate({
    description: 'The id for the ownership associated with this transaction',
  }),
  transactionId: Schema.String.annotate({ description: 'The id for this transaction' }),
  type: Schema.Literals(['payment', 'refund']).annotate({
    description: 'The type for this transaction',
  }),
  userId: Schema.String.annotate({ description: 'The id of the user making the transaction' }),
})
  .annotate({ description: 'A transaction for an app initiated by a user' })
  .annotate({ identifier: 'Transaction' })

export type Transaction = Schema.Schema.Type<typeof TransactionSchema>

export const EventSchema = Schema.StructWithRest(
  Schema.Struct({
    app: Schema.optionalKey(AppSchema),
    createdDate: Schema.Union([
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
      .annotate({ description: 'The date (in millis) of when this event occurred' }),
    description: Schema.optionalKey(
      Schema.String.annotate({ description: 'A description of the event' }),
    ),
    developer: Schema.optionalKey(DeveloperSchema),
    eventId: Schema.String.annotate({ description: 'The id of the event' }),
    eventType: Schema.Literals([
      'app.submitted',
      'app.approved',
      'app.suspended',
      'app.unsuspended',
      'app.rejected',
      'app.inReview',
      'app.installed',
      'app.uninstalled',
      'review.created',
      'review.updated',
      'review.approved',
      'review.spam',
      'review.removed',
      'user.created',
      'user.updated',
      'user.removed',
      'user.invalidPaymentDetails',
      'user.paymentDetailsRequired',
      'developer.created',
      'developer.updated',
      'developer.removed',
      'developer.paymentDetailsRequired',
      'permission.added',
      'permission.removed',
      'payment.complete',
      'payment.refunded',
      'payment.required',
      'ownership.expired',
    ]).annotate({ description: 'The current event type' }),
    marketplaceId: Schema.String.annotate({
      description: 'The id of the marketplace that owns this event',
    }),
    ownership: Schema.optionalKey(OwnershipSchema),
    review: Schema.optionalKey(ReviewSchema),
    transaction: Schema.optionalKey(TransactionSchema),
    user: Schema.optionalKey(UserSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => ['message'].every((key) => key in input)))
  .annotate({ description: '' })
  .annotate({ identifier: 'Event' })

export type Event = Schema.Schema.Type<typeof EventSchema>

export const HashSchema = Schema.Struct({
  MD5: Schema.optionalKey(
    Schema.String.annotate({ description: 'The MD5 hash for this uploaded file.' }),
  ),
  'SHA-1': Schema.optionalKey(
    Schema.String.annotate({ description: 'The SHA-1 hash for this uploaded file.' }),
  ),
  'SHA-256': Schema.optionalKey(
    Schema.String.annotate({ description: 'The SHA-256 hash for this uploaded file.' }),
  ),
})
  .annotate({ description: 'The hashes requested for the file.' })
  .annotate({ identifier: 'Hash' })

export type Hash = Schema.Schema.Type<typeof HashSchema>

export const FoundVirusSchema = Schema.StructWithRest(
  Schema.Struct({
    fileName: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the file' })),
    virusName: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the virus' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => ['url'].every((key) => key in input)))
  .annotate({ description: 'The virus found within this file' })
  .annotate({ identifier: 'FoundVirus' })

export type FoundVirus = Schema.Schema.Type<typeof FoundVirusSchema>

export const VirusScanSchema = Schema.Struct({
  finished: Schema.optionalKey(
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
      .annotate({ description: "The date (in milliseconds) when this file finished it's scan" }),
  ),
  foundViruses: Schema.optionalKey(
    Schema.Array(FoundVirusSchema).annotate({
      description: 'The list of viruses found in this file',
    }),
  ),
  started: Schema.optionalKey(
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
      .annotate({ description: "The date (in milliseconds) when this file started it's scan" }),
  ),
  status: Schema.String.annotate({
    description: 'The status of this scan. Can be NOT_SCANNED, CLEAN or DIRTY',
  }),
})
  .annotate({ description: 'The virus scan results for this file' })
  .annotate({ identifier: 'VirusScan' })

export type VirusScan = Schema.Schema.Type<typeof VirusScanSchema>

export const FileSchema = Schema.Struct({
  contentType: Schema.optionalKey(
    Schema.String.annotate({ description: 'The internet media type of the file' }),
  ),
  fileId: Schema.String.annotate({ description: 'The id of the uploaded file' }),
  fileUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'The path where the file can be located.' }),
  ),
  hash: Schema.optionalKey(HashSchema),
  mimeCheck: Schema.optionalKey(
    Schema.Literals(['PASSED', 'FAILED']).annotate({
      description:
        "The mime type validation check to see if the extension of this file matches it's content. Can be PASSED or FAILED",
    }),
  ),
  name: Schema.String.annotate({ description: 'The name of the uploaded file' }),
  size: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The number of bytes in the uploaded file',
  }),
  uploadDate: Schema.Union([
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
    .annotate({ description: 'The time in milliseconds when the file was uploaded' }),
  virusScan: Schema.optionalKey(VirusScanSchema),
})
  .annotate({ description: 'The file ids of the uploaded file' })
  .annotate({ identifier: 'File' })

export type File = Schema.Schema.Type<typeof FileSchema>

export const FileDownloadSchema = Schema.Struct({
  url: Schema.String.annotate({ description: 'The signed URL for downloading a private file' }),
})
  .annotate({ description: 'The signed URL for downloading a private file' })
  .annotate({ identifier: 'FileDownload' })

export type FileDownload = Schema.Schema.Type<typeof FileDownloadSchema>

export const FilePagesSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total number of results',
  }),
  list: Schema.Array(FileSchema).annotate({
    description: 'An array of users for the current page',
  }),
  pageNumber: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The current page number for this result set',
    }),
  ),
  pages: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The total number of pages available for this result set',
    }),
  ),
})
  .annotate({ description: 'Pages of file results' })
  .annotate({ identifier: 'File_Pages' })

export type FilePages = Schema.Schema.Type<typeof FilePagesSchema>

export const MarketSchema = Schema.Struct({
  attributes: Schema.Array(AttributesSchema).annotate({
    description: 'The different app attributes supported by this marketplace',
  }),
  categoryGroups: Schema.optionalKey(
    Schema.Array(CategoryGroupsSchema).annotate({
      description: 'The category groups supported by this marketplace',
    }),
  ),
  marketplaceId: Schema.String.annotate({ description: 'The id of this marketplace' }),
  previewAppUrl: Schema.String.annotate({
    description: 'The URL template for previewing apps on this marketplace',
  }),
  viewAppUrl: Schema.String.annotate({
    description: 'The URL template for viewing apps on this marketplace',
  }),
})
  .annotate({ description: 'A marketplace' })
  .annotate({ identifier: 'Market' })

export type Market = Schema.Schema.Type<typeof MarketSchema>

export const MarketPagesSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total number of results',
  }),
  list: Schema.Array(MarketSchema).annotate({
    description: 'An array of markets for the current page',
  }),
  pageNumber: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The current page number for this result set',
    }),
  ),
  pages: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The total number of pages available for this result set',
    }),
  ),
})
  .annotate({ description: 'Pages of marketplace results' })
  .annotate({ identifier: 'Market_Pages' })

export type MarketPages = Schema.Schema.Type<typeof MarketPagesSchema>

export const OwnershipPagesSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total number of results',
  }),
  list: Schema.Array(OwnershipSchema).annotate({
    description: 'An array of ownership records for the current page',
  }),
  pageNumber: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The current page number for this result set',
    }),
  ),
  pages: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The total number of pages available for this result set',
    }),
  ),
})
  .annotate({ description: 'Pages of ownership results' })
  .annotate({ identifier: 'OwnershipPages' })

export type OwnershipPages = Schema.Schema.Type<typeof OwnershipPagesSchema>

export const RevenueSchema = Schema.Struct({
  developer: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total revenue generated for the developer by this app in cents',
  }),
  total: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total revenue generated by this app in cents',
  }),
})
  .annotate({ description: 'The revenue generated by this app' })
  .annotate({ identifier: 'Revenue' })

export type Revenue = Schema.Schema.Type<typeof RevenueSchema>

export const ReviewPagesSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total number of results',
  }),
  list: Schema.Array(ReviewSchema).annotate({
    description: 'An array of reviews for the current page',
  }),
  pageNumber: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The current page number for this result set',
    }),
  ),
  pages: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The total number of pages available for this result set',
    }),
  ),
})
  .annotate({ description: 'Pages of review results' })
  .annotate({ identifier: 'ReviewPages' })

export type ReviewPages = Schema.Schema.Type<typeof ReviewPagesSchema>

export const ReviewEntrySchema = Schema.Struct({
  date: Schema.Union([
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
    .annotate({ description: 'The date (in millis) of when this action was performed' }),
  reviewId: Schema.String.annotate({ description: 'The id of the review involved in this action' }),
})
  .annotate({ description: '' })
  .annotate({ identifier: 'Review_Entry' })

export type ReviewEntry = Schema.Schema.Type<typeof ReviewEntrySchema>

export const SearchPagesSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total number of results',
  }),
  list: Schema.Array(AppSchema).annotate({
    description: 'An array of results for the current page',
  }),
  pageNumber: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The current page number for this result set',
    }),
  ),
  pages: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The total number of pages available for this result set',
    }),
  ),
})
  .annotate({ description: 'Pages of search results' })
  .annotate({ identifier: 'SearchPages' })

export type SearchPages = Schema.Schema.Type<typeof SearchPagesSchema>

export const StatSchema = Schema.Struct({
  value: Schema.Union([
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
    .annotate({ description: 'The statistic value' }),
})
  .annotate({ description: 'The statistic value' })
  .annotate({ identifier: 'Stat' })

export type Stat = Schema.Schema.Type<typeof StatSchema>

export const TotalSchema = Schema.Struct({
  apps: AppTotalSchema,
  end: Schema.optionalKey(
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
      .annotate({ description: 'The end date for this total (in millis)' }),
  ),
  start: Schema.optionalKey(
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
      .annotate({ description: 'The start date for this total (in millis)' }),
  ),
  totals: DataTotalSchema,
})
  .annotate({ description: 'The total number of events for a particular field' })
  .annotate({ identifier: 'Total' })

export type Total = Schema.Schema.Type<typeof TotalSchema>

export const TransactionPagesSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total number of results',
  }),
  list: Schema.Array(TransactionSchema).annotate({
    description: 'An array of paymnets for the current page',
  }),
  pageNumber: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The current page number for this result set',
    }),
  ),
  pages: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The total number of pages available for this result set',
    }),
  ),
})
  .annotate({ description: 'Pages of transaction results' })
  .annotate({ identifier: 'TransactionPages' })

export type TransactionPages = Schema.Schema.Type<typeof TransactionPagesSchema>

export const UserAccountPagesSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total number of results',
  }),
  list: Schema.Array(UserAccountSchema).annotate({
    description: 'An array of userAccounts for the current page',
  }),
  pageNumber: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The current page number for this result set',
    }),
  ),
  pages: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The total number of pages available for this result set',
    }),
  ),
})
  .annotate({ description: 'Pages of userAccount results' })
  .annotate({ identifier: 'UserAccountPages' })

export type UserAccountPages = Schema.Schema.Type<typeof UserAccountPagesSchema>

export const UserPagesSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total number of results',
  }),
  list: Schema.Array(UserSchema).annotate({
    description: 'An array of users for the current page',
  }),
  pageNumber: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The current page number for this result set',
    }),
  ),
  pages: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The total number of pages available for this result set',
    }),
  ),
})
  .annotate({ description: 'Pages of user results' })
  .annotate({ identifier: 'UserPages' })

export type UserPages = Schema.Schema.Type<typeof UserPagesSchema>

export const VersionPagesSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total number of results',
  }),
  list: Schema.Array(AppVersionSchema).annotate({
    description: 'An array of apps for the current page',
  }),
  pageNumber: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The current page number for this result set',
    }),
  ),
  pages: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The total number of pages available for this result set',
    }),
  ),
})
  .annotate({ description: 'Pages of AppVersion results' })
  .annotate({ identifier: 'VersionPages' })

export type VersionPages = Schema.Schema.Type<typeof VersionPagesSchema>

export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' }
