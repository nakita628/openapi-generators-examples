import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const TraceIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))

export type TraceId = typeof TraceIdSchema.infer

export const NullableDoubleSchema = type('number')

export type NullableDouble = typeof NullableDoubleSchema.infer

export const NullableBooleanSchema = type('boolean')

export type NullableBoolean = typeof NullableBooleanSchema.infer

export const SegmentIdSchema = type('string')

export type SegmentId = typeof SegmentIdSchema.infer

export const SegmentDocumentSchema = type('string').narrow(
  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
)

export type SegmentDocument = typeof SegmentDocumentSchema.infer

export const SegmentSchema = type({
  'Id?': type(SegmentIdSchema).and(type('unknown').describe("The segment's ID.")),
  'Document?': type(SegmentDocumentSchema).and(type('unknown').describe('The segment document.')),
}).describe(
  '<p>A segment from a trace that has been ingested by the X-Ray service. The segment can be compiled from documents uploaded with <a href="https://docs.aws.amazon.com/xray/latest/api/API_PutTraceSegments.html">PutTraceSegments</a>, or an <code>inferred</code> segment for a downstream service, generated from a subsegment sent by the service that called it.</p> <p>For the full segment document schema, see <a href="https://docs.aws.amazon.com/xray/latest/devguide/xray-api-segmentdocuments.html">Amazon Web Services X-Ray Segment Documents</a> in the <i>Amazon Web Services X-Ray Developer Guide</i>.</p>',
)

export type Segment = typeof SegmentSchema.infer

export const SegmentListSchema = type(SegmentSchema).array()

export type SegmentList = typeof SegmentListSchema.infer

export const TraceSchema = type({
  'Id?': type(TraceIdSchema).and(
    type('unknown').describe(
      "The unique identifier for the request that generated the trace's segments and subsegments.",
    ),
  ),
  'Duration?': type(NullableDoubleSchema).and(
    type('unknown').describe(
      'The length of time in seconds between the start time of the root segment and the end time of the last segment that completed.',
    ),
  ),
  'LimitExceeded?': type(NullableBooleanSchema).and(
    type('unknown').describe(
      'LimitExceeded is set to true when the trace has exceeded the <code>Trace document size</code> limit. For more information about this limit and other X-Ray limits and quotas, see <a href="https://docs.aws.amazon.com/general/latest/gr/xray.html">Amazon Web Services X-Ray endpoints and quotas</a>.',
    ),
  ),
  'Segments?': type(SegmentListSchema).and(
    type('unknown').describe(
      'Segment documents for the segments and subsegments that comprise the trace.',
    ),
  ),
}).describe('A collection of segment documents with matching trace IDs.')

export type Trace = typeof TraceSchema.infer

export const TraceListSchema = type(TraceSchema).array()

export type TraceList = typeof TraceListSchema.infer

export const UnprocessedTraceIdListSchema = type(TraceIdSchema).array()

export type UnprocessedTraceIdList = typeof UnprocessedTraceIdListSchema.infer

export const StringSchema = type('string')

export type String = typeof StringSchema.infer

export const BatchGetTracesResultSchema = type({
  'Traces?': type(TraceListSchema).and(
    type('unknown').describe('Full traces for the specified requests.'),
  ),
  'UnprocessedTraceIds?': type(UnprocessedTraceIdListSchema).and(
    type('unknown').describe("Trace IDs of requests that haven't been processed."),
  ),
  'NextToken?': type(StringSchema).and(type('unknown').describe('Pagination token.')),
})

export type BatchGetTracesResult = typeof BatchGetTracesResultSchema.infer

export const InvalidRequestExceptionSchema = type('unknown')

export type InvalidRequestException = typeof InvalidRequestExceptionSchema.infer

export const ThrottledExceptionSchema = type('unknown')

export type ThrottledException = typeof ThrottledExceptionSchema.infer

export const InsightsConfigurationSchema = type({
  'InsightsEnabled?': type(NullableBooleanSchema).and(
    type('unknown').describe(
      'Set the InsightsEnabled value to true to enable insights or false to disable insights.',
    ),
  ),
  'NotificationsEnabled?': type(NullableBooleanSchema).and(
    type('unknown').describe(
      'Set the NotificationsEnabled value to true to enable insights notifications. Notifications can only be enabled on a group with InsightsEnabled set to true.',
    ),
  ),
}).describe('The structure containing configurations related to insights.')

export type InsightsConfiguration = typeof InsightsConfigurationSchema.infer

export const GroupSchema = type({
  'GroupName?': type(StringSchema).and(
    type('unknown').describe('The unique case-sensitive name of the group.'),
  ),
  'GroupARN?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the group generated based on the GroupName.',
    ),
  ),
  'FilterExpression?': type(StringSchema).and(
    type('unknown').describe('The filter expression defining the parameters to include traces.'),
  ),
  'InsightsConfiguration?': type(InsightsConfigurationSchema).and(
    type('unknown').describe(
      '<p>The structure containing configurations related to insights.</p> <ul> <li> <p>The InsightsEnabled boolean can be set to true to enable insights for the group or false to disable insights for the group.</p> </li> <li> <p>The NotificationsEnabled boolean can be set to true to enable insights notifications through Amazon EventBridge for the group.</p> </li> </ul>',
    ),
  ),
}).describe('Details and metadata for a group.')

export type Group = typeof GroupSchema.infer

export const CreateGroupResultSchema = type({
  'Group?': type(GroupSchema).and(
    type('unknown').describe(
      'The group that was created. Contains the name of the group that was created, the Amazon Resource Name (ARN) of the group that was generated based on the group name, the filter expression, and the insight configuration that was assigned to the group.',
    ),
  ),
})

export type CreateGroupResult = typeof CreateGroupResultSchema.infer

export const TagKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKey = typeof TagKeySchema.infer

export const TagValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagValue = typeof TagValueSchema.infer

export const TagSchema = type({
  Key: type(TagKeySchema).and(
    type('unknown').describe(
      'A tag key, such as <code>Stage</code> or <code>Name</code>. A tag key cannot be empty. The key can be a maximum of 128 characters, and can contain only Unicode letters, numbers, or separators, or the following special characters: <code>+ - = . _ : /</code> ',
    ),
  ),
  Value: type(TagValueSchema).and(
    type('unknown').describe(
      'An optional tag value, such as <code>Production</code> or <code>test-only</code>. The value can be a maximum of 255 characters, and contain only Unicode letters, numbers, or separators, or the following special characters: <code>+ - = . _ : /</code> ',
    ),
  ),
}).describe(
  '<p>A map that contains tag keys and tag values to attach to an Amazon Web Services X-Ray group or sampling rule. For more information about ways to use tags, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services resources</a> in the <i>Amazon Web Services General Reference</i>.</p> <p>The following restrictions apply to tags:</p> <ul> <li> <p>Maximum number of user-applied tags per resource: 50</p> </li> <li> <p>Tag keys and values are case sensitive.</p> </li> <li> <p>Don\'t use <code>aws:</code> as a prefix for keys; it\'s reserved for Amazon Web Services use. You cannot edit or delete system tags.</p> </li> </ul>',
)

export type Tag = typeof TagSchema.infer

export const RuleNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))

export type RuleName = typeof RuleNameSchema.infer

export const ResourceARNSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
)

export type ResourceARN = typeof ResourceARNSchema.infer

export const PrioritySchema = type('number.integer >= 1 & number.integer <= 9999')

export type Priority = typeof PrioritySchema.infer

export const FixedRateSchema = type('number >= 0 & number <= 1')

export type FixedRate = typeof FixedRateSchema.infer

export const ReservoirSizeSchema = type('number.integer >= 0')

export type ReservoirSize = typeof ReservoirSizeSchema.infer

export const ServiceNameSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
)

export type ServiceName = typeof ServiceNameSchema.infer

export const ServiceTypeSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
)

export type ServiceType = typeof ServiceTypeSchema.infer

export const HostSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
)

export type Host = typeof HostSchema.infer

export const HTTPMethodSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'),
)

export type HTTPMethod = typeof HTTPMethodSchema.infer

export const URLPathSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
)

export type URLPath = typeof URLPathSchema.infer

export const VersionSchema = type('number.integer >= 1')

export type Version = typeof VersionSchema.infer

export const AttributeValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))

export type AttributeValue = typeof AttributeValueSchema.infer

export const AttributeMapSchema = type({ '[string]': AttributeValueSchema })

export type AttributeMap = typeof AttributeMapSchema.infer

export const SamplingRuleSchema = type({
  'RuleName?': type(RuleNameSchema).and(
    type('unknown').describe(
      'The name of the sampling rule. Specify a rule by either name or ARN, but not both.',
    ),
  ),
  'RuleARN?': type(StringSchema).and(
    type('unknown').describe(
      'The ARN of the sampling rule. Specify a rule by either name or ARN, but not both.',
    ),
  ),
  ResourceARN: type(ResourceARNSchema).and(
    type('unknown').describe(
      'Matches the ARN of the Amazon Web Services resource on which the service runs.',
    ),
  ),
  Priority: type(PrioritySchema).and(
    type('unknown').describe('The priority of the sampling rule.'),
  ),
  FixedRate: type(FixedRateSchema).and(
    type('unknown').describe(
      'The percentage of matching requests to instrument, after the reservoir is exhausted.',
    ),
  ),
  ReservoirSize: type(ReservoirSizeSchema).and(
    type('unknown').describe(
      'A fixed number of matching requests to instrument per second, prior to applying the fixed rate. The reservoir is not used directly by services, but applies to all services using the rule collectively.',
    ),
  ),
  ServiceName: type(ServiceNameSchema).and(
    type('unknown').describe(
      'Matches the <code>name</code> that the service uses to identify itself in segments.',
    ),
  ),
  ServiceType: type(ServiceTypeSchema).and(
    type('unknown').describe(
      'Matches the <code>origin</code> that the service uses to identify its type in segments.',
    ),
  ),
  Host: type(HostSchema).and(type('unknown').describe('Matches the hostname from a request URL.')),
  HTTPMethod: type(HTTPMethodSchema).and(
    type('unknown').describe('Matches the HTTP method of a request.'),
  ),
  URLPath: type(URLPathSchema).and(
    type('unknown').describe('Matches the path from a request URL.'),
  ),
  Version: type(VersionSchema).and(
    type('unknown').describe('The version of the sampling rule format (<code>1</code>).'),
  ),
  'Attributes?': type(AttributeMapSchema).and(
    type('unknown').describe('Matches attributes derived from the request.'),
  ),
}).describe(
  "A sampling rule that services use to decide whether to instrument a request. Rule fields can match properties of the service, or properties of a request. The service can ignore rules that don't match its properties.",
)

export type SamplingRule = typeof SamplingRuleSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type Timestamp = typeof TimestampSchema.infer

export const SamplingRuleRecordSchema = type({
  'SamplingRule?': type(SamplingRuleSchema).and(type('unknown').describe('The sampling rule.')),
  'CreatedAt?': type(TimestampSchema).and(type('unknown').describe('When the rule was created.')),
  'ModifiedAt?': type(TimestampSchema).and(
    type('unknown').describe('When the rule was last modified.'),
  ),
}).describe(
  'A <a href="https://docs.aws.amazon.com/xray/latest/api/API_SamplingRule.html">SamplingRule</a> and its metadata.',
)

export type SamplingRuleRecord = typeof SamplingRuleRecordSchema.infer

export const CreateSamplingRuleResultSchema = type({
  'SamplingRuleRecord?': type(SamplingRuleRecordSchema).and(
    type('unknown').describe('The saved rule definition and metadata.'),
  ),
})

export type CreateSamplingRuleResult = typeof CreateSamplingRuleResultSchema.infer

export const RuleLimitExceededExceptionSchema = type('unknown')

export type RuleLimitExceededException = typeof RuleLimitExceededExceptionSchema.infer

export const DeleteGroupResultSchema = type({})

export type DeleteGroupResult = typeof DeleteGroupResultSchema.infer

export const DeleteResourcePolicyResultSchema = type({})

export type DeleteResourcePolicyResult = typeof DeleteResourcePolicyResultSchema.infer

export const InvalidPolicyRevisionIdExceptionSchema = type('unknown')

export type InvalidPolicyRevisionIdException = typeof InvalidPolicyRevisionIdExceptionSchema.infer

export const DeleteSamplingRuleResultSchema = type({
  'SamplingRuleRecord?': type(SamplingRuleRecordSchema).and(
    type('unknown').describe('The deleted rule definition and metadata.'),
  ),
})

export type DeleteSamplingRuleResult = typeof DeleteSamplingRuleResultSchema.infer

export const EncryptionStatusSchema = type("'UPDATING' | 'ACTIVE'")

export type EncryptionStatus = typeof EncryptionStatusSchema.infer

export const EncryptionTypeSchema = type("'NONE' | 'KMS'")

export type EncryptionType = typeof EncryptionTypeSchema.infer

export const EncryptionConfigSchema = type({
  'KeyId?': type(StringSchema).and(
    type('unknown').describe('The ID of the KMS key used for encryption, if applicable.'),
  ),
  'Status?': type(EncryptionStatusSchema).and(
    type('unknown').describe(
      'The encryption status. While the status is <code>UPDATING</code>, X-Ray may encrypt data with a combination of the new and old settings.',
    ),
  ),
  'Type?': type(EncryptionTypeSchema).and(
    type('unknown').describe(
      'The type of encryption. Set to <code>KMS</code> for encryption with KMS keys. Set to <code>NONE</code> for default encryption.',
    ),
  ),
}).describe('A configuration document that specifies encryption configuration settings.')

export type EncryptionConfig = typeof EncryptionConfigSchema.infer

export const GetEncryptionConfigResultSchema = type({
  'EncryptionConfig?': type(EncryptionConfigSchema).and(
    type('unknown').describe('The encryption configuration document.'),
  ),
})

export type GetEncryptionConfigResult = typeof GetEncryptionConfigResultSchema.infer

export const GetGroupResultSchema = type({
  'Group?': type(GroupSchema).and(
    type('unknown').describe(
      'The group that was requested. Contains the name of the group, the ARN of the group, the filter expression, and the insight configuration assigned to the group.',
    ),
  ),
})

export type GetGroupResult = typeof GetGroupResultSchema.infer

export const GroupSummarySchema = type({
  'GroupName?': type(StringSchema).and(
    type('unknown').describe('The unique case-sensitive name of the group.'),
  ),
  'GroupARN?': type(StringSchema).and(
    type('unknown').describe('The ARN of the group generated based on the GroupName.'),
  ),
  'FilterExpression?': type(StringSchema).and(
    type('unknown').describe('The filter expression defining the parameters to include traces.'),
  ),
  'InsightsConfiguration?': type(InsightsConfigurationSchema).and(
    type('unknown').describe(
      '<p>The structure containing configurations related to insights.</p> <ul> <li> <p>The InsightsEnabled boolean can be set to true to enable insights for the group or false to disable insights for the group.</p> </li> <li> <p>The NotificationsEnabled boolean can be set to true to enable insights notifications. Notifications can only be enabled on a group with InsightsEnabled set to true.</p> </li> </ul>',
    ),
  ),
}).describe('Details for a group without metadata.')

export type GroupSummary = typeof GroupSummarySchema.infer

export const GroupSummaryListSchema = type(GroupSummarySchema).array()

export type GroupSummaryList = typeof GroupSummaryListSchema.infer

export const GetGroupsResultSchema = type({
  'Groups?': type(GroupSummaryListSchema).and(
    type('unknown').describe('The collection of all active groups.'),
  ),
  'NextToken?': type(StringSchema).and(type('unknown').describe('Pagination token.')),
})

export type GetGroupsResult = typeof GetGroupsResultSchema.infer

export const InsightIdSchema = type('string').and(
  /[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-5][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}/,
)

export type InsightId = typeof InsightIdSchema.infer

export const GroupARNSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 400 || ctx.mustBe('at most 400 characters'))

export type GroupARN = typeof GroupARNSchema.infer

export const GroupNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))

export type GroupName = typeof GroupNameSchema.infer

export const ServiceNamesSchema = type(StringSchema).array()

export type ServiceNames = typeof ServiceNamesSchema.infer

export const ServiceIdSchema = type({
  'Name?': type(StringSchema).and(type('unknown').describe('<p/>')),
  'Names?': type(ServiceNamesSchema).and(type('unknown').describe('<p/>')),
  'AccountId?': type(StringSchema).and(type('unknown').describe('<p/>')),
  'Type?': type(StringSchema).and(type('unknown').describe('<p/>')),
}).describe('<p/>')

export type ServiceId = typeof ServiceIdSchema.infer

export const InsightCategorySchema = type("'FAULT'")

export type InsightCategory = typeof InsightCategorySchema.infer

export const InsightCategoryListSchema = type(InsightCategorySchema).array()

export type InsightCategoryList = typeof InsightCategoryListSchema.infer

export const InsightStateSchema = type("'ACTIVE' | 'CLOSED'")

export type InsightState = typeof InsightStateSchema.infer

export const InsightSummaryTextSchema = type('string')

export type InsightSummaryText = typeof InsightSummaryTextSchema.infer

export const NullableLongSchema = type('number.integer')

export type NullableLong = typeof NullableLongSchema.infer

export const RequestImpactStatisticsSchema = type({
  'FaultCount?': type(NullableLongSchema).and(
    type('unknown').describe('The number of requests that have resulted in a fault,'),
  ),
  'OkCount?': type(NullableLongSchema).and(
    type('unknown').describe('The number of successful requests.'),
  ),
  'TotalCount?': type(NullableLongSchema).and(
    type('unknown').describe('The total number of requests to the service.'),
  ),
}).describe('Statistics that describe how the incident has impacted a service.')

export type RequestImpactStatistics = typeof RequestImpactStatisticsSchema.infer

export const AnomalousServiceSchema = type({ 'ServiceId?': ServiceIdSchema }).describe(
  'The service within the service graph that has anomalously high fault rates. ',
)

export type AnomalousService = typeof AnomalousServiceSchema.infer

export const AnomalousServiceListSchema = type(AnomalousServiceSchema).array()

export type AnomalousServiceList = typeof AnomalousServiceListSchema.infer

export const InsightSchema = type({
  'InsightId?': type(InsightIdSchema).and(
    type('unknown').describe('The insights unique identifier. '),
  ),
  'GroupARN?': type(GroupARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the group that the insight belongs to.',
    ),
  ),
  'GroupName?': type(GroupNameSchema).and(
    type('unknown').describe('The name of the group that the insight belongs to.'),
  ),
  'RootCauseServiceId?': ServiceIdSchema,
  'Categories?': type(InsightCategoryListSchema).and(
    type('unknown').describe('The categories that label and describe the type of insight.'),
  ),
  'State?': type(InsightStateSchema).and(
    type('unknown').describe('The current state of the insight.'),
  ),
  'StartTime?': type(TimestampSchema).and(
    type('unknown').describe('The time, in Unix seconds, at which the insight began.'),
  ),
  'EndTime?': type(TimestampSchema).and(
    type('unknown').describe('The time, in Unix seconds, at which the insight ended.'),
  ),
  'Summary?': type(InsightSummaryTextSchema).and(
    type('unknown').describe('A brief description of the insight.'),
  ),
  'ClientRequestImpactStatistics?': type(RequestImpactStatisticsSchema).and(
    type('unknown').describe(
      'The impact statistics of the client side service. This includes the number of requests to the client service and whether the requests were faults or okay.',
    ),
  ),
  'RootCauseServiceRequestImpactStatistics?': type(RequestImpactStatisticsSchema).and(
    type('unknown').describe(
      'The impact statistics of the root cause service. This includes the number of requests to the client service and whether the requests were faults or okay.',
    ),
  ),
  'TopAnomalousServices?': type(AnomalousServiceListSchema).and(
    type('unknown').describe(
      'The service within the insight that is most impacted by the incident.',
    ),
  ),
}).describe(
  'When fault rates go outside of the expected range, X-Ray creates an insight. Insights tracks emergent issues within your applications.',
)

export type Insight = typeof InsightSchema.infer

export const GetInsightResultSchema = type({
  'Insight?': type(InsightSchema).and(
    type('unknown').describe('The summary information of an insight.'),
  ),
})

export type GetInsightResult = typeof GetInsightResultSchema.infer

export const EventSummaryTextSchema = type('string')

export type EventSummaryText = typeof EventSummaryTextSchema.infer

export const InsightEventSchema = type({
  'Summary?': type(EventSummaryTextSchema).and(
    type('unknown').describe('A brief description of the event.'),
  ),
  'EventTime?': type(TimestampSchema).and(
    type('unknown').describe('The time, in Unix seconds, at which the event was recorded.'),
  ),
  'ClientRequestImpactStatistics?': type(RequestImpactStatisticsSchema).and(
    type('unknown').describe(
      'The impact statistics of the client side service. This includes the number of requests to the client service and whether the requests were faults or okay.',
    ),
  ),
  'RootCauseServiceRequestImpactStatistics?': type(RequestImpactStatisticsSchema).and(
    type('unknown').describe(
      'The impact statistics of the root cause service. This includes the number of requests to the client service and whether the requests were faults or okay.',
    ),
  ),
  'TopAnomalousServices?': type(AnomalousServiceListSchema).and(
    type('unknown').describe('The service during the event that is most impacted by the incident.'),
  ),
}).describe(
  'X-Ray reevaluates insights periodically until they are resolved, and records each intermediate state in an event. You can review incident events in the Impact Timeline on the Inspect page in the X-Ray console.',
)

export type InsightEvent = typeof InsightEventSchema.infer

export const InsightEventListSchema = type(InsightEventSchema).array()

export type InsightEventList = typeof InsightEventListSchema.infer

export const TokenSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))

export type Token = typeof TokenSchema.infer

export const GetInsightEventsResultSchema = type({
  'InsightEvents?': type(InsightEventListSchema).and(
    type('unknown').describe(
      'A detailed description of the event. This includes the time of the event, client and root cause impact statistics, and the top anomalous service at the time of the event.',
    ),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe('Use this token to retrieve the next page of insight events.'),
  ),
})

export type GetInsightEventsResult = typeof GetInsightEventsResultSchema.infer

export const NullableIntegerSchema = type('number.integer')

export type NullableInteger = typeof NullableIntegerSchema.infer

export const InsightImpactGraphEdgeSchema = type({
  'ReferenceId?': type(NullableIntegerSchema).and(
    type('unknown').describe('Identifier of the edge. Unique within a service map.'),
  ),
}).describe('The connection between two service in an insight impact graph.')

export type InsightImpactGraphEdge = typeof InsightImpactGraphEdgeSchema.infer

export const InsightImpactGraphEdgeListSchema = type(InsightImpactGraphEdgeSchema).array()

export type InsightImpactGraphEdgeList = typeof InsightImpactGraphEdgeListSchema.infer

export const InsightImpactGraphServiceSchema = type({
  'ReferenceId?': type(NullableIntegerSchema).and(
    type('unknown').describe('Identifier for the service. Unique within the service map.'),
  ),
  'Type?': type(StringSchema).and(
    type('unknown').describe(
      "<p>Identifier for the service. Unique within the service map.</p> <ul> <li> <p>Amazon Web Services Resource - The type of an Amazon Web Services resource. For example, AWS::EC2::Instance for an application running on Amazon EC2 or AWS::DynamoDB::Table for an Amazon DynamoDB table that the application used. </p> </li> <li> <p>Amazon Web Services Service - The type of an Amazon Web Services service. For example, AWS::DynamoDB for downstream calls to Amazon DynamoDB that didn't target a specific table. </p> </li> <li> <p>Amazon Web Services Service - The type of an Amazon Web Services service. For example, AWS::DynamoDB for downstream calls to Amazon DynamoDB that didn't target a specific table. </p> </li> <li> <p>remote - A downstream service of indeterminate type.</p> </li> </ul>",
    ),
  ),
  'Name?': type(StringSchema).and(type('unknown').describe('The canonical name of the service.')),
  'Names?': type(ServiceNamesSchema).and(
    type('unknown').describe('A list of names for the service, including the canonical name.'),
  ),
  'AccountId?': type(StringSchema).and(
    type('unknown').describe(
      'Identifier of the Amazon Web Services account in which the service runs.',
    ),
  ),
  'Edges?': type(InsightImpactGraphEdgeListSchema).and(
    type('unknown').describe('Connections to downstream services.'),
  ),
}).describe(
  'Information about an application that processed requests, users that made requests, or downstream services, resources, and applications that an application used. ',
)

export type InsightImpactGraphService = typeof InsightImpactGraphServiceSchema.infer

export const InsightImpactGraphServiceListSchema = type(InsightImpactGraphServiceSchema).array()

export type InsightImpactGraphServiceList = typeof InsightImpactGraphServiceListSchema.infer

export const GetInsightImpactGraphResultSchema = type({
  'InsightId?': type(InsightIdSchema).and(
    type('unknown').describe("The insight's unique identifier."),
  ),
  'StartTime?': type(TimestampSchema).and(type('unknown').describe('The provided start time.')),
  'EndTime?': type(TimestampSchema).and(type('unknown').describe('The provided end time. ')),
  'ServiceGraphStartTime?': type(TimestampSchema).and(
    type('unknown').describe('The time, in Unix seconds, at which the service graph started.'),
  ),
  'ServiceGraphEndTime?': type(TimestampSchema).and(
    type('unknown').describe('The time, in Unix seconds, at which the service graph ended.'),
  ),
  'Services?': type(InsightImpactGraphServiceListSchema).and(
    type('unknown').describe(
      'The Amazon Web Services instrumented services related to the insight.',
    ),
  ),
  'NextToken?': type(TokenSchema).and(type('unknown').describe('Pagination token.')),
})

export type GetInsightImpactGraphResult = typeof GetInsightImpactGraphResultSchema.infer

export const InsightSummarySchema = type({
  'InsightId?': type(InsightIdSchema).and(
    type('unknown').describe('The insights unique identifier. '),
  ),
  'GroupARN?': type(GroupARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the group that the insight belongs to.',
    ),
  ),
  'GroupName?': type(GroupNameSchema).and(
    type('unknown').describe('The name of the group that the insight belongs to.'),
  ),
  'RootCauseServiceId?': ServiceIdSchema,
  'Categories?': type(InsightCategoryListSchema).and(
    type('unknown').describe(
      ' Categories The categories that label and describe the type of insight.',
    ),
  ),
  'State?': type(InsightStateSchema).and(
    type('unknown').describe('The current state of the insight.'),
  ),
  'StartTime?': type(TimestampSchema).and(
    type('unknown').describe('The time, in Unix seconds, at which the insight began.'),
  ),
  'EndTime?': type(TimestampSchema).and(
    type('unknown').describe('The time, in Unix seconds, at which the insight ended.'),
  ),
  'Summary?': type(InsightSummaryTextSchema).and(
    type('unknown').describe('A brief description of the insight.'),
  ),
  'ClientRequestImpactStatistics?': type(RequestImpactStatisticsSchema).and(
    type('unknown').describe(
      'The impact statistics of the client side service. This includes the number of requests to the client service and whether the requests were faults or okay. ',
    ),
  ),
  'RootCauseServiceRequestImpactStatistics?': type(RequestImpactStatisticsSchema).and(
    type('unknown').describe(
      'The impact statistics of the root cause service. This includes the number of requests to the client service and whether the requests were faults or okay. ',
    ),
  ),
  'TopAnomalousServices?': type(AnomalousServiceListSchema).and(
    type('unknown').describe(
      'The service within the insight that is most impacted by the incident.',
    ),
  ),
  'LastUpdateTime?': type(TimestampSchema).and(
    type('unknown').describe('The time, in Unix seconds, that the insight was last updated.'),
  ),
}).describe('Information that describes an insight.')

export type InsightSummary = typeof InsightSummarySchema.infer

export const InsightSummaryListSchema = type(InsightSummarySchema).array()

export type InsightSummaryList = typeof InsightSummaryListSchema.infer

export const GetInsightSummariesResultSchema = type({
  'InsightSummaries?': type(InsightSummaryListSchema).and(
    type('unknown').describe(
      'The summary of each insight within the group matching the provided filters. The summary contains the InsightID, start and end time, the root cause service, the root cause and client impact statistics, the top anomalous services, and the status of the insight.',
    ),
  ),
  'NextToken?': type(TokenSchema).and(type('unknown').describe('Pagination token.')),
})

export type GetInsightSummariesResult = typeof GetInsightSummariesResultSchema.infer

export const SamplingRuleRecordListSchema = type(SamplingRuleRecordSchema).array()

export type SamplingRuleRecordList = typeof SamplingRuleRecordListSchema.infer

export const GetSamplingRulesResultSchema = type({
  'SamplingRuleRecords?': type(SamplingRuleRecordListSchema).and(
    type('unknown').describe('Rule definitions and metadata.'),
  ),
  'NextToken?': type(StringSchema).and(type('unknown').describe('Pagination token.')),
})

export type GetSamplingRulesResult = typeof GetSamplingRulesResultSchema.infer

export const IntegerSchema = type('number.integer')

export type Integer = typeof IntegerSchema.infer

export const SamplingStatisticSummarySchema = type({
  'RuleName?': type(StringSchema).and(type('unknown').describe('The name of the sampling rule.')),
  'Timestamp?': type(TimestampSchema).and(
    type('unknown').describe('The start time of the reporting window.'),
  ),
  'RequestCount?': type(IntegerSchema).and(
    type('unknown').describe('The number of requests that matched the rule.'),
  ),
  'BorrowCount?': type(IntegerSchema).and(
    type('unknown').describe('The number of requests recorded with borrowed reservoir quota.'),
  ),
  'SampledCount?': type(IntegerSchema).and(
    type('unknown').describe('The number of requests recorded.'),
  ),
}).describe(
  'Aggregated request sampling data for a sampling rule across all services for a 10-second window.',
)

export type SamplingStatisticSummary = typeof SamplingStatisticSummarySchema.infer

export const SamplingStatisticSummaryListSchema = type(SamplingStatisticSummarySchema).array()

export type SamplingStatisticSummaryList = typeof SamplingStatisticSummaryListSchema.infer

export const GetSamplingStatisticSummariesResultSchema = type({
  'SamplingStatisticSummaries?': type(SamplingStatisticSummaryListSchema).and(
    type('unknown').describe(
      'Information about the number of requests instrumented for each sampling rule.',
    ),
  ),
  'NextToken?': type(StringSchema).and(type('unknown').describe('Pagination token.')),
})

export type GetSamplingStatisticSummariesResult =
  typeof GetSamplingStatisticSummariesResultSchema.infer

export const DoubleSchema = type('number')

export type Double = typeof DoubleSchema.infer

export const SamplingTargetDocumentSchema = type({
  'RuleName?': type(StringSchema).and(type('unknown').describe('The name of the sampling rule.')),
  'FixedRate?': type(DoubleSchema).and(
    type('unknown').describe(
      'The percentage of matching requests to instrument, after the reservoir is exhausted.',
    ),
  ),
  'ReservoirQuota?': type(NullableIntegerSchema).and(
    type('unknown').describe(
      'The number of requests per second that X-Ray allocated for this service.',
    ),
  ),
  'ReservoirQuotaTTL?': type(TimestampSchema).and(
    type('unknown').describe('When the reservoir quota expires.'),
  ),
  'Interval?': type(NullableIntegerSchema).and(
    type('unknown').describe(
      'The number of seconds for the service to wait before getting sampling targets again.',
    ),
  ),
}).describe(
  'Temporary changes to a sampling rule configuration. To meet the global sampling target for a rule, X-Ray calculates a new reservoir for each service based on the recent sampling results of all services that called <a href="https://docs.aws.amazon.com/xray/latest/api/API_GetSamplingTargets.html">GetSamplingTargets</a>.',
)

export type SamplingTargetDocument = typeof SamplingTargetDocumentSchema.infer

export const SamplingTargetDocumentListSchema = type(SamplingTargetDocumentSchema).array()

export type SamplingTargetDocumentList = typeof SamplingTargetDocumentListSchema.infer

export const UnprocessedStatisticsSchema = type({
  'RuleName?': type(StringSchema).and(type('unknown').describe('The name of the sampling rule.')),
  'ErrorCode?': type(StringSchema).and(type('unknown').describe('The error code.')),
  'Message?': type(StringSchema).and(type('unknown').describe('The error message.')),
}).describe(
  'Sampling statistics from a call to <a href="https://docs.aws.amazon.com/xray/latest/api/API_GetSamplingTargets.html">GetSamplingTargets</a> that X-Ray could not process.',
)

export type UnprocessedStatistics = typeof UnprocessedStatisticsSchema.infer

export const UnprocessedStatisticsListSchema = type(UnprocessedStatisticsSchema).array()

export type UnprocessedStatisticsList = typeof UnprocessedStatisticsListSchema.infer

export const GetSamplingTargetsResultSchema = type({
  'SamplingTargetDocuments?': type(SamplingTargetDocumentListSchema).and(
    type('unknown').describe('Updated rules that the service should use to sample requests.'),
  ),
  'LastRuleModification?': type(TimestampSchema).and(
    type('unknown').describe(
      'The last time a user changed the sampling rule configuration. If the sampling rule configuration changed since the service last retrieved it, the service should call <a href="https://docs.aws.amazon.com/xray/latest/api/API_GetSamplingRules.html">GetSamplingRules</a> to get the latest version.',
    ),
  ),
  'UnprocessedStatistics?': type(UnprocessedStatisticsListSchema).and(
    type('unknown').describe(
      'Information about <a href="https://docs.aws.amazon.com/xray/latest/api/API_SamplingStatisticsDocument.html">SamplingStatisticsDocument</a> that X-Ray could not process.',
    ),
  ),
})

export type GetSamplingTargetsResult = typeof GetSamplingTargetsResultSchema.infer

export const ClientIDSchema = type('string').narrow(
  (data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters'),
)

export type ClientID = typeof ClientIDSchema.infer

export const RequestCountSchema = type('number.integer >= 0')

export type RequestCount = typeof RequestCountSchema.infer

export const SampledCountSchema = type('number.integer >= 0')

export type SampledCount = typeof SampledCountSchema.infer

export const BorrowCountSchema = type('number.integer >= 0')

export type BorrowCount = typeof BorrowCountSchema.infer

export const SamplingStatisticsDocumentSchema = type({
  RuleName: type(RuleNameSchema).and(type('unknown').describe('The name of the sampling rule.')),
  ClientID: type(ClientIDSchema).and(
    type('unknown').describe('A unique identifier for the service in hexadecimal.'),
  ),
  Timestamp: type(TimestampSchema).and(type('unknown').describe('The current time.')),
  RequestCount: type(RequestCountSchema).and(
    type('unknown').describe('The number of requests that matched the rule.'),
  ),
  SampledCount: type(SampledCountSchema).and(
    type('unknown').describe('The number of requests recorded.'),
  ),
  'BorrowCount?': type(BorrowCountSchema).and(
    type('unknown').describe('The number of requests recorded with borrowed reservoir quota.'),
  ),
}).describe(
  'Request sampling results for a single rule from a service. Results are for the last 10 seconds unless the service has been assigned a longer reporting interval after a previous call to <a href="https://docs.aws.amazon.com/xray/latest/api/API_GetSamplingTargets.html">GetSamplingTargets</a>.',
)

export type SamplingStatisticsDocument = typeof SamplingStatisticsDocumentSchema.infer

export const ErrorStatisticsSchema = type({
  'ThrottleCount?': type(NullableLongSchema).and(
    type('unknown').describe(
      'The number of requests that failed with a 419 throttling status code.',
    ),
  ),
  'OtherCount?': type(NullableLongSchema).and(
    type('unknown').describe(
      'The number of requests that failed with untracked 4xx Client Error status codes.',
    ),
  ),
  'TotalCount?': type(NullableLongSchema).and(
    type('unknown').describe(
      'The total number of requests that failed with a 4xx Client Error status code.',
    ),
  ),
}).describe('Information about requests that failed with a 4xx Client Error status code.')

export type ErrorStatistics = typeof ErrorStatisticsSchema.infer

export const FaultStatisticsSchema = type({
  'OtherCount?': type(NullableLongSchema).and(
    type('unknown').describe(
      'The number of requests that failed with untracked 5xx Server Error status codes.',
    ),
  ),
  'TotalCount?': type(NullableLongSchema).and(
    type('unknown').describe(
      'The total number of requests that failed with a 5xx Server Error status code.',
    ),
  ),
}).describe('Information about requests that failed with a 5xx Server Error status code.')

export type FaultStatistics = typeof FaultStatisticsSchema.infer

export const EdgeStatisticsSchema = type({
  'OkCount?': type(NullableLongSchema).and(
    type('unknown').describe(
      'The number of requests that completed with a 2xx Success status code.',
    ),
  ),
  'ErrorStatistics?': type(ErrorStatisticsSchema).and(
    type('unknown').describe(
      'Information about requests that failed with a 4xx Client Error status code.',
    ),
  ),
  'FaultStatistics?': type(FaultStatisticsSchema).and(
    type('unknown').describe(
      'Information about requests that failed with a 5xx Server Error status code.',
    ),
  ),
  'TotalCount?': type(NullableLongSchema).and(
    type('unknown').describe('The total number of completed requests.'),
  ),
  'TotalResponseTime?': type(NullableDoubleSchema).and(
    type('unknown').describe('The aggregate response time of completed requests.'),
  ),
}).describe('Response statistics for an edge.')

export type EdgeStatistics = typeof EdgeStatisticsSchema.infer

export const HistogramEntrySchema = type({
  'Value?': type(DoubleSchema).and(type('unknown').describe('The value of the entry.')),
  'Count?': type(IntegerSchema).and(type('unknown').describe('The prevalence of the entry.')),
}).describe(
  'An entry in a histogram for a statistic. A histogram maps the range of observed values on the X axis, and the prevalence of each value on the Y axis.',
)

export type HistogramEntry = typeof HistogramEntrySchema.infer

export const HistogramSchema = type(HistogramEntrySchema).array()

export type Histogram = typeof HistogramSchema.infer

export const AliasNamesSchema = type(StringSchema).array()

export type AliasNames = typeof AliasNamesSchema.infer

export const AliasSchema = type({
  'Name?': type(StringSchema).and(type('unknown').describe('The canonical name of the alias.')),
  'Names?': type(AliasNamesSchema).and(
    type('unknown').describe('A list of names for the alias, including the canonical name.'),
  ),
  'Type?': type(StringSchema).and(type('unknown').describe('The type of the alias.')),
}).describe('An alias for an edge.')

export type Alias = typeof AliasSchema.infer

export const AliasListSchema = type(AliasSchema).array()

export type AliasList = typeof AliasListSchema.infer

export const EdgeSchema = type({
  'ReferenceId?': type(NullableIntegerSchema).and(
    type('unknown').describe('Identifier of the edge. Unique within a service map.'),
  ),
  'StartTime?': type(TimestampSchema).and(
    type('unknown').describe('The start time of the first segment on the edge.'),
  ),
  'EndTime?': type(TimestampSchema).and(
    type('unknown').describe('The end time of the last segment on the edge.'),
  ),
  'SummaryStatistics?': type(EdgeStatisticsSchema).and(
    type('unknown').describe('Response statistics for segments on the edge.'),
  ),
  'ResponseTimeHistogram?': type(HistogramSchema).and(
    type('unknown').describe(
      'A histogram that maps the spread of client response times on an edge. Only populated for synchronous edges.',
    ),
  ),
  'Aliases?': type(AliasListSchema).and(type('unknown').describe('Aliases for the edge.')),
  'EdgeType?': type(StringSchema).and(
    type('unknown').describe(
      'Describes an asynchronous connection, with a value of <code>link</code>.',
    ),
  ),
  'ReceivedEventAgeHistogram?': type(HistogramSchema).and(
    type('unknown').describe(
      'A histogram that maps the spread of event age when received by consumers. Age is calculated each time an event is received. Only populated when <i>EdgeType</i> is <code>link</code>.',
    ),
  ),
}).describe(
  'Information about a connection between two services. An edge can be a synchronous connection, such as typical call between client and service, or an asynchronous link, such as a Lambda function which retrieves an event from an SNS queue.',
)

export type Edge = typeof EdgeSchema.infer

export const EdgeListSchema = type(EdgeSchema).array()

export type EdgeList = typeof EdgeListSchema.infer

export const ServiceStatisticsSchema = type({
  'OkCount?': type(NullableLongSchema).and(
    type('unknown').describe(
      'The number of requests that completed with a 2xx Success status code.',
    ),
  ),
  'ErrorStatistics?': type(ErrorStatisticsSchema).and(
    type('unknown').describe(
      'Information about requests that failed with a 4xx Client Error status code.',
    ),
  ),
  'FaultStatistics?': type(FaultStatisticsSchema).and(
    type('unknown').describe(
      'Information about requests that failed with a 5xx Server Error status code.',
    ),
  ),
  'TotalCount?': type(NullableLongSchema).and(
    type('unknown').describe('The total number of completed requests.'),
  ),
  'TotalResponseTime?': type(NullableDoubleSchema).and(
    type('unknown').describe('The aggregate response time of completed requests.'),
  ),
}).describe('Response statistics for a service.')

export type ServiceStatistics = typeof ServiceStatisticsSchema.infer

export const ServiceSchema = type({
  'ReferenceId?': type(NullableIntegerSchema).and(
    type('unknown').describe('Identifier for the service. Unique within the service map.'),
  ),
  'Name?': type(StringSchema).and(type('unknown').describe('The canonical name of the service.')),
  'Names?': type(ServiceNamesSchema).and(
    type('unknown').describe('A list of names for the service, including the canonical name.'),
  ),
  'Root?': type(NullableBooleanSchema).and(
    type('unknown').describe(
      'Indicates that the service was the first service to process a request.',
    ),
  ),
  'AccountId?': type(StringSchema).and(
    type('unknown').describe(
      'Identifier of the Amazon Web Services account in which the service runs.',
    ),
  ),
  'Type?': type(StringSchema).and(
    type('unknown').describe(
      "<p>The type of service.</p> <ul> <li> <p>Amazon Web Services Resource - The type of an Amazon Web Services resource. For example, <code>AWS::EC2::Instance</code> for an application running on Amazon EC2 or <code>AWS::DynamoDB::Table</code> for an Amazon DynamoDB table that the application used.</p> </li> <li> <p>Amazon Web Services Service - The type of an Amazon Web Services service. For example, <code>AWS::DynamoDB</code> for downstream calls to Amazon DynamoDB that didn't target a specific table.</p> </li> <li> <p> <code>client</code> - Represents the clients that sent requests to a root service.</p> </li> <li> <p> <code>remote</code> - A downstream service of indeterminate type.</p> </li> </ul>",
    ),
  ),
  'State?': type(StringSchema).and(type('unknown').describe("The service's state.")),
  'StartTime?': type(TimestampSchema).and(
    type('unknown').describe('The start time of the first segment that the service generated.'),
  ),
  'EndTime?': type(TimestampSchema).and(
    type('unknown').describe('The end time of the last segment that the service generated.'),
  ),
  'Edges?': type(EdgeListSchema).and(
    type('unknown').describe('Connections to downstream services.'),
  ),
  'SummaryStatistics?': type(ServiceStatisticsSchema).and(
    type('unknown').describe('Aggregated statistics for the service.'),
  ),
  'DurationHistogram?': type(HistogramSchema).and(
    type('unknown').describe('A histogram that maps the spread of service durations.'),
  ),
  'ResponseTimeHistogram?': type(HistogramSchema).and(
    type('unknown').describe('A histogram that maps the spread of service response times.'),
  ),
}).describe(
  'Information about an application that processed requests, users that made requests, or downstream services, resources, and applications that an application used.',
)

export type Service = typeof ServiceSchema.infer

export const ServiceListSchema = type(ServiceSchema).array()

export type ServiceList = typeof ServiceListSchema.infer

export const BooleanSchema = type('boolean')

export type Boolean = typeof BooleanSchema.infer

export const GetServiceGraphResultSchema = type({
  'StartTime?': type(TimestampSchema).and(
    type('unknown').describe('The start of the time frame for which the graph was generated.'),
  ),
  'EndTime?': type(TimestampSchema).and(
    type('unknown').describe('The end of the time frame for which the graph was generated.'),
  ),
  'Services?': type(ServiceListSchema).and(
    type('unknown').describe(
      'The services that have processed a traced request during the specified time frame.',
    ),
  ),
  'ContainsOldGroupVersions?': type(BooleanSchema).and(
    type('unknown').describe(
      "A flag indicating whether the group's filter expression has been consistent, or if the returned service graph may show traces from an older version of the group's filter expression.",
    ),
  ),
  'NextToken?': type(StringSchema).and(type('unknown').describe('Pagination token.')),
})

export type GetServiceGraphResult = typeof GetServiceGraphResultSchema.infer

export const ForecastStatisticsSchema = type({
  'FaultCountHigh?': type(NullableLongSchema).and(
    type('unknown').describe('The upper limit of fault counts for a service.'),
  ),
  'FaultCountLow?': type(NullableLongSchema).and(
    type('unknown').describe('The lower limit of fault counts for a service.'),
  ),
}).describe(
  'The predicted high and low fault count. This is used to determine if a service has become anomalous and if an insight should be created.',
)

export type ForecastStatistics = typeof ForecastStatisticsSchema.infer

export const TimeSeriesServiceStatisticsSchema = type({
  'Timestamp?': type(TimestampSchema).and(
    type('unknown').describe('Timestamp of the window for which statistics are aggregated.'),
  ),
  'EdgeSummaryStatistics?': EdgeStatisticsSchema,
  'ServiceSummaryStatistics?': ServiceStatisticsSchema,
  'ServiceForecastStatistics?': type(ForecastStatisticsSchema).and(
    type('unknown').describe('The forecasted high and low fault count values.'),
  ),
  'ResponseTimeHistogram?': type(HistogramSchema).and(
    type('unknown').describe('The response time histogram for the selected entities.'),
  ),
}).describe('A list of TimeSeriesStatistic structures.')

export type TimeSeriesServiceStatistics = typeof TimeSeriesServiceStatisticsSchema.infer

export const TimeSeriesServiceStatisticsListSchema = type(TimeSeriesServiceStatisticsSchema).array()

export type TimeSeriesServiceStatisticsList = typeof TimeSeriesServiceStatisticsListSchema.infer

export const GetTimeSeriesServiceStatisticsResultSchema = type({
  'TimeSeriesServiceStatistics?': type(TimeSeriesServiceStatisticsListSchema).and(
    type('unknown').describe('The collection of statistics.'),
  ),
  'ContainsOldGroupVersions?': type(BooleanSchema).and(
    type('unknown').describe(
      "A flag indicating whether or not a group's filter expression has been consistent, or if a returned aggregation might show statistics from an older version of the group's filter expression.",
    ),
  ),
  'NextToken?': type(StringSchema).and(type('unknown').describe('Pagination token.')),
})

export type GetTimeSeriesServiceStatisticsResult =
  typeof GetTimeSeriesServiceStatisticsResultSchema.infer

export const GetTraceGraphResultSchema = type({
  'Services?': type(ServiceListSchema).and(
    type('unknown').describe('The services that have processed one of the specified requests.'),
  ),
  'NextToken?': type(StringSchema).and(type('unknown').describe('Pagination token.')),
})

export type GetTraceGraphResult = typeof GetTraceGraphResultSchema.infer

export const HttpSchema = type({
  'HttpURL?': type(StringSchema).and(type('unknown').describe('The request URL.')),
  'HttpStatus?': type(NullableIntegerSchema).and(type('unknown').describe('The response status.')),
  'HttpMethod?': type(StringSchema).and(type('unknown').describe('The request method.')),
  'UserAgent?': type(StringSchema).and(
    type('unknown').describe("The request's user agent string."),
  ),
  'ClientIp?': type(StringSchema).and(type('unknown').describe('The IP address of the requestor.')),
}).describe('Information about an HTTP request.')

export type Http = typeof HttpSchema.infer

export const AnnotationValueSchema = type({
  'NumberValue?': type(NullableDoubleSchema).and(
    type('unknown').describe('Value for a Number annotation.'),
  ),
  'BooleanValue?': type(NullableBooleanSchema).and(
    type('unknown').describe('Value for a Boolean annotation.'),
  ),
  'StringValue?': type(StringSchema).and(
    type('unknown').describe('Value for a String annotation.'),
  ),
}).describe(
  'Value of a segment annotation. Has one of three value types: Number, Boolean, or String.',
)

export type AnnotationValue = typeof AnnotationValueSchema.infer

export const ServiceIdsSchema = type(ServiceIdSchema).array()

export type ServiceIds = typeof ServiceIdsSchema.infer

export const ValueWithServiceIdsSchema = type({
  'AnnotationValue?': type(AnnotationValueSchema).and(
    type('unknown').describe('Values of the annotation.'),
  ),
  'ServiceIds?': type(ServiceIdsSchema).and(
    type('unknown').describe('Services to which the annotation applies.'),
  ),
}).describe('Information about a segment annotation.')

export type ValueWithServiceIds = typeof ValueWithServiceIdsSchema.infer

export const ValuesWithServiceIdsSchema = type(ValueWithServiceIdsSchema).array()

export type ValuesWithServiceIds = typeof ValuesWithServiceIdsSchema.infer

export const AnnotationsSchema = type({ '[string]': ValuesWithServiceIdsSchema })

export type Annotations = typeof AnnotationsSchema.infer

export const TraceUserSchema = type({
  'UserName?': type(StringSchema).and(type('unknown').describe("The user's name.")),
  'ServiceIds?': type(ServiceIdsSchema).and(
    type('unknown').describe("Services that the user's request hit."),
  ),
}).describe('Information about a user recorded in segment documents.')

export type TraceUser = typeof TraceUserSchema.infer

export const TraceUsersSchema = type(TraceUserSchema).array()

export type TraceUsers = typeof TraceUsersSchema.infer

export const ResourceARNDetailSchema = type({
  'ARN?': type(StringSchema).and(type('unknown').describe('The ARN of a corresponding resource.')),
}).describe('A list of resources ARNs corresponding to the segments in a trace.')

export type ResourceARNDetail = typeof ResourceARNDetailSchema.infer

export const TraceResourceARNsSchema = type(ResourceARNDetailSchema).array()

export type TraceResourceARNs = typeof TraceResourceARNsSchema.infer

export const InstanceIdDetailSchema = type({
  'Id?': type(StringSchema).and(
    type('unknown').describe('The ID of a corresponding EC2 instance.'),
  ),
}).describe('A list of EC2 instance IDs corresponding to the segments in a trace. ')

export type InstanceIdDetail = typeof InstanceIdDetailSchema.infer

export const TraceInstanceIdsSchema = type(InstanceIdDetailSchema).array()

export type TraceInstanceIds = typeof TraceInstanceIdsSchema.infer

export const AvailabilityZoneDetailSchema = type({
  'Name?': type(StringSchema).and(
    type('unknown').describe('The name of a corresponding Availability Zone.'),
  ),
}).describe('A list of Availability Zones corresponding to the segments in a trace.')

export type AvailabilityZoneDetail = typeof AvailabilityZoneDetailSchema.infer

export const TraceAvailabilityZonesSchema = type(AvailabilityZoneDetailSchema).array()

export type TraceAvailabilityZones = typeof TraceAvailabilityZonesSchema.infer

export const RootCauseExceptionSchema = type({
  'Name?': type(StringSchema).and(type('unknown').describe('The name of the exception.')),
  'Message?': type(StringSchema).and(type('unknown').describe('The message of the exception.')),
}).describe('The exception associated with a root cause.')

export type RootCauseException = typeof RootCauseExceptionSchema.infer

export const RootCauseExceptionsSchema = type(RootCauseExceptionSchema).array()

export type RootCauseExceptions = typeof RootCauseExceptionsSchema.infer

export const FaultRootCauseEntitySchema = type({
  'Name?': type(StringSchema).and(type('unknown').describe('The name of the entity.')),
  'Exceptions?': type(RootCauseExceptionsSchema).and(
    type('unknown').describe('The types and messages of the exceptions.'),
  ),
  'Remote?': type(NullableBooleanSchema).and(
    type('unknown').describe('A flag that denotes a remote subsegment.'),
  ),
}).describe(
  'A collection of segments and corresponding subsegments associated to a trace summary fault error.',
)

export type FaultRootCauseEntity = typeof FaultRootCauseEntitySchema.infer

export const FaultRootCauseEntityPathSchema = type(FaultRootCauseEntitySchema).array()

export type FaultRootCauseEntityPath = typeof FaultRootCauseEntityPathSchema.infer

export const FaultRootCauseServiceSchema = type({
  'Name?': type(StringSchema).and(type('unknown').describe('The service name.')),
  'Names?': type(ServiceNamesSchema).and(
    type('unknown').describe('A collection of associated service names.'),
  ),
  'Type?': type(StringSchema).and(type('unknown').describe('The type associated to the service.')),
  'AccountId?': type(StringSchema).and(
    type('unknown').describe('The account ID associated to the service.'),
  ),
  'EntityPath?': type(FaultRootCauseEntityPathSchema).and(
    type('unknown').describe('The path of root cause entities found on the service. '),
  ),
  'Inferred?': type(NullableBooleanSchema).and(
    type('unknown').describe(
      'A Boolean value indicating if the service is inferred from the trace.',
    ),
  ),
}).describe('A collection of fields identifying the services in a trace summary fault.')

export type FaultRootCauseService = typeof FaultRootCauseServiceSchema.infer

export const FaultRootCauseServicesSchema = type(FaultRootCauseServiceSchema).array()

export type FaultRootCauseServices = typeof FaultRootCauseServicesSchema.infer

export const FaultRootCauseSchema = type({
  'Services?': type(FaultRootCauseServicesSchema).and(
    type('unknown').describe(
      'A list of corresponding services. A service identifies a segment and it contains a name, account ID, type, and inferred flag.',
    ),
  ),
  'ClientImpacting?': type(NullableBooleanSchema).and(
    type('unknown').describe('A flag that denotes that the root cause impacts the trace client.'),
  ),
}).describe('The root cause information for a trace summary fault.')

export type FaultRootCause = typeof FaultRootCauseSchema.infer

export const FaultRootCausesSchema = type(FaultRootCauseSchema).array()

export type FaultRootCauses = typeof FaultRootCausesSchema.infer

export const ErrorRootCauseEntitySchema = type({
  'Name?': type(StringSchema).and(type('unknown').describe('The name of the entity.')),
  'Exceptions?': type(RootCauseExceptionsSchema).and(
    type('unknown').describe('The types and messages of the exceptions.'),
  ),
  'Remote?': type(NullableBooleanSchema).and(
    type('unknown').describe('A flag that denotes a remote subsegment.'),
  ),
}).describe(
  'A collection of segments and corresponding subsegments associated to a trace summary error.',
)

export type ErrorRootCauseEntity = typeof ErrorRootCauseEntitySchema.infer

export const ErrorRootCauseEntityPathSchema = type(ErrorRootCauseEntitySchema).array()

export type ErrorRootCauseEntityPath = typeof ErrorRootCauseEntityPathSchema.infer

export const ErrorRootCauseServiceSchema = type({
  'Name?': type(StringSchema).and(type('unknown').describe('The service name.')),
  'Names?': type(ServiceNamesSchema).and(
    type('unknown').describe('A collection of associated service names.'),
  ),
  'Type?': type(StringSchema).and(type('unknown').describe('The type associated to the service.')),
  'AccountId?': type(StringSchema).and(
    type('unknown').describe('The account ID associated to the service.'),
  ),
  'EntityPath?': type(ErrorRootCauseEntityPathSchema).and(
    type('unknown').describe('The path of root cause entities found on the service. '),
  ),
  'Inferred?': type(NullableBooleanSchema).and(
    type('unknown').describe(
      'A Boolean value indicating if the service is inferred from the trace.',
    ),
  ),
}).describe('A collection of fields identifying the services in a trace summary error.')

export type ErrorRootCauseService = typeof ErrorRootCauseServiceSchema.infer

export const ErrorRootCauseServicesSchema = type(ErrorRootCauseServiceSchema).array()

export type ErrorRootCauseServices = typeof ErrorRootCauseServicesSchema.infer

export const ErrorRootCauseSchema = type({
  'Services?': type(ErrorRootCauseServicesSchema).and(
    type('unknown').describe(
      'A list of services corresponding to an error. A service identifies a segment and it contains a name, account ID, type, and inferred flag.',
    ),
  ),
  'ClientImpacting?': type(NullableBooleanSchema).and(
    type('unknown').describe('A flag that denotes that the root cause impacts the trace client.'),
  ),
}).describe('The root cause of a trace summary error.')

export type ErrorRootCause = typeof ErrorRootCauseSchema.infer

export const ErrorRootCausesSchema = type(ErrorRootCauseSchema).array()

export type ErrorRootCauses = typeof ErrorRootCausesSchema.infer

export const ResponseTimeRootCauseEntitySchema = type({
  'Name?': type(StringSchema).and(type('unknown').describe('The name of the entity.')),
  'Coverage?': type(NullableDoubleSchema).and(
    type('unknown').describe('The type and messages of the exceptions.'),
  ),
  'Remote?': type(NullableBooleanSchema).and(
    type('unknown').describe('A flag that denotes a remote subsegment.'),
  ),
}).describe(
  'A collection of segments and corresponding subsegments associated to a response time warning.',
)

export type ResponseTimeRootCauseEntity = typeof ResponseTimeRootCauseEntitySchema.infer

export const ResponseTimeRootCauseEntityPathSchema = type(ResponseTimeRootCauseEntitySchema).array()

export type ResponseTimeRootCauseEntityPath = typeof ResponseTimeRootCauseEntityPathSchema.infer

export const ResponseTimeRootCauseServiceSchema = type({
  'Name?': type(StringSchema).and(type('unknown').describe('The service name.')),
  'Names?': type(ServiceNamesSchema).and(
    type('unknown').describe('A collection of associated service names.'),
  ),
  'Type?': type(StringSchema).and(type('unknown').describe('The type associated to the service.')),
  'AccountId?': type(StringSchema).and(
    type('unknown').describe('The account ID associated to the service.'),
  ),
  'EntityPath?': type(ResponseTimeRootCauseEntityPathSchema).and(
    type('unknown').describe('The path of root cause entities found on the service. '),
  ),
  'Inferred?': type(NullableBooleanSchema).and(
    type('unknown').describe(
      'A Boolean value indicating if the service is inferred from the trace.',
    ),
  ),
}).describe('A collection of fields identifying the service in a response time warning.')

export type ResponseTimeRootCauseService = typeof ResponseTimeRootCauseServiceSchema.infer

export const ResponseTimeRootCauseServicesSchema = type(ResponseTimeRootCauseServiceSchema).array()

export type ResponseTimeRootCauseServices = typeof ResponseTimeRootCauseServicesSchema.infer

export const ResponseTimeRootCauseSchema = type({
  'Services?': type(ResponseTimeRootCauseServicesSchema).and(
    type('unknown').describe(
      'A list of corresponding services. A service identifies a segment and contains a name, account ID, type, and inferred flag.',
    ),
  ),
  'ClientImpacting?': type(NullableBooleanSchema).and(
    type('unknown').describe('A flag that denotes that the root cause impacts the trace client.'),
  ),
}).describe('The root cause information for a response time warning.')

export type ResponseTimeRootCause = typeof ResponseTimeRootCauseSchema.infer

export const ResponseTimeRootCausesSchema = type(ResponseTimeRootCauseSchema).array()

export type ResponseTimeRootCauses = typeof ResponseTimeRootCausesSchema.infer

export const TraceSummarySchema = type({
  'Id?': type(TraceIdSchema).and(
    type('unknown').describe(
      "The unique identifier for the request that generated the trace's segments and subsegments.",
    ),
  ),
  'Duration?': type(NullableDoubleSchema).and(
    type('unknown').describe(
      'The length of time in seconds between the start time of the root segment and the end time of the last segment that completed.',
    ),
  ),
  'ResponseTime?': type(NullableDoubleSchema).and(
    type('unknown').describe(
      'The length of time in seconds between the start and end times of the root segment. If the service performs work asynchronously, the response time measures the time before the response is sent to the user, while the duration measures the amount of time before the last traced activity completes.',
    ),
  ),
  'HasFault?': type(NullableBooleanSchema).and(
    type('unknown').describe('The root segment document has a 500 series error.'),
  ),
  'HasError?': type(NullableBooleanSchema).and(
    type('unknown').describe('The root segment document has a 400 series error.'),
  ),
  'HasThrottle?': type(NullableBooleanSchema).and(
    type('unknown').describe('One or more of the segment documents has a 429 throttling error.'),
  ),
  'IsPartial?': type(NullableBooleanSchema).and(
    type('unknown').describe('One or more of the segment documents is in progress.'),
  ),
  'Http?': type(HttpSchema).and(
    type('unknown').describe('Information about the HTTP request served by the trace.'),
  ),
  'Annotations?': type(AnnotationsSchema).and(
    type('unknown').describe("Annotations from the trace's segment documents."),
  ),
  'Users?': type(TraceUsersSchema).and(
    type('unknown').describe("Users from the trace's segment documents."),
  ),
  'ServiceIds?': type(ServiceIdsSchema).and(
    type('unknown').describe("Service IDs from the trace's segment documents."),
  ),
  'ResourceARNs?': type(TraceResourceARNsSchema).and(
    type('unknown').describe(
      'A list of resource ARNs for any resource corresponding to the trace segments.',
    ),
  ),
  'InstanceIds?': type(TraceInstanceIdsSchema).and(
    type('unknown').describe(
      'A list of EC2 instance IDs for any instance corresponding to the trace segments.',
    ),
  ),
  'AvailabilityZones?': type(TraceAvailabilityZonesSchema).and(
    type('unknown').describe(
      'A list of Availability Zones for any zone corresponding to the trace segments.',
    ),
  ),
  'EntryPoint?': type(ServiceIdSchema).and(type('unknown').describe('The root of a trace.')),
  'FaultRootCauses?': type(FaultRootCausesSchema).and(
    type('unknown').describe(
      'A collection of FaultRootCause structures corresponding to the trace segments.',
    ),
  ),
  'ErrorRootCauses?': type(ErrorRootCausesSchema).and(
    type('unknown').describe(
      'A collection of ErrorRootCause structures corresponding to the trace segments.',
    ),
  ),
  'ResponseTimeRootCauses?': type(ResponseTimeRootCausesSchema).and(
    type('unknown').describe(
      'A collection of ResponseTimeRootCause structures corresponding to the trace segments.',
    ),
  ),
  'Revision?': type(IntegerSchema).and(type('unknown').describe('The revision number of a trace.')),
  'MatchedEventTime?': type(TimestampSchema).and(
    type('unknown').describe('The matched time stamp of a defined event.'),
  ),
}).describe('Metadata generated from the segment documents in a trace.')

export type TraceSummary = typeof TraceSummarySchema.infer

export const TraceSummaryListSchema = type(TraceSummarySchema).array()

export type TraceSummaryList = typeof TraceSummaryListSchema.infer

export const GetTraceSummariesResultSchema = type({
  'TraceSummaries?': type(TraceSummaryListSchema).and(
    type('unknown').describe(
      'Trace IDs and annotations for traces that were found in the specified time frame.',
    ),
  ),
  'ApproximateTime?': type(TimestampSchema).and(
    type('unknown').describe('The start time of this page of results.'),
  ),
  'TracesProcessedCount?': type(NullableLongSchema).and(
    type('unknown').describe(
      'The total number of traces processed, including traces that did not match the specified filter expression.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'If the requested time frame contained more than one page of results, you can use this token to retrieve the next page. The first page contains the most recent results, closest to the end of the time frame.',
    ),
  ),
})

export type GetTraceSummariesResult = typeof GetTraceSummariesResultSchema.infer

export const SamplingStrategyNameSchema = type("'PartialScan' | 'FixedRate'")

export type SamplingStrategyName = typeof SamplingStrategyNameSchema.infer

export const PolicyNameSchema = type('string')
  .and(/[\w+=,.@-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type PolicyName = typeof PolicyNameSchema.infer

export const PolicyDocumentSchema = type('string')

export type PolicyDocument = typeof PolicyDocumentSchema.infer

export const PolicyRevisionIdSchema = type('string')

export type PolicyRevisionId = typeof PolicyRevisionIdSchema.infer

export const ResourcePolicySchema = type({
  'PolicyName?': type(PolicyNameSchema).and(
    type('unknown').describe(
      'The name of the resource policy. Must be unique within a specific Amazon Web Services account.',
    ),
  ),
  'PolicyDocument?': type(PolicyDocumentSchema).and(
    type('unknown').describe('The resource policy document, which can be up to 5kb in size.'),
  ),
  'PolicyRevisionId?': type(PolicyRevisionIdSchema).and(
    type('unknown').describe('Returns the current policy revision id for this policy name.'),
  ),
  'LastUpdatedTime?': type(TimestampSchema).and(
    type('unknown').describe('When the policy was last updated, in Unix time seconds.'),
  ),
}).describe(
  'A resource policy grants one or more Amazon Web Services services and accounts permissions to access X-Ray. Each resource policy is associated with a specific Amazon Web Services account.',
)

export type ResourcePolicy = typeof ResourcePolicySchema.infer

export const ResourcePolicyListSchema = type(ResourcePolicySchema).array()

export type ResourcePolicyList = typeof ResourcePolicyListSchema.infer

export const ResourcePolicyNextTokenSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type ResourcePolicyNextToken = typeof ResourcePolicyNextTokenSchema.infer

export const ListResourcePoliciesResultSchema = type({
  'ResourcePolicies?': type(ResourcePolicyListSchema).and(
    type('unknown').describe(
      'The list of resource policies in the target Amazon Web Services account.',
    ),
  ),
  'NextToken?': type(ResourcePolicyNextTokenSchema).and(
    type('unknown').describe('Pagination token. Not currently supported.'),
  ),
})

export type ListResourcePoliciesResult = typeof ListResourcePoliciesResultSchema.infer

export const TagListSchema = type(type(TagSchema).array()).and(type('0 <= unknown[] <= 200'))

export type TagList = typeof TagListSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'A list of tags, as key and value pairs, that is associated with the specified X-Ray group or sampling rule.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'A pagination token. If multiple pages of results are returned, use the <code>NextToken</code> value returned with the current page of results to get the next page of results.',
    ),
  ),
})

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const PutEncryptionConfigResultSchema = type({
  'EncryptionConfig?': type(EncryptionConfigSchema).and(
    type('unknown').describe('The new encryption configuration.'),
  ),
})

export type PutEncryptionConfigResult = typeof PutEncryptionConfigResultSchema.infer

export const PutResourcePolicyResultSchema = type({
  'ResourcePolicy?': type(ResourcePolicySchema).and(
    type('unknown').describe(
      'The resource policy document, as provided in the <code>PutResourcePolicyRequest</code>.',
    ),
  ),
})

export type PutResourcePolicyResult = typeof PutResourcePolicyResultSchema.infer

export const MalformedPolicyDocumentExceptionSchema = type('unknown')

export type MalformedPolicyDocumentException = typeof MalformedPolicyDocumentExceptionSchema.infer

export const LockoutPreventionExceptionSchema = type('unknown')

export type LockoutPreventionException = typeof LockoutPreventionExceptionSchema.infer

export const PolicySizeLimitExceededExceptionSchema = type('unknown')

export type PolicySizeLimitExceededException = typeof PolicySizeLimitExceededExceptionSchema.infer

export const PolicyCountLimitExceededExceptionSchema = type('unknown')

export type PolicyCountLimitExceededException = typeof PolicyCountLimitExceededExceptionSchema.infer

export const PutTelemetryRecordsResultSchema = type({})

export type PutTelemetryRecordsResult = typeof PutTelemetryRecordsResultSchema.infer

export const BackendConnectionErrorsSchema = type({
  'TimeoutCount?': type(NullableIntegerSchema).and(type('unknown').describe('<p/>')),
  'ConnectionRefusedCount?': type(NullableIntegerSchema).and(type('unknown').describe('<p/>')),
  'HTTPCode4XXCount?': type(NullableIntegerSchema).and(type('unknown').describe('<p/>')),
  'HTTPCode5XXCount?': type(NullableIntegerSchema).and(type('unknown').describe('<p/>')),
  'UnknownHostCount?': type(NullableIntegerSchema).and(type('unknown').describe('<p/>')),
  'OtherCount?': type(NullableIntegerSchema).and(type('unknown').describe('<p/>')),
}).describe('<p/>')

export type BackendConnectionErrors = typeof BackendConnectionErrorsSchema.infer

export const TelemetryRecordSchema = type({
  Timestamp: type(TimestampSchema).and(type('unknown').describe('<p/>')),
  'SegmentsReceivedCount?': type(NullableIntegerSchema).and(type('unknown').describe('<p/>')),
  'SegmentsSentCount?': type(NullableIntegerSchema).and(type('unknown').describe('<p/>')),
  'SegmentsSpilloverCount?': type(NullableIntegerSchema).and(type('unknown').describe('<p/>')),
  'SegmentsRejectedCount?': type(NullableIntegerSchema).and(type('unknown').describe('<p/>')),
  'BackendConnectionErrors?': type(BackendConnectionErrorsSchema).and(
    type('unknown').describe('<p/>'),
  ),
}).describe('<p/>')

export type TelemetryRecord = typeof TelemetryRecordSchema.infer

export const UnprocessedTraceSegmentSchema = type({
  'Id?': type(StringSchema).and(type('unknown').describe("The segment's ID.")),
  'ErrorCode?': type(StringSchema).and(
    type('unknown').describe('The error that caused processing to fail.'),
  ),
  'Message?': type(StringSchema).and(type('unknown').describe('The error message.')),
}).describe('Information about a segment that failed processing.')

export type UnprocessedTraceSegment = typeof UnprocessedTraceSegmentSchema.infer

export const UnprocessedTraceSegmentListSchema = type(UnprocessedTraceSegmentSchema).array()

export type UnprocessedTraceSegmentList = typeof UnprocessedTraceSegmentListSchema.infer

export const PutTraceSegmentsResultSchema = type({
  'UnprocessedTraceSegments?': type(UnprocessedTraceSegmentListSchema).and(
    type('unknown').describe('Segments that failed processing.'),
  ),
})

export type PutTraceSegmentsResult = typeof PutTraceSegmentsResultSchema.infer

export const TraceSegmentDocumentSchema = type('string')

export type TraceSegmentDocument = typeof TraceSegmentDocumentSchema.infer

export const TagResourceResponseSchema = type({})

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const TooManyTagsExceptionSchema = type('unknown')

export type TooManyTagsException = typeof TooManyTagsExceptionSchema.infer

export const UntagResourceResponseSchema = type({})

export type UntagResourceResponse = typeof UntagResourceResponseSchema.infer

export const UpdateGroupResultSchema = type({
  'Group?': type(GroupSchema).and(
    type('unknown').describe(
      'The group that was updated. Contains the name of the group that was updated, the ARN of the group that was updated, the updated filter expression, and the updated insight configuration assigned to the group.',
    ),
  ),
})

export type UpdateGroupResult = typeof UpdateGroupResultSchema.infer

export const UpdateSamplingRuleResultSchema = type({
  'SamplingRuleRecord?': type(SamplingRuleRecordSchema).and(
    type('unknown').describe('The updated rule definition and metadata.'),
  ),
})

export type UpdateSamplingRuleResult = typeof UpdateSamplingRuleResultSchema.infer

export const AmazonResourceNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1011 || ctx.mustBe('at most 1011 characters'))

export type AmazonResourceName = typeof AmazonResourceNameSchema.infer

export const AnnotationKeySchema = type('string')

export type AnnotationKey = typeof AnnotationKeySchema.infer

export const AttributeKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))

export type AttributeKey = typeof AttributeKeySchema.infer

export const TraceIdListSchema = type(TraceIdSchema).array()

export type TraceIdList = typeof TraceIdListSchema.infer

export const BatchGetTracesRequestSchema = type({
  TraceIds: type(TraceIdListSchema).and(
    type('unknown').describe('Specify the trace IDs of requests for which to retrieve segments.'),
  ),
  'NextToken?': type(StringSchema).and(type('unknown').describe('Pagination token.')),
})

export type BatchGetTracesRequest = typeof BatchGetTracesRequestSchema.infer

export const FilterExpressionSchema = type('string')

export type FilterExpression = typeof FilterExpressionSchema.infer

export const CreateGroupRequestSchema = type({
  GroupName: type(GroupNameSchema).and(
    type('unknown').describe(
      'The case-sensitive name of the new group. Default is a reserved name and names must be unique.',
    ),
  ),
  'FilterExpression?': type(FilterExpressionSchema).and(
    type('unknown').describe('The filter expression defining criteria by which to group traces.'),
  ),
  'InsightsConfiguration?': type(InsightsConfigurationSchema).and(
    type('unknown').describe(
      '<p>The structure containing configurations related to insights.</p> <ul> <li> <p>The InsightsEnabled boolean can be set to true to enable insights for the new group or false to disable insights for the new group.</p> </li> <li> <p>The NotificationsEnabled boolean can be set to true to enable insights notifications for the new group. Notifications may only be enabled on a group with InsightsEnabled set to true.</p> </li> </ul>',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      '<p>A map that contains one or more tag keys and tag values to attach to an X-Ray group. For more information about ways to use tags, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services resources</a> in the <i>Amazon Web Services General Reference</i>.</p> <p>The following restrictions apply to tags:</p> <ul> <li> <p>Maximum number of user-applied tags per resource: 50</p> </li> <li> <p>Maximum tag key length: 128 Unicode characters</p> </li> <li> <p>Maximum tag value length: 256 Unicode characters</p> </li> <li> <p>Valid values for key and value: a-z, A-Z, 0-9, space, and the following characters: _ . : / = + - and @</p> </li> <li> <p>Tag keys and values are case sensitive.</p> </li> <li> <p>Don\'t use <code>aws:</code> as a prefix for keys; it\'s reserved for Amazon Web Services use.</p> </li> </ul>',
    ),
  ),
})

export type CreateGroupRequest = typeof CreateGroupRequestSchema.infer

export const CreateSamplingRuleRequestSchema = type({
  SamplingRule: type(SamplingRuleSchema).and(type('unknown').describe('The rule definition.')),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      '<p>A map that contains one or more tag keys and tag values to attach to an X-Ray sampling rule. For more information about ways to use tags, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services resources</a> in the <i>Amazon Web Services General Reference</i>.</p> <p>The following restrictions apply to tags:</p> <ul> <li> <p>Maximum number of user-applied tags per resource: 50</p> </li> <li> <p>Maximum tag key length: 128 Unicode characters</p> </li> <li> <p>Maximum tag value length: 256 Unicode characters</p> </li> <li> <p>Valid values for key and value: a-z, A-Z, 0-9, space, and the following characters: _ . : / = + - and @</p> </li> <li> <p>Tag keys and values are case sensitive.</p> </li> <li> <p>Don\'t use <code>aws:</code> as a prefix for keys; it\'s reserved for Amazon Web Services use.</p> </li> </ul>',
    ),
  ),
})

export type CreateSamplingRuleRequest = typeof CreateSamplingRuleRequestSchema.infer

export const DeleteGroupRequestSchema = type({
  'GroupName?': type(GroupNameSchema).and(
    type('unknown').describe('The case-sensitive name of the group.'),
  ),
  'GroupARN?': type(GroupARNSchema).and(
    type('unknown').describe('The ARN of the group that was generated on creation.'),
  ),
})

export type DeleteGroupRequest = typeof DeleteGroupRequestSchema.infer

export const DeleteResourcePolicyRequestSchema = type({
  PolicyName: type(PolicyNameSchema).and(
    type('unknown').describe('The name of the resource policy to delete.'),
  ),
  'PolicyRevisionId?': type(PolicyRevisionIdSchema).and(
    type('unknown').describe(
      'Specifies a specific policy revision to delete. Provide a <code>PolicyRevisionId</code> to ensure an atomic delete operation. If the provided revision id does not match the latest policy revision id, an <code>InvalidPolicyRevisionIdException</code> exception is returned. ',
    ),
  ),
})

export type DeleteResourcePolicyRequest = typeof DeleteResourcePolicyRequestSchema.infer

export const DeleteSamplingRuleRequestSchema = type({
  'RuleName?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the sampling rule. Specify a rule by either name or ARN, but not both.',
    ),
  ),
  'RuleARN?': type(StringSchema).and(
    type('unknown').describe(
      'The ARN of the sampling rule. Specify a rule by either name or ARN, but not both.',
    ),
  ),
})

export type DeleteSamplingRuleRequest = typeof DeleteSamplingRuleRequestSchema.infer

export const EC2InstanceIdSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
)

export type EC2InstanceId = typeof EC2InstanceIdSchema.infer

export const EncryptionKeyIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 3000 || ctx.mustBe('at most 3000 characters'))

export type EncryptionKeyId = typeof EncryptionKeyIdSchema.infer

export const EntitySelectorExpressionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))

export type EntitySelectorExpression = typeof EntitySelectorExpressionSchema.infer

export const GetEncryptionConfigRequestSchema = type({})

export type GetEncryptionConfigRequest = typeof GetEncryptionConfigRequestSchema.infer

export const GetGroupRequestSchema = type({
  'GroupName?': type(GroupNameSchema).and(
    type('unknown').describe('The case-sensitive name of the group.'),
  ),
  'GroupARN?': type(GroupARNSchema).and(
    type('unknown').describe('The ARN of the group that was generated on creation.'),
  ),
})

export type GetGroupRequest = typeof GetGroupRequestSchema.infer

export const GetGroupsNextTokenSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type GetGroupsNextToken = typeof GetGroupsNextTokenSchema.infer

export const GetGroupsRequestSchema = type({
  'NextToken?': type(GetGroupsNextTokenSchema).and(type('unknown').describe('Pagination token.')),
})

export type GetGroupsRequest = typeof GetGroupsRequestSchema.infer

export const GetInsightEventsMaxResultsSchema = type('number.integer >= 1 & number.integer <= 50')

export type GetInsightEventsMaxResults = typeof GetInsightEventsMaxResultsSchema.infer

export const GetInsightEventsRequestSchema = type({
  InsightId: type(InsightIdSchema).and(
    type('unknown').describe(
      "The insight's unique identifier. Use the GetInsightSummaries action to retrieve an InsightId.",
    ),
  ),
  'MaxResults?': type(GetInsightEventsMaxResultsSchema).and(
    type('unknown').describe('Used to retrieve at most the specified value of events.'),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'Specify the pagination token returned by a previous request to retrieve the next page of events. ',
    ),
  ),
})

export type GetInsightEventsRequest = typeof GetInsightEventsRequestSchema.infer

export const GetInsightImpactGraphRequestSchema = type({
  InsightId: type(InsightIdSchema).and(
    type('unknown').describe(
      "The insight's unique identifier. Use the GetInsightSummaries action to retrieve an InsightId.",
    ),
  ),
  StartTime: type(TimestampSchema).and(
    type('unknown').describe(
      "The estimated start time of the insight, in Unix time seconds. The StartTime is inclusive of the value provided and can't be more than 30 days old.",
    ),
  ),
  EndTime: type(TimestampSchema).and(
    type('unknown').describe(
      "The estimated end time of the insight, in Unix time seconds. The EndTime is exclusive of the value provided. The time range between the start time and end time can't be more than six hours. ",
    ),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'Specify the pagination token returned by a previous request to retrieve the next page of results. ',
    ),
  ),
})

export type GetInsightImpactGraphRequest = typeof GetInsightImpactGraphRequestSchema.infer

export const GetInsightRequestSchema = type({
  InsightId: type(InsightIdSchema).and(
    type('unknown').describe(
      "The insight's unique identifier. Use the GetInsightSummaries action to retrieve an InsightId.",
    ),
  ),
})

export type GetInsightRequest = typeof GetInsightRequestSchema.infer

export const GetInsightSummariesMaxResultsSchema = type(
  'number.integer >= 1 & number.integer <= 100',
)

export type GetInsightSummariesMaxResults = typeof GetInsightSummariesMaxResultsSchema.infer

export const InsightStateListSchema = type(type(InsightStateSchema).array()).and(
  type('0 <= unknown[] <= 1'),
)

export type InsightStateList = typeof InsightStateListSchema.infer

export const GetInsightSummariesRequestSchema = type({
  'States?': type(InsightStateListSchema).and(
    type('unknown').describe('The list of insight states. '),
  ),
  'GroupARN?': type(GroupARNSchema).and(
    type('unknown').describe(
      "The Amazon Resource Name (ARN) of the group. Required if the GroupName isn't provided.",
    ),
  ),
  'GroupName?': type(GroupNameSchema).and(
    type('unknown').describe("The name of the group. Required if the GroupARN isn't provided."),
  ),
  StartTime: type(TimestampSchema).and(
    type('unknown').describe(
      "The beginning of the time frame in which the insights started. The start time can't be more than 30 days old.",
    ),
  ),
  EndTime: type(TimestampSchema).and(
    type('unknown').describe(
      "The end of the time frame in which the insights ended. The end time can't be more than 30 days old.",
    ),
  ),
  'MaxResults?': type(GetInsightSummariesMaxResultsSchema).and(
    type('unknown').describe('The maximum number of results to display.'),
  ),
  'NextToken?': type(TokenSchema).and(type('unknown').describe('Pagination token.')),
})

export type GetInsightSummariesRequest = typeof GetInsightSummariesRequestSchema.infer

export const GetSamplingRulesRequestSchema = type({
  'NextToken?': type(StringSchema).and(type('unknown').describe('Pagination token.')),
})

export type GetSamplingRulesRequest = typeof GetSamplingRulesRequestSchema.infer

export const GetSamplingStatisticSummariesRequestSchema = type({
  'NextToken?': type(StringSchema).and(type('unknown').describe('Pagination token.')),
})

export type GetSamplingStatisticSummariesRequest =
  typeof GetSamplingStatisticSummariesRequestSchema.infer

export const SamplingStatisticsDocumentListSchema = type(
  type(SamplingStatisticsDocumentSchema).array(),
).and(type('unknown[] <= 25'))

export type SamplingStatisticsDocumentList = typeof SamplingStatisticsDocumentListSchema.infer

export const GetSamplingTargetsRequestSchema = type({
  SamplingStatisticsDocuments: type(SamplingStatisticsDocumentListSchema).and(
    type('unknown').describe(
      'Information about rules that the service is using to sample requests.',
    ),
  ),
})

export type GetSamplingTargetsRequest = typeof GetSamplingTargetsRequestSchema.infer

export const GetServiceGraphRequestSchema = type({
  StartTime: type(TimestampSchema).and(
    type('unknown').describe('The start of the time frame for which to generate a graph.'),
  ),
  EndTime: type(TimestampSchema).and(
    type('unknown').describe('The end of the timeframe for which to generate a graph.'),
  ),
  'GroupName?': type(GroupNameSchema).and(
    type('unknown').describe('The name of a group based on which you want to generate a graph.'),
  ),
  'GroupARN?': type(GroupARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of a group based on which you want to generate a graph.',
    ),
  ),
  'NextToken?': type(StringSchema).and(type('unknown').describe('Pagination token.')),
})

export type GetServiceGraphRequest = typeof GetServiceGraphRequestSchema.infer

export const GetTimeSeriesServiceStatisticsRequestSchema = type({
  StartTime: type(TimestampSchema).and(
    type('unknown').describe('The start of the time frame for which to aggregate statistics.'),
  ),
  EndTime: type(TimestampSchema).and(
    type('unknown').describe('The end of the time frame for which to aggregate statistics.'),
  ),
  'GroupName?': type(GroupNameSchema).and(
    type('unknown').describe(
      'The case-sensitive name of the group for which to pull statistics from.',
    ),
  ),
  'GroupARN?': type(GroupARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the group for which to pull statistics from.',
    ),
  ),
  'EntitySelectorExpression?': type(EntitySelectorExpressionSchema).and(
    type('unknown').describe(
      'A filter expression defining entities that will be aggregated for statistics. Supports ID, service, and edge functions. If no selector expression is specified, edge statistics are returned. ',
    ),
  ),
  'Period?': type(NullableIntegerSchema).and(
    type('unknown').describe('Aggregation period in seconds.'),
  ),
  'ForecastStatistics?': type(NullableBooleanSchema).and(
    type('unknown').describe(
      'The forecasted high and low fault count values. Forecast enabled requests require the EntitySelectorExpression ID be provided.',
    ),
  ),
  'NextToken?': type(StringSchema).and(type('unknown').describe('Pagination token.')),
})

export type GetTimeSeriesServiceStatisticsRequest =
  typeof GetTimeSeriesServiceStatisticsRequestSchema.infer

export const GetTraceGraphRequestSchema = type({
  TraceIds: type(TraceIdListSchema).and(
    type('unknown').describe('Trace IDs of requests for which to generate a service graph.'),
  ),
  'NextToken?': type(StringSchema).and(type('unknown').describe('Pagination token.')),
})

export type GetTraceGraphRequest = typeof GetTraceGraphRequestSchema.infer

export const TimeRangeTypeSchema = type("'TraceId' | 'Event'")

export type TimeRangeType = typeof TimeRangeTypeSchema.infer

export const SamplingStrategySchema = type({
  'Name?': type(SamplingStrategyNameSchema).and(
    type('unknown').describe('The name of a sampling rule.'),
  ),
  'Value?': type(NullableDoubleSchema).and(
    type('unknown').describe('The value of a sampling rule.'),
  ),
}).describe('The name and value of a sampling rule to apply to a trace summary.')

export type SamplingStrategy = typeof SamplingStrategySchema.infer

export const GetTraceSummariesRequestSchema = type({
  StartTime: type(TimestampSchema).and(
    type('unknown').describe('The start of the time frame for which to retrieve traces.'),
  ),
  EndTime: type(TimestampSchema).and(
    type('unknown').describe('The end of the time frame for which to retrieve traces.'),
  ),
  'TimeRangeType?': type(TimeRangeTypeSchema).and(
    type('unknown').describe(
      'A parameter to indicate whether to query trace summaries by TraceId or Event time.',
    ),
  ),
  'Sampling?': type(NullableBooleanSchema).and(
    type('unknown').describe(
      'Set to <code>true</code> to get summaries for only a subset of available traces.',
    ),
  ),
  'SamplingStrategy?': type(SamplingStrategySchema).and(
    type('unknown').describe(
      'A parameter to indicate whether to enable sampling on trace summaries. Input parameters are Name and Value.',
    ),
  ),
  'FilterExpression?': type(FilterExpressionSchema).and(
    type('unknown').describe(
      'Specify a filter expression to retrieve trace summaries for services or requests that meet certain requirements.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'Specify the pagination token returned by a previous request to retrieve the next page of results.',
    ),
  ),
})

export type GetTraceSummariesRequest = typeof GetTraceSummariesRequestSchema.infer

export const HostnameSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
)

export type Hostname = typeof HostnameSchema.infer

export const ListResourcePoliciesRequestSchema = type({
  'NextToken?': type(ResourcePolicyNextTokenSchema).and(
    type('unknown').describe('Not currently supported.'),
  ),
})

export type ListResourcePoliciesRequest = typeof ListResourcePoliciesRequestSchema.infer

export const ListTagsForResourceRequestSchema = type({
  ResourceARN: type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      'The Amazon Resource Number (ARN) of an X-Ray group or sampling rule.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'A pagination token. If multiple pages of results are returned, use the <code>NextToken</code> value returned with the current page of results as the value of this parameter to get the next page of results.',
    ),
  ),
})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const PutEncryptionConfigRequestSchema = type({
  'KeyId?': type(EncryptionKeyIdSchema).and(
    type('unknown').describe(
      '<p>An Amazon Web Services KMS key in one of the following formats:</p> <ul> <li> <p> <b>Alias</b> - The name of the key. For example, <code>alias/MyKey</code>.</p> </li> <li> <p> <b>Key ID</b> - The KMS key ID of the key. For example, <code>ae4aa6d49-a4d8-9df9-a475-4ff6d7898456</code>. Amazon Web Services X-Ray does not support asymmetric KMS keys.</p> </li> <li> <p> <b>ARN</b> - The full Amazon Resource Name of the key ID or alias. For example, <code>arn:aws:kms:us-east-2:123456789012:key/ae4aa6d49-a4d8-9df9-a475-4ff6d7898456</code>. Use this format to specify a key in a different account.</p> </li> </ul> <p>Omit this key if you set <code>Type</code> to <code>NONE</code>.</p>',
    ),
  ),
  Type: type(EncryptionTypeSchema).and(
    type('unknown').describe(
      'The type of encryption. Set to <code>KMS</code> to use your own key for encryption. Set to <code>NONE</code> for default encryption.',
    ),
  ),
})

export type PutEncryptionConfigRequest = typeof PutEncryptionConfigRequestSchema.infer

export const PutResourcePolicyRequestSchema = type({
  PolicyName: type(PolicyNameSchema).and(
    type('unknown').describe(
      'The name of the resource policy. Must be unique within a specific Amazon Web Services account.',
    ),
  ),
  PolicyDocument: type(PolicyDocumentSchema).and(
    type('unknown').describe('The resource policy document, which can be up to 5kb in size.'),
  ),
  'PolicyRevisionId?': type(PolicyRevisionIdSchema).and(
    type('unknown').describe(
      '<p>Specifies a specific policy revision, to ensure an atomic create operation. By default the resource policy is created if it does not exist, or updated with an incremented revision id. The revision id is unique to each policy in the account.</p> <p>If the policy revision id does not match the latest revision id, the operation will fail with an <code>InvalidPolicyRevisionIdException</code> exception. You can also provide a <code>PolicyRevisionId</code> of 0. In this case, the operation will fail with an <code>InvalidPolicyRevisionIdException</code> exception if a resource policy with the same name already exists. </p>',
    ),
  ),
  'BypassPolicyLockoutCheck?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>A flag to indicate whether to bypass the resource policy lockout safety check.</p> <important> <p>Setting this value to true increases the risk that the policy becomes unmanageable. Do not set this value to true indiscriminately.</p> </important> <p>Use this parameter only when you include a policy in the request and you intend to prevent the principal that is making the request from making a subsequent <code>PutResourcePolicy</code> request.</p> <p>The default value is false.</p>',
    ),
  ),
})

export type PutResourcePolicyRequest = typeof PutResourcePolicyRequestSchema.infer

export const TelemetryRecordListSchema = type(TelemetryRecordSchema).array()

export type TelemetryRecordList = typeof TelemetryRecordListSchema.infer

export const PutTelemetryRecordsRequestSchema = type({
  TelemetryRecords: type(TelemetryRecordListSchema).and(type('unknown').describe('<p/>')),
  'EC2InstanceId?': type(EC2InstanceIdSchema).and(type('unknown').describe('<p/>')),
  'Hostname?': type(HostnameSchema).and(type('unknown').describe('<p/>')),
  'ResourceARN?': type(ResourceARNSchema).and(type('unknown').describe('<p/>')),
})

export type PutTelemetryRecordsRequest = typeof PutTelemetryRecordsRequestSchema.infer

export const TraceSegmentDocumentListSchema = type(TraceSegmentDocumentSchema).array()

export type TraceSegmentDocumentList = typeof TraceSegmentDocumentListSchema.infer

export const PutTraceSegmentsRequestSchema = type({
  TraceSegmentDocuments: type(TraceSegmentDocumentListSchema).and(
    type('unknown').describe(
      'A string containing a JSON document defining one or more segments or subsegments.',
    ),
  ),
})

export type PutTraceSegmentsRequest = typeof PutTraceSegmentsRequestSchema.infer

export const SamplingRuleUpdateSchema = type({
  'RuleName?': type(RuleNameSchema).and(
    type('unknown').describe(
      'The name of the sampling rule. Specify a rule by either name or ARN, but not both.',
    ),
  ),
  'RuleARN?': type(StringSchema).and(
    type('unknown').describe(
      'The ARN of the sampling rule. Specify a rule by either name or ARN, but not both.',
    ),
  ),
  'ResourceARN?': type(ResourceARNSchema).and(
    type('unknown').describe(
      'Matches the ARN of the Amazon Web Services resource on which the service runs.',
    ),
  ),
  'Priority?': type(NullableIntegerSchema).and(
    type('unknown').describe('The priority of the sampling rule.'),
  ),
  'FixedRate?': type(NullableDoubleSchema).and(
    type('unknown').describe(
      'The percentage of matching requests to instrument, after the reservoir is exhausted.',
    ),
  ),
  'ReservoirSize?': type(NullableIntegerSchema).and(
    type('unknown').describe(
      'A fixed number of matching requests to instrument per second, prior to applying the fixed rate. The reservoir is not used directly by services, but applies to all services using the rule collectively.',
    ),
  ),
  'Host?': type(HostSchema).and(
    type('unknown').describe('Matches the hostname from a request URL.'),
  ),
  'ServiceName?': type(ServiceNameSchema).and(
    type('unknown').describe(
      'Matches the <code>name</code> that the service uses to identify itself in segments.',
    ),
  ),
  'ServiceType?': type(ServiceTypeSchema).and(
    type('unknown').describe(
      'Matches the <code>origin</code> that the service uses to identify its type in segments.',
    ),
  ),
  'HTTPMethod?': type(HTTPMethodSchema).and(
    type('unknown').describe('Matches the HTTP method of a request.'),
  ),
  'URLPath?': type(URLPathSchema).and(
    type('unknown').describe('Matches the path from a request URL.'),
  ),
  'Attributes?': type(AttributeMapSchema).and(
    type('unknown').describe('Matches attributes derived from the request.'),
  ),
}).describe("A document specifying changes to a sampling rule's configuration.")

export type SamplingRuleUpdate = typeof SamplingRuleUpdateSchema.infer

export const TagKeyListSchema = type(type(TagKeySchema).array()).and(type('0 <= unknown[] <= 200'))

export type TagKeyList = typeof TagKeyListSchema.infer

export const TagResourceRequestSchema = type({
  ResourceARN: type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      'The Amazon Resource Number (ARN) of an X-Ray group or sampling rule.',
    ),
  ),
  Tags: type(TagListSchema).and(
    type('unknown').describe(
      '<p>A map that contains one or more tag keys and tag values to attach to an X-Ray group or sampling rule. For more information about ways to use tags, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services resources</a> in the <i>Amazon Web Services General Reference</i>.</p> <p>The following restrictions apply to tags:</p> <ul> <li> <p>Maximum number of user-applied tags per resource: 50</p> </li> <li> <p>Maximum tag key length: 128 Unicode characters</p> </li> <li> <p>Maximum tag value length: 256 Unicode characters</p> </li> <li> <p>Valid values for key and value: a-z, A-Z, 0-9, space, and the following characters: _ . : / = + - and @</p> </li> <li> <p>Tag keys and values are case sensitive.</p> </li> <li> <p>Don\'t use <code>aws:</code> as a prefix for keys; it\'s reserved for Amazon Web Services use. You cannot edit or delete system tags.</p> </li> </ul>',
    ),
  ),
})

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const UntagResourceRequestSchema = type({
  ResourceARN: type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      'The Amazon Resource Number (ARN) of an X-Ray group or sampling rule.',
    ),
  ),
  TagKeys: type(TagKeyListSchema).and(
    type('unknown').describe(
      'Keys for one or more tags that you want to remove from an X-Ray group or sampling rule.',
    ),
  ),
})

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateGroupRequestSchema = type({
  'GroupName?': type(GroupNameSchema).and(
    type('unknown').describe('The case-sensitive name of the group.'),
  ),
  'GroupARN?': type(GroupARNSchema).and(
    type('unknown').describe('The ARN that was generated upon creation.'),
  ),
  'FilterExpression?': type(FilterExpressionSchema).and(
    type('unknown').describe(
      'The updated filter expression defining criteria by which to group traces.',
    ),
  ),
  'InsightsConfiguration?': type(InsightsConfigurationSchema).and(
    type('unknown').describe(
      '<p>The structure containing configurations related to insights.</p> <ul> <li> <p>The InsightsEnabled boolean can be set to true to enable insights for the group or false to disable insights for the group.</p> </li> <li> <p>The NotificationsEnabled boolean can be set to true to enable insights notifications for the group. Notifications can only be enabled on a group with InsightsEnabled set to true.</p> </li> </ul>',
    ),
  ),
})

export type UpdateGroupRequest = typeof UpdateGroupRequestSchema.infer

export const UpdateSamplingRuleRequestSchema = type({
  SamplingRuleUpdate: type(SamplingRuleUpdateSchema).and(
    type('unknown').describe('The rule and fields to change.'),
  ),
})

export type UpdateSamplingRuleRequest = typeof UpdateSamplingRuleRequestSchema.infer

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

export const postTracesHandler = defineHandler({
  query: { '~standard': type({ 'NextToken?': 'string' })['~standard'] },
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
      TraceIds: type(TraceIdSchema)
        .array()
        .describe('Specify the trace IDs of requests for which to retrieve segments.'),
      'NextToken?': type('string').describe('Pagination token.'),
    })['~standard'],
  },
  response: { '~standard': BatchGetTracesResultSchema['~standard'] },
})

export const postCreateGroupHandler = defineHandler({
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
      GroupName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
        .describe(
          'The case-sensitive name of the new group. Default is a reserved name and names must be unique.',
        ),
      'FilterExpression?': type('string').describe(
        'The filter expression defining criteria by which to group traces.',
      ),
      'InsightsConfiguration?': type({
        'InsightsEnabled?': type(NullableBooleanSchema).and(
          type('unknown').describe(
            'Set the InsightsEnabled value to true to enable insights or false to disable insights.',
          ),
        ),
        'NotificationsEnabled?': type(NullableBooleanSchema).and(
          type('unknown').describe(
            'Set the NotificationsEnabled value to true to enable insights notifications. Notifications can only be enabled on a group with InsightsEnabled set to true.',
          ),
        ),
      }).describe('The structure containing configurations related to insights.'),
      'Tags?': type(type(TagSchema).array())
        .and(type('0 <= unknown[] <= 200'))
        .describe(
          '<p>A map that contains one or more tag keys and tag values to attach to an X-Ray group. For more information about ways to use tags, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services resources</a> in the <i>Amazon Web Services General Reference</i>.</p> <p>The following restrictions apply to tags:</p> <ul> <li> <p>Maximum number of user-applied tags per resource: 50</p> </li> <li> <p>Maximum tag key length: 128 Unicode characters</p> </li> <li> <p>Maximum tag value length: 256 Unicode characters</p> </li> <li> <p>Valid values for key and value: a-z, A-Z, 0-9, space, and the following characters: _ . : / = + - and @</p> </li> <li> <p>Tag keys and values are case sensitive.</p> </li> <li> <p>Don\'t use <code>aws:</code> as a prefix for keys; it\'s reserved for Amazon Web Services use.</p> </li> </ul>',
        ),
    })['~standard'],
  },
  response: { '~standard': CreateGroupResultSchema['~standard'] },
})

export const postCreateSamplingRuleHandler = defineHandler({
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
      SamplingRule: type({
        'RuleName?': type(RuleNameSchema).and(
          type('unknown').describe(
            'The name of the sampling rule. Specify a rule by either name or ARN, but not both.',
          ),
        ),
        'RuleARN?': type(StringSchema).and(
          type('unknown').describe(
            'The ARN of the sampling rule. Specify a rule by either name or ARN, but not both.',
          ),
        ),
        'ResourceARN?': type(ResourceARNSchema).and(
          type('unknown').describe(
            'Matches the ARN of the Amazon Web Services resource on which the service runs.',
          ),
        ),
        'Priority?': type(PrioritySchema).and(
          type('unknown').describe('The priority of the sampling rule.'),
        ),
        'FixedRate?': type(FixedRateSchema).and(
          type('unknown').describe(
            'The percentage of matching requests to instrument, after the reservoir is exhausted.',
          ),
        ),
        'ReservoirSize?': type(ReservoirSizeSchema).and(
          type('unknown').describe(
            'A fixed number of matching requests to instrument per second, prior to applying the fixed rate. The reservoir is not used directly by services, but applies to all services using the rule collectively.',
          ),
        ),
        'ServiceName?': type(ServiceNameSchema).and(
          type('unknown').describe(
            'Matches the <code>name</code> that the service uses to identify itself in segments.',
          ),
        ),
        'ServiceType?': type(ServiceTypeSchema).and(
          type('unknown').describe(
            'Matches the <code>origin</code> that the service uses to identify its type in segments.',
          ),
        ),
        'Host?': type(HostSchema).and(
          type('unknown').describe('Matches the hostname from a request URL.'),
        ),
        'HTTPMethod?': type(HTTPMethodSchema).and(
          type('unknown').describe('Matches the HTTP method of a request.'),
        ),
        'URLPath?': type(URLPathSchema).and(
          type('unknown').describe('Matches the path from a request URL.'),
        ),
        'Version?': type(VersionSchema).and(
          type('unknown').describe('The version of the sampling rule format (<code>1</code>).'),
        ),
        'Attributes?': type(AttributeMapSchema).and(
          type('unknown').describe('Matches attributes derived from the request.'),
        ),
      }).describe(
        "A sampling rule that services use to decide whether to instrument a request. Rule fields can match properties of the service, or properties of a request. The service can ignore rules that don't match its properties.",
      ),
      'Tags?': type(type(TagSchema).array())
        .and(type('0 <= unknown[] <= 200'))
        .describe(
          '<p>A map that contains one or more tag keys and tag values to attach to an X-Ray sampling rule. For more information about ways to use tags, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services resources</a> in the <i>Amazon Web Services General Reference</i>.</p> <p>The following restrictions apply to tags:</p> <ul> <li> <p>Maximum number of user-applied tags per resource: 50</p> </li> <li> <p>Maximum tag key length: 128 Unicode characters</p> </li> <li> <p>Maximum tag value length: 256 Unicode characters</p> </li> <li> <p>Valid values for key and value: a-z, A-Z, 0-9, space, and the following characters: _ . : / = + - and @</p> </li> <li> <p>Tag keys and values are case sensitive.</p> </li> <li> <p>Don\'t use <code>aws:</code> as a prefix for keys; it\'s reserved for Amazon Web Services use.</p> </li> </ul>',
        ),
    })['~standard'],
  },
  response: { '~standard': CreateSamplingRuleResultSchema['~standard'] },
})

export const postDeleteGroupHandler = defineHandler({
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
      'GroupName?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
        .describe('The case-sensitive name of the group.'),
      'GroupARN?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 400 || ctx.mustBe('at most 400 characters'))
        .describe('The ARN of the group that was generated on creation.'),
    })['~standard'],
  },
  response: { '~standard': DeleteGroupResultSchema['~standard'] },
})

export const postDeleteResourcePolicyHandler = defineHandler({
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
      PolicyName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('The name of the resource policy to delete.'),
      'PolicyRevisionId?': type('string').describe(
        'Specifies a specific policy revision to delete. Provide a <code>PolicyRevisionId</code> to ensure an atomic delete operation. If the provided revision id does not match the latest policy revision id, an <code>InvalidPolicyRevisionIdException</code> exception is returned. ',
      ),
    })['~standard'],
  },
  response: { '~standard': DeleteResourcePolicyResultSchema['~standard'] },
})

export const postDeleteSamplingRuleHandler = defineHandler({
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
      'RuleName?': type('string').describe(
        'The name of the sampling rule. Specify a rule by either name or ARN, but not both.',
      ),
      'RuleARN?': type('string').describe(
        'The ARN of the sampling rule. Specify a rule by either name or ARN, but not both.',
      ),
    })['~standard'],
  },
  response: { '~standard': DeleteSamplingRuleResultSchema['~standard'] },
})

export const postEncryptionConfigHandler = defineHandler({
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
  response: { '~standard': GetEncryptionConfigResultSchema['~standard'] },
})

export const postGetGroupHandler = defineHandler({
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
      'GroupName?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
        .describe('The case-sensitive name of the group.'),
      'GroupARN?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 400 || ctx.mustBe('at most 400 characters'))
        .describe('The ARN of the group that was generated on creation.'),
    })['~standard'],
  },
  response: { '~standard': GetGroupResultSchema['~standard'] },
})

export const postGroupsHandler = defineHandler({
  query: { '~standard': type({ 'NextToken?': 'string' })['~standard'] },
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
      'NextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('Pagination token.'),
    })['~standard'],
  },
  response: { '~standard': GetGroupsResultSchema['~standard'] },
})

export const postInsightHandler = defineHandler({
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
      InsightId: type('string')
        .and(
          /[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-5][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}/,
        )
        .describe(
          "The insight's unique identifier. Use the GetInsightSummaries action to retrieve an InsightId.",
        ),
    })['~standard'],
  },
  response: { '~standard': GetInsightResultSchema['~standard'] },
})

export const postInsightEventsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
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
      InsightId: type('string')
        .and(
          /[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-5][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}/,
        )
        .describe(
          "The insight's unique identifier. Use the GetInsightSummaries action to retrieve an InsightId.",
        ),
      'MaxResults?': type('number.integer >= 1 & number.integer <= 50').describe(
        'Used to retrieve at most the specified value of events.',
      ),
      'NextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
        .describe(
          'Specify the pagination token returned by a previous request to retrieve the next page of events. ',
        ),
    })['~standard'],
  },
  response: { '~standard': GetInsightEventsResultSchema['~standard'] },
})

export const postInsightImpactGraphHandler = defineHandler({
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
      InsightId: type('string')
        .and(
          /[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-5][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}/,
        )
        .describe(
          "The insight's unique identifier. Use the GetInsightSummaries action to retrieve an InsightId.",
        ),
      StartTime: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        "The estimated start time of the insight, in Unix time seconds. The StartTime is inclusive of the value provided and can't be more than 30 days old.",
      ),
      EndTime: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        "The estimated end time of the insight, in Unix time seconds. The EndTime is exclusive of the value provided. The time range between the start time and end time can't be more than six hours. ",
      ),
      'NextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
        .describe(
          'Specify the pagination token returned by a previous request to retrieve the next page of results. ',
        ),
    })['~standard'],
  },
  response: { '~standard': GetInsightImpactGraphResultSchema['~standard'] },
})

export const postInsightSummariesHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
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
      'States?': type(type(InsightStateSchema).array())
        .and(type('0 <= unknown[] <= 1'))
        .describe('The list of insight states. '),
      'GroupARN?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 400 || ctx.mustBe('at most 400 characters'))
        .describe(
          "The Amazon Resource Name (ARN) of the group. Required if the GroupName isn't provided.",
        ),
      'GroupName?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
        .describe("The name of the group. Required if the GroupARN isn't provided."),
      StartTime: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        "The beginning of the time frame in which the insights started. The start time can't be more than 30 days old.",
      ),
      EndTime: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        "The end of the time frame in which the insights ended. The end time can't be more than 30 days old.",
      ),
      'MaxResults?': type('number.integer >= 1 & number.integer <= 100').describe(
        'The maximum number of results to display.',
      ),
      'NextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
        .describe('Pagination token.'),
    })['~standard'],
  },
  response: { '~standard': GetInsightSummariesResultSchema['~standard'] },
})

export const postGetSamplingRulesHandler = defineHandler({
  query: { '~standard': type({ 'NextToken?': 'string' })['~standard'] },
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
    '~standard': type({ 'NextToken?': type('string').describe('Pagination token.') })['~standard'],
  },
  response: { '~standard': GetSamplingRulesResultSchema['~standard'] },
})

export const postSamplingStatisticSummariesHandler = defineHandler({
  query: { '~standard': type({ 'NextToken?': 'string' })['~standard'] },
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
    '~standard': type({ 'NextToken?': type('string').describe('Pagination token.') })['~standard'],
  },
  response: { '~standard': GetSamplingStatisticSummariesResultSchema['~standard'] },
})

export const postSamplingTargetsHandler = defineHandler({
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
      SamplingStatisticsDocuments: type(type(SamplingStatisticsDocumentSchema).array())
        .and(type('unknown[] <= 25'))
        .describe('Information about rules that the service is using to sample requests.'),
    })['~standard'],
  },
  response: { '~standard': GetSamplingTargetsResultSchema['~standard'] },
})

export const postServiceGraphHandler = defineHandler({
  query: { '~standard': type({ 'NextToken?': 'string' })['~standard'] },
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
      StartTime: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The start of the time frame for which to generate a graph.'),
      EndTime: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The end of the timeframe for which to generate a graph.'),
      'GroupName?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
        .describe('The name of a group based on which you want to generate a graph.'),
      'GroupARN?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 400 || ctx.mustBe('at most 400 characters'))
        .describe(
          'The Amazon Resource Name (ARN) of a group based on which you want to generate a graph.',
        ),
      'NextToken?': type('string').describe('Pagination token.'),
    })['~standard'],
  },
  response: { '~standard': GetServiceGraphResultSchema['~standard'] },
})

export const postTimeSeriesServiceStatisticsHandler = defineHandler({
  query: { '~standard': type({ 'NextToken?': 'string' })['~standard'] },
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
      StartTime: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The start of the time frame for which to aggregate statistics.'),
      EndTime: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The end of the time frame for which to aggregate statistics.'),
      'GroupName?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
        .describe('The case-sensitive name of the group for which to pull statistics from.'),
      'GroupARN?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 400 || ctx.mustBe('at most 400 characters'))
        .describe('The Amazon Resource Name (ARN) of the group for which to pull statistics from.'),
      'EntitySelectorExpression?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
        .describe(
          'A filter expression defining entities that will be aggregated for statistics. Supports ID, service, and edge functions. If no selector expression is specified, edge statistics are returned. ',
        ),
      'Period?': type('number.integer').describe('Aggregation period in seconds.'),
      'ForecastStatistics?': type('boolean').describe(
        'The forecasted high and low fault count values. Forecast enabled requests require the EntitySelectorExpression ID be provided.',
      ),
      'NextToken?': type('string').describe('Pagination token.'),
    })['~standard'],
  },
  response: { '~standard': GetTimeSeriesServiceStatisticsResultSchema['~standard'] },
})

export const postTraceGraphHandler = defineHandler({
  query: { '~standard': type({ 'NextToken?': 'string' })['~standard'] },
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
      TraceIds: type(TraceIdSchema)
        .array()
        .describe('Trace IDs of requests for which to generate a service graph.'),
      'NextToken?': type('string').describe('Pagination token.'),
    })['~standard'],
  },
  response: { '~standard': GetTraceGraphResultSchema['~standard'] },
})

export const postTraceSummariesHandler = defineHandler({
  query: { '~standard': type({ 'NextToken?': 'string' })['~standard'] },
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
      StartTime: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The start of the time frame for which to retrieve traces.'),
      EndTime: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The end of the time frame for which to retrieve traces.'),
      'TimeRangeType?': type("'TraceId' | 'Event'").describe(
        'A parameter to indicate whether to query trace summaries by TraceId or Event time.',
      ),
      'Sampling?': type('boolean').describe(
        'Set to <code>true</code> to get summaries for only a subset of available traces.',
      ),
      'SamplingStrategy?': type({
        'Name?': type(SamplingStrategyNameSchema).and(
          type('unknown').describe('The name of a sampling rule.'),
        ),
        'Value?': type(NullableDoubleSchema).and(
          type('unknown').describe('The value of a sampling rule.'),
        ),
      }).describe('The name and value of a sampling rule to apply to a trace summary.'),
      'FilterExpression?': type('string').describe(
        'Specify a filter expression to retrieve trace summaries for services or requests that meet certain requirements.',
      ),
      'NextToken?': type('string').describe(
        'Specify the pagination token returned by a previous request to retrieve the next page of results.',
      ),
    })['~standard'],
  },
  response: { '~standard': GetTraceSummariesResultSchema['~standard'] },
})

export const postListResourcePoliciesHandler = defineHandler({
  query: { '~standard': type({ 'NextToken?': 'string' })['~standard'] },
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
      'NextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('Not currently supported.'),
    })['~standard'],
  },
  response: { '~standard': ListResourcePoliciesResultSchema['~standard'] },
})

export const postListTagsForResourceHandler = defineHandler({
  query: { '~standard': type({ 'NextToken?': 'string' })['~standard'] },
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
      ResourceARN: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1011 || ctx.mustBe('at most 1011 characters'))
        .describe('The Amazon Resource Number (ARN) of an X-Ray group or sampling rule.'),
      'NextToken?': type('string').describe(
        'A pagination token. If multiple pages of results are returned, use the <code>NextToken</code> value returned with the current page of results as the value of this parameter to get the next page of results.',
      ),
    })['~standard'],
  },
  response: { '~standard': ListTagsForResourceResponseSchema['~standard'] },
})

export const postPutEncryptionConfigHandler = defineHandler({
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
      'KeyId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 3000 || ctx.mustBe('at most 3000 characters'))
        .describe(
          '<p>An Amazon Web Services KMS key in one of the following formats:</p> <ul> <li> <p> <b>Alias</b> - The name of the key. For example, <code>alias/MyKey</code>.</p> </li> <li> <p> <b>Key ID</b> - The KMS key ID of the key. For example, <code>ae4aa6d49-a4d8-9df9-a475-4ff6d7898456</code>. Amazon Web Services X-Ray does not support asymmetric KMS keys.</p> </li> <li> <p> <b>ARN</b> - The full Amazon Resource Name of the key ID or alias. For example, <code>arn:aws:kms:us-east-2:123456789012:key/ae4aa6d49-a4d8-9df9-a475-4ff6d7898456</code>. Use this format to specify a key in a different account.</p> </li> </ul> <p>Omit this key if you set <code>Type</code> to <code>NONE</code>.</p>',
        ),
      Type: type("'NONE' | 'KMS'").describe(
        'The type of encryption. Set to <code>KMS</code> to use your own key for encryption. Set to <code>NONE</code> for default encryption.',
      ),
    })['~standard'],
  },
  response: { '~standard': PutEncryptionConfigResultSchema['~standard'] },
})

export const postPutResourcePolicyHandler = defineHandler({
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
      PolicyName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe(
          'The name of the resource policy. Must be unique within a specific Amazon Web Services account.',
        ),
      PolicyDocument: type('string').describe(
        'The resource policy document, which can be up to 5kb in size.',
      ),
      'PolicyRevisionId?': type('string').describe(
        '<p>Specifies a specific policy revision, to ensure an atomic create operation. By default the resource policy is created if it does not exist, or updated with an incremented revision id. The revision id is unique to each policy in the account.</p> <p>If the policy revision id does not match the latest revision id, the operation will fail with an <code>InvalidPolicyRevisionIdException</code> exception. You can also provide a <code>PolicyRevisionId</code> of 0. In this case, the operation will fail with an <code>InvalidPolicyRevisionIdException</code> exception if a resource policy with the same name already exists. </p>',
      ),
      'BypassPolicyLockoutCheck?': type('boolean').describe(
        '<p>A flag to indicate whether to bypass the resource policy lockout safety check.</p> <important> <p>Setting this value to true increases the risk that the policy becomes unmanageable. Do not set this value to true indiscriminately.</p> </important> <p>Use this parameter only when you include a policy in the request and you intend to prevent the principal that is making the request from making a subsequent <code>PutResourcePolicy</code> request.</p> <p>The default value is false.</p>',
      ),
    })['~standard'],
  },
  response: { '~standard': PutResourcePolicyResultSchema['~standard'] },
})

export const postTelemetryRecordsHandler = defineHandler({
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
      TelemetryRecords: type(TelemetryRecordSchema).array().describe('<p/>'),
      'EC2InstanceId?': type('string')
        .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
        .describe('<p/>'),
      'Hostname?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('<p/>'),
      'ResourceARN?': type('string')
        .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
        .describe('<p/>'),
    })['~standard'],
  },
  response: { '~standard': PutTelemetryRecordsResultSchema['~standard'] },
})

export const postTraceSegmentsHandler = defineHandler({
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
      TraceSegmentDocuments: type(TraceSegmentDocumentSchema)
        .array()
        .describe(
          'A string containing a JSON document defining one or more segments or subsegments.',
        ),
    })['~standard'],
  },
  response: { '~standard': PutTraceSegmentsResultSchema['~standard'] },
})

export const postTagResourceHandler = defineHandler({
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
      ResourceARN: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1011 || ctx.mustBe('at most 1011 characters'))
        .describe('The Amazon Resource Number (ARN) of an X-Ray group or sampling rule.'),
      Tags: type(type(TagSchema).array())
        .and(type('0 <= unknown[] <= 200'))
        .describe(
          '<p>A map that contains one or more tag keys and tag values to attach to an X-Ray group or sampling rule. For more information about ways to use tags, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services resources</a> in the <i>Amazon Web Services General Reference</i>.</p> <p>The following restrictions apply to tags:</p> <ul> <li> <p>Maximum number of user-applied tags per resource: 50</p> </li> <li> <p>Maximum tag key length: 128 Unicode characters</p> </li> <li> <p>Maximum tag value length: 256 Unicode characters</p> </li> <li> <p>Valid values for key and value: a-z, A-Z, 0-9, space, and the following characters: _ . : / = + - and @</p> </li> <li> <p>Tag keys and values are case sensitive.</p> </li> <li> <p>Don\'t use <code>aws:</code> as a prefix for keys; it\'s reserved for Amazon Web Services use. You cannot edit or delete system tags.</p> </li> </ul>',
        ),
    })['~standard'],
  },
  response: { '~standard': TagResourceResponseSchema['~standard'] },
})

export const postUntagResourceHandler = defineHandler({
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
      ResourceARN: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1011 || ctx.mustBe('at most 1011 characters'))
        .describe('The Amazon Resource Number (ARN) of an X-Ray group or sampling rule.'),
      TagKeys: type(type(TagKeySchema).array())
        .and(type('0 <= unknown[] <= 200'))
        .describe(
          'Keys for one or more tags that you want to remove from an X-Ray group or sampling rule.',
        ),
    })['~standard'],
  },
  response: { '~standard': UntagResourceResponseSchema['~standard'] },
})

export const postUpdateGroupHandler = defineHandler({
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
      'GroupName?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
        .describe('The case-sensitive name of the group.'),
      'GroupARN?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 400 || ctx.mustBe('at most 400 characters'))
        .describe('The ARN that was generated upon creation.'),
      'FilterExpression?': type('string').describe(
        'The updated filter expression defining criteria by which to group traces.',
      ),
      'InsightsConfiguration?': type({
        'InsightsEnabled?': type(NullableBooleanSchema).and(
          type('unknown').describe(
            'Set the InsightsEnabled value to true to enable insights or false to disable insights.',
          ),
        ),
        'NotificationsEnabled?': type(NullableBooleanSchema).and(
          type('unknown').describe(
            'Set the NotificationsEnabled value to true to enable insights notifications. Notifications can only be enabled on a group with InsightsEnabled set to true.',
          ),
        ),
      }).describe('The structure containing configurations related to insights.'),
    })['~standard'],
  },
  response: { '~standard': UpdateGroupResultSchema['~standard'] },
})

export const postUpdateSamplingRuleHandler = defineHandler({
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
      SamplingRuleUpdate: type({
        'RuleName?': type(RuleNameSchema).and(
          type('unknown').describe(
            'The name of the sampling rule. Specify a rule by either name or ARN, but not both.',
          ),
        ),
        'RuleARN?': type(StringSchema).and(
          type('unknown').describe(
            'The ARN of the sampling rule. Specify a rule by either name or ARN, but not both.',
          ),
        ),
        'ResourceARN?': type(ResourceARNSchema).and(
          type('unknown').describe(
            'Matches the ARN of the Amazon Web Services resource on which the service runs.',
          ),
        ),
        'Priority?': type(NullableIntegerSchema).and(
          type('unknown').describe('The priority of the sampling rule.'),
        ),
        'FixedRate?': type(NullableDoubleSchema).and(
          type('unknown').describe(
            'The percentage of matching requests to instrument, after the reservoir is exhausted.',
          ),
        ),
        'ReservoirSize?': type(NullableIntegerSchema).and(
          type('unknown').describe(
            'A fixed number of matching requests to instrument per second, prior to applying the fixed rate. The reservoir is not used directly by services, but applies to all services using the rule collectively.',
          ),
        ),
        'Host?': type(HostSchema).and(
          type('unknown').describe('Matches the hostname from a request URL.'),
        ),
        'ServiceName?': type(ServiceNameSchema).and(
          type('unknown').describe(
            'Matches the <code>name</code> that the service uses to identify itself in segments.',
          ),
        ),
        'ServiceType?': type(ServiceTypeSchema).and(
          type('unknown').describe(
            'Matches the <code>origin</code> that the service uses to identify its type in segments.',
          ),
        ),
        'HTTPMethod?': type(HTTPMethodSchema).and(
          type('unknown').describe('Matches the HTTP method of a request.'),
        ),
        'URLPath?': type(URLPathSchema).and(
          type('unknown').describe('Matches the path from a request URL.'),
        ),
        'Attributes?': type(AttributeMapSchema).and(
          type('unknown').describe('Matches attributes derived from the request.'),
        ),
      }).describe("A document specifying changes to a sampling rule's configuration."),
    })['~standard'],
  },
  response: { '~standard': UpdateSamplingRuleResultSchema['~standard'] },
})
