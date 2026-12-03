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

export const AmpIssueSchema = Type.Object(
  {
    issueMessage: Type.Optional(Type.String({ description: 'Brief description of this issue.' })),
    severity: Type.Optional(
      Type.Union(
        [Type.Literal('SEVERITY_UNSPECIFIED'), Type.Literal('WARNING'), Type.Literal('ERROR')],
        { description: 'Severity of this issue: WARNING or ERROR.' },
      ),
    ),
  },
  { ref: 'AmpIssue', description: 'AMP issue.' },
)

export type AmpIssue = Static<typeof AmpIssueSchema>

export const AmpInspectionResultSchema = Type.Object(
  {
    ampIndexStatusVerdict: Type.Optional(
      Type.Union(
        [
          Type.Literal('VERDICT_UNSPECIFIED'),
          Type.Literal('PASS'),
          Type.Literal('PARTIAL'),
          Type.Literal('FAIL'),
          Type.Literal('NEUTRAL'),
        ],
        { description: 'Index status of the AMP URL.' },
      ),
    ),
    ampUrl: Type.Optional(
      Type.String({
        description:
          'URL of the AMP that was inspected. If the submitted URL is a desktop page that refers to an AMP version, the AMP version will be inspected.',
      }),
    ),
    indexingState: Type.Optional(
      Type.Union(
        [
          Type.Literal('AMP_INDEXING_STATE_UNSPECIFIED'),
          Type.Literal('AMP_INDEXING_ALLOWED'),
          Type.Literal('BLOCKED_DUE_TO_NOINDEX'),
          Type.Literal('BLOCKED_DUE_TO_EXPIRED_UNAVAILABLE_AFTER'),
        ],
        { description: 'Whether or not the page blocks indexing through a noindex rule.' },
      ),
    ),
    issues: Type.Optional(
      Type.Array(AmpIssueSchema, {
        description: 'A list of zero or more AMP issues found for the inspected URL.',
      }),
    ),
    lastCrawlTime: Type.Optional(
      Type.String({
        description:
          'Last time this AMP version was crawled by Google. Absent if the URL was never crawled successfully.',
      }),
    ),
    pageFetchState: Type.Optional(
      Type.Union(
        [
          Type.Literal('PAGE_FETCH_STATE_UNSPECIFIED'),
          Type.Literal('SUCCESSFUL'),
          Type.Literal('SOFT_404'),
          Type.Literal('BLOCKED_ROBOTS_TXT'),
          Type.Literal('NOT_FOUND'),
          Type.Literal('ACCESS_DENIED'),
          Type.Literal('SERVER_ERROR'),
          Type.Literal('REDIRECT_ERROR'),
          Type.Literal('ACCESS_FORBIDDEN'),
          Type.Literal('BLOCKED_4XX'),
          Type.Literal('INTERNAL_CRAWL_ERROR'),
          Type.Literal('INVALID_URL'),
        ],
        { description: 'Whether or not Google could fetch the AMP.' },
      ),
    ),
    robotsTxtState: Type.Optional(
      Type.Union(
        [
          Type.Literal('ROBOTS_TXT_STATE_UNSPECIFIED'),
          Type.Literal('ALLOWED'),
          Type.Literal('DISALLOWED'),
        ],
        { description: 'Whether or not the page is blocked to Google by a robots.txt rule.' },
      ),
    ),
    verdict: Type.Optional(
      Type.Union(
        [
          Type.Literal('VERDICT_UNSPECIFIED'),
          Type.Literal('PASS'),
          Type.Literal('PARTIAL'),
          Type.Literal('FAIL'),
          Type.Literal('NEUTRAL'),
        ],
        {
          description:
            'The status of the most severe error on the page. If a page has both warnings and errors, the page status is error. Error status means the page cannot be shown in Search results.',
        },
      ),
    ),
  },
  {
    ref: 'AmpInspectionResult',
    description:
      "AMP inspection result of the live page or the current information from Google's index, depending on whether you requested a live inspection or not.",
  },
)

export type AmpInspectionResult = Static<typeof AmpInspectionResultSchema>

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
    dimension: Type.Optional(
      Type.Union([
        Type.Literal('QUERY'),
        Type.Literal('PAGE'),
        Type.Literal('COUNTRY'),
        Type.Literal('DEVICE'),
        Type.Literal('SEARCH_APPEARANCE'),
      ]),
    ),
    expression: Type.Optional(Type.String()),
    operator: Type.Optional(
      Type.Union([
        Type.Literal('EQUALS'),
        Type.Literal('NOT_EQUALS'),
        Type.Literal('CONTAINS'),
        Type.Literal('NOT_CONTAINS'),
        Type.Literal('INCLUDING_REGEX'),
        Type.Literal('EXCLUDING_REGEX'),
      ]),
    ),
  },
  {
    ref: 'ApiDimensionFilter',
    description:
      "A filter test to be applied to each row in the data set, where a match can return the row. Filters are string comparisons, and values and dimension names are not case-sensitive. Individual filters are either AND'ed or OR'ed within their parent filter group, according to the group's group type. You do not need to group by a specified dimension to filter against it.",
  },
)

export type ApiDimensionFilter = Static<typeof ApiDimensionFilterSchema>

export const ApiDimensionFilterGroupSchema = Type.Object(
  {
    filters: Type.Optional(Type.Array(ApiDimensionFilterSchema)),
    groupType: Type.Optional(Type.Literal('AND')),
  },
  {
    ref: 'ApiDimensionFilterGroup',
    description:
      "A set of dimension value filters to test against each row. Only rows that pass all filter groups will be returned. All results within a filter group are either AND'ed or OR'ed together, depending on the group type selected. All filter groups are AND'ed together.",
  },
)

export type ApiDimensionFilterGroup = Static<typeof ApiDimensionFilterGroupSchema>

export const BlockedResourceSchema = Type.Object(
  { url: Type.Optional(Type.String({ description: 'URL of the blocked resource.' })) },
  { ref: 'BlockedResource', description: 'Blocked resource.' },
)

export type BlockedResource = Static<typeof BlockedResourceSchema>

export const RichResultsIssueSchema = Type.Object(
  {
    issueMessage: Type.Optional(Type.String({ description: 'Rich Results issue type.' })),
    severity: Type.Optional(
      Type.Union(
        [Type.Literal('SEVERITY_UNSPECIFIED'), Type.Literal('WARNING'), Type.Literal('ERROR')],
        {
          description:
            'Severity of this issue: WARNING, or ERROR. Items with an issue of status ERROR cannot appear with rich result features in Google Search results.',
        },
      ),
    ),
  },
  {
    ref: 'RichResultsIssue',
    description:
      'Severity and status of a single issue affecting a single rich result instance on a page.',
  },
)

export type RichResultsIssue = Static<typeof RichResultsIssueSchema>

export const ItemSchema = Type.Object(
  {
    issues: Type.Optional(
      Type.Array(RichResultsIssueSchema, {
        description: 'A list of zero or more rich result issues found for this instance.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'The user-provided name of this item.' })),
  },
  { ref: 'Item', description: 'A specific rich result found on the page.' },
)

export type Item = Static<typeof ItemSchema>

export const DetectedItemsSchema = Type.Object(
  {
    items: Type.Optional(Type.Array(ItemSchema, { description: 'List of Rich Results items.' })),
    richResultType: Type.Optional(Type.String({ description: 'Rich Results type' })),
  },
  { ref: 'DetectedItems', description: 'Rich Results items grouped by type.' },
)

export type DetectedItems = Static<typeof DetectedItemsSchema>

export const ImageSchema = Type.Object(
  {
    data: Type.Optional(
      Type.String({
        description:
          'Image data in format determined by the mime type. Currently, the format will always be "image/png", but this might change in the future.',
      }),
    ),
    mimeType: Type.Optional(Type.String({ description: 'The mime-type of the image data.' })),
  },
  { ref: 'Image', description: 'Describe image data.' },
)

export type Image = Static<typeof ImageSchema>

export const IndexStatusInspectionResultSchema = Type.Object(
  {
    coverageState: Type.Optional(
      Type.String({
        description:
          "Could Google find and index the page. More details about page indexing appear in 'indexing_state'.",
      }),
    ),
    crawledAs: Type.Optional(
      Type.Union(
        [
          Type.Literal('CRAWLING_USER_AGENT_UNSPECIFIED'),
          Type.Literal('DESKTOP'),
          Type.Literal('MOBILE'),
        ],
        { description: 'Primary crawler that was used by Google to crawl your site.' },
      ),
    ),
    googleCanonical: Type.Optional(
      Type.String({
        description:
          'The URL of the page that Google selected as canonical. If the page was not indexed, this field is absent.',
      }),
    ),
    indexingState: Type.Optional(
      Type.Union(
        [
          Type.Literal('INDEXING_STATE_UNSPECIFIED'),
          Type.Literal('INDEXING_ALLOWED'),
          Type.Literal('BLOCKED_BY_META_TAG'),
          Type.Literal('BLOCKED_BY_HTTP_HEADER'),
          Type.Literal('BLOCKED_BY_ROBOTS_TXT'),
        ],
        { description: 'Whether or not the page blocks indexing through a noindex rule.' },
      ),
    ),
    lastCrawlTime: Type.Optional(
      Type.String({
        description:
          'Last time this URL was crawled by Google using the [primary crawler](https://support.google.com/webmasters/answer/7440203#primary_crawler). Absent if the URL was never crawled successfully.',
      }),
    ),
    pageFetchState: Type.Optional(
      Type.Union(
        [
          Type.Literal('PAGE_FETCH_STATE_UNSPECIFIED'),
          Type.Literal('SUCCESSFUL'),
          Type.Literal('SOFT_404'),
          Type.Literal('BLOCKED_ROBOTS_TXT'),
          Type.Literal('NOT_FOUND'),
          Type.Literal('ACCESS_DENIED'),
          Type.Literal('SERVER_ERROR'),
          Type.Literal('REDIRECT_ERROR'),
          Type.Literal('ACCESS_FORBIDDEN'),
          Type.Literal('BLOCKED_4XX'),
          Type.Literal('INTERNAL_CRAWL_ERROR'),
          Type.Literal('INVALID_URL'),
        ],
        {
          description:
            'Whether or not Google could retrieve the page from your server. Equivalent to ["page fetch"](https://support.google.com/webmasters/answer/9012289#index_coverage) in the URL inspection report.',
        },
      ),
    ),
    referringUrls: Type.Optional(
      Type.Array(Type.String(), {
        description: 'URLs that link to the inspected URL, directly and indirectly.',
      }),
    ),
    robotsTxtState: Type.Optional(
      Type.Union(
        [
          Type.Literal('ROBOTS_TXT_STATE_UNSPECIFIED'),
          Type.Literal('ALLOWED'),
          Type.Literal('DISALLOWED'),
        ],
        { description: 'Whether or not the page is blocked to Google by a robots.txt rule.' },
      ),
    ),
    sitemap: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Any sitemaps that this URL was listed in, as known by Google. Not guaranteed to be an exhaustive list, especially if Google did not discover this URL through a sitemap. Absent if no sitemaps were found.',
      }),
    ),
    userCanonical: Type.Optional(
      Type.String({
        description:
          'The URL that your page or site [declares as canonical](https://developers.google.com/search/docs/advanced/crawling/consolidate-duplicate-urls?#define-canonical). If you did not declare a canonical URL, this field is absent.',
      }),
    ),
    verdict: Type.Optional(
      Type.Union(
        [
          Type.Literal('VERDICT_UNSPECIFIED'),
          Type.Literal('PASS'),
          Type.Literal('PARTIAL'),
          Type.Literal('FAIL'),
          Type.Literal('NEUTRAL'),
        ],
        {
          description:
            'High level verdict about whether the URL *is* indexed (indexed status), or *can be* indexed (live inspection).',
        },
      ),
    ),
  },
  {
    ref: 'IndexStatusInspectionResult',
    description:
      "Results of index status inspection for either the live page or the version in Google's index, depending on whether you requested a live inspection or not. For more information, see the [Index coverage report documentation](https://support.google.com/webmasters/answer/7440203).",
  },
)

export type IndexStatusInspectionResult = Static<typeof IndexStatusInspectionResultSchema>

export const InspectUrlIndexRequestSchema = Type.Object(
  {
    inspectionUrl: Type.Optional(
      Type.String({
        description:
          'Required. URL to inspect. Must be under the property specified in "site_url".',
      }),
    ),
    languageCode: Type.Optional(
      Type.String({
        description:
          'Optional. An [IETF BCP-47](https://en.wikipedia.org/wiki/IETF_language_tag) language code representing the requested language for translated issue messages, e.g. "en-US", "or "de-CH". Default value is "en-US".',
      }),
    ),
    siteUrl: Type.Optional(
      Type.String({
        description:
          'Required. The URL of the property as defined in Search Console. **Examples:** `http://www.example.com/` for a URL-prefix property, or `sc-domain:example.com` for a Domain property.',
      }),
    ),
  },
  { ref: 'InspectUrlIndexRequest', description: 'Index inspection request.' },
)

export type InspectUrlIndexRequest = Static<typeof InspectUrlIndexRequestSchema>

export const MobileUsabilityIssueSchema = Type.Object(
  {
    issueType: Type.Optional(
      Type.Union(
        [
          Type.Literal('MOBILE_USABILITY_ISSUE_TYPE_UNSPECIFIED'),
          Type.Literal('USES_INCOMPATIBLE_PLUGINS'),
          Type.Literal('CONFIGURE_VIEWPORT'),
          Type.Literal('FIXED_WIDTH_VIEWPORT'),
          Type.Literal('SIZE_CONTENT_TO_VIEWPORT'),
          Type.Literal('USE_LEGIBLE_FONT_SIZES'),
          Type.Literal('TAP_TARGETS_TOO_CLOSE'),
        ],
        { description: 'Mobile-usability issue type.' },
      ),
    ),
    message: Type.Optional(
      Type.String({ description: 'Additional information regarding the issue.' }),
    ),
    severity: Type.Optional(
      Type.Union(
        [Type.Literal('SEVERITY_UNSPECIFIED'), Type.Literal('WARNING'), Type.Literal('ERROR')],
        { description: 'Not returned; reserved for future use.' },
      ),
    ),
  },
  { ref: 'MobileUsabilityIssue', description: 'Mobile-usability issue.' },
)

export type MobileUsabilityIssue = Static<typeof MobileUsabilityIssueSchema>

export const MobileUsabilityInspectionResultSchema = Type.Object(
  {
    issues: Type.Optional(
      Type.Array(MobileUsabilityIssueSchema, {
        description: 'A list of zero or more mobile-usability issues detected for this URL.',
      }),
    ),
    verdict: Type.Optional(
      Type.Union(
        [
          Type.Literal('VERDICT_UNSPECIFIED'),
          Type.Literal('PASS'),
          Type.Literal('PARTIAL'),
          Type.Literal('FAIL'),
          Type.Literal('NEUTRAL'),
        ],
        { description: 'High-level mobile-usability inspection result for this URL.' },
      ),
    ),
  },
  { ref: 'MobileUsabilityInspectionResult', description: 'Mobile-usability inspection results.' },
)

export type MobileUsabilityInspectionResult = Static<typeof MobileUsabilityInspectionResultSchema>

export const RichResultsInspectionResultSchema = Type.Object(
  {
    detectedItems: Type.Optional(
      Type.Array(DetectedItemsSchema, {
        description:
          'A list of zero or more rich results detected on this page. Rich results that cannot even be parsed due to syntactic issues will not be listed here.',
      }),
    ),
    verdict: Type.Optional(
      Type.Union(
        [
          Type.Literal('VERDICT_UNSPECIFIED'),
          Type.Literal('PASS'),
          Type.Literal('PARTIAL'),
          Type.Literal('FAIL'),
          Type.Literal('NEUTRAL'),
        ],
        { description: 'High-level rich results inspection result for this URL.' },
      ),
    ),
  },
  {
    ref: 'RichResultsInspectionResult',
    description: 'Rich-Results inspection result, including any rich results found at this URL.',
  },
)

export type RichResultsInspectionResult = Static<typeof RichResultsInspectionResultSchema>

export const UrlInspectionResultSchema = Type.Object(
  {
    ampResult: Type.Optional(AmpInspectionResultSchema),
    indexStatusResult: Type.Optional(IndexStatusInspectionResultSchema),
    inspectionResultLink: Type.Optional(
      Type.String({ description: 'Link to Search Console URL inspection.' }),
    ),
    mobileUsabilityResult: Type.Optional(MobileUsabilityInspectionResultSchema),
    richResultsResult: Type.Optional(RichResultsInspectionResultSchema),
  },
  {
    ref: 'UrlInspectionResult',
    description: 'URL inspection result, including all inspection results.',
  },
)

export type UrlInspectionResult = Static<typeof UrlInspectionResultSchema>

export const InspectUrlIndexResponseSchema = Type.Object(
  { inspectionResult: Type.Optional(UrlInspectionResultSchema) },
  { ref: 'InspectUrlIndexResponse', description: 'Index-Status inspection response.' },
)

export type InspectUrlIndexResponse = Static<typeof InspectUrlIndexResponseSchema>

export const MobileFriendlyIssueSchema = Type.Object(
  {
    rule: Type.Optional(
      Type.Union(
        [
          Type.Literal('MOBILE_FRIENDLY_RULE_UNSPECIFIED'),
          Type.Literal('USES_INCOMPATIBLE_PLUGINS'),
          Type.Literal('CONFIGURE_VIEWPORT'),
          Type.Literal('FIXED_WIDTH_VIEWPORT'),
          Type.Literal('SIZE_CONTENT_TO_VIEWPORT'),
          Type.Literal('USE_LEGIBLE_FONT_SIZES'),
          Type.Literal('TAP_TARGETS_TOO_CLOSE'),
        ],
        { description: 'Rule violated.' },
      ),
    ),
  },
  { ref: 'MobileFriendlyIssue', description: 'Mobile-friendly issue.' },
)

export type MobileFriendlyIssue = Static<typeof MobileFriendlyIssueSchema>

export const ResourceIssueSchema = Type.Object(
  { blockedResource: Type.Optional(BlockedResourceSchema) },
  { ref: 'ResourceIssue', description: 'Information about a resource with issue.' },
)

export type ResourceIssue = Static<typeof ResourceIssueSchema>

export const RunMobileFriendlyTestRequestSchema = Type.Object(
  {
    requestScreenshot: Type.Optional(
      Type.Boolean({ description: 'Whether or not screenshot is requested. Default is false.' }),
    ),
    url: Type.Optional(Type.String({ description: 'URL for inspection.' })),
  },
  { ref: 'RunMobileFriendlyTestRequest', description: 'Mobile-friendly test request.' },
)

export type RunMobileFriendlyTestRequest = Static<typeof RunMobileFriendlyTestRequestSchema>

export const TestStatusSchema = Type.Object(
  {
    details: Type.Optional(Type.String({ description: 'Error details if applicable.' })),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('TEST_STATUS_UNSPECIFIED'),
          Type.Literal('COMPLETE'),
          Type.Literal('INTERNAL_ERROR'),
          Type.Literal('PAGE_UNREACHABLE'),
        ],
        { description: 'Status of the test.' },
      ),
    ),
  },
  {
    ref: 'TestStatus',
    description: 'Final state of the test, including error details if necessary.',
  },
)

export type TestStatus = Static<typeof TestStatusSchema>

export const RunMobileFriendlyTestResponseSchema = Type.Object(
  {
    mobileFriendliness: Type.Optional(
      Type.Union(
        [
          Type.Literal('MOBILE_FRIENDLY_TEST_RESULT_UNSPECIFIED'),
          Type.Literal('MOBILE_FRIENDLY'),
          Type.Literal('NOT_MOBILE_FRIENDLY'),
        ],
        { description: 'Test verdict, whether the page is mobile friendly or not.' },
      ),
    ),
    mobileFriendlyIssues: Type.Optional(
      Type.Array(MobileFriendlyIssueSchema, { description: 'List of mobile-usability issues.' }),
    ),
    resourceIssues: Type.Optional(
      Type.Array(ResourceIssueSchema, {
        description: 'Information about embedded resources issues.',
      }),
    ),
    screenshot: Type.Optional(ImageSchema),
    testStatus: Type.Optional(TestStatusSchema),
  },
  {
    ref: 'RunMobileFriendlyTestResponse',
    description:
      'Mobile-friendly test response, including mobile-friendly issues and resource issues.',
  },
)

export type RunMobileFriendlyTestResponse = Static<typeof RunMobileFriendlyTestResponseSchema>

export const SearchAnalyticsQueryRequestSchema = Type.Object(
  {
    aggregationType: Type.Optional(
      Type.Union(
        [
          Type.Literal('AUTO'),
          Type.Literal('BY_PROPERTY'),
          Type.Literal('BY_PAGE'),
          Type.Literal('BY_NEWS_SHOWCASE_PANEL'),
        ],
        {
          description:
            '[Optional; Default is \\"auto\\"] How data is aggregated. If aggregated by property, all data for the same property is aggregated; if aggregated by page, all data is aggregated by canonical URI. If you filter or group by page, choose AUTO; otherwise you can aggregate either by property or by page, depending on how you want your data calculated; see the help documentation to learn how data is calculated differently by site versus by page. **Note:** If you group or filter by page, you cannot aggregate by property. If you specify any value other than AUTO, the aggregation type in the result will match the requested type, or if you request an invalid type, you will get an error. The API will never change your aggregation type if the requested type is invalid.',
        },
      ),
    ),
    dataState: Type.Optional(
      Type.Union(
        [Type.Literal('DATA_STATE_UNSPECIFIED'), Type.Literal('FINAL'), Type.Literal('ALL')],
        {
          description:
            'The data state to be fetched, can be full or all, the latter including full and partial data.',
        },
      ),
    ),
    dimensionFilterGroups: Type.Optional(
      Type.Array(ApiDimensionFilterGroupSchema, {
        description:
          '[Optional] Zero or more filters to apply to the dimension grouping values; for example, \'query contains \\"buy\\"\' to see only data where the query string contains the substring \\"buy\\" (not case-sensitive). You can filter by a dimension without grouping by it.',
      }),
    ),
    dimensions: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('DATE'),
          Type.Literal('QUERY'),
          Type.Literal('PAGE'),
          Type.Literal('COUNTRY'),
          Type.Literal('DEVICE'),
          Type.Literal('SEARCH_APPEARANCE'),
        ]),
        {
          description:
            '[Optional] Zero or more dimensions to group results by. Dimensions are the group-by values in the Search Analytics page. Dimensions are combined to create a unique row key for each row. Results are grouped in the order that you supply these dimensions.',
        },
      ),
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
          '[Optional; Default is 1000] The maximum number of rows to return. Must be a number from 1 to 25,000 (inclusive).',
      }),
    ),
    searchType: Type.Optional(
      Type.Union(
        [
          Type.Literal('WEB'),
          Type.Literal('IMAGE'),
          Type.Literal('VIDEO'),
          Type.Literal('NEWS'),
          Type.Literal('DISCOVER'),
          Type.Literal('GOOGLE_NEWS'),
        ],
        { description: '[Optional; Default is \\"web\\"] The search type to filter for.' },
      ),
    ),
    startDate: Type.Optional(
      Type.String({
        description:
          ' [Required] Start date of the requested date range, in YYYY-MM-DD format, in PST time (UTC - 8:00). Must be less than or equal to the end date. This value is included in the range.',
      }),
    ),
    startRow: Type.Optional(
      Type.Integer({
        description:
          '[Optional; Default is 0] Zero-based index of the first row in the response. Must be a non-negative number.',
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('WEB'),
          Type.Literal('IMAGE'),
          Type.Literal('VIDEO'),
          Type.Literal('NEWS'),
          Type.Literal('DISCOVER'),
          Type.Literal('GOOGLE_NEWS'),
        ],
        {
          description:
            'Optional. [Optional; Default is \\"web\\"] Type of report: search type, or either Discover or Gnews.',
        },
      ),
    ),
  },
  { ref: 'SearchAnalyticsQueryRequest' },
)

export type SearchAnalyticsQueryRequest = Static<typeof SearchAnalyticsQueryRequestSchema>

export const SearchAnalyticsQueryResponseSchema = Type.Object(
  {
    responseAggregationType: Type.Optional(
      Type.Union(
        [
          Type.Literal('AUTO'),
          Type.Literal('BY_PROPERTY'),
          Type.Literal('BY_PAGE'),
          Type.Literal('BY_NEWS_SHOWCASE_PANEL'),
        ],
        { description: 'How the results were aggregated.' },
      ),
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
      Type.String({ description: '*Deprecated; do not use.*', deprecated: true }),
    ),
    submitted: Type.Optional(
      Type.String({ description: 'The number of URLs in the sitemap (of the content type).' }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('WEB'),
          Type.Literal('IMAGE'),
          Type.Literal('VIDEO'),
          Type.Literal('NEWS'),
          Type.Literal('MOBILE'),
          Type.Literal('ANDROID_APP'),
          Type.Literal('PATTERN'),
          Type.Literal('IOS_APP'),
          Type.Literal('DATA_FEED_ELEMENT'),
        ],
        { description: 'The specific type of content in this sitemap. For example: `web`.' },
      ),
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
        description:
          'Date & time in which this sitemap was last downloaded. Date format is in RFC 3339 format (yyyy-mm-dd).',
      }),
    ),
    lastSubmitted: Type.Optional(
      Type.String({
        description:
          'Date & time in which this sitemap was submitted. Date format is in RFC 3339 format (yyyy-mm-dd).',
      }),
    ),
    path: Type.Optional(Type.String({ description: 'The url of the sitemap.' })),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('NOT_SITEMAP'),
          Type.Literal('URL_LIST'),
          Type.Literal('SITEMAP'),
          Type.Literal('RSS_FEED'),
          Type.Literal('ATOM_FEED'),
          Type.Literal('PATTERN_SITEMAP'),
          Type.Literal('OCEANFRONT'),
        ],
        { description: 'The type of the sitemap. For example: `rssFeed`.' },
      ),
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
    description:
      'Contains detailed information about a specific URL submitted as a [sitemap](https://support.google.com/webmasters/answer/156184).',
  },
)

export type WmxSitemap = Static<typeof WmxSitemapSchema>

export const SitemapsListResponseSchema = Type.Object(
  {
    sitemap: Type.Optional(
      Type.Array(WmxSitemapSchema, {
        description:
          'Contains detailed information about a specific URL submitted as a [sitemap](https://support.google.com/webmasters/answer/156184).',
      }),
    ),
  },
  { ref: 'SitemapsListResponse', description: 'List of sitemaps.' },
)

export type SitemapsListResponse = Static<typeof SitemapsListResponseSchema>

export const WmxSiteSchema = Type.Object(
  {
    permissionLevel: Type.Optional(
      Type.Union(
        [
          Type.Literal('SITE_PERMISSION_LEVEL_UNSPECIFIED'),
          Type.Literal('SITE_OWNER'),
          Type.Literal('SITE_FULL_USER'),
          Type.Literal('SITE_RESTRICTED_USER'),
          Type.Literal('SITE_UNVERIFIED_USER'),
        ],
        { description: "The user's permission level for the site." },
      ),
    ),
    siteUrl: Type.Optional(Type.String({ description: 'The URL of the site.' })),
  },
  {
    ref: 'WmxSite',
    description:
      'Contains permission level information about a Search Console site. For more information, see [Permissions in Search Console](https://support.google.com/webmasters/answer/2451999).',
  },
)

export type WmxSite = Static<typeof WmxSiteSchema>

export const SitesListResponseSchema = Type.Object(
  {
    siteEntry: Type.Optional(
      Type.Array(WmxSiteSchema, {
        description:
          'Contains permission level information about a Search Console site. For more information, see [Permissions in Search Console](https://support.google.com/webmasters/answer/2451999).',
      }),
    ),
  },
  { ref: 'SitesListResponse', description: 'List of sites with access level information.' },
)

export type SitesListResponse = Static<typeof SitesListResponseSchema>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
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
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))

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
