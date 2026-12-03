import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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

export const EventPublisherSchema = Type.Literal('AnomalyDetection', { ref: 'EventPublisher' })

export type EventPublisher = Static<typeof EventPublisherSchema>

export const EventPublishersSchema = Type.Array(EventPublisherSchema, {
  ref: 'EventPublishers',
  minItems: 1,
  maxItems: 1,
})

export type EventPublishers = Static<typeof EventPublishersSchema>

export const ChannelIdSchema = Type.String({
  ref: 'ChannelId',
  pattern: '[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}',
})

export type ChannelId = Static<typeof ChannelIdSchema>

export const ChannelUriSchema = Type.String({
  ref: 'ChannelUri',
  description:
    'Channel URI uniquely identifies a Notification Channel. TopicArn is the uri for an SNS channel, emailId is uri for an email channel etc. Currently we only support SNS channels and thus required to be an ARN',
})

export type ChannelUri = Static<typeof ChannelUriSchema>

export const ChannelSchema = Type.Object(
  {
    eventPublishers: Type.Intersect([
      EventPublishersSchema,
      Type.Any({
        description:
          'List of publishers for different type of events that may be detected in an application from the profile. Anomaly detection is the only event publisher in Profiler.',
      }),
    ]),
    id: Type.Optional(
      Type.Intersect([
        ChannelIdSchema,
        Type.Any({
          description:
            'Unique identifier for each <code>Channel</code> in the notification configuration of a Profiling Group. A random UUID for channelId is used when adding a channel to the notification configuration if not specified in the request.',
        }),
      ]),
    ),
    uri: Type.Intersect([
      ChannelUriSchema,
      Type.Any({
        description:
          'Unique arn of the resource to be used for notifications. We support a valid SNS topic arn as a channel uri.',
      }),
    ]),
  },
  {
    ref: 'Channel',
    description:
      'Notification medium for users to get alerted for events that occur in application profile. We support SNS topic as a notification channel.',
  },
)

export type Channel = Static<typeof ChannelSchema>

export const ChannelsSchema = Type.Array(ChannelSchema, {
  ref: 'Channels',
  minItems: 1,
  maxItems: 2,
})

export type Channels = Static<typeof ChannelsSchema>

export const NotificationConfigurationSchema = Type.Object(
  {
    channels: Type.Optional(
      Type.Intersect([
        ChannelsSchema,
        Type.Any({
          description:
            'List of up to two channels to be used for sending notifications for events detected from the application profile.',
        }),
      ]),
    ),
  },
  {
    ref: 'NotificationConfiguration',
    description:
      'The configuration for notifications stored for each profiling group. This includes up to to two channels and a list of event publishers associated with each channel.',
  },
)

export type NotificationConfiguration = Static<typeof NotificationConfigurationSchema>

export const AddNotificationChannelsResponseSchema = Type.Object(
  {
    notificationConfiguration: Type.Optional(
      Type.Intersect([
        NotificationConfigurationSchema,
        Type.Any({ description: 'The new notification configuration for this profiling group.' }),
      ]),
    ),
  },
  {
    ref: 'AddNotificationChannelsResponse',
    description: 'The structure representing the AddNotificationChannelsResponse.',
  },
)

export type AddNotificationChannelsResponse = Static<typeof AddNotificationChannelsResponseSchema>

export const ServiceQuotaExceededExceptionSchema = Type.Any({
  ref: 'ServiceQuotaExceededException',
})

export type ServiceQuotaExceededException = Static<typeof ServiceQuotaExceededExceptionSchema>

export const InternalServerExceptionSchema = Type.Any({ ref: 'InternalServerException' })

export type InternalServerException = Static<typeof InternalServerExceptionSchema>

export const ConflictExceptionSchema = Type.Any({ ref: 'ConflictException' })

export type ConflictException = Static<typeof ConflictExceptionSchema>

export const ValidationExceptionSchema = Type.Any({ ref: 'ValidationException' })

export type ValidationException = Static<typeof ValidationExceptionSchema>

export const ThrottlingExceptionSchema = Type.Any({ ref: 'ThrottlingException' })

export type ThrottlingException = Static<typeof ThrottlingExceptionSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const TimestampSchema = Type.String({ ref: 'Timestamp', format: 'date-time' })

export type Timestamp = Static<typeof TimestampSchema>

export const TimestampStructureSchema = Type.Object(
  {
    value: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          ' A <code>Timestamp</code>. This is specified using the ISO 8601 format. For example, 2020-06-01T13:15:02.001Z represents 1 millisecond past June 1, 2020 1:15:02 PM UTC. ',
      }),
    ]),
  },
  {
    ref: 'TimestampStructure',
    description:
      ' A data type that contains a <code>Timestamp</code> object. This is specified using the ISO 8601 format. For example, 2020-06-01T13:15:02.001Z represents 1 millisecond past June 1, 2020 1:15:02 PM UTC. ',
  },
)

export type TimestampStructure = Static<typeof TimestampStructureSchema>

export const ListOfTimestampsSchema = Type.Array(TimestampStructureSchema, {
  ref: 'ListOfTimestamps',
})

export type ListOfTimestamps = Static<typeof ListOfTimestampsSchema>

export const StringSchema = Type.String({ ref: 'String' })

export type String = Static<typeof StringSchema>

export const ThreadStatesSchema = Type.Array(StringSchema, { ref: 'ThreadStates' })

export type ThreadStates = Static<typeof ThreadStatesSchema>

export const MetricTypeSchema = Type.Literal('AggregatedRelativeTotalTime', { ref: 'MetricType' })

export type MetricType = Static<typeof MetricTypeSchema>

export const FrameMetricSchema = Type.Object(
  {
    frameName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          ' Name of the method common across the multiple occurrences of a frame in an application profile.',
      }),
    ]),
    threadStates: Type.Intersect([
      ThreadStatesSchema,
      Type.Any({
        description:
          'List of application runtime thread states used to get the counts for a frame a derive a metric value.',
      }),
    ]),
    type: Type.Intersect([
      MetricTypeSchema,
      Type.Any({
        description:
          ' A type of aggregation that specifies how a metric for a frame is analyzed. The supported value <code>AggregatedRelativeTotalTime</code> is an aggregation of the metric value for one frame that is calculated across the occurrences of all frames in a profile. ',
      }),
    ]),
  },
  {
    ref: 'FrameMetric',
    description:
      ' The frame name, metric type, and thread states. These are used to derive the value of the metric for the frame.',
  },
)

export type FrameMetric = Static<typeof FrameMetricSchema>

export const FrameMetricValueSchema = Type.Number({ ref: 'FrameMetricValue' })

export type FrameMetricValue = Static<typeof FrameMetricValueSchema>

export const FrameMetricValuesSchema = Type.Array(FrameMetricValueSchema, {
  ref: 'FrameMetricValues',
})

export type FrameMetricValues = Static<typeof FrameMetricValuesSchema>

export const FrameMetricDatumSchema = Type.Object(
  {
    frameMetric: FrameMetricSchema,
    values: Type.Intersect([
      FrameMetricValuesSchema,
      Type.Any({ description: ' A list of values that are associated with a frame metric. ' }),
    ]),
  },
  { ref: 'FrameMetricDatum', description: ' Information about a frame metric and its values. ' },
)

export type FrameMetricDatum = Static<typeof FrameMetricDatumSchema>

export const FrameMetricDataSchema = Type.Array(FrameMetricDatumSchema, { ref: 'FrameMetricData' })

export type FrameMetricData = Static<typeof FrameMetricDataSchema>

export const AggregationPeriodSchema = Type.Union(
  [Type.Literal('PT5M'), Type.Literal('PT1H'), Type.Literal('P1D')],
  { ref: 'AggregationPeriod' },
)

export type AggregationPeriod = Static<typeof AggregationPeriodSchema>

export const UnprocessedEndTimeMapSchema = Type.Record(Type.String(), ListOfTimestampsSchema, {
  ref: 'UnprocessedEndTimeMap',
})

export type UnprocessedEndTimeMap = Static<typeof UnprocessedEndTimeMapSchema>

export const BatchGetFrameMetricDataResponseSchema = Type.Object(
  {
    endTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          ' The end time of the time period for the returned time series values. This is specified using the ISO 8601 format. For example, 2020-06-01T13:15:02.001Z represents 1 millisecond past June 1, 2020 1:15:02 PM UTC. ',
      }),
    ]),
    endTimes: Type.Intersect([
      ListOfTimestampsSchema,
      Type.Any({
        description:
          ' List of instances, or time steps, in the time series. For example, if the <code>period</code> is one day (<code>PT24H)</code>), and the <code>resolution</code> is five minutes (<code>PT5M</code>), then there are 288 <code>endTimes</code> in the list that are each five minutes appart. ',
      }),
    ]),
    frameMetricData: Type.Intersect([
      FrameMetricDataSchema,
      Type.Any({
        description:
          'Details of the metrics to request a time series of values. The metric includes the name of the frame, the aggregation type to calculate the metric value for the frame, and the thread states to use to get the count for the metric value of the frame.',
      }),
    ]),
    resolution: Type.Intersect([
      AggregationPeriodSchema,
      Type.Any({
        description:
          '<p>Resolution or granularity of the profile data used to generate the time series. This is the value used to jump through time steps in a time series. There are 3 valid values. </p> <ul> <li> <p> <code>P1D</code> — 1 day </p> </li> <li> <p> <code>PT1H</code> — 1 hour </p> </li> <li> <p> <code>PT5M</code> — 5 minutes </p> </li> </ul>',
      }),
    ]),
    startTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          ' The start time of the time period for the returned time series values. This is specified using the ISO 8601 format. For example, 2020-06-01T13:15:02.001Z represents 1 millisecond past June 1, 2020 1:15:02 PM UTC. ',
      }),
    ]),
    unprocessedEndTimes: Type.Intersect([
      UnprocessedEndTimeMapSchema,
      Type.Any({
        description:
          'List of instances which remained unprocessed. This will create a missing time step in the list of end times.',
      }),
    ]),
  },
  {
    ref: 'BatchGetFrameMetricDataResponse',
    description: 'The structure representing the BatchGetFrameMetricDataResponse.',
  },
)

export type BatchGetFrameMetricDataResponse = Static<typeof BatchGetFrameMetricDataResponseSchema>

export const AgentParametersSchema = Type.Record(Type.String(), StringSchema, {
  ref: 'AgentParameters',
})

export type AgentParameters = Static<typeof AgentParametersSchema>

export const IntegerSchema = Type.Integer({ ref: 'Integer' })

export type Integer = Static<typeof IntegerSchema>

export const BooleanSchema = Type.Boolean({ ref: 'Boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const AgentConfigurationSchema = Type.Object(
  {
    agentParameters: Type.Optional(
      Type.Intersect([
        AgentParametersSchema,
        Type.Any({
          description:
            '<p> Parameters used by the profiler. The valid parameters are: </p> <ul> <li> <p> <code>MaxStackDepth</code> - The maximum depth of the stacks in the code that is represented in the profile. For example, if CodeGuru Profiler finds a method <code>A</code>, which calls method <code>B</code>, which calls method <code>C</code>, which calls method <code>D</code>, then the depth is 4. If the <code>maxDepth</code> is set to 2, then the profiler evaluates <code>A</code> and <code>B</code>. </p> </li> <li> <p> <code>MemoryUsageLimitPercent</code> - The percentage of memory that is used by the profiler.</p> </li> <li> <p> <code>MinimumTimeForReportingInMilliseconds</code> - The minimum time in milliseconds between sending reports. </p> </li> <li> <p> <code>ReportingIntervalInMilliseconds</code> - The reporting interval in milliseconds used to report profiles. </p> </li> <li> <p> <code>SamplingIntervalInMilliseconds</code> - The sampling interval in milliseconds that is used to profile samples. </p> </li> </ul>',
        }),
      ]),
    ),
    periodInSeconds: Type.Intersect([
      IntegerSchema,
      Type.Any({
        description:
          ' How long a profiling agent should send profiling data using <a href="https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_ConfigureAgent.html"> <code>ConfigureAgent</code> </a>. For example, if this is set to 300, the profiling agent calls <a href="https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_ConfigureAgent.html"> <code>ConfigureAgent</code> </a> every 5 minutes to submit the profiled data collected during that period. ',
      }),
    ]),
    shouldProfile: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          ' A <code>Boolean</code> that specifies whether the profiling agent collects profiling data or not. Set to <code>true</code> to enable profiling. ',
      }),
    ]),
  },
  {
    ref: 'AgentConfiguration',
    description:
      ' The response of <a href="https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_ConfigureAgent.html"> <code>ConfigureAgent</code> </a> that specifies if an agent profiles or not and for how long to return profiling data. ',
  },
)

export type AgentConfiguration = Static<typeof AgentConfigurationSchema>

export const ConfigureAgentResponseSchema = Type.Object(
  {
    configuration: Type.Intersect([
      AgentConfigurationSchema,
      Type.Any({
        description:
          ' An <a href="https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_AgentConfiguration.html"> <code>AgentConfiguration</code> </a> object that specifies if an agent profiles or not and for how long to return profiling data. ',
      }),
    ]),
  },
  {
    ref: 'ConfigureAgentResponse',
    description: 'The structure representing the configureAgentResponse.',
  },
)

export type ConfigureAgentResponse = Static<typeof ConfigureAgentResponseSchema>

export const AgentOrchestrationConfigSchema = Type.Object(
  {
    profilingEnabled: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          ' A <code>Boolean</code> that specifies whether the profiling agent collects profiling data or not. Set to <code>true</code> to enable profiling. ',
      }),
    ]),
  },
  {
    ref: 'AgentOrchestrationConfig',
    description:
      ' Specifies whether profiling is enabled or disabled for a profiling group. It is used by <a href="https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_ConfigureAgent.html"> <code>ConfigureAgent</code> </a> to enable or disable profiling for a profiling group. ',
  },
)

export type AgentOrchestrationConfig = Static<typeof AgentOrchestrationConfigSchema>

export const ProfilingGroupArnSchema = Type.String({ ref: 'ProfilingGroupArn' })

export type ProfilingGroupArn = Static<typeof ProfilingGroupArnSchema>

export const ComputePlatformSchema = Type.Union(
  [Type.Literal('Default'), Type.Literal('AWSLambda')],
  { ref: 'ComputePlatform' },
)

export type ComputePlatform = Static<typeof ComputePlatformSchema>

export const ProfilingGroupNameSchema = Type.String({
  ref: 'ProfilingGroupName',
  pattern: '^[\\w-]+$',
  minLength: 1,
  maxLength: 255,
})

export type ProfilingGroupName = Static<typeof ProfilingGroupNameSchema>

export const AggregatedProfileTimeSchema = Type.Object(
  {
    period: Type.Optional(
      Type.Intersect([
        AggregationPeriodSchema,
        Type.Any({
          description:
            '<p> The aggregation period. This indicates the period during which an aggregation profile collects posted agent profiles for a profiling group. Use one of three valid durations that are specified using the ISO 8601 format. </p> <ul> <li> <p> <code>P1D</code> — 1 day </p> </li> <li> <p> <code>PT1H</code> — 1 hour </p> </li> <li> <p> <code>PT5M</code> — 5 minutes </p> </li> </ul>',
        }),
      ]),
    ),
    start: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            '<p> The time that aggregation of posted agent profiles for a profiling group starts. The aggregation profile contains profiles posted by the agent starting at this time for an aggregation period specified by the <code>period</code> property of the <code>AggregatedProfileTime</code> object. </p> <p> Specify <code>start</code> using the ISO 8601 format. For example, 2020-06-01T13:15:02.001Z represents 1 millisecond past June 1, 2020 1:15:02 PM UTC. </p>',
        }),
      ]),
    ),
  },
  {
    ref: 'AggregatedProfileTime',
    description:
      ' Specifies the aggregation period and aggregation start time for an aggregated profile. An aggregated profile is used to collect posted agent profiles during an aggregation period. There are three possible aggregation periods (1 day, 1 hour, or 5 minutes). ',
  },
)

export type AggregatedProfileTime = Static<typeof AggregatedProfileTimeSchema>

export const ProfilingStatusSchema = Type.Object(
  {
    latestAgentOrchestratedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date and time when the profiling agent most recently pinged back. Specify using the ISO 8601 format. For example, 2020-06-01T13:15:02.001Z represents 1 millisecond past June 1, 2020 1:15:02 PM UTC.',
        }),
      ]),
    ),
    latestAgentProfileReportedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date and time when the most recent profile was received. Specify using the ISO 8601 format. For example, 2020-06-01T13:15:02.001Z represents 1 millisecond past June 1, 2020 1:15:02 PM UTC.',
        }),
      ]),
    ),
    latestAggregatedProfile: Type.Optional(
      Type.Intersect([
        AggregatedProfileTimeSchema,
        Type.Any({
          description:
            ' An <a href="https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_AggregatedProfileTime.html"> <code>AggregatedProfileTime</code> </a> object that contains the aggregation period and start time for an aggregated profile. ',
        }),
      ]),
    ),
  },
  {
    ref: 'ProfilingStatus',
    description:
      ' Profiling status includes information about the last time a profile agent pinged back, the last time a profile was received, and the aggregation period and start time for the most recent aggregated profile. ',
  },
)

export type ProfilingStatus = Static<typeof ProfilingStatusSchema>

export const TagsMapSchema = Type.Record(Type.String(), StringSchema, { ref: 'TagsMap' })

export type TagsMap = Static<typeof TagsMapSchema>

export const ProfilingGroupDescriptionSchema = Type.Object(
  {
    agentOrchestrationConfig: Type.Optional(
      Type.Intersect([
        AgentOrchestrationConfigSchema,
        Type.Any({
          description:
            ' An <a href="https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_AgentOrchestrationConfig.html"> <code>AgentOrchestrationConfig</code> </a> object that indicates if the profiling group is enabled for profiled or not. ',
        }),
      ]),
    ),
    arn: Type.Optional(
      Type.Intersect([
        ProfilingGroupArnSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) identifying the profiling group resource.',
        }),
      ]),
    ),
    computePlatform: Type.Optional(
      Type.Intersect([
        ComputePlatformSchema,
        Type.Any({
          description:
            ' The compute platform of the profiling group. If it is set to <code>AWSLambda</code>, then the profiled application runs on AWS Lambda. If it is set to <code>Default</code>, then the profiled application runs on a compute platform that is not AWS Lambda, such an Amazon EC2 instance, an on-premises server, or a different platform. The default is <code>Default</code>. ',
        }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The time when the profiling group was created. Specify using the ISO 8601 format. For example, 2020-06-01T13:15:02.001Z represents 1 millisecond past June 1, 2020 1:15:02 PM UTC. ',
        }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([
        ProfilingGroupNameSchema,
        Type.Any({ description: 'The name of the profiling group.' }),
      ]),
    ),
    profilingStatus: Type.Optional(
      Type.Intersect([
        ProfilingStatusSchema,
        Type.Any({
          description:
            ' A <a href="https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_ProfilingStatus.html"> <code>ProfilingStatus</code> </a> object that includes information about the last time a profile agent pinged back, the last time a profile was received, and the aggregation period and start time for the most recent aggregated profile. ',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagsMapSchema,
        Type.Any({ description: ' A list of the tags that belong to this profiling group. ' }),
      ]),
    ),
    updatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            ' The date and time when the profiling group was last updated. Specify using the ISO 8601 format. For example, 2020-06-01T13:15:02.001Z represents 1 millisecond past June 1, 2020 1:15:02 PM UTC. ',
        }),
      ]),
    ),
  },
  {
    ref: 'ProfilingGroupDescription',
    description: ' Contains information about a profiling group. ',
  },
)

export type ProfilingGroupDescription = Static<typeof ProfilingGroupDescriptionSchema>

export const CreateProfilingGroupResponseSchema = Type.Object(
  {
    profilingGroup: Type.Intersect([
      ProfilingGroupDescriptionSchema,
      Type.Any({
        description:
          ' The returned <a href="https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_ProfilingGroupDescription.html"> <code>ProfilingGroupDescription</code> </a> object that contains information about the created profiling group. ',
      }),
    ]),
  },
  {
    ref: 'CreateProfilingGroupResponse',
    description: 'The structure representing the createProfilingGroupResponse.',
  },
)

export type CreateProfilingGroupResponse = Static<typeof CreateProfilingGroupResponseSchema>

export const DeleteProfilingGroupResponseSchema = Type.Object(
  {},
  {
    ref: 'DeleteProfilingGroupResponse',
    description: 'The structure representing the deleteProfilingGroupResponse.',
  },
)

export type DeleteProfilingGroupResponse = Static<typeof DeleteProfilingGroupResponseSchema>

export const DescribeProfilingGroupResponseSchema = Type.Object(
  {
    profilingGroup: Type.Intersect([
      ProfilingGroupDescriptionSchema,
      Type.Any({
        description:
          ' The returned <a href="https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_ProfilingGroupDescription.html"> <code>ProfilingGroupDescription</code> </a> object that contains information about the requested profiling group. ',
      }),
    ]),
  },
  {
    ref: 'DescribeProfilingGroupResponse',
    description: 'The structure representing the describeProfilingGroupResponse.',
  },
)

export type DescribeProfilingGroupResponse = Static<typeof DescribeProfilingGroupResponseSchema>

export const PaginationTokenSchema = Type.String({
  ref: 'PaginationToken',
  pattern: '^[\\w-]+$',
  minLength: 1,
  maxLength: 64,
})

export type PaginationToken = Static<typeof PaginationTokenSchema>

export const FindingsReportIdSchema = Type.String({
  ref: 'FindingsReportId',
  pattern: '[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}',
})

export type FindingsReportId = Static<typeof FindingsReportIdSchema>

export const FindingsReportSummarySchema = Type.Object(
  {
    id: Type.Optional(
      Type.Intersect([
        FindingsReportIdSchema,
        Type.Any({
          description: 'The universally unique identifier (UUID) of the recommendation report.',
        }),
      ]),
    ),
    profileEndTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            ' The end time of the period during which the metric is flagged as anomalous. This is specified using the ISO 8601 format. For example, 2020-06-01T13:15:02.001Z represents 1 millisecond past June 1, 2020 1:15:02 PM UTC. ',
        }),
      ]),
    ),
    profileStartTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The start time of the profile the analysis data is about. This is specified using the ISO 8601 format. For example, 2020-06-01T13:15:02.001Z represents 1 millisecond past June 1, 2020 1:15:02 PM UTC.',
        }),
      ]),
    ),
    profilingGroupName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The name of the profiling group that is associated with the analysis data.',
        }),
      ]),
    ),
    totalNumberOfFindings: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The total number of different recommendations that were found by the analysis.',
        }),
      ]),
    ),
  },
  {
    ref: 'FindingsReportSummary',
    description:
      ' Information about potential recommendations that might be created from the analysis of profiling data. ',
  },
)

export type FindingsReportSummary = Static<typeof FindingsReportSummarySchema>

export const FindingsReportSummariesSchema = Type.Array(FindingsReportSummarySchema, {
  ref: 'FindingsReportSummaries',
})

export type FindingsReportSummaries = Static<typeof FindingsReportSummariesSchema>

export const GetFindingsReportAccountSummaryResponseSchema = Type.Object(
  {
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> value to include in a future <code>GetFindingsReportAccountSummary</code> request. When the results of a <code>GetFindingsReportAccountSummary</code> request exceed <code>maxResults</code>, this value can be used to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
        }),
      ]),
    ),
    reportSummaries: Type.Intersect([
      FindingsReportSummariesSchema,
      Type.Any({
        description:
          'The return list of <a href="https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_FindingsReportSummary.html"> <code>FindingsReportSummary</code> </a> objects taht contain summaries of analysis results for all profiling groups in your AWS account.',
      }),
    ]),
  },
  {
    ref: 'GetFindingsReportAccountSummaryResponse',
    description: 'The structure representing the GetFindingsReportAccountSummaryResponse.',
  },
)

export type GetFindingsReportAccountSummaryResponse = Static<
  typeof GetFindingsReportAccountSummaryResponseSchema
>

export const GetNotificationConfigurationResponseSchema = Type.Object(
  {
    notificationConfiguration: Type.Intersect([
      NotificationConfigurationSchema,
      Type.Any({ description: 'The current notification configuration for this profiling group.' }),
    ]),
  },
  {
    ref: 'GetNotificationConfigurationResponse',
    description: 'The structure representing the GetNotificationConfigurationResponse.',
  },
)

export type GetNotificationConfigurationResponse = Static<
  typeof GetNotificationConfigurationResponseSchema
>

export const RevisionIdSchema = Type.String({
  ref: 'RevisionId',
  pattern: '[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}',
})

export type RevisionId = Static<typeof RevisionIdSchema>

export const GetPolicyResponseSchema = Type.Object(
  {
    policy: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The JSON-formatted resource-based policy attached to the <code>ProfilingGroup</code>.',
      }),
    ]),
    revisionId: Type.Intersect([
      RevisionIdSchema,
      Type.Any({
        description: 'A unique identifier for the current revision of the returned policy.',
      }),
    ]),
  },
  {
    ref: 'GetPolicyResponse',
    description: 'The structure representing the <code>getPolicyResponse</code>.',
  },
)

export type GetPolicyResponse = Static<typeof GetPolicyResponseSchema>

export const AggregatedProfileSchema = Type.String({ ref: 'AggregatedProfile' })

export type AggregatedProfile = Static<typeof AggregatedProfileSchema>

export const GetProfileResponseSchema = Type.Object(
  {
    profile: Type.Intersect([
      AggregatedProfileSchema,
      Type.Any({ description: 'Information about the profile.' }),
    ]),
  },
  { ref: 'GetProfileResponse', description: 'The structure representing the getProfileResponse.' },
)

export type GetProfileResponse = Static<typeof GetProfileResponseSchema>

export const FeedbackTypeSchema = Type.Union([Type.Literal('Positive'), Type.Literal('Negative')], {
  ref: 'FeedbackType',
})

export type FeedbackType = Static<typeof FeedbackTypeSchema>

export const UserFeedbackSchema = Type.Object(
  {
    type: Type.Intersect([
      FeedbackTypeSchema,
      Type.Any({
        description:
          'Optional <code>Positive</code> or <code>Negative</code> feedback submitted by the user about whether the recommendation is useful or not.',
      }),
    ]),
  },
  {
    ref: 'UserFeedback',
    description:
      'Feedback that can be submitted for each instance of an anomaly by the user. Feedback is be used for improvements in generating recommendations for the application.',
  },
)

export type UserFeedback = Static<typeof UserFeedbackSchema>

export const AnomalyInstanceSchema = Type.Object(
  {
    endTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            ' The end time of the period during which the metric is flagged as anomalous. This is specified using the ISO 8601 format. For example, 2020-06-01T13:15:02.001Z represents 1 millisecond past June 1, 2020 1:15:02 PM UTC. ',
        }),
      ]),
    ),
    id: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          ' The universally unique identifier (UUID) of an instance of an anomaly in a metric. ',
      }),
    ]),
    startTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          ' The start time of the period during which the metric is flagged as anomalous. This is specified using the ISO 8601 format. For example, 2020-06-01T13:15:02.001Z represents 1 millisecond past June 1, 2020 1:15:02 PM UTC. ',
      }),
    ]),
    userFeedback: Type.Optional(
      Type.Intersect([
        UserFeedbackSchema,
        Type.Any({
          description: 'Feedback type on a specific instance of anomaly submitted by the user.',
        }),
      ]),
    ),
  },
  {
    ref: 'AnomalyInstance',
    description: 'The specific duration in which the metric is flagged as anomalous.',
  },
)

export type AnomalyInstance = Static<typeof AnomalyInstanceSchema>

export const AnomalyInstancesSchema = Type.Array(AnomalyInstanceSchema, { ref: 'AnomalyInstances' })

export type AnomalyInstances = Static<typeof AnomalyInstancesSchema>

export const StringsSchema = Type.Array(StringSchema, { ref: 'Strings' })

export type Strings = Static<typeof StringsSchema>

export const MetricSchema = Type.Object(
  {
    frameName: Type.Intersect([
      StringSchema,
      Type.Any({
        description: ' The name of the method that appears as a frame in any stack in a profile. ',
      }),
    ]),
    threadStates: Type.Intersect([
      StringsSchema,
      Type.Any({
        description:
          ' The list of application runtime thread states that is used to calculate the metric value for the frame. ',
      }),
    ]),
    type: Type.Intersect([
      MetricTypeSchema,
      Type.Any({
        description:
          ' A type that specifies how a metric for a frame is analyzed. The supported value <code>AggregatedRelativeTotalTime</code> is an aggregation of the metric value for one frame that is calculated across the occurences of all frames in a profile.',
      }),
    ]),
  },
  {
    ref: 'Metric',
    description:
      ' Details about the metric that the analysis used when it detected the anomaly. The metric what is analyzed to create recommendations. It includes the name of the frame that was analyzed and the type and thread states used to derive the metric value for that frame. ',
  },
)

export type Metric = Static<typeof MetricSchema>

export const AnomalySchema = Type.Object(
  {
    instances: Type.Intersect([
      AnomalyInstancesSchema,
      Type.Any({
        description:
          ' A list of the instances of the detected anomalies during the requested period. ',
      }),
    ]),
    metric: Type.Intersect([
      MetricSchema,
      Type.Any({
        description:
          ' Details about the metric that the analysis used when it detected the anomaly. The metric includes the name of the frame that was analyzed with the type and thread states used to derive the metric value for that frame. ',
      }),
    ]),
    reason: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The reason for which metric was flagged as anomalous.' }),
    ]),
  },
  {
    ref: 'Anomaly',
    description:
      ' Details about an anomaly in a specific metric of application profile. The anomaly is detected using analysis of the metric data over a period of time. ',
  },
)

export type Anomaly = Static<typeof AnomalySchema>

export const AnomaliesSchema = Type.Array(AnomalySchema, { ref: 'Anomalies' })

export type Anomalies = Static<typeof AnomaliesSchema>

export const DoubleSchema = Type.Number({ ref: 'Double' })

export type Double = Static<typeof DoubleSchema>

export const TargetFrameSchema = Type.Array(StringSchema, { ref: 'TargetFrame' })

export type TargetFrame = Static<typeof TargetFrameSchema>

export const TargetFramesSchema = Type.Array(TargetFrameSchema, { ref: 'TargetFrames' })

export type TargetFrames = Static<typeof TargetFramesSchema>

export const PercentageSchema = Type.Number({ ref: 'Percentage', minimum: 0, maximum: 100 })

export type Percentage = Static<typeof PercentageSchema>

export const PatternSchema = Type.Object(
  {
    countersToAggregate: Type.Optional(
      Type.Intersect([
        StringsSchema,
        Type.Any({
          description: ' A list of the different counters used to determine if there is a match. ',
        }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The description of the recommendation. This explains a potential inefficiency in a profiled application.',
        }),
      ]),
    ),
    id: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The universally unique identifier (UUID) of this pattern.' }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name for this pattern.' })]),
    ),
    resolutionSteps: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' A string that contains the steps recommended to address the potential inefficiency. ',
        }),
      ]),
    ),
    targetFrames: Type.Optional(
      Type.Intersect([
        TargetFramesSchema,
        Type.Any({
          description:
            'A list of frame names that were searched during the analysis that generated a recommendation.',
        }),
      ]),
    ),
    thresholdPercent: Type.Optional(
      Type.Intersect([
        PercentageSchema,
        Type.Any({
          description:
            ' The percentage of time an application spends in one method that triggers a recommendation. The percentage of time is the same as the percentage of the total gathered sample counts during analysis. ',
        }),
      ]),
    ),
  },
  {
    ref: 'Pattern',
    description: ' A set of rules used to make a recommendation during an analysis. ',
  },
)

export type Pattern = Static<typeof PatternSchema>

export const MatchSchema = Type.Object(
  {
    frameAddress: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The location in the profiling graph that contains a recommendation found during analysis.',
        }),
      ]),
    ),
    targetFramesIndex: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The target frame that triggered a match.' }),
      ]),
    ),
    thresholdBreachValue: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({
          description: 'The value in the profile data that exceeded the recommendation threshold.',
        }),
      ]),
    ),
  },
  {
    ref: 'Match',
    description: 'The part of a profile that contains a recommendation found during analysis.',
  },
)

export type Match = Static<typeof MatchSchema>

export const MatchesSchema = Type.Array(MatchSchema, { ref: 'Matches' })

export type Matches = Static<typeof MatchesSchema>

export const RecommendationSchema = Type.Object(
  {
    allMatchesCount: Type.Intersect([
      IntegerSchema,
      Type.Any({
        description: 'How many different places in the profile graph triggered a match.',
      }),
    ]),
    allMatchesSum: Type.Intersect([
      DoubleSchema,
      Type.Any({ description: 'How much of the total sample count is potentially affected.' }),
    ]),
    endTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          'End time of the profile that was used by this analysis. This is specified using the ISO 8601 format. For example, 2020-06-01T13:15:02.001Z represents 1 millisecond past June 1, 2020 1:15:02 PM UTC.',
      }),
    ]),
    pattern: Type.Intersect([
      PatternSchema,
      Type.Any({
        description:
          'The pattern that analysis recognized in the profile to make this recommendation.',
      }),
    ]),
    startTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          'The start time of the profile that was used by this analysis. This is specified using the ISO 8601 format. For example, 2020-06-01T13:15:02.001Z represents 1 millisecond past June 1, 2020 1:15:02 PM UTC.',
      }),
    ]),
    topMatches: Type.Intersect([
      MatchesSchema,
      Type.Any({ description: 'List of the matches with most impact. ' }),
    ]),
  },
  {
    ref: 'Recommendation',
    description: 'A potential improvement that was found from analyzing the profiling data.',
  },
)

export type Recommendation = Static<typeof RecommendationSchema>

export const RecommendationsSchema = Type.Array(RecommendationSchema, { ref: 'Recommendations' })

export type Recommendations = Static<typeof RecommendationsSchema>

export const GetRecommendationsResponseSchema = Type.Object(
  {
    anomalies: Type.Intersect([
      AnomaliesSchema,
      Type.Any({
        description: ' The list of anomalies that the analysis has found for this profile. ',
      }),
    ]),
    profileEndTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          ' The end time of the profile the analysis data is about. This is specified using the ISO 8601 format. For example, 2020-06-01T13:15:02.001Z represents 1 millisecond past June 1, 2020 1:15:02 PM UTC. ',
      }),
    ]),
    profileStartTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          ' The start time of the profile the analysis data is about. This is specified using the ISO 8601 format. For example, 2020-06-01T13:15:02.001Z represents 1 millisecond past June 1, 2020 1:15:02 PM UTC. ',
      }),
    ]),
    profilingGroupName: Type.Intersect([
      ProfilingGroupNameSchema,
      Type.Any({ description: 'The name of the profiling group the analysis data is about.' }),
    ]),
    recommendations: Type.Intersect([
      RecommendationsSchema,
      Type.Any({
        description: 'The list of recommendations that the analysis found for this profile.',
      }),
    ]),
  },
  {
    ref: 'GetRecommendationsResponse',
    description: 'The structure representing the GetRecommendationsResponse.',
  },
)

export type GetRecommendationsResponse = Static<typeof GetRecommendationsResponseSchema>

export const ListFindingsReportsResponseSchema = Type.Object(
  {
    findingsReportSummaries: Type.Intersect([
      FindingsReportSummariesSchema,
      Type.Any({ description: 'The list of analysis results summaries.' }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> value to include in a future <code>ListFindingsReports</code> request. When the results of a <code>ListFindingsReports</code> request exceed <code>maxResults</code>, this value can be used to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListFindingsReportsResponse',
    description: 'The structure representing the ListFindingsReportsResponse.',
  },
)

export type ListFindingsReportsResponse = Static<typeof ListFindingsReportsResponseSchema>

export const ProfileTimeSchema = Type.Object(
  {
    start: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The start time of a profile. It is specified using the ISO 8601 format. For example, 2020-06-01T13:15:02.001Z represents 1 millisecond past June 1, 2020 1:15:02 PM UTC.',
        }),
      ]),
    ),
  },
  { ref: 'ProfileTime', description: ' Contains the start time of a profile. ' },
)

export type ProfileTime = Static<typeof ProfileTimeSchema>

export const ProfileTimesSchema = Type.Array(ProfileTimeSchema, { ref: 'ProfileTimes' })

export type ProfileTimes = Static<typeof ProfileTimesSchema>

export const ListProfileTimesResponseSchema = Type.Object(
  {
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> value to include in a future <code>ListProfileTimes</code> request. When the results of a <code>ListProfileTimes</code> request exceed <code>maxResults</code>, this value can be used to retrieve the next page of results. This value is <code>null</code> when there are no more results to return. ',
        }),
      ]),
    ),
    profileTimes: Type.Intersect([
      ProfileTimesSchema,
      Type.Any({
        description:
          'The list of start times of the available profiles for the aggregation period in the specified time range. ',
      }),
    ]),
  },
  {
    ref: 'ListProfileTimesResponse',
    description: 'The structure representing the listProfileTimesResponse.',
  },
)

export type ListProfileTimesResponse = Static<typeof ListProfileTimesResponseSchema>

export const ProfilingGroupNamesSchema = Type.Array(ProfilingGroupNameSchema, {
  ref: 'ProfilingGroupNames',
})

export type ProfilingGroupNames = Static<typeof ProfilingGroupNamesSchema>

export const ProfilingGroupDescriptionsSchema = Type.Array(ProfilingGroupDescriptionSchema, {
  ref: 'ProfilingGroupDescriptions',
})

export type ProfilingGroupDescriptions = Static<typeof ProfilingGroupDescriptionsSchema>

export const ListProfilingGroupsResponseSchema = Type.Object(
  {
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> value to include in a future <code>ListProfilingGroups</code> request. When the results of a <code>ListProfilingGroups</code> request exceed <code>maxResults</code>, this value can be used to retrieve the next page of results. This value is <code>null</code> when there are no more results to return. ',
        }),
      ]),
    ),
    profilingGroupNames: Type.Intersect([
      ProfilingGroupNamesSchema,
      Type.Any({
        description:
          ' A returned list of profiling group names. A list of the names is returned only if <code>includeDescription</code> is <code>false</code>, otherwise a list of <a href="https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_ProfilingGroupDescription.html"> <code>ProfilingGroupDescription</code> </a> objects is returned. ',
      }),
    ]),
    profilingGroups: Type.Optional(
      Type.Intersect([
        ProfilingGroupDescriptionsSchema,
        Type.Any({
          description:
            ' A returned list <a href="https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_ProfilingGroupDescription.html"> <code>ProfilingGroupDescription</code> </a> objects. A list of <a href="https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_ProfilingGroupDescription.html"> <code>ProfilingGroupDescription</code> </a> objects is returned only if <code>includeDescription</code> is <code>true</code>, otherwise a list of profiling group names is returned. ',
        }),
      ]),
    ),
  },
  {
    ref: 'ListProfilingGroupsResponse',
    description: 'The structure representing the listProfilingGroupsResponse.',
  },
)

export type ListProfilingGroupsResponse = Static<typeof ListProfilingGroupsResponseSchema>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    tags: Type.Optional(
      Type.Intersect([
        TagsMapSchema,
        Type.Any({
          description:
            ' The list of tags assigned to the specified resource. This is the list of tags returned in the response. ',
        }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceResponse' },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const PostAgentProfileResponseSchema = Type.Object(
  {},
  {
    ref: 'PostAgentProfileResponse',
    description: 'The structure representing the postAgentProfileResponse.',
  },
)

export type PostAgentProfileResponse = Static<typeof PostAgentProfileResponseSchema>

export const PutPermissionResponseSchema = Type.Object(
  {
    policy: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          ' The JSON-formatted resource-based policy on the profiling group that includes the added permissions. ',
      }),
    ]),
    revisionId: Type.Intersect([
      RevisionIdSchema,
      Type.Any({
        description:
          ' A universally unique identifier (UUID) for the revision of the resource-based policy that includes the added permissions. The JSON-formatted policy is in the <code>policy</code> element of the response. ',
      }),
    ]),
  },
  {
    ref: 'PutPermissionResponse',
    description: 'The structure representing the <code>putPermissionResponse</code>.',
  },
)

export type PutPermissionResponse = Static<typeof PutPermissionResponseSchema>

export const PrincipalSchema = Type.String({ ref: 'Principal' })

export type Principal = Static<typeof PrincipalSchema>

export const RemoveNotificationChannelResponseSchema = Type.Object(
  {
    notificationConfiguration: Type.Optional(
      Type.Intersect([
        NotificationConfigurationSchema,
        Type.Any({ description: 'The new notification configuration for this profiling group.' }),
      ]),
    ),
  },
  {
    ref: 'RemoveNotificationChannelResponse',
    description: 'The structure representing the RemoveNotificationChannelResponse.',
  },
)

export type RemoveNotificationChannelResponse = Static<
  typeof RemoveNotificationChannelResponseSchema
>

export const RemovePermissionResponseSchema = Type.Object(
  {
    policy: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          ' The JSON-formatted resource-based policy on the profiling group after the specified permissions were removed. ',
      }),
    ]),
    revisionId: Type.Intersect([
      RevisionIdSchema,
      Type.Any({
        description:
          ' A universally unique identifier (UUID) for the revision of the resource-based policy after the specified permissions were removed. The updated JSON-formatted policy is in the <code>policy</code> element of the response. ',
      }),
    ]),
  },
  {
    ref: 'RemovePermissionResponse',
    description: 'The structure representing the <code>removePermissionResponse</code>.',
  },
)

export type RemovePermissionResponse = Static<typeof RemovePermissionResponseSchema>

export const SubmitFeedbackResponseSchema = Type.Object(
  {},
  {
    ref: 'SubmitFeedbackResponse',
    description: 'The structure representing the SubmitFeedbackResponse.',
  },
)

export type SubmitFeedbackResponse = Static<typeof SubmitFeedbackResponseSchema>

export const TagResourceResponseSchema = Type.Object({}, { ref: 'TagResourceResponse' })

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = Type.Object({}, { ref: 'UntagResourceResponse' })

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const UpdateProfilingGroupResponseSchema = Type.Object(
  {
    profilingGroup: Type.Intersect([
      ProfilingGroupDescriptionSchema,
      Type.Any({
        description:
          ' A <a href="https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_ProfilingGroupDescription.html"> <code>ProfilingGroupDescription</code> </a> that contains information about the returned updated profiling group. ',
      }),
    ]),
  },
  {
    ref: 'UpdateProfilingGroupResponse',
    description: 'The structure representing the updateProfilingGroupResponse.',
  },
)

export type UpdateProfilingGroupResponse = Static<typeof UpdateProfilingGroupResponseSchema>

export const ActionGroupSchema = Type.Literal('agentPermissions', { ref: 'ActionGroup' })

export type ActionGroup = Static<typeof ActionGroupSchema>

export const AddNotificationChannelsRequestSchema = Type.Object(
  {
    channels: Type.Intersect([
      ChannelsSchema,
      Type.Any({ description: 'One or 2 channels to report to when anomalies are detected.' }),
    ]),
  },
  {
    ref: 'AddNotificationChannelsRequest',
    description: 'The structure representing the AddNotificationChannelsRequest.',
  },
)

export type AddNotificationChannelsRequest = Static<typeof AddNotificationChannelsRequestSchema>

export const AgentParameterFieldSchema = Type.Union(
  [
    Type.Literal('SamplingIntervalInMilliseconds'),
    Type.Literal('ReportingIntervalInMilliseconds'),
    Type.Literal('MinimumTimeForReportingInMilliseconds'),
    Type.Literal('MemoryUsageLimitPercent'),
    Type.Literal('MaxStackDepth'),
  ],
  { ref: 'AgentParameterField' },
)

export type AgentParameterField = Static<typeof AgentParameterFieldSchema>

export const AgentProfileSchema = Type.String({ ref: 'AgentProfile' })

export type AgentProfile = Static<typeof AgentProfileSchema>

export const AnomalyInstanceIdSchema = Type.String({
  ref: 'AnomalyInstanceId',
  pattern: '[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}',
})

export type AnomalyInstanceId = Static<typeof AnomalyInstanceIdSchema>

export const FrameMetricsSchema = Type.Array(FrameMetricSchema, { ref: 'FrameMetrics' })

export type FrameMetrics = Static<typeof FrameMetricsSchema>

export const PeriodSchema = Type.String({ ref: 'Period', minLength: 1, maxLength: 64 })

export type Period = Static<typeof PeriodSchema>

export const BatchGetFrameMetricDataRequestSchema = Type.Object(
  {
    frameMetrics: Type.Optional(
      Type.Intersect([
        FrameMetricsSchema,
        Type.Any({
          description:
            ' The details of the metrics that are used to request a time series of values. The metric includes the name of the frame, the aggregation type to calculate the metric value for the frame, and the thread states to use to get the count for the metric value of the frame.',
        }),
      ]),
    ),
  },
  {
    ref: 'BatchGetFrameMetricDataRequest',
    description: 'The structure representing the BatchGetFrameMetricDataRequest.',
  },
)

export type BatchGetFrameMetricDataRequest = Static<typeof BatchGetFrameMetricDataRequestSchema>

export const ClientTokenSchema = Type.String({
  ref: 'ClientToken',
  pattern: '^[\\w-]+$',
  minLength: 1,
  maxLength: 64,
})

export type ClientToken = Static<typeof ClientTokenSchema>

export const FleetInstanceIdSchema = Type.String({
  ref: 'FleetInstanceId',
  minLength: 1,
  maxLength: 255,
})

export type FleetInstanceId = Static<typeof FleetInstanceIdSchema>

export const MetadataSchema = Type.Record(Type.String(), StringSchema, { ref: 'Metadata' })

export type Metadata = Static<typeof MetadataSchema>

export const ConfigureAgentRequestSchema = Type.Object(
  {
    fleetInstanceId: Type.Optional(
      Type.Intersect([
        FleetInstanceIdSchema,
        Type.Any({
          description:
            " A universally unique identifier (UUID) for a profiling instance. For example, if the profiling instance is an Amazon EC2 instance, it is the instance ID. If it is an AWS Fargate container, it is the container's task ID. ",
        }),
      ]),
    ),
    metadata: Type.Optional(
      Type.Intersect([
        MetadataSchema,
        Type.Any({
          description:
            '<p> Metadata captured about the compute platform the agent is running on. It includes information about sampling and reporting. The valid fields are:</p> <ul> <li> <p> <code>COMPUTE_PLATFORM</code> - The compute platform on which the agent is running </p> </li> <li> <p> <code>AGENT_ID</code> - The ID for an agent instance. </p> </li> <li> <p> <code>AWS_REQUEST_ID</code> - The AWS request ID of a Lambda invocation. </p> </li> <li> <p> <code>EXECUTION_ENVIRONMENT</code> - The execution environment a Lambda function is running on. </p> </li> <li> <p> <code>LAMBDA_FUNCTION_ARN</code> - The Amazon Resource Name (ARN) that is used to invoke a Lambda function. </p> </li> <li> <p> <code>LAMBDA_MEMORY_LIMIT_IN_MB</code> - The memory allocated to a Lambda function. </p> </li> <li> <p> <code>LAMBDA_REMAINING_TIME_IN_MILLISECONDS</code> - The time in milliseconds before execution of a Lambda function times out. </p> </li> <li> <p> <code>LAMBDA_TIME_GAP_BETWEEN_INVOKES_IN_MILLISECONDS</code> - The time in milliseconds between two invocations of a Lambda function. </p> </li> <li> <p> <code>LAMBDA_PREVIOUS_EXECUTION_TIME_IN_MILLISECONDS</code> - The time in milliseconds for the previous Lambda invocation. </p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'ConfigureAgentRequest',
    description: 'The structure representing the configureAgentRequest.',
  },
)

export type ConfigureAgentRequest = Static<typeof ConfigureAgentRequestSchema>

export const CreateProfilingGroupRequestSchema = Type.Object(
  {
    agentOrchestrationConfig: Type.Optional(
      Type.Intersect([
        AgentOrchestrationConfigSchema,
        Type.Any({
          description:
            ' Specifies whether profiling is enabled or disabled for the created profiling group. ',
        }),
      ]),
    ),
    computePlatform: Type.Optional(
      Type.Intersect([
        ComputePlatformSchema,
        Type.Any({
          description:
            ' The compute platform of the profiling group. Use <code>AWSLambda</code> if your application runs on AWS Lambda. Use <code>Default</code> if your application runs on a compute platform that is not AWS Lambda, such an Amazon EC2 instance, an on-premises server, or a different platform. If not specified, <code>Default</code> is used. ',
        }),
      ]),
    ),
    profilingGroupName: Type.Intersect([
      ProfilingGroupNameSchema,
      Type.Any({ description: 'The name of the profiling group to create.' }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagsMapSchema,
        Type.Any({ description: ' A list of tags to add to the created profiling group. ' }),
      ]),
    ),
  },
  {
    ref: 'CreateProfilingGroupRequest',
    description: 'The structure representing the createProfiliingGroupRequest.',
  },
)

export type CreateProfilingGroupRequest = Static<typeof CreateProfilingGroupRequestSchema>

export const DeleteProfilingGroupRequestSchema = Type.Object(
  {},
  {
    ref: 'DeleteProfilingGroupRequest',
    description: 'The structure representing the deleteProfilingGroupRequest.',
  },
)

export type DeleteProfilingGroupRequest = Static<typeof DeleteProfilingGroupRequestSchema>

export const DescribeProfilingGroupRequestSchema = Type.Object(
  {},
  {
    ref: 'DescribeProfilingGroupRequest',
    description: 'The structure representing the describeProfilingGroupRequest.',
  },
)

export type DescribeProfilingGroupRequest = Static<typeof DescribeProfilingGroupRequestSchema>

export const MaxResultsSchema = Type.Integer({ ref: 'MaxResults', minimum: 1, maximum: 1000 })

export type MaxResults = Static<typeof MaxResultsSchema>

export const GetFindingsReportAccountSummaryRequestSchema = Type.Object(
  {},
  {
    ref: 'GetFindingsReportAccountSummaryRequest',
    description: 'The structure representing the GetFindingsReportAccountSummaryRequest.',
  },
)

export type GetFindingsReportAccountSummaryRequest = Static<
  typeof GetFindingsReportAccountSummaryRequestSchema
>

export const GetNotificationConfigurationRequestSchema = Type.Object(
  {},
  {
    ref: 'GetNotificationConfigurationRequest',
    description: 'The structure representing the GetNotificationConfigurationRequest.',
  },
)

export type GetNotificationConfigurationRequest = Static<
  typeof GetNotificationConfigurationRequestSchema
>

export const GetPolicyRequestSchema = Type.Object(
  {},
  {
    ref: 'GetPolicyRequest',
    description: ' The structure representing the <code>getPolicyRequest</code>. ',
  },
)

export type GetPolicyRequest = Static<typeof GetPolicyRequestSchema>

export const MaxDepthSchema = Type.Integer({ ref: 'MaxDepth', minimum: 1, maximum: 10000 })

export type MaxDepth = Static<typeof MaxDepthSchema>

export const GetProfileRequestSchema = Type.Object(
  {},
  { ref: 'GetProfileRequest', description: 'The structure representing the getProfileRequest.' },
)

export type GetProfileRequest = Static<typeof GetProfileRequestSchema>

export const LocaleSchema = Type.String({
  ref: 'Locale',
  description:
    'BCP47 language code. Supported locales: de-DE, en-GB, en-US, es-ES, fr-FR, it-IT, ja-JP, ko-KR, pt-BR, zh-CN, zh-TW',
})

export type Locale = Static<typeof LocaleSchema>

export const GetRecommendationsRequestSchema = Type.Object(
  {},
  {
    ref: 'GetRecommendationsRequest',
    description: 'The structure representing the GetRecommendationsRequest.',
  },
)

export type GetRecommendationsRequest = Static<typeof GetRecommendationsRequestSchema>

export const ListFindingsReportsRequestSchema = Type.Object(
  {},
  {
    ref: 'ListFindingsReportsRequest',
    description: 'The structure representing the ListFindingsReportsRequest.',
  },
)

export type ListFindingsReportsRequest = Static<typeof ListFindingsReportsRequestSchema>

export const OrderBySchema = Type.Union(
  [Type.Literal('TimestampDescending'), Type.Literal('TimestampAscending')],
  { ref: 'OrderBy' },
)

export type OrderBy = Static<typeof OrderBySchema>

export const ListProfileTimesRequestSchema = Type.Object(
  {},
  {
    ref: 'ListProfileTimesRequest',
    description: 'The structure representing the listProfileTimesRequest.',
  },
)

export type ListProfileTimesRequest = Static<typeof ListProfileTimesRequestSchema>

export const ListProfilingGroupsRequestSchema = Type.Object(
  {},
  {
    ref: 'ListProfilingGroupsRequest',
    description: 'The structure representing the listProfilingGroupsRequest.',
  },
)

export type ListProfilingGroupsRequest = Static<typeof ListProfilingGroupsRequestSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {},
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const MetadataFieldSchema = Type.Union(
  [
    Type.Literal('ComputePlatform'),
    Type.Literal('AgentId'),
    Type.Literal('AwsRequestId'),
    Type.Literal('ExecutionEnvironment'),
    Type.Literal('LambdaFunctionArn'),
    Type.Literal('LambdaMemoryLimitInMB'),
    Type.Literal('LambdaRemainingTimeInMilliseconds'),
    Type.Literal('LambdaTimeGapBetweenInvokesInMilliseconds'),
    Type.Literal('LambdaPreviousExecutionTimeInMilliseconds'),
  ],
  { ref: 'MetadataField' },
)

export type MetadataField = Static<typeof MetadataFieldSchema>

export const PostAgentProfileRequestSchema = Type.Object(
  {
    agentProfile: Type.Intersect([
      AgentProfileSchema,
      Type.Any({ description: ' The submitted profiling data. ' }),
    ]),
  },
  {
    ref: 'PostAgentProfileRequest',
    description: 'The structure representing the postAgentProfileRequest.',
  },
)

export type PostAgentProfileRequest = Static<typeof PostAgentProfileRequestSchema>

export const PrincipalsSchema = Type.Array(PrincipalSchema, {
  ref: 'Principals',
  minItems: 1,
  maxItems: 50,
})

export type Principals = Static<typeof PrincipalsSchema>

export const PutPermissionRequestSchema = Type.Object(
  {
    principals: Type.Intersect([
      PrincipalsSchema,
      Type.Any({
        description:
          ' A list ARNs for the roles and users you want to grant access to the profiling group. Wildcards are not are supported in the ARNs. ',
      }),
    ]),
    revisionId: Type.Optional(
      Type.Intersect([
        RevisionIdSchema,
        Type.Any({
          description:
            ' A universally unique identifier (UUID) for the revision of the policy you are adding to the profiling group. Do not specify this when you add permissions to a profiling group for the first time. If a policy already exists on the profiling group, you must specify the <code>revisionId</code>. ',
        }),
      ]),
    ),
  },
  {
    ref: 'PutPermissionRequest',
    description: 'The structure representing the <code>putPermissionRequest</code>.',
  },
)

export type PutPermissionRequest = Static<typeof PutPermissionRequestSchema>

export const RemoveNotificationChannelRequestSchema = Type.Object(
  {},
  {
    ref: 'RemoveNotificationChannelRequest',
    description: 'The structure representing the RemoveNotificationChannelRequest.',
  },
)

export type RemoveNotificationChannelRequest = Static<typeof RemoveNotificationChannelRequestSchema>

export const RemovePermissionRequestSchema = Type.Object(
  {},
  {
    ref: 'RemovePermissionRequest',
    description:
      ' <pre><code> The structure representing the &lt;code&gt;removePermissionRequest&lt;/code&gt;.&lt;/p&gt; </code></pre>',
  },
)

export type RemovePermissionRequest = Static<typeof RemovePermissionRequestSchema>

export const SubmitFeedbackRequestSchema = Type.Object(
  {
    comment: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Optional feedback about this anomaly.' }),
      ]),
    ),
    type: Type.Intersect([
      FeedbackTypeSchema,
      Type.Any({
        description:
          ' The feedback tpye. Thee are two valid values, <code>Positive</code> and <code>Negative</code>. ',
      }),
    ]),
  },
  {
    ref: 'SubmitFeedbackRequest',
    description: 'The structure representing the SubmitFeedbackRequest.',
  },
)

export type SubmitFeedbackRequest = Static<typeof SubmitFeedbackRequestSchema>

export const TagKeysSchema = Type.Array(StringSchema, { ref: 'TagKeys' })

export type TagKeys = Static<typeof TagKeysSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    tags: Type.Intersect([
      TagsMapSchema,
      Type.Any({ description: ' The list of tags that are added to the specified resource. ' }),
    ]),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = Type.Object({}, { ref: 'UntagResourceRequest' })

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateProfilingGroupRequestSchema = Type.Object(
  {
    agentOrchestrationConfig: Type.Intersect([
      AgentOrchestrationConfigSchema,
      Type.Any({
        description: ' Specifies whether profiling is enabled or disabled for a profiling group. ',
      }),
    ]),
  },
  {
    ref: 'UpdateProfilingGroupRequest',
    description: 'The structure representing the updateProfilingGroupRequest.',
  },
)

export type UpdateProfilingGroupRequest = Static<typeof UpdateProfilingGroupRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzDateParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzAlgorithmParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzCredentialParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSecurityTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignatureParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignedHeadersParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
