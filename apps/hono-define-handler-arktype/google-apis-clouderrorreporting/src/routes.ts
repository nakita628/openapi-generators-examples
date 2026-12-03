import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const DeleteEventsResponseSchema = type({}).describe(
  'Response message for deleting error events.',
)

export type DeleteEventsResponse = typeof DeleteEventsResponseSchema.infer

export const HttpRequestContextSchema = type({
  'method?': type('string').describe('The type of HTTP request, such as `GET`, `POST`, etc.'),
  'referrer?': type('string').describe(
    'The referrer information that is provided with the request.',
  ),
  'remoteIp?': type('string').describe(
    'The IP address from which the request originated. This can be IPv4, IPv6, or a token which is derived from the IP address, depending on the data that has been provided in the error report.',
  ),
  'responseStatusCode?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The HTTP response status code for the request.'),
  'url?': type('string').describe('The URL of the request.'),
  'userAgent?': type('string').describe(
    'The user agent information that is provided with the request.',
  ),
}).describe(
  'HTTP request data that is related to a reported error. This data should be provided by the application when reporting an error, unless the error report has been generated automatically from Google App Engine logs.',
)

export type HttpRequestContext = typeof HttpRequestContextSchema.infer

export const SourceLocationSchema = type({
  'filePath?': type('string').describe(
    'The source code filename, which can include a truncated relative path, or a full path from a production machine.',
  ),
  'functionName?': type('string').describe(
    'Human-readable name of a function or method. The value can include optional context like the class or package name. For example, `my.package.MyClass.method` in case of Java.',
  ),
  'lineNumber?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    '1-based. 0 indicates that the line number is unknown.',
  ),
}).describe(
  'Indicates a location in the source code of the service for which errors are reported. `functionName` must be provided by the application when reporting an error, unless the error report contains a `message` with a supported exception stack trace. All fields are optional for the later case.',
)

export type SourceLocation = typeof SourceLocationSchema.infer

export const SourceReferenceSchema = type({
  'repository?': type('string').describe(
    'Optional. A URI string identifying the repository. Example: "https://github.com/GoogleCloudPlatform/kubernetes.git"',
  ),
  'revisionId?': type('string').describe(
    'The canonical and persistent identifier of the deployed revision. Example (git): "0035781c50ec7aa23385dc841529ce8a4b70db1b"',
  ),
}).describe(
  'A reference to a particular snapshot of the source tree used to build and deploy an application.',
)

export type SourceReference = typeof SourceReferenceSchema.infer

export const ErrorContextSchema = type({
  'httpRequest?': HttpRequestContextSchema.describe(
    'The HTTP request which was processed when the error was triggered.',
  ),
  'reportLocation?': SourceLocationSchema.describe(
    'The location in the source code where the decision was made to report the error, usually the place where it was logged. For a logged exception this would be the source line where the exception is logged, usually close to the place where it was caught.',
  ),
  'sourceReferences?': type(SourceReferenceSchema)
    .array()
    .describe(
      'Source code that was used to build the executable which has caused the given error message.',
    ),
  'user?': type('string').describe(
    'The user who caused or was affected by the crash. This can be a user ID, an email address, or an arbitrary token that uniquely identifies the user. When sending an error report, leave this field empty if the user was not logged in. In this case the Error Reporting system will use other data, such as remote IP address, to distinguish affected users. See `affected_users_count` in `ErrorGroupStats`.',
  ),
}).describe(
  'A description of the context in which an error occurred. This data should be provided by the application when reporting an error, unless the error report has been generated automatically from Google App Engine logs.',
)

export type ErrorContext = typeof ErrorContextSchema.infer

export const ServiceContextSchema = type({
  'resourceType?': type('string').describe(
    'Type of the MonitoredResource. List of possible values: https://cloud.google.com/monitoring/api/resources Value is set automatically for incoming errors and must not be set when reporting errors.',
  ),
  'service?': type('string').describe(
    'An identifier of the service, such as the name of the executable, job, or Google App Engine service name. This field is expected to have a low number of values that are relatively stable over time, as opposed to `version`, which can be changed whenever new code is deployed. Contains the service name for error reports extracted from Google App Engine logs or `default` if the App Engine default service is used.',
  ),
  'version?': type('string').describe(
    'Represents the source code version that the developer provided, which could represent a version label or a Git SHA-1 hash, for example. For App Engine standard environment, the version is set to the version of the app.',
  ),
}).describe(
  'Describes a running service that sends errors. Its version changes over time and multiple versions can run in parallel.',
)

export type ServiceContext = typeof ServiceContextSchema.infer

export const ErrorEventSchema = type({
  'context?': ErrorContextSchema.describe('Data about the context in which the error occurred.'),
  'eventTime?': type('string').describe(
    'Time when the event occurred as provided in the error report. If the report did not contain a timestamp, the time the error was received by the Error Reporting system is used.',
  ),
  'message?': type('string').describe(
    'The stack trace that was reported or logged by the service.',
  ),
  'serviceContext?': ServiceContextSchema.describe(
    'The `ServiceContext` for which this error was reported.',
  ),
}).describe('An error event which is returned by the Error Reporting system.')

export type ErrorEvent = typeof ErrorEventSchema.infer

export const TrackingIssueSchema = type({
  'url?': type('string').describe(
    'A URL pointing to a related entry in an issue tracking system. Example: `https://github.com/user/project/issues/4`',
  ),
}).describe('Information related to tracking the progress on resolving the error.')

export type TrackingIssue = typeof TrackingIssueSchema.infer

export const ErrorGroupSchema = type({
  'groupId?': type('string').describe(
    'Group IDs are unique for a given project. If the same kind of error occurs in different service contexts, it will receive the same group ID.',
  ),
  'name?': type('string').describe(
    'The group resource name. Example: projects/my-project-123/groups/CNSgkpnppqKCUw',
  ),
  'resolutionStatus?': type(
    "'RESOLUTION_STATUS_UNSPECIFIED' | 'OPEN' | 'ACKNOWLEDGED' | 'RESOLVED' | 'MUTED'",
  ).describe(
    "Error group's resolution status. An unspecified resolution status will be interpreted as OPEN",
  ),
  'trackingIssues?': type(TrackingIssueSchema).array().describe('Associated tracking issues.'),
}).describe('Description of a group of similar error events.')

export type ErrorGroup = typeof ErrorGroupSchema.infer

export const TimedCountSchema = type({
  'count?': type('string').describe('Approximate number of occurrences in the given time period.'),
  'endTime?': type('string').describe('End of the time period to which `count` refers (excluded).'),
  'startTime?': type('string').describe(
    'Start of the time period to which `count` refers (included).',
  ),
}).describe(
  'The number of errors in a given time period. All numbers are approximate since the error events are sampled before counting them.',
)

export type TimedCount = typeof TimedCountSchema.infer

export const ErrorGroupStatsSchema = type({
  'affectedServices?': type(ServiceContextSchema)
    .array()
    .describe(
      'Service contexts with a non-zero error count for the given filter criteria. This list can be truncated if multiple services are affected. Refer to `num_affected_services` for the total count.',
    ),
  'affectedUsersCount?': type('string').describe(
    'Approximate number of affected users in the given group that match the filter criteria. Users are distinguished by data in the ErrorContext of the individual error events, such as their login name or their remote IP address in case of HTTP requests. The number of affected users can be zero even if the number of errors is non-zero if no data was provided from which the affected user could be deduced. Users are counted based on data in the request context that was provided in the error report. If more users are implicitly affected, such as due to a crash of the whole service, this is not reflected here.',
  ),
  'count?': type('string').describe(
    'Approximate total number of events in the given group that match the filter criteria.',
  ),
  'firstSeenTime?': type('string').describe(
    'Approximate first occurrence that was ever seen for this group and which matches the given filter criteria, ignoring the time_range that was specified in the request.',
  ),
  'group?': ErrorGroupSchema.describe('Group data that is independent of the filter criteria.'),
  'lastSeenTime?': type('string').describe(
    'Approximate last occurrence that was ever seen for this group and which matches the given filter criteria, ignoring the time_range that was specified in the request.',
  ),
  'numAffectedServices?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'The total number of services with a non-zero error count for the given filter criteria.',
  ),
  'representative?': ErrorEventSchema.describe(
    'An arbitrary event that is chosen as representative for the whole group. The representative event is intended to be used as a quick preview for the whole group. Events in the group are usually sufficiently similar to each other such that showing an arbitrary representative provides insight into the characteristics of the group as a whole.',
  ),
  'timedCounts?': type(TimedCountSchema)
    .array()
    .describe(
      'Approximate number of occurrences over time. Timed counts returned by ListGroups are guaranteed to be: - Inside the requested time interval - Non-overlapping, and - Ordered by ascending time.',
    ),
}).describe(
  'Data extracted for a specific group based on certain filter criteria, such as a given time period and/or service filter.',
)

export type ErrorGroupStats = typeof ErrorGroupStatsSchema.infer

export const ListEventsResponseSchema = type({
  'errorEvents?': type(ErrorEventSchema)
    .array()
    .describe('The error events which match the given request.'),
  'nextPageToken?': type('string').describe(
    'If non-empty, more results are available. Pass this token, along with the same query parameters as the first request, to view the next page of results.',
  ),
  'timeRangeBegin?': type('string').describe(
    'The timestamp specifies the start time to which the request was restricted.',
  ),
}).describe('Contains a set of requested error events.')

export type ListEventsResponse = typeof ListEventsResponseSchema.infer

export const ListGroupStatsResponseSchema = type({
  'errorGroupStats?': type(ErrorGroupStatsSchema)
    .array()
    .describe('The error group stats which match the given request.'),
  'nextPageToken?': type('string').describe(
    'If non-empty, more results are available. Pass this token, along with the same query parameters as the first request, to view the next page of results.',
  ),
  'timeRangeBegin?': type('string').describe(
    'The timestamp specifies the start time to which the request was restricted. The start time is set based on the requested time range. It may be adjusted to a later time if a project has exceeded the storage quota and older data has been deleted.',
  ),
}).describe('Contains a set of requested error group stats.')

export type ListGroupStatsResponse = typeof ListGroupStatsResponseSchema.infer

export const ReportErrorEventResponseSchema = type({}).describe(
  'Response for reporting an individual error event. Data may be added to this message in the future.',
)

export type ReportErrorEventResponse = typeof ReportErrorEventResponseSchema.infer

export const ReportedErrorEventSchema = type({
  'context?': ErrorContextSchema.describe(
    'Optional. A description of the context in which the error occurred.',
  ),
  'eventTime?': type('string').describe(
    'Optional. Time when the event occurred. If not provided, the time when the event was received by the Error Reporting system is used. If provided, the time must not exceed the [logs retention period](https://cloud.google.com/logging/quotas#logs_retention_periods) in the past, or be more than 24 hours in the future. If an invalid time is provided, then an error is returned.',
  ),
  'message?': type('string').describe(
    'Required. The error message. If no `context.reportLocation` is provided, the message must contain a header (typically consisting of the exception type name and an error message) and an exception stack trace in one of the supported programming languages and formats. Supported languages are Java, Python, JavaScript, Ruby, C#, PHP, and Go. Supported stack trace formats are: * **Java**: Must be the return value of [`Throwable.printStackTrace()`](https://docs.oracle.com/javase/7/docs/api/java/lang/Throwable.html#printStackTrace%28%29). * **Python**: Must be the return value of [`traceback.format_exc()`](https://docs.python.org/2/library/traceback.html#traceback.format_exc). * **JavaScript**: Must be the value of [`error.stack`](https://github.com/v8/v8/wiki/Stack-Trace-API) as returned by V8. * **Ruby**: Must contain frames returned by [`Exception.backtrace`](https://ruby-doc.org/core-2.2.0/Exception.html#method-i-backtrace). * **C#**: Must be the return value of [`Exception.ToString()`](https://msdn.microsoft.com/en-us/library/system.exception.tostring.aspx). * **PHP**: Must be prefixed with `"PHP (Notice|Parse error|Fatal error|Warning): "` and contain the result of [`(string)$exception`](https://php.net/manual/en/exception.tostring.php). * **Go**: Must be the return value of [`runtime.Stack()`](https://golang.org/pkg/runtime/debug/#Stack).',
  ),
  'serviceContext?': ServiceContextSchema.describe(
    'Required. The service context in which this error has occurred.',
  ),
}).describe('An error event which is reported to the Error Reporting system.')

export type ReportedErrorEvent = typeof ReportedErrorEventSchema.infer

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

export const getV1beta1GroupNameHandler = defineHandler({
  param: { '~standard': type({ groupName: 'string' })['~standard'] },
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
  response: { '~standard': ErrorGroupSchema['~standard'] },
})

export const putV1beta1NameHandler = defineHandler({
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
  json: { '~standard': ErrorGroupSchema['~standard'] },
  response: { '~standard': ErrorGroupSchema['~standard'] },
})

export const getV1beta1ProjectNameEventsHandler = defineHandler({
  param: { '~standard': type({ projectName: 'string' })['~standard'] },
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
      'groupId?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'serviceFilter.resourceType?': 'string',
      'serviceFilter.service?': 'string',
      'serviceFilter.version?': 'string',
      'timeRange.period?':
        "'PERIOD_UNSPECIFIED' | 'PERIOD_1_HOUR' | 'PERIOD_6_HOURS' | 'PERIOD_1_DAY' | 'PERIOD_1_WEEK' | 'PERIOD_30_DAYS'",
    })['~standard'],
  },
  response: { '~standard': ListEventsResponseSchema['~standard'] },
})

export const deleteV1beta1ProjectNameEventsHandler = defineHandler({
  param: { '~standard': type({ projectName: 'string' })['~standard'] },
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
  response: { '~standard': DeleteEventsResponseSchema['~standard'] },
})

export const postV1beta1ProjectNameEventsReportHandler = defineHandler({
  param: { '~standard': type({ projectName: 'string' })['~standard'] },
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
  json: { '~standard': ReportedErrorEventSchema['~standard'] },
  response: { '~standard': ReportErrorEventResponseSchema['~standard'] },
})

export const getV1beta1ProjectNameGroupStatsHandler = defineHandler({
  param: { '~standard': type({ projectName: 'string' })['~standard'] },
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
      'alignment?':
        "'ERROR_COUNT_ALIGNMENT_UNSPECIFIED' | 'ALIGNMENT_EQUAL_ROUNDED' | 'ALIGNMENT_EQUAL_AT_END'",
      'alignmentTime?': 'string',
      'groupId?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'order?':
        "'GROUP_ORDER_UNSPECIFIED' | 'COUNT_DESC' | 'LAST_SEEN_DESC' | 'CREATED_DESC' | 'AFFECTED_USERS_DESC'",
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'serviceFilter.resourceType?': 'string',
      'serviceFilter.service?': 'string',
      'serviceFilter.version?': 'string',
      'timeRange.period?':
        "'PERIOD_UNSPECIFIED' | 'PERIOD_1_HOUR' | 'PERIOD_6_HOURS' | 'PERIOD_1_DAY' | 'PERIOD_1_WEEK' | 'PERIOD_30_DAYS'",
      'timedCountDuration?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListGroupStatsResponseSchema['~standard'] },
})
