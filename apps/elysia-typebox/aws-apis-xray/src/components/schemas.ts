import { t } from 'elysia'

export const TraceIdSchema = t.String({ minLength: 1, maxLength: 35 })

export const NullableDoubleSchema = t.Number({ format: 'double' })

export const NullableBooleanSchema = t.Boolean()

export const SegmentIdSchema = t.String()

export const SegmentDocumentSchema = t.String({ minLength: 1 })

export const SegmentSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([SegmentIdSchema, t.Unknown()])),
    Document: t.Optional(t.Intersect([SegmentDocumentSchema, t.Unknown()])),
  },
  {
    description:
      '<p>A segment from a trace that has been ingested by the X-Ray service. The segment can be compiled from documents uploaded with <a href="https://docs.aws.amazon.com/xray/latest/api/API_PutTraceSegments.html">PutTraceSegments</a>, or an <code>inferred</code> segment for a downstream service, generated from a subsegment sent by the service that called it.</p> <p>For the full segment document schema, see <a href="https://docs.aws.amazon.com/xray/latest/devguide/xray-api-segmentdocuments.html">Amazon Web Services X-Ray Segment Documents</a> in the <i>Amazon Web Services X-Ray Developer Guide</i>.</p>',
  },
)

export const SegmentListSchema = t.Array(SegmentSchema)

export const TraceSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([TraceIdSchema, t.Unknown()])),
    Duration: t.Optional(t.Intersect([NullableDoubleSchema, t.Unknown()])),
    LimitExceeded: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
    Segments: t.Optional(t.Intersect([SegmentListSchema, t.Unknown()])),
  },
  { description: 'A collection of segment documents with matching trace IDs.' },
)

export const TraceListSchema = t.Array(TraceSchema)

export const UnprocessedTraceIdListSchema = t.Array(TraceIdSchema)

export const StringSchema = t.String()

export const BatchGetTracesResultSchema = t.Object({
  Traces: t.Optional(t.Intersect([TraceListSchema, t.Unknown()])),
  UnprocessedTraceIds: t.Optional(t.Intersect([UnprocessedTraceIdListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const InvalidRequestExceptionSchema = t.Unknown()

export const ThrottledExceptionSchema = t.Unknown()

export const InsightsConfigurationSchema = t.Object(
  {
    InsightsEnabled: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
    NotificationsEnabled: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
  },
  { description: 'The structure containing configurations related to insights.' },
)

export const GroupSchema = t.Object(
  {
    GroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    GroupARN: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    FilterExpression: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    InsightsConfiguration: t.Optional(t.Intersect([InsightsConfigurationSchema, t.Unknown()])),
  },
  { description: 'Details and metadata for a group.' },
)

export const CreateGroupResultSchema = t.Object({
  Group: t.Optional(t.Intersect([GroupSchema, t.Unknown()])),
})

export const TagKeySchema = t.String({ minLength: 1, maxLength: 128 })

export const TagValueSchema = t.String({ minLength: 0, maxLength: 256 })

export const TagSchema = t.Object(
  {
    Key: t.Intersect([TagKeySchema, t.Unknown()]),
    Value: t.Intersect([TagValueSchema, t.Unknown()]),
  },
  {
    description:
      '<p>A map that contains tag keys and tag values to attach to an Amazon Web Services X-Ray group or sampling rule. For more information about ways to use tags, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services resources</a> in the <i>Amazon Web Services General Reference</i>.</p> <p>The following restrictions apply to tags:</p> <ul> <li> <p>Maximum number of user-applied tags per resource: 50</p> </li> <li> <p>Tag keys and values are case sensitive.</p> </li> <li> <p>Don\'t use <code>aws:</code> as a prefix for keys; it\'s reserved for Amazon Web Services use. You cannot edit or delete system tags.</p> </li> </ul>',
  },
)

export const RuleNameSchema = t.String({ minLength: 1, maxLength: 32 })

export const ResourceARNSchema = t.String({ maxLength: 500 })

export const PrioritySchema = t.Integer({ minimum: 1, maximum: 9999 })

export const FixedRateSchema = t.Number({ format: 'double', minimum: 0, maximum: 1 })

export const ReservoirSizeSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const ServiceNameSchema = t.String({ maxLength: 64 })

export const ServiceTypeSchema = t.String({ maxLength: 64 })

export const HostSchema = t.String({ maxLength: 64 })

export const HTTPMethodSchema = t.String({ maxLength: 10 })

export const URLPathSchema = t.String({ maxLength: 128 })

export const VersionSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const AttributeValueSchema = t.String({ minLength: 1, maxLength: 32 })

export const AttributeMapSchema = t.Record(t.String(), AttributeValueSchema, { maxProperties: 5 })

export const SamplingRuleSchema = t.Object(
  {
    RuleName: t.Optional(t.Intersect([RuleNameSchema, t.Unknown()])),
    RuleARN: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ResourceARN: t.Intersect([ResourceARNSchema, t.Unknown()]),
    Priority: t.Intersect([PrioritySchema, t.Unknown()]),
    FixedRate: t.Intersect([FixedRateSchema, t.Unknown()]),
    ReservoirSize: t.Intersect([ReservoirSizeSchema, t.Unknown()]),
    ServiceName: t.Intersect([ServiceNameSchema, t.Unknown()]),
    ServiceType: t.Intersect([ServiceTypeSchema, t.Unknown()]),
    Host: t.Intersect([HostSchema, t.Unknown()]),
    HTTPMethod: t.Intersect([HTTPMethodSchema, t.Unknown()]),
    URLPath: t.Intersect([URLPathSchema, t.Unknown()]),
    Version: t.Intersect([VersionSchema, t.Unknown()]),
    Attributes: t.Optional(t.Intersect([AttributeMapSchema, t.Unknown()])),
  },
  {
    description:
      "A sampling rule that services use to decide whether to instrument a request. Rule fields can match properties of the service, or properties of a request. The service can ignore rules that don't match its properties.",
  },
)

export const TimestampSchema = t.Date()

export const SamplingRuleRecordSchema = t.Object(
  {
    SamplingRule: t.Optional(t.Intersect([SamplingRuleSchema, t.Unknown()])),
    CreatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    ModifiedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      'A <a href="https://docs.aws.amazon.com/xray/latest/api/API_SamplingRule.html">SamplingRule</a> and its metadata.',
  },
)

export const CreateSamplingRuleResultSchema = t.Object({
  SamplingRuleRecord: t.Optional(t.Intersect([SamplingRuleRecordSchema, t.Unknown()])),
})

export const RuleLimitExceededExceptionSchema = t.Unknown()

export const DeleteGroupResultSchema = t.Object({})

export const DeleteResourcePolicyResultSchema = t.Object({})

export const InvalidPolicyRevisionIdExceptionSchema = t.Unknown()

export const DeleteSamplingRuleResultSchema = t.Object({
  SamplingRuleRecord: t.Optional(t.Intersect([SamplingRuleRecordSchema, t.Unknown()])),
})

export const EncryptionStatusSchema = t.UnionEnum(['UPDATING', 'ACTIVE'], { default: undefined })

export const EncryptionTypeSchema = t.UnionEnum(['NONE', 'KMS'], { default: undefined })

export const EncryptionConfigSchema = t.Object(
  {
    KeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([EncryptionStatusSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([EncryptionTypeSchema, t.Unknown()])),
  },
  { description: 'A configuration document that specifies encryption configuration settings.' },
)

export const GetEncryptionConfigResultSchema = t.Object({
  EncryptionConfig: t.Optional(t.Intersect([EncryptionConfigSchema, t.Unknown()])),
})

export const GetGroupResultSchema = t.Object({
  Group: t.Optional(t.Intersect([GroupSchema, t.Unknown()])),
})

export const GroupSummarySchema = t.Object(
  {
    GroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    GroupARN: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    FilterExpression: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    InsightsConfiguration: t.Optional(t.Intersect([InsightsConfigurationSchema, t.Unknown()])),
  },
  { description: 'Details for a group without metadata.' },
)

export const GroupSummaryListSchema = t.Array(GroupSummarySchema)

export const GetGroupsResultSchema = t.Object({
  Groups: t.Optional(t.Intersect([GroupSummaryListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const InsightIdSchema = t.String({
  pattern:
    '[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-5][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}',
})

export const GroupARNSchema = t.String({ minLength: 1, maxLength: 400 })

export const GroupNameSchema = t.String({ minLength: 1, maxLength: 32 })

export const ServiceNamesSchema = t.Array(StringSchema)

export const ServiceIdSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Names: t.Optional(t.Intersect([ServiceNamesSchema, t.Unknown()])),
    AccountId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: '<p/>' },
)

export const InsightCategorySchema = t.Literal('FAULT')

export const InsightCategoryListSchema = t.Array(InsightCategorySchema)

export const InsightStateSchema = t.UnionEnum(['ACTIVE', 'CLOSED'], { default: undefined })

export const InsightSummaryTextSchema = t.String()

export const NullableLongSchema = t.Integer({ maximum: 9007199254740991 })

export const RequestImpactStatisticsSchema = t.Object(
  {
    FaultCount: t.Optional(t.Intersect([NullableLongSchema, t.Unknown()])),
    OkCount: t.Optional(t.Intersect([NullableLongSchema, t.Unknown()])),
    TotalCount: t.Optional(t.Intersect([NullableLongSchema, t.Unknown()])),
  },
  { description: 'Statistics that describe how the incident has impacted a service.' },
)

export const AnomalousServiceSchema = t.Object(
  { ServiceId: t.Optional(ServiceIdSchema) },
  { description: 'The service within the service graph that has anomalously high fault rates. ' },
)

export const AnomalousServiceListSchema = t.Array(AnomalousServiceSchema)

export const InsightSchema = t.Object(
  {
    InsightId: t.Optional(t.Intersect([InsightIdSchema, t.Unknown()])),
    GroupARN: t.Optional(t.Intersect([GroupARNSchema, t.Unknown()])),
    GroupName: t.Optional(t.Intersect([GroupNameSchema, t.Unknown()])),
    RootCauseServiceId: t.Optional(ServiceIdSchema),
    Categories: t.Optional(t.Intersect([InsightCategoryListSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([InsightStateSchema, t.Unknown()])),
    StartTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    EndTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    Summary: t.Optional(t.Intersect([InsightSummaryTextSchema, t.Unknown()])),
    ClientRequestImpactStatistics: t.Optional(
      t.Intersect([RequestImpactStatisticsSchema, t.Unknown()]),
    ),
    RootCauseServiceRequestImpactStatistics: t.Optional(
      t.Intersect([RequestImpactStatisticsSchema, t.Unknown()]),
    ),
    TopAnomalousServices: t.Optional(t.Intersect([AnomalousServiceListSchema, t.Unknown()])),
  },
  {
    description:
      'When fault rates go outside of the expected range, X-Ray creates an insight. Insights tracks emergent issues within your applications.',
  },
)

export const GetInsightResultSchema = t.Object({
  Insight: t.Optional(t.Intersect([InsightSchema, t.Unknown()])),
})

export const EventSummaryTextSchema = t.String()

export const InsightEventSchema = t.Object(
  {
    Summary: t.Optional(t.Intersect([EventSummaryTextSchema, t.Unknown()])),
    EventTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    ClientRequestImpactStatistics: t.Optional(
      t.Intersect([RequestImpactStatisticsSchema, t.Unknown()]),
    ),
    RootCauseServiceRequestImpactStatistics: t.Optional(
      t.Intersect([RequestImpactStatisticsSchema, t.Unknown()]),
    ),
    TopAnomalousServices: t.Optional(t.Intersect([AnomalousServiceListSchema, t.Unknown()])),
  },
  {
    description:
      'X-Ray reevaluates insights periodically until they are resolved, and records each intermediate state in an event. You can review incident events in the Impact Timeline on the Inspect page in the X-Ray console.',
  },
)

export const InsightEventListSchema = t.Array(InsightEventSchema)

export const TokenSchema = t.String({ minLength: 1, maxLength: 2000 })

export const GetInsightEventsResultSchema = t.Object({
  InsightEvents: t.Optional(t.Intersect([InsightEventListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const NullableIntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const InsightImpactGraphEdgeSchema = t.Object(
  { ReferenceId: t.Optional(t.Intersect([NullableIntegerSchema, t.Unknown()])) },
  { description: 'The connection between two service in an insight impact graph.' },
)

export const InsightImpactGraphEdgeListSchema = t.Array(InsightImpactGraphEdgeSchema)

export const InsightImpactGraphServiceSchema = t.Object(
  {
    ReferenceId: t.Optional(t.Intersect([NullableIntegerSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Names: t.Optional(t.Intersect([ServiceNamesSchema, t.Unknown()])),
    AccountId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Edges: t.Optional(t.Intersect([InsightImpactGraphEdgeListSchema, t.Unknown()])),
  },
  {
    description:
      'Information about an application that processed requests, users that made requests, or downstream services, resources, and applications that an application used. ',
  },
)

export const InsightImpactGraphServiceListSchema = t.Array(InsightImpactGraphServiceSchema)

export const GetInsightImpactGraphResultSchema = t.Object({
  InsightId: t.Optional(t.Intersect([InsightIdSchema, t.Unknown()])),
  StartTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  EndTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  ServiceGraphStartTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  ServiceGraphEndTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  Services: t.Optional(t.Intersect([InsightImpactGraphServiceListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const InsightSummarySchema = t.Object(
  {
    InsightId: t.Optional(t.Intersect([InsightIdSchema, t.Unknown()])),
    GroupARN: t.Optional(t.Intersect([GroupARNSchema, t.Unknown()])),
    GroupName: t.Optional(t.Intersect([GroupNameSchema, t.Unknown()])),
    RootCauseServiceId: t.Optional(ServiceIdSchema),
    Categories: t.Optional(t.Intersect([InsightCategoryListSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([InsightStateSchema, t.Unknown()])),
    StartTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    EndTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    Summary: t.Optional(t.Intersect([InsightSummaryTextSchema, t.Unknown()])),
    ClientRequestImpactStatistics: t.Optional(
      t.Intersect([RequestImpactStatisticsSchema, t.Unknown()]),
    ),
    RootCauseServiceRequestImpactStatistics: t.Optional(
      t.Intersect([RequestImpactStatisticsSchema, t.Unknown()]),
    ),
    TopAnomalousServices: t.Optional(t.Intersect([AnomalousServiceListSchema, t.Unknown()])),
    LastUpdateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'Information that describes an insight.' },
)

export const InsightSummaryListSchema = t.Array(InsightSummarySchema)

export const GetInsightSummariesResultSchema = t.Object({
  InsightSummaries: t.Optional(t.Intersect([InsightSummaryListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const SamplingRuleRecordListSchema = t.Array(SamplingRuleRecordSchema)

export const GetSamplingRulesResultSchema = t.Object({
  SamplingRuleRecords: t.Optional(t.Intersect([SamplingRuleRecordListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const IntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const SamplingStatisticSummarySchema = t.Object(
  {
    RuleName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Timestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    RequestCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    BorrowCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    SampledCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  {
    description:
      'Aggregated request sampling data for a sampling rule across all services for a 10-second window.',
  },
)

export const SamplingStatisticSummaryListSchema = t.Array(SamplingStatisticSummarySchema)

export const GetSamplingStatisticSummariesResultSchema = t.Object({
  SamplingStatisticSummaries: t.Optional(
    t.Intersect([SamplingStatisticSummaryListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DoubleSchema = t.Number({ format: 'double' })

export const SamplingTargetDocumentSchema = t.Object(
  {
    RuleName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    FixedRate: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    ReservoirQuota: t.Optional(t.Intersect([NullableIntegerSchema, t.Unknown()])),
    ReservoirQuotaTTL: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    Interval: t.Optional(t.Intersect([NullableIntegerSchema, t.Unknown()])),
  },
  {
    description:
      'Temporary changes to a sampling rule configuration. To meet the global sampling target for a rule, X-Ray calculates a new reservoir for each service based on the recent sampling results of all services that called <a href="https://docs.aws.amazon.com/xray/latest/api/API_GetSamplingTargets.html">GetSamplingTargets</a>.',
  },
)

export const SamplingTargetDocumentListSchema = t.Array(SamplingTargetDocumentSchema)

export const UnprocessedStatisticsSchema = t.Object(
  {
    RuleName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ErrorCode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Sampling statistics from a call to <a href="https://docs.aws.amazon.com/xray/latest/api/API_GetSamplingTargets.html">GetSamplingTargets</a> that X-Ray could not process.',
  },
)

export const UnprocessedStatisticsListSchema = t.Array(UnprocessedStatisticsSchema)

export const GetSamplingTargetsResultSchema = t.Object({
  SamplingTargetDocuments: t.Optional(t.Intersect([SamplingTargetDocumentListSchema, t.Unknown()])),
  LastRuleModification: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  UnprocessedStatistics: t.Optional(t.Intersect([UnprocessedStatisticsListSchema, t.Unknown()])),
})

export const ClientIDSchema = t.String({ minLength: 24, maxLength: 24 })

export const RequestCountSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const SampledCountSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const BorrowCountSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const SamplingStatisticsDocumentSchema = t.Object(
  {
    RuleName: t.Intersect([RuleNameSchema, t.Unknown()]),
    ClientID: t.Intersect([ClientIDSchema, t.Unknown()]),
    Timestamp: t.Intersect([TimestampSchema, t.Unknown()]),
    RequestCount: t.Intersect([RequestCountSchema, t.Unknown()]),
    SampledCount: t.Intersect([SampledCountSchema, t.Unknown()]),
    BorrowCount: t.Optional(t.Intersect([BorrowCountSchema, t.Unknown()])),
  },
  {
    description:
      'Request sampling results for a single rule from a service. Results are for the last 10 seconds unless the service has been assigned a longer reporting interval after a previous call to <a href="https://docs.aws.amazon.com/xray/latest/api/API_GetSamplingTargets.html">GetSamplingTargets</a>.',
  },
)

export const ErrorStatisticsSchema = t.Object(
  {
    ThrottleCount: t.Optional(t.Intersect([NullableLongSchema, t.Unknown()])),
    OtherCount: t.Optional(t.Intersect([NullableLongSchema, t.Unknown()])),
    TotalCount: t.Optional(t.Intersect([NullableLongSchema, t.Unknown()])),
  },
  { description: 'Information about requests that failed with a 4xx Client Error status code.' },
)

export const FaultStatisticsSchema = t.Object(
  {
    OtherCount: t.Optional(t.Intersect([NullableLongSchema, t.Unknown()])),
    TotalCount: t.Optional(t.Intersect([NullableLongSchema, t.Unknown()])),
  },
  { description: 'Information about requests that failed with a 5xx Server Error status code.' },
)

export const EdgeStatisticsSchema = t.Object(
  {
    OkCount: t.Optional(t.Intersect([NullableLongSchema, t.Unknown()])),
    ErrorStatistics: t.Optional(t.Intersect([ErrorStatisticsSchema, t.Unknown()])),
    FaultStatistics: t.Optional(t.Intersect([FaultStatisticsSchema, t.Unknown()])),
    TotalCount: t.Optional(t.Intersect([NullableLongSchema, t.Unknown()])),
    TotalResponseTime: t.Optional(t.Intersect([NullableDoubleSchema, t.Unknown()])),
  },
  { description: 'Response statistics for an edge.' },
)

export const HistogramEntrySchema = t.Object(
  {
    Value: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    Count: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  {
    description:
      'An entry in a histogram for a statistic. A histogram maps the range of observed values on the X axis, and the prevalence of each value on the Y axis.',
  },
)

export const HistogramSchema = t.Array(HistogramEntrySchema)

export const AliasNamesSchema = t.Array(StringSchema)

export const AliasSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Names: t.Optional(t.Intersect([AliasNamesSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'An alias for an edge.' },
)

export const AliasListSchema = t.Array(AliasSchema)

export const EdgeSchema = t.Object(
  {
    ReferenceId: t.Optional(t.Intersect([NullableIntegerSchema, t.Unknown()])),
    StartTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    EndTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    SummaryStatistics: t.Optional(t.Intersect([EdgeStatisticsSchema, t.Unknown()])),
    ResponseTimeHistogram: t.Optional(t.Intersect([HistogramSchema, t.Unknown()])),
    Aliases: t.Optional(t.Intersect([AliasListSchema, t.Unknown()])),
    EdgeType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ReceivedEventAgeHistogram: t.Optional(t.Intersect([HistogramSchema, t.Unknown()])),
  },
  {
    description:
      'Information about a connection between two services. An edge can be a synchronous connection, such as typical call between client and service, or an asynchronous link, such as a Lambda function which retrieves an event from an SNS queue.',
  },
)

export const EdgeListSchema = t.Array(EdgeSchema)

export const ServiceStatisticsSchema = t.Object(
  {
    OkCount: t.Optional(t.Intersect([NullableLongSchema, t.Unknown()])),
    ErrorStatistics: t.Optional(t.Intersect([ErrorStatisticsSchema, t.Unknown()])),
    FaultStatistics: t.Optional(t.Intersect([FaultStatisticsSchema, t.Unknown()])),
    TotalCount: t.Optional(t.Intersect([NullableLongSchema, t.Unknown()])),
    TotalResponseTime: t.Optional(t.Intersect([NullableDoubleSchema, t.Unknown()])),
  },
  { description: 'Response statistics for a service.' },
)

export const ServiceSchema = t.Object(
  {
    ReferenceId: t.Optional(t.Intersect([NullableIntegerSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Names: t.Optional(t.Intersect([ServiceNamesSchema, t.Unknown()])),
    Root: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
    AccountId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StartTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    EndTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    Edges: t.Optional(t.Intersect([EdgeListSchema, t.Unknown()])),
    SummaryStatistics: t.Optional(t.Intersect([ServiceStatisticsSchema, t.Unknown()])),
    DurationHistogram: t.Optional(t.Intersect([HistogramSchema, t.Unknown()])),
    ResponseTimeHistogram: t.Optional(t.Intersect([HistogramSchema, t.Unknown()])),
  },
  {
    description:
      'Information about an application that processed requests, users that made requests, or downstream services, resources, and applications that an application used.',
  },
)

export const ServiceListSchema = t.Array(ServiceSchema)

export const BooleanSchema = t.Boolean()

export const GetServiceGraphResultSchema = t.Object({
  StartTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  EndTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  Services: t.Optional(t.Intersect([ServiceListSchema, t.Unknown()])),
  ContainsOldGroupVersions: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ForecastStatisticsSchema = t.Object(
  {
    FaultCountHigh: t.Optional(t.Intersect([NullableLongSchema, t.Unknown()])),
    FaultCountLow: t.Optional(t.Intersect([NullableLongSchema, t.Unknown()])),
  },
  {
    description:
      'The predicted high and low fault count. This is used to determine if a service has become anomalous and if an insight should be created.',
  },
)

export const TimeSeriesServiceStatisticsSchema = t.Object(
  {
    Timestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    EdgeSummaryStatistics: t.Optional(EdgeStatisticsSchema),
    ServiceSummaryStatistics: t.Optional(ServiceStatisticsSchema),
    ServiceForecastStatistics: t.Optional(t.Intersect([ForecastStatisticsSchema, t.Unknown()])),
    ResponseTimeHistogram: t.Optional(t.Intersect([HistogramSchema, t.Unknown()])),
  },
  { description: 'A list of TimeSeriesStatistic structures.' },
)

export const TimeSeriesServiceStatisticsListSchema = t.Array(TimeSeriesServiceStatisticsSchema)

export const GetTimeSeriesServiceStatisticsResultSchema = t.Object({
  TimeSeriesServiceStatistics: t.Optional(
    t.Intersect([TimeSeriesServiceStatisticsListSchema, t.Unknown()]),
  ),
  ContainsOldGroupVersions: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const GetTraceGraphResultSchema = t.Object({
  Services: t.Optional(t.Intersect([ServiceListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const HttpSchema = t.Object(
  {
    HttpURL: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    HttpStatus: t.Optional(t.Intersect([NullableIntegerSchema, t.Unknown()])),
    HttpMethod: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    UserAgent: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ClientIp: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Information about an HTTP request.' },
)

export const AnnotationValueSchema = t.Object(
  {
    NumberValue: t.Optional(t.Intersect([NullableDoubleSchema, t.Unknown()])),
    BooleanValue: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
    StringValue: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Value of a segment annotation. Has one of three value types: Number, Boolean, or String.',
  },
)

export const ServiceIdsSchema = t.Array(ServiceIdSchema)

export const ValueWithServiceIdsSchema = t.Object(
  {
    AnnotationValue: t.Optional(t.Intersect([AnnotationValueSchema, t.Unknown()])),
    ServiceIds: t.Optional(t.Intersect([ServiceIdsSchema, t.Unknown()])),
  },
  { description: 'Information about a segment annotation.' },
)

export const ValuesWithServiceIdsSchema = t.Array(ValueWithServiceIdsSchema)

export const AnnotationsSchema = t.Record(t.String(), ValuesWithServiceIdsSchema)

export const TraceUserSchema = t.Object(
  {
    UserName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ServiceIds: t.Optional(t.Intersect([ServiceIdsSchema, t.Unknown()])),
  },
  { description: 'Information about a user recorded in segment documents.' },
)

export const TraceUsersSchema = t.Array(TraceUserSchema)

export const ResourceARNDetailSchema = t.Object(
  { ARN: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'A list of resources ARNs corresponding to the segments in a trace.' },
)

export const TraceResourceARNsSchema = t.Array(ResourceARNDetailSchema)

export const InstanceIdDetailSchema = t.Object(
  { Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'A list of EC2 instance IDs corresponding to the segments in a trace. ' },
)

export const TraceInstanceIdsSchema = t.Array(InstanceIdDetailSchema)

export const AvailabilityZoneDetailSchema = t.Object(
  { Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'A list of Availability Zones corresponding to the segments in a trace.' },
)

export const TraceAvailabilityZonesSchema = t.Array(AvailabilityZoneDetailSchema)

export const RootCauseExceptionSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'The exception associated with a root cause.' },
)

export const RootCauseExceptionsSchema = t.Array(RootCauseExceptionSchema)

export const FaultRootCauseEntitySchema = t.Object(
  {
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Exceptions: t.Optional(t.Intersect([RootCauseExceptionsSchema, t.Unknown()])),
    Remote: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
  },
  {
    description:
      'A collection of segments and corresponding subsegments associated to a trace summary fault error.',
  },
)

export const FaultRootCauseEntityPathSchema = t.Array(FaultRootCauseEntitySchema)

export const FaultRootCauseServiceSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Names: t.Optional(t.Intersect([ServiceNamesSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AccountId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EntityPath: t.Optional(t.Intersect([FaultRootCauseEntityPathSchema, t.Unknown()])),
    Inferred: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
  },
  { description: 'A collection of fields identifying the services in a trace summary fault.' },
)

export const FaultRootCauseServicesSchema = t.Array(FaultRootCauseServiceSchema)

export const FaultRootCauseSchema = t.Object(
  {
    Services: t.Optional(t.Intersect([FaultRootCauseServicesSchema, t.Unknown()])),
    ClientImpacting: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
  },
  { description: 'The root cause information for a trace summary fault.' },
)

export const FaultRootCausesSchema = t.Array(FaultRootCauseSchema)

export const ErrorRootCauseEntitySchema = t.Object(
  {
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Exceptions: t.Optional(t.Intersect([RootCauseExceptionsSchema, t.Unknown()])),
    Remote: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
  },
  {
    description:
      'A collection of segments and corresponding subsegments associated to a trace summary error.',
  },
)

export const ErrorRootCauseEntityPathSchema = t.Array(ErrorRootCauseEntitySchema)

export const ErrorRootCauseServiceSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Names: t.Optional(t.Intersect([ServiceNamesSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AccountId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EntityPath: t.Optional(t.Intersect([ErrorRootCauseEntityPathSchema, t.Unknown()])),
    Inferred: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
  },
  { description: 'A collection of fields identifying the services in a trace summary error.' },
)

export const ErrorRootCauseServicesSchema = t.Array(ErrorRootCauseServiceSchema)

export const ErrorRootCauseSchema = t.Object(
  {
    Services: t.Optional(t.Intersect([ErrorRootCauseServicesSchema, t.Unknown()])),
    ClientImpacting: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
  },
  { description: 'The root cause of a trace summary error.' },
)

export const ErrorRootCausesSchema = t.Array(ErrorRootCauseSchema)

export const ResponseTimeRootCauseEntitySchema = t.Object(
  {
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Coverage: t.Optional(t.Intersect([NullableDoubleSchema, t.Unknown()])),
    Remote: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
  },
  {
    description:
      'A collection of segments and corresponding subsegments associated to a response time warning.',
  },
)

export const ResponseTimeRootCauseEntityPathSchema = t.Array(ResponseTimeRootCauseEntitySchema)

export const ResponseTimeRootCauseServiceSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Names: t.Optional(t.Intersect([ServiceNamesSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AccountId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EntityPath: t.Optional(t.Intersect([ResponseTimeRootCauseEntityPathSchema, t.Unknown()])),
    Inferred: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
  },
  { description: 'A collection of fields identifying the service in a response time warning.' },
)

export const ResponseTimeRootCauseServicesSchema = t.Array(ResponseTimeRootCauseServiceSchema)

export const ResponseTimeRootCauseSchema = t.Object(
  {
    Services: t.Optional(t.Intersect([ResponseTimeRootCauseServicesSchema, t.Unknown()])),
    ClientImpacting: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
  },
  { description: 'The root cause information for a response time warning.' },
)

export const ResponseTimeRootCausesSchema = t.Array(ResponseTimeRootCauseSchema)

export const TraceSummarySchema = t.Object(
  {
    Id: t.Optional(t.Intersect([TraceIdSchema, t.Unknown()])),
    Duration: t.Optional(t.Intersect([NullableDoubleSchema, t.Unknown()])),
    ResponseTime: t.Optional(t.Intersect([NullableDoubleSchema, t.Unknown()])),
    HasFault: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
    HasError: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
    HasThrottle: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
    IsPartial: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
    Http: t.Optional(t.Intersect([HttpSchema, t.Unknown()])),
    Annotations: t.Optional(t.Intersect([AnnotationsSchema, t.Unknown()])),
    Users: t.Optional(t.Intersect([TraceUsersSchema, t.Unknown()])),
    ServiceIds: t.Optional(t.Intersect([ServiceIdsSchema, t.Unknown()])),
    ResourceARNs: t.Optional(t.Intersect([TraceResourceARNsSchema, t.Unknown()])),
    InstanceIds: t.Optional(t.Intersect([TraceInstanceIdsSchema, t.Unknown()])),
    AvailabilityZones: t.Optional(t.Intersect([TraceAvailabilityZonesSchema, t.Unknown()])),
    EntryPoint: t.Optional(t.Intersect([ServiceIdSchema, t.Unknown()])),
    FaultRootCauses: t.Optional(t.Intersect([FaultRootCausesSchema, t.Unknown()])),
    ErrorRootCauses: t.Optional(t.Intersect([ErrorRootCausesSchema, t.Unknown()])),
    ResponseTimeRootCauses: t.Optional(t.Intersect([ResponseTimeRootCausesSchema, t.Unknown()])),
    Revision: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    MatchedEventTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'Metadata generated from the segment documents in a trace.' },
)

export const TraceSummaryListSchema = t.Array(TraceSummarySchema)

export const GetTraceSummariesResultSchema = t.Object({
  TraceSummaries: t.Optional(t.Intersect([TraceSummaryListSchema, t.Unknown()])),
  ApproximateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  TracesProcessedCount: t.Optional(t.Intersect([NullableLongSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const SamplingStrategyNameSchema = t.UnionEnum(['PartialScan', 'FixedRate'], {
  default: undefined,
})

export const PolicyNameSchema = t.String({ pattern: '[\\w+=,.@-]+', minLength: 1, maxLength: 128 })

export const PolicyDocumentSchema = t.String()

export const PolicyRevisionIdSchema = t.String()

export const ResourcePolicySchema = t.Object(
  {
    PolicyName: t.Optional(t.Intersect([PolicyNameSchema, t.Unknown()])),
    PolicyDocument: t.Optional(t.Intersect([PolicyDocumentSchema, t.Unknown()])),
    PolicyRevisionId: t.Optional(t.Intersect([PolicyRevisionIdSchema, t.Unknown()])),
    LastUpdatedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      'A resource policy grants one or more Amazon Web Services services and accounts permissions to access X-Ray. Each resource policy is associated with a specific Amazon Web Services account.',
  },
)

export const ResourcePolicyListSchema = t.Array(ResourcePolicySchema)

export const ResourcePolicyNextTokenSchema = t.String({ minLength: 1, maxLength: 100 })

export const ListResourcePoliciesResultSchema = t.Object({
  ResourcePolicies: t.Optional(t.Intersect([ResourcePolicyListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([ResourcePolicyNextTokenSchema, t.Unknown()])),
})

export const TagListSchema = t.Array(TagSchema, { minItems: 0, maxItems: 200 })

export const ListTagsForResourceResponseSchema = t.Object({
  Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const PutEncryptionConfigResultSchema = t.Object({
  EncryptionConfig: t.Optional(t.Intersect([EncryptionConfigSchema, t.Unknown()])),
})

export const PutResourcePolicyResultSchema = t.Object({
  ResourcePolicy: t.Optional(t.Intersect([ResourcePolicySchema, t.Unknown()])),
})

export const MalformedPolicyDocumentExceptionSchema = t.Unknown()

export const LockoutPreventionExceptionSchema = t.Unknown()

export const PolicySizeLimitExceededExceptionSchema = t.Unknown()

export const PolicyCountLimitExceededExceptionSchema = t.Unknown()

export const PutTelemetryRecordsResultSchema = t.Object({})

export const BackendConnectionErrorsSchema = t.Object(
  {
    TimeoutCount: t.Optional(t.Intersect([NullableIntegerSchema, t.Unknown()])),
    ConnectionRefusedCount: t.Optional(t.Intersect([NullableIntegerSchema, t.Unknown()])),
    HTTPCode4XXCount: t.Optional(t.Intersect([NullableIntegerSchema, t.Unknown()])),
    HTTPCode5XXCount: t.Optional(t.Intersect([NullableIntegerSchema, t.Unknown()])),
    UnknownHostCount: t.Optional(t.Intersect([NullableIntegerSchema, t.Unknown()])),
    OtherCount: t.Optional(t.Intersect([NullableIntegerSchema, t.Unknown()])),
  },
  { description: '<p/>' },
)

export const TelemetryRecordSchema = t.Object(
  {
    Timestamp: t.Intersect([TimestampSchema, t.Unknown()]),
    SegmentsReceivedCount: t.Optional(t.Intersect([NullableIntegerSchema, t.Unknown()])),
    SegmentsSentCount: t.Optional(t.Intersect([NullableIntegerSchema, t.Unknown()])),
    SegmentsSpilloverCount: t.Optional(t.Intersect([NullableIntegerSchema, t.Unknown()])),
    SegmentsRejectedCount: t.Optional(t.Intersect([NullableIntegerSchema, t.Unknown()])),
    BackendConnectionErrors: t.Optional(t.Intersect([BackendConnectionErrorsSchema, t.Unknown()])),
  },
  { description: '<p/>' },
)

export const UnprocessedTraceSegmentSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ErrorCode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Information about a segment that failed processing.' },
)

export const UnprocessedTraceSegmentListSchema = t.Array(UnprocessedTraceSegmentSchema)

export const PutTraceSegmentsResultSchema = t.Object({
  UnprocessedTraceSegments: t.Optional(
    t.Intersect([UnprocessedTraceSegmentListSchema, t.Unknown()]),
  ),
})

export const TraceSegmentDocumentSchema = t.String()

export const TagResourceResponseSchema = t.Object({})

export const TooManyTagsExceptionSchema = t.Unknown()

export const UntagResourceResponseSchema = t.Object({})

export const UpdateGroupResultSchema = t.Object({
  Group: t.Optional(t.Intersect([GroupSchema, t.Unknown()])),
})

export const UpdateSamplingRuleResultSchema = t.Object({
  SamplingRuleRecord: t.Optional(t.Intersect([SamplingRuleRecordSchema, t.Unknown()])),
})

export const AmazonResourceNameSchema = t.String({ minLength: 1, maxLength: 1011 })

export const AnnotationKeySchema = t.String()

export const AttributeKeySchema = t.String({ minLength: 1, maxLength: 32 })

export const TraceIdListSchema = t.Array(TraceIdSchema)

export const BatchGetTracesRequestSchema = t.Object(
  {
    TraceIds: t.Intersect([TraceIdListSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'BatchGetTracesRequest' },
)

export const FilterExpressionSchema = t.String()

export const CreateGroupRequestSchema = t.Object(
  {
    GroupName: t.Intersect([GroupNameSchema, t.Unknown()]),
    FilterExpression: t.Optional(t.Intersect([FilterExpressionSchema, t.Unknown()])),
    InsightsConfiguration: t.Optional(t.Intersect([InsightsConfigurationSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateGroupRequest' },
)

export const CreateSamplingRuleRequestSchema = t.Object(
  {
    SamplingRule: t.Intersect([SamplingRuleSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateSamplingRuleRequest' },
)

export const DeleteGroupRequestSchema = t.Object(
  {
    GroupName: t.Optional(t.Intersect([GroupNameSchema, t.Unknown()])),
    GroupARN: t.Optional(t.Intersect([GroupARNSchema, t.Unknown()])),
  },
  { title: 'DeleteGroupRequest' },
)

export const DeleteResourcePolicyRequestSchema = t.Object(
  {
    PolicyName: t.Intersect([PolicyNameSchema, t.Unknown()]),
    PolicyRevisionId: t.Optional(t.Intersect([PolicyRevisionIdSchema, t.Unknown()])),
  },
  { title: 'DeleteResourcePolicyRequest' },
)

export const DeleteSamplingRuleRequestSchema = t.Object(
  {
    RuleName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RuleARN: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DeleteSamplingRuleRequest' },
)

export const EC2InstanceIdSchema = t.String({ maxLength: 20 })

export const EncryptionKeyIdSchema = t.String({ minLength: 1, maxLength: 3000 })

export const EntitySelectorExpressionSchema = t.String({ minLength: 1, maxLength: 500 })

export const GetEncryptionConfigRequestSchema = t.Object(
  {},
  { title: 'GetEncryptionConfigRequest' },
)

export const GetGroupRequestSchema = t.Object(
  {
    GroupName: t.Optional(t.Intersect([GroupNameSchema, t.Unknown()])),
    GroupARN: t.Optional(t.Intersect([GroupARNSchema, t.Unknown()])),
  },
  { title: 'GetGroupRequest' },
)

export const GetGroupsNextTokenSchema = t.String({ minLength: 1, maxLength: 100 })

export const GetGroupsRequestSchema = t.Object(
  { NextToken: t.Optional(t.Intersect([GetGroupsNextTokenSchema, t.Unknown()])) },
  { title: 'GetGroupsRequest' },
)

export const GetInsightEventsMaxResultsSchema = t.Integer({ minimum: 1, maximum: 50 })

export const GetInsightEventsRequestSchema = t.Object(
  {
    InsightId: t.Intersect([InsightIdSchema, t.Unknown()]),
    MaxResults: t.Optional(t.Intersect([GetInsightEventsMaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
  },
  { title: 'GetInsightEventsRequest' },
)

export const GetInsightImpactGraphRequestSchema = t.Object(
  {
    InsightId: t.Intersect([InsightIdSchema, t.Unknown()]),
    StartTime: t.Intersect([TimestampSchema, t.Unknown()]),
    EndTime: t.Intersect([TimestampSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
  },
  { title: 'GetInsightImpactGraphRequest' },
)

export const GetInsightRequestSchema = t.Object(
  { InsightId: t.Intersect([InsightIdSchema, t.Unknown()]) },
  { title: 'GetInsightRequest' },
)

export const GetInsightSummariesMaxResultsSchema = t.Integer({ minimum: 1, maximum: 100 })

export const InsightStateListSchema = t.Array(InsightStateSchema, { minItems: 0, maxItems: 1 })

export const GetInsightSummariesRequestSchema = t.Object(
  {
    States: t.Optional(t.Intersect([InsightStateListSchema, t.Unknown()])),
    GroupARN: t.Optional(t.Intersect([GroupARNSchema, t.Unknown()])),
    GroupName: t.Optional(t.Intersect([GroupNameSchema, t.Unknown()])),
    StartTime: t.Intersect([TimestampSchema, t.Unknown()]),
    EndTime: t.Intersect([TimestampSchema, t.Unknown()]),
    MaxResults: t.Optional(t.Intersect([GetInsightSummariesMaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
  },
  { title: 'GetInsightSummariesRequest' },
)

export const GetSamplingRulesRequestSchema = t.Object(
  { NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { title: 'GetSamplingRulesRequest' },
)

export const GetSamplingStatisticSummariesRequestSchema = t.Object(
  { NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { title: 'GetSamplingStatisticSummariesRequest' },
)

export const SamplingStatisticsDocumentListSchema = t.Array(SamplingStatisticsDocumentSchema, {
  maxItems: 25,
})

export const GetSamplingTargetsRequestSchema = t.Object(
  { SamplingStatisticsDocuments: t.Intersect([SamplingStatisticsDocumentListSchema, t.Unknown()]) },
  { title: 'GetSamplingTargetsRequest' },
)

export const GetServiceGraphRequestSchema = t.Object(
  {
    StartTime: t.Intersect([TimestampSchema, t.Unknown()]),
    EndTime: t.Intersect([TimestampSchema, t.Unknown()]),
    GroupName: t.Optional(t.Intersect([GroupNameSchema, t.Unknown()])),
    GroupARN: t.Optional(t.Intersect([GroupARNSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'GetServiceGraphRequest' },
)

export const GetTimeSeriesServiceStatisticsRequestSchema = t.Object(
  {
    StartTime: t.Intersect([TimestampSchema, t.Unknown()]),
    EndTime: t.Intersect([TimestampSchema, t.Unknown()]),
    GroupName: t.Optional(t.Intersect([GroupNameSchema, t.Unknown()])),
    GroupARN: t.Optional(t.Intersect([GroupARNSchema, t.Unknown()])),
    EntitySelectorExpression: t.Optional(
      t.Intersect([EntitySelectorExpressionSchema, t.Unknown()]),
    ),
    Period: t.Optional(t.Intersect([NullableIntegerSchema, t.Unknown()])),
    ForecastStatistics: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'GetTimeSeriesServiceStatisticsRequest' },
)

export const GetTraceGraphRequestSchema = t.Object(
  {
    TraceIds: t.Intersect([TraceIdListSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'GetTraceGraphRequest' },
)

export const TimeRangeTypeSchema = t.UnionEnum(['TraceId', 'Event'], { default: undefined })

export const SamplingStrategySchema = t.Object(
  {
    Name: t.Optional(t.Intersect([SamplingStrategyNameSchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([NullableDoubleSchema, t.Unknown()])),
  },
  { description: 'The name and value of a sampling rule to apply to a trace summary.' },
)

export const GetTraceSummariesRequestSchema = t.Object(
  {
    StartTime: t.Intersect([TimestampSchema, t.Unknown()]),
    EndTime: t.Intersect([TimestampSchema, t.Unknown()]),
    TimeRangeType: t.Optional(t.Intersect([TimeRangeTypeSchema, t.Unknown()])),
    Sampling: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
    SamplingStrategy: t.Optional(t.Intersect([SamplingStrategySchema, t.Unknown()])),
    FilterExpression: t.Optional(t.Intersect([FilterExpressionSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'GetTraceSummariesRequest' },
)

export const HostnameSchema = t.String({ maxLength: 255 })

export const ListResourcePoliciesRequestSchema = t.Object(
  { NextToken: t.Optional(t.Intersect([ResourcePolicyNextTokenSchema, t.Unknown()])) },
  { title: 'ListResourcePoliciesRequest' },
)

export const ListTagsForResourceRequestSchema = t.Object(
  {
    ResourceARN: t.Intersect([AmazonResourceNameSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'ListTagsForResourceRequest' },
)

export const PutEncryptionConfigRequestSchema = t.Object(
  {
    KeyId: t.Optional(t.Intersect([EncryptionKeyIdSchema, t.Unknown()])),
    Type: t.Intersect([EncryptionTypeSchema, t.Unknown()]),
  },
  { title: 'PutEncryptionConfigRequest' },
)

export const PutResourcePolicyRequestSchema = t.Object(
  {
    PolicyName: t.Intersect([PolicyNameSchema, t.Unknown()]),
    PolicyDocument: t.Intersect([PolicyDocumentSchema, t.Unknown()]),
    PolicyRevisionId: t.Optional(t.Intersect([PolicyRevisionIdSchema, t.Unknown()])),
    BypassPolicyLockoutCheck: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'PutResourcePolicyRequest' },
)

export const TelemetryRecordListSchema = t.Array(TelemetryRecordSchema)

export const PutTelemetryRecordsRequestSchema = t.Object(
  {
    TelemetryRecords: t.Intersect([TelemetryRecordListSchema, t.Unknown()]),
    EC2InstanceId: t.Optional(t.Intersect([EC2InstanceIdSchema, t.Unknown()])),
    Hostname: t.Optional(t.Intersect([HostnameSchema, t.Unknown()])),
    ResourceARN: t.Optional(t.Intersect([ResourceARNSchema, t.Unknown()])),
  },
  { title: 'PutTelemetryRecordsRequest' },
)

export const TraceSegmentDocumentListSchema = t.Array(TraceSegmentDocumentSchema)

export const PutTraceSegmentsRequestSchema = t.Object(
  { TraceSegmentDocuments: t.Intersect([TraceSegmentDocumentListSchema, t.Unknown()]) },
  { title: 'PutTraceSegmentsRequest' },
)

export const SamplingRuleUpdateSchema = t.Object(
  {
    RuleName: t.Optional(t.Intersect([RuleNameSchema, t.Unknown()])),
    RuleARN: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ResourceARN: t.Optional(t.Intersect([ResourceARNSchema, t.Unknown()])),
    Priority: t.Optional(t.Intersect([NullableIntegerSchema, t.Unknown()])),
    FixedRate: t.Optional(t.Intersect([NullableDoubleSchema, t.Unknown()])),
    ReservoirSize: t.Optional(t.Intersect([NullableIntegerSchema, t.Unknown()])),
    Host: t.Optional(t.Intersect([HostSchema, t.Unknown()])),
    ServiceName: t.Optional(t.Intersect([ServiceNameSchema, t.Unknown()])),
    ServiceType: t.Optional(t.Intersect([ServiceTypeSchema, t.Unknown()])),
    HTTPMethod: t.Optional(t.Intersect([HTTPMethodSchema, t.Unknown()])),
    URLPath: t.Optional(t.Intersect([URLPathSchema, t.Unknown()])),
    Attributes: t.Optional(t.Intersect([AttributeMapSchema, t.Unknown()])),
  },
  { description: "A document specifying changes to a sampling rule's configuration." },
)

export const TagKeyListSchema = t.Array(TagKeySchema, { minItems: 0, maxItems: 200 })

export const TagResourceRequestSchema = t.Object(
  {
    ResourceARN: t.Intersect([AmazonResourceNameSchema, t.Unknown()]),
    Tags: t.Intersect([TagListSchema, t.Unknown()]),
  },
  { title: 'TagResourceRequest' },
)

export const UntagResourceRequestSchema = t.Object(
  {
    ResourceARN: t.Intersect([AmazonResourceNameSchema, t.Unknown()]),
    TagKeys: t.Intersect([TagKeyListSchema, t.Unknown()]),
  },
  { title: 'UntagResourceRequest' },
)

export const UpdateGroupRequestSchema = t.Object(
  {
    GroupName: t.Optional(t.Intersect([GroupNameSchema, t.Unknown()])),
    GroupARN: t.Optional(t.Intersect([GroupARNSchema, t.Unknown()])),
    FilterExpression: t.Optional(t.Intersect([FilterExpressionSchema, t.Unknown()])),
    InsightsConfiguration: t.Optional(t.Intersect([InsightsConfigurationSchema, t.Unknown()])),
  },
  { title: 'UpdateGroupRequest' },
)

export const UpdateSamplingRuleRequestSchema = t.Object(
  { SamplingRuleUpdate: t.Intersect([SamplingRuleUpdateSchema, t.Unknown()]) },
  { title: 'UpdateSamplingRuleRequest' },
)
