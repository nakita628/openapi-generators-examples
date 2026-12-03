import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AccountSchema = type({
  'childLink?': type({
    'href?': type('string').describe('Link to the list of web properties for this account.'),
    'type?': type('string').describe(
      'Type of the child link. Its value is "analytics#webproperties".',
    ),
  }).describe(
    'Child link for an account entry. Points to the list of web properties for this account.',
  ),
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time the account was created.'),
  'id?': type('string').describe('Account ID.'),
  'kind?': type('string').describe('Resource type for Analytics account.'),
  'name?': type('string').describe('Account name.'),
  'permissions?': type({
    'effective?': type('string[]').describe(
      'All the permissions that the user has for this account. These include any implied permissions (e.g., EDIT implies VIEW).',
    ),
  }).describe('Permissions the user has for this account.'),
  'selfLink?': type('string').describe('Link for this account.'),
  'starred?': type('boolean').describe('Indicates whether this account is starred or not.'),
  'updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time the account was last modified.'),
}).describe('JSON template for Analytics account entry.')

export type Account = typeof AccountSchema.infer

export const AccountRefSchema = type({
  'href?': type('string').describe('Link for this account.'),
  'id?': type('string').describe('Account ID.'),
  'kind?': type('string').describe('Analytics account reference.'),
  'name?': type('string').describe('Account name.'),
}).describe('JSON template for a linked account.')

export type AccountRef = typeof AccountRefSchema.infer

export const ProfileSummarySchema = type({
  'id?': type('string').describe('View (profile) ID.'),
  'kind?': type('string').describe('Resource type for Analytics ProfileSummary.'),
  'name?': type('string').describe('View (profile) name.'),
  'starred?': type('boolean').describe('Indicates whether this view (profile) is starred or not.'),
  'type?': type('string').describe('View (Profile) type. Supported types: WEB or APP.'),
}).describe(
  'JSON template for an Analytics ProfileSummary. ProfileSummary returns basic information (i.e., summary) for a profile.',
)

export type ProfileSummary = typeof ProfileSummarySchema.infer

export const WebPropertySummarySchema = type({
  'id?': type('string').describe('Web property ID of the form UA-XXXXX-YY.'),
  'internalWebPropertyId?': type('string').describe('Internal ID for this web property.'),
  'kind?': type('string').describe('Resource type for Analytics WebPropertySummary.'),
  'level?': type('string').describe(
    'Level for this web property. Possible values are STANDARD or PREMIUM.',
  ),
  'name?': type('string').describe('Web property name.'),
  'profiles?': type(ProfileSummarySchema)
    .array()
    .describe('List of profiles under this web property.'),
  'starred?': type('boolean').describe('Indicates whether this web property is starred or not.'),
  'websiteUrl?': type('string').describe('Website url for this web property.'),
}).describe(
  'JSON template for an Analytics WebPropertySummary. WebPropertySummary returns basic information (i.e., summary) for a web property.',
)

export type WebPropertySummary = typeof WebPropertySummarySchema.infer

export const AccountSummarySchema = type({
  'id?': type('string').describe('Account ID.'),
  'kind?': type('string').describe('Resource type for Analytics AccountSummary.'),
  'name?': type('string').describe('Account name.'),
  'starred?': type('boolean').describe('Indicates whether this account is starred or not.'),
  'webProperties?': type(WebPropertySummarySchema)
    .array()
    .describe('List of web properties under this account.'),
}).describe(
  'JSON template for an Analytics AccountSummary. An AccountSummary is a lightweight tree comprised of properties/profiles.',
)

export type AccountSummary = typeof AccountSummarySchema.infer

export const AccountSummariesSchema = type({
  'items?': type(AccountSummarySchema).array().describe('A list of AccountSummaries.'),
  'itemsPerPage?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of resources the response can contain, regardless of the actual number of resources returned. Its value ranges from 1 to 1000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
  ),
  'kind?': type('string').describe('Collection type.'),
  'nextLink?': type('string').describe('Link to next page for this AccountSummary collection.'),
  'previousLink?': type('string').describe(
    'Link to previous page for this AccountSummary collection.',
  ),
  'startIndex?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The starting index of the resources, which is 1 by default or otherwise specified by the start-index query parameter.',
  ),
  'totalResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of results for the query, regardless of the number of results in the response.',
  ),
  'username?': type('string').describe('Email ID of the authenticated user'),
}).describe(
  'An AccountSummary collection lists a summary of accounts, properties and views (profiles) to which the user has access. Each resource in the collection corresponds to a single AccountSummary.',
)

export type AccountSummaries = typeof AccountSummariesSchema.infer

export const ProfileSchema = type({
  'accountId?': type('string').describe('Account ID to which this view (profile) belongs.'),
  'botFilteringEnabled?': type('boolean').describe(
    'Indicates whether bot filtering is enabled for this view (profile).',
  ),
  'childLink?': type({
    'href?': type('string').describe('Link to the list of goals for this view (profile).'),
    'type?': type('string').describe('Value is "analytics#goals".'),
  }).describe(
    'Child link for this view (profile). Points to the list of goals for this view (profile).',
  ),
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time this view (profile) was created.'),
  'currency?': type('string').describe(
    'The currency type associated with this view (profile), defaults to USD. The supported values are:\nUSD, JPY, EUR, GBP, AUD, KRW, BRL, CNY, DKK, RUB, SEK, NOK, PLN, TRY, TWD, HKD, THB, IDR, ARS, MXN, VND, PHP, INR, CHF, CAD, CZK, NZD, HUF, BGN, LTL, ZAR, UAH, AED, BOB, CLP, COP, EGP, HRK, ILS, MAD, MYR, PEN, PKR, RON, RSD, SAR, SGD, VEF, LVL',
  ),
  'defaultPage?': type('string').describe('Default page for this view (profile).'),
  'eCommerceTracking?': type('boolean').describe(
    'Indicates whether ecommerce tracking is enabled for this view (profile).',
  ),
  'enhancedECommerceTracking?': type('boolean').describe(
    'Indicates whether enhanced ecommerce tracking is enabled for this view (profile). This property can only be enabled if ecommerce tracking is enabled.',
  ),
  'excludeQueryParameters?': type('string').describe(
    'The query parameters that are excluded from this view (profile).',
  ),
  'id?': type('string').describe('View (Profile) ID.'),
  'internalWebPropertyId?': type('string').describe(
    'Internal ID for the web property to which this view (profile) belongs.',
  ),
  'kind?': type('string').describe('Resource type for Analytics view (profile).'),
  'name?': type('string').describe('Name of this view (profile).'),
  'parentLink?': type({
    'href?': type('string').describe(
      'Link to the web property to which this view (profile) belongs.',
    ),
    'type?': type('string').describe('Value is "analytics#webproperty".'),
  }).describe(
    'Parent link for this view (profile). Points to the web property to which this view (profile) belongs.',
  ),
  'permissions?': type({
    'effective?': type('string[]').describe(
      'All the permissions that the user has for this view (profile). These include any implied permissions (e.g., EDIT implies VIEW) or inherited permissions from the parent web property.',
    ),
  }).describe('Permissions the user has for this view (profile).'),
  'selfLink?': type('string').describe('Link for this view (profile).'),
  'siteSearchCategoryParameters?': type('string').describe(
    'Site search category parameters for this view (profile).',
  ),
  'siteSearchQueryParameters?': type('string').describe(
    'The site search query parameters for this view (profile).',
  ),
  'starred?': type('boolean').describe('Indicates whether this view (profile) is starred or not.'),
  'stripSiteSearchCategoryParameters?': type('boolean').describe(
    'Whether or not Analytics will strip search category parameters from the URLs in your reports.',
  ),
  'stripSiteSearchQueryParameters?': type('boolean').describe(
    'Whether or not Analytics will strip search query parameters from the URLs in your reports.',
  ),
  'timezone?': type('string').describe(
    'Time zone for which this view (profile) has been configured. Time zones are identified by strings from the TZ database.',
  ),
  'type?': type('string').describe('View (Profile) type. Supported types: WEB or APP.'),
  'updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time this view (profile) was last modified.'),
  'webPropertyId?': type('string').describe(
    'Web property ID of the form UA-XXXXX-YY to which this view (profile) belongs.',
  ),
  'websiteUrl?': type('string').describe('Website URL for this view (profile).'),
}).describe('JSON template for an Analytics view (profile).')

export type Profile = typeof ProfileSchema.infer

export const WebpropertySchema = type({
  'accountId?': type('string').describe('Account ID to which this web property belongs.'),
  'childLink?': type({
    'href?': type('string').describe('Link to the list of views (profiles) for this web property.'),
    'type?': type('string').describe('Type of the parent link. Its value is "analytics#profiles".'),
  }).describe(
    'Child link for this web property. Points to the list of views (profiles) for this web property.',
  ),
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time this web property was created.'),
  'dataRetentionResetOnNewActivity?': type('boolean').describe(
    'Set to true to reset the retention period of the user identifier with each new event from that user (thus setting the expiration date to current time plus retention period).\nSet to false to delete data associated with the user identifier automatically after the rentention period.\nThis property cannot be set on insert.',
  ),
  'dataRetentionTtl?': type('string').describe(
    'The length of time for which user and event data is retained.\nThis property cannot be set on insert.',
  ),
  'defaultProfileId?': type('string').describe('Default view (profile) ID.'),
  'id?': type('string').describe('Web property ID of the form UA-XXXXX-YY.'),
  'industryVertical?': type('string').describe(
    'The industry vertical/category selected for this web property.',
  ),
  'internalWebPropertyId?': type('string').describe('Internal ID for this web property.'),
  'kind?': type('string').describe('Resource type for Analytics WebProperty.'),
  'level?': type('string').describe(
    'Level for this web property. Possible values are STANDARD or PREMIUM.',
  ),
  'name?': type('string').describe('Name of this web property.'),
  'parentLink?': type({
    'href?': type('string').describe('Link to the account for this web property.'),
    'type?': type('string').describe('Type of the parent link. Its value is "analytics#account".'),
  }).describe(
    'Parent link for this web property. Points to the account to which this web property belongs.',
  ),
  'permissions?': type({
    'effective?': type('string[]').describe(
      'All the permissions that the user has for this web property. These include any implied permissions (e.g., EDIT implies VIEW) or inherited permissions from the parent account.',
    ),
  }).describe('Permissions the user has for this web property.'),
  'profileCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'View (Profile) count for this web property.',
  ),
  'selfLink?': type('string').describe('Link for this web property.'),
  'starred?': type('boolean').describe('Indicates whether this web property is starred or not.'),
  'updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time this web property was last modified.'),
  'websiteUrl?': type('string').describe('Website url for this web property.'),
}).describe('JSON template for an Analytics web property.')

export type Webproperty = typeof WebpropertySchema.infer

export const AccountTicketSchema = type({
  'account?': AccountSchema.describe('Account for this ticket.'),
  'id?': type('string').describe('Account ticket ID used to access the account ticket.'),
  'kind?': type('string').describe('Resource type for account ticket.'),
  'profile?': ProfileSchema.describe('View (Profile) for the account.'),
  'redirectUri?': type('string').describe(
    'Redirect URI where the user will be sent after accepting Terms of Service. Must be configured in APIs console as a callback URL.',
  ),
  'webproperty?': WebpropertySchema.describe('Web property for the account.'),
}).describe(
  'JSON template for an Analytics account ticket. The account ticket consists of the ticket ID and the basic information for the account, property and profile.',
)

export type AccountTicket = typeof AccountTicketSchema.infer

export const AccountTreeRequestSchema = type({
  'accountName?': 'string',
  'kind?': type('string').describe('Resource type for account ticket.'),
  'profileName?': 'string',
  'timezone?': 'string',
  'webpropertyName?': 'string',
  'websiteUrl?': 'string',
}).describe(
  'JSON template for an Analytics account tree requests. The account tree request is used in the provisioning api to create an account, property, and view (profile). It contains the basic information required to make these fields.',
)

export type AccountTreeRequest = typeof AccountTreeRequestSchema.infer

export const AccountTreeResponseSchema = type({
  'account?': AccountSchema.describe('The account created.'),
  'kind?': type('string').describe('Resource type for account ticket.'),
  'profile?': ProfileSchema.describe('View (Profile) for the account.'),
  'webproperty?': WebpropertySchema.describe('Web property for the account.'),
}).describe(
  'JSON template for an Analytics account tree response. The account tree response is used in the provisioning api to return the result of creating an account, property, and view (profile).',
)

export type AccountTreeResponse = typeof AccountTreeResponseSchema.infer

export const AccountsSchema = type({
  'items?': type(AccountSchema).array().describe('A list of accounts.'),
  'itemsPerPage?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of entries the response can contain, regardless of the actual number of entries returned. Its value ranges from 1 to 1000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
  ),
  'kind?': type('string').describe('Collection type.'),
  'nextLink?': type('string').describe('Next link for this account collection.'),
  'previousLink?': type('string').describe('Previous link for this account collection.'),
  'startIndex?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The starting index of the entries, which is 1 by default or otherwise specified by the start-index query parameter.',
  ),
  'totalResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of results for the query, regardless of the number of results in the response.',
  ),
  'username?': type('string').describe('Email ID of the authenticated user'),
}).describe(
  'An account collection provides a list of Analytics accounts to which a user has access. The account collection is the entry point to all management information. Each resource in the collection corresponds to a single Analytics account.',
)

export type Accounts = typeof AccountsSchema.infer

export const AdWordsAccountSchema = type({
  'autoTaggingEnabled?': type('boolean').describe(
    'True if auto-tagging is enabled on the Google Ads account. Read-only after the insert operation.',
  ),
  'customerId?': type('string').describe(
    'Customer ID. This field is required when creating a Google Ads link.',
  ),
  'kind?': type('string').describe('Resource type for Google Ads account.'),
}).describe('JSON template for an Google Ads account.')

export type AdWordsAccount = typeof AdWordsAccountSchema.infer

export const AnalyticsDataimportDeleteUploadDataRequestSchema = type({
  'customDataImportUids?': type('string[]').describe('A list of upload UIDs.'),
}).describe('Request template for the delete upload data request.')

export type AnalyticsDataimportDeleteUploadDataRequest =
  typeof AnalyticsDataimportDeleteUploadDataRequestSchema.infer

export const ColumnSchema = type({
  'attributes?': type({
    '[string]': type('string').describe('The name of the attribute.'),
  }).describe('Map of attribute name and value for this column.'),
  'id?': type('string').describe('Column id.'),
  'kind?': type('string').describe('Resource type for Analytics column.'),
}).describe('JSON template for a metadata column.')

export type Column = typeof ColumnSchema.infer

export const ColumnsSchema = type({
  'attributeNames?': type('string[]').describe('List of attributes names returned by columns.'),
  'etag?': type('string').describe(
    'Etag of collection. This etag can be compared with the last response etag to check if response has changed.',
  ),
  'items?': type(ColumnSchema).array().describe('List of columns for a report type.'),
  'kind?': type('string').describe('Collection type.'),
  'totalResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of columns returned in the response.',
  ),
}).describe('Lists columns (dimensions and metrics) for a particular report type.')

export type Columns = typeof ColumnsSchema.infer

export const CustomDataSourceSchema = type({
  'accountId?': type('string').describe('Account ID to which this custom data source belongs.'),
  'childLink?': type({
    'href?': type('string').describe(
      'Link to the list of daily uploads for this custom data source. Link to the list of uploads for this custom data source.',
    ),
    'type?': type('string').describe(
      'Value is "analytics#dailyUploads". Value is "analytics#uploads".',
    ),
  }),
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time this custom data source was created.'),
  'description?': type('string').describe('Description of custom data source.'),
  'id?': type('string').describe('Custom data source ID.'),
  'importBehavior?': 'string',
  'kind?': type('string').describe('Resource type for Analytics custom data source.'),
  'name?': type('string').describe('Name of this custom data source.'),
  'parentLink?': type({
    'href?': type('string').describe(
      'Link to the web property to which this custom data source belongs.',
    ),
    'type?': type('string').describe('Value is "analytics#webproperty".'),
  }).describe(
    'Parent link for this custom data source. Points to the web property to which this custom data source belongs.',
  ),
  'profilesLinked?': type('string[]').describe(
    'IDs of views (profiles) linked to the custom data source.',
  ),
  'schema?': type('string[]').describe('Collection of schema headers of the custom data source.'),
  'selfLink?': type('string').describe('Link for this Analytics custom data source.'),
  'type?': type('string').describe('Type of the custom data source.'),
  'updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time this custom data source was last modified.'),
  'uploadType?': type('string').describe('Upload type of the custom data source.'),
  'webPropertyId?': type('string').describe(
    'Web property ID of the form UA-XXXXX-YY to which this custom data source belongs.',
  ),
}).describe('JSON template for an Analytics custom data source.')

export type CustomDataSource = typeof CustomDataSourceSchema.infer

export const CustomDataSourcesSchema = type({
  'items?': type(CustomDataSourceSchema).array().describe('Collection of custom data sources.'),
  'itemsPerPage?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of resources the response can contain, regardless of the actual number of resources returned. Its value ranges from 1 to 1000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
  ),
  'kind?': type('string').describe('Collection type.'),
  'nextLink?': type('string').describe('Link to next page for this custom data source collection.'),
  'previousLink?': type('string').describe(
    'Link to previous page for this custom data source collection.',
  ),
  'startIndex?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The starting index of the resources, which is 1 by default or otherwise specified by the start-index query parameter.',
  ),
  'totalResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of results for the query, regardless of the number of results in the response.',
  ),
  'username?': type('string').describe('Email ID of the authenticated user'),
}).describe(
  'Lists Analytics custom data sources to which the user has access. Each resource in the collection corresponds to a single Analytics custom data source.',
)

export type CustomDataSources = typeof CustomDataSourcesSchema.infer

export const CustomDimensionSchema = type({
  'accountId?': type('string').describe('Account ID.'),
  'active?': type('boolean').describe('Boolean indicating whether the custom dimension is active.'),
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time the custom dimension was created.'),
  'id?': type('string').describe('Custom dimension ID.'),
  'index?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Index of the custom dimension.',
  ),
  'kind?': type('string').describe(
    'Kind value for a custom dimension. Set to "analytics#customDimension". It is a read-only field.',
  ),
  'name?': type('string').describe('Name of the custom dimension.'),
  'parentLink?': type({
    'href?': type('string').describe('Link to the property to which the custom dimension belongs.'),
    'type?': type('string').describe('Type of the parent link. Set to "analytics#webproperty".'),
  }).describe(
    'Parent link for the custom dimension. Points to the property to which the custom dimension belongs.',
  ),
  'scope?': type('string').describe(
    'Scope of the custom dimension: HIT, SESSION, USER or PRODUCT.',
  ),
  'selfLink?': type('string').describe('Link for the custom dimension'),
  'updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time the custom dimension was last modified.'),
  'webPropertyId?': type('string').describe('Property ID.'),
}).describe('JSON template for Analytics Custom Dimension.')

export type CustomDimension = typeof CustomDimensionSchema.infer

export const CustomDimensionsSchema = type({
  'items?': type(CustomDimensionSchema).array().describe('Collection of custom dimensions.'),
  'itemsPerPage?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of resources the response can contain, regardless of the actual number of resources returned. Its value ranges from 1 to 1000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
  ),
  'kind?': type('string').describe('Collection type.'),
  'nextLink?': type('string').describe('Link to next page for this custom dimension collection.'),
  'previousLink?': type('string').describe(
    'Link to previous page for this custom dimension collection.',
  ),
  'startIndex?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The starting index of the resources, which is 1 by default or otherwise specified by the start-index query parameter.',
  ),
  'totalResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of results for the query, regardless of the number of results in the response.',
  ),
  'username?': type('string').describe('Email ID of the authenticated user'),
}).describe(
  'A custom dimension collection lists Analytics custom dimensions to which the user has access. Each resource in the collection corresponds to a single Analytics custom dimension.',
)

export type CustomDimensions = typeof CustomDimensionsSchema.infer

export const CustomMetricSchema = type({
  'accountId?': type('string').describe('Account ID.'),
  'active?': type('boolean').describe('Boolean indicating whether the custom metric is active.'),
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time the custom metric was created.'),
  'id?': type('string').describe('Custom metric ID.'),
  'index?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Index of the custom metric.',
  ),
  'kind?': type('string').describe(
    'Kind value for a custom metric. Set to "analytics#customMetric". It is a read-only field.',
  ),
  'max_value?': type('string').describe('Max value of custom metric.'),
  'min_value?': type('string').describe('Min value of custom metric.'),
  'name?': type('string').describe('Name of the custom metric.'),
  'parentLink?': type({
    'href?': type('string').describe('Link to the property to which the custom metric belongs.'),
    'type?': type('string').describe('Type of the parent link. Set to "analytics#webproperty".'),
  }).describe(
    'Parent link for the custom metric. Points to the property to which the custom metric belongs.',
  ),
  'scope?': type('string').describe('Scope of the custom metric: HIT or PRODUCT.'),
  'selfLink?': type('string').describe('Link for the custom metric'),
  'type?': type('string').describe('Data type of custom metric.'),
  'updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time the custom metric was last modified.'),
  'webPropertyId?': type('string').describe('Property ID.'),
}).describe('JSON template for Analytics Custom Metric.')

export type CustomMetric = typeof CustomMetricSchema.infer

export const CustomMetricsSchema = type({
  'items?': type(CustomMetricSchema).array().describe('Collection of custom metrics.'),
  'itemsPerPage?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of resources the response can contain, regardless of the actual number of resources returned. Its value ranges from 1 to 1000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
  ),
  'kind?': type('string').describe('Collection type.'),
  'nextLink?': type('string').describe('Link to next page for this custom metric collection.'),
  'previousLink?': type('string').describe(
    'Link to previous page for this custom metric collection.',
  ),
  'startIndex?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The starting index of the resources, which is 1 by default or otherwise specified by the start-index query parameter.',
  ),
  'totalResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of results for the query, regardless of the number of results in the response.',
  ),
  'username?': type('string').describe('Email ID of the authenticated user'),
}).describe(
  'A custom metric collection lists Analytics custom metrics to which the user has access. Each resource in the collection corresponds to a single Analytics custom metric.',
)

export type CustomMetrics = typeof CustomMetricsSchema.infer

export const WebPropertyRefSchema = type({
  'accountId?': type('string').describe('Account ID to which this web property belongs.'),
  'href?': type('string').describe('Link for this web property.'),
  'id?': type('string').describe('Web property ID of the form UA-XXXXX-YY.'),
  'internalWebPropertyId?': type('string').describe('Internal ID for this web property.'),
  'kind?': type('string').describe('Analytics web property reference.'),
  'name?': type('string').describe('Name of this web property.'),
}).describe('JSON template for a web property reference.')

export type WebPropertyRef = typeof WebPropertyRefSchema.infer

export const EntityAdWordsLinkSchema = type({
  'adWordsAccounts?': type(AdWordsAccountSchema)
    .array()
    .describe(
      'A list of Google Ads client accounts. These cannot be MCC accounts. This field is required when creating a Google Ads link. It cannot be empty.',
    ),
  'entity?': type({ 'webPropertyRef?': WebPropertyRefSchema }).describe(
    'Web property being linked.',
  ),
  'id?': type('string').describe('Entity Google Ads link ID'),
  'kind?': type('string').describe('Resource type for entity Google Ads link.'),
  'name?': type('string').describe(
    'Name of the link. This field is required when creating a Google Ads link.',
  ),
  'profileIds?': type('string[]').describe(
    'IDs of linked Views (Profiles) represented as strings.',
  ),
  'selfLink?': type('string').describe('URL link for this Google Analytics - Google Ads link.'),
}).describe('JSON template for Analytics Entity Google Ads Link.')

export type EntityAdWordsLink = typeof EntityAdWordsLinkSchema.infer

export const EntityAdWordsLinksSchema = type({
  'items?': type(EntityAdWordsLinkSchema).array().describe('A list of entity Google Ads links.'),
  'itemsPerPage?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of entries the response can contain, regardless of the actual number of entries returned. Its value ranges from 1 to 1000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
  ),
  'kind?': type('string').describe('Collection type.'),
  'nextLink?': type('string').describe('Next link for this Google Ads link collection.'),
  'previousLink?': type('string').describe('Previous link for this Google Ads link collection.'),
  'startIndex?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The starting index of the entries, which is 1 by default or otherwise specified by the start-index query parameter.',
  ),
  'totalResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of results for the query, regardless of the number of results in the response.',
  ),
}).describe(
  'An entity Google Ads link collection provides a list of GA-Google Ads links Each resource in this collection corresponds to a single link.',
)

export type EntityAdWordsLinks = typeof EntityAdWordsLinksSchema.infer

export const ProfileRefSchema = type({
  'accountId?': type('string').describe('Account ID to which this view (profile) belongs.'),
  'href?': type('string').describe('Link for this view (profile).'),
  'id?': type('string').describe('View (Profile) ID.'),
  'internalWebPropertyId?': type('string').describe(
    'Internal ID for the web property to which this view (profile) belongs.',
  ),
  'kind?': type('string').describe('Analytics view (profile) reference.'),
  'name?': type('string').describe('Name of this view (profile).'),
  'webPropertyId?': type('string').describe(
    'Web property ID of the form UA-XXXXX-YY to which this view (profile) belongs.',
  ),
}).describe('JSON template for a linked view (profile).')

export type ProfileRef = typeof ProfileRefSchema.infer

export const UserRefSchema = type({
  'email?': type('string').describe('Email ID of this user.'),
  'id?': type('string').describe('User ID.'),
  'kind?': 'string',
}).describe('JSON template for a user reference.')

export type UserRef = typeof UserRefSchema.infer

export const EntityUserLinkSchema = type({
  'entity?': type({
    'accountRef?': AccountRefSchema.describe('Account for this link.'),
    'profileRef?': ProfileRefSchema.describe('View (Profile) for this link.'),
    'webPropertyRef?': WebPropertyRefSchema.describe('Web property for this link.'),
  }).describe('Entity for this link. It can be an account, a web property, or a view (profile).'),
  'id?': type('string').describe('Entity user link ID'),
  'kind?': type('string').describe('Resource type for entity user link.'),
  'permissions?': type({
    'effective?': type('string[]').describe(
      'Effective permissions represent all the permissions that a user has for this entity. These include any implied permissions (e.g., EDIT implies VIEW) or inherited permissions from the parent entity. Effective permissions are read-only.',
    ),
    'local?': type('string[]').describe(
      'Permissions that a user has been assigned at this very level. Does not include any implied or inherited permissions. Local permissions are modifiable.',
    ),
  }).describe('Permissions the user has for this entity.'),
  'selfLink?': type('string').describe('Self link for this resource.'),
  'userRef?': UserRefSchema.describe('User reference.'),
}).describe(
  'JSON template for an Analytics Entity-User Link. Returns permissions that a user has for an entity.',
)

export type EntityUserLink = typeof EntityUserLinkSchema.infer

export const EntityUserLinksSchema = type({
  'items?': type(EntityUserLinkSchema).array().describe('A list of entity user links.'),
  'itemsPerPage?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of entries the response can contain, regardless of the actual number of entries returned. Its value ranges from 1 to 1000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
  ),
  'kind?': type('string').describe('Collection type.'),
  'nextLink?': type('string').describe('Next link for this account collection.'),
  'previousLink?': type('string').describe('Previous link for this account collection.'),
  'startIndex?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The starting index of the entries, which is 1 by default or otherwise specified by the start-index query parameter.',
  ),
  'totalResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of results for the query, regardless of the number of results in the response.',
  ),
}).describe(
  'An entity user link collection provides a list of Analytics ACL links Each resource in this collection corresponds to a single link.',
)

export type EntityUserLinks = typeof EntityUserLinksSchema.infer

export const ExperimentSchema = type({
  'accountId?': type('string').describe(
    'Account ID to which this experiment belongs. This field is read-only.',
  ),
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time the experiment was created. This field is read-only.'),
  'description?': type('string').describe('Notes about this experiment.'),
  'editableInGaUi?': type('boolean').describe(
    'If true, the end user will be able to edit the experiment via the Google Analytics user interface.',
  ),
  'endTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The ending time of the experiment (the time the status changed from RUNNING to ENDED). This field is present only if the experiment has ended. This field is read-only.',
  ),
  'equalWeighting?': type('boolean').describe(
    'Boolean specifying whether to distribute traffic evenly across all variations. If the value is False, content experiments follows the default behavior of adjusting traffic dynamically based on variation performance. Optional -- defaults to False. This field may not be changed for an experiment whose status is ENDED.',
  ),
  'id?': type('string').describe(
    'Experiment ID. Required for patch and update. Disallowed for create.',
  ),
  'internalWebPropertyId?': type('string').describe(
    'Internal ID for the web property to which this experiment belongs. This field is read-only.',
  ),
  'kind?': type('string').describe(
    'Resource type for an Analytics experiment. This field is read-only.',
  ),
  'minimumExperimentLengthInDays?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'An integer number in [3, 90]. Specifies the minimum length of the experiment. Can be changed for a running experiment. This field may not be changed for an experiments whose status is ENDED.',
  ),
  'name?': type('string').describe(
    'Experiment name. This field may not be changed for an experiment whose status is ENDED. This field is required when creating an experiment.',
  ),
  'objectiveMetric?': type('string').describe(
    'The metric that the experiment is optimizing. Valid values: "ga:goal(n)Completions", "ga:adsenseAdsClicks", "ga:adsenseAdsViewed", "ga:adsenseRevenue", "ga:bounces", "ga:pageviews", "ga:sessionDuration", "ga:transactions", "ga:transactionRevenue". This field is required if status is "RUNNING" and servingFramework is one of "REDIRECT" or "API".',
  ),
  'optimizationType?': type('string').describe(
    'Whether the objectiveMetric should be minimized or maximized. Possible values: "MAXIMUM", "MINIMUM". Optional--defaults to "MAXIMUM". Cannot be specified without objectiveMetric. Cannot be modified when status is "RUNNING" or "ENDED".',
  ),
  'parentLink?': type({
    'href?': type('string').describe(
      'Link to the view (profile) to which this experiment belongs. This field is read-only.',
    ),
    'type?': type('string').describe('Value is "analytics#profile". This field is read-only.'),
  }).describe(
    'Parent link for an experiment. Points to the view (profile) to which this experiment belongs.',
  ),
  'profileId?': type('string').describe(
    'View (Profile) ID to which this experiment belongs. This field is read-only.',
  ),
  'reasonExperimentEnded?': type('string').describe(
    'Why the experiment ended. Possible values: "STOPPED_BY_USER", "WINNER_FOUND", "EXPERIMENT_EXPIRED", "ENDED_WITH_NO_WINNER", "GOAL_OBJECTIVE_CHANGED". "ENDED_WITH_NO_WINNER" means that the experiment didn\'t expire but no winner was projected to be found. If the experiment status is changed via the API to ENDED this field is set to STOPPED_BY_USER. This field is read-only.',
  ),
  'rewriteVariationUrlsAsOriginal?': type('boolean').describe(
    'Boolean specifying whether variations URLS are rewritten to match those of the original. This field may not be changed for an experiments whose status is ENDED.',
  ),
  'selfLink?': type('string').describe('Link for this experiment. This field is read-only.'),
  'servingFramework?': type('string').describe(
    'The framework used to serve the experiment variations and evaluate the results. One of:  \n- REDIRECT: Google Analytics redirects traffic to different variation pages, reports the chosen variation and evaluates the results.\n- API: Google Analytics chooses and reports the variation to serve and evaluates the results; the caller is responsible for serving the selected variation.\n- EXTERNAL: The variations will be served externally and the chosen variation reported to Google Analytics. The caller is responsible for serving the selected variation and evaluating the results.',
  ),
  'snippet?': type('string').describe(
    'The snippet of code to include on the control page(s). This field is read-only.',
  ),
  'startTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The starting time of the experiment (the time the status changed from READY_TO_RUN to RUNNING). This field is present only if the experiment has started. This field is read-only.',
  ),
  'status?': type('string').describe(
    'Experiment status. Possible values: "DRAFT", "READY_TO_RUN", "RUNNING", "ENDED". Experiments can be created in the "DRAFT", "READY_TO_RUN" or "RUNNING" state. This field is required when creating an experiment.',
  ),
  'trafficCoverage?': type('number').describe(
    'A floating-point number in (0, 1]. Specifies the fraction of the traffic that participates in the experiment. Can be changed for a running experiment. This field may not be changed for an experiments whose status is ENDED.',
  ),
  'updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time the experiment was last modified. This field is read-only.'),
  'variations?': type(
    type({
      'name?': type('string').describe(
        'The name of the variation. This field is required when creating an experiment. This field may not be changed for an experiment whose status is ENDED.',
      ),
      'status?': type('string').describe(
        'Status of the variation. Possible values: "ACTIVE", "INACTIVE". INACTIVE variations are not served. This field may not be changed for an experiment whose status is ENDED.',
      ),
      'url?': type('string').describe(
        'The URL of the variation. This field may not be changed for an experiment whose status is RUNNING or ENDED.',
      ),
      'weight?': type('number').describe(
        'Weight that this variation should receive. Only present if the experiment is running. This field is read-only.',
      ),
      'won?': type('boolean').describe(
        'True if the experiment has ended and this variation performed (statistically) significantly better than the original. This field is read-only.',
      ),
    }),
  )
    .array()
    .describe(
      'Array of variations. The first variation in the array is the original. The number of variations may not change once an experiment is in the RUNNING state. At least two variations are required before status can be set to RUNNING.',
    ),
  'webPropertyId?': type('string').describe(
    'Web property ID to which this experiment belongs. The web property ID is of the form UA-XXXXX-YY. This field is read-only.',
  ),
  'winnerConfidenceLevel?': type('number').describe(
    'A floating-point number in (0, 1). Specifies the necessary confidence level to choose a winner. This field may not be changed for an experiments whose status is ENDED.',
  ),
  'winnerFound?': type('boolean').describe(
    'Boolean specifying whether a winner has been found for this experiment. This field is read-only.',
  ),
}).describe('JSON template for Analytics experiment resource.')

export type Experiment = typeof ExperimentSchema.infer

export const ExperimentsSchema = type({
  'items?': type(ExperimentSchema).array().describe('A list of experiments.'),
  'itemsPerPage?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of resources the response can contain, regardless of the actual number of resources returned. Its value ranges from 1 to 1000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
  ),
  'kind?': type('string').describe('Collection type.'),
  'nextLink?': type('string').describe('Link to next page for this experiment collection.'),
  'previousLink?': type('string').describe('Link to previous page for this experiment collection.'),
  'startIndex?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The starting index of the resources, which is 1 by default or otherwise specified by the start-index query parameter.',
  ),
  'totalResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of results for the query, regardless of the number of resources in the result.',
  ),
  'username?': type('string').describe('Email ID of the authenticated user'),
}).describe(
  'An experiment collection lists Analytics experiments to which the user has access. Each view (profile) can have a set of experiments. Each resource in the Experiment collection corresponds to a single Analytics experiment.',
)

export type Experiments = typeof ExperimentsSchema.infer

export const FilterExpressionSchema = type({
  'caseSensitive?': type('boolean').describe('Determines if the filter is case sensitive.'),
  'expressionValue?': type('string').describe('Filter expression value'),
  'field?': type('string').describe(
    'Field to filter. Possible values:  \n- Content and Traffic  \n- PAGE_REQUEST_URI, \n- PAGE_HOSTNAME, \n- PAGE_TITLE, \n- REFERRAL, \n- COST_DATA_URI (Campaign target URL), \n- HIT_TYPE, \n- INTERNAL_SEARCH_TERM, \n- INTERNAL_SEARCH_TYPE, \n- SOURCE_PROPERTY_TRACKING_ID,   \n- Campaign or AdGroup  \n- CAMPAIGN_SOURCE, \n- CAMPAIGN_MEDIUM, \n- CAMPAIGN_NAME, \n- CAMPAIGN_AD_GROUP, \n- CAMPAIGN_TERM, \n- CAMPAIGN_CONTENT, \n- CAMPAIGN_CODE, \n- CAMPAIGN_REFERRAL_PATH,   \n- E-Commerce  \n- TRANSACTION_COUNTRY, \n- TRANSACTION_REGION, \n- TRANSACTION_CITY, \n- TRANSACTION_AFFILIATION (Store or order location), \n- ITEM_NAME, \n- ITEM_CODE, \n- ITEM_VARIATION, \n- TRANSACTION_ID, \n- TRANSACTION_CURRENCY_CODE, \n- PRODUCT_ACTION_TYPE,   \n- Audience/Users  \n- BROWSER, \n- BROWSER_VERSION, \n- BROWSER_SIZE, \n- PLATFORM, \n- PLATFORM_VERSION, \n- LANGUAGE, \n- SCREEN_RESOLUTION, \n- SCREEN_COLORS, \n- JAVA_ENABLED (Boolean Field), \n- FLASH_VERSION, \n- GEO_SPEED (Connection speed), \n- VISITOR_TYPE, \n- GEO_ORGANIZATION (ISP organization), \n- GEO_DOMAIN, \n- GEO_IP_ADDRESS, \n- GEO_IP_VERSION,   \n- Location  \n- GEO_COUNTRY, \n- GEO_REGION, \n- GEO_CITY,   \n- Event  \n- EVENT_CATEGORY, \n- EVENT_ACTION, \n- EVENT_LABEL,   \n- Other  \n- CUSTOM_FIELD_1, \n- CUSTOM_FIELD_2, \n- USER_DEFINED_VALUE,   \n- Application  \n- APP_ID, \n- APP_INSTALLER_ID, \n- APP_NAME, \n- APP_VERSION, \n- SCREEN, \n- IS_APP (Boolean Field), \n- IS_FATAL_EXCEPTION (Boolean Field), \n- EXCEPTION_DESCRIPTION,   \n- Mobile device  \n- IS_MOBILE (Boolean Field, Deprecated. Use DEVICE_CATEGORY=mobile), \n- IS_TABLET (Boolean Field, Deprecated. Use DEVICE_CATEGORY=tablet), \n- DEVICE_CATEGORY, \n- MOBILE_HAS_QWERTY_KEYBOARD (Boolean Field), \n- MOBILE_HAS_NFC_SUPPORT (Boolean Field), \n- MOBILE_HAS_CELLULAR_RADIO (Boolean Field), \n- MOBILE_HAS_WIFI_SUPPORT (Boolean Field), \n- MOBILE_BRAND_NAME, \n- MOBILE_MODEL_NAME, \n- MOBILE_MARKETING_NAME, \n- MOBILE_POINTING_METHOD,   \n- Social  \n- SOCIAL_NETWORK, \n- SOCIAL_ACTION, \n- SOCIAL_ACTION_TARGET,   \n- Custom dimension  \n- CUSTOM_DIMENSION (See accompanying field index),',
  ),
  'fieldIndex?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The Index of the custom dimension. Set only if the field is a is CUSTOM_DIMENSION.',
  ),
  'kind?': type('string').describe('Kind value for filter expression'),
  'matchType?': type('string').describe(
    'Match type for this filter. Possible values are BEGINS_WITH, EQUAL, ENDS_WITH, CONTAINS, or MATCHES. GEO_DOMAIN, GEO_IP_ADDRESS, PAGE_REQUEST_URI, or PAGE_HOSTNAME filters can use any match type; all other filters must use MATCHES.',
  ),
}).describe('JSON template for an Analytics filter expression.')

export type FilterExpression = typeof FilterExpressionSchema.infer

export const FilterSchema = type({
  'accountId?': type('string').describe('Account ID to which this filter belongs.'),
  'advancedDetails?': type({
    'caseSensitive?': type('boolean').describe(
      'Indicates if the filter expressions are case sensitive.',
    ),
    'extractA?': type('string').describe('Expression to extract from field A.'),
    'extractB?': type('string').describe('Expression to extract from field B.'),
    'fieldA?': type('string').describe('Field A.'),
    'fieldAIndex?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.',
    ),
    'fieldARequired?': type('boolean').describe('Indicates if field A is required to match.'),
    'fieldB?': type('string').describe('Field B.'),
    'fieldBIndex?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.',
    ),
    'fieldBRequired?': type('boolean').describe('Indicates if field B is required to match.'),
    'outputConstructor?': type('string').describe('Expression used to construct the output value.'),
    'outputToField?': type('string').describe('Output field.'),
    'outputToFieldIndex?': type(
      'number.integer >= -2147483648 & number.integer <= 2147483647',
    ).describe('The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.'),
    'overrideOutputField?': type('boolean').describe(
      'Indicates if the existing value of the output field, if any, should be overridden by the output expression.',
    ),
  }).describe('Details for the filter of the type ADVANCED.'),
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time this filter was created.'),
  'excludeDetails?': FilterExpressionSchema.describe('Details for the filter of the type EXCLUDE.'),
  'id?': type('string').describe('Filter ID.'),
  'includeDetails?': FilterExpressionSchema.describe('Details for the filter of the type INCLUDE.'),
  'kind?': type('string').describe('Resource type for Analytics filter.'),
  'lowercaseDetails?': type({
    'field?': type('string').describe('Field to use in the filter.'),
    'fieldIndex?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.',
    ),
  }).describe('Details for the filter of the type LOWER.'),
  'name?': type('string').describe('Name of this filter.'),
  'parentLink?': type({
    'href?': type('string').describe('Link to the account to which this filter belongs.'),
    'type?': type('string').describe('Value is "analytics#account".'),
  }).describe('Parent link for this filter. Points to the account to which this filter belongs.'),
  'searchAndReplaceDetails?': type({
    'caseSensitive?': type('boolean').describe('Determines if the filter is case sensitive.'),
    'field?': type('string').describe('Field to use in the filter.'),
    'fieldIndex?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.',
    ),
    'replaceString?': type('string').describe('Term to replace the search term with.'),
    'searchString?': type('string').describe('Term to search.'),
  }).describe('Details for the filter of the type SEARCH_AND_REPLACE.'),
  'selfLink?': type('string').describe('Link for this filter.'),
  'type?': type('string').describe(
    'Type of this filter. Possible values are INCLUDE, EXCLUDE, LOWERCASE, UPPERCASE, SEARCH_AND_REPLACE and ADVANCED.',
  ),
  'updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time this filter was last modified.'),
  'uppercaseDetails?': type({
    'field?': type('string').describe('Field to use in the filter.'),
    'fieldIndex?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.',
    ),
  }).describe('Details for the filter of the type UPPER.'),
}).describe('JSON template for an Analytics account filter.')

export type Filter = typeof FilterSchema.infer

export const FilterRefSchema = type({
  'accountId?': type('string').describe('Account ID to which this filter belongs.'),
  'href?': type('string').describe('Link for this filter.'),
  'id?': type('string').describe('Filter ID.'),
  'kind?': type('string').describe('Kind value for filter reference.'),
  'name?': type('string').describe('Name of this filter.'),
}).describe('JSON template for a profile filter link.')

export type FilterRef = typeof FilterRefSchema.infer

export const FiltersSchema = type({
  'items?': type(FilterSchema).array().describe('A list of filters.'),
  'itemsPerPage?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of resources the response can contain, regardless of the actual number of resources returned. Its value ranges from 1 to 1,000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
  ),
  'kind?': type('string').describe('Collection type.'),
  'nextLink?': type('string').describe('Link to next page for this filter collection.'),
  'previousLink?': type('string').describe('Link to previous page for this filter collection.'),
  'startIndex?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The starting index of the resources, which is 1 by default or otherwise specified by the start-index query parameter.',
  ),
  'totalResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of results for the query, regardless of the number of results in the response.',
  ),
  'username?': type('string').describe('Email ID of the authenticated user'),
}).describe(
  'A filter collection lists filters created by users in an Analytics account. Each resource in the collection corresponds to a filter.',
)

export type Filters = typeof FiltersSchema.infer

export const GaDataSchema = type({
  'columnHeaders?': type(
    type({
      'columnType?': type('string').describe('Column Type. Either DIMENSION or METRIC.'),
      'dataType?': type('string').describe(
        'Data type. Dimension column headers have only STRING as the data type. Metric column headers have data types for metric values such as INTEGER, DOUBLE, CURRENCY etc.',
      ),
      'name?': type('string').describe('Column name.'),
    }),
  )
    .array()
    .describe(
      'Column headers that list dimension names followed by the metric names. The order of dimensions and metrics is same as specified in the request.',
    ),
  'containsSampledData?': type('boolean').describe(
    'Determines if Analytics data contains samples.',
  ),
  'dataLastRefreshed?': type('string').describe(
    'The last refreshed time in seconds for Analytics data.',
  ),
  'dataTable?': type({
    'cols?': type(type({ 'id?': 'string', 'label?': 'string', 'type?': 'string' })).array(),
    'rows?': type(type({ 'c?': type(type({ 'v?': 'string' })).array() })).array(),
  }),
  'id?': type('string').describe('Unique ID for this data response.'),
  'itemsPerPage?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of rows the response can contain, regardless of the actual number of rows returned. Its value ranges from 1 to 10,000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
  ),
  'kind?': type('string').describe('Resource type.'),
  'nextLink?': type('string').describe('Link to next page for this Analytics data query.'),
  'previousLink?': type('string').describe('Link to previous page for this Analytics data query.'),
  'profileInfo?': type({
    'accountId?': type('string').describe('Account ID to which this view (profile) belongs.'),
    'internalWebPropertyId?': type('string').describe(
      'Internal ID for the web property to which this view (profile) belongs.',
    ),
    'profileId?': type('string').describe('View (Profile) ID.'),
    'profileName?': type('string').describe('View (Profile) name.'),
    'tableId?': type('string').describe('Table ID for view (profile).'),
    'webPropertyId?': type('string').describe(
      'Web Property ID to which this view (profile) belongs.',
    ),
  }).describe('Information for the view (profile), for which the Analytics data was requested.'),
  'query?': type({
    'dimensions?': type('string').describe('List of analytics dimensions.'),
    'end-date?': type('string').describe('End date.'),
    'filters?': type('string').describe('Comma-separated list of dimension or metric filters.'),
    'ids?': type('string').describe('Unique table ID.'),
    'max-results?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Maximum results per page.',
    ),
    'metrics?': type('string[]').describe('List of analytics metrics.'),
    'samplingLevel?': type('string').describe('Desired sampling level'),
    'segment?': type('string').describe('Analytics advanced segment.'),
    'sort?': type('string[]').describe(
      'List of dimensions or metrics based on which Analytics data is sorted.',
    ),
    'start-date?': type('string').describe('Start date.'),
    'start-index?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Start index.',
    ),
  }).describe('Analytics data request query parameters.'),
  'rows?': type('string[][]').describe(
    'Analytics data rows, where each row contains a list of dimension values followed by the metric values. The order of dimensions and metrics is same as specified in the request.',
  ),
  'sampleSize?': type('string').describe('The number of samples used to calculate the result.'),
  'sampleSpace?': type('string').describe(
    'Total size of the sample space from which the samples were selected.',
  ),
  'selfLink?': type('string').describe('Link to this page.'),
  'totalResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of rows for the query, regardless of the number of rows in the response.',
  ),
  'totalsForAllResults?': type({
    '[string]': type('string').describe(
      'Key-value pair for the total value of a metric. Key is the metric name and the value is the total value for that metric.',
    ),
  }).describe(
    'Total values for the requested metrics over all the results, not just the results returned in this response. The order of the metric totals is same as the metric order specified in the request.',
  ),
}).describe('Analytics data for a given view (profile).')

export type GaData = typeof GaDataSchema.infer

export const GoalSchema = type({
  'accountId?': type('string').describe('Account ID to which this goal belongs.'),
  'active?': type('boolean').describe('Determines whether this goal is active.'),
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time this goal was created.'),
  'eventDetails?': type({
    'eventConditions?': type(
      type({
        'comparisonType?': type('string').describe(
          'Type of comparison. Possible values are LESS_THAN, GREATER_THAN or EQUAL.',
        ),
        'comparisonValue?': type('string').describe('Value used for this comparison.'),
        'expression?': type('string').describe('Expression used for this match.'),
        'matchType?': type('string').describe(
          'Type of the match to be performed. Possible values are REGEXP, BEGINS_WITH, or EXACT.',
        ),
        'type?': type('string').describe(
          'Type of this event condition. Possible values are CATEGORY, ACTION, LABEL, or VALUE.',
        ),
      }),
    )
      .array()
      .describe('List of event conditions.'),
    'useEventValue?': type('boolean').describe(
      'Determines if the event value should be used as the value for this goal.',
    ),
  }).describe('Details for the goal of the type EVENT.'),
  'id?': type('string').describe('Goal ID.'),
  'internalWebPropertyId?': type('string').describe(
    'Internal ID for the web property to which this goal belongs.',
  ),
  'kind?': type('string').describe('Resource type for an Analytics goal.'),
  'name?': type('string').describe('Goal name.'),
  'parentLink?': type({
    'href?': type('string').describe('Link to the view (profile) to which this goal belongs.'),
    'type?': type('string').describe('Value is "analytics#profile".'),
  }).describe('Parent link for a goal. Points to the view (profile) to which this goal belongs.'),
  'profileId?': type('string').describe('View (Profile) ID to which this goal belongs.'),
  'selfLink?': type('string').describe('Link for this goal.'),
  'type?': type('string').describe(
    'Goal type. Possible values are URL_DESTINATION, VISIT_TIME_ON_SITE, VISIT_NUM_PAGES, AND EVENT.',
  ),
  'updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time this goal was last modified.'),
  'urlDestinationDetails?': type({
    'caseSensitive?': type('boolean').describe(
      'Determines if the goal URL must exactly match the capitalization of visited URLs.',
    ),
    'firstStepRequired?': type('boolean').describe(
      'Determines if the first step in this goal is required.',
    ),
    'matchType?': type('string').describe(
      'Match type for the goal URL. Possible values are HEAD, EXACT, or REGEX.',
    ),
    'steps?': type(
      type({
        'name?': type('string').describe('Step name.'),
        'number?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Step number.',
        ),
        'url?': type('string').describe('URL for this step.'),
      }),
    )
      .array()
      .describe('List of steps configured for this goal funnel.'),
    'url?': type('string').describe('URL for this goal.'),
  }).describe('Details for the goal of the type URL_DESTINATION.'),
  'value?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Goal value.'),
  'visitNumPagesDetails?': type({
    'comparisonType?': type('string').describe(
      'Type of comparison. Possible values are LESS_THAN, GREATER_THAN, or EQUAL.',
    ),
    'comparisonValue?': type('string').describe('Value used for this comparison.'),
  }).describe('Details for the goal of the type VISIT_NUM_PAGES.'),
  'visitTimeOnSiteDetails?': type({
    'comparisonType?': type('string').describe(
      'Type of comparison. Possible values are LESS_THAN or GREATER_THAN.',
    ),
    'comparisonValue?': type('string').describe('Value used for this comparison.'),
  }).describe('Details for the goal of the type VISIT_TIME_ON_SITE.'),
  'webPropertyId?': type('string').describe(
    'Web property ID to which this goal belongs. The web property ID is of the form UA-XXXXX-YY.',
  ),
}).describe('JSON template for Analytics goal resource.')

export type Goal = typeof GoalSchema.infer

export const GoalsSchema = type({
  'items?': type(GoalSchema).array().describe('A list of goals.'),
  'itemsPerPage?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of resources the response can contain, regardless of the actual number of resources returned. Its value ranges from 1 to 1000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
  ),
  'kind?': type('string').describe('Collection type.'),
  'nextLink?': type('string').describe('Link to next page for this goal collection.'),
  'previousLink?': type('string').describe('Link to previous page for this goal collection.'),
  'startIndex?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The starting index of the resources, which is 1 by default or otherwise specified by the start-index query parameter.',
  ),
  'totalResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of results for the query, regardless of the number of resources in the result.',
  ),
  'username?': type('string').describe('Email ID of the authenticated user'),
}).describe(
  'A goal collection lists Analytics goals to which the user has access. Each view (profile) can have a set of goals. Each resource in the Goal collection corresponds to a single Analytics goal.',
)

export type Goals = typeof GoalsSchema.infer

export const HashClientIdRequestSchema = type({
  'clientId?': 'string',
  'kind?': 'string',
  'webPropertyId?': 'string',
}).describe('JSON template for a hash Client Id request resource.')

export type HashClientIdRequest = typeof HashClientIdRequestSchema.infer

export const HashClientIdResponseSchema = type({
  'clientId?': 'string',
  'hashedClientId?': 'string',
  'kind?': 'string',
  'webPropertyId?': 'string',
}).describe('JSON template for a hash Client Id response resource.')

export type HashClientIdResponse = typeof HashClientIdResponseSchema.infer

export const IncludeConditionsSchema = type({
  'daysToLookBack?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The look-back window lets you specify a time frame for evaluating the behavior that qualifies users for your audience. For example, if your filters include users from Central Asia, and Transactions Greater than 2, and you set the look-back window to 14 days, then any user from Central Asia whose cumulative transactions exceed 2 during the last 14 days is added to the audience.',
  ),
  'isSmartList?': type('boolean').describe(
    'Boolean indicating whether this segment is a smart list. https://support.google.com/analytics/answer/4628577',
  ),
  'kind?': type('string').describe('Resource type for include conditions.'),
  'membershipDurationDays?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Number of days (in the range 1 to 540) a user remains in the audience.'),
  'segment?': type('string').describe(
    'The segment condition that will cause a user to be added to an audience.',
  ),
}).describe('JSON template for an Analytics Remarketing Include Conditions.')

export type IncludeConditions = typeof IncludeConditionsSchema.infer

export const LinkedForeignAccountSchema = type({
  'accountId?': type('string').describe('Account ID to which this linked foreign account belongs.'),
  'eligibleForSearch?': type('boolean').describe(
    'Boolean indicating whether this is eligible for search.',
  ),
  'id?': type('string').describe('Entity ad account link ID.'),
  'internalWebPropertyId?': type('string').describe(
    'Internal ID for the web property to which this linked foreign account belongs.',
  ),
  'kind?': type('string').describe('Resource type for linked foreign account.'),
  'linkedAccountId?': type('string').describe(
    'The foreign account ID. For example the an Google Ads `linkedAccountId` has the following format XXX-XXX-XXXX.',
  ),
  'remarketingAudienceId?': type('string').describe(
    'Remarketing audience ID to which this linked foreign account belongs.',
  ),
  'status?': type('string').describe('The status of this foreign account link.'),
  'type?': type('string').describe(
    'The type of the foreign account. For example, `ADWORDS_LINKS`, `DBM_LINKS`, `MCC_LINKS` or `OPTIMIZE`.',
  ),
  'webPropertyId?': type('string').describe(
    'Web property ID of the form UA-XXXXX-YY to which this linked foreign account belongs.',
  ),
}).describe('JSON template for an Analytics Remarketing Audience Foreign Link.')

export type LinkedForeignAccount = typeof LinkedForeignAccountSchema.infer

export const McfDataSchema = type({
  'columnHeaders?': type(
    type({
      'columnType?': type('string').describe('Column Type. Either DIMENSION or METRIC.'),
      'dataType?': type('string').describe(
        'Data type. Dimension and metric values data types such as INTEGER, DOUBLE, CURRENCY, MCF_SEQUENCE etc.',
      ),
      'name?': type('string').describe('Column name.'),
    }),
  )
    .array()
    .describe(
      'Column headers that list dimension names followed by the metric names. The order of dimensions and metrics is same as specified in the request.',
    ),
  'containsSampledData?': type('boolean').describe(
    'Determines if the Analytics data contains sampled data.',
  ),
  'id?': type('string').describe('Unique ID for this data response.'),
  'itemsPerPage?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of rows the response can contain, regardless of the actual number of rows returned. Its value ranges from 1 to 10,000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
  ),
  'kind?': type('string').describe('Resource type.'),
  'nextLink?': type('string').describe('Link to next page for this Analytics data query.'),
  'previousLink?': type('string').describe('Link to previous page for this Analytics data query.'),
  'profileInfo?': type({
    'accountId?': type('string').describe('Account ID to which this view (profile) belongs.'),
    'internalWebPropertyId?': type('string').describe(
      'Internal ID for the web property to which this view (profile) belongs.',
    ),
    'profileId?': type('string').describe('View (Profile) ID.'),
    'profileName?': type('string').describe('View (Profile) name.'),
    'tableId?': type('string').describe('Table ID for view (profile).'),
    'webPropertyId?': type('string').describe(
      'Web Property ID to which this view (profile) belongs.',
    ),
  }).describe('Information for the view (profile), for which the Analytics data was requested.'),
  'query?': type({
    'dimensions?': type('string').describe('List of analytics dimensions.'),
    'end-date?': type('string').describe('End date.'),
    'filters?': type('string').describe('Comma-separated list of dimension or metric filters.'),
    'ids?': type('string').describe('Unique table ID.'),
    'max-results?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Maximum results per page.',
    ),
    'metrics?': type('string[]').describe('List of analytics metrics.'),
    'samplingLevel?': type('string').describe('Desired sampling level'),
    'segment?': type('string').describe('Analytics advanced segment.'),
    'sort?': type('string[]').describe(
      'List of dimensions or metrics based on which Analytics data is sorted.',
    ),
    'start-date?': type('string').describe('Start date.'),
    'start-index?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Start index.',
    ),
  }).describe('Analytics data request query parameters.'),
  'rows?': type(
    type(
      type({
        'conversionPathValue?': type(
          type({
            'interactionType?': type('string').describe(
              'Type of an interaction on conversion path. Such as CLICK, IMPRESSION etc.',
            ),
            'nodeValue?': type('string').describe(
              'Node value of an interaction on conversion path. Such as source, medium etc.',
            ),
          }),
        )
          .array()
          .describe(
            'A conversion path dimension value, containing a list of interactions with their attributes.',
          ),
        'primitiveValue?': type('string').describe(
          'A primitive dimension value. A primitive metric value.',
        ),
      }).describe(
        'A union object representing a dimension or metric value. Only one of "primitiveValue" or "conversionPathValue" attribute will be populated.',
      ),
    ).array(),
  )
    .array()
    .describe(
      'Analytics data rows, where each row contains a list of dimension values followed by the metric values. The order of dimensions and metrics is same as specified in the request.',
    ),
  'sampleSize?': type('string').describe('The number of samples used to calculate the result.'),
  'sampleSpace?': type('string').describe(
    'Total size of the sample space from which the samples were selected.',
  ),
  'selfLink?': type('string').describe('Link to this page.'),
  'totalResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of rows for the query, regardless of the number of rows in the response.',
  ),
  'totalsForAllResults?': type({
    '[string]': type('string').describe(
      'Key-value pair for the total value of a metric. Key is the metric name and the value is the total value for that metric.',
    ),
  }).describe(
    'Total values for the requested metrics over all the results, not just the results returned in this response. The order of the metric totals is same as the metric order specified in the request.',
  ),
}).describe('Multi-Channel Funnels data for a given view (profile).')

export type McfData = typeof McfDataSchema.infer

export const ProfileFilterLinkSchema = type({
  'filterRef?': FilterRefSchema.describe('Filter for this link.'),
  'id?': type('string').describe('Profile filter link ID.'),
  'kind?': type('string').describe('Resource type for Analytics filter.'),
  'profileRef?': ProfileRefSchema.describe('View (Profile) for this link.'),
  'rank?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "The rank of this profile filter link relative to the other filters linked to the same profile.\nFor readonly (i.e., list and get) operations, the rank always starts at 1.\nFor write (i.e., create, update, or delete) operations, you may specify a value between 0 and 255 inclusively, [0, 255]. In order to insert a link at the end of the list, either don't specify a rank or set a rank to a number greater than the largest rank in the list. In order to insert a link to the beginning of the list specify a rank that is less than or equal to 1. The new link will move all existing filters with the same or lower rank down the list. After the link is inserted/updated/deleted all profile filter links will be renumbered starting at 1.",
  ),
  'selfLink?': type('string').describe('Link for this profile filter link.'),
}).describe('JSON template for an Analytics profile filter link.')

export type ProfileFilterLink = typeof ProfileFilterLinkSchema.infer

export const ProfileFilterLinksSchema = type({
  'items?': type(ProfileFilterLinkSchema).array().describe('A list of profile filter links.'),
  'itemsPerPage?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of resources the response can contain, regardless of the actual number of resources returned. Its value ranges from 1 to 1,000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
  ),
  'kind?': type('string').describe('Collection type.'),
  'nextLink?': type('string').describe(
    'Link to next page for this profile filter link collection.',
  ),
  'previousLink?': type('string').describe(
    'Link to previous page for this profile filter link collection.',
  ),
  'startIndex?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The starting index of the resources, which is 1 by default or otherwise specified by the start-index query parameter.',
  ),
  'totalResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of results for the query, regardless of the number of results in the response.',
  ),
  'username?': type('string').describe('Email ID of the authenticated user'),
}).describe(
  'A profile filter link collection lists profile filter links between profiles and filters. Each resource in the collection corresponds to a profile filter link.',
)

export type ProfileFilterLinks = typeof ProfileFilterLinksSchema.infer

export const ProfilesSchema = type({
  'items?': type(ProfileSchema).array().describe('A list of views (profiles).'),
  'itemsPerPage?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of resources the response can contain, regardless of the actual number of resources returned. Its value ranges from 1 to 1000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
  ),
  'kind?': type('string').describe('Collection type.'),
  'nextLink?': type('string').describe('Link to next page for this view (profile) collection.'),
  'previousLink?': type('string').describe(
    'Link to previous page for this view (profile) collection.',
  ),
  'startIndex?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The starting index of the resources, which is 1 by default or otherwise specified by the start-index query parameter.',
  ),
  'totalResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of results for the query, regardless of the number of results in the response.',
  ),
  'username?': type('string').describe('Email ID of the authenticated user'),
}).describe(
  'A view (profile) collection lists Analytics views (profiles) to which the user has access. Each resource in the collection corresponds to a single Analytics view (profile).',
)

export type Profiles = typeof ProfilesSchema.infer

export const RealtimeDataSchema = type({
  'columnHeaders?': type(
    type({
      'columnType?': type('string').describe('Column Type. Either DIMENSION or METRIC.'),
      'dataType?': type('string').describe(
        'Data type. Dimension column headers have only STRING as the data type. Metric column headers have data types for metric values such as INTEGER, DOUBLE, CURRENCY etc.',
      ),
      'name?': type('string').describe('Column name.'),
    }),
  )
    .array()
    .describe(
      'Column headers that list dimension names followed by the metric names. The order of dimensions and metrics is same as specified in the request.',
    ),
  'id?': type('string').describe('Unique ID for this data response.'),
  'kind?': type('string').describe('Resource type.'),
  'profileInfo?': type({
    'accountId?': type('string').describe('Account ID to which this view (profile) belongs.'),
    'internalWebPropertyId?': type('string').describe(
      'Internal ID for the web property to which this view (profile) belongs.',
    ),
    'profileId?': type('string').describe('View (Profile) ID.'),
    'profileName?': type('string').describe('View (Profile) name.'),
    'tableId?': type('string').describe('Table ID for view (profile).'),
    'webPropertyId?': type('string').describe(
      'Web Property ID to which this view (profile) belongs.',
    ),
  }).describe('Information for the view (profile), for which the real time data was requested.'),
  'query?': type({
    'dimensions?': type('string').describe('List of real time dimensions.'),
    'filters?': type('string').describe('Comma-separated list of dimension or metric filters.'),
    'ids?': type('string').describe('Unique table ID.'),
    'max-results?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Maximum results per page.',
    ),
    'metrics?': type('string[]').describe('List of real time metrics.'),
    'sort?': type('string[]').describe(
      'List of dimensions or metrics based on which real time data is sorted.',
    ),
  }).describe('Real time data request query parameters.'),
  'rows?': type('string[][]').describe(
    'Real time data rows, where each row contains a list of dimension values followed by the metric values. The order of dimensions and metrics is same as specified in the request.',
  ),
  'selfLink?': type('string').describe('Link to this page.'),
  'totalResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of rows for the query, regardless of the number of rows in the response.',
  ),
  'totalsForAllResults?': type({
    '[string]': type('string').describe(
      'Key-value pair for the total value of a metric. Key is the metric name and the value is the total value for that metric.',
    ),
  }).describe(
    'Total values for the requested metrics over all the results, not just the results returned in this response. The order of the metric totals is same as the metric order specified in the request.',
  ),
}).describe('Real time data for a given view (profile).')

export type RealtimeData = typeof RealtimeDataSchema.infer

export const RemarketingAudienceSchema = type({
  'accountId?': type('string').describe('Account ID to which this remarketing audience belongs.'),
  'audienceDefinition?': type({
    'includeConditions?': IncludeConditionsSchema.describe(
      'Defines the conditions to include users to the audience.',
    ),
  }).describe('The simple audience definition that will cause a user to be added to an audience.'),
  'audienceType?': type('string').describe('The type of audience, either SIMPLE or STATE_BASED.'),
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time this remarketing audience was created.'),
  'description?': type('string').describe('The description of this remarketing audience.'),
  'id?': type('string').describe('Remarketing Audience ID.'),
  'internalWebPropertyId?': type('string').describe(
    'Internal ID for the web property to which this remarketing audience belongs.',
  ),
  'kind?': type('string').describe('Collection type.'),
  'linkedAdAccounts?': type(LinkedForeignAccountSchema)
    .array()
    .describe(
      'The linked ad accounts associated with this remarketing audience. A remarketing audience can have only one linkedAdAccount currently.',
    ),
  'linkedViews?': type('string[]').describe(
    'The views (profiles) that this remarketing audience is linked to.',
  ),
  'name?': type('string').describe('The name of this remarketing audience.'),
  'stateBasedAudienceDefinition?': type({
    'excludeConditions?': type({
      'exclusionDuration?': type('string').describe(
        'Whether to make the exclusion TEMPORARY or PERMANENT.',
      ),
      'segment?': type('string').describe(
        'The segment condition that will cause a user to be removed from an audience.',
      ),
    }).describe('Defines the conditions to exclude users from the audience.'),
    'includeConditions?': IncludeConditionsSchema.describe(
      'Defines the conditions to include users to the audience.',
    ),
  }).describe(
    'A state based audience definition that will cause a user to be added or removed from an audience.',
  ),
  'updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time this remarketing audience was last modified.'),
  'webPropertyId?': type('string').describe(
    'Web property ID of the form UA-XXXXX-YY to which this remarketing audience belongs.',
  ),
}).describe('JSON template for an Analytics remarketing audience.')

export type RemarketingAudience = typeof RemarketingAudienceSchema.infer

export const RemarketingAudiencesSchema = type({
  'items?': type(RemarketingAudienceSchema).array().describe('A list of remarketing audiences.'),
  'itemsPerPage?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of resources the response can contain, regardless of the actual number of resources returned. Its value ranges from 1 to 1000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
  ),
  'kind?': type('string').describe('Collection type.'),
  'nextLink?': type('string').describe(
    'Link to next page for this remarketing audience collection.',
  ),
  'previousLink?': type('string').describe(
    'Link to previous page for this view (profile) collection.',
  ),
  'startIndex?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The starting index of the resources, which is 1 by default or otherwise specified by the start-index query parameter.',
  ),
  'totalResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of results for the query, regardless of the number of results in the response.',
  ),
  'username?': type('string').describe('Email ID of the authenticated user'),
}).describe(
  'A remarketing audience collection lists Analytics remarketing audiences to which the user has access. Each resource in the collection corresponds to a single Analytics remarketing audience.',
)

export type RemarketingAudiences = typeof RemarketingAudiencesSchema.infer

export const SegmentSchema = type({
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time the segment was created.'),
  'definition?': type('string').describe('Segment definition.'),
  'id?': type('string').describe('Segment ID.'),
  'kind?': type('string').describe('Resource type for Analytics segment.'),
  'name?': type('string').describe('Segment name.'),
  'segmentId?': type('string').describe(
    "Segment ID. Can be used with the 'segment' parameter in Core Reporting API.",
  ),
  'selfLink?': type('string').describe('Link for this segment.'),
  'type?': type('string').describe(
    'Type for a segment. Possible values are "BUILT_IN" or "CUSTOM".',
  ),
  'updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time the segment was last modified.'),
}).describe('JSON template for an Analytics segment.')

export type Segment = typeof SegmentSchema.infer

export const SegmentsSchema = type({
  'items?': type(SegmentSchema).array().describe('A list of segments.'),
  'itemsPerPage?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of resources the response can contain, regardless of the actual number of resources returned. Its value ranges from 1 to 1000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
  ),
  'kind?': type('string').describe('Collection type for segments.'),
  'nextLink?': type('string').describe('Link to next page for this segment collection.'),
  'previousLink?': type('string').describe('Link to previous page for this segment collection.'),
  'startIndex?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The starting index of the resources, which is 1 by default or otherwise specified by the start-index query parameter.',
  ),
  'totalResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of results for the query, regardless of the number of results in the response.',
  ),
  'username?': type('string').describe('Email ID of the authenticated user'),
}).describe(
  'An segment collection lists Analytics segments that the user has access to. Each resource in the collection corresponds to a single Analytics segment.',
)

export type Segments = typeof SegmentsSchema.infer

export const UnsampledReportSchema = type({
  'accountId?': type('string').describe('Account ID to which this unsampled report belongs.'),
  'cloudStorageDownloadDetails?': type({
    'bucketId?': type('string').describe('Id of the bucket the file object is stored in.'),
    'objectId?': type('string').describe('Id of the file object containing the report data.'),
  }).describe('Download details for a file stored in Google Cloud Storage.'),
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time this unsampled report was created.'),
  'dimensions?': type('string').describe('The dimensions for the unsampled report.'),
  'downloadType?': type('string').describe(
    'The type of download you need to use for the report data file. Possible values include `GOOGLE_DRIVE` and `GOOGLE_CLOUD_STORAGE`. If the value is `GOOGLE_DRIVE`, see the `driveDownloadDetails` field. If the value is `GOOGLE_CLOUD_STORAGE`, see the `cloudStorageDownloadDetails` field.',
  ),
  'driveDownloadDetails?': type({
    'documentId?': type('string').describe('Id of the document/file containing the report data.'),
  }).describe('Download details for a file stored in Google Drive.'),
  'end-date?': type('string').describe('The end date for the unsampled report.'),
  'filters?': type('string').describe('The filters for the unsampled report.'),
  'id?': type('string').describe('Unsampled report ID.'),
  'kind?': type('string').describe('Resource type for an Analytics unsampled report.'),
  'metrics?': type('string').describe('The metrics for the unsampled report.'),
  'profileId?': type('string').describe(
    'View (Profile) ID to which this unsampled report belongs.',
  ),
  'segment?': type('string').describe('The segment for the unsampled report.'),
  'selfLink?': type('string').describe('Link for this unsampled report.'),
  'start-date?': type('string').describe('The start date for the unsampled report.'),
  'status?': type('string').describe(
    'Status of this unsampled report. Possible values are PENDING, COMPLETED, or FAILED.',
  ),
  'title?': type('string').describe('Title of the unsampled report.'),
  'updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time this unsampled report was last modified.'),
  'webPropertyId?': type('string').describe(
    'Web property ID to which this unsampled report belongs. The web property ID is of the form UA-XXXXX-YY.',
  ),
}).describe('JSON template for Analytics unsampled report resource.')

export type UnsampledReport = typeof UnsampledReportSchema.infer

export const UnsampledReportsSchema = type({
  'items?': type(UnsampledReportSchema).array().describe('A list of unsampled reports.'),
  'itemsPerPage?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of resources the response can contain, regardless of the actual number of resources returned. Its value ranges from 1 to 1000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
  ),
  'kind?': type('string').describe('Collection type.'),
  'nextLink?': type('string').describe('Link to next page for this unsampled report collection.'),
  'previousLink?': type('string').describe(
    'Link to previous page for this unsampled report collection.',
  ),
  'startIndex?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The starting index of the resources, which is 1 by default or otherwise specified by the start-index query parameter.',
  ),
  'totalResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of results for the query, regardless of the number of resources in the result.',
  ),
  'username?': type('string').describe('Email ID of the authenticated user'),
}).describe(
  'An unsampled report collection lists Analytics unsampled reports to which the user has access. Each view (profile) can have a set of unsampled reports. Each resource in the unsampled report collection corresponds to a single Analytics unsampled report.',
)

export type UnsampledReports = typeof UnsampledReportsSchema.infer

export const UploadSchema = type({
  'accountId?': type('string').describe('Account Id to which this upload belongs.'),
  'customDataSourceId?': type('string').describe(
    'Custom data source Id to which this data import belongs.',
  ),
  'errors?': type('string[]').describe('Data import errors collection.'),
  'id?': type('string').describe('A unique ID for this upload.'),
  'kind?': type('string').describe('Resource type for Analytics upload.'),
  'status?': type('string').describe(
    'Upload status. Possible values: PENDING, COMPLETED, FAILED, DELETING, DELETED.',
  ),
  'uploadTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time this file is uploaded.'),
}).describe('Metadata returned for an upload operation.')

export type Upload = typeof UploadSchema.infer

export const UploadsSchema = type({
  'items?': type(UploadSchema).array().describe('A list of uploads.'),
  'itemsPerPage?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of resources the response can contain, regardless of the actual number of resources returned. Its value ranges from 1 to 1000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
  ),
  'kind?': type('string').describe('Collection type.'),
  'nextLink?': type('string').describe('Link to next page for this upload collection.'),
  'previousLink?': type('string').describe('Link to previous page for this upload collection.'),
  'startIndex?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The starting index of the resources, which is 1 by default or otherwise specified by the start-index query parameter.',
  ),
  'totalResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of results for the query, regardless of the number of resources in the result.',
  ),
}).describe(
  'Upload collection lists Analytics uploads to which the user has access. Each custom data source can have a set of uploads. Each resource in the upload collection corresponds to a single Analytics data upload.',
)

export type Uploads = typeof UploadsSchema.infer

export const UserDeletionRequestSchema = type({
  'deletionRequestTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('This marks the point in time for which all user data before should be deleted'),
  'firebaseProjectId?': type('string').describe('Firebase Project Id'),
  'id?': type({
    'type?': type('string').describe('Type of user'),
    'userId?': type('string').describe("The User's id"),
  }).describe('User ID.'),
  'kind?': type('string').describe('Value is "analytics#userDeletionRequest".'),
  'propertyId?': type('string').describe('Property ID'),
  'webPropertyId?': type('string').describe('Web property ID of the form UA-XXXXX-YY.'),
}).describe('JSON template for a user deletion request resource.')

export type UserDeletionRequest = typeof UserDeletionRequestSchema.infer

export const WebpropertiesSchema = type({
  'items?': type(WebpropertySchema).array().describe('A list of web properties.'),
  'itemsPerPage?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of resources the response can contain, regardless of the actual number of resources returned. Its value ranges from 1 to 1000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
  ),
  'kind?': type('string').describe('Collection type.'),
  'nextLink?': type('string').describe('Link to next page for this web property collection.'),
  'previousLink?': type('string').describe(
    'Link to previous page for this web property collection.',
  ),
  'startIndex?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The starting index of the resources, which is 1 by default or otherwise specified by the start-index query parameter.',
  ),
  'totalResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of results for the query, regardless of the number of results in the response.',
  ),
  'username?': type('string').describe('Email ID of the authenticated user'),
}).describe(
  'A web property collection lists Analytics web properties to which the user has access. Each resource in the collection corresponds to a single Analytics web property.',
)

export type Webproperties = typeof WebpropertiesSchema.infer

export const AltParamsSchema = type("'json'")
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UserIpParamsSchema = type('string')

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

export const getDataGaHandler = defineHandler({
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
      ids: 'string',
      'start-date': 'string',
      'end-date': 'string',
      metrics: 'string',
      'dimensions?': 'string',
      'filters?': 'string',
      'include-empty-rows?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'max-results?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'output?': "'dataTable' | 'json'",
      'samplingLevel?': "'DEFAULT' | 'FASTER' | 'HIGHER_PRECISION'",
      'segment?': 'string',
      'sort?': 'string',
      'start-index?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    })['~standard'],
  },
  response: { '~standard': GaDataSchema['~standard'] },
})

export const getDataMcfHandler = defineHandler({
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
      ids: 'string',
      'start-date': 'string',
      'end-date': 'string',
      metrics: 'string',
      'dimensions?': 'string',
      'filters?': 'string',
      'max-results?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'samplingLevel?': "'DEFAULT' | 'FASTER' | 'HIGHER_PRECISION'",
      'sort?': 'string',
      'start-index?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    })['~standard'],
  },
  response: { '~standard': McfDataSchema['~standard'] },
})

export const getDataRealtimeHandler = defineHandler({
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
      ids: 'string',
      metrics: 'string',
      'dimensions?': 'string',
      'filters?': 'string',
      'max-results?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': 'string',
    })['~standard'],
  },
  response: { '~standard': RealtimeDataSchema['~standard'] },
})

export const getManagementAccountSummariesHandler = defineHandler({
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
      'max-results?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'start-index?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    })['~standard'],
  },
  response: { '~standard': AccountSummariesSchema['~standard'] },
})

export const getManagementAccountsHandler = defineHandler({
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
      'max-results?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'start-index?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    })['~standard'],
  },
  response: { '~standard': AccountsSchema['~standard'] },
})

export const getManagementAccountsAccountIdEntityUserLinksHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
      'max-results?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'start-index?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    })['~standard'],
  },
  response: { '~standard': EntityUserLinksSchema['~standard'] },
})

export const postManagementAccountsAccountIdEntityUserLinksHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
    })['~standard'],
  },
  json: { '~standard': EntityUserLinkSchema['~standard'] },
  response: { '~standard': EntityUserLinkSchema['~standard'] },
})

export const putManagementAccountsAccountIdEntityUserLinksLinkIdHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string', linkId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
    })['~standard'],
  },
  json: { '~standard': EntityUserLinkSchema['~standard'] },
  response: { '~standard': EntityUserLinkSchema['~standard'] },
})

export const deleteManagementAccountsAccountIdEntityUserLinksLinkIdHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string', linkId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
    })['~standard'],
  },
})

export const getManagementAccountsAccountIdFiltersHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
      'max-results?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'start-index?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    })['~standard'],
  },
  response: { '~standard': FiltersSchema['~standard'] },
})

export const postManagementAccountsAccountIdFiltersHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
    })['~standard'],
  },
  json: { '~standard': FilterSchema['~standard'] },
  response: { '~standard': FilterSchema['~standard'] },
})

export const getManagementAccountsAccountIdFiltersFilterIdHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string', filterId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
    })['~standard'],
  },
  response: { '~standard': FilterSchema['~standard'] },
})

export const putManagementAccountsAccountIdFiltersFilterIdHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string', filterId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
    })['~standard'],
  },
  json: { '~standard': FilterSchema['~standard'] },
  response: { '~standard': FilterSchema['~standard'] },
})

export const deleteManagementAccountsAccountIdFiltersFilterIdHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string', filterId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
    })['~standard'],
  },
  response: { '~standard': FilterSchema['~standard'] },
})

export const patchManagementAccountsAccountIdFiltersFilterIdHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string', filterId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
    })['~standard'],
  },
  json: { '~standard': FilterSchema['~standard'] },
  response: { '~standard': FilterSchema['~standard'] },
})

export const getManagementAccountsAccountIdWebpropertiesHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
      'max-results?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'start-index?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    })['~standard'],
  },
  response: { '~standard': WebpropertiesSchema['~standard'] },
})

export const postManagementAccountsAccountIdWebpropertiesHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
    })['~standard'],
  },
  json: { '~standard': WebpropertySchema['~standard'] },
  response: { '~standard': WebpropertySchema['~standard'] },
})

export const getManagementAccountsAccountIdWebpropertiesWebPropertyIdHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string', webPropertyId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
    })['~standard'],
  },
  response: { '~standard': WebpropertySchema['~standard'] },
})

export const putManagementAccountsAccountIdWebpropertiesWebPropertyIdHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string', webPropertyId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
    })['~standard'],
  },
  json: { '~standard': WebpropertySchema['~standard'] },
  response: { '~standard': WebpropertySchema['~standard'] },
})

export const patchManagementAccountsAccountIdWebpropertiesWebPropertyIdHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string', webPropertyId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
    })['~standard'],
  },
  json: { '~standard': WebpropertySchema['~standard'] },
  response: { '~standard': WebpropertySchema['~standard'] },
})

export const getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesHandler =
  defineHandler({
    param: { '~standard': type({ accountId: 'string', webPropertyId: 'string' })['~standard'] },
    query: {
      '~standard': type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
        'max-results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'start-index?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      })['~standard'],
    },
    response: { '~standard': CustomDataSourcesSchema['~standard'] },
  })

export const postManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesCustomDataSourceIdDeleteUploadDataHandler =
  defineHandler({
    param: {
      '~standard': type({
        accountId: 'string',
        webPropertyId: 'string',
        customDataSourceId: 'string',
      })['~standard'],
    },
    query: {
      '~standard': type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
      })['~standard'],
    },
    json: { '~standard': AnalyticsDataimportDeleteUploadDataRequestSchema['~standard'] },
  })

export const getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesCustomDataSourceIdUploadsHandler =
  defineHandler({
    param: {
      '~standard': type({
        accountId: 'string',
        webPropertyId: 'string',
        customDataSourceId: 'string',
      })['~standard'],
    },
    query: {
      '~standard': type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
        'max-results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'start-index?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      })['~standard'],
    },
    response: { '~standard': UploadsSchema['~standard'] },
  })

export const postManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesCustomDataSourceIdUploadsHandler =
  defineHandler({
    param: {
      '~standard': type({
        accountId: 'string',
        webPropertyId: 'string',
        customDataSourceId: 'string',
      })['~standard'],
    },
    query: {
      '~standard': type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
      })['~standard'],
    },
    response: { '~standard': UploadSchema['~standard'] },
  })

export const getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesCustomDataSourceIdUploadsUploadIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        accountId: 'string',
        webPropertyId: 'string',
        customDataSourceId: 'string',
        uploadId: 'string',
      })['~standard'],
    },
    query: {
      '~standard': type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
      })['~standard'],
    },
    response: { '~standard': UploadSchema['~standard'] },
  })

export const getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensionsHandler =
  defineHandler({
    param: { '~standard': type({ accountId: 'string', webPropertyId: 'string' })['~standard'] },
    query: {
      '~standard': type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
        'max-results?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'start-index?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      })['~standard'],
    },
    response: { '~standard': CustomDimensionsSchema['~standard'] },
  })

export const postManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensionsHandler =
  defineHandler({
    param: { '~standard': type({ accountId: 'string', webPropertyId: 'string' })['~standard'] },
    query: {
      '~standard': type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
      })['~standard'],
    },
    json: { '~standard': CustomDimensionSchema['~standard'] },
    response: { '~standard': CustomDimensionSchema['~standard'] },
  })

export const getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensionsCustomDimensionIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        accountId: 'string',
        webPropertyId: 'string',
        customDimensionId: 'string',
      })['~standard'],
    },
    query: {
      '~standard': type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
      })['~standard'],
    },
    response: { '~standard': CustomDimensionSchema['~standard'] },
  })

export const putManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensionsCustomDimensionIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        accountId: 'string',
        webPropertyId: 'string',
        customDimensionId: 'string',
      })['~standard'],
    },
    query: {
      '~standard': type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
        'ignoreCustomDataSourceLinks?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      })['~standard'],
    },
    json: { '~standard': CustomDimensionSchema['~standard'] },
    response: { '~standard': CustomDimensionSchema['~standard'] },
  })

export const patchManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensionsCustomDimensionIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        accountId: 'string',
        webPropertyId: 'string',
        customDimensionId: 'string',
      })['~standard'],
    },
    query: {
      '~standard': type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
        'ignoreCustomDataSourceLinks?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      })['~standard'],
    },
    json: { '~standard': CustomDimensionSchema['~standard'] },
    response: { '~standard': CustomDimensionSchema['~standard'] },
  })

export const getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetricsHandler =
  defineHandler({
    param: { '~standard': type({ accountId: 'string', webPropertyId: 'string' })['~standard'] },
    query: {
      '~standard': type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
        'max-results?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'start-index?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      })['~standard'],
    },
    response: { '~standard': CustomMetricsSchema['~standard'] },
  })

export const postManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetricsHandler =
  defineHandler({
    param: { '~standard': type({ accountId: 'string', webPropertyId: 'string' })['~standard'] },
    query: {
      '~standard': type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
      })['~standard'],
    },
    json: { '~standard': CustomMetricSchema['~standard'] },
    response: { '~standard': CustomMetricSchema['~standard'] },
  })

export const getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetricsCustomMetricIdHandler =
  defineHandler({
    param: {
      '~standard': type({ accountId: 'string', webPropertyId: 'string', customMetricId: 'string' })[
        '~standard'
      ],
    },
    query: {
      '~standard': type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
      })['~standard'],
    },
    response: { '~standard': CustomMetricSchema['~standard'] },
  })

export const putManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetricsCustomMetricIdHandler =
  defineHandler({
    param: {
      '~standard': type({ accountId: 'string', webPropertyId: 'string', customMetricId: 'string' })[
        '~standard'
      ],
    },
    query: {
      '~standard': type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
        'ignoreCustomDataSourceLinks?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      })['~standard'],
    },
    json: { '~standard': CustomMetricSchema['~standard'] },
    response: { '~standard': CustomMetricSchema['~standard'] },
  })

export const patchManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetricsCustomMetricIdHandler =
  defineHandler({
    param: {
      '~standard': type({ accountId: 'string', webPropertyId: 'string', customMetricId: 'string' })[
        '~standard'
      ],
    },
    query: {
      '~standard': type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
        'ignoreCustomDataSourceLinks?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      })['~standard'],
    },
    json: { '~standard': CustomMetricSchema['~standard'] },
    response: { '~standard': CustomMetricSchema['~standard'] },
  })

export const getManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksHandler =
  defineHandler({
    param: { '~standard': type({ accountId: 'string', webPropertyId: 'string' })['~standard'] },
    query: {
      '~standard': type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
        'max-results?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'start-index?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      })['~standard'],
    },
    response: { '~standard': EntityAdWordsLinksSchema['~standard'] },
  })

export const postManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksHandler =
  defineHandler({
    param: { '~standard': type({ accountId: 'string', webPropertyId: 'string' })['~standard'] },
    query: {
      '~standard': type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
      })['~standard'],
    },
    json: { '~standard': EntityAdWordsLinkSchema['~standard'] },
    response: { '~standard': EntityAdWordsLinkSchema['~standard'] },
  })

export const getManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksWebPropertyAdWordsLinkIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        accountId: 'string',
        webPropertyId: 'string',
        webPropertyAdWordsLinkId: 'string',
      })['~standard'],
    },
    query: {
      '~standard': type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
      })['~standard'],
    },
    response: { '~standard': EntityAdWordsLinkSchema['~standard'] },
  })

export const putManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksWebPropertyAdWordsLinkIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        accountId: 'string',
        webPropertyId: 'string',
        webPropertyAdWordsLinkId: 'string',
      })['~standard'],
    },
    query: {
      '~standard': type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
      })['~standard'],
    },
    json: { '~standard': EntityAdWordsLinkSchema['~standard'] },
    response: { '~standard': EntityAdWordsLinkSchema['~standard'] },
  })

export const deleteManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksWebPropertyAdWordsLinkIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        accountId: 'string',
        webPropertyId: 'string',
        webPropertyAdWordsLinkId: 'string',
      })['~standard'],
    },
    query: {
      '~standard': type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
      })['~standard'],
    },
  })

export const patchManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksWebPropertyAdWordsLinkIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        accountId: 'string',
        webPropertyId: 'string',
        webPropertyAdWordsLinkId: 'string',
      })['~standard'],
    },
    query: {
      '~standard': type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
      })['~standard'],
    },
    json: { '~standard': EntityAdWordsLinkSchema['~standard'] },
    response: { '~standard': EntityAdWordsLinkSchema['~standard'] },
  })

export const getManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityUserLinksHandler =
  defineHandler({
    param: { '~standard': type({ accountId: 'string', webPropertyId: 'string' })['~standard'] },
    query: {
      '~standard': type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
        'max-results?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'start-index?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      })['~standard'],
    },
    response: { '~standard': EntityUserLinksSchema['~standard'] },
  })

export const postManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityUserLinksHandler =
  defineHandler({
    param: { '~standard': type({ accountId: 'string', webPropertyId: 'string' })['~standard'] },
    query: {
      '~standard': type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
      })['~standard'],
    },
    json: { '~standard': EntityUserLinkSchema['~standard'] },
    response: { '~standard': EntityUserLinkSchema['~standard'] },
  })

export const putManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityUserLinksLinkIdHandler =
  defineHandler({
    param: {
      '~standard': type({ accountId: 'string', webPropertyId: 'string', linkId: 'string' })[
        '~standard'
      ],
    },
    query: {
      '~standard': type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
      })['~standard'],
    },
    json: { '~standard': EntityUserLinkSchema['~standard'] },
    response: { '~standard': EntityUserLinkSchema['~standard'] },
  })

export const deleteManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityUserLinksLinkIdHandler =
  defineHandler({
    param: {
      '~standard': type({ accountId: 'string', webPropertyId: 'string', linkId: 'string' })[
        '~standard'
      ],
    },
    query: {
      '~standard': type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
      })['~standard'],
    },
  })

export const getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesHandler =
  defineHandler({
    param: { '~standard': type({ accountId: 'string', webPropertyId: 'string' })['~standard'] },
    query: {
      '~standard': type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
        'max-results?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'start-index?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      })['~standard'],
    },
    response: { '~standard': ProfilesSchema['~standard'] },
  })

export const postManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesHandler =
  defineHandler({
    param: { '~standard': type({ accountId: 'string', webPropertyId: 'string' })['~standard'] },
    query: {
      '~standard': type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
      })['~standard'],
    },
    json: { '~standard': ProfileSchema['~standard'] },
    response: { '~standard': ProfileSchema['~standard'] },
  })

export const getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdHandler =
  defineHandler({
    param: {
      '~standard': type({ accountId: 'string', webPropertyId: 'string', profileId: 'string' })[
        '~standard'
      ],
    },
    query: {
      '~standard': type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
      })['~standard'],
    },
    response: { '~standard': ProfileSchema['~standard'] },
  })

export const putManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdHandler =
  defineHandler({
    param: {
      '~standard': type({ accountId: 'string', webPropertyId: 'string', profileId: 'string' })[
        '~standard'
      ],
    },
    query: {
      '~standard': type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
      })['~standard'],
    },
    json: { '~standard': ProfileSchema['~standard'] },
    response: { '~standard': ProfileSchema['~standard'] },
  })

export const deleteManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdHandler =
  defineHandler({
    param: {
      '~standard': type({ accountId: 'string', webPropertyId: 'string', profileId: 'string' })[
        '~standard'
      ],
    },
    query: {
      '~standard': type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
      })['~standard'],
    },
  })

export const patchManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdHandler =
  defineHandler({
    param: {
      '~standard': type({ accountId: 'string', webPropertyId: 'string', profileId: 'string' })[
        '~standard'
      ],
    },
    query: {
      '~standard': type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
      })['~standard'],
    },
    json: { '~standard': ProfileSchema['~standard'] },
    response: { '~standard': ProfileSchema['~standard'] },
  })

export const getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdEntityUserLinksHandler =
  defineHandler({
    param: {
      '~standard': type({ accountId: 'string', webPropertyId: 'string', profileId: 'string' })[
        '~standard'
      ],
    },
    query: {
      '~standard': type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
        'max-results?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'start-index?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      })['~standard'],
    },
    response: { '~standard': EntityUserLinksSchema['~standard'] },
  })

export const postManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdEntityUserLinksHandler =
  defineHandler({
    param: {
      '~standard': type({ accountId: 'string', webPropertyId: 'string', profileId: 'string' })[
        '~standard'
      ],
    },
    query: {
      '~standard': type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
      })['~standard'],
    },
    json: { '~standard': EntityUserLinkSchema['~standard'] },
    response: { '~standard': EntityUserLinkSchema['~standard'] },
  })

export const putManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdEntityUserLinksLinkIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        accountId: 'string',
        webPropertyId: 'string',
        profileId: 'string',
        linkId: 'string',
      })['~standard'],
    },
    query: {
      '~standard': type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
      })['~standard'],
    },
    json: { '~standard': EntityUserLinkSchema['~standard'] },
    response: { '~standard': EntityUserLinkSchema['~standard'] },
  })

export const deleteManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdEntityUserLinksLinkIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        accountId: 'string',
        webPropertyId: 'string',
        profileId: 'string',
        linkId: 'string',
      })['~standard'],
    },
    query: {
      '~standard': type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
      })['~standard'],
    },
  })

export const getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsHandler =
  defineHandler({
    param: {
      '~standard': type({ accountId: 'string', webPropertyId: 'string', profileId: 'string' })[
        '~standard'
      ],
    },
    query: {
      '~standard': type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
        'max-results?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'start-index?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      })['~standard'],
    },
    response: { '~standard': ExperimentsSchema['~standard'] },
  })

export const postManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsHandler =
  defineHandler({
    param: {
      '~standard': type({ accountId: 'string', webPropertyId: 'string', profileId: 'string' })[
        '~standard'
      ],
    },
    query: {
      '~standard': type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
      })['~standard'],
    },
    json: { '~standard': ExperimentSchema['~standard'] },
    response: { '~standard': ExperimentSchema['~standard'] },
  })

export const getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsExperimentIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        accountId: 'string',
        webPropertyId: 'string',
        profileId: 'string',
        experimentId: 'string',
      })['~standard'],
    },
    query: {
      '~standard': type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
      })['~standard'],
    },
    response: { '~standard': ExperimentSchema['~standard'] },
  })

export const putManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsExperimentIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        accountId: 'string',
        webPropertyId: 'string',
        profileId: 'string',
        experimentId: 'string',
      })['~standard'],
    },
    query: {
      '~standard': type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
      })['~standard'],
    },
    json: { '~standard': ExperimentSchema['~standard'] },
    response: { '~standard': ExperimentSchema['~standard'] },
  })

export const deleteManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsExperimentIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        accountId: 'string',
        webPropertyId: 'string',
        profileId: 'string',
        experimentId: 'string',
      })['~standard'],
    },
    query: {
      '~standard': type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
      })['~standard'],
    },
  })

export const patchManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsExperimentIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        accountId: 'string',
        webPropertyId: 'string',
        profileId: 'string',
        experimentId: 'string',
      })['~standard'],
    },
    query: {
      '~standard': type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
      })['~standard'],
    },
    json: { '~standard': ExperimentSchema['~standard'] },
    response: { '~standard': ExperimentSchema['~standard'] },
  })

export const getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoalsHandler =
  defineHandler({
    param: {
      '~standard': type({ accountId: 'string', webPropertyId: 'string', profileId: 'string' })[
        '~standard'
      ],
    },
    query: {
      '~standard': type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
        'max-results?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'start-index?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      })['~standard'],
    },
    response: { '~standard': GoalsSchema['~standard'] },
  })

export const postManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoalsHandler =
  defineHandler({
    param: {
      '~standard': type({ accountId: 'string', webPropertyId: 'string', profileId: 'string' })[
        '~standard'
      ],
    },
    query: {
      '~standard': type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
      })['~standard'],
    },
    json: { '~standard': GoalSchema['~standard'] },
    response: { '~standard': GoalSchema['~standard'] },
  })

export const getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoalsGoalIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        accountId: 'string',
        webPropertyId: 'string',
        profileId: 'string',
        goalId: 'string',
      })['~standard'],
    },
    query: {
      '~standard': type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
      })['~standard'],
    },
    response: { '~standard': GoalSchema['~standard'] },
  })

export const putManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoalsGoalIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        accountId: 'string',
        webPropertyId: 'string',
        profileId: 'string',
        goalId: 'string',
      })['~standard'],
    },
    query: {
      '~standard': type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
      })['~standard'],
    },
    json: { '~standard': GoalSchema['~standard'] },
    response: { '~standard': GoalSchema['~standard'] },
  })

export const patchManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoalsGoalIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        accountId: 'string',
        webPropertyId: 'string',
        profileId: 'string',
        goalId: 'string',
      })['~standard'],
    },
    query: {
      '~standard': type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
      })['~standard'],
    },
    json: { '~standard': GoalSchema['~standard'] },
    response: { '~standard': GoalSchema['~standard'] },
  })

export const getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksHandler =
  defineHandler({
    param: {
      '~standard': type({ accountId: 'string', webPropertyId: 'string', profileId: 'string' })[
        '~standard'
      ],
    },
    query: {
      '~standard': type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
        'max-results?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'start-index?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      })['~standard'],
    },
    response: { '~standard': ProfileFilterLinksSchema['~standard'] },
  })

export const postManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksHandler =
  defineHandler({
    param: {
      '~standard': type({ accountId: 'string', webPropertyId: 'string', profileId: 'string' })[
        '~standard'
      ],
    },
    query: {
      '~standard': type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
      })['~standard'],
    },
    json: { '~standard': ProfileFilterLinkSchema['~standard'] },
    response: { '~standard': ProfileFilterLinkSchema['~standard'] },
  })

export const getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksLinkIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        accountId: 'string',
        webPropertyId: 'string',
        profileId: 'string',
        linkId: 'string',
      })['~standard'],
    },
    query: {
      '~standard': type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
      })['~standard'],
    },
    response: { '~standard': ProfileFilterLinkSchema['~standard'] },
  })

export const putManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksLinkIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        accountId: 'string',
        webPropertyId: 'string',
        profileId: 'string',
        linkId: 'string',
      })['~standard'],
    },
    query: {
      '~standard': type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
      })['~standard'],
    },
    json: { '~standard': ProfileFilterLinkSchema['~standard'] },
    response: { '~standard': ProfileFilterLinkSchema['~standard'] },
  })

export const deleteManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksLinkIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        accountId: 'string',
        webPropertyId: 'string',
        profileId: 'string',
        linkId: 'string',
      })['~standard'],
    },
    query: {
      '~standard': type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
      })['~standard'],
    },
  })

export const patchManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksLinkIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        accountId: 'string',
        webPropertyId: 'string',
        profileId: 'string',
        linkId: 'string',
      })['~standard'],
    },
    query: {
      '~standard': type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
      })['~standard'],
    },
    json: { '~standard': ProfileFilterLinkSchema['~standard'] },
    response: { '~standard': ProfileFilterLinkSchema['~standard'] },
  })

export const getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdUnsampledReportsHandler =
  defineHandler({
    param: {
      '~standard': type({ accountId: 'string', webPropertyId: 'string', profileId: 'string' })[
        '~standard'
      ],
    },
    query: {
      '~standard': type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
        'max-results?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'start-index?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      })['~standard'],
    },
    response: { '~standard': UnsampledReportsSchema['~standard'] },
  })

export const postManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdUnsampledReportsHandler =
  defineHandler({
    param: {
      '~standard': type({ accountId: 'string', webPropertyId: 'string', profileId: 'string' })[
        '~standard'
      ],
    },
    query: {
      '~standard': type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
      })['~standard'],
    },
    json: { '~standard': UnsampledReportSchema['~standard'] },
    response: { '~standard': UnsampledReportSchema['~standard'] },
  })

export const getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdUnsampledReportsUnsampledReportIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        accountId: 'string',
        webPropertyId: 'string',
        profileId: 'string',
        unsampledReportId: 'string',
      })['~standard'],
    },
    query: {
      '~standard': type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
      })['~standard'],
    },
    response: { '~standard': UnsampledReportSchema['~standard'] },
  })

export const deleteManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdUnsampledReportsUnsampledReportIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        accountId: 'string',
        webPropertyId: 'string',
        profileId: 'string',
        unsampledReportId: 'string',
      })['~standard'],
    },
    query: {
      '~standard': type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
      })['~standard'],
    },
  })

export const getManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesHandler =
  defineHandler({
    param: { '~standard': type({ accountId: 'string', webPropertyId: 'string' })['~standard'] },
    query: {
      '~standard': type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
        'max-results?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'start-index?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'type?': 'string',
      })['~standard'],
    },
    response: { '~standard': RemarketingAudiencesSchema['~standard'] },
  })

export const postManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesHandler =
  defineHandler({
    param: { '~standard': type({ accountId: 'string', webPropertyId: 'string' })['~standard'] },
    query: {
      '~standard': type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
      })['~standard'],
    },
    json: { '~standard': RemarketingAudienceSchema['~standard'] },
    response: { '~standard': RemarketingAudienceSchema['~standard'] },
  })

export const getManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesRemarketingAudienceIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        accountId: 'string',
        webPropertyId: 'string',
        remarketingAudienceId: 'string',
      })['~standard'],
    },
    query: {
      '~standard': type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
      })['~standard'],
    },
    response: { '~standard': RemarketingAudienceSchema['~standard'] },
  })

export const putManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesRemarketingAudienceIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        accountId: 'string',
        webPropertyId: 'string',
        remarketingAudienceId: 'string',
      })['~standard'],
    },
    query: {
      '~standard': type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
      })['~standard'],
    },
    json: { '~standard': RemarketingAudienceSchema['~standard'] },
    response: { '~standard': RemarketingAudienceSchema['~standard'] },
  })

export const deleteManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesRemarketingAudienceIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        accountId: 'string',
        webPropertyId: 'string',
        remarketingAudienceId: 'string',
      })['~standard'],
    },
    query: {
      '~standard': type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
      })['~standard'],
    },
  })

export const patchManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesRemarketingAudienceIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        accountId: 'string',
        webPropertyId: 'string',
        remarketingAudienceId: 'string',
      })['~standard'],
    },
    query: {
      '~standard': type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
      })['~standard'],
    },
    json: { '~standard': RemarketingAudienceSchema['~standard'] },
    response: { '~standard': RemarketingAudienceSchema['~standard'] },
  })

export const postManagementClientIdHashClientIdHandler = defineHandler({
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
    })['~standard'],
  },
  json: { '~standard': HashClientIdRequestSchema['~standard'] },
  response: { '~standard': HashClientIdResponseSchema['~standard'] },
})

export const getManagementSegmentsHandler = defineHandler({
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
      'max-results?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'start-index?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    })['~standard'],
  },
  response: { '~standard': SegmentsSchema['~standard'] },
})

export const getMetadataReportTypeColumnsHandler = defineHandler({
  param: { '~standard': type({ reportType: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
    })['~standard'],
  },
  response: { '~standard': ColumnsSchema['~standard'] },
})

export const postProvisioningCreateAccountTicketHandler = defineHandler({
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
    })['~standard'],
  },
  json: { '~standard': AccountTicketSchema['~standard'] },
  response: { '~standard': AccountTicketSchema['~standard'] },
})

export const postProvisioningCreateAccountTreeHandler = defineHandler({
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
    })['~standard'],
  },
  json: { '~standard': AccountTreeRequestSchema['~standard'] },
  response: { '~standard': AccountTreeResponseSchema['~standard'] },
})

export const postUserDeletionUserDeletionRequestsUpsertHandler = defineHandler({
  query: {
    '~standard': type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
    })['~standard'],
  },
  json: { '~standard': UserDeletionRequestSchema['~standard'] },
  response: { '~standard': UserDeletionRequestSchema['~standard'] },
})
