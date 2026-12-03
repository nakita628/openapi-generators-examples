import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ApiDataRowSchema = v.partial(
  v.object({
    clicks: v.number(),
    ctr: v.number(),
    impressions: v.number(),
    keys: v.array(v.string()),
    position: v.number(),
  }),
)

export type ApiDataRow = v.InferOutput<typeof ApiDataRowSchema>

export const ApiDimensionFilterSchema = v.partial(
  v.object({ dimension: v.string(), expression: v.string(), operator: v.string() }),
)

export type ApiDimensionFilter = v.InferOutput<typeof ApiDimensionFilterSchema>

export const ApiDimensionFilterGroupSchema = v.partial(
  v.object({ filters: v.array(ApiDimensionFilterSchema), groupType: v.string() }),
)

export type ApiDimensionFilterGroup = v.InferOutput<typeof ApiDimensionFilterGroupSchema>

export const SearchAnalyticsQueryRequestSchema = v.partial(
  v.object({
    aggregationType: v.pipe(
      v.string(),
      v.description(
        '[Optional; Default is "auto"] How data is aggregated. If aggregated by property, all data for the same property is aggregated; if aggregated by page, all data is aggregated by canonical URI. If you filter or group by page, choose AUTO; otherwise you can aggregate either by property or by page, depending on how you want your data calculated; see  the help documentation to learn how data is calculated differently by site versus by page.\n\nNote: If you group or filter by page, you cannot aggregate by property.\n\nIf you specify any value other than AUTO, the aggregation type in the result will match the requested type, or if you request an invalid type, you will get an error. The API will never change your aggregation type if the requested type is invalid.',
      ),
    ),
    dataState: v.pipe(
      v.string(),
      v.description(
        '[Optional] If "all" (case-insensitive), data will include fresh data. If "final" (case-insensitive) or if this parameter is omitted, the returned data will include only finalized data.',
      ),
    ),
    dimensionFilterGroups: v.pipe(
      v.array(ApiDimensionFilterGroupSchema),
      v.description(
        '[Optional] Zero or more filters to apply to the dimension grouping values; for example, \'query contains "buy"\' to see only data where the query string contains the substring "buy" (not case-sensitive). You can filter by a dimension without grouping by it.',
      ),
    ),
    dimensions: v.pipe(
      v.array(v.string()),
      v.description(
        '[Optional] Zero or more dimensions to group results by. Dimensions are the group-by values in the Search Analytics page. Dimensions are combined to create a unique row key for each row. Results are grouped in the order that you supply these dimensions.',
      ),
    ),
    endDate: v.pipe(
      v.string(),
      v.description(
        '[Required] End date of the requested date range, in YYYY-MM-DD format, in PST (UTC - 8:00). Must be greater than or equal to the start date. This value is included in the range.',
      ),
    ),
    rowLimit: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        '[Optional; Default is 1000] The maximum number of rows to return. Must be a number from 1 to 5,000 (inclusive).',
      ),
    ),
    searchType: v.pipe(
      v.string(),
      v.description('[Optional; Default is "web"] The search type to filter for.'),
    ),
    startDate: v.pipe(
      v.string(),
      v.description(
        '[Required] Start date of the requested date range, in YYYY-MM-DD format, in PST time (UTC - 8:00). Must be less than or equal to the end date. This value is included in the range.',
      ),
    ),
    startRow: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        '[Optional; Default is 0] Zero-based index of the first row in the response. Must be a non-negative number.',
      ),
    ),
  }),
)

export type SearchAnalyticsQueryRequest = v.InferOutput<typeof SearchAnalyticsQueryRequestSchema>

export const SearchAnalyticsQueryResponseSchema = v.pipe(
  v.partial(
    v.object({
      responseAggregationType: v.pipe(
        v.string(),
        v.description('How the results were aggregated.'),
      ),
      rows: v.pipe(
        v.array(ApiDataRowSchema),
        v.description('A list of rows grouped by the key values in the order given in the query.'),
      ),
    }),
  ),
  v.description(
    'A list of rows, one per result, grouped by key. Metrics in each row are aggregated for all data grouped by that key either by page or property, as specified by the aggregation type parameter.',
  ),
)

export type SearchAnalyticsQueryResponse = v.InferOutput<typeof SearchAnalyticsQueryResponseSchema>

export const WmxSitemapContentSchema = v.pipe(
  v.partial(
    v.object({
      indexed: v.pipe(
        v.string(),
        v.description(
          'The number of URLs from the sitemap that were indexed (of the content type).',
        ),
      ),
      submitted: v.pipe(
        v.string(),
        v.description('The number of URLs in the sitemap (of the content type).'),
      ),
      type: v.pipe(
        v.string(),
        v.description('The specific type of content in this sitemap. For example: web.'),
      ),
    }),
  ),
  v.description('Information about the various content types in the sitemap.'),
)

export type WmxSitemapContent = v.InferOutput<typeof WmxSitemapContentSchema>

export const WmxSitemapSchema = v.pipe(
  v.partial(
    v.object({
      contents: v.pipe(
        v.array(WmxSitemapContentSchema),
        v.description('The various content types in the sitemap.'),
      ),
      errors: v.pipe(
        v.string(),
        v.description(
          'Number of errors in the sitemap. These are issues with the sitemap itself that need to be fixed before it can be processed correctly.',
        ),
      ),
      isPending: v.pipe(v.boolean(), v.description('If true, the sitemap has not been processed.')),
      isSitemapsIndex: v.pipe(
        v.boolean(),
        v.description('If true, the sitemap is a collection of sitemaps.'),
      ),
      lastDownloaded: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Date & time in which this sitemap was last downloaded. Date format is in RFC 3339 format (yyyy-mm-dd).',
        ),
      ),
      lastSubmitted: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Date & time in which this sitemap was submitted. Date format is in RFC 3339 format (yyyy-mm-dd).',
        ),
      ),
      path: v.pipe(v.string(), v.description('The url of the sitemap.')),
      type: v.pipe(v.string(), v.description('The type of the sitemap. For example: rssFeed.')),
      warnings: v.pipe(
        v.string(),
        v.description(
          'Number of warnings for the sitemap. These are generally non-critical issues with URLs in the sitemaps.',
        ),
      ),
    }),
  ),
  v.description('Contains detailed information about a specific URL submitted as a sitemap.'),
)

export type WmxSitemap = v.InferOutput<typeof WmxSitemapSchema>

export const SitemapsListResponseSchema = v.pipe(
  v.partial(
    v.object({
      sitemap: v.pipe(
        v.array(WmxSitemapSchema),
        v.description('Contains detailed information about a specific URL submitted as a sitemap.'),
      ),
    }),
  ),
  v.description('List of sitemaps.'),
)

export type SitemapsListResponse = v.InferOutput<typeof SitemapsListResponseSchema>

export const WmxSiteSchema = v.pipe(
  v.partial(
    v.object({
      permissionLevel: v.pipe(
        v.string(),
        v.description("The user's permission level for the site."),
      ),
      siteUrl: v.pipe(v.string(), v.description('The URL of the site.')),
    }),
  ),
  v.description(
    'Contains permission level information about a Search Console site. For more information, see  Permissions in Search Console.',
  ),
)

export type WmxSite = v.InferOutput<typeof WmxSiteSchema>

export const SitesListResponseSchema = v.pipe(
  v.partial(
    v.object({
      siteEntry: v.pipe(
        v.array(WmxSiteSchema),
        v.description(
          'Contains permission level information about a Search Console site. For more information, see Permissions in Search Console.',
        ),
      ),
    }),
  ),
  v.description('List of sites with access level information.'),
)

export type SitesListResponse = v.InferOutput<typeof SitesListResponseSchema>

export const AltParamsSchema = v.literal('json')
export const FieldsParamsSchema = v.string()
export const KeyParamsSchema = v.string()
export const OauthTokenParamsSchema = v.string()
export const PrettyPrintParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const QuotaUserParamsSchema = v.string()
export const UserIpParamsSchema = v.string()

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
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      userIp: v.string(),
    }),
  ),
  response: SitesListResponseSchema,
})

export const getSitesSiteUrlHandler = defineHandler({
  param: v.object({ siteUrl: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      userIp: v.string(),
    }),
  ),
  response: WmxSiteSchema,
})

export const putSitesSiteUrlHandler = defineHandler({
  param: v.object({ siteUrl: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      userIp: v.string(),
    }),
  ),
})

export const deleteSitesSiteUrlHandler = defineHandler({
  param: v.object({ siteUrl: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      userIp: v.string(),
    }),
  ),
})

export const postSitesSiteUrlSearchAnalyticsQueryHandler = defineHandler({
  param: v.object({ siteUrl: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      userIp: v.string(),
    }),
  ),
  json: SearchAnalyticsQueryRequestSchema,
  response: SearchAnalyticsQueryResponseSchema,
})

export const getSitesSiteUrlSitemapsHandler = defineHandler({
  param: v.object({ siteUrl: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      userIp: v.string(),
      sitemapIndex: v.string(),
    }),
  ),
  response: SitemapsListResponseSchema,
})

export const getSitesSiteUrlSitemapsFeedpathHandler = defineHandler({
  param: v.object({ siteUrl: v.string(), feedpath: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      userIp: v.string(),
    }),
  ),
  response: WmxSitemapSchema,
})

export const putSitesSiteUrlSitemapsFeedpathHandler = defineHandler({
  param: v.object({ siteUrl: v.string(), feedpath: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      userIp: v.string(),
    }),
  ),
})

export const deleteSitesSiteUrlSitemapsFeedpathHandler = defineHandler({
  param: v.object({ siteUrl: v.string(), feedpath: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      userIp: v.string(),
    }),
  ),
})
