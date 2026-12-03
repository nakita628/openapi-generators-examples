import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const DeleteEventsResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Response message for deleting error events.'),
)

export type DeleteEventsResponse = v.InferOutput<typeof DeleteEventsResponseSchema>

export const HttpRequestContextSchema = v.pipe(
  v.partial(
    v.object({
      method: v.pipe(
        v.string(),
        v.description('The type of HTTP request, such as `GET`, `POST`, etc.'),
      ),
      referrer: v.pipe(
        v.string(),
        v.description('The referrer information that is provided with the request.'),
      ),
      remoteIp: v.pipe(
        v.string(),
        v.description(
          'The IP address from which the request originated. This can be IPv4, IPv6, or a token which is derived from the IP address, depending on the data that has been provided in the error report.',
        ),
      ),
      responseStatusCode: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The HTTP response status code for the request.'),
      ),
      url: v.pipe(v.string(), v.description('The URL of the request.')),
      userAgent: v.pipe(
        v.string(),
        v.description('The user agent information that is provided with the request.'),
      ),
    }),
  ),
  v.description(
    'HTTP request data that is related to a reported error. This data should be provided by the application when reporting an error, unless the error report has been generated automatically from Google App Engine logs.',
  ),
)

export type HttpRequestContext = v.InferOutput<typeof HttpRequestContextSchema>

export const SourceLocationSchema = v.pipe(
  v.partial(
    v.object({
      filePath: v.pipe(
        v.string(),
        v.description(
          'The source code filename, which can include a truncated relative path, or a full path from a production machine.',
        ),
      ),
      functionName: v.pipe(
        v.string(),
        v.description(
          'Human-readable name of a function or method. The value can include optional context like the class or package name. For example, `my.package.MyClass.method` in case of Java.',
        ),
      ),
      lineNumber: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('1-based. 0 indicates that the line number is unknown.'),
      ),
    }),
  ),
  v.description(
    'Indicates a location in the source code of the service for which errors are reported. `functionName` must be provided by the application when reporting an error, unless the error report contains a `message` with a supported exception stack trace. All fields are optional for the later case.',
  ),
)

export type SourceLocation = v.InferOutput<typeof SourceLocationSchema>

export const SourceReferenceSchema = v.pipe(
  v.partial(
    v.object({
      repository: v.pipe(
        v.string(),
        v.description(
          'Optional. A URI string identifying the repository. Example: "https://github.com/GoogleCloudPlatform/kubernetes.git"',
        ),
      ),
      revisionId: v.pipe(
        v.string(),
        v.description(
          'The canonical and persistent identifier of the deployed revision. Example (git): "0035781c50ec7aa23385dc841529ce8a4b70db1b"',
        ),
      ),
    }),
  ),
  v.description(
    'A reference to a particular snapshot of the source tree used to build and deploy an application.',
  ),
)

export type SourceReference = v.InferOutput<typeof SourceReferenceSchema>

export const ErrorContextSchema = v.pipe(
  v.partial(
    v.object({
      httpRequest: v.pipe(
        HttpRequestContextSchema,
        v.description('The HTTP request which was processed when the error was triggered.'),
      ),
      reportLocation: v.pipe(
        SourceLocationSchema,
        v.description(
          'The location in the source code where the decision was made to report the error, usually the place where it was logged. For a logged exception this would be the source line where the exception is logged, usually close to the place where it was caught.',
        ),
      ),
      sourceReferences: v.pipe(
        v.array(SourceReferenceSchema),
        v.description(
          'Source code that was used to build the executable which has caused the given error message.',
        ),
      ),
      user: v.pipe(
        v.string(),
        v.description(
          'The user who caused or was affected by the crash. This can be a user ID, an email address, or an arbitrary token that uniquely identifies the user. When sending an error report, leave this field empty if the user was not logged in. In this case the Error Reporting system will use other data, such as remote IP address, to distinguish affected users. See `affected_users_count` in `ErrorGroupStats`.',
        ),
      ),
    }),
  ),
  v.description(
    'A description of the context in which an error occurred. This data should be provided by the application when reporting an error, unless the error report has been generated automatically from Google App Engine logs.',
  ),
)

export type ErrorContext = v.InferOutput<typeof ErrorContextSchema>

export const ServiceContextSchema = v.pipe(
  v.partial(
    v.object({
      resourceType: v.pipe(
        v.string(),
        v.description(
          'Type of the MonitoredResource. List of possible values: https://cloud.google.com/monitoring/api/resources Value is set automatically for incoming errors and must not be set when reporting errors.',
        ),
      ),
      service: v.pipe(
        v.string(),
        v.description(
          'An identifier of the service, such as the name of the executable, job, or Google App Engine service name. This field is expected to have a low number of values that are relatively stable over time, as opposed to `version`, which can be changed whenever new code is deployed. Contains the service name for error reports extracted from Google App Engine logs or `default` if the App Engine default service is used.',
        ),
      ),
      version: v.pipe(
        v.string(),
        v.description(
          'Represents the source code version that the developer provided, which could represent a version label or a Git SHA-1 hash, for example. For App Engine standard environment, the version is set to the version of the app.',
        ),
      ),
    }),
  ),
  v.description(
    'Describes a running service that sends errors. Its version changes over time and multiple versions can run in parallel.',
  ),
)

export type ServiceContext = v.InferOutput<typeof ServiceContextSchema>

export const ErrorEventSchema = v.pipe(
  v.partial(
    v.object({
      context: v.pipe(
        ErrorContextSchema,
        v.description('Data about the context in which the error occurred.'),
      ),
      eventTime: v.pipe(
        v.string(),
        v.description(
          'Time when the event occurred as provided in the error report. If the report did not contain a timestamp, the time the error was received by the Error Reporting system is used.',
        ),
      ),
      message: v.pipe(
        v.string(),
        v.description('The stack trace that was reported or logged by the service.'),
      ),
      serviceContext: v.pipe(
        ServiceContextSchema,
        v.description('The `ServiceContext` for which this error was reported.'),
      ),
    }),
  ),
  v.description('An error event which is returned by the Error Reporting system.'),
)

export type ErrorEvent = v.InferOutput<typeof ErrorEventSchema>

export const TrackingIssueSchema = v.pipe(
  v.partial(
    v.object({
      url: v.pipe(
        v.string(),
        v.description(
          'A URL pointing to a related entry in an issue tracking system. Example: `https://github.com/user/project/issues/4`',
        ),
      ),
    }),
  ),
  v.description('Information related to tracking the progress on resolving the error.'),
)

export type TrackingIssue = v.InferOutput<typeof TrackingIssueSchema>

export const ErrorGroupSchema = v.pipe(
  v.partial(
    v.object({
      groupId: v.pipe(
        v.string(),
        v.description(
          'Group IDs are unique for a given project. If the same kind of error occurs in different service contexts, it will receive the same group ID.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The group resource name. Example: projects/my-project-123/groups/CNSgkpnppqKCUw',
        ),
      ),
      resolutionStatus: v.pipe(
        v.picklist(['RESOLUTION_STATUS_UNSPECIFIED', 'OPEN', 'ACKNOWLEDGED', 'RESOLVED', 'MUTED']),
        v.description(
          "Error group's resolution status. An unspecified resolution status will be interpreted as OPEN",
        ),
      ),
      trackingIssues: v.pipe(
        v.array(TrackingIssueSchema),
        v.description('Associated tracking issues.'),
      ),
    }),
  ),
  v.description('Description of a group of similar error events.'),
)

export type ErrorGroup = v.InferOutput<typeof ErrorGroupSchema>

export const TimedCountSchema = v.pipe(
  v.partial(
    v.object({
      count: v.pipe(
        v.string(),
        v.description('Approximate number of occurrences in the given time period.'),
      ),
      endTime: v.pipe(
        v.string(),
        v.description('End of the time period to which `count` refers (excluded).'),
      ),
      startTime: v.pipe(
        v.string(),
        v.description('Start of the time period to which `count` refers (included).'),
      ),
    }),
  ),
  v.description(
    'The number of errors in a given time period. All numbers are approximate since the error events are sampled before counting them.',
  ),
)

export type TimedCount = v.InferOutput<typeof TimedCountSchema>

export const ErrorGroupStatsSchema = v.pipe(
  v.partial(
    v.object({
      affectedServices: v.pipe(
        v.array(ServiceContextSchema),
        v.description(
          'Service contexts with a non-zero error count for the given filter criteria. This list can be truncated if multiple services are affected. Refer to `num_affected_services` for the total count.',
        ),
      ),
      affectedUsersCount: v.pipe(
        v.string(),
        v.description(
          'Approximate number of affected users in the given group that match the filter criteria. Users are distinguished by data in the ErrorContext of the individual error events, such as their login name or their remote IP address in case of HTTP requests. The number of affected users can be zero even if the number of errors is non-zero if no data was provided from which the affected user could be deduced. Users are counted based on data in the request context that was provided in the error report. If more users are implicitly affected, such as due to a crash of the whole service, this is not reflected here.',
        ),
      ),
      count: v.pipe(
        v.string(),
        v.description(
          'Approximate total number of events in the given group that match the filter criteria.',
        ),
      ),
      firstSeenTime: v.pipe(
        v.string(),
        v.description(
          'Approximate first occurrence that was ever seen for this group and which matches the given filter criteria, ignoring the time_range that was specified in the request.',
        ),
      ),
      group: v.pipe(
        ErrorGroupSchema,
        v.description('Group data that is independent of the filter criteria.'),
      ),
      lastSeenTime: v.pipe(
        v.string(),
        v.description(
          'Approximate last occurrence that was ever seen for this group and which matches the given filter criteria, ignoring the time_range that was specified in the request.',
        ),
      ),
      numAffectedServices: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The total number of services with a non-zero error count for the given filter criteria.',
        ),
      ),
      representative: v.pipe(
        ErrorEventSchema,
        v.description(
          'An arbitrary event that is chosen as representative for the whole group. The representative event is intended to be used as a quick preview for the whole group. Events in the group are usually sufficiently similar to each other such that showing an arbitrary representative provides insight into the characteristics of the group as a whole.',
        ),
      ),
      timedCounts: v.pipe(
        v.array(TimedCountSchema),
        v.description(
          'Approximate number of occurrences over time. Timed counts returned by ListGroups are guaranteed to be: - Inside the requested time interval - Non-overlapping, and - Ordered by ascending time.',
        ),
      ),
    }),
  ),
  v.description(
    'Data extracted for a specific group based on certain filter criteria, such as a given time period and/or service filter.',
  ),
)

export type ErrorGroupStats = v.InferOutput<typeof ErrorGroupStatsSchema>

export const ListEventsResponseSchema = v.pipe(
  v.partial(
    v.object({
      errorEvents: v.pipe(
        v.array(ErrorEventSchema),
        v.description('The error events which match the given request.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'If non-empty, more results are available. Pass this token, along with the same query parameters as the first request, to view the next page of results.',
        ),
      ),
      timeRangeBegin: v.pipe(
        v.string(),
        v.description(
          'The timestamp specifies the start time to which the request was restricted.',
        ),
      ),
    }),
  ),
  v.description('Contains a set of requested error events.'),
)

export type ListEventsResponse = v.InferOutput<typeof ListEventsResponseSchema>

export const ListGroupStatsResponseSchema = v.pipe(
  v.partial(
    v.object({
      errorGroupStats: v.pipe(
        v.array(ErrorGroupStatsSchema),
        v.description('The error group stats which match the given request.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'If non-empty, more results are available. Pass this token, along with the same query parameters as the first request, to view the next page of results.',
        ),
      ),
      timeRangeBegin: v.pipe(
        v.string(),
        v.description(
          'The timestamp specifies the start time to which the request was restricted. The start time is set based on the requested time range. It may be adjusted to a later time if a project has exceeded the storage quota and older data has been deleted.',
        ),
      ),
    }),
  ),
  v.description('Contains a set of requested error group stats.'),
)

export type ListGroupStatsResponse = v.InferOutput<typeof ListGroupStatsResponseSchema>

export const ReportErrorEventResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Response for reporting an individual error event. Data may be added to this message in the future.',
  ),
)

export type ReportErrorEventResponse = v.InferOutput<typeof ReportErrorEventResponseSchema>

export const ReportedErrorEventSchema = v.pipe(
  v.partial(
    v.object({
      context: v.pipe(
        ErrorContextSchema,
        v.description('Optional. A description of the context in which the error occurred.'),
      ),
      eventTime: v.pipe(
        v.string(),
        v.description(
          'Optional. Time when the event occurred. If not provided, the time when the event was received by the Error Reporting system is used. If provided, the time must not exceed the [logs retention period](https://cloud.google.com/logging/quotas#logs_retention_periods) in the past, or be more than 24 hours in the future. If an invalid time is provided, then an error is returned.',
        ),
      ),
      message: v.pipe(
        v.string(),
        v.description(
          'Required. The error message. If no `context.reportLocation` is provided, the message must contain a header (typically consisting of the exception type name and an error message) and an exception stack trace in one of the supported programming languages and formats. Supported languages are Java, Python, JavaScript, Ruby, C#, PHP, and Go. Supported stack trace formats are: * **Java**: Must be the return value of [`Throwable.printStackTrace()`](https://docs.oracle.com/javase/7/docs/api/java/lang/Throwable.html#printStackTrace%28%29). * **Python**: Must be the return value of [`traceback.format_exc()`](https://docs.python.org/2/library/traceback.html#traceback.format_exc). * **JavaScript**: Must be the value of [`error.stack`](https://github.com/v8/v8/wiki/Stack-Trace-API) as returned by V8. * **Ruby**: Must contain frames returned by [`Exception.backtrace`](https://ruby-doc.org/core-2.2.0/Exception.html#method-i-backtrace). * **C#**: Must be the return value of [`Exception.ToString()`](https://msdn.microsoft.com/en-us/library/system.exception.tostring.aspx). * **PHP**: Must be prefixed with `"PHP (Notice|Parse error|Fatal error|Warning): "` and contain the result of [`(string)$exception`](https://php.net/manual/en/exception.tostring.php). * **Go**: Must be the return value of [`runtime.Stack()`](https://golang.org/pkg/runtime/debug/#Stack).',
        ),
      ),
      serviceContext: v.pipe(
        ServiceContextSchema,
        v.description('Required. The service context in which this error has occurred.'),
      ),
    }),
  ),
  v.description('An error event which is reported to the Error Reporting system.'),
)

export type ReportedErrorEvent = v.InferOutput<typeof ReportedErrorEventSchema>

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

export const getV1beta1GroupNameHandler = defineHandler({
  param: v.object({ groupName: v.string() }),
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
  response: ErrorGroupSchema,
})

export const putV1beta1NameHandler = defineHandler({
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
  json: ErrorGroupSchema,
  response: ErrorGroupSchema,
})

export const getV1beta1ProjectNameEventsHandler = defineHandler({
  param: v.object({ projectName: v.string() }),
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
      groupId: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
      'serviceFilter.resourceType': v.string(),
      'serviceFilter.service': v.string(),
      'serviceFilter.version': v.string(),
      'timeRange.period': v.picklist([
        'PERIOD_UNSPECIFIED',
        'PERIOD_1_HOUR',
        'PERIOD_6_HOURS',
        'PERIOD_1_DAY',
        'PERIOD_1_WEEK',
        'PERIOD_30_DAYS',
      ]),
    }),
  ),
  response: ListEventsResponseSchema,
})

export const deleteV1beta1ProjectNameEventsHandler = defineHandler({
  param: v.object({ projectName: v.string() }),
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
  response: DeleteEventsResponseSchema,
})

export const postV1beta1ProjectNameEventsReportHandler = defineHandler({
  param: v.object({ projectName: v.string() }),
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
  json: ReportedErrorEventSchema,
  response: ReportErrorEventResponseSchema,
})

export const getV1beta1ProjectNameGroupStatsHandler = defineHandler({
  param: v.object({ projectName: v.string() }),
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
      alignment: v.picklist([
        'ERROR_COUNT_ALIGNMENT_UNSPECIFIED',
        'ALIGNMENT_EQUAL_ROUNDED',
        'ALIGNMENT_EQUAL_AT_END',
      ]),
      alignmentTime: v.string(),
      groupId: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      order: v.picklist([
        'GROUP_ORDER_UNSPECIFIED',
        'COUNT_DESC',
        'LAST_SEEN_DESC',
        'CREATED_DESC',
        'AFFECTED_USERS_DESC',
      ]),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
      'serviceFilter.resourceType': v.string(),
      'serviceFilter.service': v.string(),
      'serviceFilter.version': v.string(),
      'timeRange.period': v.picklist([
        'PERIOD_UNSPECIFIED',
        'PERIOD_1_HOUR',
        'PERIOD_6_HOURS',
        'PERIOD_1_DAY',
        'PERIOD_1_WEEK',
        'PERIOD_30_DAYS',
      ]),
      timedCountDuration: v.string(),
    }),
  ),
  response: ListGroupStatsResponseSchema,
})
