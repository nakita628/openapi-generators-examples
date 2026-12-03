import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const CustomAccountSchema = v.pipe(
  v.partial(
    v.object({
      loginUrl: v.pipe(v.string(), v.description('Required. The login form URL of the website.')),
      password: v.pipe(
        v.string(),
        v.description(
          'Required. Input only. The password of the custom account. The credential is stored encrypted and not returned in any response nor included in audit logs.',
        ),
      ),
      username: v.pipe(v.string(), v.description('Required. The user name of the custom account.')),
    }),
  ),
  v.description('Describes authentication configuration that uses a custom account.'),
)

export type CustomAccount = v.InferOutput<typeof CustomAccountSchema>

export const GoogleAccountSchema = v.pipe(
  v.partial(
    v.object({
      password: v.pipe(
        v.string(),
        v.description(
          'Required. Input only. The password of the Google account. The credential is stored encrypted and not returned in any response nor included in audit logs.',
        ),
      ),
      username: v.pipe(v.string(), v.description('Required. The user name of the Google account.')),
    }),
  ),
  v.description('Describes authentication configuration that uses a Google account.'),
)

export type GoogleAccount = v.InferOutput<typeof GoogleAccountSchema>

export const IapTestServiceAccountInfoSchema = v.pipe(
  v.partial(
    v.object({
      targetAudienceClientId: v.pipe(
        v.string(),
        v.description(
          'Required. Describes OAuth2 Client ID of resources protected by Identity-Aware-Proxy(IAP).',
        ),
      ),
    }),
  ),
  v.description(
    'Describes authentication configuration when Web-Security-Scanner service account is added in Identity-Aware-Proxy (IAP) access policies.',
  ),
)

export type IapTestServiceAccountInfo = v.InferOutput<typeof IapTestServiceAccountInfoSchema>

export const IapCredentialSchema = v.pipe(
  v.partial(
    v.object({
      iapTestServiceAccountInfo: v.pipe(
        IapTestServiceAccountInfoSchema,
        v.description(
          'Authentication configuration when Web-Security-Scanner service account is added in Identity-Aware-Proxy (IAP) access policies.',
        ),
      ),
    }),
  ),
  v.description('Describes authentication configuration for Identity-Aware-Proxy (IAP).'),
)

export type IapCredential = v.InferOutput<typeof IapCredentialSchema>

export const AuthenticationSchema = v.pipe(
  v.partial(
    v.object({
      customAccount: v.pipe(
        CustomAccountSchema,
        v.description('Authentication using a custom account.'),
      ),
      googleAccount: v.pipe(
        GoogleAccountSchema,
        v.description('Authentication using a Google account.'),
      ),
      iapCredential: v.pipe(
        IapCredentialSchema,
        v.description('Authentication using Identity-Aware-Proxy (IAP).'),
      ),
    }),
  ),
  v.description('Scan authentication configuration.'),
)

export type Authentication = v.InferOutput<typeof AuthenticationSchema>

export const CrawledUrlSchema = v.pipe(
  v.partial(
    v.object({
      body: v.pipe(
        v.string(),
        v.description('The body of the request that was used to visit the URL.'),
      ),
      httpMethod: v.pipe(
        v.string(),
        v.description(
          'The http method of the request that was used to visit the URL, in uppercase.',
        ),
      ),
      url: v.pipe(v.string(), v.description('The URL that was crawled.')),
    }),
  ),
  v.description(
    'A CrawledUrl resource represents a URL that was crawled during a ScanRun. Web Security Scanner Service crawls the web applications, following all links within the scope of sites, to find the URLs to test against.',
  ),
)

export type CrawledUrl = v.InferOutput<typeof CrawledUrlSchema>

export const EmptySchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  ),
)

export type Empty = v.InferOutput<typeof EmptySchema>

export const FormSchema = v.pipe(
  v.partial(
    v.object({
      actionUri: v.pipe(
        v.string(),
        v.description("! The URI where to send the form when it's submitted."),
      ),
      fields: v.pipe(
        v.array(v.string()),
        v.description('! The names of form fields related to the vulnerability.'),
      ),
    }),
  ),
  v.description('! Information about a vulnerability with an HTML.'),
)

export type Form = v.InferOutput<typeof FormSchema>

export const OutdatedLibrarySchema = v.pipe(
  v.partial(
    v.object({
      learnMoreUrls: v.pipe(
        v.array(v.string()),
        v.description('URLs to learn more information about the vulnerabilities in the library.'),
      ),
      libraryName: v.pipe(v.string(), v.description('The name of the outdated library.')),
      version: v.pipe(v.string(), v.description('The version number.')),
    }),
  ),
  v.description('Information reported for an outdated library.'),
)

export type OutdatedLibrary = v.InferOutput<typeof OutdatedLibrarySchema>

export const ViolatingResourceSchema = v.pipe(
  v.partial(
    v.object({
      contentType: v.pipe(v.string(), v.description('The MIME type of this resource.')),
      resourceUrl: v.pipe(v.string(), v.description('URL of this violating resource.')),
    }),
  ),
  v.description(
    'Information regarding any resource causing the vulnerability such as JavaScript sources, image, audio files, etc.',
  ),
)

export type ViolatingResource = v.InferOutput<typeof ViolatingResourceSchema>

export const HeaderSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('Header name.')),
      value: v.pipe(v.string(), v.description('Header value.')),
    }),
  ),
  v.description('Describes a HTTP Header.'),
)

export type Header = v.InferOutput<typeof HeaderSchema>

export const VulnerableHeadersSchema = v.pipe(
  v.partial(
    v.object({
      headers: v.pipe(v.array(HeaderSchema), v.description('List of vulnerable headers.')),
      missingHeaders: v.pipe(v.array(HeaderSchema), v.description('List of missing headers.')),
    }),
  ),
  v.description('Information about vulnerable or missing HTTP Headers.'),
)

export type VulnerableHeaders = v.InferOutput<typeof VulnerableHeadersSchema>

export const VulnerableParametersSchema = v.pipe(
  v.partial(
    v.object({
      parameterNames: v.pipe(v.array(v.string()), v.description('The vulnerable parameter names.')),
    }),
  ),
  v.description('Information about vulnerable request parameters.'),
)

export type VulnerableParameters = v.InferOutput<typeof VulnerableParametersSchema>

export const XssSchema = v.pipe(
  v.partial(
    v.object({
      errorMessage: v.pipe(
        v.string(),
        v.description('An error message generated by a javascript breakage.'),
      ),
      stackTraces: v.pipe(
        v.array(v.string()),
        v.description('Stack traces leading to the point where the XSS occurred.'),
      ),
    }),
  ),
  v.description('Information reported for an XSS.'),
)

export type Xss = v.InferOutput<typeof XssSchema>

export const XxeSchema = v.pipe(
  v.partial(
    v.object({
      payloadLocation: v.pipe(
        v.picklist(['LOCATION_UNSPECIFIED', 'COMPLETE_REQUEST_BODY']),
        v.description('Location within the request where the payload was placed.'),
      ),
      payloadValue: v.pipe(
        v.string(),
        v.description(
          'The XML string that triggered the XXE vulnerability. Non-payload values might be redacted.',
        ),
      ),
    }),
  ),
  v.description('Information reported for an XXE.'),
)

export type Xxe = v.InferOutput<typeof XxeSchema>

export const FindingSchema = v.pipe(
  v.partial(
    v.object({
      body: v.pipe(
        v.string(),
        v.description('The body of the request that triggered the vulnerability.'),
      ),
      description: v.pipe(v.string(), v.description('The description of the vulnerability.')),
      finalUrl: v.pipe(
        v.string(),
        v.description('The URL where the browser lands when the vulnerability is detected.'),
      ),
      findingType: v.pipe(
        v.string(),
        v.description(
          'The type of the Finding. Detailed and up-to-date information on findings can be found here: https://cloud.google.com/security-command-center/docs/how-to-remediate-web-security-scanner',
        ),
      ),
      form: v.pipe(
        FormSchema,
        v.description(
          'An addon containing information reported for a vulnerability with an HTML form, if any.',
        ),
      ),
      frameUrl: v.pipe(
        v.string(),
        v.description(
          'If the vulnerability was originated from nested IFrame, the immediate parent IFrame is reported.',
        ),
      ),
      fuzzedUrl: v.pipe(
        v.string(),
        v.description(
          'The URL produced by the server-side fuzzer and used in the request that triggered the vulnerability.',
        ),
      ),
      httpMethod: v.pipe(
        v.string(),
        v.description(
          'The http method of the request that triggered the vulnerability, in uppercase.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          "The resource name of the Finding. The name follows the format of 'projects/{projectId}/scanConfigs/{scanConfigId}/scanruns/{scanRunId}/findings/{findingId}'. The finding IDs are generated by the system.",
        ),
      ),
      outdatedLibrary: v.pipe(
        OutdatedLibrarySchema,
        v.description('An addon containing information about outdated libraries.'),
      ),
      reproductionUrl: v.pipe(
        v.string(),
        v.description(
          'The URL containing human-readable payload that user can leverage to reproduce the vulnerability.',
        ),
      ),
      severity: v.pipe(
        v.picklist(['SEVERITY_UNSPECIFIED', 'CRITICAL', 'HIGH', 'MEDIUM', 'LOW']),
        v.description('The severity level of the reported vulnerability.'),
      ),
      trackingId: v.pipe(
        v.string(),
        v.description(
          'The tracking ID uniquely identifies a vulnerability instance across multiple ScanRuns.',
        ),
      ),
      violatingResource: v.pipe(
        ViolatingResourceSchema,
        v.description(
          'An addon containing detailed information regarding any resource causing the vulnerability such as JavaScript sources, image, audio files, etc.',
        ),
      ),
      vulnerableHeaders: v.pipe(
        VulnerableHeadersSchema,
        v.description('An addon containing information about vulnerable or missing HTTP headers.'),
      ),
      vulnerableParameters: v.pipe(
        VulnerableParametersSchema,
        v.description(
          'An addon containing information about request parameters which were found to be vulnerable.',
        ),
      ),
      xss: v.pipe(
        XssSchema,
        v.description('An addon containing information reported for an XSS, if any.'),
      ),
      xxe: v.pipe(
        XxeSchema,
        v.description('An addon containing information reported for an XXE, if any.'),
      ),
    }),
  ),
  v.description(
    'A Finding resource represents a vulnerability instance identified during a ScanRun.',
  ),
)

export type Finding = v.InferOutput<typeof FindingSchema>

export const FindingTypeStatsSchema = v.pipe(
  v.partial(
    v.object({
      findingCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The count of findings belonging to this finding type.'),
      ),
      findingType: v.pipe(v.string(), v.description('The finding type associated with the stats.')),
    }),
  ),
  v.description(
    'A FindingTypeStats resource represents stats regarding a specific FindingType of Findings under a given ScanRun.',
  ),
)

export type FindingTypeStats = v.InferOutput<typeof FindingTypeStatsSchema>

export const ListCrawledUrlsResponseSchema = v.pipe(
  v.partial(
    v.object({
      crawledUrls: v.pipe(
        v.array(CrawledUrlSchema),
        v.description('The list of CrawledUrls returned.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
        ),
      ),
    }),
  ),
  v.description('Response for the `ListCrawledUrls` method.'),
)

export type ListCrawledUrlsResponse = v.InferOutput<typeof ListCrawledUrlsResponseSchema>

export const ListFindingTypeStatsResponseSchema = v.pipe(
  v.partial(
    v.object({
      findingTypeStats: v.pipe(
        v.array(FindingTypeStatsSchema),
        v.description('The list of FindingTypeStats returned.'),
      ),
    }),
  ),
  v.description('Response for the `ListFindingTypeStats` method.'),
)

export type ListFindingTypeStatsResponse = v.InferOutput<typeof ListFindingTypeStatsResponseSchema>

export const ListFindingsResponseSchema = v.pipe(
  v.partial(
    v.object({
      findings: v.pipe(v.array(FindingSchema), v.description('The list of Findings returned.')),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
        ),
      ),
    }),
  ),
  v.description('Response for the `ListFindings` method.'),
)

export type ListFindingsResponse = v.InferOutput<typeof ListFindingsResponseSchema>

export const ScanConfigErrorSchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(
        v.picklist([
          'CODE_UNSPECIFIED',
          'OK',
          'INTERNAL_ERROR',
          'APPENGINE_API_BACKEND_ERROR',
          'APPENGINE_API_NOT_ACCESSIBLE',
          'APPENGINE_DEFAULT_HOST_MISSING',
          'CANNOT_USE_GOOGLE_COM_ACCOUNT',
          'CANNOT_USE_OWNER_ACCOUNT',
          'COMPUTE_API_BACKEND_ERROR',
          'COMPUTE_API_NOT_ACCESSIBLE',
          'CUSTOM_LOGIN_URL_DOES_NOT_BELONG_TO_CURRENT_PROJECT',
          'CUSTOM_LOGIN_URL_MALFORMED',
          'CUSTOM_LOGIN_URL_MAPPED_TO_NON_ROUTABLE_ADDRESS',
          'CUSTOM_LOGIN_URL_MAPPED_TO_UNRESERVED_ADDRESS',
          'CUSTOM_LOGIN_URL_HAS_NON_ROUTABLE_IP_ADDRESS',
          'CUSTOM_LOGIN_URL_HAS_UNRESERVED_IP_ADDRESS',
          'DUPLICATE_SCAN_NAME',
          'INVALID_FIELD_VALUE',
          'FAILED_TO_AUTHENTICATE_TO_TARGET',
          'FINDING_TYPE_UNSPECIFIED',
          'FORBIDDEN_TO_SCAN_COMPUTE',
          'FORBIDDEN_UPDATE_TO_MANAGED_SCAN',
          'MALFORMED_FILTER',
          'MALFORMED_RESOURCE_NAME',
          'PROJECT_INACTIVE',
          'REQUIRED_FIELD',
          'RESOURCE_NAME_INCONSISTENT',
          'SCAN_ALREADY_RUNNING',
          'SCAN_NOT_RUNNING',
          'SEED_URL_DOES_NOT_BELONG_TO_CURRENT_PROJECT',
          'SEED_URL_MALFORMED',
          'SEED_URL_MAPPED_TO_NON_ROUTABLE_ADDRESS',
          'SEED_URL_MAPPED_TO_UNRESERVED_ADDRESS',
          'SEED_URL_HAS_NON_ROUTABLE_IP_ADDRESS',
          'SEED_URL_HAS_UNRESERVED_IP_ADDRESS',
          'SERVICE_ACCOUNT_NOT_CONFIGURED',
          'TOO_MANY_SCANS',
          'UNABLE_TO_RESOLVE_PROJECT_INFO',
          'UNSUPPORTED_BLACKLIST_PATTERN_FORMAT',
          'UNSUPPORTED_FILTER',
          'UNSUPPORTED_FINDING_TYPE',
          'UNSUPPORTED_URL_SCHEME',
        ]),
        v.description('Indicates the reason code for a configuration failure.'),
      ),
      fieldName: v.pipe(
        v.string(),
        v.description(
          'Indicates the full name of the ScanConfig field that triggers this error, for example "scan_config.max_qps". This field is provided for troubleshooting purposes only and its actual value can change in the future.',
        ),
      ),
    }),
  ),
  v.description(
    'Defines a custom error message used by CreateScanConfig and UpdateScanConfig APIs when scan configuration validation fails. It is also reported as part of a ScanRunErrorTrace message if scan validation fails due to a scan configuration error.',
  ),
)

export type ScanConfigError = v.InferOutput<typeof ScanConfigErrorSchema>

export const ScanRunErrorTraceSchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(
        v.picklist([
          'CODE_UNSPECIFIED',
          'INTERNAL_ERROR',
          'SCAN_CONFIG_ISSUE',
          'AUTHENTICATION_CONFIG_ISSUE',
          'TIMED_OUT_WHILE_SCANNING',
          'TOO_MANY_REDIRECTS',
          'TOO_MANY_HTTP_ERRORS',
          'STARTING_URLS_CRAWL_HTTP_ERRORS',
        ]),
        v.description('Indicates the error reason code.'),
      ),
      mostCommonHttpErrorCode: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'If the scan encounters TOO_MANY_HTTP_ERRORS, this field indicates the most common HTTP error code, if such is available. For example, if this code is 404, the scan has encountered too many NOT_FOUND responses.',
        ),
      ),
      scanConfigError: v.pipe(
        ScanConfigErrorSchema,
        v.description(
          'If the scan encounters SCAN_CONFIG_ISSUE error, this field has the error message encountered during scan configuration validation that is performed before each scan run.',
        ),
      ),
    }),
  ),
  v.description('Output only. Defines an error trace message for a ScanRun.'),
)

export type ScanRunErrorTrace = v.InferOutput<typeof ScanRunErrorTraceSchema>

export const ScanRunWarningTraceSchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(
        v.picklist([
          'CODE_UNSPECIFIED',
          'INSUFFICIENT_CRAWL_RESULTS',
          'TOO_MANY_CRAWL_RESULTS',
          'TOO_MANY_FUZZ_TASKS',
          'BLOCKED_BY_IAP',
          'NO_STARTING_URL_FOUND_FOR_MANAGED_SCAN',
        ]),
        v.description('Indicates the warning code.'),
      ),
    }),
  ),
  v.description(
    'Output only. Defines a warning trace message for ScanRun. Warning traces provide customers with useful information that helps make the scanning process more effective.',
  ),
)

export type ScanRunWarningTrace = v.InferOutput<typeof ScanRunWarningTraceSchema>

export const ScanRunSchema = v.pipe(
  v.partial(
    v.object({
      endTime: v.pipe(
        v.string(),
        v.description(
          'The time at which the ScanRun reached termination state - that the ScanRun is either finished or stopped by user.',
        ),
      ),
      errorTrace: v.pipe(
        ScanRunErrorTraceSchema,
        v.description(
          "If result_state is an ERROR, this field provides the primary reason for scan's termination and more details, if such are available.",
        ),
      ),
      executionState: v.pipe(
        v.picklist(['EXECUTION_STATE_UNSPECIFIED', 'QUEUED', 'SCANNING', 'FINISHED']),
        v.description('The execution state of the ScanRun.'),
      ),
      hasVulnerabilities: v.pipe(
        v.boolean(),
        v.description('Whether the scan run has found any vulnerabilities.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          "The resource name of the ScanRun. The name follows the format of 'projects/{projectId}/scanConfigs/{scanConfigId}/scanRuns/{scanRunId}'. The ScanRun IDs are generated by the system.",
        ),
      ),
      progressPercent: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The percentage of total completion ranging from 0 to 100. If the scan is in queue, the value is 0. If the scan is running, the value ranges from 0 to 100. If the scan is finished, the value is 100.',
        ),
      ),
      resultState: v.pipe(
        v.picklist(['RESULT_STATE_UNSPECIFIED', 'SUCCESS', 'ERROR', 'KILLED']),
        v.description(
          'The result state of the ScanRun. This field is only available after the execution state reaches "FINISHED".',
        ),
      ),
      startTime: v.pipe(v.string(), v.description('The time at which the ScanRun started.')),
      urlsCrawledCount: v.pipe(
        v.string(),
        v.description(
          'The number of URLs crawled during this ScanRun. If the scan is in progress, the value represents the number of URLs crawled up to now.',
        ),
      ),
      urlsTestedCount: v.pipe(
        v.string(),
        v.description(
          'The number of URLs tested during this ScanRun. If the scan is in progress, the value represents the number of URLs tested up to now. The number of URLs tested is usually larger than the number URLS crawled because typically a crawled URL is tested with multiple test payloads.',
        ),
      ),
      warningTraces: v.pipe(
        v.array(ScanRunWarningTraceSchema),
        v.description('A list of warnings, if such are encountered during this scan run.'),
      ),
    }),
  ),
  v.description(
    'A ScanRun is a output-only resource representing an actual run of the scan. Next id: 12',
  ),
)

export type ScanRun = v.InferOutput<typeof ScanRunSchema>

export const ScheduleSchema = v.pipe(
  v.partial(
    v.object({
      intervalDurationDays: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Required. The duration of time between executions in days.'),
      ),
      scheduleTime: v.pipe(
        v.string(),
        v.description(
          'A timestamp indicates when the next run will be scheduled. The value is refreshed by the server after each run. If unspecified, it will default to current server time, which means the scan will be scheduled to start immediately.',
        ),
      ),
    }),
  ),
  v.description('Scan schedule configuration.'),
)

export type Schedule = v.InferOutput<typeof ScheduleSchema>

export const ScanConfigSchema = v.pipe(
  v.partial(
    v.object({
      authentication: v.pipe(
        AuthenticationSchema,
        v.description(
          'The authentication configuration. If specified, service will use the authentication configuration during scanning.',
        ),
      ),
      blacklistPatterns: v.pipe(
        v.array(v.string()),
        v.description(
          'The excluded URL patterns as described in https://cloud.google.com/security-command-center/docs/how-to-use-web-security-scanner#excluding_urls',
        ),
      ),
      displayName: v.pipe(
        v.string(),
        v.description('Required. The user provided display name of the ScanConfig.'),
      ),
      exportToSecurityCommandCenter: v.pipe(
        v.picklist(['EXPORT_TO_SECURITY_COMMAND_CENTER_UNSPECIFIED', 'ENABLED', 'DISABLED']),
        v.description(
          'Controls export of scan configurations and results to Security Command Center.',
        ),
      ),
      ignoreHttpStatusErrors: v.pipe(
        v.boolean(),
        v.description('Whether to keep scanning even if most requests return HTTP error codes.'),
      ),
      latestRun: v.pipe(ScanRunSchema, v.description('Latest ScanRun if available.')),
      managedScan: v.pipe(
        v.boolean(),
        v.description('Whether the scan config is managed by Web Security Scanner, output only.'),
      ),
      maxQps: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The maximum QPS during scanning. A valid value ranges from 5 to 20 inclusively. If the field is unspecified or its value is set 0, server will default to 15. Other values outside of [5, 20] range will be rejected with INVALID_ARGUMENT error.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          "The resource name of the ScanConfig. The name follows the format of 'projects/{projectId}/scanConfigs/{scanConfigId}'. The ScanConfig IDs are generated by the system.",
        ),
      ),
      riskLevel: v.pipe(
        v.picklist(['RISK_LEVEL_UNSPECIFIED', 'NORMAL', 'LOW']),
        v.description('The risk level selected for the scan'),
      ),
      schedule: v.pipe(ScheduleSchema, v.description('The schedule of the ScanConfig.')),
      startingUrls: v.pipe(
        v.array(v.string()),
        v.description('Required. The starting URLs from which the scanner finds site pages.'),
      ),
      staticIpScan: v.pipe(
        v.boolean(),
        v.description(
          'Whether the scan configuration has enabled static IP address scan feature. If enabled, the scanner will access applications from static IP addresses.',
        ),
      ),
      targetPlatforms: v.pipe(
        v.array(
          v.picklist([
            'TARGET_PLATFORM_UNSPECIFIED',
            'APP_ENGINE',
            'COMPUTE',
            'CLOUD_RUN',
            'CLOUD_FUNCTIONS',
          ]),
        ),
        v.description(
          'Set of Google Cloud platforms targeted by the scan. If empty, APP_ENGINE will be used as a default.',
        ),
      ),
      userAgent: v.pipe(
        v.picklist(['USER_AGENT_UNSPECIFIED', 'CHROME_LINUX', 'CHROME_ANDROID', 'SAFARI_IPHONE']),
        v.description('The user agent used during scanning.'),
      ),
    }),
  ),
  v.description('A ScanConfig resource contains the configurations to launch a scan.'),
)

export type ScanConfig = v.InferOutput<typeof ScanConfigSchema>

export const ListScanConfigsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
        ),
      ),
      scanConfigs: v.pipe(
        v.array(ScanConfigSchema),
        v.description('The list of ScanConfigs returned.'),
      ),
    }),
  ),
  v.description('Response for the `ListScanConfigs` method.'),
)

export type ListScanConfigsResponse = v.InferOutput<typeof ListScanConfigsResponseSchema>

export const ListScanRunsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
        ),
      ),
      scanRuns: v.pipe(v.array(ScanRunSchema), v.description('The list of ScanRuns returned.')),
    }),
  ),
  v.description('Response for the `ListScanRuns` method.'),
)

export type ListScanRunsResponse = v.InferOutput<typeof ListScanRunsResponseSchema>

export const StartScanRunRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request for the `StartScanRun` method.'),
)

export type StartScanRunRequest = v.InferOutput<typeof StartScanRunRequestSchema>

export const StopScanRunRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request for the `StopScanRun` method.'),
)

export type StopScanRunRequest = v.InferOutput<typeof StopScanRunRequestSchema>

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
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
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
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const getV1betaNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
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
  response: FindingSchema,
})

export const deleteV1betaNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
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
  response: EmptySchema,
})

export const patchV1betaNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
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
      updateMask: v.string(),
    }),
  ),
  json: ScanConfigSchema,
  response: ScanConfigSchema,
})

export const postV1betaNameStartHandler = defineHandler({
  param: v.object({ name: v.string() }),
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
  json: StartScanRunRequestSchema,
  response: ScanRunSchema,
})

export const postV1betaNameStopHandler = defineHandler({
  param: v.object({ name: v.string() }),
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
  json: StopScanRunRequestSchema,
  response: ScanRunSchema,
})

export const getV1betaParentCrawledUrlsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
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
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListCrawledUrlsResponseSchema,
})

export const getV1betaParentFindingTypeStatsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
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
  response: ListFindingTypeStatsResponseSchema,
})

export const getV1betaParentFindingsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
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
      filter: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListFindingsResponseSchema,
})

export const getV1betaParentScanConfigsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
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
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListScanConfigsResponseSchema,
})

export const postV1betaParentScanConfigsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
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
  json: ScanConfigSchema,
  response: ScanConfigSchema,
})

export const getV1betaParentScanRunsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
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
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListScanRunsResponseSchema,
})
