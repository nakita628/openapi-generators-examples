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

export const DeleteEventsResponseSchema = Type.Object(
  {},
  { ref: 'DeleteEventsResponse', description: 'Response message for deleting error events.' },
)

export type DeleteEventsResponse = Static<typeof DeleteEventsResponseSchema>

export const HttpRequestContextSchema = Type.Object(
  {
    method: Type.Optional(
      Type.String({ description: 'The type of HTTP request, such as `GET`, `POST`, etc.' }),
    ),
    referrer: Type.Optional(
      Type.String({ description: 'The referrer information that is provided with the request.' }),
    ),
    remoteIp: Type.Optional(
      Type.String({
        description:
          'The IP address from which the request originated. This can be IPv4, IPv6, or a token which is derived from the IP address, depending on the data that has been provided in the error report.',
      }),
    ),
    responseStatusCode: Type.Optional(
      Type.Integer({ description: 'The HTTP response status code for the request.' }),
    ),
    url: Type.Optional(Type.String({ description: 'The URL of the request.' })),
    userAgent: Type.Optional(
      Type.String({ description: 'The user agent information that is provided with the request.' }),
    ),
  },
  {
    ref: 'HttpRequestContext',
    description:
      'HTTP request data that is related to a reported error. This data should be provided by the application when reporting an error, unless the error report has been generated automatically from Google App Engine logs.',
  },
)

export type HttpRequestContext = Static<typeof HttpRequestContextSchema>

export const SourceLocationSchema = Type.Object(
  {
    filePath: Type.Optional(
      Type.String({
        description:
          'The source code filename, which can include a truncated relative path, or a full path from a production machine.',
      }),
    ),
    functionName: Type.Optional(
      Type.String({
        description:
          'Human-readable name of a function or method. The value can include optional context like the class or package name. For example, `my.package.MyClass.method` in case of Java.',
      }),
    ),
    lineNumber: Type.Optional(
      Type.Integer({ description: '1-based. 0 indicates that the line number is unknown.' }),
    ),
  },
  {
    ref: 'SourceLocation',
    description:
      'Indicates a location in the source code of the service for which errors are reported. `functionName` must be provided by the application when reporting an error, unless the error report contains a `message` with a supported exception stack trace. All fields are optional for the later case.',
  },
)

export type SourceLocation = Static<typeof SourceLocationSchema>

export const SourceReferenceSchema = Type.Object(
  {
    repository: Type.Optional(
      Type.String({
        description:
          'Optional. A URI string identifying the repository. Example: "https://github.com/GoogleCloudPlatform/kubernetes.git"',
      }),
    ),
    revisionId: Type.Optional(
      Type.String({
        description:
          'The canonical and persistent identifier of the deployed revision. Example (git): "0035781c50ec7aa23385dc841529ce8a4b70db1b"',
      }),
    ),
  },
  {
    ref: 'SourceReference',
    description:
      'A reference to a particular snapshot of the source tree used to build and deploy an application.',
  },
)

export type SourceReference = Static<typeof SourceReferenceSchema>

export const ErrorContextSchema = Type.Object(
  {
    httpRequest: Type.Optional(HttpRequestContextSchema),
    reportLocation: Type.Optional(SourceLocationSchema),
    sourceReferences: Type.Optional(
      Type.Array(SourceReferenceSchema, {
        description:
          'Source code that was used to build the executable which has caused the given error message.',
      }),
    ),
    user: Type.Optional(
      Type.String({
        description:
          'The user who caused or was affected by the crash. This can be a user ID, an email address, or an arbitrary token that uniquely identifies the user. When sending an error report, leave this field empty if the user was not logged in. In this case the Error Reporting system will use other data, such as remote IP address, to distinguish affected users. See `affected_users_count` in `ErrorGroupStats`.',
      }),
    ),
  },
  {
    ref: 'ErrorContext',
    description:
      'A description of the context in which an error occurred. This data should be provided by the application when reporting an error, unless the error report has been generated automatically from Google App Engine logs.',
  },
)

export type ErrorContext = Static<typeof ErrorContextSchema>

export const ServiceContextSchema = Type.Object(
  {
    resourceType: Type.Optional(
      Type.String({
        description:
          'Type of the MonitoredResource. List of possible values: https://cloud.google.com/monitoring/api/resources Value is set automatically for incoming errors and must not be set when reporting errors.',
      }),
    ),
    service: Type.Optional(
      Type.String({
        description:
          'An identifier of the service, such as the name of the executable, job, or Google App Engine service name. This field is expected to have a low number of values that are relatively stable over time, as opposed to `version`, which can be changed whenever new code is deployed. Contains the service name for error reports extracted from Google App Engine logs or `default` if the App Engine default service is used.',
      }),
    ),
    version: Type.Optional(
      Type.String({
        description:
          'Represents the source code version that the developer provided, which could represent a version label or a Git SHA-1 hash, for example. For App Engine standard environment, the version is set to the version of the app.',
      }),
    ),
  },
  {
    ref: 'ServiceContext',
    description:
      'Describes a running service that sends errors. Its version changes over time and multiple versions can run in parallel.',
  },
)

export type ServiceContext = Static<typeof ServiceContextSchema>

export const ErrorEventSchema = Type.Object(
  {
    context: Type.Optional(ErrorContextSchema),
    eventTime: Type.Optional(
      Type.String({
        description:
          'Time when the event occurred as provided in the error report. If the report did not contain a timestamp, the time the error was received by the Error Reporting system is used.',
      }),
    ),
    message: Type.Optional(
      Type.String({ description: 'The stack trace that was reported or logged by the service.' }),
    ),
    serviceContext: Type.Optional(ServiceContextSchema),
  },
  {
    ref: 'ErrorEvent',
    description: 'An error event which is returned by the Error Reporting system.',
  },
)

export type ErrorEvent = Static<typeof ErrorEventSchema>

export const TrackingIssueSchema = Type.Object(
  {
    url: Type.Optional(
      Type.String({
        description:
          'A URL pointing to a related entry in an issue tracking system. Example: `https://github.com/user/project/issues/4`',
      }),
    ),
  },
  {
    ref: 'TrackingIssue',
    description: 'Information related to tracking the progress on resolving the error.',
  },
)

export type TrackingIssue = Static<typeof TrackingIssueSchema>

export const ErrorGroupSchema = Type.Object(
  {
    groupId: Type.Optional(
      Type.String({
        description:
          'Group IDs are unique for a given project. If the same kind of error occurs in different service contexts, it will receive the same group ID.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The group resource name. Example: projects/my-project-123/groups/CNSgkpnppqKCUw',
      }),
    ),
    resolutionStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('RESOLUTION_STATUS_UNSPECIFIED'),
          Type.Literal('OPEN'),
          Type.Literal('ACKNOWLEDGED'),
          Type.Literal('RESOLVED'),
          Type.Literal('MUTED'),
        ],
        {
          description:
            "Error group's resolution status. An unspecified resolution status will be interpreted as OPEN",
        },
      ),
    ),
    trackingIssues: Type.Optional(
      Type.Array(TrackingIssueSchema, { description: 'Associated tracking issues.' }),
    ),
  },
  { ref: 'ErrorGroup', description: 'Description of a group of similar error events.' },
)

export type ErrorGroup = Static<typeof ErrorGroupSchema>

export const TimedCountSchema = Type.Object(
  {
    count: Type.Optional(
      Type.String({ description: 'Approximate number of occurrences in the given time period.' }),
    ),
    endTime: Type.Optional(
      Type.String({ description: 'End of the time period to which `count` refers (excluded).' }),
    ),
    startTime: Type.Optional(
      Type.String({ description: 'Start of the time period to which `count` refers (included).' }),
    ),
  },
  {
    ref: 'TimedCount',
    description:
      'The number of errors in a given time period. All numbers are approximate since the error events are sampled before counting them.',
  },
)

export type TimedCount = Static<typeof TimedCountSchema>

export const ErrorGroupStatsSchema = Type.Object(
  {
    affectedServices: Type.Optional(
      Type.Array(ServiceContextSchema, {
        description:
          'Service contexts with a non-zero error count for the given filter criteria. This list can be truncated if multiple services are affected. Refer to `num_affected_services` for the total count.',
      }),
    ),
    affectedUsersCount: Type.Optional(
      Type.String({
        description:
          'Approximate number of affected users in the given group that match the filter criteria. Users are distinguished by data in the ErrorContext of the individual error events, such as their login name or their remote IP address in case of HTTP requests. The number of affected users can be zero even if the number of errors is non-zero if no data was provided from which the affected user could be deduced. Users are counted based on data in the request context that was provided in the error report. If more users are implicitly affected, such as due to a crash of the whole service, this is not reflected here.',
      }),
    ),
    count: Type.Optional(
      Type.String({
        description:
          'Approximate total number of events in the given group that match the filter criteria.',
      }),
    ),
    firstSeenTime: Type.Optional(
      Type.String({
        description:
          'Approximate first occurrence that was ever seen for this group and which matches the given filter criteria, ignoring the time_range that was specified in the request.',
      }),
    ),
    group: Type.Optional(ErrorGroupSchema),
    lastSeenTime: Type.Optional(
      Type.String({
        description:
          'Approximate last occurrence that was ever seen for this group and which matches the given filter criteria, ignoring the time_range that was specified in the request.',
      }),
    ),
    numAffectedServices: Type.Optional(
      Type.Integer({
        description:
          'The total number of services with a non-zero error count for the given filter criteria.',
      }),
    ),
    representative: Type.Optional(ErrorEventSchema),
    timedCounts: Type.Optional(
      Type.Array(TimedCountSchema, {
        description:
          'Approximate number of occurrences over time. Timed counts returned by ListGroups are guaranteed to be: - Inside the requested time interval - Non-overlapping, and - Ordered by ascending time.',
      }),
    ),
  },
  {
    ref: 'ErrorGroupStats',
    description:
      'Data extracted for a specific group based on certain filter criteria, such as a given time period and/or service filter.',
  },
)

export type ErrorGroupStats = Static<typeof ErrorGroupStatsSchema>

export const ListEventsResponseSchema = Type.Object(
  {
    errorEvents: Type.Optional(
      Type.Array(ErrorEventSchema, {
        description: 'The error events which match the given request.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'If non-empty, more results are available. Pass this token, along with the same query parameters as the first request, to view the next page of results.',
      }),
    ),
    timeRangeBegin: Type.Optional(
      Type.String({
        description: 'The timestamp specifies the start time to which the request was restricted.',
      }),
    ),
  },
  { ref: 'ListEventsResponse', description: 'Contains a set of requested error events.' },
)

export type ListEventsResponse = Static<typeof ListEventsResponseSchema>

export const ListGroupStatsResponseSchema = Type.Object(
  {
    errorGroupStats: Type.Optional(
      Type.Array(ErrorGroupStatsSchema, {
        description: 'The error group stats which match the given request.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'If non-empty, more results are available. Pass this token, along with the same query parameters as the first request, to view the next page of results.',
      }),
    ),
    timeRangeBegin: Type.Optional(
      Type.String({
        description:
          'The timestamp specifies the start time to which the request was restricted. The start time is set based on the requested time range. It may be adjusted to a later time if a project has exceeded the storage quota and older data has been deleted.',
      }),
    ),
  },
  { ref: 'ListGroupStatsResponse', description: 'Contains a set of requested error group stats.' },
)

export type ListGroupStatsResponse = Static<typeof ListGroupStatsResponseSchema>

export const ReportErrorEventResponseSchema = Type.Object(
  {},
  {
    ref: 'ReportErrorEventResponse',
    description:
      'Response for reporting an individual error event. Data may be added to this message in the future.',
  },
)

export type ReportErrorEventResponse = Static<typeof ReportErrorEventResponseSchema>

export const ReportedErrorEventSchema = Type.Object(
  {
    context: Type.Optional(ErrorContextSchema),
    eventTime: Type.Optional(
      Type.String({
        description:
          'Optional. Time when the event occurred. If not provided, the time when the event was received by the Error Reporting system is used. If provided, the time must not exceed the [logs retention period](https://cloud.google.com/logging/quotas#logs_retention_periods) in the past, or be more than 24 hours in the future. If an invalid time is provided, then an error is returned.',
      }),
    ),
    message: Type.Optional(
      Type.String({
        description:
          'Required. The error message. If no `context.reportLocation` is provided, the message must contain a header (typically consisting of the exception type name and an error message) and an exception stack trace in one of the supported programming languages and formats. Supported languages are Java, Python, JavaScript, Ruby, C#, PHP, and Go. Supported stack trace formats are: * **Java**: Must be the return value of [`Throwable.printStackTrace()`](https://docs.oracle.com/javase/7/docs/api/java/lang/Throwable.html#printStackTrace%28%29). * **Python**: Must be the return value of [`traceback.format_exc()`](https://docs.python.org/2/library/traceback.html#traceback.format_exc). * **JavaScript**: Must be the value of [`error.stack`](https://github.com/v8/v8/wiki/Stack-Trace-API) as returned by V8. * **Ruby**: Must contain frames returned by [`Exception.backtrace`](https://ruby-doc.org/core-2.2.0/Exception.html#method-i-backtrace). * **C#**: Must be the return value of [`Exception.ToString()`](https://msdn.microsoft.com/en-us/library/system.exception.tostring.aspx). * **PHP**: Must be prefixed with `"PHP (Notice|Parse error|Fatal error|Warning): "` and contain the result of [`(string)$exception`](https://php.net/manual/en/exception.tostring.php). * **Go**: Must be the return value of [`runtime.Stack()`](https://golang.org/pkg/runtime/debug/#Stack).',
      }),
    ),
    serviceContext: Type.Optional(ServiceContextSchema),
  },
  {
    ref: 'ReportedErrorEvent',
    description: 'An error event which is reported to the Error Reporting system.',
  },
)

export type ReportedErrorEvent = Static<typeof ReportedErrorEventSchema>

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
