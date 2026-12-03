import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const CustomAccountSchema = Type.Object(
  {
    loginUrl: Type.Optional(
      Type.String({ description: 'Required. The login form URL of the website.' }),
    ),
    password: Type.Optional(
      Type.String({
        description:
          'Required. Input only. The password of the custom account. The credential is stored encrypted and not returned in any response nor included in audit logs.',
      }),
    ),
    username: Type.Optional(
      Type.String({ description: 'Required. The user name of the custom account.' }),
    ),
  },
  {
    ref: 'CustomAccount',
    description: 'Describes authentication configuration that uses a custom account.',
  },
)

export type CustomAccount = Static<typeof CustomAccountSchema>

export const GoogleAccountSchema = Type.Object(
  {
    password: Type.Optional(
      Type.String({
        description:
          'Required. Input only. The password of the Google account. The credential is stored encrypted and not returned in any response nor included in audit logs.',
      }),
    ),
    username: Type.Optional(
      Type.String({ description: 'Required. The user name of the Google account.' }),
    ),
  },
  {
    ref: 'GoogleAccount',
    description: 'Describes authentication configuration that uses a Google account.',
  },
)

export type GoogleAccount = Static<typeof GoogleAccountSchema>

export const IapTestServiceAccountInfoSchema = Type.Object(
  {
    targetAudienceClientId: Type.Optional(
      Type.String({
        description:
          'Required. Describes OAuth2 Client ID of resources protected by Identity-Aware-Proxy(IAP).',
      }),
    ),
  },
  {
    ref: 'IapTestServiceAccountInfo',
    description:
      'Describes authentication configuration when Web-Security-Scanner service account is added in Identity-Aware-Proxy (IAP) access policies.',
  },
)

export type IapTestServiceAccountInfo = Static<typeof IapTestServiceAccountInfoSchema>

export const IapCredentialSchema = Type.Object(
  { iapTestServiceAccountInfo: Type.Optional(IapTestServiceAccountInfoSchema) },
  {
    ref: 'IapCredential',
    description: 'Describes authentication configuration for Identity-Aware-Proxy (IAP).',
  },
)

export type IapCredential = Static<typeof IapCredentialSchema>

export const AuthenticationSchema = Type.Object(
  {
    customAccount: Type.Optional(CustomAccountSchema),
    googleAccount: Type.Optional(GoogleAccountSchema),
    iapCredential: Type.Optional(IapCredentialSchema),
  },
  { ref: 'Authentication', description: 'Scan authentication configuration.' },
)

export type Authentication = Static<typeof AuthenticationSchema>

export const CrawledUrlSchema = Type.Object(
  {
    body: Type.Optional(
      Type.String({ description: 'The body of the request that was used to visit the URL.' }),
    ),
    httpMethod: Type.Optional(
      Type.String({
        description: 'The http method of the request that was used to visit the URL, in uppercase.',
      }),
    ),
    url: Type.Optional(Type.String({ description: 'The URL that was crawled.' })),
  },
  {
    ref: 'CrawledUrl',
    description:
      'A CrawledUrl resource represents a URL that was crawled during a ScanRun. Web Security Scanner Service crawls the web applications, following all links within the scope of sites, to find the URLs to test against.',
  },
)

export type CrawledUrl = Static<typeof CrawledUrlSchema>

export const EmptySchema = Type.Object(
  {},
  {
    ref: 'Empty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type Empty = Static<typeof EmptySchema>

export const FormSchema = Type.Object(
  {
    actionUri: Type.Optional(
      Type.String({ description: "! The URI where to send the form when it's submitted." }),
    ),
    fields: Type.Optional(
      Type.Array(Type.String(), {
        description: '! The names of form fields related to the vulnerability.',
      }),
    ),
  },
  { ref: 'Form', description: '! Information about a vulnerability with an HTML.' },
)

export type Form = Static<typeof FormSchema>

export const OutdatedLibrarySchema = Type.Object(
  {
    learnMoreUrls: Type.Optional(
      Type.Array(Type.String(), {
        description: 'URLs to learn more information about the vulnerabilities in the library.',
      }),
    ),
    libraryName: Type.Optional(Type.String({ description: 'The name of the outdated library.' })),
    version: Type.Optional(Type.String({ description: 'The version number.' })),
  },
  { ref: 'OutdatedLibrary', description: 'Information reported for an outdated library.' },
)

export type OutdatedLibrary = Static<typeof OutdatedLibrarySchema>

export const ViolatingResourceSchema = Type.Object(
  {
    contentType: Type.Optional(Type.String({ description: 'The MIME type of this resource.' })),
    resourceUrl: Type.Optional(Type.String({ description: 'URL of this violating resource.' })),
  },
  {
    ref: 'ViolatingResource',
    description:
      'Information regarding any resource causing the vulnerability such as JavaScript sources, image, audio files, etc.',
  },
)

export type ViolatingResource = Static<typeof ViolatingResourceSchema>

export const HeaderSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'Header name.' })),
    value: Type.Optional(Type.String({ description: 'Header value.' })),
  },
  { ref: 'Header', description: 'Describes a HTTP Header.' },
)

export type Header = Static<typeof HeaderSchema>

export const VulnerableHeadersSchema = Type.Object(
  {
    headers: Type.Optional(
      Type.Array(HeaderSchema, { description: 'List of vulnerable headers.' }),
    ),
    missingHeaders: Type.Optional(
      Type.Array(HeaderSchema, { description: 'List of missing headers.' }),
    ),
  },
  {
    ref: 'VulnerableHeaders',
    description: 'Information about vulnerable or missing HTTP Headers.',
  },
)

export type VulnerableHeaders = Static<typeof VulnerableHeadersSchema>

export const VulnerableParametersSchema = Type.Object(
  {
    parameterNames: Type.Optional(
      Type.Array(Type.String(), { description: 'The vulnerable parameter names.' }),
    ),
  },
  { ref: 'VulnerableParameters', description: 'Information about vulnerable request parameters.' },
)

export type VulnerableParameters = Static<typeof VulnerableParametersSchema>

export const XssSchema = Type.Object(
  {
    errorMessage: Type.Optional(
      Type.String({ description: 'An error message generated by a javascript breakage.' }),
    ),
    stackTraces: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Stack traces leading to the point where the XSS occurred.',
      }),
    ),
  },
  { ref: 'Xss', description: 'Information reported for an XSS.' },
)

export type Xss = Static<typeof XssSchema>

export const XxeSchema = Type.Object(
  {
    payloadLocation: Type.Optional(
      Type.Union([Type.Literal('LOCATION_UNSPECIFIED'), Type.Literal('COMPLETE_REQUEST_BODY')], {
        description: 'Location within the request where the payload was placed.',
      }),
    ),
    payloadValue: Type.Optional(
      Type.String({
        description:
          'The XML string that triggered the XXE vulnerability. Non-payload values might be redacted.',
      }),
    ),
  },
  { ref: 'Xxe', description: 'Information reported for an XXE.' },
)

export type Xxe = Static<typeof XxeSchema>

export const FindingSchema = Type.Object(
  {
    body: Type.Optional(
      Type.String({ description: 'The body of the request that triggered the vulnerability.' }),
    ),
    description: Type.Optional(
      Type.String({ description: 'The description of the vulnerability.' }),
    ),
    finalUrl: Type.Optional(
      Type.String({
        description: 'The URL where the browser lands when the vulnerability is detected.',
      }),
    ),
    findingType: Type.Optional(
      Type.String({
        description:
          'The type of the Finding. Detailed and up-to-date information on findings can be found here: https://cloud.google.com/security-command-center/docs/how-to-remediate-web-security-scanner',
      }),
    ),
    form: Type.Optional(FormSchema),
    frameUrl: Type.Optional(
      Type.String({
        description:
          'If the vulnerability was originated from nested IFrame, the immediate parent IFrame is reported.',
      }),
    ),
    fuzzedUrl: Type.Optional(
      Type.String({
        description:
          'The URL produced by the server-side fuzzer and used in the request that triggered the vulnerability.',
      }),
    ),
    httpMethod: Type.Optional(
      Type.String({
        description:
          'The http method of the request that triggered the vulnerability, in uppercase.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          "The resource name of the Finding. The name follows the format of 'projects/{projectId}/scanConfigs/{scanConfigId}/scanruns/{scanRunId}/findings/{findingId}'. The finding IDs are generated by the system.",
      }),
    ),
    outdatedLibrary: Type.Optional(OutdatedLibrarySchema),
    reproductionUrl: Type.Optional(
      Type.String({
        description:
          'The URL containing human-readable payload that user can leverage to reproduce the vulnerability.',
      }),
    ),
    severity: Type.Optional(
      Type.Union(
        [
          Type.Literal('SEVERITY_UNSPECIFIED'),
          Type.Literal('CRITICAL'),
          Type.Literal('HIGH'),
          Type.Literal('MEDIUM'),
          Type.Literal('LOW'),
        ],
        { description: 'The severity level of the reported vulnerability.' },
      ),
    ),
    trackingId: Type.Optional(
      Type.String({
        description:
          'The tracking ID uniquely identifies a vulnerability instance across multiple ScanRuns.',
      }),
    ),
    violatingResource: Type.Optional(ViolatingResourceSchema),
    vulnerableHeaders: Type.Optional(VulnerableHeadersSchema),
    vulnerableParameters: Type.Optional(VulnerableParametersSchema),
    xss: Type.Optional(XssSchema),
    xxe: Type.Optional(XxeSchema),
  },
  {
    ref: 'Finding',
    description:
      'A Finding resource represents a vulnerability instance identified during a ScanRun.',
  },
)

export type Finding = Static<typeof FindingSchema>

export const FindingTypeStatsSchema = Type.Object(
  {
    findingCount: Type.Optional(
      Type.Integer({ description: 'The count of findings belonging to this finding type.' }),
    ),
    findingType: Type.Optional(
      Type.String({ description: 'The finding type associated with the stats.' }),
    ),
  },
  {
    ref: 'FindingTypeStats',
    description:
      'A FindingTypeStats resource represents stats regarding a specific FindingType of Findings under a given ScanRun.',
  },
)

export type FindingTypeStats = Static<typeof FindingTypeStatsSchema>

export const ListCrawledUrlsResponseSchema = Type.Object(
  {
    crawledUrls: Type.Optional(
      Type.Array(CrawledUrlSchema, { description: 'The list of CrawledUrls returned.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
  },
  { ref: 'ListCrawledUrlsResponse', description: 'Response for the `ListCrawledUrls` method.' },
)

export type ListCrawledUrlsResponse = Static<typeof ListCrawledUrlsResponseSchema>

export const ListFindingTypeStatsResponseSchema = Type.Object(
  {
    findingTypeStats: Type.Optional(
      Type.Array(FindingTypeStatsSchema, { description: 'The list of FindingTypeStats returned.' }),
    ),
  },
  {
    ref: 'ListFindingTypeStatsResponse',
    description: 'Response for the `ListFindingTypeStats` method.',
  },
)

export type ListFindingTypeStatsResponse = Static<typeof ListFindingTypeStatsResponseSchema>

export const ListFindingsResponseSchema = Type.Object(
  {
    findings: Type.Optional(
      Type.Array(FindingSchema, { description: 'The list of Findings returned.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
  },
  { ref: 'ListFindingsResponse', description: 'Response for the `ListFindings` method.' },
)

export type ListFindingsResponse = Static<typeof ListFindingsResponseSchema>

export const ScanConfigErrorSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Union(
        [
          Type.Literal('CODE_UNSPECIFIED'),
          Type.Literal('OK'),
          Type.Literal('INTERNAL_ERROR'),
          Type.Literal('APPENGINE_API_BACKEND_ERROR'),
          Type.Literal('APPENGINE_API_NOT_ACCESSIBLE'),
          Type.Literal('APPENGINE_DEFAULT_HOST_MISSING'),
          Type.Literal('CANNOT_USE_GOOGLE_COM_ACCOUNT'),
          Type.Literal('CANNOT_USE_OWNER_ACCOUNT'),
          Type.Literal('COMPUTE_API_BACKEND_ERROR'),
          Type.Literal('COMPUTE_API_NOT_ACCESSIBLE'),
          Type.Literal('CUSTOM_LOGIN_URL_DOES_NOT_BELONG_TO_CURRENT_PROJECT'),
          Type.Literal('CUSTOM_LOGIN_URL_MALFORMED'),
          Type.Literal('CUSTOM_LOGIN_URL_MAPPED_TO_NON_ROUTABLE_ADDRESS'),
          Type.Literal('CUSTOM_LOGIN_URL_MAPPED_TO_UNRESERVED_ADDRESS'),
          Type.Literal('CUSTOM_LOGIN_URL_HAS_NON_ROUTABLE_IP_ADDRESS'),
          Type.Literal('CUSTOM_LOGIN_URL_HAS_UNRESERVED_IP_ADDRESS'),
          Type.Literal('DUPLICATE_SCAN_NAME'),
          Type.Literal('INVALID_FIELD_VALUE'),
          Type.Literal('FAILED_TO_AUTHENTICATE_TO_TARGET'),
          Type.Literal('FINDING_TYPE_UNSPECIFIED'),
          Type.Literal('FORBIDDEN_TO_SCAN_COMPUTE'),
          Type.Literal('FORBIDDEN_UPDATE_TO_MANAGED_SCAN'),
          Type.Literal('MALFORMED_FILTER'),
          Type.Literal('MALFORMED_RESOURCE_NAME'),
          Type.Literal('PROJECT_INACTIVE'),
          Type.Literal('REQUIRED_FIELD'),
          Type.Literal('RESOURCE_NAME_INCONSISTENT'),
          Type.Literal('SCAN_ALREADY_RUNNING'),
          Type.Literal('SCAN_NOT_RUNNING'),
          Type.Literal('SEED_URL_DOES_NOT_BELONG_TO_CURRENT_PROJECT'),
          Type.Literal('SEED_URL_MALFORMED'),
          Type.Literal('SEED_URL_MAPPED_TO_NON_ROUTABLE_ADDRESS'),
          Type.Literal('SEED_URL_MAPPED_TO_UNRESERVED_ADDRESS'),
          Type.Literal('SEED_URL_HAS_NON_ROUTABLE_IP_ADDRESS'),
          Type.Literal('SEED_URL_HAS_UNRESERVED_IP_ADDRESS'),
          Type.Literal('SERVICE_ACCOUNT_NOT_CONFIGURED'),
          Type.Literal('TOO_MANY_SCANS'),
          Type.Literal('UNABLE_TO_RESOLVE_PROJECT_INFO'),
          Type.Literal('UNSUPPORTED_BLACKLIST_PATTERN_FORMAT'),
          Type.Literal('UNSUPPORTED_FILTER'),
          Type.Literal('UNSUPPORTED_FINDING_TYPE'),
          Type.Literal('UNSUPPORTED_URL_SCHEME'),
        ],
        { description: 'Indicates the reason code for a configuration failure.' },
      ),
    ),
    fieldName: Type.Optional(
      Type.String({
        description:
          'Indicates the full name of the ScanConfig field that triggers this error, for example "scan_config.max_qps". This field is provided for troubleshooting purposes only and its actual value can change in the future.',
      }),
    ),
  },
  {
    ref: 'ScanConfigError',
    description:
      'Defines a custom error message used by CreateScanConfig and UpdateScanConfig APIs when scan configuration validation fails. It is also reported as part of a ScanRunErrorTrace message if scan validation fails due to a scan configuration error.',
  },
)

export type ScanConfigError = Static<typeof ScanConfigErrorSchema>

export const ScanRunErrorTraceSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Union(
        [
          Type.Literal('CODE_UNSPECIFIED'),
          Type.Literal('INTERNAL_ERROR'),
          Type.Literal('SCAN_CONFIG_ISSUE'),
          Type.Literal('AUTHENTICATION_CONFIG_ISSUE'),
          Type.Literal('TIMED_OUT_WHILE_SCANNING'),
          Type.Literal('TOO_MANY_REDIRECTS'),
          Type.Literal('TOO_MANY_HTTP_ERRORS'),
          Type.Literal('STARTING_URLS_CRAWL_HTTP_ERRORS'),
        ],
        { description: 'Indicates the error reason code.' },
      ),
    ),
    mostCommonHttpErrorCode: Type.Optional(
      Type.Integer({
        description:
          'If the scan encounters TOO_MANY_HTTP_ERRORS, this field indicates the most common HTTP error code, if such is available. For example, if this code is 404, the scan has encountered too many NOT_FOUND responses.',
      }),
    ),
    scanConfigError: Type.Optional(ScanConfigErrorSchema),
  },
  {
    ref: 'ScanRunErrorTrace',
    description: 'Output only. Defines an error trace message for a ScanRun.',
  },
)

export type ScanRunErrorTrace = Static<typeof ScanRunErrorTraceSchema>

export const ScanRunWarningTraceSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Union(
        [
          Type.Literal('CODE_UNSPECIFIED'),
          Type.Literal('INSUFFICIENT_CRAWL_RESULTS'),
          Type.Literal('TOO_MANY_CRAWL_RESULTS'),
          Type.Literal('TOO_MANY_FUZZ_TASKS'),
          Type.Literal('BLOCKED_BY_IAP'),
          Type.Literal('NO_STARTING_URL_FOUND_FOR_MANAGED_SCAN'),
        ],
        { description: 'Indicates the warning code.' },
      ),
    ),
  },
  {
    ref: 'ScanRunWarningTrace',
    description:
      'Output only. Defines a warning trace message for ScanRun. Warning traces provide customers with useful information that helps make the scanning process more effective.',
  },
)

export type ScanRunWarningTrace = Static<typeof ScanRunWarningTraceSchema>

export const ScanRunSchema = Type.Object(
  {
    endTime: Type.Optional(
      Type.String({
        description:
          'The time at which the ScanRun reached termination state - that the ScanRun is either finished or stopped by user.',
      }),
    ),
    errorTrace: Type.Optional(ScanRunErrorTraceSchema),
    executionState: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXECUTION_STATE_UNSPECIFIED'),
          Type.Literal('QUEUED'),
          Type.Literal('SCANNING'),
          Type.Literal('FINISHED'),
        ],
        { description: 'The execution state of the ScanRun.' },
      ),
    ),
    hasVulnerabilities: Type.Optional(
      Type.Boolean({ description: 'Whether the scan run has found any vulnerabilities.' }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          "The resource name of the ScanRun. The name follows the format of 'projects/{projectId}/scanConfigs/{scanConfigId}/scanRuns/{scanRunId}'. The ScanRun IDs are generated by the system.",
      }),
    ),
    progressPercent: Type.Optional(
      Type.Integer({
        description:
          'The percentage of total completion ranging from 0 to 100. If the scan is in queue, the value is 0. If the scan is running, the value ranges from 0 to 100. If the scan is finished, the value is 100.',
      }),
    ),
    resultState: Type.Optional(
      Type.Union(
        [
          Type.Literal('RESULT_STATE_UNSPECIFIED'),
          Type.Literal('SUCCESS'),
          Type.Literal('ERROR'),
          Type.Literal('KILLED'),
        ],
        {
          description:
            'The result state of the ScanRun. This field is only available after the execution state reaches "FINISHED".',
        },
      ),
    ),
    startTime: Type.Optional(
      Type.String({ description: 'The time at which the ScanRun started.' }),
    ),
    urlsCrawledCount: Type.Optional(
      Type.String({
        description:
          'The number of URLs crawled during this ScanRun. If the scan is in progress, the value represents the number of URLs crawled up to now.',
      }),
    ),
    urlsTestedCount: Type.Optional(
      Type.String({
        description:
          'The number of URLs tested during this ScanRun. If the scan is in progress, the value represents the number of URLs tested up to now. The number of URLs tested is usually larger than the number URLS crawled because typically a crawled URL is tested with multiple test payloads.',
      }),
    ),
    warningTraces: Type.Optional(
      Type.Array(ScanRunWarningTraceSchema, {
        description: 'A list of warnings, if such are encountered during this scan run.',
      }),
    ),
  },
  {
    ref: 'ScanRun',
    description:
      'A ScanRun is a output-only resource representing an actual run of the scan. Next id: 12',
  },
)

export type ScanRun = Static<typeof ScanRunSchema>

export const ScheduleSchema = Type.Object(
  {
    intervalDurationDays: Type.Optional(
      Type.Integer({ description: 'Required. The duration of time between executions in days.' }),
    ),
    scheduleTime: Type.Optional(
      Type.String({
        description:
          'A timestamp indicates when the next run will be scheduled. The value is refreshed by the server after each run. If unspecified, it will default to current server time, which means the scan will be scheduled to start immediately.',
      }),
    ),
  },
  { ref: 'Schedule', description: 'Scan schedule configuration.' },
)

export type Schedule = Static<typeof ScheduleSchema>

export const ScanConfigSchema = Type.Object(
  {
    authentication: Type.Optional(AuthenticationSchema),
    blacklistPatterns: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The excluded URL patterns as described in https://cloud.google.com/security-command-center/docs/how-to-use-web-security-scanner#excluding_urls',
      }),
    ),
    displayName: Type.Optional(
      Type.String({ description: 'Required. The user provided display name of the ScanConfig.' }),
    ),
    exportToSecurityCommandCenter: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXPORT_TO_SECURITY_COMMAND_CENTER_UNSPECIFIED'),
          Type.Literal('ENABLED'),
          Type.Literal('DISABLED'),
        ],
        {
          description:
            'Controls export of scan configurations and results to Security Command Center.',
        },
      ),
    ),
    ignoreHttpStatusErrors: Type.Optional(
      Type.Boolean({
        description: 'Whether to keep scanning even if most requests return HTTP error codes.',
      }),
    ),
    latestRun: Type.Optional(ScanRunSchema),
    managedScan: Type.Optional(
      Type.Boolean({
        description: 'Whether the scan config is managed by Web Security Scanner, output only.',
      }),
    ),
    maxQps: Type.Optional(
      Type.Integer({
        description:
          'The maximum QPS during scanning. A valid value ranges from 5 to 20 inclusively. If the field is unspecified or its value is set 0, server will default to 15. Other values outside of [5, 20] range will be rejected with INVALID_ARGUMENT error.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          "The resource name of the ScanConfig. The name follows the format of 'projects/{projectId}/scanConfigs/{scanConfigId}'. The ScanConfig IDs are generated by the system.",
      }),
    ),
    riskLevel: Type.Optional(
      Type.Union(
        [Type.Literal('RISK_LEVEL_UNSPECIFIED'), Type.Literal('NORMAL'), Type.Literal('LOW')],
        { description: 'The risk level selected for the scan' },
      ),
    ),
    schedule: Type.Optional(ScheduleSchema),
    startingUrls: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Required. The starting URLs from which the scanner finds site pages.',
      }),
    ),
    staticIpScan: Type.Optional(
      Type.Boolean({
        description:
          'Whether the scan configuration has enabled static IP address scan feature. If enabled, the scanner will access applications from static IP addresses.',
      }),
    ),
    targetPlatforms: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('TARGET_PLATFORM_UNSPECIFIED'),
          Type.Literal('APP_ENGINE'),
          Type.Literal('COMPUTE'),
          Type.Literal('CLOUD_RUN'),
          Type.Literal('CLOUD_FUNCTIONS'),
        ]),
        {
          description:
            'Set of Google Cloud platforms targeted by the scan. If empty, APP_ENGINE will be used as a default.',
        },
      ),
    ),
    userAgent: Type.Optional(
      Type.Union(
        [
          Type.Literal('USER_AGENT_UNSPECIFIED'),
          Type.Literal('CHROME_LINUX'),
          Type.Literal('CHROME_ANDROID'),
          Type.Literal('SAFARI_IPHONE'),
        ],
        { description: 'The user agent used during scanning.' },
      ),
    ),
  },
  {
    ref: 'ScanConfig',
    description: 'A ScanConfig resource contains the configurations to launch a scan.',
  },
)

export type ScanConfig = Static<typeof ScanConfigSchema>

export const ListScanConfigsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
    scanConfigs: Type.Optional(
      Type.Array(ScanConfigSchema, { description: 'The list of ScanConfigs returned.' }),
    ),
  },
  { ref: 'ListScanConfigsResponse', description: 'Response for the `ListScanConfigs` method.' },
)

export type ListScanConfigsResponse = Static<typeof ListScanConfigsResponseSchema>

export const ListScanRunsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
    scanRuns: Type.Optional(
      Type.Array(ScanRunSchema, { description: 'The list of ScanRuns returned.' }),
    ),
  },
  { ref: 'ListScanRunsResponse', description: 'Response for the `ListScanRuns` method.' },
)

export type ListScanRunsResponse = Static<typeof ListScanRunsResponseSchema>

export const StartScanRunRequestSchema = Type.Object(
  {},
  { ref: 'StartScanRunRequest', description: 'Request for the `StartScanRun` method.' },
)

export type StartScanRunRequest = Static<typeof StartScanRunRequestSchema>

export const StopScanRunRequestSchema = Type.Object(
  {},
  { ref: 'StopScanRunRequest', description: 'Request for the `StopScanRun` method.' },
)

export type StopScanRunRequest = Static<typeof StopScanRunRequestSchema>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))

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
