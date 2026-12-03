import { t } from 'elysia'

export const AmpIssueSchema = t.Object(
  {
    issueMessage: t.Optional(t.String({ description: 'Brief description of this issue.' })),
    severity: t.Optional(
      t.UnionEnum(['SEVERITY_UNSPECIFIED', 'WARNING', 'ERROR'], {
        description: 'Severity of this issue: WARNING or ERROR.',
        default: undefined,
      }),
    ),
  },
  { description: 'AMP issue.' },
)

export const AmpInspectionResultSchema = t.Object(
  {
    ampIndexStatusVerdict: t.Optional(
      t.UnionEnum(['VERDICT_UNSPECIFIED', 'PASS', 'PARTIAL', 'FAIL', 'NEUTRAL'], {
        description: 'Index status of the AMP URL.',
        default: undefined,
      }),
    ),
    ampUrl: t.Optional(
      t.String({
        description:
          'URL of the AMP that was inspected. If the submitted URL is a desktop page that refers to an AMP version, the AMP version will be inspected.',
      }),
    ),
    indexingState: t.Optional(
      t.UnionEnum(
        [
          'AMP_INDEXING_STATE_UNSPECIFIED',
          'AMP_INDEXING_ALLOWED',
          'BLOCKED_DUE_TO_NOINDEX',
          'BLOCKED_DUE_TO_EXPIRED_UNAVAILABLE_AFTER',
        ],
        {
          description: 'Whether or not the page blocks indexing through a noindex rule.',
          default: undefined,
        },
      ),
    ),
    issues: t.Optional(
      t.Array(AmpIssueSchema, {
        description: 'A list of zero or more AMP issues found for the inspected URL.',
      }),
    ),
    lastCrawlTime: t.Optional(
      t.String({
        description:
          'Last time this AMP version was crawled by Google. Absent if the URL was never crawled successfully.',
      }),
    ),
    pageFetchState: t.Optional(
      t.UnionEnum(
        [
          'PAGE_FETCH_STATE_UNSPECIFIED',
          'SUCCESSFUL',
          'SOFT_404',
          'BLOCKED_ROBOTS_TXT',
          'NOT_FOUND',
          'ACCESS_DENIED',
          'SERVER_ERROR',
          'REDIRECT_ERROR',
          'ACCESS_FORBIDDEN',
          'BLOCKED_4XX',
          'INTERNAL_CRAWL_ERROR',
          'INVALID_URL',
        ],
        { description: 'Whether or not Google could fetch the AMP.', default: undefined },
      ),
    ),
    robotsTxtState: t.Optional(
      t.UnionEnum(['ROBOTS_TXT_STATE_UNSPECIFIED', 'ALLOWED', 'DISALLOWED'], {
        description: 'Whether or not the page is blocked to Google by a robots.txt rule.',
        default: undefined,
      }),
    ),
    verdict: t.Optional(
      t.UnionEnum(['VERDICT_UNSPECIFIED', 'PASS', 'PARTIAL', 'FAIL', 'NEUTRAL'], {
        description:
          'The status of the most severe error on the page. If a page has both warnings and errors, the page status is error. Error status means the page cannot be shown in Search results.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      "AMP inspection result of the live page or the current information from Google's index, depending on whether you requested a live inspection or not.",
  },
)

export const ApiDataRowSchema = t.Object({
  clicks: t.Optional(t.Number({ format: 'double' })),
  ctr: t.Optional(t.Number({ format: 'double' })),
  impressions: t.Optional(t.Number({ format: 'double' })),
  keys: t.Optional(t.Array(t.String())),
  position: t.Optional(t.Number({ format: 'double' })),
})

export const ApiDimensionFilterSchema = t.Object(
  {
    dimension: t.Optional(
      t.UnionEnum(['QUERY', 'PAGE', 'COUNTRY', 'DEVICE', 'SEARCH_APPEARANCE'], {
        default: undefined,
      }),
    ),
    expression: t.Optional(t.String()),
    operator: t.Optional(
      t.UnionEnum(
        ['EQUALS', 'NOT_EQUALS', 'CONTAINS', 'NOT_CONTAINS', 'INCLUDING_REGEX', 'EXCLUDING_REGEX'],
        { default: undefined },
      ),
    ),
  },
  {
    description:
      "A filter test to be applied to each row in the data set, where a match can return the row. Filters are string comparisons, and values and dimension names are not case-sensitive. Individual filters are either AND'ed or OR'ed within their parent filter group, according to the group's group type. You do not need to group by a specified dimension to filter against it.",
  },
)

export const ApiDimensionFilterGroupSchema = t.Object(
  {
    filters: t.Optional(t.Array(ApiDimensionFilterSchema)),
    groupType: t.Optional(t.Literal('AND')),
  },
  {
    description:
      "A set of dimension value filters to test against each row. Only rows that pass all filter groups will be returned. All results within a filter group are either AND'ed or OR'ed together, depending on the group type selected. All filter groups are AND'ed together.",
  },
)

export const BlockedResourceSchema = t.Object(
  { url: t.Optional(t.String({ description: 'URL of the blocked resource.' })) },
  { description: 'Blocked resource.' },
)

export const RichResultsIssueSchema = t.Object(
  {
    issueMessage: t.Optional(t.String({ description: 'Rich Results issue type.' })),
    severity: t.Optional(
      t.UnionEnum(['SEVERITY_UNSPECIFIED', 'WARNING', 'ERROR'], {
        description:
          'Severity of this issue: WARNING, or ERROR. Items with an issue of status ERROR cannot appear with rich result features in Google Search results.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'Severity and status of a single issue affecting a single rich result instance on a page.',
  },
)

export const ItemSchema = t.Object(
  {
    issues: t.Optional(
      t.Array(RichResultsIssueSchema, {
        description: 'A list of zero or more rich result issues found for this instance.',
      }),
    ),
    name: t.Optional(t.String({ description: 'The user-provided name of this item.' })),
  },
  { description: 'A specific rich result found on the page.' },
)

export const DetectedItemsSchema = t.Object(
  {
    items: t.Optional(t.Array(ItemSchema, { description: 'List of Rich Results items.' })),
    richResultType: t.Optional(t.String({ description: 'Rich Results type' })),
  },
  { description: 'Rich Results items grouped by type.' },
)

export const ImageSchema = t.Object(
  {
    data: t.Optional(
      t.String({
        format: 'byte',
        description:
          'Image data in format determined by the mime type. Currently, the format will always be "image/png", but this might change in the future.',
      }),
    ),
    mimeType: t.Optional(t.String({ description: 'The mime-type of the image data.' })),
  },
  { description: 'Describe image data.' },
)

export const IndexStatusInspectionResultSchema = t.Object(
  {
    coverageState: t.Optional(
      t.String({
        description:
          "Could Google find and index the page. More details about page indexing appear in 'indexing_state'.",
      }),
    ),
    crawledAs: t.Optional(
      t.UnionEnum(['CRAWLING_USER_AGENT_UNSPECIFIED', 'DESKTOP', 'MOBILE'], {
        description: 'Primary crawler that was used by Google to crawl your site.',
        default: undefined,
      }),
    ),
    googleCanonical: t.Optional(
      t.String({
        description:
          'The URL of the page that Google selected as canonical. If the page was not indexed, this field is absent.',
      }),
    ),
    indexingState: t.Optional(
      t.UnionEnum(
        [
          'INDEXING_STATE_UNSPECIFIED',
          'INDEXING_ALLOWED',
          'BLOCKED_BY_META_TAG',
          'BLOCKED_BY_HTTP_HEADER',
          'BLOCKED_BY_ROBOTS_TXT',
        ],
        {
          description: 'Whether or not the page blocks indexing through a noindex rule.',
          default: undefined,
        },
      ),
    ),
    lastCrawlTime: t.Optional(
      t.String({
        description:
          'Last time this URL was crawled by Google using the [primary crawler](https://support.google.com/webmasters/answer/7440203#primary_crawler). Absent if the URL was never crawled successfully.',
      }),
    ),
    pageFetchState: t.Optional(
      t.UnionEnum(
        [
          'PAGE_FETCH_STATE_UNSPECIFIED',
          'SUCCESSFUL',
          'SOFT_404',
          'BLOCKED_ROBOTS_TXT',
          'NOT_FOUND',
          'ACCESS_DENIED',
          'SERVER_ERROR',
          'REDIRECT_ERROR',
          'ACCESS_FORBIDDEN',
          'BLOCKED_4XX',
          'INTERNAL_CRAWL_ERROR',
          'INVALID_URL',
        ],
        {
          description:
            'Whether or not Google could retrieve the page from your server. Equivalent to ["page fetch"](https://support.google.com/webmasters/answer/9012289#index_coverage) in the URL inspection report.',
          default: undefined,
        },
      ),
    ),
    referringUrls: t.Optional(
      t.Array(t.String(), {
        description: 'URLs that link to the inspected URL, directly and indirectly.',
      }),
    ),
    robotsTxtState: t.Optional(
      t.UnionEnum(['ROBOTS_TXT_STATE_UNSPECIFIED', 'ALLOWED', 'DISALLOWED'], {
        description: 'Whether or not the page is blocked to Google by a robots.txt rule.',
        default: undefined,
      }),
    ),
    sitemap: t.Optional(
      t.Array(t.String(), {
        description:
          'Any sitemaps that this URL was listed in, as known by Google. Not guaranteed to be an exhaustive list, especially if Google did not discover this URL through a sitemap. Absent if no sitemaps were found.',
      }),
    ),
    userCanonical: t.Optional(
      t.String({
        description:
          'The URL that your page or site [declares as canonical](https://developers.google.com/search/docs/advanced/crawling/consolidate-duplicate-urls?#define-canonical). If you did not declare a canonical URL, this field is absent.',
      }),
    ),
    verdict: t.Optional(
      t.UnionEnum(['VERDICT_UNSPECIFIED', 'PASS', 'PARTIAL', 'FAIL', 'NEUTRAL'], {
        description:
          'High level verdict about whether the URL *is* indexed (indexed status), or *can be* indexed (live inspection).',
        default: undefined,
      }),
    ),
  },
  {
    description:
      "Results of index status inspection for either the live page or the version in Google's index, depending on whether you requested a live inspection or not. For more information, see the [Index coverage report documentation](https://support.google.com/webmasters/answer/7440203).",
  },
)

export const InspectUrlIndexRequestSchema = t.Object(
  {
    inspectionUrl: t.Optional(
      t.String({
        description:
          'Required. URL to inspect. Must be under the property specified in "site_url".',
      }),
    ),
    languageCode: t.Optional(
      t.String({
        description:
          'Optional. An [IETF BCP-47](https://en.wikipedia.org/wiki/IETF_language_tag) language code representing the requested language for translated issue messages, e.g. "en-US", "or "de-CH". Default value is "en-US".',
      }),
    ),
    siteUrl: t.Optional(
      t.String({
        description:
          'Required. The URL of the property as defined in Search Console. **Examples:** `http://www.example.com/` for a URL-prefix property, or `sc-domain:example.com` for a Domain property.',
      }),
    ),
  },
  { description: 'Index inspection request.' },
)

export const MobileUsabilityIssueSchema = t.Object(
  {
    issueType: t.Optional(
      t.UnionEnum(
        [
          'MOBILE_USABILITY_ISSUE_TYPE_UNSPECIFIED',
          'USES_INCOMPATIBLE_PLUGINS',
          'CONFIGURE_VIEWPORT',
          'FIXED_WIDTH_VIEWPORT',
          'SIZE_CONTENT_TO_VIEWPORT',
          'USE_LEGIBLE_FONT_SIZES',
          'TAP_TARGETS_TOO_CLOSE',
        ],
        { description: 'Mobile-usability issue type.', default: undefined },
      ),
    ),
    message: t.Optional(t.String({ description: 'Additional information regarding the issue.' })),
    severity: t.Optional(
      t.UnionEnum(['SEVERITY_UNSPECIFIED', 'WARNING', 'ERROR'], {
        description: 'Not returned; reserved for future use.',
        default: undefined,
      }),
    ),
  },
  { description: 'Mobile-usability issue.' },
)

export const MobileUsabilityInspectionResultSchema = t.Object(
  {
    issues: t.Optional(
      t.Array(MobileUsabilityIssueSchema, {
        description: 'A list of zero or more mobile-usability issues detected for this URL.',
      }),
    ),
    verdict: t.Optional(
      t.UnionEnum(['VERDICT_UNSPECIFIED', 'PASS', 'PARTIAL', 'FAIL', 'NEUTRAL'], {
        description: 'High-level mobile-usability inspection result for this URL.',
        default: undefined,
      }),
    ),
  },
  { description: 'Mobile-usability inspection results.' },
)

export const RichResultsInspectionResultSchema = t.Object(
  {
    detectedItems: t.Optional(
      t.Array(DetectedItemsSchema, {
        description:
          'A list of zero or more rich results detected on this page. Rich results that cannot even be parsed due to syntactic issues will not be listed here.',
      }),
    ),
    verdict: t.Optional(
      t.UnionEnum(['VERDICT_UNSPECIFIED', 'PASS', 'PARTIAL', 'FAIL', 'NEUTRAL'], {
        description: 'High-level rich results inspection result for this URL.',
        default: undefined,
      }),
    ),
  },
  { description: 'Rich-Results inspection result, including any rich results found at this URL.' },
)

export const UrlInspectionResultSchema = t.Object(
  {
    ampResult: t.Optional(AmpInspectionResultSchema),
    indexStatusResult: t.Optional(IndexStatusInspectionResultSchema),
    inspectionResultLink: t.Optional(
      t.String({ description: 'Link to Search Console URL inspection.' }),
    ),
    mobileUsabilityResult: t.Optional(MobileUsabilityInspectionResultSchema),
    richResultsResult: t.Optional(RichResultsInspectionResultSchema),
  },
  { description: 'URL inspection result, including all inspection results.' },
)

export const InspectUrlIndexResponseSchema = t.Object(
  { inspectionResult: t.Optional(UrlInspectionResultSchema) },
  { description: 'Index-Status inspection response.' },
)

export const MobileFriendlyIssueSchema = t.Object(
  {
    rule: t.Optional(
      t.UnionEnum(
        [
          'MOBILE_FRIENDLY_RULE_UNSPECIFIED',
          'USES_INCOMPATIBLE_PLUGINS',
          'CONFIGURE_VIEWPORT',
          'FIXED_WIDTH_VIEWPORT',
          'SIZE_CONTENT_TO_VIEWPORT',
          'USE_LEGIBLE_FONT_SIZES',
          'TAP_TARGETS_TOO_CLOSE',
        ],
        { description: 'Rule violated.', default: undefined },
      ),
    ),
  },
  { description: 'Mobile-friendly issue.' },
)

export const ResourceIssueSchema = t.Object(
  { blockedResource: t.Optional(BlockedResourceSchema) },
  { description: 'Information about a resource with issue.' },
)

export const RunMobileFriendlyTestRequestSchema = t.Object(
  {
    requestScreenshot: t.Optional(
      t.Boolean({ description: 'Whether or not screenshot is requested. Default is false.' }),
    ),
    url: t.Optional(t.String({ description: 'URL for inspection.' })),
  },
  { description: 'Mobile-friendly test request.' },
)

export const TestStatusSchema = t.Object(
  {
    details: t.Optional(t.String({ description: 'Error details if applicable.' })),
    status: t.Optional(
      t.UnionEnum(['TEST_STATUS_UNSPECIFIED', 'COMPLETE', 'INTERNAL_ERROR', 'PAGE_UNREACHABLE'], {
        description: 'Status of the test.',
        default: undefined,
      }),
    ),
  },
  { description: 'Final state of the test, including error details if necessary.' },
)

export const RunMobileFriendlyTestResponseSchema = t.Object(
  {
    mobileFriendliness: t.Optional(
      t.UnionEnum(
        ['MOBILE_FRIENDLY_TEST_RESULT_UNSPECIFIED', 'MOBILE_FRIENDLY', 'NOT_MOBILE_FRIENDLY'],
        {
          description: 'Test verdict, whether the page is mobile friendly or not.',
          default: undefined,
        },
      ),
    ),
    mobileFriendlyIssues: t.Optional(
      t.Array(MobileFriendlyIssueSchema, { description: 'List of mobile-usability issues.' }),
    ),
    resourceIssues: t.Optional(
      t.Array(ResourceIssueSchema, { description: 'Information about embedded resources issues.' }),
    ),
    screenshot: t.Optional(ImageSchema),
    testStatus: t.Optional(TestStatusSchema),
  },
  {
    description:
      'Mobile-friendly test response, including mobile-friendly issues and resource issues.',
  },
)

export const SearchAnalyticsQueryRequestSchema = t.Object({
  aggregationType: t.Optional(
    t.UnionEnum(['AUTO', 'BY_PROPERTY', 'BY_PAGE', 'BY_NEWS_SHOWCASE_PANEL'], {
      description:
        '[Optional; Default is \\"auto\\"] How data is aggregated. If aggregated by property, all data for the same property is aggregated; if aggregated by page, all data is aggregated by canonical URI. If you filter or group by page, choose AUTO; otherwise you can aggregate either by property or by page, depending on how you want your data calculated; see the help documentation to learn how data is calculated differently by site versus by page. **Note:** If you group or filter by page, you cannot aggregate by property. If you specify any value other than AUTO, the aggregation type in the result will match the requested type, or if you request an invalid type, you will get an error. The API will never change your aggregation type if the requested type is invalid.',
      default: undefined,
    }),
  ),
  dataState: t.Optional(
    t.UnionEnum(['DATA_STATE_UNSPECIFIED', 'FINAL', 'ALL'], {
      description:
        'The data state to be fetched, can be full or all, the latter including full and partial data.',
      default: undefined,
    }),
  ),
  dimensionFilterGroups: t.Optional(
    t.Array(ApiDimensionFilterGroupSchema, {
      description:
        '[Optional] Zero or more filters to apply to the dimension grouping values; for example, \'query contains \\"buy\\"\' to see only data where the query string contains the substring \\"buy\\" (not case-sensitive). You can filter by a dimension without grouping by it.',
    }),
  ),
  dimensions: t.Optional(
    t.Array(
      t.UnionEnum(['DATE', 'QUERY', 'PAGE', 'COUNTRY', 'DEVICE', 'SEARCH_APPEARANCE'], {
        default: undefined,
      }),
      {
        description:
          '[Optional] Zero or more dimensions to group results by. Dimensions are the group-by values in the Search Analytics page. Dimensions are combined to create a unique row key for each row. Results are grouped in the order that you supply these dimensions.',
      },
    ),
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
        '[Optional; Default is 1000] The maximum number of rows to return. Must be a number from 1 to 25,000 (inclusive).',
    }),
  ),
  searchType: t.Optional(
    t.UnionEnum(['WEB', 'IMAGE', 'VIDEO', 'NEWS', 'DISCOVER', 'GOOGLE_NEWS'], {
      description: '[Optional; Default is \\"web\\"] The search type to filter for.',
      default: undefined,
    }),
  ),
  startDate: t.Optional(
    t.String({
      description:
        ' [Required] Start date of the requested date range, in YYYY-MM-DD format, in PST time (UTC - 8:00). Must be less than or equal to the end date. This value is included in the range.',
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
  type: t.Optional(
    t.UnionEnum(['WEB', 'IMAGE', 'VIDEO', 'NEWS', 'DISCOVER', 'GOOGLE_NEWS'], {
      description:
        'Optional. [Optional; Default is \\"web\\"] Type of report: search type, or either Discover or Gnews.',
      default: undefined,
    }),
  ),
})

export const SearchAnalyticsQueryResponseSchema = t.Object(
  {
    responseAggregationType: t.Optional(
      t.UnionEnum(['AUTO', 'BY_PROPERTY', 'BY_PAGE', 'BY_NEWS_SHOWCASE_PANEL'], {
        description: 'How the results were aggregated.',
        default: undefined,
      }),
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
    indexed: t.Optional(t.String({ description: '*Deprecated; do not use.*', deprecated: true })),
    submitted: t.Optional(
      t.String({ description: 'The number of URLs in the sitemap (of the content type).' }),
    ),
    type: t.Optional(
      t.UnionEnum(
        [
          'WEB',
          'IMAGE',
          'VIDEO',
          'NEWS',
          'MOBILE',
          'ANDROID_APP',
          'PATTERN',
          'IOS_APP',
          'DATA_FEED_ELEMENT',
        ],
        {
          description: 'The specific type of content in this sitemap. For example: `web`.',
          default: undefined,
        },
      ),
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
      t.String({
        description:
          'Date & time in which this sitemap was last downloaded. Date format is in RFC 3339 format (yyyy-mm-dd).',
      }),
    ),
    lastSubmitted: t.Optional(
      t.String({
        description:
          'Date & time in which this sitemap was submitted. Date format is in RFC 3339 format (yyyy-mm-dd).',
      }),
    ),
    path: t.Optional(t.String({ description: 'The url of the sitemap.' })),
    type: t.Optional(
      t.UnionEnum(
        [
          'NOT_SITEMAP',
          'URL_LIST',
          'SITEMAP',
          'RSS_FEED',
          'ATOM_FEED',
          'PATTERN_SITEMAP',
          'OCEANFRONT',
        ],
        { description: 'The type of the sitemap. For example: `rssFeed`.', default: undefined },
      ),
    ),
    warnings: t.Optional(
      t.String({
        description:
          'Number of warnings for the sitemap. These are generally non-critical issues with URLs in the sitemaps.',
      }),
    ),
  },
  {
    description:
      'Contains detailed information about a specific URL submitted as a [sitemap](https://support.google.com/webmasters/answer/156184).',
  },
)

export const SitemapsListResponseSchema = t.Object(
  {
    sitemap: t.Optional(
      t.Array(WmxSitemapSchema, {
        description:
          'Contains detailed information about a specific URL submitted as a [sitemap](https://support.google.com/webmasters/answer/156184).',
      }),
    ),
  },
  { description: 'List of sitemaps.' },
)

export const WmxSiteSchema = t.Object(
  {
    permissionLevel: t.Optional(
      t.UnionEnum(
        [
          'SITE_PERMISSION_LEVEL_UNSPECIFIED',
          'SITE_OWNER',
          'SITE_FULL_USER',
          'SITE_RESTRICTED_USER',
          'SITE_UNVERIFIED_USER',
        ],
        { description: "The user's permission level for the site.", default: undefined },
      ),
    ),
    siteUrl: t.Optional(t.String({ description: 'The URL of the site.' })),
  },
  {
    description:
      'Contains permission level information about a Search Console site. For more information, see [Permissions in Search Console](https://support.google.com/webmasters/answer/2451999).',
  },
)

export const SitesListResponseSchema = t.Object(
  {
    siteEntry: t.Optional(
      t.Array(WmxSiteSchema, {
        description:
          'Contains permission level information about a Search Console site. For more information, see [Permissions in Search Console](https://support.google.com/webmasters/answer/2451999).',
      }),
    ),
  },
  { description: 'List of sites with access level information.' },
)
