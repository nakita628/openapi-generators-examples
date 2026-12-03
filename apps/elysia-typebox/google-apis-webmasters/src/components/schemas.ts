import { t } from 'elysia'

export const ApiDataRowSchema = t.Object({
  clicks: t.Optional(t.Number({ format: 'double' })),
  ctr: t.Optional(t.Number({ format: 'double' })),
  impressions: t.Optional(t.Number({ format: 'double' })),
  keys: t.Optional(t.Array(t.String())),
  position: t.Optional(t.Number({ format: 'double' })),
})

export const ApiDimensionFilterSchema = t.Object({
  dimension: t.Optional(t.String()),
  expression: t.Optional(t.String()),
  operator: t.Optional(t.String()),
})

export const ApiDimensionFilterGroupSchema = t.Object({
  filters: t.Optional(t.Array(ApiDimensionFilterSchema)),
  groupType: t.Optional(t.String()),
})

export const SearchAnalyticsQueryRequestSchema = t.Object({
  aggregationType: t.Optional(
    t.String({
      description:
        '[Optional; Default is "auto"] How data is aggregated. If aggregated by property, all data for the same property is aggregated; if aggregated by page, all data is aggregated by canonical URI. If you filter or group by page, choose AUTO; otherwise you can aggregate either by property or by page, depending on how you want your data calculated; see  the help documentation to learn how data is calculated differently by site versus by page.\n\nNote: If you group or filter by page, you cannot aggregate by property.\n\nIf you specify any value other than AUTO, the aggregation type in the result will match the requested type, or if you request an invalid type, you will get an error. The API will never change your aggregation type if the requested type is invalid.',
    }),
  ),
  dataState: t.Optional(
    t.String({
      description:
        '[Optional] If "all" (case-insensitive), data will include fresh data. If "final" (case-insensitive) or if this parameter is omitted, the returned data will include only finalized data.',
    }),
  ),
  dimensionFilterGroups: t.Optional(
    t.Array(ApiDimensionFilterGroupSchema, {
      description:
        '[Optional] Zero or more filters to apply to the dimension grouping values; for example, \'query contains "buy"\' to see only data where the query string contains the substring "buy" (not case-sensitive). You can filter by a dimension without grouping by it.',
    }),
  ),
  dimensions: t.Optional(
    t.Array(t.String(), {
      description:
        '[Optional] Zero or more dimensions to group results by. Dimensions are the group-by values in the Search Analytics page. Dimensions are combined to create a unique row key for each row. Results are grouped in the order that you supply these dimensions.',
    }),
  ),
  endDate: t.Optional(
    t.String({
      description:
        '[Required] End date of the requested date range, in YYYY-MM-DD format, in PST (UTC - 8:00). Must be greater than or equal to the start date. This value is included in the range.',
    }),
  ),
  rowLimit: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        '[Optional; Default is 1000] The maximum number of rows to return. Must be a number from 1 to 5,000 (inclusive).',
    }),
  ),
  searchType: t.Optional(
    t.String({ description: '[Optional; Default is "web"] The search type to filter for.' }),
  ),
  startDate: t.Optional(
    t.String({
      description:
        '[Required] Start date of the requested date range, in YYYY-MM-DD format, in PST time (UTC - 8:00). Must be less than or equal to the end date. This value is included in the range.',
    }),
  ),
  startRow: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        '[Optional; Default is 0] Zero-based index of the first row in the response. Must be a non-negative number.',
    }),
  ),
})

export const SearchAnalyticsQueryResponseSchema = t.Object(
  {
    responseAggregationType: t.Optional(
      t.String({ description: 'How the results were aggregated.' }),
    ),
    rows: t.Optional(
      t.Array(ApiDataRowSchema, {
        description: 'A list of rows grouped by the key values in the order given in the query.',
      }),
    ),
  },
  {
    description:
      'A list of rows, one per result, grouped by key. Metrics in each row are aggregated for all data grouped by that key either by page or property, as specified by the aggregation type parameter.',
  },
)

export const WmxSitemapContentSchema = t.Object(
  {
    indexed: t.Optional(
      t.String({
        description: 'The number of URLs from the sitemap that were indexed (of the content type).',
      }),
    ),
    submitted: t.Optional(
      t.String({ description: 'The number of URLs in the sitemap (of the content type).' }),
    ),
    type: t.Optional(
      t.String({ description: 'The specific type of content in this sitemap. For example: web.' }),
    ),
  },
  { description: 'Information about the various content types in the sitemap.' },
)

export const WmxSitemapSchema = t.Object(
  {
    contents: t.Optional(
      t.Array(WmxSitemapContentSchema, {
        description: 'The various content types in the sitemap.',
      }),
    ),
    errors: t.Optional(
      t.String({
        description:
          'Number of errors in the sitemap. These are issues with the sitemap itself that need to be fixed before it can be processed correctly.',
      }),
    ),
    isPending: t.Optional(
      t.Boolean({ description: 'If true, the sitemap has not been processed.' }),
    ),
    isSitemapsIndex: t.Optional(
      t.Boolean({ description: 'If true, the sitemap is a collection of sitemaps.' }),
    ),
    lastDownloaded: t.Optional(
      t.Date({
        description:
          'Date & time in which this sitemap was last downloaded. Date format is in RFC 3339 format (yyyy-mm-dd).',
      }),
    ),
    lastSubmitted: t.Optional(
      t.Date({
        description:
          'Date & time in which this sitemap was submitted. Date format is in RFC 3339 format (yyyy-mm-dd).',
      }),
    ),
    path: t.Optional(t.String({ description: 'The url of the sitemap.' })),
    type: t.Optional(t.String({ description: 'The type of the sitemap. For example: rssFeed.' })),
    warnings: t.Optional(
      t.String({
        description:
          'Number of warnings for the sitemap. These are generally non-critical issues with URLs in the sitemaps.',
      }),
    ),
  },
  { description: 'Contains detailed information about a specific URL submitted as a sitemap.' },
)

export const SitemapsListResponseSchema = t.Object(
  {
    sitemap: t.Optional(
      t.Array(WmxSitemapSchema, {
        description: 'Contains detailed information about a specific URL submitted as a sitemap.',
      }),
    ),
  },
  { description: 'List of sitemaps.' },
)

export const WmxSiteSchema = t.Object(
  {
    permissionLevel: t.Optional(
      t.String({ description: "The user's permission level for the site." }),
    ),
    siteUrl: t.Optional(t.String({ description: 'The URL of the site.' })),
  },
  {
    description:
      'Contains permission level information about a Search Console site. For more information, see  Permissions in Search Console.',
  },
)

export const SitesListResponseSchema = t.Object(
  {
    siteEntry: t.Optional(
      t.Array(WmxSiteSchema, {
        description:
          'Contains permission level information about a Search Console site. For more information, see Permissions in Search Console.',
      }),
    ),
  },
  { description: 'List of sites with access level information.' },
)
