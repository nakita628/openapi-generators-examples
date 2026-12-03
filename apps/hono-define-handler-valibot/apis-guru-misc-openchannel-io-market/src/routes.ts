import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AccessSchema = v.pipe(
  v.object({
    access: v.pipe(
      v.array(v.string()),
      v.description('The approved access restrictions for this app'),
    ),
    appId: v.pipe(v.string(), v.description('The id of the app that owns this access key')),
    date: v.pipe(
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
      v.description('The time (in milliseconds) of when the user agreed to the access request'),
    ),
    ip: v.pipe(
      v.string(),
      v.description('The ip address of the user agreeing to the access request'),
    ),
    isValid: v.pipe(
      v.boolean(),
      v.description('True if this access is up to date with the current version of the app'),
    ),
    userId: v.pipe(v.string(), v.description('The id for this user')),
  }),
  v.description(''),
)

export type Access = v.InferOutput<typeof AccessSchema>

export const AccountSchema = v.pipe(
  v.object({
    accountName: v.pipe(v.string(), v.description('The name of the Stripe account')),
    country: v.pipe(v.string(), v.description('The country for this Stripe account')),
    defaultCurrency: v.pipe(
      v.string(),
      v.description('The default currency for this Stripe account'),
    ),
    stripeId: v.pipe(v.string(), v.description('The id of the Stripe account')),
  }),
  v.description('The connected Stripe account for a developer'),
)

export type Account = v.InferOutput<typeof AccountSchema>

export const AccountsSchema = v.pipe(
  v.object({
    accounts: v.pipe(
      v.array(AccountSchema),
      v.description('An array of connected Stripe accounts'),
    ),
    developerId: v.pipe(v.string(), v.description('The id of the developer')),
  }),
  v.description("A developer's connected Stripe accounts"),
)

export type Accounts = v.InferOutput<typeof AccountsSchema>

export const RestrictionsSchema = v.pipe(
  v.partial(
    v.object({
      own: v.pipe(
        v.object({}),
        v.description(
          "A custom object containing fields paired with an array value of restrictions. Restricts the users that may own this app. Example: {'country':['Canada','Mexico']}",
        ),
      ),
      view: v.pipe(
        v.object({}),
        v.description(
          "A custom object containing fields paired with an array value of restrictions. Restricts the users that may view this app. Example: {'country':['Canada','Mexico']}",
        ),
      ),
    }),
  ),
  v.description('Resticts users from accessing this app'),
)

export type Restrictions = v.InferOutput<typeof RestrictionsSchema>

export const ModelSchema = v.pipe(
  v.object({
    billingPeriod: v.optional(
      v.pipe(
        v.picklist(['daily', 'weekly', 'monthly', 'annually']),
        v.description(
          'The billingPeriod along with the billingPeriodUnit make up the time between billing cycles',
        ),
      ),
    ),
    billingPeriodUnit: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The billingPeriod along with the billingPeriodUnit make up the time between billing cycles',
        ),
      ),
    ),
    commission: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        "The marketplace commission applied to this app's model multiplied by 100 to include two digits for fractions of a percent",
      ),
    ),
    currency: v.pipe(v.string(), v.description('The ISO 4217 currency code for this price')),
    customData: v.optional(
      v.pipe(
        v.object({}),
        v.description('A custom JSON object that you can create and attach to this record'),
      ),
    ),
    feePayer: v.pipe(
      v.picklist(['developer', 'marketplace']),
      v.description('The payee that will be paying for any payment processing fees'),
    ),
    license: v.pipe(
      v.literal('single'),
      v.description(
        'The license model type. Single allows a purchase to a single user or organization',
      ),
    ),
    modelId: v.optional(
      v.pipe(v.string(), v.description('The id that uniquely identifies this model')),
    ),
    price: v.pipe(v.pipe(v.number(), v.integer()), v.description('The price of this app in cents')),
    subtype: v.optional(
      v.pipe(v.picklist(['usage', 'seat']), v.description('The pricing model subtype')),
    ),
    trial: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The maximum number of free trial days available'),
    ),
    type: v.pipe(
      v.picklist(['free', 'single', 'recurring']),
      v.description(
        'The pricing model type. Free has no cost, single has a one time purchase cost and recurring requires a monthly subscription',
      ),
    ),
  }),
  v.description('The model that describes the cost and pricing for apps'),
)

export type Model = v.InferOutput<typeof ModelSchema>

export const OwnershipSchema = v.pipe(
  v.object({
    appId: v.pipe(v.string(), v.description('The id of the app that is owned')),
    customData: v.optional(
      v.pipe(
        v.object({}),
        v.description('A custom JSON object that you can create and attach to this record'),
      ),
    ),
    date: v.pipe(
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
      v.description('The date (in millis) of when this app was owned'),
    ),
    developerId: v.pipe(v.string(), v.description('The id of the developer for this app')),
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
        v.description('The date (in millis) of when this app ownership expires'),
      ),
    ),
    model: ModelSchema,
    ownershipId: v.pipe(v.string(), v.description('The id of this ownership')),
    ownershipStatus: v.pipe(
      v.picklist(['pending', 'active', 'uninstalled', 'cancelled']),
      v.description('The current ownership status for this app'),
    ),
    ownershipType: v.pipe(
      v.picklist(['full', 'subscription', 'trial']),
      v.description('The current ownership type for this app'),
    ),
    uninstallDate: v.optional(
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
        v.description('The date (in millis) of when this app was uninstalled'),
      ),
    ),
    userId: v.pipe(v.string(), v.description('The id of the user that owns this app')),
  }),
  v.description(''),
)

export type Ownership = v.InferOutput<typeof OwnershipSchema>

export const ProfanitySchema = v.pipe(
  v.object({
    end: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The ending location of the profanity'),
    ),
    start: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The starting location of the profanity'),
    ),
    word: v.pipe(v.string(), v.description('The profane word')),
  }),
  v.description('Profanity found in this review'),
)

export type Profanity = v.InferOutput<typeof ProfanitySchema>

export const StatusSchema = v.pipe(
  v.object({
    profanity: v.pipe(
      v.array(ProfanitySchema),
      v.description('A list of profanity found in this review'),
    ),
    reason: v.pipe(
      v.picklist(['profanity', 'spam']),
      v.description('Text describing the reason for the current status'),
    ),
    value: v.pipe(
      v.picklist(['pending', 'spam', 'flagged', 'approved']),
      v.description('The current status value'),
    ),
  }),
  v.description('The current status of this review'),
)

export type Status = v.InferOutput<typeof StatusSchema>

export const AppSchema = v.pipe(
  v.object({
    access: v.optional(
      v.pipe(v.array(v.string()), v.description('A custom defined list of access requirements')),
    ),
    allow: RestrictionsSchema,
    appId: v.pipe(v.string(), v.description('The id of this app')),
    attributes: v.pipe(v.object({}), v.description('A custom defined list of app attributes')),
    created: v.pipe(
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
      v.description('The date (in millis) that this app was created'),
    ),
    customData: v.pipe(
      v.object({}),
      v.description('A custom JSON object that you can create and attach to this record'),
    ),
    developerId: v.pipe(v.string(), v.description('The id of the developer that owns this app')),
    isLive: v.pipe(v.boolean(), v.description('True if this is the live version of the app')),
    lastUpdated: v.pipe(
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
      v.description('The date (in millis) that this app was last modified'),
    ),
    model: v.pipe(
      v.array(ModelSchema),
      v.description('The models that describes the cost and pricing for this app'),
    ),
    name: v.pipe(v.string(), v.description('The name of this app')),
    ownership: v.optional(OwnershipSchema),
    randomize: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'A random number that changes hourly and is used for achieving a random sort order when displaying apps',
      ),
    ),
    rating: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(500)),
      v.description(
        'The average review rating for this app. Reviews are rated from 100 (one star) to 500 (five star)',
      ),
    ),
    restrict: RestrictionsSchema,
    reviewCount: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of approved reviews for this app.'),
      ),
    ),
    safeName: v.pipe(
      v.array(v.string()),
      v.description(
        'URL safe aliases that can be used to identify this app even after name changes. The current alias is always at position 0.',
      ),
    ),
    statistics: v.optional(
      v.pipe(
        v.object({}),
        v.description(
          'A field containing summary stats about the app and is specially designed to allow apps to be sorted by popularity',
        ),
      ),
    ),
    status: StatusSchema,
    submittedDate: v.optional(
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
        v.description('The date (in millis) that this app was submitted for approval'),
      ),
    ),
    type: v.optional(v.pipe(v.string(), v.description('The type for this app'))),
    version: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The version number for this app'),
    ),
  }),
  v.description('An app'),
)

export type App = v.InferOutput<typeof AppSchema>

export const AppPagesSchema = v.pipe(
  v.object({
    count: v.pipe(v.pipe(v.number(), v.integer()), v.description('The total number of results')),
    list: v.pipe(v.array(AppSchema), v.description('An array of apps for the current page')),
    pageNumber: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The current page number for this result set'),
      ),
    ),
    pages: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The total number of pages available for this result set'),
      ),
    ),
  }),
  v.description('Pages of app results'),
)

export type AppPages = v.InferOutput<typeof AppPagesSchema>

export const DataTotalSchema = v.pipe(
  v.pipe(
    v.looseObject({
      $field: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('The totals for the field')),
      ),
    }),
    v.check((input) => ['$appId'].every((key) => key in input)),
  ),
  v.description('The totals for the field'),
)

export type DataTotal = v.InferOutput<typeof DataTotalSchema>

export const AppTotalSchema = v.pipe(
  v.object({ $appId: DataTotalSchema }),
  v.description('The totals for the app'),
)

export type AppTotal = v.InferOutput<typeof AppTotalSchema>

export const ParentSchema = v.pipe(
  v.partial(v.object({ status: StatusSchema })),
  v.description('Details of the live version of this app'),
)

export type Parent = v.InferOutput<typeof ParentSchema>

export const AppVersionSchema = v.pipe(
  v.object({
    access: v.optional(
      v.pipe(v.array(v.string()), v.description('A custom defined list of access requirements')),
    ),
    allow: RestrictionsSchema,
    appId: v.pipe(v.string(), v.description('The id of this app')),
    attributes: v.optional(
      v.pipe(v.object({}), v.description('A custom defined list of app attributes')),
    ),
    created: v.pipe(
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
      v.description('The date (in millis) that this app was created'),
    ),
    customData: v.pipe(
      v.object({}),
      v.description('A custom JSON object that you can create and attach to this record'),
    ),
    developerId: v.pipe(v.string(), v.description('The id of the developer that owns this app')),
    isLatestVersion: v.pipe(
      v.boolean(),
      v.description('True if this is the latest version of this app'),
    ),
    isLive: v.pipe(v.boolean(), v.description('True if this is the live version of the app')),
    lastUpdated: v.pipe(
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
      v.description('The date (in millis) that this app was last modified'),
    ),
    model: v.pipe(
      v.array(ModelSchema),
      v.description('The models that describes the cost and pricing for this app'),
    ),
    name: v.pipe(v.string(), v.description('The name of this app')),
    parent: ParentSchema,
    rating: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(500)),
        v.description(
          'The average review rating for this app. Reviews are rated from 100 (one star) to 500 (five star)',
        ),
      ),
    ),
    restrict: RestrictionsSchema,
    reviewCount: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of approved reviews for this app.'),
      ),
    ),
    safeName: v.pipe(
      v.array(v.string()),
      v.description(
        'URL safe aliases that can be used to identify this app even after name changes. The current alias is always at position 0.',
      ),
    ),
    status: StatusSchema,
    type: v.optional(v.pipe(v.string(), v.description('The type for this app'))),
    version: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The version number for this app'),
    ),
  }),
  v.description('An AppVersion'),
)

export type AppVersion = v.InferOutput<typeof AppVersionSchema>

export const AppEntrySchema = v.pipe(
  v.object({
    appId: v.pipe(v.string(), v.description('The id of the app involved in this action')),
    date: v.pipe(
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
      v.description('The date (in millis) of when this action was performed'),
    ),
  }),
  v.description(''),
)

export type AppEntry = v.InferOutput<typeof AppEntrySchema>

export const AttributesSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.description('The name of this attribute')),
    type: v.pipe(
      v.picklist(['text', 'select', 'multi']),
      v.description('The type of this attribute'),
    ),
    values: v.optional(
      v.pipe(
        v.string(),
        v.description('A comma seperated list of values allowed for this attribute'),
      ),
    ),
  }),
  v.description('An app attribute'),
)

export type Attributes = v.InferOutput<typeof AttributesSchema>

export const CardSchema = v.pipe(
  v.object({
    address_city: v.optional(v.pipe(v.string(), v.description("The card holder's city"))),
    address_country: v.optional(v.pipe(v.string(), v.description("The card holder's country"))),
    address_line1: v.optional(
      v.pipe(v.string(), v.description("The card holder's street address")),
    ),
    address_line2: v.optional(
      v.pipe(v.string(), v.description("The card holder's street address")),
    ),
    address_state: v.optional(
      v.pipe(v.string(), v.description("The card holder's city state/province")),
    ),
    address_zip: v.optional(v.pipe(v.string(), v.description("The card holder's zip/postal code"))),
    brand: v.pipe(v.string(), v.description('The brand of the credit card. Example: Visa')),
    cardId: v.pipe(v.string(), v.description('The id for this credit card')),
    exp_month: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The two digit expiration month'),
    ),
    exp_year: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The four digit expiration year'),
    ),
    isDefault: v.pipe(v.boolean(), v.description('True if this is the default credit card')),
    last4: v.pipe(v.string(), v.description('The last 4 digits of the credit card number')),
    name: v.pipe(v.string(), v.description("The card holder's full name")),
  }),
  v.description(''),
)

export type Card = v.InferOutput<typeof CardSchema>

export const CardsSchema = v.pipe(
  v.object({
    cards: v.pipe(
      v.array(CardSchema),
      v.description('An array of credit cards added by this user'),
    ),
    userId: v.pipe(v.string(), v.description('The id of this user')),
  }),
  v.description("A User's credit card details"),
)

export type Cards = v.InferOutput<typeof CardsSchema>

export const CategorySchema = v.pipe(
  v.object({
    description: v.pipe(v.string(), v.description('The description of this category')),
    name: v.pipe(v.string(), v.description('The name of this category')),
  }),
  v.description('The category supported by this category group'),
)

export type Category = v.InferOutput<typeof CategorySchema>

export const CategoryGroupsSchema = v.pipe(
  v.object({
    categories: v.pipe(
      v.array(CategorySchema),
      v.description('The categories supported by this category group'),
    ),
    name: v.pipe(v.string(), v.description('The name of this category group')),
  }),
  v.description('The category groups supported by this marketplace'),
)

export type CategoryGroups = v.InferOutput<typeof CategoryGroupsSchema>

export const DeveloperSchema = v.pipe(
  v.object({
    created: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The time (in millis) of when this developer was created'),
    ),
    customData: v.optional(
      v.pipe(
        v.object({}),
        v.description('A custom JSON object that you can create and attach to this record'),
      ),
    ),
    developerId: v.pipe(v.string(), v.description('The id of this developer')),
    email: v.optional(v.pipe(v.string(), v.description("The developer's email"))),
    name: v.optional(v.pipe(v.string(), v.description("The developer's name"))),
    type: v.optional(v.pipe(v.string(), v.description('The type for this developer'))),
  }),
  v.description('A Developer'),
)

export type Developer = v.InferOutput<typeof DeveloperSchema>

export const DeveloperAccountSchema = v.pipe(
  v.object({
    customData: v.optional(
      v.pipe(
        v.object({}),
        v.description('A custom JSON object that you can create and attach to this record'),
      ),
    ),
    developerAccountId: v.pipe(v.string(), v.description('The id of this developer account')),
    developerId: v.pipe(
      v.string(),
      v.description('The id of the developer that this account belongs to'),
    ),
    email: v.optional(v.pipe(v.string(), v.description('The contact email address'))),
    name: v.optional(v.pipe(v.string(), v.description('The name for the account'))),
  }),
  v.description('A Developer Account'),
)

export type DeveloperAccount = v.InferOutput<typeof DeveloperAccountSchema>

export const DeveloperAccountPagesSchema = v.pipe(
  v.object({
    count: v.pipe(v.pipe(v.number(), v.integer()), v.description('The total number of results')),
    list: v.pipe(
      v.array(DeveloperAccountSchema),
      v.description('An array of developerAccounts for the current page'),
    ),
    pageNumber: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The current page number for this result set'),
    ),
    pages: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The total number of pages available for this result set'),
    ),
  }),
  v.description('Pages of developerAccount results'),
)

export type DeveloperAccountPages = v.InferOutput<typeof DeveloperAccountPagesSchema>

export const DeveloperPagesSchema = v.pipe(
  v.object({
    count: v.pipe(v.pipe(v.number(), v.integer()), v.description('The total number of results')),
    list: v.pipe(
      v.array(DeveloperSchema),
      v.description('An array of developers for the current page'),
    ),
    pageNumber: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The current page number for this result set'),
    ),
    pages: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The total number of pages available for this result set'),
    ),
  }),
  v.description('Pages of developer results'),
)

export type DeveloperPages = v.InferOutput<typeof DeveloperPagesSchema>

export const DeveloperTokenSchema = v.pipe(
  v.object({
    developerId: v.pipe(
      v.string(),
      v.description('The id of the developer connecting their Stripe account'),
    ),
    expires: v.pipe(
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
      v.description('The time (in milliseconds) when this URL expires'),
    ),
    targetUrl: v.pipe(
      v.string(),
      v.description('The URL that this developer can use to connect their Stripe account'),
    ),
  }),
  v.description(''),
)

export type DeveloperToken = v.InferOutput<typeof DeveloperTokenSchema>

export const UserSchema = v.pipe(
  v.object({
    created: v.pipe(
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
      v.description('The date (in millis) of when this user was created'),
    ),
    customData: v.pipe(
      v.object({}),
      v.description('A custom JSON object that you can create and attach to this record'),
    ),
    email: v.optional(v.pipe(v.string(), v.description("The user's email"))),
    name: v.optional(v.pipe(v.string(), v.description("The user's name"))),
    type: v.optional(v.pipe(v.string(), v.description('The type for this user'))),
    userId: v.pipe(v.string(), v.description('The id of this user')),
  }),
  v.description('A User'),
)

export type User = v.InferOutput<typeof UserSchema>

export const UserAccountSchema = v.pipe(
  v.object({
    customData: v.optional(
      v.pipe(
        v.object({}),
        v.description('A custom JSON object that you can create and attach to this record'),
      ),
    ),
    email: v.optional(v.pipe(v.string(), v.description('The contact email address'))),
    name: v.optional(v.pipe(v.string(), v.description('The name for the account'))),
    userAccountId: v.pipe(v.string(), v.description('The id of this user account')),
    userId: v.pipe(v.string(), v.description('The id of this user that this account belongs to')),
  }),
  v.description('A User Account'),
)

export type UserAccount = v.InferOutput<typeof UserAccountSchema>

export const ReviewSchema = v.pipe(
  v.object({
    appId: v.pipe(v.string(), v.description('The Id of the App that owns this review')),
    customData: v.pipe(
      v.string(),
      v.description('A custom JSON object that you can create and attach to this record'),
    ),
    description: v.pipe(
      v.string(),
      v.description("The review's description. Limited to 2000 characters."),
    ),
    headline: v.pipe(v.string(), v.description("The review's headline. Limited to 50 characters.")),
    rating: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The rating given within this review. The rating is represented as an integer between 100 and 500 (1 - 5 stars)',
      ),
    ),
    reportDate: v.pipe(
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
      v.description('The date (in millis) this Review was posted'),
    ),
    reviewId: v.pipe(v.string(), v.description('The id for this review.')),
    status: StatusSchema,
    type: v.optional(v.pipe(v.string(), v.description('The type for this review'))),
    user: v.optional(UserSchema),
    userAccount: v.optional(UserAccountSchema),
    userAccountId: v.optional(
      v.pipe(v.string(), v.description('The id of the user account that posted this review')),
    ),
    userId: v.pipe(v.string(), v.description('The id of the User that posted this review')),
  }),
  v.description('A Review'),
)

export type Review = v.InferOutput<typeof ReviewSchema>

export const TransactionSchema = v.pipe(
  v.object({
    amount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The total amount paid in cents'),
    ),
    appId: v.pipe(v.string(), v.description('The id of the app involved with this transaction')),
    customData: v.optional(
      v.pipe(
        v.object({}),
        v.description('A custom JSON object that you can create and attach to this record'),
      ),
    ),
    date: v.pipe(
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
      v.description('The date (in millis) of when this transaction occurred'),
    ),
    developerAmount: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The total amount paid to the developer in cents'),
      ),
    ),
    developerId: v.pipe(
      v.string(),
      v.description('The id of the developer involved with this transaction'),
    ),
    feeAmount: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The total amount paid to payment processing fees in cents'),
      ),
    ),
    marketplaceAmount: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The total amount paid to the marketplace owner in cents'),
      ),
    ),
    ownershipId: v.pipe(
      v.string(),
      v.description('The id for the ownership associated with this transaction'),
    ),
    transactionId: v.pipe(v.string(), v.description('The id for this transaction')),
    type: v.pipe(v.picklist(['payment', 'refund']), v.description('The type for this transaction')),
    userId: v.pipe(v.string(), v.description('The id of the user making the transaction')),
  }),
  v.description('A transaction for an app initiated by a user'),
)

export type Transaction = v.InferOutput<typeof TransactionSchema>

export const EventSchema = v.pipe(
  v.pipe(
    v.looseObject({
      app: v.optional(AppSchema),
      createdDate: v.pipe(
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
        v.description('The date (in millis) of when this event occurred'),
      ),
      description: v.optional(v.pipe(v.string(), v.description('A description of the event'))),
      developer: v.optional(DeveloperSchema),
      eventId: v.pipe(v.string(), v.description('The id of the event')),
      eventType: v.pipe(
        v.picklist([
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
        ]),
        v.description('The current event type'),
      ),
      marketplaceId: v.pipe(
        v.string(),
        v.description('The id of the marketplace that owns this event'),
      ),
      ownership: v.optional(OwnershipSchema),
      review: v.optional(ReviewSchema),
      transaction: v.optional(TransactionSchema),
      user: v.optional(UserSchema),
    }),
    v.check((input) => ['message'].every((key) => key in input)),
  ),
  v.description(''),
)

export type Event = v.InferOutput<typeof EventSchema>

export const HashSchema = v.pipe(
  v.partial(
    v.object({
      MD5: v.pipe(v.string(), v.description('The MD5 hash for this uploaded file.')),
      'SHA-1': v.pipe(v.string(), v.description('The SHA-1 hash for this uploaded file.')),
      'SHA-256': v.pipe(v.string(), v.description('The SHA-256 hash for this uploaded file.')),
    }),
  ),
  v.description('The hashes requested for the file.'),
)

export type Hash = v.InferOutput<typeof HashSchema>

export const FoundVirusSchema = v.pipe(
  v.pipe(
    v.looseObject({
      fileName: v.optional(v.pipe(v.string(), v.description('The name of the file'))),
      virusName: v.optional(v.pipe(v.string(), v.description('The name of the virus'))),
    }),
    v.check((input) => ['url'].every((key) => key in input)),
  ),
  v.description('The virus found within this file'),
)

export type FoundVirus = v.InferOutput<typeof FoundVirusSchema>

export const VirusScanSchema = v.pipe(
  v.object({
    finished: v.optional(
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
        v.description("The date (in milliseconds) when this file finished it's scan"),
      ),
    ),
    foundViruses: v.optional(
      v.pipe(v.array(FoundVirusSchema), v.description('The list of viruses found in this file')),
    ),
    started: v.optional(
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
        v.description("The date (in milliseconds) when this file started it's scan"),
      ),
    ),
    status: v.pipe(
      v.string(),
      v.description('The status of this scan. Can be NOT_SCANNED, CLEAN or DIRTY'),
    ),
  }),
  v.description('The virus scan results for this file'),
)

export type VirusScan = v.InferOutput<typeof VirusScanSchema>

export const FileSchema = v.pipe(
  v.object({
    contentType: v.optional(
      v.pipe(v.string(), v.description('The internet media type of the file')),
    ),
    fileId: v.pipe(v.string(), v.description('The id of the uploaded file')),
    fileUrl: v.optional(
      v.pipe(v.string(), v.description('The path where the file can be located.')),
    ),
    hash: v.optional(HashSchema),
    mimeCheck: v.optional(
      v.pipe(
        v.picklist(['PASSED', 'FAILED']),
        v.description(
          "The mime type validation check to see if the extension of this file matches it's content. Can be PASSED or FAILED",
        ),
      ),
    ),
    name: v.pipe(v.string(), v.description('The name of the uploaded file')),
    size: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The number of bytes in the uploaded file'),
    ),
    uploadDate: v.pipe(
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
      v.description('The time in milliseconds when the file was uploaded'),
    ),
    virusScan: v.optional(VirusScanSchema),
  }),
  v.description('The file ids of the uploaded file'),
)

export type File = v.InferOutput<typeof FileSchema>

export const FileDownloadSchema = v.pipe(
  v.object({
    url: v.pipe(v.string(), v.description('The signed URL for downloading a private file')),
  }),
  v.description('The signed URL for downloading a private file'),
)

export type FileDownload = v.InferOutput<typeof FileDownloadSchema>

export const FilePagesSchema = v.pipe(
  v.object({
    count: v.pipe(v.pipe(v.number(), v.integer()), v.description('The total number of results')),
    list: v.pipe(v.array(FileSchema), v.description('An array of users for the current page')),
    pageNumber: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The current page number for this result set'),
      ),
    ),
    pages: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The total number of pages available for this result set'),
      ),
    ),
  }),
  v.description('Pages of file results'),
)

export type FilePages = v.InferOutput<typeof FilePagesSchema>

export const MarketSchema = v.pipe(
  v.object({
    attributes: v.pipe(
      v.array(AttributesSchema),
      v.description('The different app attributes supported by this marketplace'),
    ),
    categoryGroups: v.optional(
      v.pipe(
        v.array(CategoryGroupsSchema),
        v.description('The category groups supported by this marketplace'),
      ),
    ),
    marketplaceId: v.pipe(v.string(), v.description('The id of this marketplace')),
    previewAppUrl: v.pipe(
      v.string(),
      v.description('The URL template for previewing apps on this marketplace'),
    ),
    viewAppUrl: v.pipe(
      v.string(),
      v.description('The URL template for viewing apps on this marketplace'),
    ),
  }),
  v.description('A marketplace'),
)

export type Market = v.InferOutput<typeof MarketSchema>

export const MarketPagesSchema = v.pipe(
  v.object({
    count: v.pipe(v.pipe(v.number(), v.integer()), v.description('The total number of results')),
    list: v.pipe(v.array(MarketSchema), v.description('An array of markets for the current page')),
    pageNumber: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The current page number for this result set'),
      ),
    ),
    pages: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The total number of pages available for this result set'),
      ),
    ),
  }),
  v.description('Pages of marketplace results'),
)

export type MarketPages = v.InferOutput<typeof MarketPagesSchema>

export const OwnershipPagesSchema = v.pipe(
  v.object({
    count: v.pipe(v.pipe(v.number(), v.integer()), v.description('The total number of results')),
    list: v.pipe(
      v.array(OwnershipSchema),
      v.description('An array of ownership records for the current page'),
    ),
    pageNumber: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The current page number for this result set'),
      ),
    ),
    pages: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The total number of pages available for this result set'),
      ),
    ),
  }),
  v.description('Pages of ownership results'),
)

export type OwnershipPages = v.InferOutput<typeof OwnershipPagesSchema>

export const RevenueSchema = v.pipe(
  v.object({
    developer: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The total revenue generated for the developer by this app in cents'),
    ),
    total: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The total revenue generated by this app in cents'),
    ),
  }),
  v.description('The revenue generated by this app'),
)

export type Revenue = v.InferOutput<typeof RevenueSchema>

export const ReviewPagesSchema = v.pipe(
  v.object({
    count: v.pipe(v.pipe(v.number(), v.integer()), v.description('The total number of results')),
    list: v.pipe(v.array(ReviewSchema), v.description('An array of reviews for the current page')),
    pageNumber: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The current page number for this result set'),
      ),
    ),
    pages: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The total number of pages available for this result set'),
      ),
    ),
  }),
  v.description('Pages of review results'),
)

export type ReviewPages = v.InferOutput<typeof ReviewPagesSchema>

export const ReviewEntrySchema = v.pipe(
  v.object({
    date: v.pipe(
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
      v.description('The date (in millis) of when this action was performed'),
    ),
    reviewId: v.pipe(v.string(), v.description('The id of the review involved in this action')),
  }),
  v.description(''),
)

export type ReviewEntry = v.InferOutput<typeof ReviewEntrySchema>

export const SearchPagesSchema = v.pipe(
  v.object({
    count: v.pipe(v.pipe(v.number(), v.integer()), v.description('The total number of results')),
    list: v.pipe(v.array(AppSchema), v.description('An array of results for the current page')),
    pageNumber: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The current page number for this result set'),
      ),
    ),
    pages: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The total number of pages available for this result set'),
      ),
    ),
  }),
  v.description('Pages of search results'),
)

export type SearchPages = v.InferOutput<typeof SearchPagesSchema>

export const StatSchema = v.pipe(
  v.object({
    value: v.pipe(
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
      v.description('The statistic value'),
    ),
  }),
  v.description('The statistic value'),
)

export type Stat = v.InferOutput<typeof StatSchema>

export const TotalSchema = v.pipe(
  v.object({
    apps: AppTotalSchema,
    end: v.optional(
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
        v.description('The end date for this total (in millis)'),
      ),
    ),
    start: v.optional(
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
        v.description('The start date for this total (in millis)'),
      ),
    ),
    totals: DataTotalSchema,
  }),
  v.description('The total number of events for a particular field'),
)

export type Total = v.InferOutput<typeof TotalSchema>

export const TransactionPagesSchema = v.pipe(
  v.object({
    count: v.pipe(v.pipe(v.number(), v.integer()), v.description('The total number of results')),
    list: v.pipe(
      v.array(TransactionSchema),
      v.description('An array of paymnets for the current page'),
    ),
    pageNumber: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The current page number for this result set'),
      ),
    ),
    pages: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The total number of pages available for this result set'),
      ),
    ),
  }),
  v.description('Pages of transaction results'),
)

export type TransactionPages = v.InferOutput<typeof TransactionPagesSchema>

export const UserAccountPagesSchema = v.pipe(
  v.object({
    count: v.pipe(v.pipe(v.number(), v.integer()), v.description('The total number of results')),
    list: v.pipe(
      v.array(UserAccountSchema),
      v.description('An array of userAccounts for the current page'),
    ),
    pageNumber: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The current page number for this result set'),
      ),
    ),
    pages: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The total number of pages available for this result set'),
      ),
    ),
  }),
  v.description('Pages of userAccount results'),
)

export type UserAccountPages = v.InferOutput<typeof UserAccountPagesSchema>

export const UserPagesSchema = v.pipe(
  v.object({
    count: v.pipe(v.pipe(v.number(), v.integer()), v.description('The total number of results')),
    list: v.pipe(v.array(UserSchema), v.description('An array of users for the current page')),
    pageNumber: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The current page number for this result set'),
      ),
    ),
    pages: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The total number of pages available for this result set'),
      ),
    ),
  }),
  v.description('Pages of user results'),
)

export type UserPages = v.InferOutput<typeof UserPagesSchema>

export const VersionPagesSchema = v.pipe(
  v.object({
    count: v.pipe(v.pipe(v.number(), v.integer()), v.description('The total number of results')),
    list: v.pipe(v.array(AppVersionSchema), v.description('An array of apps for the current page')),
    pageNumber: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The current page number for this result set'),
      ),
    ),
    pages: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The total number of pages available for this result set'),
      ),
    ),
  }),
  v.description('Pages of AppVersion results'),
)

export type VersionPages = v.InferOutput<typeof VersionPagesSchema>

export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' }

export const getAppsHandler = defineHandler({
  query: v.partial(
    v.object({
      query: v.string(),
      sort: v.string(),
      pageNumber: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      userId: v.string(),
      isOwner: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
})

export const postAppsHandler = defineHandler({
  query: v.object({
    developerId: v.string(),
    name: v.string(),
    type: v.optional(v.string()),
    model: v.optional(v.string()),
    customData: v.optional(v.string()),
    attributes: v.optional(v.string()),
    restrict: v.optional(v.string()),
    allow: v.optional(v.string()),
    access: v.optional(v.string()),
  }),
})

export const getAppsBySafeNameSafeNameHandler = defineHandler({
  param: v.object({ safeName: v.string() }),
  query: v.partial(
    v.object({
      userId: v.string(),
      trackViews: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
})

export const getAppsTextSearchHandler = defineHandler({
  query: v.object({
    query: v.optional(v.string()),
    text: v.string(),
    fields: v.string(),
    pageNumber: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    userId: v.optional(v.string()),
    isOwned: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
})

export const getAppsVersionsHandler = defineHandler({
  query: v.partial(
    v.object({
      query: v.string(),
      sort: v.string(),
      pageNumber: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      developerId: v.string(),
    }),
  ),
})

export const getAppsAppIdHandler = defineHandler({
  param: v.object({ appId: v.string() }),
  query: v.partial(
    v.object({
      userId: v.string(),
      trackViews: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
})

export const deleteAppsAppIdHandler = defineHandler({
  param: v.object({ appId: v.string() }),
  query: v.object({ developerId: v.string() }),
})

export const postAppsAppIdLiveHandler = defineHandler({
  param: v.object({ appId: v.string() }),
  query: v.object({ developerId: v.string(), version: v.string() }),
})

export const postAppsAppIdPublishHandler = defineHandler({
  param: v.object({ appId: v.string() }),
  query: v.object({
    developerId: v.string(),
    version: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    autoApprove: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
})

export const getAppsAppIdVersionsVersionHandler = defineHandler({
  param: v.object({
    appId: v.string(),
    version: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.partial(v.object({ developerId: v.string() })),
})

export const postAppsAppIdVersionsVersionHandler = defineHandler({
  param: v.object({ appId: v.string(), version: v.string() }),
  query: v.object({
    developerId: v.string(),
    name: v.optional(v.string()),
    type: v.optional(v.string()),
    model: v.optional(v.string()),
    customData: v.optional(v.string()),
    attributes: v.optional(v.string()),
    restrict: v.optional(v.string()),
    allow: v.optional(v.string()),
    access: v.optional(v.string()),
    approvalRequired: v.optional(v.string()),
  }),
})

export const deleteAppsAppIdVersionsVersionHandler = defineHandler({
  param: v.object({ appId: v.string(), version: v.string() }),
  query: v.object({ developerId: v.string() }),
})

export const patchAppsAppIdVersionsVersionHandler = defineHandler({
  param: v.object({ appId: v.string(), version: v.string() }),
  query: v.object({
    developerId: v.string(),
    name: v.optional(v.string()),
    type: v.optional(v.string()),
    model: v.optional(v.string()),
    customData: v.optional(v.string()),
    attributes: v.optional(v.string()),
    restrict: v.optional(v.string()),
    allow: v.optional(v.string()),
    access: v.optional(v.string()),
    approvalRequired: v.optional(v.string()),
  }),
})

export const postAppsAppIdVersionsVersionStatusHandler = defineHandler({
  param: v.object({
    appId: v.string(),
    version: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.object({
    developerId: v.optional(v.string()),
    status: v.optional(v.picklist(['inReview', 'approved', 'suspended', 'rejected'])),
    modifiedBy: v.optional(v.picklist(['developer', 'administrator']), 'administrator'),
    reason: v.optional(v.string()),
  }),
})

export const postCustomGatewayPaymentOwnershipIdHandler = defineHandler({
  param: v.object({ ownershipId: v.string() }),
  query: v.object({
    amount: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    date: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    feeAmount: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    marketplaceAmount: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    developerAmount: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    customData: v.optional(v.string()),
  }),
})

export const postCustomGatewayRefundOwnershipIdHandler = defineHandler({
  param: v.object({ ownershipId: v.string() }),
  query: v.object({
    amount: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    date: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    feeAmount: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    marketplaceAmount: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    developerAmount: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    customData: v.optional(v.string()),
  }),
})

export const getDeveloperAccountsHandler = defineHandler({
  query: v.partial(
    v.object({
      query: v.string(),
      sort: v.string(),
      pageNumber: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
})

export const getDeveloperAccountsDeveloperAccountIdHandler = defineHandler({
  param: v.object({ developerAccountId: v.string() }),
})

export const postDeveloperAccountsDeveloperAccountIdHandler = defineHandler({
  param: v.object({ developerAccountId: v.string() }),
  query: v.object({
    developerId: v.string(),
    email: v.optional(v.string()),
    name: v.optional(v.string()),
    customData: v.optional(v.string()),
  }),
})

export const deleteDeveloperAccountsDeveloperAccountIdHandler = defineHandler({
  param: v.object({ developerAccountId: v.string() }),
})

export const patchDeveloperAccountsDeveloperAccountIdHandler = defineHandler({
  param: v.object({ developerAccountId: v.string() }),
  query: v.object({
    developerId: v.string(),
    email: v.optional(v.string()),
    name: v.optional(v.string()),
    customData: v.optional(v.string()),
  }),
})

export const getDevelopersHandler = defineHandler({
  query: v.partial(
    v.object({
      query: v.string(),
      sort: v.string(),
      pageNumber: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
})

export const getDevelopersDeveloperIdHandler = defineHandler({
  param: v.object({ developerId: v.string() }),
})

export const postDevelopersDeveloperIdHandler = defineHandler({
  param: v.object({ developerId: v.string() }),
  query: v.partial(
    v.object({
      type: v.string(),
      email: v.string(),
      username: v.string(),
      name: v.string(),
      customData: v.string(),
    }),
  ),
})

export const deleteDevelopersDeveloperIdHandler = defineHandler({
  param: v.object({ developerId: v.string() }),
})

export const patchDevelopersDeveloperIdHandler = defineHandler({
  param: v.object({ developerId: v.string() }),
  query: v.partial(
    v.object({
      type: v.string(),
      email: v.string(),
      username: v.string(),
      name: v.string(),
      customData: v.string(),
    }),
  ),
})

export const getEventsEventIdHandler = defineHandler({ param: v.object({ eventId: v.string() }) })

export const getFilesHandler = defineHandler({
  query: v.partial(
    v.object({
      query: v.string(),
      sort: v.string(),
      pageNumber: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
})

export const postFilesHandler = defineHandler({
  query: v.partial(
    v.object({
      isPrivate: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      hash: v.string(),
    }),
  ),
  form: v.object({ file: v.pipe(v.file(), v.description('The file to be uploaded')) }),
})

export const getFilesByIdOrUrlHandler = defineHandler({
  query: v.object({ fileIdOrUrl: v.string() }),
})

export const getFilesDownloadHandler = defineHandler({
  query: v.object({
    fileId: v.string(),
    validSeconds: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
  }),
})

export const postFilesUrlHandler = defineHandler({
  query: v.object({
    url: v.string(),
    isPrivate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
})

export const getMarketsThisHandler = defineHandler({})

export const getOwnershipHandler = defineHandler({
  query: v.partial(
    v.object({
      query: v.string(),
      sort: v.string(),
      pageNumber: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
})

export const postOwnershipInstallHandler = defineHandler({
  query: v.object({
    appId: v.string(),
    userId: v.string(),
    modelId: v.optional(v.string()),
    model: v.optional(v.string()),
    customData: v.optional(v.string()),
  }),
})

export const postOwnershipUninstallOwnershipIdHandler = defineHandler({
  param: v.object({ ownershipId: v.string() }),
  query: v.object({
    userId: v.string(),
    cancelOwnership: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    customData: v.optional(v.string()),
  }),
})

export const getOwnershipOwnershipIdHandler = defineHandler({
  param: v.object({ ownershipId: v.string() }),
})

export const postOwnershipOwnershipIdHandler = defineHandler({
  param: v.object({ ownershipId: v.string() }),
  query: v.partial(
    v.object({
      customData: v.string(),
      expires: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
})

export const patchOwnershipOwnershipIdHandler = defineHandler({
  param: v.object({ ownershipId: v.string() }),
  query: v.partial(
    v.object({
      customData: v.string(),
      expires: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
})

export const getPermissionAppsAppIdHandler = defineHandler({
  param: v.object({ appId: v.string() }),
  query: v.object({ userId: v.string() }),
})

export const postPermissionAppsAppIdHandler = defineHandler({
  param: v.object({ appId: v.string() }),
  query: v.object({
    userId: v.string(),
    date: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    ip: v.optional(v.string()),
  }),
})

export const deletePermissionAppsAppIdHandler = defineHandler({
  param: v.object({ appId: v.string() }),
  query: v.object({ userId: v.string() }),
})

export const getReviewsHandler = defineHandler({
  query: v.partial(
    v.object({
      query: v.string(),
      sort: v.string(),
      pageNumber: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
})

export const postReviewsHandler = defineHandler({
  query: v.object({
    appId: v.string(),
    userId: v.string(),
    userAccountId: v.optional(v.string()),
    headline: v.string(),
    rating: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 0, maximum: 500 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(0),
      v.maxValue(500),
    ),
    description: v.string(),
    type: v.optional(v.string()),
    mustOwnApp: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    autoApprove: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    customData: v.optional(v.string()),
  }),
})

export const getReviewsReviewIdHandler = defineHandler({
  param: v.object({ reviewId: v.string() }),
})

export const postReviewsReviewIdHandler = defineHandler({
  param: v.object({ reviewId: v.string() }),
  query: v.object({
    userId: v.string(),
    userAccountId: v.string(),
    headline: v.string(),
    rating: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 0, maximum: 500 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(0),
      v.maxValue(500),
    ),
    description: v.string(),
    customData: v.optional(v.string()),
  }),
})

export const deleteReviewsReviewIdHandler = defineHandler({
  param: v.object({ reviewId: v.string() }),
  query: v.object({ userId: v.string(), userAccountId: v.optional(v.string()) }),
})

export const patchReviewsReviewIdHandler = defineHandler({
  param: v.object({ reviewId: v.string() }),
  query: v.object({
    userId: v.string(),
    userAccountId: v.optional(v.string()),
    headline: v.optional(v.string()),
    rating: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 500 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(500),
      ),
    ),
    description: v.optional(v.string()),
    customData: v.optional(v.string()),
  }),
})

export const postStatsIncrementFieldHandler = defineHandler({
  param: v.object({ field: v.string() }),
  query: v.object({
    appId: v.string(),
    userId: v.optional(v.string()),
    value: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    date: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
  }),
})

export const getStatsSeriesPeriodFieldsHandler = defineHandler({
  param: v.object({ period: v.picklist(['day', 'month']), fields: v.string() }),
  query: v.partial(
    v.object({
      start: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      end: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      query: v.string(),
    }),
  ),
})

export const getStatsTotalHandler = defineHandler({
  query: v.object({
    fields: v.string(),
    query: v.optional(v.string()),
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    end: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
  }),
})

export const getStripeGatewayDeveloperDeveloperIdAccountsHandler = defineHandler({
  param: v.object({ developerId: v.string() }),
})

export const postStripeGatewayDeveloperDeveloperIdAccountsHandler = defineHandler({
  param: v.object({ developerId: v.string() }),
  query: v.object({ redirectUrl: v.string() }),
})

export const deleteStripeGatewayDeveloperDeveloperIdAccountsStripeIdHandler = defineHandler({
  param: v.object({ developerId: v.string(), stripeId: v.string() }),
})

export const getStripeGatewayUserUserIdCardsHandler = defineHandler({
  param: v.object({ userId: v.string() }),
})

export const postStripeGatewayUserUserIdCardsHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  query: v.object({
    token: v.string(),
    isDefault: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
})

export const postStripeGatewayUserUserIdCardsCardIdHandler = defineHandler({
  param: v.object({ userId: v.string(), cardId: v.string() }),
  query: v.partial(
    v.object({
      isDefault: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      address_city: v.string(),
      address_country: v.string(),
      address_line1: v.string(),
      address_line2: v.string(),
      address_state: v.string(),
      address_zip: v.string(),
    }),
  ),
})

export const deleteStripeGatewayUserUserIdCardsCardIdHandler = defineHandler({
  param: v.object({ userId: v.string(), cardId: v.string() }),
})

export const getTransactionsHandler = defineHandler({
  query: v.partial(
    v.object({
      query: v.string(),
      sort: v.string(),
      pageNumber: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
})

export const getTransactionsTransactionIdHandler = defineHandler({
  param: v.object({ transactionId: v.string() }),
})

export const postTransactionsTransactionIdHandler = defineHandler({
  param: v.object({ transactionId: v.string() }),
  query: v.partial(v.object({ customData: v.string() })),
})

export const deleteTransactionsTransactionIdHandler = defineHandler({
  param: v.object({ transactionId: v.string() }),
})

export const getUserAccountsHandler = defineHandler({
  query: v.partial(
    v.object({
      query: v.string(),
      sort: v.string(),
      pageNumber: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
})

export const getUserAccountsUserAccountIdHandler = defineHandler({
  param: v.object({ userAccountId: v.string() }),
})

export const postUserAccountsUserAccountIdHandler = defineHandler({
  param: v.object({ userAccountId: v.string() }),
  query: v.object({
    userId: v.string(),
    email: v.optional(v.string()),
    name: v.optional(v.string()),
    customData: v.optional(v.string()),
  }),
})

export const deleteUserAccountsUserAccountIdHandler = defineHandler({
  param: v.object({ userAccountId: v.string() }),
})

export const patchUserAccountsUserAccountIdHandler = defineHandler({
  param: v.object({ userAccountId: v.string() }),
  query: v.object({
    userId: v.string(),
    email: v.optional(v.string()),
    name: v.optional(v.string()),
    customData: v.optional(v.string()),
  }),
})

export const getUsersHandler = defineHandler({
  query: v.partial(
    v.object({
      query: v.string(),
      sort: v.string(),
      pageNumber: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
})

export const getUsersUserIdHandler = defineHandler({ param: v.object({ userId: v.string() }) })

export const postUsersUserIdHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  query: v.partial(
    v.object({
      type: v.string(),
      email: v.string(),
      username: v.string(),
      name: v.string(),
      customData: v.string(),
    }),
  ),
})

export const deleteUsersUserIdHandler = defineHandler({ param: v.object({ userId: v.string() }) })

export const patchUsersUserIdHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  query: v.partial(
    v.object({
      type: v.string(),
      email: v.string(),
      username: v.string(),
      name: v.string(),
      customData: v.string(),
    }),
  ),
})
