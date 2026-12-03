import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const AccountSchema = Type.Object(
  {
    childLink: Type.Optional(
      Type.Object(
        {
          href: Type.Optional(
            Type.String({ description: 'Link to the list of web properties for this account.' }),
          ),
          type: Type.Optional(
            Type.String({
              description: 'Type of the child link. Its value is "analytics#webproperties".',
              default: 'analytics#webproperties',
            }),
          ),
        },
        {
          description:
            'Child link for an account entry. Points to the list of web properties for this account.',
        },
      ),
    ),
    created: Type.Optional(
      Type.String({ format: 'date-time', description: 'Time the account was created.' }),
    ),
    id: Type.Optional(Type.String({ description: 'Account ID.' })),
    kind: Type.Optional(
      Type.String({
        description: 'Resource type for Analytics account.',
        default: 'analytics#account',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'Account name.' })),
    permissions: Type.Optional(
      Type.Object(
        {
          effective: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'All the permissions that the user has for this account. These include any implied permissions (e.g., EDIT implies VIEW).',
              readOnly: true,
            }),
          ),
        },
        { description: 'Permissions the user has for this account.' },
      ),
    ),
    selfLink: Type.Optional(Type.String({ description: 'Link for this account.' })),
    starred: Type.Optional(
      Type.Boolean({ description: 'Indicates whether this account is starred or not.' }),
    ),
    updated: Type.Optional(
      Type.String({ format: 'date-time', description: 'Time the account was last modified.' }),
    ),
  },
  { ref: 'Account', description: 'JSON template for Analytics account entry.' },
)

export type Account = Static<typeof AccountSchema>

export const AccountRefSchema = Type.Object(
  {
    href: Type.Optional(Type.String({ description: 'Link for this account.' })),
    id: Type.Optional(Type.String({ description: 'Account ID.' })),
    kind: Type.Optional(
      Type.String({ description: 'Analytics account reference.', default: 'analytics#accountRef' }),
    ),
    name: Type.Optional(Type.String({ description: 'Account name.' })),
  },
  { ref: 'AccountRef', description: 'JSON template for a linked account.' },
)

export type AccountRef = Static<typeof AccountRefSchema>

export const ProfileSummarySchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'View (profile) ID.' })),
    kind: Type.Optional(
      Type.String({
        description: 'Resource type for Analytics ProfileSummary.',
        default: 'analytics#profileSummary',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'View (profile) name.' })),
    starred: Type.Optional(
      Type.Boolean({ description: 'Indicates whether this view (profile) is starred or not.' }),
    ),
    type: Type.Optional(
      Type.String({ description: 'View (Profile) type. Supported types: WEB or APP.' }),
    ),
  },
  {
    ref: 'ProfileSummary',
    description:
      'JSON template for an Analytics ProfileSummary. ProfileSummary returns basic information (i.e., summary) for a profile.',
  },
)

export type ProfileSummary = Static<typeof ProfileSummarySchema>

export const WebPropertySummarySchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'Web property ID of the form UA-XXXXX-YY.' })),
    internalWebPropertyId: Type.Optional(
      Type.String({ description: 'Internal ID for this web property.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description: 'Resource type for Analytics WebPropertySummary.',
        default: 'analytics#webPropertySummary',
      }),
    ),
    level: Type.Optional(
      Type.String({
        description: 'Level for this web property. Possible values are STANDARD or PREMIUM.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'Web property name.' })),
    profiles: Type.Optional(
      Type.Array(ProfileSummarySchema, {
        description: 'List of profiles under this web property.',
      }),
    ),
    starred: Type.Optional(
      Type.Boolean({ description: 'Indicates whether this web property is starred or not.' }),
    ),
    websiteUrl: Type.Optional(Type.String({ description: 'Website url for this web property.' })),
  },
  {
    ref: 'WebPropertySummary',
    description:
      'JSON template for an Analytics WebPropertySummary. WebPropertySummary returns basic information (i.e., summary) for a web property.',
  },
)

export type WebPropertySummary = Static<typeof WebPropertySummarySchema>

export const AccountSummarySchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'Account ID.' })),
    kind: Type.Optional(
      Type.String({
        description: 'Resource type for Analytics AccountSummary.',
        default: 'analytics#accountSummary',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'Account name.' })),
    starred: Type.Optional(
      Type.Boolean({ description: 'Indicates whether this account is starred or not.' }),
    ),
    webProperties: Type.Optional(
      Type.Array(WebPropertySummarySchema, {
        description: 'List of web properties under this account.',
      }),
    ),
  },
  {
    ref: 'AccountSummary',
    description:
      'JSON template for an Analytics AccountSummary. An AccountSummary is a lightweight tree comprised of properties/profiles.',
  },
)

export type AccountSummary = Static<typeof AccountSummarySchema>

export const AccountSummariesSchema = Type.Object(
  {
    items: Type.Optional(
      Type.Array(AccountSummarySchema, { description: 'A list of AccountSummaries.' }),
    ),
    itemsPerPage: Type.Optional(
      Type.Integer({
        description:
          'The maximum number of resources the response can contain, regardless of the actual number of resources returned. Its value ranges from 1 to 1000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
      }),
    ),
    kind: Type.Optional(
      Type.String({ description: 'Collection type.', default: 'analytics#accountSummaries' }),
    ),
    nextLink: Type.Optional(
      Type.String({ description: 'Link to next page for this AccountSummary collection.' }),
    ),
    previousLink: Type.Optional(
      Type.String({ description: 'Link to previous page for this AccountSummary collection.' }),
    ),
    startIndex: Type.Optional(
      Type.Integer({
        description:
          'The starting index of the resources, which is 1 by default or otherwise specified by the start-index query parameter.',
      }),
    ),
    totalResults: Type.Optional(
      Type.Integer({
        description:
          'The total number of results for the query, regardless of the number of results in the response.',
      }),
    ),
    username: Type.Optional(Type.String({ description: 'Email ID of the authenticated user' })),
  },
  {
    ref: 'AccountSummaries',
    description:
      'An AccountSummary collection lists a summary of accounts, properties and views (profiles) to which the user has access. Each resource in the collection corresponds to a single AccountSummary.',
  },
)

export type AccountSummaries = Static<typeof AccountSummariesSchema>

export const ProfileSchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.String({ description: 'Account ID to which this view (profile) belongs.' }),
    ),
    botFilteringEnabled: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether bot filtering is enabled for this view (profile).',
      }),
    ),
    childLink: Type.Optional(
      Type.Object(
        {
          href: Type.Optional(
            Type.String({ description: 'Link to the list of goals for this view (profile).' }),
          ),
          type: Type.Optional(
            Type.String({ description: 'Value is "analytics#goals".', default: 'analytics#goals' }),
          ),
        },
        {
          description:
            'Child link for this view (profile). Points to the list of goals for this view (profile).',
        },
      ),
    ),
    created: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Time this view (profile) was created.',
        readOnly: true,
      }),
    ),
    currency: Type.Optional(
      Type.String({
        description:
          'The currency type associated with this view (profile), defaults to USD. The supported values are:\nUSD, JPY, EUR, GBP, AUD, KRW, BRL, CNY, DKK, RUB, SEK, NOK, PLN, TRY, TWD, HKD, THB, IDR, ARS, MXN, VND, PHP, INR, CHF, CAD, CZK, NZD, HUF, BGN, LTL, ZAR, UAH, AED, BOB, CLP, COP, EGP, HRK, ILS, MAD, MYR, PEN, PKR, RON, RSD, SAR, SGD, VEF, LVL',
      }),
    ),
    defaultPage: Type.Optional(
      Type.String({ description: 'Default page for this view (profile).' }),
    ),
    eCommerceTracking: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether ecommerce tracking is enabled for this view (profile).',
      }),
    ),
    enhancedECommerceTracking: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether enhanced ecommerce tracking is enabled for this view (profile). This property can only be enabled if ecommerce tracking is enabled.',
      }),
    ),
    excludeQueryParameters: Type.Optional(
      Type.String({
        description: 'The query parameters that are excluded from this view (profile).',
      }),
    ),
    id: Type.Optional(Type.String({ description: 'View (Profile) ID.' })),
    internalWebPropertyId: Type.Optional(
      Type.String({
        description: 'Internal ID for the web property to which this view (profile) belongs.',
        readOnly: true,
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description: 'Resource type for Analytics view (profile).',
        readOnly: true,
        default: 'analytics#profile',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'Name of this view (profile).' })),
    parentLink: Type.Optional(
      Type.Object(
        {
          href: Type.Optional(
            Type.String({
              description: 'Link to the web property to which this view (profile) belongs.',
            }),
          ),
          type: Type.Optional(
            Type.String({
              description: 'Value is "analytics#webproperty".',
              default: 'analytics#webproperty',
            }),
          ),
        },
        {
          description:
            'Parent link for this view (profile). Points to the web property to which this view (profile) belongs.',
        },
      ),
    ),
    permissions: Type.Optional(
      Type.Object(
        {
          effective: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'All the permissions that the user has for this view (profile). These include any implied permissions (e.g., EDIT implies VIEW) or inherited permissions from the parent web property.',
              readOnly: true,
            }),
          ),
        },
        { description: 'Permissions the user has for this view (profile).' },
      ),
    ),
    selfLink: Type.Optional(
      Type.String({ description: 'Link for this view (profile).', readOnly: true }),
    ),
    siteSearchCategoryParameters: Type.Optional(
      Type.String({ description: 'Site search category parameters for this view (profile).' }),
    ),
    siteSearchQueryParameters: Type.Optional(
      Type.String({ description: 'The site search query parameters for this view (profile).' }),
    ),
    starred: Type.Optional(
      Type.Boolean({ description: 'Indicates whether this view (profile) is starred or not.' }),
    ),
    stripSiteSearchCategoryParameters: Type.Optional(
      Type.Boolean({
        description:
          'Whether or not Analytics will strip search category parameters from the URLs in your reports.',
      }),
    ),
    stripSiteSearchQueryParameters: Type.Optional(
      Type.Boolean({
        description:
          'Whether or not Analytics will strip search query parameters from the URLs in your reports.',
      }),
    ),
    timezone: Type.Optional(
      Type.String({
        description:
          'Time zone for which this view (profile) has been configured. Time zones are identified by strings from the TZ database.',
      }),
    ),
    type: Type.Optional(
      Type.String({ description: 'View (Profile) type. Supported types: WEB or APP.' }),
    ),
    updated: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Time this view (profile) was last modified.',
        readOnly: true,
      }),
    ),
    webPropertyId: Type.Optional(
      Type.String({
        description:
          'Web property ID of the form UA-XXXXX-YY to which this view (profile) belongs.',
        readOnly: true,
      }),
    ),
    websiteUrl: Type.Optional(Type.String({ description: 'Website URL for this view (profile).' })),
  },
  { ref: 'Profile', description: 'JSON template for an Analytics view (profile).' },
)

export type Profile = Static<typeof ProfileSchema>

export const WebpropertySchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.String({ description: 'Account ID to which this web property belongs.' }),
    ),
    childLink: Type.Optional(
      Type.Object(
        {
          href: Type.Optional(
            Type.String({
              description: 'Link to the list of views (profiles) for this web property.',
            }),
          ),
          type: Type.Optional(
            Type.String({
              description: 'Type of the parent link. Its value is "analytics#profiles".',
              default: 'analytics#profiles',
            }),
          ),
        },
        {
          description:
            'Child link for this web property. Points to the list of views (profiles) for this web property.',
        },
      ),
    ),
    created: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Time this web property was created.',
        readOnly: true,
      }),
    ),
    dataRetentionResetOnNewActivity: Type.Optional(
      Type.Boolean({
        description:
          'Set to true to reset the retention period of the user identifier with each new event from that user (thus setting the expiration date to current time plus retention period).\nSet to false to delete data associated with the user identifier automatically after the rentention period.\nThis property cannot be set on insert.',
      }),
    ),
    dataRetentionTtl: Type.Optional(
      Type.String({
        description:
          'The length of time for which user and event data is retained.\nThis property cannot be set on insert.',
      }),
    ),
    defaultProfileId: Type.Optional(Type.String({ description: 'Default view (profile) ID.' })),
    id: Type.Optional(Type.String({ description: 'Web property ID of the form UA-XXXXX-YY.' })),
    industryVertical: Type.Optional(
      Type.String({
        description: 'The industry vertical/category selected for this web property.',
      }),
    ),
    internalWebPropertyId: Type.Optional(
      Type.String({ description: 'Internal ID for this web property.', readOnly: true }),
    ),
    kind: Type.Optional(
      Type.String({
        description: 'Resource type for Analytics WebProperty.',
        readOnly: true,
        default: 'analytics#webproperty',
      }),
    ),
    level: Type.Optional(
      Type.String({
        description: 'Level for this web property. Possible values are STANDARD or PREMIUM.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(Type.String({ description: 'Name of this web property.' })),
    parentLink: Type.Optional(
      Type.Object(
        {
          href: Type.Optional(
            Type.String({ description: 'Link to the account for this web property.' }),
          ),
          type: Type.Optional(
            Type.String({
              description: 'Type of the parent link. Its value is "analytics#account".',
              default: 'analytics#account',
            }),
          ),
        },
        {
          description:
            'Parent link for this web property. Points to the account to which this web property belongs.',
        },
      ),
    ),
    permissions: Type.Optional(
      Type.Object(
        {
          effective: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'All the permissions that the user has for this web property. These include any implied permissions (e.g., EDIT implies VIEW) or inherited permissions from the parent account.',
              readOnly: true,
            }),
          ),
        },
        { description: 'Permissions the user has for this web property.' },
      ),
    ),
    profileCount: Type.Optional(
      Type.Integer({ description: 'View (Profile) count for this web property.', readOnly: true }),
    ),
    selfLink: Type.Optional(
      Type.String({ description: 'Link for this web property.', readOnly: true }),
    ),
    starred: Type.Optional(
      Type.Boolean({ description: 'Indicates whether this web property is starred or not.' }),
    ),
    updated: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Time this web property was last modified.',
        readOnly: true,
      }),
    ),
    websiteUrl: Type.Optional(Type.String({ description: 'Website url for this web property.' })),
  },
  { ref: 'Webproperty', description: 'JSON template for an Analytics web property.' },
)

export type Webproperty = Static<typeof WebpropertySchema>

export const AccountTicketSchema = Type.Object(
  {
    account: Type.Optional(AccountSchema),
    id: Type.Optional(
      Type.String({ description: 'Account ticket ID used to access the account ticket.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description: 'Resource type for account ticket.',
        default: 'analytics#accountTicket',
      }),
    ),
    profile: Type.Optional(ProfileSchema),
    redirectUri: Type.Optional(
      Type.String({
        description:
          'Redirect URI where the user will be sent after accepting Terms of Service. Must be configured in APIs console as a callback URL.',
      }),
    ),
    webproperty: Type.Optional(WebpropertySchema),
  },
  {
    ref: 'AccountTicket',
    description:
      'JSON template for an Analytics account ticket. The account ticket consists of the ticket ID and the basic information for the account, property and profile.',
  },
)

export type AccountTicket = Static<typeof AccountTicketSchema>

export const AccountTreeRequestSchema = Type.Object(
  {
    accountName: Type.Optional(Type.String()),
    kind: Type.Optional(
      Type.String({
        description: 'Resource type for account ticket.',
        default: 'analytics#accountTreeRequest',
      }),
    ),
    profileName: Type.Optional(Type.String()),
    timezone: Type.Optional(Type.String()),
    webpropertyName: Type.Optional(Type.String()),
    websiteUrl: Type.Optional(Type.String()),
  },
  {
    ref: 'AccountTreeRequest',
    description:
      'JSON template for an Analytics account tree requests. The account tree request is used in the provisioning api to create an account, property, and view (profile). It contains the basic information required to make these fields.',
  },
)

export type AccountTreeRequest = Static<typeof AccountTreeRequestSchema>

export const AccountTreeResponseSchema = Type.Object(
  {
    account: Type.Optional(AccountSchema),
    kind: Type.Optional(
      Type.String({
        description: 'Resource type for account ticket.',
        default: 'analytics#accountTreeResponse',
      }),
    ),
    profile: Type.Optional(ProfileSchema),
    webproperty: Type.Optional(WebpropertySchema),
  },
  {
    ref: 'AccountTreeResponse',
    description:
      'JSON template for an Analytics account tree response. The account tree response is used in the provisioning api to return the result of creating an account, property, and view (profile).',
  },
)

export type AccountTreeResponse = Static<typeof AccountTreeResponseSchema>

export const AccountsSchema = Type.Object(
  {
    items: Type.Optional(Type.Array(AccountSchema, { description: 'A list of accounts.' })),
    itemsPerPage: Type.Optional(
      Type.Integer({
        description:
          'The maximum number of entries the response can contain, regardless of the actual number of entries returned. Its value ranges from 1 to 1000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
      }),
    ),
    kind: Type.Optional(
      Type.String({ description: 'Collection type.', default: 'analytics#accounts' }),
    ),
    nextLink: Type.Optional(Type.String({ description: 'Next link for this account collection.' })),
    previousLink: Type.Optional(
      Type.String({ description: 'Previous link for this account collection.' }),
    ),
    startIndex: Type.Optional(
      Type.Integer({
        description:
          'The starting index of the entries, which is 1 by default or otherwise specified by the start-index query parameter.',
      }),
    ),
    totalResults: Type.Optional(
      Type.Integer({
        description:
          'The total number of results for the query, regardless of the number of results in the response.',
      }),
    ),
    username: Type.Optional(Type.String({ description: 'Email ID of the authenticated user' })),
  },
  {
    ref: 'Accounts',
    description:
      'An account collection provides a list of Analytics accounts to which a user has access. The account collection is the entry point to all management information. Each resource in the collection corresponds to a single Analytics account.',
  },
)

export type Accounts = Static<typeof AccountsSchema>

export const AdWordsAccountSchema = Type.Object(
  {
    autoTaggingEnabled: Type.Optional(
      Type.Boolean({
        description:
          'True if auto-tagging is enabled on the Google Ads account. Read-only after the insert operation.',
      }),
    ),
    customerId: Type.Optional(
      Type.String({
        description: 'Customer ID. This field is required when creating a Google Ads link.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description: 'Resource type for Google Ads account.',
        default: 'analytics#adWordsAccount',
      }),
    ),
  },
  { ref: 'AdWordsAccount', description: 'JSON template for an Google Ads account.' },
)

export type AdWordsAccount = Static<typeof AdWordsAccountSchema>

export const AnalyticsDataimportDeleteUploadDataRequestSchema = Type.Object(
  {
    customDataImportUids: Type.Optional(
      Type.Array(Type.String(), { description: 'A list of upload UIDs.' }),
    ),
  },
  {
    ref: 'AnalyticsDataimportDeleteUploadDataRequest',
    description: 'Request template for the delete upload data request.',
  },
)

export type AnalyticsDataimportDeleteUploadDataRequest = Static<
  typeof AnalyticsDataimportDeleteUploadDataRequestSchema
>

export const ColumnSchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Record(Type.String(), Type.String({ description: 'The name of the attribute.' }), {
        description: 'Map of attribute name and value for this column.',
      }),
    ),
    id: Type.Optional(Type.String({ description: 'Column id.' })),
    kind: Type.Optional(
      Type.String({
        description: 'Resource type for Analytics column.',
        default: 'analytics#column',
      }),
    ),
  },
  { ref: 'Column', description: 'JSON template for a metadata column.' },
)

export type Column = Static<typeof ColumnSchema>

export const ColumnsSchema = Type.Object(
  {
    attributeNames: Type.Optional(
      Type.Array(Type.String(), { description: 'List of attributes names returned by columns.' }),
    ),
    etag: Type.Optional(
      Type.String({
        description:
          'Etag of collection. This etag can be compared with the last response etag to check if response has changed.',
      }),
    ),
    items: Type.Optional(
      Type.Array(ColumnSchema, { description: 'List of columns for a report type.' }),
    ),
    kind: Type.Optional(
      Type.String({ description: 'Collection type.', default: 'analytics#columns' }),
    ),
    totalResults: Type.Optional(
      Type.Integer({ description: 'Total number of columns returned in the response.' }),
    ),
  },
  {
    ref: 'Columns',
    description: 'Lists columns (dimensions and metrics) for a particular report type.',
  },
)

export type Columns = Static<typeof ColumnsSchema>

export const CustomDataSourceSchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.String({ description: 'Account ID to which this custom data source belongs.' }),
    ),
    childLink: Type.Optional(
      Type.Object({
        href: Type.Optional(
          Type.String({
            description:
              'Link to the list of daily uploads for this custom data source. Link to the list of uploads for this custom data source.',
          }),
        ),
        type: Type.Optional(
          Type.String({
            description: 'Value is "analytics#dailyUploads". Value is "analytics#uploads".',
          }),
        ),
      }),
    ),
    created: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Time this custom data source was created.',
      }),
    ),
    description: Type.Optional(Type.String({ description: 'Description of custom data source.' })),
    id: Type.Optional(Type.String({ description: 'Custom data source ID.' })),
    importBehavior: Type.Optional(Type.String()),
    kind: Type.Optional(
      Type.String({
        description: 'Resource type for Analytics custom data source.',
        default: 'analytics#customDataSource',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'Name of this custom data source.' })),
    parentLink: Type.Optional(
      Type.Object(
        {
          href: Type.Optional(
            Type.String({
              description: 'Link to the web property to which this custom data source belongs.',
            }),
          ),
          type: Type.Optional(
            Type.String({
              description: 'Value is "analytics#webproperty".',
              default: 'analytics#webproperty',
            }),
          ),
        },
        {
          description:
            'Parent link for this custom data source. Points to the web property to which this custom data source belongs.',
        },
      ),
    ),
    profilesLinked: Type.Optional(
      Type.Array(Type.String(), {
        description: 'IDs of views (profiles) linked to the custom data source.',
      }),
    ),
    schema: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Collection of schema headers of the custom data source.',
      }),
    ),
    selfLink: Type.Optional(
      Type.String({ description: 'Link for this Analytics custom data source.' }),
    ),
    type: Type.Optional(Type.String({ description: 'Type of the custom data source.' })),
    updated: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Time this custom data source was last modified.',
      }),
    ),
    uploadType: Type.Optional(
      Type.String({ description: 'Upload type of the custom data source.' }),
    ),
    webPropertyId: Type.Optional(
      Type.String({
        description:
          'Web property ID of the form UA-XXXXX-YY to which this custom data source belongs.',
      }),
    ),
  },
  { ref: 'CustomDataSource', description: 'JSON template for an Analytics custom data source.' },
)

export type CustomDataSource = Static<typeof CustomDataSourceSchema>

export const CustomDataSourcesSchema = Type.Object(
  {
    items: Type.Optional(
      Type.Array(CustomDataSourceSchema, { description: 'Collection of custom data sources.' }),
    ),
    itemsPerPage: Type.Optional(
      Type.Integer({
        description:
          'The maximum number of resources the response can contain, regardless of the actual number of resources returned. Its value ranges from 1 to 1000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
      }),
    ),
    kind: Type.Optional(
      Type.String({ description: 'Collection type.', default: 'analytics#customDataSources' }),
    ),
    nextLink: Type.Optional(
      Type.String({ description: 'Link to next page for this custom data source collection.' }),
    ),
    previousLink: Type.Optional(
      Type.String({ description: 'Link to previous page for this custom data source collection.' }),
    ),
    startIndex: Type.Optional(
      Type.Integer({
        description:
          'The starting index of the resources, which is 1 by default or otherwise specified by the start-index query parameter.',
      }),
    ),
    totalResults: Type.Optional(
      Type.Integer({
        description:
          'The total number of results for the query, regardless of the number of results in the response.',
      }),
    ),
    username: Type.Optional(Type.String({ description: 'Email ID of the authenticated user' })),
  },
  {
    ref: 'CustomDataSources',
    description:
      'Lists Analytics custom data sources to which the user has access. Each resource in the collection corresponds to a single Analytics custom data source.',
  },
)

export type CustomDataSources = Static<typeof CustomDataSourcesSchema>

export const CustomDimensionSchema = Type.Object(
  {
    accountId: Type.Optional(Type.String({ description: 'Account ID.' })),
    active: Type.Optional(
      Type.Boolean({ description: 'Boolean indicating whether the custom dimension is active.' }),
    ),
    created: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Time the custom dimension was created.',
        readOnly: true,
      }),
    ),
    id: Type.Optional(Type.String({ description: 'Custom dimension ID.' })),
    index: Type.Optional(
      Type.Integer({ description: 'Index of the custom dimension.', readOnly: true }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Kind value for a custom dimension. Set to "analytics#customDimension". It is a read-only field.',
        readOnly: true,
        default: 'analytics#customDimension',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'Name of the custom dimension.' })),
    parentLink: Type.Optional(
      Type.Object(
        {
          href: Type.Optional(
            Type.String({
              description: 'Link to the property to which the custom dimension belongs.',
            }),
          ),
          type: Type.Optional(
            Type.String({
              description: 'Type of the parent link. Set to "analytics#webproperty".',
              default: 'analytics#webproperty',
            }),
          ),
        },
        {
          description:
            'Parent link for the custom dimension. Points to the property to which the custom dimension belongs.',
        },
      ),
    ),
    scope: Type.Optional(
      Type.String({ description: 'Scope of the custom dimension: HIT, SESSION, USER or PRODUCT.' }),
    ),
    selfLink: Type.Optional(
      Type.String({ description: 'Link for the custom dimension', readOnly: true }),
    ),
    updated: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Time the custom dimension was last modified.',
        readOnly: true,
      }),
    ),
    webPropertyId: Type.Optional(Type.String({ description: 'Property ID.' })),
  },
  { ref: 'CustomDimension', description: 'JSON template for Analytics Custom Dimension.' },
)

export type CustomDimension = Static<typeof CustomDimensionSchema>

export const CustomDimensionsSchema = Type.Object(
  {
    items: Type.Optional(
      Type.Array(CustomDimensionSchema, { description: 'Collection of custom dimensions.' }),
    ),
    itemsPerPage: Type.Optional(
      Type.Integer({
        description:
          'The maximum number of resources the response can contain, regardless of the actual number of resources returned. Its value ranges from 1 to 1000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
      }),
    ),
    kind: Type.Optional(
      Type.String({ description: 'Collection type.', default: 'analytics#customDimensions' }),
    ),
    nextLink: Type.Optional(
      Type.String({ description: 'Link to next page for this custom dimension collection.' }),
    ),
    previousLink: Type.Optional(
      Type.String({ description: 'Link to previous page for this custom dimension collection.' }),
    ),
    startIndex: Type.Optional(
      Type.Integer({
        description:
          'The starting index of the resources, which is 1 by default or otherwise specified by the start-index query parameter.',
      }),
    ),
    totalResults: Type.Optional(
      Type.Integer({
        description:
          'The total number of results for the query, regardless of the number of results in the response.',
      }),
    ),
    username: Type.Optional(Type.String({ description: 'Email ID of the authenticated user' })),
  },
  {
    ref: 'CustomDimensions',
    description:
      'A custom dimension collection lists Analytics custom dimensions to which the user has access. Each resource in the collection corresponds to a single Analytics custom dimension.',
  },
)

export type CustomDimensions = Static<typeof CustomDimensionsSchema>

export const CustomMetricSchema = Type.Object(
  {
    accountId: Type.Optional(Type.String({ description: 'Account ID.' })),
    active: Type.Optional(
      Type.Boolean({ description: 'Boolean indicating whether the custom metric is active.' }),
    ),
    created: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Time the custom metric was created.',
        readOnly: true,
      }),
    ),
    id: Type.Optional(Type.String({ description: 'Custom metric ID.' })),
    index: Type.Optional(
      Type.Integer({ description: 'Index of the custom metric.', readOnly: true }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Kind value for a custom metric. Set to "analytics#customMetric". It is a read-only field.',
        readOnly: true,
        default: 'analytics#customMetric',
      }),
    ),
    max_value: Type.Optional(Type.String({ description: 'Max value of custom metric.' })),
    min_value: Type.Optional(Type.String({ description: 'Min value of custom metric.' })),
    name: Type.Optional(Type.String({ description: 'Name of the custom metric.' })),
    parentLink: Type.Optional(
      Type.Object(
        {
          href: Type.Optional(
            Type.String({
              description: 'Link to the property to which the custom metric belongs.',
            }),
          ),
          type: Type.Optional(
            Type.String({
              description: 'Type of the parent link. Set to "analytics#webproperty".',
              default: 'analytics#webproperty',
            }),
          ),
        },
        {
          description:
            'Parent link for the custom metric. Points to the property to which the custom metric belongs.',
        },
      ),
    ),
    scope: Type.Optional(
      Type.String({ description: 'Scope of the custom metric: HIT or PRODUCT.' }),
    ),
    selfLink: Type.Optional(
      Type.String({ description: 'Link for the custom metric', readOnly: true }),
    ),
    type: Type.Optional(Type.String({ description: 'Data type of custom metric.' })),
    updated: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Time the custom metric was last modified.',
        readOnly: true,
      }),
    ),
    webPropertyId: Type.Optional(Type.String({ description: 'Property ID.' })),
  },
  { ref: 'CustomMetric', description: 'JSON template for Analytics Custom Metric.' },
)

export type CustomMetric = Static<typeof CustomMetricSchema>

export const CustomMetricsSchema = Type.Object(
  {
    items: Type.Optional(
      Type.Array(CustomMetricSchema, { description: 'Collection of custom metrics.' }),
    ),
    itemsPerPage: Type.Optional(
      Type.Integer({
        description:
          'The maximum number of resources the response can contain, regardless of the actual number of resources returned. Its value ranges from 1 to 1000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
      }),
    ),
    kind: Type.Optional(
      Type.String({ description: 'Collection type.', default: 'analytics#customMetrics' }),
    ),
    nextLink: Type.Optional(
      Type.String({ description: 'Link to next page for this custom metric collection.' }),
    ),
    previousLink: Type.Optional(
      Type.String({ description: 'Link to previous page for this custom metric collection.' }),
    ),
    startIndex: Type.Optional(
      Type.Integer({
        description:
          'The starting index of the resources, which is 1 by default or otherwise specified by the start-index query parameter.',
      }),
    ),
    totalResults: Type.Optional(
      Type.Integer({
        description:
          'The total number of results for the query, regardless of the number of results in the response.',
      }),
    ),
    username: Type.Optional(Type.String({ description: 'Email ID of the authenticated user' })),
  },
  {
    ref: 'CustomMetrics',
    description:
      'A custom metric collection lists Analytics custom metrics to which the user has access. Each resource in the collection corresponds to a single Analytics custom metric.',
  },
)

export type CustomMetrics = Static<typeof CustomMetricsSchema>

export const WebPropertyRefSchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.String({ description: 'Account ID to which this web property belongs.' }),
    ),
    href: Type.Optional(Type.String({ description: 'Link for this web property.' })),
    id: Type.Optional(Type.String({ description: 'Web property ID of the form UA-XXXXX-YY.' })),
    internalWebPropertyId: Type.Optional(
      Type.String({ description: 'Internal ID for this web property.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description: 'Analytics web property reference.',
        default: 'analytics#webPropertyRef',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'Name of this web property.' })),
  },
  { ref: 'WebPropertyRef', description: 'JSON template for a web property reference.' },
)

export type WebPropertyRef = Static<typeof WebPropertyRefSchema>

export const EntityAdWordsLinkSchema = Type.Object(
  {
    adWordsAccounts: Type.Optional(
      Type.Array(AdWordsAccountSchema, {
        description:
          'A list of Google Ads client accounts. These cannot be MCC accounts. This field is required when creating a Google Ads link. It cannot be empty.',
      }),
    ),
    entity: Type.Optional(
      Type.Object(
        { webPropertyRef: Type.Optional(WebPropertyRefSchema) },
        { description: 'Web property being linked.' },
      ),
    ),
    id: Type.Optional(Type.String({ description: 'Entity Google Ads link ID' })),
    kind: Type.Optional(
      Type.String({
        description: 'Resource type for entity Google Ads link.',
        default: 'analytics#entityAdWordsLink',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'Name of the link. This field is required when creating a Google Ads link.',
      }),
    ),
    profileIds: Type.Optional(
      Type.Array(Type.String(), {
        description: 'IDs of linked Views (Profiles) represented as strings.',
      }),
    ),
    selfLink: Type.Optional(
      Type.String({ description: 'URL link for this Google Analytics - Google Ads link.' }),
    ),
  },
  { ref: 'EntityAdWordsLink', description: 'JSON template for Analytics Entity Google Ads Link.' },
)

export type EntityAdWordsLink = Static<typeof EntityAdWordsLinkSchema>

export const EntityAdWordsLinksSchema = Type.Object(
  {
    items: Type.Optional(
      Type.Array(EntityAdWordsLinkSchema, { description: 'A list of entity Google Ads links.' }),
    ),
    itemsPerPage: Type.Optional(
      Type.Integer({
        description:
          'The maximum number of entries the response can contain, regardless of the actual number of entries returned. Its value ranges from 1 to 1000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
      }),
    ),
    kind: Type.Optional(
      Type.String({ description: 'Collection type.', default: 'analytics#entityAdWordsLinks' }),
    ),
    nextLink: Type.Optional(
      Type.String({ description: 'Next link for this Google Ads link collection.' }),
    ),
    previousLink: Type.Optional(
      Type.String({ description: 'Previous link for this Google Ads link collection.' }),
    ),
    startIndex: Type.Optional(
      Type.Integer({
        description:
          'The starting index of the entries, which is 1 by default or otherwise specified by the start-index query parameter.',
      }),
    ),
    totalResults: Type.Optional(
      Type.Integer({
        description:
          'The total number of results for the query, regardless of the number of results in the response.',
      }),
    ),
  },
  {
    ref: 'EntityAdWordsLinks',
    description:
      'An entity Google Ads link collection provides a list of GA-Google Ads links Each resource in this collection corresponds to a single link.',
  },
)

export type EntityAdWordsLinks = Static<typeof EntityAdWordsLinksSchema>

export const ProfileRefSchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.String({ description: 'Account ID to which this view (profile) belongs.' }),
    ),
    href: Type.Optional(Type.String({ description: 'Link for this view (profile).' })),
    id: Type.Optional(Type.String({ description: 'View (Profile) ID.' })),
    internalWebPropertyId: Type.Optional(
      Type.String({
        description: 'Internal ID for the web property to which this view (profile) belongs.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description: 'Analytics view (profile) reference.',
        default: 'analytics#profileRef',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'Name of this view (profile).' })),
    webPropertyId: Type.Optional(
      Type.String({
        description:
          'Web property ID of the form UA-XXXXX-YY to which this view (profile) belongs.',
      }),
    ),
  },
  { ref: 'ProfileRef', description: 'JSON template for a linked view (profile).' },
)

export type ProfileRef = Static<typeof ProfileRefSchema>

export const UserRefSchema = Type.Object(
  {
    email: Type.Optional(Type.String({ description: 'Email ID of this user.' })),
    id: Type.Optional(Type.String({ description: 'User ID.' })),
    kind: Type.Optional(Type.String({ default: 'analytics#userRef' })),
  },
  { ref: 'UserRef', description: 'JSON template for a user reference.' },
)

export type UserRef = Static<typeof UserRefSchema>

export const EntityUserLinkSchema = Type.Object(
  {
    entity: Type.Optional(
      Type.Object(
        {
          accountRef: Type.Optional(AccountRefSchema),
          profileRef: Type.Optional(ProfileRefSchema),
          webPropertyRef: Type.Optional(WebPropertyRefSchema),
        },
        {
          description:
            'Entity for this link. It can be an account, a web property, or a view (profile).',
        },
      ),
    ),
    id: Type.Optional(Type.String({ description: 'Entity user link ID' })),
    kind: Type.Optional(
      Type.String({
        description: 'Resource type for entity user link.',
        default: 'analytics#entityUserLink',
      }),
    ),
    permissions: Type.Optional(
      Type.Object(
        {
          effective: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'Effective permissions represent all the permissions that a user has for this entity. These include any implied permissions (e.g., EDIT implies VIEW) or inherited permissions from the parent entity. Effective permissions are read-only.',
              readOnly: true,
            }),
          ),
          local: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'Permissions that a user has been assigned at this very level. Does not include any implied or inherited permissions. Local permissions are modifiable.',
            }),
          ),
        },
        { description: 'Permissions the user has for this entity.' },
      ),
    ),
    selfLink: Type.Optional(Type.String({ description: 'Self link for this resource.' })),
    userRef: Type.Optional(UserRefSchema),
  },
  {
    ref: 'EntityUserLink',
    description:
      'JSON template for an Analytics Entity-User Link. Returns permissions that a user has for an entity.',
  },
)

export type EntityUserLink = Static<typeof EntityUserLinkSchema>

export const EntityUserLinksSchema = Type.Object(
  {
    items: Type.Optional(
      Type.Array(EntityUserLinkSchema, { description: 'A list of entity user links.' }),
    ),
    itemsPerPage: Type.Optional(
      Type.Integer({
        description:
          'The maximum number of entries the response can contain, regardless of the actual number of entries returned. Its value ranges from 1 to 1000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
      }),
    ),
    kind: Type.Optional(
      Type.String({ description: 'Collection type.', default: 'analytics#entityUserLinks' }),
    ),
    nextLink: Type.Optional(Type.String({ description: 'Next link for this account collection.' })),
    previousLink: Type.Optional(
      Type.String({ description: 'Previous link for this account collection.' }),
    ),
    startIndex: Type.Optional(
      Type.Integer({
        description:
          'The starting index of the entries, which is 1 by default or otherwise specified by the start-index query parameter.',
      }),
    ),
    totalResults: Type.Optional(
      Type.Integer({
        description:
          'The total number of results for the query, regardless of the number of results in the response.',
      }),
    ),
  },
  {
    ref: 'EntityUserLinks',
    description:
      'An entity user link collection provides a list of Analytics ACL links Each resource in this collection corresponds to a single link.',
  },
)

export type EntityUserLinks = Static<typeof EntityUserLinksSchema>

export const ExperimentSchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.String({
        description: 'Account ID to which this experiment belongs. This field is read-only.',
      }),
    ),
    created: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Time the experiment was created. This field is read-only.',
      }),
    ),
    description: Type.Optional(Type.String({ description: 'Notes about this experiment.' })),
    editableInGaUi: Type.Optional(
      Type.Boolean({
        description:
          'If true, the end user will be able to edit the experiment via the Google Analytics user interface.',
      }),
    ),
    endTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The ending time of the experiment (the time the status changed from RUNNING to ENDED). This field is present only if the experiment has ended. This field is read-only.',
      }),
    ),
    equalWeighting: Type.Optional(
      Type.Boolean({
        description:
          'Boolean specifying whether to distribute traffic evenly across all variations. If the value is False, content experiments follows the default behavior of adjusting traffic dynamically based on variation performance. Optional -- defaults to False. This field may not be changed for an experiment whose status is ENDED.',
      }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'Experiment ID. Required for patch and update. Disallowed for create.',
      }),
    ),
    internalWebPropertyId: Type.Optional(
      Type.String({
        description:
          'Internal ID for the web property to which this experiment belongs. This field is read-only.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description: 'Resource type for an Analytics experiment. This field is read-only.',
        default: 'analytics#experiment',
      }),
    ),
    minimumExperimentLengthInDays: Type.Optional(
      Type.Integer({
        description:
          'An integer number in [3, 90]. Specifies the minimum length of the experiment. Can be changed for a running experiment. This field may not be changed for an experiments whose status is ENDED.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Experiment name. This field may not be changed for an experiment whose status is ENDED. This field is required when creating an experiment.',
      }),
    ),
    objectiveMetric: Type.Optional(
      Type.String({
        description:
          'The metric that the experiment is optimizing. Valid values: "ga:goal(n)Completions", "ga:adsenseAdsClicks", "ga:adsenseAdsViewed", "ga:adsenseRevenue", "ga:bounces", "ga:pageviews", "ga:sessionDuration", "ga:transactions", "ga:transactionRevenue". This field is required if status is "RUNNING" and servingFramework is one of "REDIRECT" or "API".',
      }),
    ),
    optimizationType: Type.Optional(
      Type.String({
        description:
          'Whether the objectiveMetric should be minimized or maximized. Possible values: "MAXIMUM", "MINIMUM". Optional--defaults to "MAXIMUM". Cannot be specified without objectiveMetric. Cannot be modified when status is "RUNNING" or "ENDED".',
      }),
    ),
    parentLink: Type.Optional(
      Type.Object(
        {
          href: Type.Optional(
            Type.String({
              description:
                'Link to the view (profile) to which this experiment belongs. This field is read-only.',
            }),
          ),
          type: Type.Optional(
            Type.String({
              description: 'Value is "analytics#profile". This field is read-only.',
              default: 'analytics#profile',
            }),
          ),
        },
        {
          description:
            'Parent link for an experiment. Points to the view (profile) to which this experiment belongs.',
        },
      ),
    ),
    profileId: Type.Optional(
      Type.String({
        description: 'View (Profile) ID to which this experiment belongs. This field is read-only.',
      }),
    ),
    reasonExperimentEnded: Type.Optional(
      Type.String({
        description:
          'Why the experiment ended. Possible values: "STOPPED_BY_USER", "WINNER_FOUND", "EXPERIMENT_EXPIRED", "ENDED_WITH_NO_WINNER", "GOAL_OBJECTIVE_CHANGED". "ENDED_WITH_NO_WINNER" means that the experiment didn\'t expire but no winner was projected to be found. If the experiment status is changed via the API to ENDED this field is set to STOPPED_BY_USER. This field is read-only.',
      }),
    ),
    rewriteVariationUrlsAsOriginal: Type.Optional(
      Type.Boolean({
        description:
          'Boolean specifying whether variations URLS are rewritten to match those of the original. This field may not be changed for an experiments whose status is ENDED.',
      }),
    ),
    selfLink: Type.Optional(
      Type.String({ description: 'Link for this experiment. This field is read-only.' }),
    ),
    servingFramework: Type.Optional(
      Type.String({
        description:
          'The framework used to serve the experiment variations and evaluate the results. One of:  \n- REDIRECT: Google Analytics redirects traffic to different variation pages, reports the chosen variation and evaluates the results.\n- API: Google Analytics chooses and reports the variation to serve and evaluates the results; the caller is responsible for serving the selected variation.\n- EXTERNAL: The variations will be served externally and the chosen variation reported to Google Analytics. The caller is responsible for serving the selected variation and evaluating the results.',
      }),
    ),
    snippet: Type.Optional(
      Type.String({
        description:
          'The snippet of code to include on the control page(s). This field is read-only.',
      }),
    ),
    startTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The starting time of the experiment (the time the status changed from READY_TO_RUN to RUNNING). This field is present only if the experiment has started. This field is read-only.',
      }),
    ),
    status: Type.Optional(
      Type.String({
        description:
          'Experiment status. Possible values: "DRAFT", "READY_TO_RUN", "RUNNING", "ENDED". Experiments can be created in the "DRAFT", "READY_TO_RUN" or "RUNNING" state. This field is required when creating an experiment.',
      }),
    ),
    trafficCoverage: Type.Optional(
      Type.Number({
        description:
          'A floating-point number in (0, 1]. Specifies the fraction of the traffic that participates in the experiment. Can be changed for a running experiment. This field may not be changed for an experiments whose status is ENDED.',
      }),
    ),
    updated: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Time the experiment was last modified. This field is read-only.',
      }),
    ),
    variations: Type.Optional(
      Type.Array(
        Type.Object({
          name: Type.Optional(
            Type.String({
              description:
                'The name of the variation. This field is required when creating an experiment. This field may not be changed for an experiment whose status is ENDED.',
            }),
          ),
          status: Type.Optional(
            Type.String({
              description:
                'Status of the variation. Possible values: "ACTIVE", "INACTIVE". INACTIVE variations are not served. This field may not be changed for an experiment whose status is ENDED.',
            }),
          ),
          url: Type.Optional(
            Type.String({
              description:
                'The URL of the variation. This field may not be changed for an experiment whose status is RUNNING or ENDED.',
            }),
          ),
          weight: Type.Optional(
            Type.Number({
              description:
                'Weight that this variation should receive. Only present if the experiment is running. This field is read-only.',
            }),
          ),
          won: Type.Optional(
            Type.Boolean({
              description:
                'True if the experiment has ended and this variation performed (statistically) significantly better than the original. This field is read-only.',
            }),
          ),
        }),
        {
          description:
            'Array of variations. The first variation in the array is the original. The number of variations may not change once an experiment is in the RUNNING state. At least two variations are required before status can be set to RUNNING.',
        },
      ),
    ),
    webPropertyId: Type.Optional(
      Type.String({
        description:
          'Web property ID to which this experiment belongs. The web property ID is of the form UA-XXXXX-YY. This field is read-only.',
      }),
    ),
    winnerConfidenceLevel: Type.Optional(
      Type.Number({
        description:
          'A floating-point number in (0, 1). Specifies the necessary confidence level to choose a winner. This field may not be changed for an experiments whose status is ENDED.',
      }),
    ),
    winnerFound: Type.Optional(
      Type.Boolean({
        description:
          'Boolean specifying whether a winner has been found for this experiment. This field is read-only.',
      }),
    ),
  },
  { ref: 'Experiment', description: 'JSON template for Analytics experiment resource.' },
)

export type Experiment = Static<typeof ExperimentSchema>

export const ExperimentsSchema = Type.Object(
  {
    items: Type.Optional(Type.Array(ExperimentSchema, { description: 'A list of experiments.' })),
    itemsPerPage: Type.Optional(
      Type.Integer({
        description:
          'The maximum number of resources the response can contain, regardless of the actual number of resources returned. Its value ranges from 1 to 1000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
      }),
    ),
    kind: Type.Optional(
      Type.String({ description: 'Collection type.', default: 'analytics#experiments' }),
    ),
    nextLink: Type.Optional(
      Type.String({ description: 'Link to next page for this experiment collection.' }),
    ),
    previousLink: Type.Optional(
      Type.String({ description: 'Link to previous page for this experiment collection.' }),
    ),
    startIndex: Type.Optional(
      Type.Integer({
        description:
          'The starting index of the resources, which is 1 by default or otherwise specified by the start-index query parameter.',
      }),
    ),
    totalResults: Type.Optional(
      Type.Integer({
        description:
          'The total number of results for the query, regardless of the number of resources in the result.',
      }),
    ),
    username: Type.Optional(Type.String({ description: 'Email ID of the authenticated user' })),
  },
  {
    ref: 'Experiments',
    description:
      'An experiment collection lists Analytics experiments to which the user has access. Each view (profile) can have a set of experiments. Each resource in the Experiment collection corresponds to a single Analytics experiment.',
  },
)

export type Experiments = Static<typeof ExperimentsSchema>

export const FilterExpressionSchema = Type.Object(
  {
    caseSensitive: Type.Optional(
      Type.Boolean({ description: 'Determines if the filter is case sensitive.' }),
    ),
    expressionValue: Type.Optional(Type.String({ description: 'Filter expression value' })),
    field: Type.Optional(
      Type.String({
        description:
          'Field to filter. Possible values:  \n- Content and Traffic  \n- PAGE_REQUEST_URI, \n- PAGE_HOSTNAME, \n- PAGE_TITLE, \n- REFERRAL, \n- COST_DATA_URI (Campaign target URL), \n- HIT_TYPE, \n- INTERNAL_SEARCH_TERM, \n- INTERNAL_SEARCH_TYPE, \n- SOURCE_PROPERTY_TRACKING_ID,   \n- Campaign or AdGroup  \n- CAMPAIGN_SOURCE, \n- CAMPAIGN_MEDIUM, \n- CAMPAIGN_NAME, \n- CAMPAIGN_AD_GROUP, \n- CAMPAIGN_TERM, \n- CAMPAIGN_CONTENT, \n- CAMPAIGN_CODE, \n- CAMPAIGN_REFERRAL_PATH,   \n- E-Commerce  \n- TRANSACTION_COUNTRY, \n- TRANSACTION_REGION, \n- TRANSACTION_CITY, \n- TRANSACTION_AFFILIATION (Store or order location), \n- ITEM_NAME, \n- ITEM_CODE, \n- ITEM_VARIATION, \n- TRANSACTION_ID, \n- TRANSACTION_CURRENCY_CODE, \n- PRODUCT_ACTION_TYPE,   \n- Audience/Users  \n- BROWSER, \n- BROWSER_VERSION, \n- BROWSER_SIZE, \n- PLATFORM, \n- PLATFORM_VERSION, \n- LANGUAGE, \n- SCREEN_RESOLUTION, \n- SCREEN_COLORS, \n- JAVA_ENABLED (Boolean Field), \n- FLASH_VERSION, \n- GEO_SPEED (Connection speed), \n- VISITOR_TYPE, \n- GEO_ORGANIZATION (ISP organization), \n- GEO_DOMAIN, \n- GEO_IP_ADDRESS, \n- GEO_IP_VERSION,   \n- Location  \n- GEO_COUNTRY, \n- GEO_REGION, \n- GEO_CITY,   \n- Event  \n- EVENT_CATEGORY, \n- EVENT_ACTION, \n- EVENT_LABEL,   \n- Other  \n- CUSTOM_FIELD_1, \n- CUSTOM_FIELD_2, \n- USER_DEFINED_VALUE,   \n- Application  \n- APP_ID, \n- APP_INSTALLER_ID, \n- APP_NAME, \n- APP_VERSION, \n- SCREEN, \n- IS_APP (Boolean Field), \n- IS_FATAL_EXCEPTION (Boolean Field), \n- EXCEPTION_DESCRIPTION,   \n- Mobile device  \n- IS_MOBILE (Boolean Field, Deprecated. Use DEVICE_CATEGORY=mobile), \n- IS_TABLET (Boolean Field, Deprecated. Use DEVICE_CATEGORY=tablet), \n- DEVICE_CATEGORY, \n- MOBILE_HAS_QWERTY_KEYBOARD (Boolean Field), \n- MOBILE_HAS_NFC_SUPPORT (Boolean Field), \n- MOBILE_HAS_CELLULAR_RADIO (Boolean Field), \n- MOBILE_HAS_WIFI_SUPPORT (Boolean Field), \n- MOBILE_BRAND_NAME, \n- MOBILE_MODEL_NAME, \n- MOBILE_MARKETING_NAME, \n- MOBILE_POINTING_METHOD,   \n- Social  \n- SOCIAL_NETWORK, \n- SOCIAL_ACTION, \n- SOCIAL_ACTION_TARGET,   \n- Custom dimension  \n- CUSTOM_DIMENSION (See accompanying field index),',
      }),
    ),
    fieldIndex: Type.Optional(
      Type.Integer({
        description:
          'The Index of the custom dimension. Set only if the field is a is CUSTOM_DIMENSION.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description: 'Kind value for filter expression',
        default: 'analytics#filterExpression',
      }),
    ),
    matchType: Type.Optional(
      Type.String({
        description:
          'Match type for this filter. Possible values are BEGINS_WITH, EQUAL, ENDS_WITH, CONTAINS, or MATCHES. GEO_DOMAIN, GEO_IP_ADDRESS, PAGE_REQUEST_URI, or PAGE_HOSTNAME filters can use any match type; all other filters must use MATCHES.',
      }),
    ),
  },
  { ref: 'FilterExpression', description: 'JSON template for an Analytics filter expression.' },
)

export type FilterExpression = Static<typeof FilterExpressionSchema>

export const FilterSchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.String({ description: 'Account ID to which this filter belongs.' }),
    ),
    advancedDetails: Type.Optional(
      Type.Object(
        {
          caseSensitive: Type.Optional(
            Type.Boolean({
              description: 'Indicates if the filter expressions are case sensitive.',
            }),
          ),
          extractA: Type.Optional(
            Type.String({ description: 'Expression to extract from field A.' }),
          ),
          extractB: Type.Optional(
            Type.String({ description: 'Expression to extract from field B.' }),
          ),
          fieldA: Type.Optional(Type.String({ description: 'Field A.' })),
          fieldAIndex: Type.Optional(
            Type.Integer({
              description:
                'The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.',
            }),
          ),
          fieldARequired: Type.Optional(
            Type.Boolean({ description: 'Indicates if field A is required to match.' }),
          ),
          fieldB: Type.Optional(Type.String({ description: 'Field B.' })),
          fieldBIndex: Type.Optional(
            Type.Integer({
              description:
                'The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.',
            }),
          ),
          fieldBRequired: Type.Optional(
            Type.Boolean({ description: 'Indicates if field B is required to match.' }),
          ),
          outputConstructor: Type.Optional(
            Type.String({ description: 'Expression used to construct the output value.' }),
          ),
          outputToField: Type.Optional(Type.String({ description: 'Output field.' })),
          outputToFieldIndex: Type.Optional(
            Type.Integer({
              description:
                'The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.',
            }),
          ),
          overrideOutputField: Type.Optional(
            Type.Boolean({
              description:
                'Indicates if the existing value of the output field, if any, should be overridden by the output expression.',
            }),
          ),
        },
        { description: 'Details for the filter of the type ADVANCED.' },
      ),
    ),
    created: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Time this filter was created.',
        readOnly: true,
      }),
    ),
    excludeDetails: Type.Optional(FilterExpressionSchema),
    id: Type.Optional(Type.String({ description: 'Filter ID.' })),
    includeDetails: Type.Optional(FilterExpressionSchema),
    kind: Type.Optional(
      Type.String({
        description: 'Resource type for Analytics filter.',
        readOnly: true,
        default: 'analytics#filter',
      }),
    ),
    lowercaseDetails: Type.Optional(
      Type.Object(
        {
          field: Type.Optional(Type.String({ description: 'Field to use in the filter.' })),
          fieldIndex: Type.Optional(
            Type.Integer({
              description:
                'The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.',
            }),
          ),
        },
        { description: 'Details for the filter of the type LOWER.' },
      ),
    ),
    name: Type.Optional(Type.String({ description: 'Name of this filter.' })),
    parentLink: Type.Optional(
      Type.Object(
        {
          href: Type.Optional(
            Type.String({ description: 'Link to the account to which this filter belongs.' }),
          ),
          type: Type.Optional(
            Type.String({
              description: 'Value is "analytics#account".',
              default: 'analytics#account',
            }),
          ),
        },
        {
          description:
            'Parent link for this filter. Points to the account to which this filter belongs.',
        },
      ),
    ),
    searchAndReplaceDetails: Type.Optional(
      Type.Object(
        {
          caseSensitive: Type.Optional(
            Type.Boolean({ description: 'Determines if the filter is case sensitive.' }),
          ),
          field: Type.Optional(Type.String({ description: 'Field to use in the filter.' })),
          fieldIndex: Type.Optional(
            Type.Integer({
              description:
                'The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.',
            }),
          ),
          replaceString: Type.Optional(
            Type.String({ description: 'Term to replace the search term with.' }),
          ),
          searchString: Type.Optional(Type.String({ description: 'Term to search.' })),
        },
        { description: 'Details for the filter of the type SEARCH_AND_REPLACE.' },
      ),
    ),
    selfLink: Type.Optional(Type.String({ description: 'Link for this filter.', readOnly: true })),
    type: Type.Optional(
      Type.String({
        description:
          'Type of this filter. Possible values are INCLUDE, EXCLUDE, LOWERCASE, UPPERCASE, SEARCH_AND_REPLACE and ADVANCED.',
      }),
    ),
    updated: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Time this filter was last modified.',
        readOnly: true,
      }),
    ),
    uppercaseDetails: Type.Optional(
      Type.Object(
        {
          field: Type.Optional(Type.String({ description: 'Field to use in the filter.' })),
          fieldIndex: Type.Optional(
            Type.Integer({
              description:
                'The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.',
            }),
          ),
        },
        { description: 'Details for the filter of the type UPPER.' },
      ),
    ),
  },
  { ref: 'Filter', description: 'JSON template for an Analytics account filter.' },
)

export type Filter = Static<typeof FilterSchema>

export const FilterRefSchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.String({ description: 'Account ID to which this filter belongs.', readOnly: true }),
    ),
    href: Type.Optional(Type.String({ description: 'Link for this filter.' })),
    id: Type.Optional(Type.String({ description: 'Filter ID.' })),
    kind: Type.Optional(
      Type.String({
        description: 'Kind value for filter reference.',
        default: 'analytics#filterRef',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'Name of this filter.', readOnly: true })),
  },
  { ref: 'FilterRef', description: 'JSON template for a profile filter link.' },
)

export type FilterRef = Static<typeof FilterRefSchema>

export const FiltersSchema = Type.Object(
  {
    items: Type.Optional(Type.Array(FilterSchema, { description: 'A list of filters.' })),
    itemsPerPage: Type.Optional(
      Type.Integer({
        description:
          'The maximum number of resources the response can contain, regardless of the actual number of resources returned. Its value ranges from 1 to 1,000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
      }),
    ),
    kind: Type.Optional(
      Type.String({ description: 'Collection type.', default: 'analytics#filters' }),
    ),
    nextLink: Type.Optional(
      Type.String({ description: 'Link to next page for this filter collection.' }),
    ),
    previousLink: Type.Optional(
      Type.String({ description: 'Link to previous page for this filter collection.' }),
    ),
    startIndex: Type.Optional(
      Type.Integer({
        description:
          'The starting index of the resources, which is 1 by default or otherwise specified by the start-index query parameter.',
      }),
    ),
    totalResults: Type.Optional(
      Type.Integer({
        description:
          'The total number of results for the query, regardless of the number of results in the response.',
      }),
    ),
    username: Type.Optional(Type.String({ description: 'Email ID of the authenticated user' })),
  },
  {
    ref: 'Filters',
    description:
      'A filter collection lists filters created by users in an Analytics account. Each resource in the collection corresponds to a filter.',
  },
)

export type Filters = Static<typeof FiltersSchema>

export const GaDataSchema = Type.Object(
  {
    columnHeaders: Type.Optional(
      Type.Array(
        Type.Object({
          columnType: Type.Optional(
            Type.String({ description: 'Column Type. Either DIMENSION or METRIC.' }),
          ),
          dataType: Type.Optional(
            Type.String({
              description:
                'Data type. Dimension column headers have only STRING as the data type. Metric column headers have data types for metric values such as INTEGER, DOUBLE, CURRENCY etc.',
            }),
          ),
          name: Type.Optional(Type.String({ description: 'Column name.' })),
        }),
        {
          description:
            'Column headers that list dimension names followed by the metric names. The order of dimensions and metrics is same as specified in the request.',
        },
      ),
    ),
    containsSampledData: Type.Optional(
      Type.Boolean({ description: 'Determines if Analytics data contains samples.' }),
    ),
    dataLastRefreshed: Type.Optional(
      Type.String({ description: 'The last refreshed time in seconds for Analytics data.' }),
    ),
    dataTable: Type.Optional(
      Type.Object({
        cols: Type.Optional(
          Type.Array(
            Type.Object({
              id: Type.Optional(Type.String()),
              label: Type.Optional(Type.String()),
              type: Type.Optional(Type.String()),
            }),
          ),
        ),
        rows: Type.Optional(
          Type.Array(
            Type.Object({
              c: Type.Optional(Type.Array(Type.Object({ v: Type.Optional(Type.String()) }))),
            }),
          ),
        ),
      }),
    ),
    id: Type.Optional(Type.String({ description: 'Unique ID for this data response.' })),
    itemsPerPage: Type.Optional(
      Type.Integer({
        description:
          'The maximum number of rows the response can contain, regardless of the actual number of rows returned. Its value ranges from 1 to 10,000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
      }),
    ),
    kind: Type.Optional(
      Type.String({ description: 'Resource type.', default: 'analytics#gaData' }),
    ),
    nextLink: Type.Optional(
      Type.String({ description: 'Link to next page for this Analytics data query.' }),
    ),
    previousLink: Type.Optional(
      Type.String({ description: 'Link to previous page for this Analytics data query.' }),
    ),
    profileInfo: Type.Optional(
      Type.Object(
        {
          accountId: Type.Optional(
            Type.String({ description: 'Account ID to which this view (profile) belongs.' }),
          ),
          internalWebPropertyId: Type.Optional(
            Type.String({
              description: 'Internal ID for the web property to which this view (profile) belongs.',
            }),
          ),
          profileId: Type.Optional(Type.String({ description: 'View (Profile) ID.' })),
          profileName: Type.Optional(Type.String({ description: 'View (Profile) name.' })),
          tableId: Type.Optional(Type.String({ description: 'Table ID for view (profile).' })),
          webPropertyId: Type.Optional(
            Type.String({ description: 'Web Property ID to which this view (profile) belongs.' }),
          ),
        },
        {
          description:
            'Information for the view (profile), for which the Analytics data was requested.',
        },
      ),
    ),
    query: Type.Optional(
      Type.Object(
        {
          dimensions: Type.Optional(Type.String({ description: 'List of analytics dimensions.' })),
          'end-date': Type.Optional(Type.String({ description: 'End date.' })),
          filters: Type.Optional(
            Type.String({ description: 'Comma-separated list of dimension or metric filters.' }),
          ),
          ids: Type.Optional(Type.String({ description: 'Unique table ID.' })),
          'max-results': Type.Optional(Type.Integer({ description: 'Maximum results per page.' })),
          metrics: Type.Optional(
            Type.Array(Type.String(), { description: 'List of analytics metrics.' }),
          ),
          samplingLevel: Type.Optional(Type.String({ description: 'Desired sampling level' })),
          segment: Type.Optional(Type.String({ description: 'Analytics advanced segment.' })),
          sort: Type.Optional(
            Type.Array(Type.String(), {
              description: 'List of dimensions or metrics based on which Analytics data is sorted.',
            }),
          ),
          'start-date': Type.Optional(Type.String({ description: 'Start date.' })),
          'start-index': Type.Optional(Type.Integer({ description: 'Start index.' })),
        },
        { description: 'Analytics data request query parameters.' },
      ),
    ),
    rows: Type.Optional(
      Type.Array(Type.Array(Type.String()), {
        description:
          'Analytics data rows, where each row contains a list of dimension values followed by the metric values. The order of dimensions and metrics is same as specified in the request.',
      }),
    ),
    sampleSize: Type.Optional(
      Type.String({ description: 'The number of samples used to calculate the result.' }),
    ),
    sampleSpace: Type.Optional(
      Type.String({
        description: 'Total size of the sample space from which the samples were selected.',
      }),
    ),
    selfLink: Type.Optional(Type.String({ description: 'Link to this page.' })),
    totalResults: Type.Optional(
      Type.Integer({
        description:
          'The total number of rows for the query, regardless of the number of rows in the response.',
      }),
    ),
    totalsForAllResults: Type.Optional(
      Type.Record(
        Type.String(),
        Type.String({
          description:
            'Key-value pair for the total value of a metric. Key is the metric name and the value is the total value for that metric.',
        }),
        {
          description:
            'Total values for the requested metrics over all the results, not just the results returned in this response. The order of the metric totals is same as the metric order specified in the request.',
        },
      ),
    ),
  },
  { ref: 'GaData', description: 'Analytics data for a given view (profile).' },
)

export type GaData = Static<typeof GaDataSchema>

export const GoalSchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.String({ description: 'Account ID to which this goal belongs.' }),
    ),
    active: Type.Optional(Type.Boolean({ description: 'Determines whether this goal is active.' })),
    created: Type.Optional(
      Type.String({ format: 'date-time', description: 'Time this goal was created.' }),
    ),
    eventDetails: Type.Optional(
      Type.Object(
        {
          eventConditions: Type.Optional(
            Type.Array(
              Type.Object({
                comparisonType: Type.Optional(
                  Type.String({
                    description:
                      'Type of comparison. Possible values are LESS_THAN, GREATER_THAN or EQUAL.',
                  }),
                ),
                comparisonValue: Type.Optional(
                  Type.String({ description: 'Value used for this comparison.' }),
                ),
                expression: Type.Optional(
                  Type.String({ description: 'Expression used for this match.' }),
                ),
                matchType: Type.Optional(
                  Type.String({
                    description:
                      'Type of the match to be performed. Possible values are REGEXP, BEGINS_WITH, or EXACT.',
                  }),
                ),
                type: Type.Optional(
                  Type.String({
                    description:
                      'Type of this event condition. Possible values are CATEGORY, ACTION, LABEL, or VALUE.',
                  }),
                ),
              }),
              { description: 'List of event conditions.' },
            ),
          ),
          useEventValue: Type.Optional(
            Type.Boolean({
              description:
                'Determines if the event value should be used as the value for this goal.',
            }),
          ),
        },
        { description: 'Details for the goal of the type EVENT.' },
      ),
    ),
    id: Type.Optional(Type.String({ description: 'Goal ID.' })),
    internalWebPropertyId: Type.Optional(
      Type.String({ description: 'Internal ID for the web property to which this goal belongs.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description: 'Resource type for an Analytics goal.',
        default: 'analytics#goal',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'Goal name.' })),
    parentLink: Type.Optional(
      Type.Object(
        {
          href: Type.Optional(
            Type.String({ description: 'Link to the view (profile) to which this goal belongs.' }),
          ),
          type: Type.Optional(
            Type.String({
              description: 'Value is "analytics#profile".',
              default: 'analytics#profile',
            }),
          ),
        },
        {
          description:
            'Parent link for a goal. Points to the view (profile) to which this goal belongs.',
        },
      ),
    ),
    profileId: Type.Optional(
      Type.String({ description: 'View (Profile) ID to which this goal belongs.' }),
    ),
    selfLink: Type.Optional(Type.String({ description: 'Link for this goal.' })),
    type: Type.Optional(
      Type.String({
        description:
          'Goal type. Possible values are URL_DESTINATION, VISIT_TIME_ON_SITE, VISIT_NUM_PAGES, AND EVENT.',
      }),
    ),
    updated: Type.Optional(
      Type.String({ format: 'date-time', description: 'Time this goal was last modified.' }),
    ),
    urlDestinationDetails: Type.Optional(
      Type.Object(
        {
          caseSensitive: Type.Optional(
            Type.Boolean({
              description:
                'Determines if the goal URL must exactly match the capitalization of visited URLs.',
            }),
          ),
          firstStepRequired: Type.Optional(
            Type.Boolean({ description: 'Determines if the first step in this goal is required.' }),
          ),
          matchType: Type.Optional(
            Type.String({
              description:
                'Match type for the goal URL. Possible values are HEAD, EXACT, or REGEX.',
            }),
          ),
          steps: Type.Optional(
            Type.Array(
              Type.Object({
                name: Type.Optional(Type.String({ description: 'Step name.' })),
                number: Type.Optional(Type.Integer({ description: 'Step number.' })),
                url: Type.Optional(Type.String({ description: 'URL for this step.' })),
              }),
              { description: 'List of steps configured for this goal funnel.' },
            ),
          ),
          url: Type.Optional(Type.String({ description: 'URL for this goal.' })),
        },
        { description: 'Details for the goal of the type URL_DESTINATION.' },
      ),
    ),
    value: Type.Optional(Type.Number({ description: 'Goal value.' })),
    visitNumPagesDetails: Type.Optional(
      Type.Object(
        {
          comparisonType: Type.Optional(
            Type.String({
              description:
                'Type of comparison. Possible values are LESS_THAN, GREATER_THAN, or EQUAL.',
            }),
          ),
          comparisonValue: Type.Optional(
            Type.String({ description: 'Value used for this comparison.' }),
          ),
        },
        { description: 'Details for the goal of the type VISIT_NUM_PAGES.' },
      ),
    ),
    visitTimeOnSiteDetails: Type.Optional(
      Type.Object(
        {
          comparisonType: Type.Optional(
            Type.String({
              description: 'Type of comparison. Possible values are LESS_THAN or GREATER_THAN.',
            }),
          ),
          comparisonValue: Type.Optional(
            Type.String({ description: 'Value used for this comparison.' }),
          ),
        },
        { description: 'Details for the goal of the type VISIT_TIME_ON_SITE.' },
      ),
    ),
    webPropertyId: Type.Optional(
      Type.String({
        description:
          'Web property ID to which this goal belongs. The web property ID is of the form UA-XXXXX-YY.',
      }),
    ),
  },
  { ref: 'Goal', description: 'JSON template for Analytics goal resource.' },
)

export type Goal = Static<typeof GoalSchema>

export const GoalsSchema = Type.Object(
  {
    items: Type.Optional(Type.Array(GoalSchema, { description: 'A list of goals.' })),
    itemsPerPage: Type.Optional(
      Type.Integer({
        description:
          'The maximum number of resources the response can contain, regardless of the actual number of resources returned. Its value ranges from 1 to 1000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
      }),
    ),
    kind: Type.Optional(
      Type.String({ description: 'Collection type.', default: 'analytics#goals' }),
    ),
    nextLink: Type.Optional(
      Type.String({ description: 'Link to next page for this goal collection.' }),
    ),
    previousLink: Type.Optional(
      Type.String({ description: 'Link to previous page for this goal collection.' }),
    ),
    startIndex: Type.Optional(
      Type.Integer({
        description:
          'The starting index of the resources, which is 1 by default or otherwise specified by the start-index query parameter.',
      }),
    ),
    totalResults: Type.Optional(
      Type.Integer({
        description:
          'The total number of results for the query, regardless of the number of resources in the result.',
      }),
    ),
    username: Type.Optional(Type.String({ description: 'Email ID of the authenticated user' })),
  },
  {
    ref: 'Goals',
    description:
      'A goal collection lists Analytics goals to which the user has access. Each view (profile) can have a set of goals. Each resource in the Goal collection corresponds to a single Analytics goal.',
  },
)

export type Goals = Static<typeof GoalsSchema>

export const HashClientIdRequestSchema = Type.Object(
  {
    clientId: Type.Optional(Type.String()),
    kind: Type.Optional(Type.String({ default: 'analytics#hashClientIdRequest' })),
    webPropertyId: Type.Optional(Type.String()),
  },
  {
    ref: 'HashClientIdRequest',
    description: 'JSON template for a hash Client Id request resource.',
  },
)

export type HashClientIdRequest = Static<typeof HashClientIdRequestSchema>

export const HashClientIdResponseSchema = Type.Object(
  {
    clientId: Type.Optional(Type.String()),
    hashedClientId: Type.Optional(Type.String()),
    kind: Type.Optional(Type.String({ default: 'analytics#hashClientIdResponse' })),
    webPropertyId: Type.Optional(Type.String()),
  },
  {
    ref: 'HashClientIdResponse',
    description: 'JSON template for a hash Client Id response resource.',
  },
)

export type HashClientIdResponse = Static<typeof HashClientIdResponseSchema>

export const IncludeConditionsSchema = Type.Object(
  {
    daysToLookBack: Type.Optional(
      Type.Integer({
        description:
          'The look-back window lets you specify a time frame for evaluating the behavior that qualifies users for your audience. For example, if your filters include users from Central Asia, and Transactions Greater than 2, and you set the look-back window to 14 days, then any user from Central Asia whose cumulative transactions exceed 2 during the last 14 days is added to the audience.',
      }),
    ),
    isSmartList: Type.Optional(
      Type.Boolean({
        description:
          'Boolean indicating whether this segment is a smart list. https://support.google.com/analytics/answer/4628577',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description: 'Resource type for include conditions.',
        default: 'analytics#includeConditions',
      }),
    ),
    membershipDurationDays: Type.Optional(
      Type.Integer({
        description: 'Number of days (in the range 1 to 540) a user remains in the audience.',
      }),
    ),
    segment: Type.Optional(
      Type.String({
        description: 'The segment condition that will cause a user to be added to an audience.',
      }),
    ),
  },
  {
    ref: 'IncludeConditions',
    description: 'JSON template for an Analytics Remarketing Include Conditions.',
  },
)

export type IncludeConditions = Static<typeof IncludeConditionsSchema>

export const LinkedForeignAccountSchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.String({ description: 'Account ID to which this linked foreign account belongs.' }),
    ),
    eligibleForSearch: Type.Optional(
      Type.Boolean({
        description: 'Boolean indicating whether this is eligible for search.',
        readOnly: true,
      }),
    ),
    id: Type.Optional(Type.String({ description: 'Entity ad account link ID.' })),
    internalWebPropertyId: Type.Optional(
      Type.String({
        description:
          'Internal ID for the web property to which this linked foreign account belongs.',
        readOnly: true,
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description: 'Resource type for linked foreign account.',
        default: 'analytics#linkedForeignAccount',
      }),
    ),
    linkedAccountId: Type.Optional(
      Type.String({
        description:
          'The foreign account ID. For example the an Google Ads `linkedAccountId` has the following format XXX-XXX-XXXX.',
      }),
    ),
    remarketingAudienceId: Type.Optional(
      Type.String({
        description: 'Remarketing audience ID to which this linked foreign account belongs.',
      }),
    ),
    status: Type.Optional(Type.String({ description: 'The status of this foreign account link.' })),
    type: Type.Optional(
      Type.String({
        description:
          'The type of the foreign account. For example, `ADWORDS_LINKS`, `DBM_LINKS`, `MCC_LINKS` or `OPTIMIZE`.',
      }),
    ),
    webPropertyId: Type.Optional(
      Type.String({
        description:
          'Web property ID of the form UA-XXXXX-YY to which this linked foreign account belongs.',
      }),
    ),
  },
  {
    ref: 'LinkedForeignAccount',
    description: 'JSON template for an Analytics Remarketing Audience Foreign Link.',
  },
)

export type LinkedForeignAccount = Static<typeof LinkedForeignAccountSchema>

export const McfDataSchema = Type.Object(
  {
    columnHeaders: Type.Optional(
      Type.Array(
        Type.Object({
          columnType: Type.Optional(
            Type.String({ description: 'Column Type. Either DIMENSION or METRIC.' }),
          ),
          dataType: Type.Optional(
            Type.String({
              description:
                'Data type. Dimension and metric values data types such as INTEGER, DOUBLE, CURRENCY, MCF_SEQUENCE etc.',
            }),
          ),
          name: Type.Optional(Type.String({ description: 'Column name.' })),
        }),
        {
          description:
            'Column headers that list dimension names followed by the metric names. The order of dimensions and metrics is same as specified in the request.',
        },
      ),
    ),
    containsSampledData: Type.Optional(
      Type.Boolean({ description: 'Determines if the Analytics data contains sampled data.' }),
    ),
    id: Type.Optional(Type.String({ description: 'Unique ID for this data response.' })),
    itemsPerPage: Type.Optional(
      Type.Integer({
        description:
          'The maximum number of rows the response can contain, regardless of the actual number of rows returned. Its value ranges from 1 to 10,000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
      }),
    ),
    kind: Type.Optional(
      Type.String({ description: 'Resource type.', default: 'analytics#mcfData' }),
    ),
    nextLink: Type.Optional(
      Type.String({ description: 'Link to next page for this Analytics data query.' }),
    ),
    previousLink: Type.Optional(
      Type.String({ description: 'Link to previous page for this Analytics data query.' }),
    ),
    profileInfo: Type.Optional(
      Type.Object(
        {
          accountId: Type.Optional(
            Type.String({ description: 'Account ID to which this view (profile) belongs.' }),
          ),
          internalWebPropertyId: Type.Optional(
            Type.String({
              description: 'Internal ID for the web property to which this view (profile) belongs.',
            }),
          ),
          profileId: Type.Optional(Type.String({ description: 'View (Profile) ID.' })),
          profileName: Type.Optional(Type.String({ description: 'View (Profile) name.' })),
          tableId: Type.Optional(Type.String({ description: 'Table ID for view (profile).' })),
          webPropertyId: Type.Optional(
            Type.String({ description: 'Web Property ID to which this view (profile) belongs.' }),
          ),
        },
        {
          description:
            'Information for the view (profile), for which the Analytics data was requested.',
        },
      ),
    ),
    query: Type.Optional(
      Type.Object(
        {
          dimensions: Type.Optional(Type.String({ description: 'List of analytics dimensions.' })),
          'end-date': Type.Optional(Type.String({ description: 'End date.' })),
          filters: Type.Optional(
            Type.String({ description: 'Comma-separated list of dimension or metric filters.' }),
          ),
          ids: Type.Optional(Type.String({ description: 'Unique table ID.' })),
          'max-results': Type.Optional(Type.Integer({ description: 'Maximum results per page.' })),
          metrics: Type.Optional(
            Type.Array(Type.String(), { description: 'List of analytics metrics.' }),
          ),
          samplingLevel: Type.Optional(Type.String({ description: 'Desired sampling level' })),
          segment: Type.Optional(Type.String({ description: 'Analytics advanced segment.' })),
          sort: Type.Optional(
            Type.Array(Type.String(), {
              description: 'List of dimensions or metrics based on which Analytics data is sorted.',
            }),
          ),
          'start-date': Type.Optional(Type.String({ description: 'Start date.' })),
          'start-index': Type.Optional(Type.Integer({ description: 'Start index.' })),
        },
        { description: 'Analytics data request query parameters.' },
      ),
    ),
    rows: Type.Optional(
      Type.Array(
        Type.Array(
          Type.Object(
            {
              conversionPathValue: Type.Optional(
                Type.Array(
                  Type.Object({
                    interactionType: Type.Optional(
                      Type.String({
                        description:
                          'Type of an interaction on conversion path. Such as CLICK, IMPRESSION etc.',
                      }),
                    ),
                    nodeValue: Type.Optional(
                      Type.String({
                        description:
                          'Node value of an interaction on conversion path. Such as source, medium etc.',
                      }),
                    ),
                  }),
                  {
                    description:
                      'A conversion path dimension value, containing a list of interactions with their attributes.',
                  },
                ),
              ),
              primitiveValue: Type.Optional(
                Type.String({
                  description: 'A primitive dimension value. A primitive metric value.',
                }),
              ),
            },
            {
              description:
                'A union object representing a dimension or metric value. Only one of "primitiveValue" or "conversionPathValue" attribute will be populated.',
            },
          ),
        ),
        {
          description:
            'Analytics data rows, where each row contains a list of dimension values followed by the metric values. The order of dimensions and metrics is same as specified in the request.',
        },
      ),
    ),
    sampleSize: Type.Optional(
      Type.String({ description: 'The number of samples used to calculate the result.' }),
    ),
    sampleSpace: Type.Optional(
      Type.String({
        description: 'Total size of the sample space from which the samples were selected.',
      }),
    ),
    selfLink: Type.Optional(Type.String({ description: 'Link to this page.' })),
    totalResults: Type.Optional(
      Type.Integer({
        description:
          'The total number of rows for the query, regardless of the number of rows in the response.',
      }),
    ),
    totalsForAllResults: Type.Optional(
      Type.Record(
        Type.String(),
        Type.String({
          description:
            'Key-value pair for the total value of a metric. Key is the metric name and the value is the total value for that metric.',
        }),
        {
          description:
            'Total values for the requested metrics over all the results, not just the results returned in this response. The order of the metric totals is same as the metric order specified in the request.',
        },
      ),
    ),
  },
  { ref: 'McfData', description: 'Multi-Channel Funnels data for a given view (profile).' },
)

export type McfData = Static<typeof McfDataSchema>

export const ProfileFilterLinkSchema = Type.Object(
  {
    filterRef: Type.Optional(FilterRefSchema),
    id: Type.Optional(Type.String({ description: 'Profile filter link ID.' })),
    kind: Type.Optional(
      Type.String({
        description: 'Resource type for Analytics filter.',
        readOnly: true,
        default: 'analytics#profileFilterLink',
      }),
    ),
    profileRef: Type.Optional(ProfileRefSchema),
    rank: Type.Optional(
      Type.Integer({
        description:
          "The rank of this profile filter link relative to the other filters linked to the same profile.\nFor readonly (i.e., list and get) operations, the rank always starts at 1.\nFor write (i.e., create, update, or delete) operations, you may specify a value between 0 and 255 inclusively, [0, 255]. In order to insert a link at the end of the list, either don't specify a rank or set a rank to a number greater than the largest rank in the list. In order to insert a link to the beginning of the list specify a rank that is less than or equal to 1. The new link will move all existing filters with the same or lower rank down the list. After the link is inserted/updated/deleted all profile filter links will be renumbered starting at 1.",
      }),
    ),
    selfLink: Type.Optional(
      Type.String({ description: 'Link for this profile filter link.', readOnly: true }),
    ),
  },
  { ref: 'ProfileFilterLink', description: 'JSON template for an Analytics profile filter link.' },
)

export type ProfileFilterLink = Static<typeof ProfileFilterLinkSchema>

export const ProfileFilterLinksSchema = Type.Object(
  {
    items: Type.Optional(
      Type.Array(ProfileFilterLinkSchema, { description: 'A list of profile filter links.' }),
    ),
    itemsPerPage: Type.Optional(
      Type.Integer({
        description:
          'The maximum number of resources the response can contain, regardless of the actual number of resources returned. Its value ranges from 1 to 1,000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
      }),
    ),
    kind: Type.Optional(
      Type.String({ description: 'Collection type.', default: 'analytics#profileFilterLinks' }),
    ),
    nextLink: Type.Optional(
      Type.String({ description: 'Link to next page for this profile filter link collection.' }),
    ),
    previousLink: Type.Optional(
      Type.String({
        description: 'Link to previous page for this profile filter link collection.',
      }),
    ),
    startIndex: Type.Optional(
      Type.Integer({
        description:
          'The starting index of the resources, which is 1 by default or otherwise specified by the start-index query parameter.',
      }),
    ),
    totalResults: Type.Optional(
      Type.Integer({
        description:
          'The total number of results for the query, regardless of the number of results in the response.',
      }),
    ),
    username: Type.Optional(Type.String({ description: 'Email ID of the authenticated user' })),
  },
  {
    ref: 'ProfileFilterLinks',
    description:
      'A profile filter link collection lists profile filter links between profiles and filters. Each resource in the collection corresponds to a profile filter link.',
  },
)

export type ProfileFilterLinks = Static<typeof ProfileFilterLinksSchema>

export const ProfilesSchema = Type.Object(
  {
    items: Type.Optional(Type.Array(ProfileSchema, { description: 'A list of views (profiles).' })),
    itemsPerPage: Type.Optional(
      Type.Integer({
        description:
          'The maximum number of resources the response can contain, regardless of the actual number of resources returned. Its value ranges from 1 to 1000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
      }),
    ),
    kind: Type.Optional(
      Type.String({ description: 'Collection type.', default: 'analytics#profiles' }),
    ),
    nextLink: Type.Optional(
      Type.String({ description: 'Link to next page for this view (profile) collection.' }),
    ),
    previousLink: Type.Optional(
      Type.String({ description: 'Link to previous page for this view (profile) collection.' }),
    ),
    startIndex: Type.Optional(
      Type.Integer({
        description:
          'The starting index of the resources, which is 1 by default or otherwise specified by the start-index query parameter.',
      }),
    ),
    totalResults: Type.Optional(
      Type.Integer({
        description:
          'The total number of results for the query, regardless of the number of results in the response.',
      }),
    ),
    username: Type.Optional(Type.String({ description: 'Email ID of the authenticated user' })),
  },
  {
    ref: 'Profiles',
    description:
      'A view (profile) collection lists Analytics views (profiles) to which the user has access. Each resource in the collection corresponds to a single Analytics view (profile).',
  },
)

export type Profiles = Static<typeof ProfilesSchema>

export const RealtimeDataSchema = Type.Object(
  {
    columnHeaders: Type.Optional(
      Type.Array(
        Type.Object({
          columnType: Type.Optional(
            Type.String({ description: 'Column Type. Either DIMENSION or METRIC.' }),
          ),
          dataType: Type.Optional(
            Type.String({
              description:
                'Data type. Dimension column headers have only STRING as the data type. Metric column headers have data types for metric values such as INTEGER, DOUBLE, CURRENCY etc.',
            }),
          ),
          name: Type.Optional(Type.String({ description: 'Column name.' })),
        }),
        {
          description:
            'Column headers that list dimension names followed by the metric names. The order of dimensions and metrics is same as specified in the request.',
        },
      ),
    ),
    id: Type.Optional(Type.String({ description: 'Unique ID for this data response.' })),
    kind: Type.Optional(
      Type.String({ description: 'Resource type.', default: 'analytics#realtimeData' }),
    ),
    profileInfo: Type.Optional(
      Type.Object(
        {
          accountId: Type.Optional(
            Type.String({ description: 'Account ID to which this view (profile) belongs.' }),
          ),
          internalWebPropertyId: Type.Optional(
            Type.String({
              description: 'Internal ID for the web property to which this view (profile) belongs.',
            }),
          ),
          profileId: Type.Optional(Type.String({ description: 'View (Profile) ID.' })),
          profileName: Type.Optional(Type.String({ description: 'View (Profile) name.' })),
          tableId: Type.Optional(Type.String({ description: 'Table ID for view (profile).' })),
          webPropertyId: Type.Optional(
            Type.String({ description: 'Web Property ID to which this view (profile) belongs.' }),
          ),
        },
        {
          description:
            'Information for the view (profile), for which the real time data was requested.',
        },
      ),
    ),
    query: Type.Optional(
      Type.Object(
        {
          dimensions: Type.Optional(Type.String({ description: 'List of real time dimensions.' })),
          filters: Type.Optional(
            Type.String({ description: 'Comma-separated list of dimension or metric filters.' }),
          ),
          ids: Type.Optional(Type.String({ description: 'Unique table ID.' })),
          'max-results': Type.Optional(Type.Integer({ description: 'Maximum results per page.' })),
          metrics: Type.Optional(
            Type.Array(Type.String(), { description: 'List of real time metrics.' }),
          ),
          sort: Type.Optional(
            Type.Array(Type.String(), {
              description: 'List of dimensions or metrics based on which real time data is sorted.',
            }),
          ),
        },
        { description: 'Real time data request query parameters.' },
      ),
    ),
    rows: Type.Optional(
      Type.Array(Type.Array(Type.String()), {
        description:
          'Real time data rows, where each row contains a list of dimension values followed by the metric values. The order of dimensions and metrics is same as specified in the request.',
      }),
    ),
    selfLink: Type.Optional(Type.String({ description: 'Link to this page.' })),
    totalResults: Type.Optional(
      Type.Integer({
        description:
          'The total number of rows for the query, regardless of the number of rows in the response.',
      }),
    ),
    totalsForAllResults: Type.Optional(
      Type.Record(
        Type.String(),
        Type.String({
          description:
            'Key-value pair for the total value of a metric. Key is the metric name and the value is the total value for that metric.',
        }),
        {
          description:
            'Total values for the requested metrics over all the results, not just the results returned in this response. The order of the metric totals is same as the metric order specified in the request.',
        },
      ),
    ),
  },
  { ref: 'RealtimeData', description: 'Real time data for a given view (profile).' },
)

export type RealtimeData = Static<typeof RealtimeDataSchema>

export const RemarketingAudienceSchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.String({ description: 'Account ID to which this remarketing audience belongs.' }),
    ),
    audienceDefinition: Type.Optional(
      Type.Object(
        { includeConditions: Type.Optional(IncludeConditionsSchema) },
        {
          description:
            'The simple audience definition that will cause a user to be added to an audience.',
        },
      ),
    ),
    audienceType: Type.Optional(
      Type.String({ description: 'The type of audience, either SIMPLE or STATE_BASED.' }),
    ),
    created: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Time this remarketing audience was created.',
        readOnly: true,
      }),
    ),
    description: Type.Optional(
      Type.String({ description: 'The description of this remarketing audience.', readOnly: true }),
    ),
    id: Type.Optional(Type.String({ description: 'Remarketing Audience ID.' })),
    internalWebPropertyId: Type.Optional(
      Type.String({
        description: 'Internal ID for the web property to which this remarketing audience belongs.',
        readOnly: true,
      }),
    ),
    kind: Type.Optional(
      Type.String({ description: 'Collection type.', default: 'analytics#remarketingAudience' }),
    ),
    linkedAdAccounts: Type.Optional(
      Type.Array(LinkedForeignAccountSchema, {
        description:
          'The linked ad accounts associated with this remarketing audience. A remarketing audience can have only one linkedAdAccount currently.',
      }),
    ),
    linkedViews: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The views (profiles) that this remarketing audience is linked to.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of this remarketing audience.' })),
    stateBasedAudienceDefinition: Type.Optional(
      Type.Object(
        {
          excludeConditions: Type.Optional(
            Type.Object(
              {
                exclusionDuration: Type.Optional(
                  Type.String({
                    description: 'Whether to make the exclusion TEMPORARY or PERMANENT.',
                  }),
                ),
                segment: Type.Optional(
                  Type.String({
                    description:
                      'The segment condition that will cause a user to be removed from an audience.',
                  }),
                ),
              },
              { description: 'Defines the conditions to exclude users from the audience.' },
            ),
          ),
          includeConditions: Type.Optional(IncludeConditionsSchema),
        },
        {
          description:
            'A state based audience definition that will cause a user to be added or removed from an audience.',
        },
      ),
    ),
    updated: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Time this remarketing audience was last modified.',
        readOnly: true,
      }),
    ),
    webPropertyId: Type.Optional(
      Type.String({
        description:
          'Web property ID of the form UA-XXXXX-YY to which this remarketing audience belongs.',
      }),
    ),
  },
  {
    ref: 'RemarketingAudience',
    description: 'JSON template for an Analytics remarketing audience.',
  },
)

export type RemarketingAudience = Static<typeof RemarketingAudienceSchema>

export const RemarketingAudiencesSchema = Type.Object(
  {
    items: Type.Optional(
      Type.Array(RemarketingAudienceSchema, { description: 'A list of remarketing audiences.' }),
    ),
    itemsPerPage: Type.Optional(
      Type.Integer({
        description:
          'The maximum number of resources the response can contain, regardless of the actual number of resources returned. Its value ranges from 1 to 1000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
      }),
    ),
    kind: Type.Optional(
      Type.String({ description: 'Collection type.', default: 'analytics#remarketingAudiences' }),
    ),
    nextLink: Type.Optional(
      Type.String({ description: 'Link to next page for this remarketing audience collection.' }),
    ),
    previousLink: Type.Optional(
      Type.String({ description: 'Link to previous page for this view (profile) collection.' }),
    ),
    startIndex: Type.Optional(
      Type.Integer({
        description:
          'The starting index of the resources, which is 1 by default or otherwise specified by the start-index query parameter.',
      }),
    ),
    totalResults: Type.Optional(
      Type.Integer({
        description:
          'The total number of results for the query, regardless of the number of results in the response.',
      }),
    ),
    username: Type.Optional(Type.String({ description: 'Email ID of the authenticated user' })),
  },
  {
    ref: 'RemarketingAudiences',
    description:
      'A remarketing audience collection lists Analytics remarketing audiences to which the user has access. Each resource in the collection corresponds to a single Analytics remarketing audience.',
  },
)

export type RemarketingAudiences = Static<typeof RemarketingAudiencesSchema>

export const SegmentSchema = Type.Object(
  {
    created: Type.Optional(
      Type.String({ format: 'date-time', description: 'Time the segment was created.' }),
    ),
    definition: Type.Optional(Type.String({ description: 'Segment definition.' })),
    id: Type.Optional(Type.String({ description: 'Segment ID.' })),
    kind: Type.Optional(
      Type.String({
        description: 'Resource type for Analytics segment.',
        default: 'analytics#segment',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'Segment name.' })),
    segmentId: Type.Optional(
      Type.String({
        description: "Segment ID. Can be used with the 'segment' parameter in Core Reporting API.",
      }),
    ),
    selfLink: Type.Optional(Type.String({ description: 'Link for this segment.' })),
    type: Type.Optional(
      Type.String({
        description: 'Type for a segment. Possible values are "BUILT_IN" or "CUSTOM".',
      }),
    ),
    updated: Type.Optional(
      Type.String({ format: 'date-time', description: 'Time the segment was last modified.' }),
    ),
  },
  { ref: 'Segment', description: 'JSON template for an Analytics segment.' },
)

export type Segment = Static<typeof SegmentSchema>

export const SegmentsSchema = Type.Object(
  {
    items: Type.Optional(Type.Array(SegmentSchema, { description: 'A list of segments.' })),
    itemsPerPage: Type.Optional(
      Type.Integer({
        description:
          'The maximum number of resources the response can contain, regardless of the actual number of resources returned. Its value ranges from 1 to 1000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
      }),
    ),
    kind: Type.Optional(
      Type.String({ description: 'Collection type for segments.', default: 'analytics#segments' }),
    ),
    nextLink: Type.Optional(
      Type.String({ description: 'Link to next page for this segment collection.' }),
    ),
    previousLink: Type.Optional(
      Type.String({ description: 'Link to previous page for this segment collection.' }),
    ),
    startIndex: Type.Optional(
      Type.Integer({
        description:
          'The starting index of the resources, which is 1 by default or otherwise specified by the start-index query parameter.',
      }),
    ),
    totalResults: Type.Optional(
      Type.Integer({
        description:
          'The total number of results for the query, regardless of the number of results in the response.',
      }),
    ),
    username: Type.Optional(Type.String({ description: 'Email ID of the authenticated user' })),
  },
  {
    ref: 'Segments',
    description:
      'An segment collection lists Analytics segments that the user has access to. Each resource in the collection corresponds to a single Analytics segment.',
  },
)

export type Segments = Static<typeof SegmentsSchema>

export const UnsampledReportSchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.String({ description: 'Account ID to which this unsampled report belongs.' }),
    ),
    cloudStorageDownloadDetails: Type.Optional(
      Type.Object(
        {
          bucketId: Type.Optional(
            Type.String({ description: 'Id of the bucket the file object is stored in.' }),
          ),
          objectId: Type.Optional(
            Type.String({ description: 'Id of the file object containing the report data.' }),
          ),
        },
        {
          description: 'Download details for a file stored in Google Cloud Storage.',
          readOnly: true,
        },
      ),
    ),
    created: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Time this unsampled report was created.',
        readOnly: true,
      }),
    ),
    dimensions: Type.Optional(
      Type.String({ description: 'The dimensions for the unsampled report.' }),
    ),
    downloadType: Type.Optional(
      Type.String({
        description:
          'The type of download you need to use for the report data file. Possible values include `GOOGLE_DRIVE` and `GOOGLE_CLOUD_STORAGE`. If the value is `GOOGLE_DRIVE`, see the `driveDownloadDetails` field. If the value is `GOOGLE_CLOUD_STORAGE`, see the `cloudStorageDownloadDetails` field.',
        readOnly: true,
      }),
    ),
    driveDownloadDetails: Type.Optional(
      Type.Object(
        {
          documentId: Type.Optional(
            Type.String({ description: 'Id of the document/file containing the report data.' }),
          ),
        },
        { description: 'Download details for a file stored in Google Drive.', readOnly: true },
      ),
    ),
    'end-date': Type.Optional(
      Type.String({ description: 'The end date for the unsampled report.' }),
    ),
    filters: Type.Optional(Type.String({ description: 'The filters for the unsampled report.' })),
    id: Type.Optional(Type.String({ description: 'Unsampled report ID.' })),
    kind: Type.Optional(
      Type.String({
        description: 'Resource type for an Analytics unsampled report.',
        readOnly: true,
        default: 'analytics#unsampledReport',
      }),
    ),
    metrics: Type.Optional(Type.String({ description: 'The metrics for the unsampled report.' })),
    profileId: Type.Optional(
      Type.String({ description: 'View (Profile) ID to which this unsampled report belongs.' }),
    ),
    segment: Type.Optional(Type.String({ description: 'The segment for the unsampled report.' })),
    selfLink: Type.Optional(
      Type.String({ description: 'Link for this unsampled report.', readOnly: true }),
    ),
    'start-date': Type.Optional(
      Type.String({ description: 'The start date for the unsampled report.' }),
    ),
    status: Type.Optional(
      Type.String({
        description:
          'Status of this unsampled report. Possible values are PENDING, COMPLETED, or FAILED.',
        readOnly: true,
      }),
    ),
    title: Type.Optional(Type.String({ description: 'Title of the unsampled report.' })),
    updated: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Time this unsampled report was last modified.',
        readOnly: true,
      }),
    ),
    webPropertyId: Type.Optional(
      Type.String({
        description:
          'Web property ID to which this unsampled report belongs. The web property ID is of the form UA-XXXXX-YY.',
      }),
    ),
  },
  { ref: 'UnsampledReport', description: 'JSON template for Analytics unsampled report resource.' },
)

export type UnsampledReport = Static<typeof UnsampledReportSchema>

export const UnsampledReportsSchema = Type.Object(
  {
    items: Type.Optional(
      Type.Array(UnsampledReportSchema, { description: 'A list of unsampled reports.' }),
    ),
    itemsPerPage: Type.Optional(
      Type.Integer({
        description:
          'The maximum number of resources the response can contain, regardless of the actual number of resources returned. Its value ranges from 1 to 1000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
      }),
    ),
    kind: Type.Optional(
      Type.String({ description: 'Collection type.', default: 'analytics#unsampledReports' }),
    ),
    nextLink: Type.Optional(
      Type.String({ description: 'Link to next page for this unsampled report collection.' }),
    ),
    previousLink: Type.Optional(
      Type.String({ description: 'Link to previous page for this unsampled report collection.' }),
    ),
    startIndex: Type.Optional(
      Type.Integer({
        description:
          'The starting index of the resources, which is 1 by default or otherwise specified by the start-index query parameter.',
      }),
    ),
    totalResults: Type.Optional(
      Type.Integer({
        description:
          'The total number of results for the query, regardless of the number of resources in the result.',
      }),
    ),
    username: Type.Optional(Type.String({ description: 'Email ID of the authenticated user' })),
  },
  {
    ref: 'UnsampledReports',
    description:
      'An unsampled report collection lists Analytics unsampled reports to which the user has access. Each view (profile) can have a set of unsampled reports. Each resource in the unsampled report collection corresponds to a single Analytics unsampled report.',
  },
)

export type UnsampledReports = Static<typeof UnsampledReportsSchema>

export const UploadSchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.String({ description: 'Account Id to which this upload belongs.' }),
    ),
    customDataSourceId: Type.Optional(
      Type.String({ description: 'Custom data source Id to which this data import belongs.' }),
    ),
    errors: Type.Optional(
      Type.Array(Type.String(), { description: 'Data import errors collection.' }),
    ),
    id: Type.Optional(Type.String({ description: 'A unique ID for this upload.' })),
    kind: Type.Optional(
      Type.String({
        description: 'Resource type for Analytics upload.',
        default: 'analytics#upload',
      }),
    ),
    status: Type.Optional(
      Type.String({
        description:
          'Upload status. Possible values: PENDING, COMPLETED, FAILED, DELETING, DELETED.',
      }),
    ),
    uploadTime: Type.Optional(
      Type.String({ format: 'date-time', description: 'Time this file is uploaded.' }),
    ),
  },
  { ref: 'Upload', description: 'Metadata returned for an upload operation.' },
)

export type Upload = Static<typeof UploadSchema>

export const UploadsSchema = Type.Object(
  {
    items: Type.Optional(Type.Array(UploadSchema, { description: 'A list of uploads.' })),
    itemsPerPage: Type.Optional(
      Type.Integer({
        description:
          'The maximum number of resources the response can contain, regardless of the actual number of resources returned. Its value ranges from 1 to 1000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
      }),
    ),
    kind: Type.Optional(
      Type.String({ description: 'Collection type.', default: 'analytics#uploads' }),
    ),
    nextLink: Type.Optional(
      Type.String({ description: 'Link to next page for this upload collection.' }),
    ),
    previousLink: Type.Optional(
      Type.String({ description: 'Link to previous page for this upload collection.' }),
    ),
    startIndex: Type.Optional(
      Type.Integer({
        description:
          'The starting index of the resources, which is 1 by default or otherwise specified by the start-index query parameter.',
      }),
    ),
    totalResults: Type.Optional(
      Type.Integer({
        description:
          'The total number of results for the query, regardless of the number of resources in the result.',
      }),
    ),
  },
  {
    ref: 'Uploads',
    description:
      'Upload collection lists Analytics uploads to which the user has access. Each custom data source can have a set of uploads. Each resource in the upload collection corresponds to a single Analytics data upload.',
  },
)

export type Uploads = Static<typeof UploadsSchema>

export const UserDeletionRequestSchema = Type.Object(
  {
    deletionRequestTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'This marks the point in time for which all user data before should be deleted',
        readOnly: true,
      }),
    ),
    firebaseProjectId: Type.Optional(Type.String({ description: 'Firebase Project Id' })),
    id: Type.Optional(
      Type.Object(
        {
          type: Type.Optional(Type.String({ description: 'Type of user' })),
          userId: Type.Optional(Type.String({ description: "The User's id" })),
        },
        { description: 'User ID.' },
      ),
    ),
    kind: Type.Optional(
      Type.String({
        description: 'Value is "analytics#userDeletionRequest".',
        default: 'analytics#userDeletionRequest',
      }),
    ),
    propertyId: Type.Optional(Type.String({ description: 'Property ID' })),
    webPropertyId: Type.Optional(
      Type.String({ description: 'Web property ID of the form UA-XXXXX-YY.' }),
    ),
  },
  {
    ref: 'UserDeletionRequest',
    description: 'JSON template for a user deletion request resource.',
  },
)

export type UserDeletionRequest = Static<typeof UserDeletionRequestSchema>

export const WebpropertiesSchema = Type.Object(
  {
    items: Type.Optional(
      Type.Array(WebpropertySchema, { description: 'A list of web properties.' }),
    ),
    itemsPerPage: Type.Optional(
      Type.Integer({
        description:
          'The maximum number of resources the response can contain, regardless of the actual number of resources returned. Its value ranges from 1 to 1000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
      }),
    ),
    kind: Type.Optional(
      Type.String({ description: 'Collection type.', default: 'analytics#webproperties' }),
    ),
    nextLink: Type.Optional(
      Type.String({ description: 'Link to next page for this web property collection.' }),
    ),
    previousLink: Type.Optional(
      Type.String({ description: 'Link to previous page for this web property collection.' }),
    ),
    startIndex: Type.Optional(
      Type.Integer({
        description:
          'The starting index of the resources, which is 1 by default or otherwise specified by the start-index query parameter.',
      }),
    ),
    totalResults: Type.Optional(
      Type.Integer({
        description:
          'The total number of results for the query, regardless of the number of results in the response.',
      }),
    ),
    username: Type.Optional(Type.String({ description: 'Email ID of the authenticated user' })),
  },
  {
    ref: 'Webproperties',
    description:
      'A web property collection lists Analytics web properties to which the user has access. Each resource in the collection corresponds to a single Analytics web property.',
  },
)

export type Webproperties = Static<typeof WebpropertiesSchema>

export const AltParamsSchema = resolver(toStandardSchemaV1(Type.Literal('json')))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UserIpParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/analytics': 'View and manage your Google Analytics data',
        'https://www.googleapis.com/auth/analytics.edit':
          'Edit Google Analytics management entities',
        'https://www.googleapis.com/auth/analytics.manage.users':
          'Manage Google Analytics Account users by email address',
        'https://www.googleapis.com/auth/analytics.manage.users.readonly':
          'View Google Analytics user permissions',
        'https://www.googleapis.com/auth/analytics.provision':
          'Create a new Google Analytics account along with its default property and view',
        'https://www.googleapis.com/auth/analytics.readonly': 'View your Google Analytics data',
        'https://www.googleapis.com/auth/analytics.user.deletion':
          'Manage Google Analytics user deletion requests',
      },
    },
  },
  type: 'oauth2',
}
export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 authorizationCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/analytics': 'View and manage your Google Analytics data',
        'https://www.googleapis.com/auth/analytics.edit':
          'Edit Google Analytics management entities',
        'https://www.googleapis.com/auth/analytics.manage.users':
          'Manage Google Analytics Account users by email address',
        'https://www.googleapis.com/auth/analytics.manage.users.readonly':
          'View Google Analytics user permissions',
        'https://www.googleapis.com/auth/analytics.provision':
          'Create a new Google Analytics account along with its default property and view',
        'https://www.googleapis.com/auth/analytics.readonly': 'View your Google Analytics data',
        'https://www.googleapis.com/auth/analytics.user.deletion':
          'Manage Google Analytics user deletion requests',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}
