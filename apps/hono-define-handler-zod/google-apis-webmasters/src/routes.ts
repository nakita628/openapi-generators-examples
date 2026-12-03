import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ApiDataRowSchema = z.object({
  clicks: z.number().exactOptional(),
  ctr: z.number().exactOptional(),
  impressions: z.number().exactOptional(),
  keys: z.array(z.string()).exactOptional(),
  position: z.number().exactOptional(),
})

export type ApiDataRow = z.infer<typeof ApiDataRowSchema>

export const ApiDimensionFilterSchema = z.object({
  dimension: z.string().exactOptional(),
  expression: z.string().exactOptional(),
  operator: z.string().exactOptional(),
})

export type ApiDimensionFilter = z.infer<typeof ApiDimensionFilterSchema>

export const ApiDimensionFilterGroupSchema = z.object({
  filters: z.array(ApiDimensionFilterSchema).exactOptional(),
  groupType: z.string().exactOptional(),
})

export type ApiDimensionFilterGroup = z.infer<typeof ApiDimensionFilterGroupSchema>

export const SearchAnalyticsQueryRequestSchema = z.object({
  aggregationType: z
    .string()
    .meta({
      description:
        '[Optional; Default is "auto"] How data is aggregated. If aggregated by property, all data for the same property is aggregated; if aggregated by page, all data is aggregated by canonical URI. If you filter or group by page, choose AUTO; otherwise you can aggregate either by property or by page, depending on how you want your data calculated; see  the help documentation to learn how data is calculated differently by site versus by page.\n\nNote: If you group or filter by page, you cannot aggregate by property.\n\nIf you specify any value other than AUTO, the aggregation type in the result will match the requested type, or if you request an invalid type, you will get an error. The API will never change your aggregation type if the requested type is invalid.',
    })
    .exactOptional(),
  dataState: z
    .string()
    .meta({
      description:
        '[Optional] If "all" (case-insensitive), data will include fresh data. If "final" (case-insensitive) or if this parameter is omitted, the returned data will include only finalized data.',
    })
    .exactOptional(),
  dimensionFilterGroups: z
    .array(ApiDimensionFilterGroupSchema)
    .meta({
      description:
        '[Optional] Zero or more filters to apply to the dimension grouping values; for example, \'query contains "buy"\' to see only data where the query string contains the substring "buy" (not case-sensitive). You can filter by a dimension without grouping by it.',
    })
    .exactOptional(),
  dimensions: z
    .array(z.string())
    .meta({
      description:
        '[Optional] Zero or more dimensions to group results by. Dimensions are the group-by values in the Search Analytics page. Dimensions are combined to create a unique row key for each row. Results are grouped in the order that you supply these dimensions.',
    })
    .exactOptional(),
  endDate: z
    .string()
    .meta({
      description:
        '[Required] End date of the requested date range, in YYYY-MM-DD format, in PST (UTC - 8:00). Must be greater than or equal to the start date. This value is included in the range.',
    })
    .exactOptional(),
  rowLimit: z
    .int32()
    .meta({
      description:
        '[Optional; Default is 1000] The maximum number of rows to return. Must be a number from 1 to 5,000 (inclusive).',
    })
    .exactOptional(),
  searchType: z
    .string()
    .meta({ description: '[Optional; Default is "web"] The search type to filter for.' })
    .exactOptional(),
  startDate: z
    .string()
    .meta({
      description:
        '[Required] Start date of the requested date range, in YYYY-MM-DD format, in PST time (UTC - 8:00). Must be less than or equal to the end date. This value is included in the range.',
    })
    .exactOptional(),
  startRow: z
    .int32()
    .meta({
      description:
        '[Optional; Default is 0] Zero-based index of the first row in the response. Must be a non-negative number.',
    })
    .exactOptional(),
})

export type SearchAnalyticsQueryRequest = z.infer<typeof SearchAnalyticsQueryRequestSchema>

export const SearchAnalyticsQueryResponseSchema = z
  .object({
    responseAggregationType: z
      .string()
      .meta({ description: 'How the results were aggregated.' })
      .exactOptional(),
    rows: z
      .array(ApiDataRowSchema)
      .meta({
        description: 'A list of rows grouped by the key values in the order given in the query.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A list of rows, one per result, grouped by key. Metrics in each row are aggregated for all data grouped by that key either by page or property, as specified by the aggregation type parameter.',
  })

export type SearchAnalyticsQueryResponse = z.infer<typeof SearchAnalyticsQueryResponseSchema>

export const WmxSitemapContentSchema = z
  .object({
    indexed: z
      .string()
      .meta({
        description: 'The number of URLs from the sitemap that were indexed (of the content type).',
      })
      .exactOptional(),
    submitted: z
      .string()
      .meta({ description: 'The number of URLs in the sitemap (of the content type).' })
      .exactOptional(),
    type: z
      .string()
      .meta({ description: 'The specific type of content in this sitemap. For example: web.' })
      .exactOptional(),
  })
  .meta({ description: 'Information about the various content types in the sitemap.' })

export type WmxSitemapContent = z.infer<typeof WmxSitemapContentSchema>

export const WmxSitemapSchema = z
  .object({
    contents: z
      .array(WmxSitemapContentSchema)
      .meta({ description: 'The various content types in the sitemap.' })
      .exactOptional(),
    errors: z
      .string()
      .meta({
        description:
          'Number of errors in the sitemap. These are issues with the sitemap itself that need to be fixed before it can be processed correctly.',
      })
      .exactOptional(),
    isPending: z
      .boolean()
      .meta({ description: 'If true, the sitemap has not been processed.' })
      .exactOptional(),
    isSitemapsIndex: z
      .boolean()
      .meta({ description: 'If true, the sitemap is a collection of sitemaps.' })
      .exactOptional(),
    lastDownloaded: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Date & time in which this sitemap was last downloaded. Date format is in RFC 3339 format (yyyy-mm-dd).',
      })
      .exactOptional(),
    lastSubmitted: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Date & time in which this sitemap was submitted. Date format is in RFC 3339 format (yyyy-mm-dd).',
      })
      .exactOptional(),
    path: z.string().meta({ description: 'The url of the sitemap.' }).exactOptional(),
    type: z
      .string()
      .meta({ description: 'The type of the sitemap. For example: rssFeed.' })
      .exactOptional(),
    warnings: z
      .string()
      .meta({
        description:
          'Number of warnings for the sitemap. These are generally non-critical issues with URLs in the sitemaps.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Contains detailed information about a specific URL submitted as a sitemap.',
  })

export type WmxSitemap = z.infer<typeof WmxSitemapSchema>

export const SitemapsListResponseSchema = z
  .object({
    sitemap: z
      .array(WmxSitemapSchema)
      .meta({
        description: 'Contains detailed information about a specific URL submitted as a sitemap.',
      })
      .exactOptional(),
  })
  .meta({ description: 'List of sitemaps.' })

export type SitemapsListResponse = z.infer<typeof SitemapsListResponseSchema>

export const WmxSiteSchema = z
  .object({
    permissionLevel: z
      .string()
      .meta({ description: "The user's permission level for the site." })
      .exactOptional(),
    siteUrl: z.string().meta({ description: 'The URL of the site.' }).exactOptional(),
  })
  .meta({
    description:
      'Contains permission level information about a Search Console site. For more information, see  Permissions in Search Console.',
  })

export type WmxSite = z.infer<typeof WmxSiteSchema>

export const SitesListResponseSchema = z
  .object({
    siteEntry: z
      .array(WmxSiteSchema)
      .meta({
        description:
          'Contains permission level information about a Search Console site. For more information, see Permissions in Search Console.',
      })
      .exactOptional(),
  })
  .meta({ description: 'List of sites with access level information.' })

export type SitesListResponse = z.infer<typeof SitesListResponseSchema>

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
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
  }),
  response: SitesListResponseSchema,
})

export const getSitesSiteUrlHandler = defineHandler({
  param: z.object({ siteUrl: z.string() }),
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
  }),
  response: WmxSiteSchema,
})

export const putSitesSiteUrlHandler = defineHandler({
  param: z.object({ siteUrl: z.string() }),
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

export const deleteSitesSiteUrlHandler = defineHandler({
  param: z.object({ siteUrl: z.string() }),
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

export const postSitesSiteUrlSearchAnalyticsQueryHandler = defineHandler({
  param: z.object({ siteUrl: z.string() }),
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
  }),
  json: SearchAnalyticsQueryRequestSchema,
  response: SearchAnalyticsQueryResponseSchema,
})

export const getSitesSiteUrlSitemapsHandler = defineHandler({
  param: z.object({ siteUrl: z.string() }),
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
    sitemapIndex: z.string().exactOptional(),
  }),
  response: SitemapsListResponseSchema,
})

export const getSitesSiteUrlSitemapsFeedpathHandler = defineHandler({
  param: z.object({ siteUrl: z.string(), feedpath: z.string() }),
  query: z.object({
    alt: z.literal('json').exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    userIp: z.string().exactOptional(),
  }),
  response: WmxSitemapSchema,
})

export const putSitesSiteUrlSitemapsFeedpathHandler = defineHandler({
  param: z.object({ siteUrl: z.string(), feedpath: z.string() }),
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

export const deleteSitesSiteUrlSitemapsFeedpathHandler = defineHandler({
  param: z.object({ siteUrl: z.string(), feedpath: z.string() }),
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
