import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AccountSchema = z
  .object({
    childLink: z
      .object({
        href: z
          .string()
          .meta({ description: 'Link to the list of web properties for this account.' })
          .exactOptional(),
        type: z
          .string()
          .default('analytics#webproperties')
          .meta({ description: 'Type of the child link. Its value is "analytics#webproperties".' })
          .exactOptional(),
      })
      .meta({
        description:
          'Child link for an account entry. Points to the list of web properties for this account.',
      })
      .exactOptional(),
    created: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Time the account was created.' })
      .exactOptional(),
    id: z.string().meta({ description: 'Account ID.' }).exactOptional(),
    kind: z
      .string()
      .default('analytics#account')
      .meta({ description: 'Resource type for Analytics account.' })
      .exactOptional(),
    name: z.string().meta({ description: 'Account name.' }).exactOptional(),
    permissions: z
      .object({
        effective: z
          .array(z.string())
          .meta({
            description:
              'All the permissions that the user has for this account. These include any implied permissions (e.g., EDIT implies VIEW).',
            readOnly: true,
          })
          .exactOptional(),
      })
      .meta({ description: 'Permissions the user has for this account.' })
      .exactOptional(),
    selfLink: z.string().meta({ description: 'Link for this account.' }).exactOptional(),
    starred: z
      .boolean()
      .meta({ description: 'Indicates whether this account is starred or not.' })
      .exactOptional(),
    updated: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Time the account was last modified.' })
      .exactOptional(),
  })
  .meta({ description: 'JSON template for Analytics account entry.' })

export type Account = z.infer<typeof AccountSchema>

export const AccountRefSchema = z
  .object({
    href: z.string().meta({ description: 'Link for this account.' }).exactOptional(),
    id: z.string().meta({ description: 'Account ID.' }).exactOptional(),
    kind: z
      .string()
      .default('analytics#accountRef')
      .meta({ description: 'Analytics account reference.' })
      .exactOptional(),
    name: z.string().meta({ description: 'Account name.' }).exactOptional(),
  })
  .meta({ description: 'JSON template for a linked account.' })

export type AccountRef = z.infer<typeof AccountRefSchema>

export const ProfileSummarySchema = z
  .object({
    id: z.string().meta({ description: 'View (profile) ID.' }).exactOptional(),
    kind: z
      .string()
      .default('analytics#profileSummary')
      .meta({ description: 'Resource type for Analytics ProfileSummary.' })
      .exactOptional(),
    name: z.string().meta({ description: 'View (profile) name.' }).exactOptional(),
    starred: z
      .boolean()
      .meta({ description: 'Indicates whether this view (profile) is starred or not.' })
      .exactOptional(),
    type: z
      .string()
      .meta({ description: 'View (Profile) type. Supported types: WEB or APP.' })
      .exactOptional(),
  })
  .meta({
    description:
      'JSON template for an Analytics ProfileSummary. ProfileSummary returns basic information (i.e., summary) for a profile.',
  })

export type ProfileSummary = z.infer<typeof ProfileSummarySchema>

export const WebPropertySummarySchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'Web property ID of the form UA-XXXXX-YY.' })
      .exactOptional(),
    internalWebPropertyId: z
      .string()
      .meta({ description: 'Internal ID for this web property.' })
      .exactOptional(),
    kind: z
      .string()
      .default('analytics#webPropertySummary')
      .meta({ description: 'Resource type for Analytics WebPropertySummary.' })
      .exactOptional(),
    level: z
      .string()
      .meta({
        description: 'Level for this web property. Possible values are STANDARD or PREMIUM.',
      })
      .exactOptional(),
    name: z.string().meta({ description: 'Web property name.' }).exactOptional(),
    profiles: z
      .array(ProfileSummarySchema)
      .meta({ description: 'List of profiles under this web property.' })
      .exactOptional(),
    starred: z
      .boolean()
      .meta({ description: 'Indicates whether this web property is starred or not.' })
      .exactOptional(),
    websiteUrl: z
      .string()
      .meta({ description: 'Website url for this web property.' })
      .exactOptional(),
  })
  .meta({
    description:
      'JSON template for an Analytics WebPropertySummary. WebPropertySummary returns basic information (i.e., summary) for a web property.',
  })

export type WebPropertySummary = z.infer<typeof WebPropertySummarySchema>

export const AccountSummarySchema = z
  .object({
    id: z.string().meta({ description: 'Account ID.' }).exactOptional(),
    kind: z
      .string()
      .default('analytics#accountSummary')
      .meta({ description: 'Resource type for Analytics AccountSummary.' })
      .exactOptional(),
    name: z.string().meta({ description: 'Account name.' }).exactOptional(),
    starred: z
      .boolean()
      .meta({ description: 'Indicates whether this account is starred or not.' })
      .exactOptional(),
    webProperties: z
      .array(WebPropertySummarySchema)
      .meta({ description: 'List of web properties under this account.' })
      .exactOptional(),
  })
  .meta({
    description:
      'JSON template for an Analytics AccountSummary. An AccountSummary is a lightweight tree comprised of properties/profiles.',
  })

export type AccountSummary = z.infer<typeof AccountSummarySchema>

export const AccountSummariesSchema = z
  .object({
    items: z
      .array(AccountSummarySchema)
      .meta({ description: 'A list of AccountSummaries.' })
      .exactOptional(),
    itemsPerPage: z
      .int32()
      .meta({
        description:
          'The maximum number of resources the response can contain, regardless of the actual number of resources returned. Its value ranges from 1 to 1000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
      })
      .exactOptional(),
    kind: z
      .string()
      .default('analytics#accountSummaries')
      .meta({ description: 'Collection type.' })
      .exactOptional(),
    nextLink: z
      .string()
      .meta({ description: 'Link to next page for this AccountSummary collection.' })
      .exactOptional(),
    previousLink: z
      .string()
      .meta({ description: 'Link to previous page for this AccountSummary collection.' })
      .exactOptional(),
    startIndex: z
      .int32()
      .meta({
        description:
          'The starting index of the resources, which is 1 by default or otherwise specified by the start-index query parameter.',
      })
      .exactOptional(),
    totalResults: z
      .int32()
      .meta({
        description:
          'The total number of results for the query, regardless of the number of results in the response.',
      })
      .exactOptional(),
    username: z
      .string()
      .meta({ description: 'Email ID of the authenticated user' })
      .exactOptional(),
  })
  .meta({
    description:
      'An AccountSummary collection lists a summary of accounts, properties and views (profiles) to which the user has access. Each resource in the collection corresponds to a single AccountSummary.',
  })

export type AccountSummaries = z.infer<typeof AccountSummariesSchema>

export const ProfileSchema = z
  .object({
    accountId: z
      .string()
      .meta({ description: 'Account ID to which this view (profile) belongs.' })
      .exactOptional(),
    botFilteringEnabled: z
      .boolean()
      .meta({ description: 'Indicates whether bot filtering is enabled for this view (profile).' })
      .exactOptional(),
    childLink: z
      .object({
        href: z
          .string()
          .meta({ description: 'Link to the list of goals for this view (profile).' })
          .exactOptional(),
        type: z
          .string()
          .default('analytics#goals')
          .meta({ description: 'Value is "analytics#goals".' })
          .exactOptional(),
      })
      .meta({
        description:
          'Child link for this view (profile). Points to the list of goals for this view (profile).',
      })
      .exactOptional(),
    created: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Time this view (profile) was created.', readOnly: true })
      .exactOptional(),
    currency: z
      .string()
      .meta({
        description:
          'The currency type associated with this view (profile), defaults to USD. The supported values are:\nUSD, JPY, EUR, GBP, AUD, KRW, BRL, CNY, DKK, RUB, SEK, NOK, PLN, TRY, TWD, HKD, THB, IDR, ARS, MXN, VND, PHP, INR, CHF, CAD, CZK, NZD, HUF, BGN, LTL, ZAR, UAH, AED, BOB, CLP, COP, EGP, HRK, ILS, MAD, MYR, PEN, PKR, RON, RSD, SAR, SGD, VEF, LVL',
      })
      .exactOptional(),
    defaultPage: z
      .string()
      .meta({ description: 'Default page for this view (profile).' })
      .exactOptional(),
    eCommerceTracking: z
      .boolean()
      .meta({
        description: 'Indicates whether ecommerce tracking is enabled for this view (profile).',
      })
      .exactOptional(),
    enhancedECommerceTracking: z
      .boolean()
      .meta({
        description:
          'Indicates whether enhanced ecommerce tracking is enabled for this view (profile). This property can only be enabled if ecommerce tracking is enabled.',
      })
      .exactOptional(),
    excludeQueryParameters: z
      .string()
      .meta({ description: 'The query parameters that are excluded from this view (profile).' })
      .exactOptional(),
    id: z.string().meta({ description: 'View (Profile) ID.' }).exactOptional(),
    internalWebPropertyId: z
      .string()
      .meta({
        description: 'Internal ID for the web property to which this view (profile) belongs.',
        readOnly: true,
      })
      .exactOptional(),
    kind: z
      .string()
      .default('analytics#profile')
      .meta({ description: 'Resource type for Analytics view (profile).', readOnly: true })
      .exactOptional(),
    name: z.string().meta({ description: 'Name of this view (profile).' }).exactOptional(),
    parentLink: z
      .object({
        href: z
          .string()
          .meta({ description: 'Link to the web property to which this view (profile) belongs.' })
          .exactOptional(),
        type: z
          .string()
          .default('analytics#webproperty')
          .meta({ description: 'Value is "analytics#webproperty".' })
          .exactOptional(),
      })
      .meta({
        description:
          'Parent link for this view (profile). Points to the web property to which this view (profile) belongs.',
      })
      .exactOptional(),
    permissions: z
      .object({
        effective: z
          .array(z.string())
          .meta({
            description:
              'All the permissions that the user has for this view (profile). These include any implied permissions (e.g., EDIT implies VIEW) or inherited permissions from the parent web property.',
            readOnly: true,
          })
          .exactOptional(),
      })
      .meta({ description: 'Permissions the user has for this view (profile).' })
      .exactOptional(),
    selfLink: z
      .string()
      .meta({ description: 'Link for this view (profile).', readOnly: true })
      .exactOptional(),
    siteSearchCategoryParameters: z
      .string()
      .meta({ description: 'Site search category parameters for this view (profile).' })
      .exactOptional(),
    siteSearchQueryParameters: z
      .string()
      .meta({ description: 'The site search query parameters for this view (profile).' })
      .exactOptional(),
    starred: z
      .boolean()
      .meta({ description: 'Indicates whether this view (profile) is starred or not.' })
      .exactOptional(),
    stripSiteSearchCategoryParameters: z
      .boolean()
      .meta({
        description:
          'Whether or not Analytics will strip search category parameters from the URLs in your reports.',
      })
      .exactOptional(),
    stripSiteSearchQueryParameters: z
      .boolean()
      .meta({
        description:
          'Whether or not Analytics will strip search query parameters from the URLs in your reports.',
      })
      .exactOptional(),
    timezone: z
      .string()
      .meta({
        description:
          'Time zone for which this view (profile) has been configured. Time zones are identified by strings from the TZ database.',
      })
      .exactOptional(),
    type: z
      .string()
      .meta({ description: 'View (Profile) type. Supported types: WEB or APP.' })
      .exactOptional(),
    updated: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Time this view (profile) was last modified.', readOnly: true })
      .exactOptional(),
    webPropertyId: z
      .string()
      .meta({
        description:
          'Web property ID of the form UA-XXXXX-YY to which this view (profile) belongs.',
        readOnly: true,
      })
      .exactOptional(),
    websiteUrl: z
      .string()
      .meta({ description: 'Website URL for this view (profile).' })
      .exactOptional(),
  })
  .meta({ description: 'JSON template for an Analytics view (profile).' })

export type Profile = z.infer<typeof ProfileSchema>

export const WebpropertySchema = z
  .object({
    accountId: z
      .string()
      .meta({ description: 'Account ID to which this web property belongs.' })
      .exactOptional(),
    childLink: z
      .object({
        href: z
          .string()
          .meta({ description: 'Link to the list of views (profiles) for this web property.' })
          .exactOptional(),
        type: z
          .string()
          .default('analytics#profiles')
          .meta({ description: 'Type of the parent link. Its value is "analytics#profiles".' })
          .exactOptional(),
      })
      .meta({
        description:
          'Child link for this web property. Points to the list of views (profiles) for this web property.',
      })
      .exactOptional(),
    created: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Time this web property was created.', readOnly: true })
      .exactOptional(),
    dataRetentionResetOnNewActivity: z
      .boolean()
      .meta({
        description:
          'Set to true to reset the retention period of the user identifier with each new event from that user (thus setting the expiration date to current time plus retention period).\nSet to false to delete data associated with the user identifier automatically after the rentention period.\nThis property cannot be set on insert.',
      })
      .exactOptional(),
    dataRetentionTtl: z
      .string()
      .meta({
        description:
          'The length of time for which user and event data is retained.\nThis property cannot be set on insert.',
      })
      .exactOptional(),
    defaultProfileId: z
      .string()
      .meta({ description: 'Default view (profile) ID.' })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'Web property ID of the form UA-XXXXX-YY.' })
      .exactOptional(),
    industryVertical: z
      .string()
      .meta({ description: 'The industry vertical/category selected for this web property.' })
      .exactOptional(),
    internalWebPropertyId: z
      .string()
      .meta({ description: 'Internal ID for this web property.', readOnly: true })
      .exactOptional(),
    kind: z
      .string()
      .default('analytics#webproperty')
      .meta({ description: 'Resource type for Analytics WebProperty.', readOnly: true })
      .exactOptional(),
    level: z
      .string()
      .meta({
        description: 'Level for this web property. Possible values are STANDARD or PREMIUM.',
        readOnly: true,
      })
      .exactOptional(),
    name: z.string().meta({ description: 'Name of this web property.' }).exactOptional(),
    parentLink: z
      .object({
        href: z
          .string()
          .meta({ description: 'Link to the account for this web property.' })
          .exactOptional(),
        type: z
          .string()
          .default('analytics#account')
          .meta({ description: 'Type of the parent link. Its value is "analytics#account".' })
          .exactOptional(),
      })
      .meta({
        description:
          'Parent link for this web property. Points to the account to which this web property belongs.',
      })
      .exactOptional(),
    permissions: z
      .object({
        effective: z
          .array(z.string())
          .meta({
            description:
              'All the permissions that the user has for this web property. These include any implied permissions (e.g., EDIT implies VIEW) or inherited permissions from the parent account.',
            readOnly: true,
          })
          .exactOptional(),
      })
      .meta({ description: 'Permissions the user has for this web property.' })
      .exactOptional(),
    profileCount: z
      .int32()
      .meta({ description: 'View (Profile) count for this web property.', readOnly: true })
      .exactOptional(),
    selfLink: z
      .string()
      .meta({ description: 'Link for this web property.', readOnly: true })
      .exactOptional(),
    starred: z
      .boolean()
      .meta({ description: 'Indicates whether this web property is starred or not.' })
      .exactOptional(),
    updated: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Time this web property was last modified.', readOnly: true })
      .exactOptional(),
    websiteUrl: z
      .string()
      .meta({ description: 'Website url for this web property.' })
      .exactOptional(),
  })
  .meta({ description: 'JSON template for an Analytics web property.' })

export type Webproperty = z.infer<typeof WebpropertySchema>

export const AccountTicketSchema = z
  .object({
    account: AccountSchema.meta({ description: 'Account for this ticket.' }).exactOptional(),
    id: z
      .string()
      .meta({ description: 'Account ticket ID used to access the account ticket.' })
      .exactOptional(),
    kind: z
      .string()
      .default('analytics#accountTicket')
      .meta({ description: 'Resource type for account ticket.' })
      .exactOptional(),
    profile: ProfileSchema.meta({ description: 'View (Profile) for the account.' }).exactOptional(),
    redirectUri: z
      .string()
      .meta({
        description:
          'Redirect URI where the user will be sent after accepting Terms of Service. Must be configured in APIs console as a callback URL.',
      })
      .exactOptional(),
    webproperty: WebpropertySchema.meta({
      description: 'Web property for the account.',
    }).exactOptional(),
  })
  .meta({
    description:
      'JSON template for an Analytics account ticket. The account ticket consists of the ticket ID and the basic information for the account, property and profile.',
  })

export type AccountTicket = z.infer<typeof AccountTicketSchema>

export const AccountTreeRequestSchema = z
  .object({
    accountName: z.string().exactOptional(),
    kind: z
      .string()
      .default('analytics#accountTreeRequest')
      .meta({ description: 'Resource type for account ticket.' })
      .exactOptional(),
    profileName: z.string().exactOptional(),
    timezone: z.string().exactOptional(),
    webpropertyName: z.string().exactOptional(),
    websiteUrl: z.string().exactOptional(),
  })
  .meta({
    description:
      'JSON template for an Analytics account tree requests. The account tree request is used in the provisioning api to create an account, property, and view (profile). It contains the basic information required to make these fields.',
  })

export type AccountTreeRequest = z.infer<typeof AccountTreeRequestSchema>

export const AccountTreeResponseSchema = z
  .object({
    account: AccountSchema.meta({ description: 'The account created.' }).exactOptional(),
    kind: z
      .string()
      .default('analytics#accountTreeResponse')
      .meta({ description: 'Resource type for account ticket.' })
      .exactOptional(),
    profile: ProfileSchema.meta({ description: 'View (Profile) for the account.' }).exactOptional(),
    webproperty: WebpropertySchema.meta({
      description: 'Web property for the account.',
    }).exactOptional(),
  })
  .meta({
    description:
      'JSON template for an Analytics account tree response. The account tree response is used in the provisioning api to return the result of creating an account, property, and view (profile).',
  })

export type AccountTreeResponse = z.infer<typeof AccountTreeResponseSchema>

export const AccountsSchema = z
  .object({
    items: z.array(AccountSchema).meta({ description: 'A list of accounts.' }).exactOptional(),
    itemsPerPage: z
      .int32()
      .meta({
        description:
          'The maximum number of entries the response can contain, regardless of the actual number of entries returned. Its value ranges from 1 to 1000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
      })
      .exactOptional(),
    kind: z
      .string()
      .default('analytics#accounts')
      .meta({ description: 'Collection type.' })
      .exactOptional(),
    nextLink: z
      .string()
      .meta({ description: 'Next link for this account collection.' })
      .exactOptional(),
    previousLink: z
      .string()
      .meta({ description: 'Previous link for this account collection.' })
      .exactOptional(),
    startIndex: z
      .int32()
      .meta({
        description:
          'The starting index of the entries, which is 1 by default or otherwise specified by the start-index query parameter.',
      })
      .exactOptional(),
    totalResults: z
      .int32()
      .meta({
        description:
          'The total number of results for the query, regardless of the number of results in the response.',
      })
      .exactOptional(),
    username: z
      .string()
      .meta({ description: 'Email ID of the authenticated user' })
      .exactOptional(),
  })
  .meta({
    description:
      'An account collection provides a list of Analytics accounts to which a user has access. The account collection is the entry point to all management information. Each resource in the collection corresponds to a single Analytics account.',
  })

export type Accounts = z.infer<typeof AccountsSchema>

export const AdWordsAccountSchema = z
  .object({
    autoTaggingEnabled: z
      .boolean()
      .meta({
        description:
          'True if auto-tagging is enabled on the Google Ads account. Read-only after the insert operation.',
      })
      .exactOptional(),
    customerId: z
      .string()
      .meta({ description: 'Customer ID. This field is required when creating a Google Ads link.' })
      .exactOptional(),
    kind: z
      .string()
      .default('analytics#adWordsAccount')
      .meta({ description: 'Resource type for Google Ads account.' })
      .exactOptional(),
  })
  .meta({ description: 'JSON template for an Google Ads account.' })

export type AdWordsAccount = z.infer<typeof AdWordsAccountSchema>

export const AnalyticsDataimportDeleteUploadDataRequestSchema = z
  .object({
    customDataImportUids: z
      .array(z.string())
      .meta({ description: 'A list of upload UIDs.' })
      .exactOptional(),
  })
  .meta({ description: 'Request template for the delete upload data request.' })

export type AnalyticsDataimportDeleteUploadDataRequest = z.infer<
  typeof AnalyticsDataimportDeleteUploadDataRequestSchema
>

export const ColumnSchema = z
  .object({
    attributes: z
      .record(z.string(), z.string().meta({ description: 'The name of the attribute.' }))
      .meta({ description: 'Map of attribute name and value for this column.' })
      .exactOptional(),
    id: z.string().meta({ description: 'Column id.' }).exactOptional(),
    kind: z
      .string()
      .default('analytics#column')
      .meta({ description: 'Resource type for Analytics column.' })
      .exactOptional(),
  })
  .meta({ description: 'JSON template for a metadata column.' })

export type Column = z.infer<typeof ColumnSchema>

export const ColumnsSchema = z
  .object({
    attributeNames: z
      .array(z.string())
      .meta({ description: 'List of attributes names returned by columns.' })
      .exactOptional(),
    etag: z
      .string()
      .meta({
        description:
          'Etag of collection. This etag can be compared with the last response etag to check if response has changed.',
      })
      .exactOptional(),
    items: z
      .array(ColumnSchema)
      .meta({ description: 'List of columns for a report type.' })
      .exactOptional(),
    kind: z
      .string()
      .default('analytics#columns')
      .meta({ description: 'Collection type.' })
      .exactOptional(),
    totalResults: z
      .int32()
      .meta({ description: 'Total number of columns returned in the response.' })
      .exactOptional(),
  })
  .meta({ description: 'Lists columns (dimensions and metrics) for a particular report type.' })

export type Columns = z.infer<typeof ColumnsSchema>

export const CustomDataSourceSchema = z
  .object({
    accountId: z
      .string()
      .meta({ description: 'Account ID to which this custom data source belongs.' })
      .exactOptional(),
    childLink: z
      .object({
        href: z
          .string()
          .meta({
            description:
              'Link to the list of daily uploads for this custom data source. Link to the list of uploads for this custom data source.',
          })
          .exactOptional(),
        type: z
          .string()
          .meta({ description: 'Value is "analytics#dailyUploads". Value is "analytics#uploads".' })
          .exactOptional(),
      })
      .exactOptional(),
    created: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Time this custom data source was created.' })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'Description of custom data source.' })
      .exactOptional(),
    id: z.string().meta({ description: 'Custom data source ID.' }).exactOptional(),
    importBehavior: z.string().exactOptional(),
    kind: z
      .string()
      .default('analytics#customDataSource')
      .meta({ description: 'Resource type for Analytics custom data source.' })
      .exactOptional(),
    name: z.string().meta({ description: 'Name of this custom data source.' }).exactOptional(),
    parentLink: z
      .object({
        href: z
          .string()
          .meta({
            description: 'Link to the web property to which this custom data source belongs.',
          })
          .exactOptional(),
        type: z
          .string()
          .default('analytics#webproperty')
          .meta({ description: 'Value is "analytics#webproperty".' })
          .exactOptional(),
      })
      .meta({
        description:
          'Parent link for this custom data source. Points to the web property to which this custom data source belongs.',
      })
      .exactOptional(),
    profilesLinked: z
      .array(z.string())
      .meta({ description: 'IDs of views (profiles) linked to the custom data source.' })
      .exactOptional(),
    schema: z
      .array(z.string())
      .meta({ description: 'Collection of schema headers of the custom data source.' })
      .exactOptional(),
    selfLink: z
      .string()
      .meta({ description: 'Link for this Analytics custom data source.' })
      .exactOptional(),
    type: z.string().meta({ description: 'Type of the custom data source.' }).exactOptional(),
    updated: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Time this custom data source was last modified.' })
      .exactOptional(),
    uploadType: z
      .string()
      .meta({ description: 'Upload type of the custom data source.' })
      .exactOptional(),
    webPropertyId: z
      .string()
      .meta({
        description:
          'Web property ID of the form UA-XXXXX-YY to which this custom data source belongs.',
      })
      .exactOptional(),
  })
  .meta({ description: 'JSON template for an Analytics custom data source.' })

export type CustomDataSource = z.infer<typeof CustomDataSourceSchema>

export const CustomDataSourcesSchema = z
  .object({
    items: z
      .array(CustomDataSourceSchema)
      .meta({ description: 'Collection of custom data sources.' })
      .exactOptional(),
    itemsPerPage: z
      .int32()
      .meta({
        description:
          'The maximum number of resources the response can contain, regardless of the actual number of resources returned. Its value ranges from 1 to 1000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
      })
      .exactOptional(),
    kind: z
      .string()
      .default('analytics#customDataSources')
      .meta({ description: 'Collection type.' })
      .exactOptional(),
    nextLink: z
      .string()
      .meta({ description: 'Link to next page for this custom data source collection.' })
      .exactOptional(),
    previousLink: z
      .string()
      .meta({ description: 'Link to previous page for this custom data source collection.' })
      .exactOptional(),
    startIndex: z
      .int32()
      .meta({
        description:
          'The starting index of the resources, which is 1 by default or otherwise specified by the start-index query parameter.',
      })
      .exactOptional(),
    totalResults: z
      .int32()
      .meta({
        description:
          'The total number of results for the query, regardless of the number of results in the response.',
      })
      .exactOptional(),
    username: z
      .string()
      .meta({ description: 'Email ID of the authenticated user' })
      .exactOptional(),
  })
  .meta({
    description:
      'Lists Analytics custom data sources to which the user has access. Each resource in the collection corresponds to a single Analytics custom data source.',
  })

export type CustomDataSources = z.infer<typeof CustomDataSourcesSchema>

export const CustomDimensionSchema = z
  .object({
    accountId: z.string().meta({ description: 'Account ID.' }).exactOptional(),
    active: z
      .boolean()
      .meta({ description: 'Boolean indicating whether the custom dimension is active.' })
      .exactOptional(),
    created: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Time the custom dimension was created.', readOnly: true })
      .exactOptional(),
    id: z.string().meta({ description: 'Custom dimension ID.' }).exactOptional(),
    index: z
      .int32()
      .meta({ description: 'Index of the custom dimension.', readOnly: true })
      .exactOptional(),
    kind: z
      .string()
      .default('analytics#customDimension')
      .meta({
        description:
          'Kind value for a custom dimension. Set to "analytics#customDimension". It is a read-only field.',
        readOnly: true,
      })
      .exactOptional(),
    name: z.string().meta({ description: 'Name of the custom dimension.' }).exactOptional(),
    parentLink: z
      .object({
        href: z
          .string()
          .meta({ description: 'Link to the property to which the custom dimension belongs.' })
          .exactOptional(),
        type: z
          .string()
          .default('analytics#webproperty')
          .meta({ description: 'Type of the parent link. Set to "analytics#webproperty".' })
          .exactOptional(),
      })
      .meta({
        description:
          'Parent link for the custom dimension. Points to the property to which the custom dimension belongs.',
      })
      .exactOptional(),
    scope: z
      .string()
      .meta({ description: 'Scope of the custom dimension: HIT, SESSION, USER or PRODUCT.' })
      .exactOptional(),
    selfLink: z
      .string()
      .meta({ description: 'Link for the custom dimension', readOnly: true })
      .exactOptional(),
    updated: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Time the custom dimension was last modified.', readOnly: true })
      .exactOptional(),
    webPropertyId: z.string().meta({ description: 'Property ID.' }).exactOptional(),
  })
  .meta({ description: 'JSON template for Analytics Custom Dimension.' })

export type CustomDimension = z.infer<typeof CustomDimensionSchema>

export const CustomDimensionsSchema = z
  .object({
    items: z
      .array(CustomDimensionSchema)
      .meta({ description: 'Collection of custom dimensions.' })
      .exactOptional(),
    itemsPerPage: z
      .int32()
      .meta({
        description:
          'The maximum number of resources the response can contain, regardless of the actual number of resources returned. Its value ranges from 1 to 1000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
      })
      .exactOptional(),
    kind: z
      .string()
      .default('analytics#customDimensions')
      .meta({ description: 'Collection type.' })
      .exactOptional(),
    nextLink: z
      .string()
      .meta({ description: 'Link to next page for this custom dimension collection.' })
      .exactOptional(),
    previousLink: z
      .string()
      .meta({ description: 'Link to previous page for this custom dimension collection.' })
      .exactOptional(),
    startIndex: z
      .int32()
      .meta({
        description:
          'The starting index of the resources, which is 1 by default or otherwise specified by the start-index query parameter.',
      })
      .exactOptional(),
    totalResults: z
      .int32()
      .meta({
        description:
          'The total number of results for the query, regardless of the number of results in the response.',
      })
      .exactOptional(),
    username: z
      .string()
      .meta({ description: 'Email ID of the authenticated user' })
      .exactOptional(),
  })
  .meta({
    description:
      'A custom dimension collection lists Analytics custom dimensions to which the user has access. Each resource in the collection corresponds to a single Analytics custom dimension.',
  })

export type CustomDimensions = z.infer<typeof CustomDimensionsSchema>

export const CustomMetricSchema = z
  .object({
    accountId: z.string().meta({ description: 'Account ID.' }).exactOptional(),
    active: z
      .boolean()
      .meta({ description: 'Boolean indicating whether the custom metric is active.' })
      .exactOptional(),
    created: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Time the custom metric was created.', readOnly: true })
      .exactOptional(),
    id: z.string().meta({ description: 'Custom metric ID.' }).exactOptional(),
    index: z
      .int32()
      .meta({ description: 'Index of the custom metric.', readOnly: true })
      .exactOptional(),
    kind: z
      .string()
      .default('analytics#customMetric')
      .meta({
        description:
          'Kind value for a custom metric. Set to "analytics#customMetric". It is a read-only field.',
        readOnly: true,
      })
      .exactOptional(),
    max_value: z.string().meta({ description: 'Max value of custom metric.' }).exactOptional(),
    min_value: z.string().meta({ description: 'Min value of custom metric.' }).exactOptional(),
    name: z.string().meta({ description: 'Name of the custom metric.' }).exactOptional(),
    parentLink: z
      .object({
        href: z
          .string()
          .meta({ description: 'Link to the property to which the custom metric belongs.' })
          .exactOptional(),
        type: z
          .string()
          .default('analytics#webproperty')
          .meta({ description: 'Type of the parent link. Set to "analytics#webproperty".' })
          .exactOptional(),
      })
      .meta({
        description:
          'Parent link for the custom metric. Points to the property to which the custom metric belongs.',
      })
      .exactOptional(),
    scope: z
      .string()
      .meta({ description: 'Scope of the custom metric: HIT or PRODUCT.' })
      .exactOptional(),
    selfLink: z
      .string()
      .meta({ description: 'Link for the custom metric', readOnly: true })
      .exactOptional(),
    type: z.string().meta({ description: 'Data type of custom metric.' }).exactOptional(),
    updated: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Time the custom metric was last modified.', readOnly: true })
      .exactOptional(),
    webPropertyId: z.string().meta({ description: 'Property ID.' }).exactOptional(),
  })
  .meta({ description: 'JSON template for Analytics Custom Metric.' })

export type CustomMetric = z.infer<typeof CustomMetricSchema>

export const CustomMetricsSchema = z
  .object({
    items: z
      .array(CustomMetricSchema)
      .meta({ description: 'Collection of custom metrics.' })
      .exactOptional(),
    itemsPerPage: z
      .int32()
      .meta({
        description:
          'The maximum number of resources the response can contain, regardless of the actual number of resources returned. Its value ranges from 1 to 1000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
      })
      .exactOptional(),
    kind: z
      .string()
      .default('analytics#customMetrics')
      .meta({ description: 'Collection type.' })
      .exactOptional(),
    nextLink: z
      .string()
      .meta({ description: 'Link to next page for this custom metric collection.' })
      .exactOptional(),
    previousLink: z
      .string()
      .meta({ description: 'Link to previous page for this custom metric collection.' })
      .exactOptional(),
    startIndex: z
      .int32()
      .meta({
        description:
          'The starting index of the resources, which is 1 by default or otherwise specified by the start-index query parameter.',
      })
      .exactOptional(),
    totalResults: z
      .int32()
      .meta({
        description:
          'The total number of results for the query, regardless of the number of results in the response.',
      })
      .exactOptional(),
    username: z
      .string()
      .meta({ description: 'Email ID of the authenticated user' })
      .exactOptional(),
  })
  .meta({
    description:
      'A custom metric collection lists Analytics custom metrics to which the user has access. Each resource in the collection corresponds to a single Analytics custom metric.',
  })

export type CustomMetrics = z.infer<typeof CustomMetricsSchema>

export const WebPropertyRefSchema = z
  .object({
    accountId: z
      .string()
      .meta({ description: 'Account ID to which this web property belongs.' })
      .exactOptional(),
    href: z.string().meta({ description: 'Link for this web property.' }).exactOptional(),
    id: z
      .string()
      .meta({ description: 'Web property ID of the form UA-XXXXX-YY.' })
      .exactOptional(),
    internalWebPropertyId: z
      .string()
      .meta({ description: 'Internal ID for this web property.' })
      .exactOptional(),
    kind: z
      .string()
      .default('analytics#webPropertyRef')
      .meta({ description: 'Analytics web property reference.' })
      .exactOptional(),
    name: z.string().meta({ description: 'Name of this web property.' }).exactOptional(),
  })
  .meta({ description: 'JSON template for a web property reference.' })

export type WebPropertyRef = z.infer<typeof WebPropertyRefSchema>

export const EntityAdWordsLinkSchema = z
  .object({
    adWordsAccounts: z
      .array(AdWordsAccountSchema)
      .meta({
        description:
          'A list of Google Ads client accounts. These cannot be MCC accounts. This field is required when creating a Google Ads link. It cannot be empty.',
      })
      .exactOptional(),
    entity: z
      .object({ webPropertyRef: WebPropertyRefSchema.exactOptional() })
      .meta({ description: 'Web property being linked.' })
      .exactOptional(),
    id: z.string().meta({ description: 'Entity Google Ads link ID' }).exactOptional(),
    kind: z
      .string()
      .default('analytics#entityAdWordsLink')
      .meta({ description: 'Resource type for entity Google Ads link.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'Name of the link. This field is required when creating a Google Ads link.',
      })
      .exactOptional(),
    profileIds: z
      .array(z.string())
      .meta({ description: 'IDs of linked Views (Profiles) represented as strings.' })
      .exactOptional(),
    selfLink: z
      .string()
      .meta({ description: 'URL link for this Google Analytics - Google Ads link.' })
      .exactOptional(),
  })
  .meta({ description: 'JSON template for Analytics Entity Google Ads Link.' })

export type EntityAdWordsLink = z.infer<typeof EntityAdWordsLinkSchema>

export const EntityAdWordsLinksSchema = z
  .object({
    items: z
      .array(EntityAdWordsLinkSchema)
      .meta({ description: 'A list of entity Google Ads links.' })
      .exactOptional(),
    itemsPerPage: z
      .int32()
      .meta({
        description:
          'The maximum number of entries the response can contain, regardless of the actual number of entries returned. Its value ranges from 1 to 1000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
      })
      .exactOptional(),
    kind: z
      .string()
      .default('analytics#entityAdWordsLinks')
      .meta({ description: 'Collection type.' })
      .exactOptional(),
    nextLink: z
      .string()
      .meta({ description: 'Next link for this Google Ads link collection.' })
      .exactOptional(),
    previousLink: z
      .string()
      .meta({ description: 'Previous link for this Google Ads link collection.' })
      .exactOptional(),
    startIndex: z
      .int32()
      .meta({
        description:
          'The starting index of the entries, which is 1 by default or otherwise specified by the start-index query parameter.',
      })
      .exactOptional(),
    totalResults: z
      .int32()
      .meta({
        description:
          'The total number of results for the query, regardless of the number of results in the response.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An entity Google Ads link collection provides a list of GA-Google Ads links Each resource in this collection corresponds to a single link.',
  })

export type EntityAdWordsLinks = z.infer<typeof EntityAdWordsLinksSchema>

export const ProfileRefSchema = z
  .object({
    accountId: z
      .string()
      .meta({ description: 'Account ID to which this view (profile) belongs.' })
      .exactOptional(),
    href: z.string().meta({ description: 'Link for this view (profile).' }).exactOptional(),
    id: z.string().meta({ description: 'View (Profile) ID.' }).exactOptional(),
    internalWebPropertyId: z
      .string()
      .meta({
        description: 'Internal ID for the web property to which this view (profile) belongs.',
      })
      .exactOptional(),
    kind: z
      .string()
      .default('analytics#profileRef')
      .meta({ description: 'Analytics view (profile) reference.' })
      .exactOptional(),
    name: z.string().meta({ description: 'Name of this view (profile).' }).exactOptional(),
    webPropertyId: z
      .string()
      .meta({
        description:
          'Web property ID of the form UA-XXXXX-YY to which this view (profile) belongs.',
      })
      .exactOptional(),
  })
  .meta({ description: 'JSON template for a linked view (profile).' })

export type ProfileRef = z.infer<typeof ProfileRefSchema>

export const UserRefSchema = z
  .object({
    email: z.string().meta({ description: 'Email ID of this user.' }).exactOptional(),
    id: z.string().meta({ description: 'User ID.' }).exactOptional(),
    kind: z.string().default('analytics#userRef').exactOptional(),
  })
  .meta({ description: 'JSON template for a user reference.' })

export type UserRef = z.infer<typeof UserRefSchema>

export const EntityUserLinkSchema = z
  .object({
    entity: z
      .object({
        accountRef: AccountRefSchema.meta({
          description: 'Account for this link.',
        }).exactOptional(),
        profileRef: ProfileRefSchema.meta({
          description: 'View (Profile) for this link.',
        }).exactOptional(),
        webPropertyRef: WebPropertyRefSchema.meta({
          description: 'Web property for this link.',
        }).exactOptional(),
      })
      .meta({
        description:
          'Entity for this link. It can be an account, a web property, or a view (profile).',
      })
      .exactOptional(),
    id: z.string().meta({ description: 'Entity user link ID' }).exactOptional(),
    kind: z
      .string()
      .default('analytics#entityUserLink')
      .meta({ description: 'Resource type for entity user link.' })
      .exactOptional(),
    permissions: z
      .object({
        effective: z
          .array(z.string())
          .meta({
            description:
              'Effective permissions represent all the permissions that a user has for this entity. These include any implied permissions (e.g., EDIT implies VIEW) or inherited permissions from the parent entity. Effective permissions are read-only.',
            readOnly: true,
          })
          .exactOptional(),
        local: z
          .array(z.string())
          .meta({
            description:
              'Permissions that a user has been assigned at this very level. Does not include any implied or inherited permissions. Local permissions are modifiable.',
          })
          .exactOptional(),
      })
      .meta({ description: 'Permissions the user has for this entity.' })
      .exactOptional(),
    selfLink: z.string().meta({ description: 'Self link for this resource.' }).exactOptional(),
    userRef: UserRefSchema.meta({ description: 'User reference.' }).exactOptional(),
  })
  .meta({
    description:
      'JSON template for an Analytics Entity-User Link. Returns permissions that a user has for an entity.',
  })

export type EntityUserLink = z.infer<typeof EntityUserLinkSchema>

export const EntityUserLinksSchema = z
  .object({
    items: z
      .array(EntityUserLinkSchema)
      .meta({ description: 'A list of entity user links.' })
      .exactOptional(),
    itemsPerPage: z
      .int32()
      .meta({
        description:
          'The maximum number of entries the response can contain, regardless of the actual number of entries returned. Its value ranges from 1 to 1000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
      })
      .exactOptional(),
    kind: z
      .string()
      .default('analytics#entityUserLinks')
      .meta({ description: 'Collection type.' })
      .exactOptional(),
    nextLink: z
      .string()
      .meta({ description: 'Next link for this account collection.' })
      .exactOptional(),
    previousLink: z
      .string()
      .meta({ description: 'Previous link for this account collection.' })
      .exactOptional(),
    startIndex: z
      .int32()
      .meta({
        description:
          'The starting index of the entries, which is 1 by default or otherwise specified by the start-index query parameter.',
      })
      .exactOptional(),
    totalResults: z
      .int32()
      .meta({
        description:
          'The total number of results for the query, regardless of the number of results in the response.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An entity user link collection provides a list of Analytics ACL links Each resource in this collection corresponds to a single link.',
  })

export type EntityUserLinks = z.infer<typeof EntityUserLinksSchema>

export const ExperimentSchema = z
  .object({
    accountId: z
      .string()
      .meta({
        description: 'Account ID to which this experiment belongs. This field is read-only.',
      })
      .exactOptional(),
    created: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Time the experiment was created. This field is read-only.' })
      .exactOptional(),
    description: z.string().meta({ description: 'Notes about this experiment.' }).exactOptional(),
    editableInGaUi: z
      .boolean()
      .meta({
        description:
          'If true, the end user will be able to edit the experiment via the Google Analytics user interface.',
      })
      .exactOptional(),
    endTime: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The ending time of the experiment (the time the status changed from RUNNING to ENDED). This field is present only if the experiment has ended. This field is read-only.',
      })
      .exactOptional(),
    equalWeighting: z
      .boolean()
      .meta({
        description:
          'Boolean specifying whether to distribute traffic evenly across all variations. If the value is False, content experiments follows the default behavior of adjusting traffic dynamically based on variation performance. Optional -- defaults to False. This field may not be changed for an experiment whose status is ENDED.',
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'Experiment ID. Required for patch and update. Disallowed for create.' })
      .exactOptional(),
    internalWebPropertyId: z
      .string()
      .meta({
        description:
          'Internal ID for the web property to which this experiment belongs. This field is read-only.',
      })
      .exactOptional(),
    kind: z
      .string()
      .default('analytics#experiment')
      .meta({ description: 'Resource type for an Analytics experiment. This field is read-only.' })
      .exactOptional(),
    minimumExperimentLengthInDays: z
      .int32()
      .meta({
        description:
          'An integer number in [3, 90]. Specifies the minimum length of the experiment. Can be changed for a running experiment. This field may not be changed for an experiments whose status is ENDED.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Experiment name. This field may not be changed for an experiment whose status is ENDED. This field is required when creating an experiment.',
      })
      .exactOptional(),
    objectiveMetric: z
      .string()
      .meta({
        description:
          'The metric that the experiment is optimizing. Valid values: "ga:goal(n)Completions", "ga:adsenseAdsClicks", "ga:adsenseAdsViewed", "ga:adsenseRevenue", "ga:bounces", "ga:pageviews", "ga:sessionDuration", "ga:transactions", "ga:transactionRevenue". This field is required if status is "RUNNING" and servingFramework is one of "REDIRECT" or "API".',
      })
      .exactOptional(),
    optimizationType: z
      .string()
      .meta({
        description:
          'Whether the objectiveMetric should be minimized or maximized. Possible values: "MAXIMUM", "MINIMUM". Optional--defaults to "MAXIMUM". Cannot be specified without objectiveMetric. Cannot be modified when status is "RUNNING" or "ENDED".',
      })
      .exactOptional(),
    parentLink: z
      .object({
        href: z
          .string()
          .meta({
            description:
              'Link to the view (profile) to which this experiment belongs. This field is read-only.',
          })
          .exactOptional(),
        type: z
          .string()
          .default('analytics#profile')
          .meta({ description: 'Value is "analytics#profile". This field is read-only.' })
          .exactOptional(),
      })
      .meta({
        description:
          'Parent link for an experiment. Points to the view (profile) to which this experiment belongs.',
      })
      .exactOptional(),
    profileId: z
      .string()
      .meta({
        description: 'View (Profile) ID to which this experiment belongs. This field is read-only.',
      })
      .exactOptional(),
    reasonExperimentEnded: z
      .string()
      .meta({
        description:
          'Why the experiment ended. Possible values: "STOPPED_BY_USER", "WINNER_FOUND", "EXPERIMENT_EXPIRED", "ENDED_WITH_NO_WINNER", "GOAL_OBJECTIVE_CHANGED". "ENDED_WITH_NO_WINNER" means that the experiment didn\'t expire but no winner was projected to be found. If the experiment status is changed via the API to ENDED this field is set to STOPPED_BY_USER. This field is read-only.',
      })
      .exactOptional(),
    rewriteVariationUrlsAsOriginal: z
      .boolean()
      .meta({
        description:
          'Boolean specifying whether variations URLS are rewritten to match those of the original. This field may not be changed for an experiments whose status is ENDED.',
      })
      .exactOptional(),
    selfLink: z
      .string()
      .meta({ description: 'Link for this experiment. This field is read-only.' })
      .exactOptional(),
    servingFramework: z
      .string()
      .meta({
        description:
          'The framework used to serve the experiment variations and evaluate the results. One of:  \n- REDIRECT: Google Analytics redirects traffic to different variation pages, reports the chosen variation and evaluates the results.\n- API: Google Analytics chooses and reports the variation to serve and evaluates the results; the caller is responsible for serving the selected variation.\n- EXTERNAL: The variations will be served externally and the chosen variation reported to Google Analytics. The caller is responsible for serving the selected variation and evaluating the results.',
      })
      .exactOptional(),
    snippet: z
      .string()
      .meta({
        description:
          'The snippet of code to include on the control page(s). This field is read-only.',
      })
      .exactOptional(),
    startTime: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The starting time of the experiment (the time the status changed from READY_TO_RUN to RUNNING). This field is present only if the experiment has started. This field is read-only.',
      })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description:
          'Experiment status. Possible values: "DRAFT", "READY_TO_RUN", "RUNNING", "ENDED". Experiments can be created in the "DRAFT", "READY_TO_RUN" or "RUNNING" state. This field is required when creating an experiment.',
      })
      .exactOptional(),
    trafficCoverage: z
      .number()
      .meta({
        description:
          'A floating-point number in (0, 1]. Specifies the fraction of the traffic that participates in the experiment. Can be changed for a running experiment. This field may not be changed for an experiments whose status is ENDED.',
      })
      .exactOptional(),
    updated: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Time the experiment was last modified. This field is read-only.' })
      .exactOptional(),
    variations: z
      .array(
        z.object({
          name: z
            .string()
            .meta({
              description:
                'The name of the variation. This field is required when creating an experiment. This field may not be changed for an experiment whose status is ENDED.',
            })
            .exactOptional(),
          status: z
            .string()
            .meta({
              description:
                'Status of the variation. Possible values: "ACTIVE", "INACTIVE". INACTIVE variations are not served. This field may not be changed for an experiment whose status is ENDED.',
            })
            .exactOptional(),
          url: z
            .string()
            .meta({
              description:
                'The URL of the variation. This field may not be changed for an experiment whose status is RUNNING or ENDED.',
            })
            .exactOptional(),
          weight: z
            .number()
            .meta({
              description:
                'Weight that this variation should receive. Only present if the experiment is running. This field is read-only.',
            })
            .exactOptional(),
          won: z
            .boolean()
            .meta({
              description:
                'True if the experiment has ended and this variation performed (statistically) significantly better than the original. This field is read-only.',
            })
            .exactOptional(),
        }),
      )
      .meta({
        description:
          'Array of variations. The first variation in the array is the original. The number of variations may not change once an experiment is in the RUNNING state. At least two variations are required before status can be set to RUNNING.',
      })
      .exactOptional(),
    webPropertyId: z
      .string()
      .meta({
        description:
          'Web property ID to which this experiment belongs. The web property ID is of the form UA-XXXXX-YY. This field is read-only.',
      })
      .exactOptional(),
    winnerConfidenceLevel: z
      .number()
      .meta({
        description:
          'A floating-point number in (0, 1). Specifies the necessary confidence level to choose a winner. This field may not be changed for an experiments whose status is ENDED.',
      })
      .exactOptional(),
    winnerFound: z
      .boolean()
      .meta({
        description:
          'Boolean specifying whether a winner has been found for this experiment. This field is read-only.',
      })
      .exactOptional(),
  })
  .meta({ description: 'JSON template for Analytics experiment resource.' })

export type Experiment = z.infer<typeof ExperimentSchema>

export const ExperimentsSchema = z
  .object({
    items: z
      .array(ExperimentSchema)
      .meta({ description: 'A list of experiments.' })
      .exactOptional(),
    itemsPerPage: z
      .int32()
      .meta({
        description:
          'The maximum number of resources the response can contain, regardless of the actual number of resources returned. Its value ranges from 1 to 1000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
      })
      .exactOptional(),
    kind: z
      .string()
      .default('analytics#experiments')
      .meta({ description: 'Collection type.' })
      .exactOptional(),
    nextLink: z
      .string()
      .meta({ description: 'Link to next page for this experiment collection.' })
      .exactOptional(),
    previousLink: z
      .string()
      .meta({ description: 'Link to previous page for this experiment collection.' })
      .exactOptional(),
    startIndex: z
      .int32()
      .meta({
        description:
          'The starting index of the resources, which is 1 by default or otherwise specified by the start-index query parameter.',
      })
      .exactOptional(),
    totalResults: z
      .int32()
      .meta({
        description:
          'The total number of results for the query, regardless of the number of resources in the result.',
      })
      .exactOptional(),
    username: z
      .string()
      .meta({ description: 'Email ID of the authenticated user' })
      .exactOptional(),
  })
  .meta({
    description:
      'An experiment collection lists Analytics experiments to which the user has access. Each view (profile) can have a set of experiments. Each resource in the Experiment collection corresponds to a single Analytics experiment.',
  })

export type Experiments = z.infer<typeof ExperimentsSchema>

export const FilterExpressionSchema = z
  .object({
    caseSensitive: z
      .boolean()
      .meta({ description: 'Determines if the filter is case sensitive.' })
      .exactOptional(),
    expressionValue: z.string().meta({ description: 'Filter expression value' }).exactOptional(),
    field: z
      .string()
      .meta({
        description:
          'Field to filter. Possible values:  \n- Content and Traffic  \n- PAGE_REQUEST_URI, \n- PAGE_HOSTNAME, \n- PAGE_TITLE, \n- REFERRAL, \n- COST_DATA_URI (Campaign target URL), \n- HIT_TYPE, \n- INTERNAL_SEARCH_TERM, \n- INTERNAL_SEARCH_TYPE, \n- SOURCE_PROPERTY_TRACKING_ID,   \n- Campaign or AdGroup  \n- CAMPAIGN_SOURCE, \n- CAMPAIGN_MEDIUM, \n- CAMPAIGN_NAME, \n- CAMPAIGN_AD_GROUP, \n- CAMPAIGN_TERM, \n- CAMPAIGN_CONTENT, \n- CAMPAIGN_CODE, \n- CAMPAIGN_REFERRAL_PATH,   \n- E-Commerce  \n- TRANSACTION_COUNTRY, \n- TRANSACTION_REGION, \n- TRANSACTION_CITY, \n- TRANSACTION_AFFILIATION (Store or order location), \n- ITEM_NAME, \n- ITEM_CODE, \n- ITEM_VARIATION, \n- TRANSACTION_ID, \n- TRANSACTION_CURRENCY_CODE, \n- PRODUCT_ACTION_TYPE,   \n- Audience/Users  \n- BROWSER, \n- BROWSER_VERSION, \n- BROWSER_SIZE, \n- PLATFORM, \n- PLATFORM_VERSION, \n- LANGUAGE, \n- SCREEN_RESOLUTION, \n- SCREEN_COLORS, \n- JAVA_ENABLED (Boolean Field), \n- FLASH_VERSION, \n- GEO_SPEED (Connection speed), \n- VISITOR_TYPE, \n- GEO_ORGANIZATION (ISP organization), \n- GEO_DOMAIN, \n- GEO_IP_ADDRESS, \n- GEO_IP_VERSION,   \n- Location  \n- GEO_COUNTRY, \n- GEO_REGION, \n- GEO_CITY,   \n- Event  \n- EVENT_CATEGORY, \n- EVENT_ACTION, \n- EVENT_LABEL,   \n- Other  \n- CUSTOM_FIELD_1, \n- CUSTOM_FIELD_2, \n- USER_DEFINED_VALUE,   \n- Application  \n- APP_ID, \n- APP_INSTALLER_ID, \n- APP_NAME, \n- APP_VERSION, \n- SCREEN, \n- IS_APP (Boolean Field), \n- IS_FATAL_EXCEPTION (Boolean Field), \n- EXCEPTION_DESCRIPTION,   \n- Mobile device  \n- IS_MOBILE (Boolean Field, Deprecated. Use DEVICE_CATEGORY=mobile), \n- IS_TABLET (Boolean Field, Deprecated. Use DEVICE_CATEGORY=tablet), \n- DEVICE_CATEGORY, \n- MOBILE_HAS_QWERTY_KEYBOARD (Boolean Field), \n- MOBILE_HAS_NFC_SUPPORT (Boolean Field), \n- MOBILE_HAS_CELLULAR_RADIO (Boolean Field), \n- MOBILE_HAS_WIFI_SUPPORT (Boolean Field), \n- MOBILE_BRAND_NAME, \n- MOBILE_MODEL_NAME, \n- MOBILE_MARKETING_NAME, \n- MOBILE_POINTING_METHOD,   \n- Social  \n- SOCIAL_NETWORK, \n- SOCIAL_ACTION, \n- SOCIAL_ACTION_TARGET,   \n- Custom dimension  \n- CUSTOM_DIMENSION (See accompanying field index),',
      })
      .exactOptional(),
    fieldIndex: z
      .int32()
      .meta({
        description:
          'The Index of the custom dimension. Set only if the field is a is CUSTOM_DIMENSION.',
      })
      .exactOptional(),
    kind: z
      .string()
      .default('analytics#filterExpression')
      .meta({ description: 'Kind value for filter expression' })
      .exactOptional(),
    matchType: z
      .string()
      .meta({
        description:
          'Match type for this filter. Possible values are BEGINS_WITH, EQUAL, ENDS_WITH, CONTAINS, or MATCHES. GEO_DOMAIN, GEO_IP_ADDRESS, PAGE_REQUEST_URI, or PAGE_HOSTNAME filters can use any match type; all other filters must use MATCHES.',
      })
      .exactOptional(),
  })
  .meta({ description: 'JSON template for an Analytics filter expression.' })

export type FilterExpression = z.infer<typeof FilterExpressionSchema>

export const FilterSchema = z
  .object({
    accountId: z
      .string()
      .meta({ description: 'Account ID to which this filter belongs.' })
      .exactOptional(),
    advancedDetails: z
      .object({
        caseSensitive: z
          .boolean()
          .meta({ description: 'Indicates if the filter expressions are case sensitive.' })
          .exactOptional(),
        extractA: z
          .string()
          .meta({ description: 'Expression to extract from field A.' })
          .exactOptional(),
        extractB: z
          .string()
          .meta({ description: 'Expression to extract from field B.' })
          .exactOptional(),
        fieldA: z.string().meta({ description: 'Field A.' }).exactOptional(),
        fieldAIndex: z
          .int32()
          .meta({
            description:
              'The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.',
          })
          .exactOptional(),
        fieldARequired: z
          .boolean()
          .meta({ description: 'Indicates if field A is required to match.' })
          .exactOptional(),
        fieldB: z.string().meta({ description: 'Field B.' }).exactOptional(),
        fieldBIndex: z
          .int32()
          .meta({
            description:
              'The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.',
          })
          .exactOptional(),
        fieldBRequired: z
          .boolean()
          .meta({ description: 'Indicates if field B is required to match.' })
          .exactOptional(),
        outputConstructor: z
          .string()
          .meta({ description: 'Expression used to construct the output value.' })
          .exactOptional(),
        outputToField: z.string().meta({ description: 'Output field.' }).exactOptional(),
        outputToFieldIndex: z
          .int32()
          .meta({
            description:
              'The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.',
          })
          .exactOptional(),
        overrideOutputField: z
          .boolean()
          .meta({
            description:
              'Indicates if the existing value of the output field, if any, should be overridden by the output expression.',
          })
          .exactOptional(),
      })
      .meta({ description: 'Details for the filter of the type ADVANCED.' })
      .exactOptional(),
    created: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Time this filter was created.', readOnly: true })
      .exactOptional(),
    excludeDetails: FilterExpressionSchema.meta({
      description: 'Details for the filter of the type EXCLUDE.',
    }).exactOptional(),
    id: z.string().meta({ description: 'Filter ID.' }).exactOptional(),
    includeDetails: FilterExpressionSchema.meta({
      description: 'Details for the filter of the type INCLUDE.',
    }).exactOptional(),
    kind: z
      .string()
      .default('analytics#filter')
      .meta({ description: 'Resource type for Analytics filter.', readOnly: true })
      .exactOptional(),
    lowercaseDetails: z
      .object({
        field: z.string().meta({ description: 'Field to use in the filter.' }).exactOptional(),
        fieldIndex: z
          .int32()
          .meta({
            description:
              'The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.',
          })
          .exactOptional(),
      })
      .meta({ description: 'Details for the filter of the type LOWER.' })
      .exactOptional(),
    name: z.string().meta({ description: 'Name of this filter.' }).exactOptional(),
    parentLink: z
      .object({
        href: z
          .string()
          .meta({ description: 'Link to the account to which this filter belongs.' })
          .exactOptional(),
        type: z
          .string()
          .default('analytics#account')
          .meta({ description: 'Value is "analytics#account".' })
          .exactOptional(),
      })
      .meta({
        description:
          'Parent link for this filter. Points to the account to which this filter belongs.',
      })
      .exactOptional(),
    searchAndReplaceDetails: z
      .object({
        caseSensitive: z
          .boolean()
          .meta({ description: 'Determines if the filter is case sensitive.' })
          .exactOptional(),
        field: z.string().meta({ description: 'Field to use in the filter.' }).exactOptional(),
        fieldIndex: z
          .int32()
          .meta({
            description:
              'The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.',
          })
          .exactOptional(),
        replaceString: z
          .string()
          .meta({ description: 'Term to replace the search term with.' })
          .exactOptional(),
        searchString: z.string().meta({ description: 'Term to search.' }).exactOptional(),
      })
      .meta({ description: 'Details for the filter of the type SEARCH_AND_REPLACE.' })
      .exactOptional(),
    selfLink: z
      .string()
      .meta({ description: 'Link for this filter.', readOnly: true })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'Type of this filter. Possible values are INCLUDE, EXCLUDE, LOWERCASE, UPPERCASE, SEARCH_AND_REPLACE and ADVANCED.',
      })
      .exactOptional(),
    updated: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Time this filter was last modified.', readOnly: true })
      .exactOptional(),
    uppercaseDetails: z
      .object({
        field: z.string().meta({ description: 'Field to use in the filter.' }).exactOptional(),
        fieldIndex: z
          .int32()
          .meta({
            description:
              'The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.',
          })
          .exactOptional(),
      })
      .meta({ description: 'Details for the filter of the type UPPER.' })
      .exactOptional(),
  })
  .meta({ description: 'JSON template for an Analytics account filter.' })

export type Filter = z.infer<typeof FilterSchema>

export const FilterRefSchema = z
  .object({
    accountId: z
      .string()
      .meta({ description: 'Account ID to which this filter belongs.', readOnly: true })
      .exactOptional(),
    href: z.string().meta({ description: 'Link for this filter.' }).exactOptional(),
    id: z.string().meta({ description: 'Filter ID.' }).exactOptional(),
    kind: z
      .string()
      .default('analytics#filterRef')
      .meta({ description: 'Kind value for filter reference.' })
      .exactOptional(),
    name: z.string().meta({ description: 'Name of this filter.', readOnly: true }).exactOptional(),
  })
  .meta({ description: 'JSON template for a profile filter link.' })

export type FilterRef = z.infer<typeof FilterRefSchema>

export const FiltersSchema = z
  .object({
    items: z.array(FilterSchema).meta({ description: 'A list of filters.' }).exactOptional(),
    itemsPerPage: z
      .int32()
      .meta({
        description:
          'The maximum number of resources the response can contain, regardless of the actual number of resources returned. Its value ranges from 1 to 1,000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
      })
      .exactOptional(),
    kind: z
      .string()
      .default('analytics#filters')
      .meta({ description: 'Collection type.' })
      .exactOptional(),
    nextLink: z
      .string()
      .meta({ description: 'Link to next page for this filter collection.' })
      .exactOptional(),
    previousLink: z
      .string()
      .meta({ description: 'Link to previous page for this filter collection.' })
      .exactOptional(),
    startIndex: z
      .int32()
      .meta({
        description:
          'The starting index of the resources, which is 1 by default or otherwise specified by the start-index query parameter.',
      })
      .exactOptional(),
    totalResults: z
      .int32()
      .meta({
        description:
          'The total number of results for the query, regardless of the number of results in the response.',
      })
      .exactOptional(),
    username: z
      .string()
      .meta({ description: 'Email ID of the authenticated user' })
      .exactOptional(),
  })
  .meta({
    description:
      'A filter collection lists filters created by users in an Analytics account. Each resource in the collection corresponds to a filter.',
  })

export type Filters = z.infer<typeof FiltersSchema>

export const GaDataSchema = z
  .object({
    columnHeaders: z
      .array(
        z.object({
          columnType: z
            .string()
            .meta({ description: 'Column Type. Either DIMENSION or METRIC.' })
            .exactOptional(),
          dataType: z
            .string()
            .meta({
              description:
                'Data type. Dimension column headers have only STRING as the data type. Metric column headers have data types for metric values such as INTEGER, DOUBLE, CURRENCY etc.',
            })
            .exactOptional(),
          name: z.string().meta({ description: 'Column name.' }).exactOptional(),
        }),
      )
      .meta({
        description:
          'Column headers that list dimension names followed by the metric names. The order of dimensions and metrics is same as specified in the request.',
      })
      .exactOptional(),
    containsSampledData: z
      .boolean()
      .meta({ description: 'Determines if Analytics data contains samples.' })
      .exactOptional(),
    dataLastRefreshed: z
      .string()
      .meta({ description: 'The last refreshed time in seconds for Analytics data.' })
      .exactOptional(),
    dataTable: z
      .object({
        cols: z
          .array(
            z.object({
              id: z.string().exactOptional(),
              label: z.string().exactOptional(),
              type: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        rows: z
          .array(
            z.object({ c: z.array(z.object({ v: z.string().exactOptional() })).exactOptional() }),
          )
          .exactOptional(),
      })
      .exactOptional(),
    id: z.string().meta({ description: 'Unique ID for this data response.' }).exactOptional(),
    itemsPerPage: z
      .int32()
      .meta({
        description:
          'The maximum number of rows the response can contain, regardless of the actual number of rows returned. Its value ranges from 1 to 10,000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
      })
      .exactOptional(),
    kind: z
      .string()
      .default('analytics#gaData')
      .meta({ description: 'Resource type.' })
      .exactOptional(),
    nextLink: z
      .string()
      .meta({ description: 'Link to next page for this Analytics data query.' })
      .exactOptional(),
    previousLink: z
      .string()
      .meta({ description: 'Link to previous page for this Analytics data query.' })
      .exactOptional(),
    profileInfo: z
      .object({
        accountId: z
          .string()
          .meta({ description: 'Account ID to which this view (profile) belongs.' })
          .exactOptional(),
        internalWebPropertyId: z
          .string()
          .meta({
            description: 'Internal ID for the web property to which this view (profile) belongs.',
          })
          .exactOptional(),
        profileId: z.string().meta({ description: 'View (Profile) ID.' }).exactOptional(),
        profileName: z.string().meta({ description: 'View (Profile) name.' }).exactOptional(),
        tableId: z.string().meta({ description: 'Table ID for view (profile).' }).exactOptional(),
        webPropertyId: z
          .string()
          .meta({ description: 'Web Property ID to which this view (profile) belongs.' })
          .exactOptional(),
      })
      .meta({
        description:
          'Information for the view (profile), for which the Analytics data was requested.',
      })
      .exactOptional(),
    query: z
      .object({
        dimensions: z
          .string()
          .meta({ description: 'List of analytics dimensions.' })
          .exactOptional(),
        'end-date': z.string().meta({ description: 'End date.' }).exactOptional(),
        filters: z
          .string()
          .meta({ description: 'Comma-separated list of dimension or metric filters.' })
          .exactOptional(),
        ids: z.string().meta({ description: 'Unique table ID.' }).exactOptional(),
        'max-results': z.int32().meta({ description: 'Maximum results per page.' }).exactOptional(),
        metrics: z
          .array(z.string())
          .meta({ description: 'List of analytics metrics.' })
          .exactOptional(),
        samplingLevel: z.string().meta({ description: 'Desired sampling level' }).exactOptional(),
        segment: z.string().meta({ description: 'Analytics advanced segment.' }).exactOptional(),
        sort: z
          .array(z.string())
          .meta({
            description: 'List of dimensions or metrics based on which Analytics data is sorted.',
          })
          .exactOptional(),
        'start-date': z.string().meta({ description: 'Start date.' }).exactOptional(),
        'start-index': z.int32().meta({ description: 'Start index.' }).exactOptional(),
      })
      .meta({ description: 'Analytics data request query parameters.' })
      .exactOptional(),
    rows: z
      .array(z.array(z.string()))
      .meta({
        description:
          'Analytics data rows, where each row contains a list of dimension values followed by the metric values. The order of dimensions and metrics is same as specified in the request.',
      })
      .exactOptional(),
    sampleSize: z
      .string()
      .meta({ description: 'The number of samples used to calculate the result.' })
      .exactOptional(),
    sampleSpace: z
      .string()
      .meta({ description: 'Total size of the sample space from which the samples were selected.' })
      .exactOptional(),
    selfLink: z.string().meta({ description: 'Link to this page.' }).exactOptional(),
    totalResults: z
      .int32()
      .meta({
        description:
          'The total number of rows for the query, regardless of the number of rows in the response.',
      })
      .exactOptional(),
    totalsForAllResults: z
      .record(
        z.string(),
        z
          .string()
          .meta({
            description:
              'Key-value pair for the total value of a metric. Key is the metric name and the value is the total value for that metric.',
          }),
      )
      .meta({
        description:
          'Total values for the requested metrics over all the results, not just the results returned in this response. The order of the metric totals is same as the metric order specified in the request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Analytics data for a given view (profile).' })

export type GaData = z.infer<typeof GaDataSchema>

export const GoalSchema = z
  .object({
    accountId: z
      .string()
      .meta({ description: 'Account ID to which this goal belongs.' })
      .exactOptional(),
    active: z
      .boolean()
      .meta({ description: 'Determines whether this goal is active.' })
      .exactOptional(),
    created: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Time this goal was created.' })
      .exactOptional(),
    eventDetails: z
      .object({
        eventConditions: z
          .array(
            z.object({
              comparisonType: z
                .string()
                .meta({
                  description:
                    'Type of comparison. Possible values are LESS_THAN, GREATER_THAN or EQUAL.',
                })
                .exactOptional(),
              comparisonValue: z
                .string()
                .meta({ description: 'Value used for this comparison.' })
                .exactOptional(),
              expression: z
                .string()
                .meta({ description: 'Expression used for this match.' })
                .exactOptional(),
              matchType: z
                .string()
                .meta({
                  description:
                    'Type of the match to be performed. Possible values are REGEXP, BEGINS_WITH, or EXACT.',
                })
                .exactOptional(),
              type: z
                .string()
                .meta({
                  description:
                    'Type of this event condition. Possible values are CATEGORY, ACTION, LABEL, or VALUE.',
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'List of event conditions.' })
          .exactOptional(),
        useEventValue: z
          .boolean()
          .meta({
            description: 'Determines if the event value should be used as the value for this goal.',
          })
          .exactOptional(),
      })
      .meta({ description: 'Details for the goal of the type EVENT.' })
      .exactOptional(),
    id: z.string().meta({ description: 'Goal ID.' }).exactOptional(),
    internalWebPropertyId: z
      .string()
      .meta({ description: 'Internal ID for the web property to which this goal belongs.' })
      .exactOptional(),
    kind: z
      .string()
      .default('analytics#goal')
      .meta({ description: 'Resource type for an Analytics goal.' })
      .exactOptional(),
    name: z.string().meta({ description: 'Goal name.' }).exactOptional(),
    parentLink: z
      .object({
        href: z
          .string()
          .meta({ description: 'Link to the view (profile) to which this goal belongs.' })
          .exactOptional(),
        type: z
          .string()
          .default('analytics#profile')
          .meta({ description: 'Value is "analytics#profile".' })
          .exactOptional(),
      })
      .meta({
        description:
          'Parent link for a goal. Points to the view (profile) to which this goal belongs.',
      })
      .exactOptional(),
    profileId: z
      .string()
      .meta({ description: 'View (Profile) ID to which this goal belongs.' })
      .exactOptional(),
    selfLink: z.string().meta({ description: 'Link for this goal.' }).exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'Goal type. Possible values are URL_DESTINATION, VISIT_TIME_ON_SITE, VISIT_NUM_PAGES, AND EVENT.',
      })
      .exactOptional(),
    updated: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Time this goal was last modified.' })
      .exactOptional(),
    urlDestinationDetails: z
      .object({
        caseSensitive: z
          .boolean()
          .meta({
            description:
              'Determines if the goal URL must exactly match the capitalization of visited URLs.',
          })
          .exactOptional(),
        firstStepRequired: z
          .boolean()
          .meta({ description: 'Determines if the first step in this goal is required.' })
          .exactOptional(),
        matchType: z
          .string()
          .meta({
            description: 'Match type for the goal URL. Possible values are HEAD, EXACT, or REGEX.',
          })
          .exactOptional(),
        steps: z
          .array(
            z.object({
              name: z.string().meta({ description: 'Step name.' }).exactOptional(),
              number: z.int32().meta({ description: 'Step number.' }).exactOptional(),
              url: z.string().meta({ description: 'URL for this step.' }).exactOptional(),
            }),
          )
          .meta({ description: 'List of steps configured for this goal funnel.' })
          .exactOptional(),
        url: z.string().meta({ description: 'URL for this goal.' }).exactOptional(),
      })
      .meta({ description: 'Details for the goal of the type URL_DESTINATION.' })
      .exactOptional(),
    value: z.float32().meta({ description: 'Goal value.' }).exactOptional(),
    visitNumPagesDetails: z
      .object({
        comparisonType: z
          .string()
          .meta({
            description:
              'Type of comparison. Possible values are LESS_THAN, GREATER_THAN, or EQUAL.',
          })
          .exactOptional(),
        comparisonValue: z
          .string()
          .meta({ description: 'Value used for this comparison.' })
          .exactOptional(),
      })
      .meta({ description: 'Details for the goal of the type VISIT_NUM_PAGES.' })
      .exactOptional(),
    visitTimeOnSiteDetails: z
      .object({
        comparisonType: z
          .string()
          .meta({
            description: 'Type of comparison. Possible values are LESS_THAN or GREATER_THAN.',
          })
          .exactOptional(),
        comparisonValue: z
          .string()
          .meta({ description: 'Value used for this comparison.' })
          .exactOptional(),
      })
      .meta({ description: 'Details for the goal of the type VISIT_TIME_ON_SITE.' })
      .exactOptional(),
    webPropertyId: z
      .string()
      .meta({
        description:
          'Web property ID to which this goal belongs. The web property ID is of the form UA-XXXXX-YY.',
      })
      .exactOptional(),
  })
  .meta({ description: 'JSON template for Analytics goal resource.' })

export type Goal = z.infer<typeof GoalSchema>

export const GoalsSchema = z
  .object({
    items: z.array(GoalSchema).meta({ description: 'A list of goals.' }).exactOptional(),
    itemsPerPage: z
      .int32()
      .meta({
        description:
          'The maximum number of resources the response can contain, regardless of the actual number of resources returned. Its value ranges from 1 to 1000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
      })
      .exactOptional(),
    kind: z
      .string()
      .default('analytics#goals')
      .meta({ description: 'Collection type.' })
      .exactOptional(),
    nextLink: z
      .string()
      .meta({ description: 'Link to next page for this goal collection.' })
      .exactOptional(),
    previousLink: z
      .string()
      .meta({ description: 'Link to previous page for this goal collection.' })
      .exactOptional(),
    startIndex: z
      .int32()
      .meta({
        description:
          'The starting index of the resources, which is 1 by default or otherwise specified by the start-index query parameter.',
      })
      .exactOptional(),
    totalResults: z
      .int32()
      .meta({
        description:
          'The total number of results for the query, regardless of the number of resources in the result.',
      })
      .exactOptional(),
    username: z
      .string()
      .meta({ description: 'Email ID of the authenticated user' })
      .exactOptional(),
  })
  .meta({
    description:
      'A goal collection lists Analytics goals to which the user has access. Each view (profile) can have a set of goals. Each resource in the Goal collection corresponds to a single Analytics goal.',
  })

export type Goals = z.infer<typeof GoalsSchema>

export const HashClientIdRequestSchema = z
  .object({
    clientId: z.string().exactOptional(),
    kind: z.string().default('analytics#hashClientIdRequest').exactOptional(),
    webPropertyId: z.string().exactOptional(),
  })
  .meta({ description: 'JSON template for a hash Client Id request resource.' })

export type HashClientIdRequest = z.infer<typeof HashClientIdRequestSchema>

export const HashClientIdResponseSchema = z
  .object({
    clientId: z.string().exactOptional(),
    hashedClientId: z.string().exactOptional(),
    kind: z.string().default('analytics#hashClientIdResponse').exactOptional(),
    webPropertyId: z.string().exactOptional(),
  })
  .meta({ description: 'JSON template for a hash Client Id response resource.' })

export type HashClientIdResponse = z.infer<typeof HashClientIdResponseSchema>

export const IncludeConditionsSchema = z
  .object({
    daysToLookBack: z
      .int32()
      .meta({
        description:
          'The look-back window lets you specify a time frame for evaluating the behavior that qualifies users for your audience. For example, if your filters include users from Central Asia, and Transactions Greater than 2, and you set the look-back window to 14 days, then any user from Central Asia whose cumulative transactions exceed 2 during the last 14 days is added to the audience.',
      })
      .exactOptional(),
    isSmartList: z
      .boolean()
      .meta({
        description:
          'Boolean indicating whether this segment is a smart list. https://support.google.com/analytics/answer/4628577',
      })
      .exactOptional(),
    kind: z
      .string()
      .default('analytics#includeConditions')
      .meta({ description: 'Resource type for include conditions.' })
      .exactOptional(),
    membershipDurationDays: z
      .int32()
      .meta({
        description: 'Number of days (in the range 1 to 540) a user remains in the audience.',
      })
      .exactOptional(),
    segment: z
      .string()
      .meta({
        description: 'The segment condition that will cause a user to be added to an audience.',
      })
      .exactOptional(),
  })
  .meta({ description: 'JSON template for an Analytics Remarketing Include Conditions.' })

export type IncludeConditions = z.infer<typeof IncludeConditionsSchema>

export const LinkedForeignAccountSchema = z
  .object({
    accountId: z
      .string()
      .meta({ description: 'Account ID to which this linked foreign account belongs.' })
      .exactOptional(),
    eligibleForSearch: z
      .boolean()
      .meta({
        description: 'Boolean indicating whether this is eligible for search.',
        readOnly: true,
      })
      .exactOptional(),
    id: z.string().meta({ description: 'Entity ad account link ID.' }).exactOptional(),
    internalWebPropertyId: z
      .string()
      .meta({
        description:
          'Internal ID for the web property to which this linked foreign account belongs.',
        readOnly: true,
      })
      .exactOptional(),
    kind: z
      .string()
      .default('analytics#linkedForeignAccount')
      .meta({ description: 'Resource type for linked foreign account.' })
      .exactOptional(),
    linkedAccountId: z
      .string()
      .meta({
        description:
          'The foreign account ID. For example the an Google Ads `linkedAccountId` has the following format XXX-XXX-XXXX.',
      })
      .exactOptional(),
    remarketingAudienceId: z
      .string()
      .meta({
        description: 'Remarketing audience ID to which this linked foreign account belongs.',
      })
      .exactOptional(),
    status: z
      .string()
      .meta({ description: 'The status of this foreign account link.' })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'The type of the foreign account. For example, `ADWORDS_LINKS`, `DBM_LINKS`, `MCC_LINKS` or `OPTIMIZE`.',
      })
      .exactOptional(),
    webPropertyId: z
      .string()
      .meta({
        description:
          'Web property ID of the form UA-XXXXX-YY to which this linked foreign account belongs.',
      })
      .exactOptional(),
  })
  .meta({ description: 'JSON template for an Analytics Remarketing Audience Foreign Link.' })

export type LinkedForeignAccount = z.infer<typeof LinkedForeignAccountSchema>

export const McfDataSchema = z
  .object({
    columnHeaders: z
      .array(
        z.object({
          columnType: z
            .string()
            .meta({ description: 'Column Type. Either DIMENSION or METRIC.' })
            .exactOptional(),
          dataType: z
            .string()
            .meta({
              description:
                'Data type. Dimension and metric values data types such as INTEGER, DOUBLE, CURRENCY, MCF_SEQUENCE etc.',
            })
            .exactOptional(),
          name: z.string().meta({ description: 'Column name.' }).exactOptional(),
        }),
      )
      .meta({
        description:
          'Column headers that list dimension names followed by the metric names. The order of dimensions and metrics is same as specified in the request.',
      })
      .exactOptional(),
    containsSampledData: z
      .boolean()
      .meta({ description: 'Determines if the Analytics data contains sampled data.' })
      .exactOptional(),
    id: z.string().meta({ description: 'Unique ID for this data response.' }).exactOptional(),
    itemsPerPage: z
      .int32()
      .meta({
        description:
          'The maximum number of rows the response can contain, regardless of the actual number of rows returned. Its value ranges from 1 to 10,000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
      })
      .exactOptional(),
    kind: z
      .string()
      .default('analytics#mcfData')
      .meta({ description: 'Resource type.' })
      .exactOptional(),
    nextLink: z
      .string()
      .meta({ description: 'Link to next page for this Analytics data query.' })
      .exactOptional(),
    previousLink: z
      .string()
      .meta({ description: 'Link to previous page for this Analytics data query.' })
      .exactOptional(),
    profileInfo: z
      .object({
        accountId: z
          .string()
          .meta({ description: 'Account ID to which this view (profile) belongs.' })
          .exactOptional(),
        internalWebPropertyId: z
          .string()
          .meta({
            description: 'Internal ID for the web property to which this view (profile) belongs.',
          })
          .exactOptional(),
        profileId: z.string().meta({ description: 'View (Profile) ID.' }).exactOptional(),
        profileName: z.string().meta({ description: 'View (Profile) name.' }).exactOptional(),
        tableId: z.string().meta({ description: 'Table ID for view (profile).' }).exactOptional(),
        webPropertyId: z
          .string()
          .meta({ description: 'Web Property ID to which this view (profile) belongs.' })
          .exactOptional(),
      })
      .meta({
        description:
          'Information for the view (profile), for which the Analytics data was requested.',
      })
      .exactOptional(),
    query: z
      .object({
        dimensions: z
          .string()
          .meta({ description: 'List of analytics dimensions.' })
          .exactOptional(),
        'end-date': z.string().meta({ description: 'End date.' }).exactOptional(),
        filters: z
          .string()
          .meta({ description: 'Comma-separated list of dimension or metric filters.' })
          .exactOptional(),
        ids: z.string().meta({ description: 'Unique table ID.' }).exactOptional(),
        'max-results': z.int32().meta({ description: 'Maximum results per page.' }).exactOptional(),
        metrics: z
          .array(z.string())
          .meta({ description: 'List of analytics metrics.' })
          .exactOptional(),
        samplingLevel: z.string().meta({ description: 'Desired sampling level' }).exactOptional(),
        segment: z.string().meta({ description: 'Analytics advanced segment.' }).exactOptional(),
        sort: z
          .array(z.string())
          .meta({
            description: 'List of dimensions or metrics based on which Analytics data is sorted.',
          })
          .exactOptional(),
        'start-date': z.string().meta({ description: 'Start date.' }).exactOptional(),
        'start-index': z.int32().meta({ description: 'Start index.' }).exactOptional(),
      })
      .meta({ description: 'Analytics data request query parameters.' })
      .exactOptional(),
    rows: z
      .array(
        z.array(
          z
            .object({
              conversionPathValue: z
                .array(
                  z.object({
                    interactionType: z
                      .string()
                      .meta({
                        description:
                          'Type of an interaction on conversion path. Such as CLICK, IMPRESSION etc.',
                      })
                      .exactOptional(),
                    nodeValue: z
                      .string()
                      .meta({
                        description:
                          'Node value of an interaction on conversion path. Such as source, medium etc.',
                      })
                      .exactOptional(),
                  }),
                )
                .meta({
                  description:
                    'A conversion path dimension value, containing a list of interactions with their attributes.',
                })
                .exactOptional(),
              primitiveValue: z
                .string()
                .meta({ description: 'A primitive dimension value. A primitive metric value.' })
                .exactOptional(),
            })
            .meta({
              description:
                'A union object representing a dimension or metric value. Only one of "primitiveValue" or "conversionPathValue" attribute will be populated.',
            }),
        ),
      )
      .meta({
        description:
          'Analytics data rows, where each row contains a list of dimension values followed by the metric values. The order of dimensions and metrics is same as specified in the request.',
      })
      .exactOptional(),
    sampleSize: z
      .string()
      .meta({ description: 'The number of samples used to calculate the result.' })
      .exactOptional(),
    sampleSpace: z
      .string()
      .meta({ description: 'Total size of the sample space from which the samples were selected.' })
      .exactOptional(),
    selfLink: z.string().meta({ description: 'Link to this page.' }).exactOptional(),
    totalResults: z
      .int32()
      .meta({
        description:
          'The total number of rows for the query, regardless of the number of rows in the response.',
      })
      .exactOptional(),
    totalsForAllResults: z
      .record(
        z.string(),
        z
          .string()
          .meta({
            description:
              'Key-value pair for the total value of a metric. Key is the metric name and the value is the total value for that metric.',
          }),
      )
      .meta({
        description:
          'Total values for the requested metrics over all the results, not just the results returned in this response. The order of the metric totals is same as the metric order specified in the request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Multi-Channel Funnels data for a given view (profile).' })

export type McfData = z.infer<typeof McfDataSchema>

export const ProfileFilterLinkSchema = z
  .object({
    filterRef: FilterRefSchema.meta({ description: 'Filter for this link.' }).exactOptional(),
    id: z.string().meta({ description: 'Profile filter link ID.' }).exactOptional(),
    kind: z
      .string()
      .default('analytics#profileFilterLink')
      .meta({ description: 'Resource type for Analytics filter.', readOnly: true })
      .exactOptional(),
    profileRef: ProfileRefSchema.meta({
      description: 'View (Profile) for this link.',
    }).exactOptional(),
    rank: z
      .int32()
      .meta({
        description:
          "The rank of this profile filter link relative to the other filters linked to the same profile.\nFor readonly (i.e., list and get) operations, the rank always starts at 1.\nFor write (i.e., create, update, or delete) operations, you may specify a value between 0 and 255 inclusively, [0, 255]. In order to insert a link at the end of the list, either don't specify a rank or set a rank to a number greater than the largest rank in the list. In order to insert a link to the beginning of the list specify a rank that is less than or equal to 1. The new link will move all existing filters with the same or lower rank down the list. After the link is inserted/updated/deleted all profile filter links will be renumbered starting at 1.",
      })
      .exactOptional(),
    selfLink: z
      .string()
      .meta({ description: 'Link for this profile filter link.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'JSON template for an Analytics profile filter link.' })

export type ProfileFilterLink = z.infer<typeof ProfileFilterLinkSchema>

export const ProfileFilterLinksSchema = z
  .object({
    items: z
      .array(ProfileFilterLinkSchema)
      .meta({ description: 'A list of profile filter links.' })
      .exactOptional(),
    itemsPerPage: z
      .int32()
      .meta({
        description:
          'The maximum number of resources the response can contain, regardless of the actual number of resources returned. Its value ranges from 1 to 1,000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
      })
      .exactOptional(),
    kind: z
      .string()
      .default('analytics#profileFilterLinks')
      .meta({ description: 'Collection type.' })
      .exactOptional(),
    nextLink: z
      .string()
      .meta({ description: 'Link to next page for this profile filter link collection.' })
      .exactOptional(),
    previousLink: z
      .string()
      .meta({ description: 'Link to previous page for this profile filter link collection.' })
      .exactOptional(),
    startIndex: z
      .int32()
      .meta({
        description:
          'The starting index of the resources, which is 1 by default or otherwise specified by the start-index query parameter.',
      })
      .exactOptional(),
    totalResults: z
      .int32()
      .meta({
        description:
          'The total number of results for the query, regardless of the number of results in the response.',
      })
      .exactOptional(),
    username: z
      .string()
      .meta({ description: 'Email ID of the authenticated user' })
      .exactOptional(),
  })
  .meta({
    description:
      'A profile filter link collection lists profile filter links between profiles and filters. Each resource in the collection corresponds to a profile filter link.',
  })

export type ProfileFilterLinks = z.infer<typeof ProfileFilterLinksSchema>

export const ProfilesSchema = z
  .object({
    items: z
      .array(ProfileSchema)
      .meta({ description: 'A list of views (profiles).' })
      .exactOptional(),
    itemsPerPage: z
      .int32()
      .meta({
        description:
          'The maximum number of resources the response can contain, regardless of the actual number of resources returned. Its value ranges from 1 to 1000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
      })
      .exactOptional(),
    kind: z
      .string()
      .default('analytics#profiles')
      .meta({ description: 'Collection type.' })
      .exactOptional(),
    nextLink: z
      .string()
      .meta({ description: 'Link to next page for this view (profile) collection.' })
      .exactOptional(),
    previousLink: z
      .string()
      .meta({ description: 'Link to previous page for this view (profile) collection.' })
      .exactOptional(),
    startIndex: z
      .int32()
      .meta({
        description:
          'The starting index of the resources, which is 1 by default or otherwise specified by the start-index query parameter.',
      })
      .exactOptional(),
    totalResults: z
      .int32()
      .meta({
        description:
          'The total number of results for the query, regardless of the number of results in the response.',
      })
      .exactOptional(),
    username: z
      .string()
      .meta({ description: 'Email ID of the authenticated user' })
      .exactOptional(),
  })
  .meta({
    description:
      'A view (profile) collection lists Analytics views (profiles) to which the user has access. Each resource in the collection corresponds to a single Analytics view (profile).',
  })

export type Profiles = z.infer<typeof ProfilesSchema>

export const RealtimeDataSchema = z
  .object({
    columnHeaders: z
      .array(
        z.object({
          columnType: z
            .string()
            .meta({ description: 'Column Type. Either DIMENSION or METRIC.' })
            .exactOptional(),
          dataType: z
            .string()
            .meta({
              description:
                'Data type. Dimension column headers have only STRING as the data type. Metric column headers have data types for metric values such as INTEGER, DOUBLE, CURRENCY etc.',
            })
            .exactOptional(),
          name: z.string().meta({ description: 'Column name.' }).exactOptional(),
        }),
      )
      .meta({
        description:
          'Column headers that list dimension names followed by the metric names. The order of dimensions and metrics is same as specified in the request.',
      })
      .exactOptional(),
    id: z.string().meta({ description: 'Unique ID for this data response.' }).exactOptional(),
    kind: z
      .string()
      .default('analytics#realtimeData')
      .meta({ description: 'Resource type.' })
      .exactOptional(),
    profileInfo: z
      .object({
        accountId: z
          .string()
          .meta({ description: 'Account ID to which this view (profile) belongs.' })
          .exactOptional(),
        internalWebPropertyId: z
          .string()
          .meta({
            description: 'Internal ID for the web property to which this view (profile) belongs.',
          })
          .exactOptional(),
        profileId: z.string().meta({ description: 'View (Profile) ID.' }).exactOptional(),
        profileName: z.string().meta({ description: 'View (Profile) name.' }).exactOptional(),
        tableId: z.string().meta({ description: 'Table ID for view (profile).' }).exactOptional(),
        webPropertyId: z
          .string()
          .meta({ description: 'Web Property ID to which this view (profile) belongs.' })
          .exactOptional(),
      })
      .meta({
        description:
          'Information for the view (profile), for which the real time data was requested.',
      })
      .exactOptional(),
    query: z
      .object({
        dimensions: z
          .string()
          .meta({ description: 'List of real time dimensions.' })
          .exactOptional(),
        filters: z
          .string()
          .meta({ description: 'Comma-separated list of dimension or metric filters.' })
          .exactOptional(),
        ids: z.string().meta({ description: 'Unique table ID.' }).exactOptional(),
        'max-results': z.int32().meta({ description: 'Maximum results per page.' }).exactOptional(),
        metrics: z
          .array(z.string())
          .meta({ description: 'List of real time metrics.' })
          .exactOptional(),
        sort: z
          .array(z.string())
          .meta({
            description: 'List of dimensions or metrics based on which real time data is sorted.',
          })
          .exactOptional(),
      })
      .meta({ description: 'Real time data request query parameters.' })
      .exactOptional(),
    rows: z
      .array(z.array(z.string()))
      .meta({
        description:
          'Real time data rows, where each row contains a list of dimension values followed by the metric values. The order of dimensions and metrics is same as specified in the request.',
      })
      .exactOptional(),
    selfLink: z.string().meta({ description: 'Link to this page.' }).exactOptional(),
    totalResults: z
      .int32()
      .meta({
        description:
          'The total number of rows for the query, regardless of the number of rows in the response.',
      })
      .exactOptional(),
    totalsForAllResults: z
      .record(
        z.string(),
        z
          .string()
          .meta({
            description:
              'Key-value pair for the total value of a metric. Key is the metric name and the value is the total value for that metric.',
          }),
      )
      .meta({
        description:
          'Total values for the requested metrics over all the results, not just the results returned in this response. The order of the metric totals is same as the metric order specified in the request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Real time data for a given view (profile).' })

export type RealtimeData = z.infer<typeof RealtimeDataSchema>

export const RemarketingAudienceSchema = z
  .object({
    accountId: z
      .string()
      .meta({ description: 'Account ID to which this remarketing audience belongs.' })
      .exactOptional(),
    audienceDefinition: z
      .object({
        includeConditions: IncludeConditionsSchema.meta({
          description: 'Defines the conditions to include users to the audience.',
        }).exactOptional(),
      })
      .meta({
        description:
          'The simple audience definition that will cause a user to be added to an audience.',
      })
      .exactOptional(),
    audienceType: z
      .string()
      .meta({ description: 'The type of audience, either SIMPLE or STATE_BASED.' })
      .exactOptional(),
    created: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Time this remarketing audience was created.', readOnly: true })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'The description of this remarketing audience.', readOnly: true })
      .exactOptional(),
    id: z.string().meta({ description: 'Remarketing Audience ID.' }).exactOptional(),
    internalWebPropertyId: z
      .string()
      .meta({
        description: 'Internal ID for the web property to which this remarketing audience belongs.',
        readOnly: true,
      })
      .exactOptional(),
    kind: z
      .string()
      .default('analytics#remarketingAudience')
      .meta({ description: 'Collection type.' })
      .exactOptional(),
    linkedAdAccounts: z
      .array(LinkedForeignAccountSchema)
      .meta({
        description:
          'The linked ad accounts associated with this remarketing audience. A remarketing audience can have only one linkedAdAccount currently.',
      })
      .exactOptional(),
    linkedViews: z
      .array(z.string())
      .meta({ description: 'The views (profiles) that this remarketing audience is linked to.' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of this remarketing audience.' })
      .exactOptional(),
    stateBasedAudienceDefinition: z
      .object({
        excludeConditions: z
          .object({
            exclusionDuration: z
              .string()
              .meta({ description: 'Whether to make the exclusion TEMPORARY or PERMANENT.' })
              .exactOptional(),
            segment: z
              .string()
              .meta({
                description:
                  'The segment condition that will cause a user to be removed from an audience.',
              })
              .exactOptional(),
          })
          .meta({ description: 'Defines the conditions to exclude users from the audience.' })
          .exactOptional(),
        includeConditions: IncludeConditionsSchema.meta({
          description: 'Defines the conditions to include users to the audience.',
        }).exactOptional(),
      })
      .meta({
        description:
          'A state based audience definition that will cause a user to be added or removed from an audience.',
      })
      .exactOptional(),
    updated: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Time this remarketing audience was last modified.', readOnly: true })
      .exactOptional(),
    webPropertyId: z
      .string()
      .meta({
        description:
          'Web property ID of the form UA-XXXXX-YY to which this remarketing audience belongs.',
      })
      .exactOptional(),
  })
  .meta({ description: 'JSON template for an Analytics remarketing audience.' })

export type RemarketingAudience = z.infer<typeof RemarketingAudienceSchema>

export const RemarketingAudiencesSchema = z
  .object({
    items: z
      .array(RemarketingAudienceSchema)
      .meta({ description: 'A list of remarketing audiences.' })
      .exactOptional(),
    itemsPerPage: z
      .int32()
      .meta({
        description:
          'The maximum number of resources the response can contain, regardless of the actual number of resources returned. Its value ranges from 1 to 1000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
      })
      .exactOptional(),
    kind: z
      .string()
      .default('analytics#remarketingAudiences')
      .meta({ description: 'Collection type.' })
      .exactOptional(),
    nextLink: z
      .string()
      .meta({ description: 'Link to next page for this remarketing audience collection.' })
      .exactOptional(),
    previousLink: z
      .string()
      .meta({ description: 'Link to previous page for this view (profile) collection.' })
      .exactOptional(),
    startIndex: z
      .int32()
      .meta({
        description:
          'The starting index of the resources, which is 1 by default or otherwise specified by the start-index query parameter.',
      })
      .exactOptional(),
    totalResults: z
      .int32()
      .meta({
        description:
          'The total number of results for the query, regardless of the number of results in the response.',
      })
      .exactOptional(),
    username: z
      .string()
      .meta({ description: 'Email ID of the authenticated user' })
      .exactOptional(),
  })
  .meta({
    description:
      'A remarketing audience collection lists Analytics remarketing audiences to which the user has access. Each resource in the collection corresponds to a single Analytics remarketing audience.',
  })

export type RemarketingAudiences = z.infer<typeof RemarketingAudiencesSchema>

export const SegmentSchema = z
  .object({
    created: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Time the segment was created.' })
      .exactOptional(),
    definition: z.string().meta({ description: 'Segment definition.' }).exactOptional(),
    id: z.string().meta({ description: 'Segment ID.' }).exactOptional(),
    kind: z
      .string()
      .default('analytics#segment')
      .meta({ description: 'Resource type for Analytics segment.' })
      .exactOptional(),
    name: z.string().meta({ description: 'Segment name.' }).exactOptional(),
    segmentId: z
      .string()
      .meta({
        description: "Segment ID. Can be used with the 'segment' parameter in Core Reporting API.",
      })
      .exactOptional(),
    selfLink: z.string().meta({ description: 'Link for this segment.' }).exactOptional(),
    type: z
      .string()
      .meta({ description: 'Type for a segment. Possible values are "BUILT_IN" or "CUSTOM".' })
      .exactOptional(),
    updated: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Time the segment was last modified.' })
      .exactOptional(),
  })
  .meta({ description: 'JSON template for an Analytics segment.' })

export type Segment = z.infer<typeof SegmentSchema>

export const SegmentsSchema = z
  .object({
    items: z.array(SegmentSchema).meta({ description: 'A list of segments.' }).exactOptional(),
    itemsPerPage: z
      .int32()
      .meta({
        description:
          'The maximum number of resources the response can contain, regardless of the actual number of resources returned. Its value ranges from 1 to 1000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
      })
      .exactOptional(),
    kind: z
      .string()
      .default('analytics#segments')
      .meta({ description: 'Collection type for segments.' })
      .exactOptional(),
    nextLink: z
      .string()
      .meta({ description: 'Link to next page for this segment collection.' })
      .exactOptional(),
    previousLink: z
      .string()
      .meta({ description: 'Link to previous page for this segment collection.' })
      .exactOptional(),
    startIndex: z
      .int32()
      .meta({
        description:
          'The starting index of the resources, which is 1 by default or otherwise specified by the start-index query parameter.',
      })
      .exactOptional(),
    totalResults: z
      .int32()
      .meta({
        description:
          'The total number of results for the query, regardless of the number of results in the response.',
      })
      .exactOptional(),
    username: z
      .string()
      .meta({ description: 'Email ID of the authenticated user' })
      .exactOptional(),
  })
  .meta({
    description:
      'An segment collection lists Analytics segments that the user has access to. Each resource in the collection corresponds to a single Analytics segment.',
  })

export type Segments = z.infer<typeof SegmentsSchema>

export const UnsampledReportSchema = z
  .object({
    accountId: z
      .string()
      .meta({ description: 'Account ID to which this unsampled report belongs.' })
      .exactOptional(),
    cloudStorageDownloadDetails: z
      .object({
        bucketId: z
          .string()
          .meta({ description: 'Id of the bucket the file object is stored in.' })
          .exactOptional(),
        objectId: z
          .string()
          .meta({ description: 'Id of the file object containing the report data.' })
          .exactOptional(),
      })
      .meta({
        description: 'Download details for a file stored in Google Cloud Storage.',
        readOnly: true,
      })
      .exactOptional(),
    created: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Time this unsampled report was created.', readOnly: true })
      .exactOptional(),
    dimensions: z
      .string()
      .meta({ description: 'The dimensions for the unsampled report.' })
      .exactOptional(),
    downloadType: z
      .string()
      .meta({
        description:
          'The type of download you need to use for the report data file. Possible values include `GOOGLE_DRIVE` and `GOOGLE_CLOUD_STORAGE`. If the value is `GOOGLE_DRIVE`, see the `driveDownloadDetails` field. If the value is `GOOGLE_CLOUD_STORAGE`, see the `cloudStorageDownloadDetails` field.',
        readOnly: true,
      })
      .exactOptional(),
    driveDownloadDetails: z
      .object({
        documentId: z
          .string()
          .meta({ description: 'Id of the document/file containing the report data.' })
          .exactOptional(),
      })
      .meta({ description: 'Download details for a file stored in Google Drive.', readOnly: true })
      .exactOptional(),
    'end-date': z
      .string()
      .meta({ description: 'The end date for the unsampled report.' })
      .exactOptional(),
    filters: z
      .string()
      .meta({ description: 'The filters for the unsampled report.' })
      .exactOptional(),
    id: z.string().meta({ description: 'Unsampled report ID.' }).exactOptional(),
    kind: z
      .string()
      .default('analytics#unsampledReport')
      .meta({ description: 'Resource type for an Analytics unsampled report.', readOnly: true })
      .exactOptional(),
    metrics: z
      .string()
      .meta({ description: 'The metrics for the unsampled report.' })
      .exactOptional(),
    profileId: z
      .string()
      .meta({ description: 'View (Profile) ID to which this unsampled report belongs.' })
      .exactOptional(),
    segment: z
      .string()
      .meta({ description: 'The segment for the unsampled report.' })
      .exactOptional(),
    selfLink: z
      .string()
      .meta({ description: 'Link for this unsampled report.', readOnly: true })
      .exactOptional(),
    'start-date': z
      .string()
      .meta({ description: 'The start date for the unsampled report.' })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description:
          'Status of this unsampled report. Possible values are PENDING, COMPLETED, or FAILED.',
        readOnly: true,
      })
      .exactOptional(),
    title: z.string().meta({ description: 'Title of the unsampled report.' }).exactOptional(),
    updated: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Time this unsampled report was last modified.', readOnly: true })
      .exactOptional(),
    webPropertyId: z
      .string()
      .meta({
        description:
          'Web property ID to which this unsampled report belongs. The web property ID is of the form UA-XXXXX-YY.',
      })
      .exactOptional(),
  })
  .meta({ description: 'JSON template for Analytics unsampled report resource.' })

export type UnsampledReport = z.infer<typeof UnsampledReportSchema>

export const UnsampledReportsSchema = z
  .object({
    items: z
      .array(UnsampledReportSchema)
      .meta({ description: 'A list of unsampled reports.' })
      .exactOptional(),
    itemsPerPage: z
      .int32()
      .meta({
        description:
          'The maximum number of resources the response can contain, regardless of the actual number of resources returned. Its value ranges from 1 to 1000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
      })
      .exactOptional(),
    kind: z
      .string()
      .default('analytics#unsampledReports')
      .meta({ description: 'Collection type.' })
      .exactOptional(),
    nextLink: z
      .string()
      .meta({ description: 'Link to next page for this unsampled report collection.' })
      .exactOptional(),
    previousLink: z
      .string()
      .meta({ description: 'Link to previous page for this unsampled report collection.' })
      .exactOptional(),
    startIndex: z
      .int32()
      .meta({
        description:
          'The starting index of the resources, which is 1 by default or otherwise specified by the start-index query parameter.',
      })
      .exactOptional(),
    totalResults: z
      .int32()
      .meta({
        description:
          'The total number of results for the query, regardless of the number of resources in the result.',
      })
      .exactOptional(),
    username: z
      .string()
      .meta({ description: 'Email ID of the authenticated user' })
      .exactOptional(),
  })
  .meta({
    description:
      'An unsampled report collection lists Analytics unsampled reports to which the user has access. Each view (profile) can have a set of unsampled reports. Each resource in the unsampled report collection corresponds to a single Analytics unsampled report.',
  })

export type UnsampledReports = z.infer<typeof UnsampledReportsSchema>

export const UploadSchema = z
  .object({
    accountId: z
      .string()
      .meta({ description: 'Account Id to which this upload belongs.' })
      .exactOptional(),
    customDataSourceId: z
      .string()
      .meta({ description: 'Custom data source Id to which this data import belongs.' })
      .exactOptional(),
    errors: z
      .array(z.string())
      .meta({ description: 'Data import errors collection.' })
      .exactOptional(),
    id: z.string().meta({ description: 'A unique ID for this upload.' }).exactOptional(),
    kind: z
      .string()
      .default('analytics#upload')
      .meta({ description: 'Resource type for Analytics upload.' })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description:
          'Upload status. Possible values: PENDING, COMPLETED, FAILED, DELETING, DELETED.',
      })
      .exactOptional(),
    uploadTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Time this file is uploaded.' })
      .exactOptional(),
  })
  .meta({ description: 'Metadata returned for an upload operation.' })

export type Upload = z.infer<typeof UploadSchema>

export const UploadsSchema = z
  .object({
    items: z.array(UploadSchema).meta({ description: 'A list of uploads.' }).exactOptional(),
    itemsPerPage: z
      .int32()
      .meta({
        description:
          'The maximum number of resources the response can contain, regardless of the actual number of resources returned. Its value ranges from 1 to 1000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
      })
      .exactOptional(),
    kind: z
      .string()
      .default('analytics#uploads')
      .meta({ description: 'Collection type.' })
      .exactOptional(),
    nextLink: z
      .string()
      .meta({ description: 'Link to next page for this upload collection.' })
      .exactOptional(),
    previousLink: z
      .string()
      .meta({ description: 'Link to previous page for this upload collection.' })
      .exactOptional(),
    startIndex: z
      .int32()
      .meta({
        description:
          'The starting index of the resources, which is 1 by default or otherwise specified by the start-index query parameter.',
      })
      .exactOptional(),
    totalResults: z
      .int32()
      .meta({
        description:
          'The total number of results for the query, regardless of the number of resources in the result.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Upload collection lists Analytics uploads to which the user has access. Each custom data source can have a set of uploads. Each resource in the upload collection corresponds to a single Analytics data upload.',
  })

export type Uploads = z.infer<typeof UploadsSchema>

export const UserDeletionRequestSchema = z
  .object({
    deletionRequestTime: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'This marks the point in time for which all user data before should be deleted',
        readOnly: true,
      })
      .exactOptional(),
    firebaseProjectId: z.string().meta({ description: 'Firebase Project Id' }).exactOptional(),
    id: z
      .object({
        type: z.string().meta({ description: 'Type of user' }).exactOptional(),
        userId: z.string().meta({ description: "The User's id" }).exactOptional(),
      })
      .meta({ description: 'User ID.' })
      .exactOptional(),
    kind: z
      .string()
      .default('analytics#userDeletionRequest')
      .meta({ description: 'Value is "analytics#userDeletionRequest".' })
      .exactOptional(),
    propertyId: z.string().meta({ description: 'Property ID' }).exactOptional(),
    webPropertyId: z
      .string()
      .meta({ description: 'Web property ID of the form UA-XXXXX-YY.' })
      .exactOptional(),
  })
  .meta({ description: 'JSON template for a user deletion request resource.' })

export type UserDeletionRequest = z.infer<typeof UserDeletionRequestSchema>

export const WebpropertiesSchema = z
  .object({
    items: z
      .array(WebpropertySchema)
      .meta({ description: 'A list of web properties.' })
      .exactOptional(),
    itemsPerPage: z
      .int32()
      .meta({
        description:
          'The maximum number of resources the response can contain, regardless of the actual number of resources returned. Its value ranges from 1 to 1000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
      })
      .exactOptional(),
    kind: z
      .string()
      .default('analytics#webproperties')
      .meta({ description: 'Collection type.' })
      .exactOptional(),
    nextLink: z
      .string()
      .meta({ description: 'Link to next page for this web property collection.' })
      .exactOptional(),
    previousLink: z
      .string()
      .meta({ description: 'Link to previous page for this web property collection.' })
      .exactOptional(),
    startIndex: z
      .int32()
      .meta({
        description:
          'The starting index of the resources, which is 1 by default or otherwise specified by the start-index query parameter.',
      })
      .exactOptional(),
    totalResults: z
      .int32()
      .meta({
        description:
          'The total number of results for the query, regardless of the number of results in the response.',
      })
      .exactOptional(),
    username: z
      .string()
      .meta({ description: 'Email ID of the authenticated user' })
      .exactOptional(),
  })
  .meta({
    description:
      'A web property collection lists Analytics web properties to which the user has access. Each resource in the collection corresponds to a single Analytics web property.',
  })

export type Webproperties = z.infer<typeof WebpropertiesSchema>

export const AltParamsSchema = z.literal('json')
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
export const QuotaUserParamsSchema = z.string()
export const UserIpParamsSchema = z.string()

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
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
    ids: z.string(),
    'start-date': z.string(),
    'end-date': z.string(),
    metrics: z.string(),
    dimensions: z.string().exactOptional(),
    filters: z.string().exactOptional(),
    'include-empty-rows': z.stringbool().exactOptional(),
    'max-results': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    output: z.enum(['dataTable', 'json']).exactOptional(),
    samplingLevel: z.enum(['DEFAULT', 'FASTER', 'HIGHER_PRECISION']).exactOptional(),
    segment: z.string().exactOptional(),
    sort: z.string().exactOptional(),
    'start-index': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .exactOptional(),
  }),
  response: GaDataSchema,
})

export const getDataMcfHandler = defineHandler({
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
    ids: z.string(),
    'start-date': z.string(),
    'end-date': z.string(),
    metrics: z.string(),
    dimensions: z.string().exactOptional(),
    filters: z.string().exactOptional(),
    'max-results': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    samplingLevel: z.enum(['DEFAULT', 'FASTER', 'HIGHER_PRECISION']).exactOptional(),
    sort: z.string().exactOptional(),
    'start-index': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .exactOptional(),
  }),
  response: McfDataSchema,
})

export const getDataRealtimeHandler = defineHandler({
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
    ids: z.string(),
    metrics: z.string(),
    dimensions: z.string().exactOptional(),
    filters: z.string().exactOptional(),
    'max-results': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    sort: z.string().exactOptional(),
  }),
  response: RealtimeDataSchema,
})

export const getManagementAccountSummariesHandler = defineHandler({
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
    'max-results': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'start-index': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .exactOptional(),
  }),
  response: AccountSummariesSchema,
})

export const getManagementAccountsHandler = defineHandler({
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
    'max-results': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'start-index': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .exactOptional(),
  }),
  response: AccountsSchema,
})

export const getManagementAccountsAccountIdEntityUserLinksHandler = defineHandler({
  param: z.object({ accountId: z.string() }),
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
    'max-results': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'start-index': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .exactOptional(),
  }),
  response: EntityUserLinksSchema,
})

export const postManagementAccountsAccountIdEntityUserLinksHandler = defineHandler({
  param: z.object({ accountId: z.string() }),
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
  }),
  json: EntityUserLinkSchema,
  response: EntityUserLinkSchema,
})

export const putManagementAccountsAccountIdEntityUserLinksLinkIdHandler = defineHandler({
  param: z.object({ accountId: z.string(), linkId: z.string() }),
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
  }),
  json: EntityUserLinkSchema,
  response: EntityUserLinkSchema,
})

export const deleteManagementAccountsAccountIdEntityUserLinksLinkIdHandler = defineHandler({
  param: z.object({ accountId: z.string(), linkId: z.string() }),
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
  }),
})

export const getManagementAccountsAccountIdFiltersHandler = defineHandler({
  param: z.object({ accountId: z.string() }),
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
    'max-results': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'start-index': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .exactOptional(),
  }),
  response: FiltersSchema,
})

export const postManagementAccountsAccountIdFiltersHandler = defineHandler({
  param: z.object({ accountId: z.string() }),
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
  }),
  json: FilterSchema,
  response: FilterSchema,
})

export const getManagementAccountsAccountIdFiltersFilterIdHandler = defineHandler({
  param: z.object({ accountId: z.string(), filterId: z.string() }),
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
  }),
  response: FilterSchema,
})

export const putManagementAccountsAccountIdFiltersFilterIdHandler = defineHandler({
  param: z.object({ accountId: z.string(), filterId: z.string() }),
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
  }),
  json: FilterSchema,
  response: FilterSchema,
})

export const deleteManagementAccountsAccountIdFiltersFilterIdHandler = defineHandler({
  param: z.object({ accountId: z.string(), filterId: z.string() }),
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
  }),
  response: FilterSchema,
})

export const patchManagementAccountsAccountIdFiltersFilterIdHandler = defineHandler({
  param: z.object({ accountId: z.string(), filterId: z.string() }),
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
  }),
  json: FilterSchema,
  response: FilterSchema,
})

export const getManagementAccountsAccountIdWebpropertiesHandler = defineHandler({
  param: z.object({ accountId: z.string() }),
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
    'max-results': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'start-index': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .exactOptional(),
  }),
  response: WebpropertiesSchema,
})

export const postManagementAccountsAccountIdWebpropertiesHandler = defineHandler({
  param: z.object({ accountId: z.string() }),
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
  }),
  json: WebpropertySchema,
  response: WebpropertySchema,
})

export const getManagementAccountsAccountIdWebpropertiesWebPropertyIdHandler = defineHandler({
  param: z.object({ accountId: z.string(), webPropertyId: z.string() }),
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
  }),
  response: WebpropertySchema,
})

export const putManagementAccountsAccountIdWebpropertiesWebPropertyIdHandler = defineHandler({
  param: z.object({ accountId: z.string(), webPropertyId: z.string() }),
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
  }),
  json: WebpropertySchema,
  response: WebpropertySchema,
})

export const patchManagementAccountsAccountIdWebpropertiesWebPropertyIdHandler = defineHandler({
  param: z.object({ accountId: z.string(), webPropertyId: z.string() }),
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
  }),
  json: WebpropertySchema,
  response: WebpropertySchema,
})

export const getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesHandler =
  defineHandler({
    param: z.object({ accountId: z.string(), webPropertyId: z.string() }),
    query: z.object({
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
      'max-results': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .exactOptional(),
      'start-index': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .exactOptional(),
    }),
    response: CustomDataSourcesSchema,
  })

export const postManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesCustomDataSourceIdDeleteUploadDataHandler =
  defineHandler({
    param: z.object({
      accountId: z.string(),
      webPropertyId: z.string(),
      customDataSourceId: z.string(),
    }),
    query: z.object({
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
    }),
    json: AnalyticsDataimportDeleteUploadDataRequestSchema,
  })

export const getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesCustomDataSourceIdUploadsHandler =
  defineHandler({
    param: z.object({
      accountId: z.string(),
      webPropertyId: z.string(),
      customDataSourceId: z.string(),
    }),
    query: z.object({
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
      'max-results': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .exactOptional(),
      'start-index': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .exactOptional(),
    }),
    response: UploadsSchema,
  })

export const postManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesCustomDataSourceIdUploadsHandler =
  defineHandler({
    param: z.object({
      accountId: z.string(),
      webPropertyId: z.string(),
      customDataSourceId: z.string(),
    }),
    query: z.object({
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
    }),
    response: UploadSchema,
  })

export const getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesCustomDataSourceIdUploadsUploadIdHandler =
  defineHandler({
    param: z.object({
      accountId: z.string(),
      webPropertyId: z.string(),
      customDataSourceId: z.string(),
      uploadId: z.string(),
    }),
    query: z.object({
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
    }),
    response: UploadSchema,
  })

export const getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensionsHandler =
  defineHandler({
    param: z.object({ accountId: z.string(), webPropertyId: z.string() }),
    query: z.object({
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
      'max-results': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      'start-index': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .exactOptional(),
    }),
    response: CustomDimensionsSchema,
  })

export const postManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensionsHandler =
  defineHandler({
    param: z.object({ accountId: z.string(), webPropertyId: z.string() }),
    query: z.object({
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
    }),
    json: CustomDimensionSchema,
    response: CustomDimensionSchema,
  })

export const getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensionsCustomDimensionIdHandler =
  defineHandler({
    param: z.object({
      accountId: z.string(),
      webPropertyId: z.string(),
      customDimensionId: z.string(),
    }),
    query: z.object({
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
    }),
    response: CustomDimensionSchema,
  })

export const putManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensionsCustomDimensionIdHandler =
  defineHandler({
    param: z.object({
      accountId: z.string(),
      webPropertyId: z.string(),
      customDimensionId: z.string(),
    }),
    query: z.object({
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
      ignoreCustomDataSourceLinks: z.stringbool().exactOptional(),
    }),
    json: CustomDimensionSchema,
    response: CustomDimensionSchema,
  })

export const patchManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensionsCustomDimensionIdHandler =
  defineHandler({
    param: z.object({
      accountId: z.string(),
      webPropertyId: z.string(),
      customDimensionId: z.string(),
    }),
    query: z.object({
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
      ignoreCustomDataSourceLinks: z.stringbool().exactOptional(),
    }),
    json: CustomDimensionSchema,
    response: CustomDimensionSchema,
  })

export const getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetricsHandler =
  defineHandler({
    param: z.object({ accountId: z.string(), webPropertyId: z.string() }),
    query: z.object({
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
      'max-results': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      'start-index': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .exactOptional(),
    }),
    response: CustomMetricsSchema,
  })

export const postManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetricsHandler =
  defineHandler({
    param: z.object({ accountId: z.string(), webPropertyId: z.string() }),
    query: z.object({
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
    }),
    json: CustomMetricSchema,
    response: CustomMetricSchema,
  })

export const getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetricsCustomMetricIdHandler =
  defineHandler({
    param: z.object({
      accountId: z.string(),
      webPropertyId: z.string(),
      customMetricId: z.string(),
    }),
    query: z.object({
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
    }),
    response: CustomMetricSchema,
  })

export const putManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetricsCustomMetricIdHandler =
  defineHandler({
    param: z.object({
      accountId: z.string(),
      webPropertyId: z.string(),
      customMetricId: z.string(),
    }),
    query: z.object({
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
      ignoreCustomDataSourceLinks: z.stringbool().exactOptional(),
    }),
    json: CustomMetricSchema,
    response: CustomMetricSchema,
  })

export const patchManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetricsCustomMetricIdHandler =
  defineHandler({
    param: z.object({
      accountId: z.string(),
      webPropertyId: z.string(),
      customMetricId: z.string(),
    }),
    query: z.object({
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
      ignoreCustomDataSourceLinks: z.stringbool().exactOptional(),
    }),
    json: CustomMetricSchema,
    response: CustomMetricSchema,
  })

export const getManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksHandler =
  defineHandler({
    param: z.object({ accountId: z.string(), webPropertyId: z.string() }),
    query: z.object({
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
      'max-results': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      'start-index': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .exactOptional(),
    }),
    response: EntityAdWordsLinksSchema,
  })

export const postManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksHandler =
  defineHandler({
    param: z.object({ accountId: z.string(), webPropertyId: z.string() }),
    query: z.object({
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
    }),
    json: EntityAdWordsLinkSchema,
    response: EntityAdWordsLinkSchema,
  })

export const getManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksWebPropertyAdWordsLinkIdHandler =
  defineHandler({
    param: z.object({
      accountId: z.string(),
      webPropertyId: z.string(),
      webPropertyAdWordsLinkId: z.string(),
    }),
    query: z.object({
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
    }),
    response: EntityAdWordsLinkSchema,
  })

export const putManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksWebPropertyAdWordsLinkIdHandler =
  defineHandler({
    param: z.object({
      accountId: z.string(),
      webPropertyId: z.string(),
      webPropertyAdWordsLinkId: z.string(),
    }),
    query: z.object({
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
    }),
    json: EntityAdWordsLinkSchema,
    response: EntityAdWordsLinkSchema,
  })

export const deleteManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksWebPropertyAdWordsLinkIdHandler =
  defineHandler({
    param: z.object({
      accountId: z.string(),
      webPropertyId: z.string(),
      webPropertyAdWordsLinkId: z.string(),
    }),
    query: z.object({
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
    }),
  })

export const patchManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksWebPropertyAdWordsLinkIdHandler =
  defineHandler({
    param: z.object({
      accountId: z.string(),
      webPropertyId: z.string(),
      webPropertyAdWordsLinkId: z.string(),
    }),
    query: z.object({
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
    }),
    json: EntityAdWordsLinkSchema,
    response: EntityAdWordsLinkSchema,
  })

export const getManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityUserLinksHandler =
  defineHandler({
    param: z.object({ accountId: z.string(), webPropertyId: z.string() }),
    query: z.object({
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
      'max-results': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      'start-index': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .exactOptional(),
    }),
    response: EntityUserLinksSchema,
  })

export const postManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityUserLinksHandler =
  defineHandler({
    param: z.object({ accountId: z.string(), webPropertyId: z.string() }),
    query: z.object({
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
    }),
    json: EntityUserLinkSchema,
    response: EntityUserLinkSchema,
  })

export const putManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityUserLinksLinkIdHandler =
  defineHandler({
    param: z.object({ accountId: z.string(), webPropertyId: z.string(), linkId: z.string() }),
    query: z.object({
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
    }),
    json: EntityUserLinkSchema,
    response: EntityUserLinkSchema,
  })

export const deleteManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityUserLinksLinkIdHandler =
  defineHandler({
    param: z.object({ accountId: z.string(), webPropertyId: z.string(), linkId: z.string() }),
    query: z.object({
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
    }),
  })

export const getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesHandler =
  defineHandler({
    param: z.object({ accountId: z.string(), webPropertyId: z.string() }),
    query: z.object({
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
      'max-results': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      'start-index': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .exactOptional(),
    }),
    response: ProfilesSchema,
  })

export const postManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesHandler =
  defineHandler({
    param: z.object({ accountId: z.string(), webPropertyId: z.string() }),
    query: z.object({
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
    }),
    json: ProfileSchema,
    response: ProfileSchema,
  })

export const getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdHandler =
  defineHandler({
    param: z.object({ accountId: z.string(), webPropertyId: z.string(), profileId: z.string() }),
    query: z.object({
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
    }),
    response: ProfileSchema,
  })

export const putManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdHandler =
  defineHandler({
    param: z.object({ accountId: z.string(), webPropertyId: z.string(), profileId: z.string() }),
    query: z.object({
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
    }),
    json: ProfileSchema,
    response: ProfileSchema,
  })

export const deleteManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdHandler =
  defineHandler({
    param: z.object({ accountId: z.string(), webPropertyId: z.string(), profileId: z.string() }),
    query: z.object({
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
    }),
  })

export const patchManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdHandler =
  defineHandler({
    param: z.object({ accountId: z.string(), webPropertyId: z.string(), profileId: z.string() }),
    query: z.object({
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
    }),
    json: ProfileSchema,
    response: ProfileSchema,
  })

export const getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdEntityUserLinksHandler =
  defineHandler({
    param: z.object({ accountId: z.string(), webPropertyId: z.string(), profileId: z.string() }),
    query: z.object({
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
      'max-results': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      'start-index': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .exactOptional(),
    }),
    response: EntityUserLinksSchema,
  })

export const postManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdEntityUserLinksHandler =
  defineHandler({
    param: z.object({ accountId: z.string(), webPropertyId: z.string(), profileId: z.string() }),
    query: z.object({
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
    }),
    json: EntityUserLinkSchema,
    response: EntityUserLinkSchema,
  })

export const putManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdEntityUserLinksLinkIdHandler =
  defineHandler({
    param: z.object({
      accountId: z.string(),
      webPropertyId: z.string(),
      profileId: z.string(),
      linkId: z.string(),
    }),
    query: z.object({
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
    }),
    json: EntityUserLinkSchema,
    response: EntityUserLinkSchema,
  })

export const deleteManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdEntityUserLinksLinkIdHandler =
  defineHandler({
    param: z.object({
      accountId: z.string(),
      webPropertyId: z.string(),
      profileId: z.string(),
      linkId: z.string(),
    }),
    query: z.object({
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
    }),
  })

export const getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsHandler =
  defineHandler({
    param: z.object({ accountId: z.string(), webPropertyId: z.string(), profileId: z.string() }),
    query: z.object({
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
      'max-results': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      'start-index': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .exactOptional(),
    }),
    response: ExperimentsSchema,
  })

export const postManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsHandler =
  defineHandler({
    param: z.object({ accountId: z.string(), webPropertyId: z.string(), profileId: z.string() }),
    query: z.object({
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
    }),
    json: ExperimentSchema,
    response: ExperimentSchema,
  })

export const getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsExperimentIdHandler =
  defineHandler({
    param: z.object({
      accountId: z.string(),
      webPropertyId: z.string(),
      profileId: z.string(),
      experimentId: z.string(),
    }),
    query: z.object({
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
    }),
    response: ExperimentSchema,
  })

export const putManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsExperimentIdHandler =
  defineHandler({
    param: z.object({
      accountId: z.string(),
      webPropertyId: z.string(),
      profileId: z.string(),
      experimentId: z.string(),
    }),
    query: z.object({
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
    }),
    json: ExperimentSchema,
    response: ExperimentSchema,
  })

export const deleteManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsExperimentIdHandler =
  defineHandler({
    param: z.object({
      accountId: z.string(),
      webPropertyId: z.string(),
      profileId: z.string(),
      experimentId: z.string(),
    }),
    query: z.object({
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
    }),
  })

export const patchManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsExperimentIdHandler =
  defineHandler({
    param: z.object({
      accountId: z.string(),
      webPropertyId: z.string(),
      profileId: z.string(),
      experimentId: z.string(),
    }),
    query: z.object({
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
    }),
    json: ExperimentSchema,
    response: ExperimentSchema,
  })

export const getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoalsHandler =
  defineHandler({
    param: z.object({ accountId: z.string(), webPropertyId: z.string(), profileId: z.string() }),
    query: z.object({
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
      'max-results': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      'start-index': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .exactOptional(),
    }),
    response: GoalsSchema,
  })

export const postManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoalsHandler =
  defineHandler({
    param: z.object({ accountId: z.string(), webPropertyId: z.string(), profileId: z.string() }),
    query: z.object({
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
    }),
    json: GoalSchema,
    response: GoalSchema,
  })

export const getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoalsGoalIdHandler =
  defineHandler({
    param: z.object({
      accountId: z.string(),
      webPropertyId: z.string(),
      profileId: z.string(),
      goalId: z.string(),
    }),
    query: z.object({
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
    }),
    response: GoalSchema,
  })

export const putManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoalsGoalIdHandler =
  defineHandler({
    param: z.object({
      accountId: z.string(),
      webPropertyId: z.string(),
      profileId: z.string(),
      goalId: z.string(),
    }),
    query: z.object({
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
    }),
    json: GoalSchema,
    response: GoalSchema,
  })

export const patchManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoalsGoalIdHandler =
  defineHandler({
    param: z.object({
      accountId: z.string(),
      webPropertyId: z.string(),
      profileId: z.string(),
      goalId: z.string(),
    }),
    query: z.object({
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
    }),
    json: GoalSchema,
    response: GoalSchema,
  })

export const getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksHandler =
  defineHandler({
    param: z.object({ accountId: z.string(), webPropertyId: z.string(), profileId: z.string() }),
    query: z.object({
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
      'max-results': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      'start-index': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .exactOptional(),
    }),
    response: ProfileFilterLinksSchema,
  })

export const postManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksHandler =
  defineHandler({
    param: z.object({ accountId: z.string(), webPropertyId: z.string(), profileId: z.string() }),
    query: z.object({
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
    }),
    json: ProfileFilterLinkSchema,
    response: ProfileFilterLinkSchema,
  })

export const getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksLinkIdHandler =
  defineHandler({
    param: z.object({
      accountId: z.string(),
      webPropertyId: z.string(),
      profileId: z.string(),
      linkId: z.string(),
    }),
    query: z.object({
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
    }),
    response: ProfileFilterLinkSchema,
  })

export const putManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksLinkIdHandler =
  defineHandler({
    param: z.object({
      accountId: z.string(),
      webPropertyId: z.string(),
      profileId: z.string(),
      linkId: z.string(),
    }),
    query: z.object({
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
    }),
    json: ProfileFilterLinkSchema,
    response: ProfileFilterLinkSchema,
  })

export const deleteManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksLinkIdHandler =
  defineHandler({
    param: z.object({
      accountId: z.string(),
      webPropertyId: z.string(),
      profileId: z.string(),
      linkId: z.string(),
    }),
    query: z.object({
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
    }),
  })

export const patchManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksLinkIdHandler =
  defineHandler({
    param: z.object({
      accountId: z.string(),
      webPropertyId: z.string(),
      profileId: z.string(),
      linkId: z.string(),
    }),
    query: z.object({
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
    }),
    json: ProfileFilterLinkSchema,
    response: ProfileFilterLinkSchema,
  })

export const getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdUnsampledReportsHandler =
  defineHandler({
    param: z.object({ accountId: z.string(), webPropertyId: z.string(), profileId: z.string() }),
    query: z.object({
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
      'max-results': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      'start-index': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .exactOptional(),
    }),
    response: UnsampledReportsSchema,
  })

export const postManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdUnsampledReportsHandler =
  defineHandler({
    param: z.object({ accountId: z.string(), webPropertyId: z.string(), profileId: z.string() }),
    query: z.object({
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
    }),
    json: UnsampledReportSchema,
    response: UnsampledReportSchema,
  })

export const getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdUnsampledReportsUnsampledReportIdHandler =
  defineHandler({
    param: z.object({
      accountId: z.string(),
      webPropertyId: z.string(),
      profileId: z.string(),
      unsampledReportId: z.string(),
    }),
    query: z.object({
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
    }),
    response: UnsampledReportSchema,
  })

export const deleteManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdUnsampledReportsUnsampledReportIdHandler =
  defineHandler({
    param: z.object({
      accountId: z.string(),
      webPropertyId: z.string(),
      profileId: z.string(),
      unsampledReportId: z.string(),
    }),
    query: z.object({
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
    }),
  })

export const getManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesHandler =
  defineHandler({
    param: z.object({ accountId: z.string(), webPropertyId: z.string() }),
    query: z.object({
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
      'max-results': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      'start-index': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .exactOptional(),
      type: z.string().exactOptional(),
    }),
    response: RemarketingAudiencesSchema,
  })

export const postManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesHandler =
  defineHandler({
    param: z.object({ accountId: z.string(), webPropertyId: z.string() }),
    query: z.object({
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
    }),
    json: RemarketingAudienceSchema,
    response: RemarketingAudienceSchema,
  })

export const getManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesRemarketingAudienceIdHandler =
  defineHandler({
    param: z.object({
      accountId: z.string(),
      webPropertyId: z.string(),
      remarketingAudienceId: z.string(),
    }),
    query: z.object({
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
    }),
    response: RemarketingAudienceSchema,
  })

export const putManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesRemarketingAudienceIdHandler =
  defineHandler({
    param: z.object({
      accountId: z.string(),
      webPropertyId: z.string(),
      remarketingAudienceId: z.string(),
    }),
    query: z.object({
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
    }),
    json: RemarketingAudienceSchema,
    response: RemarketingAudienceSchema,
  })

export const deleteManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesRemarketingAudienceIdHandler =
  defineHandler({
    param: z.object({
      accountId: z.string(),
      webPropertyId: z.string(),
      remarketingAudienceId: z.string(),
    }),
    query: z.object({
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
    }),
  })

export const patchManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesRemarketingAudienceIdHandler =
  defineHandler({
    param: z.object({
      accountId: z.string(),
      webPropertyId: z.string(),
      remarketingAudienceId: z.string(),
    }),
    query: z.object({
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
    }),
    json: RemarketingAudienceSchema,
    response: RemarketingAudienceSchema,
  })

export const postManagementClientIdHashClientIdHandler = defineHandler({
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
  }),
  json: HashClientIdRequestSchema,
  response: HashClientIdResponseSchema,
})

export const getManagementSegmentsHandler = defineHandler({
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
    'max-results': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'start-index': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .exactOptional(),
  }),
  response: SegmentsSchema,
})

export const getMetadataReportTypeColumnsHandler = defineHandler({
  param: z.object({ reportType: z.string() }),
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
  }),
  response: ColumnsSchema,
})

export const postProvisioningCreateAccountTicketHandler = defineHandler({
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
  }),
  json: AccountTicketSchema,
  response: AccountTicketSchema,
})

export const postProvisioningCreateAccountTreeHandler = defineHandler({
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
  }),
  json: AccountTreeRequestSchema,
  response: AccountTreeResponseSchema,
})

export const postUserDeletionUserDeletionRequestsUpsertHandler = defineHandler({
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
  }),
  json: UserDeletionRequestSchema,
  response: UserDeletionRequestSchema,
})
