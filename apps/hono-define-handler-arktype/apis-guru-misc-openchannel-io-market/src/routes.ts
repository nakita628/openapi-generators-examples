import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AccessSchema = type({
  access: type('string[]').describe('The approved access restrictions for this app'),
  appId: type('string').describe('The id of the app that owns this access key'),
  date: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The time (in milliseconds) of when the user agreed to the access request'),
  ip: type('string').describe('The ip address of the user agreeing to the access request'),
  isValid: type('boolean').describe(
    'True if this access is up to date with the current version of the app',
  ),
  userId: type('string').describe('The id for this user'),
}).describe('')

export type Access = typeof AccessSchema.infer

export const AccountSchema = type({
  accountName: type('string').describe('The name of the Stripe account'),
  country: type('string').describe('The country for this Stripe account'),
  defaultCurrency: type('string').describe('The default currency for this Stripe account'),
  stripeId: type('string').describe('The id of the Stripe account'),
}).describe('The connected Stripe account for a developer')

export type Account = typeof AccountSchema.infer

export const AccountsSchema = type({
  accounts: type(AccountSchema).array().describe('An array of connected Stripe accounts'),
  developerId: type('string').describe('The id of the developer'),
}).describe("A developer's connected Stripe accounts")

export type Accounts = typeof AccountsSchema.infer

export const RestrictionsSchema = type({
  'own?': type({}).describe(
    "A custom object containing fields paired with an array value of restrictions. Restricts the users that may own this app. Example: {'country':['Canada','Mexico']}",
  ),
  'view?': type({}).describe(
    "A custom object containing fields paired with an array value of restrictions. Restricts the users that may view this app. Example: {'country':['Canada','Mexico']}",
  ),
}).describe('Resticts users from accessing this app')

export type Restrictions = typeof RestrictionsSchema.infer

export const ModelSchema = type({
  'billingPeriod?': type("'daily' | 'weekly' | 'monthly' | 'annually'").describe(
    'The billingPeriod along with the billingPeriodUnit make up the time between billing cycles',
  ),
  'billingPeriodUnit?': type('number.integer').describe(
    'The billingPeriod along with the billingPeriodUnit make up the time between billing cycles',
  ),
  commission: type('number.integer').describe(
    "The marketplace commission applied to this app's model multiplied by 100 to include two digits for fractions of a percent",
  ),
  currency: type('string').describe('The ISO 4217 currency code for this price'),
  'customData?': type({}).describe(
    'A custom JSON object that you can create and attach to this record',
  ),
  feePayer: type("'developer' | 'marketplace'").describe(
    'The payee that will be paying for any payment processing fees',
  ),
  license: type("'single'").describe(
    'The license model type. Single allows a purchase to a single user or organization',
  ),
  'modelId?': type('string').describe('The id that uniquely identifies this model'),
  price: type('number.integer').describe('The price of this app in cents'),
  'subtype?': type("'usage' | 'seat'").describe('The pricing model subtype'),
  trial: type('number.integer').describe('The maximum number of free trial days available'),
  type: type("'free' | 'single' | 'recurring'").describe(
    'The pricing model type. Free has no cost, single has a one time purchase cost and recurring requires a monthly subscription',
  ),
}).describe('The model that describes the cost and pricing for apps')

export type Model = typeof ModelSchema.infer

export const OwnershipSchema = type({
  appId: type('string').describe('The id of the app that is owned'),
  'customData?': type({}).describe(
    'A custom JSON object that you can create and attach to this record',
  ),
  date: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The date (in millis) of when this app was owned'),
  developerId: type('string').describe('The id of the developer for this app'),
  'expires?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The date (in millis) of when this app ownership expires'),
  model: ModelSchema,
  ownershipId: type('string').describe('The id of this ownership'),
  ownershipStatus: type("'pending' | 'active' | 'uninstalled' | 'cancelled'").describe(
    'The current ownership status for this app',
  ),
  ownershipType: type("'full' | 'subscription' | 'trial'").describe(
    'The current ownership type for this app',
  ),
  'uninstallDate?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The date (in millis) of when this app was uninstalled'),
  userId: type('string').describe('The id of the user that owns this app'),
}).describe('')

export type Ownership = typeof OwnershipSchema.infer

export const ProfanitySchema = type({
  end: type('number.integer').describe('The ending location of the profanity'),
  start: type('number.integer').describe('The starting location of the profanity'),
  word: type('string').describe('The profane word'),
}).describe('Profanity found in this review')

export type Profanity = typeof ProfanitySchema.infer

export const StatusSchema = type({
  profanity: type(ProfanitySchema).array().describe('A list of profanity found in this review'),
  reason: type("'profanity' | 'spam'").describe(
    'Text describing the reason for the current status',
  ),
  value: type("'pending' | 'spam' | 'flagged' | 'approved'").describe('The current status value'),
}).describe('The current status of this review')

export type Status = typeof StatusSchema.infer

export const AppSchema = type({
  'access?': type('string[]').describe('A custom defined list of access requirements'),
  allow: RestrictionsSchema,
  appId: type('string').describe('The id of this app'),
  attributes: type({}).describe('A custom defined list of app attributes'),
  created: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The date (in millis) that this app was created'),
  customData: type({}).describe(
    'A custom JSON object that you can create and attach to this record',
  ),
  developerId: type('string').describe('The id of the developer that owns this app'),
  isLive: type('boolean').describe('True if this is the live version of the app'),
  lastUpdated: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The date (in millis) that this app was last modified'),
  model: type(ModelSchema)
    .array()
    .describe('The models that describes the cost and pricing for this app'),
  name: type('string').describe('The name of this app'),
  'ownership?': OwnershipSchema,
  randomize: type('number.integer').describe(
    'A random number that changes hourly and is used for achieving a random sort order when displaying apps',
  ),
  rating: type('number.integer >= 0 & number.integer <= 500').describe(
    'The average review rating for this app. Reviews are rated from 100 (one star) to 500 (five star)',
  ),
  restrict: RestrictionsSchema,
  'reviewCount?': type('number.integer').describe('The number of approved reviews for this app.'),
  safeName: type('string[]').describe(
    'URL safe aliases that can be used to identify this app even after name changes. The current alias is always at position 0.',
  ),
  'statistics?': type({}).describe(
    'A field containing summary stats about the app and is specially designed to allow apps to be sorted by popularity',
  ),
  status: StatusSchema,
  'submittedDate?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The date (in millis) that this app was submitted for approval'),
  'type?': type('string').describe('The type for this app'),
  version: type('number.integer').describe('The version number for this app'),
}).describe('An app')

export type App = typeof AppSchema.infer

export const AppPagesSchema = type({
  count: type('number.integer').describe('The total number of results'),
  list: type(AppSchema).array().describe('An array of apps for the current page'),
  'pageNumber?': type('number.integer').describe('The current page number for this result set'),
  'pages?': type('number.integer').describe(
    'The total number of pages available for this result set',
  ),
}).describe('Pages of app results')

export type AppPages = typeof AppPagesSchema.infer

export const DataTotalSchema = type({
  '$field?': type('number.integer').describe('The totals for the field'),
  $appId: 'unknown',
}).describe('The totals for the field')

export type DataTotal = typeof DataTotalSchema.infer

export const AppTotalSchema = type({ $appId: DataTotalSchema }).describe('The totals for the app')

export type AppTotal = typeof AppTotalSchema.infer

export const ParentSchema = type({ 'status?': StatusSchema }).describe(
  'Details of the live version of this app',
)

export type Parent = typeof ParentSchema.infer

export const AppVersionSchema = type({
  'access?': type('string[]').describe('A custom defined list of access requirements'),
  allow: RestrictionsSchema,
  appId: type('string').describe('The id of this app'),
  'attributes?': type({}).describe('A custom defined list of app attributes'),
  created: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The date (in millis) that this app was created'),
  customData: type({}).describe(
    'A custom JSON object that you can create and attach to this record',
  ),
  developerId: type('string').describe('The id of the developer that owns this app'),
  isLatestVersion: type('boolean').describe('True if this is the latest version of this app'),
  isLive: type('boolean').describe('True if this is the live version of the app'),
  lastUpdated: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The date (in millis) that this app was last modified'),
  model: type(ModelSchema)
    .array()
    .describe('The models that describes the cost and pricing for this app'),
  name: type('string').describe('The name of this app'),
  parent: ParentSchema,
  'rating?': type('number.integer >= 0 & number.integer <= 500').describe(
    'The average review rating for this app. Reviews are rated from 100 (one star) to 500 (five star)',
  ),
  restrict: RestrictionsSchema,
  'reviewCount?': type('number.integer').describe('The number of approved reviews for this app.'),
  safeName: type('string[]').describe(
    'URL safe aliases that can be used to identify this app even after name changes. The current alias is always at position 0.',
  ),
  status: StatusSchema,
  'type?': type('string').describe('The type for this app'),
  version: type('number.integer').describe('The version number for this app'),
}).describe('An AppVersion')

export type AppVersion = typeof AppVersionSchema.infer

export const AppEntrySchema = type({
  appId: type('string').describe('The id of the app involved in this action'),
  date: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The date (in millis) of when this action was performed'),
}).describe('')

export type AppEntry = typeof AppEntrySchema.infer

export const AttributesSchema = type({
  name: type('string').describe('The name of this attribute'),
  type: type("'text' | 'select' | 'multi'").describe('The type of this attribute'),
  'values?': type('string').describe('A comma seperated list of values allowed for this attribute'),
}).describe('An app attribute')

export type Attributes = typeof AttributesSchema.infer

export const CardSchema = type({
  'address_city?': type('string').describe("The card holder's city"),
  'address_country?': type('string').describe("The card holder's country"),
  'address_line1?': type('string').describe("The card holder's street address"),
  'address_line2?': type('string').describe("The card holder's street address"),
  'address_state?': type('string').describe("The card holder's city state/province"),
  'address_zip?': type('string').describe("The card holder's zip/postal code"),
  brand: type('string').describe('The brand of the credit card. Example: Visa'),
  cardId: type('string').describe('The id for this credit card'),
  exp_month: type('number.integer').describe('The two digit expiration month'),
  exp_year: type('number.integer').describe('The four digit expiration year'),
  isDefault: type('boolean').describe('True if this is the default credit card'),
  last4: type('string').describe('The last 4 digits of the credit card number'),
  name: type('string').describe("The card holder's full name"),
}).describe('')

export type Card = typeof CardSchema.infer

export const CardsSchema = type({
  cards: type(CardSchema).array().describe('An array of credit cards added by this user'),
  userId: type('string').describe('The id of this user'),
}).describe("A User's credit card details")

export type Cards = typeof CardsSchema.infer

export const CategorySchema = type({
  description: type('string').describe('The description of this category'),
  name: type('string').describe('The name of this category'),
}).describe('The category supported by this category group')

export type Category = typeof CategorySchema.infer

export const CategoryGroupsSchema = type({
  categories: type(CategorySchema)
    .array()
    .describe('The categories supported by this category group'),
  name: type('string').describe('The name of this category group'),
}).describe('The category groups supported by this marketplace')

export type CategoryGroups = typeof CategoryGroupsSchema.infer

export const DeveloperSchema = type({
  created: type('number.integer').describe(
    'The time (in millis) of when this developer was created',
  ),
  'customData?': type({}).describe(
    'A custom JSON object that you can create and attach to this record',
  ),
  developerId: type('string').describe('The id of this developer'),
  'email?': type('string').describe("The developer's email"),
  'name?': type('string').describe("The developer's name"),
  'type?': type('string').describe('The type for this developer'),
}).describe('A Developer')

export type Developer = typeof DeveloperSchema.infer

export const DeveloperAccountSchema = type({
  'customData?': type({}).describe(
    'A custom JSON object that you can create and attach to this record',
  ),
  developerAccountId: type('string').describe('The id of this developer account'),
  developerId: type('string').describe('The id of the developer that this account belongs to'),
  'email?': type('string').describe('The contact email address'),
  'name?': type('string').describe('The name for the account'),
}).describe('A Developer Account')

export type DeveloperAccount = typeof DeveloperAccountSchema.infer

export const DeveloperAccountPagesSchema = type({
  count: type('number.integer').describe('The total number of results'),
  list: type(DeveloperAccountSchema)
    .array()
    .describe('An array of developerAccounts for the current page'),
  pageNumber: type('number.integer').describe('The current page number for this result set'),
  pages: type('number.integer').describe('The total number of pages available for this result set'),
}).describe('Pages of developerAccount results')

export type DeveloperAccountPages = typeof DeveloperAccountPagesSchema.infer

export const DeveloperPagesSchema = type({
  count: type('number.integer').describe('The total number of results'),
  list: type(DeveloperSchema).array().describe('An array of developers for the current page'),
  pageNumber: type('number.integer').describe('The current page number for this result set'),
  pages: type('number.integer').describe('The total number of pages available for this result set'),
}).describe('Pages of developer results')

export type DeveloperPages = typeof DeveloperPagesSchema.infer

export const DeveloperTokenSchema = type({
  developerId: type('string').describe('The id of the developer connecting their Stripe account'),
  expires: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The time (in milliseconds) when this URL expires'),
  targetUrl: type('string').describe(
    'The URL that this developer can use to connect their Stripe account',
  ),
}).describe('')

export type DeveloperToken = typeof DeveloperTokenSchema.infer

export const UserSchema = type({
  created: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The date (in millis) of when this user was created'),
  customData: type({}).describe(
    'A custom JSON object that you can create and attach to this record',
  ),
  'email?': type('string').describe("The user's email"),
  'name?': type('string').describe("The user's name"),
  'type?': type('string').describe('The type for this user'),
  userId: type('string').describe('The id of this user'),
}).describe('A User')

export type User = typeof UserSchema.infer

export const UserAccountSchema = type({
  'customData?': type({}).describe(
    'A custom JSON object that you can create and attach to this record',
  ),
  'email?': type('string').describe('The contact email address'),
  'name?': type('string').describe('The name for the account'),
  userAccountId: type('string').describe('The id of this user account'),
  userId: type('string').describe('The id of this user that this account belongs to'),
}).describe('A User Account')

export type UserAccount = typeof UserAccountSchema.infer

export const ReviewSchema = type({
  appId: type('string').describe('The Id of the App that owns this review'),
  customData: type('string').describe(
    'A custom JSON object that you can create and attach to this record',
  ),
  description: type('string').describe("The review's description. Limited to 2000 characters."),
  headline: type('string').describe("The review's headline. Limited to 50 characters."),
  rating: type('number.integer').describe(
    'The rating given within this review. The rating is represented as an integer between 100 and 500 (1 - 5 stars)',
  ),
  reportDate: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The date (in millis) this Review was posted'),
  reviewId: type('string').describe('The id for this review.'),
  status: StatusSchema,
  'type?': type('string').describe('The type for this review'),
  'user?': UserSchema,
  'userAccount?': UserAccountSchema,
  'userAccountId?': type('string').describe('The id of the user account that posted this review'),
  userId: type('string').describe('The id of the User that posted this review'),
}).describe('A Review')

export type Review = typeof ReviewSchema.infer

export const TransactionSchema = type({
  amount: type('number.integer').describe('The total amount paid in cents'),
  appId: type('string').describe('The id of the app involved with this transaction'),
  'customData?': type({}).describe(
    'A custom JSON object that you can create and attach to this record',
  ),
  date: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The date (in millis) of when this transaction occurred'),
  'developerAmount?': type('number.integer').describe(
    'The total amount paid to the developer in cents',
  ),
  developerId: type('string').describe('The id of the developer involved with this transaction'),
  'feeAmount?': type('number.integer').describe(
    'The total amount paid to payment processing fees in cents',
  ),
  'marketplaceAmount?': type('number.integer').describe(
    'The total amount paid to the marketplace owner in cents',
  ),
  ownershipId: type('string').describe('The id for the ownership associated with this transaction'),
  transactionId: type('string').describe('The id for this transaction'),
  type: type("'payment' | 'refund'").describe('The type for this transaction'),
  userId: type('string').describe('The id of the user making the transaction'),
}).describe('A transaction for an app initiated by a user')

export type Transaction = typeof TransactionSchema.infer

export const EventSchema = type({
  'app?': AppSchema,
  createdDate: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The date (in millis) of when this event occurred'),
  'description?': type('string').describe('A description of the event'),
  'developer?': DeveloperSchema,
  eventId: type('string').describe('The id of the event'),
  eventType: type
    .enumerated(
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
    )
    .describe('The current event type'),
  marketplaceId: type('string').describe('The id of the marketplace that owns this event'),
  'ownership?': OwnershipSchema,
  'review?': ReviewSchema,
  'transaction?': TransactionSchema,
  'user?': UserSchema,
  message: 'unknown',
}).describe('')

export type Event = typeof EventSchema.infer

export const HashSchema = type({
  'MD5?': type('string').describe('The MD5 hash for this uploaded file.'),
  'SHA-1?': type('string').describe('The SHA-1 hash for this uploaded file.'),
  'SHA-256?': type('string').describe('The SHA-256 hash for this uploaded file.'),
}).describe('The hashes requested for the file.')

export type Hash = typeof HashSchema.infer

export const FoundVirusSchema = type({
  'fileName?': type('string').describe('The name of the file'),
  'virusName?': type('string').describe('The name of the virus'),
  url: 'unknown',
}).describe('The virus found within this file')

export type FoundVirus = typeof FoundVirusSchema.infer

export const VirusScanSchema = type({
  'finished?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe("The date (in milliseconds) when this file finished it's scan"),
  'foundViruses?': type(FoundVirusSchema)
    .array()
    .describe('The list of viruses found in this file'),
  'started?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe("The date (in milliseconds) when this file started it's scan"),
  status: type('string').describe('The status of this scan. Can be NOT_SCANNED, CLEAN or DIRTY'),
}).describe('The virus scan results for this file')

export type VirusScan = typeof VirusScanSchema.infer

export const FileSchema = type({
  'contentType?': type('string').describe('The internet media type of the file'),
  fileId: type('string').describe('The id of the uploaded file'),
  'fileUrl?': type('string').describe('The path where the file can be located.'),
  'hash?': HashSchema,
  'mimeCheck?': type("'PASSED' | 'FAILED'").describe(
    "The mime type validation check to see if the extension of this file matches it's content. Can be PASSED or FAILED",
  ),
  name: type('string').describe('The name of the uploaded file'),
  size: type('number.integer').describe('The number of bytes in the uploaded file'),
  uploadDate: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The time in milliseconds when the file was uploaded'),
  'virusScan?': VirusScanSchema,
}).describe('The file ids of the uploaded file')

export type File = typeof FileSchema.infer

export const FileDownloadSchema = type({
  url: type('string').describe('The signed URL for downloading a private file'),
}).describe('The signed URL for downloading a private file')

export type FileDownload = typeof FileDownloadSchema.infer

export const FilePagesSchema = type({
  count: type('number.integer').describe('The total number of results'),
  list: type(FileSchema).array().describe('An array of users for the current page'),
  'pageNumber?': type('number.integer').describe('The current page number for this result set'),
  'pages?': type('number.integer').describe(
    'The total number of pages available for this result set',
  ),
}).describe('Pages of file results')

export type FilePages = typeof FilePagesSchema.infer

export const MarketSchema = type({
  attributes: type(AttributesSchema)
    .array()
    .describe('The different app attributes supported by this marketplace'),
  'categoryGroups?': type(CategoryGroupsSchema)
    .array()
    .describe('The category groups supported by this marketplace'),
  marketplaceId: type('string').describe('The id of this marketplace'),
  previewAppUrl: type('string').describe(
    'The URL template for previewing apps on this marketplace',
  ),
  viewAppUrl: type('string').describe('The URL template for viewing apps on this marketplace'),
}).describe('A marketplace')

export type Market = typeof MarketSchema.infer

export const MarketPagesSchema = type({
  count: type('number.integer').describe('The total number of results'),
  list: type(MarketSchema).array().describe('An array of markets for the current page'),
  'pageNumber?': type('number.integer').describe('The current page number for this result set'),
  'pages?': type('number.integer').describe(
    'The total number of pages available for this result set',
  ),
}).describe('Pages of marketplace results')

export type MarketPages = typeof MarketPagesSchema.infer

export const OwnershipPagesSchema = type({
  count: type('number.integer').describe('The total number of results'),
  list: type(OwnershipSchema)
    .array()
    .describe('An array of ownership records for the current page'),
  'pageNumber?': type('number.integer').describe('The current page number for this result set'),
  'pages?': type('number.integer').describe(
    'The total number of pages available for this result set',
  ),
}).describe('Pages of ownership results')

export type OwnershipPages = typeof OwnershipPagesSchema.infer

export const RevenueSchema = type({
  developer: type('number.integer').describe(
    'The total revenue generated for the developer by this app in cents',
  ),
  total: type('number.integer').describe('The total revenue generated by this app in cents'),
}).describe('The revenue generated by this app')

export type Revenue = typeof RevenueSchema.infer

export const ReviewPagesSchema = type({
  count: type('number.integer').describe('The total number of results'),
  list: type(ReviewSchema).array().describe('An array of reviews for the current page'),
  'pageNumber?': type('number.integer').describe('The current page number for this result set'),
  'pages?': type('number.integer').describe(
    'The total number of pages available for this result set',
  ),
}).describe('Pages of review results')

export type ReviewPages = typeof ReviewPagesSchema.infer

export const ReviewEntrySchema = type({
  date: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The date (in millis) of when this action was performed'),
  reviewId: type('string').describe('The id of the review involved in this action'),
}).describe('')

export type ReviewEntry = typeof ReviewEntrySchema.infer

export const SearchPagesSchema = type({
  count: type('number.integer').describe('The total number of results'),
  list: type(AppSchema).array().describe('An array of results for the current page'),
  'pageNumber?': type('number.integer').describe('The current page number for this result set'),
  'pages?': type('number.integer').describe(
    'The total number of pages available for this result set',
  ),
}).describe('Pages of search results')

export type SearchPages = typeof SearchPagesSchema.infer

export const StatSchema = type({
  value: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The statistic value'),
}).describe('The statistic value')

export type Stat = typeof StatSchema.infer

export const TotalSchema = type({
  apps: AppTotalSchema,
  'end?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The end date for this total (in millis)'),
  'start?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The start date for this total (in millis)'),
  totals: DataTotalSchema,
}).describe('The total number of events for a particular field')

export type Total = typeof TotalSchema.infer

export const TransactionPagesSchema = type({
  count: type('number.integer').describe('The total number of results'),
  list: type(TransactionSchema).array().describe('An array of paymnets for the current page'),
  'pageNumber?': type('number.integer').describe('The current page number for this result set'),
  'pages?': type('number.integer').describe(
    'The total number of pages available for this result set',
  ),
}).describe('Pages of transaction results')

export type TransactionPages = typeof TransactionPagesSchema.infer

export const UserAccountPagesSchema = type({
  count: type('number.integer').describe('The total number of results'),
  list: type(UserAccountSchema).array().describe('An array of userAccounts for the current page'),
  'pageNumber?': type('number.integer').describe('The current page number for this result set'),
  'pages?': type('number.integer').describe(
    'The total number of pages available for this result set',
  ),
}).describe('Pages of userAccount results')

export type UserAccountPages = typeof UserAccountPagesSchema.infer

export const UserPagesSchema = type({
  count: type('number.integer').describe('The total number of results'),
  list: type(UserSchema).array().describe('An array of users for the current page'),
  'pageNumber?': type('number.integer').describe('The current page number for this result set'),
  'pages?': type('number.integer').describe(
    'The total number of pages available for this result set',
  ),
}).describe('Pages of user results')

export type UserPages = typeof UserPagesSchema.infer

export const VersionPagesSchema = type({
  count: type('number.integer').describe('The total number of results'),
  list: type(AppVersionSchema).array().describe('An array of apps for the current page'),
  'pageNumber?': type('number.integer').describe('The current page number for this result set'),
  'pages?': type('number.integer').describe(
    'The total number of pages available for this result set',
  ),
}).describe('Pages of AppVersion results')

export type VersionPages = typeof VersionPagesSchema.infer

export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' }

export const getAppsHandler = defineHandler({
  query: {
    '~standard': type({
      'query?': 'string',
      'sort?': 'string',
      'pageNumber?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'userId?': 'string',
      'isOwner?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const postAppsHandler = defineHandler({
  query: {
    '~standard': type({
      developerId: 'string',
      name: 'string',
      'type?': 'string',
      'model?': 'string',
      'customData?': 'string',
      'attributes?': 'string',
      'restrict?': 'string',
      'allow?': 'string',
      'access?': 'string',
    })['~standard'],
  },
})

export const getAppsBySafeNameSafeNameHandler = defineHandler({
  param: { '~standard': type({ safeName: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'userId?': 'string',
      'trackViews?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const getAppsTextSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'query?': 'string',
      text: 'string',
      fields: 'string',
      'pageNumber?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'userId?': 'string',
      'isOwned?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const getAppsVersionsHandler = defineHandler({
  query: {
    '~standard': type({
      'query?': 'string',
      'sort?': 'string',
      'pageNumber?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'developerId?': 'string',
    })['~standard'],
  },
})

export const getAppsAppIdHandler = defineHandler({
  param: { '~standard': type({ appId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'userId?': 'string',
      'trackViews?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const deleteAppsAppIdHandler = defineHandler({
  param: { '~standard': type({ appId: 'string' })['~standard'] },
  query: { '~standard': type({ developerId: 'string' })['~standard'] },
})

export const postAppsAppIdLiveHandler = defineHandler({
  param: { '~standard': type({ appId: 'string' })['~standard'] },
  query: { '~standard': type({ developerId: 'string', version: 'string' })['~standard'] },
})

export const postAppsAppIdPublishHandler = defineHandler({
  param: { '~standard': type({ appId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      developerId: 'string',
      version: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'autoApprove?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const getAppsAppIdVersionsVersionHandler = defineHandler({
  param: {
    '~standard': type({
      appId: 'string',
      version: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'developerId?': 'string' })['~standard'] },
})

export const postAppsAppIdVersionsVersionHandler = defineHandler({
  param: { '~standard': type({ appId: 'string', version: 'string' })['~standard'] },
  query: {
    '~standard': type({
      developerId: 'string',
      'name?': 'string',
      'type?': 'string',
      'model?': 'string',
      'customData?': 'string',
      'attributes?': 'string',
      'restrict?': 'string',
      'allow?': 'string',
      'access?': 'string',
      'approvalRequired?': 'string',
    })['~standard'],
  },
})

export const deleteAppsAppIdVersionsVersionHandler = defineHandler({
  param: { '~standard': type({ appId: 'string', version: 'string' })['~standard'] },
  query: { '~standard': type({ developerId: 'string' })['~standard'] },
})

export const patchAppsAppIdVersionsVersionHandler = defineHandler({
  param: { '~standard': type({ appId: 'string', version: 'string' })['~standard'] },
  query: {
    '~standard': type({
      developerId: 'string',
      'name?': 'string',
      'type?': 'string',
      'model?': 'string',
      'customData?': 'string',
      'attributes?': 'string',
      'restrict?': 'string',
      'allow?': 'string',
      'access?': 'string',
      'approvalRequired?': 'string',
    })['~standard'],
  },
})

export const postAppsAppIdVersionsVersionStatusHandler = defineHandler({
  param: {
    '~standard': type({
      appId: 'string',
      version: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'developerId?': 'string',
      'status?': "'inReview' | 'approved' | 'suspended' | 'rejected'",
      'modifiedBy?': "'developer' | 'administrator'",
      'reason?': 'string',
    })['~standard'],
  },
})

export const postCustomGatewayPaymentOwnershipIdHandler = defineHandler({
  param: { '~standard': type({ ownershipId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      amount: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'date?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'feeAmount?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'marketplaceAmount?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'developerAmount?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'customData?': 'string',
    })['~standard'],
  },
})

export const postCustomGatewayRefundOwnershipIdHandler = defineHandler({
  param: { '~standard': type({ ownershipId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      amount: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'date?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'feeAmount?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'marketplaceAmount?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'developerAmount?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'customData?': 'string',
    })['~standard'],
  },
})

export const getDeveloperAccountsHandler = defineHandler({
  query: {
    '~standard': type({
      'query?': 'string',
      'sort?': 'string',
      'pageNumber?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getDeveloperAccountsDeveloperAccountIdHandler = defineHandler({
  param: { '~standard': type({ developerAccountId: 'string' })['~standard'] },
})

export const postDeveloperAccountsDeveloperAccountIdHandler = defineHandler({
  param: { '~standard': type({ developerAccountId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      developerId: 'string',
      'email?': 'string',
      'name?': 'string',
      'customData?': 'string',
    })['~standard'],
  },
})

export const deleteDeveloperAccountsDeveloperAccountIdHandler = defineHandler({
  param: { '~standard': type({ developerAccountId: 'string' })['~standard'] },
})

export const patchDeveloperAccountsDeveloperAccountIdHandler = defineHandler({
  param: { '~standard': type({ developerAccountId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      developerId: 'string',
      'email?': 'string',
      'name?': 'string',
      'customData?': 'string',
    })['~standard'],
  },
})

export const getDevelopersHandler = defineHandler({
  query: {
    '~standard': type({
      'query?': 'string',
      'sort?': 'string',
      'pageNumber?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getDevelopersDeveloperIdHandler = defineHandler({
  param: { '~standard': type({ developerId: 'string' })['~standard'] },
})

export const postDevelopersDeveloperIdHandler = defineHandler({
  param: { '~standard': type({ developerId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'type?': 'string',
      'email?': 'string',
      'username?': 'string',
      'name?': 'string',
      'customData?': 'string',
    })['~standard'],
  },
})

export const deleteDevelopersDeveloperIdHandler = defineHandler({
  param: { '~standard': type({ developerId: 'string' })['~standard'] },
})

export const patchDevelopersDeveloperIdHandler = defineHandler({
  param: { '~standard': type({ developerId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'type?': 'string',
      'email?': 'string',
      'username?': 'string',
      'name?': 'string',
      'customData?': 'string',
    })['~standard'],
  },
})

export const getEventsEventIdHandler = defineHandler({
  param: { '~standard': type({ eventId: 'string' })['~standard'] },
})

export const getFilesHandler = defineHandler({
  query: {
    '~standard': type({
      'query?': 'string',
      'sort?': 'string',
      'pageNumber?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const postFilesHandler = defineHandler({
  query: {
    '~standard': type({
      'isPrivate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'hash?': 'string',
    })['~standard'],
  },
  form: {
    '~standard': type({ file: type('File').describe('The file to be uploaded') })['~standard'],
  },
})

export const getFilesByIdOrUrlHandler = defineHandler({
  query: { '~standard': type({ fileIdOrUrl: 'string' })['~standard'] },
})

export const getFilesDownloadHandler = defineHandler({
  query: {
    '~standard': type({
      fileId: 'string',
      'validSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const postFilesUrlHandler = defineHandler({
  query: {
    '~standard': type({
      url: 'string',
      'isPrivate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const getMarketsThisHandler = defineHandler({})

export const getOwnershipHandler = defineHandler({
  query: {
    '~standard': type({
      'query?': 'string',
      'sort?': 'string',
      'pageNumber?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const postOwnershipInstallHandler = defineHandler({
  query: {
    '~standard': type({
      appId: 'string',
      userId: 'string',
      'modelId?': 'string',
      'model?': 'string',
      'customData?': 'string',
    })['~standard'],
  },
})

export const postOwnershipUninstallOwnershipIdHandler = defineHandler({
  param: { '~standard': type({ ownershipId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      userId: 'string',
      'cancelOwnership?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'customData?': 'string',
    })['~standard'],
  },
})

export const getOwnershipOwnershipIdHandler = defineHandler({
  param: { '~standard': type({ ownershipId: 'string' })['~standard'] },
})

export const postOwnershipOwnershipIdHandler = defineHandler({
  param: { '~standard': type({ ownershipId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'customData?': 'string',
      'expires?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
})

export const patchOwnershipOwnershipIdHandler = defineHandler({
  param: { '~standard': type({ ownershipId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'customData?': 'string',
      'expires?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
})

export const getPermissionAppsAppIdHandler = defineHandler({
  param: { '~standard': type({ appId: 'string' })['~standard'] },
  query: { '~standard': type({ userId: 'string' })['~standard'] },
})

export const postPermissionAppsAppIdHandler = defineHandler({
  param: { '~standard': type({ appId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      userId: 'string',
      'date?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'ip?': 'string',
    })['~standard'],
  },
})

export const deletePermissionAppsAppIdHandler = defineHandler({
  param: { '~standard': type({ appId: 'string' })['~standard'] },
  query: { '~standard': type({ userId: 'string' })['~standard'] },
})

export const getReviewsHandler = defineHandler({
  query: {
    '~standard': type({
      'query?': 'string',
      'sort?': 'string',
      'pageNumber?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const postReviewsHandler = defineHandler({
  query: {
    '~standard': type({
      appId: 'string',
      userId: 'string',
      'userAccountId?': 'string',
      headline: 'string',
      rating: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 500'),
      description: 'string',
      'type?': 'string',
      'mustOwnApp?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'autoApprove?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'customData?': 'string',
    })['~standard'],
  },
})

export const getReviewsReviewIdHandler = defineHandler({
  param: { '~standard': type({ reviewId: 'string' })['~standard'] },
})

export const postReviewsReviewIdHandler = defineHandler({
  param: { '~standard': type({ reviewId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      userId: 'string',
      userAccountId: 'string',
      headline: 'string',
      rating: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 500'),
      description: 'string',
      'customData?': 'string',
    })['~standard'],
  },
})

export const deleteReviewsReviewIdHandler = defineHandler({
  param: { '~standard': type({ reviewId: 'string' })['~standard'] },
  query: { '~standard': type({ userId: 'string', 'userAccountId?': 'string' })['~standard'] },
})

export const patchReviewsReviewIdHandler = defineHandler({
  param: { '~standard': type({ reviewId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      userId: 'string',
      'userAccountId?': 'string',
      'headline?': 'string',
      'rating?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 500'),
      'description?': 'string',
      'customData?': 'string',
    })['~standard'],
  },
})

export const postStatsIncrementFieldHandler = defineHandler({
  param: { '~standard': type({ field: 'string' })['~standard'] },
  query: {
    '~standard': type({
      appId: 'string',
      'userId?': 'string',
      'value?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'date?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
})

export const getStatsSeriesPeriodFieldsHandler = defineHandler({
  param: { '~standard': type({ period: "'day' | 'month'", fields: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'start?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'end?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'query?': 'string',
    })['~standard'],
  },
})

export const getStatsTotalHandler = defineHandler({
  query: {
    '~standard': type({
      fields: 'string',
      'query?': 'string',
      'start?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'end?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
})

export const getStripeGatewayDeveloperDeveloperIdAccountsHandler = defineHandler({
  param: { '~standard': type({ developerId: 'string' })['~standard'] },
})

export const postStripeGatewayDeveloperDeveloperIdAccountsHandler = defineHandler({
  param: { '~standard': type({ developerId: 'string' })['~standard'] },
  query: { '~standard': type({ redirectUrl: 'string' })['~standard'] },
})

export const deleteStripeGatewayDeveloperDeveloperIdAccountsStripeIdHandler = defineHandler({
  param: { '~standard': type({ developerId: 'string', stripeId: 'string' })['~standard'] },
})

export const getStripeGatewayUserUserIdCardsHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
})

export const postStripeGatewayUserUserIdCardsHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      token: 'string',
      'isDefault?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const postStripeGatewayUserUserIdCardsCardIdHandler = defineHandler({
  param: { '~standard': type({ userId: 'string', cardId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'isDefault?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'address_city?': 'string',
      'address_country?': 'string',
      'address_line1?': 'string',
      'address_line2?': 'string',
      'address_state?': 'string',
      'address_zip?': 'string',
    })['~standard'],
  },
})

export const deleteStripeGatewayUserUserIdCardsCardIdHandler = defineHandler({
  param: { '~standard': type({ userId: 'string', cardId: 'string' })['~standard'] },
})

export const getTransactionsHandler = defineHandler({
  query: {
    '~standard': type({
      'query?': 'string',
      'sort?': 'string',
      'pageNumber?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getTransactionsTransactionIdHandler = defineHandler({
  param: { '~standard': type({ transactionId: 'string' })['~standard'] },
})

export const postTransactionsTransactionIdHandler = defineHandler({
  param: { '~standard': type({ transactionId: 'string' })['~standard'] },
  query: { '~standard': type({ 'customData?': 'string' })['~standard'] },
})

export const deleteTransactionsTransactionIdHandler = defineHandler({
  param: { '~standard': type({ transactionId: 'string' })['~standard'] },
})

export const getUserAccountsHandler = defineHandler({
  query: {
    '~standard': type({
      'query?': 'string',
      'sort?': 'string',
      'pageNumber?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getUserAccountsUserAccountIdHandler = defineHandler({
  param: { '~standard': type({ userAccountId: 'string' })['~standard'] },
})

export const postUserAccountsUserAccountIdHandler = defineHandler({
  param: { '~standard': type({ userAccountId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      userId: 'string',
      'email?': 'string',
      'name?': 'string',
      'customData?': 'string',
    })['~standard'],
  },
})

export const deleteUserAccountsUserAccountIdHandler = defineHandler({
  param: { '~standard': type({ userAccountId: 'string' })['~standard'] },
})

export const patchUserAccountsUserAccountIdHandler = defineHandler({
  param: { '~standard': type({ userAccountId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      userId: 'string',
      'email?': 'string',
      'name?': 'string',
      'customData?': 'string',
    })['~standard'],
  },
})

export const getUsersHandler = defineHandler({
  query: {
    '~standard': type({
      'query?': 'string',
      'sort?': 'string',
      'pageNumber?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getUsersUserIdHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
})

export const postUsersUserIdHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'type?': 'string',
      'email?': 'string',
      'username?': 'string',
      'name?': 'string',
      'customData?': 'string',
    })['~standard'],
  },
})

export const deleteUsersUserIdHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
})

export const patchUsersUserIdHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'type?': 'string',
      'email?': 'string',
      'username?': 'string',
      'name?': 'string',
      'customData?': 'string',
    })['~standard'],
  },
})
