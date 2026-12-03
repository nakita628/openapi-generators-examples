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

export const ApiDataRowSchema = Type.Object(
  {
    clicks: Type.Optional(Type.Number()),
    ctr: Type.Optional(Type.Number()),
    impressions: Type.Optional(Type.Number()),
    keys: Type.Optional(Type.Array(Type.String())),
    position: Type.Optional(Type.Number()),
  },
  { ref: 'ApiDataRow' },
)

export type ApiDataRow = Static<typeof ApiDataRowSchema>

export const ApiDimensionFilterSchema = Type.Object(
  {
    dimension: Type.Optional(Type.String()),
    expression: Type.Optional(Type.String()),
    operator: Type.Optional(Type.String()),
  },
  { ref: 'ApiDimensionFilter' },
)

export type ApiDimensionFilter = Static<typeof ApiDimensionFilterSchema>

export const ApiDimensionFilterGroupSchema = Type.Object(
  {
    filters: Type.Optional(Type.Array(ApiDimensionFilterSchema)),
    groupType: Type.Optional(Type.String()),
  },
  { ref: 'ApiDimensionFilterGroup' },
)

export type ApiDimensionFilterGroup = Static<typeof ApiDimensionFilterGroupSchema>

export const SearchAnalyticsQueryRequestSchema = Type.Object(
  {
    aggregationType: Type.Optional(
      Type.String({
        description:
          '[Optional; Default is "auto"] How data is aggregated. If aggregated by property, all data for the same property is aggregated; if aggregated by page, all data is aggregated by canonical URI. If you filter or group by page, choose AUTO; otherwise you can aggregate either by property or by page, depending on how you want your data calculated; see  the help documentation to learn how data is calculated differently by site versus by page.\n\nNote: If you group or filter by page, you cannot aggregate by property.\n\nIf you specify any value other than AUTO, the aggregation type in the result will match the requested type, or if you request an invalid type, you will get an error. The API will never change your aggregation type if the requested type is invalid.',
      }),
    ),
    dataState: Type.Optional(
      Type.String({
        description:
          '[Optional] If "all" (case-insensitive), data will include fresh data. If "final" (case-insensitive) or if this parameter is omitted, the returned data will include only finalized data.',
      }),
    ),
    dimensionFilterGroups: Type.Optional(
      Type.Array(ApiDimensionFilterGroupSchema, {
        description:
          '[Optional] Zero or more filters to apply to the dimension grouping values; for example, \'query contains "buy"\' to see only data where the query string contains the substring "buy" (not case-sensitive). You can filter by a dimension without grouping by it.',
      }),
    ),
    dimensions: Type.Optional(
      Type.Array(Type.String(), {
        description:
          '[Optional] Zero or more dimensions to group results by. Dimensions are the group-by values in the Search Analytics page. Dimensions are combined to create a unique row key for each row. Results are grouped in the order that you supply these dimensions.',
      }),
    ),
    endDate: Type.Optional(
      Type.String({
        description:
          '[Required] End date of the requested date range, in YYYY-MM-DD format, in PST (UTC - 8:00). Must be greater than or equal to the start date. This value is included in the range.',
      }),
    ),
    rowLimit: Type.Optional(
      Type.Integer({
        description:
          '[Optional; Default is 1000] The maximum number of rows to return. Must be a number from 1 to 5,000 (inclusive).',
      }),
    ),
    searchType: Type.Optional(
      Type.String({ description: '[Optional; Default is "web"] The search type to filter for.' }),
    ),
    startDate: Type.Optional(
      Type.String({
        description:
          '[Required] Start date of the requested date range, in YYYY-MM-DD format, in PST time (UTC - 8:00). Must be less than or equal to the end date. This value is included in the range.',
      }),
    ),
    startRow: Type.Optional(
      Type.Integer({
        description:
          '[Optional; Default is 0] Zero-based index of the first row in the response. Must be a non-negative number.',
      }),
    ),
  },
  { ref: 'SearchAnalyticsQueryRequest' },
)

export type SearchAnalyticsQueryRequest = Static<typeof SearchAnalyticsQueryRequestSchema>

export const SearchAnalyticsQueryResponseSchema = Type.Object(
  {
    responseAggregationType: Type.Optional(
      Type.String({ description: 'How the results were aggregated.' }),
    ),
    rows: Type.Optional(
      Type.Array(ApiDataRowSchema, {
        description: 'A list of rows grouped by the key values in the order given in the query.',
      }),
    ),
  },
  {
    ref: 'SearchAnalyticsQueryResponse',
    description:
      'A list of rows, one per result, grouped by key. Metrics in each row are aggregated for all data grouped by that key either by page or property, as specified by the aggregation type parameter.',
  },
)

export type SearchAnalyticsQueryResponse = Static<typeof SearchAnalyticsQueryResponseSchema>

export const WmxSitemapContentSchema = Type.Object(
  {
    indexed: Type.Optional(
      Type.String({
        description: 'The number of URLs from the sitemap that were indexed (of the content type).',
      }),
    ),
    submitted: Type.Optional(
      Type.String({ description: 'The number of URLs in the sitemap (of the content type).' }),
    ),
    type: Type.Optional(
      Type.String({
        description: 'The specific type of content in this sitemap. For example: web.',
      }),
    ),
  },
  {
    ref: 'WmxSitemapContent',
    description: 'Information about the various content types in the sitemap.',
  },
)

export type WmxSitemapContent = Static<typeof WmxSitemapContentSchema>

export const WmxSitemapSchema = Type.Object(
  {
    contents: Type.Optional(
      Type.Array(WmxSitemapContentSchema, {
        description: 'The various content types in the sitemap.',
      }),
    ),
    errors: Type.Optional(
      Type.String({
        description:
          'Number of errors in the sitemap. These are issues with the sitemap itself that need to be fixed before it can be processed correctly.',
      }),
    ),
    isPending: Type.Optional(
      Type.Boolean({ description: 'If true, the sitemap has not been processed.' }),
    ),
    isSitemapsIndex: Type.Optional(
      Type.Boolean({ description: 'If true, the sitemap is a collection of sitemaps.' }),
    ),
    lastDownloaded: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Date & time in which this sitemap was last downloaded. Date format is in RFC 3339 format (yyyy-mm-dd).',
      }),
    ),
    lastSubmitted: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Date & time in which this sitemap was submitted. Date format is in RFC 3339 format (yyyy-mm-dd).',
      }),
    ),
    path: Type.Optional(Type.String({ description: 'The url of the sitemap.' })),
    type: Type.Optional(
      Type.String({ description: 'The type of the sitemap. For example: rssFeed.' }),
    ),
    warnings: Type.Optional(
      Type.String({
        description:
          'Number of warnings for the sitemap. These are generally non-critical issues with URLs in the sitemaps.',
      }),
    ),
  },
  {
    ref: 'WmxSitemap',
    description: 'Contains detailed information about a specific URL submitted as a sitemap.',
  },
)

export type WmxSitemap = Static<typeof WmxSitemapSchema>

export const SitemapsListResponseSchema = Type.Object(
  {
    sitemap: Type.Optional(
      Type.Array(WmxSitemapSchema, {
        description: 'Contains detailed information about a specific URL submitted as a sitemap.',
      }),
    ),
  },
  { ref: 'SitemapsListResponse', description: 'List of sitemaps.' },
)

export type SitemapsListResponse = Static<typeof SitemapsListResponseSchema>

export const WmxSiteSchema = Type.Object(
  {
    permissionLevel: Type.Optional(
      Type.String({ description: "The user's permission level for the site." }),
    ),
    siteUrl: Type.Optional(Type.String({ description: 'The URL of the site.' })),
  },
  {
    ref: 'WmxSite',
    description:
      'Contains permission level information about a Search Console site. For more information, see  Permissions in Search Console.',
  },
)

export type WmxSite = Static<typeof WmxSiteSchema>

export const SitesListResponseSchema = Type.Object(
  {
    siteEntry: Type.Optional(
      Type.Array(WmxSiteSchema, {
        description:
          'Contains permission level information about a Search Console site. For more information, see Permissions in Search Console.',
      }),
    ),
  },
  { ref: 'SitesListResponse', description: 'List of sites with access level information.' },
)

export type SitesListResponse = Static<typeof SitesListResponseSchema>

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
