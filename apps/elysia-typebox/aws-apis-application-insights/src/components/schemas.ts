import { t } from 'elysia'

export const ResourceGroupNameSchema = t.String({
  pattern: '[a-zA-Z0-9\\.\\-_]*',
  minLength: 1,
  maxLength: 256,
})

export const LifeCycleSchema = t.String()

export const OpsItemSNSTopicArnSchema = t.String({
  pattern: '^arn:aws(-\\w+)*:[\\w\\d-]+:([\\w\\d-]*)?:[\\w\\d_-]*([:/].+)*$',
  minLength: 20,
  maxLength: 300,
})

export const OpsCenterEnabledSchema = t.Boolean()

export const CWEMonitorEnabledSchema = t.Boolean()

export const RemarksSchema = t.String()

export const AutoConfigEnabledSchema = t.Boolean()

export const DiscoveryTypeSchema = t.UnionEnum(['RESOURCE_GROUP_BASED', 'ACCOUNT_BASED'], {
  default: undefined,
})

export const ApplicationInfoSchema = t.Object(
  {
    ResourceGroupName: t.Optional(t.Intersect([ResourceGroupNameSchema, t.Unknown()])),
    LifeCycle: t.Optional(t.Intersect([LifeCycleSchema, t.Unknown()])),
    OpsItemSNSTopicArn: t.Optional(t.Intersect([OpsItemSNSTopicArnSchema, t.Unknown()])),
    OpsCenterEnabled: t.Optional(t.Intersect([OpsCenterEnabledSchema, t.Unknown()])),
    CWEMonitorEnabled: t.Optional(t.Intersect([CWEMonitorEnabledSchema, t.Unknown()])),
    Remarks: t.Optional(t.Intersect([RemarksSchema, t.Unknown()])),
    AutoConfigEnabled: t.Optional(t.Intersect([AutoConfigEnabledSchema, t.Unknown()])),
    DiscoveryType: t.Optional(t.Intersect([DiscoveryTypeSchema, t.Unknown()])),
  },
  { description: 'Describes the status of the application.' },
)

export const CreateApplicationResponseSchema = t.Object({
  ApplicationInfo: t.Optional(t.Intersect([ApplicationInfoSchema, t.Unknown()])),
})

export const TagKeySchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 128,
})

export const TagValueSchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 0,
  maxLength: 256,
})

export const TagSchema = t.Object(
  {
    Key: t.Intersect([TagKeySchema, t.Unknown()]),
    Value: t.Intersect([TagValueSchema, t.Unknown()]),
  },
  {
    description:
      "<p>An object that defines the tags associated with an application. A <i>tag</i> is a label that you optionally define and associate with an application. Tags can help you categorize and manage resources in different ways, such as by purpose, owner, environment, or other criteria.</p> <p>Each tag consists of a required <i>tag key</i> and an associated <i>tag value</i>, both of which you define. A tag key is a general label that acts as a category for a more specific tag value. A tag value acts as a descriptor within a tag key. A tag key can contain as many as 128 characters. A tag value can contain as many as 256 characters. The characters can be Unicode letters, digits, white space, or one of the following symbols: _ . : / = + -. The following additional restrictions apply to tags:</p> <ul> <li> <p>Tag keys and values are case sensitive.</p> </li> <li> <p>For each associated resource, each tag key must be unique and it can have only one value.</p> </li> <li> <p>The <code>aws:</code> prefix is reserved for use by AWS; you can’t use it in any tag keys or values that you define. In addition, you can't edit or remove tag keys or values that use this prefix. </p> </li> </ul>",
  },
)

export const TagListSchema = t.Array(TagSchema, { minItems: 0, maxItems: 200 })

export const AutoCreateSchema = t.Boolean()

export const GroupingTypeSchema = t.Literal('ACCOUNT_BASED')

export const CreateApplicationRequestSchema = t.Object(
  {
    ResourceGroupName: t.Optional(t.Intersect([ResourceGroupNameSchema, t.Unknown()])),
    OpsCenterEnabled: t.Optional(t.Intersect([OpsCenterEnabledSchema, t.Unknown()])),
    CWEMonitorEnabled: t.Optional(t.Intersect([CWEMonitorEnabledSchema, t.Unknown()])),
    OpsItemSNSTopicArn: t.Optional(t.Intersect([OpsItemSNSTopicArnSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    AutoConfigEnabled: t.Optional(t.Intersect([AutoConfigEnabledSchema, t.Unknown()])),
    AutoCreate: t.Optional(t.Intersect([AutoCreateSchema, t.Unknown()])),
    GroupingType: t.Optional(t.Intersect([GroupingTypeSchema, t.Unknown()])),
  },
  { title: 'CreateApplicationRequest' },
)

export const ResourceInUseExceptionSchema = t.Unknown()

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const ValidationExceptionSchema = t.Unknown()

export const InternalServerExceptionSchema = t.Unknown()

export const TagsAlreadyExistExceptionSchema = t.Unknown()

export const AccessDeniedExceptionSchema = t.Unknown()

export const CreateComponentResponseSchema = t.Object({})

export const CustomComponentNameSchema = t.String({
  pattern: '^[\\d\\w\\-_\\.+]*$',
  minLength: 1,
  maxLength: 128,
})

export const ResourceARNSchema = t.String({
  pattern: '^arn:aws(-\\w+)*:[\\w\\d-]+:([\\w\\d-]*)?:[\\w\\d_-]*([:/].+)*$',
  minLength: 1,
  maxLength: 1011,
})

export const ResourceListSchema = t.Array(ResourceARNSchema)

export const CreateComponentRequestSchema = t.Object(
  {
    ResourceGroupName: t.Intersect([ResourceGroupNameSchema, t.Unknown()]),
    ComponentName: t.Intersect([CustomComponentNameSchema, t.Unknown()]),
    ResourceList: t.Intersect([ResourceListSchema, t.Unknown()]),
  },
  { title: 'CreateComponentRequest' },
)

export const LogPatternSetNameSchema = t.String({
  pattern: '[a-zA-Z0-9\\.\\-_]*',
  minLength: 1,
  maxLength: 30,
})

export const LogPatternNameSchema = t.String({
  pattern: '[a-zA-Z0-9\\.\\-_]*',
  minLength: 1,
  maxLength: 50,
})

export const LogPatternRegexSchema = t.String({ pattern: '[\\S\\s]+', minLength: 1, maxLength: 50 })

export const LogPatternRankSchema = t.Integer({ maximum: 9007199254740991 })

export const LogPatternSchema = t.Object(
  {
    PatternSetName: t.Optional(t.Intersect([LogPatternSetNameSchema, t.Unknown()])),
    PatternName: t.Optional(t.Intersect([LogPatternNameSchema, t.Unknown()])),
    Pattern: t.Optional(t.Intersect([LogPatternRegexSchema, t.Unknown()])),
    Rank: t.Optional(t.Intersect([LogPatternRankSchema, t.Unknown()])),
  },
  {
    description:
      'An object that defines the log patterns that belongs to a <code>LogPatternSet</code>.',
  },
)

export const CreateLogPatternResponseSchema = t.Object({
  LogPattern: t.Optional(t.Intersect([LogPatternSchema, t.Unknown()])),
  ResourceGroupName: t.Optional(t.Intersect([ResourceGroupNameSchema, t.Unknown()])),
})

export const CreateLogPatternRequestSchema = t.Object(
  {
    ResourceGroupName: t.Intersect([ResourceGroupNameSchema, t.Unknown()]),
    PatternSetName: t.Intersect([LogPatternSetNameSchema, t.Unknown()]),
    PatternName: t.Intersect([LogPatternNameSchema, t.Unknown()]),
    Pattern: t.Intersect([LogPatternRegexSchema, t.Unknown()]),
    Rank: t.Intersect([LogPatternRankSchema, t.Unknown()]),
  },
  { title: 'CreateLogPatternRequest' },
)

export const DeleteApplicationResponseSchema = t.Object({})

export const DeleteApplicationRequestSchema = t.Object(
  { ResourceGroupName: t.Intersect([ResourceGroupNameSchema, t.Unknown()]) },
  { title: 'DeleteApplicationRequest' },
)

export const BadRequestExceptionSchema = t.Unknown()

export const DeleteComponentResponseSchema = t.Object({})

export const DeleteComponentRequestSchema = t.Object(
  {
    ResourceGroupName: t.Intersect([ResourceGroupNameSchema, t.Unknown()]),
    ComponentName: t.Intersect([CustomComponentNameSchema, t.Unknown()]),
  },
  { title: 'DeleteComponentRequest' },
)

export const DeleteLogPatternResponseSchema = t.Object({})

export const DeleteLogPatternRequestSchema = t.Object(
  {
    ResourceGroupName: t.Intersect([ResourceGroupNameSchema, t.Unknown()]),
    PatternSetName: t.Intersect([LogPatternSetNameSchema, t.Unknown()]),
    PatternName: t.Intersect([LogPatternNameSchema, t.Unknown()]),
  },
  { title: 'DeleteLogPatternRequest' },
)

export const DescribeApplicationResponseSchema = t.Object({
  ApplicationInfo: t.Optional(t.Intersect([ApplicationInfoSchema, t.Unknown()])),
})

export const DescribeApplicationRequestSchema = t.Object(
  { ResourceGroupName: t.Intersect([ResourceGroupNameSchema, t.Unknown()]) },
  { title: 'DescribeApplicationRequest' },
)

export const ComponentNameSchema = t.String({
  pattern:
    '(?:^[\\d\\w\\-_\\.+]*$)|(?:^arn:aws(-\\w+)*:[\\w\\d-]+:([\\w\\d-]*)?:[\\w\\d_-]*([:/].+)*$)',
  minLength: 1,
  maxLength: 1011,
})

export const ResourceTypeSchema = t.String({
  pattern: '[0-9a-zA-Z:_]*',
  minLength: 1,
  maxLength: 50,
})

export const OsTypeSchema = t.UnionEnum(['WINDOWS', 'LINUX'], { default: undefined })

export const TierSchema = t.UnionEnum(
  [
    'CUSTOM',
    'DEFAULT',
    'DOT_NET_CORE',
    'DOT_NET_WORKER',
    'DOT_NET_WEB_TIER',
    'DOT_NET_WEB',
    'SQL_SERVER',
    'SQL_SERVER_ALWAYSON_AVAILABILITY_GROUP',
    'MYSQL',
    'POSTGRESQL',
    'JAVA_JMX',
    'ORACLE',
    'SAP_HANA_MULTI_NODE',
    'SAP_HANA_SINGLE_NODE',
    'SAP_HANA_HIGH_AVAILABILITY',
    'SQL_SERVER_FAILOVER_CLUSTER_INSTANCE',
    'SHAREPOINT',
    'ACTIVE_DIRECTORY',
  ],
  { default: undefined },
)

export const MonitorSchema = t.Boolean()

export const MetaDataValueSchema = t.String()

export const WorkloadMetaDataSchema = t.Record(t.String(), MetaDataValueSchema)

export const DetectedWorkloadSchema = t.Record(t.String(), WorkloadMetaDataSchema)

export const ApplicationComponentSchema = t.Object(
  {
    ComponentName: t.Optional(t.Intersect([ComponentNameSchema, t.Unknown()])),
    ComponentRemarks: t.Optional(t.Intersect([RemarksSchema, t.Unknown()])),
    ResourceType: t.Optional(t.Intersect([ResourceTypeSchema, t.Unknown()])),
    OsType: t.Optional(t.Intersect([OsTypeSchema, t.Unknown()])),
    Tier: t.Optional(t.Intersect([TierSchema, t.Unknown()])),
    Monitor: t.Optional(t.Intersect([MonitorSchema, t.Unknown()])),
    DetectedWorkload: t.Optional(t.Intersect([DetectedWorkloadSchema, t.Unknown()])),
  },
  {
    description:
      'Describes a standalone resource or similarly grouped resources that the application is made up of.',
  },
)

export const DescribeComponentResponseSchema = t.Object({
  ApplicationComponent: t.Optional(ApplicationComponentSchema),
  ResourceList: t.Optional(t.Intersect([ResourceListSchema, t.Unknown()])),
})

export const DescribeComponentRequestSchema = t.Object(
  {
    ResourceGroupName: t.Intersect([ResourceGroupNameSchema, t.Unknown()]),
    ComponentName: t.Intersect([ComponentNameSchema, t.Unknown()]),
  },
  { title: 'DescribeComponentRequest' },
)

export const ComponentConfigurationSchema = t.String({
  pattern: '[\\S\\s]+',
  minLength: 1,
  maxLength: 10000,
})

export const DescribeComponentConfigurationResponseSchema = t.Object({
  Monitor: t.Optional(t.Intersect([MonitorSchema, t.Unknown()])),
  Tier: t.Optional(t.Intersect([TierSchema, t.Unknown()])),
  ComponentConfiguration: t.Optional(t.Intersect([ComponentConfigurationSchema, t.Unknown()])),
})

export const DescribeComponentConfigurationRequestSchema = t.Object(
  {
    ResourceGroupName: t.Intersect([ResourceGroupNameSchema, t.Unknown()]),
    ComponentName: t.Intersect([ComponentNameSchema, t.Unknown()]),
  },
  { title: 'DescribeComponentConfigurationRequest' },
)

export const DescribeComponentConfigurationRecommendationResponseSchema = t.Object({
  ComponentConfiguration: t.Optional(t.Intersect([ComponentConfigurationSchema, t.Unknown()])),
})

export const DescribeComponentConfigurationRecommendationRequestSchema = t.Object(
  {
    ResourceGroupName: t.Intersect([ResourceGroupNameSchema, t.Unknown()]),
    ComponentName: t.Intersect([ComponentNameSchema, t.Unknown()]),
    Tier: t.Intersect([TierSchema, t.Unknown()]),
  },
  { title: 'DescribeComponentConfigurationRecommendationRequest' },
)

export const DescribeLogPatternResponseSchema = t.Object({
  ResourceGroupName: t.Optional(t.Intersect([ResourceGroupNameSchema, t.Unknown()])),
  LogPattern: t.Optional(t.Intersect([LogPatternSchema, t.Unknown()])),
})

export const DescribeLogPatternRequestSchema = t.Object(
  {
    ResourceGroupName: t.Intersect([ResourceGroupNameSchema, t.Unknown()]),
    PatternSetName: t.Intersect([LogPatternSetNameSchema, t.Unknown()]),
    PatternName: t.Intersect([LogPatternNameSchema, t.Unknown()]),
  },
  { title: 'DescribeLogPatternRequest' },
)

export const ObservationIdSchema = t.String({
  pattern: 'o-[0-9a-fA-F]{8}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{12}',
  minLength: 38,
  maxLength: 38,
})

export const StartTimeSchema = t.Date()

export const EndTimeSchema = t.Date()

export const SourceTypeSchema = t.String()

export const SourceARNSchema = t.String()

export const LogGroupSchema = t.String()

export const LineTimeSchema = t.Date()

export const LogTextSchema = t.String()

export const LogFilterSchema = t.UnionEnum(['ERROR', 'WARN', 'INFO'], { default: undefined })

export const MetricNamespaceSchema = t.String()

export const MetricNameSchema = t.String()

export const UnitSchema = t.String()

export const ValueSchema = t.Number({ format: 'double' })

export const CloudWatchEventIdSchema = t.String()

export const CloudWatchEventSourceSchema = t.UnionEnum(['EC2', 'CODE_DEPLOY', 'HEALTH', 'RDS'], {
  default: undefined,
})

export const CloudWatchEventDetailTypeSchema = t.String()

export const HealthEventArnSchema = t.String()

export const HealthServiceSchema = t.String()

export const HealthEventTypeCodeSchema = t.String()

export const HealthEventTypeCategorySchema = t.String()

export const HealthEventDescriptionSchema = t.String()

export const CodeDeployDeploymentIdSchema = t.String()

export const CodeDeployDeploymentGroupSchema = t.String()

export const CodeDeployStateSchema = t.String()

export const CodeDeployApplicationSchema = t.String()

export const CodeDeployInstanceGroupIdSchema = t.String()

export const Ec2StateSchema = t.String()

export const RdsEventCategoriesSchema = t.String()

export const RdsEventMessageSchema = t.String()

export const S3EventNameSchema = t.String()

export const StatesExecutionArnSchema = t.String()

export const StatesArnSchema = t.String()

export const StatesStatusSchema = t.String()

export const StatesInputSchema = t.String()

export const EbsEventSchema = t.String()

export const EbsResultSchema = t.String()

export const EbsCauseSchema = t.String()

export const EbsRequestIdSchema = t.String()

export const XRayFaultPercentSchema = t.Integer({ maximum: 9007199254740991 })

export const XRayThrottlePercentSchema = t.Integer({ maximum: 9007199254740991 })

export const XRayErrorPercentSchema = t.Integer({ maximum: 9007199254740991 })

export const XRayRequestCountSchema = t.Integer({ maximum: 9007199254740991 })

export const XRayRequestAverageLatencySchema = t.Integer({ maximum: 9007199254740991 })

export const XRayNodeNameSchema = t.String()

export const XRayNodeTypeSchema = t.String()

export const ObservationSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([ObservationIdSchema, t.Unknown()])),
    StartTime: t.Optional(t.Intersect([StartTimeSchema, t.Unknown()])),
    EndTime: t.Optional(t.Intersect([EndTimeSchema, t.Unknown()])),
    SourceType: t.Optional(t.Intersect([SourceTypeSchema, t.Unknown()])),
    SourceARN: t.Optional(t.Intersect([SourceARNSchema, t.Unknown()])),
    LogGroup: t.Optional(t.Intersect([LogGroupSchema, t.Unknown()])),
    LineTime: t.Optional(t.Intersect([LineTimeSchema, t.Unknown()])),
    LogText: t.Optional(t.Intersect([LogTextSchema, t.Unknown()])),
    LogFilter: t.Optional(t.Intersect([LogFilterSchema, t.Unknown()])),
    MetricNamespace: t.Optional(t.Intersect([MetricNamespaceSchema, t.Unknown()])),
    MetricName: t.Optional(t.Intersect([MetricNameSchema, t.Unknown()])),
    Unit: t.Optional(t.Intersect([UnitSchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([ValueSchema, t.Unknown()])),
    CloudWatchEventId: t.Optional(t.Intersect([CloudWatchEventIdSchema, t.Unknown()])),
    CloudWatchEventSource: t.Optional(t.Intersect([CloudWatchEventSourceSchema, t.Unknown()])),
    CloudWatchEventDetailType: t.Optional(
      t.Intersect([CloudWatchEventDetailTypeSchema, t.Unknown()]),
    ),
    HealthEventArn: t.Optional(t.Intersect([HealthEventArnSchema, t.Unknown()])),
    HealthService: t.Optional(t.Intersect([HealthServiceSchema, t.Unknown()])),
    HealthEventTypeCode: t.Optional(t.Intersect([HealthEventTypeCodeSchema, t.Unknown()])),
    HealthEventTypeCategory: t.Optional(t.Intersect([HealthEventTypeCategorySchema, t.Unknown()])),
    HealthEventDescription: t.Optional(t.Intersect([HealthEventDescriptionSchema, t.Unknown()])),
    CodeDeployDeploymentId: t.Optional(t.Intersect([CodeDeployDeploymentIdSchema, t.Unknown()])),
    CodeDeployDeploymentGroup: t.Optional(
      t.Intersect([CodeDeployDeploymentGroupSchema, t.Unknown()]),
    ),
    CodeDeployState: t.Optional(t.Intersect([CodeDeployStateSchema, t.Unknown()])),
    CodeDeployApplication: t.Optional(t.Intersect([CodeDeployApplicationSchema, t.Unknown()])),
    CodeDeployInstanceGroupId: t.Optional(
      t.Intersect([CodeDeployInstanceGroupIdSchema, t.Unknown()]),
    ),
    Ec2State: t.Optional(t.Intersect([Ec2StateSchema, t.Unknown()])),
    RdsEventCategories: t.Optional(t.Intersect([RdsEventCategoriesSchema, t.Unknown()])),
    RdsEventMessage: t.Optional(t.Intersect([RdsEventMessageSchema, t.Unknown()])),
    S3EventName: t.Optional(t.Intersect([S3EventNameSchema, t.Unknown()])),
    StatesExecutionArn: t.Optional(t.Intersect([StatesExecutionArnSchema, t.Unknown()])),
    StatesArn: t.Optional(t.Intersect([StatesArnSchema, t.Unknown()])),
    StatesStatus: t.Optional(t.Intersect([StatesStatusSchema, t.Unknown()])),
    StatesInput: t.Optional(t.Intersect([StatesInputSchema, t.Unknown()])),
    EbsEvent: t.Optional(t.Intersect([EbsEventSchema, t.Unknown()])),
    EbsResult: t.Optional(t.Intersect([EbsResultSchema, t.Unknown()])),
    EbsCause: t.Optional(t.Intersect([EbsCauseSchema, t.Unknown()])),
    EbsRequestId: t.Optional(t.Intersect([EbsRequestIdSchema, t.Unknown()])),
    XRayFaultPercent: t.Optional(t.Intersect([XRayFaultPercentSchema, t.Unknown()])),
    XRayThrottlePercent: t.Optional(t.Intersect([XRayThrottlePercentSchema, t.Unknown()])),
    XRayErrorPercent: t.Optional(t.Intersect([XRayErrorPercentSchema, t.Unknown()])),
    XRayRequestCount: t.Optional(t.Intersect([XRayRequestCountSchema, t.Unknown()])),
    XRayRequestAverageLatency: t.Optional(
      t.Intersect([XRayRequestAverageLatencySchema, t.Unknown()]),
    ),
    XRayNodeName: t.Optional(t.Intersect([XRayNodeNameSchema, t.Unknown()])),
    XRayNodeType: t.Optional(t.Intersect([XRayNodeTypeSchema, t.Unknown()])),
  },
  { description: 'Describes an anomaly or error with the application.' },
)

export const DescribeObservationResponseSchema = t.Object({
  Observation: t.Optional(t.Intersect([ObservationSchema, t.Unknown()])),
})

export const DescribeObservationRequestSchema = t.Object(
  { ObservationId: t.Intersect([ObservationIdSchema, t.Unknown()]) },
  { title: 'DescribeObservationRequest' },
)

export const ProblemIdSchema = t.String({
  pattern: 'p-[0-9a-fA-F]{8}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{12}',
  minLength: 38,
  maxLength: 38,
})

export const TitleSchema = t.String()

export const InsightsSchema = t.String()

export const StatusSchema = t.UnionEnum(['IGNORE', 'RESOLVED', 'PENDING', 'RECURRING'], {
  default: undefined,
})

export const AffectedResourceSchema = t.String()

export const SeverityLevelSchema = t.UnionEnum(['Informative', 'Low', 'Medium', 'High'], {
  default: undefined,
})

export const FeedbackValueSchema = t.UnionEnum(['NOT_SPECIFIED', 'USEFUL', 'NOT_USEFUL'], {
  default: undefined,
})

export const FeedbackSchema = t.Record(t.String(), FeedbackValueSchema, { maxProperties: 10 })

export const RecurringCountSchema = t.Integer({ maximum: 9007199254740991 })

export const LastRecurrenceTimeSchema = t.Date()

export const ProblemSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([ProblemIdSchema, t.Unknown()])),
    Title: t.Optional(t.Intersect([TitleSchema, t.Unknown()])),
    Insights: t.Optional(t.Intersect([InsightsSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
    AffectedResource: t.Optional(t.Intersect([AffectedResourceSchema, t.Unknown()])),
    StartTime: t.Optional(t.Intersect([StartTimeSchema, t.Unknown()])),
    EndTime: t.Optional(t.Intersect([EndTimeSchema, t.Unknown()])),
    SeverityLevel: t.Optional(t.Intersect([SeverityLevelSchema, t.Unknown()])),
    ResourceGroupName: t.Optional(t.Intersect([ResourceGroupNameSchema, t.Unknown()])),
    Feedback: t.Optional(t.Intersect([FeedbackSchema, t.Unknown()])),
    RecurringCount: t.Optional(t.Intersect([RecurringCountSchema, t.Unknown()])),
    LastRecurrenceTime: t.Optional(t.Intersect([LastRecurrenceTimeSchema, t.Unknown()])),
  },
  { description: 'Describes a problem that is detected by correlating observations.' },
)

export const DescribeProblemResponseSchema = t.Object({
  Problem: t.Optional(t.Intersect([ProblemSchema, t.Unknown()])),
})

export const DescribeProblemRequestSchema = t.Object(
  { ProblemId: t.Intersect([ProblemIdSchema, t.Unknown()]) },
  { title: 'DescribeProblemRequest' },
)

export const ObservationListSchema = t.Array(ObservationSchema)

export const RelatedObservationsSchema = t.Object(
  { ObservationList: t.Optional(t.Intersect([ObservationListSchema, t.Unknown()])) },
  { description: 'Describes observations related to the problem.' },
)

export const DescribeProblemObservationsResponseSchema = t.Object({
  RelatedObservations: t.Optional(t.Intersect([RelatedObservationsSchema, t.Unknown()])),
})

export const DescribeProblemObservationsRequestSchema = t.Object(
  { ProblemId: t.Intersect([ProblemIdSchema, t.Unknown()]) },
  { title: 'DescribeProblemObservationsRequest' },
)

export const ApplicationInfoListSchema = t.Array(ApplicationInfoSchema)

export const PaginationTokenSchema = t.String({ pattern: '.+', minLength: 1, maxLength: 1024 })

export const ListApplicationsResponseSchema = t.Object({
  ApplicationInfoList: t.Optional(t.Intersect([ApplicationInfoListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const MaxEntitiesSchema = t.Integer({ minimum: 1, maximum: 40 })

export const ListApplicationsRequestSchema = t.Object(
  {
    MaxResults: t.Optional(t.Intersect([MaxEntitiesSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  { title: 'ListApplicationsRequest' },
)

export const ApplicationComponentListSchema = t.Array(ApplicationComponentSchema)

export const ListComponentsResponseSchema = t.Object({
  ApplicationComponentList: t.Optional(t.Intersect([ApplicationComponentListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const ListComponentsRequestSchema = t.Object(
  {
    ResourceGroupName: t.Intersect([ResourceGroupNameSchema, t.Unknown()]),
    MaxResults: t.Optional(t.Intersect([MaxEntitiesSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  { title: 'ListComponentsRequest' },
)

export const ConfigurationEventMonitoredResourceARNSchema = t.String()

export const ConfigurationEventStatusSchema = t.UnionEnum(['INFO', 'WARN', 'ERROR'], {
  default: undefined,
})

export const ConfigurationEventResourceTypeSchema = t.UnionEnum(
  ['CLOUDWATCH_ALARM', 'CLOUDWATCH_LOG', 'CLOUDFORMATION', 'SSM_ASSOCIATION'],
  { default: undefined },
)

export const ConfigurationEventTimeSchema = t.Date()

export const ConfigurationEventDetailSchema = t.String()

export const ConfigurationEventResourceNameSchema = t.String()

export const ConfigurationEventSchema = t.Object(
  {
    MonitoredResourceARN: t.Optional(
      t.Intersect([ConfigurationEventMonitoredResourceARNSchema, t.Unknown()]),
    ),
    EventStatus: t.Optional(t.Intersect([ConfigurationEventStatusSchema, t.Unknown()])),
    EventResourceType: t.Optional(t.Intersect([ConfigurationEventResourceTypeSchema, t.Unknown()])),
    EventTime: t.Optional(t.Intersect([ConfigurationEventTimeSchema, t.Unknown()])),
    EventDetail: t.Optional(t.Intersect([ConfigurationEventDetailSchema, t.Unknown()])),
    EventResourceName: t.Optional(t.Intersect([ConfigurationEventResourceNameSchema, t.Unknown()])),
  },
  { description: ' The event information. ' },
)

export const ConfigurationEventListSchema = t.Array(ConfigurationEventSchema)

export const ListConfigurationHistoryResponseSchema = t.Object({
  EventList: t.Optional(t.Intersect([ConfigurationEventListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const ListConfigurationHistoryRequestSchema = t.Object(
  {
    ResourceGroupName: t.Optional(t.Intersect([ResourceGroupNameSchema, t.Unknown()])),
    StartTime: t.Optional(t.Intersect([StartTimeSchema, t.Unknown()])),
    EndTime: t.Optional(t.Intersect([EndTimeSchema, t.Unknown()])),
    EventStatus: t.Optional(t.Intersect([ConfigurationEventStatusSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxEntitiesSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  { title: 'ListConfigurationHistoryRequest' },
)

export const LogPatternSetListSchema = t.Array(LogPatternSetNameSchema)

export const ListLogPatternSetsResponseSchema = t.Object({
  ResourceGroupName: t.Optional(t.Intersect([ResourceGroupNameSchema, t.Unknown()])),
  LogPatternSets: t.Optional(t.Intersect([LogPatternSetListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const ListLogPatternSetsRequestSchema = t.Object(
  {
    ResourceGroupName: t.Intersect([ResourceGroupNameSchema, t.Unknown()]),
    MaxResults: t.Optional(t.Intersect([MaxEntitiesSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  { title: 'ListLogPatternSetsRequest' },
)

export const LogPatternListSchema = t.Array(LogPatternSchema)

export const ListLogPatternsResponseSchema = t.Object({
  ResourceGroupName: t.Optional(t.Intersect([ResourceGroupNameSchema, t.Unknown()])),
  LogPatterns: t.Optional(t.Intersect([LogPatternListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const ListLogPatternsRequestSchema = t.Object(
  {
    ResourceGroupName: t.Intersect([ResourceGroupNameSchema, t.Unknown()]),
    PatternSetName: t.Optional(t.Intersect([LogPatternSetNameSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxEntitiesSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  { title: 'ListLogPatternsRequest' },
)

export const ProblemListSchema = t.Array(ProblemSchema)

export const ListProblemsResponseSchema = t.Object({
  ProblemList: t.Optional(t.Intersect([ProblemListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  ResourceGroupName: t.Optional(t.Intersect([ResourceGroupNameSchema, t.Unknown()])),
})

export const ListProblemsRequestSchema = t.Object(
  {
    ResourceGroupName: t.Optional(t.Intersect([ResourceGroupNameSchema, t.Unknown()])),
    StartTime: t.Optional(t.Intersect([StartTimeSchema, t.Unknown()])),
    EndTime: t.Optional(t.Intersect([EndTimeSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxEntitiesSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    ComponentName: t.Optional(t.Intersect([ComponentNameSchema, t.Unknown()])),
  },
  { title: 'ListProblemsRequest' },
)

export const ListTagsForResourceResponseSchema = t.Object({
  Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
})

export const AmazonResourceNameSchema = t.String({
  pattern: '^arn:aws(-\\w+)*:[\\w\\d-]+:([\\w\\d-]*)?:[\\w\\d_-]*([:/].+)*$',
  minLength: 1,
  maxLength: 1011,
})

export const ListTagsForResourceRequestSchema = t.Object(
  { ResourceARN: t.Intersect([AmazonResourceNameSchema, t.Unknown()]) },
  { title: 'ListTagsForResourceRequest' },
)

export const TagResourceResponseSchema = t.Object({})

export const TagResourceRequestSchema = t.Object(
  {
    ResourceARN: t.Intersect([AmazonResourceNameSchema, t.Unknown()]),
    Tags: t.Intersect([TagListSchema, t.Unknown()]),
  },
  { title: 'TagResourceRequest' },
)

export const TooManyTagsExceptionSchema = t.Unknown()

export const UntagResourceResponseSchema = t.Object({})

export const TagKeyListSchema = t.Array(TagKeySchema, { minItems: 0, maxItems: 200 })

export const UntagResourceRequestSchema = t.Object(
  {
    ResourceARN: t.Intersect([AmazonResourceNameSchema, t.Unknown()]),
    TagKeys: t.Intersect([TagKeyListSchema, t.Unknown()]),
  },
  { title: 'UntagResourceRequest' },
)

export const UpdateApplicationResponseSchema = t.Object({
  ApplicationInfo: t.Optional(t.Intersect([ApplicationInfoSchema, t.Unknown()])),
})

export const RemoveSNSTopicSchema = t.Boolean()

export const UpdateApplicationRequestSchema = t.Object(
  {
    ResourceGroupName: t.Intersect([ResourceGroupNameSchema, t.Unknown()]),
    OpsCenterEnabled: t.Optional(t.Intersect([OpsCenterEnabledSchema, t.Unknown()])),
    CWEMonitorEnabled: t.Optional(t.Intersect([CWEMonitorEnabledSchema, t.Unknown()])),
    OpsItemSNSTopicArn: t.Optional(t.Intersect([OpsItemSNSTopicArnSchema, t.Unknown()])),
    RemoveSNSTopic: t.Optional(t.Intersect([RemoveSNSTopicSchema, t.Unknown()])),
    AutoConfigEnabled: t.Optional(t.Intersect([AutoConfigEnabledSchema, t.Unknown()])),
  },
  { title: 'UpdateApplicationRequest' },
)

export const UpdateComponentResponseSchema = t.Object({})

export const UpdateComponentRequestSchema = t.Object(
  {
    ResourceGroupName: t.Intersect([ResourceGroupNameSchema, t.Unknown()]),
    ComponentName: t.Intersect([CustomComponentNameSchema, t.Unknown()]),
    NewComponentName: t.Optional(t.Intersect([CustomComponentNameSchema, t.Unknown()])),
    ResourceList: t.Optional(t.Intersect([ResourceListSchema, t.Unknown()])),
  },
  { title: 'UpdateComponentRequest' },
)

export const UpdateComponentConfigurationResponseSchema = t.Object({})

export const UpdateComponentConfigurationRequestSchema = t.Object(
  {
    ResourceGroupName: t.Intersect([ResourceGroupNameSchema, t.Unknown()]),
    ComponentName: t.Intersect([ComponentNameSchema, t.Unknown()]),
    Monitor: t.Optional(t.Intersect([MonitorSchema, t.Unknown()])),
    Tier: t.Optional(t.Intersect([TierSchema, t.Unknown()])),
    ComponentConfiguration: t.Optional(t.Intersect([ComponentConfigurationSchema, t.Unknown()])),
    AutoConfigEnabled: t.Optional(t.Intersect([AutoConfigEnabledSchema, t.Unknown()])),
  },
  { title: 'UpdateComponentConfigurationRequest' },
)

export const UpdateLogPatternResponseSchema = t.Object({
  ResourceGroupName: t.Optional(t.Intersect([ResourceGroupNameSchema, t.Unknown()])),
  LogPattern: t.Optional(t.Intersect([LogPatternSchema, t.Unknown()])),
})

export const UpdateLogPatternRequestSchema = t.Object(
  {
    ResourceGroupName: t.Intersect([ResourceGroupNameSchema, t.Unknown()]),
    PatternSetName: t.Intersect([LogPatternSetNameSchema, t.Unknown()]),
    PatternName: t.Intersect([LogPatternNameSchema, t.Unknown()]),
    Pattern: t.Optional(t.Intersect([LogPatternRegexSchema, t.Unknown()])),
    Rank: t.Optional(t.Intersect([LogPatternRankSchema, t.Unknown()])),
  },
  { title: 'UpdateLogPatternRequest' },
)

export const FeedbackKeySchema = t.Literal('INSIGHTS_FEEDBACK')

export const MetaDataKeySchema = t.String()
