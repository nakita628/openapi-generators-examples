import { t } from 'elysia'

export const DeleteEventsResponseSchema = t.Object(
  {},
  { description: 'Response message for deleting error events.' },
)

export const HttpRequestContextSchema = t.Object(
  {
    method: t.Optional(
      t.String({ description: 'The type of HTTP request, such as `GET`, `POST`, etc.' }),
    ),
    referrer: t.Optional(
      t.String({ description: 'The referrer information that is provided with the request.' }),
    ),
    remoteIp: t.Optional(
      t.String({
        description:
          'The IP address from which the request originated. This can be IPv4, IPv6, or a token which is derived from the IP address, depending on the data that has been provided in the error report.',
      }),
    ),
    responseStatusCode: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The HTTP response status code for the request.',
      }),
    ),
    url: t.Optional(t.String({ description: 'The URL of the request.' })),
    userAgent: t.Optional(
      t.String({ description: 'The user agent information that is provided with the request.' }),
    ),
  },
  {
    description:
      'HTTP request data that is related to a reported error. This data should be provided by the application when reporting an error, unless the error report has been generated automatically from Google App Engine logs.',
  },
)

export const SourceLocationSchema = t.Object(
  {
    filePath: t.Optional(
      t.String({
        description:
          'The source code filename, which can include a truncated relative path, or a full path from a production machine.',
      }),
    ),
    functionName: t.Optional(
      t.String({
        description:
          'Human-readable name of a function or method. The value can include optional context like the class or package name. For example, `my.package.MyClass.method` in case of Java.',
      }),
    ),
    lineNumber: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: '1-based. 0 indicates that the line number is unknown.',
      }),
    ),
  },
  {
    description:
      'Indicates a location in the source code of the service for which errors are reported. `functionName` must be provided by the application when reporting an error, unless the error report contains a `message` with a supported exception stack trace. All fields are optional for the later case.',
  },
)

export const SourceReferenceSchema = t.Object(
  {
    repository: t.Optional(
      t.String({
        description:
          'Optional. A URI string identifying the repository. Example: "https://github.com/GoogleCloudPlatform/kubernetes.git"',
      }),
    ),
    revisionId: t.Optional(
      t.String({
        description:
          'The canonical and persistent identifier of the deployed revision. Example (git): "0035781c50ec7aa23385dc841529ce8a4b70db1b"',
      }),
    ),
  },
  {
    description:
      'A reference to a particular snapshot of the source tree used to build and deploy an application.',
  },
)

export const ErrorContextSchema = t.Object(
  {
    httpRequest: t.Optional(HttpRequestContextSchema),
    reportLocation: t.Optional(SourceLocationSchema),
    sourceReferences: t.Optional(
      t.Array(SourceReferenceSchema, {
        description:
          'Source code that was used to build the executable which has caused the given error message.',
      }),
    ),
    user: t.Optional(
      t.String({
        description:
          'The user who caused or was affected by the crash. This can be a user ID, an email address, or an arbitrary token that uniquely identifies the user. When sending an error report, leave this field empty if the user was not logged in. In this case the Error Reporting system will use other data, such as remote IP address, to distinguish affected users. See `affected_users_count` in `ErrorGroupStats`.',
      }),
    ),
  },
  {
    description:
      'A description of the context in which an error occurred. This data should be provided by the application when reporting an error, unless the error report has been generated automatically from Google App Engine logs.',
  },
)

export const ServiceContextSchema = t.Object(
  {
    resourceType: t.Optional(
      t.String({
        description:
          'Type of the MonitoredResource. List of possible values: https://cloud.google.com/monitoring/api/resources Value is set automatically for incoming errors and must not be set when reporting errors.',
      }),
    ),
    service: t.Optional(
      t.String({
        description:
          'An identifier of the service, such as the name of the executable, job, or Google App Engine service name. This field is expected to have a low number of values that are relatively stable over time, as opposed to `version`, which can be changed whenever new code is deployed. Contains the service name for error reports extracted from Google App Engine logs or `default` if the App Engine default service is used.',
      }),
    ),
    version: t.Optional(
      t.String({
        description:
          'Represents the source code version that the developer provided, which could represent a version label or a Git SHA-1 hash, for example. For App Engine standard environment, the version is set to the version of the app.',
      }),
    ),
  },
  {
    description:
      'Describes a running service that sends errors. Its version changes over time and multiple versions can run in parallel.',
  },
)

export const ErrorEventSchema = t.Object(
  {
    context: t.Optional(ErrorContextSchema),
    eventTime: t.Optional(
      t.String({
        description:
          'Time when the event occurred as provided in the error report. If the report did not contain a timestamp, the time the error was received by the Error Reporting system is used.',
      }),
    ),
    message: t.Optional(
      t.String({ description: 'The stack trace that was reported or logged by the service.' }),
    ),
    serviceContext: t.Optional(ServiceContextSchema),
  },
  { description: 'An error event which is returned by the Error Reporting system.' },
)

export const TrackingIssueSchema = t.Object(
  {
    url: t.Optional(
      t.String({
        description:
          'A URL pointing to a related entry in an issue tracking system. Example: `https://github.com/user/project/issues/4`',
      }),
    ),
  },
  { description: 'Information related to tracking the progress on resolving the error.' },
)

export const ErrorGroupSchema = t.Object(
  {
    groupId: t.Optional(
      t.String({
        description:
          'Group IDs are unique for a given project. If the same kind of error occurs in different service contexts, it will receive the same group ID.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The group resource name. Example: projects/my-project-123/groups/CNSgkpnppqKCUw',
      }),
    ),
    resolutionStatus: t.Optional(
      t.UnionEnum(['RESOLUTION_STATUS_UNSPECIFIED', 'OPEN', 'ACKNOWLEDGED', 'RESOLVED', 'MUTED'], {
        description:
          "Error group's resolution status. An unspecified resolution status will be interpreted as OPEN",
        default: undefined,
      }),
    ),
    trackingIssues: t.Optional(
      t.Array(TrackingIssueSchema, { description: 'Associated tracking issues.' }),
    ),
  },
  { description: 'Description of a group of similar error events.' },
)

export const TimedCountSchema = t.Object(
  {
    count: t.Optional(
      t.String({ description: 'Approximate number of occurrences in the given time period.' }),
    ),
    endTime: t.Optional(
      t.String({ description: 'End of the time period to which `count` refers (excluded).' }),
    ),
    startTime: t.Optional(
      t.String({ description: 'Start of the time period to which `count` refers (included).' }),
    ),
  },
  {
    description:
      'The number of errors in a given time period. All numbers are approximate since the error events are sampled before counting them.',
  },
)

export const ErrorGroupStatsSchema = t.Object(
  {
    affectedServices: t.Optional(
      t.Array(ServiceContextSchema, {
        description:
          'Service contexts with a non-zero error count for the given filter criteria. This list can be truncated if multiple services are affected. Refer to `num_affected_services` for the total count.',
      }),
    ),
    affectedUsersCount: t.Optional(
      t.String({
        description:
          'Approximate number of affected users in the given group that match the filter criteria. Users are distinguished by data in the ErrorContext of the individual error events, such as their login name or their remote IP address in case of HTTP requests. The number of affected users can be zero even if the number of errors is non-zero if no data was provided from which the affected user could be deduced. Users are counted based on data in the request context that was provided in the error report. If more users are implicitly affected, such as due to a crash of the whole service, this is not reflected here.',
      }),
    ),
    count: t.Optional(
      t.String({
        description:
          'Approximate total number of events in the given group that match the filter criteria.',
      }),
    ),
    firstSeenTime: t.Optional(
      t.String({
        description:
          'Approximate first occurrence that was ever seen for this group and which matches the given filter criteria, ignoring the time_range that was specified in the request.',
      }),
    ),
    group: t.Optional(ErrorGroupSchema),
    lastSeenTime: t.Optional(
      t.String({
        description:
          'Approximate last occurrence that was ever seen for this group and which matches the given filter criteria, ignoring the time_range that was specified in the request.',
      }),
    ),
    numAffectedServices: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The total number of services with a non-zero error count for the given filter criteria.',
      }),
    ),
    representative: t.Optional(ErrorEventSchema),
    timedCounts: t.Optional(
      t.Array(TimedCountSchema, {
        description:
          'Approximate number of occurrences over time. Timed counts returned by ListGroups are guaranteed to be: - Inside the requested time interval - Non-overlapping, and - Ordered by ascending time.',
      }),
    ),
  },
  {
    description:
      'Data extracted for a specific group based on certain filter criteria, such as a given time period and/or service filter.',
  },
)

export const ListEventsResponseSchema = t.Object(
  {
    errorEvents: t.Optional(
      t.Array(ErrorEventSchema, { description: 'The error events which match the given request.' }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'If non-empty, more results are available. Pass this token, along with the same query parameters as the first request, to view the next page of results.',
      }),
    ),
    timeRangeBegin: t.Optional(
      t.String({
        description: 'The timestamp specifies the start time to which the request was restricted.',
      }),
    ),
  },
  { description: 'Contains a set of requested error events.' },
)

export const ListGroupStatsResponseSchema = t.Object(
  {
    errorGroupStats: t.Optional(
      t.Array(ErrorGroupStatsSchema, {
        description: 'The error group stats which match the given request.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'If non-empty, more results are available. Pass this token, along with the same query parameters as the first request, to view the next page of results.',
      }),
    ),
    timeRangeBegin: t.Optional(
      t.String({
        description:
          'The timestamp specifies the start time to which the request was restricted. The start time is set based on the requested time range. It may be adjusted to a later time if a project has exceeded the storage quota and older data has been deleted.',
      }),
    ),
  },
  { description: 'Contains a set of requested error group stats.' },
)

export const ReportErrorEventResponseSchema = t.Object(
  {},
  {
    description:
      'Response for reporting an individual error event. Data may be added to this message in the future.',
  },
)

export const ReportedErrorEventSchema = t.Object(
  {
    context: t.Optional(ErrorContextSchema),
    eventTime: t.Optional(
      t.String({
        description:
          'Optional. Time when the event occurred. If not provided, the time when the event was received by the Error Reporting system is used. If provided, the time must not exceed the [logs retention period](https://cloud.google.com/logging/quotas#logs_retention_periods) in the past, or be more than 24 hours in the future. If an invalid time is provided, then an error is returned.',
      }),
    ),
    message: t.Optional(
      t.String({
        description:
          'Required. The error message. If no `context.reportLocation` is provided, the message must contain a header (typically consisting of the exception type name and an error message) and an exception stack trace in one of the supported programming languages and formats. Supported languages are Java, Python, JavaScript, Ruby, C#, PHP, and Go. Supported stack trace formats are: * **Java**: Must be the return value of [`Throwable.printStackTrace()`](https://docs.oracle.com/javase/7/docs/api/java/lang/Throwable.html#printStackTrace%28%29). * **Python**: Must be the return value of [`traceback.format_exc()`](https://docs.python.org/2/library/traceback.html#traceback.format_exc). * **JavaScript**: Must be the value of [`error.stack`](https://github.com/v8/v8/wiki/Stack-Trace-API) as returned by V8. * **Ruby**: Must contain frames returned by [`Exception.backtrace`](https://ruby-doc.org/core-2.2.0/Exception.html#method-i-backtrace). * **C#**: Must be the return value of [`Exception.ToString()`](https://msdn.microsoft.com/en-us/library/system.exception.tostring.aspx). * **PHP**: Must be prefixed with `"PHP (Notice|Parse error|Fatal error|Warning): "` and contain the result of [`(string)$exception`](https://php.net/manual/en/exception.tostring.php). * **Go**: Must be the return value of [`runtime.Stack()`](https://golang.org/pkg/runtime/debug/#Stack).',
      }),
    ),
    serviceContext: t.Optional(ServiceContextSchema),
  },
  { description: 'An error event which is reported to the Error Reporting system.' },
)
