import { t } from 'elysia'

export const EventPublisherSchema = t.Literal('AnomalyDetection')

export const EventPublishersSchema = t.Array(EventPublisherSchema, { minItems: 1, maxItems: 1 })

export const ChannelIdSchema = t.String({
  pattern: '[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}',
})

export const ChannelUriSchema = t.String({
  description:
    'Channel URI uniquely identifies a Notification Channel. TopicArn is the uri for an SNS channel, emailId is uri for an email channel etc. Currently we only support SNS channels and thus required to be an ARN',
})

export const ChannelSchema = t.Object(
  {
    eventPublishers: t.Intersect([EventPublishersSchema, t.Unknown()]),
    id: t.Optional(t.Intersect([ChannelIdSchema, t.Unknown()])),
    uri: t.Intersect([ChannelUriSchema, t.Unknown()]),
  },
  {
    description:
      'Notification medium for users to get alerted for events that occur in application profile. We support SNS topic as a notification channel.',
  },
)

export const ChannelsSchema = t.Array(ChannelSchema, { minItems: 1, maxItems: 2 })

export const NotificationConfigurationSchema = t.Object(
  { channels: t.Optional(t.Intersect([ChannelsSchema, t.Unknown()])) },
  {
    description:
      'The configuration for notifications stored for each profiling group. This includes up to to two channels and a list of event publishers associated with each channel.',
  },
)

export const AddNotificationChannelsResponseSchema = t.Object(
  {
    notificationConfiguration: t.Optional(
      t.Intersect([NotificationConfigurationSchema, t.Unknown()]),
    ),
  },
  { description: 'The structure representing the AddNotificationChannelsResponse.' },
)

export const ServiceQuotaExceededExceptionSchema = t.Unknown()

export const InternalServerExceptionSchema = t.Unknown()

export const ConflictExceptionSchema = t.Unknown()

export const ValidationExceptionSchema = t.Unknown()

export const ThrottlingExceptionSchema = t.Unknown()

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const TimestampSchema = t.Date()

export const TimestampStructureSchema = t.Object(
  { value: t.Intersect([TimestampSchema, t.Unknown()]) },
  {
    description:
      ' A data type that contains a <code>Timestamp</code> object. This is specified using the ISO 8601 format. For example, 2020-06-01T13:15:02.001Z represents 1 millisecond past June 1, 2020 1:15:02 PM UTC. ',
  },
)

export const ListOfTimestampsSchema = t.Array(TimestampStructureSchema)

export const StringSchema = t.String()

export const ThreadStatesSchema = t.Array(StringSchema)

export const MetricTypeSchema = t.Literal('AggregatedRelativeTotalTime')

export const FrameMetricSchema = t.Object(
  {
    frameName: t.Intersect([StringSchema, t.Unknown()]),
    threadStates: t.Intersect([ThreadStatesSchema, t.Unknown()]),
    type: t.Intersect([MetricTypeSchema, t.Unknown()]),
  },
  {
    description:
      ' The frame name, metric type, and thread states. These are used to derive the value of the metric for the frame.',
  },
)

export const FrameMetricValueSchema = t.Number({ format: 'double' })

export const FrameMetricValuesSchema = t.Array(FrameMetricValueSchema)

export const FrameMetricDatumSchema = t.Object(
  { frameMetric: FrameMetricSchema, values: t.Intersect([FrameMetricValuesSchema, t.Unknown()]) },
  { description: ' Information about a frame metric and its values. ' },
)

export const FrameMetricDataSchema = t.Array(FrameMetricDatumSchema)

export const AggregationPeriodSchema = t.UnionEnum(['PT5M', 'PT1H', 'P1D'], { default: undefined })

export const UnprocessedEndTimeMapSchema = t.Record(t.String(), ListOfTimestampsSchema)

export const BatchGetFrameMetricDataResponseSchema = t.Object(
  {
    endTime: t.Intersect([TimestampSchema, t.Unknown()]),
    endTimes: t.Intersect([ListOfTimestampsSchema, t.Unknown()]),
    frameMetricData: t.Intersect([FrameMetricDataSchema, t.Unknown()]),
    resolution: t.Intersect([AggregationPeriodSchema, t.Unknown()]),
    startTime: t.Intersect([TimestampSchema, t.Unknown()]),
    unprocessedEndTimes: t.Intersect([UnprocessedEndTimeMapSchema, t.Unknown()]),
  },
  { description: 'The structure representing the BatchGetFrameMetricDataResponse.' },
)

export const AgentParametersSchema = t.Record(t.String(), StringSchema)

export const IntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const BooleanSchema = t.Boolean()

export const AgentConfigurationSchema = t.Object(
  {
    agentParameters: t.Optional(t.Intersect([AgentParametersSchema, t.Unknown()])),
    periodInSeconds: t.Intersect([IntegerSchema, t.Unknown()]),
    shouldProfile: t.Intersect([BooleanSchema, t.Unknown()]),
  },
  {
    description:
      ' The response of <a href="https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_ConfigureAgent.html"> <code>ConfigureAgent</code> </a> that specifies if an agent profiles or not and for how long to return profiling data. ',
  },
)

export const ConfigureAgentResponseSchema = t.Object(
  { configuration: t.Intersect([AgentConfigurationSchema, t.Unknown()]) },
  { description: 'The structure representing the configureAgentResponse.' },
)

export const AgentOrchestrationConfigSchema = t.Object(
  { profilingEnabled: t.Intersect([BooleanSchema, t.Unknown()]) },
  {
    description:
      ' Specifies whether profiling is enabled or disabled for a profiling group. It is used by <a href="https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_ConfigureAgent.html"> <code>ConfigureAgent</code> </a> to enable or disable profiling for a profiling group. ',
  },
)

export const ProfilingGroupArnSchema = t.String()

export const ComputePlatformSchema = t.UnionEnum(['Default', 'AWSLambda'], { default: undefined })

export const ProfilingGroupNameSchema = t.String({
  pattern: '^[\\w-]+$',
  minLength: 1,
  maxLength: 255,
})

export const AggregatedProfileTimeSchema = t.Object(
  {
    period: t.Optional(t.Intersect([AggregationPeriodSchema, t.Unknown()])),
    start: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      ' Specifies the aggregation period and aggregation start time for an aggregated profile. An aggregated profile is used to collect posted agent profiles during an aggregation period. There are three possible aggregation periods (1 day, 1 hour, or 5 minutes). ',
  },
)

export const ProfilingStatusSchema = t.Object(
  {
    latestAgentOrchestratedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    latestAgentProfileReportedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    latestAggregatedProfile: t.Optional(t.Intersect([AggregatedProfileTimeSchema, t.Unknown()])),
  },
  {
    description:
      ' Profiling status includes information about the last time a profile agent pinged back, the last time a profile was received, and the aggregation period and start time for the most recent aggregated profile. ',
  },
)

export const TagsMapSchema = t.Record(t.String(), StringSchema)

export const ProfilingGroupDescriptionSchema = t.Object(
  {
    agentOrchestrationConfig: t.Optional(
      t.Intersect([AgentOrchestrationConfigSchema, t.Unknown()]),
    ),
    arn: t.Optional(t.Intersect([ProfilingGroupArnSchema, t.Unknown()])),
    computePlatform: t.Optional(t.Intersect([ComputePlatformSchema, t.Unknown()])),
    createdAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([ProfilingGroupNameSchema, t.Unknown()])),
    profilingStatus: t.Optional(t.Intersect([ProfilingStatusSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagsMapSchema, t.Unknown()])),
    updatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: ' Contains information about a profiling group. ' },
)

export const CreateProfilingGroupResponseSchema = t.Object(
  { profilingGroup: t.Intersect([ProfilingGroupDescriptionSchema, t.Unknown()]) },
  { description: 'The structure representing the createProfilingGroupResponse.' },
)

export const DeleteProfilingGroupResponseSchema = t.Object(
  {},
  { description: 'The structure representing the deleteProfilingGroupResponse.' },
)

export const DescribeProfilingGroupResponseSchema = t.Object(
  { profilingGroup: t.Intersect([ProfilingGroupDescriptionSchema, t.Unknown()]) },
  { description: 'The structure representing the describeProfilingGroupResponse.' },
)

export const PaginationTokenSchema = t.String({ pattern: '^[\\w-]+$', minLength: 1, maxLength: 64 })

export const FindingsReportIdSchema = t.String({
  pattern: '[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}',
})

export const FindingsReportSummarySchema = t.Object(
  {
    id: t.Optional(t.Intersect([FindingsReportIdSchema, t.Unknown()])),
    profileEndTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    profileStartTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    profilingGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    totalNumberOfFindings: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  {
    description:
      ' Information about potential recommendations that might be created from the analysis of profiling data. ',
  },
)

export const FindingsReportSummariesSchema = t.Array(FindingsReportSummarySchema)

export const GetFindingsReportAccountSummaryResponseSchema = t.Object(
  {
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    reportSummaries: t.Intersect([FindingsReportSummariesSchema, t.Unknown()]),
  },
  { description: 'The structure representing the GetFindingsReportAccountSummaryResponse.' },
)

export const GetNotificationConfigurationResponseSchema = t.Object(
  { notificationConfiguration: t.Intersect([NotificationConfigurationSchema, t.Unknown()]) },
  { description: 'The structure representing the GetNotificationConfigurationResponse.' },
)

export const RevisionIdSchema = t.String({
  pattern: '[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}',
})

export const GetPolicyResponseSchema = t.Object(
  {
    policy: t.Intersect([StringSchema, t.Unknown()]),
    revisionId: t.Intersect([RevisionIdSchema, t.Unknown()]),
  },
  { description: 'The structure representing the <code>getPolicyResponse</code>.' },
)

export const AggregatedProfileSchema = t.String()

export const GetProfileResponseSchema = t.Object(
  { profile: t.Intersect([AggregatedProfileSchema, t.Unknown()]) },
  { description: 'The structure representing the getProfileResponse.' },
)

export const FeedbackTypeSchema = t.UnionEnum(['Positive', 'Negative'], { default: undefined })

export const UserFeedbackSchema = t.Object(
  { type: t.Intersect([FeedbackTypeSchema, t.Unknown()]) },
  {
    description:
      'Feedback that can be submitted for each instance of an anomaly by the user. Feedback is be used for improvements in generating recommendations for the application.',
  },
)

export const AnomalyInstanceSchema = t.Object(
  {
    endTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    id: t.Intersect([StringSchema, t.Unknown()]),
    startTime: t.Intersect([TimestampSchema, t.Unknown()]),
    userFeedback: t.Optional(t.Intersect([UserFeedbackSchema, t.Unknown()])),
  },
  { description: 'The specific duration in which the metric is flagged as anomalous.' },
)

export const AnomalyInstancesSchema = t.Array(AnomalyInstanceSchema)

export const StringsSchema = t.Array(StringSchema)

export const MetricSchema = t.Object(
  {
    frameName: t.Intersect([StringSchema, t.Unknown()]),
    threadStates: t.Intersect([StringsSchema, t.Unknown()]),
    type: t.Intersect([MetricTypeSchema, t.Unknown()]),
  },
  {
    description:
      ' Details about the metric that the analysis used when it detected the anomaly. The metric what is analyzed to create recommendations. It includes the name of the frame that was analyzed and the type and thread states used to derive the metric value for that frame. ',
  },
)

export const AnomalySchema = t.Object(
  {
    instances: t.Intersect([AnomalyInstancesSchema, t.Unknown()]),
    metric: t.Intersect([MetricSchema, t.Unknown()]),
    reason: t.Intersect([StringSchema, t.Unknown()]),
  },
  {
    description:
      ' Details about an anomaly in a specific metric of application profile. The anomaly is detected using analysis of the metric data over a period of time. ',
  },
)

export const AnomaliesSchema = t.Array(AnomalySchema)

export const DoubleSchema = t.Number({ format: 'double' })

export const TargetFrameSchema = t.Array(StringSchema)

export const TargetFramesSchema = t.Array(TargetFrameSchema)

export const PercentageSchema = t.Number({ format: 'double', minimum: 0, maximum: 100 })

export const PatternSchema = t.Object(
  {
    countersToAggregate: t.Optional(t.Intersect([StringsSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    resolutionSteps: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    targetFrames: t.Optional(t.Intersect([TargetFramesSchema, t.Unknown()])),
    thresholdPercent: t.Optional(t.Intersect([PercentageSchema, t.Unknown()])),
  },
  { description: ' A set of rules used to make a recommendation during an analysis. ' },
)

export const MatchSchema = t.Object(
  {
    frameAddress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    targetFramesIndex: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    thresholdBreachValue: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
  },
  { description: 'The part of a profile that contains a recommendation found during analysis.' },
)

export const MatchesSchema = t.Array(MatchSchema)

export const RecommendationSchema = t.Object(
  {
    allMatchesCount: t.Intersect([IntegerSchema, t.Unknown()]),
    allMatchesSum: t.Intersect([DoubleSchema, t.Unknown()]),
    endTime: t.Intersect([TimestampSchema, t.Unknown()]),
    pattern: t.Intersect([PatternSchema, t.Unknown()]),
    startTime: t.Intersect([TimestampSchema, t.Unknown()]),
    topMatches: t.Intersect([MatchesSchema, t.Unknown()]),
  },
  { description: 'A potential improvement that was found from analyzing the profiling data.' },
)

export const RecommendationsSchema = t.Array(RecommendationSchema)

export const GetRecommendationsResponseSchema = t.Object(
  {
    anomalies: t.Intersect([AnomaliesSchema, t.Unknown()]),
    profileEndTime: t.Intersect([TimestampSchema, t.Unknown()]),
    profileStartTime: t.Intersect([TimestampSchema, t.Unknown()]),
    profilingGroupName: t.Intersect([ProfilingGroupNameSchema, t.Unknown()]),
    recommendations: t.Intersect([RecommendationsSchema, t.Unknown()]),
  },
  { description: 'The structure representing the GetRecommendationsResponse.' },
)

export const ListFindingsReportsResponseSchema = t.Object(
  {
    findingsReportSummaries: t.Intersect([FindingsReportSummariesSchema, t.Unknown()]),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  { description: 'The structure representing the ListFindingsReportsResponse.' },
)

export const ProfileTimeSchema = t.Object(
  { start: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])) },
  { description: ' Contains the start time of a profile. ' },
)

export const ProfileTimesSchema = t.Array(ProfileTimeSchema)

export const ListProfileTimesResponseSchema = t.Object(
  {
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    profileTimes: t.Intersect([ProfileTimesSchema, t.Unknown()]),
  },
  { description: 'The structure representing the listProfileTimesResponse.' },
)

export const ProfilingGroupNamesSchema = t.Array(ProfilingGroupNameSchema)

export const ProfilingGroupDescriptionsSchema = t.Array(ProfilingGroupDescriptionSchema)

export const ListProfilingGroupsResponseSchema = t.Object(
  {
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    profilingGroupNames: t.Intersect([ProfilingGroupNamesSchema, t.Unknown()]),
    profilingGroups: t.Optional(t.Intersect([ProfilingGroupDescriptionsSchema, t.Unknown()])),
  },
  { description: 'The structure representing the listProfilingGroupsResponse.' },
)

export const ListTagsForResourceResponseSchema = t.Object({
  tags: t.Optional(t.Intersect([TagsMapSchema, t.Unknown()])),
})

export const PostAgentProfileResponseSchema = t.Object(
  {},
  { description: 'The structure representing the postAgentProfileResponse.' },
)

export const PutPermissionResponseSchema = t.Object(
  {
    policy: t.Intersect([StringSchema, t.Unknown()]),
    revisionId: t.Intersect([RevisionIdSchema, t.Unknown()]),
  },
  { description: 'The structure representing the <code>putPermissionResponse</code>.' },
)

export const PrincipalSchema = t.String()

export const RemoveNotificationChannelResponseSchema = t.Object(
  {
    notificationConfiguration: t.Optional(
      t.Intersect([NotificationConfigurationSchema, t.Unknown()]),
    ),
  },
  { description: 'The structure representing the RemoveNotificationChannelResponse.' },
)

export const RemovePermissionResponseSchema = t.Object(
  {
    policy: t.Intersect([StringSchema, t.Unknown()]),
    revisionId: t.Intersect([RevisionIdSchema, t.Unknown()]),
  },
  { description: 'The structure representing the <code>removePermissionResponse</code>.' },
)

export const SubmitFeedbackResponseSchema = t.Object(
  {},
  { description: 'The structure representing the SubmitFeedbackResponse.' },
)

export const TagResourceResponseSchema = t.Object({})

export const UntagResourceResponseSchema = t.Object({})

export const UpdateProfilingGroupResponseSchema = t.Object(
  { profilingGroup: t.Intersect([ProfilingGroupDescriptionSchema, t.Unknown()]) },
  { description: 'The structure representing the updateProfilingGroupResponse.' },
)

export const ActionGroupSchema = t.Literal('agentPermissions')

export const AddNotificationChannelsRequestSchema = t.Object(
  { channels: t.Intersect([ChannelsSchema, t.Unknown()]) },
  {
    title: 'AddNotificationChannelsRequest',
    description: 'The structure representing the AddNotificationChannelsRequest.',
  },
)

export const AgentParameterFieldSchema = t.UnionEnum(
  [
    'SamplingIntervalInMilliseconds',
    'ReportingIntervalInMilliseconds',
    'MinimumTimeForReportingInMilliseconds',
    'MemoryUsageLimitPercent',
    'MaxStackDepth',
  ],
  { default: undefined },
)

export const AgentProfileSchema = t.String()

export const AnomalyInstanceIdSchema = t.String({
  pattern: '[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}',
})

export const FrameMetricsSchema = t.Array(FrameMetricSchema)

export const PeriodSchema = t.String({ minLength: 1, maxLength: 64 })

export const BatchGetFrameMetricDataRequestSchema = t.Object(
  { frameMetrics: t.Optional(t.Intersect([FrameMetricsSchema, t.Unknown()])) },
  {
    title: 'BatchGetFrameMetricDataRequest',
    description: 'The structure representing the BatchGetFrameMetricDataRequest.',
  },
)

export const ClientTokenSchema = t.String({ pattern: '^[\\w-]+$', minLength: 1, maxLength: 64 })

export const FleetInstanceIdSchema = t.String({ minLength: 1, maxLength: 255 })

export const MetadataSchema = t.Record(t.String(), StringSchema)

export const ConfigureAgentRequestSchema = t.Object(
  {
    fleetInstanceId: t.Optional(t.Intersect([FleetInstanceIdSchema, t.Unknown()])),
    metadata: t.Optional(t.Intersect([MetadataSchema, t.Unknown()])),
  },
  {
    title: 'ConfigureAgentRequest',
    description: 'The structure representing the configureAgentRequest.',
  },
)

export const CreateProfilingGroupRequestSchema = t.Object(
  {
    agentOrchestrationConfig: t.Optional(
      t.Intersect([AgentOrchestrationConfigSchema, t.Unknown()]),
    ),
    computePlatform: t.Optional(t.Intersect([ComputePlatformSchema, t.Unknown()])),
    profilingGroupName: t.Intersect([ProfilingGroupNameSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagsMapSchema, t.Unknown()])),
  },
  {
    title: 'CreateProfilingGroupRequest',
    description: 'The structure representing the createProfiliingGroupRequest.',
  },
)

export const DeleteProfilingGroupRequestSchema = t.Object(
  {},
  {
    title: 'DeleteProfilingGroupRequest',
    description: 'The structure representing the deleteProfilingGroupRequest.',
  },
)

export const DescribeProfilingGroupRequestSchema = t.Object(
  {},
  {
    title: 'DescribeProfilingGroupRequest',
    description: 'The structure representing the describeProfilingGroupRequest.',
  },
)

export const MaxResultsSchema = t.Integer({ minimum: 1, maximum: 1000 })

export const GetFindingsReportAccountSummaryRequestSchema = t.Object(
  {},
  {
    title: 'GetFindingsReportAccountSummaryRequest',
    description: 'The structure representing the GetFindingsReportAccountSummaryRequest.',
  },
)

export const GetNotificationConfigurationRequestSchema = t.Object(
  {},
  {
    title: 'GetNotificationConfigurationRequest',
    description: 'The structure representing the GetNotificationConfigurationRequest.',
  },
)

export const GetPolicyRequestSchema = t.Object(
  {},
  {
    title: 'GetPolicyRequest',
    description: ' The structure representing the <code>getPolicyRequest</code>. ',
  },
)

export const MaxDepthSchema = t.Integer({ minimum: 1, maximum: 10000 })

export const GetProfileRequestSchema = t.Object(
  {},
  { title: 'GetProfileRequest', description: 'The structure representing the getProfileRequest.' },
)

export const LocaleSchema = t.String({
  description:
    'BCP47 language code. Supported locales: de-DE, en-GB, en-US, es-ES, fr-FR, it-IT, ja-JP, ko-KR, pt-BR, zh-CN, zh-TW',
})

export const GetRecommendationsRequestSchema = t.Object(
  {},
  {
    title: 'GetRecommendationsRequest',
    description: 'The structure representing the GetRecommendationsRequest.',
  },
)

export const ListFindingsReportsRequestSchema = t.Object(
  {},
  {
    title: 'ListFindingsReportsRequest',
    description: 'The structure representing the ListFindingsReportsRequest.',
  },
)

export const OrderBySchema = t.UnionEnum(['TimestampDescending', 'TimestampAscending'], {
  default: undefined,
})

export const ListProfileTimesRequestSchema = t.Object(
  {},
  {
    title: 'ListProfileTimesRequest',
    description: 'The structure representing the listProfileTimesRequest.',
  },
)

export const ListProfilingGroupsRequestSchema = t.Object(
  {},
  {
    title: 'ListProfilingGroupsRequest',
    description: 'The structure representing the listProfilingGroupsRequest.',
  },
)

export const ListTagsForResourceRequestSchema = t.Object(
  {},
  { title: 'ListTagsForResourceRequest' },
)

export const MetadataFieldSchema = t.UnionEnum(
  [
    'ComputePlatform',
    'AgentId',
    'AwsRequestId',
    'ExecutionEnvironment',
    'LambdaFunctionArn',
    'LambdaMemoryLimitInMB',
    'LambdaRemainingTimeInMilliseconds',
    'LambdaTimeGapBetweenInvokesInMilliseconds',
    'LambdaPreviousExecutionTimeInMilliseconds',
  ],
  { default: undefined },
)

export const PostAgentProfileRequestSchema = t.Object(
  { agentProfile: t.Intersect([AgentProfileSchema, t.Unknown()]) },
  {
    title: 'PostAgentProfileRequest',
    description: 'The structure representing the postAgentProfileRequest.',
  },
)

export const PrincipalsSchema = t.Array(PrincipalSchema, { minItems: 1, maxItems: 50 })

export const PutPermissionRequestSchema = t.Object(
  {
    principals: t.Intersect([PrincipalsSchema, t.Unknown()]),
    revisionId: t.Optional(t.Intersect([RevisionIdSchema, t.Unknown()])),
  },
  {
    title: 'PutPermissionRequest',
    description: 'The structure representing the <code>putPermissionRequest</code>.',
  },
)

export const RemoveNotificationChannelRequestSchema = t.Object(
  {},
  {
    title: 'RemoveNotificationChannelRequest',
    description: 'The structure representing the RemoveNotificationChannelRequest.',
  },
)

export const RemovePermissionRequestSchema = t.Object(
  {},
  {
    title: 'RemovePermissionRequest',
    description:
      ' <pre><code> The structure representing the &lt;code&gt;removePermissionRequest&lt;/code&gt;.&lt;/p&gt; </code></pre>',
  },
)

export const SubmitFeedbackRequestSchema = t.Object(
  {
    comment: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    type: t.Intersect([FeedbackTypeSchema, t.Unknown()]),
  },
  {
    title: 'SubmitFeedbackRequest',
    description: 'The structure representing the SubmitFeedbackRequest.',
  },
)

export const TagKeysSchema = t.Array(StringSchema)

export const TagResourceRequestSchema = t.Object(
  { tags: t.Intersect([TagsMapSchema, t.Unknown()]) },
  { title: 'TagResourceRequest' },
)

export const UntagResourceRequestSchema = t.Object({}, { title: 'UntagResourceRequest' })

export const UpdateProfilingGroupRequestSchema = t.Object(
  { agentOrchestrationConfig: t.Intersect([AgentOrchestrationConfigSchema, t.Unknown()]) },
  {
    title: 'UpdateProfilingGroupRequest',
    description: 'The structure representing the updateProfilingGroupRequest.',
  },
)
