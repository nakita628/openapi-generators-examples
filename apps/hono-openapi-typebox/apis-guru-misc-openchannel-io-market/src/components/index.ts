import { Type, type Static } from 'typebox'

export const AccessSchema = Type.Object(
  {
    access: Type.Array(Type.String(), {
      description: 'The approved access restrictions for this app',
    }),
    appId: Type.String({ description: 'The id of the app that owns this access key' }),
    date: Type.Integer({
      description: 'The time (in milliseconds) of when the user agreed to the access request',
    }),
    ip: Type.String({ description: 'The ip address of the user agreeing to the access request' }),
    isValid: Type.Boolean({
      description: 'True if this access is up to date with the current version of the app',
    }),
    userId: Type.String({ description: 'The id for this user' }),
  },
  { ref: 'Access', description: '' },
)

export type Access = Static<typeof AccessSchema>

export const AccountSchema = Type.Object(
  {
    accountName: Type.String({ description: 'The name of the Stripe account' }),
    country: Type.String({ description: 'The country for this Stripe account' }),
    defaultCurrency: Type.String({ description: 'The default currency for this Stripe account' }),
    stripeId: Type.String({ description: 'The id of the Stripe account' }),
  },
  { ref: 'Account', description: 'The connected Stripe account for a developer' },
)

export type Account = Static<typeof AccountSchema>

export const AccountsSchema = Type.Object(
  {
    accounts: Type.Array(AccountSchema, { description: 'An array of connected Stripe accounts' }),
    developerId: Type.String({ description: 'The id of the developer' }),
  },
  { ref: 'Accounts', description: "A developer's connected Stripe accounts" },
)

export type Accounts = Static<typeof AccountsSchema>

export const RestrictionsSchema = Type.Object(
  {
    own: Type.Optional(
      Type.Object(
        {},
        {
          description:
            "A custom object containing fields paired with an array value of restrictions. Restricts the users that may own this app. Example: {'country':['Canada','Mexico']}",
        },
      ),
    ),
    view: Type.Optional(
      Type.Object(
        {},
        {
          description:
            "A custom object containing fields paired with an array value of restrictions. Restricts the users that may view this app. Example: {'country':['Canada','Mexico']}",
        },
      ),
    ),
  },
  { ref: 'Restrictions', description: 'Resticts users from accessing this app' },
)

export type Restrictions = Static<typeof RestrictionsSchema>

export const ModelSchema = Type.Object(
  {
    billingPeriod: Type.Optional(
      Type.Union(
        [
          Type.Literal('daily'),
          Type.Literal('weekly'),
          Type.Literal('monthly'),
          Type.Literal('annually'),
        ],
        {
          description:
            'The billingPeriod along with the billingPeriodUnit make up the time between billing cycles',
        },
      ),
    ),
    billingPeriodUnit: Type.Optional(
      Type.Integer({
        description:
          'The billingPeriod along with the billingPeriodUnit make up the time between billing cycles',
      }),
    ),
    commission: Type.Integer({
      description:
        "The marketplace commission applied to this app's model multiplied by 100 to include two digits for fractions of a percent",
    }),
    currency: Type.String({ description: 'The ISO 4217 currency code for this price' }),
    customData: Type.Optional(
      Type.Object(
        {},
        { description: 'A custom JSON object that you can create and attach to this record' },
      ),
    ),
    feePayer: Type.Union([Type.Literal('developer'), Type.Literal('marketplace')], {
      description: 'The payee that will be paying for any payment processing fees',
    }),
    license: Type.Literal('single', {
      description:
        'The license model type. Single allows a purchase to a single user or organization',
    }),
    modelId: Type.Optional(
      Type.String({ description: 'The id that uniquely identifies this model' }),
    ),
    price: Type.Integer({ description: 'The price of this app in cents' }),
    subtype: Type.Optional(
      Type.Union([Type.Literal('usage'), Type.Literal('seat')], {
        description: 'The pricing model subtype',
      }),
    ),
    trial: Type.Integer({ description: 'The maximum number of free trial days available' }),
    type: Type.Union([Type.Literal('free'), Type.Literal('single'), Type.Literal('recurring')], {
      description:
        'The pricing model type. Free has no cost, single has a one time purchase cost and recurring requires a monthly subscription',
    }),
  },
  { ref: 'Model', description: 'The model that describes the cost and pricing for apps' },
)

export type Model = Static<typeof ModelSchema>

export const OwnershipSchema = Type.Object(
  {
    appId: Type.String({ description: 'The id of the app that is owned' }),
    customData: Type.Optional(
      Type.Object(
        {},
        { description: 'A custom JSON object that you can create and attach to this record' },
      ),
    ),
    date: Type.Integer({ description: 'The date (in millis) of when this app was owned' }),
    developerId: Type.String({ description: 'The id of the developer for this app' }),
    expires: Type.Optional(
      Type.Integer({ description: 'The date (in millis) of when this app ownership expires' }),
    ),
    model: ModelSchema,
    ownershipId: Type.String({ description: 'The id of this ownership' }),
    ownershipStatus: Type.Union(
      [
        Type.Literal('pending'),
        Type.Literal('active'),
        Type.Literal('uninstalled'),
        Type.Literal('cancelled'),
      ],
      { description: 'The current ownership status for this app' },
    ),
    ownershipType: Type.Union(
      [Type.Literal('full'), Type.Literal('subscription'), Type.Literal('trial')],
      { description: 'The current ownership type for this app' },
    ),
    uninstallDate: Type.Optional(
      Type.Integer({ description: 'The date (in millis) of when this app was uninstalled' }),
    ),
    userId: Type.String({ description: 'The id of the user that owns this app' }),
  },
  { ref: 'Ownership', description: '' },
)

export type Ownership = Static<typeof OwnershipSchema>

export const ProfanitySchema = Type.Object(
  {
    end: Type.Integer({ description: 'The ending location of the profanity' }),
    start: Type.Integer({ description: 'The starting location of the profanity' }),
    word: Type.String({ description: 'The profane word' }),
  },
  { ref: 'Profanity', description: 'Profanity found in this review' },
)

export type Profanity = Static<typeof ProfanitySchema>

export const StatusSchema = Type.Object(
  {
    profanity: Type.Array(ProfanitySchema, {
      description: 'A list of profanity found in this review',
    }),
    reason: Type.Union([Type.Literal('profanity'), Type.Literal('spam')], {
      description: 'Text describing the reason for the current status',
    }),
    value: Type.Union(
      [
        Type.Literal('pending'),
        Type.Literal('spam'),
        Type.Literal('flagged'),
        Type.Literal('approved'),
      ],
      { description: 'The current status value' },
    ),
  },
  { ref: 'Status', description: 'The current status of this review' },
)

export type Status = Static<typeof StatusSchema>

export const AppSchema = Type.Object(
  {
    access: Type.Optional(
      Type.Array(Type.String(), { description: 'A custom defined list of access requirements' }),
    ),
    allow: RestrictionsSchema,
    appId: Type.String({ description: 'The id of this app' }),
    attributes: Type.Object({}, { description: 'A custom defined list of app attributes' }),
    created: Type.Integer({ description: 'The date (in millis) that this app was created' }),
    customData: Type.Object(
      {},
      { description: 'A custom JSON object that you can create and attach to this record' },
    ),
    developerId: Type.String({ description: 'The id of the developer that owns this app' }),
    isLive: Type.Boolean({ description: 'True if this is the live version of the app' }),
    lastUpdated: Type.Integer({
      description: 'The date (in millis) that this app was last modified',
    }),
    model: Type.Array(ModelSchema, {
      description: 'The models that describes the cost and pricing for this app',
    }),
    name: Type.String({ description: 'The name of this app' }),
    ownership: Type.Optional(OwnershipSchema),
    randomize: Type.Integer({
      description:
        'A random number that changes hourly and is used for achieving a random sort order when displaying apps',
    }),
    rating: Type.Integer({
      minimum: 0,
      maximum: 500,
      description:
        'The average review rating for this app. Reviews are rated from 100 (one star) to 500 (five star)',
    }),
    restrict: RestrictionsSchema,
    reviewCount: Type.Optional(
      Type.Integer({ description: 'The number of approved reviews for this app.' }),
    ),
    safeName: Type.Array(Type.String(), {
      description:
        'URL safe aliases that can be used to identify this app even after name changes. The current alias is always at position 0.',
    }),
    statistics: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'A field containing summary stats about the app and is specially designed to allow apps to be sorted by popularity',
        },
      ),
    ),
    status: StatusSchema,
    submittedDate: Type.Optional(
      Type.Integer({
        description: 'The date (in millis) that this app was submitted for approval',
      }),
    ),
    type: Type.Optional(Type.String({ description: 'The type for this app' })),
    version: Type.Integer({ description: 'The version number for this app' }),
  },
  { ref: 'App', description: 'An app' },
)

export type App = Static<typeof AppSchema>

export const AppPagesSchema = Type.Object(
  {
    count: Type.Integer({ description: 'The total number of results' }),
    list: Type.Array(AppSchema, { description: 'An array of apps for the current page' }),
    pageNumber: Type.Optional(
      Type.Integer({ description: 'The current page number for this result set' }),
    ),
    pages: Type.Optional(
      Type.Integer({ description: 'The total number of pages available for this result set' }),
    ),
  },
  { ref: 'AppPages', description: 'Pages of app results' },
)

export type AppPages = Static<typeof AppPagesSchema>

export const DataTotalSchema = Type.Object(
  {
    $field: Type.Optional(Type.Integer({ description: 'The totals for the field' })),
    $appId: Type.Unknown(),
  },
  { ref: 'DataTotal', description: 'The totals for the field' },
)

export type DataTotal = Static<typeof DataTotalSchema>

export const AppTotalSchema = Type.Object(
  { $appId: DataTotalSchema },
  { ref: 'AppTotal', description: 'The totals for the app' },
)

export type AppTotal = Static<typeof AppTotalSchema>

export const ParentSchema = Type.Object(
  { status: Type.Optional(StatusSchema) },
  { ref: 'Parent', description: 'Details of the live version of this app' },
)

export type Parent = Static<typeof ParentSchema>

export const AppVersionSchema = Type.Object(
  {
    access: Type.Optional(
      Type.Array(Type.String(), { description: 'A custom defined list of access requirements' }),
    ),
    allow: RestrictionsSchema,
    appId: Type.String({ description: 'The id of this app' }),
    attributes: Type.Optional(
      Type.Object({}, { description: 'A custom defined list of app attributes' }),
    ),
    created: Type.Integer({ description: 'The date (in millis) that this app was created' }),
    customData: Type.Object(
      {},
      { description: 'A custom JSON object that you can create and attach to this record' },
    ),
    developerId: Type.String({ description: 'The id of the developer that owns this app' }),
    isLatestVersion: Type.Boolean({
      description: 'True if this is the latest version of this app',
    }),
    isLive: Type.Boolean({ description: 'True if this is the live version of the app' }),
    lastUpdated: Type.Integer({
      description: 'The date (in millis) that this app was last modified',
    }),
    model: Type.Array(ModelSchema, {
      description: 'The models that describes the cost and pricing for this app',
    }),
    name: Type.String({ description: 'The name of this app' }),
    parent: ParentSchema,
    rating: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 500,
        description:
          'The average review rating for this app. Reviews are rated from 100 (one star) to 500 (five star)',
      }),
    ),
    restrict: RestrictionsSchema,
    reviewCount: Type.Optional(
      Type.Integer({ description: 'The number of approved reviews for this app.' }),
    ),
    safeName: Type.Array(Type.String(), {
      description:
        'URL safe aliases that can be used to identify this app even after name changes. The current alias is always at position 0.',
    }),
    status: StatusSchema,
    type: Type.Optional(Type.String({ description: 'The type for this app' })),
    version: Type.Integer({ description: 'The version number for this app' }),
  },
  { ref: 'AppVersion', description: 'An AppVersion' },
)

export type AppVersion = Static<typeof AppVersionSchema>

export const AppEntrySchema = Type.Object(
  {
    appId: Type.String({ description: 'The id of the app involved in this action' }),
    date: Type.Integer({ description: 'The date (in millis) of when this action was performed' }),
  },
  { ref: 'App_Entry', description: '' },
)

export type AppEntry = Static<typeof AppEntrySchema>

export const AttributesSchema = Type.Object(
  {
    name: Type.String({ description: 'The name of this attribute' }),
    type: Type.Union([Type.Literal('text'), Type.Literal('select'), Type.Literal('multi')], {
      description: 'The type of this attribute',
    }),
    values: Type.Optional(
      Type.String({ description: 'A comma seperated list of values allowed for this attribute' }),
    ),
  },
  { ref: 'Attributes', description: 'An app attribute' },
)

export type Attributes = Static<typeof AttributesSchema>

export const CardSchema = Type.Object(
  {
    address_city: Type.Optional(Type.String({ description: "The card holder's city" })),
    address_country: Type.Optional(Type.String({ description: "The card holder's country" })),
    address_line1: Type.Optional(Type.String({ description: "The card holder's street address" })),
    address_line2: Type.Optional(Type.String({ description: "The card holder's street address" })),
    address_state: Type.Optional(
      Type.String({ description: "The card holder's city state/province" }),
    ),
    address_zip: Type.Optional(Type.String({ description: "The card holder's zip/postal code" })),
    brand: Type.String({ description: 'The brand of the credit card. Example: Visa' }),
    cardId: Type.String({ description: 'The id for this credit card' }),
    exp_month: Type.Integer({ description: 'The two digit expiration month' }),
    exp_year: Type.Integer({ description: 'The four digit expiration year' }),
    isDefault: Type.Boolean({ description: 'True if this is the default credit card' }),
    last4: Type.String({ description: 'The last 4 digits of the credit card number' }),
    name: Type.String({ description: "The card holder's full name" }),
  },
  { ref: 'Card', description: '' },
)

export type Card = Static<typeof CardSchema>

export const CardsSchema = Type.Object(
  {
    cards: Type.Array(CardSchema, { description: 'An array of credit cards added by this user' }),
    userId: Type.String({ description: 'The id of this user' }),
  },
  { ref: 'Cards', description: "A User's credit card details" },
)

export type Cards = Static<typeof CardsSchema>

export const CategorySchema = Type.Object(
  {
    description: Type.String({ description: 'The description of this category' }),
    name: Type.String({ description: 'The name of this category' }),
  },
  { ref: 'Category', description: 'The category supported by this category group' },
)

export type Category = Static<typeof CategorySchema>

export const CategoryGroupsSchema = Type.Object(
  {
    categories: Type.Array(CategorySchema, {
      description: 'The categories supported by this category group',
    }),
    name: Type.String({ description: 'The name of this category group' }),
  },
  { ref: 'CategoryGroups', description: 'The category groups supported by this marketplace' },
)

export type CategoryGroups = Static<typeof CategoryGroupsSchema>

export const DeveloperSchema = Type.Object(
  {
    created: Type.Integer({
      description: 'The time (in millis) of when this developer was created',
    }),
    customData: Type.Optional(
      Type.Object(
        {},
        { description: 'A custom JSON object that you can create and attach to this record' },
      ),
    ),
    developerId: Type.String({ description: 'The id of this developer' }),
    email: Type.Optional(Type.String({ description: "The developer's email" })),
    name: Type.Optional(Type.String({ description: "The developer's name" })),
    type: Type.Optional(Type.String({ description: 'The type for this developer' })),
  },
  { ref: 'Developer', description: 'A Developer' },
)

export type Developer = Static<typeof DeveloperSchema>

export const DeveloperAccountSchema = Type.Object(
  {
    customData: Type.Optional(
      Type.Object(
        {},
        { description: 'A custom JSON object that you can create and attach to this record' },
      ),
    ),
    developerAccountId: Type.String({ description: 'The id of this developer account' }),
    developerId: Type.String({
      description: 'The id of the developer that this account belongs to',
    }),
    email: Type.Optional(Type.String({ description: 'The contact email address' })),
    name: Type.Optional(Type.String({ description: 'The name for the account' })),
  },
  { ref: 'DeveloperAccount', description: 'A Developer Account' },
)

export type DeveloperAccount = Static<typeof DeveloperAccountSchema>

export const DeveloperAccountPagesSchema = Type.Object(
  {
    count: Type.Integer({ description: 'The total number of results' }),
    list: Type.Array(DeveloperAccountSchema, {
      description: 'An array of developerAccounts for the current page',
    }),
    pageNumber: Type.Integer({ description: 'The current page number for this result set' }),
    pages: Type.Integer({ description: 'The total number of pages available for this result set' }),
  },
  { ref: 'DeveloperAccountPages', description: 'Pages of developerAccount results' },
)

export type DeveloperAccountPages = Static<typeof DeveloperAccountPagesSchema>

export const DeveloperPagesSchema = Type.Object(
  {
    count: Type.Integer({ description: 'The total number of results' }),
    list: Type.Array(DeveloperSchema, {
      description: 'An array of developers for the current page',
    }),
    pageNumber: Type.Integer({ description: 'The current page number for this result set' }),
    pages: Type.Integer({ description: 'The total number of pages available for this result set' }),
  },
  { ref: 'DeveloperPages', description: 'Pages of developer results' },
)

export type DeveloperPages = Static<typeof DeveloperPagesSchema>

export const DeveloperTokenSchema = Type.Object(
  {
    developerId: Type.String({
      description: 'The id of the developer connecting their Stripe account',
    }),
    expires: Type.Integer({ description: 'The time (in milliseconds) when this URL expires' }),
    targetUrl: Type.String({
      description: 'The URL that this developer can use to connect their Stripe account',
    }),
  },
  { ref: 'DeveloperToken', description: '' },
)

export type DeveloperToken = Static<typeof DeveloperTokenSchema>

export const UserSchema = Type.Object(
  {
    created: Type.Integer({ description: 'The date (in millis) of when this user was created' }),
    customData: Type.Object(
      {},
      { description: 'A custom JSON object that you can create and attach to this record' },
    ),
    email: Type.Optional(Type.String({ description: "The user's email" })),
    name: Type.Optional(Type.String({ description: "The user's name" })),
    type: Type.Optional(Type.String({ description: 'The type for this user' })),
    userId: Type.String({ description: 'The id of this user' }),
  },
  { ref: 'User', description: 'A User' },
)

export type User = Static<typeof UserSchema>

export const UserAccountSchema = Type.Object(
  {
    customData: Type.Optional(
      Type.Object(
        {},
        { description: 'A custom JSON object that you can create and attach to this record' },
      ),
    ),
    email: Type.Optional(Type.String({ description: 'The contact email address' })),
    name: Type.Optional(Type.String({ description: 'The name for the account' })),
    userAccountId: Type.String({ description: 'The id of this user account' }),
    userId: Type.String({ description: 'The id of this user that this account belongs to' }),
  },
  { ref: 'UserAccount', description: 'A User Account' },
)

export type UserAccount = Static<typeof UserAccountSchema>

export const ReviewSchema = Type.Object(
  {
    appId: Type.String({ description: 'The Id of the App that owns this review' }),
    customData: Type.String({
      description: 'A custom JSON object that you can create and attach to this record',
    }),
    description: Type.String({
      description: "The review's description. Limited to 2000 characters.",
    }),
    headline: Type.String({ description: "The review's headline. Limited to 50 characters." }),
    rating: Type.Integer({
      description:
        'The rating given within this review. The rating is represented as an integer between 100 and 500 (1 - 5 stars)',
    }),
    reportDate: Type.Integer({ description: 'The date (in millis) this Review was posted' }),
    reviewId: Type.String({ description: 'The id for this review.' }),
    status: StatusSchema,
    type: Type.Optional(Type.String({ description: 'The type for this review' })),
    user: Type.Optional(UserSchema),
    userAccount: Type.Optional(UserAccountSchema),
    userAccountId: Type.Optional(
      Type.String({ description: 'The id of the user account that posted this review' }),
    ),
    userId: Type.String({ description: 'The id of the User that posted this review' }),
  },
  { ref: 'Review', description: 'A Review' },
)

export type Review = Static<typeof ReviewSchema>

export const TransactionSchema = Type.Object(
  {
    amount: Type.Integer({ description: 'The total amount paid in cents' }),
    appId: Type.String({ description: 'The id of the app involved with this transaction' }),
    customData: Type.Optional(
      Type.Object(
        {},
        { description: 'A custom JSON object that you can create and attach to this record' },
      ),
    ),
    date: Type.Integer({ description: 'The date (in millis) of when this transaction occurred' }),
    developerAmount: Type.Optional(
      Type.Integer({ description: 'The total amount paid to the developer in cents' }),
    ),
    developerId: Type.String({
      description: 'The id of the developer involved with this transaction',
    }),
    feeAmount: Type.Optional(
      Type.Integer({ description: 'The total amount paid to payment processing fees in cents' }),
    ),
    marketplaceAmount: Type.Optional(
      Type.Integer({ description: 'The total amount paid to the marketplace owner in cents' }),
    ),
    ownershipId: Type.String({
      description: 'The id for the ownership associated with this transaction',
    }),
    transactionId: Type.String({ description: 'The id for this transaction' }),
    type: Type.Union([Type.Literal('payment'), Type.Literal('refund')], {
      description: 'The type for this transaction',
    }),
    userId: Type.String({ description: 'The id of the user making the transaction' }),
  },
  { ref: 'Transaction', description: 'A transaction for an app initiated by a user' },
)

export type Transaction = Static<typeof TransactionSchema>

export const EventSchema = Type.Object(
  {
    app: Type.Optional(AppSchema),
    createdDate: Type.Integer({ description: 'The date (in millis) of when this event occurred' }),
    description: Type.Optional(Type.String({ description: 'A description of the event' })),
    developer: Type.Optional(DeveloperSchema),
    eventId: Type.String({ description: 'The id of the event' }),
    eventType: Type.Union(
      [
        Type.Literal('app.submitted'),
        Type.Literal('app.approved'),
        Type.Literal('app.suspended'),
        Type.Literal('app.unsuspended'),
        Type.Literal('app.rejected'),
        Type.Literal('app.inReview'),
        Type.Literal('app.installed'),
        Type.Literal('app.uninstalled'),
        Type.Literal('review.created'),
        Type.Literal('review.updated'),
        Type.Literal('review.approved'),
        Type.Literal('review.spam'),
        Type.Literal('review.removed'),
        Type.Literal('user.created'),
        Type.Literal('user.updated'),
        Type.Literal('user.removed'),
        Type.Literal('user.invalidPaymentDetails'),
        Type.Literal('user.paymentDetailsRequired'),
        Type.Literal('developer.created'),
        Type.Literal('developer.updated'),
        Type.Literal('developer.removed'),
        Type.Literal('developer.paymentDetailsRequired'),
        Type.Literal('permission.added'),
        Type.Literal('permission.removed'),
        Type.Literal('payment.complete'),
        Type.Literal('payment.refunded'),
        Type.Literal('payment.required'),
        Type.Literal('ownership.expired'),
      ],
      { description: 'The current event type' },
    ),
    marketplaceId: Type.String({ description: 'The id of the marketplace that owns this event' }),
    ownership: Type.Optional(OwnershipSchema),
    review: Type.Optional(ReviewSchema),
    transaction: Type.Optional(TransactionSchema),
    user: Type.Optional(UserSchema),
    message: Type.Unknown(),
  },
  { ref: 'Event', description: '' },
)

export type Event = Static<typeof EventSchema>

export const HashSchema = Type.Object(
  {
    MD5: Type.Optional(Type.String({ description: 'The MD5 hash for this uploaded file.' })),
    'SHA-1': Type.Optional(Type.String({ description: 'The SHA-1 hash for this uploaded file.' })),
    'SHA-256': Type.Optional(
      Type.String({ description: 'The SHA-256 hash for this uploaded file.' }),
    ),
  },
  { ref: 'Hash', description: 'The hashes requested for the file.' },
)

export type Hash = Static<typeof HashSchema>

export const FoundVirusSchema = Type.Object(
  {
    fileName: Type.Optional(Type.String({ description: 'The name of the file' })),
    virusName: Type.Optional(Type.String({ description: 'The name of the virus' })),
    url: Type.Unknown(),
  },
  { ref: 'FoundVirus', description: 'The virus found within this file' },
)

export type FoundVirus = Static<typeof FoundVirusSchema>

export const VirusScanSchema = Type.Object(
  {
    finished: Type.Optional(
      Type.Integer({ description: "The date (in milliseconds) when this file finished it's scan" }),
    ),
    foundViruses: Type.Optional(
      Type.Array(FoundVirusSchema, { description: 'The list of viruses found in this file' }),
    ),
    started: Type.Optional(
      Type.Integer({ description: "The date (in milliseconds) when this file started it's scan" }),
    ),
    status: Type.String({
      description: 'The status of this scan. Can be NOT_SCANNED, CLEAN or DIRTY',
    }),
  },
  { ref: 'VirusScan', description: 'The virus scan results for this file' },
)

export type VirusScan = Static<typeof VirusScanSchema>

export const FileSchema = Type.Object(
  {
    contentType: Type.Optional(Type.String({ description: 'The internet media type of the file' })),
    fileId: Type.String({ description: 'The id of the uploaded file' }),
    fileUrl: Type.Optional(Type.String({ description: 'The path where the file can be located.' })),
    hash: Type.Optional(HashSchema),
    mimeCheck: Type.Optional(
      Type.Union([Type.Literal('PASSED'), Type.Literal('FAILED')], {
        description:
          "The mime type validation check to see if the extension of this file matches it's content. Can be PASSED or FAILED",
      }),
    ),
    name: Type.String({ description: 'The name of the uploaded file' }),
    size: Type.Integer({ description: 'The number of bytes in the uploaded file' }),
    uploadDate: Type.Integer({
      description: 'The time in milliseconds when the file was uploaded',
    }),
    virusScan: Type.Optional(VirusScanSchema),
  },
  { ref: 'File', description: 'The file ids of the uploaded file' },
)

export type File = Static<typeof FileSchema>

export const FileDownloadSchema = Type.Object(
  { url: Type.String({ description: 'The signed URL for downloading a private file' }) },
  { ref: 'FileDownload', description: 'The signed URL for downloading a private file' },
)

export type FileDownload = Static<typeof FileDownloadSchema>

export const FilePagesSchema = Type.Object(
  {
    count: Type.Integer({ description: 'The total number of results' }),
    list: Type.Array(FileSchema, { description: 'An array of users for the current page' }),
    pageNumber: Type.Optional(
      Type.Integer({ description: 'The current page number for this result set' }),
    ),
    pages: Type.Optional(
      Type.Integer({ description: 'The total number of pages available for this result set' }),
    ),
  },
  { ref: 'File_Pages', description: 'Pages of file results' },
)

export type FilePages = Static<typeof FilePagesSchema>

export const MarketSchema = Type.Object(
  {
    attributes: Type.Array(AttributesSchema, {
      description: 'The different app attributes supported by this marketplace',
    }),
    categoryGroups: Type.Optional(
      Type.Array(CategoryGroupsSchema, {
        description: 'The category groups supported by this marketplace',
      }),
    ),
    marketplaceId: Type.String({ description: 'The id of this marketplace' }),
    previewAppUrl: Type.String({
      description: 'The URL template for previewing apps on this marketplace',
    }),
    viewAppUrl: Type.String({
      description: 'The URL template for viewing apps on this marketplace',
    }),
  },
  { ref: 'Market', description: 'A marketplace' },
)

export type Market = Static<typeof MarketSchema>

export const MarketPagesSchema = Type.Object(
  {
    count: Type.Integer({ description: 'The total number of results' }),
    list: Type.Array(MarketSchema, { description: 'An array of markets for the current page' }),
    pageNumber: Type.Optional(
      Type.Integer({ description: 'The current page number for this result set' }),
    ),
    pages: Type.Optional(
      Type.Integer({ description: 'The total number of pages available for this result set' }),
    ),
  },
  { ref: 'Market_Pages', description: 'Pages of marketplace results' },
)

export type MarketPages = Static<typeof MarketPagesSchema>

export const OwnershipPagesSchema = Type.Object(
  {
    count: Type.Integer({ description: 'The total number of results' }),
    list: Type.Array(OwnershipSchema, {
      description: 'An array of ownership records for the current page',
    }),
    pageNumber: Type.Optional(
      Type.Integer({ description: 'The current page number for this result set' }),
    ),
    pages: Type.Optional(
      Type.Integer({ description: 'The total number of pages available for this result set' }),
    ),
  },
  { ref: 'OwnershipPages', description: 'Pages of ownership results' },
)

export type OwnershipPages = Static<typeof OwnershipPagesSchema>

export const RevenueSchema = Type.Object(
  {
    developer: Type.Integer({
      description: 'The total revenue generated for the developer by this app in cents',
    }),
    total: Type.Integer({ description: 'The total revenue generated by this app in cents' }),
  },
  { ref: 'Revenue', description: 'The revenue generated by this app' },
)

export type Revenue = Static<typeof RevenueSchema>

export const ReviewPagesSchema = Type.Object(
  {
    count: Type.Integer({ description: 'The total number of results' }),
    list: Type.Array(ReviewSchema, { description: 'An array of reviews for the current page' }),
    pageNumber: Type.Optional(
      Type.Integer({ description: 'The current page number for this result set' }),
    ),
    pages: Type.Optional(
      Type.Integer({ description: 'The total number of pages available for this result set' }),
    ),
  },
  { ref: 'ReviewPages', description: 'Pages of review results' },
)

export type ReviewPages = Static<typeof ReviewPagesSchema>

export const ReviewEntrySchema = Type.Object(
  {
    date: Type.Integer({ description: 'The date (in millis) of when this action was performed' }),
    reviewId: Type.String({ description: 'The id of the review involved in this action' }),
  },
  { ref: 'Review_Entry', description: '' },
)

export type ReviewEntry = Static<typeof ReviewEntrySchema>

export const SearchPagesSchema = Type.Object(
  {
    count: Type.Integer({ description: 'The total number of results' }),
    list: Type.Array(AppSchema, { description: 'An array of results for the current page' }),
    pageNumber: Type.Optional(
      Type.Integer({ description: 'The current page number for this result set' }),
    ),
    pages: Type.Optional(
      Type.Integer({ description: 'The total number of pages available for this result set' }),
    ),
  },
  { ref: 'SearchPages', description: 'Pages of search results' },
)

export type SearchPages = Static<typeof SearchPagesSchema>

export const StatSchema = Type.Object(
  { value: Type.Integer({ description: 'The statistic value' }) },
  { ref: 'Stat', description: 'The statistic value' },
)

export type Stat = Static<typeof StatSchema>

export const TotalSchema = Type.Object(
  {
    apps: AppTotalSchema,
    end: Type.Optional(Type.Integer({ description: 'The end date for this total (in millis)' })),
    start: Type.Optional(
      Type.Integer({ description: 'The start date for this total (in millis)' }),
    ),
    totals: DataTotalSchema,
  },
  { ref: 'Total', description: 'The total number of events for a particular field' },
)

export type Total = Static<typeof TotalSchema>

export const TransactionPagesSchema = Type.Object(
  {
    count: Type.Integer({ description: 'The total number of results' }),
    list: Type.Array(TransactionSchema, {
      description: 'An array of paymnets for the current page',
    }),
    pageNumber: Type.Optional(
      Type.Integer({ description: 'The current page number for this result set' }),
    ),
    pages: Type.Optional(
      Type.Integer({ description: 'The total number of pages available for this result set' }),
    ),
  },
  { ref: 'TransactionPages', description: 'Pages of transaction results' },
)

export type TransactionPages = Static<typeof TransactionPagesSchema>

export const UserAccountPagesSchema = Type.Object(
  {
    count: Type.Integer({ description: 'The total number of results' }),
    list: Type.Array(UserAccountSchema, {
      description: 'An array of userAccounts for the current page',
    }),
    pageNumber: Type.Optional(
      Type.Integer({ description: 'The current page number for this result set' }),
    ),
    pages: Type.Optional(
      Type.Integer({ description: 'The total number of pages available for this result set' }),
    ),
  },
  { ref: 'UserAccountPages', description: 'Pages of userAccount results' },
)

export type UserAccountPages = Static<typeof UserAccountPagesSchema>

export const UserPagesSchema = Type.Object(
  {
    count: Type.Integer({ description: 'The total number of results' }),
    list: Type.Array(UserSchema, { description: 'An array of users for the current page' }),
    pageNumber: Type.Optional(
      Type.Integer({ description: 'The current page number for this result set' }),
    ),
    pages: Type.Optional(
      Type.Integer({ description: 'The total number of pages available for this result set' }),
    ),
  },
  { ref: 'UserPages', description: 'Pages of user results' },
)

export type UserPages = Static<typeof UserPagesSchema>

export const VersionPagesSchema = Type.Object(
  {
    count: Type.Integer({ description: 'The total number of results' }),
    list: Type.Array(AppVersionSchema, { description: 'An array of apps for the current page' }),
    pageNumber: Type.Optional(
      Type.Integer({ description: 'The current page number for this result set' }),
    ),
    pages: Type.Optional(
      Type.Integer({ description: 'The total number of pages available for this result set' }),
    ),
  },
  { ref: 'VersionPages', description: 'Pages of AppVersion results' },
)

export type VersionPages = Static<typeof VersionPagesSchema>

export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' }
