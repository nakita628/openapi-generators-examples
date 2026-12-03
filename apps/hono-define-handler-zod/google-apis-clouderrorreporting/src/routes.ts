import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const DeleteEventsResponseSchema = z
  .object({})
  .meta({ description: 'Response message for deleting error events.' })

export type DeleteEventsResponse = z.infer<typeof DeleteEventsResponseSchema>

export const HttpRequestContextSchema = z
  .object({
    method: z
      .string()
      .meta({ description: 'The type of HTTP request, such as `GET`, `POST`, etc.' })
      .exactOptional(),
    referrer: z
      .string()
      .meta({ description: 'The referrer information that is provided with the request.' })
      .exactOptional(),
    remoteIp: z
      .string()
      .meta({
        description:
          'The IP address from which the request originated. This can be IPv4, IPv6, or a token which is derived from the IP address, depending on the data that has been provided in the error report.',
      })
      .exactOptional(),
    responseStatusCode: z
      .int32()
      .meta({ description: 'The HTTP response status code for the request.' })
      .exactOptional(),
    url: z.string().meta({ description: 'The URL of the request.' }).exactOptional(),
    userAgent: z
      .string()
      .meta({ description: 'The user agent information that is provided with the request.' })
      .exactOptional(),
  })
  .meta({
    description:
      'HTTP request data that is related to a reported error. This data should be provided by the application when reporting an error, unless the error report has been generated automatically from Google App Engine logs.',
  })

export type HttpRequestContext = z.infer<typeof HttpRequestContextSchema>

export const SourceLocationSchema = z
  .object({
    filePath: z
      .string()
      .meta({
        description:
          'The source code filename, which can include a truncated relative path, or a full path from a production machine.',
      })
      .exactOptional(),
    functionName: z
      .string()
      .meta({
        description:
          'Human-readable name of a function or method. The value can include optional context like the class or package name. For example, `my.package.MyClass.method` in case of Java.',
      })
      .exactOptional(),
    lineNumber: z
      .int32()
      .meta({ description: '1-based. 0 indicates that the line number is unknown.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Indicates a location in the source code of the service for which errors are reported. `functionName` must be provided by the application when reporting an error, unless the error report contains a `message` with a supported exception stack trace. All fields are optional for the later case.',
  })

export type SourceLocation = z.infer<typeof SourceLocationSchema>

export const SourceReferenceSchema = z
  .object({
    repository: z
      .string()
      .meta({
        description:
          'Optional. A URI string identifying the repository. Example: "https://github.com/GoogleCloudPlatform/kubernetes.git"',
      })
      .exactOptional(),
    revisionId: z
      .string()
      .meta({
        description:
          'The canonical and persistent identifier of the deployed revision. Example (git): "0035781c50ec7aa23385dc841529ce8a4b70db1b"',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A reference to a particular snapshot of the source tree used to build and deploy an application.',
  })

export type SourceReference = z.infer<typeof SourceReferenceSchema>

export const ErrorContextSchema = z
  .object({
    httpRequest: HttpRequestContextSchema.meta({
      description: 'The HTTP request which was processed when the error was triggered.',
    }).exactOptional(),
    reportLocation: SourceLocationSchema.meta({
      description:
        'The location in the source code where the decision was made to report the error, usually the place where it was logged. For a logged exception this would be the source line where the exception is logged, usually close to the place where it was caught.',
    }).exactOptional(),
    sourceReferences: z
      .array(SourceReferenceSchema)
      .meta({
        description:
          'Source code that was used to build the executable which has caused the given error message.',
      })
      .exactOptional(),
    user: z
      .string()
      .meta({
        description:
          'The user who caused or was affected by the crash. This can be a user ID, an email address, or an arbitrary token that uniquely identifies the user. When sending an error report, leave this field empty if the user was not logged in. In this case the Error Reporting system will use other data, such as remote IP address, to distinguish affected users. See `affected_users_count` in `ErrorGroupStats`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A description of the context in which an error occurred. This data should be provided by the application when reporting an error, unless the error report has been generated automatically from Google App Engine logs.',
  })

export type ErrorContext = z.infer<typeof ErrorContextSchema>

export const ServiceContextSchema = z
  .object({
    resourceType: z
      .string()
      .meta({
        description:
          'Type of the MonitoredResource. List of possible values: https://cloud.google.com/monitoring/api/resources Value is set automatically for incoming errors and must not be set when reporting errors.',
      })
      .exactOptional(),
    service: z
      .string()
      .meta({
        description:
          'An identifier of the service, such as the name of the executable, job, or Google App Engine service name. This field is expected to have a low number of values that are relatively stable over time, as opposed to `version`, which can be changed whenever new code is deployed. Contains the service name for error reports extracted from Google App Engine logs or `default` if the App Engine default service is used.',
      })
      .exactOptional(),
    version: z
      .string()
      .meta({
        description:
          'Represents the source code version that the developer provided, which could represent a version label or a Git SHA-1 hash, for example. For App Engine standard environment, the version is set to the version of the app.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Describes a running service that sends errors. Its version changes over time and multiple versions can run in parallel.',
  })

export type ServiceContext = z.infer<typeof ServiceContextSchema>

export const ErrorEventSchema = z
  .object({
    context: ErrorContextSchema.meta({
      description: 'Data about the context in which the error occurred.',
    }).exactOptional(),
    eventTime: z
      .string()
      .meta({
        description:
          'Time when the event occurred as provided in the error report. If the report did not contain a timestamp, the time the error was received by the Error Reporting system is used.',
      })
      .exactOptional(),
    message: z
      .string()
      .meta({ description: 'The stack trace that was reported or logged by the service.' })
      .exactOptional(),
    serviceContext: ServiceContextSchema.meta({
      description: 'The `ServiceContext` for which this error was reported.',
    }).exactOptional(),
  })
  .meta({ description: 'An error event which is returned by the Error Reporting system.' })

export type ErrorEvent = z.infer<typeof ErrorEventSchema>

export const TrackingIssueSchema = z
  .object({
    url: z
      .string()
      .meta({
        description:
          'A URL pointing to a related entry in an issue tracking system. Example: `https://github.com/user/project/issues/4`',
      })
      .exactOptional(),
  })
  .meta({ description: 'Information related to tracking the progress on resolving the error.' })

export type TrackingIssue = z.infer<typeof TrackingIssueSchema>

export const ErrorGroupSchema = z
  .object({
    groupId: z
      .string()
      .meta({
        description:
          'Group IDs are unique for a given project. If the same kind of error occurs in different service contexts, it will receive the same group ID.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The group resource name. Example: projects/my-project-123/groups/CNSgkpnppqKCUw',
      })
      .exactOptional(),
    resolutionStatus: z
      .enum(['RESOLUTION_STATUS_UNSPECIFIED', 'OPEN', 'ACKNOWLEDGED', 'RESOLVED', 'MUTED'])
      .meta({
        description:
          "Error group's resolution status. An unspecified resolution status will be interpreted as OPEN",
      })
      .exactOptional(),
    trackingIssues: z
      .array(TrackingIssueSchema)
      .meta({ description: 'Associated tracking issues.' })
      .exactOptional(),
  })
  .meta({ description: 'Description of a group of similar error events.' })

export type ErrorGroup = z.infer<typeof ErrorGroupSchema>

export const TimedCountSchema = z
  .object({
    count: z
      .string()
      .meta({ description: 'Approximate number of occurrences in the given time period.' })
      .exactOptional(),
    endTime: z
      .string()
      .meta({ description: 'End of the time period to which `count` refers (excluded).' })
      .exactOptional(),
    startTime: z
      .string()
      .meta({ description: 'Start of the time period to which `count` refers (included).' })
      .exactOptional(),
  })
  .meta({
    description:
      'The number of errors in a given time period. All numbers are approximate since the error events are sampled before counting them.',
  })

export type TimedCount = z.infer<typeof TimedCountSchema>

export const ErrorGroupStatsSchema = z
  .object({
    affectedServices: z
      .array(ServiceContextSchema)
      .meta({
        description:
          'Service contexts with a non-zero error count for the given filter criteria. This list can be truncated if multiple services are affected. Refer to `num_affected_services` for the total count.',
      })
      .exactOptional(),
    affectedUsersCount: z
      .string()
      .meta({
        description:
          'Approximate number of affected users in the given group that match the filter criteria. Users are distinguished by data in the ErrorContext of the individual error events, such as their login name or their remote IP address in case of HTTP requests. The number of affected users can be zero even if the number of errors is non-zero if no data was provided from which the affected user could be deduced. Users are counted based on data in the request context that was provided in the error report. If more users are implicitly affected, such as due to a crash of the whole service, this is not reflected here.',
      })
      .exactOptional(),
    count: z
      .string()
      .meta({
        description:
          'Approximate total number of events in the given group that match the filter criteria.',
      })
      .exactOptional(),
    firstSeenTime: z
      .string()
      .meta({
        description:
          'Approximate first occurrence that was ever seen for this group and which matches the given filter criteria, ignoring the time_range that was specified in the request.',
      })
      .exactOptional(),
    group: ErrorGroupSchema.meta({
      description: 'Group data that is independent of the filter criteria.',
    }).exactOptional(),
    lastSeenTime: z
      .string()
      .meta({
        description:
          'Approximate last occurrence that was ever seen for this group and which matches the given filter criteria, ignoring the time_range that was specified in the request.',
      })
      .exactOptional(),
    numAffectedServices: z
      .int32()
      .meta({
        description:
          'The total number of services with a non-zero error count for the given filter criteria.',
      })
      .exactOptional(),
    representative: ErrorEventSchema.meta({
      description:
        'An arbitrary event that is chosen as representative for the whole group. The representative event is intended to be used as a quick preview for the whole group. Events in the group are usually sufficiently similar to each other such that showing an arbitrary representative provides insight into the characteristics of the group as a whole.',
    }).exactOptional(),
    timedCounts: z
      .array(TimedCountSchema)
      .meta({
        description:
          'Approximate number of occurrences over time. Timed counts returned by ListGroups are guaranteed to be: - Inside the requested time interval - Non-overlapping, and - Ordered by ascending time.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Data extracted for a specific group based on certain filter criteria, such as a given time period and/or service filter.',
  })

export type ErrorGroupStats = z.infer<typeof ErrorGroupStatsSchema>

export const ListEventsResponseSchema = z
  .object({
    errorEvents: z
      .array(ErrorEventSchema)
      .meta({ description: 'The error events which match the given request.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'If non-empty, more results are available. Pass this token, along with the same query parameters as the first request, to view the next page of results.',
      })
      .exactOptional(),
    timeRangeBegin: z
      .string()
      .meta({
        description: 'The timestamp specifies the start time to which the request was restricted.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Contains a set of requested error events.' })

export type ListEventsResponse = z.infer<typeof ListEventsResponseSchema>

export const ListGroupStatsResponseSchema = z
  .object({
    errorGroupStats: z
      .array(ErrorGroupStatsSchema)
      .meta({ description: 'The error group stats which match the given request.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'If non-empty, more results are available. Pass this token, along with the same query parameters as the first request, to view the next page of results.',
      })
      .exactOptional(),
    timeRangeBegin: z
      .string()
      .meta({
        description:
          'The timestamp specifies the start time to which the request was restricted. The start time is set based on the requested time range. It may be adjusted to a later time if a project has exceeded the storage quota and older data has been deleted.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Contains a set of requested error group stats.' })

export type ListGroupStatsResponse = z.infer<typeof ListGroupStatsResponseSchema>

export const ReportErrorEventResponseSchema = z
  .object({})
  .meta({
    description:
      'Response for reporting an individual error event. Data may be added to this message in the future.',
  })

export type ReportErrorEventResponse = z.infer<typeof ReportErrorEventResponseSchema>

export const ReportedErrorEventSchema = z
  .object({
    context: ErrorContextSchema.meta({
      description: 'Optional. A description of the context in which the error occurred.',
    }).exactOptional(),
    eventTime: z
      .string()
      .meta({
        description:
          'Optional. Time when the event occurred. If not provided, the time when the event was received by the Error Reporting system is used. If provided, the time must not exceed the [logs retention period](https://cloud.google.com/logging/quotas#logs_retention_periods) in the past, or be more than 24 hours in the future. If an invalid time is provided, then an error is returned.',
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'Required. The error message. If no `context.reportLocation` is provided, the message must contain a header (typically consisting of the exception type name and an error message) and an exception stack trace in one of the supported programming languages and formats. Supported languages are Java, Python, JavaScript, Ruby, C#, PHP, and Go. Supported stack trace formats are: * **Java**: Must be the return value of [`Throwable.printStackTrace()`](https://docs.oracle.com/javase/7/docs/api/java/lang/Throwable.html#printStackTrace%28%29). * **Python**: Must be the return value of [`traceback.format_exc()`](https://docs.python.org/2/library/traceback.html#traceback.format_exc). * **JavaScript**: Must be the value of [`error.stack`](https://github.com/v8/v8/wiki/Stack-Trace-API) as returned by V8. * **Ruby**: Must contain frames returned by [`Exception.backtrace`](https://ruby-doc.org/core-2.2.0/Exception.html#method-i-backtrace). * **C#**: Must be the return value of [`Exception.ToString()`](https://msdn.microsoft.com/en-us/library/system.exception.tostring.aspx). * **PHP**: Must be prefixed with `"PHP (Notice|Parse error|Fatal error|Warning): "` and contain the result of [`(string)$exception`](https://php.net/manual/en/exception.tostring.php). * **Go**: Must be the return value of [`runtime.Stack()`](https://golang.org/pkg/runtime/debug/#Stack).',
      })
      .exactOptional(),
    serviceContext: ServiceContextSchema.meta({
      description: 'Required. The service context in which this error has occurred.',
    }).exactOptional(),
  })
  .meta({ description: 'An error event which is reported to the Error Reporting system.' })

export type ReportedErrorEvent = z.infer<typeof ReportedErrorEventSchema>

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

export const getV1beta1GroupNameHandler = defineHandler({
  param: z.object({ groupName: z.string() }),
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
  response: ErrorGroupSchema,
})

export const putV1beta1NameHandler = defineHandler({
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
  json: ErrorGroupSchema,
  response: ErrorGroupSchema,
})

export const getV1beta1ProjectNameEventsHandler = defineHandler({
  param: z.object({ projectName: z.string() }),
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
    groupId: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    'serviceFilter.resourceType': z.string().exactOptional(),
    'serviceFilter.service': z.string().exactOptional(),
    'serviceFilter.version': z.string().exactOptional(),
    'timeRange.period': z
      .enum([
        'PERIOD_UNSPECIFIED',
        'PERIOD_1_HOUR',
        'PERIOD_6_HOURS',
        'PERIOD_1_DAY',
        'PERIOD_1_WEEK',
        'PERIOD_30_DAYS',
      ])
      .exactOptional(),
  }),
  response: ListEventsResponseSchema,
})

export const deleteV1beta1ProjectNameEventsHandler = defineHandler({
  param: z.object({ projectName: z.string() }),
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
  response: DeleteEventsResponseSchema,
})

export const postV1beta1ProjectNameEventsReportHandler = defineHandler({
  param: z.object({ projectName: z.string() }),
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
  json: ReportedErrorEventSchema,
  response: ReportErrorEventResponseSchema,
})

export const getV1beta1ProjectNameGroupStatsHandler = defineHandler({
  param: z.object({ projectName: z.string() }),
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
    alignment: z
      .enum([
        'ERROR_COUNT_ALIGNMENT_UNSPECIFIED',
        'ALIGNMENT_EQUAL_ROUNDED',
        'ALIGNMENT_EQUAL_AT_END',
      ])
      .exactOptional(),
    alignmentTime: z.string().exactOptional(),
    groupId: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    order: z
      .enum([
        'GROUP_ORDER_UNSPECIFIED',
        'COUNT_DESC',
        'LAST_SEEN_DESC',
        'CREATED_DESC',
        'AFFECTED_USERS_DESC',
      ])
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    'serviceFilter.resourceType': z.string().exactOptional(),
    'serviceFilter.service': z.string().exactOptional(),
    'serviceFilter.version': z.string().exactOptional(),
    'timeRange.period': z
      .enum([
        'PERIOD_UNSPECIFIED',
        'PERIOD_1_HOUR',
        'PERIOD_6_HOURS',
        'PERIOD_1_DAY',
        'PERIOD_1_WEEK',
        'PERIOD_30_DAYS',
      ])
      .exactOptional(),
    timedCountDuration: z.string().exactOptional(),
  }),
  response: ListGroupStatsResponseSchema,
})
