import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const EventPublisherSchema = type("'AnomalyDetection'")

export type EventPublisher = typeof EventPublisherSchema.infer

export const EventPublishersSchema = type(type(EventPublisherSchema).array()).and(
  type('unknown[] == 1'),
)

export type EventPublishers = typeof EventPublishersSchema.infer

export const ChannelIdSchema = type('string').and(
  /[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}/,
)

export type ChannelId = typeof ChannelIdSchema.infer

export const ChannelUriSchema = type('string').describe(
  'Channel URI uniquely identifies a Notification Channel. TopicArn is the uri for an SNS channel, emailId is uri for an email channel etc. Currently we only support SNS channels and thus required to be an ARN',
)

export type ChannelUri = typeof ChannelUriSchema.infer

export const ChannelSchema = type({
  eventPublishers: type(EventPublishersSchema).and(
    type('unknown').describe(
      'List of publishers for different type of events that may be detected in an application from the profile. Anomaly detection is the only event publisher in Profiler.',
    ),
  ),
  'id?': type(ChannelIdSchema).and(
    type('unknown').describe(
      'Unique identifier for each <code>Channel</code> in the notification configuration of a Profiling Group. A random UUID for channelId is used when adding a channel to the notification configuration if not specified in the request.',
    ),
  ),
  uri: type(ChannelUriSchema).and(
    type('unknown').describe(
      'Unique arn of the resource to be used for notifications. We support a valid SNS topic arn as a channel uri.',
    ),
  ),
}).describe(
  'Notification medium for users to get alerted for events that occur in application profile. We support SNS topic as a notification channel.',
)

export type Channel = typeof ChannelSchema.infer

export const ChannelsSchema = type(type(ChannelSchema).array()).and(type('1 <= unknown[] <= 2'))

export type Channels = typeof ChannelsSchema.infer

export const NotificationConfigurationSchema = type({
  'channels?': type(ChannelsSchema).and(
    type('unknown').describe(
      'List of up to two channels to be used for sending notifications for events detected from the application profile.',
    ),
  ),
}).describe(
  'The configuration for notifications stored for each profiling group. This includes up to to two channels and a list of event publishers associated with each channel.',
)

export type NotificationConfiguration = typeof NotificationConfigurationSchema.infer

export const AddNotificationChannelsResponseSchema = type({
  'notificationConfiguration?': type(NotificationConfigurationSchema).and(
    type('unknown').describe('The new notification configuration for this profiling group.'),
  ),
}).describe('The structure representing the AddNotificationChannelsResponse.')

export type AddNotificationChannelsResponse = typeof AddNotificationChannelsResponseSchema.infer

export const ServiceQuotaExceededExceptionSchema = type('unknown')

export type ServiceQuotaExceededException = typeof ServiceQuotaExceededExceptionSchema.infer

export const InternalServerExceptionSchema = type('unknown')

export type InternalServerException = typeof InternalServerExceptionSchema.infer

export const ConflictExceptionSchema = type('unknown')

export type ConflictException = typeof ConflictExceptionSchema.infer

export const ValidationExceptionSchema = type('unknown')

export type ValidationException = typeof ValidationExceptionSchema.infer

export const ThrottlingExceptionSchema = type('unknown')

export type ThrottlingException = typeof ThrottlingExceptionSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type Timestamp = typeof TimestampSchema.infer

export const TimestampStructureSchema = type({
  value: type(TimestampSchema).and(
    type('unknown').describe(
      ' A <code>Timestamp</code>. This is specified using the ISO 8601 format. For example, 2020-06-01T13:15:02.001Z represents 1 millisecond past June 1, 2020 1:15:02 PM UTC. ',
    ),
  ),
}).describe(
  ' A data type that contains a <code>Timestamp</code> object. This is specified using the ISO 8601 format. For example, 2020-06-01T13:15:02.001Z represents 1 millisecond past June 1, 2020 1:15:02 PM UTC. ',
)

export type TimestampStructure = typeof TimestampStructureSchema.infer

export const ListOfTimestampsSchema = type(TimestampStructureSchema).array()

export type ListOfTimestamps = typeof ListOfTimestampsSchema.infer

export const StringSchema = type('string')

export type String = typeof StringSchema.infer

export const ThreadStatesSchema = type(StringSchema).array()

export type ThreadStates = typeof ThreadStatesSchema.infer

export const MetricTypeSchema = type("'AggregatedRelativeTotalTime'")

export type MetricType = typeof MetricTypeSchema.infer

export const FrameMetricSchema = type({
  frameName: type(StringSchema).and(
    type('unknown').describe(
      ' Name of the method common across the multiple occurrences of a frame in an application profile.',
    ),
  ),
  threadStates: type(ThreadStatesSchema).and(
    type('unknown').describe(
      'List of application runtime thread states used to get the counts for a frame a derive a metric value.',
    ),
  ),
  type: type(MetricTypeSchema).and(
    type('unknown').describe(
      ' A type of aggregation that specifies how a metric for a frame is analyzed. The supported value <code>AggregatedRelativeTotalTime</code> is an aggregation of the metric value for one frame that is calculated across the occurrences of all frames in a profile. ',
    ),
  ),
}).describe(
  ' The frame name, metric type, and thread states. These are used to derive the value of the metric for the frame.',
)

export type FrameMetric = typeof FrameMetricSchema.infer

export const FrameMetricValueSchema = type('number')

export type FrameMetricValue = typeof FrameMetricValueSchema.infer

export const FrameMetricValuesSchema = type(FrameMetricValueSchema).array()

export type FrameMetricValues = typeof FrameMetricValuesSchema.infer

export const FrameMetricDatumSchema = type({
  frameMetric: FrameMetricSchema,
  values: type(FrameMetricValuesSchema).and(
    type('unknown').describe(' A list of values that are associated with a frame metric. '),
  ),
}).describe(' Information about a frame metric and its values. ')

export type FrameMetricDatum = typeof FrameMetricDatumSchema.infer

export const FrameMetricDataSchema = type(FrameMetricDatumSchema).array()

export type FrameMetricData = typeof FrameMetricDataSchema.infer

export const AggregationPeriodSchema = type("'PT5M' | 'PT1H' | 'P1D'")

export type AggregationPeriod = typeof AggregationPeriodSchema.infer

export const UnprocessedEndTimeMapSchema = type({ '[string]': ListOfTimestampsSchema })

export type UnprocessedEndTimeMap = typeof UnprocessedEndTimeMapSchema.infer

export const BatchGetFrameMetricDataResponseSchema = type({
  endTime: type(TimestampSchema).and(
    type('unknown').describe(
      ' The end time of the time period for the returned time series values. This is specified using the ISO 8601 format. For example, 2020-06-01T13:15:02.001Z represents 1 millisecond past June 1, 2020 1:15:02 PM UTC. ',
    ),
  ),
  endTimes: type(ListOfTimestampsSchema).and(
    type('unknown').describe(
      ' List of instances, or time steps, in the time series. For example, if the <code>period</code> is one day (<code>PT24H)</code>), and the <code>resolution</code> is five minutes (<code>PT5M</code>), then there are 288 <code>endTimes</code> in the list that are each five minutes appart. ',
    ),
  ),
  frameMetricData: type(FrameMetricDataSchema).and(
    type('unknown').describe(
      'Details of the metrics to request a time series of values. The metric includes the name of the frame, the aggregation type to calculate the metric value for the frame, and the thread states to use to get the count for the metric value of the frame.',
    ),
  ),
  resolution: type(AggregationPeriodSchema).and(
    type('unknown').describe(
      '<p>Resolution or granularity of the profile data used to generate the time series. This is the value used to jump through time steps in a time series. There are 3 valid values. </p> <ul> <li> <p> <code>P1D</code> — 1 day </p> </li> <li> <p> <code>PT1H</code> — 1 hour </p> </li> <li> <p> <code>PT5M</code> — 5 minutes </p> </li> </ul>',
    ),
  ),
  startTime: type(TimestampSchema).and(
    type('unknown').describe(
      ' The start time of the time period for the returned time series values. This is specified using the ISO 8601 format. For example, 2020-06-01T13:15:02.001Z represents 1 millisecond past June 1, 2020 1:15:02 PM UTC. ',
    ),
  ),
  unprocessedEndTimes: type(UnprocessedEndTimeMapSchema).and(
    type('unknown').describe(
      'List of instances which remained unprocessed. This will create a missing time step in the list of end times.',
    ),
  ),
}).describe('The structure representing the BatchGetFrameMetricDataResponse.')

export type BatchGetFrameMetricDataResponse = typeof BatchGetFrameMetricDataResponseSchema.infer

export const AgentParametersSchema = type({ '[string]': StringSchema })

export type AgentParameters = typeof AgentParametersSchema.infer

export const IntegerSchema = type('number.integer')

export type Integer = typeof IntegerSchema.infer

export const BooleanSchema = type('boolean')

export type Boolean = typeof BooleanSchema.infer

export const AgentConfigurationSchema = type({
  'agentParameters?': type(AgentParametersSchema).and(
    type('unknown').describe(
      '<p> Parameters used by the profiler. The valid parameters are: </p> <ul> <li> <p> <code>MaxStackDepth</code> - The maximum depth of the stacks in the code that is represented in the profile. For example, if CodeGuru Profiler finds a method <code>A</code>, which calls method <code>B</code>, which calls method <code>C</code>, which calls method <code>D</code>, then the depth is 4. If the <code>maxDepth</code> is set to 2, then the profiler evaluates <code>A</code> and <code>B</code>. </p> </li> <li> <p> <code>MemoryUsageLimitPercent</code> - The percentage of memory that is used by the profiler.</p> </li> <li> <p> <code>MinimumTimeForReportingInMilliseconds</code> - The minimum time in milliseconds between sending reports. </p> </li> <li> <p> <code>ReportingIntervalInMilliseconds</code> - The reporting interval in milliseconds used to report profiles. </p> </li> <li> <p> <code>SamplingIntervalInMilliseconds</code> - The sampling interval in milliseconds that is used to profile samples. </p> </li> </ul>',
    ),
  ),
  periodInSeconds: type(IntegerSchema).and(
    type('unknown').describe(
      ' How long a profiling agent should send profiling data using <a href="https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_ConfigureAgent.html"> <code>ConfigureAgent</code> </a>. For example, if this is set to 300, the profiling agent calls <a href="https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_ConfigureAgent.html"> <code>ConfigureAgent</code> </a> every 5 minutes to submit the profiled data collected during that period. ',
    ),
  ),
  shouldProfile: type(BooleanSchema).and(
    type('unknown').describe(
      ' A <code>Boolean</code> that specifies whether the profiling agent collects profiling data or not. Set to <code>true</code> to enable profiling. ',
    ),
  ),
}).describe(
  ' The response of <a href="https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_ConfigureAgent.html"> <code>ConfigureAgent</code> </a> that specifies if an agent profiles or not and for how long to return profiling data. ',
)

export type AgentConfiguration = typeof AgentConfigurationSchema.infer

export const ConfigureAgentResponseSchema = type({
  configuration: type(AgentConfigurationSchema).and(
    type('unknown').describe(
      ' An <a href="https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_AgentConfiguration.html"> <code>AgentConfiguration</code> </a> object that specifies if an agent profiles or not and for how long to return profiling data. ',
    ),
  ),
}).describe('The structure representing the configureAgentResponse.')

export type ConfigureAgentResponse = typeof ConfigureAgentResponseSchema.infer

export const AgentOrchestrationConfigSchema = type({
  profilingEnabled: type(BooleanSchema).and(
    type('unknown').describe(
      ' A <code>Boolean</code> that specifies whether the profiling agent collects profiling data or not. Set to <code>true</code> to enable profiling. ',
    ),
  ),
}).describe(
  ' Specifies whether profiling is enabled or disabled for a profiling group. It is used by <a href="https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_ConfigureAgent.html"> <code>ConfigureAgent</code> </a> to enable or disable profiling for a profiling group. ',
)

export type AgentOrchestrationConfig = typeof AgentOrchestrationConfigSchema.infer

export const ProfilingGroupArnSchema = type('string')

export type ProfilingGroupArn = typeof ProfilingGroupArnSchema.infer

export const ComputePlatformSchema = type("'Default' | 'AWSLambda'")

export type ComputePlatform = typeof ComputePlatformSchema.infer

export const ProfilingGroupNameSchema = type('string')
  .and(/^[\w-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type ProfilingGroupName = typeof ProfilingGroupNameSchema.infer

export const AggregatedProfileTimeSchema = type({
  'period?': type(AggregationPeriodSchema).and(
    type('unknown').describe(
      '<p> The aggregation period. This indicates the period during which an aggregation profile collects posted agent profiles for a profiling group. Use one of three valid durations that are specified using the ISO 8601 format. </p> <ul> <li> <p> <code>P1D</code> — 1 day </p> </li> <li> <p> <code>PT1H</code> — 1 hour </p> </li> <li> <p> <code>PT5M</code> — 5 minutes </p> </li> </ul>',
    ),
  ),
  'start?': type(TimestampSchema).and(
    type('unknown').describe(
      '<p> The time that aggregation of posted agent profiles for a profiling group starts. The aggregation profile contains profiles posted by the agent starting at this time for an aggregation period specified by the <code>period</code> property of the <code>AggregatedProfileTime</code> object. </p> <p> Specify <code>start</code> using the ISO 8601 format. For example, 2020-06-01T13:15:02.001Z represents 1 millisecond past June 1, 2020 1:15:02 PM UTC. </p>',
    ),
  ),
}).describe(
  ' Specifies the aggregation period and aggregation start time for an aggregated profile. An aggregated profile is used to collect posted agent profiles during an aggregation period. There are three possible aggregation periods (1 day, 1 hour, or 5 minutes). ',
)

export type AggregatedProfileTime = typeof AggregatedProfileTimeSchema.infer

export const ProfilingStatusSchema = type({
  'latestAgentOrchestratedAt?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time when the profiling agent most recently pinged back. Specify using the ISO 8601 format. For example, 2020-06-01T13:15:02.001Z represents 1 millisecond past June 1, 2020 1:15:02 PM UTC.',
    ),
  ),
  'latestAgentProfileReportedAt?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time when the most recent profile was received. Specify using the ISO 8601 format. For example, 2020-06-01T13:15:02.001Z represents 1 millisecond past June 1, 2020 1:15:02 PM UTC.',
    ),
  ),
  'latestAggregatedProfile?': type(AggregatedProfileTimeSchema).and(
    type('unknown').describe(
      ' An <a href="https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_AggregatedProfileTime.html"> <code>AggregatedProfileTime</code> </a> object that contains the aggregation period and start time for an aggregated profile. ',
    ),
  ),
}).describe(
  ' Profiling status includes information about the last time a profile agent pinged back, the last time a profile was received, and the aggregation period and start time for the most recent aggregated profile. ',
)

export type ProfilingStatus = typeof ProfilingStatusSchema.infer

export const TagsMapSchema = type({ '[string]': StringSchema })

export type TagsMap = typeof TagsMapSchema.infer

export const ProfilingGroupDescriptionSchema = type({
  'agentOrchestrationConfig?': type(AgentOrchestrationConfigSchema).and(
    type('unknown').describe(
      ' An <a href="https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_AgentOrchestrationConfig.html"> <code>AgentOrchestrationConfig</code> </a> object that indicates if the profiling group is enabled for profiled or not. ',
    ),
  ),
  'arn?': type(ProfilingGroupArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) identifying the profiling group resource.',
    ),
  ),
  'computePlatform?': type(ComputePlatformSchema).and(
    type('unknown').describe(
      ' The compute platform of the profiling group. If it is set to <code>AWSLambda</code>, then the profiled application runs on AWS Lambda. If it is set to <code>Default</code>, then the profiled application runs on a compute platform that is not AWS Lambda, such an Amazon EC2 instance, an on-premises server, or a different platform. The default is <code>Default</code>. ',
    ),
  ),
  'createdAt?': type(TimestampSchema).and(
    type('unknown').describe(
      'The time when the profiling group was created. Specify using the ISO 8601 format. For example, 2020-06-01T13:15:02.001Z represents 1 millisecond past June 1, 2020 1:15:02 PM UTC. ',
    ),
  ),
  'name?': type(ProfilingGroupNameSchema).and(
    type('unknown').describe('The name of the profiling group.'),
  ),
  'profilingStatus?': type(ProfilingStatusSchema).and(
    type('unknown').describe(
      ' A <a href="https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_ProfilingStatus.html"> <code>ProfilingStatus</code> </a> object that includes information about the last time a profile agent pinged back, the last time a profile was received, and the aggregation period and start time for the most recent aggregated profile. ',
    ),
  ),
  'tags?': type(TagsMapSchema).and(
    type('unknown').describe(' A list of the tags that belong to this profiling group. '),
  ),
  'updatedAt?': type(TimestampSchema).and(
    type('unknown').describe(
      ' The date and time when the profiling group was last updated. Specify using the ISO 8601 format. For example, 2020-06-01T13:15:02.001Z represents 1 millisecond past June 1, 2020 1:15:02 PM UTC. ',
    ),
  ),
}).describe(' Contains information about a profiling group. ')

export type ProfilingGroupDescription = typeof ProfilingGroupDescriptionSchema.infer

export const CreateProfilingGroupResponseSchema = type({
  profilingGroup: type(ProfilingGroupDescriptionSchema).and(
    type('unknown').describe(
      ' The returned <a href="https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_ProfilingGroupDescription.html"> <code>ProfilingGroupDescription</code> </a> object that contains information about the created profiling group. ',
    ),
  ),
}).describe('The structure representing the createProfilingGroupResponse.')

export type CreateProfilingGroupResponse = typeof CreateProfilingGroupResponseSchema.infer

export const DeleteProfilingGroupResponseSchema = type({}).describe(
  'The structure representing the deleteProfilingGroupResponse.',
)

export type DeleteProfilingGroupResponse = typeof DeleteProfilingGroupResponseSchema.infer

export const DescribeProfilingGroupResponseSchema = type({
  profilingGroup: type(ProfilingGroupDescriptionSchema).and(
    type('unknown').describe(
      ' The returned <a href="https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_ProfilingGroupDescription.html"> <code>ProfilingGroupDescription</code> </a> object that contains information about the requested profiling group. ',
    ),
  ),
}).describe('The structure representing the describeProfilingGroupResponse.')

export type DescribeProfilingGroupResponse = typeof DescribeProfilingGroupResponseSchema.infer

export const PaginationTokenSchema = type('string')
  .and(/^[\w-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type PaginationToken = typeof PaginationTokenSchema.infer

export const FindingsReportIdSchema = type('string').and(
  /[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}/,
)

export type FindingsReportId = typeof FindingsReportIdSchema.infer

export const FindingsReportSummarySchema = type({
  'id?': type(FindingsReportIdSchema).and(
    type('unknown').describe(
      'The universally unique identifier (UUID) of the recommendation report.',
    ),
  ),
  'profileEndTime?': type(TimestampSchema).and(
    type('unknown').describe(
      ' The end time of the period during which the metric is flagged as anomalous. This is specified using the ISO 8601 format. For example, 2020-06-01T13:15:02.001Z represents 1 millisecond past June 1, 2020 1:15:02 PM UTC. ',
    ),
  ),
  'profileStartTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The start time of the profile the analysis data is about. This is specified using the ISO 8601 format. For example, 2020-06-01T13:15:02.001Z represents 1 millisecond past June 1, 2020 1:15:02 PM UTC.',
    ),
  ),
  'profilingGroupName?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the profiling group that is associated with the analysis data.',
    ),
  ),
  'totalNumberOfFindings?': type(IntegerSchema).and(
    type('unknown').describe(
      'The total number of different recommendations that were found by the analysis.',
    ),
  ),
}).describe(
  ' Information about potential recommendations that might be created from the analysis of profiling data. ',
)

export type FindingsReportSummary = typeof FindingsReportSummarySchema.infer

export const FindingsReportSummariesSchema = type(FindingsReportSummarySchema).array()

export type FindingsReportSummaries = typeof FindingsReportSummariesSchema.infer

export const GetFindingsReportAccountSummaryResponseSchema = type({
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> value to include in a future <code>GetFindingsReportAccountSummary</code> request. When the results of a <code>GetFindingsReportAccountSummary</code> request exceed <code>maxResults</code>, this value can be used to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
    ),
  ),
  reportSummaries: type(FindingsReportSummariesSchema).and(
    type('unknown').describe(
      'The return list of <a href="https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_FindingsReportSummary.html"> <code>FindingsReportSummary</code> </a> objects taht contain summaries of analysis results for all profiling groups in your AWS account.',
    ),
  ),
}).describe('The structure representing the GetFindingsReportAccountSummaryResponse.')

export type GetFindingsReportAccountSummaryResponse =
  typeof GetFindingsReportAccountSummaryResponseSchema.infer

export const GetNotificationConfigurationResponseSchema = type({
  notificationConfiguration: type(NotificationConfigurationSchema).and(
    type('unknown').describe('The current notification configuration for this profiling group.'),
  ),
}).describe('The structure representing the GetNotificationConfigurationResponse.')

export type GetNotificationConfigurationResponse =
  typeof GetNotificationConfigurationResponseSchema.infer

export const RevisionIdSchema = type('string').and(
  /[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}/,
)

export type RevisionId = typeof RevisionIdSchema.infer

export const GetPolicyResponseSchema = type({
  policy: type(StringSchema).and(
    type('unknown').describe(
      'The JSON-formatted resource-based policy attached to the <code>ProfilingGroup</code>.',
    ),
  ),
  revisionId: type(RevisionIdSchema).and(
    type('unknown').describe(
      'A unique identifier for the current revision of the returned policy.',
    ),
  ),
}).describe('The structure representing the <code>getPolicyResponse</code>.')

export type GetPolicyResponse = typeof GetPolicyResponseSchema.infer

export const AggregatedProfileSchema = type('string')

export type AggregatedProfile = typeof AggregatedProfileSchema.infer

export const GetProfileResponseSchema = type({
  profile: type(AggregatedProfileSchema).and(
    type('unknown').describe('Information about the profile.'),
  ),
}).describe('The structure representing the getProfileResponse.')

export type GetProfileResponse = typeof GetProfileResponseSchema.infer

export const FeedbackTypeSchema = type("'Positive' | 'Negative'")

export type FeedbackType = typeof FeedbackTypeSchema.infer

export const UserFeedbackSchema = type({
  type: type(FeedbackTypeSchema).and(
    type('unknown').describe(
      'Optional <code>Positive</code> or <code>Negative</code> feedback submitted by the user about whether the recommendation is useful or not.',
    ),
  ),
}).describe(
  'Feedback that can be submitted for each instance of an anomaly by the user. Feedback is be used for improvements in generating recommendations for the application.',
)

export type UserFeedback = typeof UserFeedbackSchema.infer

export const AnomalyInstanceSchema = type({
  'endTime?': type(TimestampSchema).and(
    type('unknown').describe(
      ' The end time of the period during which the metric is flagged as anomalous. This is specified using the ISO 8601 format. For example, 2020-06-01T13:15:02.001Z represents 1 millisecond past June 1, 2020 1:15:02 PM UTC. ',
    ),
  ),
  id: type(StringSchema).and(
    type('unknown').describe(
      ' The universally unique identifier (UUID) of an instance of an anomaly in a metric. ',
    ),
  ),
  startTime: type(TimestampSchema).and(
    type('unknown').describe(
      ' The start time of the period during which the metric is flagged as anomalous. This is specified using the ISO 8601 format. For example, 2020-06-01T13:15:02.001Z represents 1 millisecond past June 1, 2020 1:15:02 PM UTC. ',
    ),
  ),
  'userFeedback?': type(UserFeedbackSchema).and(
    type('unknown').describe(
      'Feedback type on a specific instance of anomaly submitted by the user.',
    ),
  ),
}).describe('The specific duration in which the metric is flagged as anomalous.')

export type AnomalyInstance = typeof AnomalyInstanceSchema.infer

export const AnomalyInstancesSchema = type(AnomalyInstanceSchema).array()

export type AnomalyInstances = typeof AnomalyInstancesSchema.infer

export const StringsSchema = type(StringSchema).array()

export type Strings = typeof StringsSchema.infer

export const MetricSchema = type({
  frameName: type(StringSchema).and(
    type('unknown').describe(
      ' The name of the method that appears as a frame in any stack in a profile. ',
    ),
  ),
  threadStates: type(StringsSchema).and(
    type('unknown').describe(
      ' The list of application runtime thread states that is used to calculate the metric value for the frame. ',
    ),
  ),
  type: type(MetricTypeSchema).and(
    type('unknown').describe(
      ' A type that specifies how a metric for a frame is analyzed. The supported value <code>AggregatedRelativeTotalTime</code> is an aggregation of the metric value for one frame that is calculated across the occurences of all frames in a profile.',
    ),
  ),
}).describe(
  ' Details about the metric that the analysis used when it detected the anomaly. The metric what is analyzed to create recommendations. It includes the name of the frame that was analyzed and the type and thread states used to derive the metric value for that frame. ',
)

export type Metric = typeof MetricSchema.infer

export const AnomalySchema = type({
  instances: type(AnomalyInstancesSchema).and(
    type('unknown').describe(
      ' A list of the instances of the detected anomalies during the requested period. ',
    ),
  ),
  metric: type(MetricSchema).and(
    type('unknown').describe(
      ' Details about the metric that the analysis used when it detected the anomaly. The metric includes the name of the frame that was analyzed with the type and thread states used to derive the metric value for that frame. ',
    ),
  ),
  reason: type(StringSchema).and(
    type('unknown').describe('The reason for which metric was flagged as anomalous.'),
  ),
}).describe(
  ' Details about an anomaly in a specific metric of application profile. The anomaly is detected using analysis of the metric data over a period of time. ',
)

export type Anomaly = typeof AnomalySchema.infer

export const AnomaliesSchema = type(AnomalySchema).array()

export type Anomalies = typeof AnomaliesSchema.infer

export const DoubleSchema = type('number')

export type Double = typeof DoubleSchema.infer

export const TargetFrameSchema = type(StringSchema).array()

export type TargetFrame = typeof TargetFrameSchema.infer

export const TargetFramesSchema = type(TargetFrameSchema).array()

export type TargetFrames = typeof TargetFramesSchema.infer

export const PercentageSchema = type('number >= 0 & number <= 100')

export type Percentage = typeof PercentageSchema.infer

export const PatternSchema = type({
  'countersToAggregate?': type(StringsSchema).and(
    type('unknown').describe(
      ' A list of the different counters used to determine if there is a match. ',
    ),
  ),
  'description?': type(StringSchema).and(
    type('unknown').describe(
      'The description of the recommendation. This explains a potential inefficiency in a profiled application.',
    ),
  ),
  'id?': type(StringSchema).and(
    type('unknown').describe('The universally unique identifier (UUID) of this pattern.'),
  ),
  'name?': type(StringSchema).and(type('unknown').describe('The name for this pattern.')),
  'resolutionSteps?': type(StringSchema).and(
    type('unknown').describe(
      ' A string that contains the steps recommended to address the potential inefficiency. ',
    ),
  ),
  'targetFrames?': type(TargetFramesSchema).and(
    type('unknown').describe(
      'A list of frame names that were searched during the analysis that generated a recommendation.',
    ),
  ),
  'thresholdPercent?': type(PercentageSchema).and(
    type('unknown').describe(
      ' The percentage of time an application spends in one method that triggers a recommendation. The percentage of time is the same as the percentage of the total gathered sample counts during analysis. ',
    ),
  ),
}).describe(' A set of rules used to make a recommendation during an analysis. ')

export type Pattern = typeof PatternSchema.infer

export const MatchSchema = type({
  'frameAddress?': type(StringSchema).and(
    type('unknown').describe(
      'The location in the profiling graph that contains a recommendation found during analysis.',
    ),
  ),
  'targetFramesIndex?': type(IntegerSchema).and(
    type('unknown').describe('The target frame that triggered a match.'),
  ),
  'thresholdBreachValue?': type(DoubleSchema).and(
    type('unknown').describe(
      'The value in the profile data that exceeded the recommendation threshold.',
    ),
  ),
}).describe('The part of a profile that contains a recommendation found during analysis.')

export type Match = typeof MatchSchema.infer

export const MatchesSchema = type(MatchSchema).array()

export type Matches = typeof MatchesSchema.infer

export const RecommendationSchema = type({
  allMatchesCount: type(IntegerSchema).and(
    type('unknown').describe('How many different places in the profile graph triggered a match.'),
  ),
  allMatchesSum: type(DoubleSchema).and(
    type('unknown').describe('How much of the total sample count is potentially affected.'),
  ),
  endTime: type(TimestampSchema).and(
    type('unknown').describe(
      'End time of the profile that was used by this analysis. This is specified using the ISO 8601 format. For example, 2020-06-01T13:15:02.001Z represents 1 millisecond past June 1, 2020 1:15:02 PM UTC.',
    ),
  ),
  pattern: type(PatternSchema).and(
    type('unknown').describe(
      'The pattern that analysis recognized in the profile to make this recommendation.',
    ),
  ),
  startTime: type(TimestampSchema).and(
    type('unknown').describe(
      'The start time of the profile that was used by this analysis. This is specified using the ISO 8601 format. For example, 2020-06-01T13:15:02.001Z represents 1 millisecond past June 1, 2020 1:15:02 PM UTC.',
    ),
  ),
  topMatches: type(MatchesSchema).and(
    type('unknown').describe('List of the matches with most impact. '),
  ),
}).describe('A potential improvement that was found from analyzing the profiling data.')

export type Recommendation = typeof RecommendationSchema.infer

export const RecommendationsSchema = type(RecommendationSchema).array()

export type Recommendations = typeof RecommendationsSchema.infer

export const GetRecommendationsResponseSchema = type({
  anomalies: type(AnomaliesSchema).and(
    type('unknown').describe(
      ' The list of anomalies that the analysis has found for this profile. ',
    ),
  ),
  profileEndTime: type(TimestampSchema).and(
    type('unknown').describe(
      ' The end time of the profile the analysis data is about. This is specified using the ISO 8601 format. For example, 2020-06-01T13:15:02.001Z represents 1 millisecond past June 1, 2020 1:15:02 PM UTC. ',
    ),
  ),
  profileStartTime: type(TimestampSchema).and(
    type('unknown').describe(
      ' The start time of the profile the analysis data is about. This is specified using the ISO 8601 format. For example, 2020-06-01T13:15:02.001Z represents 1 millisecond past June 1, 2020 1:15:02 PM UTC. ',
    ),
  ),
  profilingGroupName: type(ProfilingGroupNameSchema).and(
    type('unknown').describe('The name of the profiling group the analysis data is about.'),
  ),
  recommendations: type(RecommendationsSchema).and(
    type('unknown').describe(
      'The list of recommendations that the analysis found for this profile.',
    ),
  ),
}).describe('The structure representing the GetRecommendationsResponse.')

export type GetRecommendationsResponse = typeof GetRecommendationsResponseSchema.infer

export const ListFindingsReportsResponseSchema = type({
  findingsReportSummaries: type(FindingsReportSummariesSchema).and(
    type('unknown').describe('The list of analysis results summaries.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> value to include in a future <code>ListFindingsReports</code> request. When the results of a <code>ListFindingsReports</code> request exceed <code>maxResults</code>, this value can be used to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
    ),
  ),
}).describe('The structure representing the ListFindingsReportsResponse.')

export type ListFindingsReportsResponse = typeof ListFindingsReportsResponseSchema.infer

export const ProfileTimeSchema = type({
  'start?': type(TimestampSchema).and(
    type('unknown').describe(
      'The start time of a profile. It is specified using the ISO 8601 format. For example, 2020-06-01T13:15:02.001Z represents 1 millisecond past June 1, 2020 1:15:02 PM UTC.',
    ),
  ),
}).describe(' Contains the start time of a profile. ')

export type ProfileTime = typeof ProfileTimeSchema.infer

export const ProfileTimesSchema = type(ProfileTimeSchema).array()

export type ProfileTimes = typeof ProfileTimesSchema.infer

export const ListProfileTimesResponseSchema = type({
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> value to include in a future <code>ListProfileTimes</code> request. When the results of a <code>ListProfileTimes</code> request exceed <code>maxResults</code>, this value can be used to retrieve the next page of results. This value is <code>null</code> when there are no more results to return. ',
    ),
  ),
  profileTimes: type(ProfileTimesSchema).and(
    type('unknown').describe(
      'The list of start times of the available profiles for the aggregation period in the specified time range. ',
    ),
  ),
}).describe('The structure representing the listProfileTimesResponse.')

export type ListProfileTimesResponse = typeof ListProfileTimesResponseSchema.infer

export const ProfilingGroupNamesSchema = type(ProfilingGroupNameSchema).array()

export type ProfilingGroupNames = typeof ProfilingGroupNamesSchema.infer

export const ProfilingGroupDescriptionsSchema = type(ProfilingGroupDescriptionSchema).array()

export type ProfilingGroupDescriptions = typeof ProfilingGroupDescriptionsSchema.infer

export const ListProfilingGroupsResponseSchema = type({
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> value to include in a future <code>ListProfilingGroups</code> request. When the results of a <code>ListProfilingGroups</code> request exceed <code>maxResults</code>, this value can be used to retrieve the next page of results. This value is <code>null</code> when there are no more results to return. ',
    ),
  ),
  profilingGroupNames: type(ProfilingGroupNamesSchema).and(
    type('unknown').describe(
      ' A returned list of profiling group names. A list of the names is returned only if <code>includeDescription</code> is <code>false</code>, otherwise a list of <a href="https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_ProfilingGroupDescription.html"> <code>ProfilingGroupDescription</code> </a> objects is returned. ',
    ),
  ),
  'profilingGroups?': type(ProfilingGroupDescriptionsSchema).and(
    type('unknown').describe(
      ' A returned list <a href="https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_ProfilingGroupDescription.html"> <code>ProfilingGroupDescription</code> </a> objects. A list of <a href="https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_ProfilingGroupDescription.html"> <code>ProfilingGroupDescription</code> </a> objects is returned only if <code>includeDescription</code> is <code>true</code>, otherwise a list of profiling group names is returned. ',
    ),
  ),
}).describe('The structure representing the listProfilingGroupsResponse.')

export type ListProfilingGroupsResponse = typeof ListProfilingGroupsResponseSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'tags?': type(TagsMapSchema).and(
    type('unknown').describe(
      ' The list of tags assigned to the specified resource. This is the list of tags returned in the response. ',
    ),
  ),
})

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const PostAgentProfileResponseSchema = type({}).describe(
  'The structure representing the postAgentProfileResponse.',
)

export type PostAgentProfileResponse = typeof PostAgentProfileResponseSchema.infer

export const PutPermissionResponseSchema = type({
  policy: type(StringSchema).and(
    type('unknown').describe(
      ' The JSON-formatted resource-based policy on the profiling group that includes the added permissions. ',
    ),
  ),
  revisionId: type(RevisionIdSchema).and(
    type('unknown').describe(
      ' A universally unique identifier (UUID) for the revision of the resource-based policy that includes the added permissions. The JSON-formatted policy is in the <code>policy</code> element of the response. ',
    ),
  ),
}).describe('The structure representing the <code>putPermissionResponse</code>.')

export type PutPermissionResponse = typeof PutPermissionResponseSchema.infer

export const PrincipalSchema = type('string')

export type Principal = typeof PrincipalSchema.infer

export const RemoveNotificationChannelResponseSchema = type({
  'notificationConfiguration?': type(NotificationConfigurationSchema).and(
    type('unknown').describe('The new notification configuration for this profiling group.'),
  ),
}).describe('The structure representing the RemoveNotificationChannelResponse.')

export type RemoveNotificationChannelResponse = typeof RemoveNotificationChannelResponseSchema.infer

export const RemovePermissionResponseSchema = type({
  policy: type(StringSchema).and(
    type('unknown').describe(
      ' The JSON-formatted resource-based policy on the profiling group after the specified permissions were removed. ',
    ),
  ),
  revisionId: type(RevisionIdSchema).and(
    type('unknown').describe(
      ' A universally unique identifier (UUID) for the revision of the resource-based policy after the specified permissions were removed. The updated JSON-formatted policy is in the <code>policy</code> element of the response. ',
    ),
  ),
}).describe('The structure representing the <code>removePermissionResponse</code>.')

export type RemovePermissionResponse = typeof RemovePermissionResponseSchema.infer

export const SubmitFeedbackResponseSchema = type({}).describe(
  'The structure representing the SubmitFeedbackResponse.',
)

export type SubmitFeedbackResponse = typeof SubmitFeedbackResponseSchema.infer

export const TagResourceResponseSchema = type({})

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const UntagResourceResponseSchema = type({})

export type UntagResourceResponse = typeof UntagResourceResponseSchema.infer

export const UpdateProfilingGroupResponseSchema = type({
  profilingGroup: type(ProfilingGroupDescriptionSchema).and(
    type('unknown').describe(
      ' A <a href="https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_ProfilingGroupDescription.html"> <code>ProfilingGroupDescription</code> </a> that contains information about the returned updated profiling group. ',
    ),
  ),
}).describe('The structure representing the updateProfilingGroupResponse.')

export type UpdateProfilingGroupResponse = typeof UpdateProfilingGroupResponseSchema.infer

export const ActionGroupSchema = type("'agentPermissions'")

export type ActionGroup = typeof ActionGroupSchema.infer

export const AddNotificationChannelsRequestSchema = type({
  channels: type(ChannelsSchema).and(
    type('unknown').describe('One or 2 channels to report to when anomalies are detected.'),
  ),
}).describe('The structure representing the AddNotificationChannelsRequest.')

export type AddNotificationChannelsRequest = typeof AddNotificationChannelsRequestSchema.infer

export const AgentParameterFieldSchema = type(
  "'SamplingIntervalInMilliseconds' | 'ReportingIntervalInMilliseconds' | 'MinimumTimeForReportingInMilliseconds' | 'MemoryUsageLimitPercent' | 'MaxStackDepth'",
)

export type AgentParameterField = typeof AgentParameterFieldSchema.infer

export const AgentProfileSchema = type('string')

export type AgentProfile = typeof AgentProfileSchema.infer

export const AnomalyInstanceIdSchema = type('string').and(
  /[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}/,
)

export type AnomalyInstanceId = typeof AnomalyInstanceIdSchema.infer

export const FrameMetricsSchema = type(FrameMetricSchema).array()

export type FrameMetrics = typeof FrameMetricsSchema.infer

export const PeriodSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type Period = typeof PeriodSchema.infer

export const BatchGetFrameMetricDataRequestSchema = type({
  'frameMetrics?': type(FrameMetricsSchema).and(
    type('unknown').describe(
      ' The details of the metrics that are used to request a time series of values. The metric includes the name of the frame, the aggregation type to calculate the metric value for the frame, and the thread states to use to get the count for the metric value of the frame.',
    ),
  ),
}).describe('The structure representing the BatchGetFrameMetricDataRequest.')

export type BatchGetFrameMetricDataRequest = typeof BatchGetFrameMetricDataRequestSchema.infer

export const ClientTokenSchema = type('string')
  .and(/^[\w-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type ClientToken = typeof ClientTokenSchema.infer

export const FleetInstanceIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type FleetInstanceId = typeof FleetInstanceIdSchema.infer

export const MetadataSchema = type({ '[string]': StringSchema })

export type Metadata = typeof MetadataSchema.infer

export const ConfigureAgentRequestSchema = type({
  'fleetInstanceId?': type(FleetInstanceIdSchema).and(
    type('unknown').describe(
      " A universally unique identifier (UUID) for a profiling instance. For example, if the profiling instance is an Amazon EC2 instance, it is the instance ID. If it is an AWS Fargate container, it is the container's task ID. ",
    ),
  ),
  'metadata?': type(MetadataSchema).and(
    type('unknown').describe(
      '<p> Metadata captured about the compute platform the agent is running on. It includes information about sampling and reporting. The valid fields are:</p> <ul> <li> <p> <code>COMPUTE_PLATFORM</code> - The compute platform on which the agent is running </p> </li> <li> <p> <code>AGENT_ID</code> - The ID for an agent instance. </p> </li> <li> <p> <code>AWS_REQUEST_ID</code> - The AWS request ID of a Lambda invocation. </p> </li> <li> <p> <code>EXECUTION_ENVIRONMENT</code> - The execution environment a Lambda function is running on. </p> </li> <li> <p> <code>LAMBDA_FUNCTION_ARN</code> - The Amazon Resource Name (ARN) that is used to invoke a Lambda function. </p> </li> <li> <p> <code>LAMBDA_MEMORY_LIMIT_IN_MB</code> - The memory allocated to a Lambda function. </p> </li> <li> <p> <code>LAMBDA_REMAINING_TIME_IN_MILLISECONDS</code> - The time in milliseconds before execution of a Lambda function times out. </p> </li> <li> <p> <code>LAMBDA_TIME_GAP_BETWEEN_INVOKES_IN_MILLISECONDS</code> - The time in milliseconds between two invocations of a Lambda function. </p> </li> <li> <p> <code>LAMBDA_PREVIOUS_EXECUTION_TIME_IN_MILLISECONDS</code> - The time in milliseconds for the previous Lambda invocation. </p> </li> </ul>',
    ),
  ),
}).describe('The structure representing the configureAgentRequest.')

export type ConfigureAgentRequest = typeof ConfigureAgentRequestSchema.infer

export const CreateProfilingGroupRequestSchema = type({
  'agentOrchestrationConfig?': type(AgentOrchestrationConfigSchema).and(
    type('unknown').describe(
      ' Specifies whether profiling is enabled or disabled for the created profiling group. ',
    ),
  ),
  'computePlatform?': type(ComputePlatformSchema).and(
    type('unknown').describe(
      ' The compute platform of the profiling group. Use <code>AWSLambda</code> if your application runs on AWS Lambda. Use <code>Default</code> if your application runs on a compute platform that is not AWS Lambda, such an Amazon EC2 instance, an on-premises server, or a different platform. If not specified, <code>Default</code> is used. ',
    ),
  ),
  profilingGroupName: type(ProfilingGroupNameSchema).and(
    type('unknown').describe('The name of the profiling group to create.'),
  ),
  'tags?': type(TagsMapSchema).and(
    type('unknown').describe(' A list of tags to add to the created profiling group. '),
  ),
}).describe('The structure representing the createProfiliingGroupRequest.')

export type CreateProfilingGroupRequest = typeof CreateProfilingGroupRequestSchema.infer

export const DeleteProfilingGroupRequestSchema = type({}).describe(
  'The structure representing the deleteProfilingGroupRequest.',
)

export type DeleteProfilingGroupRequest = typeof DeleteProfilingGroupRequestSchema.infer

export const DescribeProfilingGroupRequestSchema = type({}).describe(
  'The structure representing the describeProfilingGroupRequest.',
)

export type DescribeProfilingGroupRequest = typeof DescribeProfilingGroupRequestSchema.infer

export const MaxResultsSchema = type('number.integer >= 1 & number.integer <= 1000')

export type MaxResults = typeof MaxResultsSchema.infer

export const GetFindingsReportAccountSummaryRequestSchema = type({}).describe(
  'The structure representing the GetFindingsReportAccountSummaryRequest.',
)

export type GetFindingsReportAccountSummaryRequest =
  typeof GetFindingsReportAccountSummaryRequestSchema.infer

export const GetNotificationConfigurationRequestSchema = type({}).describe(
  'The structure representing the GetNotificationConfigurationRequest.',
)

export type GetNotificationConfigurationRequest =
  typeof GetNotificationConfigurationRequestSchema.infer

export const GetPolicyRequestSchema = type({}).describe(
  ' The structure representing the <code>getPolicyRequest</code>. ',
)

export type GetPolicyRequest = typeof GetPolicyRequestSchema.infer

export const MaxDepthSchema = type('number.integer >= 1 & number.integer <= 10000')

export type MaxDepth = typeof MaxDepthSchema.infer

export const GetProfileRequestSchema = type({}).describe(
  'The structure representing the getProfileRequest.',
)

export type GetProfileRequest = typeof GetProfileRequestSchema.infer

export const LocaleSchema = type('string').describe(
  'BCP47 language code. Supported locales: de-DE, en-GB, en-US, es-ES, fr-FR, it-IT, ja-JP, ko-KR, pt-BR, zh-CN, zh-TW',
)

export type Locale = typeof LocaleSchema.infer

export const GetRecommendationsRequestSchema = type({}).describe(
  'The structure representing the GetRecommendationsRequest.',
)

export type GetRecommendationsRequest = typeof GetRecommendationsRequestSchema.infer

export const ListFindingsReportsRequestSchema = type({}).describe(
  'The structure representing the ListFindingsReportsRequest.',
)

export type ListFindingsReportsRequest = typeof ListFindingsReportsRequestSchema.infer

export const OrderBySchema = type("'TimestampDescending' | 'TimestampAscending'")

export type OrderBy = typeof OrderBySchema.infer

export const ListProfileTimesRequestSchema = type({}).describe(
  'The structure representing the listProfileTimesRequest.',
)

export type ListProfileTimesRequest = typeof ListProfileTimesRequestSchema.infer

export const ListProfilingGroupsRequestSchema = type({}).describe(
  'The structure representing the listProfilingGroupsRequest.',
)

export type ListProfilingGroupsRequest = typeof ListProfilingGroupsRequestSchema.infer

export const ListTagsForResourceRequestSchema = type({})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const MetadataFieldSchema = type(
  "'ComputePlatform' | 'AgentId' | 'AwsRequestId' | 'ExecutionEnvironment' | 'LambdaFunctionArn' | 'LambdaMemoryLimitInMB' | 'LambdaRemainingTimeInMilliseconds' | 'LambdaTimeGapBetweenInvokesInMilliseconds' | 'LambdaPreviousExecutionTimeInMilliseconds'",
)

export type MetadataField = typeof MetadataFieldSchema.infer

export const PostAgentProfileRequestSchema = type({
  agentProfile: type(AgentProfileSchema).and(
    type('unknown').describe(' The submitted profiling data. '),
  ),
}).describe('The structure representing the postAgentProfileRequest.')

export type PostAgentProfileRequest = typeof PostAgentProfileRequestSchema.infer

export const PrincipalsSchema = type(type(PrincipalSchema).array()).and(
  type('1 <= unknown[] <= 50'),
)

export type Principals = typeof PrincipalsSchema.infer

export const PutPermissionRequestSchema = type({
  principals: type(PrincipalsSchema).and(
    type('unknown').describe(
      ' A list ARNs for the roles and users you want to grant access to the profiling group. Wildcards are not are supported in the ARNs. ',
    ),
  ),
  'revisionId?': type(RevisionIdSchema).and(
    type('unknown').describe(
      ' A universally unique identifier (UUID) for the revision of the policy you are adding to the profiling group. Do not specify this when you add permissions to a profiling group for the first time. If a policy already exists on the profiling group, you must specify the <code>revisionId</code>. ',
    ),
  ),
}).describe('The structure representing the <code>putPermissionRequest</code>.')

export type PutPermissionRequest = typeof PutPermissionRequestSchema.infer

export const RemoveNotificationChannelRequestSchema = type({}).describe(
  'The structure representing the RemoveNotificationChannelRequest.',
)

export type RemoveNotificationChannelRequest = typeof RemoveNotificationChannelRequestSchema.infer

export const RemovePermissionRequestSchema = type({}).describe(
  ' <pre><code> The structure representing the &lt;code&gt;removePermissionRequest&lt;/code&gt;.&lt;/p&gt; </code></pre>',
)

export type RemovePermissionRequest = typeof RemovePermissionRequestSchema.infer

export const SubmitFeedbackRequestSchema = type({
  'comment?': type(StringSchema).and(
    type('unknown').describe('Optional feedback about this anomaly.'),
  ),
  type: type(FeedbackTypeSchema).and(
    type('unknown').describe(
      ' The feedback tpye. Thee are two valid values, <code>Positive</code> and <code>Negative</code>. ',
    ),
  ),
}).describe('The structure representing the SubmitFeedbackRequest.')

export type SubmitFeedbackRequest = typeof SubmitFeedbackRequestSchema.infer

export const TagKeysSchema = type(StringSchema).array()

export type TagKeys = typeof TagKeysSchema.infer

export const TagResourceRequestSchema = type({
  tags: type(TagsMapSchema).and(
    type('unknown').describe(' The list of tags that are added to the specified resource. '),
  ),
})

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const UntagResourceRequestSchema = type({})

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateProfilingGroupRequestSchema = type({
  agentOrchestrationConfig: type(AgentOrchestrationConfigSchema).and(
    type('unknown').describe(
      ' Specifies whether profiling is enabled or disabled for a profiling group. ',
    ),
  ),
}).describe('The structure representing the updateProfilingGroupRequest.')

export type UpdateProfilingGroupRequest = typeof UpdateProfilingGroupRequestSchema.infer

export const XAmzContentSha256ParamsSchema = type('string')
export const XAmzDateParamsSchema = type('string')
export const XAmzAlgorithmParamsSchema = type('string')
export const XAmzCredentialParamsSchema = type('string')
export const XAmzSecurityTokenParamsSchema = type('string')
export const XAmzSignatureParamsSchema = type('string')
export const XAmzSignedHeadersParamsSchema = type('string')

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const getProfilingGroupsProfilingGroupNameNotificationConfigurationHandler = defineHandler({
  param: {
    '~standard': type({
      profilingGroupName: type('string')
        .and(/^[\w-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetNotificationConfigurationResponseSchema['~standard'] },
})

export const postProfilingGroupsProfilingGroupNameNotificationConfigurationHandler = defineHandler({
  param: {
    '~standard': type({
      profilingGroupName: type('string')
        .and(/^[\w-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      channels: type(type(ChannelSchema).array())
        .and(type('1 <= unknown[] <= 2'))
        .describe('One or 2 channels to report to when anomalies are detected.'),
    })['~standard'],
  },
  response: { '~standard': AddNotificationChannelsResponseSchema['~standard'] },
})

export const postProfilingGroupsProfilingGroupNameFramesMetricsHandler = defineHandler({
  param: {
    '~standard': type({
      profilingGroupName: type('string')
        .and(/^[\w-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'endTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'period?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      'startTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'targetResolution?': "'PT5M' | 'PT1H' | 'P1D'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'frameMetrics?': type(FrameMetricSchema)
        .array()
        .describe(
          ' The details of the metrics that are used to request a time series of values. The metric includes the name of the frame, the aggregation type to calculate the metric value for the frame, and the thread states to use to get the count for the metric value of the frame.',
        ),
    })['~standard'],
  },
  response: { '~standard': BatchGetFrameMetricDataResponseSchema['~standard'] },
})

export const postProfilingGroupsProfilingGroupNameConfigureAgentHandler = defineHandler({
  param: {
    '~standard': type({
      profilingGroupName: type('string')
        .and(/^[\w-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'fleetInstanceId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          " A universally unique identifier (UUID) for a profiling instance. For example, if the profiling instance is an Amazon EC2 instance, it is the instance ID. If it is an AWS Fargate container, it is the container's task ID. ",
        ),
      'metadata?': type({ '[string]': StringSchema }).describe(
        '<p> Metadata captured about the compute platform the agent is running on. It includes information about sampling and reporting. The valid fields are:</p> <ul> <li> <p> <code>COMPUTE_PLATFORM</code> - The compute platform on which the agent is running </p> </li> <li> <p> <code>AGENT_ID</code> - The ID for an agent instance. </p> </li> <li> <p> <code>AWS_REQUEST_ID</code> - The AWS request ID of a Lambda invocation. </p> </li> <li> <p> <code>EXECUTION_ENVIRONMENT</code> - The execution environment a Lambda function is running on. </p> </li> <li> <p> <code>LAMBDA_FUNCTION_ARN</code> - The Amazon Resource Name (ARN) that is used to invoke a Lambda function. </p> </li> <li> <p> <code>LAMBDA_MEMORY_LIMIT_IN_MB</code> - The memory allocated to a Lambda function. </p> </li> <li> <p> <code>LAMBDA_REMAINING_TIME_IN_MILLISECONDS</code> - The time in milliseconds before execution of a Lambda function times out. </p> </li> <li> <p> <code>LAMBDA_TIME_GAP_BETWEEN_INVOKES_IN_MILLISECONDS</code> - The time in milliseconds between two invocations of a Lambda function. </p> </li> <li> <p> <code>LAMBDA_PREVIOUS_EXECUTION_TIME_IN_MILLISECONDS</code> - The time in milliseconds for the previous Lambda invocation. </p> </li> </ul>',
      ),
    })['~standard'],
  },
  response: { '~standard': ConfigureAgentResponseSchema['~standard'] },
})

export const getProfilingGroupsProfilingGroupNameHandler = defineHandler({
  param: {
    '~standard': type({
      profilingGroupName: type('string')
        .and(/^[\w-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribeProfilingGroupResponseSchema['~standard'] },
})

export const putProfilingGroupsProfilingGroupNameHandler = defineHandler({
  param: {
    '~standard': type({
      profilingGroupName: type('string')
        .and(/^[\w-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      agentOrchestrationConfig: type({
        'profilingEnabled?': type(BooleanSchema).and(
          type('unknown').describe(
            ' A <code>Boolean</code> that specifies whether the profiling agent collects profiling data or not. Set to <code>true</code> to enable profiling. ',
          ),
        ),
      }).describe(
        ' Specifies whether profiling is enabled or disabled for a profiling group. It is used by <a href="https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_ConfigureAgent.html"> <code>ConfigureAgent</code> </a> to enable or disable profiling for a profiling group. ',
      ),
    })['~standard'],
  },
  response: { '~standard': UpdateProfilingGroupResponseSchema['~standard'] },
})

export const deleteProfilingGroupsProfilingGroupNameHandler = defineHandler({
  param: {
    '~standard': type({
      profilingGroupName: type('string')
        .and(/^[\w-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteProfilingGroupResponseSchema['~standard'] },
})

export const getProfilingGroupsProfilingGroupNamePolicyHandler = defineHandler({
  param: {
    '~standard': type({
      profilingGroupName: type('string')
        .and(/^[\w-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetPolicyResponseSchema['~standard'] },
})

export const getProfilingGroupsProfilingGroupNameProfileHandler = defineHandler({
  param: {
    '~standard': type({
      profilingGroupName: type('string')
        .and(/^[\w-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'endTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'maxDepth?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 10000'),
      'period?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      'startTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'accept?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetProfileResponseSchema['~standard'] },
})

export const getProfilingGroupsProfilingGroupNameProfileTimesEndTimePeriodStartTimeHandler =
  defineHandler({
    param: {
      '~standard': type({
        profilingGroupName: type('string')
          .and(/^[\w-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      })['~standard'],
    },
    query: {
      '~standard': type({
        endTime: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'nextToken?': type('string')
          .and(/^[\w-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'orderBy?': "'TimestampDescending' | 'TimestampAscending'",
        period: "'PT5M' | 'PT1H' | 'P1D'",
        startTime: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      })['~standard'],
    },
    response: { '~standard': ListProfileTimesResponseSchema['~standard'] },
  })

export const getProfilingGroupsHandler = defineHandler({
  query: {
    '~standard': type({
      'includeDescription?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'nextToken?': type('string')
        .and(/^[\w-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListProfilingGroupsResponseSchema['~standard'] },
})

export const postProfilingGroupsProfilingGroupNameAgentProfileContentTypeHandler = defineHandler({
  param: {
    '~standard': type({
      profilingGroupName: type('string')
        .and(/^[\w-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'profileToken?': type('string')
        .and(/^[\w-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'content-type': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({ agentProfile: type('string').describe(' The submitted profiling data. ') })[
      '~standard'
    ],
  },
  response: { '~standard': PostAgentProfileResponseSchema['~standard'] },
})

export const putProfilingGroupsProfilingGroupNamePolicyActionGroupHandler = defineHandler({
  param: {
    '~standard': type({
      actionGroup: "'agentPermissions'",
      profilingGroupName: type('string')
        .and(/^[\w-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      principals: type(type(PrincipalSchema).array())
        .and(type('1 <= unknown[] <= 50'))
        .describe(
          ' A list ARNs for the roles and users you want to grant access to the profiling group. Wildcards are not are supported in the ARNs. ',
        ),
      'revisionId?': type('string')
        .and(/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}/)
        .describe(
          ' A universally unique identifier (UUID) for the revision of the policy you are adding to the profiling group. Do not specify this when you add permissions to a profiling group for the first time. If a policy already exists on the profiling group, you must specify the <code>revisionId</code>. ',
        ),
    })['~standard'],
  },
  response: { '~standard': PutPermissionResponseSchema['~standard'] },
})

export const deleteProfilingGroupsProfilingGroupNameNotificationConfigurationChannelIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        channelId: type('string').and(
          /[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}/,
        ),
        profilingGroupName: type('string')
          .and(/^[\w-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      })['~standard'],
    },
    response: { '~standard': RemoveNotificationChannelResponseSchema['~standard'] },
  })

export const deleteProfilingGroupsProfilingGroupNamePolicyActionGroupRevisionIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        actionGroup: "'agentPermissions'",
        profilingGroupName: type('string')
          .and(/^[\w-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      })['~standard'],
    },
    query: {
      '~standard': type({
        revisionId: type('string').and(
          /[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}/,
        ),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      })['~standard'],
    },
    response: { '~standard': RemovePermissionResponseSchema['~standard'] },
  })

export const postProfilingGroupsClientTokenHandler = defineHandler({
  query: {
    '~standard': type({
      clientToken: type('string')
        .and(/^[\w-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'agentOrchestrationConfig?': type({
        'profilingEnabled?': type(BooleanSchema).and(
          type('unknown').describe(
            ' A <code>Boolean</code> that specifies whether the profiling agent collects profiling data or not. Set to <code>true</code> to enable profiling. ',
          ),
        ),
      }).describe(
        ' Specifies whether profiling is enabled or disabled for a profiling group. It is used by <a href="https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_ConfigureAgent.html"> <code>ConfigureAgent</code> </a> to enable or disable profiling for a profiling group. ',
      ),
      'computePlatform?': type("'Default' | 'AWSLambda'").describe(
        ' The compute platform of the profiling group. Use <code>AWSLambda</code> if your application runs on AWS Lambda. Use <code>Default</code> if your application runs on a compute platform that is not AWS Lambda, such an Amazon EC2 instance, an on-premises server, or a different platform. If not specified, <code>Default</code> is used. ',
      ),
      profilingGroupName: type('string')
        .and(/^[\w-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The name of the profiling group to create.'),
      'tags?': type({ '[string]': StringSchema }).describe(
        ' A list of tags to add to the created profiling group. ',
      ),
    })['~standard'],
  },
  response: { '~standard': CreateProfilingGroupResponseSchema['~standard'] },
})

export const getInternalFindingsReportsHandler = defineHandler({
  query: {
    '~standard': type({
      'dailyReportsOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'nextToken?': type('string')
        .and(/^[\w-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetFindingsReportAccountSummaryResponseSchema['~standard'] },
})

export const getInternalProfilingGroupsProfilingGroupNameRecommendationsEndTimeStartTimeHandler =
  defineHandler({
    param: {
      '~standard': type({
        profilingGroupName: type('string')
          .and(/^[\w-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      })['~standard'],
    },
    query: {
      '~standard': type({
        endTime: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'locale?': type('string').describe(
          'BCP47 language code. Supported locales: de-DE, en-GB, en-US, es-ES, fr-FR, it-IT, ja-JP, ko-KR, pt-BR, zh-CN, zh-TW',
        ),
        startTime: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      })['~standard'],
    },
    response: { '~standard': GetRecommendationsResponseSchema['~standard'] },
  })

export const getInternalProfilingGroupsProfilingGroupNameFindingsReportsEndTimeStartTimeHandler =
  defineHandler({
    param: {
      '~standard': type({
        profilingGroupName: type('string')
          .and(/^[\w-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      })['~standard'],
    },
    query: {
      '~standard': type({
        'dailyReportsOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        endTime: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'nextToken?': type('string')
          .and(/^[\w-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        startTime: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      })['~standard'],
    },
    response: { '~standard': ListFindingsReportsResponseSchema['~standard'] },
  })

export const postInternalProfilingGroupsProfilingGroupNameAnomaliesAnomalyInstanceIdFeedbackHandler =
  defineHandler({
    param: {
      '~standard': type({
        anomalyInstanceId: type('string').and(
          /[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}/,
        ),
        profilingGroupName: type('string')
          .and(/^[\w-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      })['~standard'],
    },
    json: {
      '~standard': type({
        'comment?': type('string').describe('Optional feedback about this anomaly.'),
        type: type("'Positive' | 'Negative'").describe(
          ' The feedback tpye. Thee are two valid values, <code>Positive</code> and <code>Negative</code>. ',
        ),
      })['~standard'],
    },
    response: { '~standard': SubmitFeedbackResponseSchema['~standard'] },
  })

export const getTagsResourceArnHandler = defineHandler({
  param: { '~standard': type({ resourceArn: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListTagsForResourceResponseSchema['~standard'] },
})

export const postTagsResourceArnHandler = defineHandler({
  param: { '~standard': type({ resourceArn: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      tags: type({ '[string]': StringSchema }).describe(
        ' The list of tags that are added to the specified resource. ',
      ),
    })['~standard'],
  },
  response: { '~standard': TagResourceResponseSchema['~standard'] },
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  param: { '~standard': type({ resourceArn: 'string' })['~standard'] },
  query: {
    '~standard': type({
      tagKeys: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(StringSchema).array(),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': UntagResourceResponseSchema['~standard'] },
})
