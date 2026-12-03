import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AmpIssueSchema = z
  .object({
    issueMessage: z
      .string()
      .meta({ description: 'Brief description of this issue.' })
      .exactOptional(),
    severity: z
      .enum(['SEVERITY_UNSPECIFIED', 'WARNING', 'ERROR'])
      .meta({ description: 'Severity of this issue: WARNING or ERROR.' })
      .exactOptional(),
  })
  .meta({ description: 'AMP issue.' })

export type AmpIssue = z.infer<typeof AmpIssueSchema>

export const AmpInspectionResultSchema = z
  .object({
    ampIndexStatusVerdict: z
      .enum(['VERDICT_UNSPECIFIED', 'PASS', 'PARTIAL', 'FAIL', 'NEUTRAL'])
      .meta({ description: 'Index status of the AMP URL.' })
      .exactOptional(),
    ampUrl: z
      .string()
      .meta({
        description:
          'URL of the AMP that was inspected. If the submitted URL is a desktop page that refers to an AMP version, the AMP version will be inspected.',
      })
      .exactOptional(),
    indexingState: z
      .enum([
        'AMP_INDEXING_STATE_UNSPECIFIED',
        'AMP_INDEXING_ALLOWED',
        'BLOCKED_DUE_TO_NOINDEX',
        'BLOCKED_DUE_TO_EXPIRED_UNAVAILABLE_AFTER',
      ])
      .meta({ description: 'Whether or not the page blocks indexing through a noindex rule.' })
      .exactOptional(),
    issues: z
      .array(AmpIssueSchema)
      .meta({ description: 'A list of zero or more AMP issues found for the inspected URL.' })
      .exactOptional(),
    lastCrawlTime: z
      .string()
      .meta({
        description:
          'Last time this AMP version was crawled by Google. Absent if the URL was never crawled successfully.',
      })
      .exactOptional(),
    pageFetchState: z
      .enum([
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
      ])
      .meta({ description: 'Whether or not Google could fetch the AMP.' })
      .exactOptional(),
    robotsTxtState: z
      .enum(['ROBOTS_TXT_STATE_UNSPECIFIED', 'ALLOWED', 'DISALLOWED'])
      .meta({ description: 'Whether or not the page is blocked to Google by a robots.txt rule.' })
      .exactOptional(),
    verdict: z
      .enum(['VERDICT_UNSPECIFIED', 'PASS', 'PARTIAL', 'FAIL', 'NEUTRAL'])
      .meta({
        description:
          'The status of the most severe error on the page. If a page has both warnings and errors, the page status is error. Error status means the page cannot be shown in Search results.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "AMP inspection result of the live page or the current information from Google's index, depending on whether you requested a live inspection or not.",
  })

export type AmpInspectionResult = z.infer<typeof AmpInspectionResultSchema>

export const ApiDataRowSchema = z.object({
  clicks: z.number().exactOptional(),
  ctr: z.number().exactOptional(),
  impressions: z.number().exactOptional(),
  keys: z.array(z.string()).exactOptional(),
  position: z.number().exactOptional(),
})

export type ApiDataRow = z.infer<typeof ApiDataRowSchema>

export const ApiDimensionFilterSchema = z
  .object({
    dimension: z.enum(['QUERY', 'PAGE', 'COUNTRY', 'DEVICE', 'SEARCH_APPEARANCE']).exactOptional(),
    expression: z.string().exactOptional(),
    operator: z
      .enum([
        'EQUALS',
        'NOT_EQUALS',
        'CONTAINS',
        'NOT_CONTAINS',
        'INCLUDING_REGEX',
        'EXCLUDING_REGEX',
      ])
      .exactOptional(),
  })
  .meta({
    description:
      "A filter test to be applied to each row in the data set, where a match can return the row. Filters are string comparisons, and values and dimension names are not case-sensitive. Individual filters are either AND'ed or OR'ed within their parent filter group, according to the group's group type. You do not need to group by a specified dimension to filter against it.",
  })

export type ApiDimensionFilter = z.infer<typeof ApiDimensionFilterSchema>

export const ApiDimensionFilterGroupSchema = z
  .object({
    filters: z.array(ApiDimensionFilterSchema).exactOptional(),
    groupType: z.literal('AND').exactOptional(),
  })
  .meta({
    description:
      "A set of dimension value filters to test against each row. Only rows that pass all filter groups will be returned. All results within a filter group are either AND'ed or OR'ed together, depending on the group type selected. All filter groups are AND'ed together.",
  })

export type ApiDimensionFilterGroup = z.infer<typeof ApiDimensionFilterGroupSchema>

export const BlockedResourceSchema = z
  .object({ url: z.string().meta({ description: 'URL of the blocked resource.' }).exactOptional() })
  .meta({ description: 'Blocked resource.' })

export type BlockedResource = z.infer<typeof BlockedResourceSchema>

export const RichResultsIssueSchema = z
  .object({
    issueMessage: z.string().meta({ description: 'Rich Results issue type.' }).exactOptional(),
    severity: z
      .enum(['SEVERITY_UNSPECIFIED', 'WARNING', 'ERROR'])
      .meta({
        description:
          'Severity of this issue: WARNING, or ERROR. Items with an issue of status ERROR cannot appear with rich result features in Google Search results.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Severity and status of a single issue affecting a single rich result instance on a page.',
  })

export type RichResultsIssue = z.infer<typeof RichResultsIssueSchema>

export const ItemSchema = z
  .object({
    issues: z
      .array(RichResultsIssueSchema)
      .meta({ description: 'A list of zero or more rich result issues found for this instance.' })
      .exactOptional(),
    name: z.string().meta({ description: 'The user-provided name of this item.' }).exactOptional(),
  })
  .meta({ description: 'A specific rich result found on the page.' })

export type Item = z.infer<typeof ItemSchema>

export const DetectedItemsSchema = z
  .object({
    items: z.array(ItemSchema).meta({ description: 'List of Rich Results items.' }).exactOptional(),
    richResultType: z.string().meta({ description: 'Rich Results type' }).exactOptional(),
  })
  .meta({ description: 'Rich Results items grouped by type.' })

export type DetectedItems = z.infer<typeof DetectedItemsSchema>

export const ImageSchema = z
  .object({
    data: z
      .string()
      .meta({
        description:
          'Image data in format determined by the mime type. Currently, the format will always be "image/png", but this might change in the future.',
      })
      .exactOptional(),
    mimeType: z.string().meta({ description: 'The mime-type of the image data.' }).exactOptional(),
  })
  .meta({ description: 'Describe image data.' })

export type Image = z.infer<typeof ImageSchema>

export const IndexStatusInspectionResultSchema = z
  .object({
    coverageState: z
      .string()
      .meta({
        description:
          "Could Google find and index the page. More details about page indexing appear in 'indexing_state'.",
      })
      .exactOptional(),
    crawledAs: z
      .enum(['CRAWLING_USER_AGENT_UNSPECIFIED', 'DESKTOP', 'MOBILE'])
      .meta({ description: 'Primary crawler that was used by Google to crawl your site.' })
      .exactOptional(),
    googleCanonical: z
      .string()
      .meta({
        description:
          'The URL of the page that Google selected as canonical. If the page was not indexed, this field is absent.',
      })
      .exactOptional(),
    indexingState: z
      .enum([
        'INDEXING_STATE_UNSPECIFIED',
        'INDEXING_ALLOWED',
        'BLOCKED_BY_META_TAG',
        'BLOCKED_BY_HTTP_HEADER',
        'BLOCKED_BY_ROBOTS_TXT',
      ])
      .meta({ description: 'Whether or not the page blocks indexing through a noindex rule.' })
      .exactOptional(),
    lastCrawlTime: z
      .string()
      .meta({
        description:
          'Last time this URL was crawled by Google using the [primary crawler](https://support.google.com/webmasters/answer/7440203#primary_crawler). Absent if the URL was never crawled successfully.',
      })
      .exactOptional(),
    pageFetchState: z
      .enum([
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
      ])
      .meta({
        description:
          'Whether or not Google could retrieve the page from your server. Equivalent to ["page fetch"](https://support.google.com/webmasters/answer/9012289#index_coverage) in the URL inspection report.',
      })
      .exactOptional(),
    referringUrls: z
      .array(z.string())
      .meta({ description: 'URLs that link to the inspected URL, directly and indirectly.' })
      .exactOptional(),
    robotsTxtState: z
      .enum(['ROBOTS_TXT_STATE_UNSPECIFIED', 'ALLOWED', 'DISALLOWED'])
      .meta({ description: 'Whether or not the page is blocked to Google by a robots.txt rule.' })
      .exactOptional(),
    sitemap: z
      .array(z.string())
      .meta({
        description:
          'Any sitemaps that this URL was listed in, as known by Google. Not guaranteed to be an exhaustive list, especially if Google did not discover this URL through a sitemap. Absent if no sitemaps were found.',
      })
      .exactOptional(),
    userCanonical: z
      .string()
      .meta({
        description:
          'The URL that your page or site [declares as canonical](https://developers.google.com/search/docs/advanced/crawling/consolidate-duplicate-urls?#define-canonical). If you did not declare a canonical URL, this field is absent.',
      })
      .exactOptional(),
    verdict: z
      .enum(['VERDICT_UNSPECIFIED', 'PASS', 'PARTIAL', 'FAIL', 'NEUTRAL'])
      .meta({
        description:
          'High level verdict about whether the URL *is* indexed (indexed status), or *can be* indexed (live inspection).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Results of index status inspection for either the live page or the version in Google's index, depending on whether you requested a live inspection or not. For more information, see the [Index coverage report documentation](https://support.google.com/webmasters/answer/7440203).",
  })

export type IndexStatusInspectionResult = z.infer<typeof IndexStatusInspectionResultSchema>

export const InspectUrlIndexRequestSchema = z
  .object({
    inspectionUrl: z
      .string()
      .meta({
        description:
          'Required. URL to inspect. Must be under the property specified in "site_url".',
      })
      .exactOptional(),
    languageCode: z
      .string()
      .meta({
        description:
          'Optional. An [IETF BCP-47](https://en.wikipedia.org/wiki/IETF_language_tag) language code representing the requested language for translated issue messages, e.g. "en-US", "or "de-CH". Default value is "en-US".',
      })
      .exactOptional(),
    siteUrl: z
      .string()
      .meta({
        description:
          'Required. The URL of the property as defined in Search Console. **Examples:** `http://www.example.com/` for a URL-prefix property, or `sc-domain:example.com` for a Domain property.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Index inspection request.' })

export type InspectUrlIndexRequest = z.infer<typeof InspectUrlIndexRequestSchema>

export const MobileUsabilityIssueSchema = z
  .object({
    issueType: z
      .enum([
        'MOBILE_USABILITY_ISSUE_TYPE_UNSPECIFIED',
        'USES_INCOMPATIBLE_PLUGINS',
        'CONFIGURE_VIEWPORT',
        'FIXED_WIDTH_VIEWPORT',
        'SIZE_CONTENT_TO_VIEWPORT',
        'USE_LEGIBLE_FONT_SIZES',
        'TAP_TARGETS_TOO_CLOSE',
      ])
      .meta({ description: 'Mobile-usability issue type.' })
      .exactOptional(),
    message: z
      .string()
      .meta({ description: 'Additional information regarding the issue.' })
      .exactOptional(),
    severity: z
      .enum(['SEVERITY_UNSPECIFIED', 'WARNING', 'ERROR'])
      .meta({ description: 'Not returned; reserved for future use.' })
      .exactOptional(),
  })
  .meta({ description: 'Mobile-usability issue.' })

export type MobileUsabilityIssue = z.infer<typeof MobileUsabilityIssueSchema>

export const MobileUsabilityInspectionResultSchema = z
  .object({
    issues: z
      .array(MobileUsabilityIssueSchema)
      .meta({
        description: 'A list of zero or more mobile-usability issues detected for this URL.',
      })
      .exactOptional(),
    verdict: z
      .enum(['VERDICT_UNSPECIFIED', 'PASS', 'PARTIAL', 'FAIL', 'NEUTRAL'])
      .meta({ description: 'High-level mobile-usability inspection result for this URL.' })
      .exactOptional(),
  })
  .meta({ description: 'Mobile-usability inspection results.' })

export type MobileUsabilityInspectionResult = z.infer<typeof MobileUsabilityInspectionResultSchema>

export const RichResultsInspectionResultSchema = z
  .object({
    detectedItems: z
      .array(DetectedItemsSchema)
      .meta({
        description:
          'A list of zero or more rich results detected on this page. Rich results that cannot even be parsed due to syntactic issues will not be listed here.',
      })
      .exactOptional(),
    verdict: z
      .enum(['VERDICT_UNSPECIFIED', 'PASS', 'PARTIAL', 'FAIL', 'NEUTRAL'])
      .meta({ description: 'High-level rich results inspection result for this URL.' })
      .exactOptional(),
  })
  .meta({
    description: 'Rich-Results inspection result, including any rich results found at this URL.',
  })

export type RichResultsInspectionResult = z.infer<typeof RichResultsInspectionResultSchema>

export const UrlInspectionResultSchema = z
  .object({
    ampResult: AmpInspectionResultSchema.meta({
      description: 'Result of the AMP analysis. Absent if the page is not an AMP page.',
    }).exactOptional(),
    indexStatusResult: IndexStatusInspectionResultSchema.meta({
      description: 'Result of the index status analysis.',
    }).exactOptional(),
    inspectionResultLink: z
      .string()
      .meta({ description: 'Link to Search Console URL inspection.' })
      .exactOptional(),
    mobileUsabilityResult: MobileUsabilityInspectionResultSchema.meta({
      description: 'Result of the Mobile usability analysis.',
    }).exactOptional(),
    richResultsResult: RichResultsInspectionResultSchema.meta({
      description:
        'Result of the Rich Results analysis. Absent if there are no rich results found.',
    }).exactOptional(),
  })
  .meta({ description: 'URL inspection result, including all inspection results.' })

export type UrlInspectionResult = z.infer<typeof UrlInspectionResultSchema>

export const InspectUrlIndexResponseSchema = z
  .object({
    inspectionResult: UrlInspectionResultSchema.meta({
      description: 'URL inspection results.',
    }).exactOptional(),
  })
  .meta({ description: 'Index-Status inspection response.' })

export type InspectUrlIndexResponse = z.infer<typeof InspectUrlIndexResponseSchema>

export const MobileFriendlyIssueSchema = z
  .object({
    rule: z
      .enum([
        'MOBILE_FRIENDLY_RULE_UNSPECIFIED',
        'USES_INCOMPATIBLE_PLUGINS',
        'CONFIGURE_VIEWPORT',
        'FIXED_WIDTH_VIEWPORT',
        'SIZE_CONTENT_TO_VIEWPORT',
        'USE_LEGIBLE_FONT_SIZES',
        'TAP_TARGETS_TOO_CLOSE',
      ])
      .meta({ description: 'Rule violated.' })
      .exactOptional(),
  })
  .meta({ description: 'Mobile-friendly issue.' })

export type MobileFriendlyIssue = z.infer<typeof MobileFriendlyIssueSchema>

export const ResourceIssueSchema = z
  .object({
    blockedResource: BlockedResourceSchema.meta({
      description: 'Describes a blocked resource issue.',
    }).exactOptional(),
  })
  .meta({ description: 'Information about a resource with issue.' })

export type ResourceIssue = z.infer<typeof ResourceIssueSchema>

export const RunMobileFriendlyTestRequestSchema = z
  .object({
    requestScreenshot: z
      .boolean()
      .meta({ description: 'Whether or not screenshot is requested. Default is false.' })
      .exactOptional(),
    url: z.string().meta({ description: 'URL for inspection.' }).exactOptional(),
  })
  .meta({ description: 'Mobile-friendly test request.' })

export type RunMobileFriendlyTestRequest = z.infer<typeof RunMobileFriendlyTestRequestSchema>

export const TestStatusSchema = z
  .object({
    details: z.string().meta({ description: 'Error details if applicable.' }).exactOptional(),
    status: z
      .enum(['TEST_STATUS_UNSPECIFIED', 'COMPLETE', 'INTERNAL_ERROR', 'PAGE_UNREACHABLE'])
      .meta({ description: 'Status of the test.' })
      .exactOptional(),
  })
  .meta({ description: 'Final state of the test, including error details if necessary.' })

export type TestStatus = z.infer<typeof TestStatusSchema>

export const RunMobileFriendlyTestResponseSchema = z
  .object({
    mobileFriendliness: z
      .enum(['MOBILE_FRIENDLY_TEST_RESULT_UNSPECIFIED', 'MOBILE_FRIENDLY', 'NOT_MOBILE_FRIENDLY'])
      .meta({ description: 'Test verdict, whether the page is mobile friendly or not.' })
      .exactOptional(),
    mobileFriendlyIssues: z
      .array(MobileFriendlyIssueSchema)
      .meta({ description: 'List of mobile-usability issues.' })
      .exactOptional(),
    resourceIssues: z
      .array(ResourceIssueSchema)
      .meta({ description: 'Information about embedded resources issues.' })
      .exactOptional(),
    screenshot: ImageSchema.meta({
      description: 'Screenshot of the requested URL.',
    }).exactOptional(),
    testStatus: TestStatusSchema.meta({
      description: 'Final state of the test, can be either complete or an error.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Mobile-friendly test response, including mobile-friendly issues and resource issues.',
  })

export type RunMobileFriendlyTestResponse = z.infer<typeof RunMobileFriendlyTestResponseSchema>

export const SearchAnalyticsQueryRequestSchema = z.object({
  aggregationType: z
    .enum(['AUTO', 'BY_PROPERTY', 'BY_PAGE', 'BY_NEWS_SHOWCASE_PANEL'])
    .meta({
      description:
        '[Optional; Default is \\"auto\\"] How data is aggregated. If aggregated by property, all data for the same property is aggregated; if aggregated by page, all data is aggregated by canonical URI. If you filter or group by page, choose AUTO; otherwise you can aggregate either by property or by page, depending on how you want your data calculated; see the help documentation to learn how data is calculated differently by site versus by page. **Note:** If you group or filter by page, you cannot aggregate by property. If you specify any value other than AUTO, the aggregation type in the result will match the requested type, or if you request an invalid type, you will get an error. The API will never change your aggregation type if the requested type is invalid.',
    })
    .exactOptional(),
  dataState: z
    .enum(['DATA_STATE_UNSPECIFIED', 'FINAL', 'ALL'])
    .meta({
      description:
        'The data state to be fetched, can be full or all, the latter including full and partial data.',
    })
    .exactOptional(),
  dimensionFilterGroups: z
    .array(ApiDimensionFilterGroupSchema)
    .meta({
      description:
        '[Optional] Zero or more filters to apply to the dimension grouping values; for example, \'query contains \\"buy\\"\' to see only data where the query string contains the substring \\"buy\\" (not case-sensitive). You can filter by a dimension without grouping by it.',
    })
    .exactOptional(),
  dimensions: z
    .array(z.enum(['DATE', 'QUERY', 'PAGE', 'COUNTRY', 'DEVICE', 'SEARCH_APPEARANCE']))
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
        '[Optional; Default is 1000] The maximum number of rows to return. Must be a number from 1 to 25,000 (inclusive).',
    })
    .exactOptional(),
  searchType: z
    .enum(['WEB', 'IMAGE', 'VIDEO', 'NEWS', 'DISCOVER', 'GOOGLE_NEWS'])
    .meta({ description: '[Optional; Default is \\"web\\"] The search type to filter for.' })
    .exactOptional(),
  startDate: z
    .string()
    .meta({
      description:
        ' [Required] Start date of the requested date range, in YYYY-MM-DD format, in PST time (UTC - 8:00). Must be less than or equal to the end date. This value is included in the range.',
    })
    .exactOptional(),
  startRow: z
    .int32()
    .meta({
      description:
        '[Optional; Default is 0] Zero-based index of the first row in the response. Must be a non-negative number.',
    })
    .exactOptional(),
  type: z
    .enum(['WEB', 'IMAGE', 'VIDEO', 'NEWS', 'DISCOVER', 'GOOGLE_NEWS'])
    .meta({
      description:
        'Optional. [Optional; Default is \\"web\\"] Type of report: search type, or either Discover or Gnews.',
    })
    .exactOptional(),
})

export type SearchAnalyticsQueryRequest = z.infer<typeof SearchAnalyticsQueryRequestSchema>

export const SearchAnalyticsQueryResponseSchema = z
  .object({
    responseAggregationType: z
      .enum(['AUTO', 'BY_PROPERTY', 'BY_PAGE', 'BY_NEWS_SHOWCASE_PANEL'])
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
      .meta({ description: '*Deprecated; do not use.*', deprecated: true })
      .exactOptional(),
    submitted: z
      .string()
      .meta({ description: 'The number of URLs in the sitemap (of the content type).' })
      .exactOptional(),
    type: z
      .enum([
        'WEB',
        'IMAGE',
        'VIDEO',
        'NEWS',
        'MOBILE',
        'ANDROID_APP',
        'PATTERN',
        'IOS_APP',
        'DATA_FEED_ELEMENT',
      ])
      .meta({ description: 'The specific type of content in this sitemap. For example: `web`.' })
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
    lastDownloaded: z
      .string()
      .meta({
        description:
          'Date & time in which this sitemap was last downloaded. Date format is in RFC 3339 format (yyyy-mm-dd).',
      })
      .exactOptional(),
    lastSubmitted: z
      .string()
      .meta({
        description:
          'Date & time in which this sitemap was submitted. Date format is in RFC 3339 format (yyyy-mm-dd).',
      })
      .exactOptional(),
    path: z.string().meta({ description: 'The url of the sitemap.' }).exactOptional(),
    type: z
      .enum([
        'NOT_SITEMAP',
        'URL_LIST',
        'SITEMAP',
        'RSS_FEED',
        'ATOM_FEED',
        'PATTERN_SITEMAP',
        'OCEANFRONT',
      ])
      .meta({ description: 'The type of the sitemap. For example: `rssFeed`.' })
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
    description:
      'Contains detailed information about a specific URL submitted as a [sitemap](https://support.google.com/webmasters/answer/156184).',
  })

export type WmxSitemap = z.infer<typeof WmxSitemapSchema>

export const SitemapsListResponseSchema = z
  .object({
    sitemap: z
      .array(WmxSitemapSchema)
      .meta({
        description:
          'Contains detailed information about a specific URL submitted as a [sitemap](https://support.google.com/webmasters/answer/156184).',
      })
      .exactOptional(),
  })
  .meta({ description: 'List of sitemaps.' })

export type SitemapsListResponse = z.infer<typeof SitemapsListResponseSchema>

export const WmxSiteSchema = z
  .object({
    permissionLevel: z
      .enum([
        'SITE_PERMISSION_LEVEL_UNSPECIFIED',
        'SITE_OWNER',
        'SITE_FULL_USER',
        'SITE_RESTRICTED_USER',
        'SITE_UNVERIFIED_USER',
      ])
      .meta({ description: "The user's permission level for the site." })
      .exactOptional(),
    siteUrl: z.string().meta({ description: 'The URL of the site.' }).exactOptional(),
  })
  .meta({
    description:
      'Contains permission level information about a Search Console site. For more information, see [Permissions in Search Console](https://support.google.com/webmasters/answer/2451999).',
  })

export type WmxSite = z.infer<typeof WmxSiteSchema>

export const SitesListResponseSchema = z
  .object({
    siteEntry: z
      .array(WmxSiteSchema)
      .meta({
        description:
          'Contains permission level information about a Search Console site. For more information, see [Permissions in Search Console](https://support.google.com/webmasters/answer/2451999).',
      })
      .exactOptional(),
  })
  .meta({ description: 'List of sites with access level information.' })

export type SitesListResponse = z.infer<typeof SitesListResponseSchema>

export const XgafvParamsSchema = z.enum(['1', '2'])
export const AccessTokenParamsSchema = z.string()
export const AltParamsSchema = z.enum(['json', 'media', 'proto'])
export const CallbackParamsSchema = z.string()
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
export const QuotaUserParamsSchema = z.string()
export const UploadTypeParamsSchema = z.string()
export const UploadProtocolParamsSchema = z.string()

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
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: InspectUrlIndexRequestSchema,
  response: InspectUrlIndexResponseSchema,
})

export const postV1UrlTestingToolsMobileFriendlyTestRunHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: RunMobileFriendlyTestRequestSchema,
  response: RunMobileFriendlyTestResponseSchema,
})

export const getWebmastersV3SitesHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: SitesListResponseSchema,
})

export const getWebmastersV3SitesSiteUrlHandler = defineHandler({
  param: z.object({ siteUrl: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: WmxSiteSchema,
})

export const putWebmastersV3SitesSiteUrlHandler = defineHandler({
  param: z.object({ siteUrl: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
})

export const deleteWebmastersV3SitesSiteUrlHandler = defineHandler({
  param: z.object({ siteUrl: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
})

export const postWebmastersV3SitesSiteUrlSearchAnalyticsQueryHandler = defineHandler({
  param: z.object({ siteUrl: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: SearchAnalyticsQueryRequestSchema,
  response: SearchAnalyticsQueryResponseSchema,
})

export const getWebmastersV3SitesSiteUrlSitemapsHandler = defineHandler({
  param: z.object({ siteUrl: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    sitemapIndex: z.string().exactOptional(),
  }),
  response: SitemapsListResponseSchema,
})

export const getWebmastersV3SitesSiteUrlSitemapsFeedpathHandler = defineHandler({
  param: z.object({ siteUrl: z.string(), feedpath: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: WmxSitemapSchema,
})

export const putWebmastersV3SitesSiteUrlSitemapsFeedpathHandler = defineHandler({
  param: z.object({ siteUrl: z.string(), feedpath: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
})

export const deleteWebmastersV3SitesSiteUrlSitemapsFeedpathHandler = defineHandler({
  param: z.object({ siteUrl: z.string(), feedpath: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
})
