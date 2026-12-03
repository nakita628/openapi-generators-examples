import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const EventPublisherSchema = v.pipe(
  v.literal('AnomalyDetection'),
  v.metadata({ ref: 'EventPublisher' }),
)

export type EventPublisher = v.InferOutput<typeof EventPublisherSchema>

export const EventPublishersSchema = v.pipe(
  v.pipe(v.array(EventPublisherSchema), v.length(1)),
  v.metadata({ ref: 'EventPublishers' }),
)

export type EventPublishers = v.InferOutput<typeof EventPublishersSchema>

export const ChannelIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}/)),
  v.metadata({ ref: 'ChannelId' }),
)

export type ChannelId = v.InferOutput<typeof ChannelIdSchema>

export const ChannelUriSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'Channel URI uniquely identifies a Notification Channel. TopicArn is the uri for an SNS channel, emailId is uri for an email channel etc. Currently we only support SNS channels and thus required to be an ARN',
    ),
  ),
  v.metadata({ ref: 'ChannelUri' }),
)

export type ChannelUri = v.InferOutput<typeof ChannelUriSchema>

export const ChannelSchema = v.pipe(
  v.pipe(
    v.object({
      eventPublishers: v.intersect([
        EventPublishersSchema,
        v.pipe(
          v.any(),
          v.description(
            'List of publishers for different type of events that may be detected in an application from the profile. Anomaly detection is the only event publisher in Profiler.',
          ),
        ),
      ]),
      id: v.optional(
        v.intersect([
          ChannelIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'Unique identifier for each <code>Channel</code> in the notification configuration of a Profiling Group. A random UUID for channelId is used when adding a channel to the notification configuration if not specified in the request.',
            ),
          ),
        ]),
      ),
      uri: v.intersect([
        ChannelUriSchema,
        v.pipe(
          v.any(),
          v.description(
            'Unique arn of the resource to be used for notifications. We support a valid SNS topic arn as a channel uri.',
          ),
        ),
      ]),
    }),
    v.description(
      'Notification medium for users to get alerted for events that occur in application profile. We support SNS topic as a notification channel.',
    ),
  ),
  v.metadata({ ref: 'Channel' }),
)

export type Channel = v.InferOutput<typeof ChannelSchema>

export const ChannelsSchema = v.pipe(
  v.pipe(v.array(ChannelSchema), v.minLength(1), v.maxLength(2)),
  v.metadata({ ref: 'Channels' }),
)

export type Channels = v.InferOutput<typeof ChannelsSchema>

export const NotificationConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        channels: v.intersect([
          ChannelsSchema,
          v.pipe(
            v.any(),
            v.description(
              'List of up to two channels to be used for sending notifications for events detected from the application profile.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'The configuration for notifications stored for each profiling group. This includes up to to two channels and a list of event publishers associated with each channel.',
    ),
  ),
  v.metadata({ ref: 'NotificationConfiguration' }),
)

export type NotificationConfiguration = v.InferOutput<typeof NotificationConfigurationSchema>

export const AddNotificationChannelsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        notificationConfiguration: v.intersect([
          NotificationConfigurationSchema,
          v.pipe(
            v.any(),
            v.description('The new notification configuration for this profiling group.'),
          ),
        ]),
      }),
    ),
    v.description('The structure representing the AddNotificationChannelsResponse.'),
  ),
  v.metadata({ ref: 'AddNotificationChannelsResponse' }),
)

export type AddNotificationChannelsResponse = v.InferOutput<
  typeof AddNotificationChannelsResponseSchema
>

export const ServiceQuotaExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ServiceQuotaExceededException' }),
)

export type ServiceQuotaExceededException = v.InferOutput<
  typeof ServiceQuotaExceededExceptionSchema
>

export const InternalServerExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InternalServerException' }),
)

export type InternalServerException = v.InferOutput<typeof InternalServerExceptionSchema>

export const ConflictExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ConflictException' }))

export type ConflictException = v.InferOutput<typeof ConflictExceptionSchema>

export const ValidationExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ValidationException' }))

export type ValidationException = v.InferOutput<typeof ValidationExceptionSchema>

export const ThrottlingExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ThrottlingException' }))

export type ThrottlingException = v.InferOutput<typeof ThrottlingExceptionSchema>

export const ResourceNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceNotFoundException' }),
)

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const TimestampSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'Timestamp' }),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const TimestampStructureSchema = v.pipe(
  v.pipe(
    v.object({
      value: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            ' A <code>Timestamp</code>. This is specified using the ISO 8601 format. For example, 2020-06-01T13:15:02.001Z represents 1 millisecond past June 1, 2020 1:15:02 PM UTC. ',
          ),
        ),
      ]),
    }),
    v.description(
      ' A data type that contains a <code>Timestamp</code> object. This is specified using the ISO 8601 format. For example, 2020-06-01T13:15:02.001Z represents 1 millisecond past June 1, 2020 1:15:02 PM UTC. ',
    ),
  ),
  v.metadata({ ref: 'TimestampStructure' }),
)

export type TimestampStructure = v.InferOutput<typeof TimestampStructureSchema>

export const ListOfTimestampsSchema = v.pipe(
  v.array(TimestampStructureSchema),
  v.metadata({ ref: 'ListOfTimestamps' }),
)

export type ListOfTimestamps = v.InferOutput<typeof ListOfTimestampsSchema>

export const StringSchema = v.pipe(v.string(), v.metadata({ ref: 'String' }))

export type String = v.InferOutput<typeof StringSchema>

export const ThreadStatesSchema = v.pipe(v.array(StringSchema), v.metadata({ ref: 'ThreadStates' }))

export type ThreadStates = v.InferOutput<typeof ThreadStatesSchema>

export const MetricTypeSchema = v.pipe(
  v.literal('AggregatedRelativeTotalTime'),
  v.metadata({ ref: 'MetricType' }),
)

export type MetricType = v.InferOutput<typeof MetricTypeSchema>

export const FrameMetricSchema = v.pipe(
  v.pipe(
    v.object({
      frameName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Name of the method common across the multiple occurrences of a frame in an application profile.',
          ),
        ),
      ]),
      threadStates: v.intersect([
        ThreadStatesSchema,
        v.pipe(
          v.any(),
          v.description(
            'List of application runtime thread states used to get the counts for a frame a derive a metric value.',
          ),
        ),
      ]),
      type: v.intersect([
        MetricTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            ' A type of aggregation that specifies how a metric for a frame is analyzed. The supported value <code>AggregatedRelativeTotalTime</code> is an aggregation of the metric value for one frame that is calculated across the occurrences of all frames in a profile. ',
          ),
        ),
      ]),
    }),
    v.description(
      ' The frame name, metric type, and thread states. These are used to derive the value of the metric for the frame.',
    ),
  ),
  v.metadata({ ref: 'FrameMetric' }),
)

export type FrameMetric = v.InferOutput<typeof FrameMetricSchema>

export const FrameMetricValueSchema = v.pipe(v.number(), v.metadata({ ref: 'FrameMetricValue' }))

export type FrameMetricValue = v.InferOutput<typeof FrameMetricValueSchema>

export const FrameMetricValuesSchema = v.pipe(
  v.array(FrameMetricValueSchema),
  v.metadata({ ref: 'FrameMetricValues' }),
)

export type FrameMetricValues = v.InferOutput<typeof FrameMetricValuesSchema>

export const FrameMetricDatumSchema = v.pipe(
  v.pipe(
    v.object({
      frameMetric: FrameMetricSchema,
      values: v.intersect([
        FrameMetricValuesSchema,
        v.pipe(
          v.any(),
          v.description(' A list of values that are associated with a frame metric. '),
        ),
      ]),
    }),
    v.description(' Information about a frame metric and its values. '),
  ),
  v.metadata({ ref: 'FrameMetricDatum' }),
)

export type FrameMetricDatum = v.InferOutput<typeof FrameMetricDatumSchema>

export const FrameMetricDataSchema = v.pipe(
  v.array(FrameMetricDatumSchema),
  v.metadata({ ref: 'FrameMetricData' }),
)

export type FrameMetricData = v.InferOutput<typeof FrameMetricDataSchema>

export const AggregationPeriodSchema = v.pipe(
  v.picklist(['PT5M', 'PT1H', 'P1D']),
  v.metadata({ ref: 'AggregationPeriod' }),
)

export type AggregationPeriod = v.InferOutput<typeof AggregationPeriodSchema>

export const UnprocessedEndTimeMapSchema = v.pipe(
  v.record(v.string(), ListOfTimestampsSchema),
  v.metadata({ ref: 'UnprocessedEndTimeMap' }),
)

export type UnprocessedEndTimeMap = v.InferOutput<typeof UnprocessedEndTimeMapSchema>

export const BatchGetFrameMetricDataResponseSchema = v.pipe(
  v.pipe(
    v.object({
      endTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The end time of the time period for the returned time series values. This is specified using the ISO 8601 format. For example, 2020-06-01T13:15:02.001Z represents 1 millisecond past June 1, 2020 1:15:02 PM UTC. ',
          ),
        ),
      ]),
      endTimes: v.intersect([
        ListOfTimestampsSchema,
        v.pipe(
          v.any(),
          v.description(
            ' List of instances, or time steps, in the time series. For example, if the <code>period</code> is one day (<code>PT24H)</code>), and the <code>resolution</code> is five minutes (<code>PT5M</code>), then there are 288 <code>endTimes</code> in the list that are each five minutes appart. ',
          ),
        ),
      ]),
      frameMetricData: v.intersect([
        FrameMetricDataSchema,
        v.pipe(
          v.any(),
          v.description(
            'Details of the metrics to request a time series of values. The metric includes the name of the frame, the aggregation type to calculate the metric value for the frame, and the thread states to use to get the count for the metric value of the frame.',
          ),
        ),
      ]),
      resolution: v.intersect([
        AggregationPeriodSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Resolution or granularity of the profile data used to generate the time series. This is the value used to jump through time steps in a time series. There are 3 valid values. </p> <ul> <li> <p> <code>P1D</code> — 1 day </p> </li> <li> <p> <code>PT1H</code> — 1 hour </p> </li> <li> <p> <code>PT5M</code> — 5 minutes </p> </li> </ul>',
          ),
        ),
      ]),
      startTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The start time of the time period for the returned time series values. This is specified using the ISO 8601 format. For example, 2020-06-01T13:15:02.001Z represents 1 millisecond past June 1, 2020 1:15:02 PM UTC. ',
          ),
        ),
      ]),
      unprocessedEndTimes: v.intersect([
        UnprocessedEndTimeMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'List of instances which remained unprocessed. This will create a missing time step in the list of end times.',
          ),
        ),
      ]),
    }),
    v.description('The structure representing the BatchGetFrameMetricDataResponse.'),
  ),
  v.metadata({ ref: 'BatchGetFrameMetricDataResponse' }),
)

export type BatchGetFrameMetricDataResponse = v.InferOutput<
  typeof BatchGetFrameMetricDataResponseSchema
>

export const AgentParametersSchema = v.pipe(
  v.record(v.string(), StringSchema),
  v.metadata({ ref: 'AgentParameters' }),
)

export type AgentParameters = v.InferOutput<typeof AgentParametersSchema>

export const IntegerSchema = v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ ref: 'Integer' }))

export type Integer = v.InferOutput<typeof IntegerSchema>

export const BooleanSchema = v.pipe(v.boolean(), v.metadata({ ref: 'Boolean' }))

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const AgentConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      agentParameters: v.optional(
        v.intersect([
          AgentParametersSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p> Parameters used by the profiler. The valid parameters are: </p> <ul> <li> <p> <code>MaxStackDepth</code> - The maximum depth of the stacks in the code that is represented in the profile. For example, if CodeGuru Profiler finds a method <code>A</code>, which calls method <code>B</code>, which calls method <code>C</code>, which calls method <code>D</code>, then the depth is 4. If the <code>maxDepth</code> is set to 2, then the profiler evaluates <code>A</code> and <code>B</code>. </p> </li> <li> <p> <code>MemoryUsageLimitPercent</code> - The percentage of memory that is used by the profiler.</p> </li> <li> <p> <code>MinimumTimeForReportingInMilliseconds</code> - The minimum time in milliseconds between sending reports. </p> </li> <li> <p> <code>ReportingIntervalInMilliseconds</code> - The reporting interval in milliseconds used to report profiles. </p> </li> <li> <p> <code>SamplingIntervalInMilliseconds</code> - The sampling interval in milliseconds that is used to profile samples. </p> </li> </ul>',
            ),
          ),
        ]),
      ),
      periodInSeconds: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            ' How long a profiling agent should send profiling data using <a href="https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_ConfigureAgent.html"> <code>ConfigureAgent</code> </a>. For example, if this is set to 300, the profiling agent calls <a href="https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_ConfigureAgent.html"> <code>ConfigureAgent</code> </a> every 5 minutes to submit the profiled data collected during that period. ',
          ),
        ),
      ]),
      shouldProfile: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            ' A <code>Boolean</code> that specifies whether the profiling agent collects profiling data or not. Set to <code>true</code> to enable profiling. ',
          ),
        ),
      ]),
    }),
    v.description(
      ' The response of <a href="https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_ConfigureAgent.html"> <code>ConfigureAgent</code> </a> that specifies if an agent profiles or not and for how long to return profiling data. ',
    ),
  ),
  v.metadata({ ref: 'AgentConfiguration' }),
)

export type AgentConfiguration = v.InferOutput<typeof AgentConfigurationSchema>

export const ConfigureAgentResponseSchema = v.pipe(
  v.pipe(
    v.object({
      configuration: v.intersect([
        AgentConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            ' An <a href="https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_AgentConfiguration.html"> <code>AgentConfiguration</code> </a> object that specifies if an agent profiles or not and for how long to return profiling data. ',
          ),
        ),
      ]),
    }),
    v.description('The structure representing the configureAgentResponse.'),
  ),
  v.metadata({ ref: 'ConfigureAgentResponse' }),
)

export type ConfigureAgentResponse = v.InferOutput<typeof ConfigureAgentResponseSchema>

export const AgentOrchestrationConfigSchema = v.pipe(
  v.pipe(
    v.object({
      profilingEnabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            ' A <code>Boolean</code> that specifies whether the profiling agent collects profiling data or not. Set to <code>true</code> to enable profiling. ',
          ),
        ),
      ]),
    }),
    v.description(
      ' Specifies whether profiling is enabled or disabled for a profiling group. It is used by <a href="https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_ConfigureAgent.html"> <code>ConfigureAgent</code> </a> to enable or disable profiling for a profiling group. ',
    ),
  ),
  v.metadata({ ref: 'AgentOrchestrationConfig' }),
)

export type AgentOrchestrationConfig = v.InferOutput<typeof AgentOrchestrationConfigSchema>

export const ProfilingGroupArnSchema = v.pipe(v.string(), v.metadata({ ref: 'ProfilingGroupArn' }))

export type ProfilingGroupArn = v.InferOutput<typeof ProfilingGroupArnSchema>

export const ComputePlatformSchema = v.pipe(
  v.picklist(['Default', 'AWSLambda']),
  v.metadata({ ref: 'ComputePlatform' }),
)

export type ComputePlatform = v.InferOutput<typeof ComputePlatformSchema>

export const ProfilingGroupNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[\w-]+$/), v.minCodePoints(1), v.maxCodePoints(255)),
  v.metadata({ ref: 'ProfilingGroupName' }),
)

export type ProfilingGroupName = v.InferOutput<typeof ProfilingGroupNameSchema>

export const AggregatedProfileTimeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        period: v.intersect([
          AggregationPeriodSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p> The aggregation period. This indicates the period during which an aggregation profile collects posted agent profiles for a profiling group. Use one of three valid durations that are specified using the ISO 8601 format. </p> <ul> <li> <p> <code>P1D</code> — 1 day </p> </li> <li> <p> <code>PT1H</code> — 1 hour </p> </li> <li> <p> <code>PT5M</code> — 5 minutes </p> </li> </ul>',
            ),
          ),
        ]),
        start: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p> The time that aggregation of posted agent profiles for a profiling group starts. The aggregation profile contains profiles posted by the agent starting at this time for an aggregation period specified by the <code>period</code> property of the <code>AggregatedProfileTime</code> object. </p> <p> Specify <code>start</code> using the ISO 8601 format. For example, 2020-06-01T13:15:02.001Z represents 1 millisecond past June 1, 2020 1:15:02 PM UTC. </p>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      ' Specifies the aggregation period and aggregation start time for an aggregated profile. An aggregated profile is used to collect posted agent profiles during an aggregation period. There are three possible aggregation periods (1 day, 1 hour, or 5 minutes). ',
    ),
  ),
  v.metadata({ ref: 'AggregatedProfileTime' }),
)

export type AggregatedProfileTime = v.InferOutput<typeof AggregatedProfileTimeSchema>

export const ProfilingStatusSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        latestAgentOrchestratedAt: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The date and time when the profiling agent most recently pinged back. Specify using the ISO 8601 format. For example, 2020-06-01T13:15:02.001Z represents 1 millisecond past June 1, 2020 1:15:02 PM UTC.',
            ),
          ),
        ]),
        latestAgentProfileReportedAt: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The date and time when the most recent profile was received. Specify using the ISO 8601 format. For example, 2020-06-01T13:15:02.001Z represents 1 millisecond past June 1, 2020 1:15:02 PM UTC.',
            ),
          ),
        ]),
        latestAggregatedProfile: v.intersect([
          AggregatedProfileTimeSchema,
          v.pipe(
            v.any(),
            v.description(
              ' An <a href="https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_AggregatedProfileTime.html"> <code>AggregatedProfileTime</code> </a> object that contains the aggregation period and start time for an aggregated profile. ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      ' Profiling status includes information about the last time a profile agent pinged back, the last time a profile was received, and the aggregation period and start time for the most recent aggregated profile. ',
    ),
  ),
  v.metadata({ ref: 'ProfilingStatus' }),
)

export type ProfilingStatus = v.InferOutput<typeof ProfilingStatusSchema>

export const TagsMapSchema = v.pipe(
  v.record(v.string(), StringSchema),
  v.metadata({ ref: 'TagsMap' }),
)

export type TagsMap = v.InferOutput<typeof TagsMapSchema>

export const ProfilingGroupDescriptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        agentOrchestrationConfig: v.intersect([
          AgentOrchestrationConfigSchema,
          v.pipe(
            v.any(),
            v.description(
              ' An <a href="https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_AgentOrchestrationConfig.html"> <code>AgentOrchestrationConfig</code> </a> object that indicates if the profiling group is enabled for profiled or not. ',
            ),
          ),
        ]),
        arn: v.intersect([
          ProfilingGroupArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) identifying the profiling group resource.',
            ),
          ),
        ]),
        computePlatform: v.intersect([
          ComputePlatformSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The compute platform of the profiling group. If it is set to <code>AWSLambda</code>, then the profiled application runs on AWS Lambda. If it is set to <code>Default</code>, then the profiled application runs on a compute platform that is not AWS Lambda, such an Amazon EC2 instance, an on-premises server, or a different platform. The default is <code>Default</code>. ',
            ),
          ),
        ]),
        createdAt: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The time when the profiling group was created. Specify using the ISO 8601 format. For example, 2020-06-01T13:15:02.001Z represents 1 millisecond past June 1, 2020 1:15:02 PM UTC. ',
            ),
          ),
        ]),
        name: v.intersect([
          ProfilingGroupNameSchema,
          v.pipe(v.any(), v.description('The name of the profiling group.')),
        ]),
        profilingStatus: v.intersect([
          ProfilingStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              ' A <a href="https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_ProfilingStatus.html"> <code>ProfilingStatus</code> </a> object that includes information about the last time a profile agent pinged back, the last time a profile was received, and the aggregation period and start time for the most recent aggregated profile. ',
            ),
          ),
        ]),
        tags: v.intersect([
          TagsMapSchema,
          v.pipe(
            v.any(),
            v.description(' A list of the tags that belong to this profiling group. '),
          ),
        ]),
        updatedAt: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The date and time when the profiling group was last updated. Specify using the ISO 8601 format. For example, 2020-06-01T13:15:02.001Z represents 1 millisecond past June 1, 2020 1:15:02 PM UTC. ',
            ),
          ),
        ]),
      }),
    ),
    v.description(' Contains information about a profiling group. '),
  ),
  v.metadata({ ref: 'ProfilingGroupDescription' }),
)

export type ProfilingGroupDescription = v.InferOutput<typeof ProfilingGroupDescriptionSchema>

export const CreateProfilingGroupResponseSchema = v.pipe(
  v.pipe(
    v.object({
      profilingGroup: v.intersect([
        ProfilingGroupDescriptionSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The returned <a href="https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_ProfilingGroupDescription.html"> <code>ProfilingGroupDescription</code> </a> object that contains information about the created profiling group. ',
          ),
        ),
      ]),
    }),
    v.description('The structure representing the createProfilingGroupResponse.'),
  ),
  v.metadata({ ref: 'CreateProfilingGroupResponse' }),
)

export type CreateProfilingGroupResponse = v.InferOutput<typeof CreateProfilingGroupResponseSchema>

export const DeleteProfilingGroupResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('The structure representing the deleteProfilingGroupResponse.'),
  ),
  v.metadata({ ref: 'DeleteProfilingGroupResponse' }),
)

export type DeleteProfilingGroupResponse = v.InferOutput<typeof DeleteProfilingGroupResponseSchema>

export const DescribeProfilingGroupResponseSchema = v.pipe(
  v.pipe(
    v.object({
      profilingGroup: v.intersect([
        ProfilingGroupDescriptionSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The returned <a href="https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_ProfilingGroupDescription.html"> <code>ProfilingGroupDescription</code> </a> object that contains information about the requested profiling group. ',
          ),
        ),
      ]),
    }),
    v.description('The structure representing the describeProfilingGroupResponse.'),
  ),
  v.metadata({ ref: 'DescribeProfilingGroupResponse' }),
)

export type DescribeProfilingGroupResponse = v.InferOutput<
  typeof DescribeProfilingGroupResponseSchema
>

export const PaginationTokenSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[\w-]+$/), v.minCodePoints(1), v.maxCodePoints(64)),
  v.metadata({ ref: 'PaginationToken' }),
)

export type PaginationToken = v.InferOutput<typeof PaginationTokenSchema>

export const FindingsReportIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}/)),
  v.metadata({ ref: 'FindingsReportId' }),
)

export type FindingsReportId = v.InferOutput<typeof FindingsReportIdSchema>

export const FindingsReportSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.intersect([
          FindingsReportIdSchema,
          v.pipe(
            v.any(),
            v.description('The universally unique identifier (UUID) of the recommendation report.'),
          ),
        ]),
        profileEndTime: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The end time of the period during which the metric is flagged as anomalous. This is specified using the ISO 8601 format. For example, 2020-06-01T13:15:02.001Z represents 1 millisecond past June 1, 2020 1:15:02 PM UTC. ',
            ),
          ),
        ]),
        profileStartTime: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The start time of the profile the analysis data is about. This is specified using the ISO 8601 format. For example, 2020-06-01T13:15:02.001Z represents 1 millisecond past June 1, 2020 1:15:02 PM UTC.',
            ),
          ),
        ]),
        profilingGroupName: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the profiling group that is associated with the analysis data.',
            ),
          ),
        ]),
        totalNumberOfFindings: v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The total number of different recommendations that were found by the analysis.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      ' Information about potential recommendations that might be created from the analysis of profiling data. ',
    ),
  ),
  v.metadata({ ref: 'FindingsReportSummary' }),
)

export type FindingsReportSummary = v.InferOutput<typeof FindingsReportSummarySchema>

export const FindingsReportSummariesSchema = v.pipe(
  v.array(FindingsReportSummarySchema),
  v.metadata({ ref: 'FindingsReportSummaries' }),
)

export type FindingsReportSummaries = v.InferOutput<typeof FindingsReportSummariesSchema>

export const GetFindingsReportAccountSummaryResponseSchema = v.pipe(
  v.pipe(
    v.object({
      nextToken: v.optional(
        v.intersect([
          PaginationTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              'The <code>nextToken</code> value to include in a future <code>GetFindingsReportAccountSummary</code> request. When the results of a <code>GetFindingsReportAccountSummary</code> request exceed <code>maxResults</code>, this value can be used to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
            ),
          ),
        ]),
      ),
      reportSummaries: v.intersect([
        FindingsReportSummariesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The return list of <a href="https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_FindingsReportSummary.html"> <code>FindingsReportSummary</code> </a> objects taht contain summaries of analysis results for all profiling groups in your AWS account.',
          ),
        ),
      ]),
    }),
    v.description('The structure representing the GetFindingsReportAccountSummaryResponse.'),
  ),
  v.metadata({ ref: 'GetFindingsReportAccountSummaryResponse' }),
)

export type GetFindingsReportAccountSummaryResponse = v.InferOutput<
  typeof GetFindingsReportAccountSummaryResponseSchema
>

export const GetNotificationConfigurationResponseSchema = v.pipe(
  v.pipe(
    v.object({
      notificationConfiguration: v.intersect([
        NotificationConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('The current notification configuration for this profiling group.'),
        ),
      ]),
    }),
    v.description('The structure representing the GetNotificationConfigurationResponse.'),
  ),
  v.metadata({ ref: 'GetNotificationConfigurationResponse' }),
)

export type GetNotificationConfigurationResponse = v.InferOutput<
  typeof GetNotificationConfigurationResponseSchema
>

export const RevisionIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}/)),
  v.metadata({ ref: 'RevisionId' }),
)

export type RevisionId = v.InferOutput<typeof RevisionIdSchema>

export const GetPolicyResponseSchema = v.pipe(
  v.pipe(
    v.object({
      policy: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The JSON-formatted resource-based policy attached to the <code>ProfilingGroup</code>.',
          ),
        ),
      ]),
      revisionId: v.intersect([
        RevisionIdSchema,
        v.pipe(
          v.any(),
          v.description('A unique identifier for the current revision of the returned policy.'),
        ),
      ]),
    }),
    v.description('The structure representing the <code>getPolicyResponse</code>.'),
  ),
  v.metadata({ ref: 'GetPolicyResponse' }),
)

export type GetPolicyResponse = v.InferOutput<typeof GetPolicyResponseSchema>

export const AggregatedProfileSchema = v.pipe(v.string(), v.metadata({ ref: 'AggregatedProfile' }))

export type AggregatedProfile = v.InferOutput<typeof AggregatedProfileSchema>

export const GetProfileResponseSchema = v.pipe(
  v.pipe(
    v.object({
      profile: v.intersect([
        AggregatedProfileSchema,
        v.pipe(v.any(), v.description('Information about the profile.')),
      ]),
    }),
    v.description('The structure representing the getProfileResponse.'),
  ),
  v.metadata({ ref: 'GetProfileResponse' }),
)

export type GetProfileResponse = v.InferOutput<typeof GetProfileResponseSchema>

export const FeedbackTypeSchema = v.pipe(
  v.picklist(['Positive', 'Negative']),
  v.metadata({ ref: 'FeedbackType' }),
)

export type FeedbackType = v.InferOutput<typeof FeedbackTypeSchema>

export const UserFeedbackSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.intersect([
        FeedbackTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Optional <code>Positive</code> or <code>Negative</code> feedback submitted by the user about whether the recommendation is useful or not.',
          ),
        ),
      ]),
    }),
    v.description(
      'Feedback that can be submitted for each instance of an anomaly by the user. Feedback is be used for improvements in generating recommendations for the application.',
    ),
  ),
  v.metadata({ ref: 'UserFeedback' }),
)

export type UserFeedback = v.InferOutput<typeof UserFeedbackSchema>

export const AnomalyInstanceSchema = v.pipe(
  v.pipe(
    v.object({
      endTime: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The end time of the period during which the metric is flagged as anomalous. This is specified using the ISO 8601 format. For example, 2020-06-01T13:15:02.001Z represents 1 millisecond past June 1, 2020 1:15:02 PM UTC. ',
            ),
          ),
        ]),
      ),
      id: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The universally unique identifier (UUID) of an instance of an anomaly in a metric. ',
          ),
        ),
      ]),
      startTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The start time of the period during which the metric is flagged as anomalous. This is specified using the ISO 8601 format. For example, 2020-06-01T13:15:02.001Z represents 1 millisecond past June 1, 2020 1:15:02 PM UTC. ',
          ),
        ),
      ]),
      userFeedback: v.optional(
        v.intersect([
          UserFeedbackSchema,
          v.pipe(
            v.any(),
            v.description('Feedback type on a specific instance of anomaly submitted by the user.'),
          ),
        ]),
      ),
    }),
    v.description('The specific duration in which the metric is flagged as anomalous.'),
  ),
  v.metadata({ ref: 'AnomalyInstance' }),
)

export type AnomalyInstance = v.InferOutput<typeof AnomalyInstanceSchema>

export const AnomalyInstancesSchema = v.pipe(
  v.array(AnomalyInstanceSchema),
  v.metadata({ ref: 'AnomalyInstances' }),
)

export type AnomalyInstances = v.InferOutput<typeof AnomalyInstancesSchema>

export const StringsSchema = v.pipe(v.array(StringSchema), v.metadata({ ref: 'Strings' }))

export type Strings = v.InferOutput<typeof StringsSchema>

export const MetricSchema = v.pipe(
  v.pipe(
    v.object({
      frameName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The name of the method that appears as a frame in any stack in a profile. ',
          ),
        ),
      ]),
      threadStates: v.intersect([
        StringsSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The list of application runtime thread states that is used to calculate the metric value for the frame. ',
          ),
        ),
      ]),
      type: v.intersect([
        MetricTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            ' A type that specifies how a metric for a frame is analyzed. The supported value <code>AggregatedRelativeTotalTime</code> is an aggregation of the metric value for one frame that is calculated across the occurences of all frames in a profile.',
          ),
        ),
      ]),
    }),
    v.description(
      ' Details about the metric that the analysis used when it detected the anomaly. The metric what is analyzed to create recommendations. It includes the name of the frame that was analyzed and the type and thread states used to derive the metric value for that frame. ',
    ),
  ),
  v.metadata({ ref: 'Metric' }),
)

export type Metric = v.InferOutput<typeof MetricSchema>

export const AnomalySchema = v.pipe(
  v.pipe(
    v.object({
      instances: v.intersect([
        AnomalyInstancesSchema,
        v.pipe(
          v.any(),
          v.description(
            ' A list of the instances of the detected anomalies during the requested period. ',
          ),
        ),
      ]),
      metric: v.intersect([
        MetricSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Details about the metric that the analysis used when it detected the anomaly. The metric includes the name of the frame that was analyzed with the type and thread states used to derive the metric value for that frame. ',
          ),
        ),
      ]),
      reason: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The reason for which metric was flagged as anomalous.')),
      ]),
    }),
    v.description(
      ' Details about an anomaly in a specific metric of application profile. The anomaly is detected using analysis of the metric data over a period of time. ',
    ),
  ),
  v.metadata({ ref: 'Anomaly' }),
)

export type Anomaly = v.InferOutput<typeof AnomalySchema>

export const AnomaliesSchema = v.pipe(v.array(AnomalySchema), v.metadata({ ref: 'Anomalies' }))

export type Anomalies = v.InferOutput<typeof AnomaliesSchema>

export const DoubleSchema = v.pipe(v.number(), v.metadata({ ref: 'Double' }))

export type Double = v.InferOutput<typeof DoubleSchema>

export const TargetFrameSchema = v.pipe(v.array(StringSchema), v.metadata({ ref: 'TargetFrame' }))

export type TargetFrame = v.InferOutput<typeof TargetFrameSchema>

export const TargetFramesSchema = v.pipe(
  v.array(TargetFrameSchema),
  v.metadata({ ref: 'TargetFrames' }),
)

export type TargetFrames = v.InferOutput<typeof TargetFramesSchema>

export const PercentageSchema = v.pipe(
  v.pipe(v.number(), v.minValue(0), v.maxValue(100)),
  v.metadata({ ref: 'Percentage' }),
)

export type Percentage = v.InferOutput<typeof PercentageSchema>

export const PatternSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        countersToAggregate: v.intersect([
          StringsSchema,
          v.pipe(
            v.any(),
            v.description(
              ' A list of the different counters used to determine if there is a match. ',
            ),
          ),
        ]),
        description: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The description of the recommendation. This explains a potential inefficiency in a profiled application.',
            ),
          ),
        ]),
        id: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The universally unique identifier (UUID) of this pattern.'),
          ),
        ]),
        name: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The name for this pattern.')),
        ]),
        resolutionSteps: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              ' A string that contains the steps recommended to address the potential inefficiency. ',
            ),
          ),
        ]),
        targetFrames: v.intersect([
          TargetFramesSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of frame names that were searched during the analysis that generated a recommendation.',
            ),
          ),
        ]),
        thresholdPercent: v.intersect([
          PercentageSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The percentage of time an application spends in one method that triggers a recommendation. The percentage of time is the same as the percentage of the total gathered sample counts during analysis. ',
            ),
          ),
        ]),
      }),
    ),
    v.description(' A set of rules used to make a recommendation during an analysis. '),
  ),
  v.metadata({ ref: 'Pattern' }),
)

export type Pattern = v.InferOutput<typeof PatternSchema>

export const MatchSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        frameAddress: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The location in the profiling graph that contains a recommendation found during analysis.',
            ),
          ),
        ]),
        targetFramesIndex: v.intersect([
          IntegerSchema,
          v.pipe(v.any(), v.description('The target frame that triggered a match.')),
        ]),
        thresholdBreachValue: v.intersect([
          DoubleSchema,
          v.pipe(
            v.any(),
            v.description(
              'The value in the profile data that exceeded the recommendation threshold.',
            ),
          ),
        ]),
      }),
    ),
    v.description('The part of a profile that contains a recommendation found during analysis.'),
  ),
  v.metadata({ ref: 'Match' }),
)

export type Match = v.InferOutput<typeof MatchSchema>

export const MatchesSchema = v.pipe(v.array(MatchSchema), v.metadata({ ref: 'Matches' }))

export type Matches = v.InferOutput<typeof MatchesSchema>

export const RecommendationSchema = v.pipe(
  v.pipe(
    v.object({
      allMatchesCount: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description('How many different places in the profile graph triggered a match.'),
        ),
      ]),
      allMatchesSum: v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description('How much of the total sample count is potentially affected.'),
        ),
      ]),
      endTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'End time of the profile that was used by this analysis. This is specified using the ISO 8601 format. For example, 2020-06-01T13:15:02.001Z represents 1 millisecond past June 1, 2020 1:15:02 PM UTC.',
          ),
        ),
      ]),
      pattern: v.intersect([
        PatternSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pattern that analysis recognized in the profile to make this recommendation.',
          ),
        ),
      ]),
      startTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The start time of the profile that was used by this analysis. This is specified using the ISO 8601 format. For example, 2020-06-01T13:15:02.001Z represents 1 millisecond past June 1, 2020 1:15:02 PM UTC.',
          ),
        ),
      ]),
      topMatches: v.intersect([
        MatchesSchema,
        v.pipe(v.any(), v.description('List of the matches with most impact. ')),
      ]),
    }),
    v.description('A potential improvement that was found from analyzing the profiling data.'),
  ),
  v.metadata({ ref: 'Recommendation' }),
)

export type Recommendation = v.InferOutput<typeof RecommendationSchema>

export const RecommendationsSchema = v.pipe(
  v.array(RecommendationSchema),
  v.metadata({ ref: 'Recommendations' }),
)

export type Recommendations = v.InferOutput<typeof RecommendationsSchema>

export const GetRecommendationsResponseSchema = v.pipe(
  v.pipe(
    v.object({
      anomalies: v.intersect([
        AnomaliesSchema,
        v.pipe(
          v.any(),
          v.description(' The list of anomalies that the analysis has found for this profile. '),
        ),
      ]),
      profileEndTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The end time of the profile the analysis data is about. This is specified using the ISO 8601 format. For example, 2020-06-01T13:15:02.001Z represents 1 millisecond past June 1, 2020 1:15:02 PM UTC. ',
          ),
        ),
      ]),
      profileStartTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The start time of the profile the analysis data is about. This is specified using the ISO 8601 format. For example, 2020-06-01T13:15:02.001Z represents 1 millisecond past June 1, 2020 1:15:02 PM UTC. ',
          ),
        ),
      ]),
      profilingGroupName: v.intersect([
        ProfilingGroupNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the profiling group the analysis data is about.'),
        ),
      ]),
      recommendations: v.intersect([
        RecommendationsSchema,
        v.pipe(
          v.any(),
          v.description('The list of recommendations that the analysis found for this profile.'),
        ),
      ]),
    }),
    v.description('The structure representing the GetRecommendationsResponse.'),
  ),
  v.metadata({ ref: 'GetRecommendationsResponse' }),
)

export type GetRecommendationsResponse = v.InferOutput<typeof GetRecommendationsResponseSchema>

export const ListFindingsReportsResponseSchema = v.pipe(
  v.pipe(
    v.object({
      findingsReportSummaries: v.intersect([
        FindingsReportSummariesSchema,
        v.pipe(v.any(), v.description('The list of analysis results summaries.')),
      ]),
      nextToken: v.optional(
        v.intersect([
          PaginationTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              'The <code>nextToken</code> value to include in a future <code>ListFindingsReports</code> request. When the results of a <code>ListFindingsReports</code> request exceed <code>maxResults</code>, this value can be used to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
            ),
          ),
        ]),
      ),
    }),
    v.description('The structure representing the ListFindingsReportsResponse.'),
  ),
  v.metadata({ ref: 'ListFindingsReportsResponse' }),
)

export type ListFindingsReportsResponse = v.InferOutput<typeof ListFindingsReportsResponseSchema>

export const ProfileTimeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        start: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The start time of a profile. It is specified using the ISO 8601 format. For example, 2020-06-01T13:15:02.001Z represents 1 millisecond past June 1, 2020 1:15:02 PM UTC.',
            ),
          ),
        ]),
      }),
    ),
    v.description(' Contains the start time of a profile. '),
  ),
  v.metadata({ ref: 'ProfileTime' }),
)

export type ProfileTime = v.InferOutput<typeof ProfileTimeSchema>

export const ProfileTimesSchema = v.pipe(
  v.array(ProfileTimeSchema),
  v.metadata({ ref: 'ProfileTimes' }),
)

export type ProfileTimes = v.InferOutput<typeof ProfileTimesSchema>

export const ListProfileTimesResponseSchema = v.pipe(
  v.pipe(
    v.object({
      nextToken: v.optional(
        v.intersect([
          PaginationTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              'The <code>nextToken</code> value to include in a future <code>ListProfileTimes</code> request. When the results of a <code>ListProfileTimes</code> request exceed <code>maxResults</code>, this value can be used to retrieve the next page of results. This value is <code>null</code> when there are no more results to return. ',
            ),
          ),
        ]),
      ),
      profileTimes: v.intersect([
        ProfileTimesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The list of start times of the available profiles for the aggregation period in the specified time range. ',
          ),
        ),
      ]),
    }),
    v.description('The structure representing the listProfileTimesResponse.'),
  ),
  v.metadata({ ref: 'ListProfileTimesResponse' }),
)

export type ListProfileTimesResponse = v.InferOutput<typeof ListProfileTimesResponseSchema>

export const ProfilingGroupNamesSchema = v.pipe(
  v.array(ProfilingGroupNameSchema),
  v.metadata({ ref: 'ProfilingGroupNames' }),
)

export type ProfilingGroupNames = v.InferOutput<typeof ProfilingGroupNamesSchema>

export const ProfilingGroupDescriptionsSchema = v.pipe(
  v.array(ProfilingGroupDescriptionSchema),
  v.metadata({ ref: 'ProfilingGroupDescriptions' }),
)

export type ProfilingGroupDescriptions = v.InferOutput<typeof ProfilingGroupDescriptionsSchema>

export const ListProfilingGroupsResponseSchema = v.pipe(
  v.pipe(
    v.object({
      nextToken: v.optional(
        v.intersect([
          PaginationTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              'The <code>nextToken</code> value to include in a future <code>ListProfilingGroups</code> request. When the results of a <code>ListProfilingGroups</code> request exceed <code>maxResults</code>, this value can be used to retrieve the next page of results. This value is <code>null</code> when there are no more results to return. ',
            ),
          ),
        ]),
      ),
      profilingGroupNames: v.intersect([
        ProfilingGroupNamesSchema,
        v.pipe(
          v.any(),
          v.description(
            ' A returned list of profiling group names. A list of the names is returned only if <code>includeDescription</code> is <code>false</code>, otherwise a list of <a href="https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_ProfilingGroupDescription.html"> <code>ProfilingGroupDescription</code> </a> objects is returned. ',
          ),
        ),
      ]),
      profilingGroups: v.optional(
        v.intersect([
          ProfilingGroupDescriptionsSchema,
          v.pipe(
            v.any(),
            v.description(
              ' A returned list <a href="https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_ProfilingGroupDescription.html"> <code>ProfilingGroupDescription</code> </a> objects. A list of <a href="https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_ProfilingGroupDescription.html"> <code>ProfilingGroupDescription</code> </a> objects is returned only if <code>includeDescription</code> is <code>true</code>, otherwise a list of profiling group names is returned. ',
            ),
          ),
        ]),
      ),
    }),
    v.description('The structure representing the listProfilingGroupsResponse.'),
  ),
  v.metadata({ ref: 'ListProfilingGroupsResponse' }),
)

export type ListProfilingGroupsResponse = v.InferOutput<typeof ListProfilingGroupsResponseSchema>

export const ListTagsForResourceResponseSchema = v.pipe(
  v.partial(
    v.object({
      tags: v.intersect([
        TagsMapSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The list of tags assigned to the specified resource. This is the list of tags returned in the response. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListTagsForResourceResponse' }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const PostAgentProfileResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('The structure representing the postAgentProfileResponse.'),
  ),
  v.metadata({ ref: 'PostAgentProfileResponse' }),
)

export type PostAgentProfileResponse = v.InferOutput<typeof PostAgentProfileResponseSchema>

export const PutPermissionResponseSchema = v.pipe(
  v.pipe(
    v.object({
      policy: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The JSON-formatted resource-based policy on the profiling group that includes the added permissions. ',
          ),
        ),
      ]),
      revisionId: v.intersect([
        RevisionIdSchema,
        v.pipe(
          v.any(),
          v.description(
            ' A universally unique identifier (UUID) for the revision of the resource-based policy that includes the added permissions. The JSON-formatted policy is in the <code>policy</code> element of the response. ',
          ),
        ),
      ]),
    }),
    v.description('The structure representing the <code>putPermissionResponse</code>.'),
  ),
  v.metadata({ ref: 'PutPermissionResponse' }),
)

export type PutPermissionResponse = v.InferOutput<typeof PutPermissionResponseSchema>

export const PrincipalSchema = v.pipe(v.string(), v.metadata({ ref: 'Principal' }))

export type Principal = v.InferOutput<typeof PrincipalSchema>

export const RemoveNotificationChannelResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        notificationConfiguration: v.intersect([
          NotificationConfigurationSchema,
          v.pipe(
            v.any(),
            v.description('The new notification configuration for this profiling group.'),
          ),
        ]),
      }),
    ),
    v.description('The structure representing the RemoveNotificationChannelResponse.'),
  ),
  v.metadata({ ref: 'RemoveNotificationChannelResponse' }),
)

export type RemoveNotificationChannelResponse = v.InferOutput<
  typeof RemoveNotificationChannelResponseSchema
>

export const RemovePermissionResponseSchema = v.pipe(
  v.pipe(
    v.object({
      policy: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The JSON-formatted resource-based policy on the profiling group after the specified permissions were removed. ',
          ),
        ),
      ]),
      revisionId: v.intersect([
        RevisionIdSchema,
        v.pipe(
          v.any(),
          v.description(
            ' A universally unique identifier (UUID) for the revision of the resource-based policy after the specified permissions were removed. The updated JSON-formatted policy is in the <code>policy</code> element of the response. ',
          ),
        ),
      ]),
    }),
    v.description('The structure representing the <code>removePermissionResponse</code>.'),
  ),
  v.metadata({ ref: 'RemovePermissionResponse' }),
)

export type RemovePermissionResponse = v.InferOutput<typeof RemovePermissionResponseSchema>

export const SubmitFeedbackResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('The structure representing the SubmitFeedbackResponse.'),
  ),
  v.metadata({ ref: 'SubmitFeedbackResponse' }),
)

export type SubmitFeedbackResponse = v.InferOutput<typeof SubmitFeedbackResponseSchema>

export const TagResourceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'TagResourceResponse' }),
)

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UntagResourceResponse' }),
)

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const UpdateProfilingGroupResponseSchema = v.pipe(
  v.pipe(
    v.object({
      profilingGroup: v.intersect([
        ProfilingGroupDescriptionSchema,
        v.pipe(
          v.any(),
          v.description(
            ' A <a href="https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_ProfilingGroupDescription.html"> <code>ProfilingGroupDescription</code> </a> that contains information about the returned updated profiling group. ',
          ),
        ),
      ]),
    }),
    v.description('The structure representing the updateProfilingGroupResponse.'),
  ),
  v.metadata({ ref: 'UpdateProfilingGroupResponse' }),
)

export type UpdateProfilingGroupResponse = v.InferOutput<typeof UpdateProfilingGroupResponseSchema>

export const ActionGroupSchema = v.pipe(
  v.literal('agentPermissions'),
  v.metadata({ ref: 'ActionGroup' }),
)

export type ActionGroup = v.InferOutput<typeof ActionGroupSchema>

export const AddNotificationChannelsRequestSchema = v.pipe(
  v.pipe(
    v.object({
      channels: v.intersect([
        ChannelsSchema,
        v.pipe(
          v.any(),
          v.description('One or 2 channels to report to when anomalies are detected.'),
        ),
      ]),
    }),
    v.description('The structure representing the AddNotificationChannelsRequest.'),
  ),
  v.metadata({ ref: 'AddNotificationChannelsRequest' }),
)

export type AddNotificationChannelsRequest = v.InferOutput<
  typeof AddNotificationChannelsRequestSchema
>

export const AgentParameterFieldSchema = v.pipe(
  v.picklist([
    'SamplingIntervalInMilliseconds',
    'ReportingIntervalInMilliseconds',
    'MinimumTimeForReportingInMilliseconds',
    'MemoryUsageLimitPercent',
    'MaxStackDepth',
  ]),
  v.metadata({ ref: 'AgentParameterField' }),
)

export type AgentParameterField = v.InferOutput<typeof AgentParameterFieldSchema>

export const AgentProfileSchema = v.pipe(v.string(), v.metadata({ ref: 'AgentProfile' }))

export type AgentProfile = v.InferOutput<typeof AgentProfileSchema>

export const AnomalyInstanceIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}/)),
  v.metadata({ ref: 'AnomalyInstanceId' }),
)

export type AnomalyInstanceId = v.InferOutput<typeof AnomalyInstanceIdSchema>

export const FrameMetricsSchema = v.pipe(
  v.array(FrameMetricSchema),
  v.metadata({ ref: 'FrameMetrics' }),
)

export type FrameMetrics = v.InferOutput<typeof FrameMetricsSchema>

export const PeriodSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  v.metadata({ ref: 'Period' }),
)

export type Period = v.InferOutput<typeof PeriodSchema>

export const BatchGetFrameMetricDataRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        frameMetrics: v.intersect([
          FrameMetricsSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The details of the metrics that are used to request a time series of values. The metric includes the name of the frame, the aggregation type to calculate the metric value for the frame, and the thread states to use to get the count for the metric value of the frame.',
            ),
          ),
        ]),
      }),
    ),
    v.description('The structure representing the BatchGetFrameMetricDataRequest.'),
  ),
  v.metadata({ ref: 'BatchGetFrameMetricDataRequest' }),
)

export type BatchGetFrameMetricDataRequest = v.InferOutput<
  typeof BatchGetFrameMetricDataRequestSchema
>

export const ClientTokenSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[\w-]+$/), v.minCodePoints(1), v.maxCodePoints(64)),
  v.metadata({ ref: 'ClientToken' }),
)

export type ClientToken = v.InferOutput<typeof ClientTokenSchema>

export const FleetInstanceIdSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
  v.metadata({ ref: 'FleetInstanceId' }),
)

export type FleetInstanceId = v.InferOutput<typeof FleetInstanceIdSchema>

export const MetadataSchema = v.pipe(
  v.record(v.string(), StringSchema),
  v.metadata({ ref: 'Metadata' }),
)

export type Metadata = v.InferOutput<typeof MetadataSchema>

export const ConfigureAgentRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        fleetInstanceId: v.intersect([
          FleetInstanceIdSchema,
          v.pipe(
            v.any(),
            v.description(
              " A universally unique identifier (UUID) for a profiling instance. For example, if the profiling instance is an Amazon EC2 instance, it is the instance ID. If it is an AWS Fargate container, it is the container's task ID. ",
            ),
          ),
        ]),
        metadata: v.intersect([
          MetadataSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p> Metadata captured about the compute platform the agent is running on. It includes information about sampling and reporting. The valid fields are:</p> <ul> <li> <p> <code>COMPUTE_PLATFORM</code> - The compute platform on which the agent is running </p> </li> <li> <p> <code>AGENT_ID</code> - The ID for an agent instance. </p> </li> <li> <p> <code>AWS_REQUEST_ID</code> - The AWS request ID of a Lambda invocation. </p> </li> <li> <p> <code>EXECUTION_ENVIRONMENT</code> - The execution environment a Lambda function is running on. </p> </li> <li> <p> <code>LAMBDA_FUNCTION_ARN</code> - The Amazon Resource Name (ARN) that is used to invoke a Lambda function. </p> </li> <li> <p> <code>LAMBDA_MEMORY_LIMIT_IN_MB</code> - The memory allocated to a Lambda function. </p> </li> <li> <p> <code>LAMBDA_REMAINING_TIME_IN_MILLISECONDS</code> - The time in milliseconds before execution of a Lambda function times out. </p> </li> <li> <p> <code>LAMBDA_TIME_GAP_BETWEEN_INVOKES_IN_MILLISECONDS</code> - The time in milliseconds between two invocations of a Lambda function. </p> </li> <li> <p> <code>LAMBDA_PREVIOUS_EXECUTION_TIME_IN_MILLISECONDS</code> - The time in milliseconds for the previous Lambda invocation. </p> </li> </ul>',
            ),
          ),
        ]),
      }),
    ),
    v.description('The structure representing the configureAgentRequest.'),
  ),
  v.metadata({ ref: 'ConfigureAgentRequest' }),
)

export type ConfigureAgentRequest = v.InferOutput<typeof ConfigureAgentRequestSchema>

export const CreateProfilingGroupRequestSchema = v.pipe(
  v.pipe(
    v.object({
      agentOrchestrationConfig: v.optional(
        v.intersect([
          AgentOrchestrationConfigSchema,
          v.pipe(
            v.any(),
            v.description(
              ' Specifies whether profiling is enabled or disabled for the created profiling group. ',
            ),
          ),
        ]),
      ),
      computePlatform: v.optional(
        v.intersect([
          ComputePlatformSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The compute platform of the profiling group. Use <code>AWSLambda</code> if your application runs on AWS Lambda. Use <code>Default</code> if your application runs on a compute platform that is not AWS Lambda, such an Amazon EC2 instance, an on-premises server, or a different platform. If not specified, <code>Default</code> is used. ',
            ),
          ),
        ]),
      ),
      profilingGroupName: v.intersect([
        ProfilingGroupNameSchema,
        v.pipe(v.any(), v.description('The name of the profiling group to create.')),
      ]),
      tags: v.optional(
        v.intersect([
          TagsMapSchema,
          v.pipe(v.any(), v.description(' A list of tags to add to the created profiling group. ')),
        ]),
      ),
    }),
    v.description('The structure representing the createProfiliingGroupRequest.'),
  ),
  v.metadata({ ref: 'CreateProfilingGroupRequest' }),
)

export type CreateProfilingGroupRequest = v.InferOutput<typeof CreateProfilingGroupRequestSchema>

export const DeleteProfilingGroupRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('The structure representing the deleteProfilingGroupRequest.'),
  ),
  v.metadata({ ref: 'DeleteProfilingGroupRequest' }),
)

export type DeleteProfilingGroupRequest = v.InferOutput<typeof DeleteProfilingGroupRequestSchema>

export const DescribeProfilingGroupRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('The structure representing the describeProfilingGroupRequest.'),
  ),
  v.metadata({ ref: 'DescribeProfilingGroupRequest' }),
)

export type DescribeProfilingGroupRequest = v.InferOutput<
  typeof DescribeProfilingGroupRequestSchema
>

export const MaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
  v.metadata({ ref: 'MaxResults' }),
)

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const GetFindingsReportAccountSummaryRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('The structure representing the GetFindingsReportAccountSummaryRequest.'),
  ),
  v.metadata({ ref: 'GetFindingsReportAccountSummaryRequest' }),
)

export type GetFindingsReportAccountSummaryRequest = v.InferOutput<
  typeof GetFindingsReportAccountSummaryRequestSchema
>

export const GetNotificationConfigurationRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('The structure representing the GetNotificationConfigurationRequest.'),
  ),
  v.metadata({ ref: 'GetNotificationConfigurationRequest' }),
)

export type GetNotificationConfigurationRequest = v.InferOutput<
  typeof GetNotificationConfigurationRequestSchema
>

export const GetPolicyRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(' The structure representing the <code>getPolicyRequest</code>. '),
  ),
  v.metadata({ ref: 'GetPolicyRequest' }),
)

export type GetPolicyRequest = v.InferOutput<typeof GetPolicyRequestSchema>

export const MaxDepthSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10000)),
  v.metadata({ ref: 'MaxDepth' }),
)

export type MaxDepth = v.InferOutput<typeof MaxDepthSchema>

export const GetProfileRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('The structure representing the getProfileRequest.'),
  ),
  v.metadata({ ref: 'GetProfileRequest' }),
)

export type GetProfileRequest = v.InferOutput<typeof GetProfileRequestSchema>

export const LocaleSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'BCP47 language code. Supported locales: de-DE, en-GB, en-US, es-ES, fr-FR, it-IT, ja-JP, ko-KR, pt-BR, zh-CN, zh-TW',
    ),
  ),
  v.metadata({ ref: 'Locale' }),
)

export type Locale = v.InferOutput<typeof LocaleSchema>

export const GetRecommendationsRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('The structure representing the GetRecommendationsRequest.'),
  ),
  v.metadata({ ref: 'GetRecommendationsRequest' }),
)

export type GetRecommendationsRequest = v.InferOutput<typeof GetRecommendationsRequestSchema>

export const ListFindingsReportsRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('The structure representing the ListFindingsReportsRequest.'),
  ),
  v.metadata({ ref: 'ListFindingsReportsRequest' }),
)

export type ListFindingsReportsRequest = v.InferOutput<typeof ListFindingsReportsRequestSchema>

export const OrderBySchema = v.pipe(
  v.picklist(['TimestampDescending', 'TimestampAscending']),
  v.metadata({ ref: 'OrderBy' }),
)

export type OrderBy = v.InferOutput<typeof OrderBySchema>

export const ListProfileTimesRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('The structure representing the listProfileTimesRequest.'),
  ),
  v.metadata({ ref: 'ListProfileTimesRequest' }),
)

export type ListProfileTimesRequest = v.InferOutput<typeof ListProfileTimesRequestSchema>

export const ListProfilingGroupsRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('The structure representing the listProfilingGroupsRequest.'),
  ),
  v.metadata({ ref: 'ListProfilingGroupsRequest' }),
)

export type ListProfilingGroupsRequest = v.InferOutput<typeof ListProfilingGroupsRequestSchema>

export const ListTagsForResourceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListTagsForResourceRequest' }),
)

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const MetadataFieldSchema = v.pipe(
  v.picklist([
    'ComputePlatform',
    'AgentId',
    'AwsRequestId',
    'ExecutionEnvironment',
    'LambdaFunctionArn',
    'LambdaMemoryLimitInMB',
    'LambdaRemainingTimeInMilliseconds',
    'LambdaTimeGapBetweenInvokesInMilliseconds',
    'LambdaPreviousExecutionTimeInMilliseconds',
  ]),
  v.metadata({ ref: 'MetadataField' }),
)

export type MetadataField = v.InferOutput<typeof MetadataFieldSchema>

export const PostAgentProfileRequestSchema = v.pipe(
  v.pipe(
    v.object({
      agentProfile: v.intersect([
        AgentProfileSchema,
        v.pipe(v.any(), v.description(' The submitted profiling data. ')),
      ]),
    }),
    v.description('The structure representing the postAgentProfileRequest.'),
  ),
  v.metadata({ ref: 'PostAgentProfileRequest' }),
)

export type PostAgentProfileRequest = v.InferOutput<typeof PostAgentProfileRequestSchema>

export const PrincipalsSchema = v.pipe(
  v.pipe(v.array(PrincipalSchema), v.minLength(1), v.maxLength(50)),
  v.metadata({ ref: 'Principals' }),
)

export type Principals = v.InferOutput<typeof PrincipalsSchema>

export const PutPermissionRequestSchema = v.pipe(
  v.pipe(
    v.object({
      principals: v.intersect([
        PrincipalsSchema,
        v.pipe(
          v.any(),
          v.description(
            ' A list ARNs for the roles and users you want to grant access to the profiling group. Wildcards are not are supported in the ARNs. ',
          ),
        ),
      ]),
      revisionId: v.optional(
        v.intersect([
          RevisionIdSchema,
          v.pipe(
            v.any(),
            v.description(
              ' A universally unique identifier (UUID) for the revision of the policy you are adding to the profiling group. Do not specify this when you add permissions to a profiling group for the first time. If a policy already exists on the profiling group, you must specify the <code>revisionId</code>. ',
            ),
          ),
        ]),
      ),
    }),
    v.description('The structure representing the <code>putPermissionRequest</code>.'),
  ),
  v.metadata({ ref: 'PutPermissionRequest' }),
)

export type PutPermissionRequest = v.InferOutput<typeof PutPermissionRequestSchema>

export const RemoveNotificationChannelRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('The structure representing the RemoveNotificationChannelRequest.'),
  ),
  v.metadata({ ref: 'RemoveNotificationChannelRequest' }),
)

export type RemoveNotificationChannelRequest = v.InferOutput<
  typeof RemoveNotificationChannelRequestSchema
>

export const RemovePermissionRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      ' <pre><code> The structure representing the &lt;code&gt;removePermissionRequest&lt;/code&gt;.&lt;/p&gt; </code></pre>',
    ),
  ),
  v.metadata({ ref: 'RemovePermissionRequest' }),
)

export type RemovePermissionRequest = v.InferOutput<typeof RemovePermissionRequestSchema>

export const SubmitFeedbackRequestSchema = v.pipe(
  v.pipe(
    v.object({
      comment: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('Optional feedback about this anomaly.')),
        ]),
      ),
      type: v.intersect([
        FeedbackTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The feedback tpye. Thee are two valid values, <code>Positive</code> and <code>Negative</code>. ',
          ),
        ),
      ]),
    }),
    v.description('The structure representing the SubmitFeedbackRequest.'),
  ),
  v.metadata({ ref: 'SubmitFeedbackRequest' }),
)

export type SubmitFeedbackRequest = v.InferOutput<typeof SubmitFeedbackRequestSchema>

export const TagKeysSchema = v.pipe(v.array(StringSchema), v.metadata({ ref: 'TagKeys' }))

export type TagKeys = v.InferOutput<typeof TagKeysSchema>

export const TagResourceRequestSchema = v.pipe(
  v.object({
    tags: v.intersect([
      TagsMapSchema,
      v.pipe(
        v.any(),
        v.description(' The list of tags that are added to the specified resource. '),
      ),
    ]),
  }),
  v.metadata({ ref: 'TagResourceRequest' }),
)

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UntagResourceRequest' }),
)

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateProfilingGroupRequestSchema = v.pipe(
  v.pipe(
    v.object({
      agentOrchestrationConfig: v.intersect([
        AgentOrchestrationConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Specifies whether profiling is enabled or disabled for a profiling group. ',
          ),
        ),
      ]),
    }),
    v.description('The structure representing the updateProfilingGroupRequest.'),
  ),
  v.metadata({ ref: 'UpdateProfilingGroupRequest' }),
)

export type UpdateProfilingGroupRequest = v.InferOutput<typeof UpdateProfilingGroupRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(v.string())
export const XAmzDateParamsSchema = resolver(v.string())
export const XAmzAlgorithmParamsSchema = resolver(v.string())
export const XAmzCredentialParamsSchema = resolver(v.string())
export const XAmzSecurityTokenParamsSchema = resolver(v.string())
export const XAmzSignatureParamsSchema = resolver(v.string())
export const XAmzSignedHeadersParamsSchema = resolver(v.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
