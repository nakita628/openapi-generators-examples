import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const CustomAccountSchema = Schema.Struct({
  loginUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The login form URL of the website.' }),
  ),
  password: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Input only. The password of the custom account. The credential is stored encrypted and not returned in any response nor included in audit logs.',
    }),
  ),
  username: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The user name of the custom account.' }),
  ),
}).annotate({ description: 'Describes authentication configuration that uses a custom account.' })

export type CustomAccount = Schema.Schema.Type<typeof CustomAccountSchema>

export const GoogleAccountSchema = Schema.Struct({
  password: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Input only. The password of the Google account. The credential is stored encrypted and not returned in any response nor included in audit logs.',
    }),
  ),
  username: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The user name of the Google account.' }),
  ),
}).annotate({ description: 'Describes authentication configuration that uses a Google account.' })

export type GoogleAccount = Schema.Schema.Type<typeof GoogleAccountSchema>

export const IapTestServiceAccountInfoSchema = Schema.Struct({
  targetAudienceClientId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Describes OAuth2 Client ID of resources protected by Identity-Aware-Proxy(IAP).',
    }),
  ),
}).annotate({
  description:
    'Describes authentication configuration when Web-Security-Scanner service account is added in Identity-Aware-Proxy (IAP) access policies.',
})

export type IapTestServiceAccountInfo = Schema.Schema.Type<typeof IapTestServiceAccountInfoSchema>

export const IapCredentialSchema = Schema.Struct({
  iapTestServiceAccountInfo: Schema.optionalKey(
    IapTestServiceAccountInfoSchema.annotate({
      description:
        'Authentication configuration when Web-Security-Scanner service account is added in Identity-Aware-Proxy (IAP) access policies.',
    }),
  ),
}).annotate({
  description: 'Describes authentication configuration for Identity-Aware-Proxy (IAP).',
})

export type IapCredential = Schema.Schema.Type<typeof IapCredentialSchema>

export const AuthenticationSchema = Schema.Struct({
  customAccount: Schema.optionalKey(
    CustomAccountSchema.annotate({ description: 'Authentication using a custom account.' }),
  ),
  googleAccount: Schema.optionalKey(
    GoogleAccountSchema.annotate({ description: 'Authentication using a Google account.' }),
  ),
  iapCredential: Schema.optionalKey(
    IapCredentialSchema.annotate({
      description: 'Authentication using Identity-Aware-Proxy (IAP).',
    }),
  ),
}).annotate({ description: 'Scan authentication configuration.' })

export type Authentication = Schema.Schema.Type<typeof AuthenticationSchema>

export const CrawledUrlSchema = Schema.Struct({
  body: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The body of the request that was used to visit the URL.',
    }),
  ),
  httpMethod: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The http method of the request that was used to visit the URL, in uppercase.',
    }),
  ),
  url: Schema.optionalKey(Schema.String.annotate({ description: 'The URL that was crawled.' })),
}).annotate({
  description:
    'A CrawledUrl resource represents a URL that was crawled during a ScanRun. Web Security Scanner Service crawls the web applications, following all links within the scope of sites, to find the URLs to test against.',
})

export type CrawledUrl = Schema.Schema.Type<typeof CrawledUrlSchema>

export const EmptySchema = Schema.Struct({}).annotate({
  description:
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
})

export type Empty = Schema.Schema.Type<typeof EmptySchema>

export const FormSchema = Schema.Struct({
  actionUri: Schema.optionalKey(
    Schema.String.annotate({
      description: "! The URI where to send the form when it's submitted.",
    }),
  ),
  fields: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: '! The names of form fields related to the vulnerability.',
    }),
  ),
}).annotate({ description: '! Information about a vulnerability with an HTML.' })

export type Form = Schema.Schema.Type<typeof FormSchema>

export const OutdatedLibrarySchema = Schema.Struct({
  learnMoreUrls: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'URLs to learn more information about the vulnerabilities in the library.',
    }),
  ),
  libraryName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the outdated library.' }),
  ),
  version: Schema.optionalKey(Schema.String.annotate({ description: 'The version number.' })),
}).annotate({ description: 'Information reported for an outdated library.' })

export type OutdatedLibrary = Schema.Schema.Type<typeof OutdatedLibrarySchema>

export const ViolatingResourceSchema = Schema.Struct({
  contentType: Schema.optionalKey(
    Schema.String.annotate({ description: 'The MIME type of this resource.' }),
  ),
  resourceUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'URL of this violating resource.' }),
  ),
}).annotate({
  description:
    'Information regarding any resource causing the vulnerability such as JavaScript sources, image, audio files, etc.',
})

export type ViolatingResource = Schema.Schema.Type<typeof ViolatingResourceSchema>

export const HeaderSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Header name.' })),
  value: Schema.optionalKey(Schema.String.annotate({ description: 'Header value.' })),
}).annotate({ description: 'Describes a HTTP Header.' })

export type Header = Schema.Schema.Type<typeof HeaderSchema>

export const VulnerableHeadersSchema = Schema.Struct({
  headers: Schema.optionalKey(
    Schema.Array(HeaderSchema).annotate({ description: 'List of vulnerable headers.' }),
  ),
  missingHeaders: Schema.optionalKey(
    Schema.Array(HeaderSchema).annotate({ description: 'List of missing headers.' }),
  ),
}).annotate({ description: 'Information about vulnerable or missing HTTP Headers.' })

export type VulnerableHeaders = Schema.Schema.Type<typeof VulnerableHeadersSchema>

export const VulnerableParametersSchema = Schema.Struct({
  parameterNames: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'The vulnerable parameter names.' }),
  ),
}).annotate({ description: 'Information about vulnerable request parameters.' })

export type VulnerableParameters = Schema.Schema.Type<typeof VulnerableParametersSchema>

export const XssSchema = Schema.Struct({
  errorMessage: Schema.optionalKey(
    Schema.String.annotate({ description: 'An error message generated by a javascript breakage.' }),
  ),
  stackTraces: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Stack traces leading to the point where the XSS occurred.',
    }),
  ),
}).annotate({ description: 'Information reported for an XSS.' })

export type Xss = Schema.Schema.Type<typeof XssSchema>

export const XxeSchema = Schema.Struct({
  payloadLocation: Schema.optionalKey(
    Schema.Literals(['LOCATION_UNSPECIFIED', 'COMPLETE_REQUEST_BODY']).annotate({
      description: 'Location within the request where the payload was placed.',
    }),
  ),
  payloadValue: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The XML string that triggered the XXE vulnerability. Non-payload values might be redacted.',
    }),
  ),
}).annotate({ description: 'Information reported for an XXE.' })

export type Xxe = Schema.Schema.Type<typeof XxeSchema>

export const FindingSchema = Schema.Struct({
  body: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The body of the request that triggered the vulnerability.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'The description of the vulnerability.' }),
  ),
  finalUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL where the browser lands when the vulnerability is detected.',
    }),
  ),
  findingType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The type of the Finding. Detailed and up-to-date information on findings can be found here: https://cloud.google.com/security-command-center/docs/how-to-remediate-web-security-scanner',
    }),
  ),
  form: Schema.optionalKey(
    FormSchema.annotate({
      description:
        'An addon containing information reported for a vulnerability with an HTML form, if any.',
    }),
  ),
  frameUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If the vulnerability was originated from nested IFrame, the immediate parent IFrame is reported.',
    }),
  ),
  fuzzedUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The URL produced by the server-side fuzzer and used in the request that triggered the vulnerability.',
    }),
  ),
  httpMethod: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The http method of the request that triggered the vulnerability, in uppercase.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The resource name of the Finding. The name follows the format of 'projects/{projectId}/scanConfigs/{scanConfigId}/scanruns/{scanRunId}/findings/{findingId}'. The finding IDs are generated by the system.",
    }),
  ),
  outdatedLibrary: Schema.optionalKey(
    OutdatedLibrarySchema.annotate({
      description: 'An addon containing information about outdated libraries.',
    }),
  ),
  reproductionUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The URL containing human-readable payload that user can leverage to reproduce the vulnerability.',
    }),
  ),
  severity: Schema.optionalKey(
    Schema.Literals(['SEVERITY_UNSPECIFIED', 'CRITICAL', 'HIGH', 'MEDIUM', 'LOW']).annotate({
      description: 'The severity level of the reported vulnerability.',
    }),
  ),
  trackingId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The tracking ID uniquely identifies a vulnerability instance across multiple ScanRuns.',
    }),
  ),
  violatingResource: Schema.optionalKey(
    ViolatingResourceSchema.annotate({
      description:
        'An addon containing detailed information regarding any resource causing the vulnerability such as JavaScript sources, image, audio files, etc.',
    }),
  ),
  vulnerableHeaders: Schema.optionalKey(
    VulnerableHeadersSchema.annotate({
      description: 'An addon containing information about vulnerable or missing HTTP headers.',
    }),
  ),
  vulnerableParameters: Schema.optionalKey(
    VulnerableParametersSchema.annotate({
      description:
        'An addon containing information about request parameters which were found to be vulnerable.',
    }),
  ),
  xss: Schema.optionalKey(
    XssSchema.annotate({
      description: 'An addon containing information reported for an XSS, if any.',
    }),
  ),
  xxe: Schema.optionalKey(
    XxeSchema.annotate({
      description: 'An addon containing information reported for an XXE, if any.',
    }),
  ),
}).annotate({
  description:
    'A Finding resource represents a vulnerability instance identified during a ScanRun.',
})

export type Finding = Schema.Schema.Type<typeof FindingSchema>

export const FindingTypeStatsSchema = Schema.Struct({
  findingCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The count of findings belonging to this finding type.',
    }),
  ),
  findingType: Schema.optionalKey(
    Schema.String.annotate({ description: 'The finding type associated with the stats.' }),
  ),
}).annotate({
  description:
    'A FindingTypeStats resource represents stats regarding a specific FindingType of Findings under a given ScanRun.',
})

export type FindingTypeStats = Schema.Schema.Type<typeof FindingTypeStatsSchema>

export const ListCrawledUrlsResponseSchema = Schema.Struct({
  crawledUrls: Schema.optionalKey(
    Schema.Array(CrawledUrlSchema).annotate({ description: 'The list of CrawledUrls returned.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token to retrieve the next page of results, or empty if there are no more results in the list.',
    }),
  ),
}).annotate({ description: 'Response for the `ListCrawledUrls` method.' })

export type ListCrawledUrlsResponse = Schema.Schema.Type<typeof ListCrawledUrlsResponseSchema>

export const ListFindingTypeStatsResponseSchema = Schema.Struct({
  findingTypeStats: Schema.optionalKey(
    Schema.Array(FindingTypeStatsSchema).annotate({
      description: 'The list of FindingTypeStats returned.',
    }),
  ),
}).annotate({ description: 'Response for the `ListFindingTypeStats` method.' })

export type ListFindingTypeStatsResponse = Schema.Schema.Type<
  typeof ListFindingTypeStatsResponseSchema
>

export const ListFindingsResponseSchema = Schema.Struct({
  findings: Schema.optionalKey(
    Schema.Array(FindingSchema).annotate({ description: 'The list of Findings returned.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token to retrieve the next page of results, or empty if there are no more results in the list.',
    }),
  ),
}).annotate({ description: 'Response for the `ListFindings` method.' })

export type ListFindingsResponse = Schema.Schema.Type<typeof ListFindingsResponseSchema>

export const ScanConfigErrorSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'Indicates the reason code for a configuration failure.' }),
  ),
  fieldName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Indicates the full name of the ScanConfig field that triggers this error, for example "scan_config.max_qps". This field is provided for troubleshooting purposes only and its actual value can change in the future.',
    }),
  ),
}).annotate({
  description:
    'Defines a custom error message used by CreateScanConfig and UpdateScanConfig APIs when scan configuration validation fails. It is also reported as part of a ScanRunErrorTrace message if scan validation fails due to a scan configuration error.',
})

export type ScanConfigError = Schema.Schema.Type<typeof ScanConfigErrorSchema>

export const ScanRunErrorTraceSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.Literals([
      'CODE_UNSPECIFIED',
      'INTERNAL_ERROR',
      'SCAN_CONFIG_ISSUE',
      'AUTHENTICATION_CONFIG_ISSUE',
      'TIMED_OUT_WHILE_SCANNING',
      'TOO_MANY_REDIRECTS',
      'TOO_MANY_HTTP_ERRORS',
      'STARTING_URLS_CRAWL_HTTP_ERRORS',
    ]).annotate({ description: 'Indicates the error reason code.' }),
  ),
  mostCommonHttpErrorCode: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'If the scan encounters TOO_MANY_HTTP_ERRORS, this field indicates the most common HTTP error code, if such is available. For example, if this code is 404, the scan has encountered too many NOT_FOUND responses.',
    }),
  ),
  scanConfigError: Schema.optionalKey(
    ScanConfigErrorSchema.annotate({
      description:
        'If the scan encounters SCAN_CONFIG_ISSUE error, this field has the error message encountered during scan configuration validation that is performed before each scan run.',
    }),
  ),
}).annotate({ description: 'Output only. Defines an error trace message for a ScanRun.' })

export type ScanRunErrorTrace = Schema.Schema.Type<typeof ScanRunErrorTraceSchema>

export const ScanRunWarningTraceSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.Literals([
      'CODE_UNSPECIFIED',
      'INSUFFICIENT_CRAWL_RESULTS',
      'TOO_MANY_CRAWL_RESULTS',
      'TOO_MANY_FUZZ_TASKS',
      'BLOCKED_BY_IAP',
      'NO_STARTING_URL_FOUND_FOR_MANAGED_SCAN',
    ]).annotate({ description: 'Indicates the warning code.' }),
  ),
}).annotate({
  description:
    'Output only. Defines a warning trace message for ScanRun. Warning traces provide customers with useful information that helps make the scanning process more effective.',
})

export type ScanRunWarningTrace = Schema.Schema.Type<typeof ScanRunWarningTraceSchema>

export const ScanRunSchema = Schema.Struct({
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The time at which the ScanRun reached termination state - that the ScanRun is either finished or stopped by user.',
    }),
  ),
  errorTrace: Schema.optionalKey(
    ScanRunErrorTraceSchema.annotate({
      description:
        "If result_state is an ERROR, this field provides the primary reason for scan's termination and more details, if such are available.",
    }),
  ),
  executionState: Schema.optionalKey(
    Schema.Literals(['EXECUTION_STATE_UNSPECIFIED', 'QUEUED', 'SCANNING', 'FINISHED']).annotate({
      description: 'The execution state of the ScanRun.',
    }),
  ),
  hasVulnerabilities: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the scan run has found any vulnerabilities.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The resource name of the ScanRun. The name follows the format of 'projects/{projectId}/scanConfigs/{scanConfigId}/scanRuns/{scanRunId}'. The ScanRun IDs are generated by the system.",
    }),
  ),
  progressPercent: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The percentage of total completion ranging from 0 to 100. If the scan is in queue, the value is 0. If the scan is running, the value ranges from 0 to 100. If the scan is finished, the value is 100.',
    }),
  ),
  resultState: Schema.optionalKey(
    Schema.Literals(['RESULT_STATE_UNSPECIFIED', 'SUCCESS', 'ERROR', 'KILLED']).annotate({
      description:
        'The result state of the ScanRun. This field is only available after the execution state reaches "FINISHED".',
    }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time at which the ScanRun started.' }),
  ),
  urlsCrawledCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The number of URLs crawled during this ScanRun. If the scan is in progress, the value represents the number of URLs crawled up to now.',
    }),
  ),
  urlsTestedCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The number of URLs tested during this ScanRun. If the scan is in progress, the value represents the number of URLs tested up to now. The number of URLs tested is usually larger than the number URLS crawled because typically a crawled URL is tested with multiple test payloads.',
    }),
  ),
  warningTraces: Schema.optionalKey(
    Schema.Array(ScanRunWarningTraceSchema).annotate({
      description: 'A list of warnings, if such are encountered during this scan run.',
    }),
  ),
}).annotate({
  description:
    'A ScanRun is a output-only resource representing an actual run of the scan. Next id: 12',
})

export type ScanRun = Schema.Schema.Type<typeof ScanRunSchema>

export const ScheduleSchema = Schema.Struct({
  intervalDurationDays: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Required. The duration of time between executions in days.',
    }),
  ),
  scheduleTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A timestamp indicates when the next run will be scheduled. The value is refreshed by the server after each run. If unspecified, it will default to current server time, which means the scan will be scheduled to start immediately.',
    }),
  ),
}).annotate({ description: 'Scan schedule configuration.' })

export type Schedule = Schema.Schema.Type<typeof ScheduleSchema>

export const ScanConfigSchema = Schema.Struct({
  authentication: Schema.optionalKey(
    AuthenticationSchema.annotate({
      description:
        'The authentication configuration. If specified, service will use the authentication configuration during scanning.',
    }),
  ),
  blacklistPatterns: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The excluded URL patterns as described in https://cloud.google.com/security-command-center/docs/how-to-use-web-security-scanner#excluding_urls',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The user provided display name of the ScanConfig.',
    }),
  ),
  exportToSecurityCommandCenter: Schema.optionalKey(
    Schema.Literals([
      'EXPORT_TO_SECURITY_COMMAND_CENTER_UNSPECIFIED',
      'ENABLED',
      'DISABLED',
    ]).annotate({
      description: 'Controls export of scan configurations and results to Security Command Center.',
    }),
  ),
  ignoreHttpStatusErrors: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether to keep scanning even if most requests return HTTP error codes.',
    }),
  ),
  latestRun: Schema.optionalKey(
    ScanRunSchema.annotate({ description: 'Latest ScanRun if available.' }),
  ),
  managedScan: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the scan config is managed by Web Security Scanner, output only.',
    }),
  ),
  maxQps: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The maximum QPS during scanning. A valid value ranges from 5 to 20 inclusively. If the field is unspecified or its value is set 0, server will default to 15. Other values outside of [5, 20] range will be rejected with INVALID_ARGUMENT error.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The resource name of the ScanConfig. The name follows the format of 'projects/{projectId}/scanConfigs/{scanConfigId}'. The ScanConfig IDs are generated by the system.",
    }),
  ),
  riskLevel: Schema.optionalKey(
    Schema.Literals(['RISK_LEVEL_UNSPECIFIED', 'NORMAL', 'LOW']).annotate({
      description: 'The risk level selected for the scan',
    }),
  ),
  schedule: Schema.optionalKey(
    ScheduleSchema.annotate({ description: 'The schedule of the ScanConfig.' }),
  ),
  startingUrls: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Required. The starting URLs from which the scanner finds site pages.',
    }),
  ),
  staticIpScan: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the scan configuration has enabled static IP address scan feature. If enabled, the scanner will access applications from static IP addresses.',
    }),
  ),
  targetPlatforms: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'TARGET_PLATFORM_UNSPECIFIED',
        'APP_ENGINE',
        'COMPUTE',
        'CLOUD_RUN',
        'CLOUD_FUNCTIONS',
      ]),
    ).annotate({
      description:
        'Set of Google Cloud platforms targeted by the scan. If empty, APP_ENGINE will be used as a default.',
    }),
  ),
  userAgent: Schema.optionalKey(
    Schema.Literals([
      'USER_AGENT_UNSPECIFIED',
      'CHROME_LINUX',
      'CHROME_ANDROID',
      'SAFARI_IPHONE',
    ]).annotate({ description: 'The user agent used during scanning.' }),
  ),
}).annotate({ description: 'A ScanConfig resource contains the configurations to launch a scan.' })

export type ScanConfig = Schema.Schema.Type<typeof ScanConfigSchema>

export const ListScanConfigsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token to retrieve the next page of results, or empty if there are no more results in the list.',
    }),
  ),
  scanConfigs: Schema.optionalKey(
    Schema.Array(ScanConfigSchema).annotate({ description: 'The list of ScanConfigs returned.' }),
  ),
}).annotate({ description: 'Response for the `ListScanConfigs` method.' })

export type ListScanConfigsResponse = Schema.Schema.Type<typeof ListScanConfigsResponseSchema>

export const ListScanRunsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token to retrieve the next page of results, or empty if there are no more results in the list.',
    }),
  ),
  scanRuns: Schema.optionalKey(
    Schema.Array(ScanRunSchema).annotate({ description: 'The list of ScanRuns returned.' }),
  ),
}).annotate({ description: 'Response for the `ListScanRuns` method.' })

export type ListScanRunsResponse = Schema.Schema.Type<typeof ListScanRunsResponseSchema>

export const StartScanRunRequestSchema = Schema.Struct({}).annotate({
  description: 'Request for the `StartScanRun` method.',
})

export type StartScanRunRequest = Schema.Schema.Type<typeof StartScanRunRequestSchema>

export const StopScanRunRequestSchema = Schema.Struct({}).annotate({
  description: 'Request for the `StopScanRun` method.',
})

export type StopScanRunRequest = Schema.Schema.Type<typeof StopScanRunRequestSchema>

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
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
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
  response: Schema.toStandardSchemaV1(FindingSchema),
})

export const deleteV1betaNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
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
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const patchV1betaNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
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
      updateMask: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ScanConfigSchema),
  response: Schema.toStandardSchemaV1(ScanConfigSchema),
})

export const postV1betaNameStartHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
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
  json: Schema.toStandardSchemaV1(StartScanRunRequestSchema),
  response: Schema.toStandardSchemaV1(ScanRunSchema),
})

export const postV1betaNameStopHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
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
  json: Schema.toStandardSchemaV1(StopScanRunRequestSchema),
  response: Schema.toStandardSchemaV1(ScanRunSchema),
})

export const getV1betaParentCrawledUrlsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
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
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListCrawledUrlsResponseSchema),
})

export const getV1betaParentFindingTypeStatsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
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
  response: Schema.toStandardSchemaV1(ListFindingTypeStatsResponseSchema),
})

export const getV1betaParentFindingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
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
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListFindingsResponseSchema),
})

export const getV1betaParentScanConfigsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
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
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListScanConfigsResponseSchema),
})

export const postV1betaParentScanConfigsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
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
  json: Schema.toStandardSchemaV1(ScanConfigSchema),
  response: Schema.toStandardSchemaV1(ScanConfigSchema),
})

export const getV1betaParentScanRunsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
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
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListScanRunsResponseSchema),
})
