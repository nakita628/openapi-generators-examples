import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const EventPublisherSchema = z.literal('AnomalyDetection')

export type EventPublisher = z.infer<typeof EventPublisherSchema>

export const EventPublishersSchema = z.array(EventPublisherSchema).length(1)

export type EventPublishers = z.infer<typeof EventPublishersSchema>

export const ChannelIdSchema = z
  .string()
  .regex(/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}/)

export type ChannelId = z.infer<typeof ChannelIdSchema>

export const ChannelUriSchema = z
  .string()
  .meta({
    description:
      'Channel URI uniquely identifies a Notification Channel. TopicArn is the uri for an SNS channel, emailId is uri for an email channel etc. Currently we only support SNS channels and thus required to be an ARN',
  })

export type ChannelUri = z.infer<typeof ChannelUriSchema>

export const ChannelSchema = z
  .object({
    eventPublishers: z.intersection(
      EventPublishersSchema,
      z
        .any()
        .meta({
          description:
            'List of publishers for different type of events that may be detected in an application from the profile. Anomaly detection is the only event publisher in Profiler.',
        }),
    ),
    id: z
      .intersection(
        ChannelIdSchema,
        z
          .any()
          .meta({
            description:
              'Unique identifier for each <code>Channel</code> in the notification configuration of a Profiling Group. A random UUID for channelId is used when adding a channel to the notification configuration if not specified in the request.',
          }),
      )
      .exactOptional(),
    uri: z.intersection(
      ChannelUriSchema,
      z
        .any()
        .meta({
          description:
            'Unique arn of the resource to be used for notifications. We support a valid SNS topic arn as a channel uri.',
        }),
    ),
  })
  .meta({
    description:
      'Notification medium for users to get alerted for events that occur in application profile. We support SNS topic as a notification channel.',
  })

export type Channel = z.infer<typeof ChannelSchema>

export const ChannelsSchema = z.array(ChannelSchema).min(1).max(2)

export type Channels = z.infer<typeof ChannelsSchema>

export const NotificationConfigurationSchema = z
  .object({
    channels: z
      .intersection(
        ChannelsSchema,
        z
          .any()
          .meta({
            description:
              'List of up to two channels to be used for sending notifications for events detected from the application profile.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The configuration for notifications stored for each profiling group. This includes up to to two channels and a list of event publishers associated with each channel.',
  })

export type NotificationConfiguration = z.infer<typeof NotificationConfigurationSchema>

export const AddNotificationChannelsResponseSchema = z
  .object({
    notificationConfiguration: z
      .intersection(
        NotificationConfigurationSchema,
        z
          .any()
          .meta({ description: 'The new notification configuration for this profiling group.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The structure representing the AddNotificationChannelsResponse.' })

export type AddNotificationChannelsResponse = z.infer<typeof AddNotificationChannelsResponseSchema>

export const ServiceQuotaExceededExceptionSchema = z.any()

export type ServiceQuotaExceededException = z.infer<typeof ServiceQuotaExceededExceptionSchema>

export const InternalServerExceptionSchema = z.any()

export type InternalServerException = z.infer<typeof InternalServerExceptionSchema>

export const ConflictExceptionSchema = z.any()

export type ConflictException = z.infer<typeof ConflictExceptionSchema>

export const ValidationExceptionSchema = z.any()

export type ValidationException = z.infer<typeof ValidationExceptionSchema>

export const ThrottlingExceptionSchema = z.any()

export type ThrottlingException = z.infer<typeof ThrottlingExceptionSchema>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const TimestampSchema = z.iso.datetime({ offset: true })

export type Timestamp = z.infer<typeof TimestampSchema>

export const TimestampStructureSchema = z
  .object({
    value: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            ' A <code>Timestamp</code>. This is specified using the ISO 8601 format. For example, 2020-06-01T13:15:02.001Z represents 1 millisecond past June 1, 2020 1:15:02 PM UTC. ',
        }),
    ),
  })
  .meta({
    description:
      ' A data type that contains a <code>Timestamp</code> object. This is specified using the ISO 8601 format. For example, 2020-06-01T13:15:02.001Z represents 1 millisecond past June 1, 2020 1:15:02 PM UTC. ',
  })

export type TimestampStructure = z.infer<typeof TimestampStructureSchema>

export const ListOfTimestampsSchema = z.array(TimestampStructureSchema)

export type ListOfTimestamps = z.infer<typeof ListOfTimestampsSchema>

export const StringSchema = z.string()

export type String = z.infer<typeof StringSchema>

export const ThreadStatesSchema = z.array(StringSchema)

export type ThreadStates = z.infer<typeof ThreadStatesSchema>

export const MetricTypeSchema = z.literal('AggregatedRelativeTotalTime')

export type MetricType = z.infer<typeof MetricTypeSchema>

export const FrameMetricSchema = z
  .object({
    frameName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            ' Name of the method common across the multiple occurrences of a frame in an application profile.',
        }),
    ),
    threadStates: z.intersection(
      ThreadStatesSchema,
      z
        .any()
        .meta({
          description:
            'List of application runtime thread states used to get the counts for a frame a derive a metric value.',
        }),
    ),
    type: z.intersection(
      MetricTypeSchema,
      z
        .any()
        .meta({
          description:
            ' A type of aggregation that specifies how a metric for a frame is analyzed. The supported value <code>AggregatedRelativeTotalTime</code> is an aggregation of the metric value for one frame that is calculated across the occurrences of all frames in a profile. ',
        }),
    ),
  })
  .meta({
    description:
      ' The frame name, metric type, and thread states. These are used to derive the value of the metric for the frame.',
  })

export type FrameMetric = z.infer<typeof FrameMetricSchema>

export const FrameMetricValueSchema = z.number()

export type FrameMetricValue = z.infer<typeof FrameMetricValueSchema>

export const FrameMetricValuesSchema = z.array(FrameMetricValueSchema)

export type FrameMetricValues = z.infer<typeof FrameMetricValuesSchema>

export const FrameMetricDatumSchema = z
  .object({
    frameMetric: FrameMetricSchema,
    values: z.intersection(
      FrameMetricValuesSchema,
      z.any().meta({ description: ' A list of values that are associated with a frame metric. ' }),
    ),
  })
  .meta({ description: ' Information about a frame metric and its values. ' })

export type FrameMetricDatum = z.infer<typeof FrameMetricDatumSchema>

export const FrameMetricDataSchema = z.array(FrameMetricDatumSchema)

export type FrameMetricData = z.infer<typeof FrameMetricDataSchema>

export const AggregationPeriodSchema = z.enum(['PT5M', 'PT1H', 'P1D'])

export type AggregationPeriod = z.infer<typeof AggregationPeriodSchema>

export const UnprocessedEndTimeMapSchema = z.record(z.string(), ListOfTimestampsSchema)

export type UnprocessedEndTimeMap = z.infer<typeof UnprocessedEndTimeMapSchema>

export const BatchGetFrameMetricDataResponseSchema = z
  .object({
    endTime: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            ' The end time of the time period for the returned time series values. This is specified using the ISO 8601 format. For example, 2020-06-01T13:15:02.001Z represents 1 millisecond past June 1, 2020 1:15:02 PM UTC. ',
        }),
    ),
    endTimes: z.intersection(
      ListOfTimestampsSchema,
      z
        .any()
        .meta({
          description:
            ' List of instances, or time steps, in the time series. For example, if the <code>period</code> is one day (<code>PT24H)</code>), and the <code>resolution</code> is five minutes (<code>PT5M</code>), then there are 288 <code>endTimes</code> in the list that are each five minutes appart. ',
        }),
    ),
    frameMetricData: z.intersection(
      FrameMetricDataSchema,
      z
        .any()
        .meta({
          description:
            'Details of the metrics to request a time series of values. The metric includes the name of the frame, the aggregation type to calculate the metric value for the frame, and the thread states to use to get the count for the metric value of the frame.',
        }),
    ),
    resolution: z.intersection(
      AggregationPeriodSchema,
      z
        .any()
        .meta({
          description:
            '<p>Resolution or granularity of the profile data used to generate the time series. This is the value used to jump through time steps in a time series. There are 3 valid values. </p> <ul> <li> <p> <code>P1D</code> — 1 day </p> </li> <li> <p> <code>PT1H</code> — 1 hour </p> </li> <li> <p> <code>PT5M</code> — 5 minutes </p> </li> </ul>',
        }),
    ),
    startTime: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            ' The start time of the time period for the returned time series values. This is specified using the ISO 8601 format. For example, 2020-06-01T13:15:02.001Z represents 1 millisecond past June 1, 2020 1:15:02 PM UTC. ',
        }),
    ),
    unprocessedEndTimes: z.intersection(
      UnprocessedEndTimeMapSchema,
      z
        .any()
        .meta({
          description:
            'List of instances which remained unprocessed. This will create a missing time step in the list of end times.',
        }),
    ),
  })
  .meta({ description: 'The structure representing the BatchGetFrameMetricDataResponse.' })

export type BatchGetFrameMetricDataResponse = z.infer<typeof BatchGetFrameMetricDataResponseSchema>

export const AgentParametersSchema = z.record(z.string(), StringSchema)

export type AgentParameters = z.infer<typeof AgentParametersSchema>

export const IntegerSchema = z.int()

export type Integer = z.infer<typeof IntegerSchema>

export const BooleanSchema = z.boolean()

export type Boolean = z.infer<typeof BooleanSchema>

export const AgentConfigurationSchema = z
  .object({
    agentParameters: z
      .intersection(
        AgentParametersSchema,
        z
          .any()
          .meta({
            description:
              '<p> Parameters used by the profiler. The valid parameters are: </p> <ul> <li> <p> <code>MaxStackDepth</code> - The maximum depth of the stacks in the code that is represented in the profile. For example, if CodeGuru Profiler finds a method <code>A</code>, which calls method <code>B</code>, which calls method <code>C</code>, which calls method <code>D</code>, then the depth is 4. If the <code>maxDepth</code> is set to 2, then the profiler evaluates <code>A</code> and <code>B</code>. </p> </li> <li> <p> <code>MemoryUsageLimitPercent</code> - The percentage of memory that is used by the profiler.</p> </li> <li> <p> <code>MinimumTimeForReportingInMilliseconds</code> - The minimum time in milliseconds between sending reports. </p> </li> <li> <p> <code>ReportingIntervalInMilliseconds</code> - The reporting interval in milliseconds used to report profiles. </p> </li> <li> <p> <code>SamplingIntervalInMilliseconds</code> - The sampling interval in milliseconds that is used to profile samples. </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    periodInSeconds: z.intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            ' How long a profiling agent should send profiling data using <a href="https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_ConfigureAgent.html"> <code>ConfigureAgent</code> </a>. For example, if this is set to 300, the profiling agent calls <a href="https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_ConfigureAgent.html"> <code>ConfigureAgent</code> </a> every 5 minutes to submit the profiled data collected during that period. ',
        }),
    ),
    shouldProfile: z.intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            ' A <code>Boolean</code> that specifies whether the profiling agent collects profiling data or not. Set to <code>true</code> to enable profiling. ',
        }),
    ),
  })
  .meta({
    description:
      ' The response of <a href="https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_ConfigureAgent.html"> <code>ConfigureAgent</code> </a> that specifies if an agent profiles or not and for how long to return profiling data. ',
  })

export type AgentConfiguration = z.infer<typeof AgentConfigurationSchema>

export const ConfigureAgentResponseSchema = z
  .object({
    configuration: z.intersection(
      AgentConfigurationSchema,
      z
        .any()
        .meta({
          description:
            ' An <a href="https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_AgentConfiguration.html"> <code>AgentConfiguration</code> </a> object that specifies if an agent profiles or not and for how long to return profiling data. ',
        }),
    ),
  })
  .meta({ description: 'The structure representing the configureAgentResponse.' })

export type ConfigureAgentResponse = z.infer<typeof ConfigureAgentResponseSchema>

export const AgentOrchestrationConfigSchema = z
  .object({
    profilingEnabled: z.intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            ' A <code>Boolean</code> that specifies whether the profiling agent collects profiling data or not. Set to <code>true</code> to enable profiling. ',
        }),
    ),
  })
  .meta({
    description:
      ' Specifies whether profiling is enabled or disabled for a profiling group. It is used by <a href="https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_ConfigureAgent.html"> <code>ConfigureAgent</code> </a> to enable or disable profiling for a profiling group. ',
  })

export type AgentOrchestrationConfig = z.infer<typeof AgentOrchestrationConfigSchema>

export const ProfilingGroupArnSchema = z.string()

export type ProfilingGroupArn = z.infer<typeof ProfilingGroupArnSchema>

export const ComputePlatformSchema = z.enum(['Default', 'AWSLambda'])

export type ComputePlatform = z.infer<typeof ComputePlatformSchema>

export const ProfilingGroupNameSchema = z
  .string()
  .regex(/^[\w-]+$/)
  .min(1)
  .max(255)

export type ProfilingGroupName = z.infer<typeof ProfilingGroupNameSchema>

export const AggregatedProfileTimeSchema = z
  .object({
    period: z
      .intersection(
        AggregationPeriodSchema,
        z
          .any()
          .meta({
            description:
              '<p> The aggregation period. This indicates the period during which an aggregation profile collects posted agent profiles for a profiling group. Use one of three valid durations that are specified using the ISO 8601 format. </p> <ul> <li> <p> <code>P1D</code> — 1 day </p> </li> <li> <p> <code>PT1H</code> — 1 hour </p> </li> <li> <p> <code>PT5M</code> — 5 minutes </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    start: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              '<p> The time that aggregation of posted agent profiles for a profiling group starts. The aggregation profile contains profiles posted by the agent starting at this time for an aggregation period specified by the <code>period</code> property of the <code>AggregatedProfileTime</code> object. </p> <p> Specify <code>start</code> using the ISO 8601 format. For example, 2020-06-01T13:15:02.001Z represents 1 millisecond past June 1, 2020 1:15:02 PM UTC. </p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Specifies the aggregation period and aggregation start time for an aggregated profile. An aggregated profile is used to collect posted agent profiles during an aggregation period. There are three possible aggregation periods (1 day, 1 hour, or 5 minutes). ',
  })

export type AggregatedProfileTime = z.infer<typeof AggregatedProfileTimeSchema>

export const ProfilingStatusSchema = z
  .object({
    latestAgentOrchestratedAt: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The date and time when the profiling agent most recently pinged back. Specify using the ISO 8601 format. For example, 2020-06-01T13:15:02.001Z represents 1 millisecond past June 1, 2020 1:15:02 PM UTC.',
          }),
      )
      .exactOptional(),
    latestAgentProfileReportedAt: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The date and time when the most recent profile was received. Specify using the ISO 8601 format. For example, 2020-06-01T13:15:02.001Z represents 1 millisecond past June 1, 2020 1:15:02 PM UTC.',
          }),
      )
      .exactOptional(),
    latestAggregatedProfile: z
      .intersection(
        AggregatedProfileTimeSchema,
        z
          .any()
          .meta({
            description:
              ' An <a href="https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_AggregatedProfileTime.html"> <code>AggregatedProfileTime</code> </a> object that contains the aggregation period and start time for an aggregated profile. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Profiling status includes information about the last time a profile agent pinged back, the last time a profile was received, and the aggregation period and start time for the most recent aggregated profile. ',
  })

export type ProfilingStatus = z.infer<typeof ProfilingStatusSchema>

export const TagsMapSchema = z.record(z.string(), StringSchema)

export type TagsMap = z.infer<typeof TagsMapSchema>

export const ProfilingGroupDescriptionSchema = z
  .object({
    agentOrchestrationConfig: z
      .intersection(
        AgentOrchestrationConfigSchema,
        z
          .any()
          .meta({
            description:
              ' An <a href="https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_AgentOrchestrationConfig.html"> <code>AgentOrchestrationConfig</code> </a> object that indicates if the profiling group is enabled for profiled or not. ',
          }),
      )
      .exactOptional(),
    arn: z
      .intersection(
        ProfilingGroupArnSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) identifying the profiling group resource.',
          }),
      )
      .exactOptional(),
    computePlatform: z
      .intersection(
        ComputePlatformSchema,
        z
          .any()
          .meta({
            description:
              ' The compute platform of the profiling group. If it is set to <code>AWSLambda</code>, then the profiled application runs on AWS Lambda. If it is set to <code>Default</code>, then the profiled application runs on a compute platform that is not AWS Lambda, such an Amazon EC2 instance, an on-premises server, or a different platform. The default is <code>Default</code>. ',
          }),
      )
      .exactOptional(),
    createdAt: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The time when the profiling group was created. Specify using the ISO 8601 format. For example, 2020-06-01T13:15:02.001Z represents 1 millisecond past June 1, 2020 1:15:02 PM UTC. ',
          }),
      )
      .exactOptional(),
    name: z
      .intersection(
        ProfilingGroupNameSchema,
        z.any().meta({ description: 'The name of the profiling group.' }),
      )
      .exactOptional(),
    profilingStatus: z
      .intersection(
        ProfilingStatusSchema,
        z
          .any()
          .meta({
            description:
              ' A <a href="https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_ProfilingStatus.html"> <code>ProfilingStatus</code> </a> object that includes information about the last time a profile agent pinged back, the last time a profile was received, and the aggregation period and start time for the most recent aggregated profile. ',
          }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagsMapSchema,
        z.any().meta({ description: ' A list of the tags that belong to this profiling group. ' }),
      )
      .exactOptional(),
    updatedAt: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              ' The date and time when the profiling group was last updated. Specify using the ISO 8601 format. For example, 2020-06-01T13:15:02.001Z represents 1 millisecond past June 1, 2020 1:15:02 PM UTC. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' Contains information about a profiling group. ' })

export type ProfilingGroupDescription = z.infer<typeof ProfilingGroupDescriptionSchema>

export const CreateProfilingGroupResponseSchema = z
  .object({
    profilingGroup: z.intersection(
      ProfilingGroupDescriptionSchema,
      z
        .any()
        .meta({
          description:
            ' The returned <a href="https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_ProfilingGroupDescription.html"> <code>ProfilingGroupDescription</code> </a> object that contains information about the created profiling group. ',
        }),
    ),
  })
  .meta({ description: 'The structure representing the createProfilingGroupResponse.' })

export type CreateProfilingGroupResponse = z.infer<typeof CreateProfilingGroupResponseSchema>

export const DeleteProfilingGroupResponseSchema = z
  .object({})
  .meta({ description: 'The structure representing the deleteProfilingGroupResponse.' })

export type DeleteProfilingGroupResponse = z.infer<typeof DeleteProfilingGroupResponseSchema>

export const DescribeProfilingGroupResponseSchema = z
  .object({
    profilingGroup: z.intersection(
      ProfilingGroupDescriptionSchema,
      z
        .any()
        .meta({
          description:
            ' The returned <a href="https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_ProfilingGroupDescription.html"> <code>ProfilingGroupDescription</code> </a> object that contains information about the requested profiling group. ',
        }),
    ),
  })
  .meta({ description: 'The structure representing the describeProfilingGroupResponse.' })

export type DescribeProfilingGroupResponse = z.infer<typeof DescribeProfilingGroupResponseSchema>

export const PaginationTokenSchema = z
  .string()
  .regex(/^[\w-]+$/)
  .min(1)
  .max(64)

export type PaginationToken = z.infer<typeof PaginationTokenSchema>

export const FindingsReportIdSchema = z
  .string()
  .regex(/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}/)

export type FindingsReportId = z.infer<typeof FindingsReportIdSchema>

export const FindingsReportSummarySchema = z
  .object({
    id: z
      .intersection(
        FindingsReportIdSchema,
        z
          .any()
          .meta({
            description: 'The universally unique identifier (UUID) of the recommendation report.',
          }),
      )
      .exactOptional(),
    profileEndTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              ' The end time of the period during which the metric is flagged as anomalous. This is specified using the ISO 8601 format. For example, 2020-06-01T13:15:02.001Z represents 1 millisecond past June 1, 2020 1:15:02 PM UTC. ',
          }),
      )
      .exactOptional(),
    profileStartTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The start time of the profile the analysis data is about. This is specified using the ISO 8601 format. For example, 2020-06-01T13:15:02.001Z represents 1 millisecond past June 1, 2020 1:15:02 PM UTC.',
          }),
      )
      .exactOptional(),
    profilingGroupName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the profiling group that is associated with the analysis data.',
          }),
      )
      .exactOptional(),
    totalNumberOfFindings: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The total number of different recommendations that were found by the analysis.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Information about potential recommendations that might be created from the analysis of profiling data. ',
  })

export type FindingsReportSummary = z.infer<typeof FindingsReportSummarySchema>

export const FindingsReportSummariesSchema = z.array(FindingsReportSummarySchema)

export type FindingsReportSummaries = z.infer<typeof FindingsReportSummariesSchema>

export const GetFindingsReportAccountSummaryResponseSchema = z
  .object({
    nextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({
            description:
              'The <code>nextToken</code> value to include in a future <code>GetFindingsReportAccountSummary</code> request. When the results of a <code>GetFindingsReportAccountSummary</code> request exceed <code>maxResults</code>, this value can be used to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
          }),
      )
      .exactOptional(),
    reportSummaries: z.intersection(
      FindingsReportSummariesSchema,
      z
        .any()
        .meta({
          description:
            'The return list of <a href="https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_FindingsReportSummary.html"> <code>FindingsReportSummary</code> </a> objects taht contain summaries of analysis results for all profiling groups in your AWS account.',
        }),
    ),
  })
  .meta({ description: 'The structure representing the GetFindingsReportAccountSummaryResponse.' })

export type GetFindingsReportAccountSummaryResponse = z.infer<
  typeof GetFindingsReportAccountSummaryResponseSchema
>

export const GetNotificationConfigurationResponseSchema = z
  .object({
    notificationConfiguration: z.intersection(
      NotificationConfigurationSchema,
      z
        .any()
        .meta({ description: 'The current notification configuration for this profiling group.' }),
    ),
  })
  .meta({ description: 'The structure representing the GetNotificationConfigurationResponse.' })

export type GetNotificationConfigurationResponse = z.infer<
  typeof GetNotificationConfigurationResponseSchema
>

export const RevisionIdSchema = z
  .string()
  .regex(/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}/)

export type RevisionId = z.infer<typeof RevisionIdSchema>

export const GetPolicyResponseSchema = z
  .object({
    policy: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The JSON-formatted resource-based policy attached to the <code>ProfilingGroup</code>.',
        }),
    ),
    revisionId: z.intersection(
      RevisionIdSchema,
      z
        .any()
        .meta({
          description: 'A unique identifier for the current revision of the returned policy.',
        }),
    ),
  })
  .meta({ description: 'The structure representing the <code>getPolicyResponse</code>.' })

export type GetPolicyResponse = z.infer<typeof GetPolicyResponseSchema>

export const AggregatedProfileSchema = z.string()

export type AggregatedProfile = z.infer<typeof AggregatedProfileSchema>

export const GetProfileResponseSchema = z
  .object({
    profile: z.intersection(
      AggregatedProfileSchema,
      z.any().meta({ description: 'Information about the profile.' }),
    ),
  })
  .meta({ description: 'The structure representing the getProfileResponse.' })

export type GetProfileResponse = z.infer<typeof GetProfileResponseSchema>

export const FeedbackTypeSchema = z.enum(['Positive', 'Negative'])

export type FeedbackType = z.infer<typeof FeedbackTypeSchema>

export const UserFeedbackSchema = z
  .object({
    type: z.intersection(
      FeedbackTypeSchema,
      z
        .any()
        .meta({
          description:
            'Optional <code>Positive</code> or <code>Negative</code> feedback submitted by the user about whether the recommendation is useful or not.',
        }),
    ),
  })
  .meta({
    description:
      'Feedback that can be submitted for each instance of an anomaly by the user. Feedback is be used for improvements in generating recommendations for the application.',
  })

export type UserFeedback = z.infer<typeof UserFeedbackSchema>

export const AnomalyInstanceSchema = z
  .object({
    endTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              ' The end time of the period during which the metric is flagged as anomalous. This is specified using the ISO 8601 format. For example, 2020-06-01T13:15:02.001Z represents 1 millisecond past June 1, 2020 1:15:02 PM UTC. ',
          }),
      )
      .exactOptional(),
    id: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            ' The universally unique identifier (UUID) of an instance of an anomaly in a metric. ',
        }),
    ),
    startTime: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            ' The start time of the period during which the metric is flagged as anomalous. This is specified using the ISO 8601 format. For example, 2020-06-01T13:15:02.001Z represents 1 millisecond past June 1, 2020 1:15:02 PM UTC. ',
        }),
    ),
    userFeedback: z
      .intersection(
        UserFeedbackSchema,
        z
          .any()
          .meta({
            description: 'Feedback type on a specific instance of anomaly submitted by the user.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The specific duration in which the metric is flagged as anomalous.' })

export type AnomalyInstance = z.infer<typeof AnomalyInstanceSchema>

export const AnomalyInstancesSchema = z.array(AnomalyInstanceSchema)

export type AnomalyInstances = z.infer<typeof AnomalyInstancesSchema>

export const StringsSchema = z.array(StringSchema)

export type Strings = z.infer<typeof StringsSchema>

export const MetricSchema = z
  .object({
    frameName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            ' The name of the method that appears as a frame in any stack in a profile. ',
        }),
    ),
    threadStates: z.intersection(
      StringsSchema,
      z
        .any()
        .meta({
          description:
            ' The list of application runtime thread states that is used to calculate the metric value for the frame. ',
        }),
    ),
    type: z.intersection(
      MetricTypeSchema,
      z
        .any()
        .meta({
          description:
            ' A type that specifies how a metric for a frame is analyzed. The supported value <code>AggregatedRelativeTotalTime</code> is an aggregation of the metric value for one frame that is calculated across the occurences of all frames in a profile.',
        }),
    ),
  })
  .meta({
    description:
      ' Details about the metric that the analysis used when it detected the anomaly. The metric what is analyzed to create recommendations. It includes the name of the frame that was analyzed and the type and thread states used to derive the metric value for that frame. ',
  })

export type Metric = z.infer<typeof MetricSchema>

export const AnomalySchema = z
  .object({
    instances: z.intersection(
      AnomalyInstancesSchema,
      z
        .any()
        .meta({
          description:
            ' A list of the instances of the detected anomalies during the requested period. ',
        }),
    ),
    metric: z.intersection(
      MetricSchema,
      z
        .any()
        .meta({
          description:
            ' Details about the metric that the analysis used when it detected the anomaly. The metric includes the name of the frame that was analyzed with the type and thread states used to derive the metric value for that frame. ',
        }),
    ),
    reason: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The reason for which metric was flagged as anomalous.' }),
    ),
  })
  .meta({
    description:
      ' Details about an anomaly in a specific metric of application profile. The anomaly is detected using analysis of the metric data over a period of time. ',
  })

export type Anomaly = z.infer<typeof AnomalySchema>

export const AnomaliesSchema = z.array(AnomalySchema)

export type Anomalies = z.infer<typeof AnomaliesSchema>

export const DoubleSchema = z.number()

export type Double = z.infer<typeof DoubleSchema>

export const TargetFrameSchema = z.array(StringSchema)

export type TargetFrame = z.infer<typeof TargetFrameSchema>

export const TargetFramesSchema = z.array(TargetFrameSchema)

export type TargetFrames = z.infer<typeof TargetFramesSchema>

export const PercentageSchema = z.number().min(0).max(100)

export type Percentage = z.infer<typeof PercentageSchema>

export const PatternSchema = z
  .object({
    countersToAggregate: z
      .intersection(
        StringsSchema,
        z
          .any()
          .meta({
            description:
              ' A list of the different counters used to determine if there is a match. ',
          }),
      )
      .exactOptional(),
    description: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The description of the recommendation. This explains a potential inefficiency in a profiled application.',
          }),
      )
      .exactOptional(),
    id: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The universally unique identifier (UUID) of this pattern.' }),
      )
      .exactOptional(),
    name: z
      .intersection(StringSchema, z.any().meta({ description: 'The name for this pattern.' }))
      .exactOptional(),
    resolutionSteps: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              ' A string that contains the steps recommended to address the potential inefficiency. ',
          }),
      )
      .exactOptional(),
    targetFrames: z
      .intersection(
        TargetFramesSchema,
        z
          .any()
          .meta({
            description:
              'A list of frame names that were searched during the analysis that generated a recommendation.',
          }),
      )
      .exactOptional(),
    thresholdPercent: z
      .intersection(
        PercentageSchema,
        z
          .any()
          .meta({
            description:
              ' The percentage of time an application spends in one method that triggers a recommendation. The percentage of time is the same as the percentage of the total gathered sample counts during analysis. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' A set of rules used to make a recommendation during an analysis. ' })

export type Pattern = z.infer<typeof PatternSchema>

export const MatchSchema = z
  .object({
    frameAddress: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The location in the profiling graph that contains a recommendation found during analysis.',
          }),
      )
      .exactOptional(),
    targetFramesIndex: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The target frame that triggered a match.' }),
      )
      .exactOptional(),
    thresholdBreachValue: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({
            description:
              'The value in the profile data that exceeded the recommendation threshold.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'The part of a profile that contains a recommendation found during analysis.',
  })

export type Match = z.infer<typeof MatchSchema>

export const MatchesSchema = z.array(MatchSchema)

export type Matches = z.infer<typeof MatchesSchema>

export const RecommendationSchema = z
  .object({
    allMatchesCount: z.intersection(
      IntegerSchema,
      z
        .any()
        .meta({ description: 'How many different places in the profile graph triggered a match.' }),
    ),
    allMatchesSum: z.intersection(
      DoubleSchema,
      z.any().meta({ description: 'How much of the total sample count is potentially affected.' }),
    ),
    endTime: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'End time of the profile that was used by this analysis. This is specified using the ISO 8601 format. For example, 2020-06-01T13:15:02.001Z represents 1 millisecond past June 1, 2020 1:15:02 PM UTC.',
        }),
    ),
    pattern: z.intersection(
      PatternSchema,
      z
        .any()
        .meta({
          description:
            'The pattern that analysis recognized in the profile to make this recommendation.',
        }),
    ),
    startTime: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The start time of the profile that was used by this analysis. This is specified using the ISO 8601 format. For example, 2020-06-01T13:15:02.001Z represents 1 millisecond past June 1, 2020 1:15:02 PM UTC.',
        }),
    ),
    topMatches: z.intersection(
      MatchesSchema,
      z.any().meta({ description: 'List of the matches with most impact. ' }),
    ),
  })
  .meta({
    description: 'A potential improvement that was found from analyzing the profiling data.',
  })

export type Recommendation = z.infer<typeof RecommendationSchema>

export const RecommendationsSchema = z.array(RecommendationSchema)

export type Recommendations = z.infer<typeof RecommendationsSchema>

export const GetRecommendationsResponseSchema = z
  .object({
    anomalies: z.intersection(
      AnomaliesSchema,
      z
        .any()
        .meta({
          description: ' The list of anomalies that the analysis has found for this profile. ',
        }),
    ),
    profileEndTime: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            ' The end time of the profile the analysis data is about. This is specified using the ISO 8601 format. For example, 2020-06-01T13:15:02.001Z represents 1 millisecond past June 1, 2020 1:15:02 PM UTC. ',
        }),
    ),
    profileStartTime: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            ' The start time of the profile the analysis data is about. This is specified using the ISO 8601 format. For example, 2020-06-01T13:15:02.001Z represents 1 millisecond past June 1, 2020 1:15:02 PM UTC. ',
        }),
    ),
    profilingGroupName: z.intersection(
      ProfilingGroupNameSchema,
      z.any().meta({ description: 'The name of the profiling group the analysis data is about.' }),
    ),
    recommendations: z.intersection(
      RecommendationsSchema,
      z
        .any()
        .meta({
          description: 'The list of recommendations that the analysis found for this profile.',
        }),
    ),
  })
  .meta({ description: 'The structure representing the GetRecommendationsResponse.' })

export type GetRecommendationsResponse = z.infer<typeof GetRecommendationsResponseSchema>

export const ListFindingsReportsResponseSchema = z
  .object({
    findingsReportSummaries: z.intersection(
      FindingsReportSummariesSchema,
      z.any().meta({ description: 'The list of analysis results summaries.' }),
    ),
    nextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({
            description:
              'The <code>nextToken</code> value to include in a future <code>ListFindingsReports</code> request. When the results of a <code>ListFindingsReports</code> request exceed <code>maxResults</code>, this value can be used to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The structure representing the ListFindingsReportsResponse.' })

export type ListFindingsReportsResponse = z.infer<typeof ListFindingsReportsResponseSchema>

export const ProfileTimeSchema = z
  .object({
    start: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The start time of a profile. It is specified using the ISO 8601 format. For example, 2020-06-01T13:15:02.001Z represents 1 millisecond past June 1, 2020 1:15:02 PM UTC.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' Contains the start time of a profile. ' })

export type ProfileTime = z.infer<typeof ProfileTimeSchema>

export const ProfileTimesSchema = z.array(ProfileTimeSchema)

export type ProfileTimes = z.infer<typeof ProfileTimesSchema>

export const ListProfileTimesResponseSchema = z
  .object({
    nextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({
            description:
              'The <code>nextToken</code> value to include in a future <code>ListProfileTimes</code> request. When the results of a <code>ListProfileTimes</code> request exceed <code>maxResults</code>, this value can be used to retrieve the next page of results. This value is <code>null</code> when there are no more results to return. ',
          }),
      )
      .exactOptional(),
    profileTimes: z.intersection(
      ProfileTimesSchema,
      z
        .any()
        .meta({
          description:
            'The list of start times of the available profiles for the aggregation period in the specified time range. ',
        }),
    ),
  })
  .meta({ description: 'The structure representing the listProfileTimesResponse.' })

export type ListProfileTimesResponse = z.infer<typeof ListProfileTimesResponseSchema>

export const ProfilingGroupNamesSchema = z.array(ProfilingGroupNameSchema)

export type ProfilingGroupNames = z.infer<typeof ProfilingGroupNamesSchema>

export const ProfilingGroupDescriptionsSchema = z.array(ProfilingGroupDescriptionSchema)

export type ProfilingGroupDescriptions = z.infer<typeof ProfilingGroupDescriptionsSchema>

export const ListProfilingGroupsResponseSchema = z
  .object({
    nextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({
            description:
              'The <code>nextToken</code> value to include in a future <code>ListProfilingGroups</code> request. When the results of a <code>ListProfilingGroups</code> request exceed <code>maxResults</code>, this value can be used to retrieve the next page of results. This value is <code>null</code> when there are no more results to return. ',
          }),
      )
      .exactOptional(),
    profilingGroupNames: z.intersection(
      ProfilingGroupNamesSchema,
      z
        .any()
        .meta({
          description:
            ' A returned list of profiling group names. A list of the names is returned only if <code>includeDescription</code> is <code>false</code>, otherwise a list of <a href="https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_ProfilingGroupDescription.html"> <code>ProfilingGroupDescription</code> </a> objects is returned. ',
        }),
    ),
    profilingGroups: z
      .intersection(
        ProfilingGroupDescriptionsSchema,
        z
          .any()
          .meta({
            description:
              ' A returned list <a href="https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_ProfilingGroupDescription.html"> <code>ProfilingGroupDescription</code> </a> objects. A list of <a href="https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_ProfilingGroupDescription.html"> <code>ProfilingGroupDescription</code> </a> objects is returned only if <code>includeDescription</code> is <code>true</code>, otherwise a list of profiling group names is returned. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The structure representing the listProfilingGroupsResponse.' })

export type ListProfilingGroupsResponse = z.infer<typeof ListProfilingGroupsResponseSchema>

export const ListTagsForResourceResponseSchema = z.object({
  tags: z
    .intersection(
      TagsMapSchema,
      z
        .any()
        .meta({
          description:
            ' The list of tags assigned to the specified resource. This is the list of tags returned in the response. ',
        }),
    )
    .exactOptional(),
})

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const PostAgentProfileResponseSchema = z
  .object({})
  .meta({ description: 'The structure representing the postAgentProfileResponse.' })

export type PostAgentProfileResponse = z.infer<typeof PostAgentProfileResponseSchema>

export const PutPermissionResponseSchema = z
  .object({
    policy: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            ' The JSON-formatted resource-based policy on the profiling group that includes the added permissions. ',
        }),
    ),
    revisionId: z.intersection(
      RevisionIdSchema,
      z
        .any()
        .meta({
          description:
            ' A universally unique identifier (UUID) for the revision of the resource-based policy that includes the added permissions. The JSON-formatted policy is in the <code>policy</code> element of the response. ',
        }),
    ),
  })
  .meta({ description: 'The structure representing the <code>putPermissionResponse</code>.' })

export type PutPermissionResponse = z.infer<typeof PutPermissionResponseSchema>

export const PrincipalSchema = z.string()

export type Principal = z.infer<typeof PrincipalSchema>

export const RemoveNotificationChannelResponseSchema = z
  .object({
    notificationConfiguration: z
      .intersection(
        NotificationConfigurationSchema,
        z
          .any()
          .meta({ description: 'The new notification configuration for this profiling group.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The structure representing the RemoveNotificationChannelResponse.' })

export type RemoveNotificationChannelResponse = z.infer<
  typeof RemoveNotificationChannelResponseSchema
>

export const RemovePermissionResponseSchema = z
  .object({
    policy: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            ' The JSON-formatted resource-based policy on the profiling group after the specified permissions were removed. ',
        }),
    ),
    revisionId: z.intersection(
      RevisionIdSchema,
      z
        .any()
        .meta({
          description:
            ' A universally unique identifier (UUID) for the revision of the resource-based policy after the specified permissions were removed. The updated JSON-formatted policy is in the <code>policy</code> element of the response. ',
        }),
    ),
  })
  .meta({ description: 'The structure representing the <code>removePermissionResponse</code>.' })

export type RemovePermissionResponse = z.infer<typeof RemovePermissionResponseSchema>

export const SubmitFeedbackResponseSchema = z
  .object({})
  .meta({ description: 'The structure representing the SubmitFeedbackResponse.' })

export type SubmitFeedbackResponse = z.infer<typeof SubmitFeedbackResponseSchema>

export const TagResourceResponseSchema = z.object({})

export type TagResourceResponse = z.infer<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = z.object({})

export type UntagResourceResponse = z.infer<typeof UntagResourceResponseSchema>

export const UpdateProfilingGroupResponseSchema = z
  .object({
    profilingGroup: z.intersection(
      ProfilingGroupDescriptionSchema,
      z
        .any()
        .meta({
          description:
            ' A <a href="https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_ProfilingGroupDescription.html"> <code>ProfilingGroupDescription</code> </a> that contains information about the returned updated profiling group. ',
        }),
    ),
  })
  .meta({ description: 'The structure representing the updateProfilingGroupResponse.' })

export type UpdateProfilingGroupResponse = z.infer<typeof UpdateProfilingGroupResponseSchema>

export const ActionGroupSchema = z.literal('agentPermissions')

export type ActionGroup = z.infer<typeof ActionGroupSchema>

export const AddNotificationChannelsRequestSchema = z
  .object({
    channels: z.intersection(
      ChannelsSchema,
      z.any().meta({ description: 'One or 2 channels to report to when anomalies are detected.' }),
    ),
  })
  .meta({ description: 'The structure representing the AddNotificationChannelsRequest.' })

export type AddNotificationChannelsRequest = z.infer<typeof AddNotificationChannelsRequestSchema>

export const AgentParameterFieldSchema = z.enum([
  'SamplingIntervalInMilliseconds',
  'ReportingIntervalInMilliseconds',
  'MinimumTimeForReportingInMilliseconds',
  'MemoryUsageLimitPercent',
  'MaxStackDepth',
])

export type AgentParameterField = z.infer<typeof AgentParameterFieldSchema>

export const AgentProfileSchema = z.string()

export type AgentProfile = z.infer<typeof AgentProfileSchema>

export const AnomalyInstanceIdSchema = z
  .string()
  .regex(/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}/)

export type AnomalyInstanceId = z.infer<typeof AnomalyInstanceIdSchema>

export const FrameMetricsSchema = z.array(FrameMetricSchema)

export type FrameMetrics = z.infer<typeof FrameMetricsSchema>

export const PeriodSchema = z.string().min(1).max(64)

export type Period = z.infer<typeof PeriodSchema>

export const BatchGetFrameMetricDataRequestSchema = z
  .object({
    frameMetrics: z
      .intersection(
        FrameMetricsSchema,
        z
          .any()
          .meta({
            description:
              ' The details of the metrics that are used to request a time series of values. The metric includes the name of the frame, the aggregation type to calculate the metric value for the frame, and the thread states to use to get the count for the metric value of the frame.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The structure representing the BatchGetFrameMetricDataRequest.' })

export type BatchGetFrameMetricDataRequest = z.infer<typeof BatchGetFrameMetricDataRequestSchema>

export const ClientTokenSchema = z
  .string()
  .regex(/^[\w-]+$/)
  .min(1)
  .max(64)

export type ClientToken = z.infer<typeof ClientTokenSchema>

export const FleetInstanceIdSchema = z.string().min(1).max(255)

export type FleetInstanceId = z.infer<typeof FleetInstanceIdSchema>

export const MetadataSchema = z.record(z.string(), StringSchema)

export type Metadata = z.infer<typeof MetadataSchema>

export const ConfigureAgentRequestSchema = z
  .object({
    fleetInstanceId: z
      .intersection(
        FleetInstanceIdSchema,
        z
          .any()
          .meta({
            description:
              " A universally unique identifier (UUID) for a profiling instance. For example, if the profiling instance is an Amazon EC2 instance, it is the instance ID. If it is an AWS Fargate container, it is the container's task ID. ",
          }),
      )
      .exactOptional(),
    metadata: z
      .intersection(
        MetadataSchema,
        z
          .any()
          .meta({
            description:
              '<p> Metadata captured about the compute platform the agent is running on. It includes information about sampling and reporting. The valid fields are:</p> <ul> <li> <p> <code>COMPUTE_PLATFORM</code> - The compute platform on which the agent is running </p> </li> <li> <p> <code>AGENT_ID</code> - The ID for an agent instance. </p> </li> <li> <p> <code>AWS_REQUEST_ID</code> - The AWS request ID of a Lambda invocation. </p> </li> <li> <p> <code>EXECUTION_ENVIRONMENT</code> - The execution environment a Lambda function is running on. </p> </li> <li> <p> <code>LAMBDA_FUNCTION_ARN</code> - The Amazon Resource Name (ARN) that is used to invoke a Lambda function. </p> </li> <li> <p> <code>LAMBDA_MEMORY_LIMIT_IN_MB</code> - The memory allocated to a Lambda function. </p> </li> <li> <p> <code>LAMBDA_REMAINING_TIME_IN_MILLISECONDS</code> - The time in milliseconds before execution of a Lambda function times out. </p> </li> <li> <p> <code>LAMBDA_TIME_GAP_BETWEEN_INVOKES_IN_MILLISECONDS</code> - The time in milliseconds between two invocations of a Lambda function. </p> </li> <li> <p> <code>LAMBDA_PREVIOUS_EXECUTION_TIME_IN_MILLISECONDS</code> - The time in milliseconds for the previous Lambda invocation. </p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The structure representing the configureAgentRequest.' })

export type ConfigureAgentRequest = z.infer<typeof ConfigureAgentRequestSchema>

export const CreateProfilingGroupRequestSchema = z
  .object({
    agentOrchestrationConfig: z
      .intersection(
        AgentOrchestrationConfigSchema,
        z
          .any()
          .meta({
            description:
              ' Specifies whether profiling is enabled or disabled for the created profiling group. ',
          }),
      )
      .exactOptional(),
    computePlatform: z
      .intersection(
        ComputePlatformSchema,
        z
          .any()
          .meta({
            description:
              ' The compute platform of the profiling group. Use <code>AWSLambda</code> if your application runs on AWS Lambda. Use <code>Default</code> if your application runs on a compute platform that is not AWS Lambda, such an Amazon EC2 instance, an on-premises server, or a different platform. If not specified, <code>Default</code> is used. ',
          }),
      )
      .exactOptional(),
    profilingGroupName: z.intersection(
      ProfilingGroupNameSchema,
      z.any().meta({ description: 'The name of the profiling group to create.' }),
    ),
    tags: z
      .intersection(
        TagsMapSchema,
        z.any().meta({ description: ' A list of tags to add to the created profiling group. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The structure representing the createProfiliingGroupRequest.' })

export type CreateProfilingGroupRequest = z.infer<typeof CreateProfilingGroupRequestSchema>

export const DeleteProfilingGroupRequestSchema = z
  .object({})
  .meta({ description: 'The structure representing the deleteProfilingGroupRequest.' })

export type DeleteProfilingGroupRequest = z.infer<typeof DeleteProfilingGroupRequestSchema>

export const DescribeProfilingGroupRequestSchema = z
  .object({})
  .meta({ description: 'The structure representing the describeProfilingGroupRequest.' })

export type DescribeProfilingGroupRequest = z.infer<typeof DescribeProfilingGroupRequestSchema>

export const MaxResultsSchema = z.int().min(1).max(1000)

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const GetFindingsReportAccountSummaryRequestSchema = z
  .object({})
  .meta({ description: 'The structure representing the GetFindingsReportAccountSummaryRequest.' })

export type GetFindingsReportAccountSummaryRequest = z.infer<
  typeof GetFindingsReportAccountSummaryRequestSchema
>

export const GetNotificationConfigurationRequestSchema = z
  .object({})
  .meta({ description: 'The structure representing the GetNotificationConfigurationRequest.' })

export type GetNotificationConfigurationRequest = z.infer<
  typeof GetNotificationConfigurationRequestSchema
>

export const GetPolicyRequestSchema = z
  .object({})
  .meta({ description: ' The structure representing the <code>getPolicyRequest</code>. ' })

export type GetPolicyRequest = z.infer<typeof GetPolicyRequestSchema>

export const MaxDepthSchema = z.int().min(1).max(10000)

export type MaxDepth = z.infer<typeof MaxDepthSchema>

export const GetProfileRequestSchema = z
  .object({})
  .meta({ description: 'The structure representing the getProfileRequest.' })

export type GetProfileRequest = z.infer<typeof GetProfileRequestSchema>

export const LocaleSchema = z
  .string()
  .meta({
    description:
      'BCP47 language code. Supported locales: de-DE, en-GB, en-US, es-ES, fr-FR, it-IT, ja-JP, ko-KR, pt-BR, zh-CN, zh-TW',
  })

export type Locale = z.infer<typeof LocaleSchema>

export const GetRecommendationsRequestSchema = z
  .object({})
  .meta({ description: 'The structure representing the GetRecommendationsRequest.' })

export type GetRecommendationsRequest = z.infer<typeof GetRecommendationsRequestSchema>

export const ListFindingsReportsRequestSchema = z
  .object({})
  .meta({ description: 'The structure representing the ListFindingsReportsRequest.' })

export type ListFindingsReportsRequest = z.infer<typeof ListFindingsReportsRequestSchema>

export const OrderBySchema = z.enum(['TimestampDescending', 'TimestampAscending'])

export type OrderBy = z.infer<typeof OrderBySchema>

export const ListProfileTimesRequestSchema = z
  .object({})
  .meta({ description: 'The structure representing the listProfileTimesRequest.' })

export type ListProfileTimesRequest = z.infer<typeof ListProfileTimesRequestSchema>

export const ListProfilingGroupsRequestSchema = z
  .object({})
  .meta({ description: 'The structure representing the listProfilingGroupsRequest.' })

export type ListProfilingGroupsRequest = z.infer<typeof ListProfilingGroupsRequestSchema>

export const ListTagsForResourceRequestSchema = z.object({})

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const MetadataFieldSchema = z.enum([
  'ComputePlatform',
  'AgentId',
  'AwsRequestId',
  'ExecutionEnvironment',
  'LambdaFunctionArn',
  'LambdaMemoryLimitInMB',
  'LambdaRemainingTimeInMilliseconds',
  'LambdaTimeGapBetweenInvokesInMilliseconds',
  'LambdaPreviousExecutionTimeInMilliseconds',
])

export type MetadataField = z.infer<typeof MetadataFieldSchema>

export const PostAgentProfileRequestSchema = z
  .object({
    agentProfile: z.intersection(
      AgentProfileSchema,
      z.any().meta({ description: ' The submitted profiling data. ' }),
    ),
  })
  .meta({ description: 'The structure representing the postAgentProfileRequest.' })

export type PostAgentProfileRequest = z.infer<typeof PostAgentProfileRequestSchema>

export const PrincipalsSchema = z.array(PrincipalSchema).min(1).max(50)

export type Principals = z.infer<typeof PrincipalsSchema>

export const PutPermissionRequestSchema = z
  .object({
    principals: z.intersection(
      PrincipalsSchema,
      z
        .any()
        .meta({
          description:
            ' A list ARNs for the roles and users you want to grant access to the profiling group. Wildcards are not are supported in the ARNs. ',
        }),
    ),
    revisionId: z
      .intersection(
        RevisionIdSchema,
        z
          .any()
          .meta({
            description:
              ' A universally unique identifier (UUID) for the revision of the policy you are adding to the profiling group. Do not specify this when you add permissions to a profiling group for the first time. If a policy already exists on the profiling group, you must specify the <code>revisionId</code>. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The structure representing the <code>putPermissionRequest</code>.' })

export type PutPermissionRequest = z.infer<typeof PutPermissionRequestSchema>

export const RemoveNotificationChannelRequestSchema = z
  .object({})
  .meta({ description: 'The structure representing the RemoveNotificationChannelRequest.' })

export type RemoveNotificationChannelRequest = z.infer<
  typeof RemoveNotificationChannelRequestSchema
>

export const RemovePermissionRequestSchema = z
  .object({})
  .meta({
    description:
      ' <pre><code> The structure representing the &lt;code&gt;removePermissionRequest&lt;/code&gt;.&lt;/p&gt; </code></pre>',
  })

export type RemovePermissionRequest = z.infer<typeof RemovePermissionRequestSchema>

export const SubmitFeedbackRequestSchema = z
  .object({
    comment: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Optional feedback about this anomaly.' }),
      )
      .exactOptional(),
    type: z.intersection(
      FeedbackTypeSchema,
      z
        .any()
        .meta({
          description:
            ' The feedback tpye. Thee are two valid values, <code>Positive</code> and <code>Negative</code>. ',
        }),
    ),
  })
  .meta({ description: 'The structure representing the SubmitFeedbackRequest.' })

export type SubmitFeedbackRequest = z.infer<typeof SubmitFeedbackRequestSchema>

export const TagKeysSchema = z.array(StringSchema)

export type TagKeys = z.infer<typeof TagKeysSchema>

export const TagResourceRequestSchema = z.object({
  tags: z.intersection(
    TagsMapSchema,
    z.any().meta({ description: ' The list of tags that are added to the specified resource. ' }),
  ),
})

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = z.object({})

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdateProfilingGroupRequestSchema = z
  .object({
    agentOrchestrationConfig: z.intersection(
      AgentOrchestrationConfigSchema,
      z
        .any()
        .meta({
          description:
            ' Specifies whether profiling is enabled or disabled for a profiling group. ',
        }),
    ),
  })
  .meta({ description: 'The structure representing the updateProfilingGroupRequest.' })

export type UpdateProfilingGroupRequest = z.infer<typeof UpdateProfilingGroupRequestSchema>

export const XAmzContentSha256ParamsSchema = z.string()
export const XAmzDateParamsSchema = z.string()
export const XAmzAlgorithmParamsSchema = z.string()
export const XAmzCredentialParamsSchema = z.string()
export const XAmzSecurityTokenParamsSchema = z.string()
export const XAmzSignatureParamsSchema = z.string()
export const XAmzSignedHeadersParamsSchema = z.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const getProfilingGroupsProfilingGroupNameNotificationConfigurationHandler = defineHandler({
  param: z.object({
    profilingGroupName: z
      .string()
      .regex(/^[\w-]+$/)
      .min(1)
      .max(255),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetNotificationConfigurationResponseSchema,
})

export const postProfilingGroupsProfilingGroupNameNotificationConfigurationHandler = defineHandler({
  param: z.object({
    profilingGroupName: z
      .string()
      .regex(/^[\w-]+$/)
      .min(1)
      .max(255),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    channels: z
      .array(ChannelSchema)
      .min(1)
      .max(2)
      .meta({ description: 'One or 2 channels to report to when anomalies are detected.' }),
  }),
  response: AddNotificationChannelsResponseSchema,
})

export const postProfilingGroupsProfilingGroupNameFramesMetricsHandler = defineHandler({
  param: z.object({
    profilingGroupName: z
      .string()
      .regex(/^[\w-]+$/)
      .min(1)
      .max(255),
  }),
  query: z.object({
    endTime: z.iso.datetime({ offset: true }).exactOptional(),
    period: z.string().min(1).max(64).exactOptional(),
    startTime: z.iso.datetime({ offset: true }).exactOptional(),
    targetResolution: z.enum(['PT5M', 'PT1H', 'P1D']).exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    frameMetrics: z
      .array(FrameMetricSchema)
      .meta({
        description:
          ' The details of the metrics that are used to request a time series of values. The metric includes the name of the frame, the aggregation type to calculate the metric value for the frame, and the thread states to use to get the count for the metric value of the frame.',
      })
      .exactOptional(),
  }),
  response: BatchGetFrameMetricDataResponseSchema,
})

export const postProfilingGroupsProfilingGroupNameConfigureAgentHandler = defineHandler({
  param: z.object({
    profilingGroupName: z
      .string()
      .regex(/^[\w-]+$/)
      .min(1)
      .max(255),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    fleetInstanceId: z
      .string()
      .min(1)
      .max(255)
      .meta({
        description:
          " A universally unique identifier (UUID) for a profiling instance. For example, if the profiling instance is an Amazon EC2 instance, it is the instance ID. If it is an AWS Fargate container, it is the container's task ID. ",
      })
      .exactOptional(),
    metadata: z
      .record(z.string(), StringSchema)
      .meta({
        description:
          '<p> Metadata captured about the compute platform the agent is running on. It includes information about sampling and reporting. The valid fields are:</p> <ul> <li> <p> <code>COMPUTE_PLATFORM</code> - The compute platform on which the agent is running </p> </li> <li> <p> <code>AGENT_ID</code> - The ID for an agent instance. </p> </li> <li> <p> <code>AWS_REQUEST_ID</code> - The AWS request ID of a Lambda invocation. </p> </li> <li> <p> <code>EXECUTION_ENVIRONMENT</code> - The execution environment a Lambda function is running on. </p> </li> <li> <p> <code>LAMBDA_FUNCTION_ARN</code> - The Amazon Resource Name (ARN) that is used to invoke a Lambda function. </p> </li> <li> <p> <code>LAMBDA_MEMORY_LIMIT_IN_MB</code> - The memory allocated to a Lambda function. </p> </li> <li> <p> <code>LAMBDA_REMAINING_TIME_IN_MILLISECONDS</code> - The time in milliseconds before execution of a Lambda function times out. </p> </li> <li> <p> <code>LAMBDA_TIME_GAP_BETWEEN_INVOKES_IN_MILLISECONDS</code> - The time in milliseconds between two invocations of a Lambda function. </p> </li> <li> <p> <code>LAMBDA_PREVIOUS_EXECUTION_TIME_IN_MILLISECONDS</code> - The time in milliseconds for the previous Lambda invocation. </p> </li> </ul>',
      })
      .exactOptional(),
  }),
  response: ConfigureAgentResponseSchema,
})

export const getProfilingGroupsProfilingGroupNameHandler = defineHandler({
  param: z.object({
    profilingGroupName: z
      .string()
      .regex(/^[\w-]+$/)
      .min(1)
      .max(255),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeProfilingGroupResponseSchema,
})

export const putProfilingGroupsProfilingGroupNameHandler = defineHandler({
  param: z.object({
    profilingGroupName: z
      .string()
      .regex(/^[\w-]+$/)
      .min(1)
      .max(255),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    agentOrchestrationConfig: z
      .object({
        profilingEnabled: z
          .intersection(
            BooleanSchema,
            z
              .any()
              .meta({
                description:
                  ' A <code>Boolean</code> that specifies whether the profiling agent collects profiling data or not. Set to <code>true</code> to enable profiling. ',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          ' Specifies whether profiling is enabled or disabled for a profiling group. It is used by <a href="https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_ConfigureAgent.html"> <code>ConfigureAgent</code> </a> to enable or disable profiling for a profiling group. ',
      }),
  }),
  response: UpdateProfilingGroupResponseSchema,
})

export const deleteProfilingGroupsProfilingGroupNameHandler = defineHandler({
  param: z.object({
    profilingGroupName: z
      .string()
      .regex(/^[\w-]+$/)
      .min(1)
      .max(255),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteProfilingGroupResponseSchema,
})

export const getProfilingGroupsProfilingGroupNamePolicyHandler = defineHandler({
  param: z.object({
    profilingGroupName: z
      .string()
      .regex(/^[\w-]+$/)
      .min(1)
      .max(255),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetPolicyResponseSchema,
})

export const getProfilingGroupsProfilingGroupNameProfileHandler = defineHandler({
  param: z.object({
    profilingGroupName: z
      .string()
      .regex(/^[\w-]+$/)
      .min(1)
      .max(255),
  }),
  query: z.object({
    endTime: z.iso.datetime({ offset: true }).exactOptional(),
    maxDepth: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(10000),
      )
      .exactOptional(),
    period: z.string().min(1).max(64).exactOptional(),
    startTime: z.iso.datetime({ offset: true }).exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    accept: z.string().exactOptional(),
  }),
  response: GetProfileResponseSchema,
})

export const getProfilingGroupsProfilingGroupNameProfileTimesEndTimePeriodStartTimeHandler =
  defineHandler({
    param: z.object({
      profilingGroupName: z
        .string()
        .regex(/^[\w-]+$/)
        .min(1)
        .max(255),
    }),
    query: z.object({
      endTime: z.iso.datetime({ offset: true }),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .exactOptional(),
      nextToken: z
        .string()
        .regex(/^[\w-]+$/)
        .min(1)
        .max(64)
        .exactOptional(),
      orderBy: z.enum(['TimestampDescending', 'TimestampAscending']).exactOptional(),
      period: z.enum(['PT5M', 'PT1H', 'P1D']),
      startTime: z.iso.datetime({ offset: true }),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
    response: ListProfileTimesResponseSchema,
  })

export const getProfilingGroupsHandler = defineHandler({
  query: z.object({
    includeDescription: z.stringbool().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .exactOptional(),
    nextToken: z
      .string()
      .regex(/^[\w-]+$/)
      .min(1)
      .max(64)
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListProfilingGroupsResponseSchema,
})

export const postProfilingGroupsProfilingGroupNameAgentProfileContentTypeHandler = defineHandler({
  param: z.object({
    profilingGroupName: z
      .string()
      .regex(/^[\w-]+$/)
      .min(1)
      .max(255),
  }),
  query: z.object({
    profileToken: z
      .string()
      .regex(/^[\w-]+$/)
      .min(1)
      .max(64)
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'content-type': z.string(),
  }),
  json: z.object({
    agentProfile: z.string().meta({ description: ' The submitted profiling data. ' }),
  }),
  response: PostAgentProfileResponseSchema,
})

export const putProfilingGroupsProfilingGroupNamePolicyActionGroupHandler = defineHandler({
  param: z.object({
    actionGroup: z.literal('agentPermissions'),
    profilingGroupName: z
      .string()
      .regex(/^[\w-]+$/)
      .min(1)
      .max(255),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    principals: z
      .array(PrincipalSchema)
      .min(1)
      .max(50)
      .meta({
        description:
          ' A list ARNs for the roles and users you want to grant access to the profiling group. Wildcards are not are supported in the ARNs. ',
      }),
    revisionId: z
      .string()
      .regex(/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}/)
      .meta({
        description:
          ' A universally unique identifier (UUID) for the revision of the policy you are adding to the profiling group. Do not specify this when you add permissions to a profiling group for the first time. If a policy already exists on the profiling group, you must specify the <code>revisionId</code>. ',
      })
      .exactOptional(),
  }),
  response: PutPermissionResponseSchema,
})

export const deleteProfilingGroupsProfilingGroupNameNotificationConfigurationChannelIdHandler =
  defineHandler({
    param: z.object({
      channelId: z.string().regex(/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}/),
      profilingGroupName: z
        .string()
        .regex(/^[\w-]+$/)
        .min(1)
        .max(255),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
    response: RemoveNotificationChannelResponseSchema,
  })

export const deleteProfilingGroupsProfilingGroupNamePolicyActionGroupRevisionIdHandler =
  defineHandler({
    param: z.object({
      actionGroup: z.literal('agentPermissions'),
      profilingGroupName: z
        .string()
        .regex(/^[\w-]+$/)
        .min(1)
        .max(255),
    }),
    query: z.object({
      revisionId: z.string().regex(/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}/),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
    response: RemovePermissionResponseSchema,
  })

export const postProfilingGroupsClientTokenHandler = defineHandler({
  query: z.object({
    clientToken: z
      .string()
      .regex(/^[\w-]+$/)
      .min(1)
      .max(64),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    agentOrchestrationConfig: z
      .object({
        profilingEnabled: z
          .intersection(
            BooleanSchema,
            z
              .any()
              .meta({
                description:
                  ' A <code>Boolean</code> that specifies whether the profiling agent collects profiling data or not. Set to <code>true</code> to enable profiling. ',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          ' Specifies whether profiling is enabled or disabled for a profiling group. It is used by <a href="https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_ConfigureAgent.html"> <code>ConfigureAgent</code> </a> to enable or disable profiling for a profiling group. ',
      })
      .exactOptional(),
    computePlatform: z
      .enum(['Default', 'AWSLambda'])
      .meta({
        description:
          ' The compute platform of the profiling group. Use <code>AWSLambda</code> if your application runs on AWS Lambda. Use <code>Default</code> if your application runs on a compute platform that is not AWS Lambda, such an Amazon EC2 instance, an on-premises server, or a different platform. If not specified, <code>Default</code> is used. ',
      })
      .exactOptional(),
    profilingGroupName: z
      .string()
      .regex(/^[\w-]+$/)
      .min(1)
      .max(255)
      .meta({ description: 'The name of the profiling group to create.' }),
    tags: z
      .record(z.string(), StringSchema)
      .meta({ description: ' A list of tags to add to the created profiling group. ' })
      .exactOptional(),
  }),
  response: CreateProfilingGroupResponseSchema,
})

export const getInternalFindingsReportsHandler = defineHandler({
  query: z.object({
    dailyReportsOnly: z.stringbool().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .exactOptional(),
    nextToken: z
      .string()
      .regex(/^[\w-]+$/)
      .min(1)
      .max(64)
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetFindingsReportAccountSummaryResponseSchema,
})

export const getInternalProfilingGroupsProfilingGroupNameRecommendationsEndTimeStartTimeHandler =
  defineHandler({
    param: z.object({
      profilingGroupName: z
        .string()
        .regex(/^[\w-]+$/)
        .min(1)
        .max(255),
    }),
    query: z.object({
      endTime: z.iso.datetime({ offset: true }),
      locale: z
        .string()
        .meta({
          description:
            'BCP47 language code. Supported locales: de-DE, en-GB, en-US, es-ES, fr-FR, it-IT, ja-JP, ko-KR, pt-BR, zh-CN, zh-TW',
        })
        .exactOptional(),
      startTime: z.iso.datetime({ offset: true }),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
    response: GetRecommendationsResponseSchema,
  })

export const getInternalProfilingGroupsProfilingGroupNameFindingsReportsEndTimeStartTimeHandler =
  defineHandler({
    param: z.object({
      profilingGroupName: z
        .string()
        .regex(/^[\w-]+$/)
        .min(1)
        .max(255),
    }),
    query: z.object({
      dailyReportsOnly: z.stringbool().exactOptional(),
      endTime: z.iso.datetime({ offset: true }),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .exactOptional(),
      nextToken: z
        .string()
        .regex(/^[\w-]+$/)
        .min(1)
        .max(64)
        .exactOptional(),
      startTime: z.iso.datetime({ offset: true }),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
    response: ListFindingsReportsResponseSchema,
  })

export const postInternalProfilingGroupsProfilingGroupNameAnomaliesAnomalyInstanceIdFeedbackHandler =
  defineHandler({
    param: z.object({
      anomalyInstanceId: z
        .string()
        .regex(/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}/),
      profilingGroupName: z
        .string()
        .regex(/^[\w-]+$/)
        .min(1)
        .max(255),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
    json: z.object({
      comment: z
        .string()
        .meta({ description: 'Optional feedback about this anomaly.' })
        .exactOptional(),
      type: z
        .enum(['Positive', 'Negative'])
        .meta({
          description:
            ' The feedback tpye. Thee are two valid values, <code>Positive</code> and <code>Negative</code>. ',
        }),
    }),
    response: SubmitFeedbackResponseSchema,
  })

export const getTagsResourceArnHandler = defineHandler({
  param: z.object({ resourceArn: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListTagsForResourceResponseSchema,
})

export const postTagsResourceArnHandler = defineHandler({
  param: z.object({ resourceArn: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    tags: z
      .record(z.string(), StringSchema)
      .meta({ description: ' The list of tags that are added to the specified resource. ' }),
  }),
  response: TagResourceResponseSchema,
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  param: z.object({ resourceArn: z.string() }),
  query: z.object({
    tagKeys: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(StringSchema),
    ),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: UntagResourceResponseSchema,
})
