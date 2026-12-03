import { t } from 'elysia'

export const AccountSchema = t.Object(
  {
    childLink: t.Optional(
      t.Object(
        {
          href: t.Optional(
            t.String({ description: 'Link to the list of web properties for this account.' }),
          ),
          type: t.Optional(
            t.String({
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
    created: t.Optional(t.Date({ description: 'Time the account was created.' })),
    id: t.Optional(t.String({ description: 'Account ID.' })),
    kind: t.Optional(
      t.String({
        description: 'Resource type for Analytics account.',
        default: 'analytics#account',
      }),
    ),
    name: t.Optional(t.String({ description: 'Account name.' })),
    permissions: t.Optional(
      t.Object(
        {
          effective: t.ReadonlyOptional(
            t.Array(t.String(), {
              description:
                'All the permissions that the user has for this account. These include any implied permissions (e.g., EDIT implies VIEW).',
              readOnly: true,
            }),
          ),
        },
        { description: 'Permissions the user has for this account.' },
      ),
    ),
    selfLink: t.Optional(t.String({ description: 'Link for this account.' })),
    starred: t.Optional(
      t.Boolean({ description: 'Indicates whether this account is starred or not.' }),
    ),
    updated: t.Optional(t.Date({ description: 'Time the account was last modified.' })),
  },
  { description: 'JSON template for Analytics account entry.' },
)

export const AccountRefSchema = t.Object(
  {
    href: t.Optional(t.String({ description: 'Link for this account.' })),
    id: t.Optional(t.String({ description: 'Account ID.' })),
    kind: t.Optional(
      t.String({ description: 'Analytics account reference.', default: 'analytics#accountRef' }),
    ),
    name: t.Optional(t.String({ description: 'Account name.' })),
  },
  { description: 'JSON template for a linked account.' },
)

export const ProfileSummarySchema = t.Object(
  {
    id: t.Optional(t.String({ description: 'View (profile) ID.' })),
    kind: t.Optional(
      t.String({
        description: 'Resource type for Analytics ProfileSummary.',
        default: 'analytics#profileSummary',
      }),
    ),
    name: t.Optional(t.String({ description: 'View (profile) name.' })),
    starred: t.Optional(
      t.Boolean({ description: 'Indicates whether this view (profile) is starred or not.' }),
    ),
    type: t.Optional(
      t.String({ description: 'View (Profile) type. Supported types: WEB or APP.' }),
    ),
  },
  {
    description:
      'JSON template for an Analytics ProfileSummary. ProfileSummary returns basic information (i.e., summary) for a profile.',
  },
)

export const WebPropertySummarySchema = t.Object(
  {
    id: t.Optional(t.String({ description: 'Web property ID of the form UA-XXXXX-YY.' })),
    internalWebPropertyId: t.Optional(
      t.String({ description: 'Internal ID for this web property.' }),
    ),
    kind: t.Optional(
      t.String({
        description: 'Resource type for Analytics WebPropertySummary.',
        default: 'analytics#webPropertySummary',
      }),
    ),
    level: t.Optional(
      t.String({
        description: 'Level for this web property. Possible values are STANDARD or PREMIUM.',
      }),
    ),
    name: t.Optional(t.String({ description: 'Web property name.' })),
    profiles: t.Optional(
      t.Array(ProfileSummarySchema, { description: 'List of profiles under this web property.' }),
    ),
    starred: t.Optional(
      t.Boolean({ description: 'Indicates whether this web property is starred or not.' }),
    ),
    websiteUrl: t.Optional(t.String({ description: 'Website url for this web property.' })),
  },
  {
    description:
      'JSON template for an Analytics WebPropertySummary. WebPropertySummary returns basic information (i.e., summary) for a web property.',
  },
)

export const AccountSummarySchema = t.Object(
  {
    id: t.Optional(t.String({ description: 'Account ID.' })),
    kind: t.Optional(
      t.String({
        description: 'Resource type for Analytics AccountSummary.',
        default: 'analytics#accountSummary',
      }),
    ),
    name: t.Optional(t.String({ description: 'Account name.' })),
    starred: t.Optional(
      t.Boolean({ description: 'Indicates whether this account is starred or not.' }),
    ),
    webProperties: t.Optional(
      t.Array(WebPropertySummarySchema, {
        description: 'List of web properties under this account.',
      }),
    ),
  },
  {
    description:
      'JSON template for an Analytics AccountSummary. An AccountSummary is a lightweight tree comprised of properties/profiles.',
  },
)

export const AccountSummariesSchema = t.Object(
  {
    items: t.Optional(
      t.Array(AccountSummarySchema, { description: 'A list of AccountSummaries.' }),
    ),
    itemsPerPage: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The maximum number of resources the response can contain, regardless of the actual number of resources returned. Its value ranges from 1 to 1000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
      }),
    ),
    kind: t.Optional(
      t.String({ description: 'Collection type.', default: 'analytics#accountSummaries' }),
    ),
    nextLink: t.Optional(
      t.String({ description: 'Link to next page for this AccountSummary collection.' }),
    ),
    previousLink: t.Optional(
      t.String({ description: 'Link to previous page for this AccountSummary collection.' }),
    ),
    startIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The starting index of the resources, which is 1 by default or otherwise specified by the start-index query parameter.',
      }),
    ),
    totalResults: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The total number of results for the query, regardless of the number of results in the response.',
      }),
    ),
    username: t.Optional(t.String({ description: 'Email ID of the authenticated user' })),
  },
  {
    description:
      'An AccountSummary collection lists a summary of accounts, properties and views (profiles) to which the user has access. Each resource in the collection corresponds to a single AccountSummary.',
  },
)

export const ProfileSchema = t.Object(
  {
    accountId: t.Optional(
      t.String({ description: 'Account ID to which this view (profile) belongs.' }),
    ),
    botFilteringEnabled: t.Optional(
      t.Boolean({
        description: 'Indicates whether bot filtering is enabled for this view (profile).',
      }),
    ),
    childLink: t.Optional(
      t.Object(
        {
          href: t.Optional(
            t.String({ description: 'Link to the list of goals for this view (profile).' }),
          ),
          type: t.Optional(
            t.String({ description: 'Value is "analytics#goals".', default: 'analytics#goals' }),
          ),
        },
        {
          description:
            'Child link for this view (profile). Points to the list of goals for this view (profile).',
        },
      ),
    ),
    created: t.ReadonlyOptional(
      t.Date({ description: 'Time this view (profile) was created.', readOnly: true }),
    ),
    currency: t.Optional(
      t.String({
        description:
          'The currency type associated with this view (profile), defaults to USD. The supported values are:\nUSD, JPY, EUR, GBP, AUD, KRW, BRL, CNY, DKK, RUB, SEK, NOK, PLN, TRY, TWD, HKD, THB, IDR, ARS, MXN, VND, PHP, INR, CHF, CAD, CZK, NZD, HUF, BGN, LTL, ZAR, UAH, AED, BOB, CLP, COP, EGP, HRK, ILS, MAD, MYR, PEN, PKR, RON, RSD, SAR, SGD, VEF, LVL',
      }),
    ),
    defaultPage: t.Optional(t.String({ description: 'Default page for this view (profile).' })),
    eCommerceTracking: t.Optional(
      t.Boolean({
        description: 'Indicates whether ecommerce tracking is enabled for this view (profile).',
      }),
    ),
    enhancedECommerceTracking: t.Optional(
      t.Boolean({
        description:
          'Indicates whether enhanced ecommerce tracking is enabled for this view (profile). This property can only be enabled if ecommerce tracking is enabled.',
      }),
    ),
    excludeQueryParameters: t.Optional(
      t.String({ description: 'The query parameters that are excluded from this view (profile).' }),
    ),
    id: t.Optional(t.String({ description: 'View (Profile) ID.' })),
    internalWebPropertyId: t.ReadonlyOptional(
      t.String({
        description: 'Internal ID for the web property to which this view (profile) belongs.',
        readOnly: true,
      }),
    ),
    kind: t.ReadonlyOptional(
      t.String({
        description: 'Resource type for Analytics view (profile).',
        default: 'analytics#profile',
        readOnly: true,
      }),
    ),
    name: t.Optional(t.String({ description: 'Name of this view (profile).' })),
    parentLink: t.Optional(
      t.Object(
        {
          href: t.Optional(
            t.String({
              description: 'Link to the web property to which this view (profile) belongs.',
            }),
          ),
          type: t.Optional(
            t.String({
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
    permissions: t.Optional(
      t.Object(
        {
          effective: t.ReadonlyOptional(
            t.Array(t.String(), {
              description:
                'All the permissions that the user has for this view (profile). These include any implied permissions (e.g., EDIT implies VIEW) or inherited permissions from the parent web property.',
              readOnly: true,
            }),
          ),
        },
        { description: 'Permissions the user has for this view (profile).' },
      ),
    ),
    selfLink: t.ReadonlyOptional(
      t.String({ description: 'Link for this view (profile).', readOnly: true }),
    ),
    siteSearchCategoryParameters: t.Optional(
      t.String({ description: 'Site search category parameters for this view (profile).' }),
    ),
    siteSearchQueryParameters: t.Optional(
      t.String({ description: 'The site search query parameters for this view (profile).' }),
    ),
    starred: t.Optional(
      t.Boolean({ description: 'Indicates whether this view (profile) is starred or not.' }),
    ),
    stripSiteSearchCategoryParameters: t.Optional(
      t.Boolean({
        description:
          'Whether or not Analytics will strip search category parameters from the URLs in your reports.',
      }),
    ),
    stripSiteSearchQueryParameters: t.Optional(
      t.Boolean({
        description:
          'Whether or not Analytics will strip search query parameters from the URLs in your reports.',
      }),
    ),
    timezone: t.Optional(
      t.String({
        description:
          'Time zone for which this view (profile) has been configured. Time zones are identified by strings from the TZ database.',
      }),
    ),
    type: t.Optional(
      t.String({ description: 'View (Profile) type. Supported types: WEB or APP.' }),
    ),
    updated: t.ReadonlyOptional(
      t.Date({ description: 'Time this view (profile) was last modified.', readOnly: true }),
    ),
    webPropertyId: t.ReadonlyOptional(
      t.String({
        description:
          'Web property ID of the form UA-XXXXX-YY to which this view (profile) belongs.',
        readOnly: true,
      }),
    ),
    websiteUrl: t.Optional(t.String({ description: 'Website URL for this view (profile).' })),
  },
  { description: 'JSON template for an Analytics view (profile).' },
)

export const WebpropertySchema = t.Object(
  {
    accountId: t.Optional(
      t.String({ description: 'Account ID to which this web property belongs.' }),
    ),
    childLink: t.Optional(
      t.Object(
        {
          href: t.Optional(
            t.String({
              description: 'Link to the list of views (profiles) for this web property.',
            }),
          ),
          type: t.Optional(
            t.String({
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
    created: t.ReadonlyOptional(
      t.Date({ description: 'Time this web property was created.', readOnly: true }),
    ),
    dataRetentionResetOnNewActivity: t.Optional(
      t.Boolean({
        description:
          'Set to true to reset the retention period of the user identifier with each new event from that user (thus setting the expiration date to current time plus retention period).\nSet to false to delete data associated with the user identifier automatically after the rentention period.\nThis property cannot be set on insert.',
      }),
    ),
    dataRetentionTtl: t.Optional(
      t.String({
        description:
          'The length of time for which user and event data is retained.\nThis property cannot be set on insert.',
      }),
    ),
    defaultProfileId: t.Optional(t.String({ description: 'Default view (profile) ID.' })),
    id: t.Optional(t.String({ description: 'Web property ID of the form UA-XXXXX-YY.' })),
    industryVertical: t.Optional(
      t.String({ description: 'The industry vertical/category selected for this web property.' }),
    ),
    internalWebPropertyId: t.ReadonlyOptional(
      t.String({ description: 'Internal ID for this web property.', readOnly: true }),
    ),
    kind: t.ReadonlyOptional(
      t.String({
        description: 'Resource type for Analytics WebProperty.',
        default: 'analytics#webproperty',
        readOnly: true,
      }),
    ),
    level: t.ReadonlyOptional(
      t.String({
        description: 'Level for this web property. Possible values are STANDARD or PREMIUM.',
        readOnly: true,
      }),
    ),
    name: t.Optional(t.String({ description: 'Name of this web property.' })),
    parentLink: t.Optional(
      t.Object(
        {
          href: t.Optional(t.String({ description: 'Link to the account for this web property.' })),
          type: t.Optional(
            t.String({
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
    permissions: t.Optional(
      t.Object(
        {
          effective: t.ReadonlyOptional(
            t.Array(t.String(), {
              description:
                'All the permissions that the user has for this web property. These include any implied permissions (e.g., EDIT implies VIEW) or inherited permissions from the parent account.',
              readOnly: true,
            }),
          ),
        },
        { description: 'Permissions the user has for this web property.' },
      ),
    ),
    profileCount: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'View (Profile) count for this web property.',
        readOnly: true,
      }),
    ),
    selfLink: t.ReadonlyOptional(
      t.String({ description: 'Link for this web property.', readOnly: true }),
    ),
    starred: t.Optional(
      t.Boolean({ description: 'Indicates whether this web property is starred or not.' }),
    ),
    updated: t.ReadonlyOptional(
      t.Date({ description: 'Time this web property was last modified.', readOnly: true }),
    ),
    websiteUrl: t.Optional(t.String({ description: 'Website url for this web property.' })),
  },
  { description: 'JSON template for an Analytics web property.' },
)

export const AccountTicketSchema = t.Object(
  {
    account: t.Optional(AccountSchema),
    id: t.Optional(
      t.String({ description: 'Account ticket ID used to access the account ticket.' }),
    ),
    kind: t.Optional(
      t.String({
        description: 'Resource type for account ticket.',
        default: 'analytics#accountTicket',
      }),
    ),
    profile: t.Optional(ProfileSchema),
    redirectUri: t.Optional(
      t.String({
        description:
          'Redirect URI where the user will be sent after accepting Terms of Service. Must be configured in APIs console as a callback URL.',
      }),
    ),
    webproperty: t.Optional(WebpropertySchema),
  },
  {
    description:
      'JSON template for an Analytics account ticket. The account ticket consists of the ticket ID and the basic information for the account, property and profile.',
  },
)

export const AccountTreeRequestSchema = t.Object(
  {
    accountName: t.Optional(t.String()),
    kind: t.Optional(
      t.String({
        description: 'Resource type for account ticket.',
        default: 'analytics#accountTreeRequest',
      }),
    ),
    profileName: t.Optional(t.String()),
    timezone: t.Optional(t.String()),
    webpropertyName: t.Optional(t.String()),
    websiteUrl: t.Optional(t.String()),
  },
  {
    description:
      'JSON template for an Analytics account tree requests. The account tree request is used in the provisioning api to create an account, property, and view (profile). It contains the basic information required to make these fields.',
  },
)

export const AccountTreeResponseSchema = t.Object(
  {
    account: t.Optional(AccountSchema),
    kind: t.Optional(
      t.String({
        description: 'Resource type for account ticket.',
        default: 'analytics#accountTreeResponse',
      }),
    ),
    profile: t.Optional(ProfileSchema),
    webproperty: t.Optional(WebpropertySchema),
  },
  {
    description:
      'JSON template for an Analytics account tree response. The account tree response is used in the provisioning api to return the result of creating an account, property, and view (profile).',
  },
)

export const AccountsSchema = t.Object(
  {
    items: t.Optional(t.Array(AccountSchema, { description: 'A list of accounts.' })),
    itemsPerPage: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The maximum number of entries the response can contain, regardless of the actual number of entries returned. Its value ranges from 1 to 1000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
      }),
    ),
    kind: t.Optional(t.String({ description: 'Collection type.', default: 'analytics#accounts' })),
    nextLink: t.Optional(t.String({ description: 'Next link for this account collection.' })),
    previousLink: t.Optional(
      t.String({ description: 'Previous link for this account collection.' }),
    ),
    startIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The starting index of the entries, which is 1 by default or otherwise specified by the start-index query parameter.',
      }),
    ),
    totalResults: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The total number of results for the query, regardless of the number of results in the response.',
      }),
    ),
    username: t.Optional(t.String({ description: 'Email ID of the authenticated user' })),
  },
  {
    description:
      'An account collection provides a list of Analytics accounts to which a user has access. The account collection is the entry point to all management information. Each resource in the collection corresponds to a single Analytics account.',
  },
)

export const AdWordsAccountSchema = t.Object(
  {
    autoTaggingEnabled: t.Optional(
      t.Boolean({
        description:
          'True if auto-tagging is enabled on the Google Ads account. Read-only after the insert operation.',
      }),
    ),
    customerId: t.Optional(
      t.String({
        description: 'Customer ID. This field is required when creating a Google Ads link.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description: 'Resource type for Google Ads account.',
        default: 'analytics#adWordsAccount',
      }),
    ),
  },
  { description: 'JSON template for an Google Ads account.' },
)

export const AnalyticsDataimportDeleteUploadDataRequestSchema = t.Object(
  {
    customDataImportUids: t.Optional(
      t.Array(t.String(), { description: 'A list of upload UIDs.' }),
    ),
  },
  { description: 'Request template for the delete upload data request.' },
)

export const ColumnSchema = t.Object(
  {
    attributes: t.Optional(
      t.Record(t.String(), t.String({ description: 'The name of the attribute.' }), {
        description: 'Map of attribute name and value for this column.',
      }),
    ),
    id: t.Optional(t.String({ description: 'Column id.' })),
    kind: t.Optional(
      t.String({ description: 'Resource type for Analytics column.', default: 'analytics#column' }),
    ),
  },
  { description: 'JSON template for a metadata column.' },
)

export const ColumnsSchema = t.Object(
  {
    attributeNames: t.Optional(
      t.Array(t.String(), { description: 'List of attributes names returned by columns.' }),
    ),
    etag: t.Optional(
      t.String({
        description:
          'Etag of collection. This etag can be compared with the last response etag to check if response has changed.',
      }),
    ),
    items: t.Optional(t.Array(ColumnSchema, { description: 'List of columns for a report type.' })),
    kind: t.Optional(t.String({ description: 'Collection type.', default: 'analytics#columns' })),
    totalResults: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Total number of columns returned in the response.',
      }),
    ),
  },
  { description: 'Lists columns (dimensions and metrics) for a particular report type.' },
)

export const CustomDataSourceSchema = t.Object(
  {
    accountId: t.Optional(
      t.String({ description: 'Account ID to which this custom data source belongs.' }),
    ),
    childLink: t.Optional(
      t.Object({
        href: t.Optional(
          t.String({
            description:
              'Link to the list of daily uploads for this custom data source. Link to the list of uploads for this custom data source.',
          }),
        ),
        type: t.Optional(
          t.String({
            description: 'Value is "analytics#dailyUploads". Value is "analytics#uploads".',
          }),
        ),
      }),
    ),
    created: t.Optional(t.Date({ description: 'Time this custom data source was created.' })),
    description: t.Optional(t.String({ description: 'Description of custom data source.' })),
    id: t.Optional(t.String({ description: 'Custom data source ID.' })),
    importBehavior: t.Optional(t.String()),
    kind: t.Optional(
      t.String({
        description: 'Resource type for Analytics custom data source.',
        default: 'analytics#customDataSource',
      }),
    ),
    name: t.Optional(t.String({ description: 'Name of this custom data source.' })),
    parentLink: t.Optional(
      t.Object(
        {
          href: t.Optional(
            t.String({
              description: 'Link to the web property to which this custom data source belongs.',
            }),
          ),
          type: t.Optional(
            t.String({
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
    profilesLinked: t.Optional(
      t.Array(t.String(), {
        description: 'IDs of views (profiles) linked to the custom data source.',
      }),
    ),
    schema: t.Optional(
      t.Array(t.String(), {
        description: 'Collection of schema headers of the custom data source.',
      }),
    ),
    selfLink: t.Optional(t.String({ description: 'Link for this Analytics custom data source.' })),
    type: t.Optional(t.String({ description: 'Type of the custom data source.' })),
    updated: t.Optional(t.Date({ description: 'Time this custom data source was last modified.' })),
    uploadType: t.Optional(t.String({ description: 'Upload type of the custom data source.' })),
    webPropertyId: t.Optional(
      t.String({
        description:
          'Web property ID of the form UA-XXXXX-YY to which this custom data source belongs.',
      }),
    ),
  },
  { description: 'JSON template for an Analytics custom data source.' },
)

export const CustomDataSourcesSchema = t.Object(
  {
    items: t.Optional(
      t.Array(CustomDataSourceSchema, { description: 'Collection of custom data sources.' }),
    ),
    itemsPerPage: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The maximum number of resources the response can contain, regardless of the actual number of resources returned. Its value ranges from 1 to 1000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
      }),
    ),
    kind: t.Optional(
      t.String({ description: 'Collection type.', default: 'analytics#customDataSources' }),
    ),
    nextLink: t.Optional(
      t.String({ description: 'Link to next page for this custom data source collection.' }),
    ),
    previousLink: t.Optional(
      t.String({ description: 'Link to previous page for this custom data source collection.' }),
    ),
    startIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The starting index of the resources, which is 1 by default or otherwise specified by the start-index query parameter.',
      }),
    ),
    totalResults: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The total number of results for the query, regardless of the number of results in the response.',
      }),
    ),
    username: t.Optional(t.String({ description: 'Email ID of the authenticated user' })),
  },
  {
    description:
      'Lists Analytics custom data sources to which the user has access. Each resource in the collection corresponds to a single Analytics custom data source.',
  },
)

export const CustomDimensionSchema = t.Object(
  {
    accountId: t.Optional(t.String({ description: 'Account ID.' })),
    active: t.Optional(
      t.Boolean({ description: 'Boolean indicating whether the custom dimension is active.' }),
    ),
    created: t.ReadonlyOptional(
      t.Date({ description: 'Time the custom dimension was created.', readOnly: true }),
    ),
    id: t.Optional(t.String({ description: 'Custom dimension ID.' })),
    index: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Index of the custom dimension.',
        readOnly: true,
      }),
    ),
    kind: t.ReadonlyOptional(
      t.String({
        description:
          'Kind value for a custom dimension. Set to "analytics#customDimension". It is a read-only field.',
        default: 'analytics#customDimension',
        readOnly: true,
      }),
    ),
    name: t.Optional(t.String({ description: 'Name of the custom dimension.' })),
    parentLink: t.Optional(
      t.Object(
        {
          href: t.Optional(
            t.String({
              description: 'Link to the property to which the custom dimension belongs.',
            }),
          ),
          type: t.Optional(
            t.String({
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
    scope: t.Optional(
      t.String({ description: 'Scope of the custom dimension: HIT, SESSION, USER or PRODUCT.' }),
    ),
    selfLink: t.ReadonlyOptional(
      t.String({ description: 'Link for the custom dimension', readOnly: true }),
    ),
    updated: t.ReadonlyOptional(
      t.Date({ description: 'Time the custom dimension was last modified.', readOnly: true }),
    ),
    webPropertyId: t.Optional(t.String({ description: 'Property ID.' })),
  },
  { description: 'JSON template for Analytics Custom Dimension.' },
)

export const CustomDimensionsSchema = t.Object(
  {
    items: t.Optional(
      t.Array(CustomDimensionSchema, { description: 'Collection of custom dimensions.' }),
    ),
    itemsPerPage: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The maximum number of resources the response can contain, regardless of the actual number of resources returned. Its value ranges from 1 to 1000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
      }),
    ),
    kind: t.Optional(
      t.String({ description: 'Collection type.', default: 'analytics#customDimensions' }),
    ),
    nextLink: t.Optional(
      t.String({ description: 'Link to next page for this custom dimension collection.' }),
    ),
    previousLink: t.Optional(
      t.String({ description: 'Link to previous page for this custom dimension collection.' }),
    ),
    startIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The starting index of the resources, which is 1 by default or otherwise specified by the start-index query parameter.',
      }),
    ),
    totalResults: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The total number of results for the query, regardless of the number of results in the response.',
      }),
    ),
    username: t.Optional(t.String({ description: 'Email ID of the authenticated user' })),
  },
  {
    description:
      'A custom dimension collection lists Analytics custom dimensions to which the user has access. Each resource in the collection corresponds to a single Analytics custom dimension.',
  },
)

export const CustomMetricSchema = t.Object(
  {
    accountId: t.Optional(t.String({ description: 'Account ID.' })),
    active: t.Optional(
      t.Boolean({ description: 'Boolean indicating whether the custom metric is active.' }),
    ),
    created: t.ReadonlyOptional(
      t.Date({ description: 'Time the custom metric was created.', readOnly: true }),
    ),
    id: t.Optional(t.String({ description: 'Custom metric ID.' })),
    index: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Index of the custom metric.',
        readOnly: true,
      }),
    ),
    kind: t.ReadonlyOptional(
      t.String({
        description:
          'Kind value for a custom metric. Set to "analytics#customMetric". It is a read-only field.',
        default: 'analytics#customMetric',
        readOnly: true,
      }),
    ),
    max_value: t.Optional(t.String({ description: 'Max value of custom metric.' })),
    min_value: t.Optional(t.String({ description: 'Min value of custom metric.' })),
    name: t.Optional(t.String({ description: 'Name of the custom metric.' })),
    parentLink: t.Optional(
      t.Object(
        {
          href: t.Optional(
            t.String({ description: 'Link to the property to which the custom metric belongs.' }),
          ),
          type: t.Optional(
            t.String({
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
    scope: t.Optional(t.String({ description: 'Scope of the custom metric: HIT or PRODUCT.' })),
    selfLink: t.ReadonlyOptional(
      t.String({ description: 'Link for the custom metric', readOnly: true }),
    ),
    type: t.Optional(t.String({ description: 'Data type of custom metric.' })),
    updated: t.ReadonlyOptional(
      t.Date({ description: 'Time the custom metric was last modified.', readOnly: true }),
    ),
    webPropertyId: t.Optional(t.String({ description: 'Property ID.' })),
  },
  { description: 'JSON template for Analytics Custom Metric.' },
)

export const CustomMetricsSchema = t.Object(
  {
    items: t.Optional(
      t.Array(CustomMetricSchema, { description: 'Collection of custom metrics.' }),
    ),
    itemsPerPage: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The maximum number of resources the response can contain, regardless of the actual number of resources returned. Its value ranges from 1 to 1000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
      }),
    ),
    kind: t.Optional(
      t.String({ description: 'Collection type.', default: 'analytics#customMetrics' }),
    ),
    nextLink: t.Optional(
      t.String({ description: 'Link to next page for this custom metric collection.' }),
    ),
    previousLink: t.Optional(
      t.String({ description: 'Link to previous page for this custom metric collection.' }),
    ),
    startIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The starting index of the resources, which is 1 by default or otherwise specified by the start-index query parameter.',
      }),
    ),
    totalResults: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The total number of results for the query, regardless of the number of results in the response.',
      }),
    ),
    username: t.Optional(t.String({ description: 'Email ID of the authenticated user' })),
  },
  {
    description:
      'A custom metric collection lists Analytics custom metrics to which the user has access. Each resource in the collection corresponds to a single Analytics custom metric.',
  },
)

export const WebPropertyRefSchema = t.Object(
  {
    accountId: t.Optional(
      t.String({ description: 'Account ID to which this web property belongs.' }),
    ),
    href: t.Optional(t.String({ description: 'Link for this web property.' })),
    id: t.Optional(t.String({ description: 'Web property ID of the form UA-XXXXX-YY.' })),
    internalWebPropertyId: t.Optional(
      t.String({ description: 'Internal ID for this web property.' }),
    ),
    kind: t.Optional(
      t.String({
        description: 'Analytics web property reference.',
        default: 'analytics#webPropertyRef',
      }),
    ),
    name: t.Optional(t.String({ description: 'Name of this web property.' })),
  },
  { description: 'JSON template for a web property reference.' },
)

export const EntityAdWordsLinkSchema = t.Object(
  {
    adWordsAccounts: t.Optional(
      t.Array(AdWordsAccountSchema, {
        description:
          'A list of Google Ads client accounts. These cannot be MCC accounts. This field is required when creating a Google Ads link. It cannot be empty.',
      }),
    ),
    entity: t.Optional(
      t.Object(
        { webPropertyRef: t.Optional(WebPropertyRefSchema) },
        { description: 'Web property being linked.' },
      ),
    ),
    id: t.Optional(t.String({ description: 'Entity Google Ads link ID' })),
    kind: t.Optional(
      t.String({
        description: 'Resource type for entity Google Ads link.',
        default: 'analytics#entityAdWordsLink',
      }),
    ),
    name: t.Optional(
      t.String({
        description: 'Name of the link. This field is required when creating a Google Ads link.',
      }),
    ),
    profileIds: t.Optional(
      t.Array(t.String(), {
        description: 'IDs of linked Views (Profiles) represented as strings.',
      }),
    ),
    selfLink: t.Optional(
      t.String({ description: 'URL link for this Google Analytics - Google Ads link.' }),
    ),
  },
  { description: 'JSON template for Analytics Entity Google Ads Link.' },
)

export const EntityAdWordsLinksSchema = t.Object(
  {
    items: t.Optional(
      t.Array(EntityAdWordsLinkSchema, { description: 'A list of entity Google Ads links.' }),
    ),
    itemsPerPage: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The maximum number of entries the response can contain, regardless of the actual number of entries returned. Its value ranges from 1 to 1000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
      }),
    ),
    kind: t.Optional(
      t.String({ description: 'Collection type.', default: 'analytics#entityAdWordsLinks' }),
    ),
    nextLink: t.Optional(
      t.String({ description: 'Next link for this Google Ads link collection.' }),
    ),
    previousLink: t.Optional(
      t.String({ description: 'Previous link for this Google Ads link collection.' }),
    ),
    startIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The starting index of the entries, which is 1 by default or otherwise specified by the start-index query parameter.',
      }),
    ),
    totalResults: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The total number of results for the query, regardless of the number of results in the response.',
      }),
    ),
  },
  {
    description:
      'An entity Google Ads link collection provides a list of GA-Google Ads links Each resource in this collection corresponds to a single link.',
  },
)

export const ProfileRefSchema = t.Object(
  {
    accountId: t.Optional(
      t.String({ description: 'Account ID to which this view (profile) belongs.' }),
    ),
    href: t.Optional(t.String({ description: 'Link for this view (profile).' })),
    id: t.Optional(t.String({ description: 'View (Profile) ID.' })),
    internalWebPropertyId: t.Optional(
      t.String({
        description: 'Internal ID for the web property to which this view (profile) belongs.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description: 'Analytics view (profile) reference.',
        default: 'analytics#profileRef',
      }),
    ),
    name: t.Optional(t.String({ description: 'Name of this view (profile).' })),
    webPropertyId: t.Optional(
      t.String({
        description:
          'Web property ID of the form UA-XXXXX-YY to which this view (profile) belongs.',
      }),
    ),
  },
  { description: 'JSON template for a linked view (profile).' },
)

export const UserRefSchema = t.Object(
  {
    email: t.Optional(t.String({ description: 'Email ID of this user.' })),
    id: t.Optional(t.String({ description: 'User ID.' })),
    kind: t.Optional(t.String({ default: 'analytics#userRef' })),
  },
  { description: 'JSON template for a user reference.' },
)

export const EntityUserLinkSchema = t.Object(
  {
    entity: t.Optional(
      t.Object(
        {
          accountRef: t.Optional(AccountRefSchema),
          profileRef: t.Optional(ProfileRefSchema),
          webPropertyRef: t.Optional(WebPropertyRefSchema),
        },
        {
          description:
            'Entity for this link. It can be an account, a web property, or a view (profile).',
        },
      ),
    ),
    id: t.Optional(t.String({ description: 'Entity user link ID' })),
    kind: t.Optional(
      t.String({
        description: 'Resource type for entity user link.',
        default: 'analytics#entityUserLink',
      }),
    ),
    permissions: t.Optional(
      t.Object(
        {
          effective: t.ReadonlyOptional(
            t.Array(t.String(), {
              description:
                'Effective permissions represent all the permissions that a user has for this entity. These include any implied permissions (e.g., EDIT implies VIEW) or inherited permissions from the parent entity. Effective permissions are read-only.',
              readOnly: true,
            }),
          ),
          local: t.Optional(
            t.Array(t.String(), {
              description:
                'Permissions that a user has been assigned at this very level. Does not include any implied or inherited permissions. Local permissions are modifiable.',
            }),
          ),
        },
        { description: 'Permissions the user has for this entity.' },
      ),
    ),
    selfLink: t.Optional(t.String({ description: 'Self link for this resource.' })),
    userRef: t.Optional(UserRefSchema),
  },
  {
    description:
      'JSON template for an Analytics Entity-User Link. Returns permissions that a user has for an entity.',
  },
)

export const EntityUserLinksSchema = t.Object(
  {
    items: t.Optional(
      t.Array(EntityUserLinkSchema, { description: 'A list of entity user links.' }),
    ),
    itemsPerPage: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The maximum number of entries the response can contain, regardless of the actual number of entries returned. Its value ranges from 1 to 1000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
      }),
    ),
    kind: t.Optional(
      t.String({ description: 'Collection type.', default: 'analytics#entityUserLinks' }),
    ),
    nextLink: t.Optional(t.String({ description: 'Next link for this account collection.' })),
    previousLink: t.Optional(
      t.String({ description: 'Previous link for this account collection.' }),
    ),
    startIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The starting index of the entries, which is 1 by default or otherwise specified by the start-index query parameter.',
      }),
    ),
    totalResults: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The total number of results for the query, regardless of the number of results in the response.',
      }),
    ),
  },
  {
    description:
      'An entity user link collection provides a list of Analytics ACL links Each resource in this collection corresponds to a single link.',
  },
)

export const ExperimentSchema = t.Object(
  {
    accountId: t.Optional(
      t.String({
        description: 'Account ID to which this experiment belongs. This field is read-only.',
      }),
    ),
    created: t.Optional(
      t.Date({ description: 'Time the experiment was created. This field is read-only.' }),
    ),
    description: t.Optional(t.String({ description: 'Notes about this experiment.' })),
    editableInGaUi: t.Optional(
      t.Boolean({
        description:
          'If true, the end user will be able to edit the experiment via the Google Analytics user interface.',
      }),
    ),
    endTime: t.Optional(
      t.Date({
        description:
          'The ending time of the experiment (the time the status changed from RUNNING to ENDED). This field is present only if the experiment has ended. This field is read-only.',
      }),
    ),
    equalWeighting: t.Optional(
      t.Boolean({
        description:
          'Boolean specifying whether to distribute traffic evenly across all variations. If the value is False, content experiments follows the default behavior of adjusting traffic dynamically based on variation performance. Optional -- defaults to False. This field may not be changed for an experiment whose status is ENDED.',
      }),
    ),
    id: t.Optional(
      t.String({
        description: 'Experiment ID. Required for patch and update. Disallowed for create.',
      }),
    ),
    internalWebPropertyId: t.Optional(
      t.String({
        description:
          'Internal ID for the web property to which this experiment belongs. This field is read-only.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description: 'Resource type for an Analytics experiment. This field is read-only.',
        default: 'analytics#experiment',
      }),
    ),
    minimumExperimentLengthInDays: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'An integer number in [3, 90]. Specifies the minimum length of the experiment. Can be changed for a running experiment. This field may not be changed for an experiments whose status is ENDED.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Experiment name. This field may not be changed for an experiment whose status is ENDED. This field is required when creating an experiment.',
      }),
    ),
    objectiveMetric: t.Optional(
      t.String({
        description:
          'The metric that the experiment is optimizing. Valid values: "ga:goal(n)Completions", "ga:adsenseAdsClicks", "ga:adsenseAdsViewed", "ga:adsenseRevenue", "ga:bounces", "ga:pageviews", "ga:sessionDuration", "ga:transactions", "ga:transactionRevenue". This field is required if status is "RUNNING" and servingFramework is one of "REDIRECT" or "API".',
      }),
    ),
    optimizationType: t.Optional(
      t.String({
        description:
          'Whether the objectiveMetric should be minimized or maximized. Possible values: "MAXIMUM", "MINIMUM". Optional--defaults to "MAXIMUM". Cannot be specified without objectiveMetric. Cannot be modified when status is "RUNNING" or "ENDED".',
      }),
    ),
    parentLink: t.Optional(
      t.Object(
        {
          href: t.Optional(
            t.String({
              description:
                'Link to the view (profile) to which this experiment belongs. This field is read-only.',
            }),
          ),
          type: t.Optional(
            t.String({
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
    profileId: t.Optional(
      t.String({
        description: 'View (Profile) ID to which this experiment belongs. This field is read-only.',
      }),
    ),
    reasonExperimentEnded: t.Optional(
      t.String({
        description:
          'Why the experiment ended. Possible values: "STOPPED_BY_USER", "WINNER_FOUND", "EXPERIMENT_EXPIRED", "ENDED_WITH_NO_WINNER", "GOAL_OBJECTIVE_CHANGED". "ENDED_WITH_NO_WINNER" means that the experiment didn\'t expire but no winner was projected to be found. If the experiment status is changed via the API to ENDED this field is set to STOPPED_BY_USER. This field is read-only.',
      }),
    ),
    rewriteVariationUrlsAsOriginal: t.Optional(
      t.Boolean({
        description:
          'Boolean specifying whether variations URLS are rewritten to match those of the original. This field may not be changed for an experiments whose status is ENDED.',
      }),
    ),
    selfLink: t.Optional(
      t.String({ description: 'Link for this experiment. This field is read-only.' }),
    ),
    servingFramework: t.Optional(
      t.String({
        description:
          'The framework used to serve the experiment variations and evaluate the results. One of:  \n- REDIRECT: Google Analytics redirects traffic to different variation pages, reports the chosen variation and evaluates the results.\n- API: Google Analytics chooses and reports the variation to serve and evaluates the results; the caller is responsible for serving the selected variation.\n- EXTERNAL: The variations will be served externally and the chosen variation reported to Google Analytics. The caller is responsible for serving the selected variation and evaluating the results.',
      }),
    ),
    snippet: t.Optional(
      t.String({
        description:
          'The snippet of code to include on the control page(s). This field is read-only.',
      }),
    ),
    startTime: t.Optional(
      t.Date({
        description:
          'The starting time of the experiment (the time the status changed from READY_TO_RUN to RUNNING). This field is present only if the experiment has started. This field is read-only.',
      }),
    ),
    status: t.Optional(
      t.String({
        description:
          'Experiment status. Possible values: "DRAFT", "READY_TO_RUN", "RUNNING", "ENDED". Experiments can be created in the "DRAFT", "READY_TO_RUN" or "RUNNING" state. This field is required when creating an experiment.',
      }),
    ),
    trafficCoverage: t.Optional(
      t.Number({
        format: 'double',
        description:
          'A floating-point number in (0, 1]. Specifies the fraction of the traffic that participates in the experiment. Can be changed for a running experiment. This field may not be changed for an experiments whose status is ENDED.',
      }),
    ),
    updated: t.Optional(
      t.Date({ description: 'Time the experiment was last modified. This field is read-only.' }),
    ),
    variations: t.Optional(
      t.Array(
        t.Object({
          name: t.Optional(
            t.String({
              description:
                'The name of the variation. This field is required when creating an experiment. This field may not be changed for an experiment whose status is ENDED.',
            }),
          ),
          status: t.Optional(
            t.String({
              description:
                'Status of the variation. Possible values: "ACTIVE", "INACTIVE". INACTIVE variations are not served. This field may not be changed for an experiment whose status is ENDED.',
            }),
          ),
          url: t.Optional(
            t.String({
              description:
                'The URL of the variation. This field may not be changed for an experiment whose status is RUNNING or ENDED.',
            }),
          ),
          weight: t.Optional(
            t.Number({
              format: 'double',
              description:
                'Weight that this variation should receive. Only present if the experiment is running. This field is read-only.',
            }),
          ),
          won: t.Optional(
            t.Boolean({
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
    webPropertyId: t.Optional(
      t.String({
        description:
          'Web property ID to which this experiment belongs. The web property ID is of the form UA-XXXXX-YY. This field is read-only.',
      }),
    ),
    winnerConfidenceLevel: t.Optional(
      t.Number({
        format: 'double',
        description:
          'A floating-point number in (0, 1). Specifies the necessary confidence level to choose a winner. This field may not be changed for an experiments whose status is ENDED.',
      }),
    ),
    winnerFound: t.Optional(
      t.Boolean({
        description:
          'Boolean specifying whether a winner has been found for this experiment. This field is read-only.',
      }),
    ),
  },
  { description: 'JSON template for Analytics experiment resource.' },
)

export const ExperimentsSchema = t.Object(
  {
    items: t.Optional(t.Array(ExperimentSchema, { description: 'A list of experiments.' })),
    itemsPerPage: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The maximum number of resources the response can contain, regardless of the actual number of resources returned. Its value ranges from 1 to 1000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
      }),
    ),
    kind: t.Optional(
      t.String({ description: 'Collection type.', default: 'analytics#experiments' }),
    ),
    nextLink: t.Optional(
      t.String({ description: 'Link to next page for this experiment collection.' }),
    ),
    previousLink: t.Optional(
      t.String({ description: 'Link to previous page for this experiment collection.' }),
    ),
    startIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The starting index of the resources, which is 1 by default or otherwise specified by the start-index query parameter.',
      }),
    ),
    totalResults: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The total number of results for the query, regardless of the number of resources in the result.',
      }),
    ),
    username: t.Optional(t.String({ description: 'Email ID of the authenticated user' })),
  },
  {
    description:
      'An experiment collection lists Analytics experiments to which the user has access. Each view (profile) can have a set of experiments. Each resource in the Experiment collection corresponds to a single Analytics experiment.',
  },
)

export const FilterExpressionSchema = t.Object(
  {
    caseSensitive: t.Optional(
      t.Boolean({ description: 'Determines if the filter is case sensitive.' }),
    ),
    expressionValue: t.Optional(t.String({ description: 'Filter expression value' })),
    field: t.Optional(
      t.String({
        description:
          'Field to filter. Possible values:  \n- Content and Traffic  \n- PAGE_REQUEST_URI, \n- PAGE_HOSTNAME, \n- PAGE_TITLE, \n- REFERRAL, \n- COST_DATA_URI (Campaign target URL), \n- HIT_TYPE, \n- INTERNAL_SEARCH_TERM, \n- INTERNAL_SEARCH_TYPE, \n- SOURCE_PROPERTY_TRACKING_ID,   \n- Campaign or AdGroup  \n- CAMPAIGN_SOURCE, \n- CAMPAIGN_MEDIUM, \n- CAMPAIGN_NAME, \n- CAMPAIGN_AD_GROUP, \n- CAMPAIGN_TERM, \n- CAMPAIGN_CONTENT, \n- CAMPAIGN_CODE, \n- CAMPAIGN_REFERRAL_PATH,   \n- E-Commerce  \n- TRANSACTION_COUNTRY, \n- TRANSACTION_REGION, \n- TRANSACTION_CITY, \n- TRANSACTION_AFFILIATION (Store or order location), \n- ITEM_NAME, \n- ITEM_CODE, \n- ITEM_VARIATION, \n- TRANSACTION_ID, \n- TRANSACTION_CURRENCY_CODE, \n- PRODUCT_ACTION_TYPE,   \n- Audience/Users  \n- BROWSER, \n- BROWSER_VERSION, \n- BROWSER_SIZE, \n- PLATFORM, \n- PLATFORM_VERSION, \n- LANGUAGE, \n- SCREEN_RESOLUTION, \n- SCREEN_COLORS, \n- JAVA_ENABLED (Boolean Field), \n- FLASH_VERSION, \n- GEO_SPEED (Connection speed), \n- VISITOR_TYPE, \n- GEO_ORGANIZATION (ISP organization), \n- GEO_DOMAIN, \n- GEO_IP_ADDRESS, \n- GEO_IP_VERSION,   \n- Location  \n- GEO_COUNTRY, \n- GEO_REGION, \n- GEO_CITY,   \n- Event  \n- EVENT_CATEGORY, \n- EVENT_ACTION, \n- EVENT_LABEL,   \n- Other  \n- CUSTOM_FIELD_1, \n- CUSTOM_FIELD_2, \n- USER_DEFINED_VALUE,   \n- Application  \n- APP_ID, \n- APP_INSTALLER_ID, \n- APP_NAME, \n- APP_VERSION, \n- SCREEN, \n- IS_APP (Boolean Field), \n- IS_FATAL_EXCEPTION (Boolean Field), \n- EXCEPTION_DESCRIPTION,   \n- Mobile device  \n- IS_MOBILE (Boolean Field, Deprecated. Use DEVICE_CATEGORY=mobile), \n- IS_TABLET (Boolean Field, Deprecated. Use DEVICE_CATEGORY=tablet), \n- DEVICE_CATEGORY, \n- MOBILE_HAS_QWERTY_KEYBOARD (Boolean Field), \n- MOBILE_HAS_NFC_SUPPORT (Boolean Field), \n- MOBILE_HAS_CELLULAR_RADIO (Boolean Field), \n- MOBILE_HAS_WIFI_SUPPORT (Boolean Field), \n- MOBILE_BRAND_NAME, \n- MOBILE_MODEL_NAME, \n- MOBILE_MARKETING_NAME, \n- MOBILE_POINTING_METHOD,   \n- Social  \n- SOCIAL_NETWORK, \n- SOCIAL_ACTION, \n- SOCIAL_ACTION_TARGET,   \n- Custom dimension  \n- CUSTOM_DIMENSION (See accompanying field index),',
      }),
    ),
    fieldIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The Index of the custom dimension. Set only if the field is a is CUSTOM_DIMENSION.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description: 'Kind value for filter expression',
        default: 'analytics#filterExpression',
      }),
    ),
    matchType: t.Optional(
      t.String({
        description:
          'Match type for this filter. Possible values are BEGINS_WITH, EQUAL, ENDS_WITH, CONTAINS, or MATCHES. GEO_DOMAIN, GEO_IP_ADDRESS, PAGE_REQUEST_URI, or PAGE_HOSTNAME filters can use any match type; all other filters must use MATCHES.',
      }),
    ),
  },
  { description: 'JSON template for an Analytics filter expression.' },
)

export const FilterSchema = t.Object(
  {
    accountId: t.Optional(t.String({ description: 'Account ID to which this filter belongs.' })),
    advancedDetails: t.Optional(
      t.Object(
        {
          caseSensitive: t.Optional(
            t.Boolean({ description: 'Indicates if the filter expressions are case sensitive.' }),
          ),
          extractA: t.Optional(t.String({ description: 'Expression to extract from field A.' })),
          extractB: t.Optional(t.String({ description: 'Expression to extract from field B.' })),
          fieldA: t.Optional(t.String({ description: 'Field A.' })),
          fieldAIndex: t.Optional(
            t.Integer({
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              description:
                'The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.',
            }),
          ),
          fieldARequired: t.Optional(
            t.Boolean({ description: 'Indicates if field A is required to match.' }),
          ),
          fieldB: t.Optional(t.String({ description: 'Field B.' })),
          fieldBIndex: t.Optional(
            t.Integer({
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              description:
                'The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.',
            }),
          ),
          fieldBRequired: t.Optional(
            t.Boolean({ description: 'Indicates if field B is required to match.' }),
          ),
          outputConstructor: t.Optional(
            t.String({ description: 'Expression used to construct the output value.' }),
          ),
          outputToField: t.Optional(t.String({ description: 'Output field.' })),
          outputToFieldIndex: t.Optional(
            t.Integer({
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              description:
                'The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.',
            }),
          ),
          overrideOutputField: t.Optional(
            t.Boolean({
              description:
                'Indicates if the existing value of the output field, if any, should be overridden by the output expression.',
            }),
          ),
        },
        { description: 'Details for the filter of the type ADVANCED.' },
      ),
    ),
    created: t.ReadonlyOptional(
      t.Date({ description: 'Time this filter was created.', readOnly: true }),
    ),
    excludeDetails: t.Optional(FilterExpressionSchema),
    id: t.Optional(t.String({ description: 'Filter ID.' })),
    includeDetails: t.Optional(FilterExpressionSchema),
    kind: t.ReadonlyOptional(
      t.String({
        description: 'Resource type for Analytics filter.',
        default: 'analytics#filter',
        readOnly: true,
      }),
    ),
    lowercaseDetails: t.Optional(
      t.Object(
        {
          field: t.Optional(t.String({ description: 'Field to use in the filter.' })),
          fieldIndex: t.Optional(
            t.Integer({
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              description:
                'The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.',
            }),
          ),
        },
        { description: 'Details for the filter of the type LOWER.' },
      ),
    ),
    name: t.Optional(t.String({ description: 'Name of this filter.' })),
    parentLink: t.Optional(
      t.Object(
        {
          href: t.Optional(
            t.String({ description: 'Link to the account to which this filter belongs.' }),
          ),
          type: t.Optional(
            t.String({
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
    searchAndReplaceDetails: t.Optional(
      t.Object(
        {
          caseSensitive: t.Optional(
            t.Boolean({ description: 'Determines if the filter is case sensitive.' }),
          ),
          field: t.Optional(t.String({ description: 'Field to use in the filter.' })),
          fieldIndex: t.Optional(
            t.Integer({
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              description:
                'The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.',
            }),
          ),
          replaceString: t.Optional(
            t.String({ description: 'Term to replace the search term with.' }),
          ),
          searchString: t.Optional(t.String({ description: 'Term to search.' })),
        },
        { description: 'Details for the filter of the type SEARCH_AND_REPLACE.' },
      ),
    ),
    selfLink: t.ReadonlyOptional(
      t.String({ description: 'Link for this filter.', readOnly: true }),
    ),
    type: t.Optional(
      t.String({
        description:
          'Type of this filter. Possible values are INCLUDE, EXCLUDE, LOWERCASE, UPPERCASE, SEARCH_AND_REPLACE and ADVANCED.',
      }),
    ),
    updated: t.ReadonlyOptional(
      t.Date({ description: 'Time this filter was last modified.', readOnly: true }),
    ),
    uppercaseDetails: t.Optional(
      t.Object(
        {
          field: t.Optional(t.String({ description: 'Field to use in the filter.' })),
          fieldIndex: t.Optional(
            t.Integer({
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              description:
                'The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.',
            }),
          ),
        },
        { description: 'Details for the filter of the type UPPER.' },
      ),
    ),
  },
  { description: 'JSON template for an Analytics account filter.' },
)

export const FilterRefSchema = t.Object(
  {
    accountId: t.ReadonlyOptional(
      t.String({ description: 'Account ID to which this filter belongs.', readOnly: true }),
    ),
    href: t.Optional(t.String({ description: 'Link for this filter.' })),
    id: t.Optional(t.String({ description: 'Filter ID.' })),
    kind: t.Optional(
      t.String({ description: 'Kind value for filter reference.', default: 'analytics#filterRef' }),
    ),
    name: t.ReadonlyOptional(t.String({ description: 'Name of this filter.', readOnly: true })),
  },
  { description: 'JSON template for a profile filter link.' },
)

export const FiltersSchema = t.Object(
  {
    items: t.Optional(t.Array(FilterSchema, { description: 'A list of filters.' })),
    itemsPerPage: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The maximum number of resources the response can contain, regardless of the actual number of resources returned. Its value ranges from 1 to 1,000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
      }),
    ),
    kind: t.Optional(t.String({ description: 'Collection type.', default: 'analytics#filters' })),
    nextLink: t.Optional(
      t.String({ description: 'Link to next page for this filter collection.' }),
    ),
    previousLink: t.Optional(
      t.String({ description: 'Link to previous page for this filter collection.' }),
    ),
    startIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The starting index of the resources, which is 1 by default or otherwise specified by the start-index query parameter.',
      }),
    ),
    totalResults: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The total number of results for the query, regardless of the number of results in the response.',
      }),
    ),
    username: t.Optional(t.String({ description: 'Email ID of the authenticated user' })),
  },
  {
    description:
      'A filter collection lists filters created by users in an Analytics account. Each resource in the collection corresponds to a filter.',
  },
)

export const GaDataSchema = t.Object(
  {
    columnHeaders: t.Optional(
      t.Array(
        t.Object({
          columnType: t.Optional(
            t.String({ description: 'Column Type. Either DIMENSION or METRIC.' }),
          ),
          dataType: t.Optional(
            t.String({
              description:
                'Data type. Dimension column headers have only STRING as the data type. Metric column headers have data types for metric values such as INTEGER, DOUBLE, CURRENCY etc.',
            }),
          ),
          name: t.Optional(t.String({ description: 'Column name.' })),
        }),
        {
          description:
            'Column headers that list dimension names followed by the metric names. The order of dimensions and metrics is same as specified in the request.',
        },
      ),
    ),
    containsSampledData: t.Optional(
      t.Boolean({ description: 'Determines if Analytics data contains samples.' }),
    ),
    dataLastRefreshed: t.Optional(
      t.String({ description: 'The last refreshed time in seconds for Analytics data.' }),
    ),
    dataTable: t.Optional(
      t.Object({
        cols: t.Optional(
          t.Array(
            t.Object({
              id: t.Optional(t.String()),
              label: t.Optional(t.String()),
              type: t.Optional(t.String()),
            }),
          ),
        ),
        rows: t.Optional(
          t.Array(t.Object({ c: t.Optional(t.Array(t.Object({ v: t.Optional(t.String()) }))) })),
        ),
      }),
    ),
    id: t.Optional(t.String({ description: 'Unique ID for this data response.' })),
    itemsPerPage: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The maximum number of rows the response can contain, regardless of the actual number of rows returned. Its value ranges from 1 to 10,000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
      }),
    ),
    kind: t.Optional(t.String({ description: 'Resource type.', default: 'analytics#gaData' })),
    nextLink: t.Optional(
      t.String({ description: 'Link to next page for this Analytics data query.' }),
    ),
    previousLink: t.Optional(
      t.String({ description: 'Link to previous page for this Analytics data query.' }),
    ),
    profileInfo: t.Optional(
      t.Object(
        {
          accountId: t.Optional(
            t.String({ description: 'Account ID to which this view (profile) belongs.' }),
          ),
          internalWebPropertyId: t.Optional(
            t.String({
              description: 'Internal ID for the web property to which this view (profile) belongs.',
            }),
          ),
          profileId: t.Optional(t.String({ description: 'View (Profile) ID.' })),
          profileName: t.Optional(t.String({ description: 'View (Profile) name.' })),
          tableId: t.Optional(t.String({ description: 'Table ID for view (profile).' })),
          webPropertyId: t.Optional(
            t.String({ description: 'Web Property ID to which this view (profile) belongs.' }),
          ),
        },
        {
          description:
            'Information for the view (profile), for which the Analytics data was requested.',
        },
      ),
    ),
    query: t.Optional(
      t.Object(
        {
          dimensions: t.Optional(t.String({ description: 'List of analytics dimensions.' })),
          'end-date': t.Optional(t.String({ description: 'End date.' })),
          filters: t.Optional(
            t.String({ description: 'Comma-separated list of dimension or metric filters.' }),
          ),
          ids: t.Optional(t.String({ description: 'Unique table ID.' })),
          'max-results': t.Optional(
            t.Integer({
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              description: 'Maximum results per page.',
            }),
          ),
          metrics: t.Optional(t.Array(t.String(), { description: 'List of analytics metrics.' })),
          samplingLevel: t.Optional(t.String({ description: 'Desired sampling level' })),
          segment: t.Optional(t.String({ description: 'Analytics advanced segment.' })),
          sort: t.Optional(
            t.Array(t.String(), {
              description: 'List of dimensions or metrics based on which Analytics data is sorted.',
            }),
          ),
          'start-date': t.Optional(t.String({ description: 'Start date.' })),
          'start-index': t.Optional(
            t.Integer({
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              description: 'Start index.',
            }),
          ),
        },
        { description: 'Analytics data request query parameters.' },
      ),
    ),
    rows: t.Optional(
      t.Array(t.Array(t.String()), {
        description:
          'Analytics data rows, where each row contains a list of dimension values followed by the metric values. The order of dimensions and metrics is same as specified in the request.',
      }),
    ),
    sampleSize: t.Optional(
      t.String({ description: 'The number of samples used to calculate the result.' }),
    ),
    sampleSpace: t.Optional(
      t.String({
        description: 'Total size of the sample space from which the samples were selected.',
      }),
    ),
    selfLink: t.Optional(t.String({ description: 'Link to this page.' })),
    totalResults: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The total number of rows for the query, regardless of the number of rows in the response.',
      }),
    ),
    totalsForAllResults: t.Optional(
      t.Record(
        t.String(),
        t.String({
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
  { description: 'Analytics data for a given view (profile).' },
)

export const GoalSchema = t.Object(
  {
    accountId: t.Optional(t.String({ description: 'Account ID to which this goal belongs.' })),
    active: t.Optional(t.Boolean({ description: 'Determines whether this goal is active.' })),
    created: t.Optional(t.Date({ description: 'Time this goal was created.' })),
    eventDetails: t.Optional(
      t.Object(
        {
          eventConditions: t.Optional(
            t.Array(
              t.Object({
                comparisonType: t.Optional(
                  t.String({
                    description:
                      'Type of comparison. Possible values are LESS_THAN, GREATER_THAN or EQUAL.',
                  }),
                ),
                comparisonValue: t.Optional(
                  t.String({ description: 'Value used for this comparison.' }),
                ),
                expression: t.Optional(
                  t.String({ description: 'Expression used for this match.' }),
                ),
                matchType: t.Optional(
                  t.String({
                    description:
                      'Type of the match to be performed. Possible values are REGEXP, BEGINS_WITH, or EXACT.',
                  }),
                ),
                type: t.Optional(
                  t.String({
                    description:
                      'Type of this event condition. Possible values are CATEGORY, ACTION, LABEL, or VALUE.',
                  }),
                ),
              }),
              { description: 'List of event conditions.' },
            ),
          ),
          useEventValue: t.Optional(
            t.Boolean({
              description:
                'Determines if the event value should be used as the value for this goal.',
            }),
          ),
        },
        { description: 'Details for the goal of the type EVENT.' },
      ),
    ),
    id: t.Optional(t.String({ description: 'Goal ID.' })),
    internalWebPropertyId: t.Optional(
      t.String({ description: 'Internal ID for the web property to which this goal belongs.' }),
    ),
    kind: t.Optional(
      t.String({ description: 'Resource type for an Analytics goal.', default: 'analytics#goal' }),
    ),
    name: t.Optional(t.String({ description: 'Goal name.' })),
    parentLink: t.Optional(
      t.Object(
        {
          href: t.Optional(
            t.String({ description: 'Link to the view (profile) to which this goal belongs.' }),
          ),
          type: t.Optional(
            t.String({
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
    profileId: t.Optional(
      t.String({ description: 'View (Profile) ID to which this goal belongs.' }),
    ),
    selfLink: t.Optional(t.String({ description: 'Link for this goal.' })),
    type: t.Optional(
      t.String({
        description:
          'Goal type. Possible values are URL_DESTINATION, VISIT_TIME_ON_SITE, VISIT_NUM_PAGES, AND EVENT.',
      }),
    ),
    updated: t.Optional(t.Date({ description: 'Time this goal was last modified.' })),
    urlDestinationDetails: t.Optional(
      t.Object(
        {
          caseSensitive: t.Optional(
            t.Boolean({
              description:
                'Determines if the goal URL must exactly match the capitalization of visited URLs.',
            }),
          ),
          firstStepRequired: t.Optional(
            t.Boolean({ description: 'Determines if the first step in this goal is required.' }),
          ),
          matchType: t.Optional(
            t.String({
              description:
                'Match type for the goal URL. Possible values are HEAD, EXACT, or REGEX.',
            }),
          ),
          steps: t.Optional(
            t.Array(
              t.Object({
                name: t.Optional(t.String({ description: 'Step name.' })),
                number: t.Optional(
                  t.Integer({
                    format: 'int32',
                    minimum: -2147483648,
                    maximum: 2147483647,
                    description: 'Step number.',
                  }),
                ),
                url: t.Optional(t.String({ description: 'URL for this step.' })),
              }),
              { description: 'List of steps configured for this goal funnel.' },
            ),
          ),
          url: t.Optional(t.String({ description: 'URL for this goal.' })),
        },
        { description: 'Details for the goal of the type URL_DESTINATION.' },
      ),
    ),
    value: t.Optional(t.Number({ format: 'float', description: 'Goal value.' })),
    visitNumPagesDetails: t.Optional(
      t.Object(
        {
          comparisonType: t.Optional(
            t.String({
              description:
                'Type of comparison. Possible values are LESS_THAN, GREATER_THAN, or EQUAL.',
            }),
          ),
          comparisonValue: t.Optional(t.String({ description: 'Value used for this comparison.' })),
        },
        { description: 'Details for the goal of the type VISIT_NUM_PAGES.' },
      ),
    ),
    visitTimeOnSiteDetails: t.Optional(
      t.Object(
        {
          comparisonType: t.Optional(
            t.String({
              description: 'Type of comparison. Possible values are LESS_THAN or GREATER_THAN.',
            }),
          ),
          comparisonValue: t.Optional(t.String({ description: 'Value used for this comparison.' })),
        },
        { description: 'Details for the goal of the type VISIT_TIME_ON_SITE.' },
      ),
    ),
    webPropertyId: t.Optional(
      t.String({
        description:
          'Web property ID to which this goal belongs. The web property ID is of the form UA-XXXXX-YY.',
      }),
    ),
  },
  { description: 'JSON template for Analytics goal resource.' },
)

export const GoalsSchema = t.Object(
  {
    items: t.Optional(t.Array(GoalSchema, { description: 'A list of goals.' })),
    itemsPerPage: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The maximum number of resources the response can contain, regardless of the actual number of resources returned. Its value ranges from 1 to 1000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
      }),
    ),
    kind: t.Optional(t.String({ description: 'Collection type.', default: 'analytics#goals' })),
    nextLink: t.Optional(t.String({ description: 'Link to next page for this goal collection.' })),
    previousLink: t.Optional(
      t.String({ description: 'Link to previous page for this goal collection.' }),
    ),
    startIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The starting index of the resources, which is 1 by default or otherwise specified by the start-index query parameter.',
      }),
    ),
    totalResults: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The total number of results for the query, regardless of the number of resources in the result.',
      }),
    ),
    username: t.Optional(t.String({ description: 'Email ID of the authenticated user' })),
  },
  {
    description:
      'A goal collection lists Analytics goals to which the user has access. Each view (profile) can have a set of goals. Each resource in the Goal collection corresponds to a single Analytics goal.',
  },
)

export const HashClientIdRequestSchema = t.Object(
  {
    clientId: t.Optional(t.String()),
    kind: t.Optional(t.String({ default: 'analytics#hashClientIdRequest' })),
    webPropertyId: t.Optional(t.String()),
  },
  { description: 'JSON template for a hash Client Id request resource.' },
)

export const HashClientIdResponseSchema = t.Object(
  {
    clientId: t.Optional(t.String()),
    hashedClientId: t.Optional(t.String()),
    kind: t.Optional(t.String({ default: 'analytics#hashClientIdResponse' })),
    webPropertyId: t.Optional(t.String()),
  },
  { description: 'JSON template for a hash Client Id response resource.' },
)

export const IncludeConditionsSchema = t.Object(
  {
    daysToLookBack: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The look-back window lets you specify a time frame for evaluating the behavior that qualifies users for your audience. For example, if your filters include users from Central Asia, and Transactions Greater than 2, and you set the look-back window to 14 days, then any user from Central Asia whose cumulative transactions exceed 2 during the last 14 days is added to the audience.',
      }),
    ),
    isSmartList: t.Optional(
      t.Boolean({
        description:
          'Boolean indicating whether this segment is a smart list. https://support.google.com/analytics/answer/4628577',
      }),
    ),
    kind: t.Optional(
      t.String({
        description: 'Resource type for include conditions.',
        default: 'analytics#includeConditions',
      }),
    ),
    membershipDurationDays: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Number of days (in the range 1 to 540) a user remains in the audience.',
      }),
    ),
    segment: t.Optional(
      t.String({
        description: 'The segment condition that will cause a user to be added to an audience.',
      }),
    ),
  },
  { description: 'JSON template for an Analytics Remarketing Include Conditions.' },
)

export const LinkedForeignAccountSchema = t.Object(
  {
    accountId: t.Optional(
      t.String({ description: 'Account ID to which this linked foreign account belongs.' }),
    ),
    eligibleForSearch: t.ReadonlyOptional(
      t.Boolean({
        description: 'Boolean indicating whether this is eligible for search.',
        readOnly: true,
      }),
    ),
    id: t.Optional(t.String({ description: 'Entity ad account link ID.' })),
    internalWebPropertyId: t.ReadonlyOptional(
      t.String({
        description:
          'Internal ID for the web property to which this linked foreign account belongs.',
        readOnly: true,
      }),
    ),
    kind: t.Optional(
      t.String({
        description: 'Resource type for linked foreign account.',
        default: 'analytics#linkedForeignAccount',
      }),
    ),
    linkedAccountId: t.Optional(
      t.String({
        description:
          'The foreign account ID. For example the an Google Ads `linkedAccountId` has the following format XXX-XXX-XXXX.',
      }),
    ),
    remarketingAudienceId: t.Optional(
      t.String({
        description: 'Remarketing audience ID to which this linked foreign account belongs.',
      }),
    ),
    status: t.Optional(t.String({ description: 'The status of this foreign account link.' })),
    type: t.Optional(
      t.String({
        description:
          'The type of the foreign account. For example, `ADWORDS_LINKS`, `DBM_LINKS`, `MCC_LINKS` or `OPTIMIZE`.',
      }),
    ),
    webPropertyId: t.Optional(
      t.String({
        description:
          'Web property ID of the form UA-XXXXX-YY to which this linked foreign account belongs.',
      }),
    ),
  },
  { description: 'JSON template for an Analytics Remarketing Audience Foreign Link.' },
)

export const McfDataSchema = t.Object(
  {
    columnHeaders: t.Optional(
      t.Array(
        t.Object({
          columnType: t.Optional(
            t.String({ description: 'Column Type. Either DIMENSION or METRIC.' }),
          ),
          dataType: t.Optional(
            t.String({
              description:
                'Data type. Dimension and metric values data types such as INTEGER, DOUBLE, CURRENCY, MCF_SEQUENCE etc.',
            }),
          ),
          name: t.Optional(t.String({ description: 'Column name.' })),
        }),
        {
          description:
            'Column headers that list dimension names followed by the metric names. The order of dimensions and metrics is same as specified in the request.',
        },
      ),
    ),
    containsSampledData: t.Optional(
      t.Boolean({ description: 'Determines if the Analytics data contains sampled data.' }),
    ),
    id: t.Optional(t.String({ description: 'Unique ID for this data response.' })),
    itemsPerPage: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The maximum number of rows the response can contain, regardless of the actual number of rows returned. Its value ranges from 1 to 10,000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
      }),
    ),
    kind: t.Optional(t.String({ description: 'Resource type.', default: 'analytics#mcfData' })),
    nextLink: t.Optional(
      t.String({ description: 'Link to next page for this Analytics data query.' }),
    ),
    previousLink: t.Optional(
      t.String({ description: 'Link to previous page for this Analytics data query.' }),
    ),
    profileInfo: t.Optional(
      t.Object(
        {
          accountId: t.Optional(
            t.String({ description: 'Account ID to which this view (profile) belongs.' }),
          ),
          internalWebPropertyId: t.Optional(
            t.String({
              description: 'Internal ID for the web property to which this view (profile) belongs.',
            }),
          ),
          profileId: t.Optional(t.String({ description: 'View (Profile) ID.' })),
          profileName: t.Optional(t.String({ description: 'View (Profile) name.' })),
          tableId: t.Optional(t.String({ description: 'Table ID for view (profile).' })),
          webPropertyId: t.Optional(
            t.String({ description: 'Web Property ID to which this view (profile) belongs.' }),
          ),
        },
        {
          description:
            'Information for the view (profile), for which the Analytics data was requested.',
        },
      ),
    ),
    query: t.Optional(
      t.Object(
        {
          dimensions: t.Optional(t.String({ description: 'List of analytics dimensions.' })),
          'end-date': t.Optional(t.String({ description: 'End date.' })),
          filters: t.Optional(
            t.String({ description: 'Comma-separated list of dimension or metric filters.' }),
          ),
          ids: t.Optional(t.String({ description: 'Unique table ID.' })),
          'max-results': t.Optional(
            t.Integer({
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              description: 'Maximum results per page.',
            }),
          ),
          metrics: t.Optional(t.Array(t.String(), { description: 'List of analytics metrics.' })),
          samplingLevel: t.Optional(t.String({ description: 'Desired sampling level' })),
          segment: t.Optional(t.String({ description: 'Analytics advanced segment.' })),
          sort: t.Optional(
            t.Array(t.String(), {
              description: 'List of dimensions or metrics based on which Analytics data is sorted.',
            }),
          ),
          'start-date': t.Optional(t.String({ description: 'Start date.' })),
          'start-index': t.Optional(
            t.Integer({
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              description: 'Start index.',
            }),
          ),
        },
        { description: 'Analytics data request query parameters.' },
      ),
    ),
    rows: t.Optional(
      t.Array(
        t.Array(
          t.Object(
            {
              conversionPathValue: t.Optional(
                t.Array(
                  t.Object({
                    interactionType: t.Optional(
                      t.String({
                        description:
                          'Type of an interaction on conversion path. Such as CLICK, IMPRESSION etc.',
                      }),
                    ),
                    nodeValue: t.Optional(
                      t.String({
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
              primitiveValue: t.Optional(
                t.String({ description: 'A primitive dimension value. A primitive metric value.' }),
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
    sampleSize: t.Optional(
      t.String({ description: 'The number of samples used to calculate the result.' }),
    ),
    sampleSpace: t.Optional(
      t.String({
        description: 'Total size of the sample space from which the samples were selected.',
      }),
    ),
    selfLink: t.Optional(t.String({ description: 'Link to this page.' })),
    totalResults: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The total number of rows for the query, regardless of the number of rows in the response.',
      }),
    ),
    totalsForAllResults: t.Optional(
      t.Record(
        t.String(),
        t.String({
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
  { description: 'Multi-Channel Funnels data for a given view (profile).' },
)

export const ProfileFilterLinkSchema = t.Object(
  {
    filterRef: t.Optional(FilterRefSchema),
    id: t.Optional(t.String({ description: 'Profile filter link ID.' })),
    kind: t.ReadonlyOptional(
      t.String({
        description: 'Resource type for Analytics filter.',
        default: 'analytics#profileFilterLink',
        readOnly: true,
      }),
    ),
    profileRef: t.Optional(ProfileRefSchema),
    rank: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "The rank of this profile filter link relative to the other filters linked to the same profile.\nFor readonly (i.e., list and get) operations, the rank always starts at 1.\nFor write (i.e., create, update, or delete) operations, you may specify a value between 0 and 255 inclusively, [0, 255]. In order to insert a link at the end of the list, either don't specify a rank or set a rank to a number greater than the largest rank in the list. In order to insert a link to the beginning of the list specify a rank that is less than or equal to 1. The new link will move all existing filters with the same or lower rank down the list. After the link is inserted/updated/deleted all profile filter links will be renumbered starting at 1.",
      }),
    ),
    selfLink: t.ReadonlyOptional(
      t.String({ description: 'Link for this profile filter link.', readOnly: true }),
    ),
  },
  { description: 'JSON template for an Analytics profile filter link.' },
)

export const ProfileFilterLinksSchema = t.Object(
  {
    items: t.Optional(
      t.Array(ProfileFilterLinkSchema, { description: 'A list of profile filter links.' }),
    ),
    itemsPerPage: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The maximum number of resources the response can contain, regardless of the actual number of resources returned. Its value ranges from 1 to 1,000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
      }),
    ),
    kind: t.Optional(
      t.String({ description: 'Collection type.', default: 'analytics#profileFilterLinks' }),
    ),
    nextLink: t.Optional(
      t.String({ description: 'Link to next page for this profile filter link collection.' }),
    ),
    previousLink: t.Optional(
      t.String({ description: 'Link to previous page for this profile filter link collection.' }),
    ),
    startIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The starting index of the resources, which is 1 by default or otherwise specified by the start-index query parameter.',
      }),
    ),
    totalResults: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The total number of results for the query, regardless of the number of results in the response.',
      }),
    ),
    username: t.Optional(t.String({ description: 'Email ID of the authenticated user' })),
  },
  {
    description:
      'A profile filter link collection lists profile filter links between profiles and filters. Each resource in the collection corresponds to a profile filter link.',
  },
)

export const ProfilesSchema = t.Object(
  {
    items: t.Optional(t.Array(ProfileSchema, { description: 'A list of views (profiles).' })),
    itemsPerPage: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The maximum number of resources the response can contain, regardless of the actual number of resources returned. Its value ranges from 1 to 1000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
      }),
    ),
    kind: t.Optional(t.String({ description: 'Collection type.', default: 'analytics#profiles' })),
    nextLink: t.Optional(
      t.String({ description: 'Link to next page for this view (profile) collection.' }),
    ),
    previousLink: t.Optional(
      t.String({ description: 'Link to previous page for this view (profile) collection.' }),
    ),
    startIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The starting index of the resources, which is 1 by default or otherwise specified by the start-index query parameter.',
      }),
    ),
    totalResults: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The total number of results for the query, regardless of the number of results in the response.',
      }),
    ),
    username: t.Optional(t.String({ description: 'Email ID of the authenticated user' })),
  },
  {
    description:
      'A view (profile) collection lists Analytics views (profiles) to which the user has access. Each resource in the collection corresponds to a single Analytics view (profile).',
  },
)

export const RealtimeDataSchema = t.Object(
  {
    columnHeaders: t.Optional(
      t.Array(
        t.Object({
          columnType: t.Optional(
            t.String({ description: 'Column Type. Either DIMENSION or METRIC.' }),
          ),
          dataType: t.Optional(
            t.String({
              description:
                'Data type. Dimension column headers have only STRING as the data type. Metric column headers have data types for metric values such as INTEGER, DOUBLE, CURRENCY etc.',
            }),
          ),
          name: t.Optional(t.String({ description: 'Column name.' })),
        }),
        {
          description:
            'Column headers that list dimension names followed by the metric names. The order of dimensions and metrics is same as specified in the request.',
        },
      ),
    ),
    id: t.Optional(t.String({ description: 'Unique ID for this data response.' })),
    kind: t.Optional(
      t.String({ description: 'Resource type.', default: 'analytics#realtimeData' }),
    ),
    profileInfo: t.Optional(
      t.Object(
        {
          accountId: t.Optional(
            t.String({ description: 'Account ID to which this view (profile) belongs.' }),
          ),
          internalWebPropertyId: t.Optional(
            t.String({
              description: 'Internal ID for the web property to which this view (profile) belongs.',
            }),
          ),
          profileId: t.Optional(t.String({ description: 'View (Profile) ID.' })),
          profileName: t.Optional(t.String({ description: 'View (Profile) name.' })),
          tableId: t.Optional(t.String({ description: 'Table ID for view (profile).' })),
          webPropertyId: t.Optional(
            t.String({ description: 'Web Property ID to which this view (profile) belongs.' }),
          ),
        },
        {
          description:
            'Information for the view (profile), for which the real time data was requested.',
        },
      ),
    ),
    query: t.Optional(
      t.Object(
        {
          dimensions: t.Optional(t.String({ description: 'List of real time dimensions.' })),
          filters: t.Optional(
            t.String({ description: 'Comma-separated list of dimension or metric filters.' }),
          ),
          ids: t.Optional(t.String({ description: 'Unique table ID.' })),
          'max-results': t.Optional(
            t.Integer({
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              description: 'Maximum results per page.',
            }),
          ),
          metrics: t.Optional(t.Array(t.String(), { description: 'List of real time metrics.' })),
          sort: t.Optional(
            t.Array(t.String(), {
              description: 'List of dimensions or metrics based on which real time data is sorted.',
            }),
          ),
        },
        { description: 'Real time data request query parameters.' },
      ),
    ),
    rows: t.Optional(
      t.Array(t.Array(t.String()), {
        description:
          'Real time data rows, where each row contains a list of dimension values followed by the metric values. The order of dimensions and metrics is same as specified in the request.',
      }),
    ),
    selfLink: t.Optional(t.String({ description: 'Link to this page.' })),
    totalResults: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The total number of rows for the query, regardless of the number of rows in the response.',
      }),
    ),
    totalsForAllResults: t.Optional(
      t.Record(
        t.String(),
        t.String({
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
  { description: 'Real time data for a given view (profile).' },
)

export const RemarketingAudienceSchema = t.Object(
  {
    accountId: t.Optional(
      t.String({ description: 'Account ID to which this remarketing audience belongs.' }),
    ),
    audienceDefinition: t.Optional(
      t.Object(
        { includeConditions: t.Optional(IncludeConditionsSchema) },
        {
          description:
            'The simple audience definition that will cause a user to be added to an audience.',
        },
      ),
    ),
    audienceType: t.Optional(
      t.String({ description: 'The type of audience, either SIMPLE or STATE_BASED.' }),
    ),
    created: t.ReadonlyOptional(
      t.Date({ description: 'Time this remarketing audience was created.', readOnly: true }),
    ),
    description: t.ReadonlyOptional(
      t.String({ description: 'The description of this remarketing audience.', readOnly: true }),
    ),
    id: t.Optional(t.String({ description: 'Remarketing Audience ID.' })),
    internalWebPropertyId: t.ReadonlyOptional(
      t.String({
        description: 'Internal ID for the web property to which this remarketing audience belongs.',
        readOnly: true,
      }),
    ),
    kind: t.Optional(
      t.String({ description: 'Collection type.', default: 'analytics#remarketingAudience' }),
    ),
    linkedAdAccounts: t.Optional(
      t.Array(LinkedForeignAccountSchema, {
        description:
          'The linked ad accounts associated with this remarketing audience. A remarketing audience can have only one linkedAdAccount currently.',
      }),
    ),
    linkedViews: t.Optional(
      t.Array(t.String(), {
        description: 'The views (profiles) that this remarketing audience is linked to.',
      }),
    ),
    name: t.Optional(t.String({ description: 'The name of this remarketing audience.' })),
    stateBasedAudienceDefinition: t.Optional(
      t.Object(
        {
          excludeConditions: t.Optional(
            t.Object(
              {
                exclusionDuration: t.Optional(
                  t.String({
                    description: 'Whether to make the exclusion TEMPORARY or PERMANENT.',
                  }),
                ),
                segment: t.Optional(
                  t.String({
                    description:
                      'The segment condition that will cause a user to be removed from an audience.',
                  }),
                ),
              },
              { description: 'Defines the conditions to exclude users from the audience.' },
            ),
          ),
          includeConditions: t.Optional(IncludeConditionsSchema),
        },
        {
          description:
            'A state based audience definition that will cause a user to be added or removed from an audience.',
        },
      ),
    ),
    updated: t.ReadonlyOptional(
      t.Date({ description: 'Time this remarketing audience was last modified.', readOnly: true }),
    ),
    webPropertyId: t.Optional(
      t.String({
        description:
          'Web property ID of the form UA-XXXXX-YY to which this remarketing audience belongs.',
      }),
    ),
  },
  { description: 'JSON template for an Analytics remarketing audience.' },
)

export const RemarketingAudiencesSchema = t.Object(
  {
    items: t.Optional(
      t.Array(RemarketingAudienceSchema, { description: 'A list of remarketing audiences.' }),
    ),
    itemsPerPage: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The maximum number of resources the response can contain, regardless of the actual number of resources returned. Its value ranges from 1 to 1000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
      }),
    ),
    kind: t.Optional(
      t.String({ description: 'Collection type.', default: 'analytics#remarketingAudiences' }),
    ),
    nextLink: t.Optional(
      t.String({ description: 'Link to next page for this remarketing audience collection.' }),
    ),
    previousLink: t.Optional(
      t.String({ description: 'Link to previous page for this view (profile) collection.' }),
    ),
    startIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The starting index of the resources, which is 1 by default or otherwise specified by the start-index query parameter.',
      }),
    ),
    totalResults: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The total number of results for the query, regardless of the number of results in the response.',
      }),
    ),
    username: t.Optional(t.String({ description: 'Email ID of the authenticated user' })),
  },
  {
    description:
      'A remarketing audience collection lists Analytics remarketing audiences to which the user has access. Each resource in the collection corresponds to a single Analytics remarketing audience.',
  },
)

export const SegmentSchema = t.Object(
  {
    created: t.Optional(t.Date({ description: 'Time the segment was created.' })),
    definition: t.Optional(t.String({ description: 'Segment definition.' })),
    id: t.Optional(t.String({ description: 'Segment ID.' })),
    kind: t.Optional(
      t.String({
        description: 'Resource type for Analytics segment.',
        default: 'analytics#segment',
      }),
    ),
    name: t.Optional(t.String({ description: 'Segment name.' })),
    segmentId: t.Optional(
      t.String({
        description: "Segment ID. Can be used with the 'segment' parameter in Core Reporting API.",
      }),
    ),
    selfLink: t.Optional(t.String({ description: 'Link for this segment.' })),
    type: t.Optional(
      t.String({ description: 'Type for a segment. Possible values are "BUILT_IN" or "CUSTOM".' }),
    ),
    updated: t.Optional(t.Date({ description: 'Time the segment was last modified.' })),
  },
  { description: 'JSON template for an Analytics segment.' },
)

export const SegmentsSchema = t.Object(
  {
    items: t.Optional(t.Array(SegmentSchema, { description: 'A list of segments.' })),
    itemsPerPage: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The maximum number of resources the response can contain, regardless of the actual number of resources returned. Its value ranges from 1 to 1000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
      }),
    ),
    kind: t.Optional(
      t.String({ description: 'Collection type for segments.', default: 'analytics#segments' }),
    ),
    nextLink: t.Optional(
      t.String({ description: 'Link to next page for this segment collection.' }),
    ),
    previousLink: t.Optional(
      t.String({ description: 'Link to previous page for this segment collection.' }),
    ),
    startIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The starting index of the resources, which is 1 by default or otherwise specified by the start-index query parameter.',
      }),
    ),
    totalResults: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The total number of results for the query, regardless of the number of results in the response.',
      }),
    ),
    username: t.Optional(t.String({ description: 'Email ID of the authenticated user' })),
  },
  {
    description:
      'An segment collection lists Analytics segments that the user has access to. Each resource in the collection corresponds to a single Analytics segment.',
  },
)

export const UnsampledReportSchema = t.Object(
  {
    accountId: t.Optional(
      t.String({ description: 'Account ID to which this unsampled report belongs.' }),
    ),
    cloudStorageDownloadDetails: t.ReadonlyOptional(
      t.Object(
        {
          bucketId: t.Optional(
            t.String({ description: 'Id of the bucket the file object is stored in.' }),
          ),
          objectId: t.Optional(
            t.String({ description: 'Id of the file object containing the report data.' }),
          ),
        },
        {
          description: 'Download details for a file stored in Google Cloud Storage.',
          readOnly: true,
        },
      ),
    ),
    created: t.ReadonlyOptional(
      t.Date({ description: 'Time this unsampled report was created.', readOnly: true }),
    ),
    dimensions: t.Optional(t.String({ description: 'The dimensions for the unsampled report.' })),
    downloadType: t.ReadonlyOptional(
      t.String({
        description:
          'The type of download you need to use for the report data file. Possible values include `GOOGLE_DRIVE` and `GOOGLE_CLOUD_STORAGE`. If the value is `GOOGLE_DRIVE`, see the `driveDownloadDetails` field. If the value is `GOOGLE_CLOUD_STORAGE`, see the `cloudStorageDownloadDetails` field.',
        readOnly: true,
      }),
    ),
    driveDownloadDetails: t.ReadonlyOptional(
      t.Object(
        {
          documentId: t.Optional(
            t.String({ description: 'Id of the document/file containing the report data.' }),
          ),
        },
        { description: 'Download details for a file stored in Google Drive.', readOnly: true },
      ),
    ),
    'end-date': t.Optional(t.String({ description: 'The end date for the unsampled report.' })),
    filters: t.Optional(t.String({ description: 'The filters for the unsampled report.' })),
    id: t.Optional(t.String({ description: 'Unsampled report ID.' })),
    kind: t.ReadonlyOptional(
      t.String({
        description: 'Resource type for an Analytics unsampled report.',
        default: 'analytics#unsampledReport',
        readOnly: true,
      }),
    ),
    metrics: t.Optional(t.String({ description: 'The metrics for the unsampled report.' })),
    profileId: t.Optional(
      t.String({ description: 'View (Profile) ID to which this unsampled report belongs.' }),
    ),
    segment: t.Optional(t.String({ description: 'The segment for the unsampled report.' })),
    selfLink: t.ReadonlyOptional(
      t.String({ description: 'Link for this unsampled report.', readOnly: true }),
    ),
    'start-date': t.Optional(t.String({ description: 'The start date for the unsampled report.' })),
    status: t.ReadonlyOptional(
      t.String({
        description:
          'Status of this unsampled report. Possible values are PENDING, COMPLETED, or FAILED.',
        readOnly: true,
      }),
    ),
    title: t.Optional(t.String({ description: 'Title of the unsampled report.' })),
    updated: t.ReadonlyOptional(
      t.Date({ description: 'Time this unsampled report was last modified.', readOnly: true }),
    ),
    webPropertyId: t.Optional(
      t.String({
        description:
          'Web property ID to which this unsampled report belongs. The web property ID is of the form UA-XXXXX-YY.',
      }),
    ),
  },
  { description: 'JSON template for Analytics unsampled report resource.' },
)

export const UnsampledReportsSchema = t.Object(
  {
    items: t.Optional(
      t.Array(UnsampledReportSchema, { description: 'A list of unsampled reports.' }),
    ),
    itemsPerPage: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The maximum number of resources the response can contain, regardless of the actual number of resources returned. Its value ranges from 1 to 1000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
      }),
    ),
    kind: t.Optional(
      t.String({ description: 'Collection type.', default: 'analytics#unsampledReports' }),
    ),
    nextLink: t.Optional(
      t.String({ description: 'Link to next page for this unsampled report collection.' }),
    ),
    previousLink: t.Optional(
      t.String({ description: 'Link to previous page for this unsampled report collection.' }),
    ),
    startIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The starting index of the resources, which is 1 by default or otherwise specified by the start-index query parameter.',
      }),
    ),
    totalResults: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The total number of results for the query, regardless of the number of resources in the result.',
      }),
    ),
    username: t.Optional(t.String({ description: 'Email ID of the authenticated user' })),
  },
  {
    description:
      'An unsampled report collection lists Analytics unsampled reports to which the user has access. Each view (profile) can have a set of unsampled reports. Each resource in the unsampled report collection corresponds to a single Analytics unsampled report.',
  },
)

export const UploadSchema = t.Object(
  {
    accountId: t.Optional(t.String({ description: 'Account Id to which this upload belongs.' })),
    customDataSourceId: t.Optional(
      t.String({ description: 'Custom data source Id to which this data import belongs.' }),
    ),
    errors: t.Optional(t.Array(t.String(), { description: 'Data import errors collection.' })),
    id: t.Optional(t.String({ description: 'A unique ID for this upload.' })),
    kind: t.Optional(
      t.String({ description: 'Resource type for Analytics upload.', default: 'analytics#upload' }),
    ),
    status: t.Optional(
      t.String({
        description:
          'Upload status. Possible values: PENDING, COMPLETED, FAILED, DELETING, DELETED.',
      }),
    ),
    uploadTime: t.Optional(t.Date({ description: 'Time this file is uploaded.' })),
  },
  { description: 'Metadata returned for an upload operation.' },
)

export const UploadsSchema = t.Object(
  {
    items: t.Optional(t.Array(UploadSchema, { description: 'A list of uploads.' })),
    itemsPerPage: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The maximum number of resources the response can contain, regardless of the actual number of resources returned. Its value ranges from 1 to 1000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
      }),
    ),
    kind: t.Optional(t.String({ description: 'Collection type.', default: 'analytics#uploads' })),
    nextLink: t.Optional(
      t.String({ description: 'Link to next page for this upload collection.' }),
    ),
    previousLink: t.Optional(
      t.String({ description: 'Link to previous page for this upload collection.' }),
    ),
    startIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The starting index of the resources, which is 1 by default or otherwise specified by the start-index query parameter.',
      }),
    ),
    totalResults: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The total number of results for the query, regardless of the number of resources in the result.',
      }),
    ),
  },
  {
    description:
      'Upload collection lists Analytics uploads to which the user has access. Each custom data source can have a set of uploads. Each resource in the upload collection corresponds to a single Analytics data upload.',
  },
)

export const UserDeletionRequestSchema = t.Object(
  {
    deletionRequestTime: t.ReadonlyOptional(
      t.Date({
        description:
          'This marks the point in time for which all user data before should be deleted',
        readOnly: true,
      }),
    ),
    firebaseProjectId: t.Optional(t.String({ description: 'Firebase Project Id' })),
    id: t.Optional(
      t.Object(
        {
          type: t.Optional(t.String({ description: 'Type of user' })),
          userId: t.Optional(t.String({ description: "The User's id" })),
        },
        { description: 'User ID.' },
      ),
    ),
    kind: t.Optional(
      t.String({
        description: 'Value is "analytics#userDeletionRequest".',
        default: 'analytics#userDeletionRequest',
      }),
    ),
    propertyId: t.Optional(t.String({ description: 'Property ID' })),
    webPropertyId: t.Optional(
      t.String({ description: 'Web property ID of the form UA-XXXXX-YY.' }),
    ),
  },
  { description: 'JSON template for a user deletion request resource.' },
)

export const WebpropertiesSchema = t.Object(
  {
    items: t.Optional(t.Array(WebpropertySchema, { description: 'A list of web properties.' })),
    itemsPerPage: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The maximum number of resources the response can contain, regardless of the actual number of resources returned. Its value ranges from 1 to 1000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
      }),
    ),
    kind: t.Optional(
      t.String({ description: 'Collection type.', default: 'analytics#webproperties' }),
    ),
    nextLink: t.Optional(
      t.String({ description: 'Link to next page for this web property collection.' }),
    ),
    previousLink: t.Optional(
      t.String({ description: 'Link to previous page for this web property collection.' }),
    ),
    startIndex: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The starting index of the resources, which is 1 by default or otherwise specified by the start-index query parameter.',
      }),
    ),
    totalResults: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The total number of results for the query, regardless of the number of results in the response.',
      }),
    ),
    username: t.Optional(t.String({ description: 'Email ID of the authenticated user' })),
  },
  {
    description:
      'A web property collection lists Analytics web properties to which the user has access. Each resource in the collection corresponds to a single Analytics web property.',
  },
)
