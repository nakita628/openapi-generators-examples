import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const GenericStringSchema = type('string')
  .and(/[\S\s]*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type GenericString = typeof GenericStringSchema.infer

export const CreateAnomalyMonitorResponseSchema = type({
  MonitorArn: type(GenericStringSchema).and(
    type('unknown').describe(
      'The unique identifier of your newly created cost anomaly detection monitor.',
    ),
  ),
})

export type CreateAnomalyMonitorResponse = typeof CreateAnomalyMonitorResponseSchema.infer

export const YearMonthDaySchema = type('string')
  .and(/(\d{4}-\d{2}-\d{2})(T\d{2}:\d{2}:\d{2}Z)?/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))

export type YearMonthDay = typeof YearMonthDaySchema.infer

export const MonitorTypeSchema = type("'DIMENSIONAL' | 'CUSTOM'")

export type MonitorType = typeof MonitorTypeSchema.infer

export const MonitorDimensionSchema = type("'SERVICE'")

export type MonitorDimension = typeof MonitorDimensionSchema.infer

export const DimensionSchema = type.enumerated(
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
)

export type Dimension = typeof DimensionSchema.infer

export const ValueSchema = type('string')
  .and(/[\S\s]*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type Value = typeof ValueSchema.infer

export const ValuesSchema = type(ValueSchema).array()

export type Values = typeof ValuesSchema.infer

export const MatchOptionSchema = type(
  "'EQUALS' | 'ABSENT' | 'STARTS_WITH' | 'ENDS_WITH' | 'CONTAINS' | 'CASE_SENSITIVE' | 'CASE_INSENSITIVE' | 'GREATER_THAN_OR_EQUAL'",
)

export type MatchOption = typeof MatchOptionSchema.infer

export const MatchOptionsSchema = type(MatchOptionSchema).array()

export type MatchOptions = typeof MatchOptionsSchema.infer

export const DimensionValuesSchema = type({
  'Key?': type(DimensionSchema).and(
    type('unknown').describe(
      '<p>The names of the metadata types that you can use to filter and group your results. For example, <code>AZ</code> returns a list of Availability Zones.</p> <p>Not all dimensions are supported in each API. Refer to the documentation for each specific API to see what is supported.</p> <p> <code>LINK_ACCOUNT_NAME</code> and <code>SERVICE_CODE</code> can only be used in <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_CostCategoryRule.html">CostCategoryRule</a>.</p> <p> <code>ANOMALY_TOTAL_IMPACT_ABSOLUTE</code> and <code>ANOMALY_TOTAL_IMPACT_PERCENTAGE</code> can only be used in <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_AnomalySubscription.html">AnomalySubscriptions</a>.</p>',
    ),
  ),
  'Values?': type(ValuesSchema).and(
    type('unknown').describe(
      'The metadata values that you can use to filter and group your results. You can use <code>GetDimensionValues</code> to find specific values.',
    ),
  ),
  'MatchOptions?': type(MatchOptionsSchema).and(
    type('unknown').describe(
      '<p>The match options that you can use to filter your results.</p> <p> <code>MatchOptions</code> is only applicable for actions related to Cost Category and Anomaly Subscriptions. Refer to the documentation for each specific API to see what is supported.</p> <p>The default values for <code>MatchOptions</code> are <code>EQUALS</code> and <code>CASE_SENSITIVE</code>.</p>',
    ),
  ),
}).describe(
  'The metadata that you can use to filter and group your results. You can use <code>GetDimensionValues</code> to find specific values.',
)

export type DimensionValues = typeof DimensionValuesSchema.infer

export const TagKeySchema = type('string')
  .and(/[\S\s]*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type TagKey = typeof TagKeySchema.infer

export const TagValuesSchema = type({
  'Key?': type(TagKeySchema).and(type('unknown').describe('The key for the tag.')),
  'Values?': type(ValuesSchema).and(type('unknown').describe('The specific value of the tag.')),
  'MatchOptions?': type(MatchOptionsSchema).and(
    type('unknown').describe(
      'The match options that you can use to filter your results. <code>MatchOptions</code> is only applicable for actions related to Cost Category. The default values for <code>MatchOptions</code> are <code>EQUALS</code> and <code>CASE_SENSITIVE</code>.',
    ),
  ),
}).describe(
  "<p>The values that are available for a tag.</p> <p>If <code>Values</code> and <code>Key</code> aren't specified, the <code>ABSENT</code> <code>MatchOption</code> is applied to all tags. That is, it's filtered on resources with no tags.</p> <p>If <code>Key</code> is provided and <code>Values</code> isn't specified, the <code>ABSENT</code> <code>MatchOption</code> is applied to the tag <code>Key</code> only. That is, it's filtered on resources without the given tag key.</p>",
)

export type TagValues = typeof TagValuesSchema.infer

export const CostCategoryNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
  .describe('The unique name of the Cost Category.')

export type CostCategoryName = typeof CostCategoryNameSchema.infer

export const CostCategoryValuesSchema = type({
  'Key?': CostCategoryNameSchema,
  'Values?': type(ValuesSchema).and(
    type('unknown').describe('The specific value of the Cost Category.'),
  ),
  'MatchOptions?': type(MatchOptionsSchema).and(
    type('unknown').describe(
      'The match options that you can use to filter your results. MatchOptions is only applicable for actions related to cost category. The default values for <code>MatchOptions</code> is <code>EQUALS</code> and <code>CASE_SENSITIVE</code>. ',
    ),
  ),
}).describe(
  "<p>The Cost Categories values used for filtering the costs.</p> <p>If <code>Values</code> and <code>Key</code> are not specified, the <code>ABSENT</code> <code>MatchOption</code> is applied to all Cost Categories. That is, it filters on resources that aren't mapped to any Cost Categories.</p> <p>If <code>Values</code> is provided and <code>Key</code> isn't specified, the <code>ABSENT</code> <code>MatchOption</code> is applied to the Cost Categories <code>Key</code> only. That is, it filters on resources without the given Cost Categories key.</p>",
)

export type CostCategoryValues = typeof CostCategoryValuesSchema.infer

export const ExpressionSchema = scope({
  DimensionValuesSchema: DimensionValuesSchema,
  TagValuesSchema: TagValuesSchema,
  CostCategoryValuesSchema: CostCategoryValuesSchema,
  ExpressionsSchema: 'ExpressionSchema[]',
  ExpressionSchema: [
    {
      'Or?': [
        'ExpressionsSchema',
        '&',
        ['unknown', '@', 'Return results that match either <code>Dimension</code> object.'],
      ],
      'And?': [
        'ExpressionsSchema',
        '&',
        ['unknown', '@', 'Return results that match both <code>Dimension</code> objects.'],
      ],
      'Not?': [
        'ExpressionSchema',
        '&',
        ['unknown', '@', "Return results that don't match a <code>Dimension</code> object."],
      ],
      'Dimensions?': [
        'DimensionValuesSchema',
        '&',
        ['unknown', '@', 'The specific <code>Dimension</code> to use for <code>Expression</code>.'],
      ],
      'Tags?': [
        'TagValuesSchema',
        '&',
        ['unknown', '@', 'The specific <code>Tag</code> to use for <code>Expression</code>.'],
      ],
      'CostCategories?': [
        'CostCategoryValuesSchema',
        '&',
        ['unknown', '@', "The filter that's based on <code>CostCategory</code> values."],
      ],
    },
    '@',
    '<p>Use <code>Expression</code> to filter in various Cost Explorer APIs.</p> <p>Not all <code>Expression</code> types are supported in each API. Refer to the documentation for each specific API to see what is supported.</p> <p>There are two patterns:</p> <ul> <li> <p>Simple dimension values.</p> <ul> <li> <p>There are three types of simple dimension values: <code>CostCategories</code>, <code>Tags</code>, and <code>Dimensions</code>.</p> <ul> <li> <p>Specify the <code>CostCategories</code> field to define a filter that acts on Cost Categories.</p> </li> <li> <p>Specify the <code>Tags</code> field to define a filter that acts on Cost Allocation Tags.</p> </li> <li> <p>Specify the <code>Dimensions</code> field to define a filter that acts on the <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_DimensionValues.html"> <code>DimensionValues</code> </a>.</p> </li> </ul> </li> <li> <p>For each filter type, you can set the dimension name and values for the filters that you plan to use.</p> <ul> <li> <p>For example, you can filter for <code>REGION==us-east-1 OR REGION==us-west-1</code>. For <code>GetRightsizingRecommendation</code>, the Region is a full name (for example, <code>REGION==US East (N. Virginia)</code>.</p> </li> <li> <p>The corresponding <code>Expression</code> for this example is as follows: <code>{ "Dimensions": { "Key": "REGION", "Values": [ "us-east-1", “us-west-1” ] } }</code> </p> </li> <li> <p>As shown in the previous example, lists of dimension values are combined with <code>OR</code> when applying the filter.</p> </li> </ul> </li> <li> <p>You can also set different match options to further control how the filter behaves. Not all APIs support match options. Refer to the documentation for each specific API to see what is supported.</p> <ul> <li> <p>For example, you can filter for linked account names that start with “a”.</p> </li> <li> <p>The corresponding <code>Expression</code> for this example is as follows: <code>{ "Dimensions": { "Key": "LINKED_ACCOUNT_NAME", "MatchOptions": [ "STARTS_WITH" ], "Values": [ "a" ] } }</code> </p> </li> </ul> </li> </ul> </li> <li> <p>Compound <code>Expression</code> types with logical operations.</p> <ul> <li> <p>You can use multiple <code>Expression</code> types and the logical operators <code>AND/OR/NOT</code> to create a list of one or more <code>Expression</code> objects. By doing this, you can filter by more advanced options.</p> </li> <li> <p>For example, you can filter by <code>((REGION == us-east-1 OR REGION == us-west-1) OR (TAG.Type == Type1)) AND (USAGE_TYPE != DataTransfer)</code>.</p> </li> <li> <p>The corresponding <code>Expression</code> for this example is as follows: <code>{ "And": [ {"Or": [ {"Dimensions": { "Key": "REGION", "Values": [ "us-east-1", "us-west-1" ] }}, {"Tags": { "Key": "TagName", "Values": ["Value1"] } } ]}, {"Not": {"Dimensions": { "Key": "USAGE_TYPE", "Values": ["DataTransfer"] }}} ] } </code> </p> </li> </ul> <note> <p>Because each <code>Expression</code> can have only one operator, the service returns an error if more than one is specified. The following example shows an <code>Expression</code> object that creates an error: <code> { "And": [ ... ], "Dimensions": { "Key": "USAGE_TYPE", "Values": [ "DataTransfer" ] } } </code> </p> <p>The following is an example of the corresponding error message: <code>"Expression has more than one roots. Only one root operator is allowed for each expression: And, Or, Not, Dimensions, Tags, CostCategories"</code> </p> </note> </li> </ul> <note> <p>For the <code>GetRightsizingRecommendation</code> action, a combination of OR and NOT isn\'t supported. OR isn\'t supported between different dimensions, or dimensions and tags. NOT operators aren\'t supported. Dimensions are also limited to <code>LINKED_ACCOUNT</code>, <code>REGION</code>, or <code>RIGHTSIZING_TYPE</code>.</p> <p>For the <code>GetReservationPurchaseRecommendation</code> action, only NOT is supported. AND and OR aren\'t supported. Dimensions are limited to <code>LINKED_ACCOUNT</code>.</p> </note>',
  ],
}).export().ExpressionSchema

export type Expression = typeof ExpressionSchema.infer

export const ExpressionsSchema = scope({
  DimensionValuesSchema: DimensionValuesSchema,
  TagValuesSchema: TagValuesSchema,
  CostCategoryValuesSchema: CostCategoryValuesSchema,
  ExpressionsSchema: 'ExpressionSchema[]',
  ExpressionSchema: [
    {
      'Or?': [
        'ExpressionsSchema',
        '&',
        ['unknown', '@', 'Return results that match either <code>Dimension</code> object.'],
      ],
      'And?': [
        'ExpressionsSchema',
        '&',
        ['unknown', '@', 'Return results that match both <code>Dimension</code> objects.'],
      ],
      'Not?': [
        'ExpressionSchema',
        '&',
        ['unknown', '@', "Return results that don't match a <code>Dimension</code> object."],
      ],
      'Dimensions?': [
        'DimensionValuesSchema',
        '&',
        ['unknown', '@', 'The specific <code>Dimension</code> to use for <code>Expression</code>.'],
      ],
      'Tags?': [
        'TagValuesSchema',
        '&',
        ['unknown', '@', 'The specific <code>Tag</code> to use for <code>Expression</code>.'],
      ],
      'CostCategories?': [
        'CostCategoryValuesSchema',
        '&',
        ['unknown', '@', "The filter that's based on <code>CostCategory</code> values."],
      ],
    },
    '@',
    '<p>Use <code>Expression</code> to filter in various Cost Explorer APIs.</p> <p>Not all <code>Expression</code> types are supported in each API. Refer to the documentation for each specific API to see what is supported.</p> <p>There are two patterns:</p> <ul> <li> <p>Simple dimension values.</p> <ul> <li> <p>There are three types of simple dimension values: <code>CostCategories</code>, <code>Tags</code>, and <code>Dimensions</code>.</p> <ul> <li> <p>Specify the <code>CostCategories</code> field to define a filter that acts on Cost Categories.</p> </li> <li> <p>Specify the <code>Tags</code> field to define a filter that acts on Cost Allocation Tags.</p> </li> <li> <p>Specify the <code>Dimensions</code> field to define a filter that acts on the <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_DimensionValues.html"> <code>DimensionValues</code> </a>.</p> </li> </ul> </li> <li> <p>For each filter type, you can set the dimension name and values for the filters that you plan to use.</p> <ul> <li> <p>For example, you can filter for <code>REGION==us-east-1 OR REGION==us-west-1</code>. For <code>GetRightsizingRecommendation</code>, the Region is a full name (for example, <code>REGION==US East (N. Virginia)</code>.</p> </li> <li> <p>The corresponding <code>Expression</code> for this example is as follows: <code>{ "Dimensions": { "Key": "REGION", "Values": [ "us-east-1", “us-west-1” ] } }</code> </p> </li> <li> <p>As shown in the previous example, lists of dimension values are combined with <code>OR</code> when applying the filter.</p> </li> </ul> </li> <li> <p>You can also set different match options to further control how the filter behaves. Not all APIs support match options. Refer to the documentation for each specific API to see what is supported.</p> <ul> <li> <p>For example, you can filter for linked account names that start with “a”.</p> </li> <li> <p>The corresponding <code>Expression</code> for this example is as follows: <code>{ "Dimensions": { "Key": "LINKED_ACCOUNT_NAME", "MatchOptions": [ "STARTS_WITH" ], "Values": [ "a" ] } }</code> </p> </li> </ul> </li> </ul> </li> <li> <p>Compound <code>Expression</code> types with logical operations.</p> <ul> <li> <p>You can use multiple <code>Expression</code> types and the logical operators <code>AND/OR/NOT</code> to create a list of one or more <code>Expression</code> objects. By doing this, you can filter by more advanced options.</p> </li> <li> <p>For example, you can filter by <code>((REGION == us-east-1 OR REGION == us-west-1) OR (TAG.Type == Type1)) AND (USAGE_TYPE != DataTransfer)</code>.</p> </li> <li> <p>The corresponding <code>Expression</code> for this example is as follows: <code>{ "And": [ {"Or": [ {"Dimensions": { "Key": "REGION", "Values": [ "us-east-1", "us-west-1" ] }}, {"Tags": { "Key": "TagName", "Values": ["Value1"] } } ]}, {"Not": {"Dimensions": { "Key": "USAGE_TYPE", "Values": ["DataTransfer"] }}} ] } </code> </p> </li> </ul> <note> <p>Because each <code>Expression</code> can have only one operator, the service returns an error if more than one is specified. The following example shows an <code>Expression</code> object that creates an error: <code> { "And": [ ... ], "Dimensions": { "Key": "USAGE_TYPE", "Values": [ "DataTransfer" ] } } </code> </p> <p>The following is an example of the corresponding error message: <code>"Expression has more than one roots. Only one root operator is allowed for each expression: And, Or, Not, Dimensions, Tags, CostCategories"</code> </p> </note> </li> </ul> <note> <p>For the <code>GetRightsizingRecommendation</code> action, a combination of OR and NOT isn\'t supported. OR isn\'t supported between different dimensions, or dimensions and tags. NOT operators aren\'t supported. Dimensions are also limited to <code>LINKED_ACCOUNT</code>, <code>REGION</code>, or <code>RIGHTSIZING_TYPE</code>.</p> <p>For the <code>GetReservationPurchaseRecommendation</code> action, only NOT is supported. AND and OR aren\'t supported. Dimensions are limited to <code>LINKED_ACCOUNT</code>.</p> </note>',
  ],
}).export().ExpressionsSchema

export type Expressions = typeof ExpressionsSchema.infer

export const NonNegativeIntegerSchema = type('number.integer >= 0')

export type NonNegativeInteger = typeof NonNegativeIntegerSchema.infer

export const AnomalyMonitorSchema = type({
  'MonitorArn?': type(GenericStringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) value. '),
  ),
  MonitorName: type(GenericStringSchema).and(type('unknown').describe('The name of the monitor. ')),
  'CreationDate?': type(YearMonthDaySchema).and(
    type('unknown').describe('The date when the monitor was created. '),
  ),
  'LastUpdatedDate?': type(YearMonthDaySchema).and(
    type('unknown').describe('The date when the monitor was last updated. '),
  ),
  'LastEvaluatedDate?': type(YearMonthDaySchema).and(
    type('unknown').describe('The date when the monitor last evaluated for anomalies. '),
  ),
  MonitorType: type(MonitorTypeSchema).and(type('unknown').describe('The possible type values. ')),
  'MonitorDimension?': type(MonitorDimensionSchema).and(
    type('unknown').describe('The dimensions to evaluate. '),
  ),
  'MonitorSpecification?': ExpressionSchema,
  'DimensionalValueCount?': type(NonNegativeIntegerSchema).and(
    type('unknown').describe('The value for evaluated dimensions. '),
  ),
}).describe(
  "This object continuously inspects your account's cost data for anomalies. It's based on <code>MonitorType</code> and <code>MonitorSpecification</code>. The content consists of detailed metadata and the current status of the monitor object. ",
)

export type AnomalyMonitor = typeof AnomalyMonitorSchema.infer

export const ResourceTagKeySchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type ResourceTagKey = typeof ResourceTagKeySchema.infer

export const ResourceTagValueSchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type ResourceTagValue = typeof ResourceTagValueSchema.infer

export const ResourceTagSchema = type({
  Key: type(ResourceTagKeySchema).and(
    type('unknown').describe("The key that's associated with the tag. "),
  ),
  Value: type(ResourceTagValueSchema).and(
    type('unknown').describe("The value that's associated with the tag. "),
  ),
}).describe(
  '<p>The tag structure that contains a tag key and value. </p> <note> <p>Tagging is supported only for the following Cost Explorer resource types: <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_AnomalyMonitor.html"> <code>AnomalyMonitor</code> </a>, <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_AnomalySubscription.html"> <code>AnomalySubscription</code> </a>, <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_CostCategory.html"> <code>CostCategory</code> </a>.</p> </note>',
)

export type ResourceTag = typeof ResourceTagSchema.infer

export const ResourceTagListSchema = type(type(ResourceTagSchema).array()).and(
  type('0 <= unknown[] <= 200'),
)

export type ResourceTagList = typeof ResourceTagListSchema.infer

export const CreateAnomalyMonitorRequestSchema = type({
  AnomalyMonitor: type(AnomalyMonitorSchema).and(
    type('unknown').describe('The cost anomaly detection monitor object that you want to create.'),
  ),
  'ResourceTags?': type(ResourceTagListSchema).and(
    type('unknown').describe(
      '<p>An optional list of tags to associate with the specified <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_AnomalyMonitor.html"> <code>AnomalyMonitor</code> </a>. You can use resource tags to control access to your <code>monitor</code> using IAM policies.</p> <p>Each tag consists of a key and a value, and each key must be unique for the resource. The following restrictions apply to resource tags:</p> <ul> <li> <p>Although the maximum number of array members is 200, you can assign a maximum of 50 user-tags to one resource. The remaining are reserved for Amazon Web Services use</p> </li> <li> <p>The maximum length of a key is 128 characters</p> </li> <li> <p>The maximum length of a value is 256 characters</p> </li> <li> <p>Keys and values can only contain alphanumeric characters, spaces, and any of the following: <code>_.:/=+@-</code> </p> </li> <li> <p>Keys and values are case sensitive</p> </li> <li> <p>Keys and values are trimmed for any leading or trailing whitespaces</p> </li> <li> <p>Don’t use <code>aws:</code> as a prefix for your keys. This prefix is reserved for Amazon Web Services use</p> </li> </ul>',
    ),
  ),
})

export type CreateAnomalyMonitorRequest = typeof CreateAnomalyMonitorRequestSchema.infer

export const LimitExceededExceptionSchema = type('unknown')

export type LimitExceededException = typeof LimitExceededExceptionSchema.infer

export const CreateAnomalySubscriptionResponseSchema = type({
  SubscriptionArn: type(GenericStringSchema).and(
    type('unknown').describe(
      'The unique identifier of your newly created cost anomaly subscription. ',
    ),
  ),
})

export type CreateAnomalySubscriptionResponse = typeof CreateAnomalySubscriptionResponseSchema.infer

export const ArnSchema = type('string')
  .and(/arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:[-a-zA-Z0-9\/:_]+/)
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type Arn = typeof ArnSchema.infer

export const MonitorArnListSchema = type(ArnSchema).array()

export type MonitorArnList = typeof MonitorArnListSchema.infer

export const SubscriberAddressSchema = type('string')
  .and(
    /(^[a-zA-Z0-9.!#$%&'*+=?^_‘{|}~-]+@[a-zA-Z0-9_-]+(\.[a-zA-Z0-9_-]+)+$)|(^arn:(aws[a-zA-Z-]*):sns:[a-zA-Z0-9-]+:[0-9]{12}:[a-zA-Z0-9_-]+(\.fifo)?$)/,
  )
  .narrow((data, ctx) => [...data].length >= 6 || ctx.mustBe('at least 6 characters'))
  .narrow((data, ctx) => [...data].length <= 302 || ctx.mustBe('at most 302 characters'))

export type SubscriberAddress = typeof SubscriberAddressSchema.infer

export const SubscriberTypeSchema = type("'EMAIL' | 'SNS'")

export type SubscriberType = typeof SubscriberTypeSchema.infer

export const SubscriberStatusSchema = type("'CONFIRMED' | 'DECLINED'")

export type SubscriberStatus = typeof SubscriberStatusSchema.infer

export const SubscriberSchema = type({
  'Address?': type(SubscriberAddressSchema).and(
    type('unknown').describe(
      'The email address or SNS Amazon Resource Name (ARN). This depends on the <code>Type</code>. ',
    ),
  ),
  'Type?': type(SubscriberTypeSchema).and(
    type('unknown').describe('The notification delivery channel. '),
  ),
  'Status?': type(SubscriberStatusSchema).and(
    type('unknown').describe('Indicates if the subscriber accepts the notifications. '),
  ),
}).describe('The recipient of <code>AnomalySubscription</code> notifications. ')

export type Subscriber = typeof SubscriberSchema.infer

export const SubscribersSchema = type(SubscriberSchema).array()

export type Subscribers = typeof SubscribersSchema.infer

export const NullableNonNegativeDoubleSchema = type('number >= 0')

export type NullableNonNegativeDouble = typeof NullableNonNegativeDoubleSchema.infer

export const AnomalySubscriptionFrequencySchema = type("'DAILY' | 'IMMEDIATE' | 'WEEKLY'")

export type AnomalySubscriptionFrequency = typeof AnomalySubscriptionFrequencySchema.infer

export const AnomalySubscriptionSchema = type({
  'SubscriptionArn?': type(GenericStringSchema).and(
    type('unknown').describe('The <code>AnomalySubscription</code> Amazon Resource Name (ARN). '),
  ),
  'AccountId?': type(GenericStringSchema).and(
    type('unknown').describe('Your unique account identifier. '),
  ),
  MonitorArnList: type(MonitorArnListSchema).and(
    type('unknown').describe('A list of cost anomaly monitors. '),
  ),
  Subscribers: type(SubscribersSchema).and(
    type('unknown').describe('A list of subscribers to notify. '),
  ),
  'Threshold?': type(NullableNonNegativeDoubleSchema).and(
    type('unknown').describe(
      '<p>(deprecated)</p> <p>The dollar value that triggers a notification if the threshold is exceeded. </p> <p>This field has been deprecated. To specify a threshold, use ThresholdExpression. Continued use of Threshold will be treated as shorthand syntax for a ThresholdExpression.</p> <p>One of Threshold or ThresholdExpression is required for this resource.</p>Threshold has been deprecated in favor of ThresholdExpression',
    ),
  ),
  Frequency: type(AnomalySubscriptionFrequencySchema).and(
    type('unknown').describe('The frequency that anomaly reports are sent over email. '),
  ),
  SubscriptionName: type(GenericStringSchema).and(
    type('unknown').describe('The name for the subscription. '),
  ),
  'ThresholdExpression?': type(ExpressionSchema).and(
    type('unknown').describe(
      '<p>An <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_Expression.html">Expression</a> object used to specify the anomalies that you want to generate alerts for. This supports dimensions and nested expressions. The supported dimensions are <code>ANOMALY_TOTAL_IMPACT_ABSOLUTE</code> and <code>ANOMALY_TOTAL_IMPACT_PERCENTAGE</code>. The supported nested expression types are <code>AND</code> and <code>OR</code>. The match option <code>GREATER_THAN_OR_EQUAL</code> is required. Values must be numbers between 0 and 10,000,000,000.</p> <p>One of Threshold or ThresholdExpression is required for this resource.</p> <p>The following are examples of valid ThresholdExpressions:</p> <ul> <li> <p>Absolute threshold: <code>{ "Dimensions": { "Key": "ANOMALY_TOTAL_IMPACT_ABSOLUTE", "MatchOptions": [ "GREATER_THAN_OR_EQUAL" ], "Values": [ "100" ] } }</code> </p> </li> <li> <p>Percentage threshold: <code>{ "Dimensions": { "Key": "ANOMALY_TOTAL_IMPACT_PERCENTAGE", "MatchOptions": [ "GREATER_THAN_OR_EQUAL" ], "Values": [ "100" ] } }</code> </p> </li> <li> <p> <code>AND</code> two thresholds together: <code>{ "And": [ { "Dimensions": { "Key": "ANOMALY_TOTAL_IMPACT_ABSOLUTE", "MatchOptions": [ "GREATER_THAN_OR_EQUAL" ], "Values": [ "100" ] } }, { "Dimensions": { "Key": "ANOMALY_TOTAL_IMPACT_PERCENTAGE", "MatchOptions": [ "GREATER_THAN_OR_EQUAL" ], "Values": [ "100" ] } } ] }</code> </p> </li> <li> <p> <code>OR</code> two thresholds together: <code>{ "Or": [ { "Dimensions": { "Key": "ANOMALY_TOTAL_IMPACT_ABSOLUTE", "MatchOptions": [ "GREATER_THAN_OR_EQUAL" ], "Values": [ "100" ] } }, { "Dimensions": { "Key": "ANOMALY_TOTAL_IMPACT_PERCENTAGE", "MatchOptions": [ "GREATER_THAN_OR_EQUAL" ], "Values": [ "100" ] } } ] }</code> </p> </li> </ul>',
    ),
  ),
}).describe(
  'The association between a monitor, threshold, and list of subscribers used to deliver notifications about anomalies detected by a monitor that exceeds a threshold. The content consists of the detailed metadata and the current status of the <code>AnomalySubscription</code> object. ',
)

export type AnomalySubscription = typeof AnomalySubscriptionSchema.infer

export const CreateAnomalySubscriptionRequestSchema = type({
  AnomalySubscription: type(AnomalySubscriptionSchema).and(
    type('unknown').describe('The cost anomaly subscription object that you want to create. '),
  ),
  'ResourceTags?': type(ResourceTagListSchema).and(
    type('unknown').describe(
      '<p>An optional list of tags to associate with the specified <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_AnomalySubscription.html"> <code>AnomalySubscription</code> </a>. You can use resource tags to control access to your <code>subscription</code> using IAM policies.</p> <p>Each tag consists of a key and a value, and each key must be unique for the resource. The following restrictions apply to resource tags:</p> <ul> <li> <p>Although the maximum number of array members is 200, you can assign a maximum of 50 user-tags to one resource. The remaining are reserved for Amazon Web Services use</p> </li> <li> <p>The maximum length of a key is 128 characters</p> </li> <li> <p>The maximum length of a value is 256 characters</p> </li> <li> <p>Keys and values can only contain alphanumeric characters, spaces, and any of the following: <code>_.:/=+@-</code> </p> </li> <li> <p>Keys and values are case sensitive</p> </li> <li> <p>Keys and values are trimmed for any leading or trailing whitespaces</p> </li> <li> <p>Don’t use <code>aws:</code> as a prefix for your keys. This prefix is reserved for Amazon Web Services use</p> </li> </ul>',
    ),
  ),
})

export type CreateAnomalySubscriptionRequest = typeof CreateAnomalySubscriptionRequestSchema.infer

export const UnknownMonitorExceptionSchema = type('unknown')

export type UnknownMonitorException = typeof UnknownMonitorExceptionSchema.infer

export const ZonedDateTimeSchema = type('string')
  .and(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(([+-]\d\d:\d\d)|Z)$/)
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters'))
  .describe('The period of time that you want the usage and costs for.')

export type ZonedDateTime = typeof ZonedDateTimeSchema.infer

export const CreateCostCategoryDefinitionResponseSchema = type({
  'CostCategoryArn?': type(ArnSchema).and(
    type('unknown').describe('The unique identifier for your newly created Cost Category. '),
  ),
  'EffectiveStart?': type(ZonedDateTimeSchema).and(
    type('unknown').describe(
      "The Cost Category's effective start date. It can only be a billing start date (first day of the month).",
    ),
  ),
})

export type CreateCostCategoryDefinitionResponse =
  typeof CreateCostCategoryDefinitionResponseSchema.infer

export const CostCategoryRuleVersionSchema = type("'CostCategoryExpression.v1'").describe(
  'The rule schema version in this particular Cost Category.',
)

export type CostCategoryRuleVersion = typeof CostCategoryRuleVersionSchema.infer

export const CostCategoryValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
  .describe('The default value for the cost category.')

export type CostCategoryValue = typeof CostCategoryValueSchema.infer

export const CostCategoryInheritedValueDimensionNameSchema = type("'LINKED_ACCOUNT_NAME' | 'TAG'")

export type CostCategoryInheritedValueDimensionName =
  typeof CostCategoryInheritedValueDimensionNameSchema.infer

export const CostCategoryInheritedValueDimensionSchema = type({
  'DimensionName?': type(CostCategoryInheritedValueDimensionNameSchema).and(
    type('unknown').describe(
      "<p>The name of the dimension that's used to group costs.</p> <p>If you specify <code>LINKED_ACCOUNT_NAME</code>, the cost category value is based on account name. If you specify <code>TAG</code>, the cost category value is based on the value of the specified tag key.</p>",
    ),
  ),
  'DimensionKey?': type(GenericStringSchema).and(
    type('unknown').describe('The key to extract cost category values.'),
  ),
}).describe(
  "When you create or update a cost category, you can define the <code>CostCategoryRule</code> rule type as <code>INHERITED_VALUE</code>. This rule type adds the flexibility to define a rule that dynamically inherits the cost category value from the dimension value that's defined by <code>CostCategoryInheritedValueDimension</code>. For example, suppose that you want to dynamically group costs that are based on the value of a specific tag key. First, choose an inherited value rule type, and then choose the tag dimension and specify the tag key to use.",
)

export type CostCategoryInheritedValueDimension =
  typeof CostCategoryInheritedValueDimensionSchema.infer

export const CostCategoryRuleTypeSchema = type("'REGULAR' | 'INHERITED_VALUE'")

export type CostCategoryRuleType = typeof CostCategoryRuleTypeSchema.infer

export const CostCategoryRuleSchema = type({
  'Value?': CostCategoryValueSchema,
  'Rule?': type(ExpressionSchema).and(
    type('unknown').describe(
      '<p>An <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_Expression.html">Expression</a> object used to categorize costs. This supports dimensions, tags, and nested expressions. Currently the only dimensions supported are <code>LINKED_ACCOUNT</code>, <code>SERVICE_CODE</code>, <code>RECORD_TYPE</code>, and <code>LINKED_ACCOUNT_NAME</code>.</p> <p>Root level <code>OR</code> isn\'t supported. We recommend that you create a separate rule instead.</p> <p> <code>RECORD_TYPE</code> is a dimension used for Cost Explorer APIs, and is also supported for Cost Category expressions. This dimension uses different terms, depending on whether you\'re using the console or API/JSON editor. For a detailed comparison, see <a href="https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/manage-cost-categories.html#cost-categories-terms">Term Comparisons</a> in the <i>Billing and Cost Management User Guide</i>.</p>',
    ),
  ),
  'InheritedValue?': type(CostCategoryInheritedValueDimensionSchema).and(
    type('unknown').describe(
      'The value the line item is categorized as if the line item contains the matched dimension.',
    ),
  ),
  'Type?': type(CostCategoryRuleTypeSchema).and(
    type('unknown').describe(
      "You can define the <code>CostCategoryRule</code> rule type as either <code>REGULAR</code> or <code>INHERITED_VALUE</code>. The <code>INHERITED_VALUE</code> rule type adds the flexibility to define a rule that dynamically inherits the cost category value. This value is from the dimension value that's defined by <code>CostCategoryInheritedValueDimension</code>. For example, suppose that you want to costs to be dynamically grouped based on the value of a specific tag key. First, choose an inherited value rule type, and then choose the tag dimension and specify the tag key to use.",
    ),
  ),
}).describe(
  'Rules are processed in order. If there are multiple rules that match the line item, then the first rule to match is used to determine that Cost Category value.',
)

export type CostCategoryRule = typeof CostCategoryRuleSchema.infer

export const CostCategoryRulesListSchema = type(type(CostCategoryRuleSchema).array()).and(
  type('1 <= unknown[] <= 500'),
)

export type CostCategoryRulesList = typeof CostCategoryRulesListSchema.infer

export const CostCategorySplitChargeRuleTargetsListSchema = type(
  type(GenericStringSchema).array(),
).and(type('1 <= unknown[] <= 500'))

export type CostCategorySplitChargeRuleTargetsList =
  typeof CostCategorySplitChargeRuleTargetsListSchema.infer

export const CostCategorySplitChargeMethodSchema = type("'FIXED' | 'PROPORTIONAL' | 'EVEN'")

export type CostCategorySplitChargeMethod = typeof CostCategorySplitChargeMethodSchema.infer

export const CostCategorySplitChargeRuleParameterTypeSchema = type("'ALLOCATION_PERCENTAGES'")

export type CostCategorySplitChargeRuleParameterType =
  typeof CostCategorySplitChargeRuleParameterTypeSchema.infer

export const CostCategorySplitChargeRuleParameterValuesListSchema = type(
  type(GenericStringSchema).array(),
).and(type('1 <= unknown[] <= 500'))

export type CostCategorySplitChargeRuleParameterValuesList =
  typeof CostCategorySplitChargeRuleParameterValuesListSchema.infer

export const CostCategorySplitChargeRuleParameterSchema = type({
  Type: type(CostCategorySplitChargeRuleParameterTypeSchema).and(
    type('unknown').describe('The parameter type. '),
  ),
  Values: type(CostCategorySplitChargeRuleParameterValuesListSchema).and(
    type('unknown').describe('The parameter values. '),
  ),
}).describe('The parameters for a split charge method. ')

export type CostCategorySplitChargeRuleParameter =
  typeof CostCategorySplitChargeRuleParameterSchema.infer

export const CostCategorySplitChargeRuleParametersListSchema = type(
  type(CostCategorySplitChargeRuleParameterSchema).array(),
).and(type('1 <= unknown[] <= 10'))

export type CostCategorySplitChargeRuleParametersList =
  typeof CostCategorySplitChargeRuleParametersListSchema.infer

export const CostCategorySplitChargeRuleSchema = type({
  Source: type(GenericStringSchema).and(
    type('unknown').describe(
      "The Cost Category value that you want to split. That value can't be used as a source or a target in other split charge rules. To indicate uncategorized costs, you can use an empty string as the source.",
    ),
  ),
  Targets: type(CostCategorySplitChargeRuleTargetsListSchema).and(
    type('unknown').describe(
      "The Cost Category values that you want to split costs across. These values can't be used as a source in other split charge rules. ",
    ),
  ),
  Method: type(CostCategorySplitChargeMethodSchema).and(
    type('unknown').describe(
      "<p>The method that's used to define how to split your source costs across your targets. </p> <p> <code>Proportional</code> - Allocates charges across your targets based on the proportional weighted cost of each target.</p> <p> <code>Fixed</code> - Allocates charges across your targets based on your defined allocation percentage.</p> <p>&gt;<code>Even</code> - Allocates costs evenly across all targets.</p>",
    ),
  ),
  'Parameters?': type(CostCategorySplitChargeRuleParametersListSchema).and(
    type('unknown').describe(
      'The parameters for a split charge method. This is only required for the <code>FIXED</code> method. ',
    ),
  ),
}).describe(
  'Use the split charge rule to split the cost of one Cost Category value across several other target values. ',
)

export type CostCategorySplitChargeRule = typeof CostCategorySplitChargeRuleSchema.infer

export const CostCategorySplitChargeRulesListSchema = type(
  type(CostCategorySplitChargeRuleSchema).array(),
).and(type('1 <= unknown[] <= 10'))

export type CostCategorySplitChargeRulesList = typeof CostCategorySplitChargeRulesListSchema.infer

export const CreateCostCategoryDefinitionRequestSchema = type({
  Name: CostCategoryNameSchema,
  'EffectiveStart?': type(ZonedDateTimeSchema).and(
    type('unknown').describe(
      "The Cost Category's effective start date. It can only be a billing start date (first day of the month). If the date isn't provided, it's the first day of the current month. Dates can't be before the previous twelve months, or in the future.",
    ),
  ),
  RuleVersion: CostCategoryRuleVersionSchema,
  Rules: type(CostCategoryRulesListSchema).and(
    type('unknown').describe(
      'The Cost Category rules used to categorize costs. For more information, see <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_CostCategoryRule.html">CostCategoryRule</a>.',
    ),
  ),
  'DefaultValue?': CostCategoryValueSchema,
  'SplitChargeRules?': type(CostCategorySplitChargeRulesListSchema).and(
    type('unknown').describe(
      ' The split charge rules used to allocate your charges between your Cost Category values. ',
    ),
  ),
  'ResourceTags?': type(ResourceTagListSchema).and(
    type('unknown').describe(
      '<p>An optional list of tags to associate with the specified <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_CostCategory.html"> <code>CostCategory</code> </a>. You can use resource tags to control access to your <code>cost category</code> using IAM policies.</p> <p>Each tag consists of a key and a value, and each key must be unique for the resource. The following restrictions apply to resource tags:</p> <ul> <li> <p>Although the maximum number of array members is 200, you can assign a maximum of 50 user-tags to one resource. The remaining are reserved for Amazon Web Services use</p> </li> <li> <p>The maximum length of a key is 128 characters</p> </li> <li> <p>The maximum length of a value is 256 characters</p> </li> <li> <p>Keys and values can only contain alphanumeric characters, spaces, and any of the following: <code>_.:/=+@-</code> </p> </li> <li> <p>Keys and values are case sensitive</p> </li> <li> <p>Keys and values are trimmed for any leading or trailing whitespaces</p> </li> <li> <p>Don’t use <code>aws:</code> as a prefix for your keys. This prefix is reserved for Amazon Web Services use</p> </li> </ul>',
    ),
  ),
})

export type CreateCostCategoryDefinitionRequest =
  typeof CreateCostCategoryDefinitionRequestSchema.infer

export const ServiceQuotaExceededExceptionSchema = type('unknown')

export type ServiceQuotaExceededException = typeof ServiceQuotaExceededExceptionSchema.infer

export const DeleteAnomalyMonitorResponseSchema = type({})

export type DeleteAnomalyMonitorResponse = typeof DeleteAnomalyMonitorResponseSchema.infer

export const DeleteAnomalyMonitorRequestSchema = type({
  MonitorArn: type(GenericStringSchema).and(
    type('unknown').describe(
      'The unique identifier of the cost anomaly monitor that you want to delete. ',
    ),
  ),
})

export type DeleteAnomalyMonitorRequest = typeof DeleteAnomalyMonitorRequestSchema.infer

export const DeleteAnomalySubscriptionResponseSchema = type({})

export type DeleteAnomalySubscriptionResponse = typeof DeleteAnomalySubscriptionResponseSchema.infer

export const DeleteAnomalySubscriptionRequestSchema = type({
  SubscriptionArn: type(GenericStringSchema).and(
    type('unknown').describe(
      'The unique identifier of the cost anomaly subscription that you want to delete. ',
    ),
  ),
})

export type DeleteAnomalySubscriptionRequest = typeof DeleteAnomalySubscriptionRequestSchema.infer

export const UnknownSubscriptionExceptionSchema = type('unknown')

export type UnknownSubscriptionException = typeof UnknownSubscriptionExceptionSchema.infer

export const DeleteCostCategoryDefinitionResponseSchema = type({
  'CostCategoryArn?': type(ArnSchema).and(
    type('unknown').describe('The unique identifier for your Cost Category. '),
  ),
  'EffectiveEnd?': type(ZonedDateTimeSchema).and(
    type('unknown').describe(
      'The effective end date of the Cost Category as a result of deleting it. No costs after this date is categorized by the deleted Cost Category. ',
    ),
  ),
})

export type DeleteCostCategoryDefinitionResponse =
  typeof DeleteCostCategoryDefinitionResponseSchema.infer

export const DeleteCostCategoryDefinitionRequestSchema = type({
  CostCategoryArn: type(ArnSchema).and(
    type('unknown').describe('The unique identifier for your Cost Category. '),
  ),
})

export type DeleteCostCategoryDefinitionRequest =
  typeof DeleteCostCategoryDefinitionRequestSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const CostCategoryStatusComponentSchema = type("'COST_EXPLORER'")

export type CostCategoryStatusComponent = typeof CostCategoryStatusComponentSchema.infer

export const CostCategoryStatusSchema = type("'PROCESSING' | 'APPLIED'")

export type CostCategoryStatus = typeof CostCategoryStatusSchema.infer

export const CostCategoryProcessingStatusSchema = type({
  'Component?': type(CostCategoryStatusComponentSchema).and(
    type('unknown').describe('The Cost Management product name of the applied status. '),
  ),
  'Status?': type(CostCategoryStatusSchema).and(
    type('unknown').describe('The process status for a specific cost category. '),
  ),
}).describe(
  'The list of processing statuses for Cost Management products for a specific cost category. ',
)

export type CostCategoryProcessingStatus = typeof CostCategoryProcessingStatusSchema.infer

export const CostCategoryProcessingStatusListSchema = type(
  CostCategoryProcessingStatusSchema,
).array()

export type CostCategoryProcessingStatusList = typeof CostCategoryProcessingStatusListSchema.infer

export const CostCategorySchema = type({
  CostCategoryArn: type(ArnSchema).and(
    type('unknown').describe('The unique identifier for your Cost Category. '),
  ),
  EffectiveStart: type(ZonedDateTimeSchema).and(
    type('unknown').describe('The effective start date of your Cost Category.'),
  ),
  'EffectiveEnd?': type(ZonedDateTimeSchema).and(
    type('unknown').describe('The effective end date of your Cost Category.'),
  ),
  Name: CostCategoryNameSchema,
  RuleVersion: CostCategoryRuleVersionSchema,
  Rules: type(CostCategoryRulesListSchema).and(
    type('unknown').describe(
      'The rules are processed in order. If there are multiple rules that match the line item, then the first rule to match is used to determine that Cost Category value. ',
    ),
  ),
  'SplitChargeRules?': type(CostCategorySplitChargeRulesListSchema).and(
    type('unknown').describe(
      ' The split charge rules that are used to allocate your charges between your Cost Category values. ',
    ),
  ),
  'ProcessingStatus?': type(CostCategoryProcessingStatusListSchema).and(
    type('unknown').describe(
      'The list of processing statuses for Cost Management products for a specific cost category. ',
    ),
  ),
  'DefaultValue?': CostCategoryValueSchema,
}).describe(
  'The structure of Cost Categories. This includes detailed metadata and the set of rules for the <code>CostCategory</code> object.',
)

export type CostCategory = typeof CostCategorySchema.infer

export const DescribeCostCategoryDefinitionResponseSchema = type({
  'CostCategory?': CostCategorySchema,
})

export type DescribeCostCategoryDefinitionResponse =
  typeof DescribeCostCategoryDefinitionResponseSchema.infer

export const DescribeCostCategoryDefinitionRequestSchema = type({
  CostCategoryArn: type(ArnSchema).and(
    type('unknown').describe('The unique identifier for your Cost Category. '),
  ),
  'EffectiveOn?': type(ZonedDateTimeSchema).and(
    type('unknown').describe('The date when the Cost Category was effective. '),
  ),
})

export type DescribeCostCategoryDefinitionRequest =
  typeof DescribeCostCategoryDefinitionRequestSchema.infer

export const RootCauseSchema = type({
  'Service?': type(GenericStringSchema).and(
    type('unknown').describe(
      "The Amazon Web Service name that's associated with the cost anomaly. ",
    ),
  ),
  'Region?': type(GenericStringSchema).and(
    type('unknown').describe(
      "The Amazon Web Services Region that's associated with the cost anomaly. ",
    ),
  ),
  'LinkedAccount?': type(GenericStringSchema).and(
    type('unknown').describe("The member account value that's associated with the cost anomaly. "),
  ),
  'UsageType?': type(GenericStringSchema).and(
    type('unknown').describe(
      "The <code>UsageType</code> value that's associated with the cost anomaly. ",
    ),
  ),
  'LinkedAccountName?': type(GenericStringSchema).and(
    type('unknown').describe(
      "The member account name value that's associated with the cost anomaly.",
    ),
  ),
}).describe(
  'The combination of Amazon Web Service, linked account, linked account name, Region, and usage type where a cost anomaly is observed. The linked account name will only be available when the account name can be identified.',
)

export type RootCause = typeof RootCauseSchema.infer

export const RootCausesSchema = type(RootCauseSchema).array()

export type RootCauses = typeof RootCausesSchema.infer

export const GenericDoubleSchema = type('number')

export type GenericDouble = typeof GenericDoubleSchema.infer

export const AnomalyScoreSchema = type({
  MaxScore: type(GenericDoubleSchema).and(
    type('unknown').describe(
      "The maximum score that's observed during the <code>AnomalyDateInterval</code>. ",
    ),
  ),
  CurrentScore: type(GenericDoubleSchema).and(
    type('unknown').describe('The last observed score. '),
  ),
}).describe("Quantifies the anomaly. The higher score means that it's more anomalous. ")

export type AnomalyScore = typeof AnomalyScoreSchema.infer

export const ImpactSchema = type({
  MaxImpact: type(GenericDoubleSchema).and(
    type('unknown').describe("The maximum dollar value that's observed for an anomaly."),
  ),
  'TotalImpact?': type(GenericDoubleSchema).and(
    type('unknown').describe(
      'The cumulative dollar difference between the total actual spend and total expected spend. It is calculated as <code>TotalActualSpend - TotalExpectedSpend</code>.',
    ),
  ),
  'TotalActualSpend?': type(NullableNonNegativeDoubleSchema).and(
    type('unknown').describe(
      'The cumulative dollar amount that was actually spent during the anomaly.',
    ),
  ),
  'TotalExpectedSpend?': type(NullableNonNegativeDoubleSchema).and(
    type('unknown').describe(
      'The cumulative dollar amount that was expected to be spent during the anomaly. It is calculated using advanced machine learning models to determine the typical spending pattern based on historical data for a customer.',
    ),
  ),
  'TotalImpactPercentage?': type(NullableNonNegativeDoubleSchema).and(
    type('unknown').describe(
      'The cumulative percentage difference between the total actual spend and total expected spend. It is calculated as <code>(TotalImpact / TotalExpectedSpend) * 100</code>. When <code>TotalExpectedSpend</code> is zero, this field is omitted. Expected spend can be zero in situations such as when you start to use a service for the first time.',
    ),
  ),
}).describe('The dollar value of the anomaly. ')

export type Impact = typeof ImpactSchema.infer

export const AnomalyFeedbackTypeSchema = type("'YES' | 'NO' | 'PLANNED_ACTIVITY'")

export type AnomalyFeedbackType = typeof AnomalyFeedbackTypeSchema.infer

export const AnomalySchema = type({
  AnomalyId: type(GenericStringSchema).and(
    type('unknown').describe('The unique identifier for the anomaly. '),
  ),
  'AnomalyStartDate?': type(YearMonthDaySchema).and(
    type('unknown').describe('The first day the anomaly is detected. '),
  ),
  'AnomalyEndDate?': type(YearMonthDaySchema).and(
    type('unknown').describe('The last day the anomaly is detected. '),
  ),
  'DimensionValue?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The dimension for the anomaly (for example, an Amazon Web Service in a service monitor). ',
    ),
  ),
  'RootCauses?': type(RootCausesSchema).and(
    type('unknown').describe('The list of identified root causes for the anomaly. '),
  ),
  AnomalyScore: type(AnomalyScoreSchema).and(
    type('unknown').describe('The latest and maximum score for the anomaly. '),
  ),
  Impact: type(ImpactSchema).and(type('unknown').describe('The dollar impact for the anomaly. ')),
  MonitorArn: type(GenericStringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) for the cost monitor that generated this anomaly. ',
    ),
  ),
  'Feedback?': type(AnomalyFeedbackTypeSchema).and(
    type('unknown').describe('The feedback value. '),
  ),
}).describe(
  'An unusual cost pattern. This consists of the detailed metadata and the current status of the anomaly object. ',
)

export type Anomaly = typeof AnomalySchema.infer

export const AnomaliesSchema = type(AnomalySchema).array()

export type Anomalies = typeof AnomaliesSchema.infer

export const NextPageTokenSchema = type('string')
  .and(/[\S\s]*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 8192 || ctx.mustBe('at most 8192 characters'))

export type NextPageToken = typeof NextPageTokenSchema.infer

export const GetAnomaliesResponseSchema = type({
  Anomalies: type(AnomaliesSchema).and(type('unknown').describe('A list of cost anomalies. ')),
  'NextPageToken?': type(NextPageTokenSchema).and(
    type('unknown').describe(
      'The token to retrieve the next set of results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size. ',
    ),
  ),
})

export type GetAnomaliesResponse = typeof GetAnomaliesResponseSchema.infer

export const AnomalyDateIntervalSchema = type({
  StartDate: type(YearMonthDaySchema).and(
    type('unknown').describe('The first date an anomaly was observed. '),
  ),
  'EndDate?': type(YearMonthDaySchema).and(
    type('unknown').describe('The last date an anomaly was observed. '),
  ),
}).describe('The time period for an anomaly. ')

export type AnomalyDateInterval = typeof AnomalyDateIntervalSchema.infer

export const NumericOperatorSchema = type(
  "'EQUAL' | 'GREATER_THAN_OR_EQUAL' | 'LESS_THAN_OR_EQUAL' | 'GREATER_THAN' | 'LESS_THAN' | 'BETWEEN'",
)

export type NumericOperator = typeof NumericOperatorSchema.infer

export const TotalImpactFilterSchema = type({
  NumericOperator: type(NumericOperatorSchema).and(
    type('unknown').describe("The comparing value that's used in the filter. "),
  ),
  StartValue: type(GenericDoubleSchema).and(
    type('unknown').describe("The lower bound dollar value that's used in the filter. "),
  ),
  'EndValue?': type(GenericDoubleSchema).and(
    type('unknown').describe("The upper bound dollar value that's used in the filter. "),
  ),
}).describe('Filters cost anomalies based on the total impact. ')

export type TotalImpactFilter = typeof TotalImpactFilterSchema.infer

export const PageSizeSchema = type('number.integer')

export type PageSize = typeof PageSizeSchema.infer

export const GetAnomaliesRequestSchema = type({
  'MonitorArn?': type(GenericStringSchema).and(
    type('unknown').describe(
      'Retrieves all of the cost anomalies detected for a specific cost anomaly monitor Amazon Resource Name (ARN). ',
    ),
  ),
  DateInterval: type(AnomalyDateIntervalSchema).and(
    type('unknown').describe(
      'Assigns the start and end dates for retrieving cost anomalies. The returned anomaly object will have an <code>AnomalyEndDate</code> in the specified time range. ',
    ),
  ),
  'Feedback?': type(AnomalyFeedbackTypeSchema).and(
    type('unknown').describe(
      'Filters anomaly results by the feedback field on the anomaly object. ',
    ),
  ),
  'TotalImpact?': type(TotalImpactFilterSchema).and(
    type('unknown').describe(
      'Filters anomaly results by the total impact field on the anomaly object. For example, you can filter anomalies <code>GREATER_THAN 200.00</code> to retrieve anomalies, with an estimated dollar impact greater than 200. ',
    ),
  ),
  'NextPageToken?': type(NextPageTokenSchema).and(
    type('unknown').describe(
      'The token to retrieve the next set of results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size. ',
    ),
  ),
  'MaxResults?': type(PageSizeSchema).and(
    type('unknown').describe('The number of entries a paginated response contains. '),
  ),
})

export type GetAnomaliesRequest = typeof GetAnomaliesRequestSchema.infer

export const InvalidNextTokenExceptionSchema = type('unknown')

export type InvalidNextTokenException = typeof InvalidNextTokenExceptionSchema.infer

export const AnomalyMonitorsSchema = type(AnomalyMonitorSchema).array()

export type AnomalyMonitors = typeof AnomalyMonitorsSchema.infer

export const GetAnomalyMonitorsResponseSchema = type({
  AnomalyMonitors: type(AnomalyMonitorsSchema).and(
    type('unknown').describe(
      'A list of cost anomaly monitors that includes the detailed metadata for each monitor. ',
    ),
  ),
  'NextPageToken?': type(NextPageTokenSchema).and(
    type('unknown').describe(
      'The token to retrieve the next set of results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size. ',
    ),
  ),
})

export type GetAnomalyMonitorsResponse = typeof GetAnomalyMonitorsResponseSchema.infer

export const GetAnomalyMonitorsRequestSchema = type({
  'MonitorArnList?': type(ValuesSchema).and(
    type('unknown').describe('A list of cost anomaly monitor ARNs. '),
  ),
  'NextPageToken?': type(NextPageTokenSchema).and(
    type('unknown').describe(
      'The token to retrieve the next set of results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size. ',
    ),
  ),
  'MaxResults?': type(PageSizeSchema).and(
    type('unknown').describe('The number of entries that a paginated response contains. '),
  ),
})

export type GetAnomalyMonitorsRequest = typeof GetAnomalyMonitorsRequestSchema.infer

export const AnomalySubscriptionsSchema = type(AnomalySubscriptionSchema).array()

export type AnomalySubscriptions = typeof AnomalySubscriptionsSchema.infer

export const GetAnomalySubscriptionsResponseSchema = type({
  AnomalySubscriptions: type(AnomalySubscriptionsSchema).and(
    type('unknown').describe(
      'A list of cost anomaly subscriptions that includes the detailed metadata for each one. ',
    ),
  ),
  'NextPageToken?': type(NextPageTokenSchema).and(
    type('unknown').describe(
      'The token to retrieve the next set of results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size. ',
    ),
  ),
})

export type GetAnomalySubscriptionsResponse = typeof GetAnomalySubscriptionsResponseSchema.infer

export const GetAnomalySubscriptionsRequestSchema = type({
  'SubscriptionArnList?': type(ValuesSchema).and(
    type('unknown').describe('A list of cost anomaly subscription ARNs. '),
  ),
  'MonitorArn?': type(GenericStringSchema).and(
    type('unknown').describe('Cost anomaly monitor ARNs. '),
  ),
  'NextPageToken?': type(NextPageTokenSchema).and(
    type('unknown').describe(
      'The token to retrieve the next set of results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size. ',
    ),
  ),
  'MaxResults?': type(PageSizeSchema).and(
    type('unknown').describe('The number of entries a paginated response contains. '),
  ),
})

export type GetAnomalySubscriptionsRequest = typeof GetAnomalySubscriptionsRequestSchema.infer

export const GroupDefinitionTypeSchema = type("'DIMENSION' | 'TAG' | 'COST_CATEGORY'")

export type GroupDefinitionType = typeof GroupDefinitionTypeSchema.infer

export const GroupDefinitionKeySchema = type('string')
  .and(/[\S\s]*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type GroupDefinitionKey = typeof GroupDefinitionKeySchema.infer

export const GroupDefinitionSchema = type({
  'Type?': type(GroupDefinitionTypeSchema).and(
    type('unknown').describe('The string that represents the type of group.'),
  ),
  'Key?': type(GroupDefinitionKeySchema).and(
    type('unknown').describe('The string that represents a key for a specified group.'),
  ),
}).describe(
  'Represents a group when you specify a group by criteria or in the response to a query with a specific grouping.',
)

export type GroupDefinition = typeof GroupDefinitionSchema.infer

export const GroupDefinitionsSchema = type(GroupDefinitionSchema).array()

export type GroupDefinitions = typeof GroupDefinitionsSchema.infer

export const DateIntervalSchema = type({
  Start: type(YearMonthDaySchema).and(
    type('unknown').describe(
      'The beginning of the time period. The start date is inclusive. For example, if <code>start</code> is <code>2017-01-01</code>, Amazon Web Services retrieves cost and usage data starting at <code>2017-01-01</code> up to the end date. The start date must be equal to or no later than the current date to avoid a validation error.',
    ),
  ),
  End: type(YearMonthDaySchema).and(
    type('unknown').describe(
      'The end of the time period. The end date is exclusive. For example, if <code>end</code> is <code>2017-05-01</code>, Amazon Web Services retrieves cost and usage data from the start date up to, but not including, <code>2017-05-01</code>.',
    ),
  ),
}).describe('The time period of the request. ')

export type DateInterval = typeof DateIntervalSchema.infer

export const MetricAmountSchema = type('string')

export type MetricAmount = typeof MetricAmountSchema.infer

export const MetricUnitSchema = type('string')

export type MetricUnit = typeof MetricUnitSchema.infer

export const MetricValueSchema = type({
  'Amount?': type(MetricAmountSchema).and(
    type('unknown').describe('The actual number that represents the metric.'),
  ),
  'Unit?': type(MetricUnitSchema).and(
    type('unknown').describe('The unit that the metric is given in.'),
  ),
}).describe('The aggregated value for a metric.')

export type MetricValue = typeof MetricValueSchema.infer

export const MetricsSchema = type({ '[string]': MetricValueSchema })

export type Metrics = typeof MetricsSchema.infer

export const KeySchema = type('string')

export type Key = typeof KeySchema.infer

export const KeysSchema = type(KeySchema).array()

export type Keys = typeof KeysSchema.infer

export const GroupSchema = type({
  'Keys?': type(KeysSchema).and(
    type('unknown').describe('The keys that are included in this group.'),
  ),
  'Metrics?': type(MetricsSchema).and(
    type('unknown').describe('The metrics that are included in this group.'),
  ),
}).describe('One level of grouped data in the results.')

export type Group = typeof GroupSchema.infer

export const GroupsSchema = type(GroupSchema).array()

export type Groups = typeof GroupsSchema.infer

export const EstimatedSchema = type('boolean')

export type Estimated = typeof EstimatedSchema.infer

export const ResultByTimeSchema = type({
  'TimePeriod?': type(DateIntervalSchema).and(
    type('unknown').describe('The time period that the result covers.'),
  ),
  'Total?': type(MetricsSchema).and(
    type('unknown').describe('The total amount of cost or usage accrued during the time period.'),
  ),
  'Groups?': type(GroupsSchema).and(
    type('unknown').describe('The groups that this time period includes.'),
  ),
  'Estimated?': type(EstimatedSchema).and(
    type('unknown').describe('Determines whether the result is estimated.'),
  ),
}).describe("The result that's associated with a time period.")

export type ResultByTime = typeof ResultByTimeSchema.infer

export const ResultsByTimeSchema = type(ResultByTimeSchema).array()

export type ResultsByTime = typeof ResultsByTimeSchema.infer

export const AttributeValueSchema = type('string')

export type AttributeValue = typeof AttributeValueSchema.infer

export const AttributesSchema = type({ '[string]': AttributeValueSchema })

export type Attributes = typeof AttributesSchema.infer

export const DimensionValuesWithAttributesSchema = type({
  'Value?': type(ValueSchema).and(
    type('unknown').describe('The value of a dimension with a specific attribute.'),
  ),
  'Attributes?': type(AttributesSchema).and(
    type('unknown').describe('The attribute that applies to a specific <code>Dimension</code>.'),
  ),
}).describe(
  'The metadata of a specific type that you can use to filter and group your results. You can use <code>GetDimensionValues</code> to find specific values.',
)

export type DimensionValuesWithAttributes = typeof DimensionValuesWithAttributesSchema.infer

export const DimensionValuesWithAttributesListSchema = type(
  DimensionValuesWithAttributesSchema,
).array()

export type DimensionValuesWithAttributesList = typeof DimensionValuesWithAttributesListSchema.infer

export const GetCostAndUsageResponseSchema = type({
  'NextPageToken?': type(NextPageTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of retrievable results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size.',
    ),
  ),
  'GroupDefinitions?': type(GroupDefinitionsSchema).and(
    type('unknown').describe(
      'The groups that are specified by the <code>Filter</code> or <code>GroupBy</code> parameters in the request.',
    ),
  ),
  'ResultsByTime?': type(ResultsByTimeSchema).and(
    type('unknown').describe("The time period that's covered by the results in the response."),
  ),
  'DimensionValueAttributes?': type(DimensionValuesWithAttributesListSchema).and(
    type('unknown').describe(
      'The attributes that apply to a specific dimension value. For example, if the value is a linked account, the attribute is that account name.',
    ),
  ),
})

export type GetCostAndUsageResponse = typeof GetCostAndUsageResponseSchema.infer

export const GranularitySchema = type("'DAILY' | 'MONTHLY' | 'HOURLY'")

export type Granularity = typeof GranularitySchema.infer

export const MetricNameSchema = type('string')
  .and(/[\S\s]*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type MetricName = typeof MetricNameSchema.infer

export const MetricNamesSchema = type(MetricNameSchema).array()

export type MetricNames = typeof MetricNamesSchema.infer

export const GetCostAndUsageRequestSchema = type({
  TimePeriod: type(DateIntervalSchema).and(
    type('unknown').describe(
      'Sets the start date and end date for retrieving Amazon Web Services costs. The start date is inclusive, but the end date is exclusive. For example, if <code>start</code> is <code>2017-01-01</code> and <code>end</code> is <code>2017-05-01</code>, then the cost and usage data is retrieved from <code>2017-01-01</code> up to and including <code>2017-04-30</code> but not including <code>2017-05-01</code>.',
    ),
  ),
  Granularity: type(GranularitySchema).and(
    type('unknown').describe(
      "Sets the Amazon Web Services cost granularity to <code>MONTHLY</code> or <code>DAILY</code>, or <code>HOURLY</code>. If <code>Granularity</code> isn't set, the response object doesn't include the <code>Granularity</code>, either <code>MONTHLY</code> or <code>DAILY</code>, or <code>HOURLY</code>. ",
    ),
  ),
  'Filter?': type(ExpressionSchema).and(
    type('unknown').describe(
      '<p>Filters Amazon Web Services costs by different dimensions. For example, you can specify <code>SERVICE</code> and <code>LINKED_ACCOUNT</code> and get the costs that are associated with that account\'s usage of that service. You can nest <code>Expression</code> objects to define any combination of dimension filters. For more information, see <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_Expression.html">Expression</a>. </p> <p>Valid values for <code>MatchOptions</code> for <code>Dimensions</code> are <code>EQUALS</code> and <code>CASE_SENSITIVE</code>.</p> <p>Valid values for <code>MatchOptions</code> for <code>CostCategories</code> and <code>Tags</code> are <code>EQUALS</code>, <code>ABSENT</code>, and <code>CASE_SENSITIVE</code>. Default values are <code>EQUALS</code> and <code>CASE_SENSITIVE</code>.</p>',
    ),
  ),
  Metrics: type(MetricNamesSchema).and(
    type('unknown').describe(
      '<p>Which metrics are returned in the query. For more information about blended and unblended rates, see <a href="http://aws.amazon.com/premiumsupport/knowledge-center/blended-rates-intro/">Why does the "blended" annotation appear on some line items in my bill?</a>. </p> <p>Valid values are <code>AmortizedCost</code>, <code>BlendedCost</code>, <code>NetAmortizedCost</code>, <code>NetUnblendedCost</code>, <code>NormalizedUsageAmount</code>, <code>UnblendedCost</code>, and <code>UsageQuantity</code>. </p> <note> <p>If you return the <code>UsageQuantity</code> metric, the service aggregates all usage numbers without taking into account the units. For example, if you aggregate <code>usageQuantity</code> across all of Amazon EC2, the results aren\'t meaningful because Amazon EC2 compute hours and data transfer are measured in different units (for example, hours and GB). To get more meaningful <code>UsageQuantity</code> metrics, filter by <code>UsageType</code> or <code>UsageTypeGroups</code>. </p> </note> <p> <code>Metrics</code> is required for <code>GetCostAndUsage</code> requests.</p>',
    ),
  ),
  'GroupBy?': type(GroupDefinitionsSchema).and(
    type('unknown').describe(
      '<p>You can group Amazon Web Services costs using up to two different groups, either dimensions, tag keys, cost categories, or any two group by types.</p> <p>Valid values for the <code>DIMENSION</code> type are <code>AZ</code>, <code>INSTANCE_TYPE</code>, <code>LEGAL_ENTITY_NAME</code>, <code>INVOICING_ENTITY</code>, <code>LINKED_ACCOUNT</code>, <code>OPERATION</code>, <code>PLATFORM</code>, <code>PURCHASE_TYPE</code>, <code>SERVICE</code>, <code>TENANCY</code>, <code>RECORD_TYPE</code>, and <code>USAGE_TYPE</code>.</p> <p>When you group by the <code>TAG</code> type and include a valid tag key, you get all tag values, including empty strings.</p>',
    ),
  ),
  'NextPageToken?': type(NextPageTokenSchema).and(
    type('unknown').describe(
      'The token to retrieve the next set of results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size.',
    ),
  ),
})

export type GetCostAndUsageRequest = typeof GetCostAndUsageRequestSchema.infer

export const BillExpirationExceptionSchema = type('unknown')

export type BillExpirationException = typeof BillExpirationExceptionSchema.infer

export const DataUnavailableExceptionSchema = type('unknown')

export type DataUnavailableException = typeof DataUnavailableExceptionSchema.infer

export const RequestChangedExceptionSchema = type('unknown')

export type RequestChangedException = typeof RequestChangedExceptionSchema.infer

export const GetCostAndUsageWithResourcesResponseSchema = type({
  'NextPageToken?': type(NextPageTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of retrievable results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size.',
    ),
  ),
  'GroupDefinitions?': type(GroupDefinitionsSchema).and(
    type('unknown').describe(
      'The groups that are specified by the <code>Filter</code> or <code>GroupBy</code> parameters in the request.',
    ),
  ),
  'ResultsByTime?': type(ResultsByTimeSchema).and(
    type('unknown').describe("The time period that's covered by the results in the response."),
  ),
  'DimensionValueAttributes?': type(DimensionValuesWithAttributesListSchema).and(
    type('unknown').describe(
      'The attributes that apply to a specific dimension value. For example, if the value is a linked account, the attribute is that account name.',
    ),
  ),
})

export type GetCostAndUsageWithResourcesResponse =
  typeof GetCostAndUsageWithResourcesResponseSchema.infer

export const GetCostAndUsageWithResourcesRequestSchema = type({
  TimePeriod: type(DateIntervalSchema).and(
    type('unknown').describe(
      'Sets the start and end dates for retrieving Amazon Web Services costs. The range must be within the last 14 days (the start date cannot be earlier than 14 days ago). The start date is inclusive, but the end date is exclusive. For example, if <code>start</code> is <code>2017-01-01</code> and <code>end</code> is <code>2017-05-01</code>, then the cost and usage data is retrieved from <code>2017-01-01</code> up to and including <code>2017-04-30</code> but not including <code>2017-05-01</code>.',
    ),
  ),
  Granularity: type(GranularitySchema).and(
    type('unknown').describe(
      "Sets the Amazon Web Services cost granularity to <code>MONTHLY</code>, <code>DAILY</code>, or <code>HOURLY</code>. If <code>Granularity</code> isn't set, the response object doesn't include the <code>Granularity</code>, <code>MONTHLY</code>, <code>DAILY</code>, or <code>HOURLY</code>. ",
    ),
  ),
  Filter: type(ExpressionSchema).and(
    type('unknown').describe(
      '<p>Filters Amazon Web Services costs by different dimensions. For example, you can specify <code>SERVICE</code> and <code>LINKED_ACCOUNT</code> and get the costs that are associated with that account\'s usage of that service. You can nest <code>Expression</code> objects to define any combination of dimension filters. For more information, see <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_Expression.html">Expression</a>. </p> <p>The <code>GetCostAndUsageWithResources</code> operation requires that you either group by or filter by a <code>ResourceId</code>. It requires the <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_Expression.html">Expression</a> <code>"SERVICE = Amazon Elastic Compute Cloud - Compute"</code> in the filter.</p> <p>Valid values for <code>MatchOptions</code> for <code>Dimensions</code> are <code>EQUALS</code> and <code>CASE_SENSITIVE</code>.</p> <p>Valid values for <code>MatchOptions</code> for <code>CostCategories</code> and <code>Tags</code> are <code>EQUALS</code>, <code>ABSENT</code>, and <code>CASE_SENSITIVE</code>. Default values are <code>EQUALS</code> and <code>CASE_SENSITIVE</code>.</p>',
    ),
  ),
  'Metrics?': type(MetricNamesSchema).and(
    type('unknown').describe(
      '<p>Which metrics are returned in the query. For more information about blended and unblended rates, see <a href="http://aws.amazon.com/premiumsupport/knowledge-center/blended-rates-intro/">Why does the "blended" annotation appear on some line items in my bill?</a>. </p> <p>Valid values are <code>AmortizedCost</code>, <code>BlendedCost</code>, <code>NetAmortizedCost</code>, <code>NetUnblendedCost</code>, <code>NormalizedUsageAmount</code>, <code>UnblendedCost</code>, and <code>UsageQuantity</code>. </p> <note> <p>If you return the <code>UsageQuantity</code> metric, the service aggregates all usage numbers without taking the units into account. For example, if you aggregate <code>usageQuantity</code> across all of Amazon EC2, the results aren\'t meaningful because Amazon EC2 compute hours and data transfer are measured in different units (for example, hour or GB). To get more meaningful <code>UsageQuantity</code> metrics, filter by <code>UsageType</code> or <code>UsageTypeGroups</code>. </p> </note> <p> <code>Metrics</code> is required for <code>GetCostAndUsageWithResources</code> requests.</p>',
    ),
  ),
  'GroupBy?': type(GroupDefinitionsSchema).and(
    type('unknown').describe(
      'You can group Amazon Web Services costs using up to two different groups: <code>DIMENSION</code>, <code>TAG</code>, <code>COST_CATEGORY</code>.',
    ),
  ),
  'NextPageToken?': type(NextPageTokenSchema).and(
    type('unknown').describe(
      'The token to retrieve the next set of results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size.',
    ),
  ),
})

export type GetCostAndUsageWithResourcesRequest =
  typeof GetCostAndUsageWithResourcesRequestSchema.infer

export const CostCategoryNamesListSchema = type(CostCategoryNameSchema).array()

export type CostCategoryNamesList = typeof CostCategoryNamesListSchema.infer

export const CostCategoryValuesListSchema = type(CostCategoryValueSchema).array()

export type CostCategoryValuesList = typeof CostCategoryValuesListSchema.infer

export const GetCostCategoriesResponseSchema = type({
  'NextPageToken?': type(NextPageTokenSchema).and(
    type('unknown').describe(
      'If the number of objects that are still available for retrieval exceeds the quota, Amazon Web Services returns a NextPageToken value in the response. To retrieve the next batch of objects, provide the marker from the prior call in your next request.',
    ),
  ),
  'CostCategoryNames?': type(CostCategoryNamesListSchema).and(
    type('unknown').describe('The names of the Cost Categories.'),
  ),
  'CostCategoryValues?': type(CostCategoryValuesListSchema).and(
    type('unknown').describe(
      "<p>The Cost Category values.</p> <p>If the <code>CostCategoryName</code> key isn't specified in the request, the <code>CostCategoryValues</code> fields aren't returned. </p>",
    ),
  ),
  ReturnSize: type(PageSizeSchema).and(
    type('unknown').describe('The number of objects that are returned.'),
  ),
  TotalSize: type(PageSizeSchema).and(type('unknown').describe('The total number of objects.')),
})

export type GetCostCategoriesResponse = typeof GetCostCategoriesResponseSchema.infer

export const SearchStringSchema = type('string')
  .and(/[\S\s]*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type SearchString = typeof SearchStringSchema.infer

export const SortDefinitionKeySchema = type('string')
  .and(/[\S\s]*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type SortDefinitionKey = typeof SortDefinitionKeySchema.infer

export const SortOrderSchema = type("'ASCENDING' | 'DESCENDING'")

export type SortOrder = typeof SortOrderSchema.infer

export const SortDefinitionSchema = type({
  Key: type(SortDefinitionKeySchema).and(
    type('unknown').describe("The key that's used to sort the data."),
  ),
  'SortOrder?': type(SortOrderSchema).and(
    type('unknown').describe("The order that's used to sort the data."),
  ),
}).describe('The details for how to sort the data.')

export type SortDefinition = typeof SortDefinitionSchema.infer

export const SortDefinitionsSchema = type(SortDefinitionSchema).array()

export type SortDefinitions = typeof SortDefinitionsSchema.infer

export const MaxResultsSchema = type('number.integer >= 1')

export type MaxResults = typeof MaxResultsSchema.infer

export const GetCostCategoriesRequestSchema = type({
  'SearchString?': type(SearchStringSchema).and(
    type('unknown').describe(
      "<p>The value that you want to search the filter values for.</p> <p>If you don't specify a <code>CostCategoryName</code>, <code>SearchString</code> is used to filter Cost Category names that match the <code>SearchString</code> pattern. If you specify a <code>CostCategoryName</code>, <code>SearchString</code> is used to filter Cost Category values that match the <code>SearchString</code> pattern.</p>",
    ),
  ),
  TimePeriod: DateIntervalSchema,
  'CostCategoryName?': CostCategoryNameSchema,
  'Filter?': ExpressionSchema,
  'SortBy?': type(SortDefinitionsSchema).and(
    type('unknown').describe(
      "<p>The value that you sort the data by.</p> <p>The key represents the cost and usage metrics. The following values are supported:</p> <ul> <li> <p> <code>BlendedCost</code> </p> </li> <li> <p> <code>UnblendedCost</code> </p> </li> <li> <p> <code>AmortizedCost</code> </p> </li> <li> <p> <code>NetAmortizedCost</code> </p> </li> <li> <p> <code>NetUnblendedCost</code> </p> </li> <li> <p> <code>UsageQuantity</code> </p> </li> <li> <p> <code>NormalizedUsageAmount</code> </p> </li> </ul> <p>The supported key values for the <code>SortOrder</code> value are <code>ASCENDING</code> and <code>DESCENDING</code>.</p> <p>When you use the <code>SortBy</code> value, the <code>NextPageToken</code> and <code>SearchString</code> key values aren't supported.</p>",
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      "<p>This field is only used when the <code>SortBy</code> value is provided in the request.</p> <p>The maximum number of objects that are returned for this request. If <code>MaxResults</code> isn't specified with the <code>SortBy</code> value, the request returns 1000 results as the default value for this parameter.</p> <p>For <code>GetCostCategories</code>, MaxResults has an upper quota of 1000.</p>",
    ),
  ),
  'NextPageToken?': type(NextPageTokenSchema).and(
    type('unknown').describe(
      'If the number of objects that are still available for retrieval exceeds the quota, Amazon Web Services returns a NextPageToken value in the response. To retrieve the next batch of objects, provide the NextPageToken from the previous call in your next request.',
    ),
  ),
})

export type GetCostCategoriesRequest = typeof GetCostCategoriesRequestSchema.infer

export const ForecastResultSchema = type({
  'TimePeriod?': type(DateIntervalSchema).and(
    type('unknown').describe('The period of time that the forecast covers.'),
  ),
  'MeanValue?': type(GenericStringSchema).and(
    type('unknown').describe('The mean value of the forecast.'),
  ),
  'PredictionIntervalLowerBound?': type(GenericStringSchema).and(
    type('unknown').describe('The lower limit for the prediction interval. '),
  ),
  'PredictionIntervalUpperBound?': type(GenericStringSchema).and(
    type('unknown').describe('The upper limit for the prediction interval. '),
  ),
}).describe("The forecast that's created for your query.")

export type ForecastResult = typeof ForecastResultSchema.infer

export const ForecastResultsByTimeSchema = type(ForecastResultSchema).array()

export type ForecastResultsByTime = typeof ForecastResultsByTimeSchema.infer

export const GetCostForecastResponseSchema = type({
  'Total?': type(MetricValueSchema).and(
    type('unknown').describe(
      'How much you are forecasted to spend over the forecast period, in <code>USD</code>.',
    ),
  ),
  'ForecastResultsByTime?': type(ForecastResultsByTimeSchema).and(
    type('unknown').describe(
      'The forecasts for your query, in order. For <code>DAILY</code> forecasts, this is a list of days. For <code>MONTHLY</code> forecasts, this is a list of months.',
    ),
  ),
})

export type GetCostForecastResponse = typeof GetCostForecastResponseSchema.infer

export const MetricSchema = type(
  "'BLENDED_COST' | 'UNBLENDED_COST' | 'AMORTIZED_COST' | 'NET_UNBLENDED_COST' | 'NET_AMORTIZED_COST' | 'USAGE_QUANTITY' | 'NORMALIZED_USAGE_AMOUNT'",
)

export type Metric = typeof MetricSchema.infer

export const PredictionIntervalLevelSchema = type('number.integer >= 51 & number.integer <= 99')

export type PredictionIntervalLevel = typeof PredictionIntervalLevelSchema.infer

export const GetCostForecastRequestSchema = type({
  TimePeriod: type(DateIntervalSchema).and(
    type('unknown').describe(
      'The period of time that you want the forecast to cover. The start date must be equal to or no later than the current date to avoid a validation error.',
    ),
  ),
  Metric: type(MetricSchema).and(
    type('unknown').describe(
      '<p>Which metric Cost Explorer uses to create your forecast. For more information about blended and unblended rates, see <a href="http://aws.amazon.com/premiumsupport/knowledge-center/blended-rates-intro/">Why does the "blended" annotation appear on some line items in my bill?</a>. </p> <p>Valid values for a <code>GetCostForecast</code> call are the following:</p> <ul> <li> <p>AMORTIZED_COST</p> </li> <li> <p>BLENDED_COST</p> </li> <li> <p>NET_AMORTIZED_COST</p> </li> <li> <p>NET_UNBLENDED_COST</p> </li> <li> <p>UNBLENDED_COST</p> </li> </ul>',
    ),
  ),
  Granularity: type(GranularitySchema).and(
    type('unknown').describe(
      '<p>How granular you want the forecast to be. You can get 3 months of <code>DAILY</code> forecasts or 12 months of <code>MONTHLY</code> forecasts.</p> <p>The <code>GetCostForecast</code> operation supports only <code>DAILY</code> and <code>MONTHLY</code> granularities.</p>',
    ),
  ),
  'Filter?': type(ExpressionSchema).and(
    type('unknown').describe(
      '<p>The filters that you want to use to filter your forecast. The <code>GetCostForecast</code> API supports filtering by the following dimensions:</p> <ul> <li> <p> <code>AZ</code> </p> </li> <li> <p> <code>INSTANCE_TYPE</code> </p> </li> <li> <p> <code>LINKED_ACCOUNT</code> </p> </li> <li> <p> <code>LINKED_ACCOUNT_NAME</code> </p> </li> <li> <p> <code>OPERATION</code> </p> </li> <li> <p> <code>PURCHASE_TYPE</code> </p> </li> <li> <p> <code>REGION</code> </p> </li> <li> <p> <code>SERVICE</code> </p> </li> <li> <p> <code>USAGE_TYPE</code> </p> </li> <li> <p> <code>USAGE_TYPE_GROUP</code> </p> </li> <li> <p> <code>RECORD_TYPE</code> </p> </li> <li> <p> <code>OPERATING_SYSTEM</code> </p> </li> <li> <p> <code>TENANCY</code> </p> </li> <li> <p> <code>SCOPE</code> </p> </li> <li> <p> <code>PLATFORM</code> </p> </li> <li> <p> <code>SUBSCRIPTION_ID</code> </p> </li> <li> <p> <code>LEGAL_ENTITY_NAME</code> </p> </li> <li> <p> <code>DEPLOYMENT_OPTION</code> </p> </li> <li> <p> <code>DATABASE_ENGINE</code> </p> </li> <li> <p> <code>INSTANCE_TYPE_FAMILY</code> </p> </li> <li> <p> <code>BILLING_ENTITY</code> </p> </li> <li> <p> <code>RESERVATION_ID</code> </p> </li> <li> <p> <code>SAVINGS_PLAN_ARN</code> </p> </li> </ul>',
    ),
  ),
  'PredictionIntervalLevel?': type(PredictionIntervalLevelSchema).and(
    type('unknown').describe(
      'Cost Explorer always returns the mean forecast as a single point. You can request a prediction interval around the mean by specifying a confidence level. The higher the confidence level, the more confident Cost Explorer is about the actual value falling in the prediction interval. Higher confidence levels result in wider prediction intervals.',
    ),
  ),
})

export type GetCostForecastRequest = typeof GetCostForecastRequestSchema.infer

export const GetDimensionValuesResponseSchema = type({
  DimensionValues: type(DimensionValuesWithAttributesListSchema).and(
    type('unknown').describe(
      '<p>The filters that you used to filter your request. Some dimensions are available only for a specific context.</p> <p>If you set the context to <code>COST_AND_USAGE</code>, you can use the following dimensions for searching:</p> <ul> <li> <p>AZ - The Availability Zone. An example is <code>us-east-1a</code>.</p> </li> <li> <p>DATABASE_ENGINE - The Amazon Relational Database Service database. Examples are Aurora or MySQL.</p> </li> <li> <p>INSTANCE_TYPE - The type of Amazon EC2 instance. An example is <code>m4.xlarge</code>.</p> </li> <li> <p>LEGAL_ENTITY_NAME - The name of the organization that sells you Amazon Web Services services, such as Amazon Web Services.</p> </li> <li> <p>LINKED_ACCOUNT - The description in the attribute map that includes the full name of the member account. The value field contains the Amazon Web Services ID of the member account.</p> </li> <li> <p>OPERATING_SYSTEM - The operating system. Examples are Windows or Linux.</p> </li> <li> <p>OPERATION - The action performed. Examples include <code>RunInstance</code> and <code>CreateBucket</code>.</p> </li> <li> <p>PLATFORM - The Amazon EC2 operating system. Examples are Windows or Linux.</p> </li> <li> <p>PURCHASE_TYPE - The reservation type of the purchase to which this usage is related. Examples include On-Demand Instances and Standard Reserved Instances.</p> </li> <li> <p>SERVICE - The Amazon Web Services service such as Amazon DynamoDB.</p> </li> <li> <p>USAGE_TYPE - The type of usage. An example is DataTransfer-In-Bytes. The response for the <code>GetDimensionValues</code> operation includes a unit attribute. Examples include GB and Hrs.</p> </li> <li> <p>USAGE_TYPE_GROUP - The grouping of common usage types. An example is Amazon EC2: CloudWatch – Alarms. The response for this operation includes a unit attribute.</p> </li> <li> <p>RECORD_TYPE - The different types of charges such as RI fees, usage costs, tax refunds, and credits.</p> </li> <li> <p>RESOURCE_ID - The unique identifier of the resource. ResourceId is an opt-in feature only available for last 14 days for EC2-Compute Service. You can opt-in by enabling <code>Hourly</code> and <code>Resource Level Data</code> in Cost Management Console preferences.</p> </li> </ul> <p>If you set the context to <code>RESERVATIONS</code>, you can use the following dimensions for searching:</p> <ul> <li> <p>AZ - The Availability Zone. An example is <code>us-east-1a</code>.</p> </li> <li> <p>CACHE_ENGINE - The Amazon ElastiCache operating system. Examples are Windows or Linux.</p> </li> <li> <p>DEPLOYMENT_OPTION - The scope of Amazon Relational Database Service deployments. Valid values are <code>SingleAZ</code> and <code>MultiAZ</code>.</p> </li> <li> <p>INSTANCE_TYPE - The type of Amazon EC2 instance. An example is <code>m4.xlarge</code>.</p> </li> <li> <p>LINKED_ACCOUNT - The description in the attribute map that includes the full name of the member account. The value field contains the Amazon Web Services ID of the member account.</p> </li> <li> <p>PLATFORM - The Amazon EC2 operating system. Examples are Windows or Linux.</p> </li> <li> <p>REGION - The Amazon Web Services Region.</p> </li> <li> <p>SCOPE (Utilization only) - The scope of a Reserved Instance (RI). Values are regional or a single Availability Zone.</p> </li> <li> <p>TAG (Coverage only) - The tags that are associated with a Reserved Instance (RI).</p> </li> <li> <p>TENANCY - The tenancy of a resource. Examples are shared or dedicated.</p> </li> </ul> <p>If you set the context to <code>SAVINGS_PLANS</code>, you can use the following dimensions for searching:</p> <ul> <li> <p>SAVINGS_PLANS_TYPE - Type of Savings Plans (EC2 Instance or Compute)</p> </li> <li> <p>PAYMENT_OPTION - Payment option for the given Savings Plans (for example, All Upfront)</p> </li> <li> <p>REGION - The Amazon Web Services Region.</p> </li> <li> <p>INSTANCE_TYPE_FAMILY - The family of instances (For example, <code>m5</code>)</p> </li> <li> <p>LINKED_ACCOUNT - The description in the attribute map that includes the full name of the member account. The value field contains the Amazon Web Services ID of the member account.</p> </li> <li> <p>SAVINGS_PLAN_ARN - The unique identifier for your Savings Plan</p> </li> </ul>',
    ),
  ),
  ReturnSize: type(PageSizeSchema).and(
    type('unknown').describe(
      'The number of results that Amazon Web Services returned at one time.',
    ),
  ),
  TotalSize: type(PageSizeSchema).and(
    type('unknown').describe('The total number of search results.'),
  ),
  'NextPageToken?': type(NextPageTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of retrievable results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size.',
    ),
  ),
})

export type GetDimensionValuesResponse = typeof GetDimensionValuesResponseSchema.infer

export const ContextSchema = type("'COST_AND_USAGE' | 'RESERVATIONS' | 'SAVINGS_PLANS'")

export type Context = typeof ContextSchema.infer

export const GetDimensionValuesRequestSchema = type({
  'SearchString?': type(SearchStringSchema).and(
    type('unknown').describe('The value that you want to search the filter values for.'),
  ),
  TimePeriod: type(DateIntervalSchema).and(
    type('unknown').describe(
      'The start date and end date for retrieving the dimension values. The start date is inclusive, but the end date is exclusive. For example, if <code>start</code> is <code>2017-01-01</code> and <code>end</code> is <code>2017-05-01</code>, then the cost and usage data is retrieved from <code>2017-01-01</code> up to and including <code>2017-04-30</code> but not including <code>2017-05-01</code>.',
    ),
  ),
  Dimension: type(DimensionSchema).and(
    type('unknown').describe(
      'The name of the dimension. Each <code>Dimension</code> is available for a different <code>Context</code>. For more information, see <code>Context</code>. <code>LINK_ACCOUNT_NAME</code> and <code>SERVICE_CODE</code> can only be used in <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/AAPI_CostCategoryRule.html">CostCategoryRule</a>. ',
    ),
  ),
  'Context?': type(ContextSchema).and(
    type('unknown').describe(
      "<p>The context for the call to <code>GetDimensionValues</code>. This can be <code>RESERVATIONS</code> or <code>COST_AND_USAGE</code>. The default value is <code>COST_AND_USAGE</code>. If the context is set to <code>RESERVATIONS</code>, the resulting dimension values can be used in the <code>GetReservationUtilization</code> operation. If the context is set to <code>COST_AND_USAGE</code>, the resulting dimension values can be used in the <code>GetCostAndUsage</code> operation.</p> <p>If you set the context to <code>COST_AND_USAGE</code>, you can use the following dimensions for searching:</p> <ul> <li> <p>AZ - The Availability Zone. An example is <code>us-east-1a</code>.</p> </li> <li> <p>BILLING_ENTITY - The Amazon Web Services seller that your account is with. Possible values are the following:</p> <p>- Amazon Web Services(Amazon Web Services): The entity that sells Amazon Web Services.</p> <p>- AISPL (Amazon Internet Services Pvt. Ltd.): The local Indian entity that's an acting reseller for Amazon Web Services in India.</p> <p>- Amazon Web Services Marketplace: The entity that supports the sale of solutions that are built on Amazon Web Services by third-party software providers.</p> </li> <li> <p>CACHE_ENGINE - The Amazon ElastiCache operating system. Examples are Windows or Linux.</p> </li> <li> <p>DEPLOYMENT_OPTION - The scope of Amazon Relational Database Service deployments. Valid values are <code>SingleAZ</code> and <code>MultiAZ</code>.</p> </li> <li> <p>DATABASE_ENGINE - The Amazon Relational Database Service database. Examples are Aurora or MySQL.</p> </li> <li> <p>INSTANCE_TYPE - The type of Amazon EC2 instance. An example is <code>m4.xlarge</code>.</p> </li> <li> <p>INSTANCE_TYPE_FAMILY - A family of instance types optimized to fit different use cases. Examples are <code>Compute Optimized</code> (for example, <code>C4</code>, <code>C5</code>, <code>C6g</code>, and <code>C7g</code>), <code>Memory Optimization</code> (for example, <code>R4</code>, <code>R5n</code>, <code>R5b</code>, and <code>R6g</code>).</p> </li> <li> <p>INVOICING_ENTITY - The name of the entity that issues the Amazon Web Services invoice.</p> </li> <li> <p>LEGAL_ENTITY_NAME - The name of the organization that sells you Amazon Web Services services, such as Amazon Web Services.</p> </li> <li> <p>LINKED_ACCOUNT - The description in the attribute map that includes the full name of the member account. The value field contains the Amazon Web Services ID of the member account.</p> </li> <li> <p>OPERATING_SYSTEM - The operating system. Examples are Windows or Linux.</p> </li> <li> <p>OPERATION - The action performed. Examples include <code>RunInstance</code> and <code>CreateBucket</code>.</p> </li> <li> <p>PLATFORM - The Amazon EC2 operating system. Examples are Windows or Linux.</p> </li> <li> <p>PURCHASE_TYPE - The reservation type of the purchase that this usage is related to. Examples include On-Demand Instances and Standard Reserved Instances.</p> </li> <li> <p>RESERVATION_ID - The unique identifier for an Amazon Web Services Reservation Instance.</p> </li> <li> <p>SAVINGS_PLAN_ARN - The unique identifier for your Savings Plans.</p> </li> <li> <p>SAVINGS_PLANS_TYPE - Type of Savings Plans (EC2 Instance or Compute).</p> </li> <li> <p>SERVICE - The Amazon Web Services service such as Amazon DynamoDB.</p> </li> <li> <p>TENANCY - The tenancy of a resource. Examples are shared or dedicated.</p> </li> <li> <p>USAGE_TYPE - The type of usage. An example is DataTransfer-In-Bytes. The response for the <code>GetDimensionValues</code> operation includes a unit attribute. Examples include GB and Hrs.</p> </li> <li> <p>USAGE_TYPE_GROUP - The grouping of common usage types. An example is Amazon EC2: CloudWatch – Alarms. The response for this operation includes a unit attribute.</p> </li> <li> <p>REGION - The Amazon Web Services Region.</p> </li> <li> <p>RECORD_TYPE - The different types of charges such as Reserved Instance (RI) fees, usage costs, tax refunds, and credits.</p> </li> <li> <p>RESOURCE_ID - The unique identifier of the resource. ResourceId is an opt-in feature only available for last 14 days for EC2-Compute Service.</p> </li> </ul> <p>If you set the context to <code>RESERVATIONS</code>, you can use the following dimensions for searching:</p> <ul> <li> <p>AZ - The Availability Zone. An example is <code>us-east-1a</code>.</p> </li> <li> <p>CACHE_ENGINE - The Amazon ElastiCache operating system. Examples are Windows or Linux.</p> </li> <li> <p>DEPLOYMENT_OPTION - The scope of Amazon Relational Database Service deployments. Valid values are <code>SingleAZ</code> and <code>MultiAZ</code>.</p> </li> <li> <p>INSTANCE_TYPE - The type of Amazon EC2 instance. An example is <code>m4.xlarge</code>.</p> </li> <li> <p>LINKED_ACCOUNT - The description in the attribute map that includes the full name of the member account. The value field contains the Amazon Web Services ID of the member account.</p> </li> <li> <p>PLATFORM - The Amazon EC2 operating system. Examples are Windows or Linux.</p> </li> <li> <p>REGION - The Amazon Web Services Region.</p> </li> <li> <p>SCOPE (Utilization only) - The scope of a Reserved Instance (RI). Values are regional or a single Availability Zone.</p> </li> <li> <p>TAG (Coverage only) - The tags that are associated with a Reserved Instance (RI).</p> </li> <li> <p>TENANCY - The tenancy of a resource. Examples are shared or dedicated.</p> </li> </ul> <p>If you set the context to <code>SAVINGS_PLANS</code>, you can use the following dimensions for searching:</p> <ul> <li> <p>SAVINGS_PLANS_TYPE - Type of Savings Plans (EC2 Instance or Compute)</p> </li> <li> <p>PAYMENT_OPTION - The payment option for the given Savings Plans (for example, All Upfront)</p> </li> <li> <p>REGION - The Amazon Web Services Region.</p> </li> <li> <p>INSTANCE_TYPE_FAMILY - The family of instances (For example, <code>m5</code>)</p> </li> <li> <p>LINKED_ACCOUNT - The description in the attribute map that includes the full name of the member account. The value field contains the Amazon Web Services ID of the member account.</p> </li> <li> <p>SAVINGS_PLAN_ARN - The unique identifier for your Savings Plans.</p> </li> </ul>",
    ),
  ),
  'Filter?': ExpressionSchema,
  'SortBy?': type(SortDefinitionsSchema).and(
    type('unknown').describe(
      "<p>The value that you want to sort the data by.</p> <p>The key represents cost and usage metrics. The following values are supported:</p> <ul> <li> <p> <code>BlendedCost</code> </p> </li> <li> <p> <code>UnblendedCost</code> </p> </li> <li> <p> <code>AmortizedCost</code> </p> </li> <li> <p> <code>NetAmortizedCost</code> </p> </li> <li> <p> <code>NetUnblendedCost</code> </p> </li> <li> <p> <code>UsageQuantity</code> </p> </li> <li> <p> <code>NormalizedUsageAmount</code> </p> </li> </ul> <p>The supported values for the <code>SortOrder</code> key are <code>ASCENDING</code> or <code>DESCENDING</code>.</p> <p>When you specify a <code>SortBy</code> paramater, the context must be <code>COST_AND_USAGE</code>. Further, when using <code>SortBy</code>, <code>NextPageToken</code> and <code>SearchString</code> aren't supported.</p>",
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      "<p>This field is only used when SortBy is provided in the request. The maximum number of objects that are returned for this request. If MaxResults isn't specified with SortBy, the request returns 1000 results as the default value for this parameter.</p> <p>For <code>GetDimensionValues</code>, MaxResults has an upper limit of 1000.</p>",
    ),
  ),
  'NextPageToken?': type(NextPageTokenSchema).and(
    type('unknown').describe(
      'The token to retrieve the next set of results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size.',
    ),
  ),
})

export type GetDimensionValuesRequest = typeof GetDimensionValuesRequestSchema.infer

export const OnDemandHoursSchema = type('string')

export type OnDemandHours = typeof OnDemandHoursSchema.infer

export const ReservedHoursSchema = type('string')

export type ReservedHours = typeof ReservedHoursSchema.infer

export const TotalRunningHoursSchema = type('string')

export type TotalRunningHours = typeof TotalRunningHoursSchema.infer

export const CoverageHoursPercentageSchema = type('string')

export type CoverageHoursPercentage = typeof CoverageHoursPercentageSchema.infer

export const CoverageHoursSchema = type({
  'OnDemandHours?': type(OnDemandHoursSchema).and(
    type('unknown').describe(
      'The number of instance running hours that On-Demand Instances covered.',
    ),
  ),
  'ReservedHours?': type(ReservedHoursSchema).and(
    type('unknown').describe('The number of instance running hours that reservations covered.'),
  ),
  'TotalRunningHours?': type(TotalRunningHoursSchema).and(
    type('unknown').describe('The total instance usage, in hours.'),
  ),
  'CoverageHoursPercentage?': type(CoverageHoursPercentageSchema).and(
    type('unknown').describe('The percentage of instance hours that a reservation covered.'),
  ),
}).describe('How long a running instance either used a reservation or was On-Demand.')

export type CoverageHours = typeof CoverageHoursSchema.infer

export const OnDemandNormalizedUnitsSchema = type('string')

export type OnDemandNormalizedUnits = typeof OnDemandNormalizedUnitsSchema.infer

export const ReservedNormalizedUnitsSchema = type('string')

export type ReservedNormalizedUnits = typeof ReservedNormalizedUnitsSchema.infer

export const TotalRunningNormalizedUnitsSchema = type('string')

export type TotalRunningNormalizedUnits = typeof TotalRunningNormalizedUnitsSchema.infer

export const CoverageNormalizedUnitsPercentageSchema = type('string')

export type CoverageNormalizedUnitsPercentage = typeof CoverageNormalizedUnitsPercentageSchema.infer

export const CoverageNormalizedUnitsSchema = type({
  'OnDemandNormalizedUnits?': type(OnDemandNormalizedUnitsSchema).and(
    type('unknown').describe(
      'The number of normalized units that are covered by On-Demand Instances instead of a reservation.',
    ),
  ),
  'ReservedNormalizedUnits?': type(ReservedNormalizedUnitsSchema).and(
    type('unknown').describe('The number of normalized units that a reservation covers.'),
  ),
  'TotalRunningNormalizedUnits?': type(TotalRunningNormalizedUnitsSchema).and(
    type('unknown').describe('The total number of normalized units that you used.'),
  ),
  'CoverageNormalizedUnitsPercentage?': type(CoverageNormalizedUnitsPercentageSchema).and(
    type('unknown').describe(
      'The percentage of your used instance normalized units that a reservation covers.',
    ),
  ),
}).describe(
  '<p>The amount of instance usage, in normalized units. You can use normalized units to see your EC2 usage for multiple sizes of instances in a uniform way. For example, suppose that you run an xlarge instance and a 2xlarge instance. If you run both instances for the same amount of time, the 2xlarge instance uses twice as much of your reservation as the xlarge instance, even though both instances show only one instance-hour. When you use normalized units instead of instance-hours, the xlarge instance used 8 normalized units, and the 2xlarge instance used 16 normalized units.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ri-modifying.html">Modifying Reserved Instances</a> in the <i>Amazon Elastic Compute Cloud User Guide for Linux Instances</i>.</p>',
)

export type CoverageNormalizedUnits = typeof CoverageNormalizedUnitsSchema.infer

export const OnDemandCostSchema = type('string')

export type OnDemandCost = typeof OnDemandCostSchema.infer

export const CoverageCostSchema = type({
  'OnDemandCost?': type(OnDemandCostSchema).and(
    type('unknown').describe('How much an On-Demand Instance costs.'),
  ),
}).describe('How much it costs to run an instance.')

export type CoverageCost = typeof CoverageCostSchema.infer

export const CoverageSchema = type({
  'CoverageHours?': type(CoverageHoursSchema).and(
    type('unknown').describe(
      'The amount of instance usage that the reservation covered, in hours.',
    ),
  ),
  'CoverageNormalizedUnits?': type(CoverageNormalizedUnitsSchema).and(
    type('unknown').describe(
      'The amount of instance usage that the reservation covered, in normalized units.',
    ),
  ),
  'CoverageCost?': type(CoverageCostSchema).and(
    type('unknown').describe('The amount of cost that the reservation covered.'),
  ),
}).describe('The amount of instance usage that a reservation covered.')

export type Coverage = typeof CoverageSchema.infer

export const ReservationCoverageGroupSchema = type({
  'Attributes?': type(AttributesSchema).and(
    type('unknown').describe('The attributes for this group of reservations.'),
  ),
  'Coverage?': type(CoverageSchema).and(
    type('unknown').describe('How much instance usage this group of reservations covered.'),
  ),
}).describe('A group of reservations that share a set of attributes.')

export type ReservationCoverageGroup = typeof ReservationCoverageGroupSchema.infer

export const ReservationCoverageGroupsSchema = type(ReservationCoverageGroupSchema).array()

export type ReservationCoverageGroups = typeof ReservationCoverageGroupsSchema.infer

export const CoverageByTimeSchema = type({
  'TimePeriod?': type(DateIntervalSchema).and(
    type('unknown').describe('The period that this coverage was used over.'),
  ),
  'Groups?': type(ReservationCoverageGroupsSchema).and(
    type('unknown').describe('The groups of instances that the reservation covered.'),
  ),
  'Total?': type(CoverageSchema).and(
    type('unknown').describe('The total reservation coverage, in hours.'),
  ),
}).describe('Reservation coverage for a specified period, in hours.')

export type CoverageByTime = typeof CoverageByTimeSchema.infer

export const CoveragesByTimeSchema = type(CoverageByTimeSchema).array()

export type CoveragesByTime = typeof CoveragesByTimeSchema.infer

export const GetReservationCoverageResponseSchema = type({
  CoveragesByTime: type(CoveragesByTimeSchema).and(
    type('unknown').describe('The amount of time that your reservations covered.'),
  ),
  'Total?': type(CoverageSchema).and(
    type('unknown').describe('The total amount of instance usage that a reservation covered.'),
  ),
  'NextPageToken?': type(NextPageTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of retrievable results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size.',
    ),
  ),
})

export type GetReservationCoverageResponse = typeof GetReservationCoverageResponseSchema.infer

export const GetReservationCoverageRequestSchema = type({
  TimePeriod: type(DateIntervalSchema).and(
    type('unknown').describe(
      'The start and end dates of the period that you want to retrieve data about reservation coverage for. You can retrieve data for a maximum of 13 months: the last 12 months and the current month. The start date is inclusive, but the end date is exclusive. For example, if <code>start</code> is <code>2017-01-01</code> and <code>end</code> is <code>2017-05-01</code>, then the cost and usage data is retrieved from <code>2017-01-01</code> up to and including <code>2017-04-30</code> but not including <code>2017-05-01</code>. ',
    ),
  ),
  'GroupBy?': type(GroupDefinitionsSchema).and(
    type('unknown').describe(
      '<p>You can group the data by the following attributes:</p> <ul> <li> <p>AZ</p> </li> <li> <p>CACHE_ENGINE</p> </li> <li> <p>DATABASE_ENGINE</p> </li> <li> <p>DEPLOYMENT_OPTION</p> </li> <li> <p>INSTANCE_TYPE</p> </li> <li> <p>INVOICING_ENTITY</p> </li> <li> <p>LINKED_ACCOUNT</p> </li> <li> <p>OPERATING_SYSTEM</p> </li> <li> <p>PLATFORM</p> </li> <li> <p>REGION</p> </li> <li> <p>TENANCY</p> </li> </ul>',
    ),
  ),
  'Granularity?': type(GranularitySchema).and(
    type('unknown').describe(
      "<p>The granularity of the Amazon Web Services cost data for the reservation. Valid values are <code>MONTHLY</code> and <code>DAILY</code>.</p> <p>If <code>GroupBy</code> is set, <code>Granularity</code> can't be set. If <code>Granularity</code> isn't set, the response object doesn't include <code>Granularity</code>, either <code>MONTHLY</code> or <code>DAILY</code>.</p> <p>The <code>GetReservationCoverage</code> operation supports only <code>DAILY</code> and <code>MONTHLY</code> granularities.</p>",
    ),
  ),
  'Filter?': type(ExpressionSchema).and(
    type('unknown').describe(
      '<p>Filters utilization data by dimensions. You can filter by the following dimensions:</p> <ul> <li> <p>AZ</p> </li> <li> <p>CACHE_ENGINE</p> </li> <li> <p>DATABASE_ENGINE</p> </li> <li> <p>DEPLOYMENT_OPTION</p> </li> <li> <p>INSTANCE_TYPE</p> </li> <li> <p>LINKED_ACCOUNT</p> </li> <li> <p>OPERATING_SYSTEM</p> </li> <li> <p>PLATFORM</p> </li> <li> <p>REGION</p> </li> <li> <p>SERVICE</p> </li> <li> <p>TAG</p> </li> <li> <p>TENANCY</p> </li> </ul> <p> <code>GetReservationCoverage</code> uses the same <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_Expression.html">Expression</a> object as the other operations, but only <code>AND</code> is supported among each dimension. You can nest only one level deep. If there are multiple values for a dimension, they are OR\'d together.</p> <p>If you don\'t provide a <code>SERVICE</code> filter, Cost Explorer defaults to EC2.</p> <p>Cost category is also supported.</p>',
    ),
  ),
  'Metrics?': type(MetricNamesSchema).and(
    type('unknown').describe(
      '<p>The measurement that you want your reservation coverage reported in.</p> <p>Valid values are <code>Hour</code>, <code>Unit</code>, and <code>Cost</code>. You can use multiple values in a request.</p>',
    ),
  ),
  'NextPageToken?': type(NextPageTokenSchema).and(
    type('unknown').describe(
      'The token to retrieve the next set of results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size.',
    ),
  ),
  'SortBy?': type(SortDefinitionSchema).and(
    type('unknown').describe(
      '<p>The value by which you want to sort the data.</p> <p>The following values are supported for <code>Key</code>:</p> <ul> <li> <p> <code>OnDemandCost</code> </p> </li> <li> <p> <code>CoverageHoursPercentage</code> </p> </li> <li> <p> <code>OnDemandHours</code> </p> </li> <li> <p> <code>ReservedHours</code> </p> </li> <li> <p> <code>TotalRunningHours</code> </p> </li> <li> <p> <code>CoverageNormalizedUnitsPercentage</code> </p> </li> <li> <p> <code>OnDemandNormalizedUnits</code> </p> </li> <li> <p> <code>ReservedNormalizedUnits</code> </p> </li> <li> <p> <code>TotalRunningNormalizedUnits</code> </p> </li> <li> <p> <code>Time</code> </p> </li> </ul> <p>Supported values for <code>SortOrder</code> are <code>ASCENDING</code> or <code>DESCENDING</code>.</p>',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of objects that you returned for this request. If more objects are available, in the response, Amazon Web Services provides a NextPageToken value that you can use in a subsequent call to get the next batch of objects.',
    ),
  ),
}).describe(
  'You can use the following request parameters to query for how much of your instance usage a reservation covered.',
)

export type GetReservationCoverageRequest = typeof GetReservationCoverageRequestSchema.infer

export const ReservationPurchaseRecommendationMetadataSchema = type({
  'RecommendationId?': type(GenericStringSchema).and(
    type('unknown').describe('The ID for this specific recommendation.'),
  ),
  'GenerationTimestamp?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The timestamp for when Amazon Web Services made this recommendation.',
    ),
  ),
}).describe(
  'Information about this specific recommendation, such as the timestamp for when Amazon Web Services made a specific recommendation.',
)

export type ReservationPurchaseRecommendationMetadata =
  typeof ReservationPurchaseRecommendationMetadataSchema.infer

export const AccountScopeSchema = type("'PAYER' | 'LINKED'")

export type AccountScope = typeof AccountScopeSchema.infer

export const LookbackPeriodInDaysSchema = type("'SEVEN_DAYS' | 'THIRTY_DAYS' | 'SIXTY_DAYS'")

export type LookbackPeriodInDays = typeof LookbackPeriodInDaysSchema.infer

export const TermInYearsSchema = type("'ONE_YEAR' | 'THREE_YEARS'")

export type TermInYears = typeof TermInYearsSchema.infer

export const PaymentOptionSchema = type(
  "'NO_UPFRONT' | 'PARTIAL_UPFRONT' | 'ALL_UPFRONT' | 'LIGHT_UTILIZATION' | 'MEDIUM_UTILIZATION' | 'HEAVY_UTILIZATION'",
)

export type PaymentOption = typeof PaymentOptionSchema.infer

export const OfferingClassSchema = type("'STANDARD' | 'CONVERTIBLE'")

export type OfferingClass = typeof OfferingClassSchema.infer

export const EC2SpecificationSchema = type({
  'OfferingClass?': type(OfferingClassSchema).and(
    type('unknown').describe(
      'Indicates whether you want a recommendation for standard or convertible reservations.',
    ),
  ),
}).describe(
  'The Amazon EC2 hardware specifications that you want Amazon Web Services to provide recommendations for.',
)

export type EC2Specification = typeof EC2SpecificationSchema.infer

export const ServiceSpecificationSchema = type({
  'EC2Specification?': type(EC2SpecificationSchema).and(
    type('unknown').describe(
      'The Amazon EC2 hardware specifications that you want Amazon Web Services to provide recommendations for.',
    ),
  ),
}).describe('Hardware specifications for the service that you want recommendations for.')

export type ServiceSpecification = typeof ServiceSpecificationSchema.infer

export const GenericBooleanSchema = type('boolean')

export type GenericBoolean = typeof GenericBooleanSchema.infer

export const EC2InstanceDetailsSchema = type({
  'Family?': type(GenericStringSchema).and(
    type('unknown').describe('The instance family of the recommended reservation.'),
  ),
  'InstanceType?': type(GenericStringSchema).and(
    type('unknown').describe('The type of instance that Amazon Web Services recommends.'),
  ),
  'Region?': type(GenericStringSchema).and(
    type('unknown').describe('The Amazon Web Services Region of the recommended reservation.'),
  ),
  'AvailabilityZone?': type(GenericStringSchema).and(
    type('unknown').describe('The Availability Zone of the recommended reservation.'),
  ),
  'Platform?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The platform of the recommended reservation. The platform is the specific combination of operating system, license model, and software on an instance.',
    ),
  ),
  'Tenancy?': type(GenericStringSchema).and(
    type('unknown').describe(
      'Determines whether the recommended reservation is dedicated or shared.',
    ),
  ),
  'CurrentGeneration?': type(GenericBooleanSchema).and(
    type('unknown').describe(
      'Determines whether the recommendation is for a current-generation instance. ',
    ),
  ),
  'SizeFlexEligible?': type(GenericBooleanSchema).and(
    type('unknown').describe('Determines whether the recommended reservation is size flexible.'),
  ),
}).describe(
  'Details about the Amazon EC2 instances that Amazon Web Services recommends that you purchase.',
)

export type EC2InstanceDetails = typeof EC2InstanceDetailsSchema.infer

export const RDSInstanceDetailsSchema = type({
  'Family?': type(GenericStringSchema).and(
    type('unknown').describe('The instance family of the recommended reservation.'),
  ),
  'InstanceType?': type(GenericStringSchema).and(
    type('unknown').describe('The type of instance that Amazon Web Services recommends.'),
  ),
  'Region?': type(GenericStringSchema).and(
    type('unknown').describe('The Amazon Web Services Region of the recommended reservation.'),
  ),
  'DatabaseEngine?': type(GenericStringSchema).and(
    type('unknown').describe('The database engine that the recommended reservation supports.'),
  ),
  'DatabaseEdition?': type(GenericStringSchema).and(
    type('unknown').describe('The database edition that the recommended reservation supports.'),
  ),
  'DeploymentOption?': type(GenericStringSchema).and(
    type('unknown').describe(
      'Determines whether the recommendation is for a reservation in a single Availability Zone or a reservation with a backup in a second Availability Zone.',
    ),
  ),
  'LicenseModel?': type(GenericStringSchema).and(
    type('unknown').describe('The license model that the recommended reservation supports.'),
  ),
  'CurrentGeneration?': type(GenericBooleanSchema).and(
    type('unknown').describe(
      'Determines whether the recommendation is for a current-generation instance. ',
    ),
  ),
  'SizeFlexEligible?': type(GenericBooleanSchema).and(
    type('unknown').describe('Determines whether the recommended reservation is size flexible.'),
  ),
}).describe(
  'Details about the Amazon RDS instances that Amazon Web Services recommends that you purchase.',
)

export type RDSInstanceDetails = typeof RDSInstanceDetailsSchema.infer

export const RedshiftInstanceDetailsSchema = type({
  'Family?': type(GenericStringSchema).and(
    type('unknown').describe('The instance family of the recommended reservation.'),
  ),
  'NodeType?': type(GenericStringSchema).and(
    type('unknown').describe('The type of node that Amazon Web Services recommends.'),
  ),
  'Region?': type(GenericStringSchema).and(
    type('unknown').describe('The Amazon Web Services Region of the recommended reservation.'),
  ),
  'CurrentGeneration?': type(GenericBooleanSchema).and(
    type('unknown').describe(
      'Determines whether the recommendation is for a current-generation instance.',
    ),
  ),
  'SizeFlexEligible?': type(GenericBooleanSchema).and(
    type('unknown').describe('Determines whether the recommended reservation is size flexible.'),
  ),
}).describe(
  'Details about the Amazon Redshift instances that Amazon Web Services recommends that you purchase.',
)

export type RedshiftInstanceDetails = typeof RedshiftInstanceDetailsSchema.infer

export const ElastiCacheInstanceDetailsSchema = type({
  'Family?': type(GenericStringSchema).and(
    type('unknown').describe('The instance family of the recommended reservation.'),
  ),
  'NodeType?': type(GenericStringSchema).and(
    type('unknown').describe('The type of node that Amazon Web Services recommends.'),
  ),
  'Region?': type(GenericStringSchema).and(
    type('unknown').describe('The Amazon Web Services Region of the recommended reservation.'),
  ),
  'ProductDescription?': type(GenericStringSchema).and(
    type('unknown').describe('The description of the recommended reservation.'),
  ),
  'CurrentGeneration?': type(GenericBooleanSchema).and(
    type('unknown').describe(
      'Determines whether the recommendation is for a current generation instance.',
    ),
  ),
  'SizeFlexEligible?': type(GenericBooleanSchema).and(
    type('unknown').describe('Determines whether the recommended reservation is size flexible.'),
  ),
}).describe(
  'Details about the Amazon ElastiCache instances that Amazon Web Services recommends that you purchase.',
)

export type ElastiCacheInstanceDetails = typeof ElastiCacheInstanceDetailsSchema.infer

export const ESInstanceDetailsSchema = type({
  'InstanceClass?': type(GenericStringSchema).and(
    type('unknown').describe('The class of instance that Amazon Web Services recommends.'),
  ),
  'InstanceSize?': type(GenericStringSchema).and(
    type('unknown').describe('The size of instance that Amazon Web Services recommends.'),
  ),
  'Region?': type(GenericStringSchema).and(
    type('unknown').describe('The Amazon Web Services Region of the recommended reservation.'),
  ),
  'CurrentGeneration?': type(GenericBooleanSchema).and(
    type('unknown').describe(
      'Determines whether the recommendation is for a current-generation instance.',
    ),
  ),
  'SizeFlexEligible?': type(GenericBooleanSchema).and(
    type('unknown').describe('Determines whether the recommended reservation is size flexible.'),
  ),
}).describe(
  'Details about the Amazon OpenSearch Service instances that Amazon Web Services recommends that you purchase.',
)

export type ESInstanceDetails = typeof ESInstanceDetailsSchema.infer

export const InstanceDetailsSchema = type({
  'EC2InstanceDetails?': type(EC2InstanceDetailsSchema).and(
    type('unknown').describe(
      'The Amazon EC2 instances that Amazon Web Services recommends that you purchase.',
    ),
  ),
  'RDSInstanceDetails?': type(RDSInstanceDetailsSchema).and(
    type('unknown').describe(
      'The Amazon RDS instances that Amazon Web Services recommends that you purchase.',
    ),
  ),
  'RedshiftInstanceDetails?': type(RedshiftInstanceDetailsSchema).and(
    type('unknown').describe(
      'The Amazon Redshift instances that Amazon Web Services recommends that you purchase.',
    ),
  ),
  'ElastiCacheInstanceDetails?': type(ElastiCacheInstanceDetailsSchema).and(
    type('unknown').describe(
      'The ElastiCache instances that Amazon Web Services recommends that you purchase.',
    ),
  ),
  'ESInstanceDetails?': type(ESInstanceDetailsSchema).and(
    type('unknown').describe(
      'The Amazon OpenSearch Service instances that Amazon Web Services recommends that you purchase.',
    ),
  ),
}).describe('Details about the instances that Amazon Web Services recommends that you purchase.')

export type InstanceDetails = typeof InstanceDetailsSchema.infer

export const ReservationPurchaseRecommendationDetailSchema = type({
  'AccountId?': type(GenericStringSchema).and(
    type('unknown').describe('The account that this Reserved Instance (RI) recommendation is for.'),
  ),
  'InstanceDetails?': type(InstanceDetailsSchema).and(
    type('unknown').describe(
      'Details about the instances that Amazon Web Services recommends that you purchase.',
    ),
  ),
  'RecommendedNumberOfInstancesToPurchase?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The number of instances that Amazon Web Services recommends that you purchase.',
    ),
  ),
  'RecommendedNormalizedUnitsToPurchase?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The number of normalized units that Amazon Web Services recommends that you purchase.',
    ),
  ),
  'MinimumNumberOfInstancesUsedPerHour?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The minimum number of instances that you used in an hour during the historical period. Amazon Web Services uses this to calculate your recommended reservation purchases.',
    ),
  ),
  'MinimumNormalizedUnitsUsedPerHour?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The minimum number of normalized units that you used in an hour during the historical period. Amazon Web Services uses this to calculate your recommended reservation purchases.',
    ),
  ),
  'MaximumNumberOfInstancesUsedPerHour?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The maximum number of instances that you used in an hour during the historical period. Amazon Web Services uses this to calculate your recommended reservation purchases.',
    ),
  ),
  'MaximumNormalizedUnitsUsedPerHour?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The maximum number of normalized units that you used in an hour during the historical period. Amazon Web Services uses this to calculate your recommended reservation purchases.',
    ),
  ),
  'AverageNumberOfInstancesUsedPerHour?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The average number of instances that you used in an hour during the historical period. Amazon Web Services uses this to calculate your recommended reservation purchases.',
    ),
  ),
  'AverageNormalizedUnitsUsedPerHour?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The average number of normalized units that you used in an hour during the historical period. Amazon Web Services uses this to calculate your recommended reservation purchases.',
    ),
  ),
  'AverageUtilization?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The average utilization of your instances. Amazon Web Services uses this to calculate your recommended reservation purchases.',
    ),
  ),
  'EstimatedBreakEvenInMonths?': type(GenericStringSchema).and(
    type('unknown').describe(
      'How long Amazon Web Services estimates that it takes for this instance to start saving you money, in months.',
    ),
  ),
  'CurrencyCode?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The currency code that Amazon Web Services used to calculate the costs for this instance.',
    ),
  ),
  'EstimatedMonthlySavingsAmount?': type(GenericStringSchema).and(
    type('unknown').describe(
      'How much Amazon Web Services estimates that this specific recommendation might save you in a month.',
    ),
  ),
  'EstimatedMonthlySavingsPercentage?': type(GenericStringSchema).and(
    type('unknown').describe(
      'How much Amazon Web Services estimates that this specific recommendation might save you in a month, as a percentage of your overall costs.',
    ),
  ),
  'EstimatedMonthlyOnDemandCost?': type(GenericStringSchema).and(
    type('unknown').describe(
      'How much Amazon Web Services estimates that you spend on On-Demand Instances in a month.',
    ),
  ),
  'EstimatedReservationCostForLookbackPeriod?': type(GenericStringSchema).and(
    type('unknown').describe(
      'How much Amazon Web Services estimates that you might spend for all usage during the specified historical period if you had a reservation.',
    ),
  ),
  'UpfrontCost?': type(GenericStringSchema).and(
    type('unknown').describe('How much purchasing this instance costs you upfront.'),
  ),
  'RecurringStandardMonthlyCost?': type(GenericStringSchema).and(
    type('unknown').describe('How much purchasing this instance costs you on a monthly basis.'),
  ),
}).describe('Details about your recommended reservation purchase.')

export type ReservationPurchaseRecommendationDetail =
  typeof ReservationPurchaseRecommendationDetailSchema.infer

export const ReservationPurchaseRecommendationDetailsSchema = type(
  ReservationPurchaseRecommendationDetailSchema,
).array()

export type ReservationPurchaseRecommendationDetails =
  typeof ReservationPurchaseRecommendationDetailsSchema.infer

export const ReservationPurchaseRecommendationSummarySchema = type({
  'TotalEstimatedMonthlySavingsAmount?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The total amount that Amazon Web Services estimates that this recommendation could save you in a month.',
    ),
  ),
  'TotalEstimatedMonthlySavingsPercentage?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The total amount that Amazon Web Services estimates that this recommendation could save you in a month, as a percentage of your costs.',
    ),
  ),
  'CurrencyCode?': type(GenericStringSchema).and(
    type('unknown').describe('The currency code used for this recommendation.'),
  ),
}).describe(
  'A summary about this recommendation, such as the currency code, the amount that Amazon Web Services estimates that you could save, and the total amount of reservation to purchase.',
)

export type ReservationPurchaseRecommendationSummary =
  typeof ReservationPurchaseRecommendationSummarySchema.infer

export const ReservationPurchaseRecommendationSchema = type({
  'AccountScope?': type(AccountScopeSchema).and(
    type('unknown').describe(
      'The account scope that Amazon Web Services recommends that you purchase this instance for. For example, you can purchase this reservation for an entire organization in Amazon Web Services Organizations.',
    ),
  ),
  'LookbackPeriodInDays?': type(LookbackPeriodInDaysSchema).and(
    type('unknown').describe(
      'How many days of previous usage that Amazon Web Services considers when making this recommendation.',
    ),
  ),
  'TermInYears?': type(TermInYearsSchema).and(
    type('unknown').describe(
      'The term of the reservation that you want recommendations for, in years.',
    ),
  ),
  'PaymentOption?': type(PaymentOptionSchema).and(
    type('unknown').describe(
      'The payment option for the reservation (for example, <code>AllUpfront</code> or <code>NoUpfront</code>).',
    ),
  ),
  'ServiceSpecification?': type(ServiceSpecificationSchema).and(
    type('unknown').describe(
      'Hardware specifications for the service that you want recommendations for.',
    ),
  ),
  'RecommendationDetails?': type(ReservationPurchaseRecommendationDetailsSchema).and(
    type('unknown').describe('Details about the recommended purchases.'),
  ),
  'RecommendationSummary?': type(ReservationPurchaseRecommendationSummarySchema).and(
    type('unknown').describe('A summary about the recommended purchase.'),
  ),
}).describe('A specific reservation that Amazon Web Services recommends for purchase.')

export type ReservationPurchaseRecommendation = typeof ReservationPurchaseRecommendationSchema.infer

export const ReservationPurchaseRecommendationsSchema = type(
  ReservationPurchaseRecommendationSchema,
).array()

export type ReservationPurchaseRecommendations =
  typeof ReservationPurchaseRecommendationsSchema.infer

export const GetReservationPurchaseRecommendationResponseSchema = type({
  'Metadata?': type(ReservationPurchaseRecommendationMetadataSchema).and(
    type('unknown').describe(
      'Information about this specific recommendation call, such as the time stamp for when Cost Explorer generated this recommendation.',
    ),
  ),
  'Recommendations?': type(ReservationPurchaseRecommendationsSchema).and(
    type('unknown').describe('Recommendations for reservations to purchase.'),
  ),
  'NextPageToken?': type(NextPageTokenSchema).and(
    type('unknown').describe('The pagination token for the next set of retrievable results.'),
  ),
})

export type GetReservationPurchaseRecommendationResponse =
  typeof GetReservationPurchaseRecommendationResponseSchema.infer

export const GetReservationPurchaseRecommendationRequestSchema = type({
  'AccountId?': type(GenericStringSchema).and(
    type('unknown').describe("The account ID that's associated with the recommendation. "),
  ),
  Service: type(GenericStringSchema).and(
    type('unknown').describe('The specific service that you want recommendations for.'),
  ),
  'Filter?': ExpressionSchema,
  'AccountScope?': type(AccountScopeSchema).and(
    type('unknown').describe(
      'The account scope that you want your recommendations for. Amazon Web Services calculates recommendations including the management account and member accounts if the value is set to <code>PAYER</code>. If the value is <code>LINKED</code>, recommendations are calculated for individual member accounts only.',
    ),
  ),
  'LookbackPeriodInDays?': type(LookbackPeriodInDaysSchema).and(
    type('unknown').describe(
      'The number of previous days that you want Amazon Web Services to consider when it calculates your recommendations.',
    ),
  ),
  'TermInYears?': type(TermInYearsSchema).and(
    type('unknown').describe('The reservation term that you want recommendations for.'),
  ),
  'PaymentOption?': type(PaymentOptionSchema).and(
    type('unknown').describe('The reservation purchase option that you want recommendations for.'),
  ),
  'ServiceSpecification?': type(ServiceSpecificationSchema).and(
    type('unknown').describe(
      'The hardware specifications for the service instances that you want recommendations for, such as standard or convertible Amazon EC2 instances.',
    ),
  ),
  'PageSize?': type(NonNegativeIntegerSchema).and(
    type('unknown').describe(
      'The number of recommendations that you want returned in a single response object.',
    ),
  ),
  'NextPageToken?': type(NextPageTokenSchema).and(
    type('unknown').describe(
      'The pagination token that indicates the next set of results that you want to retrieve.',
    ),
  ),
})

export type GetReservationPurchaseRecommendationRequest =
  typeof GetReservationPurchaseRecommendationRequestSchema.infer

export const ReservationGroupKeySchema = type('string')

export type ReservationGroupKey = typeof ReservationGroupKeySchema.infer

export const ReservationGroupValueSchema = type('string')

export type ReservationGroupValue = typeof ReservationGroupValueSchema.infer

export const UtilizationPercentageSchema = type('string')

export type UtilizationPercentage = typeof UtilizationPercentageSchema.infer

export const UtilizationPercentageInUnitsSchema = type('string')

export type UtilizationPercentageInUnits = typeof UtilizationPercentageInUnitsSchema.infer

export const PurchasedHoursSchema = type('string')

export type PurchasedHours = typeof PurchasedHoursSchema.infer

export const PurchasedUnitsSchema = type('string')

export type PurchasedUnits = typeof PurchasedUnitsSchema.infer

export const TotalActualHoursSchema = type('string')

export type TotalActualHours = typeof TotalActualHoursSchema.infer

export const TotalActualUnitsSchema = type('string')

export type TotalActualUnits = typeof TotalActualUnitsSchema.infer

export const UnusedHoursSchema = type('string')

export type UnusedHours = typeof UnusedHoursSchema.infer

export const UnusedUnitsSchema = type('string')

export type UnusedUnits = typeof UnusedUnitsSchema.infer

export const OnDemandCostOfRIHoursUsedSchema = type('string')

export type OnDemandCostOfRIHoursUsed = typeof OnDemandCostOfRIHoursUsedSchema.infer

export const NetRISavingsSchema = type('string')

export type NetRISavings = typeof NetRISavingsSchema.infer

export const TotalPotentialRISavingsSchema = type('string')

export type TotalPotentialRISavings = typeof TotalPotentialRISavingsSchema.infer

export const AmortizedUpfrontFeeSchema = type('string')

export type AmortizedUpfrontFee = typeof AmortizedUpfrontFeeSchema.infer

export const AmortizedRecurringFeeSchema = type('string')

export type AmortizedRecurringFee = typeof AmortizedRecurringFeeSchema.infer

export const TotalAmortizedFeeSchema = type('string')

export type TotalAmortizedFee = typeof TotalAmortizedFeeSchema.infer

export const RICostForUnusedHoursSchema = type('string')

export type RICostForUnusedHours = typeof RICostForUnusedHoursSchema.infer

export const RealizedSavingsSchema = type('string')

export type RealizedSavings = typeof RealizedSavingsSchema.infer

export const UnrealizedSavingsSchema = type('string')

export type UnrealizedSavings = typeof UnrealizedSavingsSchema.infer

export const ReservationAggregatesSchema = type({
  'UtilizationPercentage?': type(UtilizationPercentageSchema).and(
    type('unknown').describe('The percentage of reservation time that you used.'),
  ),
  'UtilizationPercentageInUnits?': type(UtilizationPercentageInUnitsSchema).and(
    type('unknown').describe(
      "The percentage of Amazon EC2 reservation time that you used. It's converted to normalized units. Normalized units are available only for Amazon EC2 usage after November 11, 2017.",
    ),
  ),
  'PurchasedHours?': type(PurchasedHoursSchema).and(
    type('unknown').describe('How many reservation hours that you purchased.'),
  ),
  'PurchasedUnits?': type(PurchasedUnitsSchema).and(
    type('unknown').describe(
      "The number of Amazon EC2 reservation hours that you purchased. It's converted to normalized units. Normalized units are available only for Amazon EC2 usage after November 11, 2017.",
    ),
  ),
  'TotalActualHours?': type(TotalActualHoursSchema).and(
    type('unknown').describe('The total number of reservation hours that you used.'),
  ),
  'TotalActualUnits?': type(TotalActualUnitsSchema).and(
    type('unknown').describe(
      "The total number of Amazon EC2 reservation hours that you used. It's converted to normalized units. Normalized units are available only for Amazon EC2 usage after November 11, 2017.",
    ),
  ),
  'UnusedHours?': type(UnusedHoursSchema).and(
    type('unknown').describe("The number of reservation hours that you didn't use."),
  ),
  'UnusedUnits?': type(UnusedUnitsSchema).and(
    type('unknown').describe(
      "The number of Amazon EC2 reservation hours that you didn't use. It's converted to normalized units. Normalized units are available only for Amazon EC2 usage after November 11, 2017.",
    ),
  ),
  'OnDemandCostOfRIHoursUsed?': type(OnDemandCostOfRIHoursUsedSchema).and(
    type('unknown').describe('How much your reservation costs if charged On-Demand rates.'),
  ),
  'NetRISavings?': type(NetRISavingsSchema).and(
    type('unknown').describe(
      'How much you saved due to purchasing and utilizing reservation. Amazon Web Services calculates this by subtracting <code>TotalAmortizedFee</code> from <code>OnDemandCostOfRIHoursUsed</code>.',
    ),
  ),
  'TotalPotentialRISavings?': type(TotalPotentialRISavingsSchema).and(
    type('unknown').describe('How much you might save if you use your entire reservation.'),
  ),
  'AmortizedUpfrontFee?': type(AmortizedUpfrontFeeSchema).and(
    type('unknown').describe(
      "The upfront cost of your reservation. It's amortized over the reservation period.",
    ),
  ),
  'AmortizedRecurringFee?': type(AmortizedRecurringFeeSchema).and(
    type('unknown').describe(
      "The monthly cost of your reservation. It's amortized over the reservation period.",
    ),
  ),
  'TotalAmortizedFee?': type(TotalAmortizedFeeSchema).and(
    type('unknown').describe(
      "The total cost of your reservation. It's amortized over the reservation period.",
    ),
  ),
  'RICostForUnusedHours?': type(RICostForUnusedHoursSchema).and(
    type('unknown').describe('The cost of unused hours for your reservation.'),
  ),
  'RealizedSavings?': type(RealizedSavingsSchema).and(
    type('unknown').describe('The realized savings because of purchasing and using a reservation.'),
  ),
  'UnrealizedSavings?': type(UnrealizedSavingsSchema).and(
    type('unknown').describe(
      'The unrealized savings because of purchasing and using a reservation.',
    ),
  ),
}).describe('The aggregated numbers for your reservation usage.')

export type ReservationAggregates = typeof ReservationAggregatesSchema.infer

export const ReservationUtilizationGroupSchema = type({
  'Key?': type(ReservationGroupKeySchema).and(
    type('unknown').describe('The key for a specific reservation attribute.'),
  ),
  'Value?': type(ReservationGroupValueSchema).and(
    type('unknown').describe('The value of a specific reservation attribute.'),
  ),
  'Attributes?': type(AttributesSchema).and(
    type('unknown').describe('The attributes for this group of reservations.'),
  ),
  'Utilization?': type(ReservationAggregatesSchema).and(
    type('unknown').describe('How much you used this group of reservations.'),
  ),
}).describe('A group of reservations that share a set of attributes.')

export type ReservationUtilizationGroup = typeof ReservationUtilizationGroupSchema.infer

export const ReservationUtilizationGroupsSchema = type(ReservationUtilizationGroupSchema).array()

export type ReservationUtilizationGroups = typeof ReservationUtilizationGroupsSchema.infer

export const UtilizationByTimeSchema = type({
  'TimePeriod?': type(DateIntervalSchema).and(
    type('unknown').describe('The period of time that this utilization was used for.'),
  ),
  'Groups?': type(ReservationUtilizationGroupsSchema).and(
    type('unknown').describe('The groups that this utilization result uses.'),
  ),
  'Total?': type(ReservationAggregatesSchema).and(
    type('unknown').describe('The total number of reservation hours that were used.'),
  ),
}).describe('The amount of utilization, in hours.')

export type UtilizationByTime = typeof UtilizationByTimeSchema.infer

export const UtilizationsByTimeSchema = type(UtilizationByTimeSchema).array()

export type UtilizationsByTime = typeof UtilizationsByTimeSchema.infer

export const GetReservationUtilizationResponseSchema = type({
  UtilizationsByTime: type(UtilizationsByTimeSchema).and(
    type('unknown').describe('The amount of time that you used your Reserved Instances (RIs).'),
  ),
  'Total?': type(ReservationAggregatesSchema).and(
    type('unknown').describe(
      'The total amount of time that you used your Reserved Instances (RIs).',
    ),
  ),
  'NextPageToken?': type(NextPageTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of retrievable results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size.',
    ),
  ),
})

export type GetReservationUtilizationResponse = typeof GetReservationUtilizationResponseSchema.infer

export const GetReservationUtilizationRequestSchema = type({
  TimePeriod: type(DateIntervalSchema).and(
    type('unknown').describe(
      'Sets the start and end dates for retrieving Reserved Instance (RI) utilization. The start date is inclusive, but the end date is exclusive. For example, if <code>start</code> is <code>2017-01-01</code> and <code>end</code> is <code>2017-05-01</code>, then the cost and usage data is retrieved from <code>2017-01-01</code> up to and including <code>2017-04-30</code> but not including <code>2017-05-01</code>. ',
    ),
  ),
  'GroupBy?': type(GroupDefinitionsSchema).and(
    type('unknown').describe('Groups only by <code>SUBSCRIPTION_ID</code>. Metadata is included.'),
  ),
  'Granularity?': type(GranularitySchema).and(
    type('unknown').describe(
      "<p>If <code>GroupBy</code> is set, <code>Granularity</code> can't be set. If <code>Granularity</code> isn't set, the response object doesn't include <code>Granularity</code>, either <code>MONTHLY</code> or <code>DAILY</code>. If both <code>GroupBy</code> and <code>Granularity</code> aren't set, <code>GetReservationUtilization</code> defaults to <code>DAILY</code>.</p> <p>The <code>GetReservationUtilization</code> operation supports only <code>DAILY</code> and <code>MONTHLY</code> granularities.</p>",
    ),
  ),
  'Filter?': type(ExpressionSchema).and(
    type('unknown').describe(
      '<p>Filters utilization data by dimensions. You can filter by the following dimensions:</p> <ul> <li> <p>AZ</p> </li> <li> <p>CACHE_ENGINE</p> </li> <li> <p>DEPLOYMENT_OPTION</p> </li> <li> <p>INSTANCE_TYPE</p> </li> <li> <p>LINKED_ACCOUNT</p> </li> <li> <p>OPERATING_SYSTEM</p> </li> <li> <p>PLATFORM</p> </li> <li> <p>REGION</p> </li> <li> <p>SERVICE</p> </li> <li> <p>SCOPE</p> </li> <li> <p>TENANCY</p> </li> </ul> <p> <code>GetReservationUtilization</code> uses the same <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_Expression.html">Expression</a> object as the other operations, but only <code>AND</code> is supported among each dimension, and nesting is supported up to only one level deep. If there are multiple values for a dimension, they are OR\'d together.</p>',
    ),
  ),
  'SortBy?': type(SortDefinitionSchema).and(
    type('unknown').describe(
      '<p>The value that you want to sort the data by.</p> <p>The following values are supported for <code>Key</code>:</p> <ul> <li> <p> <code>UtilizationPercentage</code> </p> </li> <li> <p> <code>UtilizationPercentageInUnits</code> </p> </li> <li> <p> <code>PurchasedHours</code> </p> </li> <li> <p> <code>PurchasedUnits</code> </p> </li> <li> <p> <code>TotalActualHours</code> </p> </li> <li> <p> <code>TotalActualUnits</code> </p> </li> <li> <p> <code>UnusedHours</code> </p> </li> <li> <p> <code>UnusedUnits</code> </p> </li> <li> <p> <code>OnDemandCostOfRIHoursUsed</code> </p> </li> <li> <p> <code>NetRISavings</code> </p> </li> <li> <p> <code>TotalPotentialRISavings</code> </p> </li> <li> <p> <code>AmortizedUpfrontFee</code> </p> </li> <li> <p> <code>AmortizedRecurringFee</code> </p> </li> <li> <p> <code>TotalAmortizedFee</code> </p> </li> <li> <p> <code>RICostForUnusedHours</code> </p> </li> <li> <p> <code>RealizedSavings</code> </p> </li> <li> <p> <code>UnrealizedSavings</code> </p> </li> </ul> <p>The supported values for <code>SortOrder</code> are <code>ASCENDING</code> and <code>DESCENDING</code>.</p>',
    ),
  ),
  'NextPageToken?': type(NextPageTokenSchema).and(
    type('unknown').describe(
      'The token to retrieve the next set of results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of objects that you returned for this request. If more objects are available, in the response, Amazon Web Services provides a NextPageToken value that you can use in a subsequent call to get the next batch of objects.',
    ),
  ),
})

export type GetReservationUtilizationRequest = typeof GetReservationUtilizationRequestSchema.infer

export const RightsizingRecommendationMetadataSchema = type({
  'RecommendationId?': type(GenericStringSchema).and(
    type('unknown').describe('The ID for this specific recommendation.'),
  ),
  'GenerationTimestamp?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The timestamp for when Amazon Web Services made this recommendation.',
    ),
  ),
  'LookbackPeriodInDays?': type(LookbackPeriodInDaysSchema).and(
    type('unknown').describe(
      'The number of days of previous usage that Amazon Web Services considers when making this recommendation.',
    ),
  ),
  'AdditionalMetadata?': type(GenericStringSchema).and(
    type('unknown').describe('Additional metadata that might be applicable to the recommendation.'),
  ),
}).describe('Metadata for this recommendation set.')

export type RightsizingRecommendationMetadata = typeof RightsizingRecommendationMetadataSchema.infer

export const RightsizingRecommendationSummarySchema = type({
  'TotalRecommendationCount?': type(GenericStringSchema).and(
    type('unknown').describe('The total number of instance recommendations.'),
  ),
  'EstimatedTotalMonthlySavingsAmount?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The estimated total savings resulting from modifications, on a monthly basis.',
    ),
  ),
  'SavingsCurrencyCode?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The currency code that Amazon Web Services used to calculate the savings.',
    ),
  ),
  'SavingsPercentage?': type(GenericStringSchema).and(
    type('unknown').describe(
      " The savings percentage based on the recommended modifications. It's relative to the total On-Demand costs that are associated with these instances.",
    ),
  ),
}).describe('The summary of rightsizing recommendations ')

export type RightsizingRecommendationSummary = typeof RightsizingRecommendationSummarySchema.infer

export const TagValuesListSchema = type(TagValuesSchema).array()

export type TagValuesList = typeof TagValuesListSchema.infer

export const EC2ResourceDetailsSchema = type({
  'HourlyOnDemandRate?': type(GenericStringSchema).and(
    type('unknown').describe('The hourly public On-Demand rate for the instance type.'),
  ),
  'InstanceType?': type(GenericStringSchema).and(
    type('unknown').describe('The type of Amazon Web Services instance.'),
  ),
  'Platform?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The platform of the Amazon Web Services instance. The platform is the specific combination of operating system, license model, and software on an instance.',
    ),
  ),
  'Region?': type(GenericStringSchema).and(
    type('unknown').describe('The Amazon Web Services Region of the instance.'),
  ),
  'Sku?': type(GenericStringSchema).and(type('unknown').describe('The SKU of the product.')),
  'Memory?': type(GenericStringSchema).and(
    type('unknown').describe('The memory capacity of the Amazon Web Services instance.'),
  ),
  'NetworkPerformance?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The network performance capacity of the Amazon Web Services instance.',
    ),
  ),
  'Storage?': type(GenericStringSchema).and(
    type('unknown').describe(
      "The disk storage of the Amazon Web Services instance. This doesn't include EBS storage.",
    ),
  ),
  'Vcpu?': type(GenericStringSchema).and(
    type('unknown').describe('The number of VCPU cores in the Amazon Web Services instance type.'),
  ),
}).describe('Details on the Amazon EC2 Resource.')

export type EC2ResourceDetails = typeof EC2ResourceDetailsSchema.infer

export const ResourceDetailsSchema = type({
  'EC2ResourceDetails?': type(EC2ResourceDetailsSchema).and(
    type('unknown').describe('Details for the Amazon EC2 resource.'),
  ),
}).describe('Details for the resource.')

export type ResourceDetails = typeof ResourceDetailsSchema.infer

export const EBSResourceUtilizationSchema = type({
  'EbsReadOpsPerSecond?': type(GenericStringSchema).and(
    type('unknown').describe('The maximum number of read operations per second. '),
  ),
  'EbsWriteOpsPerSecond?': type(GenericStringSchema).and(
    type('unknown').describe('The maximum number of write operations per second. '),
  ),
  'EbsReadBytesPerSecond?': type(GenericStringSchema).and(
    type('unknown').describe('The maximum size of read operations per second '),
  ),
  'EbsWriteBytesPerSecond?': type(GenericStringSchema).and(
    type('unknown').describe('The maximum size of write operations per second. '),
  ),
}).describe(
  'The EBS field that contains a list of EBS metrics that are associated with the current instance. ',
)

export type EBSResourceUtilization = typeof EBSResourceUtilizationSchema.infer

export const DiskResourceUtilizationSchema = type({
  'DiskReadOpsPerSecond?': type(GenericStringSchema).and(
    type('unknown').describe('The maximum number of read operations per second. '),
  ),
  'DiskWriteOpsPerSecond?': type(GenericStringSchema).and(
    type('unknown').describe('The maximum number of write operations per second. '),
  ),
  'DiskReadBytesPerSecond?': type(GenericStringSchema).and(
    type('unknown').describe('The maximum read throughput operations per second. '),
  ),
  'DiskWriteBytesPerSecond?': type(GenericStringSchema).and(
    type('unknown').describe('The maximum write throughput operations per second. '),
  ),
}).describe(
  'The field that contains a list of disk (local storage) metrics that are associated with the current instance. ',
)

export type DiskResourceUtilization = typeof DiskResourceUtilizationSchema.infer

export const NetworkResourceUtilizationSchema = type({
  'NetworkInBytesPerSecond?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The network inbound throughput utilization measured in Bytes per second (Bps). ',
    ),
  ),
  'NetworkOutBytesPerSecond?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The network outbound throughput utilization measured in Bytes per second (Bps). ',
    ),
  ),
  'NetworkPacketsInPerSecond?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The network inbound packets that are measured in packets per second. ',
    ),
  ),
  'NetworkPacketsOutPerSecond?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The network outbound packets that are measured in packets per second. ',
    ),
  ),
}).describe(
  'The network field that contains a list of network metrics that are associated with the current instance. ',
)

export type NetworkResourceUtilization = typeof NetworkResourceUtilizationSchema.infer

export const EC2ResourceUtilizationSchema = type({
  'MaxCpuUtilizationPercentage?': type(GenericStringSchema).and(
    type('unknown').describe('The maximum observed or expected CPU utilization of the instance.'),
  ),
  'MaxMemoryUtilizationPercentage?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The maximum observed or expected memory utilization of the instance.',
    ),
  ),
  'MaxStorageUtilizationPercentage?': type(GenericStringSchema).and(
    type('unknown').describe(
      "The maximum observed or expected storage utilization of the instance. This doesn't include EBS storage.",
    ),
  ),
  'EBSResourceUtilization?': type(EBSResourceUtilizationSchema).and(
    type('unknown').describe(
      'The EBS field that contains a list of EBS metrics that are associated with the current instance. ',
    ),
  ),
  'DiskResourceUtilization?': type(DiskResourceUtilizationSchema).and(
    type('unknown').describe(
      'The field that contains a list of disk (local storage) metrics that are associated with the current instance. ',
    ),
  ),
  'NetworkResourceUtilization?': type(NetworkResourceUtilizationSchema).and(
    type('unknown').describe(
      'The network field that contains a list of network metrics that are associated with the current instance. ',
    ),
  ),
}).describe('Utilization metrics for the instance. ')

export type EC2ResourceUtilization = typeof EC2ResourceUtilizationSchema.infer

export const ResourceUtilizationSchema = type({
  'EC2ResourceUtilization?': type(EC2ResourceUtilizationSchema).and(
    type('unknown').describe('The utilization of current Amazon EC2 instance. '),
  ),
}).describe('Resource utilization of current resource. ')

export type ResourceUtilization = typeof ResourceUtilizationSchema.infer

export const CurrentInstanceSchema = type({
  'ResourceId?': type(GenericStringSchema).and(
    type('unknown').describe('Resource ID of the current instance.'),
  ),
  'InstanceName?': type(GenericStringSchema).and(
    type('unknown').describe(
      "The name that you given an instance. This field shows as blank if you haven't given the instance a name.",
    ),
  ),
  'Tags?': type(TagValuesListSchema).and(
    type('unknown').describe('Cost allocation resource tags that are applied to the instance.'),
  ),
  'ResourceDetails?': type(ResourceDetailsSchema).and(
    type('unknown').describe('Details about the resource and utilization.'),
  ),
  'ResourceUtilization?': type(ResourceUtilizationSchema).and(
    type('unknown').describe(
      'Utilization information of the current instance during the lookback period.',
    ),
  ),
  'ReservationCoveredHoursInLookbackPeriod?': type(GenericStringSchema).and(
    type('unknown').describe(
      "The number of hours during the lookback period that's covered by reservations.",
    ),
  ),
  'SavingsPlansCoveredHoursInLookbackPeriod?': type(GenericStringSchema).and(
    type('unknown').describe(
      "The number of hours during the lookback period that's covered by Savings Plans.",
    ),
  ),
  'OnDemandHoursInLookbackPeriod?': type(GenericStringSchema).and(
    type('unknown').describe(
      "The number of hours during the lookback period that's billed at On-Demand rates.",
    ),
  ),
  'TotalRunningHoursInLookbackPeriod?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The total number of hours that the instance ran during the lookback period.',
    ),
  ),
  'MonthlyCost?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The current On-Demand cost of operating this instance on a monthly basis.',
    ),
  ),
  'CurrencyCode?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The currency code that Amazon Web Services used to calculate the costs for this instance.',
    ),
  ),
}).describe('Context about the current instance.')

export type CurrentInstance = typeof CurrentInstanceSchema.infer

export const RightsizingTypeSchema = type("'TERMINATE' | 'MODIFY'")

export type RightsizingType = typeof RightsizingTypeSchema.infer

export const PlatformDifferenceSchema = type(
  "'HYPERVISOR' | 'NETWORK_INTERFACE' | 'STORAGE_INTERFACE' | 'INSTANCE_STORE_AVAILABILITY' | 'VIRTUALIZATION_TYPE'",
)

export type PlatformDifference = typeof PlatformDifferenceSchema.infer

export const PlatformDifferencesSchema = type(PlatformDifferenceSchema).array()

export type PlatformDifferences = typeof PlatformDifferencesSchema.infer

export const TargetInstanceSchema = type({
  'EstimatedMonthlyCost?': type(GenericStringSchema).and(
    type('unknown').describe('The expected cost to operate this instance type on a monthly basis.'),
  ),
  'EstimatedMonthlySavings?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The estimated savings that result from modification, on a monthly basis.',
    ),
  ),
  'CurrencyCode?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The currency code that Amazon Web Services used to calculate the costs for this instance.',
    ),
  ),
  'DefaultTargetInstance?': type(GenericBooleanSchema).and(
    type('unknown').describe(
      'Determines whether this recommendation is the defaulted Amazon Web Services recommendation.',
    ),
  ),
  'ResourceDetails?': type(ResourceDetailsSchema).and(
    type('unknown').describe('Details on the target instance type. '),
  ),
  'ExpectedResourceUtilization?': type(ResourceUtilizationSchema).and(
    type('unknown').describe('The expected utilization metrics for target instance type.'),
  ),
  'PlatformDifferences?': type(PlatformDifferencesSchema).and(
    type('unknown').describe(
      'Explains the actions that you might need to take to successfully migrate your workloads from the current instance type to the recommended instance type. ',
    ),
  ),
}).describe('Details on recommended instance.')

export type TargetInstance = typeof TargetInstanceSchema.infer

export const TargetInstancesListSchema = type(TargetInstanceSchema).array()

export type TargetInstancesList = typeof TargetInstancesListSchema.infer

export const ModifyRecommendationDetailSchema = type({
  'TargetInstances?': type(TargetInstancesListSchema).and(
    type('unknown').describe(
      'Determines whether this instance type is the Amazon Web Services default recommendation.',
    ),
  ),
}).describe('Details for the modification recommendation.')

export type ModifyRecommendationDetail = typeof ModifyRecommendationDetailSchema.infer

export const TerminateRecommendationDetailSchema = type({
  'EstimatedMonthlySavings?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The estimated savings that result from modification, on a monthly basis.',
    ),
  ),
  'CurrencyCode?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The currency code that Amazon Web Services used to calculate the costs for this instance.',
    ),
  ),
}).describe('Details on termination recommendation. ')

export type TerminateRecommendationDetail = typeof TerminateRecommendationDetailSchema.infer

export const FindingReasonCodeSchema = type(
  "'CPU_OVER_PROVISIONED' | 'CPU_UNDER_PROVISIONED' | 'MEMORY_OVER_PROVISIONED' | 'MEMORY_UNDER_PROVISIONED' | 'EBS_THROUGHPUT_OVER_PROVISIONED' | 'EBS_THROUGHPUT_UNDER_PROVISIONED' | 'EBS_IOPS_OVER_PROVISIONED' | 'EBS_IOPS_UNDER_PROVISIONED' | 'NETWORK_BANDWIDTH_OVER_PROVISIONED' | 'NETWORK_BANDWIDTH_UNDER_PROVISIONED' | 'NETWORK_PPS_OVER_PROVISIONED' | 'NETWORK_PPS_UNDER_PROVISIONED' | 'DISK_IOPS_OVER_PROVISIONED' | 'DISK_IOPS_UNDER_PROVISIONED' | 'DISK_THROUGHPUT_OVER_PROVISIONED' | 'DISK_THROUGHPUT_UNDER_PROVISIONED'",
)

export type FindingReasonCode = typeof FindingReasonCodeSchema.infer

export const FindingReasonCodesSchema = type(FindingReasonCodeSchema).array()

export type FindingReasonCodes = typeof FindingReasonCodesSchema.infer

export const RightsizingRecommendationSchema = type({
  'AccountId?': type(GenericStringSchema).and(
    type('unknown').describe('The account that this recommendation is for.'),
  ),
  'CurrentInstance?': type(CurrentInstanceSchema).and(
    type('unknown').describe('Context regarding the current instance.'),
  ),
  'RightsizingType?': type(RightsizingTypeSchema).and(
    type('unknown').describe('A recommendation to either terminate or modify the resource.'),
  ),
  'ModifyRecommendationDetail?': type(ModifyRecommendationDetailSchema).and(
    type('unknown').describe('The details for the modification recommendations. '),
  ),
  'TerminateRecommendationDetail?': type(TerminateRecommendationDetailSchema).and(
    type('unknown').describe('The details for termination recommendations.'),
  ),
  'FindingReasonCodes?': type(FindingReasonCodesSchema).and(
    type('unknown').describe(
      'The list of possible reasons why the recommendation is generated, such as under- or over-utilization of specific metrics (for example, CPU, Memory, Network). ',
    ),
  ),
}).describe('Recommendations to rightsize resources.')

export type RightsizingRecommendation = typeof RightsizingRecommendationSchema.infer

export const RightsizingRecommendationListSchema = type(RightsizingRecommendationSchema).array()

export type RightsizingRecommendationList = typeof RightsizingRecommendationListSchema.infer

export const RecommendationTargetSchema = type("'SAME_INSTANCE_FAMILY' | 'CROSS_INSTANCE_FAMILY'")

export type RecommendationTarget = typeof RecommendationTargetSchema.infer

export const RightsizingRecommendationConfigurationSchema = type({
  RecommendationTarget: type(RecommendationTargetSchema).and(
    type('unknown').describe(
      'The option to see recommendations within the same instance family or recommendations for instances across other families. The default value is <code>SAME_INSTANCE_FAMILY</code>. ',
    ),
  ),
  BenefitsConsidered: type(GenericBooleanSchema).and(
    type('unknown').describe(
      'The option to consider RI or Savings Plans discount benefits in your savings calculation. The default value is <code>TRUE</code>. ',
    ),
  ),
}).describe(
  'You can use <code>RightsizingRecommendationConfiguration</code> to customize recommendations across two attributes. You can choose to view recommendations for instances within the same instance families or across different instance families. You can also choose to view your estimated savings that are associated with recommendations with consideration of existing Savings Plans or Reserved Instance (RI) benefits, or neither. ',
)

export type RightsizingRecommendationConfiguration =
  typeof RightsizingRecommendationConfigurationSchema.infer

export const GetRightsizingRecommendationResponseSchema = type({
  'Metadata?': type(RightsizingRecommendationMetadataSchema).and(
    type('unknown').describe('Information regarding this specific recommendation set.'),
  ),
  'Summary?': type(RightsizingRecommendationSummarySchema).and(
    type('unknown').describe('Summary of this recommendation set.'),
  ),
  'RightsizingRecommendations?': type(RightsizingRecommendationListSchema).and(
    type('unknown').describe('Recommendations to rightsize resources.'),
  ),
  'NextPageToken?': type(NextPageTokenSchema).and(
    type('unknown').describe('The token to retrieve the next set of results.'),
  ),
  'Configuration?': type(RightsizingRecommendationConfigurationSchema).and(
    type('unknown').describe(
      'You can use Configuration to customize recommendations across two attributes. You can choose to view recommendations for instances within the same instance families or across different instance families. You can also choose to view your estimated savings that are associated with recommendations with consideration of existing Savings Plans or RI benefits, or neither. ',
    ),
  ),
})

export type GetRightsizingRecommendationResponse =
  typeof GetRightsizingRecommendationResponseSchema.infer

export const GetRightsizingRecommendationRequestSchema = type({
  'Filter?': ExpressionSchema,
  'Configuration?': type(RightsizingRecommendationConfigurationSchema).and(
    type('unknown').describe(
      'You can use Configuration to customize recommendations across two attributes. You can choose to view recommendations for instances within the same instance families or across different instance families. You can also choose to view your estimated savings that are associated with recommendations with consideration of existing Savings Plans or RI benefits, or neither. ',
    ),
  ),
  Service: type(GenericStringSchema).and(
    type('unknown').describe(
      'The specific service that you want recommendations for. The only valid value for <code>GetRightsizingRecommendation</code> is "<code>AmazonEC2</code>".',
    ),
  ),
  'PageSize?': type(NonNegativeIntegerSchema).and(
    type('unknown').describe(
      'The number of recommendations that you want returned in a single response object.',
    ),
  ),
  'NextPageToken?': type(NextPageTokenSchema).and(
    type('unknown').describe(
      'The pagination token that indicates the next set of results that you want to retrieve.',
    ),
  ),
})

export type GetRightsizingRecommendationRequest =
  typeof GetRightsizingRecommendationRequestSchema.infer

export const SavingsPlansCoverageDataSchema = type({
  'SpendCoveredBySavingsPlans?': type(GenericStringSchema).and(
    type('unknown').describe(
      "The amount of your Amazon Web Services usage that's covered by a Savings Plans.",
    ),
  ),
  'OnDemandCost?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The cost of your Amazon Web Services usage at the public On-Demand rate.',
    ),
  ),
  'TotalCost?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The total cost of your Amazon Web Services usage, regardless of your purchase option.',
    ),
  ),
  'CoveragePercentage?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The percentage of your existing Savings Plans covered usage, divided by all of your eligible Savings Plans usage in an account (or set of accounts).',
    ),
  ),
}).describe(
  'Specific coverage percentage, On-Demand costs, and spend covered by Savings Plans, and total Savings Plans costs for an account.',
)

export type SavingsPlansCoverageData = typeof SavingsPlansCoverageDataSchema.infer

export const SavingsPlansCoverageSchema = type({
  'Attributes?': type(AttributesSchema).and(
    type('unknown').describe('The attribute that applies to a specific <code>Dimension</code>.'),
  ),
  'Coverage?': type(SavingsPlansCoverageDataSchema).and(
    type('unknown').describe(
      'The amount of Savings Plans eligible usage that the Savings Plans covered.',
    ),
  ),
  'TimePeriod?': DateIntervalSchema,
}).describe(
  "The amount of Savings Plans eligible usage that's covered by Savings Plans. All calculations consider the On-Demand equivalent of your Savings Plans usage.",
)

export type SavingsPlansCoverage = typeof SavingsPlansCoverageSchema.infer

export const SavingsPlansCoveragesSchema = type(SavingsPlansCoverageSchema).array()

export type SavingsPlansCoverages = typeof SavingsPlansCoveragesSchema.infer

export const GetSavingsPlansCoverageResponseSchema = type({
  SavingsPlansCoverages: type(SavingsPlansCoveragesSchema).and(
    type('unknown').describe('The amount of spend that your Savings Plans covered.'),
  ),
  'NextToken?': type(NextPageTokenSchema).and(
    type('unknown').describe(
      'The token to retrieve the next set of results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size.',
    ),
  ),
})

export type GetSavingsPlansCoverageResponse = typeof GetSavingsPlansCoverageResponseSchema.infer

export const GetSavingsPlansCoverageRequestSchema = type({
  TimePeriod: type(DateIntervalSchema).and(
    type('unknown').describe(
      "The time period that you want the usage and costs for. The <code>Start</code> date must be within 13 months. The <code>End</code> date must be after the <code>Start</code> date, and before the current date. Future dates can't be used as an <code>End</code> date.",
    ),
  ),
  'GroupBy?': type(GroupDefinitionsSchema).and(
    type('unknown').describe(
      'You can group the data using the attributes <code>INSTANCE_FAMILY</code>, <code>REGION</code>, or <code>SERVICE</code>.',
    ),
  ),
  'Granularity?': type(GranularitySchema).and(
    type('unknown').describe(
      "<p>The granularity of the Amazon Web Services cost data for your Savings Plans. <code>Granularity</code> can't be set if <code>GroupBy</code> is set.</p> <p>The <code>GetSavingsPlansCoverage</code> operation supports only <code>DAILY</code> and <code>MONTHLY</code> granularities.</p>",
    ),
  ),
  'Filter?': type(ExpressionSchema).and(
    type('unknown').describe(
      '<p>Filters Savings Plans coverage data by dimensions. You can filter data for Savings Plans usage with the following dimensions:</p> <ul> <li> <p> <code>LINKED_ACCOUNT</code> </p> </li> <li> <p> <code>REGION</code> </p> </li> <li> <p> <code>SERVICE</code> </p> </li> <li> <p> <code>INSTANCE_FAMILY</code> </p> </li> </ul> <p> <code>GetSavingsPlansCoverage</code> uses the same <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_Expression.html">Expression</a> object as the other operations, but only <code>AND</code> is supported among each dimension. If there are multiple values for a dimension, they are OR\'d together.</p> <p>Cost category is also supported.</p>',
    ),
  ),
  'Metrics?': type(MetricNamesSchema).and(
    type('unknown').describe(
      'The measurement that you want your Savings Plans coverage reported in. The only valid value is <code>SpendCoveredBySavingsPlans</code>.',
    ),
  ),
  'NextToken?': type(NextPageTokenSchema).and(
    type('unknown').describe(
      'The token to retrieve the next set of results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The number of items to be returned in a response. The default is <code>20</code>, with a minimum value of <code>1</code>.',
    ),
  ),
  'SortBy?': type(SortDefinitionSchema).and(
    type('unknown').describe(
      '<p>The value that you want to sort the data by.</p> <p>The following values are supported for <code>Key</code>:</p> <ul> <li> <p> <code>SpendCoveredBySavingsPlan</code> </p> </li> <li> <p> <code>OnDemandCost</code> </p> </li> <li> <p> <code>CoveragePercentage</code> </p> </li> <li> <p> <code>TotalCost</code> </p> </li> <li> <p> <code>InstanceFamily</code> </p> </li> <li> <p> <code>Region</code> </p> </li> <li> <p> <code>Service</code> </p> </li> </ul> <p>The supported values for <code>SortOrder</code> are <code>ASCENDING</code> and <code>DESCENDING</code>.</p>',
    ),
  ),
})

export type GetSavingsPlansCoverageRequest = typeof GetSavingsPlansCoverageRequestSchema.infer

export const SavingsPlansPurchaseRecommendationMetadataSchema = type({
  'RecommendationId?': type(GenericStringSchema).and(
    type('unknown').describe('The unique identifier for the recommendation set.'),
  ),
  'GenerationTimestamp?': type(GenericStringSchema).and(
    type('unknown').describe('The timestamp that shows when the recommendations were generated.'),
  ),
  'AdditionalMetadata?': type(GenericStringSchema).and(
    type('unknown').describe('Additional metadata that might be applicable to the recommendation.'),
  ),
}).describe('Metadata about your Savings Plans Purchase Recommendations.')

export type SavingsPlansPurchaseRecommendationMetadata =
  typeof SavingsPlansPurchaseRecommendationMetadataSchema.infer

export const SupportedSavingsPlansTypeSchema = type(
  "'COMPUTE_SP' | 'EC2_INSTANCE_SP' | 'SAGEMAKER_SP'",
)

export type SupportedSavingsPlansType = typeof SupportedSavingsPlansTypeSchema.infer

export const SavingsPlansDetailsSchema = type({
  'Region?': type(GenericStringSchema).and(
    type('unknown').describe(
      'A collection of Amazon Web Services resources in a geographic area. Each Amazon Web Services Region is isolated and independent of the other Regions.',
    ),
  ),
  'InstanceFamily?': type(GenericStringSchema).and(
    type('unknown').describe('A group of instance types that Savings Plans applies to.'),
  ),
  'OfferingId?': type(GenericStringSchema).and(
    type('unknown').describe(
      "The unique ID that's used to distinguish Savings Plans from one another.",
    ),
  ),
}).describe('The attribute details on a specific Savings Plan.')

export type SavingsPlansDetails = typeof SavingsPlansDetailsSchema.infer

export const SavingsPlansPurchaseRecommendationDetailSchema = type({
  'SavingsPlansDetails?': type(SavingsPlansDetailsSchema).and(
    type('unknown').describe('Details for your recommended Savings Plans.'),
  ),
  'AccountId?': type(GenericStringSchema).and(
    type('unknown').describe('The <code>AccountID</code> the recommendation is generated for.'),
  ),
  'UpfrontCost?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The upfront cost of the recommended Savings Plans, based on the selected payment option.',
    ),
  ),
  'EstimatedROI?': type(GenericStringSchema).and(
    type('unknown').describe(
      "The estimated return on investment that's based on the recommended Savings Plans that you purchased. This is calculated as <code>estimatedSavingsAmount</code>/ <code>estimatedSPCost</code>*100.",
    ),
  ),
  'CurrencyCode?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The currency code that Amazon Web Services used to generate the recommendations and present potential savings.',
    ),
  ),
  'EstimatedSPCost?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The cost of the recommended Savings Plans over the length of the lookback period.',
    ),
  ),
  'EstimatedOnDemandCost?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The remaining On-Demand cost estimated to not be covered by the recommended Savings Plans, over the length of the lookback period.',
    ),
  ),
  'EstimatedOnDemandCostWithCurrentCommitment?': type(GenericStringSchema).and(
    type('unknown').describe(
      ' The estimated On-Demand costs you expect with no additional commitment, based on your usage of the selected time period and the Savings Plans you own. ',
    ),
  ),
  'EstimatedSavingsAmount?': type(GenericStringSchema).and(
    type('unknown').describe(
      "The estimated savings amount that's based on the recommended Savings Plans over the length of the lookback period.",
    ),
  ),
  'EstimatedSavingsPercentage?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The estimated savings percentage relative to the total cost of applicable On-Demand usage over the lookback period.',
    ),
  ),
  'HourlyCommitmentToPurchase?': type(GenericStringSchema).and(
    type('unknown').describe(
      "The recommended hourly commitment level for the Savings Plans type and the configuration that's based on the usage during the lookback period.",
    ),
  ),
  'EstimatedAverageUtilization?': type(GenericStringSchema).and(
    type('unknown').describe('The estimated utilization of the recommended Savings Plans.'),
  ),
  'EstimatedMonthlySavingsAmount?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The estimated monthly savings amount based on the recommended Savings Plans.',
    ),
  ),
  'CurrentMinimumHourlyOnDemandSpend?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The lowest value of hourly On-Demand spend over the lookback period of the applicable usage type.',
    ),
  ),
  'CurrentMaximumHourlyOnDemandSpend?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The highest value of hourly On-Demand spend over the lookback period of the applicable usage type.',
    ),
  ),
  'CurrentAverageHourlyOnDemandSpend?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The average value of hourly On-Demand spend over the lookback period of the applicable usage type.',
    ),
  ),
}).describe('Details for your recommended Savings Plans.')

export type SavingsPlansPurchaseRecommendationDetail =
  typeof SavingsPlansPurchaseRecommendationDetailSchema.infer

export const SavingsPlansPurchaseRecommendationDetailListSchema = type(
  SavingsPlansPurchaseRecommendationDetailSchema,
).array()

export type SavingsPlansPurchaseRecommendationDetailList =
  typeof SavingsPlansPurchaseRecommendationDetailListSchema.infer

export const SavingsPlansPurchaseRecommendationSummarySchema = type({
  'EstimatedROI?': type(GenericStringSchema).and(
    type('unknown').describe(
      "The estimated return on investment that's based on the recommended Savings Plans and estimated savings.",
    ),
  ),
  'CurrencyCode?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The currency code that Amazon Web Services used to generate the recommendations and present potential savings.',
    ),
  ),
  'EstimatedTotalCost?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The estimated total cost of the usage after purchasing the recommended Savings Plans. This is a sum of the cost of Savings Plans during this term, and the remaining On-Demand usage.',
    ),
  ),
  'CurrentOnDemandSpend?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The current total on demand spend of the applicable usage types over the lookback period.',
    ),
  ),
  'EstimatedSavingsAmount?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The estimated total savings over the lookback period, based on the purchase of the recommended Savings Plans.',
    ),
  ),
  'TotalRecommendationCount?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The aggregate number of Savings Plans recommendations that exist for your account.',
    ),
  ),
  'DailyCommitmentToPurchase?': type(GenericStringSchema).and(
    type('unknown').describe('The recommended Savings Plans cost on a daily (24 hourly) basis.'),
  ),
  'HourlyCommitmentToPurchase?': type(GenericStringSchema).and(
    type('unknown').describe(
      "The recommended hourly commitment that's based on the recommendation parameters.",
    ),
  ),
  'EstimatedSavingsPercentage?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The estimated savings relative to the total cost of On-Demand usage, over the lookback period. This is calculated as <code>estimatedSavingsAmount</code>/ <code>CurrentOnDemandSpend</code>*100.',
    ),
  ),
  'EstimatedMonthlySavingsAmount?': type(GenericStringSchema).and(
    type('unknown').describe(
      "The estimated monthly savings amount that's based on the recommended Savings Plans purchase.",
    ),
  ),
  'EstimatedOnDemandCostWithCurrentCommitment?': type(GenericStringSchema).and(
    type('unknown').describe(
      "The estimated On-Demand costs you expect with no additional commitment. It's based on your usage of the selected time period and the Savings Plans you own. ",
    ),
  ),
}).describe('Summary metrics for your Savings Plans Purchase Recommendations.')

export type SavingsPlansPurchaseRecommendationSummary =
  typeof SavingsPlansPurchaseRecommendationSummarySchema.infer

export const SavingsPlansPurchaseRecommendationSchema = type({
  'AccountScope?': type(AccountScopeSchema).and(
    type('unknown').describe(
      'The account scope that you want your recommendations for. Amazon Web Services calculates recommendations that include the management account and member accounts if the value is set to <code>PAYER</code>. If the value is <code>LINKED</code>, recommendations are calculated for individual member accounts only.',
    ),
  ),
  'SavingsPlansType?': type(SupportedSavingsPlansTypeSchema).and(
    type('unknown').describe('The requested Savings Plans recommendation type.'),
  ),
  'TermInYears?': type(TermInYearsSchema).and(
    type('unknown').describe(
      "The Savings Plans recommendation term in years. It's used to generate the recommendation.",
    ),
  ),
  'PaymentOption?': type(PaymentOptionSchema).and(
    type('unknown').describe("The payment option that's used to generate the recommendation."),
  ),
  'LookbackPeriodInDays?': type(LookbackPeriodInDaysSchema).and(
    type('unknown').describe(
      "The lookback period in days that's used to generate the recommendation.",
    ),
  ),
  'SavingsPlansPurchaseRecommendationDetails?': type(
    SavingsPlansPurchaseRecommendationDetailListSchema,
  ).and(
    type('unknown').describe(
      'Details for the Savings Plans that we recommend that you purchase to cover existing Savings Plans eligible workloads.',
    ),
  ),
  'SavingsPlansPurchaseRecommendationSummary?': type(
    SavingsPlansPurchaseRecommendationSummarySchema,
  ).and(type('unknown').describe('Summary metrics for your Savings Plans Recommendations. ')),
}).describe('Contains your request parameters, Savings Plan Recommendations Summary, and Details.')

export type SavingsPlansPurchaseRecommendation =
  typeof SavingsPlansPurchaseRecommendationSchema.infer

export const GetSavingsPlansPurchaseRecommendationResponseSchema = type({
  'Metadata?': type(SavingsPlansPurchaseRecommendationMetadataSchema).and(
    type('unknown').describe('Information that regards this specific recommendation set.'),
  ),
  'SavingsPlansPurchaseRecommendation?': type(SavingsPlansPurchaseRecommendationSchema).and(
    type('unknown').describe(
      'Contains your request parameters, Savings Plan Recommendations Summary, and Details.',
    ),
  ),
  'NextPageToken?': type(NextPageTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of retrievable results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size.',
    ),
  ),
})

export type GetSavingsPlansPurchaseRecommendationResponse =
  typeof GetSavingsPlansPurchaseRecommendationResponseSchema.infer

export const GetSavingsPlansPurchaseRecommendationRequestSchema = type({
  SavingsPlansType: type(SupportedSavingsPlansTypeSchema).and(
    type('unknown').describe("The Savings Plans recommendation type that's requested."),
  ),
  TermInYears: type(TermInYearsSchema).and(
    type('unknown').describe(
      "The savings plan recommendation term that's used to generate these recommendations.",
    ),
  ),
  PaymentOption: type(PaymentOptionSchema).and(
    type('unknown').describe("The payment option that's used to generate these recommendations."),
  ),
  'AccountScope?': type(AccountScopeSchema).and(
    type('unknown').describe(
      'The account scope that you want your recommendations for. Amazon Web Services calculates recommendations including the management account and member accounts if the value is set to <code>PAYER</code>. If the value is <code>LINKED</code>, recommendations are calculated for individual member accounts only.',
    ),
  ),
  'NextPageToken?': type(NextPageTokenSchema).and(
    type('unknown').describe(
      'The token to retrieve the next set of results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size.',
    ),
  ),
  'PageSize?': type(NonNegativeIntegerSchema).and(
    type('unknown').describe(
      'The number of recommendations that you want returned in a single response object.',
    ),
  ),
  LookbackPeriodInDays: type(LookbackPeriodInDaysSchema).and(
    type('unknown').describe("The lookback period that's used to generate the recommendation."),
  ),
  'Filter?': type(ExpressionSchema).and(
    type('unknown').describe(
      "<p>You can filter your recommendations by Account ID with the <code>LINKED_ACCOUNT</code> dimension. To filter your recommendations by Account ID, specify <code>Key</code> as <code>LINKED_ACCOUNT</code> and <code>Value</code> as the comma-separated Acount ID(s) that you want to see Savings Plans purchase recommendations for.</p> <p>For GetSavingsPlansPurchaseRecommendation, the <code>Filter</code> doesn't include <code>CostCategories</code> or <code>Tags</code>. It only includes <code>Dimensions</code>. With <code>Dimensions</code>, <code>Key</code> must be <code>LINKED_ACCOUNT</code> and <code>Value</code> can be a single Account ID or multiple comma-separated Account IDs that you want to see Savings Plans Purchase Recommendations for. <code>AND</code> and <code>OR</code> operators are not supported.</p>",
    ),
  ),
})

export type GetSavingsPlansPurchaseRecommendationRequest =
  typeof GetSavingsPlansPurchaseRecommendationRequestSchema.infer

export const SavingsPlansUtilizationSchema = type({
  'TotalCommitment?': type(GenericStringSchema).and(
    type('unknown').describe(
      "The total amount of Savings Plans commitment that's been purchased in an account (or set of accounts).",
    ),
  ),
  'UsedCommitment?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The amount of your Savings Plans commitment that was consumed from Savings Plans eligible usage in a specific period.',
    ),
  ),
  'UnusedCommitment?': type(GenericStringSchema).and(
    type('unknown').describe(
      "The amount of your Savings Plans commitment that wasn't consumed from Savings Plans eligible usage in a specific period.",
    ),
  ),
  'UtilizationPercentage?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The amount of <code>UsedCommitment</code> divided by the <code>TotalCommitment</code> for your Savings Plans.',
    ),
  ),
}).describe("The measurement of how well you're using your existing Savings Plans.")

export type SavingsPlansUtilization = typeof SavingsPlansUtilizationSchema.infer

export const SavingsPlansSavingsSchema = type({
  'NetSavings?': type(GenericStringSchema).and(
    type('unknown').describe(
      "The savings amount that you're accumulating for the usage that's covered by a Savings Plans, when compared to the On-Demand equivalent of the same usage.",
    ),
  ),
  'OnDemandCostEquivalent?': type(GenericStringSchema).and(
    type('unknown').describe(
      'How much the amount that the usage would have cost if it was accrued at the On-Demand rate.',
    ),
  ),
}).describe(
  "The amount of savings that you're accumulating, against the public On-Demand rate of the usage accrued in an account.",
)

export type SavingsPlansSavings = typeof SavingsPlansSavingsSchema.infer

export const SavingsPlansAmortizedCommitmentSchema = type({
  'AmortizedRecurringCommitment?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The amortized amount of your Savings Plans commitment that was purchased with either a <code>Partial</code> or a <code>NoUpfront</code>.',
    ),
  ),
  'AmortizedUpfrontCommitment?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The amortized amount of your Savings Plans commitment that was purchased with an <code>Upfront</code> or <code>PartialUpfront</code> Savings Plans.',
    ),
  ),
  'TotalAmortizedCommitment?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The total amortized amount of your Savings Plans commitment, regardless of your Savings Plans purchase method. ',
    ),
  ),
}).describe(
  'The amortized amount of Savings Plans purchased in a specific account during a specific time interval.',
)

export type SavingsPlansAmortizedCommitment = typeof SavingsPlansAmortizedCommitmentSchema.infer

export const SavingsPlansUtilizationByTimeSchema = type({
  TimePeriod: DateIntervalSchema,
  Utilization: type(SavingsPlansUtilizationSchema).and(
    type('unknown').describe(
      'A ratio of your effectiveness of using existing Savings Plans to apply to workloads that are Savings Plans eligible.',
    ),
  ),
  'Savings?': type(SavingsPlansSavingsSchema).and(
    type('unknown').describe(
      "The amount that's saved by using existing Savings Plans. Savings returns both net savings from Savings Plans and also the <code>onDemandCostEquivalent</code> of the Savings Plans when considering the utilization rate.",
    ),
  ),
  'AmortizedCommitment?': type(SavingsPlansAmortizedCommitmentSchema).and(
    type('unknown').describe(
      'The total amortized commitment for a Savings Plans. This includes the sum of the upfront and recurring Savings Plans fees.',
    ),
  ),
}).describe('The amount of Savings Plans utilization (in hours).')

export type SavingsPlansUtilizationByTime = typeof SavingsPlansUtilizationByTimeSchema.infer

export const SavingsPlansUtilizationsByTimeSchema = type(
  SavingsPlansUtilizationByTimeSchema,
).array()

export type SavingsPlansUtilizationsByTime = typeof SavingsPlansUtilizationsByTimeSchema.infer

export const SavingsPlansUtilizationAggregatesSchema = type({
  Utilization: type(SavingsPlansUtilizationSchema).and(
    type('unknown').describe(
      'A ratio of your effectiveness of using existing Savings Plans to apply to workloads that are Savings Plans eligible.',
    ),
  ),
  'Savings?': type(SavingsPlansSavingsSchema).and(
    type('unknown').describe(
      "The amount that's saved by using existing Savings Plans. Savings returns both net savings from Savings Plans and also the <code>onDemandCostEquivalent</code> of the Savings Plans when considering the utilization rate.",
    ),
  ),
  'AmortizedCommitment?': type(SavingsPlansAmortizedCommitmentSchema).and(
    type('unknown').describe(
      'The total amortized commitment for a Savings Plans. This includes the sum of the upfront and recurring Savings Plans fees.',
    ),
  ),
}).describe('The aggregated utilization metrics for your Savings Plans usage.')

export type SavingsPlansUtilizationAggregates = typeof SavingsPlansUtilizationAggregatesSchema.infer

export const GetSavingsPlansUtilizationResponseSchema = type({
  'SavingsPlansUtilizationsByTime?': type(SavingsPlansUtilizationsByTimeSchema).and(
    type('unknown').describe(
      'The amount of cost/commitment that you used your Savings Plans. You can use it to specify date ranges.',
    ),
  ),
  Total: type(SavingsPlansUtilizationAggregatesSchema).and(
    type('unknown').describe(
      'The total amount of cost/commitment that you used your Savings Plans, regardless of date ranges.',
    ),
  ),
})

export type GetSavingsPlansUtilizationResponse =
  typeof GetSavingsPlansUtilizationResponseSchema.infer

export const GetSavingsPlansUtilizationRequestSchema = type({
  TimePeriod: type(DateIntervalSchema).and(
    type('unknown').describe(
      "The time period that you want the usage and costs for. The <code>Start</code> date must be within 13 months. The <code>End</code> date must be after the <code>Start</code> date, and before the current date. Future dates can't be used as an <code>End</code> date.",
    ),
  ),
  'Granularity?': type(GranularitySchema).and(
    type('unknown').describe(
      '<p>The granularity of the Amazon Web Services utillization data for your Savings Plans.</p> <p>The <code>GetSavingsPlansUtilization</code> operation supports only <code>DAILY</code> and <code>MONTHLY</code> granularities.</p>',
    ),
  ),
  'Filter?': type(ExpressionSchema).and(
    type('unknown').describe(
      '<p>Filters Savings Plans utilization coverage data for active Savings Plans dimensions. You can filter data with the following dimensions:</p> <ul> <li> <p> <code>LINKED_ACCOUNT</code> </p> </li> <li> <p> <code>SAVINGS_PLAN_ARN</code> </p> </li> <li> <p> <code>SAVINGS_PLANS_TYPE</code> </p> </li> <li> <p> <code>REGION</code> </p> </li> <li> <p> <code>PAYMENT_OPTION</code> </p> </li> <li> <p> <code>INSTANCE_TYPE_FAMILY</code> </p> </li> </ul> <p> <code>GetSavingsPlansUtilization</code> uses the same <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_Expression.html">Expression</a> object as the other operations, but only <code>AND</code> is supported among each dimension.</p>',
    ),
  ),
  'SortBy?': type(SortDefinitionSchema).and(
    type('unknown').describe(
      '<p>The value that you want to sort the data by.</p> <p>The following values are supported for <code>Key</code>:</p> <ul> <li> <p> <code>UtilizationPercentage</code> </p> </li> <li> <p> <code>TotalCommitment</code> </p> </li> <li> <p> <code>UsedCommitment</code> </p> </li> <li> <p> <code>UnusedCommitment</code> </p> </li> <li> <p> <code>NetSavings</code> </p> </li> </ul> <p>The supported values for <code>SortOrder</code> are <code>ASCENDING</code> and <code>DESCENDING</code>.</p>',
    ),
  ),
})

export type GetSavingsPlansUtilizationRequest = typeof GetSavingsPlansUtilizationRequestSchema.infer

export const SavingsPlanArnSchema = type('string')

export type SavingsPlanArn = typeof SavingsPlanArnSchema.infer

export const SavingsPlansUtilizationDetailSchema = type({
  'SavingsPlanArn?': type(SavingsPlanArnSchema).and(
    type('unknown').describe(
      'The unique Amazon Resource Name (ARN) for a particular Savings Plan.',
    ),
  ),
  'Attributes?': type(AttributesSchema).and(
    type('unknown').describe('The attribute that applies to a specific <code>Dimension</code>.'),
  ),
  'Utilization?': type(SavingsPlansUtilizationSchema).and(
    type('unknown').describe(
      'A ratio of your effectiveness of using existing Savings Plans to apply to workloads that are Savings Plans eligible.',
    ),
  ),
  'Savings?': type(SavingsPlansSavingsSchema).and(
    type('unknown').describe(
      'The amount saved by using existing Savings Plans. Savings returns both net savings from savings plans and also the <code>onDemandCostEquivalent</code> of the Savings Plans when considering the utilization rate.',
    ),
  ),
  'AmortizedCommitment?': type(SavingsPlansAmortizedCommitmentSchema).and(
    type('unknown').describe(
      'The total amortized commitment for a Savings Plans. Includes the sum of the upfront and recurring Savings Plans fees.',
    ),
  ),
}).describe(
  'A single daily or monthly Savings Plans utilization rate and details for your account. A management account in an organization have access to member accounts. You can use <code>GetDimensionValues</code> to determine the possible dimension values. ',
)

export type SavingsPlansUtilizationDetail = typeof SavingsPlansUtilizationDetailSchema.infer

export const SavingsPlansUtilizationDetailsSchema = type(
  SavingsPlansUtilizationDetailSchema,
).array()

export type SavingsPlansUtilizationDetails = typeof SavingsPlansUtilizationDetailsSchema.infer

export const GetSavingsPlansUtilizationDetailsResponseSchema = type({
  SavingsPlansUtilizationDetails: type(SavingsPlansUtilizationDetailsSchema).and(
    type('unknown').describe(
      'Retrieves a single daily or monthly Savings Plans utilization rate and details for your account.',
    ),
  ),
  'Total?': type(SavingsPlansUtilizationAggregatesSchema).and(
    type('unknown').describe('The total Savings Plans utilization, regardless of time period.'),
  ),
  TimePeriod: DateIntervalSchema,
  'NextToken?': type(NextPageTokenSchema).and(
    type('unknown').describe(
      'The token to retrieve the next set of results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size.',
    ),
  ),
})

export type GetSavingsPlansUtilizationDetailsResponse =
  typeof GetSavingsPlansUtilizationDetailsResponseSchema.infer

export const SavingsPlansDataTypeSchema = type(
  "'ATTRIBUTES' | 'UTILIZATION' | 'AMORTIZED_COMMITMENT' | 'SAVINGS'",
)

export type SavingsPlansDataType = typeof SavingsPlansDataTypeSchema.infer

export const SavingsPlansDataTypesSchema = type(SavingsPlansDataTypeSchema).array()

export type SavingsPlansDataTypes = typeof SavingsPlansDataTypesSchema.infer

export const GetSavingsPlansUtilizationDetailsRequestSchema = type({
  TimePeriod: type(DateIntervalSchema).and(
    type('unknown').describe(
      "The time period that you want the usage and costs for. The <code>Start</code> date must be within 13 months. The <code>End</code> date must be after the <code>Start</code> date, and before the current date. Future dates can't be used as an <code>End</code> date.",
    ),
  ),
  'Filter?': type(ExpressionSchema).and(
    type('unknown').describe(
      '<p>Filters Savings Plans utilization coverage data for active Savings Plans dimensions. You can filter data with the following dimensions:</p> <ul> <li> <p> <code>LINKED_ACCOUNT</code> </p> </li> <li> <p> <code>SAVINGS_PLAN_ARN</code> </p> </li> <li> <p> <code>REGION</code> </p> </li> <li> <p> <code>PAYMENT_OPTION</code> </p> </li> <li> <p> <code>INSTANCE_TYPE_FAMILY</code> </p> </li> </ul> <p> <code>GetSavingsPlansUtilizationDetails</code> uses the same <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_Expression.html">Expression</a> object as the other operations, but only <code>AND</code> is supported among each dimension.</p>',
    ),
  ),
  'DataType?': type(SavingsPlansDataTypesSchema).and(type('unknown').describe('The data type.')),
  'NextToken?': type(NextPageTokenSchema).and(
    type('unknown').describe(
      'The token to retrieve the next set of results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The number of items to be returned in a response. The default is <code>20</code>, with a minimum value of <code>1</code>.',
    ),
  ),
  'SortBy?': type(SortDefinitionSchema).and(
    type('unknown').describe(
      '<p>The value that you want to sort the data by.</p> <p>The following values are supported for <code>Key</code>:</p> <ul> <li> <p> <code>UtilizationPercentage</code> </p> </li> <li> <p> <code>TotalCommitment</code> </p> </li> <li> <p> <code>UsedCommitment</code> </p> </li> <li> <p> <code>UnusedCommitment</code> </p> </li> <li> <p> <code>NetSavings</code> </p> </li> <li> <p> <code>AmortizedRecurringCommitment</code> </p> </li> <li> <p> <code>AmortizedUpfrontCommitment</code> </p> </li> </ul> <p>The supported values for <code>SortOrder</code> are <code>ASCENDING</code> and <code>DESCENDING</code>.</p>',
    ),
  ),
})

export type GetSavingsPlansUtilizationDetailsRequest =
  typeof GetSavingsPlansUtilizationDetailsRequestSchema.infer

export const EntitySchema = type('string')

export type Entity = typeof EntitySchema.infer

export const TagListSchema = type(EntitySchema).array()

export type TagList = typeof TagListSchema.infer

export const GetTagsResponseSchema = type({
  'NextPageToken?': type(NextPageTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of retrievable results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size.',
    ),
  ),
  Tags: type(TagListSchema).and(type('unknown').describe('The tags that match your request.')),
  ReturnSize: type(PageSizeSchema).and(
    type('unknown').describe(
      'The number of query results that Amazon Web Services returns at a time.',
    ),
  ),
  TotalSize: type(PageSizeSchema).and(
    type('unknown').describe('The total number of query results.'),
  ),
})

export type GetTagsResponse = typeof GetTagsResponseSchema.infer

export const GetTagsRequestSchema = type({
  'SearchString?': type(SearchStringSchema).and(
    type('unknown').describe('The value that you want to search for.'),
  ),
  TimePeriod: type(DateIntervalSchema).and(
    type('unknown').describe(
      'The start and end dates for retrieving the dimension values. The start date is inclusive, but the end date is exclusive. For example, if <code>start</code> is <code>2017-01-01</code> and <code>end</code> is <code>2017-05-01</code>, then the cost and usage data is retrieved from <code>2017-01-01</code> up to and including <code>2017-04-30</code> but not including <code>2017-05-01</code>.',
    ),
  ),
  'TagKey?': type(TagKeySchema).and(
    type('unknown').describe('The key of the tag that you want to return values for.'),
  ),
  'Filter?': ExpressionSchema,
  'SortBy?': type(SortDefinitionsSchema).and(
    type('unknown').describe(
      "<p>The value that you want to sort the data by.</p> <p>The key represents cost and usage metrics. The following values are supported:</p> <ul> <li> <p> <code>BlendedCost</code> </p> </li> <li> <p> <code>UnblendedCost</code> </p> </li> <li> <p> <code>AmortizedCost</code> </p> </li> <li> <p> <code>NetAmortizedCost</code> </p> </li> <li> <p> <code>NetUnblendedCost</code> </p> </li> <li> <p> <code>UsageQuantity</code> </p> </li> <li> <p> <code>NormalizedUsageAmount</code> </p> </li> </ul> <p>The supported values for <code>SortOrder</code> are <code>ASCENDING</code> and <code>DESCENDING</code>.</p> <p>When you use <code>SortBy</code>, <code>NextPageToken</code> and <code>SearchString</code> aren't supported.</p>",
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      "<p>This field is only used when SortBy is provided in the request. The maximum number of objects that are returned for this request. If MaxResults isn't specified with SortBy, the request returns 1000 results as the default value for this parameter.</p> <p>For <code>GetTags</code>, MaxResults has an upper quota of 1000.</p>",
    ),
  ),
  'NextPageToken?': type(NextPageTokenSchema).and(
    type('unknown').describe(
      'The token to retrieve the next set of results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size.',
    ),
  ),
})

export type GetTagsRequest = typeof GetTagsRequestSchema.infer

export const GetUsageForecastResponseSchema = type({
  'Total?': type(MetricValueSchema).and(
    type('unknown').describe("How much you're forecasted to use over the forecast period."),
  ),
  'ForecastResultsByTime?': type(ForecastResultsByTimeSchema).and(
    type('unknown').describe(
      'The forecasts for your query, in order. For <code>DAILY</code> forecasts, this is a list of days. For <code>MONTHLY</code> forecasts, this is a list of months.',
    ),
  ),
})

export type GetUsageForecastResponse = typeof GetUsageForecastResponseSchema.infer

export const GetUsageForecastRequestSchema = type({
  TimePeriod: type(DateIntervalSchema).and(
    type('unknown').describe(
      "The start and end dates of the period that you want to retrieve usage forecast for. The start date is included in the period, but the end date isn't included in the period. For example, if <code>start</code> is <code>2017-01-01</code> and <code>end</code> is <code>2017-05-01</code>, then the cost and usage data is retrieved from <code>2017-01-01</code> up to and including <code>2017-04-30</code> but not including <code>2017-05-01</code>. The start date must be equal to or later than the current date to avoid a validation error.",
    ),
  ),
  Metric: type(MetricSchema).and(
    type('unknown').describe(
      '<p>Which metric Cost Explorer uses to create your forecast.</p> <p>Valid values for a <code>GetUsageForecast</code> call are the following:</p> <ul> <li> <p>USAGE_QUANTITY</p> </li> <li> <p>NORMALIZED_USAGE_AMOUNT</p> </li> </ul>',
    ),
  ),
  Granularity: type(GranularitySchema).and(
    type('unknown').describe(
      '<p>How granular you want the forecast to be. You can get 3 months of <code>DAILY</code> forecasts or 12 months of <code>MONTHLY</code> forecasts.</p> <p>The <code>GetUsageForecast</code> operation supports only <code>DAILY</code> and <code>MONTHLY</code> granularities.</p>',
    ),
  ),
  'Filter?': type(ExpressionSchema).and(
    type('unknown').describe(
      '<p>The filters that you want to use to filter your forecast. The <code>GetUsageForecast</code> API supports filtering by the following dimensions:</p> <ul> <li> <p> <code>AZ</code> </p> </li> <li> <p> <code>INSTANCE_TYPE</code> </p> </li> <li> <p> <code>LINKED_ACCOUNT</code> </p> </li> <li> <p> <code>LINKED_ACCOUNT_NAME</code> </p> </li> <li> <p> <code>OPERATION</code> </p> </li> <li> <p> <code>PURCHASE_TYPE</code> </p> </li> <li> <p> <code>REGION</code> </p> </li> <li> <p> <code>SERVICE</code> </p> </li> <li> <p> <code>USAGE_TYPE</code> </p> </li> <li> <p> <code>USAGE_TYPE_GROUP</code> </p> </li> <li> <p> <code>RECORD_TYPE</code> </p> </li> <li> <p> <code>OPERATING_SYSTEM</code> </p> </li> <li> <p> <code>TENANCY</code> </p> </li> <li> <p> <code>SCOPE</code> </p> </li> <li> <p> <code>PLATFORM</code> </p> </li> <li> <p> <code>SUBSCRIPTION_ID</code> </p> </li> <li> <p> <code>LEGAL_ENTITY_NAME</code> </p> </li> <li> <p> <code>DEPLOYMENT_OPTION</code> </p> </li> <li> <p> <code>DATABASE_ENGINE</code> </p> </li> <li> <p> <code>INSTANCE_TYPE_FAMILY</code> </p> </li> <li> <p> <code>BILLING_ENTITY</code> </p> </li> <li> <p> <code>RESERVATION_ID</code> </p> </li> <li> <p> <code>SAVINGS_PLAN_ARN</code> </p> </li> </ul>',
    ),
  ),
  'PredictionIntervalLevel?': type(PredictionIntervalLevelSchema).and(
    type('unknown').describe(
      'Amazon Web Services Cost Explorer always returns the mean forecast as a single point. You can request a prediction interval around the mean by specifying a confidence level. The higher the confidence level, the more confident Cost Explorer is about the actual value falling in the prediction interval. Higher confidence levels result in wider prediction intervals.',
    ),
  ),
})

export type GetUsageForecastRequest = typeof GetUsageForecastRequestSchema.infer

export const UnresolvableUsageUnitExceptionSchema = type('unknown')

export type UnresolvableUsageUnitException = typeof UnresolvableUsageUnitExceptionSchema.infer

export const CostAllocationTagTypeSchema = type("'AWSGenerated' | 'UserDefined'")

export type CostAllocationTagType = typeof CostAllocationTagTypeSchema.infer

export const CostAllocationTagStatusSchema = type("'Active' | 'Inactive'")

export type CostAllocationTagStatus = typeof CostAllocationTagStatusSchema.infer

export const CostAllocationTagSchema = type({
  TagKey: type(TagKeySchema).and(type('unknown').describe('The key for the cost allocation tag. ')),
  Type: type(CostAllocationTagTypeSchema).and(
    type('unknown').describe(
      'The type of cost allocation tag. You can use <code>AWSGenerated</code> or <code>UserDefined</code> type tags. <code>AWSGenerated</code> type tags are tags that Amazon Web Services defines and applies to support Amazon Web Services resources for cost allocation purposes. <code>UserDefined</code> type tags are tags that you define, create, and apply to resources. ',
    ),
  ),
  Status: type(CostAllocationTagStatusSchema).and(
    type('unknown').describe('The status of a cost allocation tag. '),
  ),
}).describe(
  'The cost allocation tag structure. This includes detailed metadata for the <code>CostAllocationTag</code> object. ',
)

export type CostAllocationTag = typeof CostAllocationTagSchema.infer

export const CostAllocationTagListSchema = type(type(CostAllocationTagSchema).array()).and(
  type('0 <= unknown[] <= 100'),
)

export type CostAllocationTagList = typeof CostAllocationTagListSchema.infer

export const ListCostAllocationTagsResponseSchema = type({
  'CostAllocationTags?': type(CostAllocationTagListSchema).and(
    type('unknown').describe(
      'A list of cost allocation tags that includes the detailed metadata for each one. ',
    ),
  ),
  'NextToken?': type(NextPageTokenSchema).and(
    type('unknown').describe(
      'The token to retrieve the next set of results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size. ',
    ),
  ),
})

export type ListCostAllocationTagsResponse = typeof ListCostAllocationTagsResponseSchema.infer

export const CostAllocationTagKeyListSchema = type(type(TagKeySchema).array()).and(
  type('1 <= unknown[] <= 100'),
)

export type CostAllocationTagKeyList = typeof CostAllocationTagKeyListSchema.infer

export const CostAllocationTagsMaxResultsSchema = type(
  'number.integer >= 1 & number.integer <= 1000',
)

export type CostAllocationTagsMaxResults = typeof CostAllocationTagsMaxResultsSchema.infer

export const ListCostAllocationTagsRequestSchema = type({
  'Status?': type(CostAllocationTagStatusSchema).and(
    type('unknown').describe(
      'The status of cost allocation tag keys that are returned for this request. ',
    ),
  ),
  'TagKeys?': type(CostAllocationTagKeyListSchema).and(
    type('unknown').describe(
      'The list of cost allocation tag keys that are returned for this request. ',
    ),
  ),
  'Type?': type(CostAllocationTagTypeSchema).and(
    type('unknown').describe(
      'The type of <code>CostAllocationTag</code> object that are returned for this request. The <code>AWSGenerated</code> type tags are tags that Amazon Web Services defines and applies to support Amazon Web Services resources for cost allocation purposes. The <code>UserDefined</code> type tags are tags that you define, create, and apply to resources. ',
    ),
  ),
  'NextToken?': type(NextPageTokenSchema).and(
    type('unknown').describe(
      'The token to retrieve the next set of results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size. ',
    ),
  ),
  'MaxResults?': type(CostAllocationTagsMaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of objects that are returned for this request. By default, the request returns 100 results. ',
    ),
  ),
})

export type ListCostAllocationTagsRequest = typeof ListCostAllocationTagsRequestSchema.infer

export const CostCategoryReferenceSchema = type({
  'CostCategoryArn?': type(ArnSchema).and(
    type('unknown').describe('The unique identifier for your Cost Category. '),
  ),
  'Name?': CostCategoryNameSchema,
  'EffectiveStart?': type(ZonedDateTimeSchema).and(
    type('unknown').describe("The Cost Category's effective start date."),
  ),
  'EffectiveEnd?': type(ZonedDateTimeSchema).and(
    type('unknown').describe("The Cost Category's effective end date."),
  ),
  'NumberOfRules?': type(NonNegativeIntegerSchema).and(
    type('unknown').describe(
      'The number of rules that are associated with a specific Cost Category. ',
    ),
  ),
  'ProcessingStatus?': type(CostCategoryProcessingStatusListSchema).and(
    type('unknown').describe(
      'The list of processing statuses for Cost Management products for a specific cost category. ',
    ),
  ),
  'Values?': type(CostCategoryValuesListSchema).and(
    type('unknown').describe('A list of unique cost category values in a specific cost category. '),
  ),
  'DefaultValue?': CostCategoryValueSchema,
}).describe(
  '<p>A reference to a Cost Category containing only enough information to identify the Cost Category.</p> <p>You can use this information to retrieve the full Cost Category information using <code>DescribeCostCategory</code>.</p>',
)

export type CostCategoryReference = typeof CostCategoryReferenceSchema.infer

export const CostCategoryReferencesListSchema = type(CostCategoryReferenceSchema).array()

export type CostCategoryReferencesList = typeof CostCategoryReferencesListSchema.infer

export const ListCostCategoryDefinitionsResponseSchema = type({
  'CostCategoryReferences?': type(CostCategoryReferencesListSchema).and(
    type('unknown').describe(
      'A reference to a Cost Category that contains enough information to identify the Cost Category. ',
    ),
  ),
  'NextToken?': type(NextPageTokenSchema).and(
    type('unknown').describe(
      'The token to retrieve the next set of results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size. ',
    ),
  ),
})

export type ListCostCategoryDefinitionsResponse =
  typeof ListCostCategoryDefinitionsResponseSchema.infer

export const CostCategoryMaxResultsSchema = type('number.integer >= 1 & number.integer <= 100')

export type CostCategoryMaxResults = typeof CostCategoryMaxResultsSchema.infer

export const ListCostCategoryDefinitionsRequestSchema = type({
  'EffectiveOn?': type(ZonedDateTimeSchema).and(
    type('unknown').describe('The date when the Cost Category was effective. '),
  ),
  'NextToken?': type(NextPageTokenSchema).and(
    type('unknown').describe(
      'The token to retrieve the next set of results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size. ',
    ),
  ),
  'MaxResults?': type(CostCategoryMaxResultsSchema).and(
    type('unknown').describe('The number of entries a paginated response contains. '),
  ),
})

export type ListCostCategoryDefinitionsRequest =
  typeof ListCostCategoryDefinitionsRequestSchema.infer

export const RecommendationIdSchema = type('string')
  .and(/^[\S\s]{8}-[\S\s]{4}-[\S\s]{4}-[\S\s]{4}-[\S\s]{12}$/)
  .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))

export type RecommendationId = typeof RecommendationIdSchema.infer

export const GenerationStatusSchema = type("'SUCCEEDED' | 'PROCESSING' | 'FAILED'")

export type GenerationStatus = typeof GenerationStatusSchema.infer

export const GenerationSummarySchema = type({
  'RecommendationId?': type(RecommendationIdSchema).and(
    type('unknown').describe('Indicates the ID for this specific recommendation.'),
  ),
  'GenerationStatus?': type(GenerationStatusSchema).and(
    type('unknown').describe(
      'Indicates whether the recommendation generation succeeded, is processing, or failed.',
    ),
  ),
  'GenerationStartedTime?': type(ZonedDateTimeSchema).and(
    type('unknown').describe('Indicates the start time of the recommendation generation.'),
  ),
  'GenerationCompletionTime?': type(ZonedDateTimeSchema).and(
    type('unknown').describe('Indicates the completion time of the recommendation generation.'),
  ),
  'EstimatedCompletionTime?': type(ZonedDateTimeSchema).and(
    type('unknown').describe(
      'Indicates the estimated time for when the recommendation generation will complete.',
    ),
  ),
}).describe('The summary of the Savings Plans recommendation generation.')

export type GenerationSummary = typeof GenerationSummarySchema.infer

export const GenerationSummaryListSchema = type(GenerationSummarySchema).array()

export type GenerationSummaryList = typeof GenerationSummaryListSchema.infer

export const ListSavingsPlansPurchaseRecommendationGenerationResponseSchema = type({
  'GenerationSummaryList?': type(GenerationSummaryListSchema).and(
    type('unknown').describe('The list of historical recommendation generations.'),
  ),
  'NextPageToken?': type(NextPageTokenSchema).and(
    type('unknown').describe('The token to retrieve the next set of results.'),
  ),
})

export type ListSavingsPlansPurchaseRecommendationGenerationResponse =
  typeof ListSavingsPlansPurchaseRecommendationGenerationResponseSchema.infer

export const RecommendationIdListSchema = type(RecommendationIdSchema).array()

export type RecommendationIdList = typeof RecommendationIdListSchema.infer

export const ListSavingsPlansPurchaseRecommendationGenerationRequestSchema = type({
  'GenerationStatus?': type(GenerationStatusSchema).and(
    type('unknown').describe('The status of the recommendation generation.'),
  ),
  'RecommendationIds?': type(RecommendationIdListSchema).and(
    type('unknown').describe('The IDs for each specific recommendation.'),
  ),
  'PageSize?': type(NonNegativeIntegerSchema).and(
    type('unknown').describe(
      'The number of recommendations that you want returned in a single response object.',
    ),
  ),
  'NextPageToken?': type(NextPageTokenSchema).and(
    type('unknown').describe('The token to retrieve the next set of results.'),
  ),
})

export type ListSavingsPlansPurchaseRecommendationGenerationRequest =
  typeof ListSavingsPlansPurchaseRecommendationGenerationRequestSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'ResourceTags?': type(ResourceTagListSchema).and(
    type('unknown').describe(
      'A list of tag key value pairs that are associated with the resource. ',
    ),
  ),
})

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const ListTagsForResourceRequestSchema = type({
  ResourceArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the resource. For a list of supported resources, see <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_ResourceTag.html">ResourceTag</a>.',
    ),
  ),
})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const ProvideAnomalyFeedbackResponseSchema = type({
  AnomalyId: type(GenericStringSchema).and(
    type('unknown').describe('The ID of the modified cost anomaly. '),
  ),
})

export type ProvideAnomalyFeedbackResponse = typeof ProvideAnomalyFeedbackResponseSchema.infer

export const ProvideAnomalyFeedbackRequestSchema = type({
  AnomalyId: type(GenericStringSchema).and(type('unknown').describe('A cost anomaly ID. ')),
  Feedback: type(AnomalyFeedbackTypeSchema).and(
    type('unknown').describe(
      'Describes whether the cost anomaly was a planned activity or you considered it an anomaly. ',
    ),
  ),
})

export type ProvideAnomalyFeedbackRequest = typeof ProvideAnomalyFeedbackRequestSchema.infer

export const StartSavingsPlansPurchaseRecommendationGenerationResponseSchema = type({
  'RecommendationId?': type(RecommendationIdSchema).and(
    type('unknown').describe('The ID for this specific recommendation.'),
  ),
  'GenerationStartedTime?': type(ZonedDateTimeSchema).and(
    type('unknown').describe('The start time of the recommendation generation.'),
  ),
  'EstimatedCompletionTime?': type(ZonedDateTimeSchema).and(
    type('unknown').describe(
      'The estimated time for when the recommendation generation will complete.',
    ),
  ),
})

export type StartSavingsPlansPurchaseRecommendationGenerationResponse =
  typeof StartSavingsPlansPurchaseRecommendationGenerationResponseSchema.infer

export const StartSavingsPlansPurchaseRecommendationGenerationRequestSchema = type({})

export type StartSavingsPlansPurchaseRecommendationGenerationRequest =
  typeof StartSavingsPlansPurchaseRecommendationGenerationRequestSchema.infer

export const GenerationExistsExceptionSchema = type('unknown')

export type GenerationExistsException = typeof GenerationExistsExceptionSchema.infer

export const TagResourceResponseSchema = type({})

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const TagResourceRequestSchema = type({
  ResourceArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the resource. For a list of supported resources, see <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_ResourceTag.html">ResourceTag</a>. ',
    ),
  ),
  ResourceTags: type(ResourceTagListSchema).and(
    type('unknown').describe(
      '<p> A list of tag key-value pairs to be added to the resource.</p> <p>Each tag consists of a key and a value, and each key must be unique for the resource. The following restrictions apply to resource tags:</p> <ul> <li> <p>Although the maximum number of array members is 200, you can assign a maximum of 50 user-tags to one resource. The remaining are reserved for Amazon Web Services use</p> </li> <li> <p>The maximum length of a key is 128 characters</p> </li> <li> <p>The maximum length of a value is 256 characters</p> </li> <li> <p>Keys and values can only contain alphanumeric characters, spaces, and any of the following: <code>_.:/=+@-</code> </p> </li> <li> <p>Keys and values are case sensitive</p> </li> <li> <p>Keys and values are trimmed for any leading or trailing whitespaces</p> </li> <li> <p>Don’t use <code>aws:</code> as a prefix for your keys. This prefix is reserved for Amazon Web Services use</p> </li> </ul>',
    ),
  ),
})

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const TooManyTagsExceptionSchema = type('unknown')

export type TooManyTagsException = typeof TooManyTagsExceptionSchema.infer

export const UntagResourceResponseSchema = type({})

export type UntagResourceResponse = typeof UntagResourceResponseSchema.infer

export const ResourceTagKeyListSchema = type(type(ResourceTagKeySchema).array()).and(
  type('0 <= unknown[] <= 200'),
)

export type ResourceTagKeyList = typeof ResourceTagKeyListSchema.infer

export const UntagResourceRequestSchema = type({
  ResourceArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the resource. For a list of supported resources, see <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_ResourceTag.html">ResourceTag</a>. ',
    ),
  ),
  ResourceTagKeys: type(ResourceTagKeyListSchema).and(
    type('unknown').describe(
      "A list of tag keys associated with tags that need to be removed from the resource. If you specify a tag key that doesn't exist, it's ignored. Although the maximum number of array members is 200, user-tag maximum is 50. The remaining are reserved for Amazon Web Services use. ",
    ),
  ),
})

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateAnomalyMonitorResponseSchema = type({
  MonitorArn: type(GenericStringSchema).and(
    type('unknown').describe('A cost anomaly monitor ARN. '),
  ),
})

export type UpdateAnomalyMonitorResponse = typeof UpdateAnomalyMonitorResponseSchema.infer

export const UpdateAnomalyMonitorRequestSchema = type({
  MonitorArn: type(GenericStringSchema).and(
    type('unknown').describe('Cost anomaly monitor Amazon Resource Names (ARNs). '),
  ),
  'MonitorName?': type(GenericStringSchema).and(
    type('unknown').describe('The new name for the cost anomaly monitor. '),
  ),
})

export type UpdateAnomalyMonitorRequest = typeof UpdateAnomalyMonitorRequestSchema.infer

export const UpdateAnomalySubscriptionResponseSchema = type({
  SubscriptionArn: type(GenericStringSchema).and(
    type('unknown').describe('A cost anomaly subscription ARN. '),
  ),
})

export type UpdateAnomalySubscriptionResponse = typeof UpdateAnomalySubscriptionResponseSchema.infer

export const UpdateAnomalySubscriptionRequestSchema = type({
  SubscriptionArn: type(GenericStringSchema).and(
    type('unknown').describe('A cost anomaly subscription Amazon Resource Name (ARN). '),
  ),
  'Threshold?': type(NullableNonNegativeDoubleSchema).and(
    type('unknown').describe(
      '<p>(deprecated)</p> <p>The update to the threshold value for receiving notifications. </p> <p>This field has been deprecated. To update a threshold, use ThresholdExpression. Continued use of Threshold will be treated as shorthand syntax for a ThresholdExpression.</p>Threshold has been deprecated in favor of ThresholdExpression',
    ),
  ),
  'Frequency?': type(AnomalySubscriptionFrequencySchema).and(
    type('unknown').describe(
      'The update to the frequency value that subscribers receive notifications. ',
    ),
  ),
  'MonitorArnList?': type(MonitorArnListSchema).and(
    type('unknown').describe('A list of cost anomaly monitor ARNs. '),
  ),
  'Subscribers?': type(SubscribersSchema).and(
    type('unknown').describe('The update to the subscriber list. '),
  ),
  'SubscriptionName?': type(GenericStringSchema).and(
    type('unknown').describe('The new name of the subscription. '),
  ),
  'ThresholdExpression?': type(ExpressionSchema).and(
    type('unknown').describe(
      '<p>The update to the <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_Expression.html">Expression</a> object used to specify the anomalies that you want to generate alerts for. This supports dimensions and nested expressions. The supported dimensions are <code>ANOMALY_TOTAL_IMPACT_ABSOLUTE</code> and <code>ANOMALY_TOTAL_IMPACT_PERCENTAGE</code>. The supported nested expression types are <code>AND</code> and <code>OR</code>. The match option <code>GREATER_THAN_OR_EQUAL</code> is required. Values must be numbers between 0 and 10,000,000,000.</p> <p>The following are examples of valid ThresholdExpressions:</p> <ul> <li> <p>Absolute threshold: <code>{ "Dimensions": { "Key": "ANOMALY_TOTAL_IMPACT_ABSOLUTE", "MatchOptions": [ "GREATER_THAN_OR_EQUAL" ], "Values": [ "100" ] } }</code> </p> </li> <li> <p>Percentage threshold: <code>{ "Dimensions": { "Key": "ANOMALY_TOTAL_IMPACT_PERCENTAGE", "MatchOptions": [ "GREATER_THAN_OR_EQUAL" ], "Values": [ "100" ] } }</code> </p> </li> <li> <p> <code>AND</code> two thresholds together: <code>{ "And": [ { "Dimensions": { "Key": "ANOMALY_TOTAL_IMPACT_ABSOLUTE", "MatchOptions": [ "GREATER_THAN_OR_EQUAL" ], "Values": [ "100" ] } }, { "Dimensions": { "Key": "ANOMALY_TOTAL_IMPACT_PERCENTAGE", "MatchOptions": [ "GREATER_THAN_OR_EQUAL" ], "Values": [ "100" ] } } ] }</code> </p> </li> <li> <p> <code>OR</code> two thresholds together: <code>{ "Or": [ { "Dimensions": { "Key": "ANOMALY_TOTAL_IMPACT_ABSOLUTE", "MatchOptions": [ "GREATER_THAN_OR_EQUAL" ], "Values": [ "100" ] } }, { "Dimensions": { "Key": "ANOMALY_TOTAL_IMPACT_PERCENTAGE", "MatchOptions": [ "GREATER_THAN_OR_EQUAL" ], "Values": [ "100" ] } } ] }</code> </p> </li> </ul>',
    ),
  ),
})

export type UpdateAnomalySubscriptionRequest = typeof UpdateAnomalySubscriptionRequestSchema.infer

export const ErrorMessageSchema = type('string')

export type ErrorMessage = typeof ErrorMessageSchema.infer

export const UpdateCostAllocationTagsStatusErrorSchema = type({
  'TagKey?': type(TagKeySchema).and(
    type('unknown').describe('The key for the cost allocation tag. '),
  ),
  'Code?': type(GenericStringSchema).and(
    type('unknown').describe('An error code representing why the action failed on this entry. '),
  ),
  'Message?': type(ErrorMessageSchema).and(
    type('unknown').describe('A message explaining why the action failed on this entry. '),
  ),
}).describe(
  "Gives a detailed description of the result of an action. It's on each cost allocation tag entry in the request. ",
)

export type UpdateCostAllocationTagsStatusError =
  typeof UpdateCostAllocationTagsStatusErrorSchema.infer

export const UpdateCostAllocationTagsStatusErrorsSchema = type(
  type(UpdateCostAllocationTagsStatusErrorSchema).array(),
).and(type('0 <= unknown[] <= 20'))

export type UpdateCostAllocationTagsStatusErrors =
  typeof UpdateCostAllocationTagsStatusErrorsSchema.infer

export const UpdateCostAllocationTagsStatusResponseSchema = type({
  'Errors?': type(UpdateCostAllocationTagsStatusErrorsSchema).and(
    type('unknown').describe(
      "A list of <code>UpdateCostAllocationTagsStatusError</code> objects with error details about each cost allocation tag that can't be updated. If there's no failure, an empty array returns. ",
    ),
  ),
})

export type UpdateCostAllocationTagsStatusResponse =
  typeof UpdateCostAllocationTagsStatusResponseSchema.infer

export const CostAllocationTagStatusEntrySchema = type({
  TagKey: type(TagKeySchema).and(type('unknown').describe('The key for the cost allocation tag. ')),
  Status: type(CostAllocationTagStatusSchema).and(
    type('unknown').describe('The status of a cost allocation tag. '),
  ),
}).describe(
  'The cost allocation tag status. The status of a key can either be active or inactive. ',
)

export type CostAllocationTagStatusEntry = typeof CostAllocationTagStatusEntrySchema.infer

export const CostAllocationTagStatusListSchema = type(
  type(CostAllocationTagStatusEntrySchema).array(),
).and(type('1 <= unknown[] <= 20'))

export type CostAllocationTagStatusList = typeof CostAllocationTagStatusListSchema.infer

export const UpdateCostAllocationTagsStatusRequestSchema = type({
  CostAllocationTagsStatus: type(CostAllocationTagStatusListSchema).and(
    type('unknown').describe(
      'The list of <code>CostAllocationTagStatusEntry</code> objects that are used to update cost allocation tags status for this request. ',
    ),
  ),
})

export type UpdateCostAllocationTagsStatusRequest =
  typeof UpdateCostAllocationTagsStatusRequestSchema.infer

export const UpdateCostCategoryDefinitionResponseSchema = type({
  'CostCategoryArn?': type(ArnSchema).and(
    type('unknown').describe('The unique identifier for your Cost Category. '),
  ),
  'EffectiveStart?': type(ZonedDateTimeSchema).and(
    type('unknown').describe(
      "The Cost Category's effective start date. It can only be a billing start date (first day of the month).",
    ),
  ),
})

export type UpdateCostCategoryDefinitionResponse =
  typeof UpdateCostCategoryDefinitionResponseSchema.infer

export const UpdateCostCategoryDefinitionRequestSchema = type({
  CostCategoryArn: type(ArnSchema).and(
    type('unknown').describe('The unique identifier for your Cost Category.'),
  ),
  'EffectiveStart?': type(ZonedDateTimeSchema).and(
    type('unknown').describe(
      "The Cost Category's effective start date. It can only be a billing start date (first day of the month). If the date isn't provided, it's the first day of the current month. Dates can't be before the previous twelve months, or in the future.",
    ),
  ),
  RuleVersion: CostCategoryRuleVersionSchema,
  Rules: type(CostCategoryRulesListSchema).and(
    type('unknown').describe(
      'The <code>Expression</code> object used to categorize costs. For more information, see <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_CostCategoryRule.html">CostCategoryRule </a>. ',
    ),
  ),
  'DefaultValue?': CostCategoryValueSchema,
  'SplitChargeRules?': type(CostCategorySplitChargeRulesListSchema).and(
    type('unknown').describe(
      ' The split charge rules used to allocate your charges between your Cost Category values. ',
    ),
  ),
})

export type UpdateCostCategoryDefinitionRequest =
  typeof UpdateCostCategoryDefinitionRequestSchema.infer

export const AttributeTypeSchema = type('string')

export type AttributeType = typeof AttributeTypeSchema.infer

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

export const postXAmzTargetAWSInsightsIndexServiceCreateAnomalyMonitorHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSInsightsIndexService.CreateAnomalyMonitor'",
    })['~standard'],
  },
  json: { '~standard': CreateAnomalyMonitorRequestSchema['~standard'] },
  response: { '~standard': CreateAnomalyMonitorResponseSchema['~standard'] },
})

export const postXAmzTargetAWSInsightsIndexServiceCreateAnomalySubscriptionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSInsightsIndexService.CreateAnomalySubscription'",
    })['~standard'],
  },
  json: { '~standard': CreateAnomalySubscriptionRequestSchema['~standard'] },
  response: { '~standard': CreateAnomalySubscriptionResponseSchema['~standard'] },
})

export const postXAmzTargetAWSInsightsIndexServiceCreateCostCategoryDefinitionHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSInsightsIndexService.CreateCostCategoryDefinition'",
      })['~standard'],
    },
    json: { '~standard': CreateCostCategoryDefinitionRequestSchema['~standard'] },
    response: { '~standard': CreateCostCategoryDefinitionResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSInsightsIndexServiceDeleteAnomalyMonitorHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSInsightsIndexService.DeleteAnomalyMonitor'",
    })['~standard'],
  },
  json: { '~standard': DeleteAnomalyMonitorRequestSchema['~standard'] },
  response: { '~standard': DeleteAnomalyMonitorResponseSchema['~standard'] },
})

export const postXAmzTargetAWSInsightsIndexServiceDeleteAnomalySubscriptionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSInsightsIndexService.DeleteAnomalySubscription'",
    })['~standard'],
  },
  json: { '~standard': DeleteAnomalySubscriptionRequestSchema['~standard'] },
  response: { '~standard': DeleteAnomalySubscriptionResponseSchema['~standard'] },
})

export const postXAmzTargetAWSInsightsIndexServiceDeleteCostCategoryDefinitionHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSInsightsIndexService.DeleteCostCategoryDefinition'",
      })['~standard'],
    },
    json: { '~standard': DeleteCostCategoryDefinitionRequestSchema['~standard'] },
    response: { '~standard': DeleteCostCategoryDefinitionResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSInsightsIndexServiceDescribeCostCategoryDefinitionHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSInsightsIndexService.DescribeCostCategoryDefinition'",
      })['~standard'],
    },
    json: { '~standard': DescribeCostCategoryDefinitionRequestSchema['~standard'] },
    response: { '~standard': DescribeCostCategoryDefinitionResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSInsightsIndexServiceGetAnomaliesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSInsightsIndexService.GetAnomalies'",
    })['~standard'],
  },
  json: { '~standard': GetAnomaliesRequestSchema['~standard'] },
  response: { '~standard': GetAnomaliesResponseSchema['~standard'] },
})

export const postXAmzTargetAWSInsightsIndexServiceGetAnomalyMonitorsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSInsightsIndexService.GetAnomalyMonitors'",
    })['~standard'],
  },
  json: { '~standard': GetAnomalyMonitorsRequestSchema['~standard'] },
  response: { '~standard': GetAnomalyMonitorsResponseSchema['~standard'] },
})

export const postXAmzTargetAWSInsightsIndexServiceGetAnomalySubscriptionsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSInsightsIndexService.GetAnomalySubscriptions'",
    })['~standard'],
  },
  json: { '~standard': GetAnomalySubscriptionsRequestSchema['~standard'] },
  response: { '~standard': GetAnomalySubscriptionsResponseSchema['~standard'] },
})

export const postXAmzTargetAWSInsightsIndexServiceGetCostAndUsageHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSInsightsIndexService.GetCostAndUsage'",
    })['~standard'],
  },
  json: { '~standard': GetCostAndUsageRequestSchema['~standard'] },
  response: { '~standard': GetCostAndUsageResponseSchema['~standard'] },
})

export const postXAmzTargetAWSInsightsIndexServiceGetCostAndUsageWithResourcesHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSInsightsIndexService.GetCostAndUsageWithResources'",
      })['~standard'],
    },
    json: { '~standard': GetCostAndUsageWithResourcesRequestSchema['~standard'] },
    response: { '~standard': GetCostAndUsageWithResourcesResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSInsightsIndexServiceGetCostCategoriesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSInsightsIndexService.GetCostCategories'",
    })['~standard'],
  },
  json: { '~standard': GetCostCategoriesRequestSchema['~standard'] },
  response: { '~standard': GetCostCategoriesResponseSchema['~standard'] },
})

export const postXAmzTargetAWSInsightsIndexServiceGetCostForecastHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSInsightsIndexService.GetCostForecast'",
    })['~standard'],
  },
  json: { '~standard': GetCostForecastRequestSchema['~standard'] },
  response: { '~standard': GetCostForecastResponseSchema['~standard'] },
})

export const postXAmzTargetAWSInsightsIndexServiceGetDimensionValuesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSInsightsIndexService.GetDimensionValues'",
    })['~standard'],
  },
  json: { '~standard': GetDimensionValuesRequestSchema['~standard'] },
  response: { '~standard': GetDimensionValuesResponseSchema['~standard'] },
})

export const postXAmzTargetAWSInsightsIndexServiceGetReservationCoverageHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSInsightsIndexService.GetReservationCoverage'",
    })['~standard'],
  },
  json: { '~standard': GetReservationCoverageRequestSchema['~standard'] },
  response: { '~standard': GetReservationCoverageResponseSchema['~standard'] },
})

export const postXAmzTargetAWSInsightsIndexServiceGetReservationPurchaseRecommendationHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSInsightsIndexService.GetReservationPurchaseRecommendation'",
      })['~standard'],
    },
    json: { '~standard': GetReservationPurchaseRecommendationRequestSchema['~standard'] },
    response: { '~standard': GetReservationPurchaseRecommendationResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSInsightsIndexServiceGetReservationUtilizationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSInsightsIndexService.GetReservationUtilization'",
    })['~standard'],
  },
  json: { '~standard': GetReservationUtilizationRequestSchema['~standard'] },
  response: { '~standard': GetReservationUtilizationResponseSchema['~standard'] },
})

export const postXAmzTargetAWSInsightsIndexServiceGetRightsizingRecommendationHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSInsightsIndexService.GetRightsizingRecommendation'",
      })['~standard'],
    },
    json: { '~standard': GetRightsizingRecommendationRequestSchema['~standard'] },
    response: { '~standard': GetRightsizingRecommendationResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSInsightsIndexServiceGetSavingsPlansCoverageHandler = defineHandler({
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
      'x-amz-target': "'AWSInsightsIndexService.GetSavingsPlansCoverage'",
    })['~standard'],
  },
  json: { '~standard': GetSavingsPlansCoverageRequestSchema['~standard'] },
  response: { '~standard': GetSavingsPlansCoverageResponseSchema['~standard'] },
})

export const postXAmzTargetAWSInsightsIndexServiceGetSavingsPlansPurchaseRecommendationHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSInsightsIndexService.GetSavingsPlansPurchaseRecommendation'",
      })['~standard'],
    },
    json: { '~standard': GetSavingsPlansPurchaseRecommendationRequestSchema['~standard'] },
    response: { '~standard': GetSavingsPlansPurchaseRecommendationResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSInsightsIndexServiceGetSavingsPlansUtilizationHandler = defineHandler(
  {
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSInsightsIndexService.GetSavingsPlansUtilization'",
      })['~standard'],
    },
    json: { '~standard': GetSavingsPlansUtilizationRequestSchema['~standard'] },
    response: { '~standard': GetSavingsPlansUtilizationResponseSchema['~standard'] },
  },
)

export const postXAmzTargetAWSInsightsIndexServiceGetSavingsPlansUtilizationDetailsHandler =
  defineHandler({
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
        'x-amz-target': "'AWSInsightsIndexService.GetSavingsPlansUtilizationDetails'",
      })['~standard'],
    },
    json: { '~standard': GetSavingsPlansUtilizationDetailsRequestSchema['~standard'] },
    response: { '~standard': GetSavingsPlansUtilizationDetailsResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSInsightsIndexServiceGetTagsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSInsightsIndexService.GetTags'",
    })['~standard'],
  },
  json: { '~standard': GetTagsRequestSchema['~standard'] },
  response: { '~standard': GetTagsResponseSchema['~standard'] },
})

export const postXAmzTargetAWSInsightsIndexServiceGetUsageForecastHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSInsightsIndexService.GetUsageForecast'",
    })['~standard'],
  },
  json: { '~standard': GetUsageForecastRequestSchema['~standard'] },
  response: { '~standard': GetUsageForecastResponseSchema['~standard'] },
})

export const postXAmzTargetAWSInsightsIndexServiceListCostAllocationTagsHandler = defineHandler({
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
      'x-amz-target': "'AWSInsightsIndexService.ListCostAllocationTags'",
    })['~standard'],
  },
  json: { '~standard': ListCostAllocationTagsRequestSchema['~standard'] },
  response: { '~standard': ListCostAllocationTagsResponseSchema['~standard'] },
})

export const postXAmzTargetAWSInsightsIndexServiceListCostCategoryDefinitionsHandler =
  defineHandler({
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
        'x-amz-target': "'AWSInsightsIndexService.ListCostCategoryDefinitions'",
      })['~standard'],
    },
    json: { '~standard': ListCostCategoryDefinitionsRequestSchema['~standard'] },
    response: { '~standard': ListCostCategoryDefinitionsResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSInsightsIndexServiceListSavingsPlansPurchaseRecommendationGenerationHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target':
          "'AWSInsightsIndexService.ListSavingsPlansPurchaseRecommendationGeneration'",
      })['~standard'],
    },
    json: {
      '~standard': ListSavingsPlansPurchaseRecommendationGenerationRequestSchema['~standard'],
    },
    response: {
      '~standard': ListSavingsPlansPurchaseRecommendationGenerationResponseSchema['~standard'],
    },
  })

export const postXAmzTargetAWSInsightsIndexServiceListTagsForResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSInsightsIndexService.ListTagsForResource'",
    })['~standard'],
  },
  json: { '~standard': ListTagsForResourceRequestSchema['~standard'] },
  response: { '~standard': ListTagsForResourceResponseSchema['~standard'] },
})

export const postXAmzTargetAWSInsightsIndexServiceProvideAnomalyFeedbackHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSInsightsIndexService.ProvideAnomalyFeedback'",
    })['~standard'],
  },
  json: { '~standard': ProvideAnomalyFeedbackRequestSchema['~standard'] },
  response: { '~standard': ProvideAnomalyFeedbackResponseSchema['~standard'] },
})

export const postXAmzTargetAWSInsightsIndexServiceStartSavingsPlansPurchaseRecommendationGenerationHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target':
          "'AWSInsightsIndexService.StartSavingsPlansPurchaseRecommendationGeneration'",
      })['~standard'],
    },
    json: {
      '~standard': StartSavingsPlansPurchaseRecommendationGenerationRequestSchema['~standard'],
    },
    response: {
      '~standard': StartSavingsPlansPurchaseRecommendationGenerationResponseSchema['~standard'],
    },
  })

export const postXAmzTargetAWSInsightsIndexServiceTagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSInsightsIndexService.TagResource'",
    })['~standard'],
  },
  json: { '~standard': TagResourceRequestSchema['~standard'] },
  response: { '~standard': TagResourceResponseSchema['~standard'] },
})

export const postXAmzTargetAWSInsightsIndexServiceUntagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSInsightsIndexService.UntagResource'",
    })['~standard'],
  },
  json: { '~standard': UntagResourceRequestSchema['~standard'] },
  response: { '~standard': UntagResourceResponseSchema['~standard'] },
})

export const postXAmzTargetAWSInsightsIndexServiceUpdateAnomalyMonitorHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSInsightsIndexService.UpdateAnomalyMonitor'",
    })['~standard'],
  },
  json: { '~standard': UpdateAnomalyMonitorRequestSchema['~standard'] },
  response: { '~standard': UpdateAnomalyMonitorResponseSchema['~standard'] },
})

export const postXAmzTargetAWSInsightsIndexServiceUpdateAnomalySubscriptionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSInsightsIndexService.UpdateAnomalySubscription'",
    })['~standard'],
  },
  json: { '~standard': UpdateAnomalySubscriptionRequestSchema['~standard'] },
  response: { '~standard': UpdateAnomalySubscriptionResponseSchema['~standard'] },
})

export const postXAmzTargetAWSInsightsIndexServiceUpdateCostAllocationTagsStatusHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSInsightsIndexService.UpdateCostAllocationTagsStatus'",
      })['~standard'],
    },
    json: { '~standard': UpdateCostAllocationTagsStatusRequestSchema['~standard'] },
    response: { '~standard': UpdateCostAllocationTagsStatusResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSInsightsIndexServiceUpdateCostCategoryDefinitionHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSInsightsIndexService.UpdateCostCategoryDefinition'",
      })['~standard'],
    },
    json: { '~standard': UpdateCostCategoryDefinitionRequestSchema['~standard'] },
    response: { '~standard': UpdateCostCategoryDefinitionResponseSchema['~standard'] },
  })
