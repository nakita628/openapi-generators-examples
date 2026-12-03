import { t } from 'elysia'

export const GenericStringSchema = t.String({ pattern: '[\\S\\s]*', minLength: 0, maxLength: 1024 })

export const CreateAnomalyMonitorResponseSchema = t.Object({
  MonitorArn: t.Intersect([GenericStringSchema, t.Unknown()]),
})

export const YearMonthDaySchema = t.String({
  pattern: '(\\d{4}-\\d{2}-\\d{2})(T\\d{2}:\\d{2}:\\d{2}Z)?',
  minLength: 0,
  maxLength: 40,
})

export const MonitorTypeSchema = t.UnionEnum(['DIMENSIONAL', 'CUSTOM'], { default: undefined })

export const MonitorDimensionSchema = t.Literal('SERVICE')

export const DimensionSchema = t.UnionEnum(
  [
    'AZ',
    'INSTANCE_TYPE',
    'LINKED_ACCOUNT',
    'LINKED_ACCOUNT_NAME',
    'OPERATION',
    'PURCHASE_TYPE',
    'REGION',
    'SERVICE',
    'SERVICE_CODE',
    'USAGE_TYPE',
    'USAGE_TYPE_GROUP',
    'RECORD_TYPE',
    'OPERATING_SYSTEM',
    'TENANCY',
    'SCOPE',
    'PLATFORM',
    'SUBSCRIPTION_ID',
    'LEGAL_ENTITY_NAME',
    'DEPLOYMENT_OPTION',
    'DATABASE_ENGINE',
    'CACHE_ENGINE',
    'INSTANCE_TYPE_FAMILY',
    'BILLING_ENTITY',
    'RESERVATION_ID',
    'RESOURCE_ID',
    'RIGHTSIZING_TYPE',
    'SAVINGS_PLANS_TYPE',
    'SAVINGS_PLAN_ARN',
    'PAYMENT_OPTION',
    'AGREEMENT_END_DATE_TIME_AFTER',
    'AGREEMENT_END_DATE_TIME_BEFORE',
    'INVOICING_ENTITY',
    'ANOMALY_TOTAL_IMPACT_ABSOLUTE',
    'ANOMALY_TOTAL_IMPACT_PERCENTAGE',
  ],
  { default: undefined },
)

export const ValueSchema = t.String({ pattern: '[\\S\\s]*', minLength: 0, maxLength: 1024 })

export const ValuesSchema = t.Array(ValueSchema)

export const MatchOptionSchema = t.UnionEnum(
  [
    'EQUALS',
    'ABSENT',
    'STARTS_WITH',
    'ENDS_WITH',
    'CONTAINS',
    'CASE_SENSITIVE',
    'CASE_INSENSITIVE',
    'GREATER_THAN_OR_EQUAL',
  ],
  { default: undefined },
)

export const MatchOptionsSchema = t.Array(MatchOptionSchema)

export const DimensionValuesSchema = t.Object(
  {
    Key: t.Optional(t.Intersect([DimensionSchema, t.Unknown()])),
    Values: t.Optional(t.Intersect([ValuesSchema, t.Unknown()])),
    MatchOptions: t.Optional(t.Intersect([MatchOptionsSchema, t.Unknown()])),
  },
  {
    description:
      'The metadata that you can use to filter and group your results. You can use <code>GetDimensionValues</code> to find specific values.',
  },
)

export const TagKeySchema = t.String({ pattern: '[\\S\\s]*', minLength: 0, maxLength: 1024 })

export const TagValuesSchema = t.Object(
  {
    Key: t.Optional(t.Intersect([TagKeySchema, t.Unknown()])),
    Values: t.Optional(t.Intersect([ValuesSchema, t.Unknown()])),
    MatchOptions: t.Optional(t.Intersect([MatchOptionsSchema, t.Unknown()])),
  },
  {
    description:
      "<p>The values that are available for a tag.</p> <p>If <code>Values</code> and <code>Key</code> aren't specified, the <code>ABSENT</code> <code>MatchOption</code> is applied to all tags. That is, it's filtered on resources with no tags.</p> <p>If <code>Key</code> is provided and <code>Values</code> isn't specified, the <code>ABSENT</code> <code>MatchOption</code> is applied to the tag <code>Key</code> only. That is, it's filtered on resources without the given tag key.</p>",
  },
)

export const CostCategoryNameSchema = t.String({
  minLength: 1,
  maxLength: 50,
  description: 'The unique name of the Cost Category.',
})

export const CostCategoryValuesSchema = t.Object(
  {
    Key: t.Optional(CostCategoryNameSchema),
    Values: t.Optional(t.Intersect([ValuesSchema, t.Unknown()])),
    MatchOptions: t.Optional(t.Intersect([MatchOptionsSchema, t.Unknown()])),
  },
  {
    description:
      "<p>The Cost Categories values used for filtering the costs.</p> <p>If <code>Values</code> and <code>Key</code> are not specified, the <code>ABSENT</code> <code>MatchOption</code> is applied to all Cost Categories. That is, it filters on resources that aren't mapped to any Cost Categories.</p> <p>If <code>Values</code> is provided and <code>Key</code> isn't specified, the <code>ABSENT</code> <code>MatchOption</code> is applied to the Cost Categories <code>Key</code> only. That is, it filters on resources without the given Cost Categories key.</p>",
  },
)

export const ExpressionSchema = t.Recursive((Self) =>
  t.Object(
    {
      Or: t.Optional(t.Intersect([t.Array(Self), t.Unknown()])),
      And: t.Optional(t.Intersect([t.Array(Self), t.Unknown()])),
      Not: t.Optional(t.Intersect([Self, t.Unknown()])),
      Dimensions: t.Optional(t.Intersect([DimensionValuesSchema, t.Unknown()])),
      Tags: t.Optional(t.Intersect([TagValuesSchema, t.Unknown()])),
      CostCategories: t.Optional(t.Intersect([CostCategoryValuesSchema, t.Unknown()])),
    },
    {
      description:
        '<p>Use <code>Expression</code> to filter in various Cost Explorer APIs.</p> <p>Not all <code>Expression</code> types are supported in each API. Refer to the documentation for each specific API to see what is supported.</p> <p>There are two patterns:</p> <ul> <li> <p>Simple dimension values.</p> <ul> <li> <p>There are three types of simple dimension values: <code>CostCategories</code>, <code>Tags</code>, and <code>Dimensions</code>.</p> <ul> <li> <p>Specify the <code>CostCategories</code> field to define a filter that acts on Cost Categories.</p> </li> <li> <p>Specify the <code>Tags</code> field to define a filter that acts on Cost Allocation Tags.</p> </li> <li> <p>Specify the <code>Dimensions</code> field to define a filter that acts on the <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_DimensionValues.html"> <code>DimensionValues</code> </a>.</p> </li> </ul> </li> <li> <p>For each filter type, you can set the dimension name and values for the filters that you plan to use.</p> <ul> <li> <p>For example, you can filter for <code>REGION==us-east-1 OR REGION==us-west-1</code>. For <code>GetRightsizingRecommendation</code>, the Region is a full name (for example, <code>REGION==US East (N. Virginia)</code>.</p> </li> <li> <p>The corresponding <code>Expression</code> for this example is as follows: <code>{ "Dimensions": { "Key": "REGION", "Values": [ "us-east-1", “us-west-1” ] } }</code> </p> </li> <li> <p>As shown in the previous example, lists of dimension values are combined with <code>OR</code> when applying the filter.</p> </li> </ul> </li> <li> <p>You can also set different match options to further control how the filter behaves. Not all APIs support match options. Refer to the documentation for each specific API to see what is supported.</p> <ul> <li> <p>For example, you can filter for linked account names that start with “a”.</p> </li> <li> <p>The corresponding <code>Expression</code> for this example is as follows: <code>{ "Dimensions": { "Key": "LINKED_ACCOUNT_NAME", "MatchOptions": [ "STARTS_WITH" ], "Values": [ "a" ] } }</code> </p> </li> </ul> </li> </ul> </li> <li> <p>Compound <code>Expression</code> types with logical operations.</p> <ul> <li> <p>You can use multiple <code>Expression</code> types and the logical operators <code>AND/OR/NOT</code> to create a list of one or more <code>Expression</code> objects. By doing this, you can filter by more advanced options.</p> </li> <li> <p>For example, you can filter by <code>((REGION == us-east-1 OR REGION == us-west-1) OR (TAG.Type == Type1)) AND (USAGE_TYPE != DataTransfer)</code>.</p> </li> <li> <p>The corresponding <code>Expression</code> for this example is as follows: <code>{ "And": [ {"Or": [ {"Dimensions": { "Key": "REGION", "Values": [ "us-east-1", "us-west-1" ] }}, {"Tags": { "Key": "TagName", "Values": ["Value1"] } } ]}, {"Not": {"Dimensions": { "Key": "USAGE_TYPE", "Values": ["DataTransfer"] }}} ] } </code> </p> </li> </ul> <note> <p>Because each <code>Expression</code> can have only one operator, the service returns an error if more than one is specified. The following example shows an <code>Expression</code> object that creates an error: <code> { "And": [ ... ], "Dimensions": { "Key": "USAGE_TYPE", "Values": [ "DataTransfer" ] } } </code> </p> <p>The following is an example of the corresponding error message: <code>"Expression has more than one roots. Only one root operator is allowed for each expression: And, Or, Not, Dimensions, Tags, CostCategories"</code> </p> </note> </li> </ul> <note> <p>For the <code>GetRightsizingRecommendation</code> action, a combination of OR and NOT isn\'t supported. OR isn\'t supported between different dimensions, or dimensions and tags. NOT operators aren\'t supported. Dimensions are also limited to <code>LINKED_ACCOUNT</code>, <code>REGION</code>, or <code>RIGHTSIZING_TYPE</code>.</p> <p>For the <code>GetReservationPurchaseRecommendation</code> action, only NOT is supported. AND and OR aren\'t supported. Dimensions are limited to <code>LINKED_ACCOUNT</code>.</p> </note>',
    },
  ),
)

export const ExpressionsSchema = t.Array(ExpressionSchema)

export const NonNegativeIntegerSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const AnomalyMonitorSchema = t.Object(
  {
    MonitorArn: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    MonitorName: t.Intersect([GenericStringSchema, t.Unknown()]),
    CreationDate: t.Optional(t.Intersect([YearMonthDaySchema, t.Unknown()])),
    LastUpdatedDate: t.Optional(t.Intersect([YearMonthDaySchema, t.Unknown()])),
    LastEvaluatedDate: t.Optional(t.Intersect([YearMonthDaySchema, t.Unknown()])),
    MonitorType: t.Intersect([MonitorTypeSchema, t.Unknown()]),
    MonitorDimension: t.Optional(t.Intersect([MonitorDimensionSchema, t.Unknown()])),
    MonitorSpecification: t.Optional(ExpressionSchema),
    DimensionalValueCount: t.Optional(t.Intersect([NonNegativeIntegerSchema, t.Unknown()])),
  },
  {
    description:
      "This object continuously inspects your account's cost data for anomalies. It's based on <code>MonitorType</code> and <code>MonitorSpecification</code>. The content consists of detailed metadata and the current status of the monitor object. ",
  },
)

export const ResourceTagKeySchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 128,
})

export const ResourceTagValueSchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 0,
  maxLength: 256,
})

export const ResourceTagSchema = t.Object(
  {
    Key: t.Intersect([ResourceTagKeySchema, t.Unknown()]),
    Value: t.Intersect([ResourceTagValueSchema, t.Unknown()]),
  },
  {
    description:
      '<p>The tag structure that contains a tag key and value. </p> <note> <p>Tagging is supported only for the following Cost Explorer resource types: <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_AnomalyMonitor.html"> <code>AnomalyMonitor</code> </a>, <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_AnomalySubscription.html"> <code>AnomalySubscription</code> </a>, <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_CostCategory.html"> <code>CostCategory</code> </a>.</p> </note>',
  },
)

export const ResourceTagListSchema = t.Array(ResourceTagSchema, { minItems: 0, maxItems: 200 })

export const CreateAnomalyMonitorRequestSchema = t.Object(
  {
    AnomalyMonitor: t.Intersect([AnomalyMonitorSchema, t.Unknown()]),
    ResourceTags: t.Optional(t.Intersect([ResourceTagListSchema, t.Unknown()])),
  },
  { title: 'CreateAnomalyMonitorRequest' },
)

export const LimitExceededExceptionSchema = t.Unknown()

export const CreateAnomalySubscriptionResponseSchema = t.Object({
  SubscriptionArn: t.Intersect([GenericStringSchema, t.Unknown()]),
})

export const ArnSchema = t.String({
  pattern: 'arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:[-a-zA-Z0-9/:_]+',
  minLength: 20,
  maxLength: 2048,
})

export const MonitorArnListSchema = t.Array(ArnSchema)

export const SubscriberAddressSchema = t.String({
  pattern:
    "(^[a-zA-Z0-9.!#$%&'*+=?^_‘{|}~-]+@[a-zA-Z0-9_-]+(\\.[a-zA-Z0-9_-]+)+$)|(^arn:(aws[a-zA-Z-]*):sns:[a-zA-Z0-9-]+:[0-9]{12}:[a-zA-Z0-9_-]+(\\.fifo)?$)",
  minLength: 6,
  maxLength: 302,
})

export const SubscriberTypeSchema = t.UnionEnum(['EMAIL', 'SNS'], { default: undefined })

export const SubscriberStatusSchema = t.UnionEnum(['CONFIRMED', 'DECLINED'], { default: undefined })

export const SubscriberSchema = t.Object(
  {
    Address: t.Optional(t.Intersect([SubscriberAddressSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([SubscriberTypeSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([SubscriberStatusSchema, t.Unknown()])),
  },
  { description: 'The recipient of <code>AnomalySubscription</code> notifications. ' },
)

export const SubscribersSchema = t.Array(SubscriberSchema)

export const NullableNonNegativeDoubleSchema = t.Number({ format: 'double', minimum: 0 })

export const AnomalySubscriptionFrequencySchema = t.UnionEnum(['DAILY', 'IMMEDIATE', 'WEEKLY'], {
  default: undefined,
})

export const AnomalySubscriptionSchema = t.Object(
  {
    SubscriptionArn: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    AccountId: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    MonitorArnList: t.Intersect([MonitorArnListSchema, t.Unknown()]),
    Subscribers: t.Intersect([SubscribersSchema, t.Unknown()]),
    Threshold: t.Optional(t.Intersect([NullableNonNegativeDoubleSchema, t.Unknown()])),
    Frequency: t.Intersect([AnomalySubscriptionFrequencySchema, t.Unknown()]),
    SubscriptionName: t.Intersect([GenericStringSchema, t.Unknown()]),
    ThresholdExpression: t.Optional(t.Intersect([ExpressionSchema, t.Unknown()])),
  },
  {
    description:
      'The association between a monitor, threshold, and list of subscribers used to deliver notifications about anomalies detected by a monitor that exceeds a threshold. The content consists of the detailed metadata and the current status of the <code>AnomalySubscription</code> object. ',
  },
)

export const CreateAnomalySubscriptionRequestSchema = t.Object(
  {
    AnomalySubscription: t.Intersect([AnomalySubscriptionSchema, t.Unknown()]),
    ResourceTags: t.Optional(t.Intersect([ResourceTagListSchema, t.Unknown()])),
  },
  { title: 'CreateAnomalySubscriptionRequest' },
)

export const UnknownMonitorExceptionSchema = t.Unknown()

export const ZonedDateTimeSchema = t.String({
  pattern: '^\\d{4}-\\d\\d-\\d\\dT\\d\\d:\\d\\d:\\d\\d(([+-]\\d\\d:\\d\\d)|Z)$',
  minLength: 20,
  maxLength: 25,
  description: 'The period of time that you want the usage and costs for.',
})

export const CreateCostCategoryDefinitionResponseSchema = t.Object({
  CostCategoryArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  EffectiveStart: t.Optional(t.Intersect([ZonedDateTimeSchema, t.Unknown()])),
})

export const CostCategoryRuleVersionSchema = t.Literal('CostCategoryExpression.v1', {
  description: 'The rule schema version in this particular Cost Category.',
})

export const CostCategoryValueSchema = t.String({
  minLength: 1,
  maxLength: 50,
  description: 'The default value for the cost category.',
})

export const CostCategoryInheritedValueDimensionNameSchema = t.UnionEnum(
  ['LINKED_ACCOUNT_NAME', 'TAG'],
  { default: undefined },
)

export const CostCategoryInheritedValueDimensionSchema = t.Object(
  {
    DimensionName: t.Optional(
      t.Intersect([CostCategoryInheritedValueDimensionNameSchema, t.Unknown()]),
    ),
    DimensionKey: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
  },
  {
    description:
      "When you create or update a cost category, you can define the <code>CostCategoryRule</code> rule type as <code>INHERITED_VALUE</code>. This rule type adds the flexibility to define a rule that dynamically inherits the cost category value from the dimension value that's defined by <code>CostCategoryInheritedValueDimension</code>. For example, suppose that you want to dynamically group costs that are based on the value of a specific tag key. First, choose an inherited value rule type, and then choose the tag dimension and specify the tag key to use.",
  },
)

export const CostCategoryRuleTypeSchema = t.UnionEnum(['REGULAR', 'INHERITED_VALUE'], {
  default: undefined,
})

export const CostCategoryRuleSchema = t.Object(
  {
    Value: t.Optional(CostCategoryValueSchema),
    Rule: t.Optional(t.Intersect([ExpressionSchema, t.Unknown()])),
    InheritedValue: t.Optional(
      t.Intersect([CostCategoryInheritedValueDimensionSchema, t.Unknown()]),
    ),
    Type: t.Optional(t.Intersect([CostCategoryRuleTypeSchema, t.Unknown()])),
  },
  {
    description:
      'Rules are processed in order. If there are multiple rules that match the line item, then the first rule to match is used to determine that Cost Category value.',
  },
)

export const CostCategoryRulesListSchema = t.Array(CostCategoryRuleSchema, {
  minItems: 1,
  maxItems: 500,
})

export const CostCategorySplitChargeRuleTargetsListSchema = t.Array(GenericStringSchema, {
  minItems: 1,
  maxItems: 500,
})

export const CostCategorySplitChargeMethodSchema = t.UnionEnum(['FIXED', 'PROPORTIONAL', 'EVEN'], {
  default: undefined,
})

export const CostCategorySplitChargeRuleParameterTypeSchema = t.Literal('ALLOCATION_PERCENTAGES')

export const CostCategorySplitChargeRuleParameterValuesListSchema = t.Array(GenericStringSchema, {
  minItems: 1,
  maxItems: 500,
})

export const CostCategorySplitChargeRuleParameterSchema = t.Object(
  {
    Type: t.Intersect([CostCategorySplitChargeRuleParameterTypeSchema, t.Unknown()]),
    Values: t.Intersect([CostCategorySplitChargeRuleParameterValuesListSchema, t.Unknown()]),
  },
  { description: 'The parameters for a split charge method. ' },
)

export const CostCategorySplitChargeRuleParametersListSchema = t.Array(
  CostCategorySplitChargeRuleParameterSchema,
  { minItems: 1, maxItems: 10 },
)

export const CostCategorySplitChargeRuleSchema = t.Object(
  {
    Source: t.Intersect([GenericStringSchema, t.Unknown()]),
    Targets: t.Intersect([CostCategorySplitChargeRuleTargetsListSchema, t.Unknown()]),
    Method: t.Intersect([CostCategorySplitChargeMethodSchema, t.Unknown()]),
    Parameters: t.Optional(
      t.Intersect([CostCategorySplitChargeRuleParametersListSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Use the split charge rule to split the cost of one Cost Category value across several other target values. ',
  },
)

export const CostCategorySplitChargeRulesListSchema = t.Array(CostCategorySplitChargeRuleSchema, {
  minItems: 1,
  maxItems: 10,
})

export const CreateCostCategoryDefinitionRequestSchema = t.Object(
  {
    Name: CostCategoryNameSchema,
    EffectiveStart: t.Optional(t.Intersect([ZonedDateTimeSchema, t.Unknown()])),
    RuleVersion: CostCategoryRuleVersionSchema,
    Rules: t.Intersect([CostCategoryRulesListSchema, t.Unknown()]),
    DefaultValue: t.Optional(CostCategoryValueSchema),
    SplitChargeRules: t.Optional(
      t.Intersect([CostCategorySplitChargeRulesListSchema, t.Unknown()]),
    ),
    ResourceTags: t.Optional(t.Intersect([ResourceTagListSchema, t.Unknown()])),
  },
  { title: 'CreateCostCategoryDefinitionRequest' },
)

export const ServiceQuotaExceededExceptionSchema = t.Unknown()

export const DeleteAnomalyMonitorResponseSchema = t.Object({})

export const DeleteAnomalyMonitorRequestSchema = t.Object(
  { MonitorArn: t.Intersect([GenericStringSchema, t.Unknown()]) },
  { title: 'DeleteAnomalyMonitorRequest' },
)

export const DeleteAnomalySubscriptionResponseSchema = t.Object({})

export const DeleteAnomalySubscriptionRequestSchema = t.Object(
  { SubscriptionArn: t.Intersect([GenericStringSchema, t.Unknown()]) },
  { title: 'DeleteAnomalySubscriptionRequest' },
)

export const UnknownSubscriptionExceptionSchema = t.Unknown()

export const DeleteCostCategoryDefinitionResponseSchema = t.Object({
  CostCategoryArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  EffectiveEnd: t.Optional(t.Intersect([ZonedDateTimeSchema, t.Unknown()])),
})

export const DeleteCostCategoryDefinitionRequestSchema = t.Object(
  { CostCategoryArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'DeleteCostCategoryDefinitionRequest' },
)

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const CostCategoryStatusComponentSchema = t.Literal('COST_EXPLORER')

export const CostCategoryStatusSchema = t.UnionEnum(['PROCESSING', 'APPLIED'], {
  default: undefined,
})

export const CostCategoryProcessingStatusSchema = t.Object(
  {
    Component: t.Optional(t.Intersect([CostCategoryStatusComponentSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([CostCategoryStatusSchema, t.Unknown()])),
  },
  {
    description:
      'The list of processing statuses for Cost Management products for a specific cost category. ',
  },
)

export const CostCategoryProcessingStatusListSchema = t.Array(CostCategoryProcessingStatusSchema)

export const CostCategorySchema = t.Object(
  {
    CostCategoryArn: t.Intersect([ArnSchema, t.Unknown()]),
    EffectiveStart: t.Intersect([ZonedDateTimeSchema, t.Unknown()]),
    EffectiveEnd: t.Optional(t.Intersect([ZonedDateTimeSchema, t.Unknown()])),
    Name: CostCategoryNameSchema,
    RuleVersion: CostCategoryRuleVersionSchema,
    Rules: t.Intersect([CostCategoryRulesListSchema, t.Unknown()]),
    SplitChargeRules: t.Optional(
      t.Intersect([CostCategorySplitChargeRulesListSchema, t.Unknown()]),
    ),
    ProcessingStatus: t.Optional(
      t.Intersect([CostCategoryProcessingStatusListSchema, t.Unknown()]),
    ),
    DefaultValue: t.Optional(CostCategoryValueSchema),
  },
  {
    description:
      'The structure of Cost Categories. This includes detailed metadata and the set of rules for the <code>CostCategory</code> object.',
  },
)

export const DescribeCostCategoryDefinitionResponseSchema = t.Object({
  CostCategory: t.Optional(CostCategorySchema),
})

export const DescribeCostCategoryDefinitionRequestSchema = t.Object(
  {
    CostCategoryArn: t.Intersect([ArnSchema, t.Unknown()]),
    EffectiveOn: t.Optional(t.Intersect([ZonedDateTimeSchema, t.Unknown()])),
  },
  { title: 'DescribeCostCategoryDefinitionRequest' },
)

export const RootCauseSchema = t.Object(
  {
    Service: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    Region: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    LinkedAccount: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    UsageType: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    LinkedAccountName: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
  },
  {
    description:
      'The combination of Amazon Web Service, linked account, linked account name, Region, and usage type where a cost anomaly is observed. The linked account name will only be available when the account name can be identified.',
  },
)

export const RootCausesSchema = t.Array(RootCauseSchema)

export const GenericDoubleSchema = t.Number({ format: 'double' })

export const AnomalyScoreSchema = t.Object(
  {
    MaxScore: t.Intersect([GenericDoubleSchema, t.Unknown()]),
    CurrentScore: t.Intersect([GenericDoubleSchema, t.Unknown()]),
  },
  { description: "Quantifies the anomaly. The higher score means that it's more anomalous. " },
)

export const ImpactSchema = t.Object(
  {
    MaxImpact: t.Intersect([GenericDoubleSchema, t.Unknown()]),
    TotalImpact: t.Optional(t.Intersect([GenericDoubleSchema, t.Unknown()])),
    TotalActualSpend: t.Optional(t.Intersect([NullableNonNegativeDoubleSchema, t.Unknown()])),
    TotalExpectedSpend: t.Optional(t.Intersect([NullableNonNegativeDoubleSchema, t.Unknown()])),
    TotalImpactPercentage: t.Optional(t.Intersect([NullableNonNegativeDoubleSchema, t.Unknown()])),
  },
  { description: 'The dollar value of the anomaly. ' },
)

export const AnomalyFeedbackTypeSchema = t.UnionEnum(['YES', 'NO', 'PLANNED_ACTIVITY'], {
  default: undefined,
})

export const AnomalySchema = t.Object(
  {
    AnomalyId: t.Intersect([GenericStringSchema, t.Unknown()]),
    AnomalyStartDate: t.Optional(t.Intersect([YearMonthDaySchema, t.Unknown()])),
    AnomalyEndDate: t.Optional(t.Intersect([YearMonthDaySchema, t.Unknown()])),
    DimensionValue: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    RootCauses: t.Optional(t.Intersect([RootCausesSchema, t.Unknown()])),
    AnomalyScore: t.Intersect([AnomalyScoreSchema, t.Unknown()]),
    Impact: t.Intersect([ImpactSchema, t.Unknown()]),
    MonitorArn: t.Intersect([GenericStringSchema, t.Unknown()]),
    Feedback: t.Optional(t.Intersect([AnomalyFeedbackTypeSchema, t.Unknown()])),
  },
  {
    description:
      'An unusual cost pattern. This consists of the detailed metadata and the current status of the anomaly object. ',
  },
)

export const AnomaliesSchema = t.Array(AnomalySchema)

export const NextPageTokenSchema = t.String({ pattern: '[\\S\\s]*', minLength: 0, maxLength: 8192 })

export const GetAnomaliesResponseSchema = t.Object({
  Anomalies: t.Intersect([AnomaliesSchema, t.Unknown()]),
  NextPageToken: t.Optional(t.Intersect([NextPageTokenSchema, t.Unknown()])),
})

export const AnomalyDateIntervalSchema = t.Object(
  {
    StartDate: t.Intersect([YearMonthDaySchema, t.Unknown()]),
    EndDate: t.Optional(t.Intersect([YearMonthDaySchema, t.Unknown()])),
  },
  { description: 'The time period for an anomaly. ' },
)

export const NumericOperatorSchema = t.UnionEnum(
  ['EQUAL', 'GREATER_THAN_OR_EQUAL', 'LESS_THAN_OR_EQUAL', 'GREATER_THAN', 'LESS_THAN', 'BETWEEN'],
  { default: undefined },
)

export const TotalImpactFilterSchema = t.Object(
  {
    NumericOperator: t.Intersect([NumericOperatorSchema, t.Unknown()]),
    StartValue: t.Intersect([GenericDoubleSchema, t.Unknown()]),
    EndValue: t.Optional(t.Intersect([GenericDoubleSchema, t.Unknown()])),
  },
  { description: 'Filters cost anomalies based on the total impact. ' },
)

export const PageSizeSchema = t.Integer({ maximum: 9007199254740991 })

export const GetAnomaliesRequestSchema = t.Object(
  {
    MonitorArn: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    DateInterval: t.Intersect([AnomalyDateIntervalSchema, t.Unknown()]),
    Feedback: t.Optional(t.Intersect([AnomalyFeedbackTypeSchema, t.Unknown()])),
    TotalImpact: t.Optional(t.Intersect([TotalImpactFilterSchema, t.Unknown()])),
    NextPageToken: t.Optional(t.Intersect([NextPageTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([PageSizeSchema, t.Unknown()])),
  },
  { title: 'GetAnomaliesRequest' },
)

export const InvalidNextTokenExceptionSchema = t.Unknown()

export const AnomalyMonitorsSchema = t.Array(AnomalyMonitorSchema)

export const GetAnomalyMonitorsResponseSchema = t.Object({
  AnomalyMonitors: t.Intersect([AnomalyMonitorsSchema, t.Unknown()]),
  NextPageToken: t.Optional(t.Intersect([NextPageTokenSchema, t.Unknown()])),
})

export const GetAnomalyMonitorsRequestSchema = t.Object(
  {
    MonitorArnList: t.Optional(t.Intersect([ValuesSchema, t.Unknown()])),
    NextPageToken: t.Optional(t.Intersect([NextPageTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([PageSizeSchema, t.Unknown()])),
  },
  { title: 'GetAnomalyMonitorsRequest' },
)

export const AnomalySubscriptionsSchema = t.Array(AnomalySubscriptionSchema)

export const GetAnomalySubscriptionsResponseSchema = t.Object({
  AnomalySubscriptions: t.Intersect([AnomalySubscriptionsSchema, t.Unknown()]),
  NextPageToken: t.Optional(t.Intersect([NextPageTokenSchema, t.Unknown()])),
})

export const GetAnomalySubscriptionsRequestSchema = t.Object(
  {
    SubscriptionArnList: t.Optional(t.Intersect([ValuesSchema, t.Unknown()])),
    MonitorArn: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    NextPageToken: t.Optional(t.Intersect([NextPageTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([PageSizeSchema, t.Unknown()])),
  },
  { title: 'GetAnomalySubscriptionsRequest' },
)

export const GroupDefinitionTypeSchema = t.UnionEnum(['DIMENSION', 'TAG', 'COST_CATEGORY'], {
  default: undefined,
})

export const GroupDefinitionKeySchema = t.String({
  pattern: '[\\S\\s]*',
  minLength: 0,
  maxLength: 1024,
})

export const GroupDefinitionSchema = t.Object(
  {
    Type: t.Optional(t.Intersect([GroupDefinitionTypeSchema, t.Unknown()])),
    Key: t.Optional(t.Intersect([GroupDefinitionKeySchema, t.Unknown()])),
  },
  {
    description:
      'Represents a group when you specify a group by criteria or in the response to a query with a specific grouping.',
  },
)

export const GroupDefinitionsSchema = t.Array(GroupDefinitionSchema)

export const DateIntervalSchema = t.Object(
  {
    Start: t.Intersect([YearMonthDaySchema, t.Unknown()]),
    End: t.Intersect([YearMonthDaySchema, t.Unknown()]),
  },
  { description: 'The time period of the request. ' },
)

export const MetricAmountSchema = t.String()

export const MetricUnitSchema = t.String()

export const MetricValueSchema = t.Object(
  {
    Amount: t.Optional(t.Intersect([MetricAmountSchema, t.Unknown()])),
    Unit: t.Optional(t.Intersect([MetricUnitSchema, t.Unknown()])),
  },
  { description: 'The aggregated value for a metric.' },
)

export const MetricsSchema = t.Record(t.String(), MetricValueSchema)

export const KeySchema = t.String()

export const KeysSchema = t.Array(KeySchema)

export const GroupSchema = t.Object(
  {
    Keys: t.Optional(t.Intersect([KeysSchema, t.Unknown()])),
    Metrics: t.Optional(t.Intersect([MetricsSchema, t.Unknown()])),
  },
  { description: 'One level of grouped data in the results.' },
)

export const GroupsSchema = t.Array(GroupSchema)

export const EstimatedSchema = t.Boolean()

export const ResultByTimeSchema = t.Object(
  {
    TimePeriod: t.Optional(t.Intersect([DateIntervalSchema, t.Unknown()])),
    Total: t.Optional(t.Intersect([MetricsSchema, t.Unknown()])),
    Groups: t.Optional(t.Intersect([GroupsSchema, t.Unknown()])),
    Estimated: t.Optional(t.Intersect([EstimatedSchema, t.Unknown()])),
  },
  { description: "The result that's associated with a time period." },
)

export const ResultsByTimeSchema = t.Array(ResultByTimeSchema)

export const AttributeValueSchema = t.String()

export const AttributesSchema = t.Record(t.String(), AttributeValueSchema)

export const DimensionValuesWithAttributesSchema = t.Object(
  {
    Value: t.Optional(t.Intersect([ValueSchema, t.Unknown()])),
    Attributes: t.Optional(t.Intersect([AttributesSchema, t.Unknown()])),
  },
  {
    description:
      'The metadata of a specific type that you can use to filter and group your results. You can use <code>GetDimensionValues</code> to find specific values.',
  },
)

export const DimensionValuesWithAttributesListSchema = t.Array(DimensionValuesWithAttributesSchema)

export const GetCostAndUsageResponseSchema = t.Object({
  NextPageToken: t.Optional(t.Intersect([NextPageTokenSchema, t.Unknown()])),
  GroupDefinitions: t.Optional(t.Intersect([GroupDefinitionsSchema, t.Unknown()])),
  ResultsByTime: t.Optional(t.Intersect([ResultsByTimeSchema, t.Unknown()])),
  DimensionValueAttributes: t.Optional(
    t.Intersect([DimensionValuesWithAttributesListSchema, t.Unknown()]),
  ),
})

export const GranularitySchema = t.UnionEnum(['DAILY', 'MONTHLY', 'HOURLY'], { default: undefined })

export const MetricNameSchema = t.String({ pattern: '[\\S\\s]*', minLength: 0, maxLength: 1024 })

export const MetricNamesSchema = t.Array(MetricNameSchema)

export const GetCostAndUsageRequestSchema = t.Object(
  {
    TimePeriod: t.Intersect([DateIntervalSchema, t.Unknown()]),
    Granularity: t.Intersect([GranularitySchema, t.Unknown()]),
    Filter: t.Optional(t.Intersect([ExpressionSchema, t.Unknown()])),
    Metrics: t.Intersect([MetricNamesSchema, t.Unknown()]),
    GroupBy: t.Optional(t.Intersect([GroupDefinitionsSchema, t.Unknown()])),
    NextPageToken: t.Optional(t.Intersect([NextPageTokenSchema, t.Unknown()])),
  },
  { title: 'GetCostAndUsageRequest' },
)

export const BillExpirationExceptionSchema = t.Unknown()

export const DataUnavailableExceptionSchema = t.Unknown()

export const RequestChangedExceptionSchema = t.Unknown()

export const GetCostAndUsageWithResourcesResponseSchema = t.Object({
  NextPageToken: t.Optional(t.Intersect([NextPageTokenSchema, t.Unknown()])),
  GroupDefinitions: t.Optional(t.Intersect([GroupDefinitionsSchema, t.Unknown()])),
  ResultsByTime: t.Optional(t.Intersect([ResultsByTimeSchema, t.Unknown()])),
  DimensionValueAttributes: t.Optional(
    t.Intersect([DimensionValuesWithAttributesListSchema, t.Unknown()]),
  ),
})

export const GetCostAndUsageWithResourcesRequestSchema = t.Object(
  {
    TimePeriod: t.Intersect([DateIntervalSchema, t.Unknown()]),
    Granularity: t.Intersect([GranularitySchema, t.Unknown()]),
    Filter: t.Intersect([ExpressionSchema, t.Unknown()]),
    Metrics: t.Optional(t.Intersect([MetricNamesSchema, t.Unknown()])),
    GroupBy: t.Optional(t.Intersect([GroupDefinitionsSchema, t.Unknown()])),
    NextPageToken: t.Optional(t.Intersect([NextPageTokenSchema, t.Unknown()])),
  },
  { title: 'GetCostAndUsageWithResourcesRequest' },
)

export const CostCategoryNamesListSchema = t.Array(CostCategoryNameSchema)

export const CostCategoryValuesListSchema = t.Array(CostCategoryValueSchema)

export const GetCostCategoriesResponseSchema = t.Object({
  NextPageToken: t.Optional(t.Intersect([NextPageTokenSchema, t.Unknown()])),
  CostCategoryNames: t.Optional(t.Intersect([CostCategoryNamesListSchema, t.Unknown()])),
  CostCategoryValues: t.Optional(t.Intersect([CostCategoryValuesListSchema, t.Unknown()])),
  ReturnSize: t.Intersect([PageSizeSchema, t.Unknown()]),
  TotalSize: t.Intersect([PageSizeSchema, t.Unknown()]),
})

export const SearchStringSchema = t.String({ pattern: '[\\S\\s]*', minLength: 0, maxLength: 1024 })

export const SortDefinitionKeySchema = t.String({
  pattern: '[\\S\\s]*',
  minLength: 0,
  maxLength: 1024,
})

export const SortOrderSchema = t.UnionEnum(['ASCENDING', 'DESCENDING'], { default: undefined })

export const SortDefinitionSchema = t.Object(
  {
    Key: t.Intersect([SortDefinitionKeySchema, t.Unknown()]),
    SortOrder: t.Optional(t.Intersect([SortOrderSchema, t.Unknown()])),
  },
  { description: 'The details for how to sort the data.' },
)

export const SortDefinitionsSchema = t.Array(SortDefinitionSchema)

export const MaxResultsSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const GetCostCategoriesRequestSchema = t.Object(
  {
    SearchString: t.Optional(t.Intersect([SearchStringSchema, t.Unknown()])),
    TimePeriod: DateIntervalSchema,
    CostCategoryName: t.Optional(CostCategoryNameSchema),
    Filter: t.Optional(ExpressionSchema),
    SortBy: t.Optional(t.Intersect([SortDefinitionsSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextPageToken: t.Optional(t.Intersect([NextPageTokenSchema, t.Unknown()])),
  },
  { title: 'GetCostCategoriesRequest' },
)

export const ForecastResultSchema = t.Object(
  {
    TimePeriod: t.Optional(t.Intersect([DateIntervalSchema, t.Unknown()])),
    MeanValue: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    PredictionIntervalLowerBound: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    PredictionIntervalUpperBound: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
  },
  { description: "The forecast that's created for your query." },
)

export const ForecastResultsByTimeSchema = t.Array(ForecastResultSchema)

export const GetCostForecastResponseSchema = t.Object({
  Total: t.Optional(t.Intersect([MetricValueSchema, t.Unknown()])),
  ForecastResultsByTime: t.Optional(t.Intersect([ForecastResultsByTimeSchema, t.Unknown()])),
})

export const MetricSchema = t.UnionEnum(
  [
    'BLENDED_COST',
    'UNBLENDED_COST',
    'AMORTIZED_COST',
    'NET_UNBLENDED_COST',
    'NET_AMORTIZED_COST',
    'USAGE_QUANTITY',
    'NORMALIZED_USAGE_AMOUNT',
  ],
  { default: undefined },
)

export const PredictionIntervalLevelSchema = t.Integer({ minimum: 51, maximum: 99 })

export const GetCostForecastRequestSchema = t.Object(
  {
    TimePeriod: t.Intersect([DateIntervalSchema, t.Unknown()]),
    Metric: t.Intersect([MetricSchema, t.Unknown()]),
    Granularity: t.Intersect([GranularitySchema, t.Unknown()]),
    Filter: t.Optional(t.Intersect([ExpressionSchema, t.Unknown()])),
    PredictionIntervalLevel: t.Optional(t.Intersect([PredictionIntervalLevelSchema, t.Unknown()])),
  },
  { title: 'GetCostForecastRequest' },
)

export const GetDimensionValuesResponseSchema = t.Object({
  DimensionValues: t.Intersect([DimensionValuesWithAttributesListSchema, t.Unknown()]),
  ReturnSize: t.Intersect([PageSizeSchema, t.Unknown()]),
  TotalSize: t.Intersect([PageSizeSchema, t.Unknown()]),
  NextPageToken: t.Optional(t.Intersect([NextPageTokenSchema, t.Unknown()])),
})

export const ContextSchema = t.UnionEnum(['COST_AND_USAGE', 'RESERVATIONS', 'SAVINGS_PLANS'], {
  default: undefined,
})

export const GetDimensionValuesRequestSchema = t.Object(
  {
    SearchString: t.Optional(t.Intersect([SearchStringSchema, t.Unknown()])),
    TimePeriod: t.Intersect([DateIntervalSchema, t.Unknown()]),
    Dimension: t.Intersect([DimensionSchema, t.Unknown()]),
    Context: t.Optional(t.Intersect([ContextSchema, t.Unknown()])),
    Filter: t.Optional(ExpressionSchema),
    SortBy: t.Optional(t.Intersect([SortDefinitionsSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextPageToken: t.Optional(t.Intersect([NextPageTokenSchema, t.Unknown()])),
  },
  { title: 'GetDimensionValuesRequest' },
)

export const OnDemandHoursSchema = t.String()

export const ReservedHoursSchema = t.String()

export const TotalRunningHoursSchema = t.String()

export const CoverageHoursPercentageSchema = t.String()

export const CoverageHoursSchema = t.Object(
  {
    OnDemandHours: t.Optional(t.Intersect([OnDemandHoursSchema, t.Unknown()])),
    ReservedHours: t.Optional(t.Intersect([ReservedHoursSchema, t.Unknown()])),
    TotalRunningHours: t.Optional(t.Intersect([TotalRunningHoursSchema, t.Unknown()])),
    CoverageHoursPercentage: t.Optional(t.Intersect([CoverageHoursPercentageSchema, t.Unknown()])),
  },
  { description: 'How long a running instance either used a reservation or was On-Demand.' },
)

export const OnDemandNormalizedUnitsSchema = t.String()

export const ReservedNormalizedUnitsSchema = t.String()

export const TotalRunningNormalizedUnitsSchema = t.String()

export const CoverageNormalizedUnitsPercentageSchema = t.String()

export const CoverageNormalizedUnitsSchema = t.Object(
  {
    OnDemandNormalizedUnits: t.Optional(t.Intersect([OnDemandNormalizedUnitsSchema, t.Unknown()])),
    ReservedNormalizedUnits: t.Optional(t.Intersect([ReservedNormalizedUnitsSchema, t.Unknown()])),
    TotalRunningNormalizedUnits: t.Optional(
      t.Intersect([TotalRunningNormalizedUnitsSchema, t.Unknown()]),
    ),
    CoverageNormalizedUnitsPercentage: t.Optional(
      t.Intersect([CoverageNormalizedUnitsPercentageSchema, t.Unknown()]),
    ),
  },
  {
    description:
      '<p>The amount of instance usage, in normalized units. You can use normalized units to see your EC2 usage for multiple sizes of instances in a uniform way. For example, suppose that you run an xlarge instance and a 2xlarge instance. If you run both instances for the same amount of time, the 2xlarge instance uses twice as much of your reservation as the xlarge instance, even though both instances show only one instance-hour. When you use normalized units instead of instance-hours, the xlarge instance used 8 normalized units, and the 2xlarge instance used 16 normalized units.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ri-modifying.html">Modifying Reserved Instances</a> in the <i>Amazon Elastic Compute Cloud User Guide for Linux Instances</i>.</p>',
  },
)

export const OnDemandCostSchema = t.String()

export const CoverageCostSchema = t.Object(
  { OnDemandCost: t.Optional(t.Intersect([OnDemandCostSchema, t.Unknown()])) },
  { description: 'How much it costs to run an instance.' },
)

export const CoverageSchema = t.Object(
  {
    CoverageHours: t.Optional(t.Intersect([CoverageHoursSchema, t.Unknown()])),
    CoverageNormalizedUnits: t.Optional(t.Intersect([CoverageNormalizedUnitsSchema, t.Unknown()])),
    CoverageCost: t.Optional(t.Intersect([CoverageCostSchema, t.Unknown()])),
  },
  { description: 'The amount of instance usage that a reservation covered.' },
)

export const ReservationCoverageGroupSchema = t.Object(
  {
    Attributes: t.Optional(t.Intersect([AttributesSchema, t.Unknown()])),
    Coverage: t.Optional(t.Intersect([CoverageSchema, t.Unknown()])),
  },
  { description: 'A group of reservations that share a set of attributes.' },
)

export const ReservationCoverageGroupsSchema = t.Array(ReservationCoverageGroupSchema)

export const CoverageByTimeSchema = t.Object(
  {
    TimePeriod: t.Optional(t.Intersect([DateIntervalSchema, t.Unknown()])),
    Groups: t.Optional(t.Intersect([ReservationCoverageGroupsSchema, t.Unknown()])),
    Total: t.Optional(t.Intersect([CoverageSchema, t.Unknown()])),
  },
  { description: 'Reservation coverage for a specified period, in hours.' },
)

export const CoveragesByTimeSchema = t.Array(CoverageByTimeSchema)

export const GetReservationCoverageResponseSchema = t.Object({
  CoveragesByTime: t.Intersect([CoveragesByTimeSchema, t.Unknown()]),
  Total: t.Optional(t.Intersect([CoverageSchema, t.Unknown()])),
  NextPageToken: t.Optional(t.Intersect([NextPageTokenSchema, t.Unknown()])),
})

export const GetReservationCoverageRequestSchema = t.Object(
  {
    TimePeriod: t.Intersect([DateIntervalSchema, t.Unknown()]),
    GroupBy: t.Optional(t.Intersect([GroupDefinitionsSchema, t.Unknown()])),
    Granularity: t.Optional(t.Intersect([GranularitySchema, t.Unknown()])),
    Filter: t.Optional(t.Intersect([ExpressionSchema, t.Unknown()])),
    Metrics: t.Optional(t.Intersect([MetricNamesSchema, t.Unknown()])),
    NextPageToken: t.Optional(t.Intersect([NextPageTokenSchema, t.Unknown()])),
    SortBy: t.Optional(t.Intersect([SortDefinitionSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  {
    title: 'GetReservationCoverageRequest',
    description:
      'You can use the following request parameters to query for how much of your instance usage a reservation covered.',
  },
)

export const ReservationPurchaseRecommendationMetadataSchema = t.Object(
  {
    RecommendationId: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    GenerationTimestamp: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
  },
  {
    description:
      'Information about this specific recommendation, such as the timestamp for when Amazon Web Services made a specific recommendation.',
  },
)

export const AccountScopeSchema = t.UnionEnum(['PAYER', 'LINKED'], { default: undefined })

export const LookbackPeriodInDaysSchema = t.UnionEnum(['SEVEN_DAYS', 'THIRTY_DAYS', 'SIXTY_DAYS'], {
  default: undefined,
})

export const TermInYearsSchema = t.UnionEnum(['ONE_YEAR', 'THREE_YEARS'], { default: undefined })

export const PaymentOptionSchema = t.UnionEnum(
  [
    'NO_UPFRONT',
    'PARTIAL_UPFRONT',
    'ALL_UPFRONT',
    'LIGHT_UTILIZATION',
    'MEDIUM_UTILIZATION',
    'HEAVY_UTILIZATION',
  ],
  { default: undefined },
)

export const OfferingClassSchema = t.UnionEnum(['STANDARD', 'CONVERTIBLE'], { default: undefined })

export const EC2SpecificationSchema = t.Object(
  { OfferingClass: t.Optional(t.Intersect([OfferingClassSchema, t.Unknown()])) },
  {
    description:
      'The Amazon EC2 hardware specifications that you want Amazon Web Services to provide recommendations for.',
  },
)

export const ServiceSpecificationSchema = t.Object(
  { EC2Specification: t.Optional(t.Intersect([EC2SpecificationSchema, t.Unknown()])) },
  { description: 'Hardware specifications for the service that you want recommendations for.' },
)

export const GenericBooleanSchema = t.Boolean()

export const EC2InstanceDetailsSchema = t.Object(
  {
    Family: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    InstanceType: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    Region: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    AvailabilityZone: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    Platform: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    Tenancy: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    CurrentGeneration: t.Optional(t.Intersect([GenericBooleanSchema, t.Unknown()])),
    SizeFlexEligible: t.Optional(t.Intersect([GenericBooleanSchema, t.Unknown()])),
  },
  {
    description:
      'Details about the Amazon EC2 instances that Amazon Web Services recommends that you purchase.',
  },
)

export const RDSInstanceDetailsSchema = t.Object(
  {
    Family: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    InstanceType: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    Region: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    DatabaseEngine: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    DatabaseEdition: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    DeploymentOption: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    LicenseModel: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    CurrentGeneration: t.Optional(t.Intersect([GenericBooleanSchema, t.Unknown()])),
    SizeFlexEligible: t.Optional(t.Intersect([GenericBooleanSchema, t.Unknown()])),
  },
  {
    description:
      'Details about the Amazon RDS instances that Amazon Web Services recommends that you purchase.',
  },
)

export const RedshiftInstanceDetailsSchema = t.Object(
  {
    Family: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    NodeType: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    Region: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    CurrentGeneration: t.Optional(t.Intersect([GenericBooleanSchema, t.Unknown()])),
    SizeFlexEligible: t.Optional(t.Intersect([GenericBooleanSchema, t.Unknown()])),
  },
  {
    description:
      'Details about the Amazon Redshift instances that Amazon Web Services recommends that you purchase.',
  },
)

export const ElastiCacheInstanceDetailsSchema = t.Object(
  {
    Family: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    NodeType: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    Region: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    ProductDescription: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    CurrentGeneration: t.Optional(t.Intersect([GenericBooleanSchema, t.Unknown()])),
    SizeFlexEligible: t.Optional(t.Intersect([GenericBooleanSchema, t.Unknown()])),
  },
  {
    description:
      'Details about the Amazon ElastiCache instances that Amazon Web Services recommends that you purchase.',
  },
)

export const ESInstanceDetailsSchema = t.Object(
  {
    InstanceClass: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    InstanceSize: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    Region: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    CurrentGeneration: t.Optional(t.Intersect([GenericBooleanSchema, t.Unknown()])),
    SizeFlexEligible: t.Optional(t.Intersect([GenericBooleanSchema, t.Unknown()])),
  },
  {
    description:
      'Details about the Amazon OpenSearch Service instances that Amazon Web Services recommends that you purchase.',
  },
)

export const InstanceDetailsSchema = t.Object(
  {
    EC2InstanceDetails: t.Optional(t.Intersect([EC2InstanceDetailsSchema, t.Unknown()])),
    RDSInstanceDetails: t.Optional(t.Intersect([RDSInstanceDetailsSchema, t.Unknown()])),
    RedshiftInstanceDetails: t.Optional(t.Intersect([RedshiftInstanceDetailsSchema, t.Unknown()])),
    ElastiCacheInstanceDetails: t.Optional(
      t.Intersect([ElastiCacheInstanceDetailsSchema, t.Unknown()]),
    ),
    ESInstanceDetails: t.Optional(t.Intersect([ESInstanceDetailsSchema, t.Unknown()])),
  },
  {
    description:
      'Details about the instances that Amazon Web Services recommends that you purchase.',
  },
)

export const ReservationPurchaseRecommendationDetailSchema = t.Object(
  {
    AccountId: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    InstanceDetails: t.Optional(t.Intersect([InstanceDetailsSchema, t.Unknown()])),
    RecommendedNumberOfInstancesToPurchase: t.Optional(
      t.Intersect([GenericStringSchema, t.Unknown()]),
    ),
    RecommendedNormalizedUnitsToPurchase: t.Optional(
      t.Intersect([GenericStringSchema, t.Unknown()]),
    ),
    MinimumNumberOfInstancesUsedPerHour: t.Optional(
      t.Intersect([GenericStringSchema, t.Unknown()]),
    ),
    MinimumNormalizedUnitsUsedPerHour: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    MaximumNumberOfInstancesUsedPerHour: t.Optional(
      t.Intersect([GenericStringSchema, t.Unknown()]),
    ),
    MaximumNormalizedUnitsUsedPerHour: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    AverageNumberOfInstancesUsedPerHour: t.Optional(
      t.Intersect([GenericStringSchema, t.Unknown()]),
    ),
    AverageNormalizedUnitsUsedPerHour: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    AverageUtilization: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    EstimatedBreakEvenInMonths: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    CurrencyCode: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    EstimatedMonthlySavingsAmount: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    EstimatedMonthlySavingsPercentage: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    EstimatedMonthlyOnDemandCost: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    EstimatedReservationCostForLookbackPeriod: t.Optional(
      t.Intersect([GenericStringSchema, t.Unknown()]),
    ),
    UpfrontCost: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    RecurringStandardMonthlyCost: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
  },
  { description: 'Details about your recommended reservation purchase.' },
)

export const ReservationPurchaseRecommendationDetailsSchema = t.Array(
  ReservationPurchaseRecommendationDetailSchema,
)

export const ReservationPurchaseRecommendationSummarySchema = t.Object(
  {
    TotalEstimatedMonthlySavingsAmount: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    TotalEstimatedMonthlySavingsPercentage: t.Optional(
      t.Intersect([GenericStringSchema, t.Unknown()]),
    ),
    CurrencyCode: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
  },
  {
    description:
      'A summary about this recommendation, such as the currency code, the amount that Amazon Web Services estimates that you could save, and the total amount of reservation to purchase.',
  },
)

export const ReservationPurchaseRecommendationSchema = t.Object(
  {
    AccountScope: t.Optional(t.Intersect([AccountScopeSchema, t.Unknown()])),
    LookbackPeriodInDays: t.Optional(t.Intersect([LookbackPeriodInDaysSchema, t.Unknown()])),
    TermInYears: t.Optional(t.Intersect([TermInYearsSchema, t.Unknown()])),
    PaymentOption: t.Optional(t.Intersect([PaymentOptionSchema, t.Unknown()])),
    ServiceSpecification: t.Optional(t.Intersect([ServiceSpecificationSchema, t.Unknown()])),
    RecommendationDetails: t.Optional(
      t.Intersect([ReservationPurchaseRecommendationDetailsSchema, t.Unknown()]),
    ),
    RecommendationSummary: t.Optional(
      t.Intersect([ReservationPurchaseRecommendationSummarySchema, t.Unknown()]),
    ),
  },
  { description: 'A specific reservation that Amazon Web Services recommends for purchase.' },
)

export const ReservationPurchaseRecommendationsSchema = t.Array(
  ReservationPurchaseRecommendationSchema,
)

export const GetReservationPurchaseRecommendationResponseSchema = t.Object({
  Metadata: t.Optional(t.Intersect([ReservationPurchaseRecommendationMetadataSchema, t.Unknown()])),
  Recommendations: t.Optional(t.Intersect([ReservationPurchaseRecommendationsSchema, t.Unknown()])),
  NextPageToken: t.Optional(t.Intersect([NextPageTokenSchema, t.Unknown()])),
})

export const GetReservationPurchaseRecommendationRequestSchema = t.Object(
  {
    AccountId: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    Service: t.Intersect([GenericStringSchema, t.Unknown()]),
    Filter: t.Optional(ExpressionSchema),
    AccountScope: t.Optional(t.Intersect([AccountScopeSchema, t.Unknown()])),
    LookbackPeriodInDays: t.Optional(t.Intersect([LookbackPeriodInDaysSchema, t.Unknown()])),
    TermInYears: t.Optional(t.Intersect([TermInYearsSchema, t.Unknown()])),
    PaymentOption: t.Optional(t.Intersect([PaymentOptionSchema, t.Unknown()])),
    ServiceSpecification: t.Optional(t.Intersect([ServiceSpecificationSchema, t.Unknown()])),
    PageSize: t.Optional(t.Intersect([NonNegativeIntegerSchema, t.Unknown()])),
    NextPageToken: t.Optional(t.Intersect([NextPageTokenSchema, t.Unknown()])),
  },
  { title: 'GetReservationPurchaseRecommendationRequest' },
)

export const ReservationGroupKeySchema = t.String()

export const ReservationGroupValueSchema = t.String()

export const UtilizationPercentageSchema = t.String()

export const UtilizationPercentageInUnitsSchema = t.String()

export const PurchasedHoursSchema = t.String()

export const PurchasedUnitsSchema = t.String()

export const TotalActualHoursSchema = t.String()

export const TotalActualUnitsSchema = t.String()

export const UnusedHoursSchema = t.String()

export const UnusedUnitsSchema = t.String()

export const OnDemandCostOfRIHoursUsedSchema = t.String()

export const NetRISavingsSchema = t.String()

export const TotalPotentialRISavingsSchema = t.String()

export const AmortizedUpfrontFeeSchema = t.String()

export const AmortizedRecurringFeeSchema = t.String()

export const TotalAmortizedFeeSchema = t.String()

export const RICostForUnusedHoursSchema = t.String()

export const RealizedSavingsSchema = t.String()

export const UnrealizedSavingsSchema = t.String()

export const ReservationAggregatesSchema = t.Object(
  {
    UtilizationPercentage: t.Optional(t.Intersect([UtilizationPercentageSchema, t.Unknown()])),
    UtilizationPercentageInUnits: t.Optional(
      t.Intersect([UtilizationPercentageInUnitsSchema, t.Unknown()]),
    ),
    PurchasedHours: t.Optional(t.Intersect([PurchasedHoursSchema, t.Unknown()])),
    PurchasedUnits: t.Optional(t.Intersect([PurchasedUnitsSchema, t.Unknown()])),
    TotalActualHours: t.Optional(t.Intersect([TotalActualHoursSchema, t.Unknown()])),
    TotalActualUnits: t.Optional(t.Intersect([TotalActualUnitsSchema, t.Unknown()])),
    UnusedHours: t.Optional(t.Intersect([UnusedHoursSchema, t.Unknown()])),
    UnusedUnits: t.Optional(t.Intersect([UnusedUnitsSchema, t.Unknown()])),
    OnDemandCostOfRIHoursUsed: t.Optional(
      t.Intersect([OnDemandCostOfRIHoursUsedSchema, t.Unknown()]),
    ),
    NetRISavings: t.Optional(t.Intersect([NetRISavingsSchema, t.Unknown()])),
    TotalPotentialRISavings: t.Optional(t.Intersect([TotalPotentialRISavingsSchema, t.Unknown()])),
    AmortizedUpfrontFee: t.Optional(t.Intersect([AmortizedUpfrontFeeSchema, t.Unknown()])),
    AmortizedRecurringFee: t.Optional(t.Intersect([AmortizedRecurringFeeSchema, t.Unknown()])),
    TotalAmortizedFee: t.Optional(t.Intersect([TotalAmortizedFeeSchema, t.Unknown()])),
    RICostForUnusedHours: t.Optional(t.Intersect([RICostForUnusedHoursSchema, t.Unknown()])),
    RealizedSavings: t.Optional(t.Intersect([RealizedSavingsSchema, t.Unknown()])),
    UnrealizedSavings: t.Optional(t.Intersect([UnrealizedSavingsSchema, t.Unknown()])),
  },
  { description: 'The aggregated numbers for your reservation usage.' },
)

export const ReservationUtilizationGroupSchema = t.Object(
  {
    Key: t.Optional(t.Intersect([ReservationGroupKeySchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([ReservationGroupValueSchema, t.Unknown()])),
    Attributes: t.Optional(t.Intersect([AttributesSchema, t.Unknown()])),
    Utilization: t.Optional(t.Intersect([ReservationAggregatesSchema, t.Unknown()])),
  },
  { description: 'A group of reservations that share a set of attributes.' },
)

export const ReservationUtilizationGroupsSchema = t.Array(ReservationUtilizationGroupSchema)

export const UtilizationByTimeSchema = t.Object(
  {
    TimePeriod: t.Optional(t.Intersect([DateIntervalSchema, t.Unknown()])),
    Groups: t.Optional(t.Intersect([ReservationUtilizationGroupsSchema, t.Unknown()])),
    Total: t.Optional(t.Intersect([ReservationAggregatesSchema, t.Unknown()])),
  },
  { description: 'The amount of utilization, in hours.' },
)

export const UtilizationsByTimeSchema = t.Array(UtilizationByTimeSchema)

export const GetReservationUtilizationResponseSchema = t.Object({
  UtilizationsByTime: t.Intersect([UtilizationsByTimeSchema, t.Unknown()]),
  Total: t.Optional(t.Intersect([ReservationAggregatesSchema, t.Unknown()])),
  NextPageToken: t.Optional(t.Intersect([NextPageTokenSchema, t.Unknown()])),
})

export const GetReservationUtilizationRequestSchema = t.Object(
  {
    TimePeriod: t.Intersect([DateIntervalSchema, t.Unknown()]),
    GroupBy: t.Optional(t.Intersect([GroupDefinitionsSchema, t.Unknown()])),
    Granularity: t.Optional(t.Intersect([GranularitySchema, t.Unknown()])),
    Filter: t.Optional(t.Intersect([ExpressionSchema, t.Unknown()])),
    SortBy: t.Optional(t.Intersect([SortDefinitionSchema, t.Unknown()])),
    NextPageToken: t.Optional(t.Intersect([NextPageTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'GetReservationUtilizationRequest' },
)

export const RightsizingRecommendationMetadataSchema = t.Object(
  {
    RecommendationId: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    GenerationTimestamp: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    LookbackPeriodInDays: t.Optional(t.Intersect([LookbackPeriodInDaysSchema, t.Unknown()])),
    AdditionalMetadata: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
  },
  { description: 'Metadata for this recommendation set.' },
)

export const RightsizingRecommendationSummarySchema = t.Object(
  {
    TotalRecommendationCount: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    EstimatedTotalMonthlySavingsAmount: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    SavingsCurrencyCode: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    SavingsPercentage: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
  },
  { description: 'The summary of rightsizing recommendations ' },
)

export const TagValuesListSchema = t.Array(TagValuesSchema)

export const EC2ResourceDetailsSchema = t.Object(
  {
    HourlyOnDemandRate: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    InstanceType: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    Platform: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    Region: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    Sku: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    Memory: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    NetworkPerformance: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    Storage: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    Vcpu: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
  },
  { description: 'Details on the Amazon EC2 Resource.' },
)

export const ResourceDetailsSchema = t.Object(
  { EC2ResourceDetails: t.Optional(t.Intersect([EC2ResourceDetailsSchema, t.Unknown()])) },
  { description: 'Details for the resource.' },
)

export const EBSResourceUtilizationSchema = t.Object(
  {
    EbsReadOpsPerSecond: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    EbsWriteOpsPerSecond: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    EbsReadBytesPerSecond: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    EbsWriteBytesPerSecond: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
  },
  {
    description:
      'The EBS field that contains a list of EBS metrics that are associated with the current instance. ',
  },
)

export const DiskResourceUtilizationSchema = t.Object(
  {
    DiskReadOpsPerSecond: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    DiskWriteOpsPerSecond: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    DiskReadBytesPerSecond: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    DiskWriteBytesPerSecond: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
  },
  {
    description:
      'The field that contains a list of disk (local storage) metrics that are associated with the current instance. ',
  },
)

export const NetworkResourceUtilizationSchema = t.Object(
  {
    NetworkInBytesPerSecond: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    NetworkOutBytesPerSecond: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    NetworkPacketsInPerSecond: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    NetworkPacketsOutPerSecond: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
  },
  {
    description:
      'The network field that contains a list of network metrics that are associated with the current instance. ',
  },
)

export const EC2ResourceUtilizationSchema = t.Object(
  {
    MaxCpuUtilizationPercentage: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    MaxMemoryUtilizationPercentage: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    MaxStorageUtilizationPercentage: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    EBSResourceUtilization: t.Optional(t.Intersect([EBSResourceUtilizationSchema, t.Unknown()])),
    DiskResourceUtilization: t.Optional(t.Intersect([DiskResourceUtilizationSchema, t.Unknown()])),
    NetworkResourceUtilization: t.Optional(
      t.Intersect([NetworkResourceUtilizationSchema, t.Unknown()]),
    ),
  },
  { description: 'Utilization metrics for the instance. ' },
)

export const ResourceUtilizationSchema = t.Object(
  { EC2ResourceUtilization: t.Optional(t.Intersect([EC2ResourceUtilizationSchema, t.Unknown()])) },
  { description: 'Resource utilization of current resource. ' },
)

export const CurrentInstanceSchema = t.Object(
  {
    ResourceId: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    InstanceName: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagValuesListSchema, t.Unknown()])),
    ResourceDetails: t.Optional(t.Intersect([ResourceDetailsSchema, t.Unknown()])),
    ResourceUtilization: t.Optional(t.Intersect([ResourceUtilizationSchema, t.Unknown()])),
    ReservationCoveredHoursInLookbackPeriod: t.Optional(
      t.Intersect([GenericStringSchema, t.Unknown()]),
    ),
    SavingsPlansCoveredHoursInLookbackPeriod: t.Optional(
      t.Intersect([GenericStringSchema, t.Unknown()]),
    ),
    OnDemandHoursInLookbackPeriod: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    TotalRunningHoursInLookbackPeriod: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    MonthlyCost: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    CurrencyCode: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
  },
  { description: 'Context about the current instance.' },
)

export const RightsizingTypeSchema = t.UnionEnum(['TERMINATE', 'MODIFY'], { default: undefined })

export const PlatformDifferenceSchema = t.UnionEnum(
  [
    'HYPERVISOR',
    'NETWORK_INTERFACE',
    'STORAGE_INTERFACE',
    'INSTANCE_STORE_AVAILABILITY',
    'VIRTUALIZATION_TYPE',
  ],
  { default: undefined },
)

export const PlatformDifferencesSchema = t.Array(PlatformDifferenceSchema)

export const TargetInstanceSchema = t.Object(
  {
    EstimatedMonthlyCost: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    EstimatedMonthlySavings: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    CurrencyCode: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    DefaultTargetInstance: t.Optional(t.Intersect([GenericBooleanSchema, t.Unknown()])),
    ResourceDetails: t.Optional(t.Intersect([ResourceDetailsSchema, t.Unknown()])),
    ExpectedResourceUtilization: t.Optional(t.Intersect([ResourceUtilizationSchema, t.Unknown()])),
    PlatformDifferences: t.Optional(t.Intersect([PlatformDifferencesSchema, t.Unknown()])),
  },
  { description: 'Details on recommended instance.' },
)

export const TargetInstancesListSchema = t.Array(TargetInstanceSchema)

export const ModifyRecommendationDetailSchema = t.Object(
  { TargetInstances: t.Optional(t.Intersect([TargetInstancesListSchema, t.Unknown()])) },
  { description: 'Details for the modification recommendation.' },
)

export const TerminateRecommendationDetailSchema = t.Object(
  {
    EstimatedMonthlySavings: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    CurrencyCode: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
  },
  { description: 'Details on termination recommendation. ' },
)

export const FindingReasonCodeSchema = t.UnionEnum(
  [
    'CPU_OVER_PROVISIONED',
    'CPU_UNDER_PROVISIONED',
    'MEMORY_OVER_PROVISIONED',
    'MEMORY_UNDER_PROVISIONED',
    'EBS_THROUGHPUT_OVER_PROVISIONED',
    'EBS_THROUGHPUT_UNDER_PROVISIONED',
    'EBS_IOPS_OVER_PROVISIONED',
    'EBS_IOPS_UNDER_PROVISIONED',
    'NETWORK_BANDWIDTH_OVER_PROVISIONED',
    'NETWORK_BANDWIDTH_UNDER_PROVISIONED',
    'NETWORK_PPS_OVER_PROVISIONED',
    'NETWORK_PPS_UNDER_PROVISIONED',
    'DISK_IOPS_OVER_PROVISIONED',
    'DISK_IOPS_UNDER_PROVISIONED',
    'DISK_THROUGHPUT_OVER_PROVISIONED',
    'DISK_THROUGHPUT_UNDER_PROVISIONED',
  ],
  { default: undefined },
)

export const FindingReasonCodesSchema = t.Array(FindingReasonCodeSchema)

export const RightsizingRecommendationSchema = t.Object(
  {
    AccountId: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    CurrentInstance: t.Optional(t.Intersect([CurrentInstanceSchema, t.Unknown()])),
    RightsizingType: t.Optional(t.Intersect([RightsizingTypeSchema, t.Unknown()])),
    ModifyRecommendationDetail: t.Optional(
      t.Intersect([ModifyRecommendationDetailSchema, t.Unknown()]),
    ),
    TerminateRecommendationDetail: t.Optional(
      t.Intersect([TerminateRecommendationDetailSchema, t.Unknown()]),
    ),
    FindingReasonCodes: t.Optional(t.Intersect([FindingReasonCodesSchema, t.Unknown()])),
  },
  { description: 'Recommendations to rightsize resources.' },
)

export const RightsizingRecommendationListSchema = t.Array(RightsizingRecommendationSchema)

export const RecommendationTargetSchema = t.UnionEnum(
  ['SAME_INSTANCE_FAMILY', 'CROSS_INSTANCE_FAMILY'],
  { default: undefined },
)

export const RightsizingRecommendationConfigurationSchema = t.Object(
  {
    RecommendationTarget: t.Intersect([RecommendationTargetSchema, t.Unknown()]),
    BenefitsConsidered: t.Intersect([GenericBooleanSchema, t.Unknown()]),
  },
  {
    description:
      'You can use <code>RightsizingRecommendationConfiguration</code> to customize recommendations across two attributes. You can choose to view recommendations for instances within the same instance families or across different instance families. You can also choose to view your estimated savings that are associated with recommendations with consideration of existing Savings Plans or Reserved Instance (RI) benefits, or neither. ',
  },
)

export const GetRightsizingRecommendationResponseSchema = t.Object({
  Metadata: t.Optional(t.Intersect([RightsizingRecommendationMetadataSchema, t.Unknown()])),
  Summary: t.Optional(t.Intersect([RightsizingRecommendationSummarySchema, t.Unknown()])),
  RightsizingRecommendations: t.Optional(
    t.Intersect([RightsizingRecommendationListSchema, t.Unknown()]),
  ),
  NextPageToken: t.Optional(t.Intersect([NextPageTokenSchema, t.Unknown()])),
  Configuration: t.Optional(
    t.Intersect([RightsizingRecommendationConfigurationSchema, t.Unknown()]),
  ),
})

export const GetRightsizingRecommendationRequestSchema = t.Object(
  {
    Filter: t.Optional(ExpressionSchema),
    Configuration: t.Optional(
      t.Intersect([RightsizingRecommendationConfigurationSchema, t.Unknown()]),
    ),
    Service: t.Intersect([GenericStringSchema, t.Unknown()]),
    PageSize: t.Optional(t.Intersect([NonNegativeIntegerSchema, t.Unknown()])),
    NextPageToken: t.Optional(t.Intersect([NextPageTokenSchema, t.Unknown()])),
  },
  { title: 'GetRightsizingRecommendationRequest' },
)

export const SavingsPlansCoverageDataSchema = t.Object(
  {
    SpendCoveredBySavingsPlans: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    OnDemandCost: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    TotalCost: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    CoveragePercentage: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
  },
  {
    description:
      'Specific coverage percentage, On-Demand costs, and spend covered by Savings Plans, and total Savings Plans costs for an account.',
  },
)

export const SavingsPlansCoverageSchema = t.Object(
  {
    Attributes: t.Optional(t.Intersect([AttributesSchema, t.Unknown()])),
    Coverage: t.Optional(t.Intersect([SavingsPlansCoverageDataSchema, t.Unknown()])),
    TimePeriod: t.Optional(DateIntervalSchema),
  },
  {
    description:
      "The amount of Savings Plans eligible usage that's covered by Savings Plans. All calculations consider the On-Demand equivalent of your Savings Plans usage.",
  },
)

export const SavingsPlansCoveragesSchema = t.Array(SavingsPlansCoverageSchema)

export const GetSavingsPlansCoverageResponseSchema = t.Object({
  SavingsPlansCoverages: t.Intersect([SavingsPlansCoveragesSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([NextPageTokenSchema, t.Unknown()])),
})

export const GetSavingsPlansCoverageRequestSchema = t.Object(
  {
    TimePeriod: t.Intersect([DateIntervalSchema, t.Unknown()]),
    GroupBy: t.Optional(t.Intersect([GroupDefinitionsSchema, t.Unknown()])),
    Granularity: t.Optional(t.Intersect([GranularitySchema, t.Unknown()])),
    Filter: t.Optional(t.Intersect([ExpressionSchema, t.Unknown()])),
    Metrics: t.Optional(t.Intersect([MetricNamesSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextPageTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    SortBy: t.Optional(t.Intersect([SortDefinitionSchema, t.Unknown()])),
  },
  { title: 'GetSavingsPlansCoverageRequest' },
)

export const SavingsPlansPurchaseRecommendationMetadataSchema = t.Object(
  {
    RecommendationId: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    GenerationTimestamp: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    AdditionalMetadata: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
  },
  { description: 'Metadata about your Savings Plans Purchase Recommendations.' },
)

export const SupportedSavingsPlansTypeSchema = t.UnionEnum(
  ['COMPUTE_SP', 'EC2_INSTANCE_SP', 'SAGEMAKER_SP'],
  { default: undefined },
)

export const SavingsPlansDetailsSchema = t.Object(
  {
    Region: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    InstanceFamily: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    OfferingId: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
  },
  { description: 'The attribute details on a specific Savings Plan.' },
)

export const SavingsPlansPurchaseRecommendationDetailSchema = t.Object(
  {
    SavingsPlansDetails: t.Optional(t.Intersect([SavingsPlansDetailsSchema, t.Unknown()])),
    AccountId: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    UpfrontCost: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    EstimatedROI: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    CurrencyCode: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    EstimatedSPCost: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    EstimatedOnDemandCost: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    EstimatedOnDemandCostWithCurrentCommitment: t.Optional(
      t.Intersect([GenericStringSchema, t.Unknown()]),
    ),
    EstimatedSavingsAmount: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    EstimatedSavingsPercentage: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    HourlyCommitmentToPurchase: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    EstimatedAverageUtilization: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    EstimatedMonthlySavingsAmount: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    CurrentMinimumHourlyOnDemandSpend: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    CurrentMaximumHourlyOnDemandSpend: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    CurrentAverageHourlyOnDemandSpend: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
  },
  { description: 'Details for your recommended Savings Plans.' },
)

export const SavingsPlansPurchaseRecommendationDetailListSchema = t.Array(
  SavingsPlansPurchaseRecommendationDetailSchema,
)

export const SavingsPlansPurchaseRecommendationSummarySchema = t.Object(
  {
    EstimatedROI: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    CurrencyCode: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    EstimatedTotalCost: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    CurrentOnDemandSpend: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    EstimatedSavingsAmount: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    TotalRecommendationCount: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    DailyCommitmentToPurchase: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    HourlyCommitmentToPurchase: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    EstimatedSavingsPercentage: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    EstimatedMonthlySavingsAmount: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    EstimatedOnDemandCostWithCurrentCommitment: t.Optional(
      t.Intersect([GenericStringSchema, t.Unknown()]),
    ),
  },
  { description: 'Summary metrics for your Savings Plans Purchase Recommendations.' },
)

export const SavingsPlansPurchaseRecommendationSchema = t.Object(
  {
    AccountScope: t.Optional(t.Intersect([AccountScopeSchema, t.Unknown()])),
    SavingsPlansType: t.Optional(t.Intersect([SupportedSavingsPlansTypeSchema, t.Unknown()])),
    TermInYears: t.Optional(t.Intersect([TermInYearsSchema, t.Unknown()])),
    PaymentOption: t.Optional(t.Intersect([PaymentOptionSchema, t.Unknown()])),
    LookbackPeriodInDays: t.Optional(t.Intersect([LookbackPeriodInDaysSchema, t.Unknown()])),
    SavingsPlansPurchaseRecommendationDetails: t.Optional(
      t.Intersect([SavingsPlansPurchaseRecommendationDetailListSchema, t.Unknown()]),
    ),
    SavingsPlansPurchaseRecommendationSummary: t.Optional(
      t.Intersect([SavingsPlansPurchaseRecommendationSummarySchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Contains your request parameters, Savings Plan Recommendations Summary, and Details.',
  },
)

export const GetSavingsPlansPurchaseRecommendationResponseSchema = t.Object({
  Metadata: t.Optional(
    t.Intersect([SavingsPlansPurchaseRecommendationMetadataSchema, t.Unknown()]),
  ),
  SavingsPlansPurchaseRecommendation: t.Optional(
    t.Intersect([SavingsPlansPurchaseRecommendationSchema, t.Unknown()]),
  ),
  NextPageToken: t.Optional(t.Intersect([NextPageTokenSchema, t.Unknown()])),
})

export const GetSavingsPlansPurchaseRecommendationRequestSchema = t.Object(
  {
    SavingsPlansType: t.Intersect([SupportedSavingsPlansTypeSchema, t.Unknown()]),
    TermInYears: t.Intersect([TermInYearsSchema, t.Unknown()]),
    PaymentOption: t.Intersect([PaymentOptionSchema, t.Unknown()]),
    AccountScope: t.Optional(t.Intersect([AccountScopeSchema, t.Unknown()])),
    NextPageToken: t.Optional(t.Intersect([NextPageTokenSchema, t.Unknown()])),
    PageSize: t.Optional(t.Intersect([NonNegativeIntegerSchema, t.Unknown()])),
    LookbackPeriodInDays: t.Intersect([LookbackPeriodInDaysSchema, t.Unknown()]),
    Filter: t.Optional(t.Intersect([ExpressionSchema, t.Unknown()])),
  },
  { title: 'GetSavingsPlansPurchaseRecommendationRequest' },
)

export const SavingsPlansUtilizationSchema = t.Object(
  {
    TotalCommitment: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    UsedCommitment: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    UnusedCommitment: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    UtilizationPercentage: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
  },
  { description: "The measurement of how well you're using your existing Savings Plans." },
)

export const SavingsPlansSavingsSchema = t.Object(
  {
    NetSavings: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    OnDemandCostEquivalent: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
  },
  {
    description:
      "The amount of savings that you're accumulating, against the public On-Demand rate of the usage accrued in an account.",
  },
)

export const SavingsPlansAmortizedCommitmentSchema = t.Object(
  {
    AmortizedRecurringCommitment: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    AmortizedUpfrontCommitment: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    TotalAmortizedCommitment: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
  },
  {
    description:
      'The amortized amount of Savings Plans purchased in a specific account during a specific time interval.',
  },
)

export const SavingsPlansUtilizationByTimeSchema = t.Object(
  {
    TimePeriod: DateIntervalSchema,
    Utilization: t.Intersect([SavingsPlansUtilizationSchema, t.Unknown()]),
    Savings: t.Optional(t.Intersect([SavingsPlansSavingsSchema, t.Unknown()])),
    AmortizedCommitment: t.Optional(
      t.Intersect([SavingsPlansAmortizedCommitmentSchema, t.Unknown()]),
    ),
  },
  { description: 'The amount of Savings Plans utilization (in hours).' },
)

export const SavingsPlansUtilizationsByTimeSchema = t.Array(SavingsPlansUtilizationByTimeSchema)

export const SavingsPlansUtilizationAggregatesSchema = t.Object(
  {
    Utilization: t.Intersect([SavingsPlansUtilizationSchema, t.Unknown()]),
    Savings: t.Optional(t.Intersect([SavingsPlansSavingsSchema, t.Unknown()])),
    AmortizedCommitment: t.Optional(
      t.Intersect([SavingsPlansAmortizedCommitmentSchema, t.Unknown()]),
    ),
  },
  { description: 'The aggregated utilization metrics for your Savings Plans usage.' },
)

export const GetSavingsPlansUtilizationResponseSchema = t.Object({
  SavingsPlansUtilizationsByTime: t.Optional(
    t.Intersect([SavingsPlansUtilizationsByTimeSchema, t.Unknown()]),
  ),
  Total: t.Intersect([SavingsPlansUtilizationAggregatesSchema, t.Unknown()]),
})

export const GetSavingsPlansUtilizationRequestSchema = t.Object(
  {
    TimePeriod: t.Intersect([DateIntervalSchema, t.Unknown()]),
    Granularity: t.Optional(t.Intersect([GranularitySchema, t.Unknown()])),
    Filter: t.Optional(t.Intersect([ExpressionSchema, t.Unknown()])),
    SortBy: t.Optional(t.Intersect([SortDefinitionSchema, t.Unknown()])),
  },
  { title: 'GetSavingsPlansUtilizationRequest' },
)

export const SavingsPlanArnSchema = t.String()

export const SavingsPlansUtilizationDetailSchema = t.Object(
  {
    SavingsPlanArn: t.Optional(t.Intersect([SavingsPlanArnSchema, t.Unknown()])),
    Attributes: t.Optional(t.Intersect([AttributesSchema, t.Unknown()])),
    Utilization: t.Optional(t.Intersect([SavingsPlansUtilizationSchema, t.Unknown()])),
    Savings: t.Optional(t.Intersect([SavingsPlansSavingsSchema, t.Unknown()])),
    AmortizedCommitment: t.Optional(
      t.Intersect([SavingsPlansAmortizedCommitmentSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'A single daily or monthly Savings Plans utilization rate and details for your account. A management account in an organization have access to member accounts. You can use <code>GetDimensionValues</code> to determine the possible dimension values. ',
  },
)

export const SavingsPlansUtilizationDetailsSchema = t.Array(SavingsPlansUtilizationDetailSchema)

export const GetSavingsPlansUtilizationDetailsResponseSchema = t.Object({
  SavingsPlansUtilizationDetails: t.Intersect([SavingsPlansUtilizationDetailsSchema, t.Unknown()]),
  Total: t.Optional(t.Intersect([SavingsPlansUtilizationAggregatesSchema, t.Unknown()])),
  TimePeriod: DateIntervalSchema,
  NextToken: t.Optional(t.Intersect([NextPageTokenSchema, t.Unknown()])),
})

export const SavingsPlansDataTypeSchema = t.UnionEnum(
  ['ATTRIBUTES', 'UTILIZATION', 'AMORTIZED_COMMITMENT', 'SAVINGS'],
  { default: undefined },
)

export const SavingsPlansDataTypesSchema = t.Array(SavingsPlansDataTypeSchema)

export const GetSavingsPlansUtilizationDetailsRequestSchema = t.Object(
  {
    TimePeriod: t.Intersect([DateIntervalSchema, t.Unknown()]),
    Filter: t.Optional(t.Intersect([ExpressionSchema, t.Unknown()])),
    DataType: t.Optional(t.Intersect([SavingsPlansDataTypesSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextPageTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    SortBy: t.Optional(t.Intersect([SortDefinitionSchema, t.Unknown()])),
  },
  { title: 'GetSavingsPlansUtilizationDetailsRequest' },
)

export const EntitySchema = t.String()

export const TagListSchema = t.Array(EntitySchema)

export const GetTagsResponseSchema = t.Object({
  NextPageToken: t.Optional(t.Intersect([NextPageTokenSchema, t.Unknown()])),
  Tags: t.Intersect([TagListSchema, t.Unknown()]),
  ReturnSize: t.Intersect([PageSizeSchema, t.Unknown()]),
  TotalSize: t.Intersect([PageSizeSchema, t.Unknown()]),
})

export const GetTagsRequestSchema = t.Object(
  {
    SearchString: t.Optional(t.Intersect([SearchStringSchema, t.Unknown()])),
    TimePeriod: t.Intersect([DateIntervalSchema, t.Unknown()]),
    TagKey: t.Optional(t.Intersect([TagKeySchema, t.Unknown()])),
    Filter: t.Optional(ExpressionSchema),
    SortBy: t.Optional(t.Intersect([SortDefinitionsSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextPageToken: t.Optional(t.Intersect([NextPageTokenSchema, t.Unknown()])),
  },
  { title: 'GetTagsRequest' },
)

export const GetUsageForecastResponseSchema = t.Object({
  Total: t.Optional(t.Intersect([MetricValueSchema, t.Unknown()])),
  ForecastResultsByTime: t.Optional(t.Intersect([ForecastResultsByTimeSchema, t.Unknown()])),
})

export const GetUsageForecastRequestSchema = t.Object(
  {
    TimePeriod: t.Intersect([DateIntervalSchema, t.Unknown()]),
    Metric: t.Intersect([MetricSchema, t.Unknown()]),
    Granularity: t.Intersect([GranularitySchema, t.Unknown()]),
    Filter: t.Optional(t.Intersect([ExpressionSchema, t.Unknown()])),
    PredictionIntervalLevel: t.Optional(t.Intersect([PredictionIntervalLevelSchema, t.Unknown()])),
  },
  { title: 'GetUsageForecastRequest' },
)

export const UnresolvableUsageUnitExceptionSchema = t.Unknown()

export const CostAllocationTagTypeSchema = t.UnionEnum(['AWSGenerated', 'UserDefined'], {
  default: undefined,
})

export const CostAllocationTagStatusSchema = t.UnionEnum(['Active', 'Inactive'], {
  default: undefined,
})

export const CostAllocationTagSchema = t.Object(
  {
    TagKey: t.Intersect([TagKeySchema, t.Unknown()]),
    Type: t.Intersect([CostAllocationTagTypeSchema, t.Unknown()]),
    Status: t.Intersect([CostAllocationTagStatusSchema, t.Unknown()]),
  },
  {
    description:
      'The cost allocation tag structure. This includes detailed metadata for the <code>CostAllocationTag</code> object. ',
  },
)

export const CostAllocationTagListSchema = t.Array(CostAllocationTagSchema, {
  minItems: 0,
  maxItems: 100,
})

export const ListCostAllocationTagsResponseSchema = t.Object({
  CostAllocationTags: t.Optional(t.Intersect([CostAllocationTagListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextPageTokenSchema, t.Unknown()])),
})

export const CostAllocationTagKeyListSchema = t.Array(TagKeySchema, { minItems: 1, maxItems: 100 })

export const CostAllocationTagsMaxResultsSchema = t.Integer({ minimum: 1, maximum: 1000 })

export const ListCostAllocationTagsRequestSchema = t.Object(
  {
    Status: t.Optional(t.Intersect([CostAllocationTagStatusSchema, t.Unknown()])),
    TagKeys: t.Optional(t.Intersect([CostAllocationTagKeyListSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([CostAllocationTagTypeSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextPageTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([CostAllocationTagsMaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListCostAllocationTagsRequest' },
)

export const CostCategoryReferenceSchema = t.Object(
  {
    CostCategoryArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    Name: t.Optional(CostCategoryNameSchema),
    EffectiveStart: t.Optional(t.Intersect([ZonedDateTimeSchema, t.Unknown()])),
    EffectiveEnd: t.Optional(t.Intersect([ZonedDateTimeSchema, t.Unknown()])),
    NumberOfRules: t.Optional(t.Intersect([NonNegativeIntegerSchema, t.Unknown()])),
    ProcessingStatus: t.Optional(
      t.Intersect([CostCategoryProcessingStatusListSchema, t.Unknown()]),
    ),
    Values: t.Optional(t.Intersect([CostCategoryValuesListSchema, t.Unknown()])),
    DefaultValue: t.Optional(CostCategoryValueSchema),
  },
  {
    description:
      '<p>A reference to a Cost Category containing only enough information to identify the Cost Category.</p> <p>You can use this information to retrieve the full Cost Category information using <code>DescribeCostCategory</code>.</p>',
  },
)

export const CostCategoryReferencesListSchema = t.Array(CostCategoryReferenceSchema)

export const ListCostCategoryDefinitionsResponseSchema = t.Object({
  CostCategoryReferences: t.Optional(t.Intersect([CostCategoryReferencesListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextPageTokenSchema, t.Unknown()])),
})

export const CostCategoryMaxResultsSchema = t.Integer({ minimum: 1, maximum: 100 })

export const ListCostCategoryDefinitionsRequestSchema = t.Object(
  {
    EffectiveOn: t.Optional(t.Intersect([ZonedDateTimeSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextPageTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([CostCategoryMaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListCostCategoryDefinitionsRequest' },
)

export const RecommendationIdSchema = t.String({
  pattern: '^[\\S\\s]{8}-[\\S\\s]{4}-[\\S\\s]{4}-[\\S\\s]{4}-[\\S\\s]{12}$',
  minLength: 36,
  maxLength: 36,
})

export const GenerationStatusSchema = t.UnionEnum(['SUCCEEDED', 'PROCESSING', 'FAILED'], {
  default: undefined,
})

export const GenerationSummarySchema = t.Object(
  {
    RecommendationId: t.Optional(t.Intersect([RecommendationIdSchema, t.Unknown()])),
    GenerationStatus: t.Optional(t.Intersect([GenerationStatusSchema, t.Unknown()])),
    GenerationStartedTime: t.Optional(t.Intersect([ZonedDateTimeSchema, t.Unknown()])),
    GenerationCompletionTime: t.Optional(t.Intersect([ZonedDateTimeSchema, t.Unknown()])),
    EstimatedCompletionTime: t.Optional(t.Intersect([ZonedDateTimeSchema, t.Unknown()])),
  },
  { description: 'The summary of the Savings Plans recommendation generation.' },
)

export const GenerationSummaryListSchema = t.Array(GenerationSummarySchema)

export const ListSavingsPlansPurchaseRecommendationGenerationResponseSchema = t.Object({
  GenerationSummaryList: t.Optional(t.Intersect([GenerationSummaryListSchema, t.Unknown()])),
  NextPageToken: t.Optional(t.Intersect([NextPageTokenSchema, t.Unknown()])),
})

export const RecommendationIdListSchema = t.Array(RecommendationIdSchema)

export const ListSavingsPlansPurchaseRecommendationGenerationRequestSchema = t.Object(
  {
    GenerationStatus: t.Optional(t.Intersect([GenerationStatusSchema, t.Unknown()])),
    RecommendationIds: t.Optional(t.Intersect([RecommendationIdListSchema, t.Unknown()])),
    PageSize: t.Optional(t.Intersect([NonNegativeIntegerSchema, t.Unknown()])),
    NextPageToken: t.Optional(t.Intersect([NextPageTokenSchema, t.Unknown()])),
  },
  { title: 'ListSavingsPlansPurchaseRecommendationGenerationRequest' },
)

export const ListTagsForResourceResponseSchema = t.Object({
  ResourceTags: t.Optional(t.Intersect([ResourceTagListSchema, t.Unknown()])),
})

export const ListTagsForResourceRequestSchema = t.Object(
  { ResourceArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'ListTagsForResourceRequest' },
)

export const ProvideAnomalyFeedbackResponseSchema = t.Object({
  AnomalyId: t.Intersect([GenericStringSchema, t.Unknown()]),
})

export const ProvideAnomalyFeedbackRequestSchema = t.Object(
  {
    AnomalyId: t.Intersect([GenericStringSchema, t.Unknown()]),
    Feedback: t.Intersect([AnomalyFeedbackTypeSchema, t.Unknown()]),
  },
  { title: 'ProvideAnomalyFeedbackRequest' },
)

export const StartSavingsPlansPurchaseRecommendationGenerationResponseSchema = t.Object({
  RecommendationId: t.Optional(t.Intersect([RecommendationIdSchema, t.Unknown()])),
  GenerationStartedTime: t.Optional(t.Intersect([ZonedDateTimeSchema, t.Unknown()])),
  EstimatedCompletionTime: t.Optional(t.Intersect([ZonedDateTimeSchema, t.Unknown()])),
})

export const StartSavingsPlansPurchaseRecommendationGenerationRequestSchema = t.Object(
  {},
  { title: 'StartSavingsPlansPurchaseRecommendationGenerationRequest' },
)

export const GenerationExistsExceptionSchema = t.Unknown()

export const TagResourceResponseSchema = t.Object({})

export const TagResourceRequestSchema = t.Object(
  {
    ResourceArn: t.Intersect([ArnSchema, t.Unknown()]),
    ResourceTags: t.Intersect([ResourceTagListSchema, t.Unknown()]),
  },
  { title: 'TagResourceRequest' },
)

export const TooManyTagsExceptionSchema = t.Unknown()

export const UntagResourceResponseSchema = t.Object({})

export const ResourceTagKeyListSchema = t.Array(ResourceTagKeySchema, {
  minItems: 0,
  maxItems: 200,
})

export const UntagResourceRequestSchema = t.Object(
  {
    ResourceArn: t.Intersect([ArnSchema, t.Unknown()]),
    ResourceTagKeys: t.Intersect([ResourceTagKeyListSchema, t.Unknown()]),
  },
  { title: 'UntagResourceRequest' },
)

export const UpdateAnomalyMonitorResponseSchema = t.Object({
  MonitorArn: t.Intersect([GenericStringSchema, t.Unknown()]),
})

export const UpdateAnomalyMonitorRequestSchema = t.Object(
  {
    MonitorArn: t.Intersect([GenericStringSchema, t.Unknown()]),
    MonitorName: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
  },
  { title: 'UpdateAnomalyMonitorRequest' },
)

export const UpdateAnomalySubscriptionResponseSchema = t.Object({
  SubscriptionArn: t.Intersect([GenericStringSchema, t.Unknown()]),
})

export const UpdateAnomalySubscriptionRequestSchema = t.Object(
  {
    SubscriptionArn: t.Intersect([GenericStringSchema, t.Unknown()]),
    Threshold: t.Optional(t.Intersect([NullableNonNegativeDoubleSchema, t.Unknown()])),
    Frequency: t.Optional(t.Intersect([AnomalySubscriptionFrequencySchema, t.Unknown()])),
    MonitorArnList: t.Optional(t.Intersect([MonitorArnListSchema, t.Unknown()])),
    Subscribers: t.Optional(t.Intersect([SubscribersSchema, t.Unknown()])),
    SubscriptionName: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    ThresholdExpression: t.Optional(t.Intersect([ExpressionSchema, t.Unknown()])),
  },
  { title: 'UpdateAnomalySubscriptionRequest' },
)

export const ErrorMessageSchema = t.String()

export const UpdateCostAllocationTagsStatusErrorSchema = t.Object(
  {
    TagKey: t.Optional(t.Intersect([TagKeySchema, t.Unknown()])),
    Code: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([ErrorMessageSchema, t.Unknown()])),
  },
  {
    description:
      "Gives a detailed description of the result of an action. It's on each cost allocation tag entry in the request. ",
  },
)

export const UpdateCostAllocationTagsStatusErrorsSchema = t.Array(
  UpdateCostAllocationTagsStatusErrorSchema,
  { minItems: 0, maxItems: 20 },
)

export const UpdateCostAllocationTagsStatusResponseSchema = t.Object({
  Errors: t.Optional(t.Intersect([UpdateCostAllocationTagsStatusErrorsSchema, t.Unknown()])),
})

export const CostAllocationTagStatusEntrySchema = t.Object(
  {
    TagKey: t.Intersect([TagKeySchema, t.Unknown()]),
    Status: t.Intersect([CostAllocationTagStatusSchema, t.Unknown()]),
  },
  {
    description:
      'The cost allocation tag status. The status of a key can either be active or inactive. ',
  },
)

export const CostAllocationTagStatusListSchema = t.Array(CostAllocationTagStatusEntrySchema, {
  minItems: 1,
  maxItems: 20,
})

export const UpdateCostAllocationTagsStatusRequestSchema = t.Object(
  { CostAllocationTagsStatus: t.Intersect([CostAllocationTagStatusListSchema, t.Unknown()]) },
  { title: 'UpdateCostAllocationTagsStatusRequest' },
)

export const UpdateCostCategoryDefinitionResponseSchema = t.Object({
  CostCategoryArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  EffectiveStart: t.Optional(t.Intersect([ZonedDateTimeSchema, t.Unknown()])),
})

export const UpdateCostCategoryDefinitionRequestSchema = t.Object(
  {
    CostCategoryArn: t.Intersect([ArnSchema, t.Unknown()]),
    EffectiveStart: t.Optional(t.Intersect([ZonedDateTimeSchema, t.Unknown()])),
    RuleVersion: CostCategoryRuleVersionSchema,
    Rules: t.Intersect([CostCategoryRulesListSchema, t.Unknown()]),
    DefaultValue: t.Optional(CostCategoryValueSchema),
    SplitChargeRules: t.Optional(
      t.Intersect([CostCategorySplitChargeRulesListSchema, t.Unknown()]),
    ),
  },
  { title: 'UpdateCostCategoryDefinitionRequest' },
)

export const AttributeTypeSchema = t.String()
