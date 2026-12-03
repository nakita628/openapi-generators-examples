import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const AmpIssueSchema = Schema.Struct({
  issueMessage: Schema.optionalKey(
    Schema.String.annotate({ description: 'Brief description of this issue.' }),
  ),
  severity: Schema.optionalKey(
    Schema.Literals(['SEVERITY_UNSPECIFIED', 'WARNING', 'ERROR']).annotate({
      description: 'Severity of this issue: WARNING or ERROR.',
    }),
  ),
}).annotate({ description: 'AMP issue.' })

export type AmpIssue = Schema.Schema.Type<typeof AmpIssueSchema>

export const AmpInspectionResultSchema = Schema.Struct({
  ampIndexStatusVerdict: Schema.optionalKey(
    Schema.Literals(['VERDICT_UNSPECIFIED', 'PASS', 'PARTIAL', 'FAIL', 'NEUTRAL']).annotate({
      description: 'Index status of the AMP URL.',
    }),
  ),
  ampUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'URL of the AMP that was inspected. If the submitted URL is a desktop page that refers to an AMP version, the AMP version will be inspected.',
    }),
  ),
  indexingState: Schema.optionalKey(
    Schema.Literals([
      'AMP_INDEXING_STATE_UNSPECIFIED',
      'AMP_INDEXING_ALLOWED',
      'BLOCKED_DUE_TO_NOINDEX',
      'BLOCKED_DUE_TO_EXPIRED_UNAVAILABLE_AFTER',
    ]).annotate({ description: 'Whether or not the page blocks indexing through a noindex rule.' }),
  ),
  issues: Schema.optionalKey(
    Schema.Array(AmpIssueSchema).annotate({
      description: 'A list of zero or more AMP issues found for the inspected URL.',
    }),
  ),
  lastCrawlTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Last time this AMP version was crawled by Google. Absent if the URL was never crawled successfully.',
    }),
  ),
  pageFetchState: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'Whether or not Google could fetch the AMP.' }),
  ),
  robotsTxtState: Schema.optionalKey(
    Schema.Literals(['ROBOTS_TXT_STATE_UNSPECIFIED', 'ALLOWED', 'DISALLOWED']).annotate({
      description: 'Whether or not the page is blocked to Google by a robots.txt rule.',
    }),
  ),
  verdict: Schema.optionalKey(
    Schema.Literals(['VERDICT_UNSPECIFIED', 'PASS', 'PARTIAL', 'FAIL', 'NEUTRAL']).annotate({
      description:
        'The status of the most severe error on the page. If a page has both warnings and errors, the page status is error. Error status means the page cannot be shown in Search results.',
    }),
  ),
}).annotate({
  description:
    "AMP inspection result of the live page or the current information from Google's index, depending on whether you requested a live inspection or not.",
})

export type AmpInspectionResult = Schema.Schema.Type<typeof AmpInspectionResultSchema>

export const ApiDataRowSchema = Schema.Struct({
  clicks: Schema.optionalKey(Schema.Number),
  ctr: Schema.optionalKey(Schema.Number),
  impressions: Schema.optionalKey(Schema.Number),
  keys: Schema.optionalKey(Schema.Array(Schema.String)),
  position: Schema.optionalKey(Schema.Number),
})

export type ApiDataRow = Schema.Schema.Type<typeof ApiDataRowSchema>

export const ApiDimensionFilterSchema = Schema.Struct({
  dimension: Schema.optionalKey(
    Schema.Literals(['QUERY', 'PAGE', 'COUNTRY', 'DEVICE', 'SEARCH_APPEARANCE']),
  ),
  expression: Schema.optionalKey(Schema.String),
  operator: Schema.optionalKey(
    Schema.Literals([
      'EQUALS',
      'NOT_EQUALS',
      'CONTAINS',
      'NOT_CONTAINS',
      'INCLUDING_REGEX',
      'EXCLUDING_REGEX',
    ]),
  ),
}).annotate({
  description:
    "A filter test to be applied to each row in the data set, where a match can return the row. Filters are string comparisons, and values and dimension names are not case-sensitive. Individual filters are either AND'ed or OR'ed within their parent filter group, according to the group's group type. You do not need to group by a specified dimension to filter against it.",
})

export type ApiDimensionFilter = Schema.Schema.Type<typeof ApiDimensionFilterSchema>

export const ApiDimensionFilterGroupSchema = Schema.Struct({
  filters: Schema.optionalKey(Schema.Array(ApiDimensionFilterSchema)),
  groupType: Schema.optionalKey(Schema.Literal('AND')),
}).annotate({
  description:
    "A set of dimension value filters to test against each row. Only rows that pass all filter groups will be returned. All results within a filter group are either AND'ed or OR'ed together, depending on the group type selected. All filter groups are AND'ed together.",
})

export type ApiDimensionFilterGroup = Schema.Schema.Type<typeof ApiDimensionFilterGroupSchema>

export const BlockedResourceSchema = Schema.Struct({
  url: Schema.optionalKey(Schema.String.annotate({ description: 'URL of the blocked resource.' })),
}).annotate({ description: 'Blocked resource.' })

export type BlockedResource = Schema.Schema.Type<typeof BlockedResourceSchema>

export const RichResultsIssueSchema = Schema.Struct({
  issueMessage: Schema.optionalKey(
    Schema.String.annotate({ description: 'Rich Results issue type.' }),
  ),
  severity: Schema.optionalKey(
    Schema.Literals(['SEVERITY_UNSPECIFIED', 'WARNING', 'ERROR']).annotate({
      description:
        'Severity of this issue: WARNING, or ERROR. Items with an issue of status ERROR cannot appear with rich result features in Google Search results.',
    }),
  ),
}).annotate({
  description:
    'Severity and status of a single issue affecting a single rich result instance on a page.',
})

export type RichResultsIssue = Schema.Schema.Type<typeof RichResultsIssueSchema>

export const ItemSchema = Schema.Struct({
  issues: Schema.optionalKey(
    Schema.Array(RichResultsIssueSchema).annotate({
      description: 'A list of zero or more rich result issues found for this instance.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The user-provided name of this item.' }),
  ),
}).annotate({ description: 'A specific rich result found on the page.' })

export type Item = Schema.Schema.Type<typeof ItemSchema>

export const DetectedItemsSchema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(ItemSchema).annotate({ description: 'List of Rich Results items.' }),
  ),
  richResultType: Schema.optionalKey(Schema.String.annotate({ description: 'Rich Results type' })),
}).annotate({ description: 'Rich Results items grouped by type.' })

export type DetectedItems = Schema.Schema.Type<typeof DetectedItemsSchema>

export const ImageSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Image data in format determined by the mime type. Currently, the format will always be "image/png", but this might change in the future.',
    }),
  ),
  mimeType: Schema.optionalKey(
    Schema.String.annotate({ description: 'The mime-type of the image data.' }),
  ),
}).annotate({ description: 'Describe image data.' })

export type Image = Schema.Schema.Type<typeof ImageSchema>

export const IndexStatusInspectionResultSchema = Schema.Struct({
  coverageState: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Could Google find and index the page. More details about page indexing appear in 'indexing_state'.",
    }),
  ),
  crawledAs: Schema.optionalKey(
    Schema.Literals(['CRAWLING_USER_AGENT_UNSPECIFIED', 'DESKTOP', 'MOBILE']).annotate({
      description: 'Primary crawler that was used by Google to crawl your site.',
    }),
  ),
  googleCanonical: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The URL of the page that Google selected as canonical. If the page was not indexed, this field is absent.',
    }),
  ),
  indexingState: Schema.optionalKey(
    Schema.Literals([
      'INDEXING_STATE_UNSPECIFIED',
      'INDEXING_ALLOWED',
      'BLOCKED_BY_META_TAG',
      'BLOCKED_BY_HTTP_HEADER',
      'BLOCKED_BY_ROBOTS_TXT',
    ]).annotate({ description: 'Whether or not the page blocks indexing through a noindex rule.' }),
  ),
  lastCrawlTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Last time this URL was crawled by Google using the [primary crawler](https://support.google.com/webmasters/answer/7440203#primary_crawler). Absent if the URL was never crawled successfully.',
    }),
  ),
  pageFetchState: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        'Whether or not Google could retrieve the page from your server. Equivalent to ["page fetch"](https://support.google.com/webmasters/answer/9012289#index_coverage) in the URL inspection report.',
    }),
  ),
  referringUrls: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'URLs that link to the inspected URL, directly and indirectly.',
    }),
  ),
  robotsTxtState: Schema.optionalKey(
    Schema.Literals(['ROBOTS_TXT_STATE_UNSPECIFIED', 'ALLOWED', 'DISALLOWED']).annotate({
      description: 'Whether or not the page is blocked to Google by a robots.txt rule.',
    }),
  ),
  sitemap: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Any sitemaps that this URL was listed in, as known by Google. Not guaranteed to be an exhaustive list, especially if Google did not discover this URL through a sitemap. Absent if no sitemaps were found.',
    }),
  ),
  userCanonical: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The URL that your page or site [declares as canonical](https://developers.google.com/search/docs/advanced/crawling/consolidate-duplicate-urls?#define-canonical). If you did not declare a canonical URL, this field is absent.',
    }),
  ),
  verdict: Schema.optionalKey(
    Schema.Literals(['VERDICT_UNSPECIFIED', 'PASS', 'PARTIAL', 'FAIL', 'NEUTRAL']).annotate({
      description:
        'High level verdict about whether the URL *is* indexed (indexed status), or *can be* indexed (live inspection).',
    }),
  ),
}).annotate({
  description:
    "Results of index status inspection for either the live page or the version in Google's index, depending on whether you requested a live inspection or not. For more information, see the [Index coverage report documentation](https://support.google.com/webmasters/answer/7440203).",
})

export type IndexStatusInspectionResult = Schema.Schema.Type<
  typeof IndexStatusInspectionResultSchema
>

export const InspectUrlIndexRequestSchema = Schema.Struct({
  inspectionUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. URL to inspect. Must be under the property specified in "site_url".',
    }),
  ),
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. An [IETF BCP-47](https://en.wikipedia.org/wiki/IETF_language_tag) language code representing the requested language for translated issue messages, e.g. "en-US", "or "de-CH". Default value is "en-US".',
    }),
  ),
  siteUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The URL of the property as defined in Search Console. **Examples:** `http://www.example.com/` for a URL-prefix property, or `sc-domain:example.com` for a Domain property.',
    }),
  ),
}).annotate({ description: 'Index inspection request.' })

export type InspectUrlIndexRequest = Schema.Schema.Type<typeof InspectUrlIndexRequestSchema>

export const MobileUsabilityIssueSchema = Schema.Struct({
  issueType: Schema.optionalKey(
    Schema.Literals([
      'MOBILE_USABILITY_ISSUE_TYPE_UNSPECIFIED',
      'USES_INCOMPATIBLE_PLUGINS',
      'CONFIGURE_VIEWPORT',
      'FIXED_WIDTH_VIEWPORT',
      'SIZE_CONTENT_TO_VIEWPORT',
      'USE_LEGIBLE_FONT_SIZES',
      'TAP_TARGETS_TOO_CLOSE',
    ]).annotate({ description: 'Mobile-usability issue type.' }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'Additional information regarding the issue.' }),
  ),
  severity: Schema.optionalKey(
    Schema.Literals(['SEVERITY_UNSPECIFIED', 'WARNING', 'ERROR']).annotate({
      description: 'Not returned; reserved for future use.',
    }),
  ),
}).annotate({ description: 'Mobile-usability issue.' })

export type MobileUsabilityIssue = Schema.Schema.Type<typeof MobileUsabilityIssueSchema>

export const MobileUsabilityInspectionResultSchema = Schema.Struct({
  issues: Schema.optionalKey(
    Schema.Array(MobileUsabilityIssueSchema).annotate({
      description: 'A list of zero or more mobile-usability issues detected for this URL.',
    }),
  ),
  verdict: Schema.optionalKey(
    Schema.Literals(['VERDICT_UNSPECIFIED', 'PASS', 'PARTIAL', 'FAIL', 'NEUTRAL']).annotate({
      description: 'High-level mobile-usability inspection result for this URL.',
    }),
  ),
}).annotate({ description: 'Mobile-usability inspection results.' })

export type MobileUsabilityInspectionResult = Schema.Schema.Type<
  typeof MobileUsabilityInspectionResultSchema
>

export const RichResultsInspectionResultSchema = Schema.Struct({
  detectedItems: Schema.optionalKey(
    Schema.Array(DetectedItemsSchema).annotate({
      description:
        'A list of zero or more rich results detected on this page. Rich results that cannot even be parsed due to syntactic issues will not be listed here.',
    }),
  ),
  verdict: Schema.optionalKey(
    Schema.Literals(['VERDICT_UNSPECIFIED', 'PASS', 'PARTIAL', 'FAIL', 'NEUTRAL']).annotate({
      description: 'High-level rich results inspection result for this URL.',
    }),
  ),
}).annotate({
  description: 'Rich-Results inspection result, including any rich results found at this URL.',
})

export type RichResultsInspectionResult = Schema.Schema.Type<
  typeof RichResultsInspectionResultSchema
>

export const UrlInspectionResultSchema = Schema.Struct({
  ampResult: Schema.optionalKey(
    AmpInspectionResultSchema.annotate({
      description: 'Result of the AMP analysis. Absent if the page is not an AMP page.',
    }),
  ),
  indexStatusResult: Schema.optionalKey(
    IndexStatusInspectionResultSchema.annotate({
      description: 'Result of the index status analysis.',
    }),
  ),
  inspectionResultLink: Schema.optionalKey(
    Schema.String.annotate({ description: 'Link to Search Console URL inspection.' }),
  ),
  mobileUsabilityResult: Schema.optionalKey(
    MobileUsabilityInspectionResultSchema.annotate({
      description: 'Result of the Mobile usability analysis.',
    }),
  ),
  richResultsResult: Schema.optionalKey(
    RichResultsInspectionResultSchema.annotate({
      description:
        'Result of the Rich Results analysis. Absent if there are no rich results found.',
    }),
  ),
}).annotate({ description: 'URL inspection result, including all inspection results.' })

export type UrlInspectionResult = Schema.Schema.Type<typeof UrlInspectionResultSchema>

export const InspectUrlIndexResponseSchema = Schema.Struct({
  inspectionResult: Schema.optionalKey(
    UrlInspectionResultSchema.annotate({ description: 'URL inspection results.' }),
  ),
}).annotate({ description: 'Index-Status inspection response.' })

export type InspectUrlIndexResponse = Schema.Schema.Type<typeof InspectUrlIndexResponseSchema>

export const MobileFriendlyIssueSchema = Schema.Struct({
  rule: Schema.optionalKey(
    Schema.Literals([
      'MOBILE_FRIENDLY_RULE_UNSPECIFIED',
      'USES_INCOMPATIBLE_PLUGINS',
      'CONFIGURE_VIEWPORT',
      'FIXED_WIDTH_VIEWPORT',
      'SIZE_CONTENT_TO_VIEWPORT',
      'USE_LEGIBLE_FONT_SIZES',
      'TAP_TARGETS_TOO_CLOSE',
    ]).annotate({ description: 'Rule violated.' }),
  ),
}).annotate({ description: 'Mobile-friendly issue.' })

export type MobileFriendlyIssue = Schema.Schema.Type<typeof MobileFriendlyIssueSchema>

export const ResourceIssueSchema = Schema.Struct({
  blockedResource: Schema.optionalKey(
    BlockedResourceSchema.annotate({ description: 'Describes a blocked resource issue.' }),
  ),
}).annotate({ description: 'Information about a resource with issue.' })

export type ResourceIssue = Schema.Schema.Type<typeof ResourceIssueSchema>

export const RunMobileFriendlyTestRequestSchema = Schema.Struct({
  requestScreenshot: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether or not screenshot is requested. Default is false.',
    }),
  ),
  url: Schema.optionalKey(Schema.String.annotate({ description: 'URL for inspection.' })),
}).annotate({ description: 'Mobile-friendly test request.' })

export type RunMobileFriendlyTestRequest = Schema.Schema.Type<
  typeof RunMobileFriendlyTestRequestSchema
>

export const TestStatusSchema = Schema.Struct({
  details: Schema.optionalKey(
    Schema.String.annotate({ description: 'Error details if applicable.' }),
  ),
  status: Schema.optionalKey(
    Schema.Literals([
      'TEST_STATUS_UNSPECIFIED',
      'COMPLETE',
      'INTERNAL_ERROR',
      'PAGE_UNREACHABLE',
    ]).annotate({ description: 'Status of the test.' }),
  ),
}).annotate({ description: 'Final state of the test, including error details if necessary.' })

export type TestStatus = Schema.Schema.Type<typeof TestStatusSchema>

export const RunMobileFriendlyTestResponseSchema = Schema.Struct({
  mobileFriendliness: Schema.optionalKey(
    Schema.Literals([
      'MOBILE_FRIENDLY_TEST_RESULT_UNSPECIFIED',
      'MOBILE_FRIENDLY',
      'NOT_MOBILE_FRIENDLY',
    ]).annotate({ description: 'Test verdict, whether the page is mobile friendly or not.' }),
  ),
  mobileFriendlyIssues: Schema.optionalKey(
    Schema.Array(MobileFriendlyIssueSchema).annotate({
      description: 'List of mobile-usability issues.',
    }),
  ),
  resourceIssues: Schema.optionalKey(
    Schema.Array(ResourceIssueSchema).annotate({
      description: 'Information about embedded resources issues.',
    }),
  ),
  screenshot: Schema.optionalKey(
    ImageSchema.annotate({ description: 'Screenshot of the requested URL.' }),
  ),
  testStatus: Schema.optionalKey(
    TestStatusSchema.annotate({
      description: 'Final state of the test, can be either complete or an error.',
    }),
  ),
}).annotate({
  description:
    'Mobile-friendly test response, including mobile-friendly issues and resource issues.',
})

export type RunMobileFriendlyTestResponse = Schema.Schema.Type<
  typeof RunMobileFriendlyTestResponseSchema
>

export const SearchAnalyticsQueryRequestSchema = Schema.Struct({
  aggregationType: Schema.optionalKey(
    Schema.Literals(['AUTO', 'BY_PROPERTY', 'BY_PAGE', 'BY_NEWS_SHOWCASE_PANEL']).annotate({
      description:
        '[Optional; Default is \\"auto\\"] How data is aggregated. If aggregated by property, all data for the same property is aggregated; if aggregated by page, all data is aggregated by canonical URI. If you filter or group by page, choose AUTO; otherwise you can aggregate either by property or by page, depending on how you want your data calculated; see the help documentation to learn how data is calculated differently by site versus by page. **Note:** If you group or filter by page, you cannot aggregate by property. If you specify any value other than AUTO, the aggregation type in the result will match the requested type, or if you request an invalid type, you will get an error. The API will never change your aggregation type if the requested type is invalid.',
    }),
  ),
  dataState: Schema.optionalKey(
    Schema.Literals(['DATA_STATE_UNSPECIFIED', 'FINAL', 'ALL']).annotate({
      description:
        'The data state to be fetched, can be full or all, the latter including full and partial data.',
    }),
  ),
  dimensionFilterGroups: Schema.optionalKey(
    Schema.Array(ApiDimensionFilterGroupSchema).annotate({
      description:
        '[Optional] Zero or more filters to apply to the dimension grouping values; for example, \'query contains \\"buy\\"\' to see only data where the query string contains the substring \\"buy\\" (not case-sensitive). You can filter by a dimension without grouping by it.',
    }),
  ),
  dimensions: Schema.optionalKey(
    Schema.Array(
      Schema.Literals(['DATE', 'QUERY', 'PAGE', 'COUNTRY', 'DEVICE', 'SEARCH_APPEARANCE']),
    ).annotate({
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
        '[Optional; Default is 1000] The maximum number of rows to return. Must be a number from 1 to 25,000 (inclusive).',
    }),
  ),
  searchType: Schema.optionalKey(
    Schema.Literals(['WEB', 'IMAGE', 'VIDEO', 'NEWS', 'DISCOVER', 'GOOGLE_NEWS']).annotate({
      description: '[Optional; Default is \\"web\\"] The search type to filter for.',
    }),
  ),
  startDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        ' [Required] Start date of the requested date range, in YYYY-MM-DD format, in PST time (UTC - 8:00). Must be less than or equal to the end date. This value is included in the range.',
    }),
  ),
  startRow: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        '[Optional; Default is 0] Zero-based index of the first row in the response. Must be a non-negative number.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['WEB', 'IMAGE', 'VIDEO', 'NEWS', 'DISCOVER', 'GOOGLE_NEWS']).annotate({
      description:
        'Optional. [Optional; Default is \\"web\\"] Type of report: search type, or either Discover or Gnews.',
    }),
  ),
})

export type SearchAnalyticsQueryRequest = Schema.Schema.Type<
  typeof SearchAnalyticsQueryRequestSchema
>

export const SearchAnalyticsQueryResponseSchema = Schema.Struct({
  responseAggregationType: Schema.optionalKey(
    Schema.Literals(['AUTO', 'BY_PROPERTY', 'BY_PAGE', 'BY_NEWS_SHOWCASE_PANEL']).annotate({
      description: 'How the results were aggregated.',
    }),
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
      description: '*Deprecated; do not use.*',
      jsonSchemaDeprecated: true,
    }),
  ),
  submitted: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The number of URLs in the sitemap (of the content type).',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'WEB',
      'IMAGE',
      'VIDEO',
      'NEWS',
      'MOBILE',
      'ANDROID_APP',
      'PATTERN',
      'IOS_APP',
      'DATA_FEED_ELEMENT',
    ]).annotate({
      description: 'The specific type of content in this sitemap. For example: `web`.',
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
    Schema.String.annotate({
      description:
        'Date & time in which this sitemap was last downloaded. Date format is in RFC 3339 format (yyyy-mm-dd).',
    }),
  ),
  lastSubmitted: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Date & time in which this sitemap was submitted. Date format is in RFC 3339 format (yyyy-mm-dd).',
    }),
  ),
  path: Schema.optionalKey(Schema.String.annotate({ description: 'The url of the sitemap.' })),
  type: Schema.optionalKey(
    Schema.Literals([
      'NOT_SITEMAP',
      'URL_LIST',
      'SITEMAP',
      'RSS_FEED',
      'ATOM_FEED',
      'PATTERN_SITEMAP',
      'OCEANFRONT',
    ]).annotate({ description: 'The type of the sitemap. For example: `rssFeed`.' }),
  ),
  warnings: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Number of warnings for the sitemap. These are generally non-critical issues with URLs in the sitemaps.',
    }),
  ),
}).annotate({
  description:
    'Contains detailed information about a specific URL submitted as a [sitemap](https://support.google.com/webmasters/answer/156184).',
})

export type WmxSitemap = Schema.Schema.Type<typeof WmxSitemapSchema>

export const SitemapsListResponseSchema = Schema.Struct({
  sitemap: Schema.optionalKey(
    Schema.Array(WmxSitemapSchema).annotate({
      description:
        'Contains detailed information about a specific URL submitted as a [sitemap](https://support.google.com/webmasters/answer/156184).',
    }),
  ),
}).annotate({ description: 'List of sitemaps.' })

export type SitemapsListResponse = Schema.Schema.Type<typeof SitemapsListResponseSchema>

export const WmxSiteSchema = Schema.Struct({
  permissionLevel: Schema.optionalKey(
    Schema.Literals([
      'SITE_PERMISSION_LEVEL_UNSPECIFIED',
      'SITE_OWNER',
      'SITE_FULL_USER',
      'SITE_RESTRICTED_USER',
      'SITE_UNVERIFIED_USER',
    ]).annotate({ description: "The user's permission level for the site." }),
  ),
  siteUrl: Schema.optionalKey(Schema.String.annotate({ description: 'The URL of the site.' })),
}).annotate({
  description:
    'Contains permission level information about a Search Console site. For more information, see [Permissions in Search Console](https://support.google.com/webmasters/answer/2451999).',
})

export type WmxSite = Schema.Schema.Type<typeof WmxSiteSchema>

export const SitesListResponseSchema = Schema.Struct({
  siteEntry: Schema.optionalKey(
    Schema.Array(WmxSiteSchema).annotate({
      description:
        'Contains permission level information about a Search Console site. For more information, see [Permissions in Search Console](https://support.google.com/webmasters/answer/2451999).',
    }),
  ),
}).annotate({ description: 'List of sites with access level information.' })

export type SitesListResponse = Schema.Schema.Type<typeof SitesListResponseSchema>

export const XgafvParamsSchema = Schema.Literals(['1', '2'])
export const AccessTokenParamsSchema = Schema.String
export const AltParamsSchema = Schema.Literals(['json', 'media', 'proto'])
export const CallbackParamsSchema = Schema.String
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
export const UploadTypeParamsSchema = Schema.String
export const UploadProtocolParamsSchema = Schema.String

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
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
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
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(InspectUrlIndexRequestSchema),
  response: Schema.toStandardSchemaV1(InspectUrlIndexResponseSchema),
})

export const postV1UrlTestingToolsMobileFriendlyTestRunHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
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
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(RunMobileFriendlyTestRequestSchema),
  response: Schema.toStandardSchemaV1(RunMobileFriendlyTestResponseSchema),
})

export const getWebmastersV3SitesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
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
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(SitesListResponseSchema),
})

export const getWebmastersV3SitesSiteUrlHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ siteUrl: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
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
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(WmxSiteSchema),
})

export const putWebmastersV3SitesSiteUrlHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ siteUrl: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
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
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const deleteWebmastersV3SitesSiteUrlHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ siteUrl: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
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
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postWebmastersV3SitesSiteUrlSearchAnalyticsQueryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ siteUrl: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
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
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(SearchAnalyticsQueryRequestSchema),
  response: Schema.toStandardSchemaV1(SearchAnalyticsQueryResponseSchema),
})

export const getWebmastersV3SitesSiteUrlSitemapsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ siteUrl: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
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
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      sitemapIndex: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(SitemapsListResponseSchema),
})

export const getWebmastersV3SitesSiteUrlSitemapsFeedpathHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ siteUrl: Schema.String, feedpath: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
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
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(WmxSitemapSchema),
})

export const putWebmastersV3SitesSiteUrlSitemapsFeedpathHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ siteUrl: Schema.String, feedpath: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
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
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const deleteWebmastersV3SitesSiteUrlSitemapsFeedpathHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ siteUrl: Schema.String, feedpath: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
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
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
})
