import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ApiDataRowSchema = type({
  'clicks?': 'number',
  'ctr?': 'number',
  'impressions?': 'number',
  'keys?': 'string[]',
  'position?': 'number',
})

export type ApiDataRow = typeof ApiDataRowSchema.infer

export const ApiDimensionFilterSchema = type({
  'dimension?': 'string',
  'expression?': 'string',
  'operator?': 'string',
})

export type ApiDimensionFilter = typeof ApiDimensionFilterSchema.infer

export const ApiDimensionFilterGroupSchema = type({
  'filters?': type(ApiDimensionFilterSchema).array(),
  'groupType?': 'string',
})

export type ApiDimensionFilterGroup = typeof ApiDimensionFilterGroupSchema.infer

export const SearchAnalyticsQueryRequestSchema = type({
  'aggregationType?': type('string').describe(
    '[Optional; Default is "auto"] How data is aggregated. If aggregated by property, all data for the same property is aggregated; if aggregated by page, all data is aggregated by canonical URI. If you filter or group by page, choose AUTO; otherwise you can aggregate either by property or by page, depending on how you want your data calculated; see  the help documentation to learn how data is calculated differently by site versus by page.\n\nNote: If you group or filter by page, you cannot aggregate by property.\n\nIf you specify any value other than AUTO, the aggregation type in the result will match the requested type, or if you request an invalid type, you will get an error. The API will never change your aggregation type if the requested type is invalid.',
  ),
  'dataState?': type('string').describe(
    '[Optional] If "all" (case-insensitive), data will include fresh data. If "final" (case-insensitive) or if this parameter is omitted, the returned data will include only finalized data.',
  ),
  'dimensionFilterGroups?': type(ApiDimensionFilterGroupSchema)
    .array()
    .describe(
      '[Optional] Zero or more filters to apply to the dimension grouping values; for example, \'query contains "buy"\' to see only data where the query string contains the substring "buy" (not case-sensitive). You can filter by a dimension without grouping by it.',
    ),
  'dimensions?': type('string[]').describe(
    '[Optional] Zero or more dimensions to group results by. Dimensions are the group-by values in the Search Analytics page. Dimensions are combined to create a unique row key for each row. Results are grouped in the order that you supply these dimensions.',
  ),
  'endDate?': type('string').describe(
    '[Required] End date of the requested date range, in YYYY-MM-DD format, in PST (UTC - 8:00). Must be greater than or equal to the start date. This value is included in the range.',
  ),
  'rowLimit?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    '[Optional; Default is 1000] The maximum number of rows to return. Must be a number from 1 to 5,000 (inclusive).',
  ),
  'searchType?': type('string').describe(
    '[Optional; Default is "web"] The search type to filter for.',
  ),
  'startDate?': type('string').describe(
    '[Required] Start date of the requested date range, in YYYY-MM-DD format, in PST time (UTC - 8:00). Must be less than or equal to the end date. This value is included in the range.',
  ),
  'startRow?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    '[Optional; Default is 0] Zero-based index of the first row in the response. Must be a non-negative number.',
  ),
})

export type SearchAnalyticsQueryRequest = typeof SearchAnalyticsQueryRequestSchema.infer

export const SearchAnalyticsQueryResponseSchema = type({
  'responseAggregationType?': type('string').describe('How the results were aggregated.'),
  'rows?': type(ApiDataRowSchema)
    .array()
    .describe('A list of rows grouped by the key values in the order given in the query.'),
}).describe(
  'A list of rows, one per result, grouped by key. Metrics in each row are aggregated for all data grouped by that key either by page or property, as specified by the aggregation type parameter.',
)

export type SearchAnalyticsQueryResponse = typeof SearchAnalyticsQueryResponseSchema.infer

export const WmxSitemapContentSchema = type({
  'indexed?': type('string').describe(
    'The number of URLs from the sitemap that were indexed (of the content type).',
  ),
  'submitted?': type('string').describe('The number of URLs in the sitemap (of the content type).'),
  'type?': type('string').describe(
    'The specific type of content in this sitemap. For example: web.',
  ),
}).describe('Information about the various content types in the sitemap.')

export type WmxSitemapContent = typeof WmxSitemapContentSchema.infer

export const WmxSitemapSchema = type({
  'contents?': type(WmxSitemapContentSchema)
    .array()
    .describe('The various content types in the sitemap.'),
  'errors?': type('string').describe(
    'Number of errors in the sitemap. These are issues with the sitemap itself that need to be fixed before it can be processed correctly.',
  ),
  'isPending?': type('boolean').describe('If true, the sitemap has not been processed.'),
  'isSitemapsIndex?': type('boolean').describe('If true, the sitemap is a collection of sitemaps.'),
  'lastDownloaded?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Date & time in which this sitemap was last downloaded. Date format is in RFC 3339 format (yyyy-mm-dd).',
  ),
  'lastSubmitted?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Date & time in which this sitemap was submitted. Date format is in RFC 3339 format (yyyy-mm-dd).',
  ),
  'path?': type('string').describe('The url of the sitemap.'),
  'type?': type('string').describe('The type of the sitemap. For example: rssFeed.'),
  'warnings?': type('string').describe(
    'Number of warnings for the sitemap. These are generally non-critical issues with URLs in the sitemaps.',
  ),
}).describe('Contains detailed information about a specific URL submitted as a sitemap.')

export type WmxSitemap = typeof WmxSitemapSchema.infer

export const SitemapsListResponseSchema = type({
  'sitemap?': type(WmxSitemapSchema)
    .array()
    .describe('Contains detailed information about a specific URL submitted as a sitemap.'),
}).describe('List of sitemaps.')

export type SitemapsListResponse = typeof SitemapsListResponseSchema.infer

export const WmxSiteSchema = type({
  'permissionLevel?': type('string').describe("The user's permission level for the site."),
  'siteUrl?': type('string').describe('The URL of the site.'),
}).describe(
  'Contains permission level information about a Search Console site. For more information, see  Permissions in Search Console.',
)

export type WmxSite = typeof WmxSiteSchema.infer

export const SitesListResponseSchema = type({
  'siteEntry?': type(WmxSiteSchema)
    .array()
    .describe(
      'Contains permission level information about a Search Console site. For more information, see Permissions in Search Console.',
    ),
}).describe('List of sites with access level information.')

export type SitesListResponse = typeof SitesListResponseSchema.infer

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
        'https://www.googleapis.com/auth/webmasters':
          'View and manage Search Console data for your verified sites',
        'https://www.googleapis.com/auth/webmasters.readonly':
          'View Search Console data for your verified sites',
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
        'https://www.googleapis.com/auth/webmasters':
          'View and manage Search Console data for your verified sites',
        'https://www.googleapis.com/auth/webmasters.readonly':
          'View Search Console data for your verified sites',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const getSitesHandler = defineHandler({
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
  response: { '~standard': SitesListResponseSchema['~standard'] },
})

export const getSitesSiteUrlHandler = defineHandler({
  param: { '~standard': type({ siteUrl: 'string' })['~standard'] },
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
  response: { '~standard': WmxSiteSchema['~standard'] },
})

export const putSitesSiteUrlHandler = defineHandler({
  param: { '~standard': type({ siteUrl: 'string' })['~standard'] },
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

export const deleteSitesSiteUrlHandler = defineHandler({
  param: { '~standard': type({ siteUrl: 'string' })['~standard'] },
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

export const postSitesSiteUrlSearchAnalyticsQueryHandler = defineHandler({
  param: { '~standard': type({ siteUrl: 'string' })['~standard'] },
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
  json: { '~standard': SearchAnalyticsQueryRequestSchema['~standard'] },
  response: { '~standard': SearchAnalyticsQueryResponseSchema['~standard'] },
})

export const getSitesSiteUrlSitemapsHandler = defineHandler({
  param: { '~standard': type({ siteUrl: 'string' })['~standard'] },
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
      'sitemapIndex?': 'string',
    })['~standard'],
  },
  response: { '~standard': SitemapsListResponseSchema['~standard'] },
})

export const getSitesSiteUrlSitemapsFeedpathHandler = defineHandler({
  param: { '~standard': type({ siteUrl: 'string', feedpath: 'string' })['~standard'] },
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
  response: { '~standard': WmxSitemapSchema['~standard'] },
})

export const putSitesSiteUrlSitemapsFeedpathHandler = defineHandler({
  param: { '~standard': type({ siteUrl: 'string', feedpath: 'string' })['~standard'] },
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

export const deleteSitesSiteUrlSitemapsFeedpathHandler = defineHandler({
  param: { '~standard': type({ siteUrl: 'string', feedpath: 'string' })['~standard'] },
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
