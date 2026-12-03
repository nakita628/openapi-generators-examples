import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const TraceIdSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35))

export type TraceId = v.InferOutput<typeof TraceIdSchema>

export const NullableDoubleSchema = v.number()

export type NullableDouble = v.InferOutput<typeof NullableDoubleSchema>

export const NullableBooleanSchema = v.boolean()

export type NullableBoolean = v.InferOutput<typeof NullableBooleanSchema>

export const SegmentIdSchema = v.string()

export type SegmentId = v.InferOutput<typeof SegmentIdSchema>

export const SegmentDocumentSchema = v.pipe(v.string(), v.minCodePoints(1))

export type SegmentDocument = v.InferOutput<typeof SegmentDocumentSchema>

export const SegmentSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.intersect([SegmentIdSchema, v.pipe(v.any(), v.description("The segment's ID."))]),
      Document: v.intersect([
        SegmentDocumentSchema,
        v.pipe(v.any(), v.description('The segment document.')),
      ]),
    }),
  ),
  v.description(
    '<p>A segment from a trace that has been ingested by the X-Ray service. The segment can be compiled from documents uploaded with <a href="https://docs.aws.amazon.com/xray/latest/api/API_PutTraceSegments.html">PutTraceSegments</a>, or an <code>inferred</code> segment for a downstream service, generated from a subsegment sent by the service that called it.</p> <p>For the full segment document schema, see <a href="https://docs.aws.amazon.com/xray/latest/devguide/xray-api-segmentdocuments.html">Amazon Web Services X-Ray Segment Documents</a> in the <i>Amazon Web Services X-Ray Developer Guide</i>.</p>',
  ),
)

export type Segment = v.InferOutput<typeof SegmentSchema>

export const SegmentListSchema = v.array(SegmentSchema)

export type SegmentList = v.InferOutput<typeof SegmentListSchema>

export const TraceSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.intersect([
        TraceIdSchema,
        v.pipe(
          v.any(),
          v.description(
            "The unique identifier for the request that generated the trace's segments and subsegments.",
          ),
        ),
      ]),
      Duration: v.intersect([
        NullableDoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            'The length of time in seconds between the start time of the root segment and the end time of the last segment that completed.',
          ),
        ),
      ]),
      LimitExceeded: v.intersect([
        NullableBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'LimitExceeded is set to true when the trace has exceeded the <code>Trace document size</code> limit. For more information about this limit and other X-Ray limits and quotas, see <a href="https://docs.aws.amazon.com/general/latest/gr/xray.html">Amazon Web Services X-Ray endpoints and quotas</a>.',
          ),
        ),
      ]),
      Segments: v.intersect([
        SegmentListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Segment documents for the segments and subsegments that comprise the trace.',
          ),
        ),
      ]),
    }),
  ),
  v.description('A collection of segment documents with matching trace IDs.'),
)

export type Trace = v.InferOutput<typeof TraceSchema>

export const TraceListSchema = v.array(TraceSchema)

export type TraceList = v.InferOutput<typeof TraceListSchema>

export const UnprocessedTraceIdListSchema = v.array(TraceIdSchema)

export type UnprocessedTraceIdList = v.InferOutput<typeof UnprocessedTraceIdListSchema>

export const StringSchema = v.string()

export type String = v.InferOutput<typeof StringSchema>

export const BatchGetTracesResultSchema = v.partial(
  v.object({
    Traces: v.intersect([
      TraceListSchema,
      v.pipe(v.any(), v.description('Full traces for the specified requests.')),
    ]),
    UnprocessedTraceIds: v.intersect([
      UnprocessedTraceIdListSchema,
      v.pipe(v.any(), v.description("Trace IDs of requests that haven't been processed.")),
    ]),
    NextToken: v.intersect([StringSchema, v.pipe(v.any(), v.description('Pagination token.'))]),
  }),
)

export type BatchGetTracesResult = v.InferOutput<typeof BatchGetTracesResultSchema>

export const InvalidRequestExceptionSchema = v.any()

export type InvalidRequestException = v.InferOutput<typeof InvalidRequestExceptionSchema>

export const ThrottledExceptionSchema = v.any()

export type ThrottledException = v.InferOutput<typeof ThrottledExceptionSchema>

export const InsightsConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      InsightsEnabled: v.intersect([
        NullableBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Set the InsightsEnabled value to true to enable insights or false to disable insights.',
          ),
        ),
      ]),
      NotificationsEnabled: v.intersect([
        NullableBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Set the NotificationsEnabled value to true to enable insights notifications. Notifications can only be enabled on a group with InsightsEnabled set to true.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The structure containing configurations related to insights.'),
)

export type InsightsConfiguration = v.InferOutput<typeof InsightsConfigurationSchema>

export const GroupSchema = v.pipe(
  v.partial(
    v.object({
      GroupName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The unique case-sensitive name of the group.')),
      ]),
      GroupARN: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the group generated based on the GroupName.',
          ),
        ),
      ]),
      FilterExpression: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The filter expression defining the parameters to include traces.'),
        ),
      ]),
      InsightsConfiguration: v.intersect([
        InsightsConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The structure containing configurations related to insights.</p> <ul> <li> <p>The InsightsEnabled boolean can be set to true to enable insights for the group or false to disable insights for the group.</p> </li> <li> <p>The NotificationsEnabled boolean can be set to true to enable insights notifications through Amazon EventBridge for the group.</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.description('Details and metadata for a group.'),
)

export type Group = v.InferOutput<typeof GroupSchema>

export const CreateGroupResultSchema = v.partial(
  v.object({
    Group: v.intersect([
      GroupSchema,
      v.pipe(
        v.any(),
        v.description(
          'The group that was created. Contains the name of the group that was created, the Amazon Resource Name (ARN) of the group that was generated based on the group name, the filter expression, and the insight configuration that was assigned to the group.',
        ),
      ),
    ]),
  }),
)

export type CreateGroupResult = v.InferOutput<typeof CreateGroupResultSchema>

export const TagKeySchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256))

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.object({
    Key: v.intersect([
      TagKeySchema,
      v.pipe(
        v.any(),
        v.description(
          'A tag key, such as <code>Stage</code> or <code>Name</code>. A tag key cannot be empty. The key can be a maximum of 128 characters, and can contain only Unicode letters, numbers, or separators, or the following special characters: <code>+ - = . _ : /</code> ',
        ),
      ),
    ]),
    Value: v.intersect([
      TagValueSchema,
      v.pipe(
        v.any(),
        v.description(
          'An optional tag value, such as <code>Production</code> or <code>test-only</code>. The value can be a maximum of 255 characters, and contain only Unicode letters, numbers, or separators, or the following special characters: <code>+ - = . _ : /</code> ',
        ),
      ),
    ]),
  }),
  v.description(
    '<p>A map that contains tag keys and tag values to attach to an Amazon Web Services X-Ray group or sampling rule. For more information about ways to use tags, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services resources</a> in the <i>Amazon Web Services General Reference</i>.</p> <p>The following restrictions apply to tags:</p> <ul> <li> <p>Maximum number of user-applied tags per resource: 50</p> </li> <li> <p>Tag keys and values are case sensitive.</p> </li> <li> <p>Don\'t use <code>aws:</code> as a prefix for keys; it\'s reserved for Amazon Web Services use. You cannot edit or delete system tags.</p> </li> </ul>',
  ),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const RuleNameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32))

export type RuleName = v.InferOutput<typeof RuleNameSchema>

export const ResourceARNSchema = v.pipe(v.string(), v.maxCodePoints(500))

export type ResourceARN = v.InferOutput<typeof ResourceARNSchema>

export const PrioritySchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(9999))

export type Priority = v.InferOutput<typeof PrioritySchema>

export const FixedRateSchema = v.pipe(v.number(), v.minValue(0), v.maxValue(1))

export type FixedRate = v.InferOutput<typeof FixedRateSchema>

export const ReservoirSizeSchema = v.pipe(v.number(), v.integer(), v.minValue(0))

export type ReservoirSize = v.InferOutput<typeof ReservoirSizeSchema>

export const ServiceNameSchema = v.pipe(v.string(), v.maxCodePoints(64))

export type ServiceName = v.InferOutput<typeof ServiceNameSchema>

export const ServiceTypeSchema = v.pipe(v.string(), v.maxCodePoints(64))

export type ServiceType = v.InferOutput<typeof ServiceTypeSchema>

export const HostSchema = v.pipe(v.string(), v.maxCodePoints(64))

export type Host = v.InferOutput<typeof HostSchema>

export const HTTPMethodSchema = v.pipe(v.string(), v.maxCodePoints(10))

export type HTTPMethod = v.InferOutput<typeof HTTPMethodSchema>

export const URLPathSchema = v.pipe(v.string(), v.maxCodePoints(128))

export type URLPath = v.InferOutput<typeof URLPathSchema>

export const VersionSchema = v.pipe(v.number(), v.integer(), v.minValue(1))

export type Version = v.InferOutput<typeof VersionSchema>

export const AttributeValueSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32))

export type AttributeValue = v.InferOutput<typeof AttributeValueSchema>

export const AttributeMapSchema = v.record(v.string(), AttributeValueSchema)

export type AttributeMap = v.InferOutput<typeof AttributeMapSchema>

export const SamplingRuleSchema = v.pipe(
  v.object({
    RuleName: v.optional(
      v.intersect([
        RuleNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the sampling rule. Specify a rule by either name or ARN, but not both.',
          ),
        ),
      ]),
    ),
    RuleARN: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of the sampling rule. Specify a rule by either name or ARN, but not both.',
          ),
        ),
      ]),
    ),
    ResourceARN: v.intersect([
      ResourceARNSchema,
      v.pipe(
        v.any(),
        v.description(
          'Matches the ARN of the Amazon Web Services resource on which the service runs.',
        ),
      ),
    ]),
    Priority: v.intersect([
      PrioritySchema,
      v.pipe(v.any(), v.description('The priority of the sampling rule.')),
    ]),
    FixedRate: v.intersect([
      FixedRateSchema,
      v.pipe(
        v.any(),
        v.description(
          'The percentage of matching requests to instrument, after the reservoir is exhausted.',
        ),
      ),
    ]),
    ReservoirSize: v.intersect([
      ReservoirSizeSchema,
      v.pipe(
        v.any(),
        v.description(
          'A fixed number of matching requests to instrument per second, prior to applying the fixed rate. The reservoir is not used directly by services, but applies to all services using the rule collectively.',
        ),
      ),
    ]),
    ServiceName: v.intersect([
      ServiceNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'Matches the <code>name</code> that the service uses to identify itself in segments.',
        ),
      ),
    ]),
    ServiceType: v.intersect([
      ServiceTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Matches the <code>origin</code> that the service uses to identify its type in segments.',
        ),
      ),
    ]),
    Host: v.intersect([
      HostSchema,
      v.pipe(v.any(), v.description('Matches the hostname from a request URL.')),
    ]),
    HTTPMethod: v.intersect([
      HTTPMethodSchema,
      v.pipe(v.any(), v.description('Matches the HTTP method of a request.')),
    ]),
    URLPath: v.intersect([
      URLPathSchema,
      v.pipe(v.any(), v.description('Matches the path from a request URL.')),
    ]),
    Version: v.intersect([
      VersionSchema,
      v.pipe(v.any(), v.description('The version of the sampling rule format (<code>1</code>).')),
    ]),
    Attributes: v.optional(
      v.intersect([
        AttributeMapSchema,
        v.pipe(v.any(), v.description('Matches attributes derived from the request.')),
      ]),
    ),
  }),
  v.description(
    "A sampling rule that services use to decide whether to instrument a request. Rule fields can match properties of the service, or properties of a request. The service can ignore rules that don't match its properties.",
  ),
)

export type SamplingRule = v.InferOutput<typeof SamplingRuleSchema>

export const TimestampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const SamplingRuleRecordSchema = v.pipe(
  v.partial(
    v.object({
      SamplingRule: v.intersect([
        SamplingRuleSchema,
        v.pipe(v.any(), v.description('The sampling rule.')),
      ]),
      CreatedAt: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('When the rule was created.')),
      ]),
      ModifiedAt: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('When the rule was last modified.')),
      ]),
    }),
  ),
  v.description(
    'A <a href="https://docs.aws.amazon.com/xray/latest/api/API_SamplingRule.html">SamplingRule</a> and its metadata.',
  ),
)

export type SamplingRuleRecord = v.InferOutput<typeof SamplingRuleRecordSchema>

export const CreateSamplingRuleResultSchema = v.partial(
  v.object({
    SamplingRuleRecord: v.intersect([
      SamplingRuleRecordSchema,
      v.pipe(v.any(), v.description('The saved rule definition and metadata.')),
    ]),
  }),
)

export type CreateSamplingRuleResult = v.InferOutput<typeof CreateSamplingRuleResultSchema>

export const RuleLimitExceededExceptionSchema = v.any()

export type RuleLimitExceededException = v.InferOutput<typeof RuleLimitExceededExceptionSchema>

export const DeleteGroupResultSchema = v.partial(v.object({}))

export type DeleteGroupResult = v.InferOutput<typeof DeleteGroupResultSchema>

export const DeleteResourcePolicyResultSchema = v.partial(v.object({}))

export type DeleteResourcePolicyResult = v.InferOutput<typeof DeleteResourcePolicyResultSchema>

export const InvalidPolicyRevisionIdExceptionSchema = v.any()

export type InvalidPolicyRevisionIdException = v.InferOutput<
  typeof InvalidPolicyRevisionIdExceptionSchema
>

export const DeleteSamplingRuleResultSchema = v.partial(
  v.object({
    SamplingRuleRecord: v.intersect([
      SamplingRuleRecordSchema,
      v.pipe(v.any(), v.description('The deleted rule definition and metadata.')),
    ]),
  }),
)

export type DeleteSamplingRuleResult = v.InferOutput<typeof DeleteSamplingRuleResultSchema>

export const EncryptionStatusSchema = v.picklist(['UPDATING', 'ACTIVE'])

export type EncryptionStatus = v.InferOutput<typeof EncryptionStatusSchema>

export const EncryptionTypeSchema = v.picklist(['NONE', 'KMS'])

export type EncryptionType = v.InferOutput<typeof EncryptionTypeSchema>

export const EncryptionConfigSchema = v.pipe(
  v.partial(
    v.object({
      KeyId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ID of the KMS key used for encryption, if applicable.')),
      ]),
      Status: v.intersect([
        EncryptionStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The encryption status. While the status is <code>UPDATING</code>, X-Ray may encrypt data with a combination of the new and old settings.',
          ),
        ),
      ]),
      Type: v.intersect([
        EncryptionTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of encryption. Set to <code>KMS</code> for encryption with KMS keys. Set to <code>NONE</code> for default encryption.',
          ),
        ),
      ]),
    }),
  ),
  v.description('A configuration document that specifies encryption configuration settings.'),
)

export type EncryptionConfig = v.InferOutput<typeof EncryptionConfigSchema>

export const GetEncryptionConfigResultSchema = v.partial(
  v.object({
    EncryptionConfig: v.intersect([
      EncryptionConfigSchema,
      v.pipe(v.any(), v.description('The encryption configuration document.')),
    ]),
  }),
)

export type GetEncryptionConfigResult = v.InferOutput<typeof GetEncryptionConfigResultSchema>

export const GetGroupResultSchema = v.partial(
  v.object({
    Group: v.intersect([
      GroupSchema,
      v.pipe(
        v.any(),
        v.description(
          'The group that was requested. Contains the name of the group, the ARN of the group, the filter expression, and the insight configuration assigned to the group.',
        ),
      ),
    ]),
  }),
)

export type GetGroupResult = v.InferOutput<typeof GetGroupResultSchema>

export const GroupSummarySchema = v.pipe(
  v.partial(
    v.object({
      GroupName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The unique case-sensitive name of the group.')),
      ]),
      GroupARN: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ARN of the group generated based on the GroupName.')),
      ]),
      FilterExpression: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The filter expression defining the parameters to include traces.'),
        ),
      ]),
      InsightsConfiguration: v.intersect([
        InsightsConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The structure containing configurations related to insights.</p> <ul> <li> <p>The InsightsEnabled boolean can be set to true to enable insights for the group or false to disable insights for the group.</p> </li> <li> <p>The NotificationsEnabled boolean can be set to true to enable insights notifications. Notifications can only be enabled on a group with InsightsEnabled set to true.</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.description('Details for a group without metadata.'),
)

export type GroupSummary = v.InferOutput<typeof GroupSummarySchema>

export const GroupSummaryListSchema = v.array(GroupSummarySchema)

export type GroupSummaryList = v.InferOutput<typeof GroupSummaryListSchema>

export const GetGroupsResultSchema = v.partial(
  v.object({
    Groups: v.intersect([
      GroupSummaryListSchema,
      v.pipe(v.any(), v.description('The collection of all active groups.')),
    ]),
    NextToken: v.intersect([StringSchema, v.pipe(v.any(), v.description('Pagination token.'))]),
  }),
)

export type GetGroupsResult = v.InferOutput<typeof GetGroupsResultSchema>

export const InsightIdSchema = v.pipe(
  v.string(),
  v.regex(
    /[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-5][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}/,
  ),
)

export type InsightId = v.InferOutput<typeof InsightIdSchema>

export const GroupARNSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(400))

export type GroupARN = v.InferOutput<typeof GroupARNSchema>

export const GroupNameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32))

export type GroupName = v.InferOutput<typeof GroupNameSchema>

export const ServiceNamesSchema = v.array(StringSchema)

export type ServiceNames = v.InferOutput<typeof ServiceNamesSchema>

export const ServiceIdSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([StringSchema, v.pipe(v.any(), v.description('<p/>'))]),
      Names: v.intersect([ServiceNamesSchema, v.pipe(v.any(), v.description('<p/>'))]),
      AccountId: v.intersect([StringSchema, v.pipe(v.any(), v.description('<p/>'))]),
      Type: v.intersect([StringSchema, v.pipe(v.any(), v.description('<p/>'))]),
    }),
  ),
  v.description('<p/>'),
)

export type ServiceId = v.InferOutput<typeof ServiceIdSchema>

export const InsightCategorySchema = v.literal('FAULT')

export type InsightCategory = v.InferOutput<typeof InsightCategorySchema>

export const InsightCategoryListSchema = v.array(InsightCategorySchema)

export type InsightCategoryList = v.InferOutput<typeof InsightCategoryListSchema>

export const InsightStateSchema = v.picklist(['ACTIVE', 'CLOSED'])

export type InsightState = v.InferOutput<typeof InsightStateSchema>

export const InsightSummaryTextSchema = v.string()

export type InsightSummaryText = v.InferOutput<typeof InsightSummaryTextSchema>

export const NullableLongSchema = v.pipe(v.number(), v.integer())

export type NullableLong = v.InferOutput<typeof NullableLongSchema>

export const RequestImpactStatisticsSchema = v.pipe(
  v.partial(
    v.object({
      FaultCount: v.intersect([
        NullableLongSchema,
        v.pipe(v.any(), v.description('The number of requests that have resulted in a fault,')),
      ]),
      OkCount: v.intersect([
        NullableLongSchema,
        v.pipe(v.any(), v.description('The number of successful requests.')),
      ]),
      TotalCount: v.intersect([
        NullableLongSchema,
        v.pipe(v.any(), v.description('The total number of requests to the service.')),
      ]),
    }),
  ),
  v.description('Statistics that describe how the incident has impacted a service.'),
)

export type RequestImpactStatistics = v.InferOutput<typeof RequestImpactStatisticsSchema>

export const AnomalousServiceSchema = v.pipe(
  v.partial(v.object({ ServiceId: ServiceIdSchema })),
  v.description('The service within the service graph that has anomalously high fault rates. '),
)

export type AnomalousService = v.InferOutput<typeof AnomalousServiceSchema>

export const AnomalousServiceListSchema = v.array(AnomalousServiceSchema)

export type AnomalousServiceList = v.InferOutput<typeof AnomalousServiceListSchema>

export const InsightSchema = v.pipe(
  v.partial(
    v.object({
      InsightId: v.intersect([
        InsightIdSchema,
        v.pipe(v.any(), v.description('The insights unique identifier. ')),
      ]),
      GroupARN: v.intersect([
        GroupARNSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the group that the insight belongs to.'),
        ),
      ]),
      GroupName: v.intersect([
        GroupNameSchema,
        v.pipe(v.any(), v.description('The name of the group that the insight belongs to.')),
      ]),
      RootCauseServiceId: ServiceIdSchema,
      Categories: v.intersect([
        InsightCategoryListSchema,
        v.pipe(
          v.any(),
          v.description('The categories that label and describe the type of insight.'),
        ),
      ]),
      State: v.intersect([
        InsightStateSchema,
        v.pipe(v.any(), v.description('The current state of the insight.')),
      ]),
      StartTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time, in Unix seconds, at which the insight began.')),
      ]),
      EndTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time, in Unix seconds, at which the insight ended.')),
      ]),
      Summary: v.intersect([
        InsightSummaryTextSchema,
        v.pipe(v.any(), v.description('A brief description of the insight.')),
      ]),
      ClientRequestImpactStatistics: v.intersect([
        RequestImpactStatisticsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The impact statistics of the client side service. This includes the number of requests to the client service and whether the requests were faults or okay.',
          ),
        ),
      ]),
      RootCauseServiceRequestImpactStatistics: v.intersect([
        RequestImpactStatisticsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The impact statistics of the root cause service. This includes the number of requests to the client service and whether the requests were faults or okay.',
          ),
        ),
      ]),
      TopAnomalousServices: v.intersect([
        AnomalousServiceListSchema,
        v.pipe(
          v.any(),
          v.description('The service within the insight that is most impacted by the incident.'),
        ),
      ]),
    }),
  ),
  v.description(
    'When fault rates go outside of the expected range, X-Ray creates an insight. Insights tracks emergent issues within your applications.',
  ),
)

export type Insight = v.InferOutput<typeof InsightSchema>

export const GetInsightResultSchema = v.partial(
  v.object({
    Insight: v.intersect([
      InsightSchema,
      v.pipe(v.any(), v.description('The summary information of an insight.')),
    ]),
  }),
)

export type GetInsightResult = v.InferOutput<typeof GetInsightResultSchema>

export const EventSummaryTextSchema = v.string()

export type EventSummaryText = v.InferOutput<typeof EventSummaryTextSchema>

export const InsightEventSchema = v.pipe(
  v.partial(
    v.object({
      Summary: v.intersect([
        EventSummaryTextSchema,
        v.pipe(v.any(), v.description('A brief description of the event.')),
      ]),
      EventTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The time, in Unix seconds, at which the event was recorded.'),
        ),
      ]),
      ClientRequestImpactStatistics: v.intersect([
        RequestImpactStatisticsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The impact statistics of the client side service. This includes the number of requests to the client service and whether the requests were faults or okay.',
          ),
        ),
      ]),
      RootCauseServiceRequestImpactStatistics: v.intersect([
        RequestImpactStatisticsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The impact statistics of the root cause service. This includes the number of requests to the client service and whether the requests were faults or okay.',
          ),
        ),
      ]),
      TopAnomalousServices: v.intersect([
        AnomalousServiceListSchema,
        v.pipe(
          v.any(),
          v.description('The service during the event that is most impacted by the incident.'),
        ),
      ]),
    }),
  ),
  v.description(
    'X-Ray reevaluates insights periodically until they are resolved, and records each intermediate state in an event. You can review incident events in the Impact Timeline on the Inspect page in the X-Ray console.',
  ),
)

export type InsightEvent = v.InferOutput<typeof InsightEventSchema>

export const InsightEventListSchema = v.array(InsightEventSchema)

export type InsightEventList = v.InferOutput<typeof InsightEventListSchema>

export const TokenSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000))

export type Token = v.InferOutput<typeof TokenSchema>

export const GetInsightEventsResultSchema = v.partial(
  v.object({
    InsightEvents: v.intersect([
      InsightEventListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A detailed description of the event. This includes the time of the event, client and root cause impact statistics, and the top anomalous service at the time of the event.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      TokenSchema,
      v.pipe(v.any(), v.description('Use this token to retrieve the next page of insight events.')),
    ]),
  }),
)

export type GetInsightEventsResult = v.InferOutput<typeof GetInsightEventsResultSchema>

export const NullableIntegerSchema = v.pipe(v.number(), v.integer())

export type NullableInteger = v.InferOutput<typeof NullableIntegerSchema>

export const InsightImpactGraphEdgeSchema = v.pipe(
  v.partial(
    v.object({
      ReferenceId: v.intersect([
        NullableIntegerSchema,
        v.pipe(v.any(), v.description('Identifier of the edge. Unique within a service map.')),
      ]),
    }),
  ),
  v.description('The connection between two service in an insight impact graph.'),
)

export type InsightImpactGraphEdge = v.InferOutput<typeof InsightImpactGraphEdgeSchema>

export const InsightImpactGraphEdgeListSchema = v.array(InsightImpactGraphEdgeSchema)

export type InsightImpactGraphEdgeList = v.InferOutput<typeof InsightImpactGraphEdgeListSchema>

export const InsightImpactGraphServiceSchema = v.pipe(
  v.partial(
    v.object({
      ReferenceId: v.intersect([
        NullableIntegerSchema,
        v.pipe(
          v.any(),
          v.description('Identifier for the service. Unique within the service map.'),
        ),
      ]),
      Type: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Identifier for the service. Unique within the service map.</p> <ul> <li> <p>Amazon Web Services Resource - The type of an Amazon Web Services resource. For example, AWS::EC2::Instance for an application running on Amazon EC2 or AWS::DynamoDB::Table for an Amazon DynamoDB table that the application used. </p> </li> <li> <p>Amazon Web Services Service - The type of an Amazon Web Services service. For example, AWS::DynamoDB for downstream calls to Amazon DynamoDB that didn't target a specific table. </p> </li> <li> <p>Amazon Web Services Service - The type of an Amazon Web Services service. For example, AWS::DynamoDB for downstream calls to Amazon DynamoDB that didn't target a specific table. </p> </li> <li> <p>remote - A downstream service of indeterminate type.</p> </li> </ul>",
          ),
        ),
      ]),
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The canonical name of the service.')),
      ]),
      Names: v.intersect([
        ServiceNamesSchema,
        v.pipe(
          v.any(),
          v.description('A list of names for the service, including the canonical name.'),
        ),
      ]),
      AccountId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('Identifier of the Amazon Web Services account in which the service runs.'),
        ),
      ]),
      Edges: v.intersect([
        InsightImpactGraphEdgeListSchema,
        v.pipe(v.any(), v.description('Connections to downstream services.')),
      ]),
    }),
  ),
  v.description(
    'Information about an application that processed requests, users that made requests, or downstream services, resources, and applications that an application used. ',
  ),
)

export type InsightImpactGraphService = v.InferOutput<typeof InsightImpactGraphServiceSchema>

export const InsightImpactGraphServiceListSchema = v.array(InsightImpactGraphServiceSchema)

export type InsightImpactGraphServiceList = v.InferOutput<
  typeof InsightImpactGraphServiceListSchema
>

export const GetInsightImpactGraphResultSchema = v.partial(
  v.object({
    InsightId: v.intersect([
      InsightIdSchema,
      v.pipe(v.any(), v.description("The insight's unique identifier.")),
    ]),
    StartTime: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The provided start time.')),
    ]),
    EndTime: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The provided end time. ')),
    ]),
    ServiceGraphStartTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('The time, in Unix seconds, at which the service graph started.'),
      ),
    ]),
    ServiceGraphEndTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('The time, in Unix seconds, at which the service graph ended.'),
      ),
    ]),
    Services: v.intersect([
      InsightImpactGraphServiceListSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Web Services instrumented services related to the insight.'),
      ),
    ]),
    NextToken: v.intersect([TokenSchema, v.pipe(v.any(), v.description('Pagination token.'))]),
  }),
)

export type GetInsightImpactGraphResult = v.InferOutput<typeof GetInsightImpactGraphResultSchema>

export const InsightSummarySchema = v.pipe(
  v.partial(
    v.object({
      InsightId: v.intersect([
        InsightIdSchema,
        v.pipe(v.any(), v.description('The insights unique identifier. ')),
      ]),
      GroupARN: v.intersect([
        GroupARNSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the group that the insight belongs to.'),
        ),
      ]),
      GroupName: v.intersect([
        GroupNameSchema,
        v.pipe(v.any(), v.description('The name of the group that the insight belongs to.')),
      ]),
      RootCauseServiceId: ServiceIdSchema,
      Categories: v.intersect([
        InsightCategoryListSchema,
        v.pipe(
          v.any(),
          v.description(' Categories The categories that label and describe the type of insight.'),
        ),
      ]),
      State: v.intersect([
        InsightStateSchema,
        v.pipe(v.any(), v.description('The current state of the insight.')),
      ]),
      StartTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time, in Unix seconds, at which the insight began.')),
      ]),
      EndTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time, in Unix seconds, at which the insight ended.')),
      ]),
      Summary: v.intersect([
        InsightSummaryTextSchema,
        v.pipe(v.any(), v.description('A brief description of the insight.')),
      ]),
      ClientRequestImpactStatistics: v.intersect([
        RequestImpactStatisticsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The impact statistics of the client side service. This includes the number of requests to the client service and whether the requests were faults or okay. ',
          ),
        ),
      ]),
      RootCauseServiceRequestImpactStatistics: v.intersect([
        RequestImpactStatisticsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The impact statistics of the root cause service. This includes the number of requests to the client service and whether the requests were faults or okay. ',
          ),
        ),
      ]),
      TopAnomalousServices: v.intersect([
        AnomalousServiceListSchema,
        v.pipe(
          v.any(),
          v.description('The service within the insight that is most impacted by the incident.'),
        ),
      ]),
      LastUpdateTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The time, in Unix seconds, that the insight was last updated.'),
        ),
      ]),
    }),
  ),
  v.description('Information that describes an insight.'),
)

export type InsightSummary = v.InferOutput<typeof InsightSummarySchema>

export const InsightSummaryListSchema = v.array(InsightSummarySchema)

export type InsightSummaryList = v.InferOutput<typeof InsightSummaryListSchema>

export const GetInsightSummariesResultSchema = v.partial(
  v.object({
    InsightSummaries: v.intersect([
      InsightSummaryListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The summary of each insight within the group matching the provided filters. The summary contains the InsightID, start and end time, the root cause service, the root cause and client impact statistics, the top anomalous services, and the status of the insight.',
        ),
      ),
    ]),
    NextToken: v.intersect([TokenSchema, v.pipe(v.any(), v.description('Pagination token.'))]),
  }),
)

export type GetInsightSummariesResult = v.InferOutput<typeof GetInsightSummariesResultSchema>

export const SamplingRuleRecordListSchema = v.array(SamplingRuleRecordSchema)

export type SamplingRuleRecordList = v.InferOutput<typeof SamplingRuleRecordListSchema>

export const GetSamplingRulesResultSchema = v.partial(
  v.object({
    SamplingRuleRecords: v.intersect([
      SamplingRuleRecordListSchema,
      v.pipe(v.any(), v.description('Rule definitions and metadata.')),
    ]),
    NextToken: v.intersect([StringSchema, v.pipe(v.any(), v.description('Pagination token.'))]),
  }),
)

export type GetSamplingRulesResult = v.InferOutput<typeof GetSamplingRulesResultSchema>

export const IntegerSchema = v.pipe(v.number(), v.integer())

export type Integer = v.InferOutput<typeof IntegerSchema>

export const SamplingStatisticSummarySchema = v.pipe(
  v.partial(
    v.object({
      RuleName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the sampling rule.')),
      ]),
      Timestamp: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The start time of the reporting window.')),
      ]),
      RequestCount: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The number of requests that matched the rule.')),
      ]),
      BorrowCount: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description('The number of requests recorded with borrowed reservoir quota.'),
        ),
      ]),
      SampledCount: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The number of requests recorded.')),
      ]),
    }),
  ),
  v.description(
    'Aggregated request sampling data for a sampling rule across all services for a 10-second window.',
  ),
)

export type SamplingStatisticSummary = v.InferOutput<typeof SamplingStatisticSummarySchema>

export const SamplingStatisticSummaryListSchema = v.array(SamplingStatisticSummarySchema)

export type SamplingStatisticSummaryList = v.InferOutput<typeof SamplingStatisticSummaryListSchema>

export const GetSamplingStatisticSummariesResultSchema = v.partial(
  v.object({
    SamplingStatisticSummaries: v.intersect([
      SamplingStatisticSummaryListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Information about the number of requests instrumented for each sampling rule.',
        ),
      ),
    ]),
    NextToken: v.intersect([StringSchema, v.pipe(v.any(), v.description('Pagination token.'))]),
  }),
)

export type GetSamplingStatisticSummariesResult = v.InferOutput<
  typeof GetSamplingStatisticSummariesResultSchema
>

export const DoubleSchema = v.number()

export type Double = v.InferOutput<typeof DoubleSchema>

export const SamplingTargetDocumentSchema = v.pipe(
  v.partial(
    v.object({
      RuleName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the sampling rule.')),
      ]),
      FixedRate: v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            'The percentage of matching requests to instrument, after the reservoir is exhausted.',
          ),
        ),
      ]),
      ReservoirQuota: v.intersect([
        NullableIntegerSchema,
        v.pipe(
          v.any(),
          v.description('The number of requests per second that X-Ray allocated for this service.'),
        ),
      ]),
      ReservoirQuotaTTL: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('When the reservoir quota expires.')),
      ]),
      Interval: v.intersect([
        NullableIntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of seconds for the service to wait before getting sampling targets again.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Temporary changes to a sampling rule configuration. To meet the global sampling target for a rule, X-Ray calculates a new reservoir for each service based on the recent sampling results of all services that called <a href="https://docs.aws.amazon.com/xray/latest/api/API_GetSamplingTargets.html">GetSamplingTargets</a>.',
  ),
)

export type SamplingTargetDocument = v.InferOutput<typeof SamplingTargetDocumentSchema>

export const SamplingTargetDocumentListSchema = v.array(SamplingTargetDocumentSchema)

export type SamplingTargetDocumentList = v.InferOutput<typeof SamplingTargetDocumentListSchema>

export const UnprocessedStatisticsSchema = v.pipe(
  v.partial(
    v.object({
      RuleName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the sampling rule.')),
      ]),
      ErrorCode: v.intersect([StringSchema, v.pipe(v.any(), v.description('The error code.'))]),
      Message: v.intersect([StringSchema, v.pipe(v.any(), v.description('The error message.'))]),
    }),
  ),
  v.description(
    'Sampling statistics from a call to <a href="https://docs.aws.amazon.com/xray/latest/api/API_GetSamplingTargets.html">GetSamplingTargets</a> that X-Ray could not process.',
  ),
)

export type UnprocessedStatistics = v.InferOutput<typeof UnprocessedStatisticsSchema>

export const UnprocessedStatisticsListSchema = v.array(UnprocessedStatisticsSchema)

export type UnprocessedStatisticsList = v.InferOutput<typeof UnprocessedStatisticsListSchema>

export const GetSamplingTargetsResultSchema = v.partial(
  v.object({
    SamplingTargetDocuments: v.intersect([
      SamplingTargetDocumentListSchema,
      v.pipe(
        v.any(),
        v.description('Updated rules that the service should use to sample requests.'),
      ),
    ]),
    LastRuleModification: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'The last time a user changed the sampling rule configuration. If the sampling rule configuration changed since the service last retrieved it, the service should call <a href="https://docs.aws.amazon.com/xray/latest/api/API_GetSamplingRules.html">GetSamplingRules</a> to get the latest version.',
        ),
      ),
    ]),
    UnprocessedStatistics: v.intersect([
      UnprocessedStatisticsListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Information about <a href="https://docs.aws.amazon.com/xray/latest/api/API_SamplingStatisticsDocument.html">SamplingStatisticsDocument</a> that X-Ray could not process.',
        ),
      ),
    ]),
  }),
)

export type GetSamplingTargetsResult = v.InferOutput<typeof GetSamplingTargetsResultSchema>

export const ClientIDSchema = v.pipe(v.string(), v.codePoints(24))

export type ClientID = v.InferOutput<typeof ClientIDSchema>

export const RequestCountSchema = v.pipe(v.number(), v.integer(), v.minValue(0))

export type RequestCount = v.InferOutput<typeof RequestCountSchema>

export const SampledCountSchema = v.pipe(v.number(), v.integer(), v.minValue(0))

export type SampledCount = v.InferOutput<typeof SampledCountSchema>

export const BorrowCountSchema = v.pipe(v.number(), v.integer(), v.minValue(0))

export type BorrowCount = v.InferOutput<typeof BorrowCountSchema>

export const SamplingStatisticsDocumentSchema = v.pipe(
  v.object({
    RuleName: v.intersect([
      RuleNameSchema,
      v.pipe(v.any(), v.description('The name of the sampling rule.')),
    ]),
    ClientID: v.intersect([
      ClientIDSchema,
      v.pipe(v.any(), v.description('A unique identifier for the service in hexadecimal.')),
    ]),
    Timestamp: v.intersect([TimestampSchema, v.pipe(v.any(), v.description('The current time.'))]),
    RequestCount: v.intersect([
      RequestCountSchema,
      v.pipe(v.any(), v.description('The number of requests that matched the rule.')),
    ]),
    SampledCount: v.intersect([
      SampledCountSchema,
      v.pipe(v.any(), v.description('The number of requests recorded.')),
    ]),
    BorrowCount: v.optional(
      v.intersect([
        BorrowCountSchema,
        v.pipe(
          v.any(),
          v.description('The number of requests recorded with borrowed reservoir quota.'),
        ),
      ]),
    ),
  }),
  v.description(
    'Request sampling results for a single rule from a service. Results are for the last 10 seconds unless the service has been assigned a longer reporting interval after a previous call to <a href="https://docs.aws.amazon.com/xray/latest/api/API_GetSamplingTargets.html">GetSamplingTargets</a>.',
  ),
)

export type SamplingStatisticsDocument = v.InferOutput<typeof SamplingStatisticsDocumentSchema>

export const ErrorStatisticsSchema = v.pipe(
  v.partial(
    v.object({
      ThrottleCount: v.intersect([
        NullableLongSchema,
        v.pipe(
          v.any(),
          v.description('The number of requests that failed with a 419 throttling status code.'),
        ),
      ]),
      OtherCount: v.intersect([
        NullableLongSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of requests that failed with untracked 4xx Client Error status codes.',
          ),
        ),
      ]),
      TotalCount: v.intersect([
        NullableLongSchema,
        v.pipe(
          v.any(),
          v.description(
            'The total number of requests that failed with a 4xx Client Error status code.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Information about requests that failed with a 4xx Client Error status code.'),
)

export type ErrorStatistics = v.InferOutput<typeof ErrorStatisticsSchema>

export const FaultStatisticsSchema = v.pipe(
  v.partial(
    v.object({
      OtherCount: v.intersect([
        NullableLongSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of requests that failed with untracked 5xx Server Error status codes.',
          ),
        ),
      ]),
      TotalCount: v.intersect([
        NullableLongSchema,
        v.pipe(
          v.any(),
          v.description(
            'The total number of requests that failed with a 5xx Server Error status code.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Information about requests that failed with a 5xx Server Error status code.'),
)

export type FaultStatistics = v.InferOutput<typeof FaultStatisticsSchema>

export const EdgeStatisticsSchema = v.pipe(
  v.partial(
    v.object({
      OkCount: v.intersect([
        NullableLongSchema,
        v.pipe(
          v.any(),
          v.description('The number of requests that completed with a 2xx Success status code.'),
        ),
      ]),
      ErrorStatistics: v.intersect([
        ErrorStatisticsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about requests that failed with a 4xx Client Error status code.',
          ),
        ),
      ]),
      FaultStatistics: v.intersect([
        FaultStatisticsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about requests that failed with a 5xx Server Error status code.',
          ),
        ),
      ]),
      TotalCount: v.intersect([
        NullableLongSchema,
        v.pipe(v.any(), v.description('The total number of completed requests.')),
      ]),
      TotalResponseTime: v.intersect([
        NullableDoubleSchema,
        v.pipe(v.any(), v.description('The aggregate response time of completed requests.')),
      ]),
    }),
  ),
  v.description('Response statistics for an edge.'),
)

export type EdgeStatistics = v.InferOutput<typeof EdgeStatisticsSchema>

export const HistogramEntrySchema = v.pipe(
  v.partial(
    v.object({
      Value: v.intersect([DoubleSchema, v.pipe(v.any(), v.description('The value of the entry.'))]),
      Count: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The prevalence of the entry.')),
      ]),
    }),
  ),
  v.description(
    'An entry in a histogram for a statistic. A histogram maps the range of observed values on the X axis, and the prevalence of each value on the Y axis.',
  ),
)

export type HistogramEntry = v.InferOutput<typeof HistogramEntrySchema>

export const HistogramSchema = v.array(HistogramEntrySchema)

export type Histogram = v.InferOutput<typeof HistogramSchema>

export const AliasNamesSchema = v.array(StringSchema)

export type AliasNames = v.InferOutput<typeof AliasNamesSchema>

export const AliasSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The canonical name of the alias.')),
      ]),
      Names: v.intersect([
        AliasNamesSchema,
        v.pipe(
          v.any(),
          v.description('A list of names for the alias, including the canonical name.'),
        ),
      ]),
      Type: v.intersect([StringSchema, v.pipe(v.any(), v.description('The type of the alias.'))]),
    }),
  ),
  v.description('An alias for an edge.'),
)

export type Alias = v.InferOutput<typeof AliasSchema>

export const AliasListSchema = v.array(AliasSchema)

export type AliasList = v.InferOutput<typeof AliasListSchema>

export const EdgeSchema = v.pipe(
  v.partial(
    v.object({
      ReferenceId: v.intersect([
        NullableIntegerSchema,
        v.pipe(v.any(), v.description('Identifier of the edge. Unique within a service map.')),
      ]),
      StartTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The start time of the first segment on the edge.')),
      ]),
      EndTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The end time of the last segment on the edge.')),
      ]),
      SummaryStatistics: v.intersect([
        EdgeStatisticsSchema,
        v.pipe(v.any(), v.description('Response statistics for segments on the edge.')),
      ]),
      ResponseTimeHistogram: v.intersect([
        HistogramSchema,
        v.pipe(
          v.any(),
          v.description(
            'A histogram that maps the spread of client response times on an edge. Only populated for synchronous edges.',
          ),
        ),
      ]),
      Aliases: v.intersect([
        AliasListSchema,
        v.pipe(v.any(), v.description('Aliases for the edge.')),
      ]),
      EdgeType: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('Describes an asynchronous connection, with a value of <code>link</code>.'),
        ),
      ]),
      ReceivedEventAgeHistogram: v.intersect([
        HistogramSchema,
        v.pipe(
          v.any(),
          v.description(
            'A histogram that maps the spread of event age when received by consumers. Age is calculated each time an event is received. Only populated when <i>EdgeType</i> is <code>link</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Information about a connection between two services. An edge can be a synchronous connection, such as typical call between client and service, or an asynchronous link, such as a Lambda function which retrieves an event from an SNS queue.',
  ),
)

export type Edge = v.InferOutput<typeof EdgeSchema>

export const EdgeListSchema = v.array(EdgeSchema)

export type EdgeList = v.InferOutput<typeof EdgeListSchema>

export const ServiceStatisticsSchema = v.pipe(
  v.partial(
    v.object({
      OkCount: v.intersect([
        NullableLongSchema,
        v.pipe(
          v.any(),
          v.description('The number of requests that completed with a 2xx Success status code.'),
        ),
      ]),
      ErrorStatistics: v.intersect([
        ErrorStatisticsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about requests that failed with a 4xx Client Error status code.',
          ),
        ),
      ]),
      FaultStatistics: v.intersect([
        FaultStatisticsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about requests that failed with a 5xx Server Error status code.',
          ),
        ),
      ]),
      TotalCount: v.intersect([
        NullableLongSchema,
        v.pipe(v.any(), v.description('The total number of completed requests.')),
      ]),
      TotalResponseTime: v.intersect([
        NullableDoubleSchema,
        v.pipe(v.any(), v.description('The aggregate response time of completed requests.')),
      ]),
    }),
  ),
  v.description('Response statistics for a service.'),
)

export type ServiceStatistics = v.InferOutput<typeof ServiceStatisticsSchema>

export const ServiceSchema = v.pipe(
  v.partial(
    v.object({
      ReferenceId: v.intersect([
        NullableIntegerSchema,
        v.pipe(
          v.any(),
          v.description('Identifier for the service. Unique within the service map.'),
        ),
      ]),
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The canonical name of the service.')),
      ]),
      Names: v.intersect([
        ServiceNamesSchema,
        v.pipe(
          v.any(),
          v.description('A list of names for the service, including the canonical name.'),
        ),
      ]),
      Root: v.intersect([
        NullableBooleanSchema,
        v.pipe(
          v.any(),
          v.description('Indicates that the service was the first service to process a request.'),
        ),
      ]),
      AccountId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('Identifier of the Amazon Web Services account in which the service runs.'),
        ),
      ]),
      Type: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The type of service.</p> <ul> <li> <p>Amazon Web Services Resource - The type of an Amazon Web Services resource. For example, <code>AWS::EC2::Instance</code> for an application running on Amazon EC2 or <code>AWS::DynamoDB::Table</code> for an Amazon DynamoDB table that the application used.</p> </li> <li> <p>Amazon Web Services Service - The type of an Amazon Web Services service. For example, <code>AWS::DynamoDB</code> for downstream calls to Amazon DynamoDB that didn't target a specific table.</p> </li> <li> <p> <code>client</code> - Represents the clients that sent requests to a root service.</p> </li> <li> <p> <code>remote</code> - A downstream service of indeterminate type.</p> </li> </ul>",
          ),
        ),
      ]),
      State: v.intersect([StringSchema, v.pipe(v.any(), v.description("The service's state."))]),
      StartTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The start time of the first segment that the service generated.'),
        ),
      ]),
      EndTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The end time of the last segment that the service generated.'),
        ),
      ]),
      Edges: v.intersect([
        EdgeListSchema,
        v.pipe(v.any(), v.description('Connections to downstream services.')),
      ]),
      SummaryStatistics: v.intersect([
        ServiceStatisticsSchema,
        v.pipe(v.any(), v.description('Aggregated statistics for the service.')),
      ]),
      DurationHistogram: v.intersect([
        HistogramSchema,
        v.pipe(v.any(), v.description('A histogram that maps the spread of service durations.')),
      ]),
      ResponseTimeHistogram: v.intersect([
        HistogramSchema,
        v.pipe(
          v.any(),
          v.description('A histogram that maps the spread of service response times.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Information about an application that processed requests, users that made requests, or downstream services, resources, and applications that an application used.',
  ),
)

export type Service = v.InferOutput<typeof ServiceSchema>

export const ServiceListSchema = v.array(ServiceSchema)

export type ServiceList = v.InferOutput<typeof ServiceListSchema>

export const BooleanSchema = v.boolean()

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const GetServiceGraphResultSchema = v.partial(
  v.object({
    StartTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('The start of the time frame for which the graph was generated.'),
      ),
    ]),
    EndTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('The end of the time frame for which the graph was generated.'),
      ),
    ]),
    Services: v.intersect([
      ServiceListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The services that have processed a traced request during the specified time frame.',
        ),
      ),
    ]),
    ContainsOldGroupVersions: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          "A flag indicating whether the group's filter expression has been consistent, or if the returned service graph may show traces from an older version of the group's filter expression.",
        ),
      ),
    ]),
    NextToken: v.intersect([StringSchema, v.pipe(v.any(), v.description('Pagination token.'))]),
  }),
)

export type GetServiceGraphResult = v.InferOutput<typeof GetServiceGraphResultSchema>

export const ForecastStatisticsSchema = v.pipe(
  v.partial(
    v.object({
      FaultCountHigh: v.intersect([
        NullableLongSchema,
        v.pipe(v.any(), v.description('The upper limit of fault counts for a service.')),
      ]),
      FaultCountLow: v.intersect([
        NullableLongSchema,
        v.pipe(v.any(), v.description('The lower limit of fault counts for a service.')),
      ]),
    }),
  ),
  v.description(
    'The predicted high and low fault count. This is used to determine if a service has become anomalous and if an insight should be created.',
  ),
)

export type ForecastStatistics = v.InferOutput<typeof ForecastStatisticsSchema>

export const TimeSeriesServiceStatisticsSchema = v.pipe(
  v.partial(
    v.object({
      Timestamp: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('Timestamp of the window for which statistics are aggregated.'),
        ),
      ]),
      EdgeSummaryStatistics: EdgeStatisticsSchema,
      ServiceSummaryStatistics: ServiceStatisticsSchema,
      ServiceForecastStatistics: v.intersect([
        ForecastStatisticsSchema,
        v.pipe(v.any(), v.description('The forecasted high and low fault count values.')),
      ]),
      ResponseTimeHistogram: v.intersect([
        HistogramSchema,
        v.pipe(v.any(), v.description('The response time histogram for the selected entities.')),
      ]),
    }),
  ),
  v.description('A list of TimeSeriesStatistic structures.'),
)

export type TimeSeriesServiceStatistics = v.InferOutput<typeof TimeSeriesServiceStatisticsSchema>

export const TimeSeriesServiceStatisticsListSchema = v.array(TimeSeriesServiceStatisticsSchema)

export type TimeSeriesServiceStatisticsList = v.InferOutput<
  typeof TimeSeriesServiceStatisticsListSchema
>

export const GetTimeSeriesServiceStatisticsResultSchema = v.partial(
  v.object({
    TimeSeriesServiceStatistics: v.intersect([
      TimeSeriesServiceStatisticsListSchema,
      v.pipe(v.any(), v.description('The collection of statistics.')),
    ]),
    ContainsOldGroupVersions: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          "A flag indicating whether or not a group's filter expression has been consistent, or if a returned aggregation might show statistics from an older version of the group's filter expression.",
        ),
      ),
    ]),
    NextToken: v.intersect([StringSchema, v.pipe(v.any(), v.description('Pagination token.'))]),
  }),
)

export type GetTimeSeriesServiceStatisticsResult = v.InferOutput<
  typeof GetTimeSeriesServiceStatisticsResultSchema
>

export const GetTraceGraphResultSchema = v.partial(
  v.object({
    Services: v.intersect([
      ServiceListSchema,
      v.pipe(
        v.any(),
        v.description('The services that have processed one of the specified requests.'),
      ),
    ]),
    NextToken: v.intersect([StringSchema, v.pipe(v.any(), v.description('Pagination token.'))]),
  }),
)

export type GetTraceGraphResult = v.InferOutput<typeof GetTraceGraphResultSchema>

export const HttpSchema = v.pipe(
  v.partial(
    v.object({
      HttpURL: v.intersect([StringSchema, v.pipe(v.any(), v.description('The request URL.'))]),
      HttpStatus: v.intersect([
        NullableIntegerSchema,
        v.pipe(v.any(), v.description('The response status.')),
      ]),
      HttpMethod: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The request method.')),
      ]),
      UserAgent: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description("The request's user agent string.")),
      ]),
      ClientIp: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The IP address of the requestor.')),
      ]),
    }),
  ),
  v.description('Information about an HTTP request.'),
)

export type Http = v.InferOutput<typeof HttpSchema>

export const AnnotationValueSchema = v.pipe(
  v.partial(
    v.object({
      NumberValue: v.intersect([
        NullableDoubleSchema,
        v.pipe(v.any(), v.description('Value for a Number annotation.')),
      ]),
      BooleanValue: v.intersect([
        NullableBooleanSchema,
        v.pipe(v.any(), v.description('Value for a Boolean annotation.')),
      ]),
      StringValue: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Value for a String annotation.')),
      ]),
    }),
  ),
  v.description(
    'Value of a segment annotation. Has one of three value types: Number, Boolean, or String.',
  ),
)

export type AnnotationValue = v.InferOutput<typeof AnnotationValueSchema>

export const ServiceIdsSchema = v.array(ServiceIdSchema)

export type ServiceIds = v.InferOutput<typeof ServiceIdsSchema>

export const ValueWithServiceIdsSchema = v.pipe(
  v.partial(
    v.object({
      AnnotationValue: v.intersect([
        AnnotationValueSchema,
        v.pipe(v.any(), v.description('Values of the annotation.')),
      ]),
      ServiceIds: v.intersect([
        ServiceIdsSchema,
        v.pipe(v.any(), v.description('Services to which the annotation applies.')),
      ]),
    }),
  ),
  v.description('Information about a segment annotation.'),
)

export type ValueWithServiceIds = v.InferOutput<typeof ValueWithServiceIdsSchema>

export const ValuesWithServiceIdsSchema = v.array(ValueWithServiceIdsSchema)

export type ValuesWithServiceIds = v.InferOutput<typeof ValuesWithServiceIdsSchema>

export const AnnotationsSchema = v.record(v.string(), ValuesWithServiceIdsSchema)

export type Annotations = v.InferOutput<typeof AnnotationsSchema>

export const TraceUserSchema = v.pipe(
  v.partial(
    v.object({
      UserName: v.intersect([StringSchema, v.pipe(v.any(), v.description("The user's name."))]),
      ServiceIds: v.intersect([
        ServiceIdsSchema,
        v.pipe(v.any(), v.description("Services that the user's request hit.")),
      ]),
    }),
  ),
  v.description('Information about a user recorded in segment documents.'),
)

export type TraceUser = v.InferOutput<typeof TraceUserSchema>

export const TraceUsersSchema = v.array(TraceUserSchema)

export type TraceUsers = v.InferOutput<typeof TraceUsersSchema>

export const ResourceARNDetailSchema = v.pipe(
  v.partial(
    v.object({
      ARN: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ARN of a corresponding resource.')),
      ]),
    }),
  ),
  v.description('A list of resources ARNs corresponding to the segments in a trace.'),
)

export type ResourceARNDetail = v.InferOutput<typeof ResourceARNDetailSchema>

export const TraceResourceARNsSchema = v.array(ResourceARNDetailSchema)

export type TraceResourceARNs = v.InferOutput<typeof TraceResourceARNsSchema>

export const InstanceIdDetailSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ID of a corresponding EC2 instance.')),
      ]),
    }),
  ),
  v.description('A list of EC2 instance IDs corresponding to the segments in a trace. '),
)

export type InstanceIdDetail = v.InferOutput<typeof InstanceIdDetailSchema>

export const TraceInstanceIdsSchema = v.array(InstanceIdDetailSchema)

export type TraceInstanceIds = v.InferOutput<typeof TraceInstanceIdsSchema>

export const AvailabilityZoneDetailSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of a corresponding Availability Zone.')),
      ]),
    }),
  ),
  v.description('A list of Availability Zones corresponding to the segments in a trace.'),
)

export type AvailabilityZoneDetail = v.InferOutput<typeof AvailabilityZoneDetailSchema>

export const TraceAvailabilityZonesSchema = v.array(AvailabilityZoneDetailSchema)

export type TraceAvailabilityZones = v.InferOutput<typeof TraceAvailabilityZonesSchema>

export const RootCauseExceptionSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the exception.')),
      ]),
      Message: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The message of the exception.')),
      ]),
    }),
  ),
  v.description('The exception associated with a root cause.'),
)

export type RootCauseException = v.InferOutput<typeof RootCauseExceptionSchema>

export const RootCauseExceptionsSchema = v.array(RootCauseExceptionSchema)

export type RootCauseExceptions = v.InferOutput<typeof RootCauseExceptionsSchema>

export const FaultRootCauseEntitySchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([StringSchema, v.pipe(v.any(), v.description('The name of the entity.'))]),
      Exceptions: v.intersect([
        RootCauseExceptionsSchema,
        v.pipe(v.any(), v.description('The types and messages of the exceptions.')),
      ]),
      Remote: v.intersect([
        NullableBooleanSchema,
        v.pipe(v.any(), v.description('A flag that denotes a remote subsegment.')),
      ]),
    }),
  ),
  v.description(
    'A collection of segments and corresponding subsegments associated to a trace summary fault error.',
  ),
)

export type FaultRootCauseEntity = v.InferOutput<typeof FaultRootCauseEntitySchema>

export const FaultRootCauseEntityPathSchema = v.array(FaultRootCauseEntitySchema)

export type FaultRootCauseEntityPath = v.InferOutput<typeof FaultRootCauseEntityPathSchema>

export const FaultRootCauseServiceSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([StringSchema, v.pipe(v.any(), v.description('The service name.'))]),
      Names: v.intersect([
        ServiceNamesSchema,
        v.pipe(v.any(), v.description('A collection of associated service names.')),
      ]),
      Type: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The type associated to the service.')),
      ]),
      AccountId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The account ID associated to the service.')),
      ]),
      EntityPath: v.intersect([
        FaultRootCauseEntityPathSchema,
        v.pipe(v.any(), v.description('The path of root cause entities found on the service. ')),
      ]),
      Inferred: v.intersect([
        NullableBooleanSchema,
        v.pipe(
          v.any(),
          v.description('A Boolean value indicating if the service is inferred from the trace.'),
        ),
      ]),
    }),
  ),
  v.description('A collection of fields identifying the services in a trace summary fault.'),
)

export type FaultRootCauseService = v.InferOutput<typeof FaultRootCauseServiceSchema>

export const FaultRootCauseServicesSchema = v.array(FaultRootCauseServiceSchema)

export type FaultRootCauseServices = v.InferOutput<typeof FaultRootCauseServicesSchema>

export const FaultRootCauseSchema = v.pipe(
  v.partial(
    v.object({
      Services: v.intersect([
        FaultRootCauseServicesSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of corresponding services. A service identifies a segment and it contains a name, account ID, type, and inferred flag.',
          ),
        ),
      ]),
      ClientImpacting: v.intersect([
        NullableBooleanSchema,
        v.pipe(
          v.any(),
          v.description('A flag that denotes that the root cause impacts the trace client.'),
        ),
      ]),
    }),
  ),
  v.description('The root cause information for a trace summary fault.'),
)

export type FaultRootCause = v.InferOutput<typeof FaultRootCauseSchema>

export const FaultRootCausesSchema = v.array(FaultRootCauseSchema)

export type FaultRootCauses = v.InferOutput<typeof FaultRootCausesSchema>

export const ErrorRootCauseEntitySchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([StringSchema, v.pipe(v.any(), v.description('The name of the entity.'))]),
      Exceptions: v.intersect([
        RootCauseExceptionsSchema,
        v.pipe(v.any(), v.description('The types and messages of the exceptions.')),
      ]),
      Remote: v.intersect([
        NullableBooleanSchema,
        v.pipe(v.any(), v.description('A flag that denotes a remote subsegment.')),
      ]),
    }),
  ),
  v.description(
    'A collection of segments and corresponding subsegments associated to a trace summary error.',
  ),
)

export type ErrorRootCauseEntity = v.InferOutput<typeof ErrorRootCauseEntitySchema>

export const ErrorRootCauseEntityPathSchema = v.array(ErrorRootCauseEntitySchema)

export type ErrorRootCauseEntityPath = v.InferOutput<typeof ErrorRootCauseEntityPathSchema>

export const ErrorRootCauseServiceSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([StringSchema, v.pipe(v.any(), v.description('The service name.'))]),
      Names: v.intersect([
        ServiceNamesSchema,
        v.pipe(v.any(), v.description('A collection of associated service names.')),
      ]),
      Type: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The type associated to the service.')),
      ]),
      AccountId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The account ID associated to the service.')),
      ]),
      EntityPath: v.intersect([
        ErrorRootCauseEntityPathSchema,
        v.pipe(v.any(), v.description('The path of root cause entities found on the service. ')),
      ]),
      Inferred: v.intersect([
        NullableBooleanSchema,
        v.pipe(
          v.any(),
          v.description('A Boolean value indicating if the service is inferred from the trace.'),
        ),
      ]),
    }),
  ),
  v.description('A collection of fields identifying the services in a trace summary error.'),
)

export type ErrorRootCauseService = v.InferOutput<typeof ErrorRootCauseServiceSchema>

export const ErrorRootCauseServicesSchema = v.array(ErrorRootCauseServiceSchema)

export type ErrorRootCauseServices = v.InferOutput<typeof ErrorRootCauseServicesSchema>

export const ErrorRootCauseSchema = v.pipe(
  v.partial(
    v.object({
      Services: v.intersect([
        ErrorRootCauseServicesSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of services corresponding to an error. A service identifies a segment and it contains a name, account ID, type, and inferred flag.',
          ),
        ),
      ]),
      ClientImpacting: v.intersect([
        NullableBooleanSchema,
        v.pipe(
          v.any(),
          v.description('A flag that denotes that the root cause impacts the trace client.'),
        ),
      ]),
    }),
  ),
  v.description('The root cause of a trace summary error.'),
)

export type ErrorRootCause = v.InferOutput<typeof ErrorRootCauseSchema>

export const ErrorRootCausesSchema = v.array(ErrorRootCauseSchema)

export type ErrorRootCauses = v.InferOutput<typeof ErrorRootCausesSchema>

export const ResponseTimeRootCauseEntitySchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([StringSchema, v.pipe(v.any(), v.description('The name of the entity.'))]),
      Coverage: v.intersect([
        NullableDoubleSchema,
        v.pipe(v.any(), v.description('The type and messages of the exceptions.')),
      ]),
      Remote: v.intersect([
        NullableBooleanSchema,
        v.pipe(v.any(), v.description('A flag that denotes a remote subsegment.')),
      ]),
    }),
  ),
  v.description(
    'A collection of segments and corresponding subsegments associated to a response time warning.',
  ),
)

export type ResponseTimeRootCauseEntity = v.InferOutput<typeof ResponseTimeRootCauseEntitySchema>

export const ResponseTimeRootCauseEntityPathSchema = v.array(ResponseTimeRootCauseEntitySchema)

export type ResponseTimeRootCauseEntityPath = v.InferOutput<
  typeof ResponseTimeRootCauseEntityPathSchema
>

export const ResponseTimeRootCauseServiceSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([StringSchema, v.pipe(v.any(), v.description('The service name.'))]),
      Names: v.intersect([
        ServiceNamesSchema,
        v.pipe(v.any(), v.description('A collection of associated service names.')),
      ]),
      Type: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The type associated to the service.')),
      ]),
      AccountId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The account ID associated to the service.')),
      ]),
      EntityPath: v.intersect([
        ResponseTimeRootCauseEntityPathSchema,
        v.pipe(v.any(), v.description('The path of root cause entities found on the service. ')),
      ]),
      Inferred: v.intersect([
        NullableBooleanSchema,
        v.pipe(
          v.any(),
          v.description('A Boolean value indicating if the service is inferred from the trace.'),
        ),
      ]),
    }),
  ),
  v.description('A collection of fields identifying the service in a response time warning.'),
)

export type ResponseTimeRootCauseService = v.InferOutput<typeof ResponseTimeRootCauseServiceSchema>

export const ResponseTimeRootCauseServicesSchema = v.array(ResponseTimeRootCauseServiceSchema)

export type ResponseTimeRootCauseServices = v.InferOutput<
  typeof ResponseTimeRootCauseServicesSchema
>

export const ResponseTimeRootCauseSchema = v.pipe(
  v.partial(
    v.object({
      Services: v.intersect([
        ResponseTimeRootCauseServicesSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of corresponding services. A service identifies a segment and contains a name, account ID, type, and inferred flag.',
          ),
        ),
      ]),
      ClientImpacting: v.intersect([
        NullableBooleanSchema,
        v.pipe(
          v.any(),
          v.description('A flag that denotes that the root cause impacts the trace client.'),
        ),
      ]),
    }),
  ),
  v.description('The root cause information for a response time warning.'),
)

export type ResponseTimeRootCause = v.InferOutput<typeof ResponseTimeRootCauseSchema>

export const ResponseTimeRootCausesSchema = v.array(ResponseTimeRootCauseSchema)

export type ResponseTimeRootCauses = v.InferOutput<typeof ResponseTimeRootCausesSchema>

export const TraceSummarySchema = v.pipe(
  v.partial(
    v.object({
      Id: v.intersect([
        TraceIdSchema,
        v.pipe(
          v.any(),
          v.description(
            "The unique identifier for the request that generated the trace's segments and subsegments.",
          ),
        ),
      ]),
      Duration: v.intersect([
        NullableDoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            'The length of time in seconds between the start time of the root segment and the end time of the last segment that completed.',
          ),
        ),
      ]),
      ResponseTime: v.intersect([
        NullableDoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            'The length of time in seconds between the start and end times of the root segment. If the service performs work asynchronously, the response time measures the time before the response is sent to the user, while the duration measures the amount of time before the last traced activity completes.',
          ),
        ),
      ]),
      HasFault: v.intersect([
        NullableBooleanSchema,
        v.pipe(v.any(), v.description('The root segment document has a 500 series error.')),
      ]),
      HasError: v.intersect([
        NullableBooleanSchema,
        v.pipe(v.any(), v.description('The root segment document has a 400 series error.')),
      ]),
      HasThrottle: v.intersect([
        NullableBooleanSchema,
        v.pipe(
          v.any(),
          v.description('One or more of the segment documents has a 429 throttling error.'),
        ),
      ]),
      IsPartial: v.intersect([
        NullableBooleanSchema,
        v.pipe(v.any(), v.description('One or more of the segment documents is in progress.')),
      ]),
      Http: v.intersect([
        HttpSchema,
        v.pipe(v.any(), v.description('Information about the HTTP request served by the trace.')),
      ]),
      Annotations: v.intersect([
        AnnotationsSchema,
        v.pipe(v.any(), v.description("Annotations from the trace's segment documents.")),
      ]),
      Users: v.intersect([
        TraceUsersSchema,
        v.pipe(v.any(), v.description("Users from the trace's segment documents.")),
      ]),
      ServiceIds: v.intersect([
        ServiceIdsSchema,
        v.pipe(v.any(), v.description("Service IDs from the trace's segment documents.")),
      ]),
      ResourceARNs: v.intersect([
        TraceResourceARNsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of resource ARNs for any resource corresponding to the trace segments.',
          ),
        ),
      ]),
      InstanceIds: v.intersect([
        TraceInstanceIdsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of EC2 instance IDs for any instance corresponding to the trace segments.',
          ),
        ),
      ]),
      AvailabilityZones: v.intersect([
        TraceAvailabilityZonesSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of Availability Zones for any zone corresponding to the trace segments.',
          ),
        ),
      ]),
      EntryPoint: v.intersect([
        ServiceIdSchema,
        v.pipe(v.any(), v.description('The root of a trace.')),
      ]),
      FaultRootCauses: v.intersect([
        FaultRootCausesSchema,
        v.pipe(
          v.any(),
          v.description(
            'A collection of FaultRootCause structures corresponding to the trace segments.',
          ),
        ),
      ]),
      ErrorRootCauses: v.intersect([
        ErrorRootCausesSchema,
        v.pipe(
          v.any(),
          v.description(
            'A collection of ErrorRootCause structures corresponding to the trace segments.',
          ),
        ),
      ]),
      ResponseTimeRootCauses: v.intersect([
        ResponseTimeRootCausesSchema,
        v.pipe(
          v.any(),
          v.description(
            'A collection of ResponseTimeRootCause structures corresponding to the trace segments.',
          ),
        ),
      ]),
      Revision: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The revision number of a trace.')),
      ]),
      MatchedEventTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The matched time stamp of a defined event.')),
      ]),
    }),
  ),
  v.description('Metadata generated from the segment documents in a trace.'),
)

export type TraceSummary = v.InferOutput<typeof TraceSummarySchema>

export const TraceSummaryListSchema = v.array(TraceSummarySchema)

export type TraceSummaryList = v.InferOutput<typeof TraceSummaryListSchema>

export const GetTraceSummariesResultSchema = v.partial(
  v.object({
    TraceSummaries: v.intersect([
      TraceSummaryListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Trace IDs and annotations for traces that were found in the specified time frame.',
        ),
      ),
    ]),
    ApproximateTime: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The start time of this page of results.')),
    ]),
    TracesProcessedCount: v.intersect([
      NullableLongSchema,
      v.pipe(
        v.any(),
        v.description(
          'The total number of traces processed, including traces that did not match the specified filter expression.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'If the requested time frame contained more than one page of results, you can use this token to retrieve the next page. The first page contains the most recent results, closest to the end of the time frame.',
        ),
      ),
    ]),
  }),
)

export type GetTraceSummariesResult = v.InferOutput<typeof GetTraceSummariesResultSchema>

export const SamplingStrategyNameSchema = v.picklist(['PartialScan', 'FixedRate'])

export type SamplingStrategyName = v.InferOutput<typeof SamplingStrategyNameSchema>

export const PolicyNameSchema = v.pipe(
  v.string(),
  v.regex(/[\w+=,.@-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type PolicyName = v.InferOutput<typeof PolicyNameSchema>

export const PolicyDocumentSchema = v.string()

export type PolicyDocument = v.InferOutput<typeof PolicyDocumentSchema>

export const PolicyRevisionIdSchema = v.string()

export type PolicyRevisionId = v.InferOutput<typeof PolicyRevisionIdSchema>

export const ResourcePolicySchema = v.pipe(
  v.partial(
    v.object({
      PolicyName: v.intersect([
        PolicyNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the resource policy. Must be unique within a specific Amazon Web Services account.',
          ),
        ),
      ]),
      PolicyDocument: v.intersect([
        PolicyDocumentSchema,
        v.pipe(
          v.any(),
          v.description('The resource policy document, which can be up to 5kb in size.'),
        ),
      ]),
      PolicyRevisionId: v.intersect([
        PolicyRevisionIdSchema,
        v.pipe(
          v.any(),
          v.description('Returns the current policy revision id for this policy name.'),
        ),
      ]),
      LastUpdatedTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('When the policy was last updated, in Unix time seconds.')),
      ]),
    }),
  ),
  v.description(
    'A resource policy grants one or more Amazon Web Services services and accounts permissions to access X-Ray. Each resource policy is associated with a specific Amazon Web Services account.',
  ),
)

export type ResourcePolicy = v.InferOutput<typeof ResourcePolicySchema>

export const ResourcePolicyListSchema = v.array(ResourcePolicySchema)

export type ResourcePolicyList = v.InferOutput<typeof ResourcePolicyListSchema>

export const ResourcePolicyNextTokenSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(100),
)

export type ResourcePolicyNextToken = v.InferOutput<typeof ResourcePolicyNextTokenSchema>

export const ListResourcePoliciesResultSchema = v.partial(
  v.object({
    ResourcePolicies: v.intersect([
      ResourcePolicyListSchema,
      v.pipe(
        v.any(),
        v.description('The list of resource policies in the target Amazon Web Services account.'),
      ),
    ]),
    NextToken: v.intersect([
      ResourcePolicyNextTokenSchema,
      v.pipe(v.any(), v.description('Pagination token. Not currently supported.')),
    ]),
  }),
)

export type ListResourcePoliciesResult = v.InferOutput<typeof ListResourcePoliciesResultSchema>

export const TagListSchema = v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(200))

export type TagList = v.InferOutput<typeof TagListSchema>

export const ListTagsForResourceResponseSchema = v.partial(
  v.object({
    Tags: v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of tags, as key and value pairs, that is associated with the specified X-Ray group or sampling rule.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A pagination token. If multiple pages of results are returned, use the <code>NextToken</code> value returned with the current page of results to get the next page of results.',
        ),
      ),
    ]),
  }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const PutEncryptionConfigResultSchema = v.partial(
  v.object({
    EncryptionConfig: v.intersect([
      EncryptionConfigSchema,
      v.pipe(v.any(), v.description('The new encryption configuration.')),
    ]),
  }),
)

export type PutEncryptionConfigResult = v.InferOutput<typeof PutEncryptionConfigResultSchema>

export const PutResourcePolicyResultSchema = v.partial(
  v.object({
    ResourcePolicy: v.intersect([
      ResourcePolicySchema,
      v.pipe(
        v.any(),
        v.description(
          'The resource policy document, as provided in the <code>PutResourcePolicyRequest</code>.',
        ),
      ),
    ]),
  }),
)

export type PutResourcePolicyResult = v.InferOutput<typeof PutResourcePolicyResultSchema>

export const MalformedPolicyDocumentExceptionSchema = v.any()

export type MalformedPolicyDocumentException = v.InferOutput<
  typeof MalformedPolicyDocumentExceptionSchema
>

export const LockoutPreventionExceptionSchema = v.any()

export type LockoutPreventionException = v.InferOutput<typeof LockoutPreventionExceptionSchema>

export const PolicySizeLimitExceededExceptionSchema = v.any()

export type PolicySizeLimitExceededException = v.InferOutput<
  typeof PolicySizeLimitExceededExceptionSchema
>

export const PolicyCountLimitExceededExceptionSchema = v.any()

export type PolicyCountLimitExceededException = v.InferOutput<
  typeof PolicyCountLimitExceededExceptionSchema
>

export const PutTelemetryRecordsResultSchema = v.partial(v.object({}))

export type PutTelemetryRecordsResult = v.InferOutput<typeof PutTelemetryRecordsResultSchema>

export const BackendConnectionErrorsSchema = v.pipe(
  v.partial(
    v.object({
      TimeoutCount: v.intersect([NullableIntegerSchema, v.pipe(v.any(), v.description('<p/>'))]),
      ConnectionRefusedCount: v.intersect([
        NullableIntegerSchema,
        v.pipe(v.any(), v.description('<p/>')),
      ]),
      HTTPCode4XXCount: v.intersect([
        NullableIntegerSchema,
        v.pipe(v.any(), v.description('<p/>')),
      ]),
      HTTPCode5XXCount: v.intersect([
        NullableIntegerSchema,
        v.pipe(v.any(), v.description('<p/>')),
      ]),
      UnknownHostCount: v.intersect([
        NullableIntegerSchema,
        v.pipe(v.any(), v.description('<p/>')),
      ]),
      OtherCount: v.intersect([NullableIntegerSchema, v.pipe(v.any(), v.description('<p/>'))]),
    }),
  ),
  v.description('<p/>'),
)

export type BackendConnectionErrors = v.InferOutput<typeof BackendConnectionErrorsSchema>

export const TelemetryRecordSchema = v.pipe(
  v.object({
    Timestamp: v.intersect([TimestampSchema, v.pipe(v.any(), v.description('<p/>'))]),
    SegmentsReceivedCount: v.optional(
      v.intersect([NullableIntegerSchema, v.pipe(v.any(), v.description('<p/>'))]),
    ),
    SegmentsSentCount: v.optional(
      v.intersect([NullableIntegerSchema, v.pipe(v.any(), v.description('<p/>'))]),
    ),
    SegmentsSpilloverCount: v.optional(
      v.intersect([NullableIntegerSchema, v.pipe(v.any(), v.description('<p/>'))]),
    ),
    SegmentsRejectedCount: v.optional(
      v.intersect([NullableIntegerSchema, v.pipe(v.any(), v.description('<p/>'))]),
    ),
    BackendConnectionErrors: v.optional(
      v.intersect([BackendConnectionErrorsSchema, v.pipe(v.any(), v.description('<p/>'))]),
    ),
  }),
  v.description('<p/>'),
)

export type TelemetryRecord = v.InferOutput<typeof TelemetryRecordSchema>

export const UnprocessedTraceSegmentSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.intersect([StringSchema, v.pipe(v.any(), v.description("The segment's ID."))]),
      ErrorCode: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The error that caused processing to fail.')),
      ]),
      Message: v.intersect([StringSchema, v.pipe(v.any(), v.description('The error message.'))]),
    }),
  ),
  v.description('Information about a segment that failed processing.'),
)

export type UnprocessedTraceSegment = v.InferOutput<typeof UnprocessedTraceSegmentSchema>

export const UnprocessedTraceSegmentListSchema = v.array(UnprocessedTraceSegmentSchema)

export type UnprocessedTraceSegmentList = v.InferOutput<typeof UnprocessedTraceSegmentListSchema>

export const PutTraceSegmentsResultSchema = v.partial(
  v.object({
    UnprocessedTraceSegments: v.intersect([
      UnprocessedTraceSegmentListSchema,
      v.pipe(v.any(), v.description('Segments that failed processing.')),
    ]),
  }),
)

export type PutTraceSegmentsResult = v.InferOutput<typeof PutTraceSegmentsResultSchema>

export const TraceSegmentDocumentSchema = v.string()

export type TraceSegmentDocument = v.InferOutput<typeof TraceSegmentDocumentSchema>

export const TagResourceResponseSchema = v.partial(v.object({}))

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const TooManyTagsExceptionSchema = v.any()

export type TooManyTagsException = v.InferOutput<typeof TooManyTagsExceptionSchema>

export const UntagResourceResponseSchema = v.partial(v.object({}))

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const UpdateGroupResultSchema = v.partial(
  v.object({
    Group: v.intersect([
      GroupSchema,
      v.pipe(
        v.any(),
        v.description(
          'The group that was updated. Contains the name of the group that was updated, the ARN of the group that was updated, the updated filter expression, and the updated insight configuration assigned to the group.',
        ),
      ),
    ]),
  }),
)

export type UpdateGroupResult = v.InferOutput<typeof UpdateGroupResultSchema>

export const UpdateSamplingRuleResultSchema = v.partial(
  v.object({
    SamplingRuleRecord: v.intersect([
      SamplingRuleRecordSchema,
      v.pipe(v.any(), v.description('The updated rule definition and metadata.')),
    ]),
  }),
)

export type UpdateSamplingRuleResult = v.InferOutput<typeof UpdateSamplingRuleResultSchema>

export const AmazonResourceNameSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(1011),
)

export type AmazonResourceName = v.InferOutput<typeof AmazonResourceNameSchema>

export const AnnotationKeySchema = v.string()

export type AnnotationKey = v.InferOutput<typeof AnnotationKeySchema>

export const AttributeKeySchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32))

export type AttributeKey = v.InferOutput<typeof AttributeKeySchema>

export const TraceIdListSchema = v.array(TraceIdSchema)

export type TraceIdList = v.InferOutput<typeof TraceIdListSchema>

export const BatchGetTracesRequestSchema = v.object({
  TraceIds: v.intersect([
    TraceIdListSchema,
    v.pipe(
      v.any(),
      v.description('Specify the trace IDs of requests for which to retrieve segments.'),
    ),
  ]),
  NextToken: v.optional(
    v.intersect([StringSchema, v.pipe(v.any(), v.description('Pagination token.'))]),
  ),
})

export type BatchGetTracesRequest = v.InferOutput<typeof BatchGetTracesRequestSchema>

export const FilterExpressionSchema = v.string()

export type FilterExpression = v.InferOutput<typeof FilterExpressionSchema>

export const CreateGroupRequestSchema = v.object({
  GroupName: v.intersect([
    GroupNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The case-sensitive name of the new group. Default is a reserved name and names must be unique.',
      ),
    ),
  ]),
  FilterExpression: v.optional(
    v.intersect([
      FilterExpressionSchema,
      v.pipe(
        v.any(),
        v.description('The filter expression defining criteria by which to group traces.'),
      ),
    ]),
  ),
  InsightsConfiguration: v.optional(
    v.intersect([
      InsightsConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The structure containing configurations related to insights.</p> <ul> <li> <p>The InsightsEnabled boolean can be set to true to enable insights for the new group or false to disable insights for the new group.</p> </li> <li> <p>The NotificationsEnabled boolean can be set to true to enable insights notifications for the new group. Notifications may only be enabled on a group with InsightsEnabled set to true.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A map that contains one or more tag keys and tag values to attach to an X-Ray group. For more information about ways to use tags, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services resources</a> in the <i>Amazon Web Services General Reference</i>.</p> <p>The following restrictions apply to tags:</p> <ul> <li> <p>Maximum number of user-applied tags per resource: 50</p> </li> <li> <p>Maximum tag key length: 128 Unicode characters</p> </li> <li> <p>Maximum tag value length: 256 Unicode characters</p> </li> <li> <p>Valid values for key and value: a-z, A-Z, 0-9, space, and the following characters: _ . : / = + - and @</p> </li> <li> <p>Tag keys and values are case sensitive.</p> </li> <li> <p>Don\'t use <code>aws:</code> as a prefix for keys; it\'s reserved for Amazon Web Services use.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
})

export type CreateGroupRequest = v.InferOutput<typeof CreateGroupRequestSchema>

export const CreateSamplingRuleRequestSchema = v.object({
  SamplingRule: v.intersect([
    SamplingRuleSchema,
    v.pipe(v.any(), v.description('The rule definition.')),
  ]),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A map that contains one or more tag keys and tag values to attach to an X-Ray sampling rule. For more information about ways to use tags, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services resources</a> in the <i>Amazon Web Services General Reference</i>.</p> <p>The following restrictions apply to tags:</p> <ul> <li> <p>Maximum number of user-applied tags per resource: 50</p> </li> <li> <p>Maximum tag key length: 128 Unicode characters</p> </li> <li> <p>Maximum tag value length: 256 Unicode characters</p> </li> <li> <p>Valid values for key and value: a-z, A-Z, 0-9, space, and the following characters: _ . : / = + - and @</p> </li> <li> <p>Tag keys and values are case sensitive.</p> </li> <li> <p>Don\'t use <code>aws:</code> as a prefix for keys; it\'s reserved for Amazon Web Services use.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
})

export type CreateSamplingRuleRequest = v.InferOutput<typeof CreateSamplingRuleRequestSchema>

export const DeleteGroupRequestSchema = v.partial(
  v.object({
    GroupName: v.intersect([
      GroupNameSchema,
      v.pipe(v.any(), v.description('The case-sensitive name of the group.')),
    ]),
    GroupARN: v.intersect([
      GroupARNSchema,
      v.pipe(v.any(), v.description('The ARN of the group that was generated on creation.')),
    ]),
  }),
)

export type DeleteGroupRequest = v.InferOutput<typeof DeleteGroupRequestSchema>

export const DeleteResourcePolicyRequestSchema = v.object({
  PolicyName: v.intersect([
    PolicyNameSchema,
    v.pipe(v.any(), v.description('The name of the resource policy to delete.')),
  ]),
  PolicyRevisionId: v.optional(
    v.intersect([
      PolicyRevisionIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies a specific policy revision to delete. Provide a <code>PolicyRevisionId</code> to ensure an atomic delete operation. If the provided revision id does not match the latest policy revision id, an <code>InvalidPolicyRevisionIdException</code> exception is returned. ',
        ),
      ),
    ]),
  ),
})

export type DeleteResourcePolicyRequest = v.InferOutput<typeof DeleteResourcePolicyRequestSchema>

export const DeleteSamplingRuleRequestSchema = v.partial(
  v.object({
    RuleName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the sampling rule. Specify a rule by either name or ARN, but not both.',
        ),
      ),
    ]),
    RuleARN: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the sampling rule. Specify a rule by either name or ARN, but not both.',
        ),
      ),
    ]),
  }),
)

export type DeleteSamplingRuleRequest = v.InferOutput<typeof DeleteSamplingRuleRequestSchema>

export const EC2InstanceIdSchema = v.pipe(v.string(), v.maxCodePoints(20))

export type EC2InstanceId = v.InferOutput<typeof EC2InstanceIdSchema>

export const EncryptionKeyIdSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(3000))

export type EncryptionKeyId = v.InferOutput<typeof EncryptionKeyIdSchema>

export const EntitySelectorExpressionSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(500),
)

export type EntitySelectorExpression = v.InferOutput<typeof EntitySelectorExpressionSchema>

export const GetEncryptionConfigRequestSchema = v.partial(v.object({}))

export type GetEncryptionConfigRequest = v.InferOutput<typeof GetEncryptionConfigRequestSchema>

export const GetGroupRequestSchema = v.partial(
  v.object({
    GroupName: v.intersect([
      GroupNameSchema,
      v.pipe(v.any(), v.description('The case-sensitive name of the group.')),
    ]),
    GroupARN: v.intersect([
      GroupARNSchema,
      v.pipe(v.any(), v.description('The ARN of the group that was generated on creation.')),
    ]),
  }),
)

export type GetGroupRequest = v.InferOutput<typeof GetGroupRequestSchema>

export const GetGroupsNextTokenSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))

export type GetGroupsNextToken = v.InferOutput<typeof GetGroupsNextTokenSchema>

export const GetGroupsRequestSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      GetGroupsNextTokenSchema,
      v.pipe(v.any(), v.description('Pagination token.')),
    ]),
  }),
)

export type GetGroupsRequest = v.InferOutput<typeof GetGroupsRequestSchema>

export const GetInsightEventsMaxResultsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(50),
)

export type GetInsightEventsMaxResults = v.InferOutput<typeof GetInsightEventsMaxResultsSchema>

export const GetInsightEventsRequestSchema = v.object({
  InsightId: v.intersect([
    InsightIdSchema,
    v.pipe(
      v.any(),
      v.description(
        "The insight's unique identifier. Use the GetInsightSummaries action to retrieve an InsightId.",
      ),
    ),
  ]),
  MaxResults: v.optional(
    v.intersect([
      GetInsightEventsMaxResultsSchema,
      v.pipe(v.any(), v.description('Used to retrieve at most the specified value of events.')),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specify the pagination token returned by a previous request to retrieve the next page of events. ',
        ),
      ),
    ]),
  ),
})

export type GetInsightEventsRequest = v.InferOutput<typeof GetInsightEventsRequestSchema>

export const GetInsightImpactGraphRequestSchema = v.object({
  InsightId: v.intersect([
    InsightIdSchema,
    v.pipe(
      v.any(),
      v.description(
        "The insight's unique identifier. Use the GetInsightSummaries action to retrieve an InsightId.",
      ),
    ),
  ]),
  StartTime: v.intersect([
    TimestampSchema,
    v.pipe(
      v.any(),
      v.description(
        "The estimated start time of the insight, in Unix time seconds. The StartTime is inclusive of the value provided and can't be more than 30 days old.",
      ),
    ),
  ]),
  EndTime: v.intersect([
    TimestampSchema,
    v.pipe(
      v.any(),
      v.description(
        "The estimated end time of the insight, in Unix time seconds. The EndTime is exclusive of the value provided. The time range between the start time and end time can't be more than six hours. ",
      ),
    ),
  ]),
  NextToken: v.optional(
    v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specify the pagination token returned by a previous request to retrieve the next page of results. ',
        ),
      ),
    ]),
  ),
})

export type GetInsightImpactGraphRequest = v.InferOutput<typeof GetInsightImpactGraphRequestSchema>

export const GetInsightRequestSchema = v.object({
  InsightId: v.intersect([
    InsightIdSchema,
    v.pipe(
      v.any(),
      v.description(
        "The insight's unique identifier. Use the GetInsightSummaries action to retrieve an InsightId.",
      ),
    ),
  ]),
})

export type GetInsightRequest = v.InferOutput<typeof GetInsightRequestSchema>

export const GetInsightSummariesMaxResultsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(100),
)

export type GetInsightSummariesMaxResults = v.InferOutput<
  typeof GetInsightSummariesMaxResultsSchema
>

export const InsightStateListSchema = v.pipe(
  v.array(InsightStateSchema),
  v.minLength(0),
  v.maxLength(1),
)

export type InsightStateList = v.InferOutput<typeof InsightStateListSchema>

export const GetInsightSummariesRequestSchema = v.object({
  States: v.optional(
    v.intersect([
      InsightStateListSchema,
      v.pipe(v.any(), v.description('The list of insight states. ')),
    ]),
  ),
  GroupARN: v.optional(
    v.intersect([
      GroupARNSchema,
      v.pipe(
        v.any(),
        v.description(
          "The Amazon Resource Name (ARN) of the group. Required if the GroupName isn't provided.",
        ),
      ),
    ]),
  ),
  GroupName: v.optional(
    v.intersect([
      GroupNameSchema,
      v.pipe(
        v.any(),
        v.description("The name of the group. Required if the GroupARN isn't provided."),
      ),
    ]),
  ),
  StartTime: v.intersect([
    TimestampSchema,
    v.pipe(
      v.any(),
      v.description(
        "The beginning of the time frame in which the insights started. The start time can't be more than 30 days old.",
      ),
    ),
  ]),
  EndTime: v.intersect([
    TimestampSchema,
    v.pipe(
      v.any(),
      v.description(
        "The end of the time frame in which the insights ended. The end time can't be more than 30 days old.",
      ),
    ),
  ]),
  MaxResults: v.optional(
    v.intersect([
      GetInsightSummariesMaxResultsSchema,
      v.pipe(v.any(), v.description('The maximum number of results to display.')),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([TokenSchema, v.pipe(v.any(), v.description('Pagination token.'))]),
  ),
})

export type GetInsightSummariesRequest = v.InferOutput<typeof GetInsightSummariesRequestSchema>

export const GetSamplingRulesRequestSchema = v.partial(
  v.object({
    NextToken: v.intersect([StringSchema, v.pipe(v.any(), v.description('Pagination token.'))]),
  }),
)

export type GetSamplingRulesRequest = v.InferOutput<typeof GetSamplingRulesRequestSchema>

export const GetSamplingStatisticSummariesRequestSchema = v.partial(
  v.object({
    NextToken: v.intersect([StringSchema, v.pipe(v.any(), v.description('Pagination token.'))]),
  }),
)

export type GetSamplingStatisticSummariesRequest = v.InferOutput<
  typeof GetSamplingStatisticSummariesRequestSchema
>

export const SamplingStatisticsDocumentListSchema = v.pipe(
  v.array(SamplingStatisticsDocumentSchema),
  v.maxLength(25),
)

export type SamplingStatisticsDocumentList = v.InferOutput<
  typeof SamplingStatisticsDocumentListSchema
>

export const GetSamplingTargetsRequestSchema = v.object({
  SamplingStatisticsDocuments: v.intersect([
    SamplingStatisticsDocumentListSchema,
    v.pipe(
      v.any(),
      v.description('Information about rules that the service is using to sample requests.'),
    ),
  ]),
})

export type GetSamplingTargetsRequest = v.InferOutput<typeof GetSamplingTargetsRequestSchema>

export const GetServiceGraphRequestSchema = v.object({
  StartTime: v.intersect([
    TimestampSchema,
    v.pipe(v.any(), v.description('The start of the time frame for which to generate a graph.')),
  ]),
  EndTime: v.intersect([
    TimestampSchema,
    v.pipe(v.any(), v.description('The end of the timeframe for which to generate a graph.')),
  ]),
  GroupName: v.optional(
    v.intersect([
      GroupNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of a group based on which you want to generate a graph.'),
      ),
    ]),
  ),
  GroupARN: v.optional(
    v.intersect([
      GroupARNSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of a group based on which you want to generate a graph.',
        ),
      ),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([StringSchema, v.pipe(v.any(), v.description('Pagination token.'))]),
  ),
})

export type GetServiceGraphRequest = v.InferOutput<typeof GetServiceGraphRequestSchema>

export const GetTimeSeriesServiceStatisticsRequestSchema = v.object({
  StartTime: v.intersect([
    TimestampSchema,
    v.pipe(
      v.any(),
      v.description('The start of the time frame for which to aggregate statistics.'),
    ),
  ]),
  EndTime: v.intersect([
    TimestampSchema,
    v.pipe(v.any(), v.description('The end of the time frame for which to aggregate statistics.')),
  ]),
  GroupName: v.optional(
    v.intersect([
      GroupNameSchema,
      v.pipe(
        v.any(),
        v.description('The case-sensitive name of the group for which to pull statistics from.'),
      ),
    ]),
  ),
  GroupARN: v.optional(
    v.intersect([
      GroupARNSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the group for which to pull statistics from.',
        ),
      ),
    ]),
  ),
  EntitySelectorExpression: v.optional(
    v.intersect([
      EntitySelectorExpressionSchema,
      v.pipe(
        v.any(),
        v.description(
          'A filter expression defining entities that will be aggregated for statistics. Supports ID, service, and edge functions. If no selector expression is specified, edge statistics are returned. ',
        ),
      ),
    ]),
  ),
  Period: v.optional(
    v.intersect([
      NullableIntegerSchema,
      v.pipe(v.any(), v.description('Aggregation period in seconds.')),
    ]),
  ),
  ForecastStatistics: v.optional(
    v.intersect([
      NullableBooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'The forecasted high and low fault count values. Forecast enabled requests require the EntitySelectorExpression ID be provided.',
        ),
      ),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([StringSchema, v.pipe(v.any(), v.description('Pagination token.'))]),
  ),
})

export type GetTimeSeriesServiceStatisticsRequest = v.InferOutput<
  typeof GetTimeSeriesServiceStatisticsRequestSchema
>

export const GetTraceGraphRequestSchema = v.object({
  TraceIds: v.intersect([
    TraceIdListSchema,
    v.pipe(v.any(), v.description('Trace IDs of requests for which to generate a service graph.')),
  ]),
  NextToken: v.optional(
    v.intersect([StringSchema, v.pipe(v.any(), v.description('Pagination token.'))]),
  ),
})

export type GetTraceGraphRequest = v.InferOutput<typeof GetTraceGraphRequestSchema>

export const TimeRangeTypeSchema = v.picklist(['TraceId', 'Event'])

export type TimeRangeType = v.InferOutput<typeof TimeRangeTypeSchema>

export const SamplingStrategySchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        SamplingStrategyNameSchema,
        v.pipe(v.any(), v.description('The name of a sampling rule.')),
      ]),
      Value: v.intersect([
        NullableDoubleSchema,
        v.pipe(v.any(), v.description('The value of a sampling rule.')),
      ]),
    }),
  ),
  v.description('The name and value of a sampling rule to apply to a trace summary.'),
)

export type SamplingStrategy = v.InferOutput<typeof SamplingStrategySchema>

export const GetTraceSummariesRequestSchema = v.object({
  StartTime: v.intersect([
    TimestampSchema,
    v.pipe(v.any(), v.description('The start of the time frame for which to retrieve traces.')),
  ]),
  EndTime: v.intersect([
    TimestampSchema,
    v.pipe(v.any(), v.description('The end of the time frame for which to retrieve traces.')),
  ]),
  TimeRangeType: v.optional(
    v.intersect([
      TimeRangeTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'A parameter to indicate whether to query trace summaries by TraceId or Event time.',
        ),
      ),
    ]),
  ),
  Sampling: v.optional(
    v.intersect([
      NullableBooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Set to <code>true</code> to get summaries for only a subset of available traces.',
        ),
      ),
    ]),
  ),
  SamplingStrategy: v.optional(
    v.intersect([
      SamplingStrategySchema,
      v.pipe(
        v.any(),
        v.description(
          'A parameter to indicate whether to enable sampling on trace summaries. Input parameters are Name and Value.',
        ),
      ),
    ]),
  ),
  FilterExpression: v.optional(
    v.intersect([
      FilterExpressionSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specify a filter expression to retrieve trace summaries for services or requests that meet certain requirements.',
        ),
      ),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specify the pagination token returned by a previous request to retrieve the next page of results.',
        ),
      ),
    ]),
  ),
})

export type GetTraceSummariesRequest = v.InferOutput<typeof GetTraceSummariesRequestSchema>

export const HostnameSchema = v.pipe(v.string(), v.maxCodePoints(255))

export type Hostname = v.InferOutput<typeof HostnameSchema>

export const ListResourcePoliciesRequestSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      ResourcePolicyNextTokenSchema,
      v.pipe(v.any(), v.description('Not currently supported.')),
    ]),
  }),
)

export type ListResourcePoliciesRequest = v.InferOutput<typeof ListResourcePoliciesRequestSchema>

export const ListTagsForResourceRequestSchema = v.object({
  ResourceARN: v.intersect([
    AmazonResourceNameSchema,
    v.pipe(
      v.any(),
      v.description('The Amazon Resource Number (ARN) of an X-Ray group or sampling rule.'),
    ),
  ]),
  NextToken: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A pagination token. If multiple pages of results are returned, use the <code>NextToken</code> value returned with the current page of results as the value of this parameter to get the next page of results.',
        ),
      ),
    ]),
  ),
})

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const PutEncryptionConfigRequestSchema = v.object({
  KeyId: v.optional(
    v.intersect([
      EncryptionKeyIdSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>An Amazon Web Services KMS key in one of the following formats:</p> <ul> <li> <p> <b>Alias</b> - The name of the key. For example, <code>alias/MyKey</code>.</p> </li> <li> <p> <b>Key ID</b> - The KMS key ID of the key. For example, <code>ae4aa6d49-a4d8-9df9-a475-4ff6d7898456</code>. Amazon Web Services X-Ray does not support asymmetric KMS keys.</p> </li> <li> <p> <b>ARN</b> - The full Amazon Resource Name of the key ID or alias. For example, <code>arn:aws:kms:us-east-2:123456789012:key/ae4aa6d49-a4d8-9df9-a475-4ff6d7898456</code>. Use this format to specify a key in a different account.</p> </li> </ul> <p>Omit this key if you set <code>Type</code> to <code>NONE</code>.</p>',
        ),
      ),
    ]),
  ),
  Type: v.intersect([
    EncryptionTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The type of encryption. Set to <code>KMS</code> to use your own key for encryption. Set to <code>NONE</code> for default encryption.',
      ),
    ),
  ]),
})

export type PutEncryptionConfigRequest = v.InferOutput<typeof PutEncryptionConfigRequestSchema>

export const PutResourcePolicyRequestSchema = v.object({
  PolicyName: v.intersect([
    PolicyNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of the resource policy. Must be unique within a specific Amazon Web Services account.',
      ),
    ),
  ]),
  PolicyDocument: v.intersect([
    PolicyDocumentSchema,
    v.pipe(v.any(), v.description('The resource policy document, which can be up to 5kb in size.')),
  ]),
  PolicyRevisionId: v.optional(
    v.intersect([
      PolicyRevisionIdSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies a specific policy revision, to ensure an atomic create operation. By default the resource policy is created if it does not exist, or updated with an incremented revision id. The revision id is unique to each policy in the account.</p> <p>If the policy revision id does not match the latest revision id, the operation will fail with an <code>InvalidPolicyRevisionIdException</code> exception. You can also provide a <code>PolicyRevisionId</code> of 0. In this case, the operation will fail with an <code>InvalidPolicyRevisionIdException</code> exception if a resource policy with the same name already exists. </p>',
        ),
      ),
    ]),
  ),
  BypassPolicyLockoutCheck: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A flag to indicate whether to bypass the resource policy lockout safety check.</p> <important> <p>Setting this value to true increases the risk that the policy becomes unmanageable. Do not set this value to true indiscriminately.</p> </important> <p>Use this parameter only when you include a policy in the request and you intend to prevent the principal that is making the request from making a subsequent <code>PutResourcePolicy</code> request.</p> <p>The default value is false.</p>',
        ),
      ),
    ]),
  ),
})

export type PutResourcePolicyRequest = v.InferOutput<typeof PutResourcePolicyRequestSchema>

export const TelemetryRecordListSchema = v.array(TelemetryRecordSchema)

export type TelemetryRecordList = v.InferOutput<typeof TelemetryRecordListSchema>

export const PutTelemetryRecordsRequestSchema = v.object({
  TelemetryRecords: v.intersect([
    TelemetryRecordListSchema,
    v.pipe(v.any(), v.description('<p/>')),
  ]),
  EC2InstanceId: v.optional(
    v.intersect([EC2InstanceIdSchema, v.pipe(v.any(), v.description('<p/>'))]),
  ),
  Hostname: v.optional(v.intersect([HostnameSchema, v.pipe(v.any(), v.description('<p/>'))])),
  ResourceARN: v.optional(v.intersect([ResourceARNSchema, v.pipe(v.any(), v.description('<p/>'))])),
})

export type PutTelemetryRecordsRequest = v.InferOutput<typeof PutTelemetryRecordsRequestSchema>

export const TraceSegmentDocumentListSchema = v.array(TraceSegmentDocumentSchema)

export type TraceSegmentDocumentList = v.InferOutput<typeof TraceSegmentDocumentListSchema>

export const PutTraceSegmentsRequestSchema = v.object({
  TraceSegmentDocuments: v.intersect([
    TraceSegmentDocumentListSchema,
    v.pipe(
      v.any(),
      v.description(
        'A string containing a JSON document defining one or more segments or subsegments.',
      ),
    ),
  ]),
})

export type PutTraceSegmentsRequest = v.InferOutput<typeof PutTraceSegmentsRequestSchema>

export const SamplingRuleUpdateSchema = v.pipe(
  v.partial(
    v.object({
      RuleName: v.intersect([
        RuleNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the sampling rule. Specify a rule by either name or ARN, but not both.',
          ),
        ),
      ]),
      RuleARN: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of the sampling rule. Specify a rule by either name or ARN, but not both.',
          ),
        ),
      ]),
      ResourceARN: v.intersect([
        ResourceARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'Matches the ARN of the Amazon Web Services resource on which the service runs.',
          ),
        ),
      ]),
      Priority: v.intersect([
        NullableIntegerSchema,
        v.pipe(v.any(), v.description('The priority of the sampling rule.')),
      ]),
      FixedRate: v.intersect([
        NullableDoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            'The percentage of matching requests to instrument, after the reservoir is exhausted.',
          ),
        ),
      ]),
      ReservoirSize: v.intersect([
        NullableIntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'A fixed number of matching requests to instrument per second, prior to applying the fixed rate. The reservoir is not used directly by services, but applies to all services using the rule collectively.',
          ),
        ),
      ]),
      Host: v.intersect([
        HostSchema,
        v.pipe(v.any(), v.description('Matches the hostname from a request URL.')),
      ]),
      ServiceName: v.intersect([
        ServiceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'Matches the <code>name</code> that the service uses to identify itself in segments.',
          ),
        ),
      ]),
      ServiceType: v.intersect([
        ServiceTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Matches the <code>origin</code> that the service uses to identify its type in segments.',
          ),
        ),
      ]),
      HTTPMethod: v.intersect([
        HTTPMethodSchema,
        v.pipe(v.any(), v.description('Matches the HTTP method of a request.')),
      ]),
      URLPath: v.intersect([
        URLPathSchema,
        v.pipe(v.any(), v.description('Matches the path from a request URL.')),
      ]),
      Attributes: v.intersect([
        AttributeMapSchema,
        v.pipe(v.any(), v.description('Matches attributes derived from the request.')),
      ]),
    }),
  ),
  v.description("A document specifying changes to a sampling rule's configuration."),
)

export type SamplingRuleUpdate = v.InferOutput<typeof SamplingRuleUpdateSchema>

export const TagKeyListSchema = v.pipe(v.array(TagKeySchema), v.minLength(0), v.maxLength(200))

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const TagResourceRequestSchema = v.object({
  ResourceARN: v.intersect([
    AmazonResourceNameSchema,
    v.pipe(
      v.any(),
      v.description('The Amazon Resource Number (ARN) of an X-Ray group or sampling rule.'),
    ),
  ]),
  Tags: v.intersect([
    TagListSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>A map that contains one or more tag keys and tag values to attach to an X-Ray group or sampling rule. For more information about ways to use tags, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services resources</a> in the <i>Amazon Web Services General Reference</i>.</p> <p>The following restrictions apply to tags:</p> <ul> <li> <p>Maximum number of user-applied tags per resource: 50</p> </li> <li> <p>Maximum tag key length: 128 Unicode characters</p> </li> <li> <p>Maximum tag value length: 256 Unicode characters</p> </li> <li> <p>Valid values for key and value: a-z, A-Z, 0-9, space, and the following characters: _ . : / = + - and @</p> </li> <li> <p>Tag keys and values are case sensitive.</p> </li> <li> <p>Don\'t use <code>aws:</code> as a prefix for keys; it\'s reserved for Amazon Web Services use. You cannot edit or delete system tags.</p> </li> </ul>',
      ),
    ),
  ]),
})

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = v.object({
  ResourceARN: v.intersect([
    AmazonResourceNameSchema,
    v.pipe(
      v.any(),
      v.description('The Amazon Resource Number (ARN) of an X-Ray group or sampling rule.'),
    ),
  ]),
  TagKeys: v.intersect([
    TagKeyListSchema,
    v.pipe(
      v.any(),
      v.description(
        'Keys for one or more tags that you want to remove from an X-Ray group or sampling rule.',
      ),
    ),
  ]),
})

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateGroupRequestSchema = v.partial(
  v.object({
    GroupName: v.intersect([
      GroupNameSchema,
      v.pipe(v.any(), v.description('The case-sensitive name of the group.')),
    ]),
    GroupARN: v.intersect([
      GroupARNSchema,
      v.pipe(v.any(), v.description('The ARN that was generated upon creation.')),
    ]),
    FilterExpression: v.intersect([
      FilterExpressionSchema,
      v.pipe(
        v.any(),
        v.description('The updated filter expression defining criteria by which to group traces.'),
      ),
    ]),
    InsightsConfiguration: v.intersect([
      InsightsConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The structure containing configurations related to insights.</p> <ul> <li> <p>The InsightsEnabled boolean can be set to true to enable insights for the group or false to disable insights for the group.</p> </li> <li> <p>The NotificationsEnabled boolean can be set to true to enable insights notifications for the group. Notifications can only be enabled on a group with InsightsEnabled set to true.</p> </li> </ul>',
        ),
      ),
    ]),
  }),
)

export type UpdateGroupRequest = v.InferOutput<typeof UpdateGroupRequestSchema>

export const UpdateSamplingRuleRequestSchema = v.object({
  SamplingRuleUpdate: v.intersect([
    SamplingRuleUpdateSchema,
    v.pipe(v.any(), v.description('The rule and fields to change.')),
  ]),
})

export type UpdateSamplingRuleRequest = v.InferOutput<typeof UpdateSamplingRuleRequestSchema>

export const XAmzContentSha256ParamsSchema = v.string()
export const XAmzDateParamsSchema = v.string()
export const XAmzAlgorithmParamsSchema = v.string()
export const XAmzCredentialParamsSchema = v.string()
export const XAmzSecurityTokenParamsSchema = v.string()
export const XAmzSignatureParamsSchema = v.string()
export const XAmzSignedHeadersParamsSchema = v.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postTracesHandler = defineHandler({
  query: v.partial(v.object({ NextToken: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    TraceIds: v.pipe(
      v.array(TraceIdSchema),
      v.description('Specify the trace IDs of requests for which to retrieve segments.'),
    ),
    NextToken: v.optional(v.pipe(v.string(), v.description('Pagination token.'))),
  }),
  response: BatchGetTracesResultSchema,
})

export const postCreateGroupHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    GroupName: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
      v.description(
        'The case-sensitive name of the new group. Default is a reserved name and names must be unique.',
      ),
    ),
    FilterExpression: v.optional(
      v.pipe(
        v.string(),
        v.description('The filter expression defining criteria by which to group traces.'),
      ),
    ),
    InsightsConfiguration: v.optional(
      v.pipe(
        v.partial(
          v.object({
            InsightsEnabled: v.intersect([
              NullableBooleanSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Set the InsightsEnabled value to true to enable insights or false to disable insights.',
                ),
              ),
            ]),
            NotificationsEnabled: v.intersect([
              NullableBooleanSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Set the NotificationsEnabled value to true to enable insights notifications. Notifications can only be enabled on a group with InsightsEnabled set to true.',
                ),
              ),
            ]),
          }),
        ),
        v.description('The structure containing configurations related to insights.'),
      ),
    ),
    Tags: v.optional(
      v.pipe(
        v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(200)),
        v.description(
          '<p>A map that contains one or more tag keys and tag values to attach to an X-Ray group. For more information about ways to use tags, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services resources</a> in the <i>Amazon Web Services General Reference</i>.</p> <p>The following restrictions apply to tags:</p> <ul> <li> <p>Maximum number of user-applied tags per resource: 50</p> </li> <li> <p>Maximum tag key length: 128 Unicode characters</p> </li> <li> <p>Maximum tag value length: 256 Unicode characters</p> </li> <li> <p>Valid values for key and value: a-z, A-Z, 0-9, space, and the following characters: _ . : / = + - and @</p> </li> <li> <p>Tag keys and values are case sensitive.</p> </li> <li> <p>Don\'t use <code>aws:</code> as a prefix for keys; it\'s reserved for Amazon Web Services use.</p> </li> </ul>',
        ),
      ),
    ),
  }),
  response: CreateGroupResultSchema,
})

export const postCreateSamplingRuleHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    SamplingRule: v.pipe(
      v.partial(
        v.object({
          RuleName: v.intersect([
            RuleNameSchema,
            v.pipe(
              v.any(),
              v.description(
                'The name of the sampling rule. Specify a rule by either name or ARN, but not both.',
              ),
            ),
          ]),
          RuleARN: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'The ARN of the sampling rule. Specify a rule by either name or ARN, but not both.',
              ),
            ),
          ]),
          ResourceARN: v.intersect([
            ResourceARNSchema,
            v.pipe(
              v.any(),
              v.description(
                'Matches the ARN of the Amazon Web Services resource on which the service runs.',
              ),
            ),
          ]),
          Priority: v.intersect([
            PrioritySchema,
            v.pipe(v.any(), v.description('The priority of the sampling rule.')),
          ]),
          FixedRate: v.intersect([
            FixedRateSchema,
            v.pipe(
              v.any(),
              v.description(
                'The percentage of matching requests to instrument, after the reservoir is exhausted.',
              ),
            ),
          ]),
          ReservoirSize: v.intersect([
            ReservoirSizeSchema,
            v.pipe(
              v.any(),
              v.description(
                'A fixed number of matching requests to instrument per second, prior to applying the fixed rate. The reservoir is not used directly by services, but applies to all services using the rule collectively.',
              ),
            ),
          ]),
          ServiceName: v.intersect([
            ServiceNameSchema,
            v.pipe(
              v.any(),
              v.description(
                'Matches the <code>name</code> that the service uses to identify itself in segments.',
              ),
            ),
          ]),
          ServiceType: v.intersect([
            ServiceTypeSchema,
            v.pipe(
              v.any(),
              v.description(
                'Matches the <code>origin</code> that the service uses to identify its type in segments.',
              ),
            ),
          ]),
          Host: v.intersect([
            HostSchema,
            v.pipe(v.any(), v.description('Matches the hostname from a request URL.')),
          ]),
          HTTPMethod: v.intersect([
            HTTPMethodSchema,
            v.pipe(v.any(), v.description('Matches the HTTP method of a request.')),
          ]),
          URLPath: v.intersect([
            URLPathSchema,
            v.pipe(v.any(), v.description('Matches the path from a request URL.')),
          ]),
          Version: v.intersect([
            VersionSchema,
            v.pipe(
              v.any(),
              v.description('The version of the sampling rule format (<code>1</code>).'),
            ),
          ]),
          Attributes: v.intersect([
            AttributeMapSchema,
            v.pipe(v.any(), v.description('Matches attributes derived from the request.')),
          ]),
        }),
      ),
      v.description(
        "A sampling rule that services use to decide whether to instrument a request. Rule fields can match properties of the service, or properties of a request. The service can ignore rules that don't match its properties.",
      ),
    ),
    Tags: v.optional(
      v.pipe(
        v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(200)),
        v.description(
          '<p>A map that contains one or more tag keys and tag values to attach to an X-Ray sampling rule. For more information about ways to use tags, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services resources</a> in the <i>Amazon Web Services General Reference</i>.</p> <p>The following restrictions apply to tags:</p> <ul> <li> <p>Maximum number of user-applied tags per resource: 50</p> </li> <li> <p>Maximum tag key length: 128 Unicode characters</p> </li> <li> <p>Maximum tag value length: 256 Unicode characters</p> </li> <li> <p>Valid values for key and value: a-z, A-Z, 0-9, space, and the following characters: _ . : / = + - and @</p> </li> <li> <p>Tag keys and values are case sensitive.</p> </li> <li> <p>Don\'t use <code>aws:</code> as a prefix for keys; it\'s reserved for Amazon Web Services use.</p> </li> </ul>',
        ),
      ),
    ),
  }),
  response: CreateSamplingRuleResultSchema,
})

export const postDeleteGroupHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      GroupName: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
        v.description('The case-sensitive name of the group.'),
      ),
      GroupARN: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(400)),
        v.description('The ARN of the group that was generated on creation.'),
      ),
    }),
  ),
  response: DeleteGroupResultSchema,
})

export const postDeleteResourcePolicyHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    PolicyName: v.pipe(
      v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description('The name of the resource policy to delete.'),
    ),
    PolicyRevisionId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Specifies a specific policy revision to delete. Provide a <code>PolicyRevisionId</code> to ensure an atomic delete operation. If the provided revision id does not match the latest policy revision id, an <code>InvalidPolicyRevisionIdException</code> exception is returned. ',
        ),
      ),
    ),
  }),
  response: DeleteResourcePolicyResultSchema,
})

export const postDeleteSamplingRuleHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      RuleName: v.pipe(
        v.string(),
        v.description(
          'The name of the sampling rule. Specify a rule by either name or ARN, but not both.',
        ),
      ),
      RuleARN: v.pipe(
        v.string(),
        v.description(
          'The ARN of the sampling rule. Specify a rule by either name or ARN, but not both.',
        ),
      ),
    }),
  ),
  response: DeleteSamplingRuleResultSchema,
})

export const postEncryptionConfigHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetEncryptionConfigResultSchema,
})

export const postGetGroupHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      GroupName: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
        v.description('The case-sensitive name of the group.'),
      ),
      GroupARN: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(400)),
        v.description('The ARN of the group that was generated on creation.'),
      ),
    }),
  ),
  response: GetGroupResultSchema,
})

export const postGroupsHandler = defineHandler({
  query: v.partial(v.object({ NextToken: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      NextToken: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        v.description('Pagination token.'),
      ),
    }),
  ),
  response: GetGroupsResultSchema,
})

export const postInsightHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    InsightId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-5][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}/,
        ),
      ),
      v.description(
        "The insight's unique identifier. Use the GetInsightSummaries action to retrieve an InsightId.",
      ),
    ),
  }),
  response: GetInsightResultSchema,
})

export const postInsightEventsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    InsightId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-5][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}/,
        ),
      ),
      v.description(
        "The insight's unique identifier. Use the GetInsightSummaries action to retrieve an InsightId.",
      ),
    ),
    MaxResults: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
        v.description('Used to retrieve at most the specified value of events.'),
      ),
    ),
    NextToken: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
        v.description(
          'Specify the pagination token returned by a previous request to retrieve the next page of events. ',
        ),
      ),
    ),
  }),
  response: GetInsightEventsResultSchema,
})

export const postInsightImpactGraphHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    InsightId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-5][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}/,
        ),
      ),
      v.description(
        "The insight's unique identifier. Use the GetInsightSummaries action to retrieve an InsightId.",
      ),
    ),
    StartTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        "The estimated start time of the insight, in Unix time seconds. The StartTime is inclusive of the value provided and can't be more than 30 days old.",
      ),
    ),
    EndTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        "The estimated end time of the insight, in Unix time seconds. The EndTime is exclusive of the value provided. The time range between the start time and end time can't be more than six hours. ",
      ),
    ),
    NextToken: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
        v.description(
          'Specify the pagination token returned by a previous request to retrieve the next page of results. ',
        ),
      ),
    ),
  }),
  response: GetInsightImpactGraphResultSchema,
})

export const postInsightSummariesHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    States: v.optional(
      v.pipe(
        v.pipe(v.array(InsightStateSchema), v.minLength(0), v.maxLength(1)),
        v.description('The list of insight states. '),
      ),
    ),
    GroupARN: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(400)),
        v.description(
          "The Amazon Resource Name (ARN) of the group. Required if the GroupName isn't provided.",
        ),
      ),
    ),
    GroupName: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
        v.description("The name of the group. Required if the GroupARN isn't provided."),
      ),
    ),
    StartTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        "The beginning of the time frame in which the insights started. The start time can't be more than 30 days old.",
      ),
    ),
    EndTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        "The end of the time frame in which the insights ended. The end time can't be more than 30 days old.",
      ),
    ),
    MaxResults: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
        v.description('The maximum number of results to display.'),
      ),
    ),
    NextToken: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
        v.description('Pagination token.'),
      ),
    ),
  }),
  response: GetInsightSummariesResultSchema,
})

export const postGetSamplingRulesHandler = defineHandler({
  query: v.partial(v.object({ NextToken: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(v.object({ NextToken: v.pipe(v.string(), v.description('Pagination token.')) })),
  response: GetSamplingRulesResultSchema,
})

export const postSamplingStatisticSummariesHandler = defineHandler({
  query: v.partial(v.object({ NextToken: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(v.object({ NextToken: v.pipe(v.string(), v.description('Pagination token.')) })),
  response: GetSamplingStatisticSummariesResultSchema,
})

export const postSamplingTargetsHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    SamplingStatisticsDocuments: v.pipe(
      v.pipe(v.array(SamplingStatisticsDocumentSchema), v.maxLength(25)),
      v.description('Information about rules that the service is using to sample requests.'),
    ),
  }),
  response: GetSamplingTargetsResultSchema,
})

export const postServiceGraphHandler = defineHandler({
  query: v.partial(v.object({ NextToken: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    StartTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The start of the time frame for which to generate a graph.'),
    ),
    EndTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The end of the timeframe for which to generate a graph.'),
    ),
    GroupName: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
        v.description('The name of a group based on which you want to generate a graph.'),
      ),
    ),
    GroupARN: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(400)),
        v.description(
          'The Amazon Resource Name (ARN) of a group based on which you want to generate a graph.',
        ),
      ),
    ),
    NextToken: v.optional(v.pipe(v.string(), v.description('Pagination token.'))),
  }),
  response: GetServiceGraphResultSchema,
})

export const postTimeSeriesServiceStatisticsHandler = defineHandler({
  query: v.partial(v.object({ NextToken: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    StartTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The start of the time frame for which to aggregate statistics.'),
    ),
    EndTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The end of the time frame for which to aggregate statistics.'),
    ),
    GroupName: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
        v.description('The case-sensitive name of the group for which to pull statistics from.'),
      ),
    ),
    GroupARN: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(400)),
        v.description(
          'The Amazon Resource Name (ARN) of the group for which to pull statistics from.',
        ),
      ),
    ),
    EntitySelectorExpression: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
        v.description(
          'A filter expression defining entities that will be aggregated for statistics. Supports ID, service, and edge functions. If no selector expression is specified, edge statistics are returned. ',
        ),
      ),
    ),
    Period: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Aggregation period in seconds.')),
    ),
    ForecastStatistics: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'The forecasted high and low fault count values. Forecast enabled requests require the EntitySelectorExpression ID be provided.',
        ),
      ),
    ),
    NextToken: v.optional(v.pipe(v.string(), v.description('Pagination token.'))),
  }),
  response: GetTimeSeriesServiceStatisticsResultSchema,
})

export const postTraceGraphHandler = defineHandler({
  query: v.partial(v.object({ NextToken: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    TraceIds: v.pipe(
      v.array(TraceIdSchema),
      v.description('Trace IDs of requests for which to generate a service graph.'),
    ),
    NextToken: v.optional(v.pipe(v.string(), v.description('Pagination token.'))),
  }),
  response: GetTraceGraphResultSchema,
})

export const postTraceSummariesHandler = defineHandler({
  query: v.partial(v.object({ NextToken: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    StartTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The start of the time frame for which to retrieve traces.'),
    ),
    EndTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The end of the time frame for which to retrieve traces.'),
    ),
    TimeRangeType: v.optional(
      v.pipe(
        v.picklist(['TraceId', 'Event']),
        v.description(
          'A parameter to indicate whether to query trace summaries by TraceId or Event time.',
        ),
      ),
    ),
    Sampling: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Set to <code>true</code> to get summaries for only a subset of available traces.',
        ),
      ),
    ),
    SamplingStrategy: v.optional(
      v.pipe(
        v.partial(
          v.object({
            Name: v.intersect([
              SamplingStrategyNameSchema,
              v.pipe(v.any(), v.description('The name of a sampling rule.')),
            ]),
            Value: v.intersect([
              NullableDoubleSchema,
              v.pipe(v.any(), v.description('The value of a sampling rule.')),
            ]),
          }),
        ),
        v.description('The name and value of a sampling rule to apply to a trace summary.'),
      ),
    ),
    FilterExpression: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Specify a filter expression to retrieve trace summaries for services or requests that meet certain requirements.',
        ),
      ),
    ),
    NextToken: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Specify the pagination token returned by a previous request to retrieve the next page of results.',
        ),
      ),
    ),
  }),
  response: GetTraceSummariesResultSchema,
})

export const postListResourcePoliciesHandler = defineHandler({
  query: v.partial(v.object({ NextToken: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      NextToken: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        v.description('Not currently supported.'),
      ),
    }),
  ),
  response: ListResourcePoliciesResultSchema,
})

export const postListTagsForResourceHandler = defineHandler({
  query: v.partial(v.object({ NextToken: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    ResourceARN: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1011)),
      v.description('The Amazon Resource Number (ARN) of an X-Ray group or sampling rule.'),
    ),
    NextToken: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A pagination token. If multiple pages of results are returned, use the <code>NextToken</code> value returned with the current page of results as the value of this parameter to get the next page of results.',
        ),
      ),
    ),
  }),
  response: ListTagsForResourceResponseSchema,
})

export const postPutEncryptionConfigHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    KeyId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(3000)),
        v.description(
          '<p>An Amazon Web Services KMS key in one of the following formats:</p> <ul> <li> <p> <b>Alias</b> - The name of the key. For example, <code>alias/MyKey</code>.</p> </li> <li> <p> <b>Key ID</b> - The KMS key ID of the key. For example, <code>ae4aa6d49-a4d8-9df9-a475-4ff6d7898456</code>. Amazon Web Services X-Ray does not support asymmetric KMS keys.</p> </li> <li> <p> <b>ARN</b> - The full Amazon Resource Name of the key ID or alias. For example, <code>arn:aws:kms:us-east-2:123456789012:key/ae4aa6d49-a4d8-9df9-a475-4ff6d7898456</code>. Use this format to specify a key in a different account.</p> </li> </ul> <p>Omit this key if you set <code>Type</code> to <code>NONE</code>.</p>',
        ),
      ),
    ),
    Type: v.pipe(
      v.picklist(['NONE', 'KMS']),
      v.description(
        'The type of encryption. Set to <code>KMS</code> to use your own key for encryption. Set to <code>NONE</code> for default encryption.',
      ),
    ),
  }),
  response: PutEncryptionConfigResultSchema,
})

export const postPutResourcePolicyHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    PolicyName: v.pipe(
      v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description(
        'The name of the resource policy. Must be unique within a specific Amazon Web Services account.',
      ),
    ),
    PolicyDocument: v.pipe(
      v.string(),
      v.description('The resource policy document, which can be up to 5kb in size.'),
    ),
    PolicyRevisionId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '<p>Specifies a specific policy revision, to ensure an atomic create operation. By default the resource policy is created if it does not exist, or updated with an incremented revision id. The revision id is unique to each policy in the account.</p> <p>If the policy revision id does not match the latest revision id, the operation will fail with an <code>InvalidPolicyRevisionIdException</code> exception. You can also provide a <code>PolicyRevisionId</code> of 0. In this case, the operation will fail with an <code>InvalidPolicyRevisionIdException</code> exception if a resource policy with the same name already exists. </p>',
        ),
      ),
    ),
    BypassPolicyLockoutCheck: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          '<p>A flag to indicate whether to bypass the resource policy lockout safety check.</p> <important> <p>Setting this value to true increases the risk that the policy becomes unmanageable. Do not set this value to true indiscriminately.</p> </important> <p>Use this parameter only when you include a policy in the request and you intend to prevent the principal that is making the request from making a subsequent <code>PutResourcePolicy</code> request.</p> <p>The default value is false.</p>',
        ),
      ),
    ),
  }),
  response: PutResourcePolicyResultSchema,
})

export const postTelemetryRecordsHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    TelemetryRecords: v.pipe(v.array(TelemetryRecordSchema), v.description('<p/>')),
    EC2InstanceId: v.optional(
      v.pipe(v.pipe(v.string(), v.maxCodePoints(20)), v.description('<p/>')),
    ),
    Hostname: v.optional(v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('<p/>'))),
    ResourceARN: v.optional(
      v.pipe(v.pipe(v.string(), v.maxCodePoints(500)), v.description('<p/>')),
    ),
  }),
  response: PutTelemetryRecordsResultSchema,
})

export const postTraceSegmentsHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    TraceSegmentDocuments: v.pipe(
      v.array(TraceSegmentDocumentSchema),
      v.description(
        'A string containing a JSON document defining one or more segments or subsegments.',
      ),
    ),
  }),
  response: PutTraceSegmentsResultSchema,
})

export const postTagResourceHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    ResourceARN: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1011)),
      v.description('The Amazon Resource Number (ARN) of an X-Ray group or sampling rule.'),
    ),
    Tags: v.pipe(
      v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(200)),
      v.description(
        '<p>A map that contains one or more tag keys and tag values to attach to an X-Ray group or sampling rule. For more information about ways to use tags, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services resources</a> in the <i>Amazon Web Services General Reference</i>.</p> <p>The following restrictions apply to tags:</p> <ul> <li> <p>Maximum number of user-applied tags per resource: 50</p> </li> <li> <p>Maximum tag key length: 128 Unicode characters</p> </li> <li> <p>Maximum tag value length: 256 Unicode characters</p> </li> <li> <p>Valid values for key and value: a-z, A-Z, 0-9, space, and the following characters: _ . : / = + - and @</p> </li> <li> <p>Tag keys and values are case sensitive.</p> </li> <li> <p>Don\'t use <code>aws:</code> as a prefix for keys; it\'s reserved for Amazon Web Services use. You cannot edit or delete system tags.</p> </li> </ul>',
      ),
    ),
  }),
  response: TagResourceResponseSchema,
})

export const postUntagResourceHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    ResourceARN: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1011)),
      v.description('The Amazon Resource Number (ARN) of an X-Ray group or sampling rule.'),
    ),
    TagKeys: v.pipe(
      v.pipe(v.array(TagKeySchema), v.minLength(0), v.maxLength(200)),
      v.description(
        'Keys for one or more tags that you want to remove from an X-Ray group or sampling rule.',
      ),
    ),
  }),
  response: UntagResourceResponseSchema,
})

export const postUpdateGroupHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      GroupName: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
        v.description('The case-sensitive name of the group.'),
      ),
      GroupARN: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(400)),
        v.description('The ARN that was generated upon creation.'),
      ),
      FilterExpression: v.pipe(
        v.string(),
        v.description('The updated filter expression defining criteria by which to group traces.'),
      ),
      InsightsConfiguration: v.pipe(
        v.partial(
          v.object({
            InsightsEnabled: v.intersect([
              NullableBooleanSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Set the InsightsEnabled value to true to enable insights or false to disable insights.',
                ),
              ),
            ]),
            NotificationsEnabled: v.intersect([
              NullableBooleanSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Set the NotificationsEnabled value to true to enable insights notifications. Notifications can only be enabled on a group with InsightsEnabled set to true.',
                ),
              ),
            ]),
          }),
        ),
        v.description('The structure containing configurations related to insights.'),
      ),
    }),
  ),
  response: UpdateGroupResultSchema,
})

export const postUpdateSamplingRuleHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    SamplingRuleUpdate: v.pipe(
      v.partial(
        v.object({
          RuleName: v.intersect([
            RuleNameSchema,
            v.pipe(
              v.any(),
              v.description(
                'The name of the sampling rule. Specify a rule by either name or ARN, but not both.',
              ),
            ),
          ]),
          RuleARN: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'The ARN of the sampling rule. Specify a rule by either name or ARN, but not both.',
              ),
            ),
          ]),
          ResourceARN: v.intersect([
            ResourceARNSchema,
            v.pipe(
              v.any(),
              v.description(
                'Matches the ARN of the Amazon Web Services resource on which the service runs.',
              ),
            ),
          ]),
          Priority: v.intersect([
            NullableIntegerSchema,
            v.pipe(v.any(), v.description('The priority of the sampling rule.')),
          ]),
          FixedRate: v.intersect([
            NullableDoubleSchema,
            v.pipe(
              v.any(),
              v.description(
                'The percentage of matching requests to instrument, after the reservoir is exhausted.',
              ),
            ),
          ]),
          ReservoirSize: v.intersect([
            NullableIntegerSchema,
            v.pipe(
              v.any(),
              v.description(
                'A fixed number of matching requests to instrument per second, prior to applying the fixed rate. The reservoir is not used directly by services, but applies to all services using the rule collectively.',
              ),
            ),
          ]),
          Host: v.intersect([
            HostSchema,
            v.pipe(v.any(), v.description('Matches the hostname from a request URL.')),
          ]),
          ServiceName: v.intersect([
            ServiceNameSchema,
            v.pipe(
              v.any(),
              v.description(
                'Matches the <code>name</code> that the service uses to identify itself in segments.',
              ),
            ),
          ]),
          ServiceType: v.intersect([
            ServiceTypeSchema,
            v.pipe(
              v.any(),
              v.description(
                'Matches the <code>origin</code> that the service uses to identify its type in segments.',
              ),
            ),
          ]),
          HTTPMethod: v.intersect([
            HTTPMethodSchema,
            v.pipe(v.any(), v.description('Matches the HTTP method of a request.')),
          ]),
          URLPath: v.intersect([
            URLPathSchema,
            v.pipe(v.any(), v.description('Matches the path from a request URL.')),
          ]),
          Attributes: v.intersect([
            AttributeMapSchema,
            v.pipe(v.any(), v.description('Matches attributes derived from the request.')),
          ]),
        }),
      ),
      v.description("A document specifying changes to a sampling rule's configuration."),
    ),
  }),
  response: UpdateSamplingRuleResultSchema,
})
