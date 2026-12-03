import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AmpIssueSchema = type({
  'issueMessage?': type('string').describe('Brief description of this issue.'),
  'severity?': type("'SEVERITY_UNSPECIFIED' | 'WARNING' | 'ERROR'").describe(
    'Severity of this issue: WARNING or ERROR.',
  ),
}).describe('AMP issue.')

export type AmpIssue = typeof AmpIssueSchema.infer

export const AmpInspectionResultSchema = type({
  'ampIndexStatusVerdict?': type(
    "'VERDICT_UNSPECIFIED' | 'PASS' | 'PARTIAL' | 'FAIL' | 'NEUTRAL'",
  ).describe('Index status of the AMP URL.'),
  'ampUrl?': type('string').describe(
    'URL of the AMP that was inspected. If the submitted URL is a desktop page that refers to an AMP version, the AMP version will be inspected.',
  ),
  'indexingState?': type(
    "'AMP_INDEXING_STATE_UNSPECIFIED' | 'AMP_INDEXING_ALLOWED' | 'BLOCKED_DUE_TO_NOINDEX' | 'BLOCKED_DUE_TO_EXPIRED_UNAVAILABLE_AFTER'",
  ).describe('Whether or not the page blocks indexing through a noindex rule.'),
  'issues?': type(AmpIssueSchema)
    .array()
    .describe('A list of zero or more AMP issues found for the inspected URL.'),
  'lastCrawlTime?': type('string').describe(
    'Last time this AMP version was crawled by Google. Absent if the URL was never crawled successfully.',
  ),
  'pageFetchState?': type(
    "'PAGE_FETCH_STATE_UNSPECIFIED' | 'SUCCESSFUL' | 'SOFT_404' | 'BLOCKED_ROBOTS_TXT' | 'NOT_FOUND' | 'ACCESS_DENIED' | 'SERVER_ERROR' | 'REDIRECT_ERROR' | 'ACCESS_FORBIDDEN' | 'BLOCKED_4XX' | 'INTERNAL_CRAWL_ERROR' | 'INVALID_URL'",
  ).describe('Whether or not Google could fetch the AMP.'),
  'robotsTxtState?': type("'ROBOTS_TXT_STATE_UNSPECIFIED' | 'ALLOWED' | 'DISALLOWED'").describe(
    'Whether or not the page is blocked to Google by a robots.txt rule.',
  ),
  'verdict?': type("'VERDICT_UNSPECIFIED' | 'PASS' | 'PARTIAL' | 'FAIL' | 'NEUTRAL'").describe(
    'The status of the most severe error on the page. If a page has both warnings and errors, the page status is error. Error status means the page cannot be shown in Search results.',
  ),
}).describe(
  "AMP inspection result of the live page or the current information from Google's index, depending on whether you requested a live inspection or not.",
)

export type AmpInspectionResult = typeof AmpInspectionResultSchema.infer

export const ApiDataRowSchema = type({
  'clicks?': 'number',
  'ctr?': 'number',
  'impressions?': 'number',
  'keys?': 'string[]',
  'position?': 'number',
})

export type ApiDataRow = typeof ApiDataRowSchema.infer

export const ApiDimensionFilterSchema = type({
  'dimension?': "'QUERY' | 'PAGE' | 'COUNTRY' | 'DEVICE' | 'SEARCH_APPEARANCE'",
  'expression?': 'string',
  'operator?':
    "'EQUALS' | 'NOT_EQUALS' | 'CONTAINS' | 'NOT_CONTAINS' | 'INCLUDING_REGEX' | 'EXCLUDING_REGEX'",
}).describe(
  "A filter test to be applied to each row in the data set, where a match can return the row. Filters are string comparisons, and values and dimension names are not case-sensitive. Individual filters are either AND'ed or OR'ed within their parent filter group, according to the group's group type. You do not need to group by a specified dimension to filter against it.",
)

export type ApiDimensionFilter = typeof ApiDimensionFilterSchema.infer

export const ApiDimensionFilterGroupSchema = type({
  'filters?': type(ApiDimensionFilterSchema).array(),
  'groupType?': "'AND'",
}).describe(
  "A set of dimension value filters to test against each row. Only rows that pass all filter groups will be returned. All results within a filter group are either AND'ed or OR'ed together, depending on the group type selected. All filter groups are AND'ed together.",
)

export type ApiDimensionFilterGroup = typeof ApiDimensionFilterGroupSchema.infer

export const BlockedResourceSchema = type({
  'url?': type('string').describe('URL of the blocked resource.'),
}).describe('Blocked resource.')

export type BlockedResource = typeof BlockedResourceSchema.infer

export const RichResultsIssueSchema = type({
  'issueMessage?': type('string').describe('Rich Results issue type.'),
  'severity?': type("'SEVERITY_UNSPECIFIED' | 'WARNING' | 'ERROR'").describe(
    'Severity of this issue: WARNING, or ERROR. Items with an issue of status ERROR cannot appear with rich result features in Google Search results.',
  ),
}).describe(
  'Severity and status of a single issue affecting a single rich result instance on a page.',
)

export type RichResultsIssue = typeof RichResultsIssueSchema.infer

export const ItemSchema = type({
  'issues?': type(RichResultsIssueSchema)
    .array()
    .describe('A list of zero or more rich result issues found for this instance.'),
  'name?': type('string').describe('The user-provided name of this item.'),
}).describe('A specific rich result found on the page.')

export type Item = typeof ItemSchema.infer

export const DetectedItemsSchema = type({
  'items?': type(ItemSchema).array().describe('List of Rich Results items.'),
  'richResultType?': type('string').describe('Rich Results type'),
}).describe('Rich Results items grouped by type.')

export type DetectedItems = typeof DetectedItemsSchema.infer

export const ImageSchema = type({
  'data?': type('string').describe(
    'Image data in format determined by the mime type. Currently, the format will always be "image/png", but this might change in the future.',
  ),
  'mimeType?': type('string').describe('The mime-type of the image data.'),
}).describe('Describe image data.')

export type Image = typeof ImageSchema.infer

export const IndexStatusInspectionResultSchema = type({
  'coverageState?': type('string').describe(
    "Could Google find and index the page. More details about page indexing appear in 'indexing_state'.",
  ),
  'crawledAs?': type("'CRAWLING_USER_AGENT_UNSPECIFIED' | 'DESKTOP' | 'MOBILE'").describe(
    'Primary crawler that was used by Google to crawl your site.',
  ),
  'googleCanonical?': type('string').describe(
    'The URL of the page that Google selected as canonical. If the page was not indexed, this field is absent.',
  ),
  'indexingState?': type(
    "'INDEXING_STATE_UNSPECIFIED' | 'INDEXING_ALLOWED' | 'BLOCKED_BY_META_TAG' | 'BLOCKED_BY_HTTP_HEADER' | 'BLOCKED_BY_ROBOTS_TXT'",
  ).describe('Whether or not the page blocks indexing through a noindex rule.'),
  'lastCrawlTime?': type('string').describe(
    'Last time this URL was crawled by Google using the [primary crawler](https://support.google.com/webmasters/answer/7440203#primary_crawler). Absent if the URL was never crawled successfully.',
  ),
  'pageFetchState?': type(
    "'PAGE_FETCH_STATE_UNSPECIFIED' | 'SUCCESSFUL' | 'SOFT_404' | 'BLOCKED_ROBOTS_TXT' | 'NOT_FOUND' | 'ACCESS_DENIED' | 'SERVER_ERROR' | 'REDIRECT_ERROR' | 'ACCESS_FORBIDDEN' | 'BLOCKED_4XX' | 'INTERNAL_CRAWL_ERROR' | 'INVALID_URL'",
  ).describe(
    'Whether or not Google could retrieve the page from your server. Equivalent to ["page fetch"](https://support.google.com/webmasters/answer/9012289#index_coverage) in the URL inspection report.',
  ),
  'referringUrls?': type('string[]').describe(
    'URLs that link to the inspected URL, directly and indirectly.',
  ),
  'robotsTxtState?': type("'ROBOTS_TXT_STATE_UNSPECIFIED' | 'ALLOWED' | 'DISALLOWED'").describe(
    'Whether or not the page is blocked to Google by a robots.txt rule.',
  ),
  'sitemap?': type('string[]').describe(
    'Any sitemaps that this URL was listed in, as known by Google. Not guaranteed to be an exhaustive list, especially if Google did not discover this URL through a sitemap. Absent if no sitemaps were found.',
  ),
  'userCanonical?': type('string').describe(
    'The URL that your page or site [declares as canonical](https://developers.google.com/search/docs/advanced/crawling/consolidate-duplicate-urls?#define-canonical). If you did not declare a canonical URL, this field is absent.',
  ),
  'verdict?': type("'VERDICT_UNSPECIFIED' | 'PASS' | 'PARTIAL' | 'FAIL' | 'NEUTRAL'").describe(
    'High level verdict about whether the URL *is* indexed (indexed status), or *can be* indexed (live inspection).',
  ),
}).describe(
  "Results of index status inspection for either the live page or the version in Google's index, depending on whether you requested a live inspection or not. For more information, see the [Index coverage report documentation](https://support.google.com/webmasters/answer/7440203).",
)

export type IndexStatusInspectionResult = typeof IndexStatusInspectionResultSchema.infer

export const InspectUrlIndexRequestSchema = type({
  'inspectionUrl?': type('string').describe(
    'Required. URL to inspect. Must be under the property specified in "site_url".',
  ),
  'languageCode?': type('string').describe(
    'Optional. An [IETF BCP-47](https://en.wikipedia.org/wiki/IETF_language_tag) language code representing the requested language for translated issue messages, e.g. "en-US", "or "de-CH". Default value is "en-US".',
  ),
  'siteUrl?': type('string').describe(
    'Required. The URL of the property as defined in Search Console. **Examples:** `http://www.example.com/` for a URL-prefix property, or `sc-domain:example.com` for a Domain property.',
  ),
}).describe('Index inspection request.')

export type InspectUrlIndexRequest = typeof InspectUrlIndexRequestSchema.infer

export const MobileUsabilityIssueSchema = type({
  'issueType?': type(
    "'MOBILE_USABILITY_ISSUE_TYPE_UNSPECIFIED' | 'USES_INCOMPATIBLE_PLUGINS' | 'CONFIGURE_VIEWPORT' | 'FIXED_WIDTH_VIEWPORT' | 'SIZE_CONTENT_TO_VIEWPORT' | 'USE_LEGIBLE_FONT_SIZES' | 'TAP_TARGETS_TOO_CLOSE'",
  ).describe('Mobile-usability issue type.'),
  'message?': type('string').describe('Additional information regarding the issue.'),
  'severity?': type("'SEVERITY_UNSPECIFIED' | 'WARNING' | 'ERROR'").describe(
    'Not returned; reserved for future use.',
  ),
}).describe('Mobile-usability issue.')

export type MobileUsabilityIssue = typeof MobileUsabilityIssueSchema.infer

export const MobileUsabilityInspectionResultSchema = type({
  'issues?': type(MobileUsabilityIssueSchema)
    .array()
    .describe('A list of zero or more mobile-usability issues detected for this URL.'),
  'verdict?': type("'VERDICT_UNSPECIFIED' | 'PASS' | 'PARTIAL' | 'FAIL' | 'NEUTRAL'").describe(
    'High-level mobile-usability inspection result for this URL.',
  ),
}).describe('Mobile-usability inspection results.')

export type MobileUsabilityInspectionResult = typeof MobileUsabilityInspectionResultSchema.infer

export const RichResultsInspectionResultSchema = type({
  'detectedItems?': type(DetectedItemsSchema)
    .array()
    .describe(
      'A list of zero or more rich results detected on this page. Rich results that cannot even be parsed due to syntactic issues will not be listed here.',
    ),
  'verdict?': type("'VERDICT_UNSPECIFIED' | 'PASS' | 'PARTIAL' | 'FAIL' | 'NEUTRAL'").describe(
    'High-level rich results inspection result for this URL.',
  ),
}).describe('Rich-Results inspection result, including any rich results found at this URL.')

export type RichResultsInspectionResult = typeof RichResultsInspectionResultSchema.infer

export const UrlInspectionResultSchema = type({
  'ampResult?': AmpInspectionResultSchema.describe(
    'Result of the AMP analysis. Absent if the page is not an AMP page.',
  ),
  'indexStatusResult?': IndexStatusInspectionResultSchema.describe(
    'Result of the index status analysis.',
  ),
  'inspectionResultLink?': type('string').describe('Link to Search Console URL inspection.'),
  'mobileUsabilityResult?': MobileUsabilityInspectionResultSchema.describe(
    'Result of the Mobile usability analysis.',
  ),
  'richResultsResult?': RichResultsInspectionResultSchema.describe(
    'Result of the Rich Results analysis. Absent if there are no rich results found.',
  ),
}).describe('URL inspection result, including all inspection results.')

export type UrlInspectionResult = typeof UrlInspectionResultSchema.infer

export const InspectUrlIndexResponseSchema = type({
  'inspectionResult?': UrlInspectionResultSchema.describe('URL inspection results.'),
}).describe('Index-Status inspection response.')

export type InspectUrlIndexResponse = typeof InspectUrlIndexResponseSchema.infer

export const MobileFriendlyIssueSchema = type({
  'rule?': type(
    "'MOBILE_FRIENDLY_RULE_UNSPECIFIED' | 'USES_INCOMPATIBLE_PLUGINS' | 'CONFIGURE_VIEWPORT' | 'FIXED_WIDTH_VIEWPORT' | 'SIZE_CONTENT_TO_VIEWPORT' | 'USE_LEGIBLE_FONT_SIZES' | 'TAP_TARGETS_TOO_CLOSE'",
  ).describe('Rule violated.'),
}).describe('Mobile-friendly issue.')

export type MobileFriendlyIssue = typeof MobileFriendlyIssueSchema.infer

export const ResourceIssueSchema = type({
  'blockedResource?': BlockedResourceSchema.describe('Describes a blocked resource issue.'),
}).describe('Information about a resource with issue.')

export type ResourceIssue = typeof ResourceIssueSchema.infer

export const RunMobileFriendlyTestRequestSchema = type({
  'requestScreenshot?': type('boolean').describe(
    'Whether or not screenshot is requested. Default is false.',
  ),
  'url?': type('string').describe('URL for inspection.'),
}).describe('Mobile-friendly test request.')

export type RunMobileFriendlyTestRequest = typeof RunMobileFriendlyTestRequestSchema.infer

export const TestStatusSchema = type({
  'details?': type('string').describe('Error details if applicable.'),
  'status?': type(
    "'TEST_STATUS_UNSPECIFIED' | 'COMPLETE' | 'INTERNAL_ERROR' | 'PAGE_UNREACHABLE'",
  ).describe('Status of the test.'),
}).describe('Final state of the test, including error details if necessary.')

export type TestStatus = typeof TestStatusSchema.infer

export const RunMobileFriendlyTestResponseSchema = type({
  'mobileFriendliness?': type(
    "'MOBILE_FRIENDLY_TEST_RESULT_UNSPECIFIED' | 'MOBILE_FRIENDLY' | 'NOT_MOBILE_FRIENDLY'",
  ).describe('Test verdict, whether the page is mobile friendly or not.'),
  'mobileFriendlyIssues?': type(MobileFriendlyIssueSchema)
    .array()
    .describe('List of mobile-usability issues.'),
  'resourceIssues?': type(ResourceIssueSchema)
    .array()
    .describe('Information about embedded resources issues.'),
  'screenshot?': ImageSchema.describe('Screenshot of the requested URL.'),
  'testStatus?': TestStatusSchema.describe(
    'Final state of the test, can be either complete or an error.',
  ),
}).describe('Mobile-friendly test response, including mobile-friendly issues and resource issues.')

export type RunMobileFriendlyTestResponse = typeof RunMobileFriendlyTestResponseSchema.infer

export const SearchAnalyticsQueryRequestSchema = type({
  'aggregationType?': type(
    "'AUTO' | 'BY_PROPERTY' | 'BY_PAGE' | 'BY_NEWS_SHOWCASE_PANEL'",
  ).describe(
    '[Optional; Default is \\"auto\\"] How data is aggregated. If aggregated by property, all data for the same property is aggregated; if aggregated by page, all data is aggregated by canonical URI. If you filter or group by page, choose AUTO; otherwise you can aggregate either by property or by page, depending on how you want your data calculated; see the help documentation to learn how data is calculated differently by site versus by page. **Note:** If you group or filter by page, you cannot aggregate by property. If you specify any value other than AUTO, the aggregation type in the result will match the requested type, or if you request an invalid type, you will get an error. The API will never change your aggregation type if the requested type is invalid.',
  ),
  'dataState?': type("'DATA_STATE_UNSPECIFIED' | 'FINAL' | 'ALL'").describe(
    'The data state to be fetched, can be full or all, the latter including full and partial data.',
  ),
  'dimensionFilterGroups?': type(ApiDimensionFilterGroupSchema)
    .array()
    .describe(
      '[Optional] Zero or more filters to apply to the dimension grouping values; for example, \'query contains \\"buy\\"\' to see only data where the query string contains the substring \\"buy\\" (not case-sensitive). You can filter by a dimension without grouping by it.',
    ),
  'dimensions?': type("'DATE' | 'QUERY' | 'PAGE' | 'COUNTRY' | 'DEVICE' | 'SEARCH_APPEARANCE'")
    .array()
    .describe(
      '[Optional] Zero or more dimensions to group results by. Dimensions are the group-by values in the Search Analytics page. Dimensions are combined to create a unique row key for each row. Results are grouped in the order that you supply these dimensions.',
    ),
  'endDate?': type('string').describe(
    '[Required] End date of the requested date range, in YYYY-MM-DD format, in PST (UTC - 8:00). Must be greater than or equal to the start date. This value is included in the range.',
  ),
  'rowLimit?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    '[Optional; Default is 1000] The maximum number of rows to return. Must be a number from 1 to 25,000 (inclusive).',
  ),
  'searchType?': type("'WEB' | 'IMAGE' | 'VIDEO' | 'NEWS' | 'DISCOVER' | 'GOOGLE_NEWS'").describe(
    '[Optional; Default is \\"web\\"] The search type to filter for.',
  ),
  'startDate?': type('string').describe(
    ' [Required] Start date of the requested date range, in YYYY-MM-DD format, in PST time (UTC - 8:00). Must be less than or equal to the end date. This value is included in the range.',
  ),
  'startRow?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    '[Optional; Default is 0] Zero-based index of the first row in the response. Must be a non-negative number.',
  ),
  'type?': type("'WEB' | 'IMAGE' | 'VIDEO' | 'NEWS' | 'DISCOVER' | 'GOOGLE_NEWS'").describe(
    'Optional. [Optional; Default is \\"web\\"] Type of report: search type, or either Discover or Gnews.',
  ),
})

export type SearchAnalyticsQueryRequest = typeof SearchAnalyticsQueryRequestSchema.infer

export const SearchAnalyticsQueryResponseSchema = type({
  'responseAggregationType?': type(
    "'AUTO' | 'BY_PROPERTY' | 'BY_PAGE' | 'BY_NEWS_SHOWCASE_PANEL'",
  ).describe('How the results were aggregated.'),
  'rows?': type(ApiDataRowSchema)
    .array()
    .describe('A list of rows grouped by the key values in the order given in the query.'),
}).describe(
  'A list of rows, one per result, grouped by key. Metrics in each row are aggregated for all data grouped by that key either by page or property, as specified by the aggregation type parameter.',
)

export type SearchAnalyticsQueryResponse = typeof SearchAnalyticsQueryResponseSchema.infer

export const WmxSitemapContentSchema = type({
  'indexed?': type('string').describe('*Deprecated; do not use.*'),
  'submitted?': type('string').describe('The number of URLs in the sitemap (of the content type).'),
  'type?': type(
    "'WEB' | 'IMAGE' | 'VIDEO' | 'NEWS' | 'MOBILE' | 'ANDROID_APP' | 'PATTERN' | 'IOS_APP' | 'DATA_FEED_ELEMENT'",
  ).describe('The specific type of content in this sitemap. For example: `web`.'),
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
  'lastDownloaded?': type('string').describe(
    'Date & time in which this sitemap was last downloaded. Date format is in RFC 3339 format (yyyy-mm-dd).',
  ),
  'lastSubmitted?': type('string').describe(
    'Date & time in which this sitemap was submitted. Date format is in RFC 3339 format (yyyy-mm-dd).',
  ),
  'path?': type('string').describe('The url of the sitemap.'),
  'type?': type(
    "'NOT_SITEMAP' | 'URL_LIST' | 'SITEMAP' | 'RSS_FEED' | 'ATOM_FEED' | 'PATTERN_SITEMAP' | 'OCEANFRONT'",
  ).describe('The type of the sitemap. For example: `rssFeed`.'),
  'warnings?': type('string').describe(
    'Number of warnings for the sitemap. These are generally non-critical issues with URLs in the sitemaps.',
  ),
}).describe(
  'Contains detailed information about a specific URL submitted as a [sitemap](https://support.google.com/webmasters/answer/156184).',
)

export type WmxSitemap = typeof WmxSitemapSchema.infer

export const SitemapsListResponseSchema = type({
  'sitemap?': type(WmxSitemapSchema)
    .array()
    .describe(
      'Contains detailed information about a specific URL submitted as a [sitemap](https://support.google.com/webmasters/answer/156184).',
    ),
}).describe('List of sitemaps.')

export type SitemapsListResponse = typeof SitemapsListResponseSchema.infer

export const WmxSiteSchema = type({
  'permissionLevel?': type(
    "'SITE_PERMISSION_LEVEL_UNSPECIFIED' | 'SITE_OWNER' | 'SITE_FULL_USER' | 'SITE_RESTRICTED_USER' | 'SITE_UNVERIFIED_USER'",
  ).describe("The user's permission level for the site."),
  'siteUrl?': type('string').describe('The URL of the site.'),
}).describe(
  'Contains permission level information about a Search Console site. For more information, see [Permissions in Search Console](https://support.google.com/webmasters/answer/2451999).',
)

export type WmxSite = typeof WmxSiteSchema.infer

export const SitesListResponseSchema = type({
  'siteEntry?': type(WmxSiteSchema)
    .array()
    .describe(
      'Contains permission level information about a Search Console site. For more information, see [Permissions in Search Console](https://support.google.com/webmasters/answer/2451999).',
    ),
}).describe('List of sites with access level information.')

export type SitesListResponse = typeof SitesListResponseSchema.infer

export const XgafvParamsSchema = type("'1' | '2'")
export const AccessTokenParamsSchema = type('string')
export const AltParamsSchema = type("'json' | 'media' | 'proto'")
export const CallbackParamsSchema = type('string')
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UploadTypeParamsSchema = type('string')
export const UploadProtocolParamsSchema = type('string')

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
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': InspectUrlIndexRequestSchema['~standard'] },
  response: { '~standard': InspectUrlIndexResponseSchema['~standard'] },
})

export const postV1UrlTestingToolsMobileFriendlyTestRunHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': RunMobileFriendlyTestRequestSchema['~standard'] },
  response: { '~standard': RunMobileFriendlyTestResponseSchema['~standard'] },
})

export const getWebmastersV3SitesHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': SitesListResponseSchema['~standard'] },
})

export const getWebmastersV3SitesSiteUrlHandler = defineHandler({
  param: { '~standard': type({ siteUrl: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': WmxSiteSchema['~standard'] },
})

export const putWebmastersV3SitesSiteUrlHandler = defineHandler({
  param: { '~standard': type({ siteUrl: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
})

export const deleteWebmastersV3SitesSiteUrlHandler = defineHandler({
  param: { '~standard': type({ siteUrl: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
})

export const postWebmastersV3SitesSiteUrlSearchAnalyticsQueryHandler = defineHandler({
  param: { '~standard': type({ siteUrl: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': SearchAnalyticsQueryRequestSchema['~standard'] },
  response: { '~standard': SearchAnalyticsQueryResponseSchema['~standard'] },
})

export const getWebmastersV3SitesSiteUrlSitemapsHandler = defineHandler({
  param: { '~standard': type({ siteUrl: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'sitemapIndex?': 'string',
    })['~standard'],
  },
  response: { '~standard': SitemapsListResponseSchema['~standard'] },
})

export const getWebmastersV3SitesSiteUrlSitemapsFeedpathHandler = defineHandler({
  param: { '~standard': type({ siteUrl: 'string', feedpath: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': WmxSitemapSchema['~standard'] },
})

export const putWebmastersV3SitesSiteUrlSitemapsFeedpathHandler = defineHandler({
  param: { '~standard': type({ siteUrl: 'string', feedpath: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
})

export const deleteWebmastersV3SitesSiteUrlSitemapsFeedpathHandler = defineHandler({
  param: { '~standard': type({ siteUrl: 'string', feedpath: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
})
