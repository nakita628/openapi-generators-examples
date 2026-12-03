import { Elysia } from 'elysia'
import {
  AddNotificationChannelsResponseSchema,
  AgentConfigurationSchema,
  AgentOrchestrationConfigSchema,
  AgentParametersSchema,
  AggregatedProfileSchema,
  AggregatedProfileTimeSchema,
  AggregationPeriodSchema,
  BatchGetFrameMetricDataResponseSchema,
  BooleanSchema,
  ChannelSchema,
  ChannelIdSchema,
  ChannelUriSchema,
  ChannelsSchema,
  ComputePlatformSchema,
  ConfigureAgentResponseSchema,
  ConflictExceptionSchema,
  DeleteProfilingGroupResponseSchema,
  DescribeProfilingGroupResponseSchema,
  EventPublisherSchema,
  EventPublishersSchema,
  FrameMetricSchema,
  FrameMetricDataSchema,
  FrameMetricDatumSchema,
  FrameMetricValueSchema,
  FrameMetricValuesSchema,
  GetNotificationConfigurationResponseSchema,
  GetPolicyResponseSchema,
  GetProfileResponseSchema,
  IntegerSchema,
  InternalServerExceptionSchema,
  ListOfTimestampsSchema,
  ListProfileTimesResponseSchema,
  ListProfilingGroupsResponseSchema,
  MetricTypeSchema,
  NotificationConfigurationSchema,
  PaginationTokenSchema,
  PostAgentProfileResponseSchema,
  PrincipalSchema,
  ProfileTimeSchema,
  ProfileTimesSchema,
  ProfilingGroupArnSchema,
  ProfilingGroupDescriptionSchema,
  ProfilingGroupDescriptionsSchema,
  ProfilingGroupNameSchema,
  ProfilingGroupNamesSchema,
  ProfilingStatusSchema,
  PutPermissionResponseSchema,
  RemoveNotificationChannelResponseSchema,
  ResourceNotFoundExceptionSchema,
  RevisionIdSchema,
  ServiceQuotaExceededExceptionSchema,
  StringSchema,
  TagsMapSchema,
  ThreadStatesSchema,
  ThrottlingExceptionSchema,
  TimestampSchema,
  TimestampStructureSchema,
  UnprocessedEndTimeMapSchema,
  UpdateProfilingGroupResponseSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { ProfilinggroupsModel } from './model'

export const profilinggroups = new Elysia()
  .model({
    AddNotificationChannelsResponse: AddNotificationChannelsResponseSchema,
    AgentConfiguration: AgentConfigurationSchema,
    AgentOrchestrationConfig: AgentOrchestrationConfigSchema,
    AgentParameters: AgentParametersSchema,
    AggregatedProfile: AggregatedProfileSchema,
    AggregatedProfileTime: AggregatedProfileTimeSchema,
    AggregationPeriod: AggregationPeriodSchema,
    BatchGetFrameMetricDataResponse: BatchGetFrameMetricDataResponseSchema,
    Boolean: BooleanSchema,
    Channel: ChannelSchema,
    ChannelId: ChannelIdSchema,
    ChannelUri: ChannelUriSchema,
    Channels: ChannelsSchema,
    ComputePlatform: ComputePlatformSchema,
    ConfigureAgentResponse: ConfigureAgentResponseSchema,
    ConflictException: ConflictExceptionSchema,
    DeleteProfilingGroupResponse: DeleteProfilingGroupResponseSchema,
    DescribeProfilingGroupResponse: DescribeProfilingGroupResponseSchema,
    EventPublisher: EventPublisherSchema,
    EventPublishers: EventPublishersSchema,
    FrameMetric: FrameMetricSchema,
    FrameMetricData: FrameMetricDataSchema,
    FrameMetricDatum: FrameMetricDatumSchema,
    FrameMetricValue: FrameMetricValueSchema,
    FrameMetricValues: FrameMetricValuesSchema,
    GetNotificationConfigurationResponse: GetNotificationConfigurationResponseSchema,
    GetPolicyResponse: GetPolicyResponseSchema,
    GetProfileResponse: GetProfileResponseSchema,
    Integer: IntegerSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListOfTimestamps: ListOfTimestampsSchema,
    ListProfileTimesResponse: ListProfileTimesResponseSchema,
    ListProfilingGroupsResponse: ListProfilingGroupsResponseSchema,
    MetricType: MetricTypeSchema,
    NotificationConfiguration: NotificationConfigurationSchema,
    PaginationToken: PaginationTokenSchema,
    PostAgentProfileResponse: PostAgentProfileResponseSchema,
    Principal: PrincipalSchema,
    ProfileTime: ProfileTimeSchema,
    ProfileTimes: ProfileTimesSchema,
    ProfilingGroupArn: ProfilingGroupArnSchema,
    ProfilingGroupDescription: ProfilingGroupDescriptionSchema,
    ProfilingGroupDescriptions: ProfilingGroupDescriptionsSchema,
    ProfilingGroupName: ProfilingGroupNameSchema,
    ProfilingGroupNames: ProfilingGroupNamesSchema,
    ProfilingStatus: ProfilingStatusSchema,
    PutPermissionResponse: PutPermissionResponseSchema,
    RemoveNotificationChannelResponse: RemoveNotificationChannelResponseSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    RevisionId: RevisionIdSchema,
    ServiceQuotaExceededException: ServiceQuotaExceededExceptionSchema,
    String: StringSchema,
    TagsMap: TagsMapSchema,
    ThreadStates: ThreadStatesSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Timestamp: TimestampSchema,
    TimestampStructure: TimestampStructureSchema,
    UnprocessedEndTimeMap: UnprocessedEndTimeMapSchema,
    UpdateProfilingGroupResponse: UpdateProfilingGroupResponseSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .get(
    '/profilingGroups/:profilingGroupName/notificationConfiguration',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProfilinggroupsModel.GetNotificationConfigurationParams,
      headers: ProfilinggroupsModel.GetNotificationConfigurationHeaders,
      response: {
        200: 'GetNotificationConfigurationResponse',
        480: 'InternalServerException',
        481: 'ValidationException',
        482: 'ThrottlingException',
        483: 'ResourceNotFoundException',
      },
      detail: {
        tags: [],
        description:
          'Get the current configuration for anomaly notifications for a profiling group.',
        operationId: 'GetNotificationConfiguration',
      },
    },
  )
  .post(
    '/profilingGroups/:profilingGroupName/notificationConfiguration',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: ProfilinggroupsModel.AddNotificationChannelsParams,
      headers: ProfilinggroupsModel.AddNotificationChannelsHeaders,
      body: ProfilinggroupsModel.AddNotificationChannelsBody,
      response: {
        200: 'AddNotificationChannelsResponse',
        480: 'ServiceQuotaExceededException',
        481: 'InternalServerException',
        482: 'ConflictException',
        483: 'ValidationException',
        484: 'ThrottlingException',
        485: 'ResourceNotFoundException',
      },
      detail: {
        tags: [],
        description: 'Add up to 2 anomaly notifications channels for a profiling group.',
        operationId: 'AddNotificationChannels',
      },
    },
  )
  .post(
    '/profilingGroups/:profilingGroupName/frames/-/metrics',
    ({ params, query, headers, body }) => { throw new Error('Not implemented') },
    {
      params: ProfilinggroupsModel.BatchGetFrameMetricDataParams,
      query: ProfilinggroupsModel.BatchGetFrameMetricDataQuery,
      headers: ProfilinggroupsModel.BatchGetFrameMetricDataHeaders,
      body: ProfilinggroupsModel.BatchGetFrameMetricDataBody,
      response: {
        200: 'BatchGetFrameMetricDataResponse',
        480: 'InternalServerException',
        481: 'ValidationException',
        482: 'ThrottlingException',
        483: 'ResourceNotFoundException',
      },
      detail: {
        tags: [],
        description:
          ' Returns the time series of values for a requested list of frame metrics from a time period.',
        operationId: 'BatchGetFrameMetricData',
      },
    },
  )
  .post('/profilingGroups/:profilingGroupName/configureAgent', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ProfilinggroupsModel.ConfigureAgentParams,
    headers: ProfilinggroupsModel.ConfigureAgentHeaders,
    body: ProfilinggroupsModel.ConfigureAgentBody,
    response: {
      200: 'ConfigureAgentResponse',
      480: 'InternalServerException',
      481: 'ValidationException',
      482: 'ThrottlingException',
      483: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        ' Used by profiler agents to report their current state and to receive remote configuration updates. For example, <code>ConfigureAgent</code> can be used to tell an agent whether to profile or not and for how long to return profiling data. ',
      operationId: 'ConfigureAgent',
    },
  })
  .get('/profilingGroups/:profilingGroupName', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProfilinggroupsModel.DescribeProfilingGroupParams,
    headers: ProfilinggroupsModel.DescribeProfilingGroupHeaders,
    response: {
      200: 'DescribeProfilingGroupResponse',
      480: 'InternalServerException',
      481: 'ValidationException',
      482: 'ThrottlingException',
      483: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        ' Returns a <a href="https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_ProfilingGroupDescription.html"> <code>ProfilingGroupDescription</code> </a> object that contains information about the requested profiling group. ',
      operationId: 'DescribeProfilingGroup',
    },
  })
  .put('/profilingGroups/:profilingGroupName', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ProfilinggroupsModel.UpdateProfilingGroupParams,
    headers: ProfilinggroupsModel.UpdateProfilingGroupHeaders,
    body: ProfilinggroupsModel.UpdateProfilingGroupBody,
    response: {
      200: 'UpdateProfilingGroupResponse',
      480: 'InternalServerException',
      481: 'ConflictException',
      482: 'ValidationException',
      483: 'ThrottlingException',
      484: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description: 'Updates a profiling group.',
      operationId: 'UpdateProfilingGroup',
    },
  })
  .delete('/profilingGroups/:profilingGroupName', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProfilinggroupsModel.DeleteProfilingGroupParams,
    headers: ProfilinggroupsModel.DeleteProfilingGroupHeaders,
    response: {
      204: 'DeleteProfilingGroupResponse',
      480: 'InternalServerException',
      481: 'ConflictException',
      482: 'ValidationException',
      483: 'ThrottlingException',
      484: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description: 'Deletes a profiling group.',
      operationId: 'DeleteProfilingGroup',
    },
  })
  .get('/profilingGroups/:profilingGroupName/policy', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProfilinggroupsModel.GetPolicyParams,
    headers: ProfilinggroupsModel.GetPolicyHeaders,
    response: {
      200: 'GetPolicyResponse',
      480: 'InternalServerException',
      481: 'ThrottlingException',
      482: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description: ' Returns the JSON-formatted resource-based policy on a profiling group. ',
      operationId: 'GetPolicy',
    },
  })
  .get('/profilingGroups/:profilingGroupName/profile', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ProfilinggroupsModel.GetProfileParams,
    query: ProfilinggroupsModel.GetProfileQuery,
    headers: ProfilinggroupsModel.GetProfileHeaders,
    response: {
      200: 'GetProfileResponse',
      480: 'InternalServerException',
      481: 'ValidationException',
      482: 'ThrottlingException',
      483: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        "<p> Gets the aggregated profile of a profiling group for a specified time range. Amazon CodeGuru Profiler collects posted agent profiles for a profiling group into aggregated profiles. </p> <pre><code> &lt;note&gt; &lt;p&gt; Because aggregated profiles expire over time &lt;code&gt;GetProfile&lt;/code&gt; is not idempotent. &lt;/p&gt; &lt;/note&gt; &lt;p&gt; Specify the time range for the requested aggregated profile using 1 or 2 of the following parameters: &lt;code&gt;startTime&lt;/code&gt;, &lt;code&gt;endTime&lt;/code&gt;, &lt;code&gt;period&lt;/code&gt;. The maximum time range allowed is 7 days. If you specify all 3 parameters, an exception is thrown. If you specify only &lt;code&gt;period&lt;/code&gt;, the latest aggregated profile is returned. &lt;/p&gt; &lt;p&gt; Aggregated profiles are available with aggregation periods of 5 minutes, 1 hour, and 1 day, aligned to UTC. The aggregation period of an aggregated profile determines how long it is retained. For more information, see &lt;a href=&quot;https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_AggregatedProfileTime.html&quot;&gt; &lt;code&gt;AggregatedProfileTime&lt;/code&gt; &lt;/a&gt;. The aggregated profile's aggregation period determines how long it is retained by CodeGuru Profiler. &lt;/p&gt; &lt;ul&gt; &lt;li&gt; &lt;p&gt; If the aggregation period is 5 minutes, the aggregated profile is retained for 15 days. &lt;/p&gt; &lt;/li&gt; &lt;li&gt; &lt;p&gt; If the aggregation period is 1 hour, the aggregated profile is retained for 60 days. &lt;/p&gt; &lt;/li&gt; &lt;li&gt; &lt;p&gt; If the aggregation period is 1 day, the aggregated profile is retained for 3 years. &lt;/p&gt; &lt;/li&gt; &lt;/ul&gt; &lt;p&gt;There are two use cases for calling &lt;code&gt;GetProfile&lt;/code&gt;.&lt;/p&gt; &lt;ol&gt; &lt;li&gt; &lt;p&gt; If you want to return an aggregated profile that already exists, use &lt;a href=&quot;https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_ListProfileTimes.html&quot;&gt; &lt;code&gt;ListProfileTimes&lt;/code&gt; &lt;/a&gt; to view the time ranges of existing aggregated profiles. Use them in a &lt;code&gt;GetProfile&lt;/code&gt; request to return a specific, existing aggregated profile. &lt;/p&gt; &lt;/li&gt; &lt;li&gt; &lt;p&gt; If you want to return an aggregated profile for a time range that doesn't align with an existing aggregated profile, then CodeGuru Profiler makes a best effort to combine existing aggregated profiles from the requested time range and return them as one aggregated profile. &lt;/p&gt; &lt;p&gt; If aggregated profiles do not exist for the full time range requested, then aggregated profiles for a smaller time range are returned. For example, if the requested time range is from 00:00 to 00:20, and the existing aggregated profiles are from 00:15 and 00:25, then the aggregated profiles from 00:15 to 00:20 are returned. &lt;/p&gt; &lt;/li&gt; &lt;/ol&gt; </code></pre>",
      operationId: 'GetProfile',
    },
  })
  .get(
    '/profilingGroups/:profilingGroupName/profileTimes#endTime&period&startTime',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProfilinggroupsModel.ListProfileTimesParams,
      query: ProfilinggroupsModel.ListProfileTimesQuery,
      headers: ProfilinggroupsModel.ListProfileTimesHeaders,
      response: {
        200: 'ListProfileTimesResponse',
        480: 'InternalServerException',
        481: 'ValidationException',
        482: 'ThrottlingException',
        483: 'ResourceNotFoundException',
      },
      detail: {
        tags: [],
        description:
          'Lists the start times of the available aggregated profiles of a profiling group for an aggregation period within the specified time range.',
        operationId: 'ListProfileTimes',
      },
    },
  )
  .get('/profilingGroups', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ProfilinggroupsModel.ListProfilingGroupsQuery,
    headers: ProfilinggroupsModel.ListProfilingGroupsHeaders,
    response: {
      200: 'ListProfilingGroupsResponse',
      480: 'InternalServerException',
      481: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        ' Returns a list of profiling groups. The profiling groups are returned as <a href="https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_ProfilingGroupDescription.html"> <code>ProfilingGroupDescription</code> </a> objects. ',
      operationId: 'ListProfilingGroups',
    },
  })
  .post(
    '/profilingGroups/:profilingGroupName/agentProfile#Content-Type',
    ({ params, query, headers, body }) => { throw new Error('Not implemented') },
    {
      params: ProfilinggroupsModel.PostAgentProfileParams,
      query: ProfilinggroupsModel.PostAgentProfileQuery,
      headers: ProfilinggroupsModel.PostAgentProfileHeaders,
      body: ProfilinggroupsModel.PostAgentProfileBody,
      response: {
        204: 'PostAgentProfileResponse',
        480: 'InternalServerException',
        481: 'ValidationException',
        482: 'ThrottlingException',
        483: 'ResourceNotFoundException',
      },
      detail: {
        tags: [],
        description:
          ' Submits profiling data to an aggregated profile of a profiling group. To get an aggregated profile that is created with this profiling data, use <a href="https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_GetProfile.html"> <code>GetProfile</code> </a>. ',
        operationId: 'PostAgentProfile',
      },
    },
  )
  .put(
    '/profilingGroups/:profilingGroupName/policy/:actionGroup',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: ProfilinggroupsModel.PutPermissionParams,
      headers: ProfilinggroupsModel.PutPermissionHeaders,
      body: ProfilinggroupsModel.PutPermissionBody,
      response: {
        200: 'PutPermissionResponse',
        480: 'InternalServerException',
        481: 'ConflictException',
        482: 'ValidationException',
        483: 'ThrottlingException',
        484: 'ResourceNotFoundException',
      },
      detail: {
        tags: [],
        description:
          "<p> Adds permissions to a profiling group's resource-based policy that are provided using an action group. If a profiling group doesn't have a resource-based policy, one is created for it using the permissions in the action group and the roles and users in the <code>principals</code> parameter. </p> <pre><code> &lt;p&gt; The one supported action group that can be added is &lt;code&gt;agentPermission&lt;/code&gt; which grants &lt;code&gt;ConfigureAgent&lt;/code&gt; and &lt;code&gt;PostAgent&lt;/code&gt; permissions. For more information, see &lt;a href=&quot;https://docs.aws.amazon.com/codeguru/latest/profiler-ug/resource-based-policies.html&quot;&gt;Resource-based policies in CodeGuru Profiler&lt;/a&gt; in the &lt;i&gt;Amazon CodeGuru Profiler User Guide&lt;/i&gt;, &lt;a href=&quot;https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_ConfigureAgent.html&quot;&gt; &lt;code&gt;ConfigureAgent&lt;/code&gt; &lt;/a&gt;, and &lt;a href=&quot;https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_PostAgentProfile.html&quot;&gt; &lt;code&gt;PostAgentProfile&lt;/code&gt; &lt;/a&gt;. &lt;/p&gt; &lt;p&gt; The first time you call &lt;code&gt;PutPermission&lt;/code&gt; on a profiling group, do not specify a &lt;code&gt;revisionId&lt;/code&gt; because it doesn't have a resource-based policy. Subsequent calls must provide a &lt;code&gt;revisionId&lt;/code&gt; to specify which revision of the resource-based policy to add the permissions to. &lt;/p&gt; &lt;p&gt; The response contains the profiling group's JSON-formatted resource policy. &lt;/p&gt; </code></pre>",
        operationId: 'PutPermission',
      },
    },
  )
  .delete(
    '/profilingGroups/:profilingGroupName/notificationConfiguration/:channelId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProfilinggroupsModel.RemoveNotificationChannelParams,
      headers: ProfilinggroupsModel.RemoveNotificationChannelHeaders,
      response: {
        200: 'RemoveNotificationChannelResponse',
        480: 'InternalServerException',
        481: 'ValidationException',
        482: 'ThrottlingException',
        483: 'ResourceNotFoundException',
      },
      detail: {
        tags: [],
        description: 'Remove one anomaly notifications channel for a profiling group.',
        operationId: 'RemoveNotificationChannel',
      },
    },
  )
