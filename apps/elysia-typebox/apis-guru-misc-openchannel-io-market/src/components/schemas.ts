import { t } from 'elysia'

export const AccessSchema = t.Object(
  {
    access: t.Array(t.String(), { description: 'The approved access restrictions for this app' }),
    appId: t.String({ description: 'The id of the app that owns this access key' }),
    date: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The time (in milliseconds) of when the user agreed to the access request',
    }),
    ip: t.String({ description: 'The ip address of the user agreeing to the access request' }),
    isValid: t.Boolean({
      description: 'True if this access is up to date with the current version of the app',
    }),
    userId: t.String({ description: 'The id for this user' }),
  },
  { description: '' },
)

export const AccountSchema = t.Object(
  {
    accountName: t.String({ description: 'The name of the Stripe account' }),
    country: t.String({ description: 'The country for this Stripe account' }),
    defaultCurrency: t.String({ description: 'The default currency for this Stripe account' }),
    stripeId: t.String({ description: 'The id of the Stripe account' }),
  },
  { description: 'The connected Stripe account for a developer' },
)

export const AccountsSchema = t.Object(
  {
    accounts: t.Array(AccountSchema, { description: 'An array of connected Stripe accounts' }),
    developerId: t.String({ description: 'The id of the developer' }),
  },
  { description: "A developer's connected Stripe accounts" },
)

export const RestrictionsSchema = t.Object(
  {
    own: t.Optional(
      t.Object(
        {},
        {
          description:
            "A custom object containing fields paired with an array value of restrictions. Restricts the users that may own this app. Example: {'country':['Canada','Mexico']}",
        },
      ),
    ),
    view: t.Optional(
      t.Object(
        {},
        {
          description:
            "A custom object containing fields paired with an array value of restrictions. Restricts the users that may view this app. Example: {'country':['Canada','Mexico']}",
        },
      ),
    ),
  },
  { description: 'Resticts users from accessing this app' },
)

export const ModelSchema = t.Object(
  {
    billingPeriod: t.Optional(
      t.UnionEnum(['daily', 'weekly', 'monthly', 'annually'], {
        description:
          'The billingPeriod along with the billingPeriodUnit make up the time between billing cycles',
        default: undefined,
      }),
    ),
    billingPeriodUnit: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The billingPeriod along with the billingPeriodUnit make up the time between billing cycles',
      }),
    ),
    commission: t.Integer({
      maximum: 9007199254740991,
      description:
        "The marketplace commission applied to this app's model multiplied by 100 to include two digits for fractions of a percent",
    }),
    currency: t.String({ description: 'The ISO 4217 currency code for this price' }),
    customData: t.Optional(
      t.Object(
        {},
        { description: 'A custom JSON object that you can create and attach to this record' },
      ),
    ),
    feePayer: t.UnionEnum(['developer', 'marketplace'], {
      description: 'The payee that will be paying for any payment processing fees',
      default: undefined,
    }),
    license: t.Literal('single', {
      description:
        'The license model type. Single allows a purchase to a single user or organization',
    }),
    modelId: t.Optional(t.String({ description: 'The id that uniquely identifies this model' })),
    price: t.Integer({ maximum: 9007199254740991, description: 'The price of this app in cents' }),
    subtype: t.Optional(
      t.UnionEnum(['usage', 'seat'], {
        description: 'The pricing model subtype',
        default: undefined,
      }),
    ),
    trial: t.Integer({
      maximum: 9007199254740991,
      description: 'The maximum number of free trial days available',
    }),
    type: t.UnionEnum(['free', 'single', 'recurring'], {
      description:
        'The pricing model type. Free has no cost, single has a one time purchase cost and recurring requires a monthly subscription',
      default: undefined,
    }),
  },
  { description: 'The model that describes the cost and pricing for apps' },
)

export const OwnershipSchema = t.Object(
  {
    appId: t.String({ description: 'The id of the app that is owned' }),
    customData: t.Optional(
      t.Object(
        {},
        { description: 'A custom JSON object that you can create and attach to this record' },
      ),
    ),
    date: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The date (in millis) of when this app was owned',
    }),
    developerId: t.String({ description: 'The id of the developer for this app' }),
    expires: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The date (in millis) of when this app ownership expires',
      }),
    ),
    model: ModelSchema,
    ownershipId: t.String({ description: 'The id of this ownership' }),
    ownershipStatus: t.UnionEnum(['pending', 'active', 'uninstalled', 'cancelled'], {
      description: 'The current ownership status for this app',
      default: undefined,
    }),
    ownershipType: t.UnionEnum(['full', 'subscription', 'trial'], {
      description: 'The current ownership type for this app',
      default: undefined,
    }),
    uninstallDate: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The date (in millis) of when this app was uninstalled',
      }),
    ),
    userId: t.String({ description: 'The id of the user that owns this app' }),
  },
  { description: '' },
)

export const ProfanitySchema = t.Object(
  {
    end: t.Integer({
      maximum: 9007199254740991,
      description: 'The ending location of the profanity',
    }),
    start: t.Integer({
      maximum: 9007199254740991,
      description: 'The starting location of the profanity',
    }),
    word: t.String({ description: 'The profane word' }),
  },
  { description: 'Profanity found in this review' },
)

export const StatusSchema = t.Object(
  {
    profanity: t.Array(ProfanitySchema, {
      description: 'A list of profanity found in this review',
    }),
    reason: t.UnionEnum(['profanity', 'spam'], {
      description: 'Text describing the reason for the current status',
      default: undefined,
    }),
    value: t.UnionEnum(['pending', 'spam', 'flagged', 'approved'], {
      description: 'The current status value',
      default: undefined,
    }),
  },
  { description: 'The current status of this review' },
)

export const AppSchema = t.Object(
  {
    access: t.Optional(
      t.Array(t.String(), { description: 'A custom defined list of access requirements' }),
    ),
    allow: RestrictionsSchema,
    appId: t.String({ description: 'The id of this app' }),
    attributes: t.Object({}, { description: 'A custom defined list of app attributes' }),
    created: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The date (in millis) that this app was created',
    }),
    customData: t.Object(
      {},
      { description: 'A custom JSON object that you can create and attach to this record' },
    ),
    developerId: t.String({ description: 'The id of the developer that owns this app' }),
    isLive: t.Boolean({ description: 'True if this is the live version of the app' }),
    lastUpdated: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The date (in millis) that this app was last modified',
    }),
    model: t.Array(ModelSchema, {
      description: 'The models that describes the cost and pricing for this app',
    }),
    name: t.String({ description: 'The name of this app' }),
    ownership: t.Optional(OwnershipSchema),
    randomize: t.Integer({
      maximum: 9007199254740991,
      description:
        'A random number that changes hourly and is used for achieving a random sort order when displaying apps',
    }),
    rating: t.Integer({
      minimum: 0,
      maximum: 500,
      description:
        'The average review rating for this app. Reviews are rated from 100 (one star) to 500 (five star)',
    }),
    restrict: RestrictionsSchema,
    reviewCount: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The number of approved reviews for this app.',
      }),
    ),
    safeName: t.Array(t.String(), {
      description:
        'URL safe aliases that can be used to identify this app even after name changes. The current alias is always at position 0.',
    }),
    statistics: t.Optional(
      t.Object(
        {},
        {
          description:
            'A field containing summary stats about the app and is specially designed to allow apps to be sorted by popularity',
        },
      ),
    ),
    status: StatusSchema,
    submittedDate: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The date (in millis) that this app was submitted for approval',
      }),
    ),
    type: t.Optional(t.String({ description: 'The type for this app' })),
    version: t.Integer({
      maximum: 9007199254740991,
      description: 'The version number for this app',
    }),
  },
  { description: 'An app' },
)

export const AppPagesSchema = t.Object(
  {
    count: t.Integer({ maximum: 9007199254740991, description: 'The total number of results' }),
    list: t.Array(AppSchema, { description: 'An array of apps for the current page' }),
    pageNumber: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The current page number for this result set',
      }),
    ),
    pages: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The total number of pages available for this result set',
      }),
    ),
  },
  { description: 'Pages of app results' },
)

export const DataTotalSchema = t.Object(
  {
    $field: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The totals for the field' }),
    ),
  },
  { description: 'The totals for the field' },
)

export const AppTotalSchema = t.Object(
  { $appId: DataTotalSchema },
  { description: 'The totals for the app' },
)

export const ParentSchema = t.Object(
  { status: t.Optional(StatusSchema) },
  { description: 'Details of the live version of this app' },
)

export const AppVersionSchema = t.Object(
  {
    access: t.Optional(
      t.Array(t.String(), { description: 'A custom defined list of access requirements' }),
    ),
    allow: RestrictionsSchema,
    appId: t.String({ description: 'The id of this app' }),
    attributes: t.Optional(
      t.Object({}, { description: 'A custom defined list of app attributes' }),
    ),
    created: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The date (in millis) that this app was created',
    }),
    customData: t.Object(
      {},
      { description: 'A custom JSON object that you can create and attach to this record' },
    ),
    developerId: t.String({ description: 'The id of the developer that owns this app' }),
    isLatestVersion: t.Boolean({ description: 'True if this is the latest version of this app' }),
    isLive: t.Boolean({ description: 'True if this is the live version of the app' }),
    lastUpdated: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The date (in millis) that this app was last modified',
    }),
    model: t.Array(ModelSchema, {
      description: 'The models that describes the cost and pricing for this app',
    }),
    name: t.String({ description: 'The name of this app' }),
    parent: ParentSchema,
    rating: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 500,
        description:
          'The average review rating for this app. Reviews are rated from 100 (one star) to 500 (five star)',
      }),
    ),
    restrict: RestrictionsSchema,
    reviewCount: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The number of approved reviews for this app.',
      }),
    ),
    safeName: t.Array(t.String(), {
      description:
        'URL safe aliases that can be used to identify this app even after name changes. The current alias is always at position 0.',
    }),
    status: StatusSchema,
    type: t.Optional(t.String({ description: 'The type for this app' })),
    version: t.Integer({
      maximum: 9007199254740991,
      description: 'The version number for this app',
    }),
  },
  { description: 'An AppVersion' },
)

export const AppEntrySchema = t.Object(
  {
    appId: t.String({ description: 'The id of the app involved in this action' }),
    date: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The date (in millis) of when this action was performed',
    }),
  },
  { description: '' },
)

export const AttributesSchema = t.Object(
  {
    name: t.String({ description: 'The name of this attribute' }),
    type: t.UnionEnum(['text', 'select', 'multi'], {
      description: 'The type of this attribute',
      default: undefined,
    }),
    values: t.Optional(
      t.String({ description: 'A comma seperated list of values allowed for this attribute' }),
    ),
  },
  { description: 'An app attribute' },
)

export const CardSchema = t.Object(
  {
    address_city: t.Optional(t.String({ description: "The card holder's city" })),
    address_country: t.Optional(t.String({ description: "The card holder's country" })),
    address_line1: t.Optional(t.String({ description: "The card holder's street address" })),
    address_line2: t.Optional(t.String({ description: "The card holder's street address" })),
    address_state: t.Optional(t.String({ description: "The card holder's city state/province" })),
    address_zip: t.Optional(t.String({ description: "The card holder's zip/postal code" })),
    brand: t.String({ description: 'The brand of the credit card. Example: Visa' }),
    cardId: t.String({ description: 'The id for this credit card' }),
    exp_month: t.Integer({
      maximum: 9007199254740991,
      description: 'The two digit expiration month',
    }),
    exp_year: t.Integer({
      maximum: 9007199254740991,
      description: 'The four digit expiration year',
    }),
    isDefault: t.Boolean({ description: 'True if this is the default credit card' }),
    last4: t.String({ description: 'The last 4 digits of the credit card number' }),
    name: t.String({ description: "The card holder's full name" }),
  },
  { description: '' },
)

export const CardsSchema = t.Object(
  {
    cards: t.Array(CardSchema, { description: 'An array of credit cards added by this user' }),
    userId: t.String({ description: 'The id of this user' }),
  },
  { description: "A User's credit card details" },
)

export const CategorySchema = t.Object(
  {
    description: t.String({ description: 'The description of this category' }),
    name: t.String({ description: 'The name of this category' }),
  },
  { description: 'The category supported by this category group' },
)

export const CategoryGroupsSchema = t.Object(
  {
    categories: t.Array(CategorySchema, {
      description: 'The categories supported by this category group',
    }),
    name: t.String({ description: 'The name of this category group' }),
  },
  { description: 'The category groups supported by this marketplace' },
)

export const DeveloperSchema = t.Object(
  {
    created: t.Integer({
      maximum: 9007199254740991,
      description: 'The time (in millis) of when this developer was created',
    }),
    customData: t.Optional(
      t.Object(
        {},
        { description: 'A custom JSON object that you can create and attach to this record' },
      ),
    ),
    developerId: t.String({ description: 'The id of this developer' }),
    email: t.Optional(t.String({ description: "The developer's email" })),
    name: t.Optional(t.String({ description: "The developer's name" })),
    type: t.Optional(t.String({ description: 'The type for this developer' })),
  },
  { description: 'A Developer' },
)

export const DeveloperAccountSchema = t.Object(
  {
    customData: t.Optional(
      t.Object(
        {},
        { description: 'A custom JSON object that you can create and attach to this record' },
      ),
    ),
    developerAccountId: t.String({ description: 'The id of this developer account' }),
    developerId: t.String({ description: 'The id of the developer that this account belongs to' }),
    email: t.Optional(t.String({ description: 'The contact email address' })),
    name: t.Optional(t.String({ description: 'The name for the account' })),
  },
  { description: 'A Developer Account' },
)

export const DeveloperAccountPagesSchema = t.Object(
  {
    count: t.Integer({ maximum: 9007199254740991, description: 'The total number of results' }),
    list: t.Array(DeveloperAccountSchema, {
      description: 'An array of developerAccounts for the current page',
    }),
    pageNumber: t.Integer({
      maximum: 9007199254740991,
      description: 'The current page number for this result set',
    }),
    pages: t.Integer({
      maximum: 9007199254740991,
      description: 'The total number of pages available for this result set',
    }),
  },
  { description: 'Pages of developerAccount results' },
)

export const DeveloperPagesSchema = t.Object(
  {
    count: t.Integer({ maximum: 9007199254740991, description: 'The total number of results' }),
    list: t.Array(DeveloperSchema, { description: 'An array of developers for the current page' }),
    pageNumber: t.Integer({
      maximum: 9007199254740991,
      description: 'The current page number for this result set',
    }),
    pages: t.Integer({
      maximum: 9007199254740991,
      description: 'The total number of pages available for this result set',
    }),
  },
  { description: 'Pages of developer results' },
)

export const DeveloperTokenSchema = t.Object(
  {
    developerId: t.String({
      description: 'The id of the developer connecting their Stripe account',
    }),
    expires: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The time (in milliseconds) when this URL expires',
    }),
    targetUrl: t.String({
      description: 'The URL that this developer can use to connect their Stripe account',
    }),
  },
  { description: '' },
)

export const UserSchema = t.Object(
  {
    created: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The date (in millis) of when this user was created',
    }),
    customData: t.Object(
      {},
      { description: 'A custom JSON object that you can create and attach to this record' },
    ),
    email: t.Optional(t.String({ description: "The user's email" })),
    name: t.Optional(t.String({ description: "The user's name" })),
    type: t.Optional(t.String({ description: 'The type for this user' })),
    userId: t.String({ description: 'The id of this user' }),
  },
  { description: 'A User' },
)

export const UserAccountSchema = t.Object(
  {
    customData: t.Optional(
      t.Object(
        {},
        { description: 'A custom JSON object that you can create and attach to this record' },
      ),
    ),
    email: t.Optional(t.String({ description: 'The contact email address' })),
    name: t.Optional(t.String({ description: 'The name for the account' })),
    userAccountId: t.String({ description: 'The id of this user account' }),
    userId: t.String({ description: 'The id of this user that this account belongs to' }),
  },
  { description: 'A User Account' },
)

export const ReviewSchema = t.Object(
  {
    appId: t.String({ description: 'The Id of the App that owns this review' }),
    customData: t.String({
      description: 'A custom JSON object that you can create and attach to this record',
    }),
    description: t.String({ description: "The review's description. Limited to 2000 characters." }),
    headline: t.String({ description: "The review's headline. Limited to 50 characters." }),
    rating: t.Integer({
      maximum: 9007199254740991,
      description:
        'The rating given within this review. The rating is represented as an integer between 100 and 500 (1 - 5 stars)',
    }),
    reportDate: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The date (in millis) this Review was posted',
    }),
    reviewId: t.String({ description: 'The id for this review.' }),
    status: StatusSchema,
    type: t.Optional(t.String({ description: 'The type for this review' })),
    user: t.Optional(UserSchema),
    userAccount: t.Optional(UserAccountSchema),
    userAccountId: t.Optional(
      t.String({ description: 'The id of the user account that posted this review' }),
    ),
    userId: t.String({ description: 'The id of the User that posted this review' }),
  },
  { description: 'A Review' },
)

export const TransactionSchema = t.Object(
  {
    amount: t.Integer({ maximum: 9007199254740991, description: 'The total amount paid in cents' }),
    appId: t.String({ description: 'The id of the app involved with this transaction' }),
    customData: t.Optional(
      t.Object(
        {},
        { description: 'A custom JSON object that you can create and attach to this record' },
      ),
    ),
    date: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The date (in millis) of when this transaction occurred',
    }),
    developerAmount: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The total amount paid to the developer in cents',
      }),
    ),
    developerId: t.String({
      description: 'The id of the developer involved with this transaction',
    }),
    feeAmount: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The total amount paid to payment processing fees in cents',
      }),
    ),
    marketplaceAmount: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The total amount paid to the marketplace owner in cents',
      }),
    ),
    ownershipId: t.String({
      description: 'The id for the ownership associated with this transaction',
    }),
    transactionId: t.String({ description: 'The id for this transaction' }),
    type: t.UnionEnum(['payment', 'refund'], {
      description: 'The type for this transaction',
      default: undefined,
    }),
    userId: t.String({ description: 'The id of the user making the transaction' }),
  },
  { description: 'A transaction for an app initiated by a user' },
)

export const EventSchema = t.Object(
  {
    app: t.Optional(AppSchema),
    createdDate: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The date (in millis) of when this event occurred',
    }),
    description: t.Optional(t.String({ description: 'A description of the event' })),
    developer: t.Optional(DeveloperSchema),
    eventId: t.String({ description: 'The id of the event' }),
    eventType: t.UnionEnum(
      [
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
      ],
      { description: 'The current event type', default: undefined },
    ),
    marketplaceId: t.String({ description: 'The id of the marketplace that owns this event' }),
    ownership: t.Optional(OwnershipSchema),
    review: t.Optional(ReviewSchema),
    transaction: t.Optional(TransactionSchema),
    user: t.Optional(UserSchema),
  },
  { description: '' },
)

export const HashSchema = t.Object(
  {
    MD5: t.Optional(t.String({ description: 'The MD5 hash for this uploaded file.' })),
    'SHA-1': t.Optional(t.String({ description: 'The SHA-1 hash for this uploaded file.' })),
    'SHA-256': t.Optional(t.String({ description: 'The SHA-256 hash for this uploaded file.' })),
  },
  { description: 'The hashes requested for the file.' },
)

export const FoundVirusSchema = t.Object(
  {
    fileName: t.Optional(t.String({ description: 'The name of the file' })),
    virusName: t.Optional(t.String({ description: 'The name of the virus' })),
  },
  { description: 'The virus found within this file' },
)

export const VirusScanSchema = t.Object(
  {
    finished: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: "The date (in milliseconds) when this file finished it's scan",
      }),
    ),
    foundViruses: t.Optional(
      t.Array(FoundVirusSchema, { description: 'The list of viruses found in this file' }),
    ),
    started: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: "The date (in milliseconds) when this file started it's scan",
      }),
    ),
    status: t.String({
      description: 'The status of this scan. Can be NOT_SCANNED, CLEAN or DIRTY',
    }),
  },
  { description: 'The virus scan results for this file' },
)

export const FileSchema = t.Object(
  {
    contentType: t.Optional(t.String({ description: 'The internet media type of the file' })),
    fileId: t.String({ description: 'The id of the uploaded file' }),
    fileUrl: t.Optional(t.String({ description: 'The path where the file can be located.' })),
    hash: t.Optional(HashSchema),
    mimeCheck: t.Optional(
      t.UnionEnum(['PASSED', 'FAILED'], {
        description:
          "The mime type validation check to see if the extension of this file matches it's content. Can be PASSED or FAILED",
        default: undefined,
      }),
    ),
    name: t.String({ description: 'The name of the uploaded file' }),
    size: t.Integer({
      maximum: 9007199254740991,
      description: 'The number of bytes in the uploaded file',
    }),
    uploadDate: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The time in milliseconds when the file was uploaded',
    }),
    virusScan: t.Optional(VirusScanSchema),
  },
  { description: 'The file ids of the uploaded file' },
)

export const FileDownloadSchema = t.Object(
  { url: t.String({ description: 'The signed URL for downloading a private file' }) },
  { description: 'The signed URL for downloading a private file' },
)

export const FilePagesSchema = t.Object(
  {
    count: t.Integer({ maximum: 9007199254740991, description: 'The total number of results' }),
    list: t.Array(FileSchema, { description: 'An array of users for the current page' }),
    pageNumber: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The current page number for this result set',
      }),
    ),
    pages: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The total number of pages available for this result set',
      }),
    ),
  },
  { description: 'Pages of file results' },
)

export const MarketSchema = t.Object(
  {
    attributes: t.Array(AttributesSchema, {
      description: 'The different app attributes supported by this marketplace',
    }),
    categoryGroups: t.Optional(
      t.Array(CategoryGroupsSchema, {
        description: 'The category groups supported by this marketplace',
      }),
    ),
    marketplaceId: t.String({ description: 'The id of this marketplace' }),
    previewAppUrl: t.String({
      description: 'The URL template for previewing apps on this marketplace',
    }),
    viewAppUrl: t.String({ description: 'The URL template for viewing apps on this marketplace' }),
  },
  { description: 'A marketplace' },
)

export const MarketPagesSchema = t.Object(
  {
    count: t.Integer({ maximum: 9007199254740991, description: 'The total number of results' }),
    list: t.Array(MarketSchema, { description: 'An array of markets for the current page' }),
    pageNumber: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The current page number for this result set',
      }),
    ),
    pages: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The total number of pages available for this result set',
      }),
    ),
  },
  { description: 'Pages of marketplace results' },
)

export const OwnershipPagesSchema = t.Object(
  {
    count: t.Integer({ maximum: 9007199254740991, description: 'The total number of results' }),
    list: t.Array(OwnershipSchema, {
      description: 'An array of ownership records for the current page',
    }),
    pageNumber: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The current page number for this result set',
      }),
    ),
    pages: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The total number of pages available for this result set',
      }),
    ),
  },
  { description: 'Pages of ownership results' },
)

export const RevenueSchema = t.Object(
  {
    developer: t.Integer({
      maximum: 9007199254740991,
      description: 'The total revenue generated for the developer by this app in cents',
    }),
    total: t.Integer({
      maximum: 9007199254740991,
      description: 'The total revenue generated by this app in cents',
    }),
  },
  { description: 'The revenue generated by this app' },
)

export const ReviewPagesSchema = t.Object(
  {
    count: t.Integer({ maximum: 9007199254740991, description: 'The total number of results' }),
    list: t.Array(ReviewSchema, { description: 'An array of reviews for the current page' }),
    pageNumber: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The current page number for this result set',
      }),
    ),
    pages: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The total number of pages available for this result set',
      }),
    ),
  },
  { description: 'Pages of review results' },
)

export const ReviewEntrySchema = t.Object(
  {
    date: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The date (in millis) of when this action was performed',
    }),
    reviewId: t.String({ description: 'The id of the review involved in this action' }),
  },
  { description: '' },
)

export const SearchPagesSchema = t.Object(
  {
    count: t.Integer({ maximum: 9007199254740991, description: 'The total number of results' }),
    list: t.Array(AppSchema, { description: 'An array of results for the current page' }),
    pageNumber: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The current page number for this result set',
      }),
    ),
    pages: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The total number of pages available for this result set',
      }),
    ),
  },
  { description: 'Pages of search results' },
)

export const StatSchema = t.Object(
  {
    value: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The statistic value',
    }),
  },
  { description: 'The statistic value' },
)

export const TotalSchema = t.Object(
  {
    apps: AppTotalSchema,
    end: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The end date for this total (in millis)',
      }),
    ),
    start: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The start date for this total (in millis)',
      }),
    ),
    totals: DataTotalSchema,
  },
  { description: 'The total number of events for a particular field' },
)

export const TransactionPagesSchema = t.Object(
  {
    count: t.Integer({ maximum: 9007199254740991, description: 'The total number of results' }),
    list: t.Array(TransactionSchema, { description: 'An array of paymnets for the current page' }),
    pageNumber: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The current page number for this result set',
      }),
    ),
    pages: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The total number of pages available for this result set',
      }),
    ),
  },
  { description: 'Pages of transaction results' },
)

export const UserAccountPagesSchema = t.Object(
  {
    count: t.Integer({ maximum: 9007199254740991, description: 'The total number of results' }),
    list: t.Array(UserAccountSchema, {
      description: 'An array of userAccounts for the current page',
    }),
    pageNumber: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The current page number for this result set',
      }),
    ),
    pages: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The total number of pages available for this result set',
      }),
    ),
  },
  { description: 'Pages of userAccount results' },
)

export const UserPagesSchema = t.Object(
  {
    count: t.Integer({ maximum: 9007199254740991, description: 'The total number of results' }),
    list: t.Array(UserSchema, { description: 'An array of users for the current page' }),
    pageNumber: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The current page number for this result set',
      }),
    ),
    pages: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The total number of pages available for this result set',
      }),
    ),
  },
  { description: 'Pages of user results' },
)

export const VersionPagesSchema = t.Object(
  {
    count: t.Integer({ maximum: 9007199254740991, description: 'The total number of results' }),
    list: t.Array(AppVersionSchema, { description: 'An array of apps for the current page' }),
    pageNumber: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The current page number for this result set',
      }),
    ),
    pages: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The total number of pages available for this result set',
      }),
    ),
  },
  { description: 'Pages of AppVersion results' },
)
