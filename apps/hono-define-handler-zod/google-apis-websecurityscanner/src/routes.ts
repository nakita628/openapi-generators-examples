import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const CustomAccountSchema = z
  .object({
    loginUrl: z
      .string()
      .meta({ description: 'Required. The login form URL of the website.' })
      .exactOptional(),
    password: z
      .string()
      .meta({
        description:
          'Required. Input only. The password of the custom account. The credential is stored encrypted and not returned in any response nor included in audit logs.',
      })
      .exactOptional(),
    username: z
      .string()
      .meta({ description: 'Required. The user name of the custom account.' })
      .exactOptional(),
  })
  .meta({ description: 'Describes authentication configuration that uses a custom account.' })

export type CustomAccount = z.infer<typeof CustomAccountSchema>

export const GoogleAccountSchema = z
  .object({
    password: z
      .string()
      .meta({
        description:
          'Required. Input only. The password of the Google account. The credential is stored encrypted and not returned in any response nor included in audit logs.',
      })
      .exactOptional(),
    username: z
      .string()
      .meta({ description: 'Required. The user name of the Google account.' })
      .exactOptional(),
  })
  .meta({ description: 'Describes authentication configuration that uses a Google account.' })

export type GoogleAccount = z.infer<typeof GoogleAccountSchema>

export const IapTestServiceAccountInfoSchema = z
  .object({
    targetAudienceClientId: z
      .string()
      .meta({
        description:
          'Required. Describes OAuth2 Client ID of resources protected by Identity-Aware-Proxy(IAP).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Describes authentication configuration when Web-Security-Scanner service account is added in Identity-Aware-Proxy (IAP) access policies.',
  })

export type IapTestServiceAccountInfo = z.infer<typeof IapTestServiceAccountInfoSchema>

export const IapCredentialSchema = z
  .object({
    iapTestServiceAccountInfo: IapTestServiceAccountInfoSchema.meta({
      description:
        'Authentication configuration when Web-Security-Scanner service account is added in Identity-Aware-Proxy (IAP) access policies.',
    }).exactOptional(),
  })
  .meta({ description: 'Describes authentication configuration for Identity-Aware-Proxy (IAP).' })

export type IapCredential = z.infer<typeof IapCredentialSchema>

export const AuthenticationSchema = z
  .object({
    customAccount: CustomAccountSchema.meta({
      description: 'Authentication using a custom account.',
    }).exactOptional(),
    googleAccount: GoogleAccountSchema.meta({
      description: 'Authentication using a Google account.',
    }).exactOptional(),
    iapCredential: IapCredentialSchema.meta({
      description: 'Authentication using Identity-Aware-Proxy (IAP).',
    }).exactOptional(),
  })
  .meta({ description: 'Scan authentication configuration.' })

export type Authentication = z.infer<typeof AuthenticationSchema>

export const CrawledUrlSchema = z
  .object({
    body: z
      .string()
      .meta({ description: 'The body of the request that was used to visit the URL.' })
      .exactOptional(),
    httpMethod: z
      .string()
      .meta({
        description: 'The http method of the request that was used to visit the URL, in uppercase.',
      })
      .exactOptional(),
    url: z.string().meta({ description: 'The URL that was crawled.' }).exactOptional(),
  })
  .meta({
    description:
      'A CrawledUrl resource represents a URL that was crawled during a ScanRun. Web Security Scanner Service crawls the web applications, following all links within the scope of sites, to find the URLs to test against.',
  })

export type CrawledUrl = z.infer<typeof CrawledUrlSchema>

export const EmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })

export type Empty = z.infer<typeof EmptySchema>

export const FormSchema = z
  .object({
    actionUri: z
      .string()
      .meta({ description: "! The URI where to send the form when it's submitted." })
      .exactOptional(),
    fields: z
      .array(z.string())
      .meta({ description: '! The names of form fields related to the vulnerability.' })
      .exactOptional(),
  })
  .meta({ description: '! Information about a vulnerability with an HTML.' })

export type Form = z.infer<typeof FormSchema>

export const OutdatedLibrarySchema = z
  .object({
    learnMoreUrls: z
      .array(z.string())
      .meta({
        description: 'URLs to learn more information about the vulnerabilities in the library.',
      })
      .exactOptional(),
    libraryName: z
      .string()
      .meta({ description: 'The name of the outdated library.' })
      .exactOptional(),
    version: z.string().meta({ description: 'The version number.' }).exactOptional(),
  })
  .meta({ description: 'Information reported for an outdated library.' })

export type OutdatedLibrary = z.infer<typeof OutdatedLibrarySchema>

export const ViolatingResourceSchema = z
  .object({
    contentType: z
      .string()
      .meta({ description: 'The MIME type of this resource.' })
      .exactOptional(),
    resourceUrl: z
      .string()
      .meta({ description: 'URL of this violating resource.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Information regarding any resource causing the vulnerability such as JavaScript sources, image, audio files, etc.',
  })

export type ViolatingResource = z.infer<typeof ViolatingResourceSchema>

export const HeaderSchema = z
  .object({
    name: z.string().meta({ description: 'Header name.' }).exactOptional(),
    value: z.string().meta({ description: 'Header value.' }).exactOptional(),
  })
  .meta({ description: 'Describes a HTTP Header.' })

export type Header = z.infer<typeof HeaderSchema>

export const VulnerableHeadersSchema = z
  .object({
    headers: z
      .array(HeaderSchema)
      .meta({ description: 'List of vulnerable headers.' })
      .exactOptional(),
    missingHeaders: z
      .array(HeaderSchema)
      .meta({ description: 'List of missing headers.' })
      .exactOptional(),
  })
  .meta({ description: 'Information about vulnerable or missing HTTP Headers.' })

export type VulnerableHeaders = z.infer<typeof VulnerableHeadersSchema>

export const VulnerableParametersSchema = z
  .object({
    parameterNames: z
      .array(z.string())
      .meta({ description: 'The vulnerable parameter names.' })
      .exactOptional(),
  })
  .meta({ description: 'Information about vulnerable request parameters.' })

export type VulnerableParameters = z.infer<typeof VulnerableParametersSchema>

export const XssSchema = z
  .object({
    errorMessage: z
      .string()
      .meta({ description: 'An error message generated by a javascript breakage.' })
      .exactOptional(),
    stackTraces: z
      .array(z.string())
      .meta({ description: 'Stack traces leading to the point where the XSS occurred.' })
      .exactOptional(),
  })
  .meta({ description: 'Information reported for an XSS.' })

export type Xss = z.infer<typeof XssSchema>

export const XxeSchema = z
  .object({
    payloadLocation: z
      .enum(['LOCATION_UNSPECIFIED', 'COMPLETE_REQUEST_BODY'])
      .meta({ description: 'Location within the request where the payload was placed.' })
      .exactOptional(),
    payloadValue: z
      .string()
      .meta({
        description:
          'The XML string that triggered the XXE vulnerability. Non-payload values might be redacted.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Information reported for an XXE.' })

export type Xxe = z.infer<typeof XxeSchema>

export const FindingSchema = z
  .object({
    body: z
      .string()
      .meta({ description: 'The body of the request that triggered the vulnerability.' })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'The description of the vulnerability.' })
      .exactOptional(),
    finalUrl: z
      .string()
      .meta({ description: 'The URL where the browser lands when the vulnerability is detected.' })
      .exactOptional(),
    findingType: z
      .string()
      .meta({
        description:
          'The type of the Finding. Detailed and up-to-date information on findings can be found here: https://cloud.google.com/security-command-center/docs/how-to-remediate-web-security-scanner',
      })
      .exactOptional(),
    form: FormSchema.meta({
      description:
        'An addon containing information reported for a vulnerability with an HTML form, if any.',
    }).exactOptional(),
    frameUrl: z
      .string()
      .meta({
        description:
          'If the vulnerability was originated from nested IFrame, the immediate parent IFrame is reported.',
      })
      .exactOptional(),
    fuzzedUrl: z
      .string()
      .meta({
        description:
          'The URL produced by the server-side fuzzer and used in the request that triggered the vulnerability.',
      })
      .exactOptional(),
    httpMethod: z
      .string()
      .meta({
        description:
          'The http method of the request that triggered the vulnerability, in uppercase.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          "The resource name of the Finding. The name follows the format of 'projects/{projectId}/scanConfigs/{scanConfigId}/scanruns/{scanRunId}/findings/{findingId}'. The finding IDs are generated by the system.",
      })
      .exactOptional(),
    outdatedLibrary: OutdatedLibrarySchema.meta({
      description: 'An addon containing information about outdated libraries.',
    }).exactOptional(),
    reproductionUrl: z
      .string()
      .meta({
        description:
          'The URL containing human-readable payload that user can leverage to reproduce the vulnerability.',
      })
      .exactOptional(),
    severity: z
      .enum(['SEVERITY_UNSPECIFIED', 'CRITICAL', 'HIGH', 'MEDIUM', 'LOW'])
      .meta({ description: 'The severity level of the reported vulnerability.' })
      .exactOptional(),
    trackingId: z
      .string()
      .meta({
        description:
          'The tracking ID uniquely identifies a vulnerability instance across multiple ScanRuns.',
      })
      .exactOptional(),
    violatingResource: ViolatingResourceSchema.meta({
      description:
        'An addon containing detailed information regarding any resource causing the vulnerability such as JavaScript sources, image, audio files, etc.',
    }).exactOptional(),
    vulnerableHeaders: VulnerableHeadersSchema.meta({
      description: 'An addon containing information about vulnerable or missing HTTP headers.',
    }).exactOptional(),
    vulnerableParameters: VulnerableParametersSchema.meta({
      description:
        'An addon containing information about request parameters which were found to be vulnerable.',
    }).exactOptional(),
    xss: XssSchema.meta({
      description: 'An addon containing information reported for an XSS, if any.',
    }).exactOptional(),
    xxe: XxeSchema.meta({
      description: 'An addon containing information reported for an XXE, if any.',
    }).exactOptional(),
  })
  .meta({
    description:
      'A Finding resource represents a vulnerability instance identified during a ScanRun.',
  })

export type Finding = z.infer<typeof FindingSchema>

export const FindingTypeStatsSchema = z
  .object({
    findingCount: z
      .int32()
      .meta({ description: 'The count of findings belonging to this finding type.' })
      .exactOptional(),
    findingType: z
      .string()
      .meta({ description: 'The finding type associated with the stats.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A FindingTypeStats resource represents stats regarding a specific FindingType of Findings under a given ScanRun.',
  })

export type FindingTypeStats = z.infer<typeof FindingTypeStatsSchema>

export const ListCrawledUrlsResponseSchema = z
  .object({
    crawledUrls: z
      .array(CrawledUrlSchema)
      .meta({ description: 'The list of CrawledUrls returned.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response for the `ListCrawledUrls` method.' })

export type ListCrawledUrlsResponse = z.infer<typeof ListCrawledUrlsResponseSchema>

export const ListFindingTypeStatsResponseSchema = z
  .object({
    findingTypeStats: z
      .array(FindingTypeStatsSchema)
      .meta({ description: 'The list of FindingTypeStats returned.' })
      .exactOptional(),
  })
  .meta({ description: 'Response for the `ListFindingTypeStats` method.' })

export type ListFindingTypeStatsResponse = z.infer<typeof ListFindingTypeStatsResponseSchema>

export const ListFindingsResponseSchema = z
  .object({
    findings: z
      .array(FindingSchema)
      .meta({ description: 'The list of Findings returned.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response for the `ListFindings` method.' })

export type ListFindingsResponse = z.infer<typeof ListFindingsResponseSchema>

export const ScanConfigErrorSchema = z
  .object({
    code: z
      .enum([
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
      ])
      .meta({ description: 'Indicates the reason code for a configuration failure.' })
      .exactOptional(),
    fieldName: z
      .string()
      .meta({
        description:
          'Indicates the full name of the ScanConfig field that triggers this error, for example "scan_config.max_qps". This field is provided for troubleshooting purposes only and its actual value can change in the future.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Defines a custom error message used by CreateScanConfig and UpdateScanConfig APIs when scan configuration validation fails. It is also reported as part of a ScanRunErrorTrace message if scan validation fails due to a scan configuration error.',
  })

export type ScanConfigError = z.infer<typeof ScanConfigErrorSchema>

export const ScanRunErrorTraceSchema = z
  .object({
    code: z
      .enum([
        'CODE_UNSPECIFIED',
        'INTERNAL_ERROR',
        'SCAN_CONFIG_ISSUE',
        'AUTHENTICATION_CONFIG_ISSUE',
        'TIMED_OUT_WHILE_SCANNING',
        'TOO_MANY_REDIRECTS',
        'TOO_MANY_HTTP_ERRORS',
        'STARTING_URLS_CRAWL_HTTP_ERRORS',
      ])
      .meta({ description: 'Indicates the error reason code.' })
      .exactOptional(),
    mostCommonHttpErrorCode: z
      .int32()
      .meta({
        description:
          'If the scan encounters TOO_MANY_HTTP_ERRORS, this field indicates the most common HTTP error code, if such is available. For example, if this code is 404, the scan has encountered too many NOT_FOUND responses.',
      })
      .exactOptional(),
    scanConfigError: ScanConfigErrorSchema.meta({
      description:
        'If the scan encounters SCAN_CONFIG_ISSUE error, this field has the error message encountered during scan configuration validation that is performed before each scan run.',
    }).exactOptional(),
  })
  .meta({ description: 'Output only. Defines an error trace message for a ScanRun.' })

export type ScanRunErrorTrace = z.infer<typeof ScanRunErrorTraceSchema>

export const ScanRunWarningTraceSchema = z
  .object({
    code: z
      .enum([
        'CODE_UNSPECIFIED',
        'INSUFFICIENT_CRAWL_RESULTS',
        'TOO_MANY_CRAWL_RESULTS',
        'TOO_MANY_FUZZ_TASKS',
        'BLOCKED_BY_IAP',
        'NO_STARTING_URL_FOUND_FOR_MANAGED_SCAN',
      ])
      .meta({ description: 'Indicates the warning code.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Output only. Defines a warning trace message for ScanRun. Warning traces provide customers with useful information that helps make the scanning process more effective.',
  })

export type ScanRunWarningTrace = z.infer<typeof ScanRunWarningTraceSchema>

export const ScanRunSchema = z
  .object({
    endTime: z
      .string()
      .meta({
        description:
          'The time at which the ScanRun reached termination state - that the ScanRun is either finished or stopped by user.',
      })
      .exactOptional(),
    errorTrace: ScanRunErrorTraceSchema.meta({
      description:
        "If result_state is an ERROR, this field provides the primary reason for scan's termination and more details, if such are available.",
    }).exactOptional(),
    executionState: z
      .enum(['EXECUTION_STATE_UNSPECIFIED', 'QUEUED', 'SCANNING', 'FINISHED'])
      .meta({ description: 'The execution state of the ScanRun.' })
      .exactOptional(),
    hasVulnerabilities: z
      .boolean()
      .meta({ description: 'Whether the scan run has found any vulnerabilities.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          "The resource name of the ScanRun. The name follows the format of 'projects/{projectId}/scanConfigs/{scanConfigId}/scanRuns/{scanRunId}'. The ScanRun IDs are generated by the system.",
      })
      .exactOptional(),
    progressPercent: z
      .int32()
      .meta({
        description:
          'The percentage of total completion ranging from 0 to 100. If the scan is in queue, the value is 0. If the scan is running, the value ranges from 0 to 100. If the scan is finished, the value is 100.',
      })
      .exactOptional(),
    resultState: z
      .enum(['RESULT_STATE_UNSPECIFIED', 'SUCCESS', 'ERROR', 'KILLED'])
      .meta({
        description:
          'The result state of the ScanRun. This field is only available after the execution state reaches "FINISHED".',
      })
      .exactOptional(),
    startTime: z
      .string()
      .meta({ description: 'The time at which the ScanRun started.' })
      .exactOptional(),
    urlsCrawledCount: z
      .string()
      .meta({
        description:
          'The number of URLs crawled during this ScanRun. If the scan is in progress, the value represents the number of URLs crawled up to now.',
      })
      .exactOptional(),
    urlsTestedCount: z
      .string()
      .meta({
        description:
          'The number of URLs tested during this ScanRun. If the scan is in progress, the value represents the number of URLs tested up to now. The number of URLs tested is usually larger than the number URLS crawled because typically a crawled URL is tested with multiple test payloads.',
      })
      .exactOptional(),
    warningTraces: z
      .array(ScanRunWarningTraceSchema)
      .meta({ description: 'A list of warnings, if such are encountered during this scan run.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A ScanRun is a output-only resource representing an actual run of the scan. Next id: 12',
  })

export type ScanRun = z.infer<typeof ScanRunSchema>

export const ScheduleSchema = z
  .object({
    intervalDurationDays: z
      .int32()
      .meta({ description: 'Required. The duration of time between executions in days.' })
      .exactOptional(),
    scheduleTime: z
      .string()
      .meta({
        description:
          'A timestamp indicates when the next run will be scheduled. The value is refreshed by the server after each run. If unspecified, it will default to current server time, which means the scan will be scheduled to start immediately.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Scan schedule configuration.' })

export type Schedule = z.infer<typeof ScheduleSchema>

export const ScanConfigSchema = z
  .object({
    authentication: AuthenticationSchema.meta({
      description:
        'The authentication configuration. If specified, service will use the authentication configuration during scanning.',
    }).exactOptional(),
    blacklistPatterns: z
      .array(z.string())
      .meta({
        description:
          'The excluded URL patterns as described in https://cloud.google.com/security-command-center/docs/how-to-use-web-security-scanner#excluding_urls',
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'Required. The user provided display name of the ScanConfig.' })
      .exactOptional(),
    exportToSecurityCommandCenter: z
      .enum(['EXPORT_TO_SECURITY_COMMAND_CENTER_UNSPECIFIED', 'ENABLED', 'DISABLED'])
      .meta({
        description:
          'Controls export of scan configurations and results to Security Command Center.',
      })
      .exactOptional(),
    ignoreHttpStatusErrors: z
      .boolean()
      .meta({
        description: 'Whether to keep scanning even if most requests return HTTP error codes.',
      })
      .exactOptional(),
    latestRun: ScanRunSchema.meta({ description: 'Latest ScanRun if available.' }).exactOptional(),
    managedScan: z
      .boolean()
      .meta({
        description: 'Whether the scan config is managed by Web Security Scanner, output only.',
      })
      .exactOptional(),
    maxQps: z
      .int32()
      .meta({
        description:
          'The maximum QPS during scanning. A valid value ranges from 5 to 20 inclusively. If the field is unspecified or its value is set 0, server will default to 15. Other values outside of [5, 20] range will be rejected with INVALID_ARGUMENT error.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          "The resource name of the ScanConfig. The name follows the format of 'projects/{projectId}/scanConfigs/{scanConfigId}'. The ScanConfig IDs are generated by the system.",
      })
      .exactOptional(),
    riskLevel: z
      .enum(['RISK_LEVEL_UNSPECIFIED', 'NORMAL', 'LOW'])
      .meta({ description: 'The risk level selected for the scan' })
      .exactOptional(),
    schedule: ScheduleSchema.meta({
      description: 'The schedule of the ScanConfig.',
    }).exactOptional(),
    startingUrls: z
      .array(z.string())
      .meta({ description: 'Required. The starting URLs from which the scanner finds site pages.' })
      .exactOptional(),
    staticIpScan: z
      .boolean()
      .meta({
        description:
          'Whether the scan configuration has enabled static IP address scan feature. If enabled, the scanner will access applications from static IP addresses.',
      })
      .exactOptional(),
    targetPlatforms: z
      .array(
        z.enum([
          'TARGET_PLATFORM_UNSPECIFIED',
          'APP_ENGINE',
          'COMPUTE',
          'CLOUD_RUN',
          'CLOUD_FUNCTIONS',
        ]),
      )
      .meta({
        description:
          'Set of Google Cloud platforms targeted by the scan. If empty, APP_ENGINE will be used as a default.',
      })
      .exactOptional(),
    userAgent: z
      .enum(['USER_AGENT_UNSPECIFIED', 'CHROME_LINUX', 'CHROME_ANDROID', 'SAFARI_IPHONE'])
      .meta({ description: 'The user agent used during scanning.' })
      .exactOptional(),
  })
  .meta({ description: 'A ScanConfig resource contains the configurations to launch a scan.' })

export type ScanConfig = z.infer<typeof ScanConfigSchema>

export const ListScanConfigsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      })
      .exactOptional(),
    scanConfigs: z
      .array(ScanConfigSchema)
      .meta({ description: 'The list of ScanConfigs returned.' })
      .exactOptional(),
  })
  .meta({ description: 'Response for the `ListScanConfigs` method.' })

export type ListScanConfigsResponse = z.infer<typeof ListScanConfigsResponseSchema>

export const ListScanRunsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      })
      .exactOptional(),
    scanRuns: z
      .array(ScanRunSchema)
      .meta({ description: 'The list of ScanRuns returned.' })
      .exactOptional(),
  })
  .meta({ description: 'Response for the `ListScanRuns` method.' })

export type ListScanRunsResponse = z.infer<typeof ListScanRunsResponseSchema>

export const StartScanRunRequestSchema = z
  .object({})
  .meta({ description: 'Request for the `StartScanRun` method.' })

export type StartScanRunRequest = z.infer<typeof StartScanRunRequestSchema>

export const StopScanRunRequestSchema = z
  .object({})
  .meta({ description: 'Request for the `StopScanRun` method.' })

export type StopScanRunRequest = z.infer<typeof StopScanRunRequestSchema>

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
  param: z.object({ name: z.string() }),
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
  response: FindingSchema,
})

export const deleteV1betaNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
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
  response: EmptySchema,
})

export const patchV1betaNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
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
    updateMask: z.string().exactOptional(),
  }),
  json: ScanConfigSchema,
  response: ScanConfigSchema,
})

export const postV1betaNameStartHandler = defineHandler({
  param: z.object({ name: z.string() }),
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
  json: StartScanRunRequestSchema,
  response: ScanRunSchema,
})

export const postV1betaNameStopHandler = defineHandler({
  param: z.object({ name: z.string() }),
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
  json: StopScanRunRequestSchema,
  response: ScanRunSchema,
})

export const getV1betaParentCrawledUrlsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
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
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListCrawledUrlsResponseSchema,
})

export const getV1betaParentFindingTypeStatsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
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
  response: ListFindingTypeStatsResponseSchema,
})

export const getV1betaParentFindingsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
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
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListFindingsResponseSchema,
})

export const getV1betaParentScanConfigsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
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
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListScanConfigsResponseSchema,
})

export const postV1betaParentScanConfigsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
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
  json: ScanConfigSchema,
  response: ScanConfigSchema,
})

export const getV1betaParentScanRunsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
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
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListScanRunsResponseSchema,
})
