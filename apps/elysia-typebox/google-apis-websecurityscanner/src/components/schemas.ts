import { t } from 'elysia'

export const CustomAccountSchema = t.Object(
  {
    loginUrl: t.Optional(t.String({ description: 'Required. The login form URL of the website.' })),
    password: t.Optional(
      t.String({
        description:
          'Required. Input only. The password of the custom account. The credential is stored encrypted and not returned in any response nor included in audit logs.',
      }),
    ),
    username: t.Optional(
      t.String({ description: 'Required. The user name of the custom account.' }),
    ),
  },
  { description: 'Describes authentication configuration that uses a custom account.' },
)

export const GoogleAccountSchema = t.Object(
  {
    password: t.Optional(
      t.String({
        description:
          'Required. Input only. The password of the Google account. The credential is stored encrypted and not returned in any response nor included in audit logs.',
      }),
    ),
    username: t.Optional(
      t.String({ description: 'Required. The user name of the Google account.' }),
    ),
  },
  { description: 'Describes authentication configuration that uses a Google account.' },
)

export const IapTestServiceAccountInfoSchema = t.Object(
  {
    targetAudienceClientId: t.Optional(
      t.String({
        description:
          'Required. Describes OAuth2 Client ID of resources protected by Identity-Aware-Proxy(IAP).',
      }),
    ),
  },
  {
    description:
      'Describes authentication configuration when Web-Security-Scanner service account is added in Identity-Aware-Proxy (IAP) access policies.',
  },
)

export const IapCredentialSchema = t.Object(
  { iapTestServiceAccountInfo: t.Optional(IapTestServiceAccountInfoSchema) },
  { description: 'Describes authentication configuration for Identity-Aware-Proxy (IAP).' },
)

export const AuthenticationSchema = t.Object(
  {
    customAccount: t.Optional(CustomAccountSchema),
    googleAccount: t.Optional(GoogleAccountSchema),
    iapCredential: t.Optional(IapCredentialSchema),
  },
  { description: 'Scan authentication configuration.' },
)

export const CrawledUrlSchema = t.Object(
  {
    body: t.Optional(
      t.String({ description: 'The body of the request that was used to visit the URL.' }),
    ),
    httpMethod: t.Optional(
      t.String({
        description: 'The http method of the request that was used to visit the URL, in uppercase.',
      }),
    ),
    url: t.Optional(t.String({ description: 'The URL that was crawled.' })),
  },
  {
    description:
      'A CrawledUrl resource represents a URL that was crawled during a ScanRun. Web Security Scanner Service crawls the web applications, following all links within the scope of sites, to find the URLs to test against.',
  },
)

export const EmptySchema = t.Object(
  {},
  {
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export const FormSchema = t.Object(
  {
    actionUri: t.Optional(
      t.String({ description: "! The URI where to send the form when it's submitted." }),
    ),
    fields: t.Optional(
      t.Array(t.String(), {
        description: '! The names of form fields related to the vulnerability.',
      }),
    ),
  },
  { description: '! Information about a vulnerability with an HTML.' },
)

export const OutdatedLibrarySchema = t.Object(
  {
    learnMoreUrls: t.Optional(
      t.Array(t.String(), {
        description: 'URLs to learn more information about the vulnerabilities in the library.',
      }),
    ),
    libraryName: t.Optional(t.String({ description: 'The name of the outdated library.' })),
    version: t.Optional(t.String({ description: 'The version number.' })),
  },
  { description: 'Information reported for an outdated library.' },
)

export const ViolatingResourceSchema = t.Object(
  {
    contentType: t.Optional(t.String({ description: 'The MIME type of this resource.' })),
    resourceUrl: t.Optional(t.String({ description: 'URL of this violating resource.' })),
  },
  {
    description:
      'Information regarding any resource causing the vulnerability such as JavaScript sources, image, audio files, etc.',
  },
)

export const HeaderSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'Header name.' })),
    value: t.Optional(t.String({ description: 'Header value.' })),
  },
  { description: 'Describes a HTTP Header.' },
)

export const VulnerableHeadersSchema = t.Object(
  {
    headers: t.Optional(t.Array(HeaderSchema, { description: 'List of vulnerable headers.' })),
    missingHeaders: t.Optional(t.Array(HeaderSchema, { description: 'List of missing headers.' })),
  },
  { description: 'Information about vulnerable or missing HTTP Headers.' },
)

export const VulnerableParametersSchema = t.Object(
  {
    parameterNames: t.Optional(
      t.Array(t.String(), { description: 'The vulnerable parameter names.' }),
    ),
  },
  { description: 'Information about vulnerable request parameters.' },
)

export const XssSchema = t.Object(
  {
    errorMessage: t.Optional(
      t.String({ description: 'An error message generated by a javascript breakage.' }),
    ),
    stackTraces: t.Optional(
      t.Array(t.String(), {
        description: 'Stack traces leading to the point where the XSS occurred.',
      }),
    ),
  },
  { description: 'Information reported for an XSS.' },
)

export const XxeSchema = t.Object(
  {
    payloadLocation: t.Optional(
      t.UnionEnum(['LOCATION_UNSPECIFIED', 'COMPLETE_REQUEST_BODY'], {
        description: 'Location within the request where the payload was placed.',
        default: undefined,
      }),
    ),
    payloadValue: t.Optional(
      t.String({
        description:
          'The XML string that triggered the XXE vulnerability. Non-payload values might be redacted.',
      }),
    ),
  },
  { description: 'Information reported for an XXE.' },
)

export const FindingSchema = t.Object(
  {
    body: t.Optional(
      t.String({ description: 'The body of the request that triggered the vulnerability.' }),
    ),
    description: t.Optional(t.String({ description: 'The description of the vulnerability.' })),
    finalUrl: t.Optional(
      t.String({
        description: 'The URL where the browser lands when the vulnerability is detected.',
      }),
    ),
    findingType: t.Optional(
      t.String({
        description:
          'The type of the Finding. Detailed and up-to-date information on findings can be found here: https://cloud.google.com/security-command-center/docs/how-to-remediate-web-security-scanner',
      }),
    ),
    form: t.Optional(FormSchema),
    frameUrl: t.Optional(
      t.String({
        description:
          'If the vulnerability was originated from nested IFrame, the immediate parent IFrame is reported.',
      }),
    ),
    fuzzedUrl: t.Optional(
      t.String({
        description:
          'The URL produced by the server-side fuzzer and used in the request that triggered the vulnerability.',
      }),
    ),
    httpMethod: t.Optional(
      t.String({
        description:
          'The http method of the request that triggered the vulnerability, in uppercase.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          "The resource name of the Finding. The name follows the format of 'projects/{projectId}/scanConfigs/{scanConfigId}/scanruns/{scanRunId}/findings/{findingId}'. The finding IDs are generated by the system.",
      }),
    ),
    outdatedLibrary: t.Optional(OutdatedLibrarySchema),
    reproductionUrl: t.Optional(
      t.String({
        description:
          'The URL containing human-readable payload that user can leverage to reproduce the vulnerability.',
      }),
    ),
    severity: t.Optional(
      t.UnionEnum(['SEVERITY_UNSPECIFIED', 'CRITICAL', 'HIGH', 'MEDIUM', 'LOW'], {
        description: 'The severity level of the reported vulnerability.',
        default: undefined,
      }),
    ),
    trackingId: t.Optional(
      t.String({
        description:
          'The tracking ID uniquely identifies a vulnerability instance across multiple ScanRuns.',
      }),
    ),
    violatingResource: t.Optional(ViolatingResourceSchema),
    vulnerableHeaders: t.Optional(VulnerableHeadersSchema),
    vulnerableParameters: t.Optional(VulnerableParametersSchema),
    xss: t.Optional(XssSchema),
    xxe: t.Optional(XxeSchema),
  },
  {
    description:
      'A Finding resource represents a vulnerability instance identified during a ScanRun.',
  },
)

export const FindingTypeStatsSchema = t.Object(
  {
    findingCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The count of findings belonging to this finding type.',
      }),
    ),
    findingType: t.Optional(
      t.String({ description: 'The finding type associated with the stats.' }),
    ),
  },
  {
    description:
      'A FindingTypeStats resource represents stats regarding a specific FindingType of Findings under a given ScanRun.',
  },
)

export const ListCrawledUrlsResponseSchema = t.Object(
  {
    crawledUrls: t.Optional(
      t.Array(CrawledUrlSchema, { description: 'The list of CrawledUrls returned.' }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
  },
  { description: 'Response for the `ListCrawledUrls` method.' },
)

export const ListFindingTypeStatsResponseSchema = t.Object(
  {
    findingTypeStats: t.Optional(
      t.Array(FindingTypeStatsSchema, { description: 'The list of FindingTypeStats returned.' }),
    ),
  },
  { description: 'Response for the `ListFindingTypeStats` method.' },
)

export const ListFindingsResponseSchema = t.Object(
  {
    findings: t.Optional(t.Array(FindingSchema, { description: 'The list of Findings returned.' })),
    nextPageToken: t.Optional(
      t.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
  },
  { description: 'Response for the `ListFindings` method.' },
)

export const ScanConfigErrorSchema = t.Object(
  {
    code: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description: 'Indicates the reason code for a configuration failure.',
          default: undefined,
        },
      ),
    ),
    fieldName: t.Optional(
      t.String({
        description:
          'Indicates the full name of the ScanConfig field that triggers this error, for example "scan_config.max_qps". This field is provided for troubleshooting purposes only and its actual value can change in the future.',
      }),
    ),
  },
  {
    description:
      'Defines a custom error message used by CreateScanConfig and UpdateScanConfig APIs when scan configuration validation fails. It is also reported as part of a ScanRunErrorTrace message if scan validation fails due to a scan configuration error.',
  },
)

export const ScanRunErrorTraceSchema = t.Object(
  {
    code: t.Optional(
      t.UnionEnum(
        [
          'CODE_UNSPECIFIED',
          'INTERNAL_ERROR',
          'SCAN_CONFIG_ISSUE',
          'AUTHENTICATION_CONFIG_ISSUE',
          'TIMED_OUT_WHILE_SCANNING',
          'TOO_MANY_REDIRECTS',
          'TOO_MANY_HTTP_ERRORS',
          'STARTING_URLS_CRAWL_HTTP_ERRORS',
        ],
        { description: 'Indicates the error reason code.', default: undefined },
      ),
    ),
    mostCommonHttpErrorCode: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'If the scan encounters TOO_MANY_HTTP_ERRORS, this field indicates the most common HTTP error code, if such is available. For example, if this code is 404, the scan has encountered too many NOT_FOUND responses.',
      }),
    ),
    scanConfigError: t.Optional(ScanConfigErrorSchema),
  },
  { description: 'Output only. Defines an error trace message for a ScanRun.' },
)

export const ScanRunWarningTraceSchema = t.Object(
  {
    code: t.Optional(
      t.UnionEnum(
        [
          'CODE_UNSPECIFIED',
          'INSUFFICIENT_CRAWL_RESULTS',
          'TOO_MANY_CRAWL_RESULTS',
          'TOO_MANY_FUZZ_TASKS',
          'BLOCKED_BY_IAP',
          'NO_STARTING_URL_FOUND_FOR_MANAGED_SCAN',
        ],
        { description: 'Indicates the warning code.', default: undefined },
      ),
    ),
  },
  {
    description:
      'Output only. Defines a warning trace message for ScanRun. Warning traces provide customers with useful information that helps make the scanning process more effective.',
  },
)

export const ScanRunSchema = t.Object(
  {
    endTime: t.Optional(
      t.String({
        description:
          'The time at which the ScanRun reached termination state - that the ScanRun is either finished or stopped by user.',
      }),
    ),
    errorTrace: t.Optional(ScanRunErrorTraceSchema),
    executionState: t.Optional(
      t.UnionEnum(['EXECUTION_STATE_UNSPECIFIED', 'QUEUED', 'SCANNING', 'FINISHED'], {
        description: 'The execution state of the ScanRun.',
        default: undefined,
      }),
    ),
    hasVulnerabilities: t.Optional(
      t.Boolean({ description: 'Whether the scan run has found any vulnerabilities.' }),
    ),
    name: t.Optional(
      t.String({
        description:
          "The resource name of the ScanRun. The name follows the format of 'projects/{projectId}/scanConfigs/{scanConfigId}/scanRuns/{scanRunId}'. The ScanRun IDs are generated by the system.",
      }),
    ),
    progressPercent: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The percentage of total completion ranging from 0 to 100. If the scan is in queue, the value is 0. If the scan is running, the value ranges from 0 to 100. If the scan is finished, the value is 100.',
      }),
    ),
    resultState: t.Optional(
      t.UnionEnum(['RESULT_STATE_UNSPECIFIED', 'SUCCESS', 'ERROR', 'KILLED'], {
        description:
          'The result state of the ScanRun. This field is only available after the execution state reaches "FINISHED".',
        default: undefined,
      }),
    ),
    startTime: t.Optional(t.String({ description: 'The time at which the ScanRun started.' })),
    urlsCrawledCount: t.Optional(
      t.String({
        description:
          'The number of URLs crawled during this ScanRun. If the scan is in progress, the value represents the number of URLs crawled up to now.',
      }),
    ),
    urlsTestedCount: t.Optional(
      t.String({
        description:
          'The number of URLs tested during this ScanRun. If the scan is in progress, the value represents the number of URLs tested up to now. The number of URLs tested is usually larger than the number URLS crawled because typically a crawled URL is tested with multiple test payloads.',
      }),
    ),
    warningTraces: t.Optional(
      t.Array(ScanRunWarningTraceSchema, {
        description: 'A list of warnings, if such are encountered during this scan run.',
      }),
    ),
  },
  {
    description:
      'A ScanRun is a output-only resource representing an actual run of the scan. Next id: 12',
  },
)

export const ScheduleSchema = t.Object(
  {
    intervalDurationDays: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Required. The duration of time between executions in days.',
      }),
    ),
    scheduleTime: t.Optional(
      t.String({
        description:
          'A timestamp indicates when the next run will be scheduled. The value is refreshed by the server after each run. If unspecified, it will default to current server time, which means the scan will be scheduled to start immediately.',
      }),
    ),
  },
  { description: 'Scan schedule configuration.' },
)

export const ScanConfigSchema = t.Object(
  {
    authentication: t.Optional(AuthenticationSchema),
    blacklistPatterns: t.Optional(
      t.Array(t.String(), {
        description:
          'The excluded URL patterns as described in https://cloud.google.com/security-command-center/docs/how-to-use-web-security-scanner#excluding_urls',
      }),
    ),
    displayName: t.Optional(
      t.String({ description: 'Required. The user provided display name of the ScanConfig.' }),
    ),
    exportToSecurityCommandCenter: t.Optional(
      t.UnionEnum(['EXPORT_TO_SECURITY_COMMAND_CENTER_UNSPECIFIED', 'ENABLED', 'DISABLED'], {
        description:
          'Controls export of scan configurations and results to Security Command Center.',
        default: undefined,
      }),
    ),
    ignoreHttpStatusErrors: t.Optional(
      t.Boolean({
        description: 'Whether to keep scanning even if most requests return HTTP error codes.',
      }),
    ),
    latestRun: t.Optional(ScanRunSchema),
    managedScan: t.Optional(
      t.Boolean({
        description: 'Whether the scan config is managed by Web Security Scanner, output only.',
      }),
    ),
    maxQps: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The maximum QPS during scanning. A valid value ranges from 5 to 20 inclusively. If the field is unspecified or its value is set 0, server will default to 15. Other values outside of [5, 20] range will be rejected with INVALID_ARGUMENT error.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          "The resource name of the ScanConfig. The name follows the format of 'projects/{projectId}/scanConfigs/{scanConfigId}'. The ScanConfig IDs are generated by the system.",
      }),
    ),
    riskLevel: t.Optional(
      t.UnionEnum(['RISK_LEVEL_UNSPECIFIED', 'NORMAL', 'LOW'], {
        description: 'The risk level selected for the scan',
        default: undefined,
      }),
    ),
    schedule: t.Optional(ScheduleSchema),
    startingUrls: t.Optional(
      t.Array(t.String(), {
        description: 'Required. The starting URLs from which the scanner finds site pages.',
      }),
    ),
    staticIpScan: t.Optional(
      t.Boolean({
        description:
          'Whether the scan configuration has enabled static IP address scan feature. If enabled, the scanner will access applications from static IP addresses.',
      }),
    ),
    targetPlatforms: t.Optional(
      t.Array(
        t.UnionEnum(
          ['TARGET_PLATFORM_UNSPECIFIED', 'APP_ENGINE', 'COMPUTE', 'CLOUD_RUN', 'CLOUD_FUNCTIONS'],
          { default: undefined },
        ),
        {
          description:
            'Set of Google Cloud platforms targeted by the scan. If empty, APP_ENGINE will be used as a default.',
        },
      ),
    ),
    userAgent: t.Optional(
      t.UnionEnum(['USER_AGENT_UNSPECIFIED', 'CHROME_LINUX', 'CHROME_ANDROID', 'SAFARI_IPHONE'], {
        description: 'The user agent used during scanning.',
        default: undefined,
      }),
    ),
  },
  { description: 'A ScanConfig resource contains the configurations to launch a scan.' },
)

export const ListScanConfigsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
    scanConfigs: t.Optional(
      t.Array(ScanConfigSchema, { description: 'The list of ScanConfigs returned.' }),
    ),
  },
  { description: 'Response for the `ListScanConfigs` method.' },
)

export const ListScanRunsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
    scanRuns: t.Optional(t.Array(ScanRunSchema, { description: 'The list of ScanRuns returned.' })),
  },
  { description: 'Response for the `ListScanRuns` method.' },
)

export const StartScanRunRequestSchema = t.Object(
  {},
  { description: 'Request for the `StartScanRun` method.' },
)

export const StopScanRunRequestSchema = t.Object(
  {},
  { description: 'Request for the `StopScanRun` method.' },
)
