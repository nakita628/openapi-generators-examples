import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AmpIssueSchema = v.pipe(
  v.partial(
    v.object({
      issueMessage: v.pipe(v.string(), v.description('Brief description of this issue.')),
      severity: v.pipe(
        v.picklist(['SEVERITY_UNSPECIFIED', 'WARNING', 'ERROR']),
        v.description('Severity of this issue: WARNING or ERROR.'),
      ),
    }),
  ),
  v.description('AMP issue.'),
)

export type AmpIssue = v.InferOutput<typeof AmpIssueSchema>

export const AmpInspectionResultSchema = v.pipe(
  v.partial(
    v.object({
      ampIndexStatusVerdict: v.pipe(
        v.picklist(['VERDICT_UNSPECIFIED', 'PASS', 'PARTIAL', 'FAIL', 'NEUTRAL']),
        v.description('Index status of the AMP URL.'),
      ),
      ampUrl: v.pipe(
        v.string(),
        v.description(
          'URL of the AMP that was inspected. If the submitted URL is a desktop page that refers to an AMP version, the AMP version will be inspected.',
        ),
      ),
      indexingState: v.pipe(
        v.picklist([
          'AMP_INDEXING_STATE_UNSPECIFIED',
          'AMP_INDEXING_ALLOWED',
          'BLOCKED_DUE_TO_NOINDEX',
          'BLOCKED_DUE_TO_EXPIRED_UNAVAILABLE_AFTER',
        ]),
        v.description('Whether or not the page blocks indexing through a noindex rule.'),
      ),
      issues: v.pipe(
        v.array(AmpIssueSchema),
        v.description('A list of zero or more AMP issues found for the inspected URL.'),
      ),
      lastCrawlTime: v.pipe(
        v.string(),
        v.description(
          'Last time this AMP version was crawled by Google. Absent if the URL was never crawled successfully.',
        ),
      ),
      pageFetchState: v.pipe(
        v.picklist([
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
        ]),
        v.description('Whether or not Google could fetch the AMP.'),
      ),
      robotsTxtState: v.pipe(
        v.picklist(['ROBOTS_TXT_STATE_UNSPECIFIED', 'ALLOWED', 'DISALLOWED']),
        v.description('Whether or not the page is blocked to Google by a robots.txt rule.'),
      ),
      verdict: v.pipe(
        v.picklist(['VERDICT_UNSPECIFIED', 'PASS', 'PARTIAL', 'FAIL', 'NEUTRAL']),
        v.description(
          'The status of the most severe error on the page. If a page has both warnings and errors, the page status is error. Error status means the page cannot be shown in Search results.',
        ),
      ),
    }),
  ),
  v.description(
    "AMP inspection result of the live page or the current information from Google's index, depending on whether you requested a live inspection or not.",
  ),
)

export type AmpInspectionResult = v.InferOutput<typeof AmpInspectionResultSchema>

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

export const ApiDimensionFilterSchema = v.pipe(
  v.partial(
    v.object({
      dimension: v.picklist(['QUERY', 'PAGE', 'COUNTRY', 'DEVICE', 'SEARCH_APPEARANCE']),
      expression: v.string(),
      operator: v.picklist([
        'EQUALS',
        'NOT_EQUALS',
        'CONTAINS',
        'NOT_CONTAINS',
        'INCLUDING_REGEX',
        'EXCLUDING_REGEX',
      ]),
    }),
  ),
  v.description(
    "A filter test to be applied to each row in the data set, where a match can return the row. Filters are string comparisons, and values and dimension names are not case-sensitive. Individual filters are either AND'ed or OR'ed within their parent filter group, according to the group's group type. You do not need to group by a specified dimension to filter against it.",
  ),
)

export type ApiDimensionFilter = v.InferOutput<typeof ApiDimensionFilterSchema>

export const ApiDimensionFilterGroupSchema = v.pipe(
  v.partial(v.object({ filters: v.array(ApiDimensionFilterSchema), groupType: v.literal('AND') })),
  v.description(
    "A set of dimension value filters to test against each row. Only rows that pass all filter groups will be returned. All results within a filter group are either AND'ed or OR'ed together, depending on the group type selected. All filter groups are AND'ed together.",
  ),
)

export type ApiDimensionFilterGroup = v.InferOutput<typeof ApiDimensionFilterGroupSchema>

export const BlockedResourceSchema = v.pipe(
  v.partial(v.object({ url: v.pipe(v.string(), v.description('URL of the blocked resource.')) })),
  v.description('Blocked resource.'),
)

export type BlockedResource = v.InferOutput<typeof BlockedResourceSchema>

export const RichResultsIssueSchema = v.pipe(
  v.partial(
    v.object({
      issueMessage: v.pipe(v.string(), v.description('Rich Results issue type.')),
      severity: v.pipe(
        v.picklist(['SEVERITY_UNSPECIFIED', 'WARNING', 'ERROR']),
        v.description(
          'Severity of this issue: WARNING, or ERROR. Items with an issue of status ERROR cannot appear with rich result features in Google Search results.',
        ),
      ),
    }),
  ),
  v.description(
    'Severity and status of a single issue affecting a single rich result instance on a page.',
  ),
)

export type RichResultsIssue = v.InferOutput<typeof RichResultsIssueSchema>

export const ItemSchema = v.pipe(
  v.partial(
    v.object({
      issues: v.pipe(
        v.array(RichResultsIssueSchema),
        v.description('A list of zero or more rich result issues found for this instance.'),
      ),
      name: v.pipe(v.string(), v.description('The user-provided name of this item.')),
    }),
  ),
  v.description('A specific rich result found on the page.'),
)

export type Item = v.InferOutput<typeof ItemSchema>

export const DetectedItemsSchema = v.pipe(
  v.partial(
    v.object({
      items: v.pipe(v.array(ItemSchema), v.description('List of Rich Results items.')),
      richResultType: v.pipe(v.string(), v.description('Rich Results type')),
    }),
  ),
  v.description('Rich Results items grouped by type.'),
)

export type DetectedItems = v.InferOutput<typeof DetectedItemsSchema>

export const ImageSchema = v.pipe(
  v.partial(
    v.object({
      data: v.pipe(
        v.string(),
        v.description(
          'Image data in format determined by the mime type. Currently, the format will always be "image/png", but this might change in the future.',
        ),
      ),
      mimeType: v.pipe(v.string(), v.description('The mime-type of the image data.')),
    }),
  ),
  v.description('Describe image data.'),
)

export type Image = v.InferOutput<typeof ImageSchema>

export const IndexStatusInspectionResultSchema = v.pipe(
  v.partial(
    v.object({
      coverageState: v.pipe(
        v.string(),
        v.description(
          "Could Google find and index the page. More details about page indexing appear in 'indexing_state'.",
        ),
      ),
      crawledAs: v.pipe(
        v.picklist(['CRAWLING_USER_AGENT_UNSPECIFIED', 'DESKTOP', 'MOBILE']),
        v.description('Primary crawler that was used by Google to crawl your site.'),
      ),
      googleCanonical: v.pipe(
        v.string(),
        v.description(
          'The URL of the page that Google selected as canonical. If the page was not indexed, this field is absent.',
        ),
      ),
      indexingState: v.pipe(
        v.picklist([
          'INDEXING_STATE_UNSPECIFIED',
          'INDEXING_ALLOWED',
          'BLOCKED_BY_META_TAG',
          'BLOCKED_BY_HTTP_HEADER',
          'BLOCKED_BY_ROBOTS_TXT',
        ]),
        v.description('Whether or not the page blocks indexing through a noindex rule.'),
      ),
      lastCrawlTime: v.pipe(
        v.string(),
        v.description(
          'Last time this URL was crawled by Google using the [primary crawler](https://support.google.com/webmasters/answer/7440203#primary_crawler). Absent if the URL was never crawled successfully.',
        ),
      ),
      pageFetchState: v.pipe(
        v.picklist([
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
        ]),
        v.description(
          'Whether or not Google could retrieve the page from your server. Equivalent to ["page fetch"](https://support.google.com/webmasters/answer/9012289#index_coverage) in the URL inspection report.',
        ),
      ),
      referringUrls: v.pipe(
        v.array(v.string()),
        v.description('URLs that link to the inspected URL, directly and indirectly.'),
      ),
      robotsTxtState: v.pipe(
        v.picklist(['ROBOTS_TXT_STATE_UNSPECIFIED', 'ALLOWED', 'DISALLOWED']),
        v.description('Whether or not the page is blocked to Google by a robots.txt rule.'),
      ),
      sitemap: v.pipe(
        v.array(v.string()),
        v.description(
          'Any sitemaps that this URL was listed in, as known by Google. Not guaranteed to be an exhaustive list, especially if Google did not discover this URL through a sitemap. Absent if no sitemaps were found.',
        ),
      ),
      userCanonical: v.pipe(
        v.string(),
        v.description(
          'The URL that your page or site [declares as canonical](https://developers.google.com/search/docs/advanced/crawling/consolidate-duplicate-urls?#define-canonical). If you did not declare a canonical URL, this field is absent.',
        ),
      ),
      verdict: v.pipe(
        v.picklist(['VERDICT_UNSPECIFIED', 'PASS', 'PARTIAL', 'FAIL', 'NEUTRAL']),
        v.description(
          'High level verdict about whether the URL *is* indexed (indexed status), or *can be* indexed (live inspection).',
        ),
      ),
    }),
  ),
  v.description(
    "Results of index status inspection for either the live page or the version in Google's index, depending on whether you requested a live inspection or not. For more information, see the [Index coverage report documentation](https://support.google.com/webmasters/answer/7440203).",
  ),
)

export type IndexStatusInspectionResult = v.InferOutput<typeof IndexStatusInspectionResultSchema>

export const InspectUrlIndexRequestSchema = v.pipe(
  v.partial(
    v.object({
      inspectionUrl: v.pipe(
        v.string(),
        v.description(
          'Required. URL to inspect. Must be under the property specified in "site_url".',
        ),
      ),
      languageCode: v.pipe(
        v.string(),
        v.description(
          'Optional. An [IETF BCP-47](https://en.wikipedia.org/wiki/IETF_language_tag) language code representing the requested language for translated issue messages, e.g. "en-US", "or "de-CH". Default value is "en-US".',
        ),
      ),
      siteUrl: v.pipe(
        v.string(),
        v.description(
          'Required. The URL of the property as defined in Search Console. **Examples:** `http://www.example.com/` for a URL-prefix property, or `sc-domain:example.com` for a Domain property.',
        ),
      ),
    }),
  ),
  v.description('Index inspection request.'),
)

export type InspectUrlIndexRequest = v.InferOutput<typeof InspectUrlIndexRequestSchema>

export const MobileUsabilityIssueSchema = v.pipe(
  v.partial(
    v.object({
      issueType: v.pipe(
        v.picklist([
          'MOBILE_USABILITY_ISSUE_TYPE_UNSPECIFIED',
          'USES_INCOMPATIBLE_PLUGINS',
          'CONFIGURE_VIEWPORT',
          'FIXED_WIDTH_VIEWPORT',
          'SIZE_CONTENT_TO_VIEWPORT',
          'USE_LEGIBLE_FONT_SIZES',
          'TAP_TARGETS_TOO_CLOSE',
        ]),
        v.description('Mobile-usability issue type.'),
      ),
      message: v.pipe(v.string(), v.description('Additional information regarding the issue.')),
      severity: v.pipe(
        v.picklist(['SEVERITY_UNSPECIFIED', 'WARNING', 'ERROR']),
        v.description('Not returned; reserved for future use.'),
      ),
    }),
  ),
  v.description('Mobile-usability issue.'),
)

export type MobileUsabilityIssue = v.InferOutput<typeof MobileUsabilityIssueSchema>

export const MobileUsabilityInspectionResultSchema = v.pipe(
  v.partial(
    v.object({
      issues: v.pipe(
        v.array(MobileUsabilityIssueSchema),
        v.description('A list of zero or more mobile-usability issues detected for this URL.'),
      ),
      verdict: v.pipe(
        v.picklist(['VERDICT_UNSPECIFIED', 'PASS', 'PARTIAL', 'FAIL', 'NEUTRAL']),
        v.description('High-level mobile-usability inspection result for this URL.'),
      ),
    }),
  ),
  v.description('Mobile-usability inspection results.'),
)

export type MobileUsabilityInspectionResult = v.InferOutput<
  typeof MobileUsabilityInspectionResultSchema
>

export const RichResultsInspectionResultSchema = v.pipe(
  v.partial(
    v.object({
      detectedItems: v.pipe(
        v.array(DetectedItemsSchema),
        v.description(
          'A list of zero or more rich results detected on this page. Rich results that cannot even be parsed due to syntactic issues will not be listed here.',
        ),
      ),
      verdict: v.pipe(
        v.picklist(['VERDICT_UNSPECIFIED', 'PASS', 'PARTIAL', 'FAIL', 'NEUTRAL']),
        v.description('High-level rich results inspection result for this URL.'),
      ),
    }),
  ),
  v.description('Rich-Results inspection result, including any rich results found at this URL.'),
)

export type RichResultsInspectionResult = v.InferOutput<typeof RichResultsInspectionResultSchema>

export const UrlInspectionResultSchema = v.pipe(
  v.partial(
    v.object({
      ampResult: v.pipe(
        AmpInspectionResultSchema,
        v.description('Result of the AMP analysis. Absent if the page is not an AMP page.'),
      ),
      indexStatusResult: v.pipe(
        IndexStatusInspectionResultSchema,
        v.description('Result of the index status analysis.'),
      ),
      inspectionResultLink: v.pipe(
        v.string(),
        v.description('Link to Search Console URL inspection.'),
      ),
      mobileUsabilityResult: v.pipe(
        MobileUsabilityInspectionResultSchema,
        v.description('Result of the Mobile usability analysis.'),
      ),
      richResultsResult: v.pipe(
        RichResultsInspectionResultSchema,
        v.description(
          'Result of the Rich Results analysis. Absent if there are no rich results found.',
        ),
      ),
    }),
  ),
  v.description('URL inspection result, including all inspection results.'),
)

export type UrlInspectionResult = v.InferOutput<typeof UrlInspectionResultSchema>

export const InspectUrlIndexResponseSchema = v.pipe(
  v.partial(
    v.object({
      inspectionResult: v.pipe(UrlInspectionResultSchema, v.description('URL inspection results.')),
    }),
  ),
  v.description('Index-Status inspection response.'),
)

export type InspectUrlIndexResponse = v.InferOutput<typeof InspectUrlIndexResponseSchema>

export const MobileFriendlyIssueSchema = v.pipe(
  v.partial(
    v.object({
      rule: v.pipe(
        v.picklist([
          'MOBILE_FRIENDLY_RULE_UNSPECIFIED',
          'USES_INCOMPATIBLE_PLUGINS',
          'CONFIGURE_VIEWPORT',
          'FIXED_WIDTH_VIEWPORT',
          'SIZE_CONTENT_TO_VIEWPORT',
          'USE_LEGIBLE_FONT_SIZES',
          'TAP_TARGETS_TOO_CLOSE',
        ]),
        v.description('Rule violated.'),
      ),
    }),
  ),
  v.description('Mobile-friendly issue.'),
)

export type MobileFriendlyIssue = v.InferOutput<typeof MobileFriendlyIssueSchema>

export const ResourceIssueSchema = v.pipe(
  v.partial(
    v.object({
      blockedResource: v.pipe(
        BlockedResourceSchema,
        v.description('Describes a blocked resource issue.'),
      ),
    }),
  ),
  v.description('Information about a resource with issue.'),
)

export type ResourceIssue = v.InferOutput<typeof ResourceIssueSchema>

export const RunMobileFriendlyTestRequestSchema = v.pipe(
  v.partial(
    v.object({
      requestScreenshot: v.pipe(
        v.boolean(),
        v.description('Whether or not screenshot is requested. Default is false.'),
      ),
      url: v.pipe(v.string(), v.description('URL for inspection.')),
    }),
  ),
  v.description('Mobile-friendly test request.'),
)

export type RunMobileFriendlyTestRequest = v.InferOutput<typeof RunMobileFriendlyTestRequestSchema>

export const TestStatusSchema = v.pipe(
  v.partial(
    v.object({
      details: v.pipe(v.string(), v.description('Error details if applicable.')),
      status: v.pipe(
        v.picklist(['TEST_STATUS_UNSPECIFIED', 'COMPLETE', 'INTERNAL_ERROR', 'PAGE_UNREACHABLE']),
        v.description('Status of the test.'),
      ),
    }),
  ),
  v.description('Final state of the test, including error details if necessary.'),
)

export type TestStatus = v.InferOutput<typeof TestStatusSchema>

export const RunMobileFriendlyTestResponseSchema = v.pipe(
  v.partial(
    v.object({
      mobileFriendliness: v.pipe(
        v.picklist([
          'MOBILE_FRIENDLY_TEST_RESULT_UNSPECIFIED',
          'MOBILE_FRIENDLY',
          'NOT_MOBILE_FRIENDLY',
        ]),
        v.description('Test verdict, whether the page is mobile friendly or not.'),
      ),
      mobileFriendlyIssues: v.pipe(
        v.array(MobileFriendlyIssueSchema),
        v.description('List of mobile-usability issues.'),
      ),
      resourceIssues: v.pipe(
        v.array(ResourceIssueSchema),
        v.description('Information about embedded resources issues.'),
      ),
      screenshot: v.pipe(ImageSchema, v.description('Screenshot of the requested URL.')),
      testStatus: v.pipe(
        TestStatusSchema,
        v.description('Final state of the test, can be either complete or an error.'),
      ),
    }),
  ),
  v.description(
    'Mobile-friendly test response, including mobile-friendly issues and resource issues.',
  ),
)

export type RunMobileFriendlyTestResponse = v.InferOutput<
  typeof RunMobileFriendlyTestResponseSchema
>

export const SearchAnalyticsQueryRequestSchema = v.partial(
  v.object({
    aggregationType: v.pipe(
      v.picklist(['AUTO', 'BY_PROPERTY', 'BY_PAGE', 'BY_NEWS_SHOWCASE_PANEL']),
      v.description(
        '[Optional; Default is \\"auto\\"] How data is aggregated. If aggregated by property, all data for the same property is aggregated; if aggregated by page, all data is aggregated by canonical URI. If you filter or group by page, choose AUTO; otherwise you can aggregate either by property or by page, depending on how you want your data calculated; see the help documentation to learn how data is calculated differently by site versus by page. **Note:** If you group or filter by page, you cannot aggregate by property. If you specify any value other than AUTO, the aggregation type in the result will match the requested type, or if you request an invalid type, you will get an error. The API will never change your aggregation type if the requested type is invalid.',
      ),
    ),
    dataState: v.pipe(
      v.picklist(['DATA_STATE_UNSPECIFIED', 'FINAL', 'ALL']),
      v.description(
        'The data state to be fetched, can be full or all, the latter including full and partial data.',
      ),
    ),
    dimensionFilterGroups: v.pipe(
      v.array(ApiDimensionFilterGroupSchema),
      v.description(
        '[Optional] Zero or more filters to apply to the dimension grouping values; for example, \'query contains \\"buy\\"\' to see only data where the query string contains the substring \\"buy\\" (not case-sensitive). You can filter by a dimension without grouping by it.',
      ),
    ),
    dimensions: v.pipe(
      v.array(v.picklist(['DATE', 'QUERY', 'PAGE', 'COUNTRY', 'DEVICE', 'SEARCH_APPEARANCE'])),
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
        '[Optional; Default is 1000] The maximum number of rows to return. Must be a number from 1 to 25,000 (inclusive).',
      ),
    ),
    searchType: v.pipe(
      v.picklist(['WEB', 'IMAGE', 'VIDEO', 'NEWS', 'DISCOVER', 'GOOGLE_NEWS']),
      v.description('[Optional; Default is \\"web\\"] The search type to filter for.'),
    ),
    startDate: v.pipe(
      v.string(),
      v.description(
        ' [Required] Start date of the requested date range, in YYYY-MM-DD format, in PST time (UTC - 8:00). Must be less than or equal to the end date. This value is included in the range.',
      ),
    ),
    startRow: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        '[Optional; Default is 0] Zero-based index of the first row in the response. Must be a non-negative number.',
      ),
    ),
    type: v.pipe(
      v.picklist(['WEB', 'IMAGE', 'VIDEO', 'NEWS', 'DISCOVER', 'GOOGLE_NEWS']),
      v.description(
        'Optional. [Optional; Default is \\"web\\"] Type of report: search type, or either Discover or Gnews.',
      ),
    ),
  }),
)

export type SearchAnalyticsQueryRequest = v.InferOutput<typeof SearchAnalyticsQueryRequestSchema>

export const SearchAnalyticsQueryResponseSchema = v.pipe(
  v.partial(
    v.object({
      responseAggregationType: v.pipe(
        v.picklist(['AUTO', 'BY_PROPERTY', 'BY_PAGE', 'BY_NEWS_SHOWCASE_PANEL']),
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
        v.description('*Deprecated; do not use.*'),
        v.metadata({ deprecated: true }),
      ),
      submitted: v.pipe(
        v.string(),
        v.description('The number of URLs in the sitemap (of the content type).'),
      ),
      type: v.pipe(
        v.picklist([
          'WEB',
          'IMAGE',
          'VIDEO',
          'NEWS',
          'MOBILE',
          'ANDROID_APP',
          'PATTERN',
          'IOS_APP',
          'DATA_FEED_ELEMENT',
        ]),
        v.description('The specific type of content in this sitemap. For example: `web`.'),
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
        v.string(),
        v.description(
          'Date & time in which this sitemap was last downloaded. Date format is in RFC 3339 format (yyyy-mm-dd).',
        ),
      ),
      lastSubmitted: v.pipe(
        v.string(),
        v.description(
          'Date & time in which this sitemap was submitted. Date format is in RFC 3339 format (yyyy-mm-dd).',
        ),
      ),
      path: v.pipe(v.string(), v.description('The url of the sitemap.')),
      type: v.pipe(
        v.picklist([
          'NOT_SITEMAP',
          'URL_LIST',
          'SITEMAP',
          'RSS_FEED',
          'ATOM_FEED',
          'PATTERN_SITEMAP',
          'OCEANFRONT',
        ]),
        v.description('The type of the sitemap. For example: `rssFeed`.'),
      ),
      warnings: v.pipe(
        v.string(),
        v.description(
          'Number of warnings for the sitemap. These are generally non-critical issues with URLs in the sitemaps.',
        ),
      ),
    }),
  ),
  v.description(
    'Contains detailed information about a specific URL submitted as a [sitemap](https://support.google.com/webmasters/answer/156184).',
  ),
)

export type WmxSitemap = v.InferOutput<typeof WmxSitemapSchema>

export const SitemapsListResponseSchema = v.pipe(
  v.partial(
    v.object({
      sitemap: v.pipe(
        v.array(WmxSitemapSchema),
        v.description(
          'Contains detailed information about a specific URL submitted as a [sitemap](https://support.google.com/webmasters/answer/156184).',
        ),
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
        v.picklist([
          'SITE_PERMISSION_LEVEL_UNSPECIFIED',
          'SITE_OWNER',
          'SITE_FULL_USER',
          'SITE_RESTRICTED_USER',
          'SITE_UNVERIFIED_USER',
        ]),
        v.description("The user's permission level for the site."),
      ),
      siteUrl: v.pipe(v.string(), v.description('The URL of the site.')),
    }),
  ),
  v.description(
    'Contains permission level information about a Search Console site. For more information, see [Permissions in Search Console](https://support.google.com/webmasters/answer/2451999).',
  ),
)

export type WmxSite = v.InferOutput<typeof WmxSiteSchema>

export const SitesListResponseSchema = v.pipe(
  v.partial(
    v.object({
      siteEntry: v.pipe(
        v.array(WmxSiteSchema),
        v.description(
          'Contains permission level information about a Search Console site. For more information, see [Permissions in Search Console](https://support.google.com/webmasters/answer/2451999).',
        ),
      ),
    }),
  ),
  v.description('List of sites with access level information.'),
)

export type SitesListResponse = v.InferOutput<typeof SitesListResponseSchema>

export const XgafvParamsSchema = v.picklist(['1', '2'])
export const AccessTokenParamsSchema = v.string()
export const AltParamsSchema = v.picklist(['json', 'media', 'proto'])
export const CallbackParamsSchema = v.string()
export const FieldsParamsSchema = v.string()
export const KeyParamsSchema = v.string()
export const OauthTokenParamsSchema = v.string()
export const PrettyPrintParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const QuotaUserParamsSchema = v.string()
export const UploadTypeParamsSchema = v.string()
export const UploadProtocolParamsSchema = v.string()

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

export const postV1UrlInspectionIndexInspectHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: InspectUrlIndexRequestSchema,
  response: InspectUrlIndexResponseSchema,
})

export const postV1UrlTestingToolsMobileFriendlyTestRunHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: RunMobileFriendlyTestRequestSchema,
  response: RunMobileFriendlyTestResponseSchema,
})

export const getWebmastersV3SitesHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: SitesListResponseSchema,
})

export const getWebmastersV3SitesSiteUrlHandler = defineHandler({
  param: v.object({ siteUrl: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: WmxSiteSchema,
})

export const putWebmastersV3SitesSiteUrlHandler = defineHandler({
  param: v.object({ siteUrl: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
})

export const deleteWebmastersV3SitesSiteUrlHandler = defineHandler({
  param: v.object({ siteUrl: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
})

export const postWebmastersV3SitesSiteUrlSearchAnalyticsQueryHandler = defineHandler({
  param: v.object({ siteUrl: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: SearchAnalyticsQueryRequestSchema,
  response: SearchAnalyticsQueryResponseSchema,
})

export const getWebmastersV3SitesSiteUrlSitemapsHandler = defineHandler({
  param: v.object({ siteUrl: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      sitemapIndex: v.string(),
    }),
  ),
  response: SitemapsListResponseSchema,
})

export const getWebmastersV3SitesSiteUrlSitemapsFeedpathHandler = defineHandler({
  param: v.object({ siteUrl: v.string(), feedpath: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: WmxSitemapSchema,
})

export const putWebmastersV3SitesSiteUrlSitemapsFeedpathHandler = defineHandler({
  param: v.object({ siteUrl: v.string(), feedpath: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
})

export const deleteWebmastersV3SitesSiteUrlSitemapsFeedpathHandler = defineHandler({
  param: v.object({ siteUrl: v.string(), feedpath: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
})
