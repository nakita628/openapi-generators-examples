import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AccessSchema = z
  .object({
    access: z
      .array(z.string())
      .meta({ description: 'The approved access restrictions for this app' }),
    appId: z.string().meta({ description: 'The id of the app that owns this access key' }),
    date: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The time (in milliseconds) of when the user agreed to the access request',
      }),
    ip: z
      .string()
      .meta({ description: 'The ip address of the user agreeing to the access request' }),
    isValid: z
      .boolean()
      .meta({
        description: 'True if this access is up to date with the current version of the app',
      }),
    userId: z.string().meta({ description: 'The id for this user' }),
  })
  .meta({ description: '' })

export type Access = z.infer<typeof AccessSchema>

export const AccountSchema = z
  .object({
    accountName: z.string().meta({ description: 'The name of the Stripe account' }),
    country: z.string().meta({ description: 'The country for this Stripe account' }),
    defaultCurrency: z
      .string()
      .meta({ description: 'The default currency for this Stripe account' }),
    stripeId: z.string().meta({ description: 'The id of the Stripe account' }),
  })
  .meta({ description: 'The connected Stripe account for a developer' })

export type Account = z.infer<typeof AccountSchema>

export const AccountsSchema = z
  .object({
    accounts: z.array(AccountSchema).meta({ description: 'An array of connected Stripe accounts' }),
    developerId: z.string().meta({ description: 'The id of the developer' }),
  })
  .meta({ description: "A developer's connected Stripe accounts" })

export type Accounts = z.infer<typeof AccountsSchema>

export const RestrictionsSchema = z
  .object({
    own: z
      .object({})
      .meta({
        description:
          "A custom object containing fields paired with an array value of restrictions. Restricts the users that may own this app. Example: {'country':['Canada','Mexico']}",
      })
      .exactOptional(),
    view: z
      .object({})
      .meta({
        description:
          "A custom object containing fields paired with an array value of restrictions. Restricts the users that may view this app. Example: {'country':['Canada','Mexico']}",
      })
      .exactOptional(),
  })
  .meta({ description: 'Resticts users from accessing this app' })

export type Restrictions = z.infer<typeof RestrictionsSchema>

export const ModelSchema = z
  .object({
    billingPeriod: z
      .enum(['daily', 'weekly', 'monthly', 'annually'])
      .meta({
        description:
          'The billingPeriod along with the billingPeriodUnit make up the time between billing cycles',
      })
      .exactOptional(),
    billingPeriodUnit: z
      .int()
      .meta({
        description:
          'The billingPeriod along with the billingPeriodUnit make up the time between billing cycles',
      })
      .exactOptional(),
    commission: z
      .int()
      .meta({
        description:
          "The marketplace commission applied to this app's model multiplied by 100 to include two digits for fractions of a percent",
      }),
    currency: z.string().meta({ description: 'The ISO 4217 currency code for this price' }),
    customData: z
      .object({})
      .meta({ description: 'A custom JSON object that you can create and attach to this record' })
      .exactOptional(),
    feePayer: z
      .enum(['developer', 'marketplace'])
      .meta({ description: 'The payee that will be paying for any payment processing fees' }),
    license: z
      .literal('single')
      .meta({
        description:
          'The license model type. Single allows a purchase to a single user or organization',
      }),
    modelId: z
      .string()
      .meta({ description: 'The id that uniquely identifies this model' })
      .exactOptional(),
    price: z.int().meta({ description: 'The price of this app in cents' }),
    subtype: z
      .enum(['usage', 'seat'])
      .meta({ description: 'The pricing model subtype' })
      .exactOptional(),
    trial: z.int().meta({ description: 'The maximum number of free trial days available' }),
    type: z
      .enum(['free', 'single', 'recurring'])
      .meta({
        description:
          'The pricing model type. Free has no cost, single has a one time purchase cost and recurring requires a monthly subscription',
      }),
  })
  .meta({ description: 'The model that describes the cost and pricing for apps' })

export type Model = z.infer<typeof ModelSchema>

export const OwnershipSchema = z
  .object({
    appId: z.string().meta({ description: 'The id of the app that is owned' }),
    customData: z
      .object({})
      .meta({ description: 'A custom JSON object that you can create and attach to this record' })
      .exactOptional(),
    date: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The date (in millis) of when this app was owned' }),
    developerId: z.string().meta({ description: 'The id of the developer for this app' }),
    expires: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The date (in millis) of when this app ownership expires' })
      .exactOptional(),
    model: ModelSchema,
    ownershipId: z.string().meta({ description: 'The id of this ownership' }),
    ownershipStatus: z
      .enum(['pending', 'active', 'uninstalled', 'cancelled'])
      .meta({ description: 'The current ownership status for this app' }),
    ownershipType: z
      .enum(['full', 'subscription', 'trial'])
      .meta({ description: 'The current ownership type for this app' }),
    uninstallDate: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The date (in millis) of when this app was uninstalled' })
      .exactOptional(),
    userId: z.string().meta({ description: 'The id of the user that owns this app' }),
  })
  .meta({ description: '' })

export type Ownership = z.infer<typeof OwnershipSchema>

export const ProfanitySchema = z
  .object({
    end: z.int().meta({ description: 'The ending location of the profanity' }),
    start: z.int().meta({ description: 'The starting location of the profanity' }),
    word: z.string().meta({ description: 'The profane word' }),
  })
  .meta({ description: 'Profanity found in this review' })

export type Profanity = z.infer<typeof ProfanitySchema>

export const StatusSchema = z
  .object({
    profanity: z
      .array(ProfanitySchema)
      .meta({ description: 'A list of profanity found in this review' }),
    reason: z
      .enum(['profanity', 'spam'])
      .meta({ description: 'Text describing the reason for the current status' }),
    value: z
      .enum(['pending', 'spam', 'flagged', 'approved'])
      .meta({ description: 'The current status value' }),
  })
  .meta({ description: 'The current status of this review' })

export type Status = z.infer<typeof StatusSchema>

export const AppSchema = z
  .object({
    access: z
      .array(z.string())
      .meta({ description: 'A custom defined list of access requirements' })
      .exactOptional(),
    allow: RestrictionsSchema,
    appId: z.string().meta({ description: 'The id of this app' }),
    attributes: z.object({}).meta({ description: 'A custom defined list of app attributes' }),
    created: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The date (in millis) that this app was created' }),
    customData: z
      .object({})
      .meta({ description: 'A custom JSON object that you can create and attach to this record' }),
    developerId: z.string().meta({ description: 'The id of the developer that owns this app' }),
    isLive: z.boolean().meta({ description: 'True if this is the live version of the app' }),
    lastUpdated: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The date (in millis) that this app was last modified' }),
    model: z
      .array(ModelSchema)
      .meta({ description: 'The models that describes the cost and pricing for this app' }),
    name: z.string().meta({ description: 'The name of this app' }),
    ownership: OwnershipSchema.exactOptional(),
    randomize: z
      .int()
      .meta({
        description:
          'A random number that changes hourly and is used for achieving a random sort order when displaying apps',
      }),
    rating: z
      .int()
      .min(0)
      .max(500)
      .meta({
        description:
          'The average review rating for this app. Reviews are rated from 100 (one star) to 500 (five star)',
      }),
    restrict: RestrictionsSchema,
    reviewCount: z
      .int()
      .meta({ description: 'The number of approved reviews for this app.' })
      .exactOptional(),
    safeName: z
      .array(z.string())
      .meta({
        description:
          'URL safe aliases that can be used to identify this app even after name changes. The current alias is always at position 0.',
      }),
    statistics: z
      .object({})
      .meta({
        description:
          'A field containing summary stats about the app and is specially designed to allow apps to be sorted by popularity',
      })
      .exactOptional(),
    status: StatusSchema,
    submittedDate: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The date (in millis) that this app was submitted for approval' })
      .exactOptional(),
    type: z.string().meta({ description: 'The type for this app' }).exactOptional(),
    version: z.int().meta({ description: 'The version number for this app' }),
  })
  .meta({ description: 'An app' })

export type App = z.infer<typeof AppSchema>

export const AppPagesSchema = z
  .object({
    count: z.int().meta({ description: 'The total number of results' }),
    list: z.array(AppSchema).meta({ description: 'An array of apps for the current page' }),
    pageNumber: z
      .int()
      .meta({ description: 'The current page number for this result set' })
      .exactOptional(),
    pages: z
      .int()
      .meta({ description: 'The total number of pages available for this result set' })
      .exactOptional(),
  })
  .meta({ description: 'Pages of app results' })

export type AppPages = z.infer<typeof AppPagesSchema>

export const DataTotalSchema = z
  .looseObject({
    $field: z.int().meta({ description: 'The totals for the field' }).exactOptional(),
  })
  .refine((val) => ['$appId'].every((key) => key in val))
  .meta({ description: 'The totals for the field' })

export type DataTotal = z.infer<typeof DataTotalSchema>

export const AppTotalSchema = z
  .object({ $appId: DataTotalSchema })
  .meta({ description: 'The totals for the app' })

export type AppTotal = z.infer<typeof AppTotalSchema>

export const ParentSchema = z
  .object({ status: StatusSchema.exactOptional() })
  .meta({ description: 'Details of the live version of this app' })

export type Parent = z.infer<typeof ParentSchema>

export const AppVersionSchema = z
  .object({
    access: z
      .array(z.string())
      .meta({ description: 'A custom defined list of access requirements' })
      .exactOptional(),
    allow: RestrictionsSchema,
    appId: z.string().meta({ description: 'The id of this app' }),
    attributes: z
      .object({})
      .meta({ description: 'A custom defined list of app attributes' })
      .exactOptional(),
    created: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The date (in millis) that this app was created' }),
    customData: z
      .object({})
      .meta({ description: 'A custom JSON object that you can create and attach to this record' }),
    developerId: z.string().meta({ description: 'The id of the developer that owns this app' }),
    isLatestVersion: z
      .boolean()
      .meta({ description: 'True if this is the latest version of this app' }),
    isLive: z.boolean().meta({ description: 'True if this is the live version of the app' }),
    lastUpdated: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The date (in millis) that this app was last modified' }),
    model: z
      .array(ModelSchema)
      .meta({ description: 'The models that describes the cost and pricing for this app' }),
    name: z.string().meta({ description: 'The name of this app' }),
    parent: ParentSchema,
    rating: z
      .int()
      .min(0)
      .max(500)
      .meta({
        description:
          'The average review rating for this app. Reviews are rated from 100 (one star) to 500 (five star)',
      })
      .exactOptional(),
    restrict: RestrictionsSchema,
    reviewCount: z
      .int()
      .meta({ description: 'The number of approved reviews for this app.' })
      .exactOptional(),
    safeName: z
      .array(z.string())
      .meta({
        description:
          'URL safe aliases that can be used to identify this app even after name changes. The current alias is always at position 0.',
      }),
    status: StatusSchema,
    type: z.string().meta({ description: 'The type for this app' }).exactOptional(),
    version: z.int().meta({ description: 'The version number for this app' }),
  })
  .meta({ description: 'An AppVersion' })

export type AppVersion = z.infer<typeof AppVersionSchema>

export const AppEntrySchema = z
  .object({
    appId: z.string().meta({ description: 'The id of the app involved in this action' }),
    date: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The date (in millis) of when this action was performed' }),
  })
  .meta({ description: '' })

export type AppEntry = z.infer<typeof AppEntrySchema>

export const AttributesSchema = z
  .object({
    name: z.string().meta({ description: 'The name of this attribute' }),
    type: z.enum(['text', 'select', 'multi']).meta({ description: 'The type of this attribute' }),
    values: z
      .string()
      .meta({ description: 'A comma seperated list of values allowed for this attribute' })
      .exactOptional(),
  })
  .meta({ description: 'An app attribute' })

export type Attributes = z.infer<typeof AttributesSchema>

export const CardSchema = z
  .object({
    address_city: z.string().meta({ description: "The card holder's city" }).exactOptional(),
    address_country: z.string().meta({ description: "The card holder's country" }).exactOptional(),
    address_line1: z
      .string()
      .meta({ description: "The card holder's street address" })
      .exactOptional(),
    address_line2: z
      .string()
      .meta({ description: "The card holder's street address" })
      .exactOptional(),
    address_state: z
      .string()
      .meta({ description: "The card holder's city state/province" })
      .exactOptional(),
    address_zip: z
      .string()
      .meta({ description: "The card holder's zip/postal code" })
      .exactOptional(),
    brand: z.string().meta({ description: 'The brand of the credit card. Example: Visa' }),
    cardId: z.string().meta({ description: 'The id for this credit card' }),
    exp_month: z.int().meta({ description: 'The two digit expiration month' }),
    exp_year: z.int().meta({ description: 'The four digit expiration year' }),
    isDefault: z.boolean().meta({ description: 'True if this is the default credit card' }),
    last4: z.string().meta({ description: 'The last 4 digits of the credit card number' }),
    name: z.string().meta({ description: "The card holder's full name" }),
  })
  .meta({ description: '' })

export type Card = z.infer<typeof CardSchema>

export const CardsSchema = z
  .object({
    cards: z.array(CardSchema).meta({ description: 'An array of credit cards added by this user' }),
    userId: z.string().meta({ description: 'The id of this user' }),
  })
  .meta({ description: "A User's credit card details" })

export type Cards = z.infer<typeof CardsSchema>

export const CategorySchema = z
  .object({
    description: z.string().meta({ description: 'The description of this category' }),
    name: z.string().meta({ description: 'The name of this category' }),
  })
  .meta({ description: 'The category supported by this category group' })

export type Category = z.infer<typeof CategorySchema>

export const CategoryGroupsSchema = z
  .object({
    categories: z
      .array(CategorySchema)
      .meta({ description: 'The categories supported by this category group' }),
    name: z.string().meta({ description: 'The name of this category group' }),
  })
  .meta({ description: 'The category groups supported by this marketplace' })

export type CategoryGroups = z.infer<typeof CategoryGroupsSchema>

export const DeveloperSchema = z
  .object({
    created: z
      .int()
      .meta({ description: 'The time (in millis) of when this developer was created' }),
    customData: z
      .object({})
      .meta({ description: 'A custom JSON object that you can create and attach to this record' })
      .exactOptional(),
    developerId: z.string().meta({ description: 'The id of this developer' }),
    email: z.string().meta({ description: "The developer's email" }).exactOptional(),
    name: z.string().meta({ description: "The developer's name" }).exactOptional(),
    type: z.string().meta({ description: 'The type for this developer' }).exactOptional(),
  })
  .meta({ description: 'A Developer' })

export type Developer = z.infer<typeof DeveloperSchema>

export const DeveloperAccountSchema = z
  .object({
    customData: z
      .object({})
      .meta({ description: 'A custom JSON object that you can create and attach to this record' })
      .exactOptional(),
    developerAccountId: z.string().meta({ description: 'The id of this developer account' }),
    developerId: z
      .string()
      .meta({ description: 'The id of the developer that this account belongs to' }),
    email: z.string().meta({ description: 'The contact email address' }).exactOptional(),
    name: z.string().meta({ description: 'The name for the account' }).exactOptional(),
  })
  .meta({ description: 'A Developer Account' })

export type DeveloperAccount = z.infer<typeof DeveloperAccountSchema>

export const DeveloperAccountPagesSchema = z
  .object({
    count: z.int().meta({ description: 'The total number of results' }),
    list: z
      .array(DeveloperAccountSchema)
      .meta({ description: 'An array of developerAccounts for the current page' }),
    pageNumber: z.int().meta({ description: 'The current page number for this result set' }),
    pages: z.int().meta({ description: 'The total number of pages available for this result set' }),
  })
  .meta({ description: 'Pages of developerAccount results' })

export type DeveloperAccountPages = z.infer<typeof DeveloperAccountPagesSchema>

export const DeveloperPagesSchema = z
  .object({
    count: z.int().meta({ description: 'The total number of results' }),
    list: z
      .array(DeveloperSchema)
      .meta({ description: 'An array of developers for the current page' }),
    pageNumber: z.int().meta({ description: 'The current page number for this result set' }),
    pages: z.int().meta({ description: 'The total number of pages available for this result set' }),
  })
  .meta({ description: 'Pages of developer results' })

export type DeveloperPages = z.infer<typeof DeveloperPagesSchema>

export const DeveloperTokenSchema = z
  .object({
    developerId: z
      .string()
      .meta({ description: 'The id of the developer connecting their Stripe account' }),
    expires: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The time (in milliseconds) when this URL expires' }),
    targetUrl: z
      .string()
      .meta({ description: 'The URL that this developer can use to connect their Stripe account' }),
  })
  .meta({ description: '' })

export type DeveloperToken = z.infer<typeof DeveloperTokenSchema>

export const UserSchema = z
  .object({
    created: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The date (in millis) of when this user was created' }),
    customData: z
      .object({})
      .meta({ description: 'A custom JSON object that you can create and attach to this record' }),
    email: z.string().meta({ description: "The user's email" }).exactOptional(),
    name: z.string().meta({ description: "The user's name" }).exactOptional(),
    type: z.string().meta({ description: 'The type for this user' }).exactOptional(),
    userId: z.string().meta({ description: 'The id of this user' }),
  })
  .meta({ description: 'A User' })

export type User = z.infer<typeof UserSchema>

export const UserAccountSchema = z
  .object({
    customData: z
      .object({})
      .meta({ description: 'A custom JSON object that you can create and attach to this record' })
      .exactOptional(),
    email: z.string().meta({ description: 'The contact email address' }).exactOptional(),
    name: z.string().meta({ description: 'The name for the account' }).exactOptional(),
    userAccountId: z.string().meta({ description: 'The id of this user account' }),
    userId: z.string().meta({ description: 'The id of this user that this account belongs to' }),
  })
  .meta({ description: 'A User Account' })

export type UserAccount = z.infer<typeof UserAccountSchema>

export const ReviewSchema = z
  .object({
    appId: z.string().meta({ description: 'The Id of the App that owns this review' }),
    customData: z
      .string()
      .meta({ description: 'A custom JSON object that you can create and attach to this record' }),
    description: z
      .string()
      .meta({ description: "The review's description. Limited to 2000 characters." }),
    headline: z.string().meta({ description: "The review's headline. Limited to 50 characters." }),
    rating: z
      .int()
      .meta({
        description:
          'The rating given within this review. The rating is represented as an integer between 100 and 500 (1 - 5 stars)',
      }),
    reportDate: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The date (in millis) this Review was posted' }),
    reviewId: z.string().meta({ description: 'The id for this review.' }),
    status: StatusSchema,
    type: z.string().meta({ description: 'The type for this review' }).exactOptional(),
    user: UserSchema.exactOptional(),
    userAccount: UserAccountSchema.exactOptional(),
    userAccountId: z
      .string()
      .meta({ description: 'The id of the user account that posted this review' })
      .exactOptional(),
    userId: z.string().meta({ description: 'The id of the User that posted this review' }),
  })
  .meta({ description: 'A Review' })

export type Review = z.infer<typeof ReviewSchema>

export const TransactionSchema = z
  .object({
    amount: z.int().meta({ description: 'The total amount paid in cents' }),
    appId: z.string().meta({ description: 'The id of the app involved with this transaction' }),
    customData: z
      .object({})
      .meta({ description: 'A custom JSON object that you can create and attach to this record' })
      .exactOptional(),
    date: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The date (in millis) of when this transaction occurred' }),
    developerAmount: z
      .int()
      .meta({ description: 'The total amount paid to the developer in cents' })
      .exactOptional(),
    developerId: z
      .string()
      .meta({ description: 'The id of the developer involved with this transaction' }),
    feeAmount: z
      .int()
      .meta({ description: 'The total amount paid to payment processing fees in cents' })
      .exactOptional(),
    marketplaceAmount: z
      .int()
      .meta({ description: 'The total amount paid to the marketplace owner in cents' })
      .exactOptional(),
    ownershipId: z
      .string()
      .meta({ description: 'The id for the ownership associated with this transaction' }),
    transactionId: z.string().meta({ description: 'The id for this transaction' }),
    type: z.enum(['payment', 'refund']).meta({ description: 'The type for this transaction' }),
    userId: z.string().meta({ description: 'The id of the user making the transaction' }),
  })
  .meta({ description: 'A transaction for an app initiated by a user' })

export type Transaction = z.infer<typeof TransactionSchema>

export const EventSchema = z
  .looseObject({
    app: AppSchema.exactOptional(),
    createdDate: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The date (in millis) of when this event occurred' }),
    description: z.string().meta({ description: 'A description of the event' }).exactOptional(),
    developer: DeveloperSchema.exactOptional(),
    eventId: z.string().meta({ description: 'The id of the event' }),
    eventType: z
      .enum([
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
      ])
      .meta({ description: 'The current event type' }),
    marketplaceId: z
      .string()
      .meta({ description: 'The id of the marketplace that owns this event' }),
    ownership: OwnershipSchema.exactOptional(),
    review: ReviewSchema.exactOptional(),
    transaction: TransactionSchema.exactOptional(),
    user: UserSchema.exactOptional(),
  })
  .refine((val) => ['message'].every((key) => key in val))
  .meta({ description: '' })

export type Event = z.infer<typeof EventSchema>

export const HashSchema = z
  .object({
    MD5: z.string().meta({ description: 'The MD5 hash for this uploaded file.' }).exactOptional(),
    'SHA-1': z
      .string()
      .meta({ description: 'The SHA-1 hash for this uploaded file.' })
      .exactOptional(),
    'SHA-256': z
      .string()
      .meta({ description: 'The SHA-256 hash for this uploaded file.' })
      .exactOptional(),
  })
  .meta({ description: 'The hashes requested for the file.' })

export type Hash = z.infer<typeof HashSchema>

export const FoundVirusSchema = z
  .looseObject({
    fileName: z.string().meta({ description: 'The name of the file' }).exactOptional(),
    virusName: z.string().meta({ description: 'The name of the virus' }).exactOptional(),
  })
  .refine((val) => ['url'].every((key) => key in val))
  .meta({ description: 'The virus found within this file' })

export type FoundVirus = z.infer<typeof FoundVirusSchema>

export const VirusScanSchema = z
  .object({
    finished: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: "The date (in milliseconds) when this file finished it's scan" })
      .exactOptional(),
    foundViruses: z
      .array(FoundVirusSchema)
      .meta({ description: 'The list of viruses found in this file' })
      .exactOptional(),
    started: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: "The date (in milliseconds) when this file started it's scan" })
      .exactOptional(),
    status: z
      .string()
      .meta({ description: 'The status of this scan. Can be NOT_SCANNED, CLEAN or DIRTY' }),
  })
  .meta({ description: 'The virus scan results for this file' })

export type VirusScan = z.infer<typeof VirusScanSchema>

export const FileSchema = z
  .object({
    contentType: z
      .string()
      .meta({ description: 'The internet media type of the file' })
      .exactOptional(),
    fileId: z.string().meta({ description: 'The id of the uploaded file' }),
    fileUrl: z
      .string()
      .meta({ description: 'The path where the file can be located.' })
      .exactOptional(),
    hash: HashSchema.exactOptional(),
    mimeCheck: z
      .enum(['PASSED', 'FAILED'])
      .meta({
        description:
          "The mime type validation check to see if the extension of this file matches it's content. Can be PASSED or FAILED",
      })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the uploaded file' }),
    size: z.int().meta({ description: 'The number of bytes in the uploaded file' }),
    uploadDate: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The time in milliseconds when the file was uploaded' }),
    virusScan: VirusScanSchema.exactOptional(),
  })
  .meta({ description: 'The file ids of the uploaded file' })

export type File = z.infer<typeof FileSchema>

export const FileDownloadSchema = z
  .object({
    url: z.string().meta({ description: 'The signed URL for downloading a private file' }),
  })
  .meta({ description: 'The signed URL for downloading a private file' })

export type FileDownload = z.infer<typeof FileDownloadSchema>

export const FilePagesSchema = z
  .object({
    count: z.int().meta({ description: 'The total number of results' }),
    list: z.array(FileSchema).meta({ description: 'An array of users for the current page' }),
    pageNumber: z
      .int()
      .meta({ description: 'The current page number for this result set' })
      .exactOptional(),
    pages: z
      .int()
      .meta({ description: 'The total number of pages available for this result set' })
      .exactOptional(),
  })
  .meta({ description: 'Pages of file results' })

export type FilePages = z.infer<typeof FilePagesSchema>

export const MarketSchema = z
  .object({
    attributes: z
      .array(AttributesSchema)
      .meta({ description: 'The different app attributes supported by this marketplace' }),
    categoryGroups: z
      .array(CategoryGroupsSchema)
      .meta({ description: 'The category groups supported by this marketplace' })
      .exactOptional(),
    marketplaceId: z.string().meta({ description: 'The id of this marketplace' }),
    previewAppUrl: z
      .string()
      .meta({ description: 'The URL template for previewing apps on this marketplace' }),
    viewAppUrl: z
      .string()
      .meta({ description: 'The URL template for viewing apps on this marketplace' }),
  })
  .meta({ description: 'A marketplace' })

export type Market = z.infer<typeof MarketSchema>

export const MarketPagesSchema = z
  .object({
    count: z.int().meta({ description: 'The total number of results' }),
    list: z.array(MarketSchema).meta({ description: 'An array of markets for the current page' }),
    pageNumber: z
      .int()
      .meta({ description: 'The current page number for this result set' })
      .exactOptional(),
    pages: z
      .int()
      .meta({ description: 'The total number of pages available for this result set' })
      .exactOptional(),
  })
  .meta({ description: 'Pages of marketplace results' })

export type MarketPages = z.infer<typeof MarketPagesSchema>

export const OwnershipPagesSchema = z
  .object({
    count: z.int().meta({ description: 'The total number of results' }),
    list: z
      .array(OwnershipSchema)
      .meta({ description: 'An array of ownership records for the current page' }),
    pageNumber: z
      .int()
      .meta({ description: 'The current page number for this result set' })
      .exactOptional(),
    pages: z
      .int()
      .meta({ description: 'The total number of pages available for this result set' })
      .exactOptional(),
  })
  .meta({ description: 'Pages of ownership results' })

export type OwnershipPages = z.infer<typeof OwnershipPagesSchema>

export const RevenueSchema = z
  .object({
    developer: z
      .int()
      .meta({ description: 'The total revenue generated for the developer by this app in cents' }),
    total: z.int().meta({ description: 'The total revenue generated by this app in cents' }),
  })
  .meta({ description: 'The revenue generated by this app' })

export type Revenue = z.infer<typeof RevenueSchema>

export const ReviewPagesSchema = z
  .object({
    count: z.int().meta({ description: 'The total number of results' }),
    list: z.array(ReviewSchema).meta({ description: 'An array of reviews for the current page' }),
    pageNumber: z
      .int()
      .meta({ description: 'The current page number for this result set' })
      .exactOptional(),
    pages: z
      .int()
      .meta({ description: 'The total number of pages available for this result set' })
      .exactOptional(),
  })
  .meta({ description: 'Pages of review results' })

export type ReviewPages = z.infer<typeof ReviewPagesSchema>

export const ReviewEntrySchema = z
  .object({
    date: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The date (in millis) of when this action was performed' }),
    reviewId: z.string().meta({ description: 'The id of the review involved in this action' }),
  })
  .meta({ description: '' })

export type ReviewEntry = z.infer<typeof ReviewEntrySchema>

export const SearchPagesSchema = z
  .object({
    count: z.int().meta({ description: 'The total number of results' }),
    list: z.array(AppSchema).meta({ description: 'An array of results for the current page' }),
    pageNumber: z
      .int()
      .meta({ description: 'The current page number for this result set' })
      .exactOptional(),
    pages: z
      .int()
      .meta({ description: 'The total number of pages available for this result set' })
      .exactOptional(),
  })
  .meta({ description: 'Pages of search results' })

export type SearchPages = z.infer<typeof SearchPagesSchema>

export const StatSchema = z
  .object({
    value: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The statistic value' }),
  })
  .meta({ description: 'The statistic value' })

export type Stat = z.infer<typeof StatSchema>

export const TotalSchema = z
  .object({
    apps: AppTotalSchema,
    end: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The end date for this total (in millis)' })
      .exactOptional(),
    start: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The start date for this total (in millis)' })
      .exactOptional(),
    totals: DataTotalSchema,
  })
  .meta({ description: 'The total number of events for a particular field' })

export type Total = z.infer<typeof TotalSchema>

export const TransactionPagesSchema = z
  .object({
    count: z.int().meta({ description: 'The total number of results' }),
    list: z
      .array(TransactionSchema)
      .meta({ description: 'An array of paymnets for the current page' }),
    pageNumber: z
      .int()
      .meta({ description: 'The current page number for this result set' })
      .exactOptional(),
    pages: z
      .int()
      .meta({ description: 'The total number of pages available for this result set' })
      .exactOptional(),
  })
  .meta({ description: 'Pages of transaction results' })

export type TransactionPages = z.infer<typeof TransactionPagesSchema>

export const UserAccountPagesSchema = z
  .object({
    count: z.int().meta({ description: 'The total number of results' }),
    list: z
      .array(UserAccountSchema)
      .meta({ description: 'An array of userAccounts for the current page' }),
    pageNumber: z
      .int()
      .meta({ description: 'The current page number for this result set' })
      .exactOptional(),
    pages: z
      .int()
      .meta({ description: 'The total number of pages available for this result set' })
      .exactOptional(),
  })
  .meta({ description: 'Pages of userAccount results' })

export type UserAccountPages = z.infer<typeof UserAccountPagesSchema>

export const UserPagesSchema = z
  .object({
    count: z.int().meta({ description: 'The total number of results' }),
    list: z.array(UserSchema).meta({ description: 'An array of users for the current page' }),
    pageNumber: z
      .int()
      .meta({ description: 'The current page number for this result set' })
      .exactOptional(),
    pages: z
      .int()
      .meta({ description: 'The total number of pages available for this result set' })
      .exactOptional(),
  })
  .meta({ description: 'Pages of user results' })

export type UserPages = z.infer<typeof UserPagesSchema>

export const VersionPagesSchema = z
  .object({
    count: z.int().meta({ description: 'The total number of results' }),
    list: z.array(AppVersionSchema).meta({ description: 'An array of apps for the current page' }),
    pageNumber: z
      .int()
      .meta({ description: 'The current page number for this result set' })
      .exactOptional(),
    pages: z
      .int()
      .meta({ description: 'The total number of pages available for this result set' })
      .exactOptional(),
  })
  .meta({ description: 'Pages of AppVersion results' })

export type VersionPages = z.infer<typeof VersionPagesSchema>

export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' }

export const getAppsHandler = defineHandler({
  query: z.object({
    query: z.string().exactOptional(),
    sort: z.string().exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    userId: z.string().exactOptional(),
    isOwner: z.stringbool().exactOptional(),
  }),
})

export const postAppsHandler = defineHandler({
  query: z.object({
    developerId: z.string(),
    name: z.string(),
    type: z.string().exactOptional(),
    model: z.string().exactOptional(),
    customData: z.string().exactOptional(),
    attributes: z.string().exactOptional(),
    restrict: z.string().exactOptional(),
    allow: z.string().exactOptional(),
    access: z.string().exactOptional(),
  }),
})

export const getAppsBySafeNameSafeNameHandler = defineHandler({
  param: z.object({ safeName: z.string() }),
  query: z.object({
    userId: z.string().exactOptional(),
    trackViews: z.stringbool().exactOptional(),
  }),
})

export const getAppsTextSearchHandler = defineHandler({
  query: z.object({
    query: z.string().exactOptional(),
    text: z.string(),
    fields: z.string(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    userId: z.string().exactOptional(),
    isOwned: z.stringbool().exactOptional(),
  }),
})

export const getAppsVersionsHandler = defineHandler({
  query: z.object({
    query: z.string().exactOptional(),
    sort: z.string().exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    developerId: z.string().exactOptional(),
  }),
})

export const getAppsAppIdHandler = defineHandler({
  param: z.object({ appId: z.string() }),
  query: z.object({
    userId: z.string().exactOptional(),
    trackViews: z.stringbool().exactOptional(),
  }),
})

export const deleteAppsAppIdHandler = defineHandler({
  param: z.object({ appId: z.string() }),
  query: z.object({ developerId: z.string() }),
})

export const postAppsAppIdLiveHandler = defineHandler({
  param: z.object({ appId: z.string() }),
  query: z.object({ developerId: z.string(), version: z.string() }),
})

export const postAppsAppIdPublishHandler = defineHandler({
  param: z.object({ appId: z.string() }),
  query: z.object({
    developerId: z.string(),
    version: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    autoApprove: z.stringbool().exactOptional(),
  }),
})

export const getAppsAppIdVersionsVersionHandler = defineHandler({
  param: z.object({
    appId: z.string(),
    version: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ developerId: z.string().exactOptional() }),
})

export const postAppsAppIdVersionsVersionHandler = defineHandler({
  param: z.object({ appId: z.string(), version: z.string() }),
  query: z.object({
    developerId: z.string(),
    name: z.string().exactOptional(),
    type: z.string().exactOptional(),
    model: z.string().exactOptional(),
    customData: z.string().exactOptional(),
    attributes: z.string().exactOptional(),
    restrict: z.string().exactOptional(),
    allow: z.string().exactOptional(),
    access: z.string().exactOptional(),
    approvalRequired: z.string().exactOptional(),
  }),
})

export const deleteAppsAppIdVersionsVersionHandler = defineHandler({
  param: z.object({ appId: z.string(), version: z.string() }),
  query: z.object({ developerId: z.string() }),
})

export const patchAppsAppIdVersionsVersionHandler = defineHandler({
  param: z.object({ appId: z.string(), version: z.string() }),
  query: z.object({
    developerId: z.string(),
    name: z.string().exactOptional(),
    type: z.string().exactOptional(),
    model: z.string().exactOptional(),
    customData: z.string().exactOptional(),
    attributes: z.string().exactOptional(),
    restrict: z.string().exactOptional(),
    allow: z.string().exactOptional(),
    access: z.string().exactOptional(),
    approvalRequired: z.string().exactOptional(),
  }),
})

export const postAppsAppIdVersionsVersionStatusHandler = defineHandler({
  param: z.object({
    appId: z.string(),
    version: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    developerId: z.string().exactOptional(),
    status: z.enum(['inReview', 'approved', 'suspended', 'rejected']).exactOptional(),
    modifiedBy: z.enum(['developer', 'administrator']).default('administrator').exactOptional(),
    reason: z.string().exactOptional(),
  }),
})

export const postCustomGatewayPaymentOwnershipIdHandler = defineHandler({
  param: z.object({ ownershipId: z.string() }),
  query: z.object({
    amount: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    date: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    feeAmount: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    marketplaceAmount: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    developerAmount: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    customData: z.string().exactOptional(),
  }),
})

export const postCustomGatewayRefundOwnershipIdHandler = defineHandler({
  param: z.object({ ownershipId: z.string() }),
  query: z.object({
    amount: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    date: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    feeAmount: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    marketplaceAmount: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    developerAmount: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    customData: z.string().exactOptional(),
  }),
})

export const getDeveloperAccountsHandler = defineHandler({
  query: z.object({
    query: z.string().exactOptional(),
    sort: z.string().exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getDeveloperAccountsDeveloperAccountIdHandler = defineHandler({
  param: z.object({ developerAccountId: z.string() }),
})

export const postDeveloperAccountsDeveloperAccountIdHandler = defineHandler({
  param: z.object({ developerAccountId: z.string() }),
  query: z.object({
    developerId: z.string(),
    email: z.string().exactOptional(),
    name: z.string().exactOptional(),
    customData: z.string().exactOptional(),
  }),
})

export const deleteDeveloperAccountsDeveloperAccountIdHandler = defineHandler({
  param: z.object({ developerAccountId: z.string() }),
})

export const patchDeveloperAccountsDeveloperAccountIdHandler = defineHandler({
  param: z.object({ developerAccountId: z.string() }),
  query: z.object({
    developerId: z.string(),
    email: z.string().exactOptional(),
    name: z.string().exactOptional(),
    customData: z.string().exactOptional(),
  }),
})

export const getDevelopersHandler = defineHandler({
  query: z.object({
    query: z.string().exactOptional(),
    sort: z.string().exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getDevelopersDeveloperIdHandler = defineHandler({
  param: z.object({ developerId: z.string() }),
})

export const postDevelopersDeveloperIdHandler = defineHandler({
  param: z.object({ developerId: z.string() }),
  query: z.object({
    type: z.string().exactOptional(),
    email: z.string().exactOptional(),
    username: z.string().exactOptional(),
    name: z.string().exactOptional(),
    customData: z.string().exactOptional(),
  }),
})

export const deleteDevelopersDeveloperIdHandler = defineHandler({
  param: z.object({ developerId: z.string() }),
})

export const patchDevelopersDeveloperIdHandler = defineHandler({
  param: z.object({ developerId: z.string() }),
  query: z.object({
    type: z.string().exactOptional(),
    email: z.string().exactOptional(),
    username: z.string().exactOptional(),
    name: z.string().exactOptional(),
    customData: z.string().exactOptional(),
  }),
})

export const getEventsEventIdHandler = defineHandler({ param: z.object({ eventId: z.string() }) })

export const getFilesHandler = defineHandler({
  query: z.object({
    query: z.string().exactOptional(),
    sort: z.string().exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const postFilesHandler = defineHandler({
  query: z.object({ isPrivate: z.stringbool().exactOptional(), hash: z.string().exactOptional() }),
  form: z.object({ file: z.file().meta({ description: 'The file to be uploaded' }) }),
})

export const getFilesByIdOrUrlHandler = defineHandler({
  query: z.object({ fileIdOrUrl: z.string() }),
})

export const getFilesDownloadHandler = defineHandler({
  query: z.object({
    fileId: z.string(),
    validSeconds: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const postFilesUrlHandler = defineHandler({
  query: z.object({ url: z.string(), isPrivate: z.stringbool().exactOptional() }),
})

export const getMarketsThisHandler = defineHandler({})

export const getOwnershipHandler = defineHandler({
  query: z.object({
    query: z.string().exactOptional(),
    sort: z.string().exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const postOwnershipInstallHandler = defineHandler({
  query: z.object({
    appId: z.string(),
    userId: z.string(),
    modelId: z.string().exactOptional(),
    model: z.string().exactOptional(),
    customData: z.string().exactOptional(),
  }),
})

export const postOwnershipUninstallOwnershipIdHandler = defineHandler({
  param: z.object({ ownershipId: z.string() }),
  query: z.object({
    userId: z.string(),
    cancelOwnership: z.stringbool().exactOptional(),
    customData: z.string().exactOptional(),
  }),
})

export const getOwnershipOwnershipIdHandler = defineHandler({
  param: z.object({ ownershipId: z.string() }),
})

export const postOwnershipOwnershipIdHandler = defineHandler({
  param: z.object({ ownershipId: z.string() }),
  query: z.object({
    customData: z.string().exactOptional(),
    expires: z.coerce.bigint().pipe(z.int64()).exactOptional(),
  }),
})

export const patchOwnershipOwnershipIdHandler = defineHandler({
  param: z.object({ ownershipId: z.string() }),
  query: z.object({
    customData: z.string().exactOptional(),
    expires: z.coerce.bigint().pipe(z.int64()).exactOptional(),
  }),
})

export const getPermissionAppsAppIdHandler = defineHandler({
  param: z.object({ appId: z.string() }),
  query: z.object({ userId: z.string() }),
})

export const postPermissionAppsAppIdHandler = defineHandler({
  param: z.object({ appId: z.string() }),
  query: z.object({
    userId: z.string(),
    date: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    ip: z.string().exactOptional(),
  }),
})

export const deletePermissionAppsAppIdHandler = defineHandler({
  param: z.object({ appId: z.string() }),
  query: z.object({ userId: z.string() }),
})

export const getReviewsHandler = defineHandler({
  query: z.object({
    query: z.string().exactOptional(),
    sort: z.string().exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const postReviewsHandler = defineHandler({
  query: z.object({
    appId: z.string(),
    userId: z.string(),
    userAccountId: z.string().exactOptional(),
    headline: z.string(),
    rating: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(0).max(500),
    ),
    description: z.string(),
    type: z.string().exactOptional(),
    mustOwnApp: z.stringbool().exactOptional(),
    autoApprove: z.stringbool().exactOptional(),
    customData: z.string().exactOptional(),
  }),
})

export const getReviewsReviewIdHandler = defineHandler({
  param: z.object({ reviewId: z.string() }),
})

export const postReviewsReviewIdHandler = defineHandler({
  param: z.object({ reviewId: z.string() }),
  query: z.object({
    userId: z.string(),
    userAccountId: z.string(),
    headline: z.string(),
    rating: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(0).max(500),
    ),
    description: z.string(),
    customData: z.string().exactOptional(),
  }),
})

export const deleteReviewsReviewIdHandler = defineHandler({
  param: z.object({ reviewId: z.string() }),
  query: z.object({ userId: z.string(), userAccountId: z.string().exactOptional() }),
})

export const patchReviewsReviewIdHandler = defineHandler({
  param: z.object({ reviewId: z.string() }),
  query: z.object({
    userId: z.string(),
    userAccountId: z.string().exactOptional(),
    headline: z.string().exactOptional(),
    rating: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(500),
      )
      .exactOptional(),
    description: z.string().exactOptional(),
    customData: z.string().exactOptional(),
  }),
})

export const postStatsIncrementFieldHandler = defineHandler({
  param: z.object({ field: z.string() }),
  query: z.object({
    appId: z.string(),
    userId: z.string().exactOptional(),
    value: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    date: z.coerce.bigint().pipe(z.int64()).exactOptional(),
  }),
})

export const getStatsSeriesPeriodFieldsHandler = defineHandler({
  param: z.object({ period: z.enum(['day', 'month']), fields: z.string() }),
  query: z.object({
    start: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    end: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    query: z.string().exactOptional(),
  }),
})

export const getStatsTotalHandler = defineHandler({
  query: z.object({
    fields: z.string(),
    query: z.string().exactOptional(),
    start: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    end: z.coerce.bigint().pipe(z.int64()).exactOptional(),
  }),
})

export const getStripeGatewayDeveloperDeveloperIdAccountsHandler = defineHandler({
  param: z.object({ developerId: z.string() }),
})

export const postStripeGatewayDeveloperDeveloperIdAccountsHandler = defineHandler({
  param: z.object({ developerId: z.string() }),
  query: z.object({ redirectUrl: z.string() }),
})

export const deleteStripeGatewayDeveloperDeveloperIdAccountsStripeIdHandler = defineHandler({
  param: z.object({ developerId: z.string(), stripeId: z.string() }),
})

export const getStripeGatewayUserUserIdCardsHandler = defineHandler({
  param: z.object({ userId: z.string() }),
})

export const postStripeGatewayUserUserIdCardsHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  query: z.object({ token: z.string(), isDefault: z.stringbool().exactOptional() }),
})

export const postStripeGatewayUserUserIdCardsCardIdHandler = defineHandler({
  param: z.object({ userId: z.string(), cardId: z.string() }),
  query: z.object({
    isDefault: z.stringbool().exactOptional(),
    address_city: z.string().exactOptional(),
    address_country: z.string().exactOptional(),
    address_line1: z.string().exactOptional(),
    address_line2: z.string().exactOptional(),
    address_state: z.string().exactOptional(),
    address_zip: z.string().exactOptional(),
  }),
})

export const deleteStripeGatewayUserUserIdCardsCardIdHandler = defineHandler({
  param: z.object({ userId: z.string(), cardId: z.string() }),
})

export const getTransactionsHandler = defineHandler({
  query: z.object({
    query: z.string().exactOptional(),
    sort: z.string().exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getTransactionsTransactionIdHandler = defineHandler({
  param: z.object({ transactionId: z.string() }),
})

export const postTransactionsTransactionIdHandler = defineHandler({
  param: z.object({ transactionId: z.string() }),
  query: z.object({ customData: z.string().exactOptional() }),
})

export const deleteTransactionsTransactionIdHandler = defineHandler({
  param: z.object({ transactionId: z.string() }),
})

export const getUserAccountsHandler = defineHandler({
  query: z.object({
    query: z.string().exactOptional(),
    sort: z.string().exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getUserAccountsUserAccountIdHandler = defineHandler({
  param: z.object({ userAccountId: z.string() }),
})

export const postUserAccountsUserAccountIdHandler = defineHandler({
  param: z.object({ userAccountId: z.string() }),
  query: z.object({
    userId: z.string(),
    email: z.string().exactOptional(),
    name: z.string().exactOptional(),
    customData: z.string().exactOptional(),
  }),
})

export const deleteUserAccountsUserAccountIdHandler = defineHandler({
  param: z.object({ userAccountId: z.string() }),
})

export const patchUserAccountsUserAccountIdHandler = defineHandler({
  param: z.object({ userAccountId: z.string() }),
  query: z.object({
    userId: z.string(),
    email: z.string().exactOptional(),
    name: z.string().exactOptional(),
    customData: z.string().exactOptional(),
  }),
})

export const getUsersHandler = defineHandler({
  query: z.object({
    query: z.string().exactOptional(),
    sort: z.string().exactOptional(),
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getUsersUserIdHandler = defineHandler({ param: z.object({ userId: z.string() }) })

export const postUsersUserIdHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  query: z.object({
    type: z.string().exactOptional(),
    email: z.string().exactOptional(),
    username: z.string().exactOptional(),
    name: z.string().exactOptional(),
    customData: z.string().exactOptional(),
  }),
})

export const deleteUsersUserIdHandler = defineHandler({ param: z.object({ userId: z.string() }) })

export const patchUsersUserIdHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  query: z.object({
    type: z.string().exactOptional(),
    email: z.string().exactOptional(),
    username: z.string().exactOptional(),
    name: z.string().exactOptional(),
    customData: z.string().exactOptional(),
  }),
})
