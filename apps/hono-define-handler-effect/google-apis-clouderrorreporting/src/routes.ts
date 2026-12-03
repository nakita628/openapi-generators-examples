import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const DeleteEventsResponseSchema = Schema.Struct({}).annotate({
  description: 'Response message for deleting error events.',
})

export type DeleteEventsResponse = Schema.Schema.Type<typeof DeleteEventsResponseSchema>

export const HttpRequestContextSchema = Schema.Struct({
  method: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of HTTP request, such as `GET`, `POST`, etc.',
    }),
  ),
  referrer: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The referrer information that is provided with the request.',
    }),
  ),
  remoteIp: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The IP address from which the request originated. This can be IPv4, IPv6, or a token which is derived from the IP address, depending on the data that has been provided in the error report.',
    }),
  ),
  responseStatusCode: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The HTTP response status code for the request.',
    }),
  ),
  url: Schema.optionalKey(Schema.String.annotate({ description: 'The URL of the request.' })),
  userAgent: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The user agent information that is provided with the request.',
    }),
  ),
}).annotate({
  description:
    'HTTP request data that is related to a reported error. This data should be provided by the application when reporting an error, unless the error report has been generated automatically from Google App Engine logs.',
})

export type HttpRequestContext = Schema.Schema.Type<typeof HttpRequestContextSchema>

export const SourceLocationSchema = Schema.Struct({
  filePath: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The source code filename, which can include a truncated relative path, or a full path from a production machine.',
    }),
  ),
  functionName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Human-readable name of a function or method. The value can include optional context like the class or package name. For example, `my.package.MyClass.method` in case of Java.',
    }),
  ),
  lineNumber: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: '1-based. 0 indicates that the line number is unknown.',
    }),
  ),
}).annotate({
  description:
    'Indicates a location in the source code of the service for which errors are reported. `functionName` must be provided by the application when reporting an error, unless the error report contains a `message` with a supported exception stack trace. All fields are optional for the later case.',
})

export type SourceLocation = Schema.Schema.Type<typeof SourceLocationSchema>

export const SourceReferenceSchema = Schema.Struct({
  repository: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. A URI string identifying the repository. Example: "https://github.com/GoogleCloudPlatform/kubernetes.git"',
    }),
  ),
  revisionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The canonical and persistent identifier of the deployed revision. Example (git): "0035781c50ec7aa23385dc841529ce8a4b70db1b"',
    }),
  ),
}).annotate({
  description:
    'A reference to a particular snapshot of the source tree used to build and deploy an application.',
})

export type SourceReference = Schema.Schema.Type<typeof SourceReferenceSchema>

export const ErrorContextSchema = Schema.Struct({
  httpRequest: Schema.optionalKey(
    HttpRequestContextSchema.annotate({
      description: 'The HTTP request which was processed when the error was triggered.',
    }),
  ),
  reportLocation: Schema.optionalKey(
    SourceLocationSchema.annotate({
      description:
        'The location in the source code where the decision was made to report the error, usually the place where it was logged. For a logged exception this would be the source line where the exception is logged, usually close to the place where it was caught.',
    }),
  ),
  sourceReferences: Schema.optionalKey(
    Schema.Array(SourceReferenceSchema).annotate({
      description:
        'Source code that was used to build the executable which has caused the given error message.',
    }),
  ),
  user: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The user who caused or was affected by the crash. This can be a user ID, an email address, or an arbitrary token that uniquely identifies the user. When sending an error report, leave this field empty if the user was not logged in. In this case the Error Reporting system will use other data, such as remote IP address, to distinguish affected users. See `affected_users_count` in `ErrorGroupStats`.',
    }),
  ),
}).annotate({
  description:
    'A description of the context in which an error occurred. This data should be provided by the application when reporting an error, unless the error report has been generated automatically from Google App Engine logs.',
})

export type ErrorContext = Schema.Schema.Type<typeof ErrorContextSchema>

export const ServiceContextSchema = Schema.Struct({
  resourceType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Type of the MonitoredResource. List of possible values: https://cloud.google.com/monitoring/api/resources Value is set automatically for incoming errors and must not be set when reporting errors.',
    }),
  ),
  service: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An identifier of the service, such as the name of the executable, job, or Google App Engine service name. This field is expected to have a low number of values that are relatively stable over time, as opposed to `version`, which can be changed whenever new code is deployed. Contains the service name for error reports extracted from Google App Engine logs or `default` if the App Engine default service is used.',
    }),
  ),
  version: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Represents the source code version that the developer provided, which could represent a version label or a Git SHA-1 hash, for example. For App Engine standard environment, the version is set to the version of the app.',
    }),
  ),
}).annotate({
  description:
    'Describes a running service that sends errors. Its version changes over time and multiple versions can run in parallel.',
})

export type ServiceContext = Schema.Schema.Type<typeof ServiceContextSchema>

export const ErrorEventSchema = Schema.Struct({
  context: Schema.optionalKey(
    ErrorContextSchema.annotate({
      description: 'Data about the context in which the error occurred.',
    }),
  ),
  eventTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Time when the event occurred as provided in the error report. If the report did not contain a timestamp, the time the error was received by the Error Reporting system is used.',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The stack trace that was reported or logged by the service.',
    }),
  ),
  serviceContext: Schema.optionalKey(
    ServiceContextSchema.annotate({
      description: 'The `ServiceContext` for which this error was reported.',
    }),
  ),
}).annotate({ description: 'An error event which is returned by the Error Reporting system.' })

export type ErrorEvent = Schema.Schema.Type<typeof ErrorEventSchema>

export const TrackingIssueSchema = Schema.Struct({
  url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A URL pointing to a related entry in an issue tracking system. Example: `https://github.com/user/project/issues/4`',
    }),
  ),
}).annotate({ description: 'Information related to tracking the progress on resolving the error.' })

export type TrackingIssue = Schema.Schema.Type<typeof TrackingIssueSchema>

export const ErrorGroupSchema = Schema.Struct({
  groupId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Group IDs are unique for a given project. If the same kind of error occurs in different service contexts, it will receive the same group ID.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The group resource name. Example: projects/my-project-123/groups/CNSgkpnppqKCUw',
    }),
  ),
  resolutionStatus: Schema.optionalKey(
    Schema.Literals([
      'RESOLUTION_STATUS_UNSPECIFIED',
      'OPEN',
      'ACKNOWLEDGED',
      'RESOLVED',
      'MUTED',
    ]).annotate({
      description:
        "Error group's resolution status. An unspecified resolution status will be interpreted as OPEN",
    }),
  ),
  trackingIssues: Schema.optionalKey(
    Schema.Array(TrackingIssueSchema).annotate({ description: 'Associated tracking issues.' }),
  ),
}).annotate({ description: 'Description of a group of similar error events.' })

export type ErrorGroup = Schema.Schema.Type<typeof ErrorGroupSchema>

export const TimedCountSchema = Schema.Struct({
  count: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Approximate number of occurrences in the given time period.',
    }),
  ),
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'End of the time period to which `count` refers (excluded).',
    }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Start of the time period to which `count` refers (included).',
    }),
  ),
}).annotate({
  description:
    'The number of errors in a given time period. All numbers are approximate since the error events are sampled before counting them.',
})

export type TimedCount = Schema.Schema.Type<typeof TimedCountSchema>

export const ErrorGroupStatsSchema = Schema.Struct({
  affectedServices: Schema.optionalKey(
    Schema.Array(ServiceContextSchema).annotate({
      description:
        'Service contexts with a non-zero error count for the given filter criteria. This list can be truncated if multiple services are affected. Refer to `num_affected_services` for the total count.',
    }),
  ),
  affectedUsersCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Approximate number of affected users in the given group that match the filter criteria. Users are distinguished by data in the ErrorContext of the individual error events, such as their login name or their remote IP address in case of HTTP requests. The number of affected users can be zero even if the number of errors is non-zero if no data was provided from which the affected user could be deduced. Users are counted based on data in the request context that was provided in the error report. If more users are implicitly affected, such as due to a crash of the whole service, this is not reflected here.',
    }),
  ),
  count: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Approximate total number of events in the given group that match the filter criteria.',
    }),
  ),
  firstSeenTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Approximate first occurrence that was ever seen for this group and which matches the given filter criteria, ignoring the time_range that was specified in the request.',
    }),
  ),
  group: Schema.optionalKey(
    ErrorGroupSchema.annotate({
      description: 'Group data that is independent of the filter criteria.',
    }),
  ),
  lastSeenTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Approximate last occurrence that was ever seen for this group and which matches the given filter criteria, ignoring the time_range that was specified in the request.',
    }),
  ),
  numAffectedServices: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The total number of services with a non-zero error count for the given filter criteria.',
    }),
  ),
  representative: Schema.optionalKey(
    ErrorEventSchema.annotate({
      description:
        'An arbitrary event that is chosen as representative for the whole group. The representative event is intended to be used as a quick preview for the whole group. Events in the group are usually sufficiently similar to each other such that showing an arbitrary representative provides insight into the characteristics of the group as a whole.',
    }),
  ),
  timedCounts: Schema.optionalKey(
    Schema.Array(TimedCountSchema).annotate({
      description:
        'Approximate number of occurrences over time. Timed counts returned by ListGroups are guaranteed to be: - Inside the requested time interval - Non-overlapping, and - Ordered by ascending time.',
    }),
  ),
}).annotate({
  description:
    'Data extracted for a specific group based on certain filter criteria, such as a given time period and/or service filter.',
})

export type ErrorGroupStats = Schema.Schema.Type<typeof ErrorGroupStatsSchema>

export const ListEventsResponseSchema = Schema.Struct({
  errorEvents: Schema.optionalKey(
    Schema.Array(ErrorEventSchema).annotate({
      description: 'The error events which match the given request.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If non-empty, more results are available. Pass this token, along with the same query parameters as the first request, to view the next page of results.',
    }),
  ),
  timeRangeBegin: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The timestamp specifies the start time to which the request was restricted.',
    }),
  ),
}).annotate({ description: 'Contains a set of requested error events.' })

export type ListEventsResponse = Schema.Schema.Type<typeof ListEventsResponseSchema>

export const ListGroupStatsResponseSchema = Schema.Struct({
  errorGroupStats: Schema.optionalKey(
    Schema.Array(ErrorGroupStatsSchema).annotate({
      description: 'The error group stats which match the given request.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If non-empty, more results are available. Pass this token, along with the same query parameters as the first request, to view the next page of results.',
    }),
  ),
  timeRangeBegin: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The timestamp specifies the start time to which the request was restricted. The start time is set based on the requested time range. It may be adjusted to a later time if a project has exceeded the storage quota and older data has been deleted.',
    }),
  ),
}).annotate({ description: 'Contains a set of requested error group stats.' })

export type ListGroupStatsResponse = Schema.Schema.Type<typeof ListGroupStatsResponseSchema>

export const ReportErrorEventResponseSchema = Schema.Struct({}).annotate({
  description:
    'Response for reporting an individual error event. Data may be added to this message in the future.',
})

export type ReportErrorEventResponse = Schema.Schema.Type<typeof ReportErrorEventResponseSchema>

export const ReportedErrorEventSchema = Schema.Struct({
  context: Schema.optionalKey(
    ErrorContextSchema.annotate({
      description: 'Optional. A description of the context in which the error occurred.',
    }),
  ),
  eventTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Time when the event occurred. If not provided, the time when the event was received by the Error Reporting system is used. If provided, the time must not exceed the [logs retention period](https://cloud.google.com/logging/quotas#logs_retention_periods) in the past, or be more than 24 hours in the future. If an invalid time is provided, then an error is returned.',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The error message. If no `context.reportLocation` is provided, the message must contain a header (typically consisting of the exception type name and an error message) and an exception stack trace in one of the supported programming languages and formats. Supported languages are Java, Python, JavaScript, Ruby, C#, PHP, and Go. Supported stack trace formats are: * **Java**: Must be the return value of [`Throwable.printStackTrace()`](https://docs.oracle.com/javase/7/docs/api/java/lang/Throwable.html#printStackTrace%28%29). * **Python**: Must be the return value of [`traceback.format_exc()`](https://docs.python.org/2/library/traceback.html#traceback.format_exc). * **JavaScript**: Must be the value of [`error.stack`](https://github.com/v8/v8/wiki/Stack-Trace-API) as returned by V8. * **Ruby**: Must contain frames returned by [`Exception.backtrace`](https://ruby-doc.org/core-2.2.0/Exception.html#method-i-backtrace). * **C#**: Must be the return value of [`Exception.ToString()`](https://msdn.microsoft.com/en-us/library/system.exception.tostring.aspx). * **PHP**: Must be prefixed with `"PHP (Notice|Parse error|Fatal error|Warning): "` and contain the result of [`(string)$exception`](https://php.net/manual/en/exception.tostring.php). * **Go**: Must be the return value of [`runtime.Stack()`](https://golang.org/pkg/runtime/debug/#Stack).',
    }),
  ),
  serviceContext: Schema.optionalKey(
    ServiceContextSchema.annotate({
      description: 'Required. The service context in which this error has occurred.',
    }),
  ),
}).annotate({ description: 'An error event which is reported to the Error Reporting system.' })

export type ReportedErrorEvent = Schema.Schema.Type<typeof ReportedErrorEventSchema>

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

export const getV1beta1GroupNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ groupName: Schema.String })),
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
  response: Schema.toStandardSchemaV1(ErrorGroupSchema),
})

export const putV1beta1NameHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(ErrorGroupSchema),
  response: Schema.toStandardSchemaV1(ErrorGroupSchema),
})

export const getV1beta1ProjectNameEventsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectName: Schema.String })),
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
      groupId: Schema.optionalKey(Schema.String),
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
      'serviceFilter.resourceType': Schema.optionalKey(Schema.String),
      'serviceFilter.service': Schema.optionalKey(Schema.String),
      'serviceFilter.version': Schema.optionalKey(Schema.String),
      'timeRange.period': Schema.optionalKey(
        Schema.Literals([
          'PERIOD_UNSPECIFIED',
          'PERIOD_1_HOUR',
          'PERIOD_6_HOURS',
          'PERIOD_1_DAY',
          'PERIOD_1_WEEK',
          'PERIOD_30_DAYS',
        ]),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListEventsResponseSchema),
})

export const deleteV1beta1ProjectNameEventsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectName: Schema.String })),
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
  response: Schema.toStandardSchemaV1(DeleteEventsResponseSchema),
})

export const postV1beta1ProjectNameEventsReportHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectName: Schema.String })),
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
  json: Schema.toStandardSchemaV1(ReportedErrorEventSchema),
  response: Schema.toStandardSchemaV1(ReportErrorEventResponseSchema),
})

export const getV1beta1ProjectNameGroupStatsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectName: Schema.String })),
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
      alignment: Schema.optionalKey(
        Schema.Literals([
          'ERROR_COUNT_ALIGNMENT_UNSPECIFIED',
          'ALIGNMENT_EQUAL_ROUNDED',
          'ALIGNMENT_EQUAL_AT_END',
        ]),
      ),
      alignmentTime: Schema.optionalKey(Schema.String),
      groupId: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      order: Schema.optionalKey(
        Schema.Literals([
          'GROUP_ORDER_UNSPECIFIED',
          'COUNT_DESC',
          'LAST_SEEN_DESC',
          'CREATED_DESC',
          'AFFECTED_USERS_DESC',
        ]),
      ),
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
      'serviceFilter.resourceType': Schema.optionalKey(Schema.String),
      'serviceFilter.service': Schema.optionalKey(Schema.String),
      'serviceFilter.version': Schema.optionalKey(Schema.String),
      'timeRange.period': Schema.optionalKey(
        Schema.Literals([
          'PERIOD_UNSPECIFIED',
          'PERIOD_1_HOUR',
          'PERIOD_6_HOURS',
          'PERIOD_1_DAY',
          'PERIOD_1_WEEK',
          'PERIOD_30_DAYS',
        ]),
      ),
      timedCountDuration: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListGroupStatsResponseSchema),
})
