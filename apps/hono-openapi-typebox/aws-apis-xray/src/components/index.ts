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

export const TraceIdSchema = Type.String({ ref: 'TraceId', minLength: 1, maxLength: 35 })

export type TraceId = Static<typeof TraceIdSchema>

export const NullableDoubleSchema = Type.Number({ ref: 'NullableDouble' })

export type NullableDouble = Static<typeof NullableDoubleSchema>

export const NullableBooleanSchema = Type.Boolean({ ref: 'NullableBoolean' })

export type NullableBoolean = Static<typeof NullableBooleanSchema>

export const SegmentIdSchema = Type.String({ ref: 'SegmentId' })

export type SegmentId = Static<typeof SegmentIdSchema>

export const SegmentDocumentSchema = Type.String({ ref: 'SegmentDocument', minLength: 1 })

export type SegmentDocument = Static<typeof SegmentDocumentSchema>

export const SegmentSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([SegmentIdSchema, Type.Any({ description: "The segment's ID." })]),
    ),
    Document: Type.Optional(
      Type.Intersect([SegmentDocumentSchema, Type.Any({ description: 'The segment document.' })]),
    ),
  },
  {
    ref: 'Segment',
    description:
      '<p>A segment from a trace that has been ingested by the X-Ray service. The segment can be compiled from documents uploaded with <a href="https://docs.aws.amazon.com/xray/latest/api/API_PutTraceSegments.html">PutTraceSegments</a>, or an <code>inferred</code> segment for a downstream service, generated from a subsegment sent by the service that called it.</p> <p>For the full segment document schema, see <a href="https://docs.aws.amazon.com/xray/latest/devguide/xray-api-segmentdocuments.html">Amazon Web Services X-Ray Segment Documents</a> in the <i>Amazon Web Services X-Ray Developer Guide</i>.</p>',
  },
)

export type Segment = Static<typeof SegmentSchema>

export const SegmentListSchema = Type.Array(SegmentSchema, { ref: 'SegmentList' })

export type SegmentList = Static<typeof SegmentListSchema>

export const TraceSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        TraceIdSchema,
        Type.Any({
          description:
            "The unique identifier for the request that generated the trace's segments and subsegments.",
        }),
      ]),
    ),
    Duration: Type.Optional(
      Type.Intersect([
        NullableDoubleSchema,
        Type.Any({
          description:
            'The length of time in seconds between the start time of the root segment and the end time of the last segment that completed.',
        }),
      ]),
    ),
    LimitExceeded: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({
          description:
            'LimitExceeded is set to true when the trace has exceeded the <code>Trace document size</code> limit. For more information about this limit and other X-Ray limits and quotas, see <a href="https://docs.aws.amazon.com/general/latest/gr/xray.html">Amazon Web Services X-Ray endpoints and quotas</a>.',
        }),
      ]),
    ),
    Segments: Type.Optional(
      Type.Intersect([
        SegmentListSchema,
        Type.Any({
          description:
            'Segment documents for the segments and subsegments that comprise the trace.',
        }),
      ]),
    ),
  },
  { ref: 'Trace', description: 'A collection of segment documents with matching trace IDs.' },
)

export type Trace = Static<typeof TraceSchema>

export const TraceListSchema = Type.Array(TraceSchema, { ref: 'TraceList' })

export type TraceList = Static<typeof TraceListSchema>

export const UnprocessedTraceIdListSchema = Type.Array(TraceIdSchema, {
  ref: 'UnprocessedTraceIdList',
})

export type UnprocessedTraceIdList = Static<typeof UnprocessedTraceIdListSchema>

export const StringSchema = Type.String({ ref: 'String' })

export type String = Static<typeof StringSchema>

export const BatchGetTracesResultSchema = Type.Object(
  {
    Traces: Type.Optional(
      Type.Intersect([
        TraceListSchema,
        Type.Any({ description: 'Full traces for the specified requests.' }),
      ]),
    ),
    UnprocessedTraceIds: Type.Optional(
      Type.Intersect([
        UnprocessedTraceIdListSchema,
        Type.Any({ description: "Trace IDs of requests that haven't been processed." }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Pagination token.' })]),
    ),
  },
  { ref: 'BatchGetTracesResult' },
)

export type BatchGetTracesResult = Static<typeof BatchGetTracesResultSchema>

export const InvalidRequestExceptionSchema = Type.Any({ ref: 'InvalidRequestException' })

export type InvalidRequestException = Static<typeof InvalidRequestExceptionSchema>

export const ThrottledExceptionSchema = Type.Any({ ref: 'ThrottledException' })

export type ThrottledException = Static<typeof ThrottledExceptionSchema>

export const InsightsConfigurationSchema = Type.Object(
  {
    InsightsEnabled: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({
          description:
            'Set the InsightsEnabled value to true to enable insights or false to disable insights.',
        }),
      ]),
    ),
    NotificationsEnabled: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({
          description:
            'Set the NotificationsEnabled value to true to enable insights notifications. Notifications can only be enabled on a group with InsightsEnabled set to true.',
        }),
      ]),
    ),
  },
  {
    ref: 'InsightsConfiguration',
    description: 'The structure containing configurations related to insights.',
  },
)

export type InsightsConfiguration = Static<typeof InsightsConfigurationSchema>

export const GroupSchema = Type.Object(
  {
    GroupName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The unique case-sensitive name of the group.' }),
      ]),
    ),
    GroupARN: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the group generated based on the GroupName.',
        }),
      ]),
    ),
    FilterExpression: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The filter expression defining the parameters to include traces.',
        }),
      ]),
    ),
    InsightsConfiguration: Type.Optional(
      Type.Intersect([
        InsightsConfigurationSchema,
        Type.Any({
          description:
            '<p>The structure containing configurations related to insights.</p> <ul> <li> <p>The InsightsEnabled boolean can be set to true to enable insights for the group or false to disable insights for the group.</p> </li> <li> <p>The NotificationsEnabled boolean can be set to true to enable insights notifications through Amazon EventBridge for the group.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'Group', description: 'Details and metadata for a group.' },
)

export type Group = Static<typeof GroupSchema>

export const CreateGroupResultSchema = Type.Object(
  {
    Group: Type.Optional(
      Type.Intersect([
        GroupSchema,
        Type.Any({
          description:
            'The group that was created. Contains the name of the group that was created, the Amazon Resource Name (ARN) of the group that was generated based on the group name, the filter expression, and the insight configuration that was assigned to the group.',
        }),
      ]),
    ),
  },
  { ref: 'CreateGroupResult' },
)

export type CreateGroupResult = Static<typeof CreateGroupResultSchema>

export const TagKeySchema = Type.String({ ref: 'TagKey', minLength: 1, maxLength: 128 })

export type TagKey = Static<typeof TagKeySchema>

export const TagValueSchema = Type.String({ ref: 'TagValue', minLength: 0, maxLength: 256 })

export type TagValue = Static<typeof TagValueSchema>

export const TagSchema = Type.Object(
  {
    Key: Type.Intersect([
      TagKeySchema,
      Type.Any({
        description:
          'A tag key, such as <code>Stage</code> or <code>Name</code>. A tag key cannot be empty. The key can be a maximum of 128 characters, and can contain only Unicode letters, numbers, or separators, or the following special characters: <code>+ - = . _ : /</code> ',
      }),
    ]),
    Value: Type.Intersect([
      TagValueSchema,
      Type.Any({
        description:
          'An optional tag value, such as <code>Production</code> or <code>test-only</code>. The value can be a maximum of 255 characters, and contain only Unicode letters, numbers, or separators, or the following special characters: <code>+ - = . _ : /</code> ',
      }),
    ]),
  },
  {
    ref: 'Tag',
    description:
      '<p>A map that contains tag keys and tag values to attach to an Amazon Web Services X-Ray group or sampling rule. For more information about ways to use tags, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services resources</a> in the <i>Amazon Web Services General Reference</i>.</p> <p>The following restrictions apply to tags:</p> <ul> <li> <p>Maximum number of user-applied tags per resource: 50</p> </li> <li> <p>Tag keys and values are case sensitive.</p> </li> <li> <p>Don\'t use <code>aws:</code> as a prefix for keys; it\'s reserved for Amazon Web Services use. You cannot edit or delete system tags.</p> </li> </ul>',
  },
)

export type Tag = Static<typeof TagSchema>

export const RuleNameSchema = Type.String({ ref: 'RuleName', minLength: 1, maxLength: 32 })

export type RuleName = Static<typeof RuleNameSchema>

export const ResourceARNSchema = Type.String({ ref: 'ResourceARN', maxLength: 500 })

export type ResourceARN = Static<typeof ResourceARNSchema>

export const PrioritySchema = Type.Integer({ ref: 'Priority', minimum: 1, maximum: 9999 })

export type Priority = Static<typeof PrioritySchema>

export const FixedRateSchema = Type.Number({ ref: 'FixedRate', minimum: 0, maximum: 1 })

export type FixedRate = Static<typeof FixedRateSchema>

export const ReservoirSizeSchema = Type.Integer({ ref: 'ReservoirSize', minimum: 0 })

export type ReservoirSize = Static<typeof ReservoirSizeSchema>

export const ServiceNameSchema = Type.String({ ref: 'ServiceName', maxLength: 64 })

export type ServiceName = Static<typeof ServiceNameSchema>

export const ServiceTypeSchema = Type.String({ ref: 'ServiceType', maxLength: 64 })

export type ServiceType = Static<typeof ServiceTypeSchema>

export const HostSchema = Type.String({ ref: 'Host', maxLength: 64 })

export type Host = Static<typeof HostSchema>

export const HTTPMethodSchema = Type.String({ ref: 'HTTPMethod', maxLength: 10 })

export type HTTPMethod = Static<typeof HTTPMethodSchema>

export const URLPathSchema = Type.String({ ref: 'URLPath', maxLength: 128 })

export type URLPath = Static<typeof URLPathSchema>

export const VersionSchema = Type.Integer({ ref: 'Version', minimum: 1 })

export type Version = Static<typeof VersionSchema>

export const AttributeValueSchema = Type.String({
  ref: 'AttributeValue',
  minLength: 1,
  maxLength: 32,
})

export type AttributeValue = Static<typeof AttributeValueSchema>

export const AttributeMapSchema = Type.Record(Type.String(), AttributeValueSchema, {
  ref: 'AttributeMap',
  maxProperties: 5,
})

export type AttributeMap = Static<typeof AttributeMapSchema>

export const SamplingRuleSchema = Type.Object(
  {
    RuleName: Type.Optional(
      Type.Intersect([
        RuleNameSchema,
        Type.Any({
          description:
            'The name of the sampling rule. Specify a rule by either name or ARN, but not both.',
        }),
      ]),
    ),
    RuleARN: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The ARN of the sampling rule. Specify a rule by either name or ARN, but not both.',
        }),
      ]),
    ),
    ResourceARN: Type.Intersect([
      ResourceARNSchema,
      Type.Any({
        description:
          'Matches the ARN of the Amazon Web Services resource on which the service runs.',
      }),
    ]),
    Priority: Type.Intersect([
      PrioritySchema,
      Type.Any({ description: 'The priority of the sampling rule.' }),
    ]),
    FixedRate: Type.Intersect([
      FixedRateSchema,
      Type.Any({
        description:
          'The percentage of matching requests to instrument, after the reservoir is exhausted.',
      }),
    ]),
    ReservoirSize: Type.Intersect([
      ReservoirSizeSchema,
      Type.Any({
        description:
          'A fixed number of matching requests to instrument per second, prior to applying the fixed rate. The reservoir is not used directly by services, but applies to all services using the rule collectively.',
      }),
    ]),
    ServiceName: Type.Intersect([
      ServiceNameSchema,
      Type.Any({
        description:
          'Matches the <code>name</code> that the service uses to identify itself in segments.',
      }),
    ]),
    ServiceType: Type.Intersect([
      ServiceTypeSchema,
      Type.Any({
        description:
          'Matches the <code>origin</code> that the service uses to identify its type in segments.',
      }),
    ]),
    Host: Type.Intersect([
      HostSchema,
      Type.Any({ description: 'Matches the hostname from a request URL.' }),
    ]),
    HTTPMethod: Type.Intersect([
      HTTPMethodSchema,
      Type.Any({ description: 'Matches the HTTP method of a request.' }),
    ]),
    URLPath: Type.Intersect([
      URLPathSchema,
      Type.Any({ description: 'Matches the path from a request URL.' }),
    ]),
    Version: Type.Intersect([
      VersionSchema,
      Type.Any({ description: 'The version of the sampling rule format (<code>1</code>).' }),
    ]),
    Attributes: Type.Optional(
      Type.Intersect([
        AttributeMapSchema,
        Type.Any({ description: 'Matches attributes derived from the request.' }),
      ]),
    ),
  },
  {
    ref: 'SamplingRule',
    description:
      "A sampling rule that services use to decide whether to instrument a request. Rule fields can match properties of the service, or properties of a request. The service can ignore rules that don't match its properties.",
  },
)

export type SamplingRule = Static<typeof SamplingRuleSchema>

export const TimestampSchema = Type.String({ ref: 'Timestamp', format: 'date-time' })

export type Timestamp = Static<typeof TimestampSchema>

export const SamplingRuleRecordSchema = Type.Object(
  {
    SamplingRule: Type.Optional(
      Type.Intersect([SamplingRuleSchema, Type.Any({ description: 'The sampling rule.' })]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([TimestampSchema, Type.Any({ description: 'When the rule was created.' })]),
    ),
    ModifiedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'When the rule was last modified.' }),
      ]),
    ),
  },
  {
    ref: 'SamplingRuleRecord',
    description:
      'A <a href="https://docs.aws.amazon.com/xray/latest/api/API_SamplingRule.html">SamplingRule</a> and its metadata.',
  },
)

export type SamplingRuleRecord = Static<typeof SamplingRuleRecordSchema>

export const CreateSamplingRuleResultSchema = Type.Object(
  {
    SamplingRuleRecord: Type.Optional(
      Type.Intersect([
        SamplingRuleRecordSchema,
        Type.Any({ description: 'The saved rule definition and metadata.' }),
      ]),
    ),
  },
  { ref: 'CreateSamplingRuleResult' },
)

export type CreateSamplingRuleResult = Static<typeof CreateSamplingRuleResultSchema>

export const RuleLimitExceededExceptionSchema = Type.Any({ ref: 'RuleLimitExceededException' })

export type RuleLimitExceededException = Static<typeof RuleLimitExceededExceptionSchema>

export const DeleteGroupResultSchema = Type.Object({}, { ref: 'DeleteGroupResult' })

export type DeleteGroupResult = Static<typeof DeleteGroupResultSchema>

export const DeleteResourcePolicyResultSchema = Type.Object(
  {},
  { ref: 'DeleteResourcePolicyResult' },
)

export type DeleteResourcePolicyResult = Static<typeof DeleteResourcePolicyResultSchema>

export const InvalidPolicyRevisionIdExceptionSchema = Type.Any({
  ref: 'InvalidPolicyRevisionIdException',
})

export type InvalidPolicyRevisionIdException = Static<typeof InvalidPolicyRevisionIdExceptionSchema>

export const DeleteSamplingRuleResultSchema = Type.Object(
  {
    SamplingRuleRecord: Type.Optional(
      Type.Intersect([
        SamplingRuleRecordSchema,
        Type.Any({ description: 'The deleted rule definition and metadata.' }),
      ]),
    ),
  },
  { ref: 'DeleteSamplingRuleResult' },
)

export type DeleteSamplingRuleResult = Static<typeof DeleteSamplingRuleResultSchema>

export const EncryptionStatusSchema = Type.Union(
  [Type.Literal('UPDATING'), Type.Literal('ACTIVE')],
  { ref: 'EncryptionStatus' },
)

export type EncryptionStatus = Static<typeof EncryptionStatusSchema>

export const EncryptionTypeSchema = Type.Union([Type.Literal('NONE'), Type.Literal('KMS')], {
  ref: 'EncryptionType',
})

export type EncryptionType = Static<typeof EncryptionTypeSchema>

export const EncryptionConfigSchema = Type.Object(
  {
    KeyId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ID of the KMS key used for encryption, if applicable.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        EncryptionStatusSchema,
        Type.Any({
          description:
            'The encryption status. While the status is <code>UPDATING</code>, X-Ray may encrypt data with a combination of the new and old settings.',
        }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        EncryptionTypeSchema,
        Type.Any({
          description:
            'The type of encryption. Set to <code>KMS</code> for encryption with KMS keys. Set to <code>NONE</code> for default encryption.',
        }),
      ]),
    ),
  },
  {
    ref: 'EncryptionConfig',
    description: 'A configuration document that specifies encryption configuration settings.',
  },
)

export type EncryptionConfig = Static<typeof EncryptionConfigSchema>

export const GetEncryptionConfigResultSchema = Type.Object(
  {
    EncryptionConfig: Type.Optional(
      Type.Intersect([
        EncryptionConfigSchema,
        Type.Any({ description: 'The encryption configuration document.' }),
      ]),
    ),
  },
  { ref: 'GetEncryptionConfigResult' },
)

export type GetEncryptionConfigResult = Static<typeof GetEncryptionConfigResultSchema>

export const GetGroupResultSchema = Type.Object(
  {
    Group: Type.Optional(
      Type.Intersect([
        GroupSchema,
        Type.Any({
          description:
            'The group that was requested. Contains the name of the group, the ARN of the group, the filter expression, and the insight configuration assigned to the group.',
        }),
      ]),
    ),
  },
  { ref: 'GetGroupResult' },
)

export type GetGroupResult = Static<typeof GetGroupResultSchema>

export const GroupSummarySchema = Type.Object(
  {
    GroupName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The unique case-sensitive name of the group.' }),
      ]),
    ),
    GroupARN: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ARN of the group generated based on the GroupName.' }),
      ]),
    ),
    FilterExpression: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The filter expression defining the parameters to include traces.',
        }),
      ]),
    ),
    InsightsConfiguration: Type.Optional(
      Type.Intersect([
        InsightsConfigurationSchema,
        Type.Any({
          description:
            '<p>The structure containing configurations related to insights.</p> <ul> <li> <p>The InsightsEnabled boolean can be set to true to enable insights for the group or false to disable insights for the group.</p> </li> <li> <p>The NotificationsEnabled boolean can be set to true to enable insights notifications. Notifications can only be enabled on a group with InsightsEnabled set to true.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'GroupSummary', description: 'Details for a group without metadata.' },
)

export type GroupSummary = Static<typeof GroupSummarySchema>

export const GroupSummaryListSchema = Type.Array(GroupSummarySchema, { ref: 'GroupSummaryList' })

export type GroupSummaryList = Static<typeof GroupSummaryListSchema>

export const GetGroupsResultSchema = Type.Object(
  {
    Groups: Type.Optional(
      Type.Intersect([
        GroupSummaryListSchema,
        Type.Any({ description: 'The collection of all active groups.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Pagination token.' })]),
    ),
  },
  { ref: 'GetGroupsResult' },
)

export type GetGroupsResult = Static<typeof GetGroupsResultSchema>

export const InsightIdSchema = Type.String({
  ref: 'InsightId',
  pattern:
    '[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-5][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}',
})

export type InsightId = Static<typeof InsightIdSchema>

export const GroupARNSchema = Type.String({ ref: 'GroupARN', minLength: 1, maxLength: 400 })

export type GroupARN = Static<typeof GroupARNSchema>

export const GroupNameSchema = Type.String({ ref: 'GroupName', minLength: 1, maxLength: 32 })

export type GroupName = Static<typeof GroupNameSchema>

export const ServiceNamesSchema = Type.Array(StringSchema, { ref: 'ServiceNames' })

export type ServiceNames = Static<typeof ServiceNamesSchema>

export const ServiceIdSchema = Type.Object(
  {
    Name: Type.Optional(Type.Intersect([StringSchema, Type.Any({ description: '<p/>' })])),
    Names: Type.Optional(Type.Intersect([ServiceNamesSchema, Type.Any({ description: '<p/>' })])),
    AccountId: Type.Optional(Type.Intersect([StringSchema, Type.Any({ description: '<p/>' })])),
    Type: Type.Optional(Type.Intersect([StringSchema, Type.Any({ description: '<p/>' })])),
  },
  { ref: 'ServiceId', description: '<p/>' },
)

export type ServiceId = Static<typeof ServiceIdSchema>

export const InsightCategorySchema = Type.Literal('FAULT', { ref: 'InsightCategory' })

export type InsightCategory = Static<typeof InsightCategorySchema>

export const InsightCategoryListSchema = Type.Array(InsightCategorySchema, {
  ref: 'InsightCategoryList',
})

export type InsightCategoryList = Static<typeof InsightCategoryListSchema>

export const InsightStateSchema = Type.Union([Type.Literal('ACTIVE'), Type.Literal('CLOSED')], {
  ref: 'InsightState',
})

export type InsightState = Static<typeof InsightStateSchema>

export const InsightSummaryTextSchema = Type.String({ ref: 'InsightSummaryText' })

export type InsightSummaryText = Static<typeof InsightSummaryTextSchema>

export const NullableLongSchema = Type.Integer({ ref: 'NullableLong' })

export type NullableLong = Static<typeof NullableLongSchema>

export const RequestImpactStatisticsSchema = Type.Object(
  {
    FaultCount: Type.Optional(
      Type.Intersect([
        NullableLongSchema,
        Type.Any({ description: 'The number of requests that have resulted in a fault,' }),
      ]),
    ),
    OkCount: Type.Optional(
      Type.Intersect([
        NullableLongSchema,
        Type.Any({ description: 'The number of successful requests.' }),
      ]),
    ),
    TotalCount: Type.Optional(
      Type.Intersect([
        NullableLongSchema,
        Type.Any({ description: 'The total number of requests to the service.' }),
      ]),
    ),
  },
  {
    ref: 'RequestImpactStatistics',
    description: 'Statistics that describe how the incident has impacted a service.',
  },
)

export type RequestImpactStatistics = Static<typeof RequestImpactStatisticsSchema>

export const AnomalousServiceSchema = Type.Object(
  { ServiceId: Type.Optional(ServiceIdSchema) },
  {
    ref: 'AnomalousService',
    description: 'The service within the service graph that has anomalously high fault rates. ',
  },
)

export type AnomalousService = Static<typeof AnomalousServiceSchema>

export const AnomalousServiceListSchema = Type.Array(AnomalousServiceSchema, {
  ref: 'AnomalousServiceList',
})

export type AnomalousServiceList = Static<typeof AnomalousServiceListSchema>

export const InsightSchema = Type.Object(
  {
    InsightId: Type.Optional(
      Type.Intersect([
        InsightIdSchema,
        Type.Any({ description: 'The insights unique identifier. ' }),
      ]),
    ),
    GroupARN: Type.Optional(
      Type.Intersect([
        GroupARNSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the group that the insight belongs to.',
        }),
      ]),
    ),
    GroupName: Type.Optional(
      Type.Intersect([
        GroupNameSchema,
        Type.Any({ description: 'The name of the group that the insight belongs to.' }),
      ]),
    ),
    RootCauseServiceId: Type.Optional(ServiceIdSchema),
    Categories: Type.Optional(
      Type.Intersect([
        InsightCategoryListSchema,
        Type.Any({ description: 'The categories that label and describe the type of insight.' }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        InsightStateSchema,
        Type.Any({ description: 'The current state of the insight.' }),
      ]),
    ),
    StartTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time, in Unix seconds, at which the insight began.' }),
      ]),
    ),
    EndTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time, in Unix seconds, at which the insight ended.' }),
      ]),
    ),
    Summary: Type.Optional(
      Type.Intersect([
        InsightSummaryTextSchema,
        Type.Any({ description: 'A brief description of the insight.' }),
      ]),
    ),
    ClientRequestImpactStatistics: Type.Optional(
      Type.Intersect([
        RequestImpactStatisticsSchema,
        Type.Any({
          description:
            'The impact statistics of the client side service. This includes the number of requests to the client service and whether the requests were faults or okay.',
        }),
      ]),
    ),
    RootCauseServiceRequestImpactStatistics: Type.Optional(
      Type.Intersect([
        RequestImpactStatisticsSchema,
        Type.Any({
          description:
            'The impact statistics of the root cause service. This includes the number of requests to the client service and whether the requests were faults or okay.',
        }),
      ]),
    ),
    TopAnomalousServices: Type.Optional(
      Type.Intersect([
        AnomalousServiceListSchema,
        Type.Any({
          description: 'The service within the insight that is most impacted by the incident.',
        }),
      ]),
    ),
  },
  {
    ref: 'Insight',
    description:
      'When fault rates go outside of the expected range, X-Ray creates an insight. Insights tracks emergent issues within your applications.',
  },
)

export type Insight = Static<typeof InsightSchema>

export const GetInsightResultSchema = Type.Object(
  {
    Insight: Type.Optional(
      Type.Intersect([
        InsightSchema,
        Type.Any({ description: 'The summary information of an insight.' }),
      ]),
    ),
  },
  { ref: 'GetInsightResult' },
)

export type GetInsightResult = Static<typeof GetInsightResultSchema>

export const EventSummaryTextSchema = Type.String({ ref: 'EventSummaryText' })

export type EventSummaryText = Static<typeof EventSummaryTextSchema>

export const InsightEventSchema = Type.Object(
  {
    Summary: Type.Optional(
      Type.Intersect([
        EventSummaryTextSchema,
        Type.Any({ description: 'A brief description of the event.' }),
      ]),
    ),
    EventTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time, in Unix seconds, at which the event was recorded.' }),
      ]),
    ),
    ClientRequestImpactStatistics: Type.Optional(
      Type.Intersect([
        RequestImpactStatisticsSchema,
        Type.Any({
          description:
            'The impact statistics of the client side service. This includes the number of requests to the client service and whether the requests were faults or okay.',
        }),
      ]),
    ),
    RootCauseServiceRequestImpactStatistics: Type.Optional(
      Type.Intersect([
        RequestImpactStatisticsSchema,
        Type.Any({
          description:
            'The impact statistics of the root cause service. This includes the number of requests to the client service and whether the requests were faults or okay.',
        }),
      ]),
    ),
    TopAnomalousServices: Type.Optional(
      Type.Intersect([
        AnomalousServiceListSchema,
        Type.Any({
          description: 'The service during the event that is most impacted by the incident.',
        }),
      ]),
    ),
  },
  {
    ref: 'InsightEvent',
    description:
      'X-Ray reevaluates insights periodically until they are resolved, and records each intermediate state in an event. You can review incident events in the Impact Timeline on the Inspect page in the X-Ray console.',
  },
)

export type InsightEvent = Static<typeof InsightEventSchema>

export const InsightEventListSchema = Type.Array(InsightEventSchema, { ref: 'InsightEventList' })

export type InsightEventList = Static<typeof InsightEventListSchema>

export const TokenSchema = Type.String({ ref: 'Token', minLength: 1, maxLength: 2000 })

export type Token = Static<typeof TokenSchema>

export const GetInsightEventsResultSchema = Type.Object(
  {
    InsightEvents: Type.Optional(
      Type.Intersect([
        InsightEventListSchema,
        Type.Any({
          description:
            'A detailed description of the event. This includes the time of the event, client and root cause impact statistics, and the top anomalous service at the time of the event.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({ description: 'Use this token to retrieve the next page of insight events.' }),
      ]),
    ),
  },
  { ref: 'GetInsightEventsResult' },
)

export type GetInsightEventsResult = Static<typeof GetInsightEventsResultSchema>

export const NullableIntegerSchema = Type.Integer({ ref: 'NullableInteger' })

export type NullableInteger = Static<typeof NullableIntegerSchema>

export const InsightImpactGraphEdgeSchema = Type.Object(
  {
    ReferenceId: Type.Optional(
      Type.Intersect([
        NullableIntegerSchema,
        Type.Any({ description: 'Identifier of the edge. Unique within a service map.' }),
      ]),
    ),
  },
  {
    ref: 'InsightImpactGraphEdge',
    description: 'The connection between two service in an insight impact graph.',
  },
)

export type InsightImpactGraphEdge = Static<typeof InsightImpactGraphEdgeSchema>

export const InsightImpactGraphEdgeListSchema = Type.Array(InsightImpactGraphEdgeSchema, {
  ref: 'InsightImpactGraphEdgeList',
})

export type InsightImpactGraphEdgeList = Static<typeof InsightImpactGraphEdgeListSchema>

export const InsightImpactGraphServiceSchema = Type.Object(
  {
    ReferenceId: Type.Optional(
      Type.Intersect([
        NullableIntegerSchema,
        Type.Any({ description: 'Identifier for the service. Unique within the service map.' }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>Identifier for the service. Unique within the service map.</p> <ul> <li> <p>Amazon Web Services Resource - The type of an Amazon Web Services resource. For example, AWS::EC2::Instance for an application running on Amazon EC2 or AWS::DynamoDB::Table for an Amazon DynamoDB table that the application used. </p> </li> <li> <p>Amazon Web Services Service - The type of an Amazon Web Services service. For example, AWS::DynamoDB for downstream calls to Amazon DynamoDB that didn't target a specific table. </p> </li> <li> <p>Amazon Web Services Service - The type of an Amazon Web Services service. For example, AWS::DynamoDB for downstream calls to Amazon DynamoDB that didn't target a specific table. </p> </li> <li> <p>remote - A downstream service of indeterminate type.</p> </li> </ul>",
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The canonical name of the service.' }),
      ]),
    ),
    Names: Type.Optional(
      Type.Intersect([
        ServiceNamesSchema,
        Type.Any({ description: 'A list of names for the service, including the canonical name.' }),
      ]),
    ),
    AccountId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'Identifier of the Amazon Web Services account in which the service runs.',
        }),
      ]),
    ),
    Edges: Type.Optional(
      Type.Intersect([
        InsightImpactGraphEdgeListSchema,
        Type.Any({ description: 'Connections to downstream services.' }),
      ]),
    ),
  },
  {
    ref: 'InsightImpactGraphService',
    description:
      'Information about an application that processed requests, users that made requests, or downstream services, resources, and applications that an application used. ',
  },
)

export type InsightImpactGraphService = Static<typeof InsightImpactGraphServiceSchema>

export const InsightImpactGraphServiceListSchema = Type.Array(InsightImpactGraphServiceSchema, {
  ref: 'InsightImpactGraphServiceList',
})

export type InsightImpactGraphServiceList = Static<typeof InsightImpactGraphServiceListSchema>

export const GetInsightImpactGraphResultSchema = Type.Object(
  {
    InsightId: Type.Optional(
      Type.Intersect([
        InsightIdSchema,
        Type.Any({ description: "The insight's unique identifier." }),
      ]),
    ),
    StartTime: Type.Optional(
      Type.Intersect([TimestampSchema, Type.Any({ description: 'The provided start time.' })]),
    ),
    EndTime: Type.Optional(
      Type.Intersect([TimestampSchema, Type.Any({ description: 'The provided end time. ' })]),
    ),
    ServiceGraphStartTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time, in Unix seconds, at which the service graph started.' }),
      ]),
    ),
    ServiceGraphEndTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time, in Unix seconds, at which the service graph ended.' }),
      ]),
    ),
    Services: Type.Optional(
      Type.Intersect([
        InsightImpactGraphServiceListSchema,
        Type.Any({
          description: 'The Amazon Web Services instrumented services related to the insight.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([TokenSchema, Type.Any({ description: 'Pagination token.' })]),
    ),
  },
  { ref: 'GetInsightImpactGraphResult' },
)

export type GetInsightImpactGraphResult = Static<typeof GetInsightImpactGraphResultSchema>

export const InsightSummarySchema = Type.Object(
  {
    InsightId: Type.Optional(
      Type.Intersect([
        InsightIdSchema,
        Type.Any({ description: 'The insights unique identifier. ' }),
      ]),
    ),
    GroupARN: Type.Optional(
      Type.Intersect([
        GroupARNSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the group that the insight belongs to.',
        }),
      ]),
    ),
    GroupName: Type.Optional(
      Type.Intersect([
        GroupNameSchema,
        Type.Any({ description: 'The name of the group that the insight belongs to.' }),
      ]),
    ),
    RootCauseServiceId: Type.Optional(ServiceIdSchema),
    Categories: Type.Optional(
      Type.Intersect([
        InsightCategoryListSchema,
        Type.Any({
          description: ' Categories The categories that label and describe the type of insight.',
        }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        InsightStateSchema,
        Type.Any({ description: 'The current state of the insight.' }),
      ]),
    ),
    StartTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time, in Unix seconds, at which the insight began.' }),
      ]),
    ),
    EndTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time, in Unix seconds, at which the insight ended.' }),
      ]),
    ),
    Summary: Type.Optional(
      Type.Intersect([
        InsightSummaryTextSchema,
        Type.Any({ description: 'A brief description of the insight.' }),
      ]),
    ),
    ClientRequestImpactStatistics: Type.Optional(
      Type.Intersect([
        RequestImpactStatisticsSchema,
        Type.Any({
          description:
            'The impact statistics of the client side service. This includes the number of requests to the client service and whether the requests were faults or okay. ',
        }),
      ]),
    ),
    RootCauseServiceRequestImpactStatistics: Type.Optional(
      Type.Intersect([
        RequestImpactStatisticsSchema,
        Type.Any({
          description:
            'The impact statistics of the root cause service. This includes the number of requests to the client service and whether the requests were faults or okay. ',
        }),
      ]),
    ),
    TopAnomalousServices: Type.Optional(
      Type.Intersect([
        AnomalousServiceListSchema,
        Type.Any({
          description: 'The service within the insight that is most impacted by the incident.',
        }),
      ]),
    ),
    LastUpdateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time, in Unix seconds, that the insight was last updated.' }),
      ]),
    ),
  },
  { ref: 'InsightSummary', description: 'Information that describes an insight.' },
)

export type InsightSummary = Static<typeof InsightSummarySchema>

export const InsightSummaryListSchema = Type.Array(InsightSummarySchema, {
  ref: 'InsightSummaryList',
})

export type InsightSummaryList = Static<typeof InsightSummaryListSchema>

export const GetInsightSummariesResultSchema = Type.Object(
  {
    InsightSummaries: Type.Optional(
      Type.Intersect([
        InsightSummaryListSchema,
        Type.Any({
          description:
            'The summary of each insight within the group matching the provided filters. The summary contains the InsightID, start and end time, the root cause service, the root cause and client impact statistics, the top anomalous services, and the status of the insight.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([TokenSchema, Type.Any({ description: 'Pagination token.' })]),
    ),
  },
  { ref: 'GetInsightSummariesResult' },
)

export type GetInsightSummariesResult = Static<typeof GetInsightSummariesResultSchema>

export const SamplingRuleRecordListSchema = Type.Array(SamplingRuleRecordSchema, {
  ref: 'SamplingRuleRecordList',
})

export type SamplingRuleRecordList = Static<typeof SamplingRuleRecordListSchema>

export const GetSamplingRulesResultSchema = Type.Object(
  {
    SamplingRuleRecords: Type.Optional(
      Type.Intersect([
        SamplingRuleRecordListSchema,
        Type.Any({ description: 'Rule definitions and metadata.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Pagination token.' })]),
    ),
  },
  { ref: 'GetSamplingRulesResult' },
)

export type GetSamplingRulesResult = Static<typeof GetSamplingRulesResultSchema>

export const IntegerSchema = Type.Integer({ ref: 'Integer' })

export type Integer = Static<typeof IntegerSchema>

export const SamplingStatisticSummarySchema = Type.Object(
  {
    RuleName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the sampling rule.' })]),
    ),
    Timestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The start time of the reporting window.' }),
      ]),
    ),
    RequestCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The number of requests that matched the rule.' }),
      ]),
    ),
    BorrowCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The number of requests recorded with borrowed reservoir quota.' }),
      ]),
    ),
    SampledCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The number of requests recorded.' }),
      ]),
    ),
  },
  {
    ref: 'SamplingStatisticSummary',
    description:
      'Aggregated request sampling data for a sampling rule across all services for a 10-second window.',
  },
)

export type SamplingStatisticSummary = Static<typeof SamplingStatisticSummarySchema>

export const SamplingStatisticSummaryListSchema = Type.Array(SamplingStatisticSummarySchema, {
  ref: 'SamplingStatisticSummaryList',
})

export type SamplingStatisticSummaryList = Static<typeof SamplingStatisticSummaryListSchema>

export const GetSamplingStatisticSummariesResultSchema = Type.Object(
  {
    SamplingStatisticSummaries: Type.Optional(
      Type.Intersect([
        SamplingStatisticSummaryListSchema,
        Type.Any({
          description:
            'Information about the number of requests instrumented for each sampling rule.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Pagination token.' })]),
    ),
  },
  { ref: 'GetSamplingStatisticSummariesResult' },
)

export type GetSamplingStatisticSummariesResult = Static<
  typeof GetSamplingStatisticSummariesResultSchema
>

export const DoubleSchema = Type.Number({ ref: 'Double' })

export type Double = Static<typeof DoubleSchema>

export const SamplingTargetDocumentSchema = Type.Object(
  {
    RuleName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the sampling rule.' })]),
    ),
    FixedRate: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({
          description:
            'The percentage of matching requests to instrument, after the reservoir is exhausted.',
        }),
      ]),
    ),
    ReservoirQuota: Type.Optional(
      Type.Intersect([
        NullableIntegerSchema,
        Type.Any({
          description: 'The number of requests per second that X-Ray allocated for this service.',
        }),
      ]),
    ),
    ReservoirQuotaTTL: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'When the reservoir quota expires.' }),
      ]),
    ),
    Interval: Type.Optional(
      Type.Intersect([
        NullableIntegerSchema,
        Type.Any({
          description:
            'The number of seconds for the service to wait before getting sampling targets again.',
        }),
      ]),
    ),
  },
  {
    ref: 'SamplingTargetDocument',
    description:
      'Temporary changes to a sampling rule configuration. To meet the global sampling target for a rule, X-Ray calculates a new reservoir for each service based on the recent sampling results of all services that called <a href="https://docs.aws.amazon.com/xray/latest/api/API_GetSamplingTargets.html">GetSamplingTargets</a>.',
  },
)

export type SamplingTargetDocument = Static<typeof SamplingTargetDocumentSchema>

export const SamplingTargetDocumentListSchema = Type.Array(SamplingTargetDocumentSchema, {
  ref: 'SamplingTargetDocumentList',
})

export type SamplingTargetDocumentList = Static<typeof SamplingTargetDocumentListSchema>

export const UnprocessedStatisticsSchema = Type.Object(
  {
    RuleName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the sampling rule.' })]),
    ),
    ErrorCode: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The error code.' })]),
    ),
    Message: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The error message.' })]),
    ),
  },
  {
    ref: 'UnprocessedStatistics',
    description:
      'Sampling statistics from a call to <a href="https://docs.aws.amazon.com/xray/latest/api/API_GetSamplingTargets.html">GetSamplingTargets</a> that X-Ray could not process.',
  },
)

export type UnprocessedStatistics = Static<typeof UnprocessedStatisticsSchema>

export const UnprocessedStatisticsListSchema = Type.Array(UnprocessedStatisticsSchema, {
  ref: 'UnprocessedStatisticsList',
})

export type UnprocessedStatisticsList = Static<typeof UnprocessedStatisticsListSchema>

export const GetSamplingTargetsResultSchema = Type.Object(
  {
    SamplingTargetDocuments: Type.Optional(
      Type.Intersect([
        SamplingTargetDocumentListSchema,
        Type.Any({ description: 'Updated rules that the service should use to sample requests.' }),
      ]),
    ),
    LastRuleModification: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The last time a user changed the sampling rule configuration. If the sampling rule configuration changed since the service last retrieved it, the service should call <a href="https://docs.aws.amazon.com/xray/latest/api/API_GetSamplingRules.html">GetSamplingRules</a> to get the latest version.',
        }),
      ]),
    ),
    UnprocessedStatistics: Type.Optional(
      Type.Intersect([
        UnprocessedStatisticsListSchema,
        Type.Any({
          description:
            'Information about <a href="https://docs.aws.amazon.com/xray/latest/api/API_SamplingStatisticsDocument.html">SamplingStatisticsDocument</a> that X-Ray could not process.',
        }),
      ]),
    ),
  },
  { ref: 'GetSamplingTargetsResult' },
)

export type GetSamplingTargetsResult = Static<typeof GetSamplingTargetsResultSchema>

export const ClientIDSchema = Type.String({ ref: 'ClientID', minLength: 24, maxLength: 24 })

export type ClientID = Static<typeof ClientIDSchema>

export const RequestCountSchema = Type.Integer({ ref: 'RequestCount', minimum: 0 })

export type RequestCount = Static<typeof RequestCountSchema>

export const SampledCountSchema = Type.Integer({ ref: 'SampledCount', minimum: 0 })

export type SampledCount = Static<typeof SampledCountSchema>

export const BorrowCountSchema = Type.Integer({ ref: 'BorrowCount', minimum: 0 })

export type BorrowCount = Static<typeof BorrowCountSchema>

export const SamplingStatisticsDocumentSchema = Type.Object(
  {
    RuleName: Type.Intersect([
      RuleNameSchema,
      Type.Any({ description: 'The name of the sampling rule.' }),
    ]),
    ClientID: Type.Intersect([
      ClientIDSchema,
      Type.Any({ description: 'A unique identifier for the service in hexadecimal.' }),
    ]),
    Timestamp: Type.Intersect([TimestampSchema, Type.Any({ description: 'The current time.' })]),
    RequestCount: Type.Intersect([
      RequestCountSchema,
      Type.Any({ description: 'The number of requests that matched the rule.' }),
    ]),
    SampledCount: Type.Intersect([
      SampledCountSchema,
      Type.Any({ description: 'The number of requests recorded.' }),
    ]),
    BorrowCount: Type.Optional(
      Type.Intersect([
        BorrowCountSchema,
        Type.Any({ description: 'The number of requests recorded with borrowed reservoir quota.' }),
      ]),
    ),
  },
  {
    ref: 'SamplingStatisticsDocument',
    description:
      'Request sampling results for a single rule from a service. Results are for the last 10 seconds unless the service has been assigned a longer reporting interval after a previous call to <a href="https://docs.aws.amazon.com/xray/latest/api/API_GetSamplingTargets.html">GetSamplingTargets</a>.',
  },
)

export type SamplingStatisticsDocument = Static<typeof SamplingStatisticsDocumentSchema>

export const ErrorStatisticsSchema = Type.Object(
  {
    ThrottleCount: Type.Optional(
      Type.Intersect([
        NullableLongSchema,
        Type.Any({
          description: 'The number of requests that failed with a 419 throttling status code.',
        }),
      ]),
    ),
    OtherCount: Type.Optional(
      Type.Intersect([
        NullableLongSchema,
        Type.Any({
          description:
            'The number of requests that failed with untracked 4xx Client Error status codes.',
        }),
      ]),
    ),
    TotalCount: Type.Optional(
      Type.Intersect([
        NullableLongSchema,
        Type.Any({
          description:
            'The total number of requests that failed with a 4xx Client Error status code.',
        }),
      ]),
    ),
  },
  {
    ref: 'ErrorStatistics',
    description: 'Information about requests that failed with a 4xx Client Error status code.',
  },
)

export type ErrorStatistics = Static<typeof ErrorStatisticsSchema>

export const FaultStatisticsSchema = Type.Object(
  {
    OtherCount: Type.Optional(
      Type.Intersect([
        NullableLongSchema,
        Type.Any({
          description:
            'The number of requests that failed with untracked 5xx Server Error status codes.',
        }),
      ]),
    ),
    TotalCount: Type.Optional(
      Type.Intersect([
        NullableLongSchema,
        Type.Any({
          description:
            'The total number of requests that failed with a 5xx Server Error status code.',
        }),
      ]),
    ),
  },
  {
    ref: 'FaultStatistics',
    description: 'Information about requests that failed with a 5xx Server Error status code.',
  },
)

export type FaultStatistics = Static<typeof FaultStatisticsSchema>

export const EdgeStatisticsSchema = Type.Object(
  {
    OkCount: Type.Optional(
      Type.Intersect([
        NullableLongSchema,
        Type.Any({
          description: 'The number of requests that completed with a 2xx Success status code.',
        }),
      ]),
    ),
    ErrorStatistics: Type.Optional(
      Type.Intersect([
        ErrorStatisticsSchema,
        Type.Any({
          description:
            'Information about requests that failed with a 4xx Client Error status code.',
        }),
      ]),
    ),
    FaultStatistics: Type.Optional(
      Type.Intersect([
        FaultStatisticsSchema,
        Type.Any({
          description:
            'Information about requests that failed with a 5xx Server Error status code.',
        }),
      ]),
    ),
    TotalCount: Type.Optional(
      Type.Intersect([
        NullableLongSchema,
        Type.Any({ description: 'The total number of completed requests.' }),
      ]),
    ),
    TotalResponseTime: Type.Optional(
      Type.Intersect([
        NullableDoubleSchema,
        Type.Any({ description: 'The aggregate response time of completed requests.' }),
      ]),
    ),
  },
  { ref: 'EdgeStatistics', description: 'Response statistics for an edge.' },
)

export type EdgeStatistics = Static<typeof EdgeStatisticsSchema>

export const HistogramEntrySchema = Type.Object(
  {
    Value: Type.Optional(
      Type.Intersect([DoubleSchema, Type.Any({ description: 'The value of the entry.' })]),
    ),
    Count: Type.Optional(
      Type.Intersect([IntegerSchema, Type.Any({ description: 'The prevalence of the entry.' })]),
    ),
  },
  {
    ref: 'HistogramEntry',
    description:
      'An entry in a histogram for a statistic. A histogram maps the range of observed values on the X axis, and the prevalence of each value on the Y axis.',
  },
)

export type HistogramEntry = Static<typeof HistogramEntrySchema>

export const HistogramSchema = Type.Array(HistogramEntrySchema, { ref: 'Histogram' })

export type Histogram = Static<typeof HistogramSchema>

export const AliasNamesSchema = Type.Array(StringSchema, { ref: 'AliasNames' })

export type AliasNames = Static<typeof AliasNamesSchema>

export const AliasSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The canonical name of the alias.' })]),
    ),
    Names: Type.Optional(
      Type.Intersect([
        AliasNamesSchema,
        Type.Any({ description: 'A list of names for the alias, including the canonical name.' }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The type of the alias.' })]),
    ),
  },
  { ref: 'Alias', description: 'An alias for an edge.' },
)

export type Alias = Static<typeof AliasSchema>

export const AliasListSchema = Type.Array(AliasSchema, { ref: 'AliasList' })

export type AliasList = Static<typeof AliasListSchema>

export const EdgeSchema = Type.Object(
  {
    ReferenceId: Type.Optional(
      Type.Intersect([
        NullableIntegerSchema,
        Type.Any({ description: 'Identifier of the edge. Unique within a service map.' }),
      ]),
    ),
    StartTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The start time of the first segment on the edge.' }),
      ]),
    ),
    EndTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The end time of the last segment on the edge.' }),
      ]),
    ),
    SummaryStatistics: Type.Optional(
      Type.Intersect([
        EdgeStatisticsSchema,
        Type.Any({ description: 'Response statistics for segments on the edge.' }),
      ]),
    ),
    ResponseTimeHistogram: Type.Optional(
      Type.Intersect([
        HistogramSchema,
        Type.Any({
          description:
            'A histogram that maps the spread of client response times on an edge. Only populated for synchronous edges.',
        }),
      ]),
    ),
    Aliases: Type.Optional(
      Type.Intersect([AliasListSchema, Type.Any({ description: 'Aliases for the edge.' })]),
    ),
    EdgeType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'Describes an asynchronous connection, with a value of <code>link</code>.',
        }),
      ]),
    ),
    ReceivedEventAgeHistogram: Type.Optional(
      Type.Intersect([
        HistogramSchema,
        Type.Any({
          description:
            'A histogram that maps the spread of event age when received by consumers. Age is calculated each time an event is received. Only populated when <i>EdgeType</i> is <code>link</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'Edge',
    description:
      'Information about a connection between two services. An edge can be a synchronous connection, such as typical call between client and service, or an asynchronous link, such as a Lambda function which retrieves an event from an SNS queue.',
  },
)

export type Edge = Static<typeof EdgeSchema>

export const EdgeListSchema = Type.Array(EdgeSchema, { ref: 'EdgeList' })

export type EdgeList = Static<typeof EdgeListSchema>

export const ServiceStatisticsSchema = Type.Object(
  {
    OkCount: Type.Optional(
      Type.Intersect([
        NullableLongSchema,
        Type.Any({
          description: 'The number of requests that completed with a 2xx Success status code.',
        }),
      ]),
    ),
    ErrorStatistics: Type.Optional(
      Type.Intersect([
        ErrorStatisticsSchema,
        Type.Any({
          description:
            'Information about requests that failed with a 4xx Client Error status code.',
        }),
      ]),
    ),
    FaultStatistics: Type.Optional(
      Type.Intersect([
        FaultStatisticsSchema,
        Type.Any({
          description:
            'Information about requests that failed with a 5xx Server Error status code.',
        }),
      ]),
    ),
    TotalCount: Type.Optional(
      Type.Intersect([
        NullableLongSchema,
        Type.Any({ description: 'The total number of completed requests.' }),
      ]),
    ),
    TotalResponseTime: Type.Optional(
      Type.Intersect([
        NullableDoubleSchema,
        Type.Any({ description: 'The aggregate response time of completed requests.' }),
      ]),
    ),
  },
  { ref: 'ServiceStatistics', description: 'Response statistics for a service.' },
)

export type ServiceStatistics = Static<typeof ServiceStatisticsSchema>

export const ServiceSchema = Type.Object(
  {
    ReferenceId: Type.Optional(
      Type.Intersect([
        NullableIntegerSchema,
        Type.Any({ description: 'Identifier for the service. Unique within the service map.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The canonical name of the service.' }),
      ]),
    ),
    Names: Type.Optional(
      Type.Intersect([
        ServiceNamesSchema,
        Type.Any({ description: 'A list of names for the service, including the canonical name.' }),
      ]),
    ),
    Root: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({
          description: 'Indicates that the service was the first service to process a request.',
        }),
      ]),
    ),
    AccountId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'Identifier of the Amazon Web Services account in which the service runs.',
        }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>The type of service.</p> <ul> <li> <p>Amazon Web Services Resource - The type of an Amazon Web Services resource. For example, <code>AWS::EC2::Instance</code> for an application running on Amazon EC2 or <code>AWS::DynamoDB::Table</code> for an Amazon DynamoDB table that the application used.</p> </li> <li> <p>Amazon Web Services Service - The type of an Amazon Web Services service. For example, <code>AWS::DynamoDB</code> for downstream calls to Amazon DynamoDB that didn't target a specific table.</p> </li> <li> <p> <code>client</code> - Represents the clients that sent requests to a root service.</p> </li> <li> <p> <code>remote</code> - A downstream service of indeterminate type.</p> </li> </ul>",
        }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: "The service's state." })]),
    ),
    StartTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The start time of the first segment that the service generated.',
        }),
      ]),
    ),
    EndTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The end time of the last segment that the service generated.' }),
      ]),
    ),
    Edges: Type.Optional(
      Type.Intersect([
        EdgeListSchema,
        Type.Any({ description: 'Connections to downstream services.' }),
      ]),
    ),
    SummaryStatistics: Type.Optional(
      Type.Intersect([
        ServiceStatisticsSchema,
        Type.Any({ description: 'Aggregated statistics for the service.' }),
      ]),
    ),
    DurationHistogram: Type.Optional(
      Type.Intersect([
        HistogramSchema,
        Type.Any({ description: 'A histogram that maps the spread of service durations.' }),
      ]),
    ),
    ResponseTimeHistogram: Type.Optional(
      Type.Intersect([
        HistogramSchema,
        Type.Any({ description: 'A histogram that maps the spread of service response times.' }),
      ]),
    ),
  },
  {
    ref: 'Service',
    description:
      'Information about an application that processed requests, users that made requests, or downstream services, resources, and applications that an application used.',
  },
)

export type Service = Static<typeof ServiceSchema>

export const ServiceListSchema = Type.Array(ServiceSchema, { ref: 'ServiceList' })

export type ServiceList = Static<typeof ServiceListSchema>

export const BooleanSchema = Type.Boolean({ ref: 'Boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const GetServiceGraphResultSchema = Type.Object(
  {
    StartTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The start of the time frame for which the graph was generated.' }),
      ]),
    ),
    EndTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The end of the time frame for which the graph was generated.' }),
      ]),
    ),
    Services: Type.Optional(
      Type.Intersect([
        ServiceListSchema,
        Type.Any({
          description:
            'The services that have processed a traced request during the specified time frame.',
        }),
      ]),
    ),
    ContainsOldGroupVersions: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "A flag indicating whether the group's filter expression has been consistent, or if the returned service graph may show traces from an older version of the group's filter expression.",
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Pagination token.' })]),
    ),
  },
  { ref: 'GetServiceGraphResult' },
)

export type GetServiceGraphResult = Static<typeof GetServiceGraphResultSchema>

export const ForecastStatisticsSchema = Type.Object(
  {
    FaultCountHigh: Type.Optional(
      Type.Intersect([
        NullableLongSchema,
        Type.Any({ description: 'The upper limit of fault counts for a service.' }),
      ]),
    ),
    FaultCountLow: Type.Optional(
      Type.Intersect([
        NullableLongSchema,
        Type.Any({ description: 'The lower limit of fault counts for a service.' }),
      ]),
    ),
  },
  {
    ref: 'ForecastStatistics',
    description:
      'The predicted high and low fault count. This is used to determine if a service has become anomalous and if an insight should be created.',
  },
)

export type ForecastStatistics = Static<typeof ForecastStatisticsSchema>

export const TimeSeriesServiceStatisticsSchema = Type.Object(
  {
    Timestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'Timestamp of the window for which statistics are aggregated.' }),
      ]),
    ),
    EdgeSummaryStatistics: Type.Optional(EdgeStatisticsSchema),
    ServiceSummaryStatistics: Type.Optional(ServiceStatisticsSchema),
    ServiceForecastStatistics: Type.Optional(
      Type.Intersect([
        ForecastStatisticsSchema,
        Type.Any({ description: 'The forecasted high and low fault count values.' }),
      ]),
    ),
    ResponseTimeHistogram: Type.Optional(
      Type.Intersect([
        HistogramSchema,
        Type.Any({ description: 'The response time histogram for the selected entities.' }),
      ]),
    ),
  },
  { ref: 'TimeSeriesServiceStatistics', description: 'A list of TimeSeriesStatistic structures.' },
)

export type TimeSeriesServiceStatistics = Static<typeof TimeSeriesServiceStatisticsSchema>

export const TimeSeriesServiceStatisticsListSchema = Type.Array(TimeSeriesServiceStatisticsSchema, {
  ref: 'TimeSeriesServiceStatisticsList',
})

export type TimeSeriesServiceStatisticsList = Static<typeof TimeSeriesServiceStatisticsListSchema>

export const GetTimeSeriesServiceStatisticsResultSchema = Type.Object(
  {
    TimeSeriesServiceStatistics: Type.Optional(
      Type.Intersect([
        TimeSeriesServiceStatisticsListSchema,
        Type.Any({ description: 'The collection of statistics.' }),
      ]),
    ),
    ContainsOldGroupVersions: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "A flag indicating whether or not a group's filter expression has been consistent, or if a returned aggregation might show statistics from an older version of the group's filter expression.",
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Pagination token.' })]),
    ),
  },
  { ref: 'GetTimeSeriesServiceStatisticsResult' },
)

export type GetTimeSeriesServiceStatisticsResult = Static<
  typeof GetTimeSeriesServiceStatisticsResultSchema
>

export const GetTraceGraphResultSchema = Type.Object(
  {
    Services: Type.Optional(
      Type.Intersect([
        ServiceListSchema,
        Type.Any({
          description: 'The services that have processed one of the specified requests.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Pagination token.' })]),
    ),
  },
  { ref: 'GetTraceGraphResult' },
)

export type GetTraceGraphResult = Static<typeof GetTraceGraphResultSchema>

export const HttpSchema = Type.Object(
  {
    HttpURL: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The request URL.' })]),
    ),
    HttpStatus: Type.Optional(
      Type.Intersect([NullableIntegerSchema, Type.Any({ description: 'The response status.' })]),
    ),
    HttpMethod: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The request method.' })]),
    ),
    UserAgent: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: "The request's user agent string." })]),
    ),
    ClientIp: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The IP address of the requestor.' })]),
    ),
  },
  { ref: 'Http', description: 'Information about an HTTP request.' },
)

export type Http = Static<typeof HttpSchema>

export const AnnotationValueSchema = Type.Object(
  {
    NumberValue: Type.Optional(
      Type.Intersect([
        NullableDoubleSchema,
        Type.Any({ description: 'Value for a Number annotation.' }),
      ]),
    ),
    BooleanValue: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({ description: 'Value for a Boolean annotation.' }),
      ]),
    ),
    StringValue: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Value for a String annotation.' })]),
    ),
  },
  {
    ref: 'AnnotationValue',
    description:
      'Value of a segment annotation. Has one of three value types: Number, Boolean, or String.',
  },
)

export type AnnotationValue = Static<typeof AnnotationValueSchema>

export const ServiceIdsSchema = Type.Array(ServiceIdSchema, { ref: 'ServiceIds' })

export type ServiceIds = Static<typeof ServiceIdsSchema>

export const ValueWithServiceIdsSchema = Type.Object(
  {
    AnnotationValue: Type.Optional(
      Type.Intersect([
        AnnotationValueSchema,
        Type.Any({ description: 'Values of the annotation.' }),
      ]),
    ),
    ServiceIds: Type.Optional(
      Type.Intersect([
        ServiceIdsSchema,
        Type.Any({ description: 'Services to which the annotation applies.' }),
      ]),
    ),
  },
  { ref: 'ValueWithServiceIds', description: 'Information about a segment annotation.' },
)

export type ValueWithServiceIds = Static<typeof ValueWithServiceIdsSchema>

export const ValuesWithServiceIdsSchema = Type.Array(ValueWithServiceIdsSchema, {
  ref: 'ValuesWithServiceIds',
})

export type ValuesWithServiceIds = Static<typeof ValuesWithServiceIdsSchema>

export const AnnotationsSchema = Type.Record(Type.String(), ValuesWithServiceIdsSchema, {
  ref: 'Annotations',
})

export type Annotations = Static<typeof AnnotationsSchema>

export const TraceUserSchema = Type.Object(
  {
    UserName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: "The user's name." })]),
    ),
    ServiceIds: Type.Optional(
      Type.Intersect([
        ServiceIdsSchema,
        Type.Any({ description: "Services that the user's request hit." }),
      ]),
    ),
  },
  { ref: 'TraceUser', description: 'Information about a user recorded in segment documents.' },
)

export type TraceUser = Static<typeof TraceUserSchema>

export const TraceUsersSchema = Type.Array(TraceUserSchema, { ref: 'TraceUsers' })

export type TraceUsers = Static<typeof TraceUsersSchema>

export const ResourceARNDetailSchema = Type.Object(
  {
    ARN: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ARN of a corresponding resource.' }),
      ]),
    ),
  },
  {
    ref: 'ResourceARNDetail',
    description: 'A list of resources ARNs corresponding to the segments in a trace.',
  },
)

export type ResourceARNDetail = Static<typeof ResourceARNDetailSchema>

export const TraceResourceARNsSchema = Type.Array(ResourceARNDetailSchema, {
  ref: 'TraceResourceARNs',
})

export type TraceResourceARNs = Static<typeof TraceResourceARNsSchema>

export const InstanceIdDetailSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ID of a corresponding EC2 instance.' }),
      ]),
    ),
  },
  {
    ref: 'InstanceIdDetail',
    description: 'A list of EC2 instance IDs corresponding to the segments in a trace. ',
  },
)

export type InstanceIdDetail = Static<typeof InstanceIdDetailSchema>

export const TraceInstanceIdsSchema = Type.Array(InstanceIdDetailSchema, {
  ref: 'TraceInstanceIds',
})

export type TraceInstanceIds = Static<typeof TraceInstanceIdsSchema>

export const AvailabilityZoneDetailSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of a corresponding Availability Zone.' }),
      ]),
    ),
  },
  {
    ref: 'AvailabilityZoneDetail',
    description: 'A list of Availability Zones corresponding to the segments in a trace.',
  },
)

export type AvailabilityZoneDetail = Static<typeof AvailabilityZoneDetailSchema>

export const TraceAvailabilityZonesSchema = Type.Array(AvailabilityZoneDetailSchema, {
  ref: 'TraceAvailabilityZones',
})

export type TraceAvailabilityZones = Static<typeof TraceAvailabilityZonesSchema>

export const RootCauseExceptionSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the exception.' })]),
    ),
    Message: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The message of the exception.' })]),
    ),
  },
  { ref: 'RootCauseException', description: 'The exception associated with a root cause.' },
)

export type RootCauseException = Static<typeof RootCauseExceptionSchema>

export const RootCauseExceptionsSchema = Type.Array(RootCauseExceptionSchema, {
  ref: 'RootCauseExceptions',
})

export type RootCauseExceptions = Static<typeof RootCauseExceptionsSchema>

export const FaultRootCauseEntitySchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the entity.' })]),
    ),
    Exceptions: Type.Optional(
      Type.Intersect([
        RootCauseExceptionsSchema,
        Type.Any({ description: 'The types and messages of the exceptions.' }),
      ]),
    ),
    Remote: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({ description: 'A flag that denotes a remote subsegment.' }),
      ]),
    ),
  },
  {
    ref: 'FaultRootCauseEntity',
    description:
      'A collection of segments and corresponding subsegments associated to a trace summary fault error.',
  },
)

export type FaultRootCauseEntity = Static<typeof FaultRootCauseEntitySchema>

export const FaultRootCauseEntityPathSchema = Type.Array(FaultRootCauseEntitySchema, {
  ref: 'FaultRootCauseEntityPath',
})

export type FaultRootCauseEntityPath = Static<typeof FaultRootCauseEntityPathSchema>

export const FaultRootCauseServiceSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The service name.' })]),
    ),
    Names: Type.Optional(
      Type.Intersect([
        ServiceNamesSchema,
        Type.Any({ description: 'A collection of associated service names.' }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The type associated to the service.' }),
      ]),
    ),
    AccountId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The account ID associated to the service.' }),
      ]),
    ),
    EntityPath: Type.Optional(
      Type.Intersect([
        FaultRootCauseEntityPathSchema,
        Type.Any({ description: 'The path of root cause entities found on the service. ' }),
      ]),
    ),
    Inferred: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({
          description: 'A Boolean value indicating if the service is inferred from the trace.',
        }),
      ]),
    ),
  },
  {
    ref: 'FaultRootCauseService',
    description: 'A collection of fields identifying the services in a trace summary fault.',
  },
)

export type FaultRootCauseService = Static<typeof FaultRootCauseServiceSchema>

export const FaultRootCauseServicesSchema = Type.Array(FaultRootCauseServiceSchema, {
  ref: 'FaultRootCauseServices',
})

export type FaultRootCauseServices = Static<typeof FaultRootCauseServicesSchema>

export const FaultRootCauseSchema = Type.Object(
  {
    Services: Type.Optional(
      Type.Intersect([
        FaultRootCauseServicesSchema,
        Type.Any({
          description:
            'A list of corresponding services. A service identifies a segment and it contains a name, account ID, type, and inferred flag.',
        }),
      ]),
    ),
    ClientImpacting: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({
          description: 'A flag that denotes that the root cause impacts the trace client.',
        }),
      ]),
    ),
  },
  { ref: 'FaultRootCause', description: 'The root cause information for a trace summary fault.' },
)

export type FaultRootCause = Static<typeof FaultRootCauseSchema>

export const FaultRootCausesSchema = Type.Array(FaultRootCauseSchema, { ref: 'FaultRootCauses' })

export type FaultRootCauses = Static<typeof FaultRootCausesSchema>

export const ErrorRootCauseEntitySchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the entity.' })]),
    ),
    Exceptions: Type.Optional(
      Type.Intersect([
        RootCauseExceptionsSchema,
        Type.Any({ description: 'The types and messages of the exceptions.' }),
      ]),
    ),
    Remote: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({ description: 'A flag that denotes a remote subsegment.' }),
      ]),
    ),
  },
  {
    ref: 'ErrorRootCauseEntity',
    description:
      'A collection of segments and corresponding subsegments associated to a trace summary error.',
  },
)

export type ErrorRootCauseEntity = Static<typeof ErrorRootCauseEntitySchema>

export const ErrorRootCauseEntityPathSchema = Type.Array(ErrorRootCauseEntitySchema, {
  ref: 'ErrorRootCauseEntityPath',
})

export type ErrorRootCauseEntityPath = Static<typeof ErrorRootCauseEntityPathSchema>

export const ErrorRootCauseServiceSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The service name.' })]),
    ),
    Names: Type.Optional(
      Type.Intersect([
        ServiceNamesSchema,
        Type.Any({ description: 'A collection of associated service names.' }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The type associated to the service.' }),
      ]),
    ),
    AccountId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The account ID associated to the service.' }),
      ]),
    ),
    EntityPath: Type.Optional(
      Type.Intersect([
        ErrorRootCauseEntityPathSchema,
        Type.Any({ description: 'The path of root cause entities found on the service. ' }),
      ]),
    ),
    Inferred: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({
          description: 'A Boolean value indicating if the service is inferred from the trace.',
        }),
      ]),
    ),
  },
  {
    ref: 'ErrorRootCauseService',
    description: 'A collection of fields identifying the services in a trace summary error.',
  },
)

export type ErrorRootCauseService = Static<typeof ErrorRootCauseServiceSchema>

export const ErrorRootCauseServicesSchema = Type.Array(ErrorRootCauseServiceSchema, {
  ref: 'ErrorRootCauseServices',
})

export type ErrorRootCauseServices = Static<typeof ErrorRootCauseServicesSchema>

export const ErrorRootCauseSchema = Type.Object(
  {
    Services: Type.Optional(
      Type.Intersect([
        ErrorRootCauseServicesSchema,
        Type.Any({
          description:
            'A list of services corresponding to an error. A service identifies a segment and it contains a name, account ID, type, and inferred flag.',
        }),
      ]),
    ),
    ClientImpacting: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({
          description: 'A flag that denotes that the root cause impacts the trace client.',
        }),
      ]),
    ),
  },
  { ref: 'ErrorRootCause', description: 'The root cause of a trace summary error.' },
)

export type ErrorRootCause = Static<typeof ErrorRootCauseSchema>

export const ErrorRootCausesSchema = Type.Array(ErrorRootCauseSchema, { ref: 'ErrorRootCauses' })

export type ErrorRootCauses = Static<typeof ErrorRootCausesSchema>

export const ResponseTimeRootCauseEntitySchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the entity.' })]),
    ),
    Coverage: Type.Optional(
      Type.Intersect([
        NullableDoubleSchema,
        Type.Any({ description: 'The type and messages of the exceptions.' }),
      ]),
    ),
    Remote: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({ description: 'A flag that denotes a remote subsegment.' }),
      ]),
    ),
  },
  {
    ref: 'ResponseTimeRootCauseEntity',
    description:
      'A collection of segments and corresponding subsegments associated to a response time warning.',
  },
)

export type ResponseTimeRootCauseEntity = Static<typeof ResponseTimeRootCauseEntitySchema>

export const ResponseTimeRootCauseEntityPathSchema = Type.Array(ResponseTimeRootCauseEntitySchema, {
  ref: 'ResponseTimeRootCauseEntityPath',
})

export type ResponseTimeRootCauseEntityPath = Static<typeof ResponseTimeRootCauseEntityPathSchema>

export const ResponseTimeRootCauseServiceSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The service name.' })]),
    ),
    Names: Type.Optional(
      Type.Intersect([
        ServiceNamesSchema,
        Type.Any({ description: 'A collection of associated service names.' }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The type associated to the service.' }),
      ]),
    ),
    AccountId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The account ID associated to the service.' }),
      ]),
    ),
    EntityPath: Type.Optional(
      Type.Intersect([
        ResponseTimeRootCauseEntityPathSchema,
        Type.Any({ description: 'The path of root cause entities found on the service. ' }),
      ]),
    ),
    Inferred: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({
          description: 'A Boolean value indicating if the service is inferred from the trace.',
        }),
      ]),
    ),
  },
  {
    ref: 'ResponseTimeRootCauseService',
    description: 'A collection of fields identifying the service in a response time warning.',
  },
)

export type ResponseTimeRootCauseService = Static<typeof ResponseTimeRootCauseServiceSchema>

export const ResponseTimeRootCauseServicesSchema = Type.Array(ResponseTimeRootCauseServiceSchema, {
  ref: 'ResponseTimeRootCauseServices',
})

export type ResponseTimeRootCauseServices = Static<typeof ResponseTimeRootCauseServicesSchema>

export const ResponseTimeRootCauseSchema = Type.Object(
  {
    Services: Type.Optional(
      Type.Intersect([
        ResponseTimeRootCauseServicesSchema,
        Type.Any({
          description:
            'A list of corresponding services. A service identifies a segment and contains a name, account ID, type, and inferred flag.',
        }),
      ]),
    ),
    ClientImpacting: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({
          description: 'A flag that denotes that the root cause impacts the trace client.',
        }),
      ]),
    ),
  },
  {
    ref: 'ResponseTimeRootCause',
    description: 'The root cause information for a response time warning.',
  },
)

export type ResponseTimeRootCause = Static<typeof ResponseTimeRootCauseSchema>

export const ResponseTimeRootCausesSchema = Type.Array(ResponseTimeRootCauseSchema, {
  ref: 'ResponseTimeRootCauses',
})

export type ResponseTimeRootCauses = Static<typeof ResponseTimeRootCausesSchema>

export const TraceSummarySchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        TraceIdSchema,
        Type.Any({
          description:
            "The unique identifier for the request that generated the trace's segments and subsegments.",
        }),
      ]),
    ),
    Duration: Type.Optional(
      Type.Intersect([
        NullableDoubleSchema,
        Type.Any({
          description:
            'The length of time in seconds between the start time of the root segment and the end time of the last segment that completed.',
        }),
      ]),
    ),
    ResponseTime: Type.Optional(
      Type.Intersect([
        NullableDoubleSchema,
        Type.Any({
          description:
            'The length of time in seconds between the start and end times of the root segment. If the service performs work asynchronously, the response time measures the time before the response is sent to the user, while the duration measures the amount of time before the last traced activity completes.',
        }),
      ]),
    ),
    HasFault: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({ description: 'The root segment document has a 500 series error.' }),
      ]),
    ),
    HasError: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({ description: 'The root segment document has a 400 series error.' }),
      ]),
    ),
    HasThrottle: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({
          description: 'One or more of the segment documents has a 429 throttling error.',
        }),
      ]),
    ),
    IsPartial: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({ description: 'One or more of the segment documents is in progress.' }),
      ]),
    ),
    Http: Type.Optional(
      Type.Intersect([
        HttpSchema,
        Type.Any({ description: 'Information about the HTTP request served by the trace.' }),
      ]),
    ),
    Annotations: Type.Optional(
      Type.Intersect([
        AnnotationsSchema,
        Type.Any({ description: "Annotations from the trace's segment documents." }),
      ]),
    ),
    Users: Type.Optional(
      Type.Intersect([
        TraceUsersSchema,
        Type.Any({ description: "Users from the trace's segment documents." }),
      ]),
    ),
    ServiceIds: Type.Optional(
      Type.Intersect([
        ServiceIdsSchema,
        Type.Any({ description: "Service IDs from the trace's segment documents." }),
      ]),
    ),
    ResourceARNs: Type.Optional(
      Type.Intersect([
        TraceResourceARNsSchema,
        Type.Any({
          description:
            'A list of resource ARNs for any resource corresponding to the trace segments.',
        }),
      ]),
    ),
    InstanceIds: Type.Optional(
      Type.Intersect([
        TraceInstanceIdsSchema,
        Type.Any({
          description:
            'A list of EC2 instance IDs for any instance corresponding to the trace segments.',
        }),
      ]),
    ),
    AvailabilityZones: Type.Optional(
      Type.Intersect([
        TraceAvailabilityZonesSchema,
        Type.Any({
          description:
            'A list of Availability Zones for any zone corresponding to the trace segments.',
        }),
      ]),
    ),
    EntryPoint: Type.Optional(
      Type.Intersect([ServiceIdSchema, Type.Any({ description: 'The root of a trace.' })]),
    ),
    FaultRootCauses: Type.Optional(
      Type.Intersect([
        FaultRootCausesSchema,
        Type.Any({
          description:
            'A collection of FaultRootCause structures corresponding to the trace segments.',
        }),
      ]),
    ),
    ErrorRootCauses: Type.Optional(
      Type.Intersect([
        ErrorRootCausesSchema,
        Type.Any({
          description:
            'A collection of ErrorRootCause structures corresponding to the trace segments.',
        }),
      ]),
    ),
    ResponseTimeRootCauses: Type.Optional(
      Type.Intersect([
        ResponseTimeRootCausesSchema,
        Type.Any({
          description:
            'A collection of ResponseTimeRootCause structures corresponding to the trace segments.',
        }),
      ]),
    ),
    Revision: Type.Optional(
      Type.Intersect([IntegerSchema, Type.Any({ description: 'The revision number of a trace.' })]),
    ),
    MatchedEventTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The matched time stamp of a defined event.' }),
      ]),
    ),
  },
  { ref: 'TraceSummary', description: 'Metadata generated from the segment documents in a trace.' },
)

export type TraceSummary = Static<typeof TraceSummarySchema>

export const TraceSummaryListSchema = Type.Array(TraceSummarySchema, { ref: 'TraceSummaryList' })

export type TraceSummaryList = Static<typeof TraceSummaryListSchema>

export const GetTraceSummariesResultSchema = Type.Object(
  {
    TraceSummaries: Type.Optional(
      Type.Intersect([
        TraceSummaryListSchema,
        Type.Any({
          description:
            'Trace IDs and annotations for traces that were found in the specified time frame.',
        }),
      ]),
    ),
    ApproximateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The start time of this page of results.' }),
      ]),
    ),
    TracesProcessedCount: Type.Optional(
      Type.Intersect([
        NullableLongSchema,
        Type.Any({
          description:
            'The total number of traces processed, including traces that did not match the specified filter expression.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'If the requested time frame contained more than one page of results, you can use this token to retrieve the next page. The first page contains the most recent results, closest to the end of the time frame.',
        }),
      ]),
    ),
  },
  { ref: 'GetTraceSummariesResult' },
)

export type GetTraceSummariesResult = Static<typeof GetTraceSummariesResultSchema>

export const SamplingStrategyNameSchema = Type.Union(
  [Type.Literal('PartialScan'), Type.Literal('FixedRate')],
  { ref: 'SamplingStrategyName' },
)

export type SamplingStrategyName = Static<typeof SamplingStrategyNameSchema>

export const PolicyNameSchema = Type.String({
  ref: 'PolicyName',
  pattern: '[\\w+=,.@-]+',
  minLength: 1,
  maxLength: 128,
})

export type PolicyName = Static<typeof PolicyNameSchema>

export const PolicyDocumentSchema = Type.String({ ref: 'PolicyDocument' })

export type PolicyDocument = Static<typeof PolicyDocumentSchema>

export const PolicyRevisionIdSchema = Type.String({ ref: 'PolicyRevisionId' })

export type PolicyRevisionId = Static<typeof PolicyRevisionIdSchema>

export const ResourcePolicySchema = Type.Object(
  {
    PolicyName: Type.Optional(
      Type.Intersect([
        PolicyNameSchema,
        Type.Any({
          description:
            'The name of the resource policy. Must be unique within a specific Amazon Web Services account.',
        }),
      ]),
    ),
    PolicyDocument: Type.Optional(
      Type.Intersect([
        PolicyDocumentSchema,
        Type.Any({ description: 'The resource policy document, which can be up to 5kb in size.' }),
      ]),
    ),
    PolicyRevisionId: Type.Optional(
      Type.Intersect([
        PolicyRevisionIdSchema,
        Type.Any({ description: 'Returns the current policy revision id for this policy name.' }),
      ]),
    ),
    LastUpdatedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'When the policy was last updated, in Unix time seconds.' }),
      ]),
    ),
  },
  {
    ref: 'ResourcePolicy',
    description:
      'A resource policy grants one or more Amazon Web Services services and accounts permissions to access X-Ray. Each resource policy is associated with a specific Amazon Web Services account.',
  },
)

export type ResourcePolicy = Static<typeof ResourcePolicySchema>

export const ResourcePolicyListSchema = Type.Array(ResourcePolicySchema, {
  ref: 'ResourcePolicyList',
})

export type ResourcePolicyList = Static<typeof ResourcePolicyListSchema>

export const ResourcePolicyNextTokenSchema = Type.String({
  ref: 'ResourcePolicyNextToken',
  minLength: 1,
  maxLength: 100,
})

export type ResourcePolicyNextToken = Static<typeof ResourcePolicyNextTokenSchema>

export const ListResourcePoliciesResultSchema = Type.Object(
  {
    ResourcePolicies: Type.Optional(
      Type.Intersect([
        ResourcePolicyListSchema,
        Type.Any({
          description: 'The list of resource policies in the target Amazon Web Services account.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        ResourcePolicyNextTokenSchema,
        Type.Any({ description: 'Pagination token. Not currently supported.' }),
      ]),
    ),
  },
  { ref: 'ListResourcePoliciesResult' },
)

export type ListResourcePoliciesResult = Static<typeof ListResourcePoliciesResultSchema>

export const TagListSchema = Type.Array(TagSchema, { ref: 'TagList', minItems: 0, maxItems: 200 })

export type TagList = Static<typeof TagListSchema>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'A list of tags, as key and value pairs, that is associated with the specified X-Ray group or sampling rule.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A pagination token. If multiple pages of results are returned, use the <code>NextToken</code> value returned with the current page of results to get the next page of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceResponse' },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const PutEncryptionConfigResultSchema = Type.Object(
  {
    EncryptionConfig: Type.Optional(
      Type.Intersect([
        EncryptionConfigSchema,
        Type.Any({ description: 'The new encryption configuration.' }),
      ]),
    ),
  },
  { ref: 'PutEncryptionConfigResult' },
)

export type PutEncryptionConfigResult = Static<typeof PutEncryptionConfigResultSchema>

export const PutResourcePolicyResultSchema = Type.Object(
  {
    ResourcePolicy: Type.Optional(
      Type.Intersect([
        ResourcePolicySchema,
        Type.Any({
          description:
            'The resource policy document, as provided in the <code>PutResourcePolicyRequest</code>.',
        }),
      ]),
    ),
  },
  { ref: 'PutResourcePolicyResult' },
)

export type PutResourcePolicyResult = Static<typeof PutResourcePolicyResultSchema>

export const MalformedPolicyDocumentExceptionSchema = Type.Any({
  ref: 'MalformedPolicyDocumentException',
})

export type MalformedPolicyDocumentException = Static<typeof MalformedPolicyDocumentExceptionSchema>

export const LockoutPreventionExceptionSchema = Type.Any({ ref: 'LockoutPreventionException' })

export type LockoutPreventionException = Static<typeof LockoutPreventionExceptionSchema>

export const PolicySizeLimitExceededExceptionSchema = Type.Any({
  ref: 'PolicySizeLimitExceededException',
})

export type PolicySizeLimitExceededException = Static<typeof PolicySizeLimitExceededExceptionSchema>

export const PolicyCountLimitExceededExceptionSchema = Type.Any({
  ref: 'PolicyCountLimitExceededException',
})

export type PolicyCountLimitExceededException = Static<
  typeof PolicyCountLimitExceededExceptionSchema
>

export const PutTelemetryRecordsResultSchema = Type.Object({}, { ref: 'PutTelemetryRecordsResult' })

export type PutTelemetryRecordsResult = Static<typeof PutTelemetryRecordsResultSchema>

export const BackendConnectionErrorsSchema = Type.Object(
  {
    TimeoutCount: Type.Optional(
      Type.Intersect([NullableIntegerSchema, Type.Any({ description: '<p/>' })]),
    ),
    ConnectionRefusedCount: Type.Optional(
      Type.Intersect([NullableIntegerSchema, Type.Any({ description: '<p/>' })]),
    ),
    HTTPCode4XXCount: Type.Optional(
      Type.Intersect([NullableIntegerSchema, Type.Any({ description: '<p/>' })]),
    ),
    HTTPCode5XXCount: Type.Optional(
      Type.Intersect([NullableIntegerSchema, Type.Any({ description: '<p/>' })]),
    ),
    UnknownHostCount: Type.Optional(
      Type.Intersect([NullableIntegerSchema, Type.Any({ description: '<p/>' })]),
    ),
    OtherCount: Type.Optional(
      Type.Intersect([NullableIntegerSchema, Type.Any({ description: '<p/>' })]),
    ),
  },
  { ref: 'BackendConnectionErrors', description: '<p/>' },
)

export type BackendConnectionErrors = Static<typeof BackendConnectionErrorsSchema>

export const TelemetryRecordSchema = Type.Object(
  {
    Timestamp: Type.Intersect([TimestampSchema, Type.Any({ description: '<p/>' })]),
    SegmentsReceivedCount: Type.Optional(
      Type.Intersect([NullableIntegerSchema, Type.Any({ description: '<p/>' })]),
    ),
    SegmentsSentCount: Type.Optional(
      Type.Intersect([NullableIntegerSchema, Type.Any({ description: '<p/>' })]),
    ),
    SegmentsSpilloverCount: Type.Optional(
      Type.Intersect([NullableIntegerSchema, Type.Any({ description: '<p/>' })]),
    ),
    SegmentsRejectedCount: Type.Optional(
      Type.Intersect([NullableIntegerSchema, Type.Any({ description: '<p/>' })]),
    ),
    BackendConnectionErrors: Type.Optional(
      Type.Intersect([BackendConnectionErrorsSchema, Type.Any({ description: '<p/>' })]),
    ),
  },
  { ref: 'TelemetryRecord', description: '<p/>' },
)

export type TelemetryRecord = Static<typeof TelemetryRecordSchema>

export const UnprocessedTraceSegmentSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: "The segment's ID." })]),
    ),
    ErrorCode: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The error that caused processing to fail.' }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The error message.' })]),
    ),
  },
  {
    ref: 'UnprocessedTraceSegment',
    description: 'Information about a segment that failed processing.',
  },
)

export type UnprocessedTraceSegment = Static<typeof UnprocessedTraceSegmentSchema>

export const UnprocessedTraceSegmentListSchema = Type.Array(UnprocessedTraceSegmentSchema, {
  ref: 'UnprocessedTraceSegmentList',
})

export type UnprocessedTraceSegmentList = Static<typeof UnprocessedTraceSegmentListSchema>

export const PutTraceSegmentsResultSchema = Type.Object(
  {
    UnprocessedTraceSegments: Type.Optional(
      Type.Intersect([
        UnprocessedTraceSegmentListSchema,
        Type.Any({ description: 'Segments that failed processing.' }),
      ]),
    ),
  },
  { ref: 'PutTraceSegmentsResult' },
)

export type PutTraceSegmentsResult = Static<typeof PutTraceSegmentsResultSchema>

export const TraceSegmentDocumentSchema = Type.String({ ref: 'TraceSegmentDocument' })

export type TraceSegmentDocument = Static<typeof TraceSegmentDocumentSchema>

export const TagResourceResponseSchema = Type.Object({}, { ref: 'TagResourceResponse' })

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const TooManyTagsExceptionSchema = Type.Any({ ref: 'TooManyTagsException' })

export type TooManyTagsException = Static<typeof TooManyTagsExceptionSchema>

export const UntagResourceResponseSchema = Type.Object({}, { ref: 'UntagResourceResponse' })

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const UpdateGroupResultSchema = Type.Object(
  {
    Group: Type.Optional(
      Type.Intersect([
        GroupSchema,
        Type.Any({
          description:
            'The group that was updated. Contains the name of the group that was updated, the ARN of the group that was updated, the updated filter expression, and the updated insight configuration assigned to the group.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateGroupResult' },
)

export type UpdateGroupResult = Static<typeof UpdateGroupResultSchema>

export const UpdateSamplingRuleResultSchema = Type.Object(
  {
    SamplingRuleRecord: Type.Optional(
      Type.Intersect([
        SamplingRuleRecordSchema,
        Type.Any({ description: 'The updated rule definition and metadata.' }),
      ]),
    ),
  },
  { ref: 'UpdateSamplingRuleResult' },
)

export type UpdateSamplingRuleResult = Static<typeof UpdateSamplingRuleResultSchema>

export const AmazonResourceNameSchema = Type.String({
  ref: 'AmazonResourceName',
  minLength: 1,
  maxLength: 1011,
})

export type AmazonResourceName = Static<typeof AmazonResourceNameSchema>

export const AnnotationKeySchema = Type.String({ ref: 'AnnotationKey' })

export type AnnotationKey = Static<typeof AnnotationKeySchema>

export const AttributeKeySchema = Type.String({ ref: 'AttributeKey', minLength: 1, maxLength: 32 })

export type AttributeKey = Static<typeof AttributeKeySchema>

export const TraceIdListSchema = Type.Array(TraceIdSchema, { ref: 'TraceIdList' })

export type TraceIdList = Static<typeof TraceIdListSchema>

export const BatchGetTracesRequestSchema = Type.Object(
  {
    TraceIds: Type.Intersect([
      TraceIdListSchema,
      Type.Any({
        description: 'Specify the trace IDs of requests for which to retrieve segments.',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Pagination token.' })]),
    ),
  },
  { ref: 'BatchGetTracesRequest' },
)

export type BatchGetTracesRequest = Static<typeof BatchGetTracesRequestSchema>

export const FilterExpressionSchema = Type.String({ ref: 'FilterExpression' })

export type FilterExpression = Static<typeof FilterExpressionSchema>

export const CreateGroupRequestSchema = Type.Object(
  {
    GroupName: Type.Intersect([
      GroupNameSchema,
      Type.Any({
        description:
          'The case-sensitive name of the new group. Default is a reserved name and names must be unique.',
      }),
    ]),
    FilterExpression: Type.Optional(
      Type.Intersect([
        FilterExpressionSchema,
        Type.Any({
          description: 'The filter expression defining criteria by which to group traces.',
        }),
      ]),
    ),
    InsightsConfiguration: Type.Optional(
      Type.Intersect([
        InsightsConfigurationSchema,
        Type.Any({
          description:
            '<p>The structure containing configurations related to insights.</p> <ul> <li> <p>The InsightsEnabled boolean can be set to true to enable insights for the new group or false to disable insights for the new group.</p> </li> <li> <p>The NotificationsEnabled boolean can be set to true to enable insights notifications for the new group. Notifications may only be enabled on a group with InsightsEnabled set to true.</p> </li> </ul>',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            '<p>A map that contains one or more tag keys and tag values to attach to an X-Ray group. For more information about ways to use tags, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services resources</a> in the <i>Amazon Web Services General Reference</i>.</p> <p>The following restrictions apply to tags:</p> <ul> <li> <p>Maximum number of user-applied tags per resource: 50</p> </li> <li> <p>Maximum tag key length: 128 Unicode characters</p> </li> <li> <p>Maximum tag value length: 256 Unicode characters</p> </li> <li> <p>Valid values for key and value: a-z, A-Z, 0-9, space, and the following characters: _ . : / = + - and @</p> </li> <li> <p>Tag keys and values are case sensitive.</p> </li> <li> <p>Don\'t use <code>aws:</code> as a prefix for keys; it\'s reserved for Amazon Web Services use.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'CreateGroupRequest' },
)

export type CreateGroupRequest = Static<typeof CreateGroupRequestSchema>

export const CreateSamplingRuleRequestSchema = Type.Object(
  {
    SamplingRule: Type.Intersect([
      SamplingRuleSchema,
      Type.Any({ description: 'The rule definition.' }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            '<p>A map that contains one or more tag keys and tag values to attach to an X-Ray sampling rule. For more information about ways to use tags, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services resources</a> in the <i>Amazon Web Services General Reference</i>.</p> <p>The following restrictions apply to tags:</p> <ul> <li> <p>Maximum number of user-applied tags per resource: 50</p> </li> <li> <p>Maximum tag key length: 128 Unicode characters</p> </li> <li> <p>Maximum tag value length: 256 Unicode characters</p> </li> <li> <p>Valid values for key and value: a-z, A-Z, 0-9, space, and the following characters: _ . : / = + - and @</p> </li> <li> <p>Tag keys and values are case sensitive.</p> </li> <li> <p>Don\'t use <code>aws:</code> as a prefix for keys; it\'s reserved for Amazon Web Services use.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'CreateSamplingRuleRequest' },
)

export type CreateSamplingRuleRequest = Static<typeof CreateSamplingRuleRequestSchema>

export const DeleteGroupRequestSchema = Type.Object(
  {
    GroupName: Type.Optional(
      Type.Intersect([
        GroupNameSchema,
        Type.Any({ description: 'The case-sensitive name of the group.' }),
      ]),
    ),
    GroupARN: Type.Optional(
      Type.Intersect([
        GroupARNSchema,
        Type.Any({ description: 'The ARN of the group that was generated on creation.' }),
      ]),
    ),
  },
  { ref: 'DeleteGroupRequest' },
)

export type DeleteGroupRequest = Static<typeof DeleteGroupRequestSchema>

export const DeleteResourcePolicyRequestSchema = Type.Object(
  {
    PolicyName: Type.Intersect([
      PolicyNameSchema,
      Type.Any({ description: 'The name of the resource policy to delete.' }),
    ]),
    PolicyRevisionId: Type.Optional(
      Type.Intersect([
        PolicyRevisionIdSchema,
        Type.Any({
          description:
            'Specifies a specific policy revision to delete. Provide a <code>PolicyRevisionId</code> to ensure an atomic delete operation. If the provided revision id does not match the latest policy revision id, an <code>InvalidPolicyRevisionIdException</code> exception is returned. ',
        }),
      ]),
    ),
  },
  { ref: 'DeleteResourcePolicyRequest' },
)

export type DeleteResourcePolicyRequest = Static<typeof DeleteResourcePolicyRequestSchema>

export const DeleteSamplingRuleRequestSchema = Type.Object(
  {
    RuleName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the sampling rule. Specify a rule by either name or ARN, but not both.',
        }),
      ]),
    ),
    RuleARN: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The ARN of the sampling rule. Specify a rule by either name or ARN, but not both.',
        }),
      ]),
    ),
  },
  { ref: 'DeleteSamplingRuleRequest' },
)

export type DeleteSamplingRuleRequest = Static<typeof DeleteSamplingRuleRequestSchema>

export const EC2InstanceIdSchema = Type.String({ ref: 'EC2InstanceId', maxLength: 20 })

export type EC2InstanceId = Static<typeof EC2InstanceIdSchema>

export const EncryptionKeyIdSchema = Type.String({
  ref: 'EncryptionKeyId',
  minLength: 1,
  maxLength: 3000,
})

export type EncryptionKeyId = Static<typeof EncryptionKeyIdSchema>

export const EntitySelectorExpressionSchema = Type.String({
  ref: 'EntitySelectorExpression',
  minLength: 1,
  maxLength: 500,
})

export type EntitySelectorExpression = Static<typeof EntitySelectorExpressionSchema>

export const GetEncryptionConfigRequestSchema = Type.Object(
  {},
  { ref: 'GetEncryptionConfigRequest' },
)

export type GetEncryptionConfigRequest = Static<typeof GetEncryptionConfigRequestSchema>

export const GetGroupRequestSchema = Type.Object(
  {
    GroupName: Type.Optional(
      Type.Intersect([
        GroupNameSchema,
        Type.Any({ description: 'The case-sensitive name of the group.' }),
      ]),
    ),
    GroupARN: Type.Optional(
      Type.Intersect([
        GroupARNSchema,
        Type.Any({ description: 'The ARN of the group that was generated on creation.' }),
      ]),
    ),
  },
  { ref: 'GetGroupRequest' },
)

export type GetGroupRequest = Static<typeof GetGroupRequestSchema>

export const GetGroupsNextTokenSchema = Type.String({
  ref: 'GetGroupsNextToken',
  minLength: 1,
  maxLength: 100,
})

export type GetGroupsNextToken = Static<typeof GetGroupsNextTokenSchema>

export const GetGroupsRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([GetGroupsNextTokenSchema, Type.Any({ description: 'Pagination token.' })]),
    ),
  },
  { ref: 'GetGroupsRequest' },
)

export type GetGroupsRequest = Static<typeof GetGroupsRequestSchema>

export const GetInsightEventsMaxResultsSchema = Type.Integer({
  ref: 'GetInsightEventsMaxResults',
  minimum: 1,
  maximum: 50,
})

export type GetInsightEventsMaxResults = Static<typeof GetInsightEventsMaxResultsSchema>

export const GetInsightEventsRequestSchema = Type.Object(
  {
    InsightId: Type.Intersect([
      InsightIdSchema,
      Type.Any({
        description:
          "The insight's unique identifier. Use the GetInsightSummaries action to retrieve an InsightId.",
      }),
    ]),
    MaxResults: Type.Optional(
      Type.Intersect([
        GetInsightEventsMaxResultsSchema,
        Type.Any({ description: 'Used to retrieve at most the specified value of events.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            'Specify the pagination token returned by a previous request to retrieve the next page of events. ',
        }),
      ]),
    ),
  },
  { ref: 'GetInsightEventsRequest' },
)

export type GetInsightEventsRequest = Static<typeof GetInsightEventsRequestSchema>

export const GetInsightImpactGraphRequestSchema = Type.Object(
  {
    InsightId: Type.Intersect([
      InsightIdSchema,
      Type.Any({
        description:
          "The insight's unique identifier. Use the GetInsightSummaries action to retrieve an InsightId.",
      }),
    ]),
    StartTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          "The estimated start time of the insight, in Unix time seconds. The StartTime is inclusive of the value provided and can't be more than 30 days old.",
      }),
    ]),
    EndTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          "The estimated end time of the insight, in Unix time seconds. The EndTime is exclusive of the value provided. The time range between the start time and end time can't be more than six hours. ",
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            'Specify the pagination token returned by a previous request to retrieve the next page of results. ',
        }),
      ]),
    ),
  },
  { ref: 'GetInsightImpactGraphRequest' },
)

export type GetInsightImpactGraphRequest = Static<typeof GetInsightImpactGraphRequestSchema>

export const GetInsightRequestSchema = Type.Object(
  {
    InsightId: Type.Intersect([
      InsightIdSchema,
      Type.Any({
        description:
          "The insight's unique identifier. Use the GetInsightSummaries action to retrieve an InsightId.",
      }),
    ]),
  },
  { ref: 'GetInsightRequest' },
)

export type GetInsightRequest = Static<typeof GetInsightRequestSchema>

export const GetInsightSummariesMaxResultsSchema = Type.Integer({
  ref: 'GetInsightSummariesMaxResults',
  minimum: 1,
  maximum: 100,
})

export type GetInsightSummariesMaxResults = Static<typeof GetInsightSummariesMaxResultsSchema>

export const InsightStateListSchema = Type.Array(InsightStateSchema, {
  ref: 'InsightStateList',
  minItems: 0,
  maxItems: 1,
})

export type InsightStateList = Static<typeof InsightStateListSchema>

export const GetInsightSummariesRequestSchema = Type.Object(
  {
    States: Type.Optional(
      Type.Intersect([
        InsightStateListSchema,
        Type.Any({ description: 'The list of insight states. ' }),
      ]),
    ),
    GroupARN: Type.Optional(
      Type.Intersect([
        GroupARNSchema,
        Type.Any({
          description:
            "The Amazon Resource Name (ARN) of the group. Required if the GroupName isn't provided.",
        }),
      ]),
    ),
    GroupName: Type.Optional(
      Type.Intersect([
        GroupNameSchema,
        Type.Any({
          description: "The name of the group. Required if the GroupARN isn't provided.",
        }),
      ]),
    ),
    StartTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          "The beginning of the time frame in which the insights started. The start time can't be more than 30 days old.",
      }),
    ]),
    EndTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          "The end of the time frame in which the insights ended. The end time can't be more than 30 days old.",
      }),
    ]),
    MaxResults: Type.Optional(
      Type.Intersect([
        GetInsightSummariesMaxResultsSchema,
        Type.Any({ description: 'The maximum number of results to display.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([TokenSchema, Type.Any({ description: 'Pagination token.' })]),
    ),
  },
  { ref: 'GetInsightSummariesRequest' },
)

export type GetInsightSummariesRequest = Static<typeof GetInsightSummariesRequestSchema>

export const GetSamplingRulesRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Pagination token.' })]),
    ),
  },
  { ref: 'GetSamplingRulesRequest' },
)

export type GetSamplingRulesRequest = Static<typeof GetSamplingRulesRequestSchema>

export const GetSamplingStatisticSummariesRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Pagination token.' })]),
    ),
  },
  { ref: 'GetSamplingStatisticSummariesRequest' },
)

export type GetSamplingStatisticSummariesRequest = Static<
  typeof GetSamplingStatisticSummariesRequestSchema
>

export const SamplingStatisticsDocumentListSchema = Type.Array(SamplingStatisticsDocumentSchema, {
  ref: 'SamplingStatisticsDocumentList',
  maxItems: 25,
})

export type SamplingStatisticsDocumentList = Static<typeof SamplingStatisticsDocumentListSchema>

export const GetSamplingTargetsRequestSchema = Type.Object(
  {
    SamplingStatisticsDocuments: Type.Intersect([
      SamplingStatisticsDocumentListSchema,
      Type.Any({
        description: 'Information about rules that the service is using to sample requests.',
      }),
    ]),
  },
  { ref: 'GetSamplingTargetsRequest' },
)

export type GetSamplingTargetsRequest = Static<typeof GetSamplingTargetsRequestSchema>

export const GetServiceGraphRequestSchema = Type.Object(
  {
    StartTime: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The start of the time frame for which to generate a graph.' }),
    ]),
    EndTime: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The end of the timeframe for which to generate a graph.' }),
    ]),
    GroupName: Type.Optional(
      Type.Intersect([
        GroupNameSchema,
        Type.Any({
          description: 'The name of a group based on which you want to generate a graph.',
        }),
      ]),
    ),
    GroupARN: Type.Optional(
      Type.Intersect([
        GroupARNSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of a group based on which you want to generate a graph.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Pagination token.' })]),
    ),
  },
  { ref: 'GetServiceGraphRequest' },
)

export type GetServiceGraphRequest = Static<typeof GetServiceGraphRequestSchema>

export const GetTimeSeriesServiceStatisticsRequestSchema = Type.Object(
  {
    StartTime: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The start of the time frame for which to aggregate statistics.' }),
    ]),
    EndTime: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The end of the time frame for which to aggregate statistics.' }),
    ]),
    GroupName: Type.Optional(
      Type.Intersect([
        GroupNameSchema,
        Type.Any({
          description: 'The case-sensitive name of the group for which to pull statistics from.',
        }),
      ]),
    ),
    GroupARN: Type.Optional(
      Type.Intersect([
        GroupARNSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the group for which to pull statistics from.',
        }),
      ]),
    ),
    EntitySelectorExpression: Type.Optional(
      Type.Intersect([
        EntitySelectorExpressionSchema,
        Type.Any({
          description:
            'A filter expression defining entities that will be aggregated for statistics. Supports ID, service, and edge functions. If no selector expression is specified, edge statistics are returned. ',
        }),
      ]),
    ),
    Period: Type.Optional(
      Type.Intersect([
        NullableIntegerSchema,
        Type.Any({ description: 'Aggregation period in seconds.' }),
      ]),
    ),
    ForecastStatistics: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({
          description:
            'The forecasted high and low fault count values. Forecast enabled requests require the EntitySelectorExpression ID be provided.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Pagination token.' })]),
    ),
  },
  { ref: 'GetTimeSeriesServiceStatisticsRequest' },
)

export type GetTimeSeriesServiceStatisticsRequest = Static<
  typeof GetTimeSeriesServiceStatisticsRequestSchema
>

export const GetTraceGraphRequestSchema = Type.Object(
  {
    TraceIds: Type.Intersect([
      TraceIdListSchema,
      Type.Any({ description: 'Trace IDs of requests for which to generate a service graph.' }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Pagination token.' })]),
    ),
  },
  { ref: 'GetTraceGraphRequest' },
)

export type GetTraceGraphRequest = Static<typeof GetTraceGraphRequestSchema>

export const TimeRangeTypeSchema = Type.Union([Type.Literal('TraceId'), Type.Literal('Event')], {
  ref: 'TimeRangeType',
})

export type TimeRangeType = Static<typeof TimeRangeTypeSchema>

export const SamplingStrategySchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        SamplingStrategyNameSchema,
        Type.Any({ description: 'The name of a sampling rule.' }),
      ]),
    ),
    Value: Type.Optional(
      Type.Intersect([
        NullableDoubleSchema,
        Type.Any({ description: 'The value of a sampling rule.' }),
      ]),
    ),
  },
  {
    ref: 'SamplingStrategy',
    description: 'The name and value of a sampling rule to apply to a trace summary.',
  },
)

export type SamplingStrategy = Static<typeof SamplingStrategySchema>

export const GetTraceSummariesRequestSchema = Type.Object(
  {
    StartTime: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The start of the time frame for which to retrieve traces.' }),
    ]),
    EndTime: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The end of the time frame for which to retrieve traces.' }),
    ]),
    TimeRangeType: Type.Optional(
      Type.Intersect([
        TimeRangeTypeSchema,
        Type.Any({
          description:
            'A parameter to indicate whether to query trace summaries by TraceId or Event time.',
        }),
      ]),
    ),
    Sampling: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({
          description:
            'Set to <code>true</code> to get summaries for only a subset of available traces.',
        }),
      ]),
    ),
    SamplingStrategy: Type.Optional(
      Type.Intersect([
        SamplingStrategySchema,
        Type.Any({
          description:
            'A parameter to indicate whether to enable sampling on trace summaries. Input parameters are Name and Value.',
        }),
      ]),
    ),
    FilterExpression: Type.Optional(
      Type.Intersect([
        FilterExpressionSchema,
        Type.Any({
          description:
            'Specify a filter expression to retrieve trace summaries for services or requests that meet certain requirements.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Specify the pagination token returned by a previous request to retrieve the next page of results.',
        }),
      ]),
    ),
  },
  { ref: 'GetTraceSummariesRequest' },
)

export type GetTraceSummariesRequest = Static<typeof GetTraceSummariesRequestSchema>

export const HostnameSchema = Type.String({ ref: 'Hostname', maxLength: 255 })

export type Hostname = Static<typeof HostnameSchema>

export const ListResourcePoliciesRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        ResourcePolicyNextTokenSchema,
        Type.Any({ description: 'Not currently supported.' }),
      ]),
    ),
  },
  { ref: 'ListResourcePoliciesRequest' },
)

export type ListResourcePoliciesRequest = Static<typeof ListResourcePoliciesRequestSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {
    ResourceARN: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({
        description: 'The Amazon Resource Number (ARN) of an X-Ray group or sampling rule.',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A pagination token. If multiple pages of results are returned, use the <code>NextToken</code> value returned with the current page of results as the value of this parameter to get the next page of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const PutEncryptionConfigRequestSchema = Type.Object(
  {
    KeyId: Type.Optional(
      Type.Intersect([
        EncryptionKeyIdSchema,
        Type.Any({
          description:
            '<p>An Amazon Web Services KMS key in one of the following formats:</p> <ul> <li> <p> <b>Alias</b> - The name of the key. For example, <code>alias/MyKey</code>.</p> </li> <li> <p> <b>Key ID</b> - The KMS key ID of the key. For example, <code>ae4aa6d49-a4d8-9df9-a475-4ff6d7898456</code>. Amazon Web Services X-Ray does not support asymmetric KMS keys.</p> </li> <li> <p> <b>ARN</b> - The full Amazon Resource Name of the key ID or alias. For example, <code>arn:aws:kms:us-east-2:123456789012:key/ae4aa6d49-a4d8-9df9-a475-4ff6d7898456</code>. Use this format to specify a key in a different account.</p> </li> </ul> <p>Omit this key if you set <code>Type</code> to <code>NONE</code>.</p>',
        }),
      ]),
    ),
    Type: Type.Intersect([
      EncryptionTypeSchema,
      Type.Any({
        description:
          'The type of encryption. Set to <code>KMS</code> to use your own key for encryption. Set to <code>NONE</code> for default encryption.',
      }),
    ]),
  },
  { ref: 'PutEncryptionConfigRequest' },
)

export type PutEncryptionConfigRequest = Static<typeof PutEncryptionConfigRequestSchema>

export const PutResourcePolicyRequestSchema = Type.Object(
  {
    PolicyName: Type.Intersect([
      PolicyNameSchema,
      Type.Any({
        description:
          'The name of the resource policy. Must be unique within a specific Amazon Web Services account.',
      }),
    ]),
    PolicyDocument: Type.Intersect([
      PolicyDocumentSchema,
      Type.Any({ description: 'The resource policy document, which can be up to 5kb in size.' }),
    ]),
    PolicyRevisionId: Type.Optional(
      Type.Intersect([
        PolicyRevisionIdSchema,
        Type.Any({
          description:
            '<p>Specifies a specific policy revision, to ensure an atomic create operation. By default the resource policy is created if it does not exist, or updated with an incremented revision id. The revision id is unique to each policy in the account.</p> <p>If the policy revision id does not match the latest revision id, the operation will fail with an <code>InvalidPolicyRevisionIdException</code> exception. You can also provide a <code>PolicyRevisionId</code> of 0. In this case, the operation will fail with an <code>InvalidPolicyRevisionIdException</code> exception if a resource policy with the same name already exists. </p>',
        }),
      ]),
    ),
    BypassPolicyLockoutCheck: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>A flag to indicate whether to bypass the resource policy lockout safety check.</p> <important> <p>Setting this value to true increases the risk that the policy becomes unmanageable. Do not set this value to true indiscriminately.</p> </important> <p>Use this parameter only when you include a policy in the request and you intend to prevent the principal that is making the request from making a subsequent <code>PutResourcePolicy</code> request.</p> <p>The default value is false.</p>',
        }),
      ]),
    ),
  },
  { ref: 'PutResourcePolicyRequest' },
)

export type PutResourcePolicyRequest = Static<typeof PutResourcePolicyRequestSchema>

export const TelemetryRecordListSchema = Type.Array(TelemetryRecordSchema, {
  ref: 'TelemetryRecordList',
})

export type TelemetryRecordList = Static<typeof TelemetryRecordListSchema>

export const PutTelemetryRecordsRequestSchema = Type.Object(
  {
    TelemetryRecords: Type.Intersect([
      TelemetryRecordListSchema,
      Type.Any({ description: '<p/>' }),
    ]),
    EC2InstanceId: Type.Optional(
      Type.Intersect([EC2InstanceIdSchema, Type.Any({ description: '<p/>' })]),
    ),
    Hostname: Type.Optional(Type.Intersect([HostnameSchema, Type.Any({ description: '<p/>' })])),
    ResourceARN: Type.Optional(
      Type.Intersect([ResourceARNSchema, Type.Any({ description: '<p/>' })]),
    ),
  },
  { ref: 'PutTelemetryRecordsRequest' },
)

export type PutTelemetryRecordsRequest = Static<typeof PutTelemetryRecordsRequestSchema>

export const TraceSegmentDocumentListSchema = Type.Array(TraceSegmentDocumentSchema, {
  ref: 'TraceSegmentDocumentList',
})

export type TraceSegmentDocumentList = Static<typeof TraceSegmentDocumentListSchema>

export const PutTraceSegmentsRequestSchema = Type.Object(
  {
    TraceSegmentDocuments: Type.Intersect([
      TraceSegmentDocumentListSchema,
      Type.Any({
        description:
          'A string containing a JSON document defining one or more segments or subsegments.',
      }),
    ]),
  },
  { ref: 'PutTraceSegmentsRequest' },
)

export type PutTraceSegmentsRequest = Static<typeof PutTraceSegmentsRequestSchema>

export const SamplingRuleUpdateSchema = Type.Object(
  {
    RuleName: Type.Optional(
      Type.Intersect([
        RuleNameSchema,
        Type.Any({
          description:
            'The name of the sampling rule. Specify a rule by either name or ARN, but not both.',
        }),
      ]),
    ),
    RuleARN: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The ARN of the sampling rule. Specify a rule by either name or ARN, but not both.',
        }),
      ]),
    ),
    ResourceARN: Type.Optional(
      Type.Intersect([
        ResourceARNSchema,
        Type.Any({
          description:
            'Matches the ARN of the Amazon Web Services resource on which the service runs.',
        }),
      ]),
    ),
    Priority: Type.Optional(
      Type.Intersect([
        NullableIntegerSchema,
        Type.Any({ description: 'The priority of the sampling rule.' }),
      ]),
    ),
    FixedRate: Type.Optional(
      Type.Intersect([
        NullableDoubleSchema,
        Type.Any({
          description:
            'The percentage of matching requests to instrument, after the reservoir is exhausted.',
        }),
      ]),
    ),
    ReservoirSize: Type.Optional(
      Type.Intersect([
        NullableIntegerSchema,
        Type.Any({
          description:
            'A fixed number of matching requests to instrument per second, prior to applying the fixed rate. The reservoir is not used directly by services, but applies to all services using the rule collectively.',
        }),
      ]),
    ),
    Host: Type.Optional(
      Type.Intersect([
        HostSchema,
        Type.Any({ description: 'Matches the hostname from a request URL.' }),
      ]),
    ),
    ServiceName: Type.Optional(
      Type.Intersect([
        ServiceNameSchema,
        Type.Any({
          description:
            'Matches the <code>name</code> that the service uses to identify itself in segments.',
        }),
      ]),
    ),
    ServiceType: Type.Optional(
      Type.Intersect([
        ServiceTypeSchema,
        Type.Any({
          description:
            'Matches the <code>origin</code> that the service uses to identify its type in segments.',
        }),
      ]),
    ),
    HTTPMethod: Type.Optional(
      Type.Intersect([
        HTTPMethodSchema,
        Type.Any({ description: 'Matches the HTTP method of a request.' }),
      ]),
    ),
    URLPath: Type.Optional(
      Type.Intersect([
        URLPathSchema,
        Type.Any({ description: 'Matches the path from a request URL.' }),
      ]),
    ),
    Attributes: Type.Optional(
      Type.Intersect([
        AttributeMapSchema,
        Type.Any({ description: 'Matches attributes derived from the request.' }),
      ]),
    ),
  },
  {
    ref: 'SamplingRuleUpdate',
    description: "A document specifying changes to a sampling rule's configuration.",
  },
)

export type SamplingRuleUpdate = Static<typeof SamplingRuleUpdateSchema>

export const TagKeyListSchema = Type.Array(TagKeySchema, {
  ref: 'TagKeyList',
  minItems: 0,
  maxItems: 200,
})

export type TagKeyList = Static<typeof TagKeyListSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    ResourceARN: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({
        description: 'The Amazon Resource Number (ARN) of an X-Ray group or sampling rule.',
      }),
    ]),
    Tags: Type.Intersect([
      TagListSchema,
      Type.Any({
        description:
          '<p>A map that contains one or more tag keys and tag values to attach to an X-Ray group or sampling rule. For more information about ways to use tags, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services resources</a> in the <i>Amazon Web Services General Reference</i>.</p> <p>The following restrictions apply to tags:</p> <ul> <li> <p>Maximum number of user-applied tags per resource: 50</p> </li> <li> <p>Maximum tag key length: 128 Unicode characters</p> </li> <li> <p>Maximum tag value length: 256 Unicode characters</p> </li> <li> <p>Valid values for key and value: a-z, A-Z, 0-9, space, and the following characters: _ . : / = + - and @</p> </li> <li> <p>Tag keys and values are case sensitive.</p> </li> <li> <p>Don\'t use <code>aws:</code> as a prefix for keys; it\'s reserved for Amazon Web Services use. You cannot edit or delete system tags.</p> </li> </ul>',
      }),
    ]),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = Type.Object(
  {
    ResourceARN: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({
        description: 'The Amazon Resource Number (ARN) of an X-Ray group or sampling rule.',
      }),
    ]),
    TagKeys: Type.Intersect([
      TagKeyListSchema,
      Type.Any({
        description:
          'Keys for one or more tags that you want to remove from an X-Ray group or sampling rule.',
      }),
    ]),
  },
  { ref: 'UntagResourceRequest' },
)

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateGroupRequestSchema = Type.Object(
  {
    GroupName: Type.Optional(
      Type.Intersect([
        GroupNameSchema,
        Type.Any({ description: 'The case-sensitive name of the group.' }),
      ]),
    ),
    GroupARN: Type.Optional(
      Type.Intersect([
        GroupARNSchema,
        Type.Any({ description: 'The ARN that was generated upon creation.' }),
      ]),
    ),
    FilterExpression: Type.Optional(
      Type.Intersect([
        FilterExpressionSchema,
        Type.Any({
          description: 'The updated filter expression defining criteria by which to group traces.',
        }),
      ]),
    ),
    InsightsConfiguration: Type.Optional(
      Type.Intersect([
        InsightsConfigurationSchema,
        Type.Any({
          description:
            '<p>The structure containing configurations related to insights.</p> <ul> <li> <p>The InsightsEnabled boolean can be set to true to enable insights for the group or false to disable insights for the group.</p> </li> <li> <p>The NotificationsEnabled boolean can be set to true to enable insights notifications for the group. Notifications can only be enabled on a group with InsightsEnabled set to true.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'UpdateGroupRequest' },
)

export type UpdateGroupRequest = Static<typeof UpdateGroupRequestSchema>

export const UpdateSamplingRuleRequestSchema = Type.Object(
  {
    SamplingRuleUpdate: Type.Intersect([
      SamplingRuleUpdateSchema,
      Type.Any({ description: 'The rule and fields to change.' }),
    ]),
  },
  { ref: 'UpdateSamplingRuleRequest' },
)

export type UpdateSamplingRuleRequest = Static<typeof UpdateSamplingRuleRequestSchema>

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
