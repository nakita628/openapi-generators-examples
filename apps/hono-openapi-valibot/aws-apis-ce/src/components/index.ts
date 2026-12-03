import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const GenericStringSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\S\s]*/), v.minCodePoints(0), v.maxCodePoints(1024)),
  v.metadata({ ref: 'GenericString' }),
)

export type GenericString = v.InferOutput<typeof GenericStringSchema>

export const CreateAnomalyMonitorResponseSchema = v.pipe(
  v.object({
    MonitorArn: v.intersect([
      GenericStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique identifier of your newly created cost anomaly detection monitor.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'CreateAnomalyMonitorResponse' }),
)

export type CreateAnomalyMonitorResponse = v.InferOutput<typeof CreateAnomalyMonitorResponseSchema>

export const YearMonthDaySchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/(\d{4}-\d{2}-\d{2})(T\d{2}:\d{2}:\d{2}Z)?/),
    v.minCodePoints(0),
    v.maxCodePoints(40),
  ),
  v.metadata({ ref: 'YearMonthDay' }),
)

export type YearMonthDay = v.InferOutput<typeof YearMonthDaySchema>

export const MonitorTypeSchema = v.pipe(
  v.picklist(['DIMENSIONAL', 'CUSTOM']),
  v.metadata({ ref: 'MonitorType' }),
)

export type MonitorType = v.InferOutput<typeof MonitorTypeSchema>

export const MonitorDimensionSchema = v.pipe(
  v.literal('SERVICE'),
  v.metadata({ ref: 'MonitorDimension' }),
)

export type MonitorDimension = v.InferOutput<typeof MonitorDimensionSchema>

export const DimensionSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'Dimension' }),
)

export type Dimension = v.InferOutput<typeof DimensionSchema>

export const ValueSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\S\s]*/), v.minCodePoints(0), v.maxCodePoints(1024)),
  v.metadata({ ref: 'Value' }),
)

export type Value = v.InferOutput<typeof ValueSchema>

export const ValuesSchema = v.pipe(v.array(ValueSchema), v.metadata({ ref: 'Values' }))

export type Values = v.InferOutput<typeof ValuesSchema>

export const MatchOptionSchema = v.pipe(
  v.picklist([
    'EQUALS',
    'ABSENT',
    'STARTS_WITH',
    'ENDS_WITH',
    'CONTAINS',
    'CASE_SENSITIVE',
    'CASE_INSENSITIVE',
    'GREATER_THAN_OR_EQUAL',
  ]),
  v.metadata({ ref: 'MatchOption' }),
)

export type MatchOption = v.InferOutput<typeof MatchOptionSchema>

export const MatchOptionsSchema = v.pipe(
  v.array(MatchOptionSchema),
  v.metadata({ ref: 'MatchOptions' }),
)

export type MatchOptions = v.InferOutput<typeof MatchOptionsSchema>

export const DimensionValuesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Key: v.intersect([
          DimensionSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The names of the metadata types that you can use to filter and group your results. For example, <code>AZ</code> returns a list of Availability Zones.</p> <p>Not all dimensions are supported in each API. Refer to the documentation for each specific API to see what is supported.</p> <p> <code>LINK_ACCOUNT_NAME</code> and <code>SERVICE_CODE</code> can only be used in <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_CostCategoryRule.html">CostCategoryRule</a>.</p> <p> <code>ANOMALY_TOTAL_IMPACT_ABSOLUTE</code> and <code>ANOMALY_TOTAL_IMPACT_PERCENTAGE</code> can only be used in <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_AnomalySubscription.html">AnomalySubscriptions</a>.</p>',
            ),
          ),
        ]),
        Values: v.intersect([
          ValuesSchema,
          v.pipe(
            v.any(),
            v.description(
              'The metadata values that you can use to filter and group your results. You can use <code>GetDimensionValues</code> to find specific values.',
            ),
          ),
        ]),
        MatchOptions: v.intersect([
          MatchOptionsSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The match options that you can use to filter your results.</p> <p> <code>MatchOptions</code> is only applicable for actions related to Cost Category and Anomaly Subscriptions. Refer to the documentation for each specific API to see what is supported.</p> <p>The default values for <code>MatchOptions</code> are <code>EQUALS</code> and <code>CASE_SENSITIVE</code>.</p>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'The metadata that you can use to filter and group your results. You can use <code>GetDimensionValues</code> to find specific values.',
    ),
  ),
  v.metadata({ ref: 'DimensionValues' }),
)

export type DimensionValues = v.InferOutput<typeof DimensionValuesSchema>

export const TagKeySchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\S\s]*/), v.minCodePoints(0), v.maxCodePoints(1024)),
  v.metadata({ ref: 'TagKey' }),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagValuesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Key: v.intersect([TagKeySchema, v.pipe(v.any(), v.description('The key for the tag.'))]),
        Values: v.intersect([
          ValuesSchema,
          v.pipe(v.any(), v.description('The specific value of the tag.')),
        ]),
        MatchOptions: v.intersect([
          MatchOptionsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The match options that you can use to filter your results. <code>MatchOptions</code> is only applicable for actions related to Cost Category. The default values for <code>MatchOptions</code> are <code>EQUALS</code> and <code>CASE_SENSITIVE</code>.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      "<p>The values that are available for a tag.</p> <p>If <code>Values</code> and <code>Key</code> aren't specified, the <code>ABSENT</code> <code>MatchOption</code> is applied to all tags. That is, it's filtered on resources with no tags.</p> <p>If <code>Key</code> is provided and <code>Values</code> isn't specified, the <code>ABSENT</code> <code>MatchOption</code> is applied to the tag <code>Key</code> only. That is, it's filtered on resources without the given tag key.</p>",
    ),
  ),
  v.metadata({ ref: 'TagValues' }),
)

export type TagValues = v.InferOutput<typeof TagValuesSchema>

export const CostCategoryNameSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
    v.description('The unique name of the Cost Category.'),
  ),
  v.metadata({ ref: 'CostCategoryName' }),
)

export type CostCategoryName = v.InferOutput<typeof CostCategoryNameSchema>

export const CostCategoryValuesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Key: CostCategoryNameSchema,
        Values: v.intersect([
          ValuesSchema,
          v.pipe(v.any(), v.description('The specific value of the Cost Category.')),
        ]),
        MatchOptions: v.intersect([
          MatchOptionsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The match options that you can use to filter your results. MatchOptions is only applicable for actions related to cost category. The default values for <code>MatchOptions</code> is <code>EQUALS</code> and <code>CASE_SENSITIVE</code>. ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      "<p>The Cost Categories values used for filtering the costs.</p> <p>If <code>Values</code> and <code>Key</code> are not specified, the <code>ABSENT</code> <code>MatchOption</code> is applied to all Cost Categories. That is, it filters on resources that aren't mapped to any Cost Categories.</p> <p>If <code>Values</code> is provided and <code>Key</code> isn't specified, the <code>ABSENT</code> <code>MatchOption</code> is applied to the Cost Categories <code>Key</code> only. That is, it filters on resources without the given Cost Categories key.</p>",
    ),
  ),
  v.metadata({ ref: 'CostCategoryValues' }),
)

export type CostCategoryValues = v.InferOutput<typeof CostCategoryValuesSchema>

type ExpressionType = {
  Or?: (v.InferOutput<typeof ExpressionsSchema> & { [key: string]: unknown }) | undefined
  And?: (v.InferOutput<typeof ExpressionsSchema> & { [key: string]: unknown }) | undefined
  Not?: (ExpressionType & { [key: string]: unknown }) | undefined
  Dimensions?:
    | (v.InferOutput<typeof DimensionValuesSchema> & { [key: string]: unknown })
    | undefined
  Tags?: (v.InferOutput<typeof TagValuesSchema> & { [key: string]: unknown }) | undefined
  CostCategories?:
    | (v.InferOutput<typeof CostCategoryValuesSchema> & { [key: string]: unknown })
    | undefined
}

export const ExpressionSchema: v.GenericSchema<ExpressionType> = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Or: v.intersect([
          v.lazy(() => ExpressionsSchema),
          v.pipe(
            v.any(),
            v.description('Return results that match either <code>Dimension</code> object.'),
          ),
        ]),
        And: v.intersect([
          v.lazy(() => ExpressionsSchema),
          v.pipe(
            v.any(),
            v.description('Return results that match both <code>Dimension</code> objects.'),
          ),
        ]),
        Not: v.intersect([
          v.lazy(() => ExpressionSchema),
          v.pipe(
            v.any(),
            v.description("Return results that don't match a <code>Dimension</code> object."),
          ),
        ]),
        Dimensions: v.intersect([
          DimensionValuesSchema,
          v.pipe(
            v.any(),
            v.description(
              'The specific <code>Dimension</code> to use for <code>Expression</code>.',
            ),
          ),
        ]),
        Tags: v.intersect([
          TagValuesSchema,
          v.pipe(
            v.any(),
            v.description('The specific <code>Tag</code> to use for <code>Expression</code>.'),
          ),
        ]),
        CostCategories: v.intersect([
          CostCategoryValuesSchema,
          v.pipe(
            v.any(),
            v.description("The filter that's based on <code>CostCategory</code> values."),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>Use <code>Expression</code> to filter in various Cost Explorer APIs.</p> <p>Not all <code>Expression</code> types are supported in each API. Refer to the documentation for each specific API to see what is supported.</p> <p>There are two patterns:</p> <ul> <li> <p>Simple dimension values.</p> <ul> <li> <p>There are three types of simple dimension values: <code>CostCategories</code>, <code>Tags</code>, and <code>Dimensions</code>.</p> <ul> <li> <p>Specify the <code>CostCategories</code> field to define a filter that acts on Cost Categories.</p> </li> <li> <p>Specify the <code>Tags</code> field to define a filter that acts on Cost Allocation Tags.</p> </li> <li> <p>Specify the <code>Dimensions</code> field to define a filter that acts on the <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_DimensionValues.html"> <code>DimensionValues</code> </a>.</p> </li> </ul> </li> <li> <p>For each filter type, you can set the dimension name and values for the filters that you plan to use.</p> <ul> <li> <p>For example, you can filter for <code>REGION==us-east-1 OR REGION==us-west-1</code>. For <code>GetRightsizingRecommendation</code>, the Region is a full name (for example, <code>REGION==US East (N. Virginia)</code>.</p> </li> <li> <p>The corresponding <code>Expression</code> for this example is as follows: <code>{ "Dimensions": { "Key": "REGION", "Values": [ "us-east-1", “us-west-1” ] } }</code> </p> </li> <li> <p>As shown in the previous example, lists of dimension values are combined with <code>OR</code> when applying the filter.</p> </li> </ul> </li> <li> <p>You can also set different match options to further control how the filter behaves. Not all APIs support match options. Refer to the documentation for each specific API to see what is supported.</p> <ul> <li> <p>For example, you can filter for linked account names that start with “a”.</p> </li> <li> <p>The corresponding <code>Expression</code> for this example is as follows: <code>{ "Dimensions": { "Key": "LINKED_ACCOUNT_NAME", "MatchOptions": [ "STARTS_WITH" ], "Values": [ "a" ] } }</code> </p> </li> </ul> </li> </ul> </li> <li> <p>Compound <code>Expression</code> types with logical operations.</p> <ul> <li> <p>You can use multiple <code>Expression</code> types and the logical operators <code>AND/OR/NOT</code> to create a list of one or more <code>Expression</code> objects. By doing this, you can filter by more advanced options.</p> </li> <li> <p>For example, you can filter by <code>((REGION == us-east-1 OR REGION == us-west-1) OR (TAG.Type == Type1)) AND (USAGE_TYPE != DataTransfer)</code>.</p> </li> <li> <p>The corresponding <code>Expression</code> for this example is as follows: <code>{ "And": [ {"Or": [ {"Dimensions": { "Key": "REGION", "Values": [ "us-east-1", "us-west-1" ] }}, {"Tags": { "Key": "TagName", "Values": ["Value1"] } } ]}, {"Not": {"Dimensions": { "Key": "USAGE_TYPE", "Values": ["DataTransfer"] }}} ] } </code> </p> </li> </ul> <note> <p>Because each <code>Expression</code> can have only one operator, the service returns an error if more than one is specified. The following example shows an <code>Expression</code> object that creates an error: <code> { "And": [ ... ], "Dimensions": { "Key": "USAGE_TYPE", "Values": [ "DataTransfer" ] } } </code> </p> <p>The following is an example of the corresponding error message: <code>"Expression has more than one roots. Only one root operator is allowed for each expression: And, Or, Not, Dimensions, Tags, CostCategories"</code> </p> </note> </li> </ul> <note> <p>For the <code>GetRightsizingRecommendation</code> action, a combination of OR and NOT isn\'t supported. OR isn\'t supported between different dimensions, or dimensions and tags. NOT operators aren\'t supported. Dimensions are also limited to <code>LINKED_ACCOUNT</code>, <code>REGION</code>, or <code>RIGHTSIZING_TYPE</code>.</p> <p>For the <code>GetReservationPurchaseRecommendation</code> action, only NOT is supported. AND and OR aren\'t supported. Dimensions are limited to <code>LINKED_ACCOUNT</code>.</p> </note>',
    ),
  ),
  v.metadata({ ref: 'Expression' }),
)

export type Expression = v.InferOutput<typeof ExpressionSchema>

type ExpressionsType = v.InferOutput<typeof ExpressionSchema>[]

export const ExpressionsSchema: v.GenericSchema<ExpressionsType> = v.pipe(
  v.array(v.lazy(() => ExpressionSchema)),
  v.metadata({ ref: 'Expressions' }),
)

export type Expressions = v.InferOutput<typeof ExpressionsSchema>

export const NonNegativeIntegerSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0)),
  v.metadata({ ref: 'NonNegativeInteger' }),
)

export type NonNegativeInteger = v.InferOutput<typeof NonNegativeIntegerSchema>

export const AnomalyMonitorSchema = v.pipe(
  v.pipe(
    v.object({
      MonitorArn: v.optional(
        v.intersect([
          GenericStringSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) value. ')),
        ]),
      ),
      MonitorName: v.intersect([
        GenericStringSchema,
        v.pipe(v.any(), v.description('The name of the monitor. ')),
      ]),
      CreationDate: v.optional(
        v.intersect([
          YearMonthDaySchema,
          v.pipe(v.any(), v.description('The date when the monitor was created. ')),
        ]),
      ),
      LastUpdatedDate: v.optional(
        v.intersect([
          YearMonthDaySchema,
          v.pipe(v.any(), v.description('The date when the monitor was last updated. ')),
        ]),
      ),
      LastEvaluatedDate: v.optional(
        v.intersect([
          YearMonthDaySchema,
          v.pipe(
            v.any(),
            v.description('The date when the monitor last evaluated for anomalies. '),
          ),
        ]),
      ),
      MonitorType: v.intersect([
        MonitorTypeSchema,
        v.pipe(v.any(), v.description('The possible type values. ')),
      ]),
      MonitorDimension: v.optional(
        v.intersect([
          MonitorDimensionSchema,
          v.pipe(v.any(), v.description('The dimensions to evaluate. ')),
        ]),
      ),
      MonitorSpecification: v.optional(ExpressionSchema),
      DimensionalValueCount: v.optional(
        v.intersect([
          NonNegativeIntegerSchema,
          v.pipe(v.any(), v.description('The value for evaluated dimensions. ')),
        ]),
      ),
    }),
    v.description(
      "This object continuously inspects your account's cost data for anomalies. It's based on <code>MonitorType</code> and <code>MonitorSpecification</code>. The content consists of detailed metadata and the current status of the monitor object. ",
    ),
  ),
  v.metadata({ ref: 'AnomalyMonitor' }),
)

export type AnomalyMonitor = v.InferOutput<typeof AnomalyMonitorSchema>

export const ResourceTagKeySchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
    v.minCodePoints(1),
    v.maxCodePoints(128),
  ),
  v.metadata({ ref: 'ResourceTagKey' }),
)

export type ResourceTagKey = v.InferOutput<typeof ResourceTagKeySchema>

export const ResourceTagValueSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
    v.minCodePoints(0),
    v.maxCodePoints(256),
  ),
  v.metadata({ ref: 'ResourceTagValue' }),
)

export type ResourceTagValue = v.InferOutput<typeof ResourceTagValueSchema>

export const ResourceTagSchema = v.pipe(
  v.pipe(
    v.object({
      Key: v.intersect([
        ResourceTagKeySchema,
        v.pipe(v.any(), v.description("The key that's associated with the tag. ")),
      ]),
      Value: v.intersect([
        ResourceTagValueSchema,
        v.pipe(v.any(), v.description("The value that's associated with the tag. ")),
      ]),
    }),
    v.description(
      '<p>The tag structure that contains a tag key and value. </p> <note> <p>Tagging is supported only for the following Cost Explorer resource types: <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_AnomalyMonitor.html"> <code>AnomalyMonitor</code> </a>, <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_AnomalySubscription.html"> <code>AnomalySubscription</code> </a>, <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_CostCategory.html"> <code>CostCategory</code> </a>.</p> </note>',
    ),
  ),
  v.metadata({ ref: 'ResourceTag' }),
)

export type ResourceTag = v.InferOutput<typeof ResourceTagSchema>

export const ResourceTagListSchema = v.pipe(
  v.pipe(v.array(ResourceTagSchema), v.minLength(0), v.maxLength(200)),
  v.metadata({ ref: 'ResourceTagList' }),
)

export type ResourceTagList = v.InferOutput<typeof ResourceTagListSchema>

export const CreateAnomalyMonitorRequestSchema = v.pipe(
  v.object({
    AnomalyMonitor: v.intersect([
      AnomalyMonitorSchema,
      v.pipe(
        v.any(),
        v.description('The cost anomaly detection monitor object that you want to create.'),
      ),
    ]),
    ResourceTags: v.optional(
      v.intersect([
        ResourceTagListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An optional list of tags to associate with the specified <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_AnomalyMonitor.html"> <code>AnomalyMonitor</code> </a>. You can use resource tags to control access to your <code>monitor</code> using IAM policies.</p> <p>Each tag consists of a key and a value, and each key must be unique for the resource. The following restrictions apply to resource tags:</p> <ul> <li> <p>Although the maximum number of array members is 200, you can assign a maximum of 50 user-tags to one resource. The remaining are reserved for Amazon Web Services use</p> </li> <li> <p>The maximum length of a key is 128 characters</p> </li> <li> <p>The maximum length of a value is 256 characters</p> </li> <li> <p>Keys and values can only contain alphanumeric characters, spaces, and any of the following: <code>_.:/=+@-</code> </p> </li> <li> <p>Keys and values are case sensitive</p> </li> <li> <p>Keys and values are trimmed for any leading or trailing whitespaces</p> </li> <li> <p>Don’t use <code>aws:</code> as a prefix for your keys. This prefix is reserved for Amazon Web Services use</p> </li> </ul>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateAnomalyMonitorRequest' }),
)

export type CreateAnomalyMonitorRequest = v.InferOutput<typeof CreateAnomalyMonitorRequestSchema>

export const LimitExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'LimitExceededException' }),
)

export type LimitExceededException = v.InferOutput<typeof LimitExceededExceptionSchema>

export const CreateAnomalySubscriptionResponseSchema = v.pipe(
  v.object({
    SubscriptionArn: v.intersect([
      GenericStringSchema,
      v.pipe(
        v.any(),
        v.description('The unique identifier of your newly created cost anomaly subscription. '),
      ),
    ]),
  }),
  v.metadata({ ref: 'CreateAnomalySubscriptionResponse' }),
)

export type CreateAnomalySubscriptionResponse = v.InferOutput<
  typeof CreateAnomalySubscriptionResponseSchema
>

export const ArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:[-a-zA-Z0-9\/:_]+/),
    v.minCodePoints(20),
    v.maxCodePoints(2048),
  ),
  v.metadata({ ref: 'Arn' }),
)

export type Arn = v.InferOutput<typeof ArnSchema>

export const MonitorArnListSchema = v.pipe(
  v.array(ArnSchema),
  v.metadata({ ref: 'MonitorArnList' }),
)

export type MonitorArnList = v.InferOutput<typeof MonitorArnListSchema>

export const SubscriberAddressSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /(^[a-zA-Z0-9.!#$%&'*+=?^_‘{|}~-]+@[a-zA-Z0-9_-]+(\.[a-zA-Z0-9_-]+)+$)|(^arn:(aws[a-zA-Z-]*):sns:[a-zA-Z0-9-]+:[0-9]{12}:[a-zA-Z0-9_-]+(\.fifo)?$)/,
    ),
    v.minCodePoints(6),
    v.maxCodePoints(302),
  ),
  v.metadata({ ref: 'SubscriberAddress' }),
)

export type SubscriberAddress = v.InferOutput<typeof SubscriberAddressSchema>

export const SubscriberTypeSchema = v.pipe(
  v.picklist(['EMAIL', 'SNS']),
  v.metadata({ ref: 'SubscriberType' }),
)

export type SubscriberType = v.InferOutput<typeof SubscriberTypeSchema>

export const SubscriberStatusSchema = v.pipe(
  v.picklist(['CONFIRMED', 'DECLINED']),
  v.metadata({ ref: 'SubscriberStatus' }),
)

export type SubscriberStatus = v.InferOutput<typeof SubscriberStatusSchema>

export const SubscriberSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Address: v.intersect([
          SubscriberAddressSchema,
          v.pipe(
            v.any(),
            v.description(
              'The email address or SNS Amazon Resource Name (ARN). This depends on the <code>Type</code>. ',
            ),
          ),
        ]),
        Type: v.intersect([
          SubscriberTypeSchema,
          v.pipe(v.any(), v.description('The notification delivery channel. ')),
        ]),
        Status: v.intersect([
          SubscriberStatusSchema,
          v.pipe(v.any(), v.description('Indicates if the subscriber accepts the notifications. ')),
        ]),
      }),
    ),
    v.description('The recipient of <code>AnomalySubscription</code> notifications. '),
  ),
  v.metadata({ ref: 'Subscriber' }),
)

export type Subscriber = v.InferOutput<typeof SubscriberSchema>

export const SubscribersSchema = v.pipe(
  v.array(SubscriberSchema),
  v.metadata({ ref: 'Subscribers' }),
)

export type Subscribers = v.InferOutput<typeof SubscribersSchema>

export const NullableNonNegativeDoubleSchema = v.pipe(
  v.pipe(v.number(), v.minValue(0)),
  v.metadata({ ref: 'NullableNonNegativeDouble' }),
)

export type NullableNonNegativeDouble = v.InferOutput<typeof NullableNonNegativeDoubleSchema>

export const AnomalySubscriptionFrequencySchema = v.pipe(
  v.picklist(['DAILY', 'IMMEDIATE', 'WEEKLY']),
  v.metadata({ ref: 'AnomalySubscriptionFrequency' }),
)

export type AnomalySubscriptionFrequency = v.InferOutput<typeof AnomalySubscriptionFrequencySchema>

export const AnomalySubscriptionSchema = v.pipe(
  v.pipe(
    v.object({
      SubscriptionArn: v.optional(
        v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description('The <code>AnomalySubscription</code> Amazon Resource Name (ARN). '),
          ),
        ]),
      ),
      AccountId: v.optional(
        v.intersect([
          GenericStringSchema,
          v.pipe(v.any(), v.description('Your unique account identifier. ')),
        ]),
      ),
      MonitorArnList: v.intersect([
        MonitorArnListSchema,
        v.pipe(v.any(), v.description('A list of cost anomaly monitors. ')),
      ]),
      Subscribers: v.intersect([
        SubscribersSchema,
        v.pipe(v.any(), v.description('A list of subscribers to notify. ')),
      ]),
      Threshold: v.optional(
        v.intersect([
          NullableNonNegativeDoubleSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>(deprecated)</p> <p>The dollar value that triggers a notification if the threshold is exceeded. </p> <p>This field has been deprecated. To specify a threshold, use ThresholdExpression. Continued use of Threshold will be treated as shorthand syntax for a ThresholdExpression.</p> <p>One of Threshold or ThresholdExpression is required for this resource.</p>Threshold has been deprecated in favor of ThresholdExpression',
            ),
            v.metadata({ deprecated: true }),
          ),
        ]),
      ),
      Frequency: v.intersect([
        AnomalySubscriptionFrequencySchema,
        v.pipe(v.any(), v.description('The frequency that anomaly reports are sent over email. ')),
      ]),
      SubscriptionName: v.intersect([
        GenericStringSchema,
        v.pipe(v.any(), v.description('The name for the subscription. ')),
      ]),
      ThresholdExpression: v.optional(
        v.intersect([
          ExpressionSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>An <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_Expression.html">Expression</a> object used to specify the anomalies that you want to generate alerts for. This supports dimensions and nested expressions. The supported dimensions are <code>ANOMALY_TOTAL_IMPACT_ABSOLUTE</code> and <code>ANOMALY_TOTAL_IMPACT_PERCENTAGE</code>. The supported nested expression types are <code>AND</code> and <code>OR</code>. The match option <code>GREATER_THAN_OR_EQUAL</code> is required. Values must be numbers between 0 and 10,000,000,000.</p> <p>One of Threshold or ThresholdExpression is required for this resource.</p> <p>The following are examples of valid ThresholdExpressions:</p> <ul> <li> <p>Absolute threshold: <code>{ "Dimensions": { "Key": "ANOMALY_TOTAL_IMPACT_ABSOLUTE", "MatchOptions": [ "GREATER_THAN_OR_EQUAL" ], "Values": [ "100" ] } }</code> </p> </li> <li> <p>Percentage threshold: <code>{ "Dimensions": { "Key": "ANOMALY_TOTAL_IMPACT_PERCENTAGE", "MatchOptions": [ "GREATER_THAN_OR_EQUAL" ], "Values": [ "100" ] } }</code> </p> </li> <li> <p> <code>AND</code> two thresholds together: <code>{ "And": [ { "Dimensions": { "Key": "ANOMALY_TOTAL_IMPACT_ABSOLUTE", "MatchOptions": [ "GREATER_THAN_OR_EQUAL" ], "Values": [ "100" ] } }, { "Dimensions": { "Key": "ANOMALY_TOTAL_IMPACT_PERCENTAGE", "MatchOptions": [ "GREATER_THAN_OR_EQUAL" ], "Values": [ "100" ] } } ] }</code> </p> </li> <li> <p> <code>OR</code> two thresholds together: <code>{ "Or": [ { "Dimensions": { "Key": "ANOMALY_TOTAL_IMPACT_ABSOLUTE", "MatchOptions": [ "GREATER_THAN_OR_EQUAL" ], "Values": [ "100" ] } }, { "Dimensions": { "Key": "ANOMALY_TOTAL_IMPACT_PERCENTAGE", "MatchOptions": [ "GREATER_THAN_OR_EQUAL" ], "Values": [ "100" ] } } ] }</code> </p> </li> </ul>',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'The association between a monitor, threshold, and list of subscribers used to deliver notifications about anomalies detected by a monitor that exceeds a threshold. The content consists of the detailed metadata and the current status of the <code>AnomalySubscription</code> object. ',
    ),
  ),
  v.metadata({ ref: 'AnomalySubscription' }),
)

export type AnomalySubscription = v.InferOutput<typeof AnomalySubscriptionSchema>

export const CreateAnomalySubscriptionRequestSchema = v.pipe(
  v.object({
    AnomalySubscription: v.intersect([
      AnomalySubscriptionSchema,
      v.pipe(
        v.any(),
        v.description('The cost anomaly subscription object that you want to create. '),
      ),
    ]),
    ResourceTags: v.optional(
      v.intersect([
        ResourceTagListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An optional list of tags to associate with the specified <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_AnomalySubscription.html"> <code>AnomalySubscription</code> </a>. You can use resource tags to control access to your <code>subscription</code> using IAM policies.</p> <p>Each tag consists of a key and a value, and each key must be unique for the resource. The following restrictions apply to resource tags:</p> <ul> <li> <p>Although the maximum number of array members is 200, you can assign a maximum of 50 user-tags to one resource. The remaining are reserved for Amazon Web Services use</p> </li> <li> <p>The maximum length of a key is 128 characters</p> </li> <li> <p>The maximum length of a value is 256 characters</p> </li> <li> <p>Keys and values can only contain alphanumeric characters, spaces, and any of the following: <code>_.:/=+@-</code> </p> </li> <li> <p>Keys and values are case sensitive</p> </li> <li> <p>Keys and values are trimmed for any leading or trailing whitespaces</p> </li> <li> <p>Don’t use <code>aws:</code> as a prefix for your keys. This prefix is reserved for Amazon Web Services use</p> </li> </ul>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateAnomalySubscriptionRequest' }),
)

export type CreateAnomalySubscriptionRequest = v.InferOutput<
  typeof CreateAnomalySubscriptionRequestSchema
>

export const UnknownMonitorExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'UnknownMonitorException' }),
)

export type UnknownMonitorException = v.InferOutput<typeof UnknownMonitorExceptionSchema>

export const ZonedDateTimeSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(([+-]\d\d:\d\d)|Z)$/),
      v.minCodePoints(20),
      v.maxCodePoints(25),
    ),
    v.description('The period of time that you want the usage and costs for.'),
  ),
  v.metadata({ ref: 'ZonedDateTime' }),
)

export type ZonedDateTime = v.InferOutput<typeof ZonedDateTimeSchema>

export const CreateCostCategoryDefinitionResponseSchema = v.pipe(
  v.partial(
    v.object({
      CostCategoryArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description('The unique identifier for your newly created Cost Category. '),
        ),
      ]),
      EffectiveStart: v.intersect([
        ZonedDateTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            "The Cost Category's effective start date. It can only be a billing start date (first day of the month).",
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateCostCategoryDefinitionResponse' }),
)

export type CreateCostCategoryDefinitionResponse = v.InferOutput<
  typeof CreateCostCategoryDefinitionResponseSchema
>

export const CostCategoryRuleVersionSchema = v.pipe(
  v.pipe(
    v.literal('CostCategoryExpression.v1'),
    v.description('The rule schema version in this particular Cost Category.'),
  ),
  v.metadata({ ref: 'CostCategoryRuleVersion' }),
)

export type CostCategoryRuleVersion = v.InferOutput<typeof CostCategoryRuleVersionSchema>

export const CostCategoryValueSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
    v.description('The default value for the cost category.'),
  ),
  v.metadata({ ref: 'CostCategoryValue' }),
)

export type CostCategoryValue = v.InferOutput<typeof CostCategoryValueSchema>

export const CostCategoryInheritedValueDimensionNameSchema = v.pipe(
  v.picklist(['LINKED_ACCOUNT_NAME', 'TAG']),
  v.metadata({ ref: 'CostCategoryInheritedValueDimensionName' }),
)

export type CostCategoryInheritedValueDimensionName = v.InferOutput<
  typeof CostCategoryInheritedValueDimensionNameSchema
>

export const CostCategoryInheritedValueDimensionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        DimensionName: v.intersect([
          CostCategoryInheritedValueDimensionNameSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The name of the dimension that's used to group costs.</p> <p>If you specify <code>LINKED_ACCOUNT_NAME</code>, the cost category value is based on account name. If you specify <code>TAG</code>, the cost category value is based on the value of the specified tag key.</p>",
            ),
          ),
        ]),
        DimensionKey: v.intersect([
          GenericStringSchema,
          v.pipe(v.any(), v.description('The key to extract cost category values.')),
        ]),
      }),
    ),
    v.description(
      "When you create or update a cost category, you can define the <code>CostCategoryRule</code> rule type as <code>INHERITED_VALUE</code>. This rule type adds the flexibility to define a rule that dynamically inherits the cost category value from the dimension value that's defined by <code>CostCategoryInheritedValueDimension</code>. For example, suppose that you want to dynamically group costs that are based on the value of a specific tag key. First, choose an inherited value rule type, and then choose the tag dimension and specify the tag key to use.",
    ),
  ),
  v.metadata({ ref: 'CostCategoryInheritedValueDimension' }),
)

export type CostCategoryInheritedValueDimension = v.InferOutput<
  typeof CostCategoryInheritedValueDimensionSchema
>

export const CostCategoryRuleTypeSchema = v.pipe(
  v.picklist(['REGULAR', 'INHERITED_VALUE']),
  v.metadata({ ref: 'CostCategoryRuleType' }),
)

export type CostCategoryRuleType = v.InferOutput<typeof CostCategoryRuleTypeSchema>

export const CostCategoryRuleSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Value: CostCategoryValueSchema,
        Rule: v.intersect([
          ExpressionSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>An <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_Expression.html">Expression</a> object used to categorize costs. This supports dimensions, tags, and nested expressions. Currently the only dimensions supported are <code>LINKED_ACCOUNT</code>, <code>SERVICE_CODE</code>, <code>RECORD_TYPE</code>, and <code>LINKED_ACCOUNT_NAME</code>.</p> <p>Root level <code>OR</code> isn\'t supported. We recommend that you create a separate rule instead.</p> <p> <code>RECORD_TYPE</code> is a dimension used for Cost Explorer APIs, and is also supported for Cost Category expressions. This dimension uses different terms, depending on whether you\'re using the console or API/JSON editor. For a detailed comparison, see <a href="https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/manage-cost-categories.html#cost-categories-terms">Term Comparisons</a> in the <i>Billing and Cost Management User Guide</i>.</p>',
            ),
          ),
        ]),
        InheritedValue: v.intersect([
          CostCategoryInheritedValueDimensionSchema,
          v.pipe(
            v.any(),
            v.description(
              'The value the line item is categorized as if the line item contains the matched dimension.',
            ),
          ),
        ]),
        Type: v.intersect([
          CostCategoryRuleTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              "You can define the <code>CostCategoryRule</code> rule type as either <code>REGULAR</code> or <code>INHERITED_VALUE</code>. The <code>INHERITED_VALUE</code> rule type adds the flexibility to define a rule that dynamically inherits the cost category value. This value is from the dimension value that's defined by <code>CostCategoryInheritedValueDimension</code>. For example, suppose that you want to costs to be dynamically grouped based on the value of a specific tag key. First, choose an inherited value rule type, and then choose the tag dimension and specify the tag key to use.",
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Rules are processed in order. If there are multiple rules that match the line item, then the first rule to match is used to determine that Cost Category value.',
    ),
  ),
  v.metadata({ ref: 'CostCategoryRule' }),
)

export type CostCategoryRule = v.InferOutput<typeof CostCategoryRuleSchema>

export const CostCategoryRulesListSchema = v.pipe(
  v.pipe(v.array(CostCategoryRuleSchema), v.minLength(1), v.maxLength(500)),
  v.metadata({ ref: 'CostCategoryRulesList' }),
)

export type CostCategoryRulesList = v.InferOutput<typeof CostCategoryRulesListSchema>

export const CostCategorySplitChargeRuleTargetsListSchema = v.pipe(
  v.pipe(v.array(GenericStringSchema), v.minLength(1), v.maxLength(500)),
  v.metadata({ ref: 'CostCategorySplitChargeRuleTargetsList' }),
)

export type CostCategorySplitChargeRuleTargetsList = v.InferOutput<
  typeof CostCategorySplitChargeRuleTargetsListSchema
>

export const CostCategorySplitChargeMethodSchema = v.pipe(
  v.picklist(['FIXED', 'PROPORTIONAL', 'EVEN']),
  v.metadata({ ref: 'CostCategorySplitChargeMethod' }),
)

export type CostCategorySplitChargeMethod = v.InferOutput<
  typeof CostCategorySplitChargeMethodSchema
>

export const CostCategorySplitChargeRuleParameterTypeSchema = v.pipe(
  v.literal('ALLOCATION_PERCENTAGES'),
  v.metadata({ ref: 'CostCategorySplitChargeRuleParameterType' }),
)

export type CostCategorySplitChargeRuleParameterType = v.InferOutput<
  typeof CostCategorySplitChargeRuleParameterTypeSchema
>

export const CostCategorySplitChargeRuleParameterValuesListSchema = v.pipe(
  v.pipe(v.array(GenericStringSchema), v.minLength(1), v.maxLength(500)),
  v.metadata({ ref: 'CostCategorySplitChargeRuleParameterValuesList' }),
)

export type CostCategorySplitChargeRuleParameterValuesList = v.InferOutput<
  typeof CostCategorySplitChargeRuleParameterValuesListSchema
>

export const CostCategorySplitChargeRuleParameterSchema = v.pipe(
  v.pipe(
    v.object({
      Type: v.intersect([
        CostCategorySplitChargeRuleParameterTypeSchema,
        v.pipe(v.any(), v.description('The parameter type. ')),
      ]),
      Values: v.intersect([
        CostCategorySplitChargeRuleParameterValuesListSchema,
        v.pipe(v.any(), v.description('The parameter values. ')),
      ]),
    }),
    v.description('The parameters for a split charge method. '),
  ),
  v.metadata({ ref: 'CostCategorySplitChargeRuleParameter' }),
)

export type CostCategorySplitChargeRuleParameter = v.InferOutput<
  typeof CostCategorySplitChargeRuleParameterSchema
>

export const CostCategorySplitChargeRuleParametersListSchema = v.pipe(
  v.pipe(v.array(CostCategorySplitChargeRuleParameterSchema), v.minLength(1), v.maxLength(10)),
  v.metadata({ ref: 'CostCategorySplitChargeRuleParametersList' }),
)

export type CostCategorySplitChargeRuleParametersList = v.InferOutput<
  typeof CostCategorySplitChargeRuleParametersListSchema
>

export const CostCategorySplitChargeRuleSchema = v.pipe(
  v.pipe(
    v.object({
      Source: v.intersect([
        GenericStringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The Cost Category value that you want to split. That value can't be used as a source or a target in other split charge rules. To indicate uncategorized costs, you can use an empty string as the source.",
          ),
        ),
      ]),
      Targets: v.intersect([
        CostCategorySplitChargeRuleTargetsListSchema,
        v.pipe(
          v.any(),
          v.description(
            "The Cost Category values that you want to split costs across. These values can't be used as a source in other split charge rules. ",
          ),
        ),
      ]),
      Method: v.intersect([
        CostCategorySplitChargeMethodSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The method that's used to define how to split your source costs across your targets. </p> <p> <code>Proportional</code> - Allocates charges across your targets based on the proportional weighted cost of each target.</p> <p> <code>Fixed</code> - Allocates charges across your targets based on your defined allocation percentage.</p> <p>&gt;<code>Even</code> - Allocates costs evenly across all targets.</p>",
          ),
        ),
      ]),
      Parameters: v.optional(
        v.intersect([
          CostCategorySplitChargeRuleParametersListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The parameters for a split charge method. This is only required for the <code>FIXED</code> method. ',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'Use the split charge rule to split the cost of one Cost Category value across several other target values. ',
    ),
  ),
  v.metadata({ ref: 'CostCategorySplitChargeRule' }),
)

export type CostCategorySplitChargeRule = v.InferOutput<typeof CostCategorySplitChargeRuleSchema>

export const CostCategorySplitChargeRulesListSchema = v.pipe(
  v.pipe(v.array(CostCategorySplitChargeRuleSchema), v.minLength(1), v.maxLength(10)),
  v.metadata({ ref: 'CostCategorySplitChargeRulesList' }),
)

export type CostCategorySplitChargeRulesList = v.InferOutput<
  typeof CostCategorySplitChargeRulesListSchema
>

export const CreateCostCategoryDefinitionRequestSchema = v.pipe(
  v.object({
    Name: CostCategoryNameSchema,
    EffectiveStart: v.optional(
      v.intersect([
        ZonedDateTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            "The Cost Category's effective start date. It can only be a billing start date (first day of the month). If the date isn't provided, it's the first day of the current month. Dates can't be before the previous twelve months, or in the future.",
          ),
        ),
      ]),
    ),
    RuleVersion: CostCategoryRuleVersionSchema,
    Rules: v.intersect([
      CostCategoryRulesListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Cost Category rules used to categorize costs. For more information, see <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_CostCategoryRule.html">CostCategoryRule</a>.',
        ),
      ),
    ]),
    DefaultValue: v.optional(CostCategoryValueSchema),
    SplitChargeRules: v.optional(
      v.intersect([
        CostCategorySplitChargeRulesListSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The split charge rules used to allocate your charges between your Cost Category values. ',
          ),
        ),
      ]),
    ),
    ResourceTags: v.optional(
      v.intersect([
        ResourceTagListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An optional list of tags to associate with the specified <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_CostCategory.html"> <code>CostCategory</code> </a>. You can use resource tags to control access to your <code>cost category</code> using IAM policies.</p> <p>Each tag consists of a key and a value, and each key must be unique for the resource. The following restrictions apply to resource tags:</p> <ul> <li> <p>Although the maximum number of array members is 200, you can assign a maximum of 50 user-tags to one resource. The remaining are reserved for Amazon Web Services use</p> </li> <li> <p>The maximum length of a key is 128 characters</p> </li> <li> <p>The maximum length of a value is 256 characters</p> </li> <li> <p>Keys and values can only contain alphanumeric characters, spaces, and any of the following: <code>_.:/=+@-</code> </p> </li> <li> <p>Keys and values are case sensitive</p> </li> <li> <p>Keys and values are trimmed for any leading or trailing whitespaces</p> </li> <li> <p>Don’t use <code>aws:</code> as a prefix for your keys. This prefix is reserved for Amazon Web Services use</p> </li> </ul>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateCostCategoryDefinitionRequest' }),
)

export type CreateCostCategoryDefinitionRequest = v.InferOutput<
  typeof CreateCostCategoryDefinitionRequestSchema
>

export const ServiceQuotaExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ServiceQuotaExceededException' }),
)

export type ServiceQuotaExceededException = v.InferOutput<
  typeof ServiceQuotaExceededExceptionSchema
>

export const DeleteAnomalyMonitorResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteAnomalyMonitorResponse' }),
)

export type DeleteAnomalyMonitorResponse = v.InferOutput<typeof DeleteAnomalyMonitorResponseSchema>

export const DeleteAnomalyMonitorRequestSchema = v.pipe(
  v.object({
    MonitorArn: v.intersect([
      GenericStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique identifier of the cost anomaly monitor that you want to delete. ',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeleteAnomalyMonitorRequest' }),
)

export type DeleteAnomalyMonitorRequest = v.InferOutput<typeof DeleteAnomalyMonitorRequestSchema>

export const DeleteAnomalySubscriptionResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteAnomalySubscriptionResponse' }),
)

export type DeleteAnomalySubscriptionResponse = v.InferOutput<
  typeof DeleteAnomalySubscriptionResponseSchema
>

export const DeleteAnomalySubscriptionRequestSchema = v.pipe(
  v.object({
    SubscriptionArn: v.intersect([
      GenericStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique identifier of the cost anomaly subscription that you want to delete. ',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeleteAnomalySubscriptionRequest' }),
)

export type DeleteAnomalySubscriptionRequest = v.InferOutput<
  typeof DeleteAnomalySubscriptionRequestSchema
>

export const UnknownSubscriptionExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'UnknownSubscriptionException' }),
)

export type UnknownSubscriptionException = v.InferOutput<typeof UnknownSubscriptionExceptionSchema>

export const DeleteCostCategoryDefinitionResponseSchema = v.pipe(
  v.partial(
    v.object({
      CostCategoryArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The unique identifier for your Cost Category. ')),
      ]),
      EffectiveEnd: v.intersect([
        ZonedDateTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The effective end date of the Cost Category as a result of deleting it. No costs after this date is categorized by the deleted Cost Category. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeleteCostCategoryDefinitionResponse' }),
)

export type DeleteCostCategoryDefinitionResponse = v.InferOutput<
  typeof DeleteCostCategoryDefinitionResponseSchema
>

export const DeleteCostCategoryDefinitionRequestSchema = v.pipe(
  v.object({
    CostCategoryArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The unique identifier for your Cost Category. ')),
    ]),
  }),
  v.metadata({ ref: 'DeleteCostCategoryDefinitionRequest' }),
)

export type DeleteCostCategoryDefinitionRequest = v.InferOutput<
  typeof DeleteCostCategoryDefinitionRequestSchema
>

export const ResourceNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceNotFoundException' }),
)

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const CostCategoryStatusComponentSchema = v.pipe(
  v.literal('COST_EXPLORER'),
  v.metadata({ ref: 'CostCategoryStatusComponent' }),
)

export type CostCategoryStatusComponent = v.InferOutput<typeof CostCategoryStatusComponentSchema>

export const CostCategoryStatusSchema = v.pipe(
  v.picklist(['PROCESSING', 'APPLIED']),
  v.metadata({ ref: 'CostCategoryStatus' }),
)

export type CostCategoryStatus = v.InferOutput<typeof CostCategoryStatusSchema>

export const CostCategoryProcessingStatusSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Component: v.intersect([
          CostCategoryStatusComponentSchema,
          v.pipe(
            v.any(),
            v.description('The Cost Management product name of the applied status. '),
          ),
        ]),
        Status: v.intersect([
          CostCategoryStatusSchema,
          v.pipe(v.any(), v.description('The process status for a specific cost category. ')),
        ]),
      }),
    ),
    v.description(
      'The list of processing statuses for Cost Management products for a specific cost category. ',
    ),
  ),
  v.metadata({ ref: 'CostCategoryProcessingStatus' }),
)

export type CostCategoryProcessingStatus = v.InferOutput<typeof CostCategoryProcessingStatusSchema>

export const CostCategoryProcessingStatusListSchema = v.pipe(
  v.array(CostCategoryProcessingStatusSchema),
  v.metadata({ ref: 'CostCategoryProcessingStatusList' }),
)

export type CostCategoryProcessingStatusList = v.InferOutput<
  typeof CostCategoryProcessingStatusListSchema
>

export const CostCategorySchema = v.pipe(
  v.pipe(
    v.object({
      CostCategoryArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The unique identifier for your Cost Category. ')),
      ]),
      EffectiveStart: v.intersect([
        ZonedDateTimeSchema,
        v.pipe(v.any(), v.description('The effective start date of your Cost Category.')),
      ]),
      EffectiveEnd: v.optional(
        v.intersect([
          ZonedDateTimeSchema,
          v.pipe(v.any(), v.description('The effective end date of your Cost Category.')),
        ]),
      ),
      Name: CostCategoryNameSchema,
      RuleVersion: CostCategoryRuleVersionSchema,
      Rules: v.intersect([
        CostCategoryRulesListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The rules are processed in order. If there are multiple rules that match the line item, then the first rule to match is used to determine that Cost Category value. ',
          ),
        ),
      ]),
      SplitChargeRules: v.optional(
        v.intersect([
          CostCategorySplitChargeRulesListSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The split charge rules that are used to allocate your charges between your Cost Category values. ',
            ),
          ),
        ]),
      ),
      ProcessingStatus: v.optional(
        v.intersect([
          CostCategoryProcessingStatusListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The list of processing statuses for Cost Management products for a specific cost category. ',
            ),
          ),
        ]),
      ),
      DefaultValue: v.optional(CostCategoryValueSchema),
    }),
    v.description(
      'The structure of Cost Categories. This includes detailed metadata and the set of rules for the <code>CostCategory</code> object.',
    ),
  ),
  v.metadata({ ref: 'CostCategory' }),
)

export type CostCategory = v.InferOutput<typeof CostCategorySchema>

export const DescribeCostCategoryDefinitionResponseSchema = v.pipe(
  v.partial(v.object({ CostCategory: CostCategorySchema })),
  v.metadata({ ref: 'DescribeCostCategoryDefinitionResponse' }),
)

export type DescribeCostCategoryDefinitionResponse = v.InferOutput<
  typeof DescribeCostCategoryDefinitionResponseSchema
>

export const DescribeCostCategoryDefinitionRequestSchema = v.pipe(
  v.object({
    CostCategoryArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The unique identifier for your Cost Category. ')),
    ]),
    EffectiveOn: v.optional(
      v.intersect([
        ZonedDateTimeSchema,
        v.pipe(v.any(), v.description('The date when the Cost Category was effective. ')),
      ]),
    ),
  }),
  v.metadata({ ref: 'DescribeCostCategoryDefinitionRequest' }),
)

export type DescribeCostCategoryDefinitionRequest = v.InferOutput<
  typeof DescribeCostCategoryDefinitionRequestSchema
>

export const RootCauseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Service: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description("The Amazon Web Service name that's associated with the cost anomaly. "),
          ),
        ]),
        Region: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              "The Amazon Web Services Region that's associated with the cost anomaly. ",
            ),
          ),
        ]),
        LinkedAccount: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description("The member account value that's associated with the cost anomaly. "),
          ),
        ]),
        UsageType: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              "The <code>UsageType</code> value that's associated with the cost anomaly. ",
            ),
          ),
        ]),
        LinkedAccountName: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description("The member account name value that's associated with the cost anomaly."),
          ),
        ]),
      }),
    ),
    v.description(
      'The combination of Amazon Web Service, linked account, linked account name, Region, and usage type where a cost anomaly is observed. The linked account name will only be available when the account name can be identified.',
    ),
  ),
  v.metadata({ ref: 'RootCause' }),
)

export type RootCause = v.InferOutput<typeof RootCauseSchema>

export const RootCausesSchema = v.pipe(v.array(RootCauseSchema), v.metadata({ ref: 'RootCauses' }))

export type RootCauses = v.InferOutput<typeof RootCausesSchema>

export const GenericDoubleSchema = v.pipe(v.number(), v.metadata({ ref: 'GenericDouble' }))

export type GenericDouble = v.InferOutput<typeof GenericDoubleSchema>

export const AnomalyScoreSchema = v.pipe(
  v.pipe(
    v.object({
      MaxScore: v.intersect([
        GenericDoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            "The maximum score that's observed during the <code>AnomalyDateInterval</code>. ",
          ),
        ),
      ]),
      CurrentScore: v.intersect([
        GenericDoubleSchema,
        v.pipe(v.any(), v.description('The last observed score. ')),
      ]),
    }),
    v.description("Quantifies the anomaly. The higher score means that it's more anomalous. "),
  ),
  v.metadata({ ref: 'AnomalyScore' }),
)

export type AnomalyScore = v.InferOutput<typeof AnomalyScoreSchema>

export const ImpactSchema = v.pipe(
  v.pipe(
    v.object({
      MaxImpact: v.intersect([
        GenericDoubleSchema,
        v.pipe(v.any(), v.description("The maximum dollar value that's observed for an anomaly.")),
      ]),
      TotalImpact: v.optional(
        v.intersect([
          GenericDoubleSchema,
          v.pipe(
            v.any(),
            v.description(
              'The cumulative dollar difference between the total actual spend and total expected spend. It is calculated as <code>TotalActualSpend - TotalExpectedSpend</code>.',
            ),
          ),
        ]),
      ),
      TotalActualSpend: v.optional(
        v.intersect([
          NullableNonNegativeDoubleSchema,
          v.pipe(
            v.any(),
            v.description(
              'The cumulative dollar amount that was actually spent during the anomaly.',
            ),
          ),
        ]),
      ),
      TotalExpectedSpend: v.optional(
        v.intersect([
          NullableNonNegativeDoubleSchema,
          v.pipe(
            v.any(),
            v.description(
              'The cumulative dollar amount that was expected to be spent during the anomaly. It is calculated using advanced machine learning models to determine the typical spending pattern based on historical data for a customer.',
            ),
          ),
        ]),
      ),
      TotalImpactPercentage: v.optional(
        v.intersect([
          NullableNonNegativeDoubleSchema,
          v.pipe(
            v.any(),
            v.description(
              'The cumulative percentage difference between the total actual spend and total expected spend. It is calculated as <code>(TotalImpact / TotalExpectedSpend) * 100</code>. When <code>TotalExpectedSpend</code> is zero, this field is omitted. Expected spend can be zero in situations such as when you start to use a service for the first time.',
            ),
          ),
        ]),
      ),
    }),
    v.description('The dollar value of the anomaly. '),
  ),
  v.metadata({ ref: 'Impact' }),
)

export type Impact = v.InferOutput<typeof ImpactSchema>

export const AnomalyFeedbackTypeSchema = v.pipe(
  v.picklist(['YES', 'NO', 'PLANNED_ACTIVITY']),
  v.metadata({ ref: 'AnomalyFeedbackType' }),
)

export type AnomalyFeedbackType = v.InferOutput<typeof AnomalyFeedbackTypeSchema>

export const AnomalySchema = v.pipe(
  v.pipe(
    v.object({
      AnomalyId: v.intersect([
        GenericStringSchema,
        v.pipe(v.any(), v.description('The unique identifier for the anomaly. ')),
      ]),
      AnomalyStartDate: v.optional(
        v.intersect([
          YearMonthDaySchema,
          v.pipe(v.any(), v.description('The first day the anomaly is detected. ')),
        ]),
      ),
      AnomalyEndDate: v.optional(
        v.intersect([
          YearMonthDaySchema,
          v.pipe(v.any(), v.description('The last day the anomaly is detected. ')),
        ]),
      ),
      DimensionValue: v.optional(
        v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The dimension for the anomaly (for example, an Amazon Web Service in a service monitor). ',
            ),
          ),
        ]),
      ),
      RootCauses: v.optional(
        v.intersect([
          RootCausesSchema,
          v.pipe(v.any(), v.description('The list of identified root causes for the anomaly. ')),
        ]),
      ),
      AnomalyScore: v.intersect([
        AnomalyScoreSchema,
        v.pipe(v.any(), v.description('The latest and maximum score for the anomaly. ')),
      ]),
      Impact: v.intersect([
        ImpactSchema,
        v.pipe(v.any(), v.description('The dollar impact for the anomaly. ')),
      ]),
      MonitorArn: v.intersect([
        GenericStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) for the cost monitor that generated this anomaly. ',
          ),
        ),
      ]),
      Feedback: v.optional(
        v.intersect([
          AnomalyFeedbackTypeSchema,
          v.pipe(v.any(), v.description('The feedback value. ')),
        ]),
      ),
    }),
    v.description(
      'An unusual cost pattern. This consists of the detailed metadata and the current status of the anomaly object. ',
    ),
  ),
  v.metadata({ ref: 'Anomaly' }),
)

export type Anomaly = v.InferOutput<typeof AnomalySchema>

export const AnomaliesSchema = v.pipe(v.array(AnomalySchema), v.metadata({ ref: 'Anomalies' }))

export type Anomalies = v.InferOutput<typeof AnomaliesSchema>

export const NextPageTokenSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\S\s]*/), v.minCodePoints(0), v.maxCodePoints(8192)),
  v.metadata({ ref: 'NextPageToken' }),
)

export type NextPageToken = v.InferOutput<typeof NextPageTokenSchema>

export const GetAnomaliesResponseSchema = v.pipe(
  v.object({
    Anomalies: v.intersect([
      AnomaliesSchema,
      v.pipe(v.any(), v.description('A list of cost anomalies. ')),
    ]),
    NextPageToken: v.optional(
      v.intersect([
        NextPageTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token to retrieve the next set of results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size. ',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetAnomaliesResponse' }),
)

export type GetAnomaliesResponse = v.InferOutput<typeof GetAnomaliesResponseSchema>

export const AnomalyDateIntervalSchema = v.pipe(
  v.pipe(
    v.object({
      StartDate: v.intersect([
        YearMonthDaySchema,
        v.pipe(v.any(), v.description('The first date an anomaly was observed. ')),
      ]),
      EndDate: v.optional(
        v.intersect([
          YearMonthDaySchema,
          v.pipe(v.any(), v.description('The last date an anomaly was observed. ')),
        ]),
      ),
    }),
    v.description('The time period for an anomaly. '),
  ),
  v.metadata({ ref: 'AnomalyDateInterval' }),
)

export type AnomalyDateInterval = v.InferOutput<typeof AnomalyDateIntervalSchema>

export const NumericOperatorSchema = v.pipe(
  v.picklist([
    'EQUAL',
    'GREATER_THAN_OR_EQUAL',
    'LESS_THAN_OR_EQUAL',
    'GREATER_THAN',
    'LESS_THAN',
    'BETWEEN',
  ]),
  v.metadata({ ref: 'NumericOperator' }),
)

export type NumericOperator = v.InferOutput<typeof NumericOperatorSchema>

export const TotalImpactFilterSchema = v.pipe(
  v.pipe(
    v.object({
      NumericOperator: v.intersect([
        NumericOperatorSchema,
        v.pipe(v.any(), v.description("The comparing value that's used in the filter. ")),
      ]),
      StartValue: v.intersect([
        GenericDoubleSchema,
        v.pipe(v.any(), v.description("The lower bound dollar value that's used in the filter. ")),
      ]),
      EndValue: v.optional(
        v.intersect([
          GenericDoubleSchema,
          v.pipe(
            v.any(),
            v.description("The upper bound dollar value that's used in the filter. "),
          ),
        ]),
      ),
    }),
    v.description('Filters cost anomalies based on the total impact. '),
  ),
  v.metadata({ ref: 'TotalImpactFilter' }),
)

export type TotalImpactFilter = v.InferOutput<typeof TotalImpactFilterSchema>

export const PageSizeSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'PageSize' }),
)

export type PageSize = v.InferOutput<typeof PageSizeSchema>

export const GetAnomaliesRequestSchema = v.pipe(
  v.object({
    MonitorArn: v.optional(
      v.intersect([
        GenericStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Retrieves all of the cost anomalies detected for a specific cost anomaly monitor Amazon Resource Name (ARN). ',
          ),
        ),
      ]),
    ),
    DateInterval: v.intersect([
      AnomalyDateIntervalSchema,
      v.pipe(
        v.any(),
        v.description(
          'Assigns the start and end dates for retrieving cost anomalies. The returned anomaly object will have an <code>AnomalyEndDate</code> in the specified time range. ',
        ),
      ),
    ]),
    Feedback: v.optional(
      v.intersect([
        AnomalyFeedbackTypeSchema,
        v.pipe(
          v.any(),
          v.description('Filters anomaly results by the feedback field on the anomaly object. '),
        ),
      ]),
    ),
    TotalImpact: v.optional(
      v.intersect([
        TotalImpactFilterSchema,
        v.pipe(
          v.any(),
          v.description(
            'Filters anomaly results by the total impact field on the anomaly object. For example, you can filter anomalies <code>GREATER_THAN 200.00</code> to retrieve anomalies, with an estimated dollar impact greater than 200. ',
          ),
        ),
      ]),
    ),
    NextPageToken: v.optional(
      v.intersect([
        NextPageTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token to retrieve the next set of results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size. ',
          ),
        ),
      ]),
    ),
    MaxResults: v.optional(
      v.intersect([
        PageSizeSchema,
        v.pipe(v.any(), v.description('The number of entries a paginated response contains. ')),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetAnomaliesRequest' }),
)

export type GetAnomaliesRequest = v.InferOutput<typeof GetAnomaliesRequestSchema>

export const InvalidNextTokenExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidNextTokenException' }),
)

export type InvalidNextTokenException = v.InferOutput<typeof InvalidNextTokenExceptionSchema>

export const AnomalyMonitorsSchema = v.pipe(
  v.array(AnomalyMonitorSchema),
  v.metadata({ ref: 'AnomalyMonitors' }),
)

export type AnomalyMonitors = v.InferOutput<typeof AnomalyMonitorsSchema>

export const GetAnomalyMonitorsResponseSchema = v.pipe(
  v.object({
    AnomalyMonitors: v.intersect([
      AnomalyMonitorsSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of cost anomaly monitors that includes the detailed metadata for each monitor. ',
        ),
      ),
    ]),
    NextPageToken: v.optional(
      v.intersect([
        NextPageTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token to retrieve the next set of results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size. ',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetAnomalyMonitorsResponse' }),
)

export type GetAnomalyMonitorsResponse = v.InferOutput<typeof GetAnomalyMonitorsResponseSchema>

export const GetAnomalyMonitorsRequestSchema = v.pipe(
  v.partial(
    v.object({
      MonitorArnList: v.intersect([
        ValuesSchema,
        v.pipe(v.any(), v.description('A list of cost anomaly monitor ARNs. ')),
      ]),
      NextPageToken: v.intersect([
        NextPageTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token to retrieve the next set of results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size. ',
          ),
        ),
      ]),
      MaxResults: v.intersect([
        PageSizeSchema,
        v.pipe(
          v.any(),
          v.description('The number of entries that a paginated response contains. '),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetAnomalyMonitorsRequest' }),
)

export type GetAnomalyMonitorsRequest = v.InferOutput<typeof GetAnomalyMonitorsRequestSchema>

export const AnomalySubscriptionsSchema = v.pipe(
  v.array(AnomalySubscriptionSchema),
  v.metadata({ ref: 'AnomalySubscriptions' }),
)

export type AnomalySubscriptions = v.InferOutput<typeof AnomalySubscriptionsSchema>

export const GetAnomalySubscriptionsResponseSchema = v.pipe(
  v.object({
    AnomalySubscriptions: v.intersect([
      AnomalySubscriptionsSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of cost anomaly subscriptions that includes the detailed metadata for each one. ',
        ),
      ),
    ]),
    NextPageToken: v.optional(
      v.intersect([
        NextPageTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token to retrieve the next set of results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size. ',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetAnomalySubscriptionsResponse' }),
)

export type GetAnomalySubscriptionsResponse = v.InferOutput<
  typeof GetAnomalySubscriptionsResponseSchema
>

export const GetAnomalySubscriptionsRequestSchema = v.pipe(
  v.partial(
    v.object({
      SubscriptionArnList: v.intersect([
        ValuesSchema,
        v.pipe(v.any(), v.description('A list of cost anomaly subscription ARNs. ')),
      ]),
      MonitorArn: v.intersect([
        GenericStringSchema,
        v.pipe(v.any(), v.description('Cost anomaly monitor ARNs. ')),
      ]),
      NextPageToken: v.intersect([
        NextPageTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token to retrieve the next set of results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size. ',
          ),
        ),
      ]),
      MaxResults: v.intersect([
        PageSizeSchema,
        v.pipe(v.any(), v.description('The number of entries a paginated response contains. ')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetAnomalySubscriptionsRequest' }),
)

export type GetAnomalySubscriptionsRequest = v.InferOutput<
  typeof GetAnomalySubscriptionsRequestSchema
>

export const GroupDefinitionTypeSchema = v.pipe(
  v.picklist(['DIMENSION', 'TAG', 'COST_CATEGORY']),
  v.metadata({ ref: 'GroupDefinitionType' }),
)

export type GroupDefinitionType = v.InferOutput<typeof GroupDefinitionTypeSchema>

export const GroupDefinitionKeySchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\S\s]*/), v.minCodePoints(0), v.maxCodePoints(1024)),
  v.metadata({ ref: 'GroupDefinitionKey' }),
)

export type GroupDefinitionKey = v.InferOutput<typeof GroupDefinitionKeySchema>

export const GroupDefinitionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Type: v.intersect([
          GroupDefinitionTypeSchema,
          v.pipe(v.any(), v.description('The string that represents the type of group.')),
        ]),
        Key: v.intersect([
          GroupDefinitionKeySchema,
          v.pipe(v.any(), v.description('The string that represents a key for a specified group.')),
        ]),
      }),
    ),
    v.description(
      'Represents a group when you specify a group by criteria or in the response to a query with a specific grouping.',
    ),
  ),
  v.metadata({ ref: 'GroupDefinition' }),
)

export type GroupDefinition = v.InferOutput<typeof GroupDefinitionSchema>

export const GroupDefinitionsSchema = v.pipe(
  v.array(GroupDefinitionSchema),
  v.metadata({ ref: 'GroupDefinitions' }),
)

export type GroupDefinitions = v.InferOutput<typeof GroupDefinitionsSchema>

export const DateIntervalSchema = v.pipe(
  v.pipe(
    v.object({
      Start: v.intersect([
        YearMonthDaySchema,
        v.pipe(
          v.any(),
          v.description(
            'The beginning of the time period. The start date is inclusive. For example, if <code>start</code> is <code>2017-01-01</code>, Amazon Web Services retrieves cost and usage data starting at <code>2017-01-01</code> up to the end date. The start date must be equal to or no later than the current date to avoid a validation error.',
          ),
        ),
      ]),
      End: v.intersect([
        YearMonthDaySchema,
        v.pipe(
          v.any(),
          v.description(
            'The end of the time period. The end date is exclusive. For example, if <code>end</code> is <code>2017-05-01</code>, Amazon Web Services retrieves cost and usage data from the start date up to, but not including, <code>2017-05-01</code>.',
          ),
        ),
      ]),
    }),
    v.description('The time period of the request. '),
  ),
  v.metadata({ ref: 'DateInterval' }),
)

export type DateInterval = v.InferOutput<typeof DateIntervalSchema>

export const MetricAmountSchema = v.pipe(v.string(), v.metadata({ ref: 'MetricAmount' }))

export type MetricAmount = v.InferOutput<typeof MetricAmountSchema>

export const MetricUnitSchema = v.pipe(v.string(), v.metadata({ ref: 'MetricUnit' }))

export type MetricUnit = v.InferOutput<typeof MetricUnitSchema>

export const MetricValueSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Amount: v.intersect([
          MetricAmountSchema,
          v.pipe(v.any(), v.description('The actual number that represents the metric.')),
        ]),
        Unit: v.intersect([
          MetricUnitSchema,
          v.pipe(v.any(), v.description('The unit that the metric is given in.')),
        ]),
      }),
    ),
    v.description('The aggregated value for a metric.'),
  ),
  v.metadata({ ref: 'MetricValue' }),
)

export type MetricValue = v.InferOutput<typeof MetricValueSchema>

export const MetricsSchema = v.pipe(
  v.record(v.string(), MetricValueSchema),
  v.metadata({ ref: 'Metrics' }),
)

export type Metrics = v.InferOutput<typeof MetricsSchema>

export const KeySchema = v.pipe(v.string(), v.metadata({ ref: 'Key' }))

export type Key = v.InferOutput<typeof KeySchema>

export const KeysSchema = v.pipe(v.array(KeySchema), v.metadata({ ref: 'Keys' }))

export type Keys = v.InferOutput<typeof KeysSchema>

export const GroupSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Keys: v.intersect([
          KeysSchema,
          v.pipe(v.any(), v.description('The keys that are included in this group.')),
        ]),
        Metrics: v.intersect([
          MetricsSchema,
          v.pipe(v.any(), v.description('The metrics that are included in this group.')),
        ]),
      }),
    ),
    v.description('One level of grouped data in the results.'),
  ),
  v.metadata({ ref: 'Group' }),
)

export type Group = v.InferOutput<typeof GroupSchema>

export const GroupsSchema = v.pipe(v.array(GroupSchema), v.metadata({ ref: 'Groups' }))

export type Groups = v.InferOutput<typeof GroupsSchema>

export const EstimatedSchema = v.pipe(v.boolean(), v.metadata({ ref: 'Estimated' }))

export type Estimated = v.InferOutput<typeof EstimatedSchema>

export const ResultByTimeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        TimePeriod: v.intersect([
          DateIntervalSchema,
          v.pipe(v.any(), v.description('The time period that the result covers.')),
        ]),
        Total: v.intersect([
          MetricsSchema,
          v.pipe(
            v.any(),
            v.description('The total amount of cost or usage accrued during the time period.'),
          ),
        ]),
        Groups: v.intersect([
          GroupsSchema,
          v.pipe(v.any(), v.description('The groups that this time period includes.')),
        ]),
        Estimated: v.intersect([
          EstimatedSchema,
          v.pipe(v.any(), v.description('Determines whether the result is estimated.')),
        ]),
      }),
    ),
    v.description("The result that's associated with a time period."),
  ),
  v.metadata({ ref: 'ResultByTime' }),
)

export type ResultByTime = v.InferOutput<typeof ResultByTimeSchema>

export const ResultsByTimeSchema = v.pipe(
  v.array(ResultByTimeSchema),
  v.metadata({ ref: 'ResultsByTime' }),
)

export type ResultsByTime = v.InferOutput<typeof ResultsByTimeSchema>

export const AttributeValueSchema = v.pipe(v.string(), v.metadata({ ref: 'AttributeValue' }))

export type AttributeValue = v.InferOutput<typeof AttributeValueSchema>

export const AttributesSchema = v.pipe(
  v.record(v.string(), AttributeValueSchema),
  v.metadata({ ref: 'Attributes' }),
)

export type Attributes = v.InferOutput<typeof AttributesSchema>

export const DimensionValuesWithAttributesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Value: v.intersect([
          ValueSchema,
          v.pipe(v.any(), v.description('The value of a dimension with a specific attribute.')),
        ]),
        Attributes: v.intersect([
          AttributesSchema,
          v.pipe(
            v.any(),
            v.description('The attribute that applies to a specific <code>Dimension</code>.'),
          ),
        ]),
      }),
    ),
    v.description(
      'The metadata of a specific type that you can use to filter and group your results. You can use <code>GetDimensionValues</code> to find specific values.',
    ),
  ),
  v.metadata({ ref: 'DimensionValuesWithAttributes' }),
)

export type DimensionValuesWithAttributes = v.InferOutput<
  typeof DimensionValuesWithAttributesSchema
>

export const DimensionValuesWithAttributesListSchema = v.pipe(
  v.array(DimensionValuesWithAttributesSchema),
  v.metadata({ ref: 'DimensionValuesWithAttributesList' }),
)

export type DimensionValuesWithAttributesList = v.InferOutput<
  typeof DimensionValuesWithAttributesListSchema
>

export const GetCostAndUsageResponseSchema = v.pipe(
  v.partial(
    v.object({
      NextPageToken: v.intersect([
        NextPageTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token for the next set of retrievable results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size.',
          ),
        ),
      ]),
      GroupDefinitions: v.intersect([
        GroupDefinitionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The groups that are specified by the <code>Filter</code> or <code>GroupBy</code> parameters in the request.',
          ),
        ),
      ]),
      ResultsByTime: v.intersect([
        ResultsByTimeSchema,
        v.pipe(
          v.any(),
          v.description("The time period that's covered by the results in the response."),
        ),
      ]),
      DimensionValueAttributes: v.intersect([
        DimensionValuesWithAttributesListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The attributes that apply to a specific dimension value. For example, if the value is a linked account, the attribute is that account name.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetCostAndUsageResponse' }),
)

export type GetCostAndUsageResponse = v.InferOutput<typeof GetCostAndUsageResponseSchema>

export const GranularitySchema = v.pipe(
  v.picklist(['DAILY', 'MONTHLY', 'HOURLY']),
  v.metadata({ ref: 'Granularity' }),
)

export type Granularity = v.InferOutput<typeof GranularitySchema>

export const MetricNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\S\s]*/), v.minCodePoints(0), v.maxCodePoints(1024)),
  v.metadata({ ref: 'MetricName' }),
)

export type MetricName = v.InferOutput<typeof MetricNameSchema>

export const MetricNamesSchema = v.pipe(
  v.array(MetricNameSchema),
  v.metadata({ ref: 'MetricNames' }),
)

export type MetricNames = v.InferOutput<typeof MetricNamesSchema>

export const GetCostAndUsageRequestSchema = v.pipe(
  v.object({
    TimePeriod: v.intersect([
      DateIntervalSchema,
      v.pipe(
        v.any(),
        v.description(
          'Sets the start date and end date for retrieving Amazon Web Services costs. The start date is inclusive, but the end date is exclusive. For example, if <code>start</code> is <code>2017-01-01</code> and <code>end</code> is <code>2017-05-01</code>, then the cost and usage data is retrieved from <code>2017-01-01</code> up to and including <code>2017-04-30</code> but not including <code>2017-05-01</code>.',
        ),
      ),
    ]),
    Granularity: v.intersect([
      GranularitySchema,
      v.pipe(
        v.any(),
        v.description(
          "Sets the Amazon Web Services cost granularity to <code>MONTHLY</code> or <code>DAILY</code>, or <code>HOURLY</code>. If <code>Granularity</code> isn't set, the response object doesn't include the <code>Granularity</code>, either <code>MONTHLY</code> or <code>DAILY</code>, or <code>HOURLY</code>. ",
        ),
      ),
    ]),
    Filter: v.optional(
      v.intersect([
        ExpressionSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Filters Amazon Web Services costs by different dimensions. For example, you can specify <code>SERVICE</code> and <code>LINKED_ACCOUNT</code> and get the costs that are associated with that account\'s usage of that service. You can nest <code>Expression</code> objects to define any combination of dimension filters. For more information, see <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_Expression.html">Expression</a>. </p> <p>Valid values for <code>MatchOptions</code> for <code>Dimensions</code> are <code>EQUALS</code> and <code>CASE_SENSITIVE</code>.</p> <p>Valid values for <code>MatchOptions</code> for <code>CostCategories</code> and <code>Tags</code> are <code>EQUALS</code>, <code>ABSENT</code>, and <code>CASE_SENSITIVE</code>. Default values are <code>EQUALS</code> and <code>CASE_SENSITIVE</code>.</p>',
          ),
        ),
      ]),
    ),
    Metrics: v.intersect([
      MetricNamesSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Which metrics are returned in the query. For more information about blended and unblended rates, see <a href="http://aws.amazon.com/premiumsupport/knowledge-center/blended-rates-intro/">Why does the "blended" annotation appear on some line items in my bill?</a>. </p> <p>Valid values are <code>AmortizedCost</code>, <code>BlendedCost</code>, <code>NetAmortizedCost</code>, <code>NetUnblendedCost</code>, <code>NormalizedUsageAmount</code>, <code>UnblendedCost</code>, and <code>UsageQuantity</code>. </p> <note> <p>If you return the <code>UsageQuantity</code> metric, the service aggregates all usage numbers without taking into account the units. For example, if you aggregate <code>usageQuantity</code> across all of Amazon EC2, the results aren\'t meaningful because Amazon EC2 compute hours and data transfer are measured in different units (for example, hours and GB). To get more meaningful <code>UsageQuantity</code> metrics, filter by <code>UsageType</code> or <code>UsageTypeGroups</code>. </p> </note> <p> <code>Metrics</code> is required for <code>GetCostAndUsage</code> requests.</p>',
        ),
      ),
    ]),
    GroupBy: v.optional(
      v.intersect([
        GroupDefinitionsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>You can group Amazon Web Services costs using up to two different groups, either dimensions, tag keys, cost categories, or any two group by types.</p> <p>Valid values for the <code>DIMENSION</code> type are <code>AZ</code>, <code>INSTANCE_TYPE</code>, <code>LEGAL_ENTITY_NAME</code>, <code>INVOICING_ENTITY</code>, <code>LINKED_ACCOUNT</code>, <code>OPERATION</code>, <code>PLATFORM</code>, <code>PURCHASE_TYPE</code>, <code>SERVICE</code>, <code>TENANCY</code>, <code>RECORD_TYPE</code>, and <code>USAGE_TYPE</code>.</p> <p>When you group by the <code>TAG</code> type and include a valid tag key, you get all tag values, including empty strings.</p>',
          ),
        ),
      ]),
    ),
    NextPageToken: v.optional(
      v.intersect([
        NextPageTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token to retrieve the next set of results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetCostAndUsageRequest' }),
)

export type GetCostAndUsageRequest = v.InferOutput<typeof GetCostAndUsageRequestSchema>

export const BillExpirationExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'BillExpirationException' }),
)

export type BillExpirationException = v.InferOutput<typeof BillExpirationExceptionSchema>

export const DataUnavailableExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'DataUnavailableException' }),
)

export type DataUnavailableException = v.InferOutput<typeof DataUnavailableExceptionSchema>

export const RequestChangedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'RequestChangedException' }),
)

export type RequestChangedException = v.InferOutput<typeof RequestChangedExceptionSchema>

export const GetCostAndUsageWithResourcesResponseSchema = v.pipe(
  v.partial(
    v.object({
      NextPageToken: v.intersect([
        NextPageTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token for the next set of retrievable results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size.',
          ),
        ),
      ]),
      GroupDefinitions: v.intersect([
        GroupDefinitionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The groups that are specified by the <code>Filter</code> or <code>GroupBy</code> parameters in the request.',
          ),
        ),
      ]),
      ResultsByTime: v.intersect([
        ResultsByTimeSchema,
        v.pipe(
          v.any(),
          v.description("The time period that's covered by the results in the response."),
        ),
      ]),
      DimensionValueAttributes: v.intersect([
        DimensionValuesWithAttributesListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The attributes that apply to a specific dimension value. For example, if the value is a linked account, the attribute is that account name.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetCostAndUsageWithResourcesResponse' }),
)

export type GetCostAndUsageWithResourcesResponse = v.InferOutput<
  typeof GetCostAndUsageWithResourcesResponseSchema
>

export const GetCostAndUsageWithResourcesRequestSchema = v.pipe(
  v.object({
    TimePeriod: v.intersect([
      DateIntervalSchema,
      v.pipe(
        v.any(),
        v.description(
          'Sets the start and end dates for retrieving Amazon Web Services costs. The range must be within the last 14 days (the start date cannot be earlier than 14 days ago). The start date is inclusive, but the end date is exclusive. For example, if <code>start</code> is <code>2017-01-01</code> and <code>end</code> is <code>2017-05-01</code>, then the cost and usage data is retrieved from <code>2017-01-01</code> up to and including <code>2017-04-30</code> but not including <code>2017-05-01</code>.',
        ),
      ),
    ]),
    Granularity: v.intersect([
      GranularitySchema,
      v.pipe(
        v.any(),
        v.description(
          "Sets the Amazon Web Services cost granularity to <code>MONTHLY</code>, <code>DAILY</code>, or <code>HOURLY</code>. If <code>Granularity</code> isn't set, the response object doesn't include the <code>Granularity</code>, <code>MONTHLY</code>, <code>DAILY</code>, or <code>HOURLY</code>. ",
        ),
      ),
    ]),
    Filter: v.intersect([
      ExpressionSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Filters Amazon Web Services costs by different dimensions. For example, you can specify <code>SERVICE</code> and <code>LINKED_ACCOUNT</code> and get the costs that are associated with that account\'s usage of that service. You can nest <code>Expression</code> objects to define any combination of dimension filters. For more information, see <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_Expression.html">Expression</a>. </p> <p>The <code>GetCostAndUsageWithResources</code> operation requires that you either group by or filter by a <code>ResourceId</code>. It requires the <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_Expression.html">Expression</a> <code>"SERVICE = Amazon Elastic Compute Cloud - Compute"</code> in the filter.</p> <p>Valid values for <code>MatchOptions</code> for <code>Dimensions</code> are <code>EQUALS</code> and <code>CASE_SENSITIVE</code>.</p> <p>Valid values for <code>MatchOptions</code> for <code>CostCategories</code> and <code>Tags</code> are <code>EQUALS</code>, <code>ABSENT</code>, and <code>CASE_SENSITIVE</code>. Default values are <code>EQUALS</code> and <code>CASE_SENSITIVE</code>.</p>',
        ),
      ),
    ]),
    Metrics: v.optional(
      v.intersect([
        MetricNamesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Which metrics are returned in the query. For more information about blended and unblended rates, see <a href="http://aws.amazon.com/premiumsupport/knowledge-center/blended-rates-intro/">Why does the "blended" annotation appear on some line items in my bill?</a>. </p> <p>Valid values are <code>AmortizedCost</code>, <code>BlendedCost</code>, <code>NetAmortizedCost</code>, <code>NetUnblendedCost</code>, <code>NormalizedUsageAmount</code>, <code>UnblendedCost</code>, and <code>UsageQuantity</code>. </p> <note> <p>If you return the <code>UsageQuantity</code> metric, the service aggregates all usage numbers without taking the units into account. For example, if you aggregate <code>usageQuantity</code> across all of Amazon EC2, the results aren\'t meaningful because Amazon EC2 compute hours and data transfer are measured in different units (for example, hour or GB). To get more meaningful <code>UsageQuantity</code> metrics, filter by <code>UsageType</code> or <code>UsageTypeGroups</code>. </p> </note> <p> <code>Metrics</code> is required for <code>GetCostAndUsageWithResources</code> requests.</p>',
          ),
        ),
      ]),
    ),
    GroupBy: v.optional(
      v.intersect([
        GroupDefinitionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'You can group Amazon Web Services costs using up to two different groups: <code>DIMENSION</code>, <code>TAG</code>, <code>COST_CATEGORY</code>.',
          ),
        ),
      ]),
    ),
    NextPageToken: v.optional(
      v.intersect([
        NextPageTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token to retrieve the next set of results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetCostAndUsageWithResourcesRequest' }),
)

export type GetCostAndUsageWithResourcesRequest = v.InferOutput<
  typeof GetCostAndUsageWithResourcesRequestSchema
>

export const CostCategoryNamesListSchema = v.pipe(
  v.array(CostCategoryNameSchema),
  v.metadata({ ref: 'CostCategoryNamesList' }),
)

export type CostCategoryNamesList = v.InferOutput<typeof CostCategoryNamesListSchema>

export const CostCategoryValuesListSchema = v.pipe(
  v.array(CostCategoryValueSchema),
  v.metadata({ ref: 'CostCategoryValuesList' }),
)

export type CostCategoryValuesList = v.InferOutput<typeof CostCategoryValuesListSchema>

export const GetCostCategoriesResponseSchema = v.pipe(
  v.object({
    NextPageToken: v.optional(
      v.intersect([
        NextPageTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the number of objects that are still available for retrieval exceeds the quota, Amazon Web Services returns a NextPageToken value in the response. To retrieve the next batch of objects, provide the marker from the prior call in your next request.',
          ),
        ),
      ]),
    ),
    CostCategoryNames: v.optional(
      v.intersect([
        CostCategoryNamesListSchema,
        v.pipe(v.any(), v.description('The names of the Cost Categories.')),
      ]),
    ),
    CostCategoryValues: v.optional(
      v.intersect([
        CostCategoryValuesListSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The Cost Category values.</p> <p>If the <code>CostCategoryName</code> key isn't specified in the request, the <code>CostCategoryValues</code> fields aren't returned. </p>",
          ),
        ),
      ]),
    ),
    ReturnSize: v.intersect([
      PageSizeSchema,
      v.pipe(v.any(), v.description('The number of objects that are returned.')),
    ]),
    TotalSize: v.intersect([
      PageSizeSchema,
      v.pipe(v.any(), v.description('The total number of objects.')),
    ]),
  }),
  v.metadata({ ref: 'GetCostCategoriesResponse' }),
)

export type GetCostCategoriesResponse = v.InferOutput<typeof GetCostCategoriesResponseSchema>

export const SearchStringSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\S\s]*/), v.minCodePoints(0), v.maxCodePoints(1024)),
  v.metadata({ ref: 'SearchString' }),
)

export type SearchString = v.InferOutput<typeof SearchStringSchema>

export const SortDefinitionKeySchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\S\s]*/), v.minCodePoints(0), v.maxCodePoints(1024)),
  v.metadata({ ref: 'SortDefinitionKey' }),
)

export type SortDefinitionKey = v.InferOutput<typeof SortDefinitionKeySchema>

export const SortOrderSchema = v.pipe(
  v.picklist(['ASCENDING', 'DESCENDING']),
  v.metadata({ ref: 'SortOrder' }),
)

export type SortOrder = v.InferOutput<typeof SortOrderSchema>

export const SortDefinitionSchema = v.pipe(
  v.pipe(
    v.object({
      Key: v.intersect([
        SortDefinitionKeySchema,
        v.pipe(v.any(), v.description("The key that's used to sort the data.")),
      ]),
      SortOrder: v.optional(
        v.intersect([
          SortOrderSchema,
          v.pipe(v.any(), v.description("The order that's used to sort the data.")),
        ]),
      ),
    }),
    v.description('The details for how to sort the data.'),
  ),
  v.metadata({ ref: 'SortDefinition' }),
)

export type SortDefinition = v.InferOutput<typeof SortDefinitionSchema>

export const SortDefinitionsSchema = v.pipe(
  v.array(SortDefinitionSchema),
  v.metadata({ ref: 'SortDefinitions' }),
)

export type SortDefinitions = v.InferOutput<typeof SortDefinitionsSchema>

export const MaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1)),
  v.metadata({ ref: 'MaxResults' }),
)

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const GetCostCategoriesRequestSchema = v.pipe(
  v.object({
    SearchString: v.optional(
      v.intersect([
        SearchStringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The value that you want to search the filter values for.</p> <p>If you don't specify a <code>CostCategoryName</code>, <code>SearchString</code> is used to filter Cost Category names that match the <code>SearchString</code> pattern. If you specify a <code>CostCategoryName</code>, <code>SearchString</code> is used to filter Cost Category values that match the <code>SearchString</code> pattern.</p>",
          ),
        ),
      ]),
    ),
    TimePeriod: DateIntervalSchema,
    CostCategoryName: v.optional(CostCategoryNameSchema),
    Filter: v.optional(ExpressionSchema),
    SortBy: v.optional(
      v.intersect([
        SortDefinitionsSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The value that you sort the data by.</p> <p>The key represents the cost and usage metrics. The following values are supported:</p> <ul> <li> <p> <code>BlendedCost</code> </p> </li> <li> <p> <code>UnblendedCost</code> </p> </li> <li> <p> <code>AmortizedCost</code> </p> </li> <li> <p> <code>NetAmortizedCost</code> </p> </li> <li> <p> <code>NetUnblendedCost</code> </p> </li> <li> <p> <code>UsageQuantity</code> </p> </li> <li> <p> <code>NormalizedUsageAmount</code> </p> </li> </ul> <p>The supported key values for the <code>SortOrder</code> value are <code>ASCENDING</code> and <code>DESCENDING</code>.</p> <p>When you use the <code>SortBy</code> value, the <code>NextPageToken</code> and <code>SearchString</code> key values aren't supported.</p>",
          ),
        ),
      ]),
    ),
    MaxResults: v.optional(
      v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>This field is only used when the <code>SortBy</code> value is provided in the request.</p> <p>The maximum number of objects that are returned for this request. If <code>MaxResults</code> isn't specified with the <code>SortBy</code> value, the request returns 1000 results as the default value for this parameter.</p> <p>For <code>GetCostCategories</code>, MaxResults has an upper quota of 1000.</p>",
          ),
        ),
      ]),
    ),
    NextPageToken: v.optional(
      v.intersect([
        NextPageTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the number of objects that are still available for retrieval exceeds the quota, Amazon Web Services returns a NextPageToken value in the response. To retrieve the next batch of objects, provide the NextPageToken from the previous call in your next request.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetCostCategoriesRequest' }),
)

export type GetCostCategoriesRequest = v.InferOutput<typeof GetCostCategoriesRequestSchema>

export const ForecastResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        TimePeriod: v.intersect([
          DateIntervalSchema,
          v.pipe(v.any(), v.description('The period of time that the forecast covers.')),
        ]),
        MeanValue: v.intersect([
          GenericStringSchema,
          v.pipe(v.any(), v.description('The mean value of the forecast.')),
        ]),
        PredictionIntervalLowerBound: v.intersect([
          GenericStringSchema,
          v.pipe(v.any(), v.description('The lower limit for the prediction interval. ')),
        ]),
        PredictionIntervalUpperBound: v.intersect([
          GenericStringSchema,
          v.pipe(v.any(), v.description('The upper limit for the prediction interval. ')),
        ]),
      }),
    ),
    v.description("The forecast that's created for your query."),
  ),
  v.metadata({ ref: 'ForecastResult' }),
)

export type ForecastResult = v.InferOutput<typeof ForecastResultSchema>

export const ForecastResultsByTimeSchema = v.pipe(
  v.array(ForecastResultSchema),
  v.metadata({ ref: 'ForecastResultsByTime' }),
)

export type ForecastResultsByTime = v.InferOutput<typeof ForecastResultsByTimeSchema>

export const GetCostForecastResponseSchema = v.pipe(
  v.partial(
    v.object({
      Total: v.intersect([
        MetricValueSchema,
        v.pipe(
          v.any(),
          v.description(
            'How much you are forecasted to spend over the forecast period, in <code>USD</code>.',
          ),
        ),
      ]),
      ForecastResultsByTime: v.intersect([
        ForecastResultsByTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The forecasts for your query, in order. For <code>DAILY</code> forecasts, this is a list of days. For <code>MONTHLY</code> forecasts, this is a list of months.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetCostForecastResponse' }),
)

export type GetCostForecastResponse = v.InferOutput<typeof GetCostForecastResponseSchema>

export const MetricSchema = v.pipe(
  v.picklist([
    'BLENDED_COST',
    'UNBLENDED_COST',
    'AMORTIZED_COST',
    'NET_UNBLENDED_COST',
    'NET_AMORTIZED_COST',
    'USAGE_QUANTITY',
    'NORMALIZED_USAGE_AMOUNT',
  ]),
  v.metadata({ ref: 'Metric' }),
)

export type Metric = v.InferOutput<typeof MetricSchema>

export const PredictionIntervalLevelSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(51), v.maxValue(99)),
  v.metadata({ ref: 'PredictionIntervalLevel' }),
)

export type PredictionIntervalLevel = v.InferOutput<typeof PredictionIntervalLevelSchema>

export const GetCostForecastRequestSchema = v.pipe(
  v.object({
    TimePeriod: v.intersect([
      DateIntervalSchema,
      v.pipe(
        v.any(),
        v.description(
          'The period of time that you want the forecast to cover. The start date must be equal to or no later than the current date to avoid a validation error.',
        ),
      ),
    ]),
    Metric: v.intersect([
      MetricSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Which metric Cost Explorer uses to create your forecast. For more information about blended and unblended rates, see <a href="http://aws.amazon.com/premiumsupport/knowledge-center/blended-rates-intro/">Why does the "blended" annotation appear on some line items in my bill?</a>. </p> <p>Valid values for a <code>GetCostForecast</code> call are the following:</p> <ul> <li> <p>AMORTIZED_COST</p> </li> <li> <p>BLENDED_COST</p> </li> <li> <p>NET_AMORTIZED_COST</p> </li> <li> <p>NET_UNBLENDED_COST</p> </li> <li> <p>UNBLENDED_COST</p> </li> </ul>',
        ),
      ),
    ]),
    Granularity: v.intersect([
      GranularitySchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>How granular you want the forecast to be. You can get 3 months of <code>DAILY</code> forecasts or 12 months of <code>MONTHLY</code> forecasts.</p> <p>The <code>GetCostForecast</code> operation supports only <code>DAILY</code> and <code>MONTHLY</code> granularities.</p>',
        ),
      ),
    ]),
    Filter: v.optional(
      v.intersect([
        ExpressionSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The filters that you want to use to filter your forecast. The <code>GetCostForecast</code> API supports filtering by the following dimensions:</p> <ul> <li> <p> <code>AZ</code> </p> </li> <li> <p> <code>INSTANCE_TYPE</code> </p> </li> <li> <p> <code>LINKED_ACCOUNT</code> </p> </li> <li> <p> <code>LINKED_ACCOUNT_NAME</code> </p> </li> <li> <p> <code>OPERATION</code> </p> </li> <li> <p> <code>PURCHASE_TYPE</code> </p> </li> <li> <p> <code>REGION</code> </p> </li> <li> <p> <code>SERVICE</code> </p> </li> <li> <p> <code>USAGE_TYPE</code> </p> </li> <li> <p> <code>USAGE_TYPE_GROUP</code> </p> </li> <li> <p> <code>RECORD_TYPE</code> </p> </li> <li> <p> <code>OPERATING_SYSTEM</code> </p> </li> <li> <p> <code>TENANCY</code> </p> </li> <li> <p> <code>SCOPE</code> </p> </li> <li> <p> <code>PLATFORM</code> </p> </li> <li> <p> <code>SUBSCRIPTION_ID</code> </p> </li> <li> <p> <code>LEGAL_ENTITY_NAME</code> </p> </li> <li> <p> <code>DEPLOYMENT_OPTION</code> </p> </li> <li> <p> <code>DATABASE_ENGINE</code> </p> </li> <li> <p> <code>INSTANCE_TYPE_FAMILY</code> </p> </li> <li> <p> <code>BILLING_ENTITY</code> </p> </li> <li> <p> <code>RESERVATION_ID</code> </p> </li> <li> <p> <code>SAVINGS_PLAN_ARN</code> </p> </li> </ul>',
          ),
        ),
      ]),
    ),
    PredictionIntervalLevel: v.optional(
      v.intersect([
        PredictionIntervalLevelSchema,
        v.pipe(
          v.any(),
          v.description(
            'Cost Explorer always returns the mean forecast as a single point. You can request a prediction interval around the mean by specifying a confidence level. The higher the confidence level, the more confident Cost Explorer is about the actual value falling in the prediction interval. Higher confidence levels result in wider prediction intervals.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetCostForecastRequest' }),
)

export type GetCostForecastRequest = v.InferOutput<typeof GetCostForecastRequestSchema>

export const GetDimensionValuesResponseSchema = v.pipe(
  v.object({
    DimensionValues: v.intersect([
      DimensionValuesWithAttributesListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The filters that you used to filter your request. Some dimensions are available only for a specific context.</p> <p>If you set the context to <code>COST_AND_USAGE</code>, you can use the following dimensions for searching:</p> <ul> <li> <p>AZ - The Availability Zone. An example is <code>us-east-1a</code>.</p> </li> <li> <p>DATABASE_ENGINE - The Amazon Relational Database Service database. Examples are Aurora or MySQL.</p> </li> <li> <p>INSTANCE_TYPE - The type of Amazon EC2 instance. An example is <code>m4.xlarge</code>.</p> </li> <li> <p>LEGAL_ENTITY_NAME - The name of the organization that sells you Amazon Web Services services, such as Amazon Web Services.</p> </li> <li> <p>LINKED_ACCOUNT - The description in the attribute map that includes the full name of the member account. The value field contains the Amazon Web Services ID of the member account.</p> </li> <li> <p>OPERATING_SYSTEM - The operating system. Examples are Windows or Linux.</p> </li> <li> <p>OPERATION - The action performed. Examples include <code>RunInstance</code> and <code>CreateBucket</code>.</p> </li> <li> <p>PLATFORM - The Amazon EC2 operating system. Examples are Windows or Linux.</p> </li> <li> <p>PURCHASE_TYPE - The reservation type of the purchase to which this usage is related. Examples include On-Demand Instances and Standard Reserved Instances.</p> </li> <li> <p>SERVICE - The Amazon Web Services service such as Amazon DynamoDB.</p> </li> <li> <p>USAGE_TYPE - The type of usage. An example is DataTransfer-In-Bytes. The response for the <code>GetDimensionValues</code> operation includes a unit attribute. Examples include GB and Hrs.</p> </li> <li> <p>USAGE_TYPE_GROUP - The grouping of common usage types. An example is Amazon EC2: CloudWatch – Alarms. The response for this operation includes a unit attribute.</p> </li> <li> <p>RECORD_TYPE - The different types of charges such as RI fees, usage costs, tax refunds, and credits.</p> </li> <li> <p>RESOURCE_ID - The unique identifier of the resource. ResourceId is an opt-in feature only available for last 14 days for EC2-Compute Service. You can opt-in by enabling <code>Hourly</code> and <code>Resource Level Data</code> in Cost Management Console preferences.</p> </li> </ul> <p>If you set the context to <code>RESERVATIONS</code>, you can use the following dimensions for searching:</p> <ul> <li> <p>AZ - The Availability Zone. An example is <code>us-east-1a</code>.</p> </li> <li> <p>CACHE_ENGINE - The Amazon ElastiCache operating system. Examples are Windows or Linux.</p> </li> <li> <p>DEPLOYMENT_OPTION - The scope of Amazon Relational Database Service deployments. Valid values are <code>SingleAZ</code> and <code>MultiAZ</code>.</p> </li> <li> <p>INSTANCE_TYPE - The type of Amazon EC2 instance. An example is <code>m4.xlarge</code>.</p> </li> <li> <p>LINKED_ACCOUNT - The description in the attribute map that includes the full name of the member account. The value field contains the Amazon Web Services ID of the member account.</p> </li> <li> <p>PLATFORM - The Amazon EC2 operating system. Examples are Windows or Linux.</p> </li> <li> <p>REGION - The Amazon Web Services Region.</p> </li> <li> <p>SCOPE (Utilization only) - The scope of a Reserved Instance (RI). Values are regional or a single Availability Zone.</p> </li> <li> <p>TAG (Coverage only) - The tags that are associated with a Reserved Instance (RI).</p> </li> <li> <p>TENANCY - The tenancy of a resource. Examples are shared or dedicated.</p> </li> </ul> <p>If you set the context to <code>SAVINGS_PLANS</code>, you can use the following dimensions for searching:</p> <ul> <li> <p>SAVINGS_PLANS_TYPE - Type of Savings Plans (EC2 Instance or Compute)</p> </li> <li> <p>PAYMENT_OPTION - Payment option for the given Savings Plans (for example, All Upfront)</p> </li> <li> <p>REGION - The Amazon Web Services Region.</p> </li> <li> <p>INSTANCE_TYPE_FAMILY - The family of instances (For example, <code>m5</code>)</p> </li> <li> <p>LINKED_ACCOUNT - The description in the attribute map that includes the full name of the member account. The value field contains the Amazon Web Services ID of the member account.</p> </li> <li> <p>SAVINGS_PLAN_ARN - The unique identifier for your Savings Plan</p> </li> </ul>',
        ),
      ),
    ]),
    ReturnSize: v.intersect([
      PageSizeSchema,
      v.pipe(
        v.any(),
        v.description('The number of results that Amazon Web Services returned at one time.'),
      ),
    ]),
    TotalSize: v.intersect([
      PageSizeSchema,
      v.pipe(v.any(), v.description('The total number of search results.')),
    ]),
    NextPageToken: v.optional(
      v.intersect([
        NextPageTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token for the next set of retrievable results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetDimensionValuesResponse' }),
)

export type GetDimensionValuesResponse = v.InferOutput<typeof GetDimensionValuesResponseSchema>

export const ContextSchema = v.pipe(
  v.picklist(['COST_AND_USAGE', 'RESERVATIONS', 'SAVINGS_PLANS']),
  v.metadata({ ref: 'Context' }),
)

export type Context = v.InferOutput<typeof ContextSchema>

export const GetDimensionValuesRequestSchema = v.pipe(
  v.object({
    SearchString: v.optional(
      v.intersect([
        SearchStringSchema,
        v.pipe(v.any(), v.description('The value that you want to search the filter values for.')),
      ]),
    ),
    TimePeriod: v.intersect([
      DateIntervalSchema,
      v.pipe(
        v.any(),
        v.description(
          'The start date and end date for retrieving the dimension values. The start date is inclusive, but the end date is exclusive. For example, if <code>start</code> is <code>2017-01-01</code> and <code>end</code> is <code>2017-05-01</code>, then the cost and usage data is retrieved from <code>2017-01-01</code> up to and including <code>2017-04-30</code> but not including <code>2017-05-01</code>.',
        ),
      ),
    ]),
    Dimension: v.intersect([
      DimensionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the dimension. Each <code>Dimension</code> is available for a different <code>Context</code>. For more information, see <code>Context</code>. <code>LINK_ACCOUNT_NAME</code> and <code>SERVICE_CODE</code> can only be used in <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/AAPI_CostCategoryRule.html">CostCategoryRule</a>. ',
        ),
      ),
    ]),
    Context: v.optional(
      v.intersect([
        ContextSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The context for the call to <code>GetDimensionValues</code>. This can be <code>RESERVATIONS</code> or <code>COST_AND_USAGE</code>. The default value is <code>COST_AND_USAGE</code>. If the context is set to <code>RESERVATIONS</code>, the resulting dimension values can be used in the <code>GetReservationUtilization</code> operation. If the context is set to <code>COST_AND_USAGE</code>, the resulting dimension values can be used in the <code>GetCostAndUsage</code> operation.</p> <p>If you set the context to <code>COST_AND_USAGE</code>, you can use the following dimensions for searching:</p> <ul> <li> <p>AZ - The Availability Zone. An example is <code>us-east-1a</code>.</p> </li> <li> <p>BILLING_ENTITY - The Amazon Web Services seller that your account is with. Possible values are the following:</p> <p>- Amazon Web Services(Amazon Web Services): The entity that sells Amazon Web Services.</p> <p>- AISPL (Amazon Internet Services Pvt. Ltd.): The local Indian entity that's an acting reseller for Amazon Web Services in India.</p> <p>- Amazon Web Services Marketplace: The entity that supports the sale of solutions that are built on Amazon Web Services by third-party software providers.</p> </li> <li> <p>CACHE_ENGINE - The Amazon ElastiCache operating system. Examples are Windows or Linux.</p> </li> <li> <p>DEPLOYMENT_OPTION - The scope of Amazon Relational Database Service deployments. Valid values are <code>SingleAZ</code> and <code>MultiAZ</code>.</p> </li> <li> <p>DATABASE_ENGINE - The Amazon Relational Database Service database. Examples are Aurora or MySQL.</p> </li> <li> <p>INSTANCE_TYPE - The type of Amazon EC2 instance. An example is <code>m4.xlarge</code>.</p> </li> <li> <p>INSTANCE_TYPE_FAMILY - A family of instance types optimized to fit different use cases. Examples are <code>Compute Optimized</code> (for example, <code>C4</code>, <code>C5</code>, <code>C6g</code>, and <code>C7g</code>), <code>Memory Optimization</code> (for example, <code>R4</code>, <code>R5n</code>, <code>R5b</code>, and <code>R6g</code>).</p> </li> <li> <p>INVOICING_ENTITY - The name of the entity that issues the Amazon Web Services invoice.</p> </li> <li> <p>LEGAL_ENTITY_NAME - The name of the organization that sells you Amazon Web Services services, such as Amazon Web Services.</p> </li> <li> <p>LINKED_ACCOUNT - The description in the attribute map that includes the full name of the member account. The value field contains the Amazon Web Services ID of the member account.</p> </li> <li> <p>OPERATING_SYSTEM - The operating system. Examples are Windows or Linux.</p> </li> <li> <p>OPERATION - The action performed. Examples include <code>RunInstance</code> and <code>CreateBucket</code>.</p> </li> <li> <p>PLATFORM - The Amazon EC2 operating system. Examples are Windows or Linux.</p> </li> <li> <p>PURCHASE_TYPE - The reservation type of the purchase that this usage is related to. Examples include On-Demand Instances and Standard Reserved Instances.</p> </li> <li> <p>RESERVATION_ID - The unique identifier for an Amazon Web Services Reservation Instance.</p> </li> <li> <p>SAVINGS_PLAN_ARN - The unique identifier for your Savings Plans.</p> </li> <li> <p>SAVINGS_PLANS_TYPE - Type of Savings Plans (EC2 Instance or Compute).</p> </li> <li> <p>SERVICE - The Amazon Web Services service such as Amazon DynamoDB.</p> </li> <li> <p>TENANCY - The tenancy of a resource. Examples are shared or dedicated.</p> </li> <li> <p>USAGE_TYPE - The type of usage. An example is DataTransfer-In-Bytes. The response for the <code>GetDimensionValues</code> operation includes a unit attribute. Examples include GB and Hrs.</p> </li> <li> <p>USAGE_TYPE_GROUP - The grouping of common usage types. An example is Amazon EC2: CloudWatch – Alarms. The response for this operation includes a unit attribute.</p> </li> <li> <p>REGION - The Amazon Web Services Region.</p> </li> <li> <p>RECORD_TYPE - The different types of charges such as Reserved Instance (RI) fees, usage costs, tax refunds, and credits.</p> </li> <li> <p>RESOURCE_ID - The unique identifier of the resource. ResourceId is an opt-in feature only available for last 14 days for EC2-Compute Service.</p> </li> </ul> <p>If you set the context to <code>RESERVATIONS</code>, you can use the following dimensions for searching:</p> <ul> <li> <p>AZ - The Availability Zone. An example is <code>us-east-1a</code>.</p> </li> <li> <p>CACHE_ENGINE - The Amazon ElastiCache operating system. Examples are Windows or Linux.</p> </li> <li> <p>DEPLOYMENT_OPTION - The scope of Amazon Relational Database Service deployments. Valid values are <code>SingleAZ</code> and <code>MultiAZ</code>.</p> </li> <li> <p>INSTANCE_TYPE - The type of Amazon EC2 instance. An example is <code>m4.xlarge</code>.</p> </li> <li> <p>LINKED_ACCOUNT - The description in the attribute map that includes the full name of the member account. The value field contains the Amazon Web Services ID of the member account.</p> </li> <li> <p>PLATFORM - The Amazon EC2 operating system. Examples are Windows or Linux.</p> </li> <li> <p>REGION - The Amazon Web Services Region.</p> </li> <li> <p>SCOPE (Utilization only) - The scope of a Reserved Instance (RI). Values are regional or a single Availability Zone.</p> </li> <li> <p>TAG (Coverage only) - The tags that are associated with a Reserved Instance (RI).</p> </li> <li> <p>TENANCY - The tenancy of a resource. Examples are shared or dedicated.</p> </li> </ul> <p>If you set the context to <code>SAVINGS_PLANS</code>, you can use the following dimensions for searching:</p> <ul> <li> <p>SAVINGS_PLANS_TYPE - Type of Savings Plans (EC2 Instance or Compute)</p> </li> <li> <p>PAYMENT_OPTION - The payment option for the given Savings Plans (for example, All Upfront)</p> </li> <li> <p>REGION - The Amazon Web Services Region.</p> </li> <li> <p>INSTANCE_TYPE_FAMILY - The family of instances (For example, <code>m5</code>)</p> </li> <li> <p>LINKED_ACCOUNT - The description in the attribute map that includes the full name of the member account. The value field contains the Amazon Web Services ID of the member account.</p> </li> <li> <p>SAVINGS_PLAN_ARN - The unique identifier for your Savings Plans.</p> </li> </ul>",
          ),
        ),
      ]),
    ),
    Filter: v.optional(ExpressionSchema),
    SortBy: v.optional(
      v.intersect([
        SortDefinitionsSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The value that you want to sort the data by.</p> <p>The key represents cost and usage metrics. The following values are supported:</p> <ul> <li> <p> <code>BlendedCost</code> </p> </li> <li> <p> <code>UnblendedCost</code> </p> </li> <li> <p> <code>AmortizedCost</code> </p> </li> <li> <p> <code>NetAmortizedCost</code> </p> </li> <li> <p> <code>NetUnblendedCost</code> </p> </li> <li> <p> <code>UsageQuantity</code> </p> </li> <li> <p> <code>NormalizedUsageAmount</code> </p> </li> </ul> <p>The supported values for the <code>SortOrder</code> key are <code>ASCENDING</code> or <code>DESCENDING</code>.</p> <p>When you specify a <code>SortBy</code> paramater, the context must be <code>COST_AND_USAGE</code>. Further, when using <code>SortBy</code>, <code>NextPageToken</code> and <code>SearchString</code> aren't supported.</p>",
          ),
        ),
      ]),
    ),
    MaxResults: v.optional(
      v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>This field is only used when SortBy is provided in the request. The maximum number of objects that are returned for this request. If MaxResults isn't specified with SortBy, the request returns 1000 results as the default value for this parameter.</p> <p>For <code>GetDimensionValues</code>, MaxResults has an upper limit of 1000.</p>",
          ),
        ),
      ]),
    ),
    NextPageToken: v.optional(
      v.intersect([
        NextPageTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token to retrieve the next set of results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetDimensionValuesRequest' }),
)

export type GetDimensionValuesRequest = v.InferOutput<typeof GetDimensionValuesRequestSchema>

export const OnDemandHoursSchema = v.pipe(v.string(), v.metadata({ ref: 'OnDemandHours' }))

export type OnDemandHours = v.InferOutput<typeof OnDemandHoursSchema>

export const ReservedHoursSchema = v.pipe(v.string(), v.metadata({ ref: 'ReservedHours' }))

export type ReservedHours = v.InferOutput<typeof ReservedHoursSchema>

export const TotalRunningHoursSchema = v.pipe(v.string(), v.metadata({ ref: 'TotalRunningHours' }))

export type TotalRunningHours = v.InferOutput<typeof TotalRunningHoursSchema>

export const CoverageHoursPercentageSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'CoverageHoursPercentage' }),
)

export type CoverageHoursPercentage = v.InferOutput<typeof CoverageHoursPercentageSchema>

export const CoverageHoursSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        OnDemandHours: v.intersect([
          OnDemandHoursSchema,
          v.pipe(
            v.any(),
            v.description('The number of instance running hours that On-Demand Instances covered.'),
          ),
        ]),
        ReservedHours: v.intersect([
          ReservedHoursSchema,
          v.pipe(
            v.any(),
            v.description('The number of instance running hours that reservations covered.'),
          ),
        ]),
        TotalRunningHours: v.intersect([
          TotalRunningHoursSchema,
          v.pipe(v.any(), v.description('The total instance usage, in hours.')),
        ]),
        CoverageHoursPercentage: v.intersect([
          CoverageHoursPercentageSchema,
          v.pipe(
            v.any(),
            v.description('The percentage of instance hours that a reservation covered.'),
          ),
        ]),
      }),
    ),
    v.description('How long a running instance either used a reservation or was On-Demand.'),
  ),
  v.metadata({ ref: 'CoverageHours' }),
)

export type CoverageHours = v.InferOutput<typeof CoverageHoursSchema>

export const OnDemandNormalizedUnitsSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'OnDemandNormalizedUnits' }),
)

export type OnDemandNormalizedUnits = v.InferOutput<typeof OnDemandNormalizedUnitsSchema>

export const ReservedNormalizedUnitsSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'ReservedNormalizedUnits' }),
)

export type ReservedNormalizedUnits = v.InferOutput<typeof ReservedNormalizedUnitsSchema>

export const TotalRunningNormalizedUnitsSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'TotalRunningNormalizedUnits' }),
)

export type TotalRunningNormalizedUnits = v.InferOutput<typeof TotalRunningNormalizedUnitsSchema>

export const CoverageNormalizedUnitsPercentageSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'CoverageNormalizedUnitsPercentage' }),
)

export type CoverageNormalizedUnitsPercentage = v.InferOutput<
  typeof CoverageNormalizedUnitsPercentageSchema
>

export const CoverageNormalizedUnitsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        OnDemandNormalizedUnits: v.intersect([
          OnDemandNormalizedUnitsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of normalized units that are covered by On-Demand Instances instead of a reservation.',
            ),
          ),
        ]),
        ReservedNormalizedUnits: v.intersect([
          ReservedNormalizedUnitsSchema,
          v.pipe(
            v.any(),
            v.description('The number of normalized units that a reservation covers.'),
          ),
        ]),
        TotalRunningNormalizedUnits: v.intersect([
          TotalRunningNormalizedUnitsSchema,
          v.pipe(v.any(), v.description('The total number of normalized units that you used.')),
        ]),
        CoverageNormalizedUnitsPercentage: v.intersect([
          CoverageNormalizedUnitsPercentageSchema,
          v.pipe(
            v.any(),
            v.description(
              'The percentage of your used instance normalized units that a reservation covers.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>The amount of instance usage, in normalized units. You can use normalized units to see your EC2 usage for multiple sizes of instances in a uniform way. For example, suppose that you run an xlarge instance and a 2xlarge instance. If you run both instances for the same amount of time, the 2xlarge instance uses twice as much of your reservation as the xlarge instance, even though both instances show only one instance-hour. When you use normalized units instead of instance-hours, the xlarge instance used 8 normalized units, and the 2xlarge instance used 16 normalized units.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ri-modifying.html">Modifying Reserved Instances</a> in the <i>Amazon Elastic Compute Cloud User Guide for Linux Instances</i>.</p>',
    ),
  ),
  v.metadata({ ref: 'CoverageNormalizedUnits' }),
)

export type CoverageNormalizedUnits = v.InferOutput<typeof CoverageNormalizedUnitsSchema>

export const OnDemandCostSchema = v.pipe(v.string(), v.metadata({ ref: 'OnDemandCost' }))

export type OnDemandCost = v.InferOutput<typeof OnDemandCostSchema>

export const CoverageCostSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        OnDemandCost: v.intersect([
          OnDemandCostSchema,
          v.pipe(v.any(), v.description('How much an On-Demand Instance costs.')),
        ]),
      }),
    ),
    v.description('How much it costs to run an instance.'),
  ),
  v.metadata({ ref: 'CoverageCost' }),
)

export type CoverageCost = v.InferOutput<typeof CoverageCostSchema>

export const CoverageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CoverageHours: v.intersect([
          CoverageHoursSchema,
          v.pipe(
            v.any(),
            v.description('The amount of instance usage that the reservation covered, in hours.'),
          ),
        ]),
        CoverageNormalizedUnits: v.intersect([
          CoverageNormalizedUnitsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The amount of instance usage that the reservation covered, in normalized units.',
            ),
          ),
        ]),
        CoverageCost: v.intersect([
          CoverageCostSchema,
          v.pipe(v.any(), v.description('The amount of cost that the reservation covered.')),
        ]),
      }),
    ),
    v.description('The amount of instance usage that a reservation covered.'),
  ),
  v.metadata({ ref: 'Coverage' }),
)

export type Coverage = v.InferOutput<typeof CoverageSchema>

export const ReservationCoverageGroupSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Attributes: v.intersect([
          AttributesSchema,
          v.pipe(v.any(), v.description('The attributes for this group of reservations.')),
        ]),
        Coverage: v.intersect([
          CoverageSchema,
          v.pipe(
            v.any(),
            v.description('How much instance usage this group of reservations covered.'),
          ),
        ]),
      }),
    ),
    v.description('A group of reservations that share a set of attributes.'),
  ),
  v.metadata({ ref: 'ReservationCoverageGroup' }),
)

export type ReservationCoverageGroup = v.InferOutput<typeof ReservationCoverageGroupSchema>

export const ReservationCoverageGroupsSchema = v.pipe(
  v.array(ReservationCoverageGroupSchema),
  v.metadata({ ref: 'ReservationCoverageGroups' }),
)

export type ReservationCoverageGroups = v.InferOutput<typeof ReservationCoverageGroupsSchema>

export const CoverageByTimeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        TimePeriod: v.intersect([
          DateIntervalSchema,
          v.pipe(v.any(), v.description('The period that this coverage was used over.')),
        ]),
        Groups: v.intersect([
          ReservationCoverageGroupsSchema,
          v.pipe(v.any(), v.description('The groups of instances that the reservation covered.')),
        ]),
        Total: v.intersect([
          CoverageSchema,
          v.pipe(v.any(), v.description('The total reservation coverage, in hours.')),
        ]),
      }),
    ),
    v.description('Reservation coverage for a specified period, in hours.'),
  ),
  v.metadata({ ref: 'CoverageByTime' }),
)

export type CoverageByTime = v.InferOutput<typeof CoverageByTimeSchema>

export const CoveragesByTimeSchema = v.pipe(
  v.array(CoverageByTimeSchema),
  v.metadata({ ref: 'CoveragesByTime' }),
)

export type CoveragesByTime = v.InferOutput<typeof CoveragesByTimeSchema>

export const GetReservationCoverageResponseSchema = v.pipe(
  v.object({
    CoveragesByTime: v.intersect([
      CoveragesByTimeSchema,
      v.pipe(v.any(), v.description('The amount of time that your reservations covered.')),
    ]),
    Total: v.optional(
      v.intersect([
        CoverageSchema,
        v.pipe(
          v.any(),
          v.description('The total amount of instance usage that a reservation covered.'),
        ),
      ]),
    ),
    NextPageToken: v.optional(
      v.intersect([
        NextPageTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token for the next set of retrievable results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetReservationCoverageResponse' }),
)

export type GetReservationCoverageResponse = v.InferOutput<
  typeof GetReservationCoverageResponseSchema
>

export const GetReservationCoverageRequestSchema = v.pipe(
  v.pipe(
    v.object({
      TimePeriod: v.intersect([
        DateIntervalSchema,
        v.pipe(
          v.any(),
          v.description(
            'The start and end dates of the period that you want to retrieve data about reservation coverage for. You can retrieve data for a maximum of 13 months: the last 12 months and the current month. The start date is inclusive, but the end date is exclusive. For example, if <code>start</code> is <code>2017-01-01</code> and <code>end</code> is <code>2017-05-01</code>, then the cost and usage data is retrieved from <code>2017-01-01</code> up to and including <code>2017-04-30</code> but not including <code>2017-05-01</code>. ',
          ),
        ),
      ]),
      GroupBy: v.optional(
        v.intersect([
          GroupDefinitionsSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>You can group the data by the following attributes:</p> <ul> <li> <p>AZ</p> </li> <li> <p>CACHE_ENGINE</p> </li> <li> <p>DATABASE_ENGINE</p> </li> <li> <p>DEPLOYMENT_OPTION</p> </li> <li> <p>INSTANCE_TYPE</p> </li> <li> <p>INVOICING_ENTITY</p> </li> <li> <p>LINKED_ACCOUNT</p> </li> <li> <p>OPERATING_SYSTEM</p> </li> <li> <p>PLATFORM</p> </li> <li> <p>REGION</p> </li> <li> <p>TENANCY</p> </li> </ul>',
            ),
          ),
        ]),
      ),
      Granularity: v.optional(
        v.intersect([
          GranularitySchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The granularity of the Amazon Web Services cost data for the reservation. Valid values are <code>MONTHLY</code> and <code>DAILY</code>.</p> <p>If <code>GroupBy</code> is set, <code>Granularity</code> can't be set. If <code>Granularity</code> isn't set, the response object doesn't include <code>Granularity</code>, either <code>MONTHLY</code> or <code>DAILY</code>.</p> <p>The <code>GetReservationCoverage</code> operation supports only <code>DAILY</code> and <code>MONTHLY</code> granularities.</p>",
            ),
          ),
        ]),
      ),
      Filter: v.optional(
        v.intersect([
          ExpressionSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Filters utilization data by dimensions. You can filter by the following dimensions:</p> <ul> <li> <p>AZ</p> </li> <li> <p>CACHE_ENGINE</p> </li> <li> <p>DATABASE_ENGINE</p> </li> <li> <p>DEPLOYMENT_OPTION</p> </li> <li> <p>INSTANCE_TYPE</p> </li> <li> <p>LINKED_ACCOUNT</p> </li> <li> <p>OPERATING_SYSTEM</p> </li> <li> <p>PLATFORM</p> </li> <li> <p>REGION</p> </li> <li> <p>SERVICE</p> </li> <li> <p>TAG</p> </li> <li> <p>TENANCY</p> </li> </ul> <p> <code>GetReservationCoverage</code> uses the same <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_Expression.html">Expression</a> object as the other operations, but only <code>AND</code> is supported among each dimension. You can nest only one level deep. If there are multiple values for a dimension, they are OR\'d together.</p> <p>If you don\'t provide a <code>SERVICE</code> filter, Cost Explorer defaults to EC2.</p> <p>Cost category is also supported.</p>',
            ),
          ),
        ]),
      ),
      Metrics: v.optional(
        v.intersect([
          MetricNamesSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The measurement that you want your reservation coverage reported in.</p> <p>Valid values are <code>Hour</code>, <code>Unit</code>, and <code>Cost</code>. You can use multiple values in a request.</p>',
            ),
          ),
        ]),
      ),
      NextPageToken: v.optional(
        v.intersect([
          NextPageTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              'The token to retrieve the next set of results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size.',
            ),
          ),
        ]),
      ),
      SortBy: v.optional(
        v.intersect([
          SortDefinitionSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The value by which you want to sort the data.</p> <p>The following values are supported for <code>Key</code>:</p> <ul> <li> <p> <code>OnDemandCost</code> </p> </li> <li> <p> <code>CoverageHoursPercentage</code> </p> </li> <li> <p> <code>OnDemandHours</code> </p> </li> <li> <p> <code>ReservedHours</code> </p> </li> <li> <p> <code>TotalRunningHours</code> </p> </li> <li> <p> <code>CoverageNormalizedUnitsPercentage</code> </p> </li> <li> <p> <code>OnDemandNormalizedUnits</code> </p> </li> <li> <p> <code>ReservedNormalizedUnits</code> </p> </li> <li> <p> <code>TotalRunningNormalizedUnits</code> </p> </li> <li> <p> <code>Time</code> </p> </li> </ul> <p>Supported values for <code>SortOrder</code> are <code>ASCENDING</code> or <code>DESCENDING</code>.</p>',
            ),
          ),
        ]),
      ),
      MaxResults: v.optional(
        v.intersect([
          MaxResultsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The maximum number of objects that you returned for this request. If more objects are available, in the response, Amazon Web Services provides a NextPageToken value that you can use in a subsequent call to get the next batch of objects.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'You can use the following request parameters to query for how much of your instance usage a reservation covered.',
    ),
  ),
  v.metadata({ ref: 'GetReservationCoverageRequest' }),
)

export type GetReservationCoverageRequest = v.InferOutput<
  typeof GetReservationCoverageRequestSchema
>

export const ReservationPurchaseRecommendationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        RecommendationId: v.intersect([
          GenericStringSchema,
          v.pipe(v.any(), v.description('The ID for this specific recommendation.')),
        ]),
        GenerationTimestamp: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description('The timestamp for when Amazon Web Services made this recommendation.'),
          ),
        ]),
      }),
    ),
    v.description(
      'Information about this specific recommendation, such as the timestamp for when Amazon Web Services made a specific recommendation.',
    ),
  ),
  v.metadata({ ref: 'ReservationPurchaseRecommendationMetadata' }),
)

export type ReservationPurchaseRecommendationMetadata = v.InferOutput<
  typeof ReservationPurchaseRecommendationMetadataSchema
>

export const AccountScopeSchema = v.pipe(
  v.picklist(['PAYER', 'LINKED']),
  v.metadata({ ref: 'AccountScope' }),
)

export type AccountScope = v.InferOutput<typeof AccountScopeSchema>

export const LookbackPeriodInDaysSchema = v.pipe(
  v.picklist(['SEVEN_DAYS', 'THIRTY_DAYS', 'SIXTY_DAYS']),
  v.metadata({ ref: 'LookbackPeriodInDays' }),
)

export type LookbackPeriodInDays = v.InferOutput<typeof LookbackPeriodInDaysSchema>

export const TermInYearsSchema = v.pipe(
  v.picklist(['ONE_YEAR', 'THREE_YEARS']),
  v.metadata({ ref: 'TermInYears' }),
)

export type TermInYears = v.InferOutput<typeof TermInYearsSchema>

export const PaymentOptionSchema = v.pipe(
  v.picklist([
    'NO_UPFRONT',
    'PARTIAL_UPFRONT',
    'ALL_UPFRONT',
    'LIGHT_UTILIZATION',
    'MEDIUM_UTILIZATION',
    'HEAVY_UTILIZATION',
  ]),
  v.metadata({ ref: 'PaymentOption' }),
)

export type PaymentOption = v.InferOutput<typeof PaymentOptionSchema>

export const OfferingClassSchema = v.pipe(
  v.picklist(['STANDARD', 'CONVERTIBLE']),
  v.metadata({ ref: 'OfferingClass' }),
)

export type OfferingClass = v.InferOutput<typeof OfferingClassSchema>

export const EC2SpecificationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        OfferingClass: v.intersect([
          OfferingClassSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates whether you want a recommendation for standard or convertible reservations.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'The Amazon EC2 hardware specifications that you want Amazon Web Services to provide recommendations for.',
    ),
  ),
  v.metadata({ ref: 'EC2Specification' }),
)

export type EC2Specification = v.InferOutput<typeof EC2SpecificationSchema>

export const ServiceSpecificationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        EC2Specification: v.intersect([
          EC2SpecificationSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon EC2 hardware specifications that you want Amazon Web Services to provide recommendations for.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Hardware specifications for the service that you want recommendations for.'),
  ),
  v.metadata({ ref: 'ServiceSpecification' }),
)

export type ServiceSpecification = v.InferOutput<typeof ServiceSpecificationSchema>

export const GenericBooleanSchema = v.pipe(v.boolean(), v.metadata({ ref: 'GenericBoolean' }))

export type GenericBoolean = v.InferOutput<typeof GenericBooleanSchema>

export const EC2InstanceDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Family: v.intersect([
          GenericStringSchema,
          v.pipe(v.any(), v.description('The instance family of the recommended reservation.')),
        ]),
        InstanceType: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description('The type of instance that Amazon Web Services recommends.'),
          ),
        ]),
        Region: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon Web Services Region of the recommended reservation.'),
          ),
        ]),
        AvailabilityZone: v.intersect([
          GenericStringSchema,
          v.pipe(v.any(), v.description('The Availability Zone of the recommended reservation.')),
        ]),
        Platform: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The platform of the recommended reservation. The platform is the specific combination of operating system, license model, and software on an instance.',
            ),
          ),
        ]),
        Tenancy: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description('Determines whether the recommended reservation is dedicated or shared.'),
          ),
        ]),
        CurrentGeneration: v.intersect([
          GenericBooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Determines whether the recommendation is for a current-generation instance. ',
            ),
          ),
        ]),
        SizeFlexEligible: v.intersect([
          GenericBooleanSchema,
          v.pipe(
            v.any(),
            v.description('Determines whether the recommended reservation is size flexible.'),
          ),
        ]),
      }),
    ),
    v.description(
      'Details about the Amazon EC2 instances that Amazon Web Services recommends that you purchase.',
    ),
  ),
  v.metadata({ ref: 'EC2InstanceDetails' }),
)

export type EC2InstanceDetails = v.InferOutput<typeof EC2InstanceDetailsSchema>

export const RDSInstanceDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Family: v.intersect([
          GenericStringSchema,
          v.pipe(v.any(), v.description('The instance family of the recommended reservation.')),
        ]),
        InstanceType: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description('The type of instance that Amazon Web Services recommends.'),
          ),
        ]),
        Region: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon Web Services Region of the recommended reservation.'),
          ),
        ]),
        DatabaseEngine: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description('The database engine that the recommended reservation supports.'),
          ),
        ]),
        DatabaseEdition: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description('The database edition that the recommended reservation supports.'),
          ),
        ]),
        DeploymentOption: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'Determines whether the recommendation is for a reservation in a single Availability Zone or a reservation with a backup in a second Availability Zone.',
            ),
          ),
        ]),
        LicenseModel: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description('The license model that the recommended reservation supports.'),
          ),
        ]),
        CurrentGeneration: v.intersect([
          GenericBooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Determines whether the recommendation is for a current-generation instance. ',
            ),
          ),
        ]),
        SizeFlexEligible: v.intersect([
          GenericBooleanSchema,
          v.pipe(
            v.any(),
            v.description('Determines whether the recommended reservation is size flexible.'),
          ),
        ]),
      }),
    ),
    v.description(
      'Details about the Amazon RDS instances that Amazon Web Services recommends that you purchase.',
    ),
  ),
  v.metadata({ ref: 'RDSInstanceDetails' }),
)

export type RDSInstanceDetails = v.InferOutput<typeof RDSInstanceDetailsSchema>

export const RedshiftInstanceDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Family: v.intersect([
          GenericStringSchema,
          v.pipe(v.any(), v.description('The instance family of the recommended reservation.')),
        ]),
        NodeType: v.intersect([
          GenericStringSchema,
          v.pipe(v.any(), v.description('The type of node that Amazon Web Services recommends.')),
        ]),
        Region: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon Web Services Region of the recommended reservation.'),
          ),
        ]),
        CurrentGeneration: v.intersect([
          GenericBooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Determines whether the recommendation is for a current-generation instance.',
            ),
          ),
        ]),
        SizeFlexEligible: v.intersect([
          GenericBooleanSchema,
          v.pipe(
            v.any(),
            v.description('Determines whether the recommended reservation is size flexible.'),
          ),
        ]),
      }),
    ),
    v.description(
      'Details about the Amazon Redshift instances that Amazon Web Services recommends that you purchase.',
    ),
  ),
  v.metadata({ ref: 'RedshiftInstanceDetails' }),
)

export type RedshiftInstanceDetails = v.InferOutput<typeof RedshiftInstanceDetailsSchema>

export const ElastiCacheInstanceDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Family: v.intersect([
          GenericStringSchema,
          v.pipe(v.any(), v.description('The instance family of the recommended reservation.')),
        ]),
        NodeType: v.intersect([
          GenericStringSchema,
          v.pipe(v.any(), v.description('The type of node that Amazon Web Services recommends.')),
        ]),
        Region: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon Web Services Region of the recommended reservation.'),
          ),
        ]),
        ProductDescription: v.intersect([
          GenericStringSchema,
          v.pipe(v.any(), v.description('The description of the recommended reservation.')),
        ]),
        CurrentGeneration: v.intersect([
          GenericBooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Determines whether the recommendation is for a current generation instance.',
            ),
          ),
        ]),
        SizeFlexEligible: v.intersect([
          GenericBooleanSchema,
          v.pipe(
            v.any(),
            v.description('Determines whether the recommended reservation is size flexible.'),
          ),
        ]),
      }),
    ),
    v.description(
      'Details about the Amazon ElastiCache instances that Amazon Web Services recommends that you purchase.',
    ),
  ),
  v.metadata({ ref: 'ElastiCacheInstanceDetails' }),
)

export type ElastiCacheInstanceDetails = v.InferOutput<typeof ElastiCacheInstanceDetailsSchema>

export const ESInstanceDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        InstanceClass: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description('The class of instance that Amazon Web Services recommends.'),
          ),
        ]),
        InstanceSize: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description('The size of instance that Amazon Web Services recommends.'),
          ),
        ]),
        Region: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon Web Services Region of the recommended reservation.'),
          ),
        ]),
        CurrentGeneration: v.intersect([
          GenericBooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Determines whether the recommendation is for a current-generation instance.',
            ),
          ),
        ]),
        SizeFlexEligible: v.intersect([
          GenericBooleanSchema,
          v.pipe(
            v.any(),
            v.description('Determines whether the recommended reservation is size flexible.'),
          ),
        ]),
      }),
    ),
    v.description(
      'Details about the Amazon OpenSearch Service instances that Amazon Web Services recommends that you purchase.',
    ),
  ),
  v.metadata({ ref: 'ESInstanceDetails' }),
)

export type ESInstanceDetails = v.InferOutput<typeof ESInstanceDetailsSchema>

export const InstanceDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        EC2InstanceDetails: v.intersect([
          EC2InstanceDetailsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon EC2 instances that Amazon Web Services recommends that you purchase.',
            ),
          ),
        ]),
        RDSInstanceDetails: v.intersect([
          RDSInstanceDetailsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon RDS instances that Amazon Web Services recommends that you purchase.',
            ),
          ),
        ]),
        RedshiftInstanceDetails: v.intersect([
          RedshiftInstanceDetailsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Redshift instances that Amazon Web Services recommends that you purchase.',
            ),
          ),
        ]),
        ElastiCacheInstanceDetails: v.intersect([
          ElastiCacheInstanceDetailsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ElastiCache instances that Amazon Web Services recommends that you purchase.',
            ),
          ),
        ]),
        ESInstanceDetails: v.intersect([
          ESInstanceDetailsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon OpenSearch Service instances that Amazon Web Services recommends that you purchase.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Details about the instances that Amazon Web Services recommends that you purchase.',
    ),
  ),
  v.metadata({ ref: 'InstanceDetails' }),
)

export type InstanceDetails = v.InferOutput<typeof InstanceDetailsSchema>

export const ReservationPurchaseRecommendationDetailSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AccountId: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description('The account that this Reserved Instance (RI) recommendation is for.'),
          ),
        ]),
        InstanceDetails: v.intersect([
          InstanceDetailsSchema,
          v.pipe(
            v.any(),
            v.description(
              'Details about the instances that Amazon Web Services recommends that you purchase.',
            ),
          ),
        ]),
        RecommendedNumberOfInstancesToPurchase: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of instances that Amazon Web Services recommends that you purchase.',
            ),
          ),
        ]),
        RecommendedNormalizedUnitsToPurchase: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of normalized units that Amazon Web Services recommends that you purchase.',
            ),
          ),
        ]),
        MinimumNumberOfInstancesUsedPerHour: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The minimum number of instances that you used in an hour during the historical period. Amazon Web Services uses this to calculate your recommended reservation purchases.',
            ),
          ),
        ]),
        MinimumNormalizedUnitsUsedPerHour: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The minimum number of normalized units that you used in an hour during the historical period. Amazon Web Services uses this to calculate your recommended reservation purchases.',
            ),
          ),
        ]),
        MaximumNumberOfInstancesUsedPerHour: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The maximum number of instances that you used in an hour during the historical period. Amazon Web Services uses this to calculate your recommended reservation purchases.',
            ),
          ),
        ]),
        MaximumNormalizedUnitsUsedPerHour: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The maximum number of normalized units that you used in an hour during the historical period. Amazon Web Services uses this to calculate your recommended reservation purchases.',
            ),
          ),
        ]),
        AverageNumberOfInstancesUsedPerHour: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The average number of instances that you used in an hour during the historical period. Amazon Web Services uses this to calculate your recommended reservation purchases.',
            ),
          ),
        ]),
        AverageNormalizedUnitsUsedPerHour: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The average number of normalized units that you used in an hour during the historical period. Amazon Web Services uses this to calculate your recommended reservation purchases.',
            ),
          ),
        ]),
        AverageUtilization: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The average utilization of your instances. Amazon Web Services uses this to calculate your recommended reservation purchases.',
            ),
          ),
        ]),
        EstimatedBreakEvenInMonths: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'How long Amazon Web Services estimates that it takes for this instance to start saving you money, in months.',
            ),
          ),
        ]),
        CurrencyCode: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The currency code that Amazon Web Services used to calculate the costs for this instance.',
            ),
          ),
        ]),
        EstimatedMonthlySavingsAmount: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'How much Amazon Web Services estimates that this specific recommendation might save you in a month.',
            ),
          ),
        ]),
        EstimatedMonthlySavingsPercentage: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'How much Amazon Web Services estimates that this specific recommendation might save you in a month, as a percentage of your overall costs.',
            ),
          ),
        ]),
        EstimatedMonthlyOnDemandCost: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'How much Amazon Web Services estimates that you spend on On-Demand Instances in a month.',
            ),
          ),
        ]),
        EstimatedReservationCostForLookbackPeriod: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'How much Amazon Web Services estimates that you might spend for all usage during the specified historical period if you had a reservation.',
            ),
          ),
        ]),
        UpfrontCost: v.intersect([
          GenericStringSchema,
          v.pipe(v.any(), v.description('How much purchasing this instance costs you upfront.')),
        ]),
        RecurringStandardMonthlyCost: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description('How much purchasing this instance costs you on a monthly basis.'),
          ),
        ]),
      }),
    ),
    v.description('Details about your recommended reservation purchase.'),
  ),
  v.metadata({ ref: 'ReservationPurchaseRecommendationDetail' }),
)

export type ReservationPurchaseRecommendationDetail = v.InferOutput<
  typeof ReservationPurchaseRecommendationDetailSchema
>

export const ReservationPurchaseRecommendationDetailsSchema = v.pipe(
  v.array(ReservationPurchaseRecommendationDetailSchema),
  v.metadata({ ref: 'ReservationPurchaseRecommendationDetails' }),
)

export type ReservationPurchaseRecommendationDetails = v.InferOutput<
  typeof ReservationPurchaseRecommendationDetailsSchema
>

export const ReservationPurchaseRecommendationSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        TotalEstimatedMonthlySavingsAmount: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The total amount that Amazon Web Services estimates that this recommendation could save you in a month.',
            ),
          ),
        ]),
        TotalEstimatedMonthlySavingsPercentage: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The total amount that Amazon Web Services estimates that this recommendation could save you in a month, as a percentage of your costs.',
            ),
          ),
        ]),
        CurrencyCode: v.intersect([
          GenericStringSchema,
          v.pipe(v.any(), v.description('The currency code used for this recommendation.')),
        ]),
      }),
    ),
    v.description(
      'A summary about this recommendation, such as the currency code, the amount that Amazon Web Services estimates that you could save, and the total amount of reservation to purchase.',
    ),
  ),
  v.metadata({ ref: 'ReservationPurchaseRecommendationSummary' }),
)

export type ReservationPurchaseRecommendationSummary = v.InferOutput<
  typeof ReservationPurchaseRecommendationSummarySchema
>

export const ReservationPurchaseRecommendationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AccountScope: v.intersect([
          AccountScopeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The account scope that Amazon Web Services recommends that you purchase this instance for. For example, you can purchase this reservation for an entire organization in Amazon Web Services Organizations.',
            ),
          ),
        ]),
        LookbackPeriodInDays: v.intersect([
          LookbackPeriodInDaysSchema,
          v.pipe(
            v.any(),
            v.description(
              'How many days of previous usage that Amazon Web Services considers when making this recommendation.',
            ),
          ),
        ]),
        TermInYears: v.intersect([
          TermInYearsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The term of the reservation that you want recommendations for, in years.',
            ),
          ),
        ]),
        PaymentOption: v.intersect([
          PaymentOptionSchema,
          v.pipe(
            v.any(),
            v.description(
              'The payment option for the reservation (for example, <code>AllUpfront</code> or <code>NoUpfront</code>).',
            ),
          ),
        ]),
        ServiceSpecification: v.intersect([
          ServiceSpecificationSchema,
          v.pipe(
            v.any(),
            v.description(
              'Hardware specifications for the service that you want recommendations for.',
            ),
          ),
        ]),
        RecommendationDetails: v.intersect([
          ReservationPurchaseRecommendationDetailsSchema,
          v.pipe(v.any(), v.description('Details about the recommended purchases.')),
        ]),
        RecommendationSummary: v.intersect([
          ReservationPurchaseRecommendationSummarySchema,
          v.pipe(v.any(), v.description('A summary about the recommended purchase.')),
        ]),
      }),
    ),
    v.description('A specific reservation that Amazon Web Services recommends for purchase.'),
  ),
  v.metadata({ ref: 'ReservationPurchaseRecommendation' }),
)

export type ReservationPurchaseRecommendation = v.InferOutput<
  typeof ReservationPurchaseRecommendationSchema
>

export const ReservationPurchaseRecommendationsSchema = v.pipe(
  v.array(ReservationPurchaseRecommendationSchema),
  v.metadata({ ref: 'ReservationPurchaseRecommendations' }),
)

export type ReservationPurchaseRecommendations = v.InferOutput<
  typeof ReservationPurchaseRecommendationsSchema
>

export const GetReservationPurchaseRecommendationResponseSchema = v.pipe(
  v.partial(
    v.object({
      Metadata: v.intersect([
        ReservationPurchaseRecommendationMetadataSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about this specific recommendation call, such as the time stamp for when Cost Explorer generated this recommendation.',
          ),
        ),
      ]),
      Recommendations: v.intersect([
        ReservationPurchaseRecommendationsSchema,
        v.pipe(v.any(), v.description('Recommendations for reservations to purchase.')),
      ]),
      NextPageToken: v.intersect([
        NextPageTokenSchema,
        v.pipe(
          v.any(),
          v.description('The pagination token for the next set of retrievable results.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetReservationPurchaseRecommendationResponse' }),
)

export type GetReservationPurchaseRecommendationResponse = v.InferOutput<
  typeof GetReservationPurchaseRecommendationResponseSchema
>

export const GetReservationPurchaseRecommendationRequestSchema = v.pipe(
  v.object({
    AccountId: v.optional(
      v.intersect([
        GenericStringSchema,
        v.pipe(
          v.any(),
          v.description("The account ID that's associated with the recommendation. "),
        ),
      ]),
    ),
    Service: v.intersect([
      GenericStringSchema,
      v.pipe(v.any(), v.description('The specific service that you want recommendations for.')),
    ]),
    Filter: v.optional(ExpressionSchema),
    AccountScope: v.optional(
      v.intersect([
        AccountScopeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The account scope that you want your recommendations for. Amazon Web Services calculates recommendations including the management account and member accounts if the value is set to <code>PAYER</code>. If the value is <code>LINKED</code>, recommendations are calculated for individual member accounts only.',
          ),
        ),
      ]),
    ),
    LookbackPeriodInDays: v.optional(
      v.intersect([
        LookbackPeriodInDaysSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of previous days that you want Amazon Web Services to consider when it calculates your recommendations.',
          ),
        ),
      ]),
    ),
    TermInYears: v.optional(
      v.intersect([
        TermInYearsSchema,
        v.pipe(v.any(), v.description('The reservation term that you want recommendations for.')),
      ]),
    ),
    PaymentOption: v.optional(
      v.intersect([
        PaymentOptionSchema,
        v.pipe(
          v.any(),
          v.description('The reservation purchase option that you want recommendations for.'),
        ),
      ]),
    ),
    ServiceSpecification: v.optional(
      v.intersect([
        ServiceSpecificationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The hardware specifications for the service instances that you want recommendations for, such as standard or convertible Amazon EC2 instances.',
          ),
        ),
      ]),
    ),
    PageSize: v.optional(
      v.intersect([
        NonNegativeIntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of recommendations that you want returned in a single response object.',
          ),
        ),
      ]),
    ),
    NextPageToken: v.optional(
      v.intersect([
        NextPageTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination token that indicates the next set of results that you want to retrieve.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetReservationPurchaseRecommendationRequest' }),
)

export type GetReservationPurchaseRecommendationRequest = v.InferOutput<
  typeof GetReservationPurchaseRecommendationRequestSchema
>

export const ReservationGroupKeySchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'ReservationGroupKey' }),
)

export type ReservationGroupKey = v.InferOutput<typeof ReservationGroupKeySchema>

export const ReservationGroupValueSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'ReservationGroupValue' }),
)

export type ReservationGroupValue = v.InferOutput<typeof ReservationGroupValueSchema>

export const UtilizationPercentageSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'UtilizationPercentage' }),
)

export type UtilizationPercentage = v.InferOutput<typeof UtilizationPercentageSchema>

export const UtilizationPercentageInUnitsSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'UtilizationPercentageInUnits' }),
)

export type UtilizationPercentageInUnits = v.InferOutput<typeof UtilizationPercentageInUnitsSchema>

export const PurchasedHoursSchema = v.pipe(v.string(), v.metadata({ ref: 'PurchasedHours' }))

export type PurchasedHours = v.InferOutput<typeof PurchasedHoursSchema>

export const PurchasedUnitsSchema = v.pipe(v.string(), v.metadata({ ref: 'PurchasedUnits' }))

export type PurchasedUnits = v.InferOutput<typeof PurchasedUnitsSchema>

export const TotalActualHoursSchema = v.pipe(v.string(), v.metadata({ ref: 'TotalActualHours' }))

export type TotalActualHours = v.InferOutput<typeof TotalActualHoursSchema>

export const TotalActualUnitsSchema = v.pipe(v.string(), v.metadata({ ref: 'TotalActualUnits' }))

export type TotalActualUnits = v.InferOutput<typeof TotalActualUnitsSchema>

export const UnusedHoursSchema = v.pipe(v.string(), v.metadata({ ref: 'UnusedHours' }))

export type UnusedHours = v.InferOutput<typeof UnusedHoursSchema>

export const UnusedUnitsSchema = v.pipe(v.string(), v.metadata({ ref: 'UnusedUnits' }))

export type UnusedUnits = v.InferOutput<typeof UnusedUnitsSchema>

export const OnDemandCostOfRIHoursUsedSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'OnDemandCostOfRIHoursUsed' }),
)

export type OnDemandCostOfRIHoursUsed = v.InferOutput<typeof OnDemandCostOfRIHoursUsedSchema>

export const NetRISavingsSchema = v.pipe(v.string(), v.metadata({ ref: 'NetRISavings' }))

export type NetRISavings = v.InferOutput<typeof NetRISavingsSchema>

export const TotalPotentialRISavingsSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'TotalPotentialRISavings' }),
)

export type TotalPotentialRISavings = v.InferOutput<typeof TotalPotentialRISavingsSchema>

export const AmortizedUpfrontFeeSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'AmortizedUpfrontFee' }),
)

export type AmortizedUpfrontFee = v.InferOutput<typeof AmortizedUpfrontFeeSchema>

export const AmortizedRecurringFeeSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'AmortizedRecurringFee' }),
)

export type AmortizedRecurringFee = v.InferOutput<typeof AmortizedRecurringFeeSchema>

export const TotalAmortizedFeeSchema = v.pipe(v.string(), v.metadata({ ref: 'TotalAmortizedFee' }))

export type TotalAmortizedFee = v.InferOutput<typeof TotalAmortizedFeeSchema>

export const RICostForUnusedHoursSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'RICostForUnusedHours' }),
)

export type RICostForUnusedHours = v.InferOutput<typeof RICostForUnusedHoursSchema>

export const RealizedSavingsSchema = v.pipe(v.string(), v.metadata({ ref: 'RealizedSavings' }))

export type RealizedSavings = v.InferOutput<typeof RealizedSavingsSchema>

export const UnrealizedSavingsSchema = v.pipe(v.string(), v.metadata({ ref: 'UnrealizedSavings' }))

export type UnrealizedSavings = v.InferOutput<typeof UnrealizedSavingsSchema>

export const ReservationAggregatesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        UtilizationPercentage: v.intersect([
          UtilizationPercentageSchema,
          v.pipe(v.any(), v.description('The percentage of reservation time that you used.')),
        ]),
        UtilizationPercentageInUnits: v.intersect([
          UtilizationPercentageInUnitsSchema,
          v.pipe(
            v.any(),
            v.description(
              "The percentage of Amazon EC2 reservation time that you used. It's converted to normalized units. Normalized units are available only for Amazon EC2 usage after November 11, 2017.",
            ),
          ),
        ]),
        PurchasedHours: v.intersect([
          PurchasedHoursSchema,
          v.pipe(v.any(), v.description('How many reservation hours that you purchased.')),
        ]),
        PurchasedUnits: v.intersect([
          PurchasedUnitsSchema,
          v.pipe(
            v.any(),
            v.description(
              "The number of Amazon EC2 reservation hours that you purchased. It's converted to normalized units. Normalized units are available only for Amazon EC2 usage after November 11, 2017.",
            ),
          ),
        ]),
        TotalActualHours: v.intersect([
          TotalActualHoursSchema,
          v.pipe(v.any(), v.description('The total number of reservation hours that you used.')),
        ]),
        TotalActualUnits: v.intersect([
          TotalActualUnitsSchema,
          v.pipe(
            v.any(),
            v.description(
              "The total number of Amazon EC2 reservation hours that you used. It's converted to normalized units. Normalized units are available only for Amazon EC2 usage after November 11, 2017.",
            ),
          ),
        ]),
        UnusedHours: v.intersect([
          UnusedHoursSchema,
          v.pipe(v.any(), v.description("The number of reservation hours that you didn't use.")),
        ]),
        UnusedUnits: v.intersect([
          UnusedUnitsSchema,
          v.pipe(
            v.any(),
            v.description(
              "The number of Amazon EC2 reservation hours that you didn't use. It's converted to normalized units. Normalized units are available only for Amazon EC2 usage after November 11, 2017.",
            ),
          ),
        ]),
        OnDemandCostOfRIHoursUsed: v.intersect([
          OnDemandCostOfRIHoursUsedSchema,
          v.pipe(
            v.any(),
            v.description('How much your reservation costs if charged On-Demand rates.'),
          ),
        ]),
        NetRISavings: v.intersect([
          NetRISavingsSchema,
          v.pipe(
            v.any(),
            v.description(
              'How much you saved due to purchasing and utilizing reservation. Amazon Web Services calculates this by subtracting <code>TotalAmortizedFee</code> from <code>OnDemandCostOfRIHoursUsed</code>.',
            ),
          ),
        ]),
        TotalPotentialRISavings: v.intersect([
          TotalPotentialRISavingsSchema,
          v.pipe(
            v.any(),
            v.description('How much you might save if you use your entire reservation.'),
          ),
        ]),
        AmortizedUpfrontFee: v.intersect([
          AmortizedUpfrontFeeSchema,
          v.pipe(
            v.any(),
            v.description(
              "The upfront cost of your reservation. It's amortized over the reservation period.",
            ),
          ),
        ]),
        AmortizedRecurringFee: v.intersect([
          AmortizedRecurringFeeSchema,
          v.pipe(
            v.any(),
            v.description(
              "The monthly cost of your reservation. It's amortized over the reservation period.",
            ),
          ),
        ]),
        TotalAmortizedFee: v.intersect([
          TotalAmortizedFeeSchema,
          v.pipe(
            v.any(),
            v.description(
              "The total cost of your reservation. It's amortized over the reservation period.",
            ),
          ),
        ]),
        RICostForUnusedHours: v.intersect([
          RICostForUnusedHoursSchema,
          v.pipe(v.any(), v.description('The cost of unused hours for your reservation.')),
        ]),
        RealizedSavings: v.intersect([
          RealizedSavingsSchema,
          v.pipe(
            v.any(),
            v.description('The realized savings because of purchasing and using a reservation.'),
          ),
        ]),
        UnrealizedSavings: v.intersect([
          UnrealizedSavingsSchema,
          v.pipe(
            v.any(),
            v.description('The unrealized savings because of purchasing and using a reservation.'),
          ),
        ]),
      }),
    ),
    v.description('The aggregated numbers for your reservation usage.'),
  ),
  v.metadata({ ref: 'ReservationAggregates' }),
)

export type ReservationAggregates = v.InferOutput<typeof ReservationAggregatesSchema>

export const ReservationUtilizationGroupSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Key: v.intersect([
          ReservationGroupKeySchema,
          v.pipe(v.any(), v.description('The key for a specific reservation attribute.')),
        ]),
        Value: v.intersect([
          ReservationGroupValueSchema,
          v.pipe(v.any(), v.description('The value of a specific reservation attribute.')),
        ]),
        Attributes: v.intersect([
          AttributesSchema,
          v.pipe(v.any(), v.description('The attributes for this group of reservations.')),
        ]),
        Utilization: v.intersect([
          ReservationAggregatesSchema,
          v.pipe(v.any(), v.description('How much you used this group of reservations.')),
        ]),
      }),
    ),
    v.description('A group of reservations that share a set of attributes.'),
  ),
  v.metadata({ ref: 'ReservationUtilizationGroup' }),
)

export type ReservationUtilizationGroup = v.InferOutput<typeof ReservationUtilizationGroupSchema>

export const ReservationUtilizationGroupsSchema = v.pipe(
  v.array(ReservationUtilizationGroupSchema),
  v.metadata({ ref: 'ReservationUtilizationGroups' }),
)

export type ReservationUtilizationGroups = v.InferOutput<typeof ReservationUtilizationGroupsSchema>

export const UtilizationByTimeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        TimePeriod: v.intersect([
          DateIntervalSchema,
          v.pipe(v.any(), v.description('The period of time that this utilization was used for.')),
        ]),
        Groups: v.intersect([
          ReservationUtilizationGroupsSchema,
          v.pipe(v.any(), v.description('The groups that this utilization result uses.')),
        ]),
        Total: v.intersect([
          ReservationAggregatesSchema,
          v.pipe(v.any(), v.description('The total number of reservation hours that were used.')),
        ]),
      }),
    ),
    v.description('The amount of utilization, in hours.'),
  ),
  v.metadata({ ref: 'UtilizationByTime' }),
)

export type UtilizationByTime = v.InferOutput<typeof UtilizationByTimeSchema>

export const UtilizationsByTimeSchema = v.pipe(
  v.array(UtilizationByTimeSchema),
  v.metadata({ ref: 'UtilizationsByTime' }),
)

export type UtilizationsByTime = v.InferOutput<typeof UtilizationsByTimeSchema>

export const GetReservationUtilizationResponseSchema = v.pipe(
  v.object({
    UtilizationsByTime: v.intersect([
      UtilizationsByTimeSchema,
      v.pipe(
        v.any(),
        v.description('The amount of time that you used your Reserved Instances (RIs).'),
      ),
    ]),
    Total: v.optional(
      v.intersect([
        ReservationAggregatesSchema,
        v.pipe(
          v.any(),
          v.description('The total amount of time that you used your Reserved Instances (RIs).'),
        ),
      ]),
    ),
    NextPageToken: v.optional(
      v.intersect([
        NextPageTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token for the next set of retrievable results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetReservationUtilizationResponse' }),
)

export type GetReservationUtilizationResponse = v.InferOutput<
  typeof GetReservationUtilizationResponseSchema
>

export const GetReservationUtilizationRequestSchema = v.pipe(
  v.object({
    TimePeriod: v.intersect([
      DateIntervalSchema,
      v.pipe(
        v.any(),
        v.description(
          'Sets the start and end dates for retrieving Reserved Instance (RI) utilization. The start date is inclusive, but the end date is exclusive. For example, if <code>start</code> is <code>2017-01-01</code> and <code>end</code> is <code>2017-05-01</code>, then the cost and usage data is retrieved from <code>2017-01-01</code> up to and including <code>2017-04-30</code> but not including <code>2017-05-01</code>. ',
        ),
      ),
    ]),
    GroupBy: v.optional(
      v.intersect([
        GroupDefinitionsSchema,
        v.pipe(
          v.any(),
          v.description('Groups only by <code>SUBSCRIPTION_ID</code>. Metadata is included.'),
        ),
      ]),
    ),
    Granularity: v.optional(
      v.intersect([
        GranularitySchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>If <code>GroupBy</code> is set, <code>Granularity</code> can't be set. If <code>Granularity</code> isn't set, the response object doesn't include <code>Granularity</code>, either <code>MONTHLY</code> or <code>DAILY</code>. If both <code>GroupBy</code> and <code>Granularity</code> aren't set, <code>GetReservationUtilization</code> defaults to <code>DAILY</code>.</p> <p>The <code>GetReservationUtilization</code> operation supports only <code>DAILY</code> and <code>MONTHLY</code> granularities.</p>",
          ),
        ),
      ]),
    ),
    Filter: v.optional(
      v.intersect([
        ExpressionSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Filters utilization data by dimensions. You can filter by the following dimensions:</p> <ul> <li> <p>AZ</p> </li> <li> <p>CACHE_ENGINE</p> </li> <li> <p>DEPLOYMENT_OPTION</p> </li> <li> <p>INSTANCE_TYPE</p> </li> <li> <p>LINKED_ACCOUNT</p> </li> <li> <p>OPERATING_SYSTEM</p> </li> <li> <p>PLATFORM</p> </li> <li> <p>REGION</p> </li> <li> <p>SERVICE</p> </li> <li> <p>SCOPE</p> </li> <li> <p>TENANCY</p> </li> </ul> <p> <code>GetReservationUtilization</code> uses the same <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_Expression.html">Expression</a> object as the other operations, but only <code>AND</code> is supported among each dimension, and nesting is supported up to only one level deep. If there are multiple values for a dimension, they are OR\'d together.</p>',
          ),
        ),
      ]),
    ),
    SortBy: v.optional(
      v.intersect([
        SortDefinitionSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The value that you want to sort the data by.</p> <p>The following values are supported for <code>Key</code>:</p> <ul> <li> <p> <code>UtilizationPercentage</code> </p> </li> <li> <p> <code>UtilizationPercentageInUnits</code> </p> </li> <li> <p> <code>PurchasedHours</code> </p> </li> <li> <p> <code>PurchasedUnits</code> </p> </li> <li> <p> <code>TotalActualHours</code> </p> </li> <li> <p> <code>TotalActualUnits</code> </p> </li> <li> <p> <code>UnusedHours</code> </p> </li> <li> <p> <code>UnusedUnits</code> </p> </li> <li> <p> <code>OnDemandCostOfRIHoursUsed</code> </p> </li> <li> <p> <code>NetRISavings</code> </p> </li> <li> <p> <code>TotalPotentialRISavings</code> </p> </li> <li> <p> <code>AmortizedUpfrontFee</code> </p> </li> <li> <p> <code>AmortizedRecurringFee</code> </p> </li> <li> <p> <code>TotalAmortizedFee</code> </p> </li> <li> <p> <code>RICostForUnusedHours</code> </p> </li> <li> <p> <code>RealizedSavings</code> </p> </li> <li> <p> <code>UnrealizedSavings</code> </p> </li> </ul> <p>The supported values for <code>SortOrder</code> are <code>ASCENDING</code> and <code>DESCENDING</code>.</p>',
          ),
        ),
      ]),
    ),
    NextPageToken: v.optional(
      v.intersect([
        NextPageTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token to retrieve the next set of results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size.',
          ),
        ),
      ]),
    ),
    MaxResults: v.optional(
      v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of objects that you returned for this request. If more objects are available, in the response, Amazon Web Services provides a NextPageToken value that you can use in a subsequent call to get the next batch of objects.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetReservationUtilizationRequest' }),
)

export type GetReservationUtilizationRequest = v.InferOutput<
  typeof GetReservationUtilizationRequestSchema
>

export const RightsizingRecommendationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        RecommendationId: v.intersect([
          GenericStringSchema,
          v.pipe(v.any(), v.description('The ID for this specific recommendation.')),
        ]),
        GenerationTimestamp: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description('The timestamp for when Amazon Web Services made this recommendation.'),
          ),
        ]),
        LookbackPeriodInDays: v.intersect([
          LookbackPeriodInDaysSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of days of previous usage that Amazon Web Services considers when making this recommendation.',
            ),
          ),
        ]),
        AdditionalMetadata: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description('Additional metadata that might be applicable to the recommendation.'),
          ),
        ]),
      }),
    ),
    v.description('Metadata for this recommendation set.'),
  ),
  v.metadata({ ref: 'RightsizingRecommendationMetadata' }),
)

export type RightsizingRecommendationMetadata = v.InferOutput<
  typeof RightsizingRecommendationMetadataSchema
>

export const RightsizingRecommendationSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        TotalRecommendationCount: v.intersect([
          GenericStringSchema,
          v.pipe(v.any(), v.description('The total number of instance recommendations.')),
        ]),
        EstimatedTotalMonthlySavingsAmount: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The estimated total savings resulting from modifications, on a monthly basis.',
            ),
          ),
        ]),
        SavingsCurrencyCode: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The currency code that Amazon Web Services used to calculate the savings.',
            ),
          ),
        ]),
        SavingsPercentage: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              " The savings percentage based on the recommended modifications. It's relative to the total On-Demand costs that are associated with these instances.",
            ),
          ),
        ]),
      }),
    ),
    v.description('The summary of rightsizing recommendations '),
  ),
  v.metadata({ ref: 'RightsizingRecommendationSummary' }),
)

export type RightsizingRecommendationSummary = v.InferOutput<
  typeof RightsizingRecommendationSummarySchema
>

export const TagValuesListSchema = v.pipe(
  v.array(TagValuesSchema),
  v.metadata({ ref: 'TagValuesList' }),
)

export type TagValuesList = v.InferOutput<typeof TagValuesListSchema>

export const EC2ResourceDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        HourlyOnDemandRate: v.intersect([
          GenericStringSchema,
          v.pipe(v.any(), v.description('The hourly public On-Demand rate for the instance type.')),
        ]),
        InstanceType: v.intersect([
          GenericStringSchema,
          v.pipe(v.any(), v.description('The type of Amazon Web Services instance.')),
        ]),
        Platform: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The platform of the Amazon Web Services instance. The platform is the specific combination of operating system, license model, and software on an instance.',
            ),
          ),
        ]),
        Region: v.intersect([
          GenericStringSchema,
          v.pipe(v.any(), v.description('The Amazon Web Services Region of the instance.')),
        ]),
        Sku: v.intersect([
          GenericStringSchema,
          v.pipe(v.any(), v.description('The SKU of the product.')),
        ]),
        Memory: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description('The memory capacity of the Amazon Web Services instance.'),
          ),
        ]),
        NetworkPerformance: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description('The network performance capacity of the Amazon Web Services instance.'),
          ),
        ]),
        Storage: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              "The disk storage of the Amazon Web Services instance. This doesn't include EBS storage.",
            ),
          ),
        ]),
        Vcpu: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description('The number of VCPU cores in the Amazon Web Services instance type.'),
          ),
        ]),
      }),
    ),
    v.description('Details on the Amazon EC2 Resource.'),
  ),
  v.metadata({ ref: 'EC2ResourceDetails' }),
)

export type EC2ResourceDetails = v.InferOutput<typeof EC2ResourceDetailsSchema>

export const ResourceDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        EC2ResourceDetails: v.intersect([
          EC2ResourceDetailsSchema,
          v.pipe(v.any(), v.description('Details for the Amazon EC2 resource.')),
        ]),
      }),
    ),
    v.description('Details for the resource.'),
  ),
  v.metadata({ ref: 'ResourceDetails' }),
)

export type ResourceDetails = v.InferOutput<typeof ResourceDetailsSchema>

export const EBSResourceUtilizationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        EbsReadOpsPerSecond: v.intersect([
          GenericStringSchema,
          v.pipe(v.any(), v.description('The maximum number of read operations per second. ')),
        ]),
        EbsWriteOpsPerSecond: v.intersect([
          GenericStringSchema,
          v.pipe(v.any(), v.description('The maximum number of write operations per second. ')),
        ]),
        EbsReadBytesPerSecond: v.intersect([
          GenericStringSchema,
          v.pipe(v.any(), v.description('The maximum size of read operations per second ')),
        ]),
        EbsWriteBytesPerSecond: v.intersect([
          GenericStringSchema,
          v.pipe(v.any(), v.description('The maximum size of write operations per second. ')),
        ]),
      }),
    ),
    v.description(
      'The EBS field that contains a list of EBS metrics that are associated with the current instance. ',
    ),
  ),
  v.metadata({ ref: 'EBSResourceUtilization' }),
)

export type EBSResourceUtilization = v.InferOutput<typeof EBSResourceUtilizationSchema>

export const DiskResourceUtilizationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        DiskReadOpsPerSecond: v.intersect([
          GenericStringSchema,
          v.pipe(v.any(), v.description('The maximum number of read operations per second. ')),
        ]),
        DiskWriteOpsPerSecond: v.intersect([
          GenericStringSchema,
          v.pipe(v.any(), v.description('The maximum number of write operations per second. ')),
        ]),
        DiskReadBytesPerSecond: v.intersect([
          GenericStringSchema,
          v.pipe(v.any(), v.description('The maximum read throughput operations per second. ')),
        ]),
        DiskWriteBytesPerSecond: v.intersect([
          GenericStringSchema,
          v.pipe(v.any(), v.description('The maximum write throughput operations per second. ')),
        ]),
      }),
    ),
    v.description(
      'The field that contains a list of disk (local storage) metrics that are associated with the current instance. ',
    ),
  ),
  v.metadata({ ref: 'DiskResourceUtilization' }),
)

export type DiskResourceUtilization = v.InferOutput<typeof DiskResourceUtilizationSchema>

export const NetworkResourceUtilizationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        NetworkInBytesPerSecond: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The network inbound throughput utilization measured in Bytes per second (Bps). ',
            ),
          ),
        ]),
        NetworkOutBytesPerSecond: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The network outbound throughput utilization measured in Bytes per second (Bps). ',
            ),
          ),
        ]),
        NetworkPacketsInPerSecond: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description('The network inbound packets that are measured in packets per second. '),
          ),
        ]),
        NetworkPacketsOutPerSecond: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description('The network outbound packets that are measured in packets per second. '),
          ),
        ]),
      }),
    ),
    v.description(
      'The network field that contains a list of network metrics that are associated with the current instance. ',
    ),
  ),
  v.metadata({ ref: 'NetworkResourceUtilization' }),
)

export type NetworkResourceUtilization = v.InferOutput<typeof NetworkResourceUtilizationSchema>

export const EC2ResourceUtilizationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        MaxCpuUtilizationPercentage: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description('The maximum observed or expected CPU utilization of the instance.'),
          ),
        ]),
        MaxMemoryUtilizationPercentage: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description('The maximum observed or expected memory utilization of the instance.'),
          ),
        ]),
        MaxStorageUtilizationPercentage: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              "The maximum observed or expected storage utilization of the instance. This doesn't include EBS storage.",
            ),
          ),
        ]),
        EBSResourceUtilization: v.intersect([
          EBSResourceUtilizationSchema,
          v.pipe(
            v.any(),
            v.description(
              'The EBS field that contains a list of EBS metrics that are associated with the current instance. ',
            ),
          ),
        ]),
        DiskResourceUtilization: v.intersect([
          DiskResourceUtilizationSchema,
          v.pipe(
            v.any(),
            v.description(
              'The field that contains a list of disk (local storage) metrics that are associated with the current instance. ',
            ),
          ),
        ]),
        NetworkResourceUtilization: v.intersect([
          NetworkResourceUtilizationSchema,
          v.pipe(
            v.any(),
            v.description(
              'The network field that contains a list of network metrics that are associated with the current instance. ',
            ),
          ),
        ]),
      }),
    ),
    v.description('Utilization metrics for the instance. '),
  ),
  v.metadata({ ref: 'EC2ResourceUtilization' }),
)

export type EC2ResourceUtilization = v.InferOutput<typeof EC2ResourceUtilizationSchema>

export const ResourceUtilizationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        EC2ResourceUtilization: v.intersect([
          EC2ResourceUtilizationSchema,
          v.pipe(v.any(), v.description('The utilization of current Amazon EC2 instance. ')),
        ]),
      }),
    ),
    v.description('Resource utilization of current resource. '),
  ),
  v.metadata({ ref: 'ResourceUtilization' }),
)

export type ResourceUtilization = v.InferOutput<typeof ResourceUtilizationSchema>

export const CurrentInstanceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ResourceId: v.intersect([
          GenericStringSchema,
          v.pipe(v.any(), v.description('Resource ID of the current instance.')),
        ]),
        InstanceName: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              "The name that you given an instance. This field shows as blank if you haven't given the instance a name.",
            ),
          ),
        ]),
        Tags: v.intersect([
          TagValuesListSchema,
          v.pipe(
            v.any(),
            v.description('Cost allocation resource tags that are applied to the instance.'),
          ),
        ]),
        ResourceDetails: v.intersect([
          ResourceDetailsSchema,
          v.pipe(v.any(), v.description('Details about the resource and utilization.')),
        ]),
        ResourceUtilization: v.intersect([
          ResourceUtilizationSchema,
          v.pipe(
            v.any(),
            v.description(
              'Utilization information of the current instance during the lookback period.',
            ),
          ),
        ]),
        ReservationCoveredHoursInLookbackPeriod: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              "The number of hours during the lookback period that's covered by reservations.",
            ),
          ),
        ]),
        SavingsPlansCoveredHoursInLookbackPeriod: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              "The number of hours during the lookback period that's covered by Savings Plans.",
            ),
          ),
        ]),
        OnDemandHoursInLookbackPeriod: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              "The number of hours during the lookback period that's billed at On-Demand rates.",
            ),
          ),
        ]),
        TotalRunningHoursInLookbackPeriod: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The total number of hours that the instance ran during the lookback period.',
            ),
          ),
        ]),
        MonthlyCost: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The current On-Demand cost of operating this instance on a monthly basis.',
            ),
          ),
        ]),
        CurrencyCode: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The currency code that Amazon Web Services used to calculate the costs for this instance.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Context about the current instance.'),
  ),
  v.metadata({ ref: 'CurrentInstance' }),
)

export type CurrentInstance = v.InferOutput<typeof CurrentInstanceSchema>

export const RightsizingTypeSchema = v.pipe(
  v.picklist(['TERMINATE', 'MODIFY']),
  v.metadata({ ref: 'RightsizingType' }),
)

export type RightsizingType = v.InferOutput<typeof RightsizingTypeSchema>

export const PlatformDifferenceSchema = v.pipe(
  v.picklist([
    'HYPERVISOR',
    'NETWORK_INTERFACE',
    'STORAGE_INTERFACE',
    'INSTANCE_STORE_AVAILABILITY',
    'VIRTUALIZATION_TYPE',
  ]),
  v.metadata({ ref: 'PlatformDifference' }),
)

export type PlatformDifference = v.InferOutput<typeof PlatformDifferenceSchema>

export const PlatformDifferencesSchema = v.pipe(
  v.array(PlatformDifferenceSchema),
  v.metadata({ ref: 'PlatformDifferences' }),
)

export type PlatformDifferences = v.InferOutput<typeof PlatformDifferencesSchema>

export const TargetInstanceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        EstimatedMonthlyCost: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description('The expected cost to operate this instance type on a monthly basis.'),
          ),
        ]),
        EstimatedMonthlySavings: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The estimated savings that result from modification, on a monthly basis.',
            ),
          ),
        ]),
        CurrencyCode: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The currency code that Amazon Web Services used to calculate the costs for this instance.',
            ),
          ),
        ]),
        DefaultTargetInstance: v.intersect([
          GenericBooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Determines whether this recommendation is the defaulted Amazon Web Services recommendation.',
            ),
          ),
        ]),
        ResourceDetails: v.intersect([
          ResourceDetailsSchema,
          v.pipe(v.any(), v.description('Details on the target instance type. ')),
        ]),
        ExpectedResourceUtilization: v.intersect([
          ResourceUtilizationSchema,
          v.pipe(
            v.any(),
            v.description('The expected utilization metrics for target instance type.'),
          ),
        ]),
        PlatformDifferences: v.intersect([
          PlatformDifferencesSchema,
          v.pipe(
            v.any(),
            v.description(
              'Explains the actions that you might need to take to successfully migrate your workloads from the current instance type to the recommended instance type. ',
            ),
          ),
        ]),
      }),
    ),
    v.description('Details on recommended instance.'),
  ),
  v.metadata({ ref: 'TargetInstance' }),
)

export type TargetInstance = v.InferOutput<typeof TargetInstanceSchema>

export const TargetInstancesListSchema = v.pipe(
  v.array(TargetInstanceSchema),
  v.metadata({ ref: 'TargetInstancesList' }),
)

export type TargetInstancesList = v.InferOutput<typeof TargetInstancesListSchema>

export const ModifyRecommendationDetailSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        TargetInstances: v.intersect([
          TargetInstancesListSchema,
          v.pipe(
            v.any(),
            v.description(
              'Determines whether this instance type is the Amazon Web Services default recommendation.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Details for the modification recommendation.'),
  ),
  v.metadata({ ref: 'ModifyRecommendationDetail' }),
)

export type ModifyRecommendationDetail = v.InferOutput<typeof ModifyRecommendationDetailSchema>

export const TerminateRecommendationDetailSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        EstimatedMonthlySavings: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The estimated savings that result from modification, on a monthly basis.',
            ),
          ),
        ]),
        CurrencyCode: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The currency code that Amazon Web Services used to calculate the costs for this instance.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Details on termination recommendation. '),
  ),
  v.metadata({ ref: 'TerminateRecommendationDetail' }),
)

export type TerminateRecommendationDetail = v.InferOutput<
  typeof TerminateRecommendationDetailSchema
>

export const FindingReasonCodeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'FindingReasonCode' }),
)

export type FindingReasonCode = v.InferOutput<typeof FindingReasonCodeSchema>

export const FindingReasonCodesSchema = v.pipe(
  v.array(FindingReasonCodeSchema),
  v.metadata({ ref: 'FindingReasonCodes' }),
)

export type FindingReasonCodes = v.InferOutput<typeof FindingReasonCodesSchema>

export const RightsizingRecommendationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AccountId: v.intersect([
          GenericStringSchema,
          v.pipe(v.any(), v.description('The account that this recommendation is for.')),
        ]),
        CurrentInstance: v.intersect([
          CurrentInstanceSchema,
          v.pipe(v.any(), v.description('Context regarding the current instance.')),
        ]),
        RightsizingType: v.intersect([
          RightsizingTypeSchema,
          v.pipe(
            v.any(),
            v.description('A recommendation to either terminate or modify the resource.'),
          ),
        ]),
        ModifyRecommendationDetail: v.intersect([
          ModifyRecommendationDetailSchema,
          v.pipe(v.any(), v.description('The details for the modification recommendations. ')),
        ]),
        TerminateRecommendationDetail: v.intersect([
          TerminateRecommendationDetailSchema,
          v.pipe(v.any(), v.description('The details for termination recommendations.')),
        ]),
        FindingReasonCodes: v.intersect([
          FindingReasonCodesSchema,
          v.pipe(
            v.any(),
            v.description(
              'The list of possible reasons why the recommendation is generated, such as under- or over-utilization of specific metrics (for example, CPU, Memory, Network). ',
            ),
          ),
        ]),
      }),
    ),
    v.description('Recommendations to rightsize resources.'),
  ),
  v.metadata({ ref: 'RightsizingRecommendation' }),
)

export type RightsizingRecommendation = v.InferOutput<typeof RightsizingRecommendationSchema>

export const RightsizingRecommendationListSchema = v.pipe(
  v.array(RightsizingRecommendationSchema),
  v.metadata({ ref: 'RightsizingRecommendationList' }),
)

export type RightsizingRecommendationList = v.InferOutput<
  typeof RightsizingRecommendationListSchema
>

export const RecommendationTargetSchema = v.pipe(
  v.picklist(['SAME_INSTANCE_FAMILY', 'CROSS_INSTANCE_FAMILY']),
  v.metadata({ ref: 'RecommendationTarget' }),
)

export type RecommendationTarget = v.InferOutput<typeof RecommendationTargetSchema>

export const RightsizingRecommendationConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      RecommendationTarget: v.intersect([
        RecommendationTargetSchema,
        v.pipe(
          v.any(),
          v.description(
            'The option to see recommendations within the same instance family or recommendations for instances across other families. The default value is <code>SAME_INSTANCE_FAMILY</code>. ',
          ),
        ),
      ]),
      BenefitsConsidered: v.intersect([
        GenericBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'The option to consider RI or Savings Plans discount benefits in your savings calculation. The default value is <code>TRUE</code>. ',
          ),
        ),
      ]),
    }),
    v.description(
      'You can use <code>RightsizingRecommendationConfiguration</code> to customize recommendations across two attributes. You can choose to view recommendations for instances within the same instance families or across different instance families. You can also choose to view your estimated savings that are associated with recommendations with consideration of existing Savings Plans or Reserved Instance (RI) benefits, or neither. ',
    ),
  ),
  v.metadata({ ref: 'RightsizingRecommendationConfiguration' }),
)

export type RightsizingRecommendationConfiguration = v.InferOutput<
  typeof RightsizingRecommendationConfigurationSchema
>

export const GetRightsizingRecommendationResponseSchema = v.pipe(
  v.partial(
    v.object({
      Metadata: v.intersect([
        RightsizingRecommendationMetadataSchema,
        v.pipe(v.any(), v.description('Information regarding this specific recommendation set.')),
      ]),
      Summary: v.intersect([
        RightsizingRecommendationSummarySchema,
        v.pipe(v.any(), v.description('Summary of this recommendation set.')),
      ]),
      RightsizingRecommendations: v.intersect([
        RightsizingRecommendationListSchema,
        v.pipe(v.any(), v.description('Recommendations to rightsize resources.')),
      ]),
      NextPageToken: v.intersect([
        NextPageTokenSchema,
        v.pipe(v.any(), v.description('The token to retrieve the next set of results.')),
      ]),
      Configuration: v.intersect([
        RightsizingRecommendationConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'You can use Configuration to customize recommendations across two attributes. You can choose to view recommendations for instances within the same instance families or across different instance families. You can also choose to view your estimated savings that are associated with recommendations with consideration of existing Savings Plans or RI benefits, or neither. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetRightsizingRecommendationResponse' }),
)

export type GetRightsizingRecommendationResponse = v.InferOutput<
  typeof GetRightsizingRecommendationResponseSchema
>

export const GetRightsizingRecommendationRequestSchema = v.pipe(
  v.object({
    Filter: v.optional(ExpressionSchema),
    Configuration: v.optional(
      v.intersect([
        RightsizingRecommendationConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'You can use Configuration to customize recommendations across two attributes. You can choose to view recommendations for instances within the same instance families or across different instance families. You can also choose to view your estimated savings that are associated with recommendations with consideration of existing Savings Plans or RI benefits, or neither. ',
          ),
        ),
      ]),
    ),
    Service: v.intersect([
      GenericStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The specific service that you want recommendations for. The only valid value for <code>GetRightsizingRecommendation</code> is "<code>AmazonEC2</code>".',
        ),
      ),
    ]),
    PageSize: v.optional(
      v.intersect([
        NonNegativeIntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of recommendations that you want returned in a single response object.',
          ),
        ),
      ]),
    ),
    NextPageToken: v.optional(
      v.intersect([
        NextPageTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination token that indicates the next set of results that you want to retrieve.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetRightsizingRecommendationRequest' }),
)

export type GetRightsizingRecommendationRequest = v.InferOutput<
  typeof GetRightsizingRecommendationRequestSchema
>

export const SavingsPlansCoverageDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        SpendCoveredBySavingsPlans: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              "The amount of your Amazon Web Services usage that's covered by a Savings Plans.",
            ),
          ),
        ]),
        OnDemandCost: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The cost of your Amazon Web Services usage at the public On-Demand rate.',
            ),
          ),
        ]),
        TotalCost: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The total cost of your Amazon Web Services usage, regardless of your purchase option.',
            ),
          ),
        ]),
        CoveragePercentage: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The percentage of your existing Savings Plans covered usage, divided by all of your eligible Savings Plans usage in an account (or set of accounts).',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Specific coverage percentage, On-Demand costs, and spend covered by Savings Plans, and total Savings Plans costs for an account.',
    ),
  ),
  v.metadata({ ref: 'SavingsPlansCoverageData' }),
)

export type SavingsPlansCoverageData = v.InferOutput<typeof SavingsPlansCoverageDataSchema>

export const SavingsPlansCoverageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Attributes: v.intersect([
          AttributesSchema,
          v.pipe(
            v.any(),
            v.description('The attribute that applies to a specific <code>Dimension</code>.'),
          ),
        ]),
        Coverage: v.intersect([
          SavingsPlansCoverageDataSchema,
          v.pipe(
            v.any(),
            v.description(
              'The amount of Savings Plans eligible usage that the Savings Plans covered.',
            ),
          ),
        ]),
        TimePeriod: DateIntervalSchema,
      }),
    ),
    v.description(
      "The amount of Savings Plans eligible usage that's covered by Savings Plans. All calculations consider the On-Demand equivalent of your Savings Plans usage.",
    ),
  ),
  v.metadata({ ref: 'SavingsPlansCoverage' }),
)

export type SavingsPlansCoverage = v.InferOutput<typeof SavingsPlansCoverageSchema>

export const SavingsPlansCoveragesSchema = v.pipe(
  v.array(SavingsPlansCoverageSchema),
  v.metadata({ ref: 'SavingsPlansCoverages' }),
)

export type SavingsPlansCoverages = v.InferOutput<typeof SavingsPlansCoveragesSchema>

export const GetSavingsPlansCoverageResponseSchema = v.pipe(
  v.object({
    SavingsPlansCoverages: v.intersect([
      SavingsPlansCoveragesSchema,
      v.pipe(v.any(), v.description('The amount of spend that your Savings Plans covered.')),
    ]),
    NextToken: v.optional(
      v.intersect([
        NextPageTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token to retrieve the next set of results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetSavingsPlansCoverageResponse' }),
)

export type GetSavingsPlansCoverageResponse = v.InferOutput<
  typeof GetSavingsPlansCoverageResponseSchema
>

export const GetSavingsPlansCoverageRequestSchema = v.pipe(
  v.object({
    TimePeriod: v.intersect([
      DateIntervalSchema,
      v.pipe(
        v.any(),
        v.description(
          "The time period that you want the usage and costs for. The <code>Start</code> date must be within 13 months. The <code>End</code> date must be after the <code>Start</code> date, and before the current date. Future dates can't be used as an <code>End</code> date.",
        ),
      ),
    ]),
    GroupBy: v.optional(
      v.intersect([
        GroupDefinitionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'You can group the data using the attributes <code>INSTANCE_FAMILY</code>, <code>REGION</code>, or <code>SERVICE</code>.',
          ),
        ),
      ]),
    ),
    Granularity: v.optional(
      v.intersect([
        GranularitySchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The granularity of the Amazon Web Services cost data for your Savings Plans. <code>Granularity</code> can't be set if <code>GroupBy</code> is set.</p> <p>The <code>GetSavingsPlansCoverage</code> operation supports only <code>DAILY</code> and <code>MONTHLY</code> granularities.</p>",
          ),
        ),
      ]),
    ),
    Filter: v.optional(
      v.intersect([
        ExpressionSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Filters Savings Plans coverage data by dimensions. You can filter data for Savings Plans usage with the following dimensions:</p> <ul> <li> <p> <code>LINKED_ACCOUNT</code> </p> </li> <li> <p> <code>REGION</code> </p> </li> <li> <p> <code>SERVICE</code> </p> </li> <li> <p> <code>INSTANCE_FAMILY</code> </p> </li> </ul> <p> <code>GetSavingsPlansCoverage</code> uses the same <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_Expression.html">Expression</a> object as the other operations, but only <code>AND</code> is supported among each dimension. If there are multiple values for a dimension, they are OR\'d together.</p> <p>Cost category is also supported.</p>',
          ),
        ),
      ]),
    ),
    Metrics: v.optional(
      v.intersect([
        MetricNamesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The measurement that you want your Savings Plans coverage reported in. The only valid value is <code>SpendCoveredBySavingsPlans</code>.',
          ),
        ),
      ]),
    ),
    NextToken: v.optional(
      v.intersect([
        NextPageTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token to retrieve the next set of results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size.',
          ),
        ),
      ]),
    ),
    MaxResults: v.optional(
      v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of items to be returned in a response. The default is <code>20</code>, with a minimum value of <code>1</code>.',
          ),
        ),
      ]),
    ),
    SortBy: v.optional(
      v.intersect([
        SortDefinitionSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The value that you want to sort the data by.</p> <p>The following values are supported for <code>Key</code>:</p> <ul> <li> <p> <code>SpendCoveredBySavingsPlan</code> </p> </li> <li> <p> <code>OnDemandCost</code> </p> </li> <li> <p> <code>CoveragePercentage</code> </p> </li> <li> <p> <code>TotalCost</code> </p> </li> <li> <p> <code>InstanceFamily</code> </p> </li> <li> <p> <code>Region</code> </p> </li> <li> <p> <code>Service</code> </p> </li> </ul> <p>The supported values for <code>SortOrder</code> are <code>ASCENDING</code> and <code>DESCENDING</code>.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetSavingsPlansCoverageRequest' }),
)

export type GetSavingsPlansCoverageRequest = v.InferOutput<
  typeof GetSavingsPlansCoverageRequestSchema
>

export const SavingsPlansPurchaseRecommendationMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        RecommendationId: v.intersect([
          GenericStringSchema,
          v.pipe(v.any(), v.description('The unique identifier for the recommendation set.')),
        ]),
        GenerationTimestamp: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description('The timestamp that shows when the recommendations were generated.'),
          ),
        ]),
        AdditionalMetadata: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description('Additional metadata that might be applicable to the recommendation.'),
          ),
        ]),
      }),
    ),
    v.description('Metadata about your Savings Plans Purchase Recommendations.'),
  ),
  v.metadata({ ref: 'SavingsPlansPurchaseRecommendationMetadata' }),
)

export type SavingsPlansPurchaseRecommendationMetadata = v.InferOutput<
  typeof SavingsPlansPurchaseRecommendationMetadataSchema
>

export const SupportedSavingsPlansTypeSchema = v.pipe(
  v.picklist(['COMPUTE_SP', 'EC2_INSTANCE_SP', 'SAGEMAKER_SP']),
  v.metadata({ ref: 'SupportedSavingsPlansType' }),
)

export type SupportedSavingsPlansType = v.InferOutput<typeof SupportedSavingsPlansTypeSchema>

export const SavingsPlansDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Region: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'A collection of Amazon Web Services resources in a geographic area. Each Amazon Web Services Region is isolated and independent of the other Regions.',
            ),
          ),
        ]),
        InstanceFamily: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description('A group of instance types that Savings Plans applies to.'),
          ),
        ]),
        OfferingId: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              "The unique ID that's used to distinguish Savings Plans from one another.",
            ),
          ),
        ]),
      }),
    ),
    v.description('The attribute details on a specific Savings Plan.'),
  ),
  v.metadata({ ref: 'SavingsPlansDetails' }),
)

export type SavingsPlansDetails = v.InferOutput<typeof SavingsPlansDetailsSchema>

export const SavingsPlansPurchaseRecommendationDetailSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        SavingsPlansDetails: v.intersect([
          SavingsPlansDetailsSchema,
          v.pipe(v.any(), v.description('Details for your recommended Savings Plans.')),
        ]),
        AccountId: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description('The <code>AccountID</code> the recommendation is generated for.'),
          ),
        ]),
        UpfrontCost: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The upfront cost of the recommended Savings Plans, based on the selected payment option.',
            ),
          ),
        ]),
        EstimatedROI: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              "The estimated return on investment that's based on the recommended Savings Plans that you purchased. This is calculated as <code>estimatedSavingsAmount</code>/ <code>estimatedSPCost</code>*100.",
            ),
          ),
        ]),
        CurrencyCode: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The currency code that Amazon Web Services used to generate the recommendations and present potential savings.',
            ),
          ),
        ]),
        EstimatedSPCost: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The cost of the recommended Savings Plans over the length of the lookback period.',
            ),
          ),
        ]),
        EstimatedOnDemandCost: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The remaining On-Demand cost estimated to not be covered by the recommended Savings Plans, over the length of the lookback period.',
            ),
          ),
        ]),
        EstimatedOnDemandCostWithCurrentCommitment: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The estimated On-Demand costs you expect with no additional commitment, based on your usage of the selected time period and the Savings Plans you own. ',
            ),
          ),
        ]),
        EstimatedSavingsAmount: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              "The estimated savings amount that's based on the recommended Savings Plans over the length of the lookback period.",
            ),
          ),
        ]),
        EstimatedSavingsPercentage: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The estimated savings percentage relative to the total cost of applicable On-Demand usage over the lookback period.',
            ),
          ),
        ]),
        HourlyCommitmentToPurchase: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              "The recommended hourly commitment level for the Savings Plans type and the configuration that's based on the usage during the lookback period.",
            ),
          ),
        ]),
        EstimatedAverageUtilization: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description('The estimated utilization of the recommended Savings Plans.'),
          ),
        ]),
        EstimatedMonthlySavingsAmount: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The estimated monthly savings amount based on the recommended Savings Plans.',
            ),
          ),
        ]),
        CurrentMinimumHourlyOnDemandSpend: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The lowest value of hourly On-Demand spend over the lookback period of the applicable usage type.',
            ),
          ),
        ]),
        CurrentMaximumHourlyOnDemandSpend: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The highest value of hourly On-Demand spend over the lookback period of the applicable usage type.',
            ),
          ),
        ]),
        CurrentAverageHourlyOnDemandSpend: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The average value of hourly On-Demand spend over the lookback period of the applicable usage type.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Details for your recommended Savings Plans.'),
  ),
  v.metadata({ ref: 'SavingsPlansPurchaseRecommendationDetail' }),
)

export type SavingsPlansPurchaseRecommendationDetail = v.InferOutput<
  typeof SavingsPlansPurchaseRecommendationDetailSchema
>

export const SavingsPlansPurchaseRecommendationDetailListSchema = v.pipe(
  v.array(SavingsPlansPurchaseRecommendationDetailSchema),
  v.metadata({ ref: 'SavingsPlansPurchaseRecommendationDetailList' }),
)

export type SavingsPlansPurchaseRecommendationDetailList = v.InferOutput<
  typeof SavingsPlansPurchaseRecommendationDetailListSchema
>

export const SavingsPlansPurchaseRecommendationSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        EstimatedROI: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              "The estimated return on investment that's based on the recommended Savings Plans and estimated savings.",
            ),
          ),
        ]),
        CurrencyCode: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The currency code that Amazon Web Services used to generate the recommendations and present potential savings.',
            ),
          ),
        ]),
        EstimatedTotalCost: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The estimated total cost of the usage after purchasing the recommended Savings Plans. This is a sum of the cost of Savings Plans during this term, and the remaining On-Demand usage.',
            ),
          ),
        ]),
        CurrentOnDemandSpend: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The current total on demand spend of the applicable usage types over the lookback period.',
            ),
          ),
        ]),
        EstimatedSavingsAmount: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The estimated total savings over the lookback period, based on the purchase of the recommended Savings Plans.',
            ),
          ),
        ]),
        TotalRecommendationCount: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The aggregate number of Savings Plans recommendations that exist for your account.',
            ),
          ),
        ]),
        DailyCommitmentToPurchase: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description('The recommended Savings Plans cost on a daily (24 hourly) basis.'),
          ),
        ]),
        HourlyCommitmentToPurchase: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              "The recommended hourly commitment that's based on the recommendation parameters.",
            ),
          ),
        ]),
        EstimatedSavingsPercentage: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The estimated savings relative to the total cost of On-Demand usage, over the lookback period. This is calculated as <code>estimatedSavingsAmount</code>/ <code>CurrentOnDemandSpend</code>*100.',
            ),
          ),
        ]),
        EstimatedMonthlySavingsAmount: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              "The estimated monthly savings amount that's based on the recommended Savings Plans purchase.",
            ),
          ),
        ]),
        EstimatedOnDemandCostWithCurrentCommitment: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              "The estimated On-Demand costs you expect with no additional commitment. It's based on your usage of the selected time period and the Savings Plans you own. ",
            ),
          ),
        ]),
      }),
    ),
    v.description('Summary metrics for your Savings Plans Purchase Recommendations.'),
  ),
  v.metadata({ ref: 'SavingsPlansPurchaseRecommendationSummary' }),
)

export type SavingsPlansPurchaseRecommendationSummary = v.InferOutput<
  typeof SavingsPlansPurchaseRecommendationSummarySchema
>

export const SavingsPlansPurchaseRecommendationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AccountScope: v.intersect([
          AccountScopeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The account scope that you want your recommendations for. Amazon Web Services calculates recommendations that include the management account and member accounts if the value is set to <code>PAYER</code>. If the value is <code>LINKED</code>, recommendations are calculated for individual member accounts only.',
            ),
          ),
        ]),
        SavingsPlansType: v.intersect([
          SupportedSavingsPlansTypeSchema,
          v.pipe(v.any(), v.description('The requested Savings Plans recommendation type.')),
        ]),
        TermInYears: v.intersect([
          TermInYearsSchema,
          v.pipe(
            v.any(),
            v.description(
              "The Savings Plans recommendation term in years. It's used to generate the recommendation.",
            ),
          ),
        ]),
        PaymentOption: v.intersect([
          PaymentOptionSchema,
          v.pipe(
            v.any(),
            v.description("The payment option that's used to generate the recommendation."),
          ),
        ]),
        LookbackPeriodInDays: v.intersect([
          LookbackPeriodInDaysSchema,
          v.pipe(
            v.any(),
            v.description(
              "The lookback period in days that's used to generate the recommendation.",
            ),
          ),
        ]),
        SavingsPlansPurchaseRecommendationDetails: v.intersect([
          SavingsPlansPurchaseRecommendationDetailListSchema,
          v.pipe(
            v.any(),
            v.description(
              'Details for the Savings Plans that we recommend that you purchase to cover existing Savings Plans eligible workloads.',
            ),
          ),
        ]),
        SavingsPlansPurchaseRecommendationSummary: v.intersect([
          SavingsPlansPurchaseRecommendationSummarySchema,
          v.pipe(
            v.any(),
            v.description('Summary metrics for your Savings Plans Recommendations. '),
          ),
        ]),
      }),
    ),
    v.description(
      'Contains your request parameters, Savings Plan Recommendations Summary, and Details.',
    ),
  ),
  v.metadata({ ref: 'SavingsPlansPurchaseRecommendation' }),
)

export type SavingsPlansPurchaseRecommendation = v.InferOutput<
  typeof SavingsPlansPurchaseRecommendationSchema
>

export const GetSavingsPlansPurchaseRecommendationResponseSchema = v.pipe(
  v.partial(
    v.object({
      Metadata: v.intersect([
        SavingsPlansPurchaseRecommendationMetadataSchema,
        v.pipe(
          v.any(),
          v.description('Information that regards this specific recommendation set.'),
        ),
      ]),
      SavingsPlansPurchaseRecommendation: v.intersect([
        SavingsPlansPurchaseRecommendationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains your request parameters, Savings Plan Recommendations Summary, and Details.',
          ),
        ),
      ]),
      NextPageToken: v.intersect([
        NextPageTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token for the next set of retrievable results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetSavingsPlansPurchaseRecommendationResponse' }),
)

export type GetSavingsPlansPurchaseRecommendationResponse = v.InferOutput<
  typeof GetSavingsPlansPurchaseRecommendationResponseSchema
>

export const GetSavingsPlansPurchaseRecommendationRequestSchema = v.pipe(
  v.object({
    SavingsPlansType: v.intersect([
      SupportedSavingsPlansTypeSchema,
      v.pipe(v.any(), v.description("The Savings Plans recommendation type that's requested.")),
    ]),
    TermInYears: v.intersect([
      TermInYearsSchema,
      v.pipe(
        v.any(),
        v.description(
          "The savings plan recommendation term that's used to generate these recommendations.",
        ),
      ),
    ]),
    PaymentOption: v.intersect([
      PaymentOptionSchema,
      v.pipe(
        v.any(),
        v.description("The payment option that's used to generate these recommendations."),
      ),
    ]),
    AccountScope: v.optional(
      v.intersect([
        AccountScopeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The account scope that you want your recommendations for. Amazon Web Services calculates recommendations including the management account and member accounts if the value is set to <code>PAYER</code>. If the value is <code>LINKED</code>, recommendations are calculated for individual member accounts only.',
          ),
        ),
      ]),
    ),
    NextPageToken: v.optional(
      v.intersect([
        NextPageTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token to retrieve the next set of results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size.',
          ),
        ),
      ]),
    ),
    PageSize: v.optional(
      v.intersect([
        NonNegativeIntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of recommendations that you want returned in a single response object.',
          ),
        ),
      ]),
    ),
    LookbackPeriodInDays: v.intersect([
      LookbackPeriodInDaysSchema,
      v.pipe(
        v.any(),
        v.description("The lookback period that's used to generate the recommendation."),
      ),
    ]),
    Filter: v.optional(
      v.intersect([
        ExpressionSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>You can filter your recommendations by Account ID with the <code>LINKED_ACCOUNT</code> dimension. To filter your recommendations by Account ID, specify <code>Key</code> as <code>LINKED_ACCOUNT</code> and <code>Value</code> as the comma-separated Acount ID(s) that you want to see Savings Plans purchase recommendations for.</p> <p>For GetSavingsPlansPurchaseRecommendation, the <code>Filter</code> doesn't include <code>CostCategories</code> or <code>Tags</code>. It only includes <code>Dimensions</code>. With <code>Dimensions</code>, <code>Key</code> must be <code>LINKED_ACCOUNT</code> and <code>Value</code> can be a single Account ID or multiple comma-separated Account IDs that you want to see Savings Plans Purchase Recommendations for. <code>AND</code> and <code>OR</code> operators are not supported.</p>",
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetSavingsPlansPurchaseRecommendationRequest' }),
)

export type GetSavingsPlansPurchaseRecommendationRequest = v.InferOutput<
  typeof GetSavingsPlansPurchaseRecommendationRequestSchema
>

export const SavingsPlansUtilizationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        TotalCommitment: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              "The total amount of Savings Plans commitment that's been purchased in an account (or set of accounts).",
            ),
          ),
        ]),
        UsedCommitment: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The amount of your Savings Plans commitment that was consumed from Savings Plans eligible usage in a specific period.',
            ),
          ),
        ]),
        UnusedCommitment: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              "The amount of your Savings Plans commitment that wasn't consumed from Savings Plans eligible usage in a specific period.",
            ),
          ),
        ]),
        UtilizationPercentage: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The amount of <code>UsedCommitment</code> divided by the <code>TotalCommitment</code> for your Savings Plans.',
            ),
          ),
        ]),
      }),
    ),
    v.description("The measurement of how well you're using your existing Savings Plans."),
  ),
  v.metadata({ ref: 'SavingsPlansUtilization' }),
)

export type SavingsPlansUtilization = v.InferOutput<typeof SavingsPlansUtilizationSchema>

export const SavingsPlansSavingsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        NetSavings: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              "The savings amount that you're accumulating for the usage that's covered by a Savings Plans, when compared to the On-Demand equivalent of the same usage.",
            ),
          ),
        ]),
        OnDemandCostEquivalent: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'How much the amount that the usage would have cost if it was accrued at the On-Demand rate.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      "The amount of savings that you're accumulating, against the public On-Demand rate of the usage accrued in an account.",
    ),
  ),
  v.metadata({ ref: 'SavingsPlansSavings' }),
)

export type SavingsPlansSavings = v.InferOutput<typeof SavingsPlansSavingsSchema>

export const SavingsPlansAmortizedCommitmentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AmortizedRecurringCommitment: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The amortized amount of your Savings Plans commitment that was purchased with either a <code>Partial</code> or a <code>NoUpfront</code>.',
            ),
          ),
        ]),
        AmortizedUpfrontCommitment: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The amortized amount of your Savings Plans commitment that was purchased with an <code>Upfront</code> or <code>PartialUpfront</code> Savings Plans.',
            ),
          ),
        ]),
        TotalAmortizedCommitment: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The total amortized amount of your Savings Plans commitment, regardless of your Savings Plans purchase method. ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'The amortized amount of Savings Plans purchased in a specific account during a specific time interval.',
    ),
  ),
  v.metadata({ ref: 'SavingsPlansAmortizedCommitment' }),
)

export type SavingsPlansAmortizedCommitment = v.InferOutput<
  typeof SavingsPlansAmortizedCommitmentSchema
>

export const SavingsPlansUtilizationByTimeSchema = v.pipe(
  v.pipe(
    v.object({
      TimePeriod: DateIntervalSchema,
      Utilization: v.intersect([
        SavingsPlansUtilizationSchema,
        v.pipe(
          v.any(),
          v.description(
            'A ratio of your effectiveness of using existing Savings Plans to apply to workloads that are Savings Plans eligible.',
          ),
        ),
      ]),
      Savings: v.optional(
        v.intersect([
          SavingsPlansSavingsSchema,
          v.pipe(
            v.any(),
            v.description(
              "The amount that's saved by using existing Savings Plans. Savings returns both net savings from Savings Plans and also the <code>onDemandCostEquivalent</code> of the Savings Plans when considering the utilization rate.",
            ),
          ),
        ]),
      ),
      AmortizedCommitment: v.optional(
        v.intersect([
          SavingsPlansAmortizedCommitmentSchema,
          v.pipe(
            v.any(),
            v.description(
              'The total amortized commitment for a Savings Plans. This includes the sum of the upfront and recurring Savings Plans fees.',
            ),
          ),
        ]),
      ),
    }),
    v.description('The amount of Savings Plans utilization (in hours).'),
  ),
  v.metadata({ ref: 'SavingsPlansUtilizationByTime' }),
)

export type SavingsPlansUtilizationByTime = v.InferOutput<
  typeof SavingsPlansUtilizationByTimeSchema
>

export const SavingsPlansUtilizationsByTimeSchema = v.pipe(
  v.array(SavingsPlansUtilizationByTimeSchema),
  v.metadata({ ref: 'SavingsPlansUtilizationsByTime' }),
)

export type SavingsPlansUtilizationsByTime = v.InferOutput<
  typeof SavingsPlansUtilizationsByTimeSchema
>

export const SavingsPlansUtilizationAggregatesSchema = v.pipe(
  v.pipe(
    v.object({
      Utilization: v.intersect([
        SavingsPlansUtilizationSchema,
        v.pipe(
          v.any(),
          v.description(
            'A ratio of your effectiveness of using existing Savings Plans to apply to workloads that are Savings Plans eligible.',
          ),
        ),
      ]),
      Savings: v.optional(
        v.intersect([
          SavingsPlansSavingsSchema,
          v.pipe(
            v.any(),
            v.description(
              "The amount that's saved by using existing Savings Plans. Savings returns both net savings from Savings Plans and also the <code>onDemandCostEquivalent</code> of the Savings Plans when considering the utilization rate.",
            ),
          ),
        ]),
      ),
      AmortizedCommitment: v.optional(
        v.intersect([
          SavingsPlansAmortizedCommitmentSchema,
          v.pipe(
            v.any(),
            v.description(
              'The total amortized commitment for a Savings Plans. This includes the sum of the upfront and recurring Savings Plans fees.',
            ),
          ),
        ]),
      ),
    }),
    v.description('The aggregated utilization metrics for your Savings Plans usage.'),
  ),
  v.metadata({ ref: 'SavingsPlansUtilizationAggregates' }),
)

export type SavingsPlansUtilizationAggregates = v.InferOutput<
  typeof SavingsPlansUtilizationAggregatesSchema
>

export const GetSavingsPlansUtilizationResponseSchema = v.pipe(
  v.object({
    SavingsPlansUtilizationsByTime: v.optional(
      v.intersect([
        SavingsPlansUtilizationsByTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The amount of cost/commitment that you used your Savings Plans. You can use it to specify date ranges.',
          ),
        ),
      ]),
    ),
    Total: v.intersect([
      SavingsPlansUtilizationAggregatesSchema,
      v.pipe(
        v.any(),
        v.description(
          'The total amount of cost/commitment that you used your Savings Plans, regardless of date ranges.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'GetSavingsPlansUtilizationResponse' }),
)

export type GetSavingsPlansUtilizationResponse = v.InferOutput<
  typeof GetSavingsPlansUtilizationResponseSchema
>

export const GetSavingsPlansUtilizationRequestSchema = v.pipe(
  v.object({
    TimePeriod: v.intersect([
      DateIntervalSchema,
      v.pipe(
        v.any(),
        v.description(
          "The time period that you want the usage and costs for. The <code>Start</code> date must be within 13 months. The <code>End</code> date must be after the <code>Start</code> date, and before the current date. Future dates can't be used as an <code>End</code> date.",
        ),
      ),
    ]),
    Granularity: v.optional(
      v.intersect([
        GranularitySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The granularity of the Amazon Web Services utillization data for your Savings Plans.</p> <p>The <code>GetSavingsPlansUtilization</code> operation supports only <code>DAILY</code> and <code>MONTHLY</code> granularities.</p>',
          ),
        ),
      ]),
    ),
    Filter: v.optional(
      v.intersect([
        ExpressionSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Filters Savings Plans utilization coverage data for active Savings Plans dimensions. You can filter data with the following dimensions:</p> <ul> <li> <p> <code>LINKED_ACCOUNT</code> </p> </li> <li> <p> <code>SAVINGS_PLAN_ARN</code> </p> </li> <li> <p> <code>SAVINGS_PLANS_TYPE</code> </p> </li> <li> <p> <code>REGION</code> </p> </li> <li> <p> <code>PAYMENT_OPTION</code> </p> </li> <li> <p> <code>INSTANCE_TYPE_FAMILY</code> </p> </li> </ul> <p> <code>GetSavingsPlansUtilization</code> uses the same <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_Expression.html">Expression</a> object as the other operations, but only <code>AND</code> is supported among each dimension.</p>',
          ),
        ),
      ]),
    ),
    SortBy: v.optional(
      v.intersect([
        SortDefinitionSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The value that you want to sort the data by.</p> <p>The following values are supported for <code>Key</code>:</p> <ul> <li> <p> <code>UtilizationPercentage</code> </p> </li> <li> <p> <code>TotalCommitment</code> </p> </li> <li> <p> <code>UsedCommitment</code> </p> </li> <li> <p> <code>UnusedCommitment</code> </p> </li> <li> <p> <code>NetSavings</code> </p> </li> </ul> <p>The supported values for <code>SortOrder</code> are <code>ASCENDING</code> and <code>DESCENDING</code>.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetSavingsPlansUtilizationRequest' }),
)

export type GetSavingsPlansUtilizationRequest = v.InferOutput<
  typeof GetSavingsPlansUtilizationRequestSchema
>

export const SavingsPlanArnSchema = v.pipe(v.string(), v.metadata({ ref: 'SavingsPlanArn' }))

export type SavingsPlanArn = v.InferOutput<typeof SavingsPlanArnSchema>

export const SavingsPlansUtilizationDetailSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        SavingsPlanArn: v.intersect([
          SavingsPlanArnSchema,
          v.pipe(
            v.any(),
            v.description('The unique Amazon Resource Name (ARN) for a particular Savings Plan.'),
          ),
        ]),
        Attributes: v.intersect([
          AttributesSchema,
          v.pipe(
            v.any(),
            v.description('The attribute that applies to a specific <code>Dimension</code>.'),
          ),
        ]),
        Utilization: v.intersect([
          SavingsPlansUtilizationSchema,
          v.pipe(
            v.any(),
            v.description(
              'A ratio of your effectiveness of using existing Savings Plans to apply to workloads that are Savings Plans eligible.',
            ),
          ),
        ]),
        Savings: v.intersect([
          SavingsPlansSavingsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The amount saved by using existing Savings Plans. Savings returns both net savings from savings plans and also the <code>onDemandCostEquivalent</code> of the Savings Plans when considering the utilization rate.',
            ),
          ),
        ]),
        AmortizedCommitment: v.intersect([
          SavingsPlansAmortizedCommitmentSchema,
          v.pipe(
            v.any(),
            v.description(
              'The total amortized commitment for a Savings Plans. Includes the sum of the upfront and recurring Savings Plans fees.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'A single daily or monthly Savings Plans utilization rate and details for your account. A management account in an organization have access to member accounts. You can use <code>GetDimensionValues</code> to determine the possible dimension values. ',
    ),
  ),
  v.metadata({ ref: 'SavingsPlansUtilizationDetail' }),
)

export type SavingsPlansUtilizationDetail = v.InferOutput<
  typeof SavingsPlansUtilizationDetailSchema
>

export const SavingsPlansUtilizationDetailsSchema = v.pipe(
  v.array(SavingsPlansUtilizationDetailSchema),
  v.metadata({ ref: 'SavingsPlansUtilizationDetails' }),
)

export type SavingsPlansUtilizationDetails = v.InferOutput<
  typeof SavingsPlansUtilizationDetailsSchema
>

export const GetSavingsPlansUtilizationDetailsResponseSchema = v.pipe(
  v.object({
    SavingsPlansUtilizationDetails: v.intersect([
      SavingsPlansUtilizationDetailsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Retrieves a single daily or monthly Savings Plans utilization rate and details for your account.',
        ),
      ),
    ]),
    Total: v.optional(
      v.intersect([
        SavingsPlansUtilizationAggregatesSchema,
        v.pipe(
          v.any(),
          v.description('The total Savings Plans utilization, regardless of time period.'),
        ),
      ]),
    ),
    TimePeriod: DateIntervalSchema,
    NextToken: v.optional(
      v.intersect([
        NextPageTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token to retrieve the next set of results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetSavingsPlansUtilizationDetailsResponse' }),
)

export type GetSavingsPlansUtilizationDetailsResponse = v.InferOutput<
  typeof GetSavingsPlansUtilizationDetailsResponseSchema
>

export const SavingsPlansDataTypeSchema = v.pipe(
  v.picklist(['ATTRIBUTES', 'UTILIZATION', 'AMORTIZED_COMMITMENT', 'SAVINGS']),
  v.metadata({ ref: 'SavingsPlansDataType' }),
)

export type SavingsPlansDataType = v.InferOutput<typeof SavingsPlansDataTypeSchema>

export const SavingsPlansDataTypesSchema = v.pipe(
  v.array(SavingsPlansDataTypeSchema),
  v.metadata({ ref: 'SavingsPlansDataTypes' }),
)

export type SavingsPlansDataTypes = v.InferOutput<typeof SavingsPlansDataTypesSchema>

export const GetSavingsPlansUtilizationDetailsRequestSchema = v.pipe(
  v.object({
    TimePeriod: v.intersect([
      DateIntervalSchema,
      v.pipe(
        v.any(),
        v.description(
          "The time period that you want the usage and costs for. The <code>Start</code> date must be within 13 months. The <code>End</code> date must be after the <code>Start</code> date, and before the current date. Future dates can't be used as an <code>End</code> date.",
        ),
      ),
    ]),
    Filter: v.optional(
      v.intersect([
        ExpressionSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Filters Savings Plans utilization coverage data for active Savings Plans dimensions. You can filter data with the following dimensions:</p> <ul> <li> <p> <code>LINKED_ACCOUNT</code> </p> </li> <li> <p> <code>SAVINGS_PLAN_ARN</code> </p> </li> <li> <p> <code>REGION</code> </p> </li> <li> <p> <code>PAYMENT_OPTION</code> </p> </li> <li> <p> <code>INSTANCE_TYPE_FAMILY</code> </p> </li> </ul> <p> <code>GetSavingsPlansUtilizationDetails</code> uses the same <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_Expression.html">Expression</a> object as the other operations, but only <code>AND</code> is supported among each dimension.</p>',
          ),
        ),
      ]),
    ),
    DataType: v.optional(
      v.intersect([SavingsPlansDataTypesSchema, v.pipe(v.any(), v.description('The data type.'))]),
    ),
    NextToken: v.optional(
      v.intersect([
        NextPageTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token to retrieve the next set of results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size.',
          ),
        ),
      ]),
    ),
    MaxResults: v.optional(
      v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of items to be returned in a response. The default is <code>20</code>, with a minimum value of <code>1</code>.',
          ),
        ),
      ]),
    ),
    SortBy: v.optional(
      v.intersect([
        SortDefinitionSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The value that you want to sort the data by.</p> <p>The following values are supported for <code>Key</code>:</p> <ul> <li> <p> <code>UtilizationPercentage</code> </p> </li> <li> <p> <code>TotalCommitment</code> </p> </li> <li> <p> <code>UsedCommitment</code> </p> </li> <li> <p> <code>UnusedCommitment</code> </p> </li> <li> <p> <code>NetSavings</code> </p> </li> <li> <p> <code>AmortizedRecurringCommitment</code> </p> </li> <li> <p> <code>AmortizedUpfrontCommitment</code> </p> </li> </ul> <p>The supported values for <code>SortOrder</code> are <code>ASCENDING</code> and <code>DESCENDING</code>.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetSavingsPlansUtilizationDetailsRequest' }),
)

export type GetSavingsPlansUtilizationDetailsRequest = v.InferOutput<
  typeof GetSavingsPlansUtilizationDetailsRequestSchema
>

export const EntitySchema = v.pipe(v.string(), v.metadata({ ref: 'Entity' }))

export type Entity = v.InferOutput<typeof EntitySchema>

export const TagListSchema = v.pipe(v.array(EntitySchema), v.metadata({ ref: 'TagList' }))

export type TagList = v.InferOutput<typeof TagListSchema>

export const GetTagsResponseSchema = v.pipe(
  v.object({
    NextPageToken: v.optional(
      v.intersect([
        NextPageTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token for the next set of retrievable results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size.',
          ),
        ),
      ]),
    ),
    Tags: v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('The tags that match your request.')),
    ]),
    ReturnSize: v.intersect([
      PageSizeSchema,
      v.pipe(
        v.any(),
        v.description('The number of query results that Amazon Web Services returns at a time.'),
      ),
    ]),
    TotalSize: v.intersect([
      PageSizeSchema,
      v.pipe(v.any(), v.description('The total number of query results.')),
    ]),
  }),
  v.metadata({ ref: 'GetTagsResponse' }),
)

export type GetTagsResponse = v.InferOutput<typeof GetTagsResponseSchema>

export const GetTagsRequestSchema = v.pipe(
  v.object({
    SearchString: v.optional(
      v.intersect([
        SearchStringSchema,
        v.pipe(v.any(), v.description('The value that you want to search for.')),
      ]),
    ),
    TimePeriod: v.intersect([
      DateIntervalSchema,
      v.pipe(
        v.any(),
        v.description(
          'The start and end dates for retrieving the dimension values. The start date is inclusive, but the end date is exclusive. For example, if <code>start</code> is <code>2017-01-01</code> and <code>end</code> is <code>2017-05-01</code>, then the cost and usage data is retrieved from <code>2017-01-01</code> up to and including <code>2017-04-30</code> but not including <code>2017-05-01</code>.',
        ),
      ),
    ]),
    TagKey: v.optional(
      v.intersect([
        TagKeySchema,
        v.pipe(v.any(), v.description('The key of the tag that you want to return values for.')),
      ]),
    ),
    Filter: v.optional(ExpressionSchema),
    SortBy: v.optional(
      v.intersect([
        SortDefinitionsSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The value that you want to sort the data by.</p> <p>The key represents cost and usage metrics. The following values are supported:</p> <ul> <li> <p> <code>BlendedCost</code> </p> </li> <li> <p> <code>UnblendedCost</code> </p> </li> <li> <p> <code>AmortizedCost</code> </p> </li> <li> <p> <code>NetAmortizedCost</code> </p> </li> <li> <p> <code>NetUnblendedCost</code> </p> </li> <li> <p> <code>UsageQuantity</code> </p> </li> <li> <p> <code>NormalizedUsageAmount</code> </p> </li> </ul> <p>The supported values for <code>SortOrder</code> are <code>ASCENDING</code> and <code>DESCENDING</code>.</p> <p>When you use <code>SortBy</code>, <code>NextPageToken</code> and <code>SearchString</code> aren't supported.</p>",
          ),
        ),
      ]),
    ),
    MaxResults: v.optional(
      v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>This field is only used when SortBy is provided in the request. The maximum number of objects that are returned for this request. If MaxResults isn't specified with SortBy, the request returns 1000 results as the default value for this parameter.</p> <p>For <code>GetTags</code>, MaxResults has an upper quota of 1000.</p>",
          ),
        ),
      ]),
    ),
    NextPageToken: v.optional(
      v.intersect([
        NextPageTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token to retrieve the next set of results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetTagsRequest' }),
)

export type GetTagsRequest = v.InferOutput<typeof GetTagsRequestSchema>

export const GetUsageForecastResponseSchema = v.pipe(
  v.partial(
    v.object({
      Total: v.intersect([
        MetricValueSchema,
        v.pipe(
          v.any(),
          v.description("How much you're forecasted to use over the forecast period."),
        ),
      ]),
      ForecastResultsByTime: v.intersect([
        ForecastResultsByTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The forecasts for your query, in order. For <code>DAILY</code> forecasts, this is a list of days. For <code>MONTHLY</code> forecasts, this is a list of months.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetUsageForecastResponse' }),
)

export type GetUsageForecastResponse = v.InferOutput<typeof GetUsageForecastResponseSchema>

export const GetUsageForecastRequestSchema = v.pipe(
  v.object({
    TimePeriod: v.intersect([
      DateIntervalSchema,
      v.pipe(
        v.any(),
        v.description(
          "The start and end dates of the period that you want to retrieve usage forecast for. The start date is included in the period, but the end date isn't included in the period. For example, if <code>start</code> is <code>2017-01-01</code> and <code>end</code> is <code>2017-05-01</code>, then the cost and usage data is retrieved from <code>2017-01-01</code> up to and including <code>2017-04-30</code> but not including <code>2017-05-01</code>. The start date must be equal to or later than the current date to avoid a validation error.",
        ),
      ),
    ]),
    Metric: v.intersect([
      MetricSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Which metric Cost Explorer uses to create your forecast.</p> <p>Valid values for a <code>GetUsageForecast</code> call are the following:</p> <ul> <li> <p>USAGE_QUANTITY</p> </li> <li> <p>NORMALIZED_USAGE_AMOUNT</p> </li> </ul>',
        ),
      ),
    ]),
    Granularity: v.intersect([
      GranularitySchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>How granular you want the forecast to be. You can get 3 months of <code>DAILY</code> forecasts or 12 months of <code>MONTHLY</code> forecasts.</p> <p>The <code>GetUsageForecast</code> operation supports only <code>DAILY</code> and <code>MONTHLY</code> granularities.</p>',
        ),
      ),
    ]),
    Filter: v.optional(
      v.intersect([
        ExpressionSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The filters that you want to use to filter your forecast. The <code>GetUsageForecast</code> API supports filtering by the following dimensions:</p> <ul> <li> <p> <code>AZ</code> </p> </li> <li> <p> <code>INSTANCE_TYPE</code> </p> </li> <li> <p> <code>LINKED_ACCOUNT</code> </p> </li> <li> <p> <code>LINKED_ACCOUNT_NAME</code> </p> </li> <li> <p> <code>OPERATION</code> </p> </li> <li> <p> <code>PURCHASE_TYPE</code> </p> </li> <li> <p> <code>REGION</code> </p> </li> <li> <p> <code>SERVICE</code> </p> </li> <li> <p> <code>USAGE_TYPE</code> </p> </li> <li> <p> <code>USAGE_TYPE_GROUP</code> </p> </li> <li> <p> <code>RECORD_TYPE</code> </p> </li> <li> <p> <code>OPERATING_SYSTEM</code> </p> </li> <li> <p> <code>TENANCY</code> </p> </li> <li> <p> <code>SCOPE</code> </p> </li> <li> <p> <code>PLATFORM</code> </p> </li> <li> <p> <code>SUBSCRIPTION_ID</code> </p> </li> <li> <p> <code>LEGAL_ENTITY_NAME</code> </p> </li> <li> <p> <code>DEPLOYMENT_OPTION</code> </p> </li> <li> <p> <code>DATABASE_ENGINE</code> </p> </li> <li> <p> <code>INSTANCE_TYPE_FAMILY</code> </p> </li> <li> <p> <code>BILLING_ENTITY</code> </p> </li> <li> <p> <code>RESERVATION_ID</code> </p> </li> <li> <p> <code>SAVINGS_PLAN_ARN</code> </p> </li> </ul>',
          ),
        ),
      ]),
    ),
    PredictionIntervalLevel: v.optional(
      v.intersect([
        PredictionIntervalLevelSchema,
        v.pipe(
          v.any(),
          v.description(
            'Amazon Web Services Cost Explorer always returns the mean forecast as a single point. You can request a prediction interval around the mean by specifying a confidence level. The higher the confidence level, the more confident Cost Explorer is about the actual value falling in the prediction interval. Higher confidence levels result in wider prediction intervals.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetUsageForecastRequest' }),
)

export type GetUsageForecastRequest = v.InferOutput<typeof GetUsageForecastRequestSchema>

export const UnresolvableUsageUnitExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'UnresolvableUsageUnitException' }),
)

export type UnresolvableUsageUnitException = v.InferOutput<
  typeof UnresolvableUsageUnitExceptionSchema
>

export const CostAllocationTagTypeSchema = v.pipe(
  v.picklist(['AWSGenerated', 'UserDefined']),
  v.metadata({ ref: 'CostAllocationTagType' }),
)

export type CostAllocationTagType = v.InferOutput<typeof CostAllocationTagTypeSchema>

export const CostAllocationTagStatusSchema = v.pipe(
  v.picklist(['Active', 'Inactive']),
  v.metadata({ ref: 'CostAllocationTagStatus' }),
)

export type CostAllocationTagStatus = v.InferOutput<typeof CostAllocationTagStatusSchema>

export const CostAllocationTagSchema = v.pipe(
  v.pipe(
    v.object({
      TagKey: v.intersect([
        TagKeySchema,
        v.pipe(v.any(), v.description('The key for the cost allocation tag. ')),
      ]),
      Type: v.intersect([
        CostAllocationTagTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of cost allocation tag. You can use <code>AWSGenerated</code> or <code>UserDefined</code> type tags. <code>AWSGenerated</code> type tags are tags that Amazon Web Services defines and applies to support Amazon Web Services resources for cost allocation purposes. <code>UserDefined</code> type tags are tags that you define, create, and apply to resources. ',
          ),
        ),
      ]),
      Status: v.intersect([
        CostAllocationTagStatusSchema,
        v.pipe(v.any(), v.description('The status of a cost allocation tag. ')),
      ]),
    }),
    v.description(
      'The cost allocation tag structure. This includes detailed metadata for the <code>CostAllocationTag</code> object. ',
    ),
  ),
  v.metadata({ ref: 'CostAllocationTag' }),
)

export type CostAllocationTag = v.InferOutput<typeof CostAllocationTagSchema>

export const CostAllocationTagListSchema = v.pipe(
  v.pipe(v.array(CostAllocationTagSchema), v.minLength(0), v.maxLength(100)),
  v.metadata({ ref: 'CostAllocationTagList' }),
)

export type CostAllocationTagList = v.InferOutput<typeof CostAllocationTagListSchema>

export const ListCostAllocationTagsResponseSchema = v.pipe(
  v.partial(
    v.object({
      CostAllocationTags: v.intersect([
        CostAllocationTagListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of cost allocation tags that includes the detailed metadata for each one. ',
          ),
        ),
      ]),
      NextToken: v.intersect([
        NextPageTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token to retrieve the next set of results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListCostAllocationTagsResponse' }),
)

export type ListCostAllocationTagsResponse = v.InferOutput<
  typeof ListCostAllocationTagsResponseSchema
>

export const CostAllocationTagKeyListSchema = v.pipe(
  v.pipe(v.array(TagKeySchema), v.minLength(1), v.maxLength(100)),
  v.metadata({ ref: 'CostAllocationTagKeyList' }),
)

export type CostAllocationTagKeyList = v.InferOutput<typeof CostAllocationTagKeyListSchema>

export const CostAllocationTagsMaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
  v.metadata({ ref: 'CostAllocationTagsMaxResults' }),
)

export type CostAllocationTagsMaxResults = v.InferOutput<typeof CostAllocationTagsMaxResultsSchema>

export const ListCostAllocationTagsRequestSchema = v.pipe(
  v.partial(
    v.object({
      Status: v.intersect([
        CostAllocationTagStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The status of cost allocation tag keys that are returned for this request. ',
          ),
        ),
      ]),
      TagKeys: v.intersect([
        CostAllocationTagKeyListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The list of cost allocation tag keys that are returned for this request. ',
          ),
        ),
      ]),
      Type: v.intersect([
        CostAllocationTagTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of <code>CostAllocationTag</code> object that are returned for this request. The <code>AWSGenerated</code> type tags are tags that Amazon Web Services defines and applies to support Amazon Web Services resources for cost allocation purposes. The <code>UserDefined</code> type tags are tags that you define, create, and apply to resources. ',
          ),
        ),
      ]),
      NextToken: v.intersect([
        NextPageTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token to retrieve the next set of results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size. ',
          ),
        ),
      ]),
      MaxResults: v.intersect([
        CostAllocationTagsMaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of objects that are returned for this request. By default, the request returns 100 results. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListCostAllocationTagsRequest' }),
)

export type ListCostAllocationTagsRequest = v.InferOutput<
  typeof ListCostAllocationTagsRequestSchema
>

export const CostCategoryReferenceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CostCategoryArn: v.intersect([
          ArnSchema,
          v.pipe(v.any(), v.description('The unique identifier for your Cost Category. ')),
        ]),
        Name: CostCategoryNameSchema,
        EffectiveStart: v.intersect([
          ZonedDateTimeSchema,
          v.pipe(v.any(), v.description("The Cost Category's effective start date.")),
        ]),
        EffectiveEnd: v.intersect([
          ZonedDateTimeSchema,
          v.pipe(v.any(), v.description("The Cost Category's effective end date.")),
        ]),
        NumberOfRules: v.intersect([
          NonNegativeIntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of rules that are associated with a specific Cost Category. ',
            ),
          ),
        ]),
        ProcessingStatus: v.intersect([
          CostCategoryProcessingStatusListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The list of processing statuses for Cost Management products for a specific cost category. ',
            ),
          ),
        ]),
        Values: v.intersect([
          CostCategoryValuesListSchema,
          v.pipe(
            v.any(),
            v.description('A list of unique cost category values in a specific cost category. '),
          ),
        ]),
        DefaultValue: CostCategoryValueSchema,
      }),
    ),
    v.description(
      '<p>A reference to a Cost Category containing only enough information to identify the Cost Category.</p> <p>You can use this information to retrieve the full Cost Category information using <code>DescribeCostCategory</code>.</p>',
    ),
  ),
  v.metadata({ ref: 'CostCategoryReference' }),
)

export type CostCategoryReference = v.InferOutput<typeof CostCategoryReferenceSchema>

export const CostCategoryReferencesListSchema = v.pipe(
  v.array(CostCategoryReferenceSchema),
  v.metadata({ ref: 'CostCategoryReferencesList' }),
)

export type CostCategoryReferencesList = v.InferOutput<typeof CostCategoryReferencesListSchema>

export const ListCostCategoryDefinitionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      CostCategoryReferences: v.intersect([
        CostCategoryReferencesListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A reference to a Cost Category that contains enough information to identify the Cost Category. ',
          ),
        ),
      ]),
      NextToken: v.intersect([
        NextPageTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token to retrieve the next set of results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListCostCategoryDefinitionsResponse' }),
)

export type ListCostCategoryDefinitionsResponse = v.InferOutput<
  typeof ListCostCategoryDefinitionsResponseSchema
>

export const CostCategoryMaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
  v.metadata({ ref: 'CostCategoryMaxResults' }),
)

export type CostCategoryMaxResults = v.InferOutput<typeof CostCategoryMaxResultsSchema>

export const ListCostCategoryDefinitionsRequestSchema = v.pipe(
  v.partial(
    v.object({
      EffectiveOn: v.intersect([
        ZonedDateTimeSchema,
        v.pipe(v.any(), v.description('The date when the Cost Category was effective. ')),
      ]),
      NextToken: v.intersect([
        NextPageTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token to retrieve the next set of results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size. ',
          ),
        ),
      ]),
      MaxResults: v.intersect([
        CostCategoryMaxResultsSchema,
        v.pipe(v.any(), v.description('The number of entries a paginated response contains. ')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListCostCategoryDefinitionsRequest' }),
)

export type ListCostCategoryDefinitionsRequest = v.InferOutput<
  typeof ListCostCategoryDefinitionsRequestSchema
>

export const RecommendationIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^[\S\s]{8}-[\S\s]{4}-[\S\s]{4}-[\S\s]{4}-[\S\s]{12}$/),
    v.codePoints(36),
  ),
  v.metadata({ ref: 'RecommendationId' }),
)

export type RecommendationId = v.InferOutput<typeof RecommendationIdSchema>

export const GenerationStatusSchema = v.pipe(
  v.picklist(['SUCCEEDED', 'PROCESSING', 'FAILED']),
  v.metadata({ ref: 'GenerationStatus' }),
)

export type GenerationStatus = v.InferOutput<typeof GenerationStatusSchema>

export const GenerationSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        RecommendationId: v.intersect([
          RecommendationIdSchema,
          v.pipe(v.any(), v.description('Indicates the ID for this specific recommendation.')),
        ]),
        GenerationStatus: v.intersect([
          GenerationStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates whether the recommendation generation succeeded, is processing, or failed.',
            ),
          ),
        ]),
        GenerationStartedTime: v.intersect([
          ZonedDateTimeSchema,
          v.pipe(
            v.any(),
            v.description('Indicates the start time of the recommendation generation.'),
          ),
        ]),
        GenerationCompletionTime: v.intersect([
          ZonedDateTimeSchema,
          v.pipe(
            v.any(),
            v.description('Indicates the completion time of the recommendation generation.'),
          ),
        ]),
        EstimatedCompletionTime: v.intersect([
          ZonedDateTimeSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates the estimated time for when the recommendation generation will complete.',
            ),
          ),
        ]),
      }),
    ),
    v.description('The summary of the Savings Plans recommendation generation.'),
  ),
  v.metadata({ ref: 'GenerationSummary' }),
)

export type GenerationSummary = v.InferOutput<typeof GenerationSummarySchema>

export const GenerationSummaryListSchema = v.pipe(
  v.array(GenerationSummarySchema),
  v.metadata({ ref: 'GenerationSummaryList' }),
)

export type GenerationSummaryList = v.InferOutput<typeof GenerationSummaryListSchema>

export const ListSavingsPlansPurchaseRecommendationGenerationResponseSchema = v.pipe(
  v.partial(
    v.object({
      GenerationSummaryList: v.intersect([
        GenerationSummaryListSchema,
        v.pipe(v.any(), v.description('The list of historical recommendation generations.')),
      ]),
      NextPageToken: v.intersect([
        NextPageTokenSchema,
        v.pipe(v.any(), v.description('The token to retrieve the next set of results.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListSavingsPlansPurchaseRecommendationGenerationResponse' }),
)

export type ListSavingsPlansPurchaseRecommendationGenerationResponse = v.InferOutput<
  typeof ListSavingsPlansPurchaseRecommendationGenerationResponseSchema
>

export const RecommendationIdListSchema = v.pipe(
  v.array(RecommendationIdSchema),
  v.metadata({ ref: 'RecommendationIdList' }),
)

export type RecommendationIdList = v.InferOutput<typeof RecommendationIdListSchema>

export const ListSavingsPlansPurchaseRecommendationGenerationRequestSchema = v.pipe(
  v.partial(
    v.object({
      GenerationStatus: v.intersect([
        GenerationStatusSchema,
        v.pipe(v.any(), v.description('The status of the recommendation generation.')),
      ]),
      RecommendationIds: v.intersect([
        RecommendationIdListSchema,
        v.pipe(v.any(), v.description('The IDs for each specific recommendation.')),
      ]),
      PageSize: v.intersect([
        NonNegativeIntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of recommendations that you want returned in a single response object.',
          ),
        ),
      ]),
      NextPageToken: v.intersect([
        NextPageTokenSchema,
        v.pipe(v.any(), v.description('The token to retrieve the next set of results.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListSavingsPlansPurchaseRecommendationGenerationRequest' }),
)

export type ListSavingsPlansPurchaseRecommendationGenerationRequest = v.InferOutput<
  typeof ListSavingsPlansPurchaseRecommendationGenerationRequestSchema
>

export const ListTagsForResourceResponseSchema = v.pipe(
  v.partial(
    v.object({
      ResourceTags: v.intersect([
        ResourceTagListSchema,
        v.pipe(
          v.any(),
          v.description('A list of tag key value pairs that are associated with the resource. '),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListTagsForResourceResponse' }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const ListTagsForResourceRequestSchema = v.pipe(
  v.object({
    ResourceArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the resource. For a list of supported resources, see <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_ResourceTag.html">ResourceTag</a>.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'ListTagsForResourceRequest' }),
)

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const ProvideAnomalyFeedbackResponseSchema = v.pipe(
  v.object({
    AnomalyId: v.intersect([
      GenericStringSchema,
      v.pipe(v.any(), v.description('The ID of the modified cost anomaly. ')),
    ]),
  }),
  v.metadata({ ref: 'ProvideAnomalyFeedbackResponse' }),
)

export type ProvideAnomalyFeedbackResponse = v.InferOutput<
  typeof ProvideAnomalyFeedbackResponseSchema
>

export const ProvideAnomalyFeedbackRequestSchema = v.pipe(
  v.object({
    AnomalyId: v.intersect([
      GenericStringSchema,
      v.pipe(v.any(), v.description('A cost anomaly ID. ')),
    ]),
    Feedback: v.intersect([
      AnomalyFeedbackTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Describes whether the cost anomaly was a planned activity or you considered it an anomaly. ',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'ProvideAnomalyFeedbackRequest' }),
)

export type ProvideAnomalyFeedbackRequest = v.InferOutput<
  typeof ProvideAnomalyFeedbackRequestSchema
>

export const StartSavingsPlansPurchaseRecommendationGenerationResponseSchema = v.pipe(
  v.partial(
    v.object({
      RecommendationId: v.intersect([
        RecommendationIdSchema,
        v.pipe(v.any(), v.description('The ID for this specific recommendation.')),
      ]),
      GenerationStartedTime: v.intersect([
        ZonedDateTimeSchema,
        v.pipe(v.any(), v.description('The start time of the recommendation generation.')),
      ]),
      EstimatedCompletionTime: v.intersect([
        ZonedDateTimeSchema,
        v.pipe(
          v.any(),
          v.description('The estimated time for when the recommendation generation will complete.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'StartSavingsPlansPurchaseRecommendationGenerationResponse' }),
)

export type StartSavingsPlansPurchaseRecommendationGenerationResponse = v.InferOutput<
  typeof StartSavingsPlansPurchaseRecommendationGenerationResponseSchema
>

export const StartSavingsPlansPurchaseRecommendationGenerationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'StartSavingsPlansPurchaseRecommendationGenerationRequest' }),
)

export type StartSavingsPlansPurchaseRecommendationGenerationRequest = v.InferOutput<
  typeof StartSavingsPlansPurchaseRecommendationGenerationRequestSchema
>

export const GenerationExistsExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'GenerationExistsException' }),
)

export type GenerationExistsException = v.InferOutput<typeof GenerationExistsExceptionSchema>

export const TagResourceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'TagResourceResponse' }),
)

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = v.pipe(
  v.object({
    ResourceArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the resource. For a list of supported resources, see <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_ResourceTag.html">ResourceTag</a>. ',
        ),
      ),
    ]),
    ResourceTags: v.intersect([
      ResourceTagListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> A list of tag key-value pairs to be added to the resource.</p> <p>Each tag consists of a key and a value, and each key must be unique for the resource. The following restrictions apply to resource tags:</p> <ul> <li> <p>Although the maximum number of array members is 200, you can assign a maximum of 50 user-tags to one resource. The remaining are reserved for Amazon Web Services use</p> </li> <li> <p>The maximum length of a key is 128 characters</p> </li> <li> <p>The maximum length of a value is 256 characters</p> </li> <li> <p>Keys and values can only contain alphanumeric characters, spaces, and any of the following: <code>_.:/=+@-</code> </p> </li> <li> <p>Keys and values are case sensitive</p> </li> <li> <p>Keys and values are trimmed for any leading or trailing whitespaces</p> </li> <li> <p>Don’t use <code>aws:</code> as a prefix for your keys. This prefix is reserved for Amazon Web Services use</p> </li> </ul>',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'TagResourceRequest' }),
)

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const TooManyTagsExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TooManyTagsException' }),
)

export type TooManyTagsException = v.InferOutput<typeof TooManyTagsExceptionSchema>

export const UntagResourceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UntagResourceResponse' }),
)

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const ResourceTagKeyListSchema = v.pipe(
  v.pipe(v.array(ResourceTagKeySchema), v.minLength(0), v.maxLength(200)),
  v.metadata({ ref: 'ResourceTagKeyList' }),
)

export type ResourceTagKeyList = v.InferOutput<typeof ResourceTagKeyListSchema>

export const UntagResourceRequestSchema = v.pipe(
  v.object({
    ResourceArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the resource. For a list of supported resources, see <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_ResourceTag.html">ResourceTag</a>. ',
        ),
      ),
    ]),
    ResourceTagKeys: v.intersect([
      ResourceTagKeyListSchema,
      v.pipe(
        v.any(),
        v.description(
          "A list of tag keys associated with tags that need to be removed from the resource. If you specify a tag key that doesn't exist, it's ignored. Although the maximum number of array members is 200, user-tag maximum is 50. The remaining are reserved for Amazon Web Services use. ",
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'UntagResourceRequest' }),
)

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateAnomalyMonitorResponseSchema = v.pipe(
  v.object({
    MonitorArn: v.intersect([
      GenericStringSchema,
      v.pipe(v.any(), v.description('A cost anomaly monitor ARN. ')),
    ]),
  }),
  v.metadata({ ref: 'UpdateAnomalyMonitorResponse' }),
)

export type UpdateAnomalyMonitorResponse = v.InferOutput<typeof UpdateAnomalyMonitorResponseSchema>

export const UpdateAnomalyMonitorRequestSchema = v.pipe(
  v.object({
    MonitorArn: v.intersect([
      GenericStringSchema,
      v.pipe(v.any(), v.description('Cost anomaly monitor Amazon Resource Names (ARNs). ')),
    ]),
    MonitorName: v.optional(
      v.intersect([
        GenericStringSchema,
        v.pipe(v.any(), v.description('The new name for the cost anomaly monitor. ')),
      ]),
    ),
  }),
  v.metadata({ ref: 'UpdateAnomalyMonitorRequest' }),
)

export type UpdateAnomalyMonitorRequest = v.InferOutput<typeof UpdateAnomalyMonitorRequestSchema>

export const UpdateAnomalySubscriptionResponseSchema = v.pipe(
  v.object({
    SubscriptionArn: v.intersect([
      GenericStringSchema,
      v.pipe(v.any(), v.description('A cost anomaly subscription ARN. ')),
    ]),
  }),
  v.metadata({ ref: 'UpdateAnomalySubscriptionResponse' }),
)

export type UpdateAnomalySubscriptionResponse = v.InferOutput<
  typeof UpdateAnomalySubscriptionResponseSchema
>

export const UpdateAnomalySubscriptionRequestSchema = v.pipe(
  v.object({
    SubscriptionArn: v.intersect([
      GenericStringSchema,
      v.pipe(v.any(), v.description('A cost anomaly subscription Amazon Resource Name (ARN). ')),
    ]),
    Threshold: v.optional(
      v.intersect([
        NullableNonNegativeDoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>(deprecated)</p> <p>The update to the threshold value for receiving notifications. </p> <p>This field has been deprecated. To update a threshold, use ThresholdExpression. Continued use of Threshold will be treated as shorthand syntax for a ThresholdExpression.</p>Threshold has been deprecated in favor of ThresholdExpression',
          ),
          v.metadata({ deprecated: true }),
        ),
      ]),
    ),
    Frequency: v.optional(
      v.intersect([
        AnomalySubscriptionFrequencySchema,
        v.pipe(
          v.any(),
          v.description(
            'The update to the frequency value that subscribers receive notifications. ',
          ),
        ),
      ]),
    ),
    MonitorArnList: v.optional(
      v.intersect([
        MonitorArnListSchema,
        v.pipe(v.any(), v.description('A list of cost anomaly monitor ARNs. ')),
      ]),
    ),
    Subscribers: v.optional(
      v.intersect([
        SubscribersSchema,
        v.pipe(v.any(), v.description('The update to the subscriber list. ')),
      ]),
    ),
    SubscriptionName: v.optional(
      v.intersect([
        GenericStringSchema,
        v.pipe(v.any(), v.description('The new name of the subscription. ')),
      ]),
    ),
    ThresholdExpression: v.optional(
      v.intersect([
        ExpressionSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The update to the <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_Expression.html">Expression</a> object used to specify the anomalies that you want to generate alerts for. This supports dimensions and nested expressions. The supported dimensions are <code>ANOMALY_TOTAL_IMPACT_ABSOLUTE</code> and <code>ANOMALY_TOTAL_IMPACT_PERCENTAGE</code>. The supported nested expression types are <code>AND</code> and <code>OR</code>. The match option <code>GREATER_THAN_OR_EQUAL</code> is required. Values must be numbers between 0 and 10,000,000,000.</p> <p>The following are examples of valid ThresholdExpressions:</p> <ul> <li> <p>Absolute threshold: <code>{ "Dimensions": { "Key": "ANOMALY_TOTAL_IMPACT_ABSOLUTE", "MatchOptions": [ "GREATER_THAN_OR_EQUAL" ], "Values": [ "100" ] } }</code> </p> </li> <li> <p>Percentage threshold: <code>{ "Dimensions": { "Key": "ANOMALY_TOTAL_IMPACT_PERCENTAGE", "MatchOptions": [ "GREATER_THAN_OR_EQUAL" ], "Values": [ "100" ] } }</code> </p> </li> <li> <p> <code>AND</code> two thresholds together: <code>{ "And": [ { "Dimensions": { "Key": "ANOMALY_TOTAL_IMPACT_ABSOLUTE", "MatchOptions": [ "GREATER_THAN_OR_EQUAL" ], "Values": [ "100" ] } }, { "Dimensions": { "Key": "ANOMALY_TOTAL_IMPACT_PERCENTAGE", "MatchOptions": [ "GREATER_THAN_OR_EQUAL" ], "Values": [ "100" ] } } ] }</code> </p> </li> <li> <p> <code>OR</code> two thresholds together: <code>{ "Or": [ { "Dimensions": { "Key": "ANOMALY_TOTAL_IMPACT_ABSOLUTE", "MatchOptions": [ "GREATER_THAN_OR_EQUAL" ], "Values": [ "100" ] } }, { "Dimensions": { "Key": "ANOMALY_TOTAL_IMPACT_PERCENTAGE", "MatchOptions": [ "GREATER_THAN_OR_EQUAL" ], "Values": [ "100" ] } } ] }</code> </p> </li> </ul>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'UpdateAnomalySubscriptionRequest' }),
)

export type UpdateAnomalySubscriptionRequest = v.InferOutput<
  typeof UpdateAnomalySubscriptionRequestSchema
>

export const ErrorMessageSchema = v.pipe(v.string(), v.metadata({ ref: 'ErrorMessage' }))

export type ErrorMessage = v.InferOutput<typeof ErrorMessageSchema>

export const UpdateCostAllocationTagsStatusErrorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        TagKey: v.intersect([
          TagKeySchema,
          v.pipe(v.any(), v.description('The key for the cost allocation tag. ')),
        ]),
        Code: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description('An error code representing why the action failed on this entry. '),
          ),
        ]),
        Message: v.intersect([
          ErrorMessageSchema,
          v.pipe(
            v.any(),
            v.description('A message explaining why the action failed on this entry. '),
          ),
        ]),
      }),
    ),
    v.description(
      "Gives a detailed description of the result of an action. It's on each cost allocation tag entry in the request. ",
    ),
  ),
  v.metadata({ ref: 'UpdateCostAllocationTagsStatusError' }),
)

export type UpdateCostAllocationTagsStatusError = v.InferOutput<
  typeof UpdateCostAllocationTagsStatusErrorSchema
>

export const UpdateCostAllocationTagsStatusErrorsSchema = v.pipe(
  v.pipe(v.array(UpdateCostAllocationTagsStatusErrorSchema), v.minLength(0), v.maxLength(20)),
  v.metadata({ ref: 'UpdateCostAllocationTagsStatusErrors' }),
)

export type UpdateCostAllocationTagsStatusErrors = v.InferOutput<
  typeof UpdateCostAllocationTagsStatusErrorsSchema
>

export const UpdateCostAllocationTagsStatusResponseSchema = v.pipe(
  v.partial(
    v.object({
      Errors: v.intersect([
        UpdateCostAllocationTagsStatusErrorsSchema,
        v.pipe(
          v.any(),
          v.description(
            "A list of <code>UpdateCostAllocationTagsStatusError</code> objects with error details about each cost allocation tag that can't be updated. If there's no failure, an empty array returns. ",
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateCostAllocationTagsStatusResponse' }),
)

export type UpdateCostAllocationTagsStatusResponse = v.InferOutput<
  typeof UpdateCostAllocationTagsStatusResponseSchema
>

export const CostAllocationTagStatusEntrySchema = v.pipe(
  v.pipe(
    v.object({
      TagKey: v.intersect([
        TagKeySchema,
        v.pipe(v.any(), v.description('The key for the cost allocation tag. ')),
      ]),
      Status: v.intersect([
        CostAllocationTagStatusSchema,
        v.pipe(v.any(), v.description('The status of a cost allocation tag. ')),
      ]),
    }),
    v.description(
      'The cost allocation tag status. The status of a key can either be active or inactive. ',
    ),
  ),
  v.metadata({ ref: 'CostAllocationTagStatusEntry' }),
)

export type CostAllocationTagStatusEntry = v.InferOutput<typeof CostAllocationTagStatusEntrySchema>

export const CostAllocationTagStatusListSchema = v.pipe(
  v.pipe(v.array(CostAllocationTagStatusEntrySchema), v.minLength(1), v.maxLength(20)),
  v.metadata({ ref: 'CostAllocationTagStatusList' }),
)

export type CostAllocationTagStatusList = v.InferOutput<typeof CostAllocationTagStatusListSchema>

export const UpdateCostAllocationTagsStatusRequestSchema = v.pipe(
  v.object({
    CostAllocationTagsStatus: v.intersect([
      CostAllocationTagStatusListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The list of <code>CostAllocationTagStatusEntry</code> objects that are used to update cost allocation tags status for this request. ',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'UpdateCostAllocationTagsStatusRequest' }),
)

export type UpdateCostAllocationTagsStatusRequest = v.InferOutput<
  typeof UpdateCostAllocationTagsStatusRequestSchema
>

export const UpdateCostCategoryDefinitionResponseSchema = v.pipe(
  v.partial(
    v.object({
      CostCategoryArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The unique identifier for your Cost Category. ')),
      ]),
      EffectiveStart: v.intersect([
        ZonedDateTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            "The Cost Category's effective start date. It can only be a billing start date (first day of the month).",
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateCostCategoryDefinitionResponse' }),
)

export type UpdateCostCategoryDefinitionResponse = v.InferOutput<
  typeof UpdateCostCategoryDefinitionResponseSchema
>

export const UpdateCostCategoryDefinitionRequestSchema = v.pipe(
  v.object({
    CostCategoryArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The unique identifier for your Cost Category.')),
    ]),
    EffectiveStart: v.optional(
      v.intersect([
        ZonedDateTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            "The Cost Category's effective start date. It can only be a billing start date (first day of the month). If the date isn't provided, it's the first day of the current month. Dates can't be before the previous twelve months, or in the future.",
          ),
        ),
      ]),
    ),
    RuleVersion: CostCategoryRuleVersionSchema,
    Rules: v.intersect([
      CostCategoryRulesListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The <code>Expression</code> object used to categorize costs. For more information, see <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_CostCategoryRule.html">CostCategoryRule </a>. ',
        ),
      ),
    ]),
    DefaultValue: v.optional(CostCategoryValueSchema),
    SplitChargeRules: v.optional(
      v.intersect([
        CostCategorySplitChargeRulesListSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The split charge rules used to allocate your charges between your Cost Category values. ',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'UpdateCostCategoryDefinitionRequest' }),
)

export type UpdateCostCategoryDefinitionRequest = v.InferOutput<
  typeof UpdateCostCategoryDefinitionRequestSchema
>

export const AttributeTypeSchema = v.pipe(v.string(), v.metadata({ ref: 'AttributeType' }))

export type AttributeType = v.InferOutput<typeof AttributeTypeSchema>

export const XAmzContentSha256ParamsSchema = resolver(v.string())
export const XAmzDateParamsSchema = resolver(v.string())
export const XAmzAlgorithmParamsSchema = resolver(v.string())
export const XAmzCredentialParamsSchema = resolver(v.string())
export const XAmzSecurityTokenParamsSchema = resolver(v.string())
export const XAmzSignatureParamsSchema = resolver(v.string())
export const XAmzSignedHeadersParamsSchema = resolver(v.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
