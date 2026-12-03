import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const CustomAccountSchema = type({
  'loginUrl?': type('string').describe('Required. The login form URL of the website.'),
  'password?': type('string').describe(
    'Required. Input only. The password of the custom account. The credential is stored encrypted and not returned in any response nor included in audit logs.',
  ),
  'username?': type('string').describe('Required. The user name of the custom account.'),
}).describe('Describes authentication configuration that uses a custom account.')

export type CustomAccount = typeof CustomAccountSchema.infer

export const GoogleAccountSchema = type({
  'password?': type('string').describe(
    'Required. Input only. The password of the Google account. The credential is stored encrypted and not returned in any response nor included in audit logs.',
  ),
  'username?': type('string').describe('Required. The user name of the Google account.'),
}).describe('Describes authentication configuration that uses a Google account.')

export type GoogleAccount = typeof GoogleAccountSchema.infer

export const IapTestServiceAccountInfoSchema = type({
  'targetAudienceClientId?': type('string').describe(
    'Required. Describes OAuth2 Client ID of resources protected by Identity-Aware-Proxy(IAP).',
  ),
}).describe(
  'Describes authentication configuration when Web-Security-Scanner service account is added in Identity-Aware-Proxy (IAP) access policies.',
)

export type IapTestServiceAccountInfo = typeof IapTestServiceAccountInfoSchema.infer

export const IapCredentialSchema = type({
  'iapTestServiceAccountInfo?': IapTestServiceAccountInfoSchema.describe(
    'Authentication configuration when Web-Security-Scanner service account is added in Identity-Aware-Proxy (IAP) access policies.',
  ),
}).describe('Describes authentication configuration for Identity-Aware-Proxy (IAP).')

export type IapCredential = typeof IapCredentialSchema.infer

export const AuthenticationSchema = type({
  'customAccount?': CustomAccountSchema.describe('Authentication using a custom account.'),
  'googleAccount?': GoogleAccountSchema.describe('Authentication using a Google account.'),
  'iapCredential?': IapCredentialSchema.describe(
    'Authentication using Identity-Aware-Proxy (IAP).',
  ),
}).describe('Scan authentication configuration.')

export type Authentication = typeof AuthenticationSchema.infer

export const CrawledUrlSchema = type({
  'body?': type('string').describe('The body of the request that was used to visit the URL.'),
  'httpMethod?': type('string').describe(
    'The http method of the request that was used to visit the URL, in uppercase.',
  ),
  'url?': type('string').describe('The URL that was crawled.'),
}).describe(
  'A CrawledUrl resource represents a URL that was crawled during a ScanRun. Web Security Scanner Service crawls the web applications, following all links within the scope of sites, to find the URLs to test against.',
)

export type CrawledUrl = typeof CrawledUrlSchema.infer

export const EmptySchema = type({}).describe(
  'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
)

export type Empty = typeof EmptySchema.infer

export const FormSchema = type({
  'actionUri?': type('string').describe("! The URI where to send the form when it's submitted."),
  'fields?': type('string[]').describe('! The names of form fields related to the vulnerability.'),
}).describe('! Information about a vulnerability with an HTML.')

export type Form = typeof FormSchema.infer

export const OutdatedLibrarySchema = type({
  'learnMoreUrls?': type('string[]').describe(
    'URLs to learn more information about the vulnerabilities in the library.',
  ),
  'libraryName?': type('string').describe('The name of the outdated library.'),
  'version?': type('string').describe('The version number.'),
}).describe('Information reported for an outdated library.')

export type OutdatedLibrary = typeof OutdatedLibrarySchema.infer

export const ViolatingResourceSchema = type({
  'contentType?': type('string').describe('The MIME type of this resource.'),
  'resourceUrl?': type('string').describe('URL of this violating resource.'),
}).describe(
  'Information regarding any resource causing the vulnerability such as JavaScript sources, image, audio files, etc.',
)

export type ViolatingResource = typeof ViolatingResourceSchema.infer

export const HeaderSchema = type({
  'name?': type('string').describe('Header name.'),
  'value?': type('string').describe('Header value.'),
}).describe('Describes a HTTP Header.')

export type Header = typeof HeaderSchema.infer

export const VulnerableHeadersSchema = type({
  'headers?': type(HeaderSchema).array().describe('List of vulnerable headers.'),
  'missingHeaders?': type(HeaderSchema).array().describe('List of missing headers.'),
}).describe('Information about vulnerable or missing HTTP Headers.')

export type VulnerableHeaders = typeof VulnerableHeadersSchema.infer

export const VulnerableParametersSchema = type({
  'parameterNames?': type('string[]').describe('The vulnerable parameter names.'),
}).describe('Information about vulnerable request parameters.')

export type VulnerableParameters = typeof VulnerableParametersSchema.infer

export const XssSchema = type({
  'errorMessage?': type('string').describe('An error message generated by a javascript breakage.'),
  'stackTraces?': type('string[]').describe(
    'Stack traces leading to the point where the XSS occurred.',
  ),
}).describe('Information reported for an XSS.')

export type Xss = typeof XssSchema.infer

export const XxeSchema = type({
  'payloadLocation?': type("'LOCATION_UNSPECIFIED' | 'COMPLETE_REQUEST_BODY'").describe(
    'Location within the request where the payload was placed.',
  ),
  'payloadValue?': type('string').describe(
    'The XML string that triggered the XXE vulnerability. Non-payload values might be redacted.',
  ),
}).describe('Information reported for an XXE.')

export type Xxe = typeof XxeSchema.infer

export const FindingSchema = type({
  'body?': type('string').describe('The body of the request that triggered the vulnerability.'),
  'description?': type('string').describe('The description of the vulnerability.'),
  'finalUrl?': type('string').describe(
    'The URL where the browser lands when the vulnerability is detected.',
  ),
  'findingType?': type('string').describe(
    'The type of the Finding. Detailed and up-to-date information on findings can be found here: https://cloud.google.com/security-command-center/docs/how-to-remediate-web-security-scanner',
  ),
  'form?': FormSchema.describe(
    'An addon containing information reported for a vulnerability with an HTML form, if any.',
  ),
  'frameUrl?': type('string').describe(
    'If the vulnerability was originated from nested IFrame, the immediate parent IFrame is reported.',
  ),
  'fuzzedUrl?': type('string').describe(
    'The URL produced by the server-side fuzzer and used in the request that triggered the vulnerability.',
  ),
  'httpMethod?': type('string').describe(
    'The http method of the request that triggered the vulnerability, in uppercase.',
  ),
  'name?': type('string').describe(
    "The resource name of the Finding. The name follows the format of 'projects/{projectId}/scanConfigs/{scanConfigId}/scanruns/{scanRunId}/findings/{findingId}'. The finding IDs are generated by the system.",
  ),
  'outdatedLibrary?': OutdatedLibrarySchema.describe(
    'An addon containing information about outdated libraries.',
  ),
  'reproductionUrl?': type('string').describe(
    'The URL containing human-readable payload that user can leverage to reproduce the vulnerability.',
  ),
  'severity?': type("'SEVERITY_UNSPECIFIED' | 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW'").describe(
    'The severity level of the reported vulnerability.',
  ),
  'trackingId?': type('string').describe(
    'The tracking ID uniquely identifies a vulnerability instance across multiple ScanRuns.',
  ),
  'violatingResource?': ViolatingResourceSchema.describe(
    'An addon containing detailed information regarding any resource causing the vulnerability such as JavaScript sources, image, audio files, etc.',
  ),
  'vulnerableHeaders?': VulnerableHeadersSchema.describe(
    'An addon containing information about vulnerable or missing HTTP headers.',
  ),
  'vulnerableParameters?': VulnerableParametersSchema.describe(
    'An addon containing information about request parameters which were found to be vulnerable.',
  ),
  'xss?': XssSchema.describe('An addon containing information reported for an XSS, if any.'),
  'xxe?': XxeSchema.describe('An addon containing information reported for an XXE, if any.'),
}).describe('A Finding resource represents a vulnerability instance identified during a ScanRun.')

export type Finding = typeof FindingSchema.infer

export const FindingTypeStatsSchema = type({
  'findingCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The count of findings belonging to this finding type.',
  ),
  'findingType?': type('string').describe('The finding type associated with the stats.'),
}).describe(
  'A FindingTypeStats resource represents stats regarding a specific FindingType of Findings under a given ScanRun.',
)

export type FindingTypeStats = typeof FindingTypeStatsSchema.infer

export const ListCrawledUrlsResponseSchema = type({
  'crawledUrls?': type(CrawledUrlSchema).array().describe('The list of CrawledUrls returned.'),
  'nextPageToken?': type('string').describe(
    'Token to retrieve the next page of results, or empty if there are no more results in the list.',
  ),
}).describe('Response for the `ListCrawledUrls` method.')

export type ListCrawledUrlsResponse = typeof ListCrawledUrlsResponseSchema.infer

export const ListFindingTypeStatsResponseSchema = type({
  'findingTypeStats?': type(FindingTypeStatsSchema)
    .array()
    .describe('The list of FindingTypeStats returned.'),
}).describe('Response for the `ListFindingTypeStats` method.')

export type ListFindingTypeStatsResponse = typeof ListFindingTypeStatsResponseSchema.infer

export const ListFindingsResponseSchema = type({
  'findings?': type(FindingSchema).array().describe('The list of Findings returned.'),
  'nextPageToken?': type('string').describe(
    'Token to retrieve the next page of results, or empty if there are no more results in the list.',
  ),
}).describe('Response for the `ListFindings` method.')

export type ListFindingsResponse = typeof ListFindingsResponseSchema.infer

export const ScanConfigErrorSchema = type({
  'code?': type
    .enumerated(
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
    )
    .describe('Indicates the reason code for a configuration failure.'),
  'fieldName?': type('string').describe(
    'Indicates the full name of the ScanConfig field that triggers this error, for example "scan_config.max_qps". This field is provided for troubleshooting purposes only and its actual value can change in the future.',
  ),
}).describe(
  'Defines a custom error message used by CreateScanConfig and UpdateScanConfig APIs when scan configuration validation fails. It is also reported as part of a ScanRunErrorTrace message if scan validation fails due to a scan configuration error.',
)

export type ScanConfigError = typeof ScanConfigErrorSchema.infer

export const ScanRunErrorTraceSchema = type({
  'code?': type(
    "'CODE_UNSPECIFIED' | 'INTERNAL_ERROR' | 'SCAN_CONFIG_ISSUE' | 'AUTHENTICATION_CONFIG_ISSUE' | 'TIMED_OUT_WHILE_SCANNING' | 'TOO_MANY_REDIRECTS' | 'TOO_MANY_HTTP_ERRORS' | 'STARTING_URLS_CRAWL_HTTP_ERRORS'",
  ).describe('Indicates the error reason code.'),
  'mostCommonHttpErrorCode?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'If the scan encounters TOO_MANY_HTTP_ERRORS, this field indicates the most common HTTP error code, if such is available. For example, if this code is 404, the scan has encountered too many NOT_FOUND responses.',
  ),
  'scanConfigError?': ScanConfigErrorSchema.describe(
    'If the scan encounters SCAN_CONFIG_ISSUE error, this field has the error message encountered during scan configuration validation that is performed before each scan run.',
  ),
}).describe('Output only. Defines an error trace message for a ScanRun.')

export type ScanRunErrorTrace = typeof ScanRunErrorTraceSchema.infer

export const ScanRunWarningTraceSchema = type({
  'code?': type(
    "'CODE_UNSPECIFIED' | 'INSUFFICIENT_CRAWL_RESULTS' | 'TOO_MANY_CRAWL_RESULTS' | 'TOO_MANY_FUZZ_TASKS' | 'BLOCKED_BY_IAP' | 'NO_STARTING_URL_FOUND_FOR_MANAGED_SCAN'",
  ).describe('Indicates the warning code.'),
}).describe(
  'Output only. Defines a warning trace message for ScanRun. Warning traces provide customers with useful information that helps make the scanning process more effective.',
)

export type ScanRunWarningTrace = typeof ScanRunWarningTraceSchema.infer

export const ScanRunSchema = type({
  'endTime?': type('string').describe(
    'The time at which the ScanRun reached termination state - that the ScanRun is either finished or stopped by user.',
  ),
  'errorTrace?': ScanRunErrorTraceSchema.describe(
    "If result_state is an ERROR, this field provides the primary reason for scan's termination and more details, if such are available.",
  ),
  'executionState?': type(
    "'EXECUTION_STATE_UNSPECIFIED' | 'QUEUED' | 'SCANNING' | 'FINISHED'",
  ).describe('The execution state of the ScanRun.'),
  'hasVulnerabilities?': type('boolean').describe(
    'Whether the scan run has found any vulnerabilities.',
  ),
  'name?': type('string').describe(
    "The resource name of the ScanRun. The name follows the format of 'projects/{projectId}/scanConfigs/{scanConfigId}/scanRuns/{scanRunId}'. The ScanRun IDs are generated by the system.",
  ),
  'progressPercent?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The percentage of total completion ranging from 0 to 100. If the scan is in queue, the value is 0. If the scan is running, the value ranges from 0 to 100. If the scan is finished, the value is 100.',
  ),
  'resultState?': type("'RESULT_STATE_UNSPECIFIED' | 'SUCCESS' | 'ERROR' | 'KILLED'").describe(
    'The result state of the ScanRun. This field is only available after the execution state reaches "FINISHED".',
  ),
  'startTime?': type('string').describe('The time at which the ScanRun started.'),
  'urlsCrawledCount?': type('string').describe(
    'The number of URLs crawled during this ScanRun. If the scan is in progress, the value represents the number of URLs crawled up to now.',
  ),
  'urlsTestedCount?': type('string').describe(
    'The number of URLs tested during this ScanRun. If the scan is in progress, the value represents the number of URLs tested up to now. The number of URLs tested is usually larger than the number URLS crawled because typically a crawled URL is tested with multiple test payloads.',
  ),
  'warningTraces?': type(ScanRunWarningTraceSchema)
    .array()
    .describe('A list of warnings, if such are encountered during this scan run.'),
}).describe(
  'A ScanRun is a output-only resource representing an actual run of the scan. Next id: 12',
)

export type ScanRun = typeof ScanRunSchema.infer

export const ScheduleSchema = type({
  'intervalDurationDays?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Required. The duration of time between executions in days.'),
  'scheduleTime?': type('string').describe(
    'A timestamp indicates when the next run will be scheduled. The value is refreshed by the server after each run. If unspecified, it will default to current server time, which means the scan will be scheduled to start immediately.',
  ),
}).describe('Scan schedule configuration.')

export type Schedule = typeof ScheduleSchema.infer

export const ScanConfigSchema = type({
  'authentication?': AuthenticationSchema.describe(
    'The authentication configuration. If specified, service will use the authentication configuration during scanning.',
  ),
  'blacklistPatterns?': type('string[]').describe(
    'The excluded URL patterns as described in https://cloud.google.com/security-command-center/docs/how-to-use-web-security-scanner#excluding_urls',
  ),
  'displayName?': type('string').describe(
    'Required. The user provided display name of the ScanConfig.',
  ),
  'exportToSecurityCommandCenter?': type(
    "'EXPORT_TO_SECURITY_COMMAND_CENTER_UNSPECIFIED' | 'ENABLED' | 'DISABLED'",
  ).describe('Controls export of scan configurations and results to Security Command Center.'),
  'ignoreHttpStatusErrors?': type('boolean').describe(
    'Whether to keep scanning even if most requests return HTTP error codes.',
  ),
  'latestRun?': ScanRunSchema.describe('Latest ScanRun if available.'),
  'managedScan?': type('boolean').describe(
    'Whether the scan config is managed by Web Security Scanner, output only.',
  ),
  'maxQps?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum QPS during scanning. A valid value ranges from 5 to 20 inclusively. If the field is unspecified or its value is set 0, server will default to 15. Other values outside of [5, 20] range will be rejected with INVALID_ARGUMENT error.',
  ),
  'name?': type('string').describe(
    "The resource name of the ScanConfig. The name follows the format of 'projects/{projectId}/scanConfigs/{scanConfigId}'. The ScanConfig IDs are generated by the system.",
  ),
  'riskLevel?': type("'RISK_LEVEL_UNSPECIFIED' | 'NORMAL' | 'LOW'").describe(
    'The risk level selected for the scan',
  ),
  'schedule?': ScheduleSchema.describe('The schedule of the ScanConfig.'),
  'startingUrls?': type('string[]').describe(
    'Required. The starting URLs from which the scanner finds site pages.',
  ),
  'staticIpScan?': type('boolean').describe(
    'Whether the scan configuration has enabled static IP address scan feature. If enabled, the scanner will access applications from static IP addresses.',
  ),
  'targetPlatforms?': type(
    "'TARGET_PLATFORM_UNSPECIFIED' | 'APP_ENGINE' | 'COMPUTE' | 'CLOUD_RUN' | 'CLOUD_FUNCTIONS'",
  )
    .array()
    .describe(
      'Set of Google Cloud platforms targeted by the scan. If empty, APP_ENGINE will be used as a default.',
    ),
  'userAgent?': type(
    "'USER_AGENT_UNSPECIFIED' | 'CHROME_LINUX' | 'CHROME_ANDROID' | 'SAFARI_IPHONE'",
  ).describe('The user agent used during scanning.'),
}).describe('A ScanConfig resource contains the configurations to launch a scan.')

export type ScanConfig = typeof ScanConfigSchema.infer

export const ListScanConfigsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'Token to retrieve the next page of results, or empty if there are no more results in the list.',
  ),
  'scanConfigs?': type(ScanConfigSchema).array().describe('The list of ScanConfigs returned.'),
}).describe('Response for the `ListScanConfigs` method.')

export type ListScanConfigsResponse = typeof ListScanConfigsResponseSchema.infer

export const ListScanRunsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'Token to retrieve the next page of results, or empty if there are no more results in the list.',
  ),
  'scanRuns?': type(ScanRunSchema).array().describe('The list of ScanRuns returned.'),
}).describe('Response for the `ListScanRuns` method.')

export type ListScanRunsResponse = typeof ListScanRunsResponseSchema.infer

export const StartScanRunRequestSchema = type({}).describe('Request for the `StartScanRun` method.')

export type StartScanRunRequest = typeof StartScanRunRequestSchema.infer

export const StopScanRunRequestSchema = type({}).describe('Request for the `StopScanRun` method.')

export type StopScanRunRequest = typeof StopScanRunRequestSchema.infer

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
  param: { '~standard': type({ name: 'string' })['~standard'] },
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
  response: { '~standard': FindingSchema['~standard'] },
})

export const deleteV1betaNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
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
  response: { '~standard': EmptySchema['~standard'] },
})

export const patchV1betaNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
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
      'updateMask?': 'string',
    })['~standard'],
  },
  json: { '~standard': ScanConfigSchema['~standard'] },
  response: { '~standard': ScanConfigSchema['~standard'] },
})

export const postV1betaNameStartHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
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
  json: { '~standard': StartScanRunRequestSchema['~standard'] },
  response: { '~standard': ScanRunSchema['~standard'] },
})

export const postV1betaNameStopHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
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
  json: { '~standard': StopScanRunRequestSchema['~standard'] },
  response: { '~standard': ScanRunSchema['~standard'] },
})

export const getV1betaParentCrawledUrlsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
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
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListCrawledUrlsResponseSchema['~standard'] },
})

export const getV1betaParentFindingTypeStatsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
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
  response: { '~standard': ListFindingTypeStatsResponseSchema['~standard'] },
})

export const getV1betaParentFindingsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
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
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListFindingsResponseSchema['~standard'] },
})

export const getV1betaParentScanConfigsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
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
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListScanConfigsResponseSchema['~standard'] },
})

export const postV1betaParentScanConfigsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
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
  json: { '~standard': ScanConfigSchema['~standard'] },
  response: { '~standard': ScanConfigSchema['~standard'] },
})

export const getV1betaParentScanRunsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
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
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListScanRunsResponseSchema['~standard'] },
})
