import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const ApiDataRowSchema = Schema.Struct({
  clicks: Schema.optionalKey(Schema.Number),
  ctr: Schema.optionalKey(Schema.Number),
  impressions: Schema.optionalKey(Schema.Number),
  keys: Schema.optionalKey(Schema.Array(Schema.String)),
  position: Schema.optionalKey(Schema.Number),
})

export type ApiDataRow = Schema.Schema.Type<typeof ApiDataRowSchema>

export const ApiDimensionFilterSchema = Schema.Struct({
  dimension: Schema.optionalKey(Schema.String),
  expression: Schema.optionalKey(Schema.String),
  operator: Schema.optionalKey(Schema.String),
})

export type ApiDimensionFilter = Schema.Schema.Type<typeof ApiDimensionFilterSchema>

export const ApiDimensionFilterGroupSchema = Schema.Struct({
  filters: Schema.optionalKey(Schema.Array(ApiDimensionFilterSchema)),
  groupType: Schema.optionalKey(Schema.String),
})

export type ApiDimensionFilterGroup = Schema.Schema.Type<typeof ApiDimensionFilterGroupSchema>

export const SearchAnalyticsQueryRequestSchema = Schema.Struct({
  aggregationType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '[Optional; Default is "auto"] How data is aggregated. If aggregated by property, all data for the same property is aggregated; if aggregated by page, all data is aggregated by canonical URI. If you filter or group by page, choose AUTO; otherwise you can aggregate either by property or by page, depending on how you want your data calculated; see  the help documentation to learn how data is calculated differently by site versus by page.\n\nNote: If you group or filter by page, you cannot aggregate by property.\n\nIf you specify any value other than AUTO, the aggregation type in the result will match the requested type, or if you request an invalid type, you will get an error. The API will never change your aggregation type if the requested type is invalid.',
    }),
  ),
  dataState: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '[Optional] If "all" (case-insensitive), data will include fresh data. If "final" (case-insensitive) or if this parameter is omitted, the returned data will include only finalized data.',
    }),
  ),
  dimensionFilterGroups: Schema.optionalKey(
    Schema.Array(ApiDimensionFilterGroupSchema).annotate({
      description:
        '[Optional] Zero or more filters to apply to the dimension grouping values; for example, \'query contains "buy"\' to see only data where the query string contains the substring "buy" (not case-sensitive). You can filter by a dimension without grouping by it.',
    }),
  ),
  dimensions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        '[Optional] Zero or more dimensions to group results by. Dimensions are the group-by values in the Search Analytics page. Dimensions are combined to create a unique row key for each row. Results are grouped in the order that you supply these dimensions.',
    }),
  ),
  endDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '[Required] End date of the requested date range, in YYYY-MM-DD format, in PST (UTC - 8:00). Must be greater than or equal to the start date. This value is included in the range.',
    }),
  ),
  rowLimit: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        '[Optional; Default is 1000] The maximum number of rows to return. Must be a number from 1 to 5,000 (inclusive).',
    }),
  ),
  searchType: Schema.optionalKey(
    Schema.String.annotate({
      description: '[Optional; Default is "web"] The search type to filter for.',
    }),
  ),
  startDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '[Required] Start date of the requested date range, in YYYY-MM-DD format, in PST time (UTC - 8:00). Must be less than or equal to the end date. This value is included in the range.',
    }),
  ),
  startRow: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        '[Optional; Default is 0] Zero-based index of the first row in the response. Must be a non-negative number.',
    }),
  ),
})

export type SearchAnalyticsQueryRequest = Schema.Schema.Type<
  typeof SearchAnalyticsQueryRequestSchema
>

export const SearchAnalyticsQueryResponseSchema = Schema.Struct({
  responseAggregationType: Schema.optionalKey(
    Schema.String.annotate({ description: 'How the results were aggregated.' }),
  ),
  rows: Schema.optionalKey(
    Schema.Array(ApiDataRowSchema).annotate({
      description: 'A list of rows grouped by the key values in the order given in the query.',
    }),
  ),
}).annotate({
  description:
    'A list of rows, one per result, grouped by key. Metrics in each row are aggregated for all data grouped by that key either by page or property, as specified by the aggregation type parameter.',
})

export type SearchAnalyticsQueryResponse = Schema.Schema.Type<
  typeof SearchAnalyticsQueryResponseSchema
>

export const WmxSitemapContentSchema = Schema.Struct({
  indexed: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The number of URLs from the sitemap that were indexed (of the content type).',
    }),
  ),
  submitted: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The number of URLs in the sitemap (of the content type).',
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The specific type of content in this sitemap. For example: web.',
    }),
  ),
}).annotate({ description: 'Information about the various content types in the sitemap.' })

export type WmxSitemapContent = Schema.Schema.Type<typeof WmxSitemapContentSchema>

export const WmxSitemapSchema = Schema.Struct({
  contents: Schema.optionalKey(
    Schema.Array(WmxSitemapContentSchema).annotate({
      description: 'The various content types in the sitemap.',
    }),
  ),
  errors: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Number of errors in the sitemap. These are issues with the sitemap itself that need to be fixed before it can be processed correctly.',
    }),
  ),
  isPending: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'If true, the sitemap has not been processed.' }),
  ),
  isSitemapsIndex: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'If true, the sitemap is a collection of sitemaps.' }),
  ),
  lastDownloaded: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Date & time in which this sitemap was last downloaded. Date format is in RFC 3339 format (yyyy-mm-dd).',
    }),
  ),
  lastSubmitted: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Date & time in which this sitemap was submitted. Date format is in RFC 3339 format (yyyy-mm-dd).',
    }),
  ),
  path: Schema.optionalKey(Schema.String.annotate({ description: 'The url of the sitemap.' })),
  type: Schema.optionalKey(
    Schema.String.annotate({ description: 'The type of the sitemap. For example: rssFeed.' }),
  ),
  warnings: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Number of warnings for the sitemap. These are generally non-critical issues with URLs in the sitemaps.',
    }),
  ),
}).annotate({
  description: 'Contains detailed information about a specific URL submitted as a sitemap.',
})

export type WmxSitemap = Schema.Schema.Type<typeof WmxSitemapSchema>

export const SitemapsListResponseSchema = Schema.Struct({
  sitemap: Schema.optionalKey(
    Schema.Array(WmxSitemapSchema).annotate({
      description: 'Contains detailed information about a specific URL submitted as a sitemap.',
    }),
  ),
}).annotate({ description: 'List of sitemaps.' })

export type SitemapsListResponse = Schema.Schema.Type<typeof SitemapsListResponseSchema>

export const WmxSiteSchema = Schema.Struct({
  permissionLevel: Schema.optionalKey(
    Schema.String.annotate({ description: "The user's permission level for the site." }),
  ),
  siteUrl: Schema.optionalKey(Schema.String.annotate({ description: 'The URL of the site.' })),
}).annotate({
  description:
    'Contains permission level information about a Search Console site. For more information, see  Permissions in Search Console.',
})

export type WmxSite = Schema.Schema.Type<typeof WmxSiteSchema>

export const SitesListResponseSchema = Schema.Struct({
  siteEntry: Schema.optionalKey(
    Schema.Array(WmxSiteSchema).annotate({
      description:
        'Contains permission level information about a Search Console site. For more information, see Permissions in Search Console.',
    }),
  ),
}).annotate({ description: 'List of sites with access level information.' })

export type SitesListResponse = Schema.Schema.Type<typeof SitesListResponseSchema>

export const AltParamsSchema = Schema.Literal('json')
export const FieldsParamsSchema = Schema.String
export const KeyParamsSchema = Schema.String
export const OauthTokenParamsSchema = Schema.String
export const PrettyPrintParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const QuotaUserParamsSchema = Schema.String
export const UserIpParamsSchema = Schema.String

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
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(SitesListResponseSchema),
})

export const getSitesSiteUrlHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ siteUrl: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(WmxSiteSchema),
})

export const putSitesSiteUrlHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ siteUrl: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const deleteSitesSiteUrlHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ siteUrl: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postSitesSiteUrlSearchAnalyticsQueryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ siteUrl: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(SearchAnalyticsQueryRequestSchema),
  response: Schema.toStandardSchemaV1(SearchAnalyticsQueryResponseSchema),
})

export const getSitesSiteUrlSitemapsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ siteUrl: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      sitemapIndex: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(SitemapsListResponseSchema),
})

export const getSitesSiteUrlSitemapsFeedpathHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ siteUrl: Schema.String, feedpath: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(WmxSitemapSchema),
})

export const putSitesSiteUrlSitemapsFeedpathHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ siteUrl: Schema.String, feedpath: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const deleteSitesSiteUrlSitemapsFeedpathHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ siteUrl: Schema.String, feedpath: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
    }),
  ),
})
