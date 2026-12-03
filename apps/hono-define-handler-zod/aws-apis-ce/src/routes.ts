import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const GenericStringSchema = z
  .string()
  .regex(/[\S\s]*/)
  .min(0)
  .max(1024)

export type GenericString = z.infer<typeof GenericStringSchema>

export const CreateAnomalyMonitorResponseSchema = z.object({
  MonitorArn: z.intersection(
    GenericStringSchema,
    z
      .any()
      .meta({
        description: 'The unique identifier of your newly created cost anomaly detection monitor.',
      }),
  ),
})

export type CreateAnomalyMonitorResponse = z.infer<typeof CreateAnomalyMonitorResponseSchema>

export const YearMonthDaySchema = z
  .string()
  .regex(/(\d{4}-\d{2}-\d{2})(T\d{2}:\d{2}:\d{2}Z)?/)
  .min(0)
  .max(40)

export type YearMonthDay = z.infer<typeof YearMonthDaySchema>

export const MonitorTypeSchema = z.enum(['DIMENSIONAL', 'CUSTOM'])

export type MonitorType = z.infer<typeof MonitorTypeSchema>

export const MonitorDimensionSchema = z.literal('SERVICE')

export type MonitorDimension = z.infer<typeof MonitorDimensionSchema>

export const DimensionSchema = z.enum([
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
])

export type Dimension = z.infer<typeof DimensionSchema>

export const ValueSchema = z
  .string()
  .regex(/[\S\s]*/)
  .min(0)
  .max(1024)

export type Value = z.infer<typeof ValueSchema>

export const ValuesSchema = z.array(ValueSchema)

export type Values = z.infer<typeof ValuesSchema>

export const MatchOptionSchema = z.enum([
  'EQUALS',
  'ABSENT',
  'STARTS_WITH',
  'ENDS_WITH',
  'CONTAINS',
  'CASE_SENSITIVE',
  'CASE_INSENSITIVE',
  'GREATER_THAN_OR_EQUAL',
])

export type MatchOption = z.infer<typeof MatchOptionSchema>

export const MatchOptionsSchema = z.array(MatchOptionSchema)

export type MatchOptions = z.infer<typeof MatchOptionsSchema>

export const DimensionValuesSchema = z
  .object({
    Key: z
      .intersection(
        DimensionSchema,
        z
          .any()
          .meta({
            description:
              '<p>The names of the metadata types that you can use to filter and group your results. For example, <code>AZ</code> returns a list of Availability Zones.</p> <p>Not all dimensions are supported in each API. Refer to the documentation for each specific API to see what is supported.</p> <p> <code>LINK_ACCOUNT_NAME</code> and <code>SERVICE_CODE</code> can only be used in <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_CostCategoryRule.html">CostCategoryRule</a>.</p> <p> <code>ANOMALY_TOTAL_IMPACT_ABSOLUTE</code> and <code>ANOMALY_TOTAL_IMPACT_PERCENTAGE</code> can only be used in <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_AnomalySubscription.html">AnomalySubscriptions</a>.</p>',
          }),
      )
      .exactOptional(),
    Values: z
      .intersection(
        ValuesSchema,
        z
          .any()
          .meta({
            description:
              'The metadata values that you can use to filter and group your results. You can use <code>GetDimensionValues</code> to find specific values.',
          }),
      )
      .exactOptional(),
    MatchOptions: z
      .intersection(
        MatchOptionsSchema,
        z
          .any()
          .meta({
            description:
              '<p>The match options that you can use to filter your results.</p> <p> <code>MatchOptions</code> is only applicable for actions related to Cost Category and Anomaly Subscriptions. Refer to the documentation for each specific API to see what is supported.</p> <p>The default values for <code>MatchOptions</code> are <code>EQUALS</code> and <code>CASE_SENSITIVE</code>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The metadata that you can use to filter and group your results. You can use <code>GetDimensionValues</code> to find specific values.',
  })

export type DimensionValues = z.infer<typeof DimensionValuesSchema>

export const TagKeySchema = z
  .string()
  .regex(/[\S\s]*/)
  .min(0)
  .max(1024)

export type TagKey = z.infer<typeof TagKeySchema>

export const TagValuesSchema = z
  .object({
    Key: z
      .intersection(TagKeySchema, z.any().meta({ description: 'The key for the tag.' }))
      .exactOptional(),
    Values: z
      .intersection(ValuesSchema, z.any().meta({ description: 'The specific value of the tag.' }))
      .exactOptional(),
    MatchOptions: z
      .intersection(
        MatchOptionsSchema,
        z
          .any()
          .meta({
            description:
              'The match options that you can use to filter your results. <code>MatchOptions</code> is only applicable for actions related to Cost Category. The default values for <code>MatchOptions</code> are <code>EQUALS</code> and <code>CASE_SENSITIVE</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "<p>The values that are available for a tag.</p> <p>If <code>Values</code> and <code>Key</code> aren't specified, the <code>ABSENT</code> <code>MatchOption</code> is applied to all tags. That is, it's filtered on resources with no tags.</p> <p>If <code>Key</code> is provided and <code>Values</code> isn't specified, the <code>ABSENT</code> <code>MatchOption</code> is applied to the tag <code>Key</code> only. That is, it's filtered on resources without the given tag key.</p>",
  })

export type TagValues = z.infer<typeof TagValuesSchema>

export const CostCategoryNameSchema = z
  .string()
  .min(1)
  .max(50)
  .meta({ description: 'The unique name of the Cost Category.' })

export type CostCategoryName = z.infer<typeof CostCategoryNameSchema>

export const CostCategoryValuesSchema = z
  .object({
    Key: CostCategoryNameSchema.exactOptional(),
    Values: z
      .intersection(
        ValuesSchema,
        z.any().meta({ description: 'The specific value of the Cost Category.' }),
      )
      .exactOptional(),
    MatchOptions: z
      .intersection(
        MatchOptionsSchema,
        z
          .any()
          .meta({
            description:
              'The match options that you can use to filter your results. MatchOptions is only applicable for actions related to cost category. The default values for <code>MatchOptions</code> is <code>EQUALS</code> and <code>CASE_SENSITIVE</code>. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "<p>The Cost Categories values used for filtering the costs.</p> <p>If <code>Values</code> and <code>Key</code> are not specified, the <code>ABSENT</code> <code>MatchOption</code> is applied to all Cost Categories. That is, it filters on resources that aren't mapped to any Cost Categories.</p> <p>If <code>Values</code> is provided and <code>Key</code> isn't specified, the <code>ABSENT</code> <code>MatchOption</code> is applied to the Cost Categories <code>Key</code> only. That is, it filters on resources without the given Cost Categories key.</p>",
  })

export type CostCategoryValues = z.infer<typeof CostCategoryValuesSchema>

type ExpressionType = {
  Or?: z.infer<typeof ExpressionsSchema> & { [key: string]: unknown }
  And?: z.infer<typeof ExpressionsSchema> & { [key: string]: unknown }
  Not?: ExpressionType & { [key: string]: unknown }
  Dimensions?: z.infer<typeof DimensionValuesSchema> & { [key: string]: unknown }
  Tags?: z.infer<typeof TagValuesSchema> & { [key: string]: unknown }
  CostCategories?: z.infer<typeof CostCategoryValuesSchema> & { [key: string]: unknown }
}

export const ExpressionSchema: z.ZodType<ExpressionType> = z
  .object({
    Or: z
      .intersection(
        z.lazy(() => ExpressionsSchema),
        z
          .any()
          .meta({ description: 'Return results that match either <code>Dimension</code> object.' }),
      )
      .exactOptional(),
    And: z
      .intersection(
        z.lazy(() => ExpressionsSchema),
        z
          .any()
          .meta({ description: 'Return results that match both <code>Dimension</code> objects.' }),
      )
      .exactOptional(),
    Not: z
      .intersection(
        z.lazy(() => ExpressionSchema),
        z
          .any()
          .meta({
            description: "Return results that don't match a <code>Dimension</code> object.",
          }),
      )
      .exactOptional(),
    Dimensions: z
      .intersection(
        DimensionValuesSchema,
        z
          .any()
          .meta({
            description: 'The specific <code>Dimension</code> to use for <code>Expression</code>.',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagValuesSchema,
        z
          .any()
          .meta({
            description: 'The specific <code>Tag</code> to use for <code>Expression</code>.',
          }),
      )
      .exactOptional(),
    CostCategories: z
      .intersection(
        CostCategoryValuesSchema,
        z
          .any()
          .meta({ description: "The filter that's based on <code>CostCategory</code> values." }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Use <code>Expression</code> to filter in various Cost Explorer APIs.</p> <p>Not all <code>Expression</code> types are supported in each API. Refer to the documentation for each specific API to see what is supported.</p> <p>There are two patterns:</p> <ul> <li> <p>Simple dimension values.</p> <ul> <li> <p>There are three types of simple dimension values: <code>CostCategories</code>, <code>Tags</code>, and <code>Dimensions</code>.</p> <ul> <li> <p>Specify the <code>CostCategories</code> field to define a filter that acts on Cost Categories.</p> </li> <li> <p>Specify the <code>Tags</code> field to define a filter that acts on Cost Allocation Tags.</p> </li> <li> <p>Specify the <code>Dimensions</code> field to define a filter that acts on the <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_DimensionValues.html"> <code>DimensionValues</code> </a>.</p> </li> </ul> </li> <li> <p>For each filter type, you can set the dimension name and values for the filters that you plan to use.</p> <ul> <li> <p>For example, you can filter for <code>REGION==us-east-1 OR REGION==us-west-1</code>. For <code>GetRightsizingRecommendation</code>, the Region is a full name (for example, <code>REGION==US East (N. Virginia)</code>.</p> </li> <li> <p>The corresponding <code>Expression</code> for this example is as follows: <code>{ "Dimensions": { "Key": "REGION", "Values": [ "us-east-1", “us-west-1” ] } }</code> </p> </li> <li> <p>As shown in the previous example, lists of dimension values are combined with <code>OR</code> when applying the filter.</p> </li> </ul> </li> <li> <p>You can also set different match options to further control how the filter behaves. Not all APIs support match options. Refer to the documentation for each specific API to see what is supported.</p> <ul> <li> <p>For example, you can filter for linked account names that start with “a”.</p> </li> <li> <p>The corresponding <code>Expression</code> for this example is as follows: <code>{ "Dimensions": { "Key": "LINKED_ACCOUNT_NAME", "MatchOptions": [ "STARTS_WITH" ], "Values": [ "a" ] } }</code> </p> </li> </ul> </li> </ul> </li> <li> <p>Compound <code>Expression</code> types with logical operations.</p> <ul> <li> <p>You can use multiple <code>Expression</code> types and the logical operators <code>AND/OR/NOT</code> to create a list of one or more <code>Expression</code> objects. By doing this, you can filter by more advanced options.</p> </li> <li> <p>For example, you can filter by <code>((REGION == us-east-1 OR REGION == us-west-1) OR (TAG.Type == Type1)) AND (USAGE_TYPE != DataTransfer)</code>.</p> </li> <li> <p>The corresponding <code>Expression</code> for this example is as follows: <code>{ "And": [ {"Or": [ {"Dimensions": { "Key": "REGION", "Values": [ "us-east-1", "us-west-1" ] }}, {"Tags": { "Key": "TagName", "Values": ["Value1"] } } ]}, {"Not": {"Dimensions": { "Key": "USAGE_TYPE", "Values": ["DataTransfer"] }}} ] } </code> </p> </li> </ul> <note> <p>Because each <code>Expression</code> can have only one operator, the service returns an error if more than one is specified. The following example shows an <code>Expression</code> object that creates an error: <code> { "And": [ ... ], "Dimensions": { "Key": "USAGE_TYPE", "Values": [ "DataTransfer" ] } } </code> </p> <p>The following is an example of the corresponding error message: <code>"Expression has more than one roots. Only one root operator is allowed for each expression: And, Or, Not, Dimensions, Tags, CostCategories"</code> </p> </note> </li> </ul> <note> <p>For the <code>GetRightsizingRecommendation</code> action, a combination of OR and NOT isn\'t supported. OR isn\'t supported between different dimensions, or dimensions and tags. NOT operators aren\'t supported. Dimensions are also limited to <code>LINKED_ACCOUNT</code>, <code>REGION</code>, or <code>RIGHTSIZING_TYPE</code>.</p> <p>For the <code>GetReservationPurchaseRecommendation</code> action, only NOT is supported. AND and OR aren\'t supported. Dimensions are limited to <code>LINKED_ACCOUNT</code>.</p> </note>',
  })

export type Expression = z.infer<typeof ExpressionSchema>

type ExpressionsType = z.infer<typeof ExpressionSchema>[]

export const ExpressionsSchema: z.ZodType<ExpressionsType> = z.array(z.lazy(() => ExpressionSchema))

export type Expressions = z.infer<typeof ExpressionsSchema>

export const NonNegativeIntegerSchema = z.int().min(0)

export type NonNegativeInteger = z.infer<typeof NonNegativeIntegerSchema>

export const AnomalyMonitorSchema = z
  .object({
    MonitorArn: z
      .intersection(
        GenericStringSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) value. ' }),
      )
      .exactOptional(),
    MonitorName: z.intersection(
      GenericStringSchema,
      z.any().meta({ description: 'The name of the monitor. ' }),
    ),
    CreationDate: z
      .intersection(
        YearMonthDaySchema,
        z.any().meta({ description: 'The date when the monitor was created. ' }),
      )
      .exactOptional(),
    LastUpdatedDate: z
      .intersection(
        YearMonthDaySchema,
        z.any().meta({ description: 'The date when the monitor was last updated. ' }),
      )
      .exactOptional(),
    LastEvaluatedDate: z
      .intersection(
        YearMonthDaySchema,
        z.any().meta({ description: 'The date when the monitor last evaluated for anomalies. ' }),
      )
      .exactOptional(),
    MonitorType: z.intersection(
      MonitorTypeSchema,
      z.any().meta({ description: 'The possible type values. ' }),
    ),
    MonitorDimension: z
      .intersection(
        MonitorDimensionSchema,
        z.any().meta({ description: 'The dimensions to evaluate. ' }),
      )
      .exactOptional(),
    MonitorSpecification: ExpressionSchema.exactOptional(),
    DimensionalValueCount: z
      .intersection(
        NonNegativeIntegerSchema,
        z.any().meta({ description: 'The value for evaluated dimensions. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "This object continuously inspects your account's cost data for anomalies. It's based on <code>MonitorType</code> and <code>MonitorSpecification</code>. The content consists of detailed metadata and the current status of the monitor object. ",
  })

export type AnomalyMonitor = z.infer<typeof AnomalyMonitorSchema>

export const ResourceTagKeySchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .min(1)
  .max(128)

export type ResourceTagKey = z.infer<typeof ResourceTagKeySchema>

export const ResourceTagValueSchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .min(0)
  .max(256)

export type ResourceTagValue = z.infer<typeof ResourceTagValueSchema>

export const ResourceTagSchema = z
  .object({
    Key: z.intersection(
      ResourceTagKeySchema,
      z.any().meta({ description: "The key that's associated with the tag. " }),
    ),
    Value: z.intersection(
      ResourceTagValueSchema,
      z.any().meta({ description: "The value that's associated with the tag. " }),
    ),
  })
  .meta({
    description:
      '<p>The tag structure that contains a tag key and value. </p> <note> <p>Tagging is supported only for the following Cost Explorer resource types: <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_AnomalyMonitor.html"> <code>AnomalyMonitor</code> </a>, <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_AnomalySubscription.html"> <code>AnomalySubscription</code> </a>, <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_CostCategory.html"> <code>CostCategory</code> </a>.</p> </note>',
  })

export type ResourceTag = z.infer<typeof ResourceTagSchema>

export const ResourceTagListSchema = z.array(ResourceTagSchema).min(0).max(200)

export type ResourceTagList = z.infer<typeof ResourceTagListSchema>

export const CreateAnomalyMonitorRequestSchema = z.object({
  AnomalyMonitor: z.intersection(
    AnomalyMonitorSchema,
    z
      .any()
      .meta({ description: 'The cost anomaly detection monitor object that you want to create.' }),
  ),
  ResourceTags: z
    .intersection(
      ResourceTagListSchema,
      z
        .any()
        .meta({
          description:
            '<p>An optional list of tags to associate with the specified <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_AnomalyMonitor.html"> <code>AnomalyMonitor</code> </a>. You can use resource tags to control access to your <code>monitor</code> using IAM policies.</p> <p>Each tag consists of a key and a value, and each key must be unique for the resource. The following restrictions apply to resource tags:</p> <ul> <li> <p>Although the maximum number of array members is 200, you can assign a maximum of 50 user-tags to one resource. The remaining are reserved for Amazon Web Services use</p> </li> <li> <p>The maximum length of a key is 128 characters</p> </li> <li> <p>The maximum length of a value is 256 characters</p> </li> <li> <p>Keys and values can only contain alphanumeric characters, spaces, and any of the following: <code>_.:/=+@-</code> </p> </li> <li> <p>Keys and values are case sensitive</p> </li> <li> <p>Keys and values are trimmed for any leading or trailing whitespaces</p> </li> <li> <p>Don’t use <code>aws:</code> as a prefix for your keys. This prefix is reserved for Amazon Web Services use</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type CreateAnomalyMonitorRequest = z.infer<typeof CreateAnomalyMonitorRequestSchema>

export const LimitExceededExceptionSchema = z.any()

export type LimitExceededException = z.infer<typeof LimitExceededExceptionSchema>

export const CreateAnomalySubscriptionResponseSchema = z.object({
  SubscriptionArn: z.intersection(
    GenericStringSchema,
    z
      .any()
      .meta({
        description: 'The unique identifier of your newly created cost anomaly subscription. ',
      }),
  ),
})

export type CreateAnomalySubscriptionResponse = z.infer<
  typeof CreateAnomalySubscriptionResponseSchema
>

export const ArnSchema = z
  .string()
  .regex(/arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:[-a-zA-Z0-9\/:_]+/)
  .min(20)
  .max(2048)

export type Arn = z.infer<typeof ArnSchema>

export const MonitorArnListSchema = z.array(ArnSchema)

export type MonitorArnList = z.infer<typeof MonitorArnListSchema>

export const SubscriberAddressSchema = z
  .string()
  .regex(
    /(^[a-zA-Z0-9.!#$%&'*+=?^_‘{|}~-]+@[a-zA-Z0-9_-]+(\.[a-zA-Z0-9_-]+)+$)|(^arn:(aws[a-zA-Z-]*):sns:[a-zA-Z0-9-]+:[0-9]{12}:[a-zA-Z0-9_-]+(\.fifo)?$)/,
  )
  .min(6)
  .max(302)

export type SubscriberAddress = z.infer<typeof SubscriberAddressSchema>

export const SubscriberTypeSchema = z.enum(['EMAIL', 'SNS'])

export type SubscriberType = z.infer<typeof SubscriberTypeSchema>

export const SubscriberStatusSchema = z.enum(['CONFIRMED', 'DECLINED'])

export type SubscriberStatus = z.infer<typeof SubscriberStatusSchema>

export const SubscriberSchema = z
  .object({
    Address: z
      .intersection(
        SubscriberAddressSchema,
        z
          .any()
          .meta({
            description:
              'The email address or SNS Amazon Resource Name (ARN). This depends on the <code>Type</code>. ',
          }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        SubscriberTypeSchema,
        z.any().meta({ description: 'The notification delivery channel. ' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        SubscriberStatusSchema,
        z.any().meta({ description: 'Indicates if the subscriber accepts the notifications. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The recipient of <code>AnomalySubscription</code> notifications. ' })

export type Subscriber = z.infer<typeof SubscriberSchema>

export const SubscribersSchema = z.array(SubscriberSchema)

export type Subscribers = z.infer<typeof SubscribersSchema>

export const NullableNonNegativeDoubleSchema = z.number().min(0)

export type NullableNonNegativeDouble = z.infer<typeof NullableNonNegativeDoubleSchema>

export const AnomalySubscriptionFrequencySchema = z.enum(['DAILY', 'IMMEDIATE', 'WEEKLY'])

export type AnomalySubscriptionFrequency = z.infer<typeof AnomalySubscriptionFrequencySchema>

export const AnomalySubscriptionSchema = z
  .object({
    SubscriptionArn: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description: 'The <code>AnomalySubscription</code> Amazon Resource Name (ARN). ',
          }),
      )
      .exactOptional(),
    AccountId: z
      .intersection(
        GenericStringSchema,
        z.any().meta({ description: 'Your unique account identifier. ' }),
      )
      .exactOptional(),
    MonitorArnList: z.intersection(
      MonitorArnListSchema,
      z.any().meta({ description: 'A list of cost anomaly monitors. ' }),
    ),
    Subscribers: z.intersection(
      SubscribersSchema,
      z.any().meta({ description: 'A list of subscribers to notify. ' }),
    ),
    Threshold: z
      .intersection(
        NullableNonNegativeDoubleSchema,
        z
          .any()
          .meta({
            description:
              '<p>(deprecated)</p> <p>The dollar value that triggers a notification if the threshold is exceeded. </p> <p>This field has been deprecated. To specify a threshold, use ThresholdExpression. Continued use of Threshold will be treated as shorthand syntax for a ThresholdExpression.</p> <p>One of Threshold or ThresholdExpression is required for this resource.</p>Threshold has been deprecated in favor of ThresholdExpression',
            deprecated: true,
          }),
      )
      .exactOptional(),
    Frequency: z.intersection(
      AnomalySubscriptionFrequencySchema,
      z.any().meta({ description: 'The frequency that anomaly reports are sent over email. ' }),
    ),
    SubscriptionName: z.intersection(
      GenericStringSchema,
      z.any().meta({ description: 'The name for the subscription. ' }),
    ),
    ThresholdExpression: z
      .intersection(
        ExpressionSchema,
        z
          .any()
          .meta({
            description:
              '<p>An <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_Expression.html">Expression</a> object used to specify the anomalies that you want to generate alerts for. This supports dimensions and nested expressions. The supported dimensions are <code>ANOMALY_TOTAL_IMPACT_ABSOLUTE</code> and <code>ANOMALY_TOTAL_IMPACT_PERCENTAGE</code>. The supported nested expression types are <code>AND</code> and <code>OR</code>. The match option <code>GREATER_THAN_OR_EQUAL</code> is required. Values must be numbers between 0 and 10,000,000,000.</p> <p>One of Threshold or ThresholdExpression is required for this resource.</p> <p>The following are examples of valid ThresholdExpressions:</p> <ul> <li> <p>Absolute threshold: <code>{ "Dimensions": { "Key": "ANOMALY_TOTAL_IMPACT_ABSOLUTE", "MatchOptions": [ "GREATER_THAN_OR_EQUAL" ], "Values": [ "100" ] } }</code> </p> </li> <li> <p>Percentage threshold: <code>{ "Dimensions": { "Key": "ANOMALY_TOTAL_IMPACT_PERCENTAGE", "MatchOptions": [ "GREATER_THAN_OR_EQUAL" ], "Values": [ "100" ] } }</code> </p> </li> <li> <p> <code>AND</code> two thresholds together: <code>{ "And": [ { "Dimensions": { "Key": "ANOMALY_TOTAL_IMPACT_ABSOLUTE", "MatchOptions": [ "GREATER_THAN_OR_EQUAL" ], "Values": [ "100" ] } }, { "Dimensions": { "Key": "ANOMALY_TOTAL_IMPACT_PERCENTAGE", "MatchOptions": [ "GREATER_THAN_OR_EQUAL" ], "Values": [ "100" ] } } ] }</code> </p> </li> <li> <p> <code>OR</code> two thresholds together: <code>{ "Or": [ { "Dimensions": { "Key": "ANOMALY_TOTAL_IMPACT_ABSOLUTE", "MatchOptions": [ "GREATER_THAN_OR_EQUAL" ], "Values": [ "100" ] } }, { "Dimensions": { "Key": "ANOMALY_TOTAL_IMPACT_PERCENTAGE", "MatchOptions": [ "GREATER_THAN_OR_EQUAL" ], "Values": [ "100" ] } } ] }</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The association between a monitor, threshold, and list of subscribers used to deliver notifications about anomalies detected by a monitor that exceeds a threshold. The content consists of the detailed metadata and the current status of the <code>AnomalySubscription</code> object. ',
  })

export type AnomalySubscription = z.infer<typeof AnomalySubscriptionSchema>

export const CreateAnomalySubscriptionRequestSchema = z.object({
  AnomalySubscription: z.intersection(
    AnomalySubscriptionSchema,
    z.any().meta({ description: 'The cost anomaly subscription object that you want to create. ' }),
  ),
  ResourceTags: z
    .intersection(
      ResourceTagListSchema,
      z
        .any()
        .meta({
          description:
            '<p>An optional list of tags to associate with the specified <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_AnomalySubscription.html"> <code>AnomalySubscription</code> </a>. You can use resource tags to control access to your <code>subscription</code> using IAM policies.</p> <p>Each tag consists of a key and a value, and each key must be unique for the resource. The following restrictions apply to resource tags:</p> <ul> <li> <p>Although the maximum number of array members is 200, you can assign a maximum of 50 user-tags to one resource. The remaining are reserved for Amazon Web Services use</p> </li> <li> <p>The maximum length of a key is 128 characters</p> </li> <li> <p>The maximum length of a value is 256 characters</p> </li> <li> <p>Keys and values can only contain alphanumeric characters, spaces, and any of the following: <code>_.:/=+@-</code> </p> </li> <li> <p>Keys and values are case sensitive</p> </li> <li> <p>Keys and values are trimmed for any leading or trailing whitespaces</p> </li> <li> <p>Don’t use <code>aws:</code> as a prefix for your keys. This prefix is reserved for Amazon Web Services use</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type CreateAnomalySubscriptionRequest = z.infer<
  typeof CreateAnomalySubscriptionRequestSchema
>

export const UnknownMonitorExceptionSchema = z.any()

export type UnknownMonitorException = z.infer<typeof UnknownMonitorExceptionSchema>

export const ZonedDateTimeSchema = z
  .string()
  .regex(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(([+-]\d\d:\d\d)|Z)$/)
  .min(20)
  .max(25)
  .meta({ description: 'The period of time that you want the usage and costs for.' })

export type ZonedDateTime = z.infer<typeof ZonedDateTimeSchema>

export const CreateCostCategoryDefinitionResponseSchema = z.object({
  CostCategoryArn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The unique identifier for your newly created Cost Category. ' }),
    )
    .exactOptional(),
  EffectiveStart: z
    .intersection(
      ZonedDateTimeSchema,
      z
        .any()
        .meta({
          description:
            "The Cost Category's effective start date. It can only be a billing start date (first day of the month).",
        }),
    )
    .exactOptional(),
})

export type CreateCostCategoryDefinitionResponse = z.infer<
  typeof CreateCostCategoryDefinitionResponseSchema
>

export const CostCategoryRuleVersionSchema = z
  .literal('CostCategoryExpression.v1')
  .meta({ description: 'The rule schema version in this particular Cost Category.' })

export type CostCategoryRuleVersion = z.infer<typeof CostCategoryRuleVersionSchema>

export const CostCategoryValueSchema = z
  .string()
  .min(1)
  .max(50)
  .meta({ description: 'The default value for the cost category.' })

export type CostCategoryValue = z.infer<typeof CostCategoryValueSchema>

export const CostCategoryInheritedValueDimensionNameSchema = z.enum(['LINKED_ACCOUNT_NAME', 'TAG'])

export type CostCategoryInheritedValueDimensionName = z.infer<
  typeof CostCategoryInheritedValueDimensionNameSchema
>

export const CostCategoryInheritedValueDimensionSchema = z
  .object({
    DimensionName: z
      .intersection(
        CostCategoryInheritedValueDimensionNameSchema,
        z
          .any()
          .meta({
            description:
              "<p>The name of the dimension that's used to group costs.</p> <p>If you specify <code>LINKED_ACCOUNT_NAME</code>, the cost category value is based on account name. If you specify <code>TAG</code>, the cost category value is based on the value of the specified tag key.</p>",
          }),
      )
      .exactOptional(),
    DimensionKey: z
      .intersection(
        GenericStringSchema,
        z.any().meta({ description: 'The key to extract cost category values.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "When you create or update a cost category, you can define the <code>CostCategoryRule</code> rule type as <code>INHERITED_VALUE</code>. This rule type adds the flexibility to define a rule that dynamically inherits the cost category value from the dimension value that's defined by <code>CostCategoryInheritedValueDimension</code>. For example, suppose that you want to dynamically group costs that are based on the value of a specific tag key. First, choose an inherited value rule type, and then choose the tag dimension and specify the tag key to use.",
  })

export type CostCategoryInheritedValueDimension = z.infer<
  typeof CostCategoryInheritedValueDimensionSchema
>

export const CostCategoryRuleTypeSchema = z.enum(['REGULAR', 'INHERITED_VALUE'])

export type CostCategoryRuleType = z.infer<typeof CostCategoryRuleTypeSchema>

export const CostCategoryRuleSchema = z
  .object({
    Value: CostCategoryValueSchema.exactOptional(),
    Rule: z
      .intersection(
        ExpressionSchema,
        z
          .any()
          .meta({
            description:
              '<p>An <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_Expression.html">Expression</a> object used to categorize costs. This supports dimensions, tags, and nested expressions. Currently the only dimensions supported are <code>LINKED_ACCOUNT</code>, <code>SERVICE_CODE</code>, <code>RECORD_TYPE</code>, and <code>LINKED_ACCOUNT_NAME</code>.</p> <p>Root level <code>OR</code> isn\'t supported. We recommend that you create a separate rule instead.</p> <p> <code>RECORD_TYPE</code> is a dimension used for Cost Explorer APIs, and is also supported for Cost Category expressions. This dimension uses different terms, depending on whether you\'re using the console or API/JSON editor. For a detailed comparison, see <a href="https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/manage-cost-categories.html#cost-categories-terms">Term Comparisons</a> in the <i>Billing and Cost Management User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    InheritedValue: z
      .intersection(
        CostCategoryInheritedValueDimensionSchema,
        z
          .any()
          .meta({
            description:
              'The value the line item is categorized as if the line item contains the matched dimension.',
          }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        CostCategoryRuleTypeSchema,
        z
          .any()
          .meta({
            description:
              "You can define the <code>CostCategoryRule</code> rule type as either <code>REGULAR</code> or <code>INHERITED_VALUE</code>. The <code>INHERITED_VALUE</code> rule type adds the flexibility to define a rule that dynamically inherits the cost category value. This value is from the dimension value that's defined by <code>CostCategoryInheritedValueDimension</code>. For example, suppose that you want to costs to be dynamically grouped based on the value of a specific tag key. First, choose an inherited value rule type, and then choose the tag dimension and specify the tag key to use.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Rules are processed in order. If there are multiple rules that match the line item, then the first rule to match is used to determine that Cost Category value.',
  })

export type CostCategoryRule = z.infer<typeof CostCategoryRuleSchema>

export const CostCategoryRulesListSchema = z.array(CostCategoryRuleSchema).min(1).max(500)

export type CostCategoryRulesList = z.infer<typeof CostCategoryRulesListSchema>

export const CostCategorySplitChargeRuleTargetsListSchema = z
  .array(GenericStringSchema)
  .min(1)
  .max(500)

export type CostCategorySplitChargeRuleTargetsList = z.infer<
  typeof CostCategorySplitChargeRuleTargetsListSchema
>

export const CostCategorySplitChargeMethodSchema = z.enum(['FIXED', 'PROPORTIONAL', 'EVEN'])

export type CostCategorySplitChargeMethod = z.infer<typeof CostCategorySplitChargeMethodSchema>

export const CostCategorySplitChargeRuleParameterTypeSchema = z.literal('ALLOCATION_PERCENTAGES')

export type CostCategorySplitChargeRuleParameterType = z.infer<
  typeof CostCategorySplitChargeRuleParameterTypeSchema
>

export const CostCategorySplitChargeRuleParameterValuesListSchema = z
  .array(GenericStringSchema)
  .min(1)
  .max(500)

export type CostCategorySplitChargeRuleParameterValuesList = z.infer<
  typeof CostCategorySplitChargeRuleParameterValuesListSchema
>

export const CostCategorySplitChargeRuleParameterSchema = z
  .object({
    Type: z.intersection(
      CostCategorySplitChargeRuleParameterTypeSchema,
      z.any().meta({ description: 'The parameter type. ' }),
    ),
    Values: z.intersection(
      CostCategorySplitChargeRuleParameterValuesListSchema,
      z.any().meta({ description: 'The parameter values. ' }),
    ),
  })
  .meta({ description: 'The parameters for a split charge method. ' })

export type CostCategorySplitChargeRuleParameter = z.infer<
  typeof CostCategorySplitChargeRuleParameterSchema
>

export const CostCategorySplitChargeRuleParametersListSchema = z
  .array(CostCategorySplitChargeRuleParameterSchema)
  .min(1)
  .max(10)

export type CostCategorySplitChargeRuleParametersList = z.infer<
  typeof CostCategorySplitChargeRuleParametersListSchema
>

export const CostCategorySplitChargeRuleSchema = z
  .object({
    Source: z.intersection(
      GenericStringSchema,
      z
        .any()
        .meta({
          description:
            "The Cost Category value that you want to split. That value can't be used as a source or a target in other split charge rules. To indicate uncategorized costs, you can use an empty string as the source.",
        }),
    ),
    Targets: z.intersection(
      CostCategorySplitChargeRuleTargetsListSchema,
      z
        .any()
        .meta({
          description:
            "The Cost Category values that you want to split costs across. These values can't be used as a source in other split charge rules. ",
        }),
    ),
    Method: z.intersection(
      CostCategorySplitChargeMethodSchema,
      z
        .any()
        .meta({
          description:
            "<p>The method that's used to define how to split your source costs across your targets. </p> <p> <code>Proportional</code> - Allocates charges across your targets based on the proportional weighted cost of each target.</p> <p> <code>Fixed</code> - Allocates charges across your targets based on your defined allocation percentage.</p> <p>&gt;<code>Even</code> - Allocates costs evenly across all targets.</p>",
        }),
    ),
    Parameters: z
      .intersection(
        CostCategorySplitChargeRuleParametersListSchema,
        z
          .any()
          .meta({
            description:
              'The parameters for a split charge method. This is only required for the <code>FIXED</code> method. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Use the split charge rule to split the cost of one Cost Category value across several other target values. ',
  })

export type CostCategorySplitChargeRule = z.infer<typeof CostCategorySplitChargeRuleSchema>

export const CostCategorySplitChargeRulesListSchema = z
  .array(CostCategorySplitChargeRuleSchema)
  .min(1)
  .max(10)

export type CostCategorySplitChargeRulesList = z.infer<
  typeof CostCategorySplitChargeRulesListSchema
>

export const CreateCostCategoryDefinitionRequestSchema = z.object({
  Name: CostCategoryNameSchema,
  EffectiveStart: z
    .intersection(
      ZonedDateTimeSchema,
      z
        .any()
        .meta({
          description:
            "The Cost Category's effective start date. It can only be a billing start date (first day of the month). If the date isn't provided, it's the first day of the current month. Dates can't be before the previous twelve months, or in the future.",
        }),
    )
    .exactOptional(),
  RuleVersion: CostCategoryRuleVersionSchema,
  Rules: z.intersection(
    CostCategoryRulesListSchema,
    z
      .any()
      .meta({
        description:
          'The Cost Category rules used to categorize costs. For more information, see <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_CostCategoryRule.html">CostCategoryRule</a>.',
      }),
  ),
  DefaultValue: CostCategoryValueSchema.exactOptional(),
  SplitChargeRules: z
    .intersection(
      CostCategorySplitChargeRulesListSchema,
      z
        .any()
        .meta({
          description:
            ' The split charge rules used to allocate your charges between your Cost Category values. ',
        }),
    )
    .exactOptional(),
  ResourceTags: z
    .intersection(
      ResourceTagListSchema,
      z
        .any()
        .meta({
          description:
            '<p>An optional list of tags to associate with the specified <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_CostCategory.html"> <code>CostCategory</code> </a>. You can use resource tags to control access to your <code>cost category</code> using IAM policies.</p> <p>Each tag consists of a key and a value, and each key must be unique for the resource. The following restrictions apply to resource tags:</p> <ul> <li> <p>Although the maximum number of array members is 200, you can assign a maximum of 50 user-tags to one resource. The remaining are reserved for Amazon Web Services use</p> </li> <li> <p>The maximum length of a key is 128 characters</p> </li> <li> <p>The maximum length of a value is 256 characters</p> </li> <li> <p>Keys and values can only contain alphanumeric characters, spaces, and any of the following: <code>_.:/=+@-</code> </p> </li> <li> <p>Keys and values are case sensitive</p> </li> <li> <p>Keys and values are trimmed for any leading or trailing whitespaces</p> </li> <li> <p>Don’t use <code>aws:</code> as a prefix for your keys. This prefix is reserved for Amazon Web Services use</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type CreateCostCategoryDefinitionRequest = z.infer<
  typeof CreateCostCategoryDefinitionRequestSchema
>

export const ServiceQuotaExceededExceptionSchema = z.any()

export type ServiceQuotaExceededException = z.infer<typeof ServiceQuotaExceededExceptionSchema>

export const DeleteAnomalyMonitorResponseSchema = z.object({})

export type DeleteAnomalyMonitorResponse = z.infer<typeof DeleteAnomalyMonitorResponseSchema>

export const DeleteAnomalyMonitorRequestSchema = z.object({
  MonitorArn: z.intersection(
    GenericStringSchema,
    z
      .any()
      .meta({
        description: 'The unique identifier of the cost anomaly monitor that you want to delete. ',
      }),
  ),
})

export type DeleteAnomalyMonitorRequest = z.infer<typeof DeleteAnomalyMonitorRequestSchema>

export const DeleteAnomalySubscriptionResponseSchema = z.object({})

export type DeleteAnomalySubscriptionResponse = z.infer<
  typeof DeleteAnomalySubscriptionResponseSchema
>

export const DeleteAnomalySubscriptionRequestSchema = z.object({
  SubscriptionArn: z.intersection(
    GenericStringSchema,
    z
      .any()
      .meta({
        description:
          'The unique identifier of the cost anomaly subscription that you want to delete. ',
      }),
  ),
})

export type DeleteAnomalySubscriptionRequest = z.infer<
  typeof DeleteAnomalySubscriptionRequestSchema
>

export const UnknownSubscriptionExceptionSchema = z.any()

export type UnknownSubscriptionException = z.infer<typeof UnknownSubscriptionExceptionSchema>

export const DeleteCostCategoryDefinitionResponseSchema = z.object({
  CostCategoryArn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The unique identifier for your Cost Category. ' }),
    )
    .exactOptional(),
  EffectiveEnd: z
    .intersection(
      ZonedDateTimeSchema,
      z
        .any()
        .meta({
          description:
            'The effective end date of the Cost Category as a result of deleting it. No costs after this date is categorized by the deleted Cost Category. ',
        }),
    )
    .exactOptional(),
})

export type DeleteCostCategoryDefinitionResponse = z.infer<
  typeof DeleteCostCategoryDefinitionResponseSchema
>

export const DeleteCostCategoryDefinitionRequestSchema = z.object({
  CostCategoryArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The unique identifier for your Cost Category. ' }),
  ),
})

export type DeleteCostCategoryDefinitionRequest = z.infer<
  typeof DeleteCostCategoryDefinitionRequestSchema
>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const CostCategoryStatusComponentSchema = z.literal('COST_EXPLORER')

export type CostCategoryStatusComponent = z.infer<typeof CostCategoryStatusComponentSchema>

export const CostCategoryStatusSchema = z.enum(['PROCESSING', 'APPLIED'])

export type CostCategoryStatus = z.infer<typeof CostCategoryStatusSchema>

export const CostCategoryProcessingStatusSchema = z
  .object({
    Component: z
      .intersection(
        CostCategoryStatusComponentSchema,
        z.any().meta({ description: 'The Cost Management product name of the applied status. ' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        CostCategoryStatusSchema,
        z.any().meta({ description: 'The process status for a specific cost category. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The list of processing statuses for Cost Management products for a specific cost category. ',
  })

export type CostCategoryProcessingStatus = z.infer<typeof CostCategoryProcessingStatusSchema>

export const CostCategoryProcessingStatusListSchema = z.array(CostCategoryProcessingStatusSchema)

export type CostCategoryProcessingStatusList = z.infer<
  typeof CostCategoryProcessingStatusListSchema
>

export const CostCategorySchema = z
  .object({
    CostCategoryArn: z.intersection(
      ArnSchema,
      z.any().meta({ description: 'The unique identifier for your Cost Category. ' }),
    ),
    EffectiveStart: z.intersection(
      ZonedDateTimeSchema,
      z.any().meta({ description: 'The effective start date of your Cost Category.' }),
    ),
    EffectiveEnd: z
      .intersection(
        ZonedDateTimeSchema,
        z.any().meta({ description: 'The effective end date of your Cost Category.' }),
      )
      .exactOptional(),
    Name: CostCategoryNameSchema,
    RuleVersion: CostCategoryRuleVersionSchema,
    Rules: z.intersection(
      CostCategoryRulesListSchema,
      z
        .any()
        .meta({
          description:
            'The rules are processed in order. If there are multiple rules that match the line item, then the first rule to match is used to determine that Cost Category value. ',
        }),
    ),
    SplitChargeRules: z
      .intersection(
        CostCategorySplitChargeRulesListSchema,
        z
          .any()
          .meta({
            description:
              ' The split charge rules that are used to allocate your charges between your Cost Category values. ',
          }),
      )
      .exactOptional(),
    ProcessingStatus: z
      .intersection(
        CostCategoryProcessingStatusListSchema,
        z
          .any()
          .meta({
            description:
              'The list of processing statuses for Cost Management products for a specific cost category. ',
          }),
      )
      .exactOptional(),
    DefaultValue: CostCategoryValueSchema.exactOptional(),
  })
  .meta({
    description:
      'The structure of Cost Categories. This includes detailed metadata and the set of rules for the <code>CostCategory</code> object.',
  })

export type CostCategory = z.infer<typeof CostCategorySchema>

export const DescribeCostCategoryDefinitionResponseSchema = z.object({
  CostCategory: CostCategorySchema.exactOptional(),
})

export type DescribeCostCategoryDefinitionResponse = z.infer<
  typeof DescribeCostCategoryDefinitionResponseSchema
>

export const DescribeCostCategoryDefinitionRequestSchema = z.object({
  CostCategoryArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The unique identifier for your Cost Category. ' }),
  ),
  EffectiveOn: z
    .intersection(
      ZonedDateTimeSchema,
      z.any().meta({ description: 'The date when the Cost Category was effective. ' }),
    )
    .exactOptional(),
})

export type DescribeCostCategoryDefinitionRequest = z.infer<
  typeof DescribeCostCategoryDefinitionRequestSchema
>

export const RootCauseSchema = z
  .object({
    Service: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description: "The Amazon Web Service name that's associated with the cost anomaly. ",
          }),
      )
      .exactOptional(),
    Region: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description: "The Amazon Web Services Region that's associated with the cost anomaly. ",
          }),
      )
      .exactOptional(),
    LinkedAccount: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description: "The member account value that's associated with the cost anomaly. ",
          }),
      )
      .exactOptional(),
    UsageType: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              "The <code>UsageType</code> value that's associated with the cost anomaly. ",
          }),
      )
      .exactOptional(),
    LinkedAccountName: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description: "The member account name value that's associated with the cost anomaly.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The combination of Amazon Web Service, linked account, linked account name, Region, and usage type where a cost anomaly is observed. The linked account name will only be available when the account name can be identified.',
  })

export type RootCause = z.infer<typeof RootCauseSchema>

export const RootCausesSchema = z.array(RootCauseSchema)

export type RootCauses = z.infer<typeof RootCausesSchema>

export const GenericDoubleSchema = z.number()

export type GenericDouble = z.infer<typeof GenericDoubleSchema>

export const AnomalyScoreSchema = z
  .object({
    MaxScore: z.intersection(
      GenericDoubleSchema,
      z
        .any()
        .meta({
          description:
            "The maximum score that's observed during the <code>AnomalyDateInterval</code>. ",
        }),
    ),
    CurrentScore: z.intersection(
      GenericDoubleSchema,
      z.any().meta({ description: 'The last observed score. ' }),
    ),
  })
  .meta({
    description: "Quantifies the anomaly. The higher score means that it's more anomalous. ",
  })

export type AnomalyScore = z.infer<typeof AnomalyScoreSchema>

export const ImpactSchema = z
  .object({
    MaxImpact: z.intersection(
      GenericDoubleSchema,
      z.any().meta({ description: "The maximum dollar value that's observed for an anomaly." }),
    ),
    TotalImpact: z
      .intersection(
        GenericDoubleSchema,
        z
          .any()
          .meta({
            description:
              'The cumulative dollar difference between the total actual spend and total expected spend. It is calculated as <code>TotalActualSpend - TotalExpectedSpend</code>.',
          }),
      )
      .exactOptional(),
    TotalActualSpend: z
      .intersection(
        NullableNonNegativeDoubleSchema,
        z
          .any()
          .meta({
            description: 'The cumulative dollar amount that was actually spent during the anomaly.',
          }),
      )
      .exactOptional(),
    TotalExpectedSpend: z
      .intersection(
        NullableNonNegativeDoubleSchema,
        z
          .any()
          .meta({
            description:
              'The cumulative dollar amount that was expected to be spent during the anomaly. It is calculated using advanced machine learning models to determine the typical spending pattern based on historical data for a customer.',
          }),
      )
      .exactOptional(),
    TotalImpactPercentage: z
      .intersection(
        NullableNonNegativeDoubleSchema,
        z
          .any()
          .meta({
            description:
              'The cumulative percentage difference between the total actual spend and total expected spend. It is calculated as <code>(TotalImpact / TotalExpectedSpend) * 100</code>. When <code>TotalExpectedSpend</code> is zero, this field is omitted. Expected spend can be zero in situations such as when you start to use a service for the first time.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The dollar value of the anomaly. ' })

export type Impact = z.infer<typeof ImpactSchema>

export const AnomalyFeedbackTypeSchema = z.enum(['YES', 'NO', 'PLANNED_ACTIVITY'])

export type AnomalyFeedbackType = z.infer<typeof AnomalyFeedbackTypeSchema>

export const AnomalySchema = z
  .object({
    AnomalyId: z.intersection(
      GenericStringSchema,
      z.any().meta({ description: 'The unique identifier for the anomaly. ' }),
    ),
    AnomalyStartDate: z
      .intersection(
        YearMonthDaySchema,
        z.any().meta({ description: 'The first day the anomaly is detected. ' }),
      )
      .exactOptional(),
    AnomalyEndDate: z
      .intersection(
        YearMonthDaySchema,
        z.any().meta({ description: 'The last day the anomaly is detected. ' }),
      )
      .exactOptional(),
    DimensionValue: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              'The dimension for the anomaly (for example, an Amazon Web Service in a service monitor). ',
          }),
      )
      .exactOptional(),
    RootCauses: z
      .intersection(
        RootCausesSchema,
        z.any().meta({ description: 'The list of identified root causes for the anomaly. ' }),
      )
      .exactOptional(),
    AnomalyScore: z.intersection(
      AnomalyScoreSchema,
      z.any().meta({ description: 'The latest and maximum score for the anomaly. ' }),
    ),
    Impact: z.intersection(
      ImpactSchema,
      z.any().meta({ description: 'The dollar impact for the anomaly. ' }),
    ),
    MonitorArn: z.intersection(
      GenericStringSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) for the cost monitor that generated this anomaly. ',
        }),
    ),
    Feedback: z
      .intersection(
        AnomalyFeedbackTypeSchema,
        z.any().meta({ description: 'The feedback value. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An unusual cost pattern. This consists of the detailed metadata and the current status of the anomaly object. ',
  })

export type Anomaly = z.infer<typeof AnomalySchema>

export const AnomaliesSchema = z.array(AnomalySchema)

export type Anomalies = z.infer<typeof AnomaliesSchema>

export const NextPageTokenSchema = z
  .string()
  .regex(/[\S\s]*/)
  .min(0)
  .max(8192)

export type NextPageToken = z.infer<typeof NextPageTokenSchema>

export const GetAnomaliesResponseSchema = z.object({
  Anomalies: z.intersection(
    AnomaliesSchema,
    z.any().meta({ description: 'A list of cost anomalies. ' }),
  ),
  NextPageToken: z
    .intersection(
      NextPageTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to retrieve the next set of results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size. ',
        }),
    )
    .exactOptional(),
})

export type GetAnomaliesResponse = z.infer<typeof GetAnomaliesResponseSchema>

export const AnomalyDateIntervalSchema = z
  .object({
    StartDate: z.intersection(
      YearMonthDaySchema,
      z.any().meta({ description: 'The first date an anomaly was observed. ' }),
    ),
    EndDate: z
      .intersection(
        YearMonthDaySchema,
        z.any().meta({ description: 'The last date an anomaly was observed. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The time period for an anomaly. ' })

export type AnomalyDateInterval = z.infer<typeof AnomalyDateIntervalSchema>

export const NumericOperatorSchema = z.enum([
  'EQUAL',
  'GREATER_THAN_OR_EQUAL',
  'LESS_THAN_OR_EQUAL',
  'GREATER_THAN',
  'LESS_THAN',
  'BETWEEN',
])

export type NumericOperator = z.infer<typeof NumericOperatorSchema>

export const TotalImpactFilterSchema = z
  .object({
    NumericOperator: z.intersection(
      NumericOperatorSchema,
      z.any().meta({ description: "The comparing value that's used in the filter. " }),
    ),
    StartValue: z.intersection(
      GenericDoubleSchema,
      z.any().meta({ description: "The lower bound dollar value that's used in the filter. " }),
    ),
    EndValue: z
      .intersection(
        GenericDoubleSchema,
        z.any().meta({ description: "The upper bound dollar value that's used in the filter. " }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Filters cost anomalies based on the total impact. ' })

export type TotalImpactFilter = z.infer<typeof TotalImpactFilterSchema>

export const PageSizeSchema = z.int()

export type PageSize = z.infer<typeof PageSizeSchema>

export const GetAnomaliesRequestSchema = z.object({
  MonitorArn: z
    .intersection(
      GenericStringSchema,
      z
        .any()
        .meta({
          description:
            'Retrieves all of the cost anomalies detected for a specific cost anomaly monitor Amazon Resource Name (ARN). ',
        }),
    )
    .exactOptional(),
  DateInterval: z.intersection(
    AnomalyDateIntervalSchema,
    z
      .any()
      .meta({
        description:
          'Assigns the start and end dates for retrieving cost anomalies. The returned anomaly object will have an <code>AnomalyEndDate</code> in the specified time range. ',
      }),
  ),
  Feedback: z
    .intersection(
      AnomalyFeedbackTypeSchema,
      z
        .any()
        .meta({
          description: 'Filters anomaly results by the feedback field on the anomaly object. ',
        }),
    )
    .exactOptional(),
  TotalImpact: z
    .intersection(
      TotalImpactFilterSchema,
      z
        .any()
        .meta({
          description:
            'Filters anomaly results by the total impact field on the anomaly object. For example, you can filter anomalies <code>GREATER_THAN 200.00</code> to retrieve anomalies, with an estimated dollar impact greater than 200. ',
        }),
    )
    .exactOptional(),
  NextPageToken: z
    .intersection(
      NextPageTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to retrieve the next set of results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size. ',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      PageSizeSchema,
      z.any().meta({ description: 'The number of entries a paginated response contains. ' }),
    )
    .exactOptional(),
})

export type GetAnomaliesRequest = z.infer<typeof GetAnomaliesRequestSchema>

export const InvalidNextTokenExceptionSchema = z.any()

export type InvalidNextTokenException = z.infer<typeof InvalidNextTokenExceptionSchema>

export const AnomalyMonitorsSchema = z.array(AnomalyMonitorSchema)

export type AnomalyMonitors = z.infer<typeof AnomalyMonitorsSchema>

export const GetAnomalyMonitorsResponseSchema = z.object({
  AnomalyMonitors: z.intersection(
    AnomalyMonitorsSchema,
    z
      .any()
      .meta({
        description:
          'A list of cost anomaly monitors that includes the detailed metadata for each monitor. ',
      }),
  ),
  NextPageToken: z
    .intersection(
      NextPageTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to retrieve the next set of results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size. ',
        }),
    )
    .exactOptional(),
})

export type GetAnomalyMonitorsResponse = z.infer<typeof GetAnomalyMonitorsResponseSchema>

export const GetAnomalyMonitorsRequestSchema = z.object({
  MonitorArnList: z
    .intersection(
      ValuesSchema,
      z.any().meta({ description: 'A list of cost anomaly monitor ARNs. ' }),
    )
    .exactOptional(),
  NextPageToken: z
    .intersection(
      NextPageTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to retrieve the next set of results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size. ',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      PageSizeSchema,
      z.any().meta({ description: 'The number of entries that a paginated response contains. ' }),
    )
    .exactOptional(),
})

export type GetAnomalyMonitorsRequest = z.infer<typeof GetAnomalyMonitorsRequestSchema>

export const AnomalySubscriptionsSchema = z.array(AnomalySubscriptionSchema)

export type AnomalySubscriptions = z.infer<typeof AnomalySubscriptionsSchema>

export const GetAnomalySubscriptionsResponseSchema = z.object({
  AnomalySubscriptions: z.intersection(
    AnomalySubscriptionsSchema,
    z
      .any()
      .meta({
        description:
          'A list of cost anomaly subscriptions that includes the detailed metadata for each one. ',
      }),
  ),
  NextPageToken: z
    .intersection(
      NextPageTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to retrieve the next set of results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size. ',
        }),
    )
    .exactOptional(),
})

export type GetAnomalySubscriptionsResponse = z.infer<typeof GetAnomalySubscriptionsResponseSchema>

export const GetAnomalySubscriptionsRequestSchema = z.object({
  SubscriptionArnList: z
    .intersection(
      ValuesSchema,
      z.any().meta({ description: 'A list of cost anomaly subscription ARNs. ' }),
    )
    .exactOptional(),
  MonitorArn: z
    .intersection(GenericStringSchema, z.any().meta({ description: 'Cost anomaly monitor ARNs. ' }))
    .exactOptional(),
  NextPageToken: z
    .intersection(
      NextPageTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to retrieve the next set of results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size. ',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      PageSizeSchema,
      z.any().meta({ description: 'The number of entries a paginated response contains. ' }),
    )
    .exactOptional(),
})

export type GetAnomalySubscriptionsRequest = z.infer<typeof GetAnomalySubscriptionsRequestSchema>

export const GroupDefinitionTypeSchema = z.enum(['DIMENSION', 'TAG', 'COST_CATEGORY'])

export type GroupDefinitionType = z.infer<typeof GroupDefinitionTypeSchema>

export const GroupDefinitionKeySchema = z
  .string()
  .regex(/[\S\s]*/)
  .min(0)
  .max(1024)

export type GroupDefinitionKey = z.infer<typeof GroupDefinitionKeySchema>

export const GroupDefinitionSchema = z
  .object({
    Type: z
      .intersection(
        GroupDefinitionTypeSchema,
        z.any().meta({ description: 'The string that represents the type of group.' }),
      )
      .exactOptional(),
    Key: z
      .intersection(
        GroupDefinitionKeySchema,
        z.any().meta({ description: 'The string that represents a key for a specified group.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a group when you specify a group by criteria or in the response to a query with a specific grouping.',
  })

export type GroupDefinition = z.infer<typeof GroupDefinitionSchema>

export const GroupDefinitionsSchema = z.array(GroupDefinitionSchema)

export type GroupDefinitions = z.infer<typeof GroupDefinitionsSchema>

export const DateIntervalSchema = z
  .object({
    Start: z.intersection(
      YearMonthDaySchema,
      z
        .any()
        .meta({
          description:
            'The beginning of the time period. The start date is inclusive. For example, if <code>start</code> is <code>2017-01-01</code>, Amazon Web Services retrieves cost and usage data starting at <code>2017-01-01</code> up to the end date. The start date must be equal to or no later than the current date to avoid a validation error.',
        }),
    ),
    End: z.intersection(
      YearMonthDaySchema,
      z
        .any()
        .meta({
          description:
            'The end of the time period. The end date is exclusive. For example, if <code>end</code> is <code>2017-05-01</code>, Amazon Web Services retrieves cost and usage data from the start date up to, but not including, <code>2017-05-01</code>.',
        }),
    ),
  })
  .meta({ description: 'The time period of the request. ' })

export type DateInterval = z.infer<typeof DateIntervalSchema>

export const MetricAmountSchema = z.string()

export type MetricAmount = z.infer<typeof MetricAmountSchema>

export const MetricUnitSchema = z.string()

export type MetricUnit = z.infer<typeof MetricUnitSchema>

export const MetricValueSchema = z
  .object({
    Amount: z
      .intersection(
        MetricAmountSchema,
        z.any().meta({ description: 'The actual number that represents the metric.' }),
      )
      .exactOptional(),
    Unit: z
      .intersection(
        MetricUnitSchema,
        z.any().meta({ description: 'The unit that the metric is given in.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The aggregated value for a metric.' })

export type MetricValue = z.infer<typeof MetricValueSchema>

export const MetricsSchema = z.record(z.string(), MetricValueSchema)

export type Metrics = z.infer<typeof MetricsSchema>

export const KeySchema = z.string()

export type Key = z.infer<typeof KeySchema>

export const KeysSchema = z.array(KeySchema)

export type Keys = z.infer<typeof KeysSchema>

export const GroupSchema = z
  .object({
    Keys: z
      .intersection(
        KeysSchema,
        z.any().meta({ description: 'The keys that are included in this group.' }),
      )
      .exactOptional(),
    Metrics: z
      .intersection(
        MetricsSchema,
        z.any().meta({ description: 'The metrics that are included in this group.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'One level of grouped data in the results.' })

export type Group = z.infer<typeof GroupSchema>

export const GroupsSchema = z.array(GroupSchema)

export type Groups = z.infer<typeof GroupsSchema>

export const EstimatedSchema = z.boolean()

export type Estimated = z.infer<typeof EstimatedSchema>

export const ResultByTimeSchema = z
  .object({
    TimePeriod: z
      .intersection(
        DateIntervalSchema,
        z.any().meta({ description: 'The time period that the result covers.' }),
      )
      .exactOptional(),
    Total: z
      .intersection(
        MetricsSchema,
        z
          .any()
          .meta({
            description: 'The total amount of cost or usage accrued during the time period.',
          }),
      )
      .exactOptional(),
    Groups: z
      .intersection(
        GroupsSchema,
        z.any().meta({ description: 'The groups that this time period includes.' }),
      )
      .exactOptional(),
    Estimated: z
      .intersection(
        EstimatedSchema,
        z.any().meta({ description: 'Determines whether the result is estimated.' }),
      )
      .exactOptional(),
  })
  .meta({ description: "The result that's associated with a time period." })

export type ResultByTime = z.infer<typeof ResultByTimeSchema>

export const ResultsByTimeSchema = z.array(ResultByTimeSchema)

export type ResultsByTime = z.infer<typeof ResultsByTimeSchema>

export const AttributeValueSchema = z.string()

export type AttributeValue = z.infer<typeof AttributeValueSchema>

export const AttributesSchema = z.record(z.string(), AttributeValueSchema)

export type Attributes = z.infer<typeof AttributesSchema>

export const DimensionValuesWithAttributesSchema = z
  .object({
    Value: z
      .intersection(
        ValueSchema,
        z.any().meta({ description: 'The value of a dimension with a specific attribute.' }),
      )
      .exactOptional(),
    Attributes: z
      .intersection(
        AttributesSchema,
        z
          .any()
          .meta({
            description: 'The attribute that applies to a specific <code>Dimension</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The metadata of a specific type that you can use to filter and group your results. You can use <code>GetDimensionValues</code> to find specific values.',
  })

export type DimensionValuesWithAttributes = z.infer<typeof DimensionValuesWithAttributesSchema>

export const DimensionValuesWithAttributesListSchema = z.array(DimensionValuesWithAttributesSchema)

export type DimensionValuesWithAttributesList = z.infer<
  typeof DimensionValuesWithAttributesListSchema
>

export const GetCostAndUsageResponseSchema = z.object({
  NextPageToken: z
    .intersection(
      NextPageTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of retrievable results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size.',
        }),
    )
    .exactOptional(),
  GroupDefinitions: z
    .intersection(
      GroupDefinitionsSchema,
      z
        .any()
        .meta({
          description:
            'The groups that are specified by the <code>Filter</code> or <code>GroupBy</code> parameters in the request.',
        }),
    )
    .exactOptional(),
  ResultsByTime: z
    .intersection(
      ResultsByTimeSchema,
      z
        .any()
        .meta({ description: "The time period that's covered by the results in the response." }),
    )
    .exactOptional(),
  DimensionValueAttributes: z
    .intersection(
      DimensionValuesWithAttributesListSchema,
      z
        .any()
        .meta({
          description:
            'The attributes that apply to a specific dimension value. For example, if the value is a linked account, the attribute is that account name.',
        }),
    )
    .exactOptional(),
})

export type GetCostAndUsageResponse = z.infer<typeof GetCostAndUsageResponseSchema>

export const GranularitySchema = z.enum(['DAILY', 'MONTHLY', 'HOURLY'])

export type Granularity = z.infer<typeof GranularitySchema>

export const MetricNameSchema = z
  .string()
  .regex(/[\S\s]*/)
  .min(0)
  .max(1024)

export type MetricName = z.infer<typeof MetricNameSchema>

export const MetricNamesSchema = z.array(MetricNameSchema)

export type MetricNames = z.infer<typeof MetricNamesSchema>

export const GetCostAndUsageRequestSchema = z.object({
  TimePeriod: z.intersection(
    DateIntervalSchema,
    z
      .any()
      .meta({
        description:
          'Sets the start date and end date for retrieving Amazon Web Services costs. The start date is inclusive, but the end date is exclusive. For example, if <code>start</code> is <code>2017-01-01</code> and <code>end</code> is <code>2017-05-01</code>, then the cost and usage data is retrieved from <code>2017-01-01</code> up to and including <code>2017-04-30</code> but not including <code>2017-05-01</code>.',
      }),
  ),
  Granularity: z.intersection(
    GranularitySchema,
    z
      .any()
      .meta({
        description:
          "Sets the Amazon Web Services cost granularity to <code>MONTHLY</code> or <code>DAILY</code>, or <code>HOURLY</code>. If <code>Granularity</code> isn't set, the response object doesn't include the <code>Granularity</code>, either <code>MONTHLY</code> or <code>DAILY</code>, or <code>HOURLY</code>. ",
      }),
  ),
  Filter: z
    .intersection(
      ExpressionSchema,
      z
        .any()
        .meta({
          description:
            '<p>Filters Amazon Web Services costs by different dimensions. For example, you can specify <code>SERVICE</code> and <code>LINKED_ACCOUNT</code> and get the costs that are associated with that account\'s usage of that service. You can nest <code>Expression</code> objects to define any combination of dimension filters. For more information, see <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_Expression.html">Expression</a>. </p> <p>Valid values for <code>MatchOptions</code> for <code>Dimensions</code> are <code>EQUALS</code> and <code>CASE_SENSITIVE</code>.</p> <p>Valid values for <code>MatchOptions</code> for <code>CostCategories</code> and <code>Tags</code> are <code>EQUALS</code>, <code>ABSENT</code>, and <code>CASE_SENSITIVE</code>. Default values are <code>EQUALS</code> and <code>CASE_SENSITIVE</code>.</p>',
        }),
    )
    .exactOptional(),
  Metrics: z.intersection(
    MetricNamesSchema,
    z
      .any()
      .meta({
        description:
          '<p>Which metrics are returned in the query. For more information about blended and unblended rates, see <a href="http://aws.amazon.com/premiumsupport/knowledge-center/blended-rates-intro/">Why does the "blended" annotation appear on some line items in my bill?</a>. </p> <p>Valid values are <code>AmortizedCost</code>, <code>BlendedCost</code>, <code>NetAmortizedCost</code>, <code>NetUnblendedCost</code>, <code>NormalizedUsageAmount</code>, <code>UnblendedCost</code>, and <code>UsageQuantity</code>. </p> <note> <p>If you return the <code>UsageQuantity</code> metric, the service aggregates all usage numbers without taking into account the units. For example, if you aggregate <code>usageQuantity</code> across all of Amazon EC2, the results aren\'t meaningful because Amazon EC2 compute hours and data transfer are measured in different units (for example, hours and GB). To get more meaningful <code>UsageQuantity</code> metrics, filter by <code>UsageType</code> or <code>UsageTypeGroups</code>. </p> </note> <p> <code>Metrics</code> is required for <code>GetCostAndUsage</code> requests.</p>',
      }),
  ),
  GroupBy: z
    .intersection(
      GroupDefinitionsSchema,
      z
        .any()
        .meta({
          description:
            '<p>You can group Amazon Web Services costs using up to two different groups, either dimensions, tag keys, cost categories, or any two group by types.</p> <p>Valid values for the <code>DIMENSION</code> type are <code>AZ</code>, <code>INSTANCE_TYPE</code>, <code>LEGAL_ENTITY_NAME</code>, <code>INVOICING_ENTITY</code>, <code>LINKED_ACCOUNT</code>, <code>OPERATION</code>, <code>PLATFORM</code>, <code>PURCHASE_TYPE</code>, <code>SERVICE</code>, <code>TENANCY</code>, <code>RECORD_TYPE</code>, and <code>USAGE_TYPE</code>.</p> <p>When you group by the <code>TAG</code> type and include a valid tag key, you get all tag values, including empty strings.</p>',
        }),
    )
    .exactOptional(),
  NextPageToken: z
    .intersection(
      NextPageTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to retrieve the next set of results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size.',
        }),
    )
    .exactOptional(),
})

export type GetCostAndUsageRequest = z.infer<typeof GetCostAndUsageRequestSchema>

export const BillExpirationExceptionSchema = z.any()

export type BillExpirationException = z.infer<typeof BillExpirationExceptionSchema>

export const DataUnavailableExceptionSchema = z.any()

export type DataUnavailableException = z.infer<typeof DataUnavailableExceptionSchema>

export const RequestChangedExceptionSchema = z.any()

export type RequestChangedException = z.infer<typeof RequestChangedExceptionSchema>

export const GetCostAndUsageWithResourcesResponseSchema = z.object({
  NextPageToken: z
    .intersection(
      NextPageTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of retrievable results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size.',
        }),
    )
    .exactOptional(),
  GroupDefinitions: z
    .intersection(
      GroupDefinitionsSchema,
      z
        .any()
        .meta({
          description:
            'The groups that are specified by the <code>Filter</code> or <code>GroupBy</code> parameters in the request.',
        }),
    )
    .exactOptional(),
  ResultsByTime: z
    .intersection(
      ResultsByTimeSchema,
      z
        .any()
        .meta({ description: "The time period that's covered by the results in the response." }),
    )
    .exactOptional(),
  DimensionValueAttributes: z
    .intersection(
      DimensionValuesWithAttributesListSchema,
      z
        .any()
        .meta({
          description:
            'The attributes that apply to a specific dimension value. For example, if the value is a linked account, the attribute is that account name.',
        }),
    )
    .exactOptional(),
})

export type GetCostAndUsageWithResourcesResponse = z.infer<
  typeof GetCostAndUsageWithResourcesResponseSchema
>

export const GetCostAndUsageWithResourcesRequestSchema = z.object({
  TimePeriod: z.intersection(
    DateIntervalSchema,
    z
      .any()
      .meta({
        description:
          'Sets the start and end dates for retrieving Amazon Web Services costs. The range must be within the last 14 days (the start date cannot be earlier than 14 days ago). The start date is inclusive, but the end date is exclusive. For example, if <code>start</code> is <code>2017-01-01</code> and <code>end</code> is <code>2017-05-01</code>, then the cost and usage data is retrieved from <code>2017-01-01</code> up to and including <code>2017-04-30</code> but not including <code>2017-05-01</code>.',
      }),
  ),
  Granularity: z.intersection(
    GranularitySchema,
    z
      .any()
      .meta({
        description:
          "Sets the Amazon Web Services cost granularity to <code>MONTHLY</code>, <code>DAILY</code>, or <code>HOURLY</code>. If <code>Granularity</code> isn't set, the response object doesn't include the <code>Granularity</code>, <code>MONTHLY</code>, <code>DAILY</code>, or <code>HOURLY</code>. ",
      }),
  ),
  Filter: z.intersection(
    ExpressionSchema,
    z
      .any()
      .meta({
        description:
          '<p>Filters Amazon Web Services costs by different dimensions. For example, you can specify <code>SERVICE</code> and <code>LINKED_ACCOUNT</code> and get the costs that are associated with that account\'s usage of that service. You can nest <code>Expression</code> objects to define any combination of dimension filters. For more information, see <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_Expression.html">Expression</a>. </p> <p>The <code>GetCostAndUsageWithResources</code> operation requires that you either group by or filter by a <code>ResourceId</code>. It requires the <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_Expression.html">Expression</a> <code>"SERVICE = Amazon Elastic Compute Cloud - Compute"</code> in the filter.</p> <p>Valid values for <code>MatchOptions</code> for <code>Dimensions</code> are <code>EQUALS</code> and <code>CASE_SENSITIVE</code>.</p> <p>Valid values for <code>MatchOptions</code> for <code>CostCategories</code> and <code>Tags</code> are <code>EQUALS</code>, <code>ABSENT</code>, and <code>CASE_SENSITIVE</code>. Default values are <code>EQUALS</code> and <code>CASE_SENSITIVE</code>.</p>',
      }),
  ),
  Metrics: z
    .intersection(
      MetricNamesSchema,
      z
        .any()
        .meta({
          description:
            '<p>Which metrics are returned in the query. For more information about blended and unblended rates, see <a href="http://aws.amazon.com/premiumsupport/knowledge-center/blended-rates-intro/">Why does the "blended" annotation appear on some line items in my bill?</a>. </p> <p>Valid values are <code>AmortizedCost</code>, <code>BlendedCost</code>, <code>NetAmortizedCost</code>, <code>NetUnblendedCost</code>, <code>NormalizedUsageAmount</code>, <code>UnblendedCost</code>, and <code>UsageQuantity</code>. </p> <note> <p>If you return the <code>UsageQuantity</code> metric, the service aggregates all usage numbers without taking the units into account. For example, if you aggregate <code>usageQuantity</code> across all of Amazon EC2, the results aren\'t meaningful because Amazon EC2 compute hours and data transfer are measured in different units (for example, hour or GB). To get more meaningful <code>UsageQuantity</code> metrics, filter by <code>UsageType</code> or <code>UsageTypeGroups</code>. </p> </note> <p> <code>Metrics</code> is required for <code>GetCostAndUsageWithResources</code> requests.</p>',
        }),
    )
    .exactOptional(),
  GroupBy: z
    .intersection(
      GroupDefinitionsSchema,
      z
        .any()
        .meta({
          description:
            'You can group Amazon Web Services costs using up to two different groups: <code>DIMENSION</code>, <code>TAG</code>, <code>COST_CATEGORY</code>.',
        }),
    )
    .exactOptional(),
  NextPageToken: z
    .intersection(
      NextPageTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to retrieve the next set of results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size.',
        }),
    )
    .exactOptional(),
})

export type GetCostAndUsageWithResourcesRequest = z.infer<
  typeof GetCostAndUsageWithResourcesRequestSchema
>

export const CostCategoryNamesListSchema = z.array(CostCategoryNameSchema)

export type CostCategoryNamesList = z.infer<typeof CostCategoryNamesListSchema>

export const CostCategoryValuesListSchema = z.array(CostCategoryValueSchema)

export type CostCategoryValuesList = z.infer<typeof CostCategoryValuesListSchema>

export const GetCostCategoriesResponseSchema = z.object({
  NextPageToken: z
    .intersection(
      NextPageTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the number of objects that are still available for retrieval exceeds the quota, Amazon Web Services returns a NextPageToken value in the response. To retrieve the next batch of objects, provide the marker from the prior call in your next request.',
        }),
    )
    .exactOptional(),
  CostCategoryNames: z
    .intersection(
      CostCategoryNamesListSchema,
      z.any().meta({ description: 'The names of the Cost Categories.' }),
    )
    .exactOptional(),
  CostCategoryValues: z
    .intersection(
      CostCategoryValuesListSchema,
      z
        .any()
        .meta({
          description:
            "<p>The Cost Category values.</p> <p>If the <code>CostCategoryName</code> key isn't specified in the request, the <code>CostCategoryValues</code> fields aren't returned. </p>",
        }),
    )
    .exactOptional(),
  ReturnSize: z.intersection(
    PageSizeSchema,
    z.any().meta({ description: 'The number of objects that are returned.' }),
  ),
  TotalSize: z.intersection(
    PageSizeSchema,
    z.any().meta({ description: 'The total number of objects.' }),
  ),
})

export type GetCostCategoriesResponse = z.infer<typeof GetCostCategoriesResponseSchema>

export const SearchStringSchema = z
  .string()
  .regex(/[\S\s]*/)
  .min(0)
  .max(1024)

export type SearchString = z.infer<typeof SearchStringSchema>

export const SortDefinitionKeySchema = z
  .string()
  .regex(/[\S\s]*/)
  .min(0)
  .max(1024)

export type SortDefinitionKey = z.infer<typeof SortDefinitionKeySchema>

export const SortOrderSchema = z.enum(['ASCENDING', 'DESCENDING'])

export type SortOrder = z.infer<typeof SortOrderSchema>

export const SortDefinitionSchema = z
  .object({
    Key: z.intersection(
      SortDefinitionKeySchema,
      z.any().meta({ description: "The key that's used to sort the data." }),
    ),
    SortOrder: z
      .intersection(
        SortOrderSchema,
        z.any().meta({ description: "The order that's used to sort the data." }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The details for how to sort the data.' })

export type SortDefinition = z.infer<typeof SortDefinitionSchema>

export const SortDefinitionsSchema = z.array(SortDefinitionSchema)

export type SortDefinitions = z.infer<typeof SortDefinitionsSchema>

export const MaxResultsSchema = z.int().min(1)

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const GetCostCategoriesRequestSchema = z.object({
  SearchString: z
    .intersection(
      SearchStringSchema,
      z
        .any()
        .meta({
          description:
            "<p>The value that you want to search the filter values for.</p> <p>If you don't specify a <code>CostCategoryName</code>, <code>SearchString</code> is used to filter Cost Category names that match the <code>SearchString</code> pattern. If you specify a <code>CostCategoryName</code>, <code>SearchString</code> is used to filter Cost Category values that match the <code>SearchString</code> pattern.</p>",
        }),
    )
    .exactOptional(),
  TimePeriod: DateIntervalSchema,
  CostCategoryName: CostCategoryNameSchema.exactOptional(),
  Filter: ExpressionSchema.exactOptional(),
  SortBy: z
    .intersection(
      SortDefinitionsSchema,
      z
        .any()
        .meta({
          description:
            "<p>The value that you sort the data by.</p> <p>The key represents the cost and usage metrics. The following values are supported:</p> <ul> <li> <p> <code>BlendedCost</code> </p> </li> <li> <p> <code>UnblendedCost</code> </p> </li> <li> <p> <code>AmortizedCost</code> </p> </li> <li> <p> <code>NetAmortizedCost</code> </p> </li> <li> <p> <code>NetUnblendedCost</code> </p> </li> <li> <p> <code>UsageQuantity</code> </p> </li> <li> <p> <code>NormalizedUsageAmount</code> </p> </li> </ul> <p>The supported key values for the <code>SortOrder</code> value are <code>ASCENDING</code> and <code>DESCENDING</code>.</p> <p>When you use the <code>SortBy</code> value, the <code>NextPageToken</code> and <code>SearchString</code> key values aren't supported.</p>",
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            "<p>This field is only used when the <code>SortBy</code> value is provided in the request.</p> <p>The maximum number of objects that are returned for this request. If <code>MaxResults</code> isn't specified with the <code>SortBy</code> value, the request returns 1000 results as the default value for this parameter.</p> <p>For <code>GetCostCategories</code>, MaxResults has an upper quota of 1000.</p>",
        }),
    )
    .exactOptional(),
  NextPageToken: z
    .intersection(
      NextPageTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the number of objects that are still available for retrieval exceeds the quota, Amazon Web Services returns a NextPageToken value in the response. To retrieve the next batch of objects, provide the NextPageToken from the previous call in your next request.',
        }),
    )
    .exactOptional(),
})

export type GetCostCategoriesRequest = z.infer<typeof GetCostCategoriesRequestSchema>

export const ForecastResultSchema = z
  .object({
    TimePeriod: z
      .intersection(
        DateIntervalSchema,
        z.any().meta({ description: 'The period of time that the forecast covers.' }),
      )
      .exactOptional(),
    MeanValue: z
      .intersection(
        GenericStringSchema,
        z.any().meta({ description: 'The mean value of the forecast.' }),
      )
      .exactOptional(),
    PredictionIntervalLowerBound: z
      .intersection(
        GenericStringSchema,
        z.any().meta({ description: 'The lower limit for the prediction interval. ' }),
      )
      .exactOptional(),
    PredictionIntervalUpperBound: z
      .intersection(
        GenericStringSchema,
        z.any().meta({ description: 'The upper limit for the prediction interval. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: "The forecast that's created for your query." })

export type ForecastResult = z.infer<typeof ForecastResultSchema>

export const ForecastResultsByTimeSchema = z.array(ForecastResultSchema)

export type ForecastResultsByTime = z.infer<typeof ForecastResultsByTimeSchema>

export const GetCostForecastResponseSchema = z.object({
  Total: z
    .intersection(
      MetricValueSchema,
      z
        .any()
        .meta({
          description:
            'How much you are forecasted to spend over the forecast period, in <code>USD</code>.',
        }),
    )
    .exactOptional(),
  ForecastResultsByTime: z
    .intersection(
      ForecastResultsByTimeSchema,
      z
        .any()
        .meta({
          description:
            'The forecasts for your query, in order. For <code>DAILY</code> forecasts, this is a list of days. For <code>MONTHLY</code> forecasts, this is a list of months.',
        }),
    )
    .exactOptional(),
})

export type GetCostForecastResponse = z.infer<typeof GetCostForecastResponseSchema>

export const MetricSchema = z.enum([
  'BLENDED_COST',
  'UNBLENDED_COST',
  'AMORTIZED_COST',
  'NET_UNBLENDED_COST',
  'NET_AMORTIZED_COST',
  'USAGE_QUANTITY',
  'NORMALIZED_USAGE_AMOUNT',
])

export type Metric = z.infer<typeof MetricSchema>

export const PredictionIntervalLevelSchema = z.int().min(51).max(99)

export type PredictionIntervalLevel = z.infer<typeof PredictionIntervalLevelSchema>

export const GetCostForecastRequestSchema = z.object({
  TimePeriod: z.intersection(
    DateIntervalSchema,
    z
      .any()
      .meta({
        description:
          'The period of time that you want the forecast to cover. The start date must be equal to or no later than the current date to avoid a validation error.',
      }),
  ),
  Metric: z.intersection(
    MetricSchema,
    z
      .any()
      .meta({
        description:
          '<p>Which metric Cost Explorer uses to create your forecast. For more information about blended and unblended rates, see <a href="http://aws.amazon.com/premiumsupport/knowledge-center/blended-rates-intro/">Why does the "blended" annotation appear on some line items in my bill?</a>. </p> <p>Valid values for a <code>GetCostForecast</code> call are the following:</p> <ul> <li> <p>AMORTIZED_COST</p> </li> <li> <p>BLENDED_COST</p> </li> <li> <p>NET_AMORTIZED_COST</p> </li> <li> <p>NET_UNBLENDED_COST</p> </li> <li> <p>UNBLENDED_COST</p> </li> </ul>',
      }),
  ),
  Granularity: z.intersection(
    GranularitySchema,
    z
      .any()
      .meta({
        description:
          '<p>How granular you want the forecast to be. You can get 3 months of <code>DAILY</code> forecasts or 12 months of <code>MONTHLY</code> forecasts.</p> <p>The <code>GetCostForecast</code> operation supports only <code>DAILY</code> and <code>MONTHLY</code> granularities.</p>',
      }),
  ),
  Filter: z
    .intersection(
      ExpressionSchema,
      z
        .any()
        .meta({
          description:
            '<p>The filters that you want to use to filter your forecast. The <code>GetCostForecast</code> API supports filtering by the following dimensions:</p> <ul> <li> <p> <code>AZ</code> </p> </li> <li> <p> <code>INSTANCE_TYPE</code> </p> </li> <li> <p> <code>LINKED_ACCOUNT</code> </p> </li> <li> <p> <code>LINKED_ACCOUNT_NAME</code> </p> </li> <li> <p> <code>OPERATION</code> </p> </li> <li> <p> <code>PURCHASE_TYPE</code> </p> </li> <li> <p> <code>REGION</code> </p> </li> <li> <p> <code>SERVICE</code> </p> </li> <li> <p> <code>USAGE_TYPE</code> </p> </li> <li> <p> <code>USAGE_TYPE_GROUP</code> </p> </li> <li> <p> <code>RECORD_TYPE</code> </p> </li> <li> <p> <code>OPERATING_SYSTEM</code> </p> </li> <li> <p> <code>TENANCY</code> </p> </li> <li> <p> <code>SCOPE</code> </p> </li> <li> <p> <code>PLATFORM</code> </p> </li> <li> <p> <code>SUBSCRIPTION_ID</code> </p> </li> <li> <p> <code>LEGAL_ENTITY_NAME</code> </p> </li> <li> <p> <code>DEPLOYMENT_OPTION</code> </p> </li> <li> <p> <code>DATABASE_ENGINE</code> </p> </li> <li> <p> <code>INSTANCE_TYPE_FAMILY</code> </p> </li> <li> <p> <code>BILLING_ENTITY</code> </p> </li> <li> <p> <code>RESERVATION_ID</code> </p> </li> <li> <p> <code>SAVINGS_PLAN_ARN</code> </p> </li> </ul>',
        }),
    )
    .exactOptional(),
  PredictionIntervalLevel: z
    .intersection(
      PredictionIntervalLevelSchema,
      z
        .any()
        .meta({
          description:
            'Cost Explorer always returns the mean forecast as a single point. You can request a prediction interval around the mean by specifying a confidence level. The higher the confidence level, the more confident Cost Explorer is about the actual value falling in the prediction interval. Higher confidence levels result in wider prediction intervals.',
        }),
    )
    .exactOptional(),
})

export type GetCostForecastRequest = z.infer<typeof GetCostForecastRequestSchema>

export const GetDimensionValuesResponseSchema = z.object({
  DimensionValues: z.intersection(
    DimensionValuesWithAttributesListSchema,
    z
      .any()
      .meta({
        description:
          '<p>The filters that you used to filter your request. Some dimensions are available only for a specific context.</p> <p>If you set the context to <code>COST_AND_USAGE</code>, you can use the following dimensions for searching:</p> <ul> <li> <p>AZ - The Availability Zone. An example is <code>us-east-1a</code>.</p> </li> <li> <p>DATABASE_ENGINE - The Amazon Relational Database Service database. Examples are Aurora or MySQL.</p> </li> <li> <p>INSTANCE_TYPE - The type of Amazon EC2 instance. An example is <code>m4.xlarge</code>.</p> </li> <li> <p>LEGAL_ENTITY_NAME - The name of the organization that sells you Amazon Web Services services, such as Amazon Web Services.</p> </li> <li> <p>LINKED_ACCOUNT - The description in the attribute map that includes the full name of the member account. The value field contains the Amazon Web Services ID of the member account.</p> </li> <li> <p>OPERATING_SYSTEM - The operating system. Examples are Windows or Linux.</p> </li> <li> <p>OPERATION - The action performed. Examples include <code>RunInstance</code> and <code>CreateBucket</code>.</p> </li> <li> <p>PLATFORM - The Amazon EC2 operating system. Examples are Windows or Linux.</p> </li> <li> <p>PURCHASE_TYPE - The reservation type of the purchase to which this usage is related. Examples include On-Demand Instances and Standard Reserved Instances.</p> </li> <li> <p>SERVICE - The Amazon Web Services service such as Amazon DynamoDB.</p> </li> <li> <p>USAGE_TYPE - The type of usage. An example is DataTransfer-In-Bytes. The response for the <code>GetDimensionValues</code> operation includes a unit attribute. Examples include GB and Hrs.</p> </li> <li> <p>USAGE_TYPE_GROUP - The grouping of common usage types. An example is Amazon EC2: CloudWatch – Alarms. The response for this operation includes a unit attribute.</p> </li> <li> <p>RECORD_TYPE - The different types of charges such as RI fees, usage costs, tax refunds, and credits.</p> </li> <li> <p>RESOURCE_ID - The unique identifier of the resource. ResourceId is an opt-in feature only available for last 14 days for EC2-Compute Service. You can opt-in by enabling <code>Hourly</code> and <code>Resource Level Data</code> in Cost Management Console preferences.</p> </li> </ul> <p>If you set the context to <code>RESERVATIONS</code>, you can use the following dimensions for searching:</p> <ul> <li> <p>AZ - The Availability Zone. An example is <code>us-east-1a</code>.</p> </li> <li> <p>CACHE_ENGINE - The Amazon ElastiCache operating system. Examples are Windows or Linux.</p> </li> <li> <p>DEPLOYMENT_OPTION - The scope of Amazon Relational Database Service deployments. Valid values are <code>SingleAZ</code> and <code>MultiAZ</code>.</p> </li> <li> <p>INSTANCE_TYPE - The type of Amazon EC2 instance. An example is <code>m4.xlarge</code>.</p> </li> <li> <p>LINKED_ACCOUNT - The description in the attribute map that includes the full name of the member account. The value field contains the Amazon Web Services ID of the member account.</p> </li> <li> <p>PLATFORM - The Amazon EC2 operating system. Examples are Windows or Linux.</p> </li> <li> <p>REGION - The Amazon Web Services Region.</p> </li> <li> <p>SCOPE (Utilization only) - The scope of a Reserved Instance (RI). Values are regional or a single Availability Zone.</p> </li> <li> <p>TAG (Coverage only) - The tags that are associated with a Reserved Instance (RI).</p> </li> <li> <p>TENANCY - The tenancy of a resource. Examples are shared or dedicated.</p> </li> </ul> <p>If you set the context to <code>SAVINGS_PLANS</code>, you can use the following dimensions for searching:</p> <ul> <li> <p>SAVINGS_PLANS_TYPE - Type of Savings Plans (EC2 Instance or Compute)</p> </li> <li> <p>PAYMENT_OPTION - Payment option for the given Savings Plans (for example, All Upfront)</p> </li> <li> <p>REGION - The Amazon Web Services Region.</p> </li> <li> <p>INSTANCE_TYPE_FAMILY - The family of instances (For example, <code>m5</code>)</p> </li> <li> <p>LINKED_ACCOUNT - The description in the attribute map that includes the full name of the member account. The value field contains the Amazon Web Services ID of the member account.</p> </li> <li> <p>SAVINGS_PLAN_ARN - The unique identifier for your Savings Plan</p> </li> </ul>',
      }),
  ),
  ReturnSize: z.intersection(
    PageSizeSchema,
    z
      .any()
      .meta({
        description: 'The number of results that Amazon Web Services returned at one time.',
      }),
  ),
  TotalSize: z.intersection(
    PageSizeSchema,
    z.any().meta({ description: 'The total number of search results.' }),
  ),
  NextPageToken: z
    .intersection(
      NextPageTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of retrievable results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size.',
        }),
    )
    .exactOptional(),
})

export type GetDimensionValuesResponse = z.infer<typeof GetDimensionValuesResponseSchema>

export const ContextSchema = z.enum(['COST_AND_USAGE', 'RESERVATIONS', 'SAVINGS_PLANS'])

export type Context = z.infer<typeof ContextSchema>

export const GetDimensionValuesRequestSchema = z.object({
  SearchString: z
    .intersection(
      SearchStringSchema,
      z.any().meta({ description: 'The value that you want to search the filter values for.' }),
    )
    .exactOptional(),
  TimePeriod: z.intersection(
    DateIntervalSchema,
    z
      .any()
      .meta({
        description:
          'The start date and end date for retrieving the dimension values. The start date is inclusive, but the end date is exclusive. For example, if <code>start</code> is <code>2017-01-01</code> and <code>end</code> is <code>2017-05-01</code>, then the cost and usage data is retrieved from <code>2017-01-01</code> up to and including <code>2017-04-30</code> but not including <code>2017-05-01</code>.',
      }),
  ),
  Dimension: z.intersection(
    DimensionSchema,
    z
      .any()
      .meta({
        description:
          'The name of the dimension. Each <code>Dimension</code> is available for a different <code>Context</code>. For more information, see <code>Context</code>. <code>LINK_ACCOUNT_NAME</code> and <code>SERVICE_CODE</code> can only be used in <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/AAPI_CostCategoryRule.html">CostCategoryRule</a>. ',
      }),
  ),
  Context: z
    .intersection(
      ContextSchema,
      z
        .any()
        .meta({
          description:
            "<p>The context for the call to <code>GetDimensionValues</code>. This can be <code>RESERVATIONS</code> or <code>COST_AND_USAGE</code>. The default value is <code>COST_AND_USAGE</code>. If the context is set to <code>RESERVATIONS</code>, the resulting dimension values can be used in the <code>GetReservationUtilization</code> operation. If the context is set to <code>COST_AND_USAGE</code>, the resulting dimension values can be used in the <code>GetCostAndUsage</code> operation.</p> <p>If you set the context to <code>COST_AND_USAGE</code>, you can use the following dimensions for searching:</p> <ul> <li> <p>AZ - The Availability Zone. An example is <code>us-east-1a</code>.</p> </li> <li> <p>BILLING_ENTITY - The Amazon Web Services seller that your account is with. Possible values are the following:</p> <p>- Amazon Web Services(Amazon Web Services): The entity that sells Amazon Web Services.</p> <p>- AISPL (Amazon Internet Services Pvt. Ltd.): The local Indian entity that's an acting reseller for Amazon Web Services in India.</p> <p>- Amazon Web Services Marketplace: The entity that supports the sale of solutions that are built on Amazon Web Services by third-party software providers.</p> </li> <li> <p>CACHE_ENGINE - The Amazon ElastiCache operating system. Examples are Windows or Linux.</p> </li> <li> <p>DEPLOYMENT_OPTION - The scope of Amazon Relational Database Service deployments. Valid values are <code>SingleAZ</code> and <code>MultiAZ</code>.</p> </li> <li> <p>DATABASE_ENGINE - The Amazon Relational Database Service database. Examples are Aurora or MySQL.</p> </li> <li> <p>INSTANCE_TYPE - The type of Amazon EC2 instance. An example is <code>m4.xlarge</code>.</p> </li> <li> <p>INSTANCE_TYPE_FAMILY - A family of instance types optimized to fit different use cases. Examples are <code>Compute Optimized</code> (for example, <code>C4</code>, <code>C5</code>, <code>C6g</code>, and <code>C7g</code>), <code>Memory Optimization</code> (for example, <code>R4</code>, <code>R5n</code>, <code>R5b</code>, and <code>R6g</code>).</p> </li> <li> <p>INVOICING_ENTITY - The name of the entity that issues the Amazon Web Services invoice.</p> </li> <li> <p>LEGAL_ENTITY_NAME - The name of the organization that sells you Amazon Web Services services, such as Amazon Web Services.</p> </li> <li> <p>LINKED_ACCOUNT - The description in the attribute map that includes the full name of the member account. The value field contains the Amazon Web Services ID of the member account.</p> </li> <li> <p>OPERATING_SYSTEM - The operating system. Examples are Windows or Linux.</p> </li> <li> <p>OPERATION - The action performed. Examples include <code>RunInstance</code> and <code>CreateBucket</code>.</p> </li> <li> <p>PLATFORM - The Amazon EC2 operating system. Examples are Windows or Linux.</p> </li> <li> <p>PURCHASE_TYPE - The reservation type of the purchase that this usage is related to. Examples include On-Demand Instances and Standard Reserved Instances.</p> </li> <li> <p>RESERVATION_ID - The unique identifier for an Amazon Web Services Reservation Instance.</p> </li> <li> <p>SAVINGS_PLAN_ARN - The unique identifier for your Savings Plans.</p> </li> <li> <p>SAVINGS_PLANS_TYPE - Type of Savings Plans (EC2 Instance or Compute).</p> </li> <li> <p>SERVICE - The Amazon Web Services service such as Amazon DynamoDB.</p> </li> <li> <p>TENANCY - The tenancy of a resource. Examples are shared or dedicated.</p> </li> <li> <p>USAGE_TYPE - The type of usage. An example is DataTransfer-In-Bytes. The response for the <code>GetDimensionValues</code> operation includes a unit attribute. Examples include GB and Hrs.</p> </li> <li> <p>USAGE_TYPE_GROUP - The grouping of common usage types. An example is Amazon EC2: CloudWatch – Alarms. The response for this operation includes a unit attribute.</p> </li> <li> <p>REGION - The Amazon Web Services Region.</p> </li> <li> <p>RECORD_TYPE - The different types of charges such as Reserved Instance (RI) fees, usage costs, tax refunds, and credits.</p> </li> <li> <p>RESOURCE_ID - The unique identifier of the resource. ResourceId is an opt-in feature only available for last 14 days for EC2-Compute Service.</p> </li> </ul> <p>If you set the context to <code>RESERVATIONS</code>, you can use the following dimensions for searching:</p> <ul> <li> <p>AZ - The Availability Zone. An example is <code>us-east-1a</code>.</p> </li> <li> <p>CACHE_ENGINE - The Amazon ElastiCache operating system. Examples are Windows or Linux.</p> </li> <li> <p>DEPLOYMENT_OPTION - The scope of Amazon Relational Database Service deployments. Valid values are <code>SingleAZ</code> and <code>MultiAZ</code>.</p> </li> <li> <p>INSTANCE_TYPE - The type of Amazon EC2 instance. An example is <code>m4.xlarge</code>.</p> </li> <li> <p>LINKED_ACCOUNT - The description in the attribute map that includes the full name of the member account. The value field contains the Amazon Web Services ID of the member account.</p> </li> <li> <p>PLATFORM - The Amazon EC2 operating system. Examples are Windows or Linux.</p> </li> <li> <p>REGION - The Amazon Web Services Region.</p> </li> <li> <p>SCOPE (Utilization only) - The scope of a Reserved Instance (RI). Values are regional or a single Availability Zone.</p> </li> <li> <p>TAG (Coverage only) - The tags that are associated with a Reserved Instance (RI).</p> </li> <li> <p>TENANCY - The tenancy of a resource. Examples are shared or dedicated.</p> </li> </ul> <p>If you set the context to <code>SAVINGS_PLANS</code>, you can use the following dimensions for searching:</p> <ul> <li> <p>SAVINGS_PLANS_TYPE - Type of Savings Plans (EC2 Instance or Compute)</p> </li> <li> <p>PAYMENT_OPTION - The payment option for the given Savings Plans (for example, All Upfront)</p> </li> <li> <p>REGION - The Amazon Web Services Region.</p> </li> <li> <p>INSTANCE_TYPE_FAMILY - The family of instances (For example, <code>m5</code>)</p> </li> <li> <p>LINKED_ACCOUNT - The description in the attribute map that includes the full name of the member account. The value field contains the Amazon Web Services ID of the member account.</p> </li> <li> <p>SAVINGS_PLAN_ARN - The unique identifier for your Savings Plans.</p> </li> </ul>",
        }),
    )
    .exactOptional(),
  Filter: ExpressionSchema.exactOptional(),
  SortBy: z
    .intersection(
      SortDefinitionsSchema,
      z
        .any()
        .meta({
          description:
            "<p>The value that you want to sort the data by.</p> <p>The key represents cost and usage metrics. The following values are supported:</p> <ul> <li> <p> <code>BlendedCost</code> </p> </li> <li> <p> <code>UnblendedCost</code> </p> </li> <li> <p> <code>AmortizedCost</code> </p> </li> <li> <p> <code>NetAmortizedCost</code> </p> </li> <li> <p> <code>NetUnblendedCost</code> </p> </li> <li> <p> <code>UsageQuantity</code> </p> </li> <li> <p> <code>NormalizedUsageAmount</code> </p> </li> </ul> <p>The supported values for the <code>SortOrder</code> key are <code>ASCENDING</code> or <code>DESCENDING</code>.</p> <p>When you specify a <code>SortBy</code> paramater, the context must be <code>COST_AND_USAGE</code>. Further, when using <code>SortBy</code>, <code>NextPageToken</code> and <code>SearchString</code> aren't supported.</p>",
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            "<p>This field is only used when SortBy is provided in the request. The maximum number of objects that are returned for this request. If MaxResults isn't specified with SortBy, the request returns 1000 results as the default value for this parameter.</p> <p>For <code>GetDimensionValues</code>, MaxResults has an upper limit of 1000.</p>",
        }),
    )
    .exactOptional(),
  NextPageToken: z
    .intersection(
      NextPageTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to retrieve the next set of results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size.',
        }),
    )
    .exactOptional(),
})

export type GetDimensionValuesRequest = z.infer<typeof GetDimensionValuesRequestSchema>

export const OnDemandHoursSchema = z.string()

export type OnDemandHours = z.infer<typeof OnDemandHoursSchema>

export const ReservedHoursSchema = z.string()

export type ReservedHours = z.infer<typeof ReservedHoursSchema>

export const TotalRunningHoursSchema = z.string()

export type TotalRunningHours = z.infer<typeof TotalRunningHoursSchema>

export const CoverageHoursPercentageSchema = z.string()

export type CoverageHoursPercentage = z.infer<typeof CoverageHoursPercentageSchema>

export const CoverageHoursSchema = z
  .object({
    OnDemandHours: z
      .intersection(
        OnDemandHoursSchema,
        z
          .any()
          .meta({
            description: 'The number of instance running hours that On-Demand Instances covered.',
          }),
      )
      .exactOptional(),
    ReservedHours: z
      .intersection(
        ReservedHoursSchema,
        z
          .any()
          .meta({ description: 'The number of instance running hours that reservations covered.' }),
      )
      .exactOptional(),
    TotalRunningHours: z
      .intersection(
        TotalRunningHoursSchema,
        z.any().meta({ description: 'The total instance usage, in hours.' }),
      )
      .exactOptional(),
    CoverageHoursPercentage: z
      .intersection(
        CoverageHoursPercentageSchema,
        z
          .any()
          .meta({ description: 'The percentage of instance hours that a reservation covered.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'How long a running instance either used a reservation or was On-Demand.' })

export type CoverageHours = z.infer<typeof CoverageHoursSchema>

export const OnDemandNormalizedUnitsSchema = z.string()

export type OnDemandNormalizedUnits = z.infer<typeof OnDemandNormalizedUnitsSchema>

export const ReservedNormalizedUnitsSchema = z.string()

export type ReservedNormalizedUnits = z.infer<typeof ReservedNormalizedUnitsSchema>

export const TotalRunningNormalizedUnitsSchema = z.string()

export type TotalRunningNormalizedUnits = z.infer<typeof TotalRunningNormalizedUnitsSchema>

export const CoverageNormalizedUnitsPercentageSchema = z.string()

export type CoverageNormalizedUnitsPercentage = z.infer<
  typeof CoverageNormalizedUnitsPercentageSchema
>

export const CoverageNormalizedUnitsSchema = z
  .object({
    OnDemandNormalizedUnits: z
      .intersection(
        OnDemandNormalizedUnitsSchema,
        z
          .any()
          .meta({
            description:
              'The number of normalized units that are covered by On-Demand Instances instead of a reservation.',
          }),
      )
      .exactOptional(),
    ReservedNormalizedUnits: z
      .intersection(
        ReservedNormalizedUnitsSchema,
        z.any().meta({ description: 'The number of normalized units that a reservation covers.' }),
      )
      .exactOptional(),
    TotalRunningNormalizedUnits: z
      .intersection(
        TotalRunningNormalizedUnitsSchema,
        z.any().meta({ description: 'The total number of normalized units that you used.' }),
      )
      .exactOptional(),
    CoverageNormalizedUnitsPercentage: z
      .intersection(
        CoverageNormalizedUnitsPercentageSchema,
        z
          .any()
          .meta({
            description:
              'The percentage of your used instance normalized units that a reservation covers.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The amount of instance usage, in normalized units. You can use normalized units to see your EC2 usage for multiple sizes of instances in a uniform way. For example, suppose that you run an xlarge instance and a 2xlarge instance. If you run both instances for the same amount of time, the 2xlarge instance uses twice as much of your reservation as the xlarge instance, even though both instances show only one instance-hour. When you use normalized units instead of instance-hours, the xlarge instance used 8 normalized units, and the 2xlarge instance used 16 normalized units.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ri-modifying.html">Modifying Reserved Instances</a> in the <i>Amazon Elastic Compute Cloud User Guide for Linux Instances</i>.</p>',
  })

export type CoverageNormalizedUnits = z.infer<typeof CoverageNormalizedUnitsSchema>

export const OnDemandCostSchema = z.string()

export type OnDemandCost = z.infer<typeof OnDemandCostSchema>

export const CoverageCostSchema = z
  .object({
    OnDemandCost: z
      .intersection(
        OnDemandCostSchema,
        z.any().meta({ description: 'How much an On-Demand Instance costs.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'How much it costs to run an instance.' })

export type CoverageCost = z.infer<typeof CoverageCostSchema>

export const CoverageSchema = z
  .object({
    CoverageHours: z
      .intersection(
        CoverageHoursSchema,
        z
          .any()
          .meta({
            description: 'The amount of instance usage that the reservation covered, in hours.',
          }),
      )
      .exactOptional(),
    CoverageNormalizedUnits: z
      .intersection(
        CoverageNormalizedUnitsSchema,
        z
          .any()
          .meta({
            description:
              'The amount of instance usage that the reservation covered, in normalized units.',
          }),
      )
      .exactOptional(),
    CoverageCost: z
      .intersection(
        CoverageCostSchema,
        z.any().meta({ description: 'The amount of cost that the reservation covered.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The amount of instance usage that a reservation covered.' })

export type Coverage = z.infer<typeof CoverageSchema>

export const ReservationCoverageGroupSchema = z
  .object({
    Attributes: z
      .intersection(
        AttributesSchema,
        z.any().meta({ description: 'The attributes for this group of reservations.' }),
      )
      .exactOptional(),
    Coverage: z
      .intersection(
        CoverageSchema,
        z
          .any()
          .meta({ description: 'How much instance usage this group of reservations covered.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A group of reservations that share a set of attributes.' })

export type ReservationCoverageGroup = z.infer<typeof ReservationCoverageGroupSchema>

export const ReservationCoverageGroupsSchema = z.array(ReservationCoverageGroupSchema)

export type ReservationCoverageGroups = z.infer<typeof ReservationCoverageGroupsSchema>

export const CoverageByTimeSchema = z
  .object({
    TimePeriod: z
      .intersection(
        DateIntervalSchema,
        z.any().meta({ description: 'The period that this coverage was used over.' }),
      )
      .exactOptional(),
    Groups: z
      .intersection(
        ReservationCoverageGroupsSchema,
        z.any().meta({ description: 'The groups of instances that the reservation covered.' }),
      )
      .exactOptional(),
    Total: z
      .intersection(
        CoverageSchema,
        z.any().meta({ description: 'The total reservation coverage, in hours.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Reservation coverage for a specified period, in hours.' })

export type CoverageByTime = z.infer<typeof CoverageByTimeSchema>

export const CoveragesByTimeSchema = z.array(CoverageByTimeSchema)

export type CoveragesByTime = z.infer<typeof CoveragesByTimeSchema>

export const GetReservationCoverageResponseSchema = z.object({
  CoveragesByTime: z.intersection(
    CoveragesByTimeSchema,
    z.any().meta({ description: 'The amount of time that your reservations covered.' }),
  ),
  Total: z
    .intersection(
      CoverageSchema,
      z
        .any()
        .meta({ description: 'The total amount of instance usage that a reservation covered.' }),
    )
    .exactOptional(),
  NextPageToken: z
    .intersection(
      NextPageTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of retrievable results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size.',
        }),
    )
    .exactOptional(),
})

export type GetReservationCoverageResponse = z.infer<typeof GetReservationCoverageResponseSchema>

export const GetReservationCoverageRequestSchema = z
  .object({
    TimePeriod: z.intersection(
      DateIntervalSchema,
      z
        .any()
        .meta({
          description:
            'The start and end dates of the period that you want to retrieve data about reservation coverage for. You can retrieve data for a maximum of 13 months: the last 12 months and the current month. The start date is inclusive, but the end date is exclusive. For example, if <code>start</code> is <code>2017-01-01</code> and <code>end</code> is <code>2017-05-01</code>, then the cost and usage data is retrieved from <code>2017-01-01</code> up to and including <code>2017-04-30</code> but not including <code>2017-05-01</code>. ',
        }),
    ),
    GroupBy: z
      .intersection(
        GroupDefinitionsSchema,
        z
          .any()
          .meta({
            description:
              '<p>You can group the data by the following attributes:</p> <ul> <li> <p>AZ</p> </li> <li> <p>CACHE_ENGINE</p> </li> <li> <p>DATABASE_ENGINE</p> </li> <li> <p>DEPLOYMENT_OPTION</p> </li> <li> <p>INSTANCE_TYPE</p> </li> <li> <p>INVOICING_ENTITY</p> </li> <li> <p>LINKED_ACCOUNT</p> </li> <li> <p>OPERATING_SYSTEM</p> </li> <li> <p>PLATFORM</p> </li> <li> <p>REGION</p> </li> <li> <p>TENANCY</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    Granularity: z
      .intersection(
        GranularitySchema,
        z
          .any()
          .meta({
            description:
              "<p>The granularity of the Amazon Web Services cost data for the reservation. Valid values are <code>MONTHLY</code> and <code>DAILY</code>.</p> <p>If <code>GroupBy</code> is set, <code>Granularity</code> can't be set. If <code>Granularity</code> isn't set, the response object doesn't include <code>Granularity</code>, either <code>MONTHLY</code> or <code>DAILY</code>.</p> <p>The <code>GetReservationCoverage</code> operation supports only <code>DAILY</code> and <code>MONTHLY</code> granularities.</p>",
          }),
      )
      .exactOptional(),
    Filter: z
      .intersection(
        ExpressionSchema,
        z
          .any()
          .meta({
            description:
              '<p>Filters utilization data by dimensions. You can filter by the following dimensions:</p> <ul> <li> <p>AZ</p> </li> <li> <p>CACHE_ENGINE</p> </li> <li> <p>DATABASE_ENGINE</p> </li> <li> <p>DEPLOYMENT_OPTION</p> </li> <li> <p>INSTANCE_TYPE</p> </li> <li> <p>LINKED_ACCOUNT</p> </li> <li> <p>OPERATING_SYSTEM</p> </li> <li> <p>PLATFORM</p> </li> <li> <p>REGION</p> </li> <li> <p>SERVICE</p> </li> <li> <p>TAG</p> </li> <li> <p>TENANCY</p> </li> </ul> <p> <code>GetReservationCoverage</code> uses the same <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_Expression.html">Expression</a> object as the other operations, but only <code>AND</code> is supported among each dimension. You can nest only one level deep. If there are multiple values for a dimension, they are OR\'d together.</p> <p>If you don\'t provide a <code>SERVICE</code> filter, Cost Explorer defaults to EC2.</p> <p>Cost category is also supported.</p>',
          }),
      )
      .exactOptional(),
    Metrics: z
      .intersection(
        MetricNamesSchema,
        z
          .any()
          .meta({
            description:
              '<p>The measurement that you want your reservation coverage reported in.</p> <p>Valid values are <code>Hour</code>, <code>Unit</code>, and <code>Cost</code>. You can use multiple values in a request.</p>',
          }),
      )
      .exactOptional(),
    NextPageToken: z
      .intersection(
        NextPageTokenSchema,
        z
          .any()
          .meta({
            description:
              'The token to retrieve the next set of results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size.',
          }),
      )
      .exactOptional(),
    SortBy: z
      .intersection(
        SortDefinitionSchema,
        z
          .any()
          .meta({
            description:
              '<p>The value by which you want to sort the data.</p> <p>The following values are supported for <code>Key</code>:</p> <ul> <li> <p> <code>OnDemandCost</code> </p> </li> <li> <p> <code>CoverageHoursPercentage</code> </p> </li> <li> <p> <code>OnDemandHours</code> </p> </li> <li> <p> <code>ReservedHours</code> </p> </li> <li> <p> <code>TotalRunningHours</code> </p> </li> <li> <p> <code>CoverageNormalizedUnitsPercentage</code> </p> </li> <li> <p> <code>OnDemandNormalizedUnits</code> </p> </li> <li> <p> <code>ReservedNormalizedUnits</code> </p> </li> <li> <p> <code>TotalRunningNormalizedUnits</code> </p> </li> <li> <p> <code>Time</code> </p> </li> </ul> <p>Supported values for <code>SortOrder</code> are <code>ASCENDING</code> or <code>DESCENDING</code>.</p>',
          }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        MaxResultsSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of objects that you returned for this request. If more objects are available, in the response, Amazon Web Services provides a NextPageToken value that you can use in a subsequent call to get the next batch of objects.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'You can use the following request parameters to query for how much of your instance usage a reservation covered.',
  })

export type GetReservationCoverageRequest = z.infer<typeof GetReservationCoverageRequestSchema>

export const ReservationPurchaseRecommendationMetadataSchema = z
  .object({
    RecommendationId: z
      .intersection(
        GenericStringSchema,
        z.any().meta({ description: 'The ID for this specific recommendation.' }),
      )
      .exactOptional(),
    GenerationTimestamp: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description: 'The timestamp for when Amazon Web Services made this recommendation.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about this specific recommendation, such as the timestamp for when Amazon Web Services made a specific recommendation.',
  })

export type ReservationPurchaseRecommendationMetadata = z.infer<
  typeof ReservationPurchaseRecommendationMetadataSchema
>

export const AccountScopeSchema = z.enum(['PAYER', 'LINKED'])

export type AccountScope = z.infer<typeof AccountScopeSchema>

export const LookbackPeriodInDaysSchema = z.enum(['SEVEN_DAYS', 'THIRTY_DAYS', 'SIXTY_DAYS'])

export type LookbackPeriodInDays = z.infer<typeof LookbackPeriodInDaysSchema>

export const TermInYearsSchema = z.enum(['ONE_YEAR', 'THREE_YEARS'])

export type TermInYears = z.infer<typeof TermInYearsSchema>

export const PaymentOptionSchema = z.enum([
  'NO_UPFRONT',
  'PARTIAL_UPFRONT',
  'ALL_UPFRONT',
  'LIGHT_UTILIZATION',
  'MEDIUM_UTILIZATION',
  'HEAVY_UTILIZATION',
])

export type PaymentOption = z.infer<typeof PaymentOptionSchema>

export const OfferingClassSchema = z.enum(['STANDARD', 'CONVERTIBLE'])

export type OfferingClass = z.infer<typeof OfferingClassSchema>

export const EC2SpecificationSchema = z
  .object({
    OfferingClass: z
      .intersection(
        OfferingClassSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether you want a recommendation for standard or convertible reservations.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The Amazon EC2 hardware specifications that you want Amazon Web Services to provide recommendations for.',
  })

export type EC2Specification = z.infer<typeof EC2SpecificationSchema>

export const ServiceSpecificationSchema = z
  .object({
    EC2Specification: z
      .intersection(
        EC2SpecificationSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon EC2 hardware specifications that you want Amazon Web Services to provide recommendations for.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Hardware specifications for the service that you want recommendations for.',
  })

export type ServiceSpecification = z.infer<typeof ServiceSpecificationSchema>

export const GenericBooleanSchema = z.boolean()

export type GenericBoolean = z.infer<typeof GenericBooleanSchema>

export const EC2InstanceDetailsSchema = z
  .object({
    Family: z
      .intersection(
        GenericStringSchema,
        z.any().meta({ description: 'The instance family of the recommended reservation.' }),
      )
      .exactOptional(),
    InstanceType: z
      .intersection(
        GenericStringSchema,
        z.any().meta({ description: 'The type of instance that Amazon Web Services recommends.' }),
      )
      .exactOptional(),
    Region: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({ description: 'The Amazon Web Services Region of the recommended reservation.' }),
      )
      .exactOptional(),
    AvailabilityZone: z
      .intersection(
        GenericStringSchema,
        z.any().meta({ description: 'The Availability Zone of the recommended reservation.' }),
      )
      .exactOptional(),
    Platform: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              'The platform of the recommended reservation. The platform is the specific combination of operating system, license model, and software on an instance.',
          }),
      )
      .exactOptional(),
    Tenancy: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description: 'Determines whether the recommended reservation is dedicated or shared.',
          }),
      )
      .exactOptional(),
    CurrentGeneration: z
      .intersection(
        GenericBooleanSchema,
        z
          .any()
          .meta({
            description:
              'Determines whether the recommendation is for a current-generation instance. ',
          }),
      )
      .exactOptional(),
    SizeFlexEligible: z
      .intersection(
        GenericBooleanSchema,
        z
          .any()
          .meta({
            description: 'Determines whether the recommended reservation is size flexible.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Details about the Amazon EC2 instances that Amazon Web Services recommends that you purchase.',
  })

export type EC2InstanceDetails = z.infer<typeof EC2InstanceDetailsSchema>

export const RDSInstanceDetailsSchema = z
  .object({
    Family: z
      .intersection(
        GenericStringSchema,
        z.any().meta({ description: 'The instance family of the recommended reservation.' }),
      )
      .exactOptional(),
    InstanceType: z
      .intersection(
        GenericStringSchema,
        z.any().meta({ description: 'The type of instance that Amazon Web Services recommends.' }),
      )
      .exactOptional(),
    Region: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({ description: 'The Amazon Web Services Region of the recommended reservation.' }),
      )
      .exactOptional(),
    DatabaseEngine: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({ description: 'The database engine that the recommended reservation supports.' }),
      )
      .exactOptional(),
    DatabaseEdition: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({ description: 'The database edition that the recommended reservation supports.' }),
      )
      .exactOptional(),
    DeploymentOption: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              'Determines whether the recommendation is for a reservation in a single Availability Zone or a reservation with a backup in a second Availability Zone.',
          }),
      )
      .exactOptional(),
    LicenseModel: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({ description: 'The license model that the recommended reservation supports.' }),
      )
      .exactOptional(),
    CurrentGeneration: z
      .intersection(
        GenericBooleanSchema,
        z
          .any()
          .meta({
            description:
              'Determines whether the recommendation is for a current-generation instance. ',
          }),
      )
      .exactOptional(),
    SizeFlexEligible: z
      .intersection(
        GenericBooleanSchema,
        z
          .any()
          .meta({
            description: 'Determines whether the recommended reservation is size flexible.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Details about the Amazon RDS instances that Amazon Web Services recommends that you purchase.',
  })

export type RDSInstanceDetails = z.infer<typeof RDSInstanceDetailsSchema>

export const RedshiftInstanceDetailsSchema = z
  .object({
    Family: z
      .intersection(
        GenericStringSchema,
        z.any().meta({ description: 'The instance family of the recommended reservation.' }),
      )
      .exactOptional(),
    NodeType: z
      .intersection(
        GenericStringSchema,
        z.any().meta({ description: 'The type of node that Amazon Web Services recommends.' }),
      )
      .exactOptional(),
    Region: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({ description: 'The Amazon Web Services Region of the recommended reservation.' }),
      )
      .exactOptional(),
    CurrentGeneration: z
      .intersection(
        GenericBooleanSchema,
        z
          .any()
          .meta({
            description:
              'Determines whether the recommendation is for a current-generation instance.',
          }),
      )
      .exactOptional(),
    SizeFlexEligible: z
      .intersection(
        GenericBooleanSchema,
        z
          .any()
          .meta({
            description: 'Determines whether the recommended reservation is size flexible.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Details about the Amazon Redshift instances that Amazon Web Services recommends that you purchase.',
  })

export type RedshiftInstanceDetails = z.infer<typeof RedshiftInstanceDetailsSchema>

export const ElastiCacheInstanceDetailsSchema = z
  .object({
    Family: z
      .intersection(
        GenericStringSchema,
        z.any().meta({ description: 'The instance family of the recommended reservation.' }),
      )
      .exactOptional(),
    NodeType: z
      .intersection(
        GenericStringSchema,
        z.any().meta({ description: 'The type of node that Amazon Web Services recommends.' }),
      )
      .exactOptional(),
    Region: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({ description: 'The Amazon Web Services Region of the recommended reservation.' }),
      )
      .exactOptional(),
    ProductDescription: z
      .intersection(
        GenericStringSchema,
        z.any().meta({ description: 'The description of the recommended reservation.' }),
      )
      .exactOptional(),
    CurrentGeneration: z
      .intersection(
        GenericBooleanSchema,
        z
          .any()
          .meta({
            description:
              'Determines whether the recommendation is for a current generation instance.',
          }),
      )
      .exactOptional(),
    SizeFlexEligible: z
      .intersection(
        GenericBooleanSchema,
        z
          .any()
          .meta({
            description: 'Determines whether the recommended reservation is size flexible.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Details about the Amazon ElastiCache instances that Amazon Web Services recommends that you purchase.',
  })

export type ElastiCacheInstanceDetails = z.infer<typeof ElastiCacheInstanceDetailsSchema>

export const ESInstanceDetailsSchema = z
  .object({
    InstanceClass: z
      .intersection(
        GenericStringSchema,
        z.any().meta({ description: 'The class of instance that Amazon Web Services recommends.' }),
      )
      .exactOptional(),
    InstanceSize: z
      .intersection(
        GenericStringSchema,
        z.any().meta({ description: 'The size of instance that Amazon Web Services recommends.' }),
      )
      .exactOptional(),
    Region: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({ description: 'The Amazon Web Services Region of the recommended reservation.' }),
      )
      .exactOptional(),
    CurrentGeneration: z
      .intersection(
        GenericBooleanSchema,
        z
          .any()
          .meta({
            description:
              'Determines whether the recommendation is for a current-generation instance.',
          }),
      )
      .exactOptional(),
    SizeFlexEligible: z
      .intersection(
        GenericBooleanSchema,
        z
          .any()
          .meta({
            description: 'Determines whether the recommended reservation is size flexible.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Details about the Amazon OpenSearch Service instances that Amazon Web Services recommends that you purchase.',
  })

export type ESInstanceDetails = z.infer<typeof ESInstanceDetailsSchema>

export const InstanceDetailsSchema = z
  .object({
    EC2InstanceDetails: z
      .intersection(
        EC2InstanceDetailsSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon EC2 instances that Amazon Web Services recommends that you purchase.',
          }),
      )
      .exactOptional(),
    RDSInstanceDetails: z
      .intersection(
        RDSInstanceDetailsSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon RDS instances that Amazon Web Services recommends that you purchase.',
          }),
      )
      .exactOptional(),
    RedshiftInstanceDetails: z
      .intersection(
        RedshiftInstanceDetailsSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Redshift instances that Amazon Web Services recommends that you purchase.',
          }),
      )
      .exactOptional(),
    ElastiCacheInstanceDetails: z
      .intersection(
        ElastiCacheInstanceDetailsSchema,
        z
          .any()
          .meta({
            description:
              'The ElastiCache instances that Amazon Web Services recommends that you purchase.',
          }),
      )
      .exactOptional(),
    ESInstanceDetails: z
      .intersection(
        ESInstanceDetailsSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon OpenSearch Service instances that Amazon Web Services recommends that you purchase.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Details about the instances that Amazon Web Services recommends that you purchase.',
  })

export type InstanceDetails = z.infer<typeof InstanceDetailsSchema>

export const ReservationPurchaseRecommendationDetailSchema = z
  .object({
    AccountId: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description: 'The account that this Reserved Instance (RI) recommendation is for.',
          }),
      )
      .exactOptional(),
    InstanceDetails: z
      .intersection(
        InstanceDetailsSchema,
        z
          .any()
          .meta({
            description:
              'Details about the instances that Amazon Web Services recommends that you purchase.',
          }),
      )
      .exactOptional(),
    RecommendedNumberOfInstancesToPurchase: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              'The number of instances that Amazon Web Services recommends that you purchase.',
          }),
      )
      .exactOptional(),
    RecommendedNormalizedUnitsToPurchase: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              'The number of normalized units that Amazon Web Services recommends that you purchase.',
          }),
      )
      .exactOptional(),
    MinimumNumberOfInstancesUsedPerHour: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              'The minimum number of instances that you used in an hour during the historical period. Amazon Web Services uses this to calculate your recommended reservation purchases.',
          }),
      )
      .exactOptional(),
    MinimumNormalizedUnitsUsedPerHour: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              'The minimum number of normalized units that you used in an hour during the historical period. Amazon Web Services uses this to calculate your recommended reservation purchases.',
          }),
      )
      .exactOptional(),
    MaximumNumberOfInstancesUsedPerHour: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of instances that you used in an hour during the historical period. Amazon Web Services uses this to calculate your recommended reservation purchases.',
          }),
      )
      .exactOptional(),
    MaximumNormalizedUnitsUsedPerHour: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of normalized units that you used in an hour during the historical period. Amazon Web Services uses this to calculate your recommended reservation purchases.',
          }),
      )
      .exactOptional(),
    AverageNumberOfInstancesUsedPerHour: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              'The average number of instances that you used in an hour during the historical period. Amazon Web Services uses this to calculate your recommended reservation purchases.',
          }),
      )
      .exactOptional(),
    AverageNormalizedUnitsUsedPerHour: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              'The average number of normalized units that you used in an hour during the historical period. Amazon Web Services uses this to calculate your recommended reservation purchases.',
          }),
      )
      .exactOptional(),
    AverageUtilization: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              'The average utilization of your instances. Amazon Web Services uses this to calculate your recommended reservation purchases.',
          }),
      )
      .exactOptional(),
    EstimatedBreakEvenInMonths: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              'How long Amazon Web Services estimates that it takes for this instance to start saving you money, in months.',
          }),
      )
      .exactOptional(),
    CurrencyCode: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              'The currency code that Amazon Web Services used to calculate the costs for this instance.',
          }),
      )
      .exactOptional(),
    EstimatedMonthlySavingsAmount: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              'How much Amazon Web Services estimates that this specific recommendation might save you in a month.',
          }),
      )
      .exactOptional(),
    EstimatedMonthlySavingsPercentage: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              'How much Amazon Web Services estimates that this specific recommendation might save you in a month, as a percentage of your overall costs.',
          }),
      )
      .exactOptional(),
    EstimatedMonthlyOnDemandCost: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              'How much Amazon Web Services estimates that you spend on On-Demand Instances in a month.',
          }),
      )
      .exactOptional(),
    EstimatedReservationCostForLookbackPeriod: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              'How much Amazon Web Services estimates that you might spend for all usage during the specified historical period if you had a reservation.',
          }),
      )
      .exactOptional(),
    UpfrontCost: z
      .intersection(
        GenericStringSchema,
        z.any().meta({ description: 'How much purchasing this instance costs you upfront.' }),
      )
      .exactOptional(),
    RecurringStandardMonthlyCost: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({ description: 'How much purchasing this instance costs you on a monthly basis.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Details about your recommended reservation purchase.' })

export type ReservationPurchaseRecommendationDetail = z.infer<
  typeof ReservationPurchaseRecommendationDetailSchema
>

export const ReservationPurchaseRecommendationDetailsSchema = z.array(
  ReservationPurchaseRecommendationDetailSchema,
)

export type ReservationPurchaseRecommendationDetails = z.infer<
  typeof ReservationPurchaseRecommendationDetailsSchema
>

export const ReservationPurchaseRecommendationSummarySchema = z
  .object({
    TotalEstimatedMonthlySavingsAmount: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              'The total amount that Amazon Web Services estimates that this recommendation could save you in a month.',
          }),
      )
      .exactOptional(),
    TotalEstimatedMonthlySavingsPercentage: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              'The total amount that Amazon Web Services estimates that this recommendation could save you in a month, as a percentage of your costs.',
          }),
      )
      .exactOptional(),
    CurrencyCode: z
      .intersection(
        GenericStringSchema,
        z.any().meta({ description: 'The currency code used for this recommendation.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A summary about this recommendation, such as the currency code, the amount that Amazon Web Services estimates that you could save, and the total amount of reservation to purchase.',
  })

export type ReservationPurchaseRecommendationSummary = z.infer<
  typeof ReservationPurchaseRecommendationSummarySchema
>

export const ReservationPurchaseRecommendationSchema = z
  .object({
    AccountScope: z
      .intersection(
        AccountScopeSchema,
        z
          .any()
          .meta({
            description:
              'The account scope that Amazon Web Services recommends that you purchase this instance for. For example, you can purchase this reservation for an entire organization in Amazon Web Services Organizations.',
          }),
      )
      .exactOptional(),
    LookbackPeriodInDays: z
      .intersection(
        LookbackPeriodInDaysSchema,
        z
          .any()
          .meta({
            description:
              'How many days of previous usage that Amazon Web Services considers when making this recommendation.',
          }),
      )
      .exactOptional(),
    TermInYears: z
      .intersection(
        TermInYearsSchema,
        z
          .any()
          .meta({
            description: 'The term of the reservation that you want recommendations for, in years.',
          }),
      )
      .exactOptional(),
    PaymentOption: z
      .intersection(
        PaymentOptionSchema,
        z
          .any()
          .meta({
            description:
              'The payment option for the reservation (for example, <code>AllUpfront</code> or <code>NoUpfront</code>).',
          }),
      )
      .exactOptional(),
    ServiceSpecification: z
      .intersection(
        ServiceSpecificationSchema,
        z
          .any()
          .meta({
            description:
              'Hardware specifications for the service that you want recommendations for.',
          }),
      )
      .exactOptional(),
    RecommendationDetails: z
      .intersection(
        ReservationPurchaseRecommendationDetailsSchema,
        z.any().meta({ description: 'Details about the recommended purchases.' }),
      )
      .exactOptional(),
    RecommendationSummary: z
      .intersection(
        ReservationPurchaseRecommendationSummarySchema,
        z.any().meta({ description: 'A summary about the recommended purchase.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A specific reservation that Amazon Web Services recommends for purchase.' })

export type ReservationPurchaseRecommendation = z.infer<
  typeof ReservationPurchaseRecommendationSchema
>

export const ReservationPurchaseRecommendationsSchema = z.array(
  ReservationPurchaseRecommendationSchema,
)

export type ReservationPurchaseRecommendations = z.infer<
  typeof ReservationPurchaseRecommendationsSchema
>

export const GetReservationPurchaseRecommendationResponseSchema = z.object({
  Metadata: z
    .intersection(
      ReservationPurchaseRecommendationMetadataSchema,
      z
        .any()
        .meta({
          description:
            'Information about this specific recommendation call, such as the time stamp for when Cost Explorer generated this recommendation.',
        }),
    )
    .exactOptional(),
  Recommendations: z
    .intersection(
      ReservationPurchaseRecommendationsSchema,
      z.any().meta({ description: 'Recommendations for reservations to purchase.' }),
    )
    .exactOptional(),
  NextPageToken: z
    .intersection(
      NextPageTokenSchema,
      z
        .any()
        .meta({ description: 'The pagination token for the next set of retrievable results.' }),
    )
    .exactOptional(),
})

export type GetReservationPurchaseRecommendationResponse = z.infer<
  typeof GetReservationPurchaseRecommendationResponseSchema
>

export const GetReservationPurchaseRecommendationRequestSchema = z.object({
  AccountId: z
    .intersection(
      GenericStringSchema,
      z.any().meta({ description: "The account ID that's associated with the recommendation. " }),
    )
    .exactOptional(),
  Service: z.intersection(
    GenericStringSchema,
    z.any().meta({ description: 'The specific service that you want recommendations for.' }),
  ),
  Filter: ExpressionSchema.exactOptional(),
  AccountScope: z
    .intersection(
      AccountScopeSchema,
      z
        .any()
        .meta({
          description:
            'The account scope that you want your recommendations for. Amazon Web Services calculates recommendations including the management account and member accounts if the value is set to <code>PAYER</code>. If the value is <code>LINKED</code>, recommendations are calculated for individual member accounts only.',
        }),
    )
    .exactOptional(),
  LookbackPeriodInDays: z
    .intersection(
      LookbackPeriodInDaysSchema,
      z
        .any()
        .meta({
          description:
            'The number of previous days that you want Amazon Web Services to consider when it calculates your recommendations.',
        }),
    )
    .exactOptional(),
  TermInYears: z
    .intersection(
      TermInYearsSchema,
      z.any().meta({ description: 'The reservation term that you want recommendations for.' }),
    )
    .exactOptional(),
  PaymentOption: z
    .intersection(
      PaymentOptionSchema,
      z
        .any()
        .meta({
          description: 'The reservation purchase option that you want recommendations for.',
        }),
    )
    .exactOptional(),
  ServiceSpecification: z
    .intersection(
      ServiceSpecificationSchema,
      z
        .any()
        .meta({
          description:
            'The hardware specifications for the service instances that you want recommendations for, such as standard or convertible Amazon EC2 instances.',
        }),
    )
    .exactOptional(),
  PageSize: z
    .intersection(
      NonNegativeIntegerSchema,
      z
        .any()
        .meta({
          description:
            'The number of recommendations that you want returned in a single response object.',
        }),
    )
    .exactOptional(),
  NextPageToken: z
    .intersection(
      NextPageTokenSchema,
      z
        .any()
        .meta({
          description:
            'The pagination token that indicates the next set of results that you want to retrieve.',
        }),
    )
    .exactOptional(),
})

export type GetReservationPurchaseRecommendationRequest = z.infer<
  typeof GetReservationPurchaseRecommendationRequestSchema
>

export const ReservationGroupKeySchema = z.string()

export type ReservationGroupKey = z.infer<typeof ReservationGroupKeySchema>

export const ReservationGroupValueSchema = z.string()

export type ReservationGroupValue = z.infer<typeof ReservationGroupValueSchema>

export const UtilizationPercentageSchema = z.string()

export type UtilizationPercentage = z.infer<typeof UtilizationPercentageSchema>

export const UtilizationPercentageInUnitsSchema = z.string()

export type UtilizationPercentageInUnits = z.infer<typeof UtilizationPercentageInUnitsSchema>

export const PurchasedHoursSchema = z.string()

export type PurchasedHours = z.infer<typeof PurchasedHoursSchema>

export const PurchasedUnitsSchema = z.string()

export type PurchasedUnits = z.infer<typeof PurchasedUnitsSchema>

export const TotalActualHoursSchema = z.string()

export type TotalActualHours = z.infer<typeof TotalActualHoursSchema>

export const TotalActualUnitsSchema = z.string()

export type TotalActualUnits = z.infer<typeof TotalActualUnitsSchema>

export const UnusedHoursSchema = z.string()

export type UnusedHours = z.infer<typeof UnusedHoursSchema>

export const UnusedUnitsSchema = z.string()

export type UnusedUnits = z.infer<typeof UnusedUnitsSchema>

export const OnDemandCostOfRIHoursUsedSchema = z.string()

export type OnDemandCostOfRIHoursUsed = z.infer<typeof OnDemandCostOfRIHoursUsedSchema>

export const NetRISavingsSchema = z.string()

export type NetRISavings = z.infer<typeof NetRISavingsSchema>

export const TotalPotentialRISavingsSchema = z.string()

export type TotalPotentialRISavings = z.infer<typeof TotalPotentialRISavingsSchema>

export const AmortizedUpfrontFeeSchema = z.string()

export type AmortizedUpfrontFee = z.infer<typeof AmortizedUpfrontFeeSchema>

export const AmortizedRecurringFeeSchema = z.string()

export type AmortizedRecurringFee = z.infer<typeof AmortizedRecurringFeeSchema>

export const TotalAmortizedFeeSchema = z.string()

export type TotalAmortizedFee = z.infer<typeof TotalAmortizedFeeSchema>

export const RICostForUnusedHoursSchema = z.string()

export type RICostForUnusedHours = z.infer<typeof RICostForUnusedHoursSchema>

export const RealizedSavingsSchema = z.string()

export type RealizedSavings = z.infer<typeof RealizedSavingsSchema>

export const UnrealizedSavingsSchema = z.string()

export type UnrealizedSavings = z.infer<typeof UnrealizedSavingsSchema>

export const ReservationAggregatesSchema = z
  .object({
    UtilizationPercentage: z
      .intersection(
        UtilizationPercentageSchema,
        z.any().meta({ description: 'The percentage of reservation time that you used.' }),
      )
      .exactOptional(),
    UtilizationPercentageInUnits: z
      .intersection(
        UtilizationPercentageInUnitsSchema,
        z
          .any()
          .meta({
            description:
              "The percentage of Amazon EC2 reservation time that you used. It's converted to normalized units. Normalized units are available only for Amazon EC2 usage after November 11, 2017.",
          }),
      )
      .exactOptional(),
    PurchasedHours: z
      .intersection(
        PurchasedHoursSchema,
        z.any().meta({ description: 'How many reservation hours that you purchased.' }),
      )
      .exactOptional(),
    PurchasedUnits: z
      .intersection(
        PurchasedUnitsSchema,
        z
          .any()
          .meta({
            description:
              "The number of Amazon EC2 reservation hours that you purchased. It's converted to normalized units. Normalized units are available only for Amazon EC2 usage after November 11, 2017.",
          }),
      )
      .exactOptional(),
    TotalActualHours: z
      .intersection(
        TotalActualHoursSchema,
        z.any().meta({ description: 'The total number of reservation hours that you used.' }),
      )
      .exactOptional(),
    TotalActualUnits: z
      .intersection(
        TotalActualUnitsSchema,
        z
          .any()
          .meta({
            description:
              "The total number of Amazon EC2 reservation hours that you used. It's converted to normalized units. Normalized units are available only for Amazon EC2 usage after November 11, 2017.",
          }),
      )
      .exactOptional(),
    UnusedHours: z
      .intersection(
        UnusedHoursSchema,
        z.any().meta({ description: "The number of reservation hours that you didn't use." }),
      )
      .exactOptional(),
    UnusedUnits: z
      .intersection(
        UnusedUnitsSchema,
        z
          .any()
          .meta({
            description:
              "The number of Amazon EC2 reservation hours that you didn't use. It's converted to normalized units. Normalized units are available only for Amazon EC2 usage after November 11, 2017.",
          }),
      )
      .exactOptional(),
    OnDemandCostOfRIHoursUsed: z
      .intersection(
        OnDemandCostOfRIHoursUsedSchema,
        z
          .any()
          .meta({ description: 'How much your reservation costs if charged On-Demand rates.' }),
      )
      .exactOptional(),
    NetRISavings: z
      .intersection(
        NetRISavingsSchema,
        z
          .any()
          .meta({
            description:
              'How much you saved due to purchasing and utilizing reservation. Amazon Web Services calculates this by subtracting <code>TotalAmortizedFee</code> from <code>OnDemandCostOfRIHoursUsed</code>.',
          }),
      )
      .exactOptional(),
    TotalPotentialRISavings: z
      .intersection(
        TotalPotentialRISavingsSchema,
        z
          .any()
          .meta({ description: 'How much you might save if you use your entire reservation.' }),
      )
      .exactOptional(),
    AmortizedUpfrontFee: z
      .intersection(
        AmortizedUpfrontFeeSchema,
        z
          .any()
          .meta({
            description:
              "The upfront cost of your reservation. It's amortized over the reservation period.",
          }),
      )
      .exactOptional(),
    AmortizedRecurringFee: z
      .intersection(
        AmortizedRecurringFeeSchema,
        z
          .any()
          .meta({
            description:
              "The monthly cost of your reservation. It's amortized over the reservation period.",
          }),
      )
      .exactOptional(),
    TotalAmortizedFee: z
      .intersection(
        TotalAmortizedFeeSchema,
        z
          .any()
          .meta({
            description:
              "The total cost of your reservation. It's amortized over the reservation period.",
          }),
      )
      .exactOptional(),
    RICostForUnusedHours: z
      .intersection(
        RICostForUnusedHoursSchema,
        z.any().meta({ description: 'The cost of unused hours for your reservation.' }),
      )
      .exactOptional(),
    RealizedSavings: z
      .intersection(
        RealizedSavingsSchema,
        z
          .any()
          .meta({
            description: 'The realized savings because of purchasing and using a reservation.',
          }),
      )
      .exactOptional(),
    UnrealizedSavings: z
      .intersection(
        UnrealizedSavingsSchema,
        z
          .any()
          .meta({
            description: 'The unrealized savings because of purchasing and using a reservation.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The aggregated numbers for your reservation usage.' })

export type ReservationAggregates = z.infer<typeof ReservationAggregatesSchema>

export const ReservationUtilizationGroupSchema = z
  .object({
    Key: z
      .intersection(
        ReservationGroupKeySchema,
        z.any().meta({ description: 'The key for a specific reservation attribute.' }),
      )
      .exactOptional(),
    Value: z
      .intersection(
        ReservationGroupValueSchema,
        z.any().meta({ description: 'The value of a specific reservation attribute.' }),
      )
      .exactOptional(),
    Attributes: z
      .intersection(
        AttributesSchema,
        z.any().meta({ description: 'The attributes for this group of reservations.' }),
      )
      .exactOptional(),
    Utilization: z
      .intersection(
        ReservationAggregatesSchema,
        z.any().meta({ description: 'How much you used this group of reservations.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A group of reservations that share a set of attributes.' })

export type ReservationUtilizationGroup = z.infer<typeof ReservationUtilizationGroupSchema>

export const ReservationUtilizationGroupsSchema = z.array(ReservationUtilizationGroupSchema)

export type ReservationUtilizationGroups = z.infer<typeof ReservationUtilizationGroupsSchema>

export const UtilizationByTimeSchema = z
  .object({
    TimePeriod: z
      .intersection(
        DateIntervalSchema,
        z.any().meta({ description: 'The period of time that this utilization was used for.' }),
      )
      .exactOptional(),
    Groups: z
      .intersection(
        ReservationUtilizationGroupsSchema,
        z.any().meta({ description: 'The groups that this utilization result uses.' }),
      )
      .exactOptional(),
    Total: z
      .intersection(
        ReservationAggregatesSchema,
        z.any().meta({ description: 'The total number of reservation hours that were used.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The amount of utilization, in hours.' })

export type UtilizationByTime = z.infer<typeof UtilizationByTimeSchema>

export const UtilizationsByTimeSchema = z.array(UtilizationByTimeSchema)

export type UtilizationsByTime = z.infer<typeof UtilizationsByTimeSchema>

export const GetReservationUtilizationResponseSchema = z.object({
  UtilizationsByTime: z.intersection(
    UtilizationsByTimeSchema,
    z
      .any()
      .meta({ description: 'The amount of time that you used your Reserved Instances (RIs).' }),
  ),
  Total: z
    .intersection(
      ReservationAggregatesSchema,
      z
        .any()
        .meta({
          description: 'The total amount of time that you used your Reserved Instances (RIs).',
        }),
    )
    .exactOptional(),
  NextPageToken: z
    .intersection(
      NextPageTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of retrievable results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size.',
        }),
    )
    .exactOptional(),
})

export type GetReservationUtilizationResponse = z.infer<
  typeof GetReservationUtilizationResponseSchema
>

export const GetReservationUtilizationRequestSchema = z.object({
  TimePeriod: z.intersection(
    DateIntervalSchema,
    z
      .any()
      .meta({
        description:
          'Sets the start and end dates for retrieving Reserved Instance (RI) utilization. The start date is inclusive, but the end date is exclusive. For example, if <code>start</code> is <code>2017-01-01</code> and <code>end</code> is <code>2017-05-01</code>, then the cost and usage data is retrieved from <code>2017-01-01</code> up to and including <code>2017-04-30</code> but not including <code>2017-05-01</code>. ',
      }),
  ),
  GroupBy: z
    .intersection(
      GroupDefinitionsSchema,
      z
        .any()
        .meta({
          description: 'Groups only by <code>SUBSCRIPTION_ID</code>. Metadata is included.',
        }),
    )
    .exactOptional(),
  Granularity: z
    .intersection(
      GranularitySchema,
      z
        .any()
        .meta({
          description:
            "<p>If <code>GroupBy</code> is set, <code>Granularity</code> can't be set. If <code>Granularity</code> isn't set, the response object doesn't include <code>Granularity</code>, either <code>MONTHLY</code> or <code>DAILY</code>. If both <code>GroupBy</code> and <code>Granularity</code> aren't set, <code>GetReservationUtilization</code> defaults to <code>DAILY</code>.</p> <p>The <code>GetReservationUtilization</code> operation supports only <code>DAILY</code> and <code>MONTHLY</code> granularities.</p>",
        }),
    )
    .exactOptional(),
  Filter: z
    .intersection(
      ExpressionSchema,
      z
        .any()
        .meta({
          description:
            '<p>Filters utilization data by dimensions. You can filter by the following dimensions:</p> <ul> <li> <p>AZ</p> </li> <li> <p>CACHE_ENGINE</p> </li> <li> <p>DEPLOYMENT_OPTION</p> </li> <li> <p>INSTANCE_TYPE</p> </li> <li> <p>LINKED_ACCOUNT</p> </li> <li> <p>OPERATING_SYSTEM</p> </li> <li> <p>PLATFORM</p> </li> <li> <p>REGION</p> </li> <li> <p>SERVICE</p> </li> <li> <p>SCOPE</p> </li> <li> <p>TENANCY</p> </li> </ul> <p> <code>GetReservationUtilization</code> uses the same <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_Expression.html">Expression</a> object as the other operations, but only <code>AND</code> is supported among each dimension, and nesting is supported up to only one level deep. If there are multiple values for a dimension, they are OR\'d together.</p>',
        }),
    )
    .exactOptional(),
  SortBy: z
    .intersection(
      SortDefinitionSchema,
      z
        .any()
        .meta({
          description:
            '<p>The value that you want to sort the data by.</p> <p>The following values are supported for <code>Key</code>:</p> <ul> <li> <p> <code>UtilizationPercentage</code> </p> </li> <li> <p> <code>UtilizationPercentageInUnits</code> </p> </li> <li> <p> <code>PurchasedHours</code> </p> </li> <li> <p> <code>PurchasedUnits</code> </p> </li> <li> <p> <code>TotalActualHours</code> </p> </li> <li> <p> <code>TotalActualUnits</code> </p> </li> <li> <p> <code>UnusedHours</code> </p> </li> <li> <p> <code>UnusedUnits</code> </p> </li> <li> <p> <code>OnDemandCostOfRIHoursUsed</code> </p> </li> <li> <p> <code>NetRISavings</code> </p> </li> <li> <p> <code>TotalPotentialRISavings</code> </p> </li> <li> <p> <code>AmortizedUpfrontFee</code> </p> </li> <li> <p> <code>AmortizedRecurringFee</code> </p> </li> <li> <p> <code>TotalAmortizedFee</code> </p> </li> <li> <p> <code>RICostForUnusedHours</code> </p> </li> <li> <p> <code>RealizedSavings</code> </p> </li> <li> <p> <code>UnrealizedSavings</code> </p> </li> </ul> <p>The supported values for <code>SortOrder</code> are <code>ASCENDING</code> and <code>DESCENDING</code>.</p>',
        }),
    )
    .exactOptional(),
  NextPageToken: z
    .intersection(
      NextPageTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to retrieve the next set of results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of objects that you returned for this request. If more objects are available, in the response, Amazon Web Services provides a NextPageToken value that you can use in a subsequent call to get the next batch of objects.',
        }),
    )
    .exactOptional(),
})

export type GetReservationUtilizationRequest = z.infer<
  typeof GetReservationUtilizationRequestSchema
>

export const RightsizingRecommendationMetadataSchema = z
  .object({
    RecommendationId: z
      .intersection(
        GenericStringSchema,
        z.any().meta({ description: 'The ID for this specific recommendation.' }),
      )
      .exactOptional(),
    GenerationTimestamp: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description: 'The timestamp for when Amazon Web Services made this recommendation.',
          }),
      )
      .exactOptional(),
    LookbackPeriodInDays: z
      .intersection(
        LookbackPeriodInDaysSchema,
        z
          .any()
          .meta({
            description:
              'The number of days of previous usage that Amazon Web Services considers when making this recommendation.',
          }),
      )
      .exactOptional(),
    AdditionalMetadata: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description: 'Additional metadata that might be applicable to the recommendation.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Metadata for this recommendation set.' })

export type RightsizingRecommendationMetadata = z.infer<
  typeof RightsizingRecommendationMetadataSchema
>

export const RightsizingRecommendationSummarySchema = z
  .object({
    TotalRecommendationCount: z
      .intersection(
        GenericStringSchema,
        z.any().meta({ description: 'The total number of instance recommendations.' }),
      )
      .exactOptional(),
    EstimatedTotalMonthlySavingsAmount: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              'The estimated total savings resulting from modifications, on a monthly basis.',
          }),
      )
      .exactOptional(),
    SavingsCurrencyCode: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              'The currency code that Amazon Web Services used to calculate the savings.',
          }),
      )
      .exactOptional(),
    SavingsPercentage: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              " The savings percentage based on the recommended modifications. It's relative to the total On-Demand costs that are associated with these instances.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The summary of rightsizing recommendations ' })

export type RightsizingRecommendationSummary = z.infer<
  typeof RightsizingRecommendationSummarySchema
>

export const TagValuesListSchema = z.array(TagValuesSchema)

export type TagValuesList = z.infer<typeof TagValuesListSchema>

export const EC2ResourceDetailsSchema = z
  .object({
    HourlyOnDemandRate: z
      .intersection(
        GenericStringSchema,
        z.any().meta({ description: 'The hourly public On-Demand rate for the instance type.' }),
      )
      .exactOptional(),
    InstanceType: z
      .intersection(
        GenericStringSchema,
        z.any().meta({ description: 'The type of Amazon Web Services instance.' }),
      )
      .exactOptional(),
    Platform: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              'The platform of the Amazon Web Services instance. The platform is the specific combination of operating system, license model, and software on an instance.',
          }),
      )
      .exactOptional(),
    Region: z
      .intersection(
        GenericStringSchema,
        z.any().meta({ description: 'The Amazon Web Services Region of the instance.' }),
      )
      .exactOptional(),
    Sku: z
      .intersection(GenericStringSchema, z.any().meta({ description: 'The SKU of the product.' }))
      .exactOptional(),
    Memory: z
      .intersection(
        GenericStringSchema,
        z.any().meta({ description: 'The memory capacity of the Amazon Web Services instance.' }),
      )
      .exactOptional(),
    NetworkPerformance: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description: 'The network performance capacity of the Amazon Web Services instance.',
          }),
      )
      .exactOptional(),
    Storage: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              "The disk storage of the Amazon Web Services instance. This doesn't include EBS storage.",
          }),
      )
      .exactOptional(),
    Vcpu: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description: 'The number of VCPU cores in the Amazon Web Services instance type.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Details on the Amazon EC2 Resource.' })

export type EC2ResourceDetails = z.infer<typeof EC2ResourceDetailsSchema>

export const ResourceDetailsSchema = z
  .object({
    EC2ResourceDetails: z
      .intersection(
        EC2ResourceDetailsSchema,
        z.any().meta({ description: 'Details for the Amazon EC2 resource.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Details for the resource.' })

export type ResourceDetails = z.infer<typeof ResourceDetailsSchema>

export const EBSResourceUtilizationSchema = z
  .object({
    EbsReadOpsPerSecond: z
      .intersection(
        GenericStringSchema,
        z.any().meta({ description: 'The maximum number of read operations per second. ' }),
      )
      .exactOptional(),
    EbsWriteOpsPerSecond: z
      .intersection(
        GenericStringSchema,
        z.any().meta({ description: 'The maximum number of write operations per second. ' }),
      )
      .exactOptional(),
    EbsReadBytesPerSecond: z
      .intersection(
        GenericStringSchema,
        z.any().meta({ description: 'The maximum size of read operations per second ' }),
      )
      .exactOptional(),
    EbsWriteBytesPerSecond: z
      .intersection(
        GenericStringSchema,
        z.any().meta({ description: 'The maximum size of write operations per second. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The EBS field that contains a list of EBS metrics that are associated with the current instance. ',
  })

export type EBSResourceUtilization = z.infer<typeof EBSResourceUtilizationSchema>

export const DiskResourceUtilizationSchema = z
  .object({
    DiskReadOpsPerSecond: z
      .intersection(
        GenericStringSchema,
        z.any().meta({ description: 'The maximum number of read operations per second. ' }),
      )
      .exactOptional(),
    DiskWriteOpsPerSecond: z
      .intersection(
        GenericStringSchema,
        z.any().meta({ description: 'The maximum number of write operations per second. ' }),
      )
      .exactOptional(),
    DiskReadBytesPerSecond: z
      .intersection(
        GenericStringSchema,
        z.any().meta({ description: 'The maximum read throughput operations per second. ' }),
      )
      .exactOptional(),
    DiskWriteBytesPerSecond: z
      .intersection(
        GenericStringSchema,
        z.any().meta({ description: 'The maximum write throughput operations per second. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The field that contains a list of disk (local storage) metrics that are associated with the current instance. ',
  })

export type DiskResourceUtilization = z.infer<typeof DiskResourceUtilizationSchema>

export const NetworkResourceUtilizationSchema = z
  .object({
    NetworkInBytesPerSecond: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              'The network inbound throughput utilization measured in Bytes per second (Bps). ',
          }),
      )
      .exactOptional(),
    NetworkOutBytesPerSecond: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              'The network outbound throughput utilization measured in Bytes per second (Bps). ',
          }),
      )
      .exactOptional(),
    NetworkPacketsInPerSecond: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description: 'The network inbound packets that are measured in packets per second. ',
          }),
      )
      .exactOptional(),
    NetworkPacketsOutPerSecond: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description: 'The network outbound packets that are measured in packets per second. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The network field that contains a list of network metrics that are associated with the current instance. ',
  })

export type NetworkResourceUtilization = z.infer<typeof NetworkResourceUtilizationSchema>

export const EC2ResourceUtilizationSchema = z
  .object({
    MaxCpuUtilizationPercentage: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description: 'The maximum observed or expected CPU utilization of the instance.',
          }),
      )
      .exactOptional(),
    MaxMemoryUtilizationPercentage: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description: 'The maximum observed or expected memory utilization of the instance.',
          }),
      )
      .exactOptional(),
    MaxStorageUtilizationPercentage: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              "The maximum observed or expected storage utilization of the instance. This doesn't include EBS storage.",
          }),
      )
      .exactOptional(),
    EBSResourceUtilization: z
      .intersection(
        EBSResourceUtilizationSchema,
        z
          .any()
          .meta({
            description:
              'The EBS field that contains a list of EBS metrics that are associated with the current instance. ',
          }),
      )
      .exactOptional(),
    DiskResourceUtilization: z
      .intersection(
        DiskResourceUtilizationSchema,
        z
          .any()
          .meta({
            description:
              'The field that contains a list of disk (local storage) metrics that are associated with the current instance. ',
          }),
      )
      .exactOptional(),
    NetworkResourceUtilization: z
      .intersection(
        NetworkResourceUtilizationSchema,
        z
          .any()
          .meta({
            description:
              'The network field that contains a list of network metrics that are associated with the current instance. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Utilization metrics for the instance. ' })

export type EC2ResourceUtilization = z.infer<typeof EC2ResourceUtilizationSchema>

export const ResourceUtilizationSchema = z
  .object({
    EC2ResourceUtilization: z
      .intersection(
        EC2ResourceUtilizationSchema,
        z.any().meta({ description: 'The utilization of current Amazon EC2 instance. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Resource utilization of current resource. ' })

export type ResourceUtilization = z.infer<typeof ResourceUtilizationSchema>

export const CurrentInstanceSchema = z
  .object({
    ResourceId: z
      .intersection(
        GenericStringSchema,
        z.any().meta({ description: 'Resource ID of the current instance.' }),
      )
      .exactOptional(),
    InstanceName: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              "The name that you given an instance. This field shows as blank if you haven't given the instance a name.",
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagValuesListSchema,
        z
          .any()
          .meta({ description: 'Cost allocation resource tags that are applied to the instance.' }),
      )
      .exactOptional(),
    ResourceDetails: z
      .intersection(
        ResourceDetailsSchema,
        z.any().meta({ description: 'Details about the resource and utilization.' }),
      )
      .exactOptional(),
    ResourceUtilization: z
      .intersection(
        ResourceUtilizationSchema,
        z
          .any()
          .meta({
            description:
              'Utilization information of the current instance during the lookback period.',
          }),
      )
      .exactOptional(),
    ReservationCoveredHoursInLookbackPeriod: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              "The number of hours during the lookback period that's covered by reservations.",
          }),
      )
      .exactOptional(),
    SavingsPlansCoveredHoursInLookbackPeriod: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              "The number of hours during the lookback period that's covered by Savings Plans.",
          }),
      )
      .exactOptional(),
    OnDemandHoursInLookbackPeriod: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              "The number of hours during the lookback period that's billed at On-Demand rates.",
          }),
      )
      .exactOptional(),
    TotalRunningHoursInLookbackPeriod: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              'The total number of hours that the instance ran during the lookback period.',
          }),
      )
      .exactOptional(),
    MonthlyCost: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              'The current On-Demand cost of operating this instance on a monthly basis.',
          }),
      )
      .exactOptional(),
    CurrencyCode: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              'The currency code that Amazon Web Services used to calculate the costs for this instance.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Context about the current instance.' })

export type CurrentInstance = z.infer<typeof CurrentInstanceSchema>

export const RightsizingTypeSchema = z.enum(['TERMINATE', 'MODIFY'])

export type RightsizingType = z.infer<typeof RightsizingTypeSchema>

export const PlatformDifferenceSchema = z.enum([
  'HYPERVISOR',
  'NETWORK_INTERFACE',
  'STORAGE_INTERFACE',
  'INSTANCE_STORE_AVAILABILITY',
  'VIRTUALIZATION_TYPE',
])

export type PlatformDifference = z.infer<typeof PlatformDifferenceSchema>

export const PlatformDifferencesSchema = z.array(PlatformDifferenceSchema)

export type PlatformDifferences = z.infer<typeof PlatformDifferencesSchema>

export const TargetInstanceSchema = z
  .object({
    EstimatedMonthlyCost: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description: 'The expected cost to operate this instance type on a monthly basis.',
          }),
      )
      .exactOptional(),
    EstimatedMonthlySavings: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description: 'The estimated savings that result from modification, on a monthly basis.',
          }),
      )
      .exactOptional(),
    CurrencyCode: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              'The currency code that Amazon Web Services used to calculate the costs for this instance.',
          }),
      )
      .exactOptional(),
    DefaultTargetInstance: z
      .intersection(
        GenericBooleanSchema,
        z
          .any()
          .meta({
            description:
              'Determines whether this recommendation is the defaulted Amazon Web Services recommendation.',
          }),
      )
      .exactOptional(),
    ResourceDetails: z
      .intersection(
        ResourceDetailsSchema,
        z.any().meta({ description: 'Details on the target instance type. ' }),
      )
      .exactOptional(),
    ExpectedResourceUtilization: z
      .intersection(
        ResourceUtilizationSchema,
        z.any().meta({ description: 'The expected utilization metrics for target instance type.' }),
      )
      .exactOptional(),
    PlatformDifferences: z
      .intersection(
        PlatformDifferencesSchema,
        z
          .any()
          .meta({
            description:
              'Explains the actions that you might need to take to successfully migrate your workloads from the current instance type to the recommended instance type. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Details on recommended instance.' })

export type TargetInstance = z.infer<typeof TargetInstanceSchema>

export const TargetInstancesListSchema = z.array(TargetInstanceSchema)

export type TargetInstancesList = z.infer<typeof TargetInstancesListSchema>

export const ModifyRecommendationDetailSchema = z
  .object({
    TargetInstances: z
      .intersection(
        TargetInstancesListSchema,
        z
          .any()
          .meta({
            description:
              'Determines whether this instance type is the Amazon Web Services default recommendation.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Details for the modification recommendation.' })

export type ModifyRecommendationDetail = z.infer<typeof ModifyRecommendationDetailSchema>

export const TerminateRecommendationDetailSchema = z
  .object({
    EstimatedMonthlySavings: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description: 'The estimated savings that result from modification, on a monthly basis.',
          }),
      )
      .exactOptional(),
    CurrencyCode: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              'The currency code that Amazon Web Services used to calculate the costs for this instance.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Details on termination recommendation. ' })

export type TerminateRecommendationDetail = z.infer<typeof TerminateRecommendationDetailSchema>

export const FindingReasonCodeSchema = z.enum([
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
])

export type FindingReasonCode = z.infer<typeof FindingReasonCodeSchema>

export const FindingReasonCodesSchema = z.array(FindingReasonCodeSchema)

export type FindingReasonCodes = z.infer<typeof FindingReasonCodesSchema>

export const RightsizingRecommendationSchema = z
  .object({
    AccountId: z
      .intersection(
        GenericStringSchema,
        z.any().meta({ description: 'The account that this recommendation is for.' }),
      )
      .exactOptional(),
    CurrentInstance: z
      .intersection(
        CurrentInstanceSchema,
        z.any().meta({ description: 'Context regarding the current instance.' }),
      )
      .exactOptional(),
    RightsizingType: z
      .intersection(
        RightsizingTypeSchema,
        z
          .any()
          .meta({ description: 'A recommendation to either terminate or modify the resource.' }),
      )
      .exactOptional(),
    ModifyRecommendationDetail: z
      .intersection(
        ModifyRecommendationDetailSchema,
        z.any().meta({ description: 'The details for the modification recommendations. ' }),
      )
      .exactOptional(),
    TerminateRecommendationDetail: z
      .intersection(
        TerminateRecommendationDetailSchema,
        z.any().meta({ description: 'The details for termination recommendations.' }),
      )
      .exactOptional(),
    FindingReasonCodes: z
      .intersection(
        FindingReasonCodesSchema,
        z
          .any()
          .meta({
            description:
              'The list of possible reasons why the recommendation is generated, such as under- or over-utilization of specific metrics (for example, CPU, Memory, Network). ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Recommendations to rightsize resources.' })

export type RightsizingRecommendation = z.infer<typeof RightsizingRecommendationSchema>

export const RightsizingRecommendationListSchema = z.array(RightsizingRecommendationSchema)

export type RightsizingRecommendationList = z.infer<typeof RightsizingRecommendationListSchema>

export const RecommendationTargetSchema = z.enum(['SAME_INSTANCE_FAMILY', 'CROSS_INSTANCE_FAMILY'])

export type RecommendationTarget = z.infer<typeof RecommendationTargetSchema>

export const RightsizingRecommendationConfigurationSchema = z
  .object({
    RecommendationTarget: z.intersection(
      RecommendationTargetSchema,
      z
        .any()
        .meta({
          description:
            'The option to see recommendations within the same instance family or recommendations for instances across other families. The default value is <code>SAME_INSTANCE_FAMILY</code>. ',
        }),
    ),
    BenefitsConsidered: z.intersection(
      GenericBooleanSchema,
      z
        .any()
        .meta({
          description:
            'The option to consider RI or Savings Plans discount benefits in your savings calculation. The default value is <code>TRUE</code>. ',
        }),
    ),
  })
  .meta({
    description:
      'You can use <code>RightsizingRecommendationConfiguration</code> to customize recommendations across two attributes. You can choose to view recommendations for instances within the same instance families or across different instance families. You can also choose to view your estimated savings that are associated with recommendations with consideration of existing Savings Plans or Reserved Instance (RI) benefits, or neither. ',
  })

export type RightsizingRecommendationConfiguration = z.infer<
  typeof RightsizingRecommendationConfigurationSchema
>

export const GetRightsizingRecommendationResponseSchema = z.object({
  Metadata: z
    .intersection(
      RightsizingRecommendationMetadataSchema,
      z.any().meta({ description: 'Information regarding this specific recommendation set.' }),
    )
    .exactOptional(),
  Summary: z
    .intersection(
      RightsizingRecommendationSummarySchema,
      z.any().meta({ description: 'Summary of this recommendation set.' }),
    )
    .exactOptional(),
  RightsizingRecommendations: z
    .intersection(
      RightsizingRecommendationListSchema,
      z.any().meta({ description: 'Recommendations to rightsize resources.' }),
    )
    .exactOptional(),
  NextPageToken: z
    .intersection(
      NextPageTokenSchema,
      z.any().meta({ description: 'The token to retrieve the next set of results.' }),
    )
    .exactOptional(),
  Configuration: z
    .intersection(
      RightsizingRecommendationConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'You can use Configuration to customize recommendations across two attributes. You can choose to view recommendations for instances within the same instance families or across different instance families. You can also choose to view your estimated savings that are associated with recommendations with consideration of existing Savings Plans or RI benefits, or neither. ',
        }),
    )
    .exactOptional(),
})

export type GetRightsizingRecommendationResponse = z.infer<
  typeof GetRightsizingRecommendationResponseSchema
>

export const GetRightsizingRecommendationRequestSchema = z.object({
  Filter: ExpressionSchema.exactOptional(),
  Configuration: z
    .intersection(
      RightsizingRecommendationConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'You can use Configuration to customize recommendations across two attributes. You can choose to view recommendations for instances within the same instance families or across different instance families. You can also choose to view your estimated savings that are associated with recommendations with consideration of existing Savings Plans or RI benefits, or neither. ',
        }),
    )
    .exactOptional(),
  Service: z.intersection(
    GenericStringSchema,
    z
      .any()
      .meta({
        description:
          'The specific service that you want recommendations for. The only valid value for <code>GetRightsizingRecommendation</code> is "<code>AmazonEC2</code>".',
      }),
  ),
  PageSize: z
    .intersection(
      NonNegativeIntegerSchema,
      z
        .any()
        .meta({
          description:
            'The number of recommendations that you want returned in a single response object.',
        }),
    )
    .exactOptional(),
  NextPageToken: z
    .intersection(
      NextPageTokenSchema,
      z
        .any()
        .meta({
          description:
            'The pagination token that indicates the next set of results that you want to retrieve.',
        }),
    )
    .exactOptional(),
})

export type GetRightsizingRecommendationRequest = z.infer<
  typeof GetRightsizingRecommendationRequestSchema
>

export const SavingsPlansCoverageDataSchema = z
  .object({
    SpendCoveredBySavingsPlans: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              "The amount of your Amazon Web Services usage that's covered by a Savings Plans.",
          }),
      )
      .exactOptional(),
    OnDemandCost: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description: 'The cost of your Amazon Web Services usage at the public On-Demand rate.',
          }),
      )
      .exactOptional(),
    TotalCost: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              'The total cost of your Amazon Web Services usage, regardless of your purchase option.',
          }),
      )
      .exactOptional(),
    CoveragePercentage: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              'The percentage of your existing Savings Plans covered usage, divided by all of your eligible Savings Plans usage in an account (or set of accounts).',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specific coverage percentage, On-Demand costs, and spend covered by Savings Plans, and total Savings Plans costs for an account.',
  })

export type SavingsPlansCoverageData = z.infer<typeof SavingsPlansCoverageDataSchema>

export const SavingsPlansCoverageSchema = z
  .object({
    Attributes: z
      .intersection(
        AttributesSchema,
        z
          .any()
          .meta({
            description: 'The attribute that applies to a specific <code>Dimension</code>.',
          }),
      )
      .exactOptional(),
    Coverage: z
      .intersection(
        SavingsPlansCoverageDataSchema,
        z
          .any()
          .meta({
            description:
              'The amount of Savings Plans eligible usage that the Savings Plans covered.',
          }),
      )
      .exactOptional(),
    TimePeriod: DateIntervalSchema.exactOptional(),
  })
  .meta({
    description:
      "The amount of Savings Plans eligible usage that's covered by Savings Plans. All calculations consider the On-Demand equivalent of your Savings Plans usage.",
  })

export type SavingsPlansCoverage = z.infer<typeof SavingsPlansCoverageSchema>

export const SavingsPlansCoveragesSchema = z.array(SavingsPlansCoverageSchema)

export type SavingsPlansCoverages = z.infer<typeof SavingsPlansCoveragesSchema>

export const GetSavingsPlansCoverageResponseSchema = z.object({
  SavingsPlansCoverages: z.intersection(
    SavingsPlansCoveragesSchema,
    z.any().meta({ description: 'The amount of spend that your Savings Plans covered.' }),
  ),
  NextToken: z
    .intersection(
      NextPageTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to retrieve the next set of results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size.',
        }),
    )
    .exactOptional(),
})

export type GetSavingsPlansCoverageResponse = z.infer<typeof GetSavingsPlansCoverageResponseSchema>

export const GetSavingsPlansCoverageRequestSchema = z.object({
  TimePeriod: z.intersection(
    DateIntervalSchema,
    z
      .any()
      .meta({
        description:
          "The time period that you want the usage and costs for. The <code>Start</code> date must be within 13 months. The <code>End</code> date must be after the <code>Start</code> date, and before the current date. Future dates can't be used as an <code>End</code> date.",
      }),
  ),
  GroupBy: z
    .intersection(
      GroupDefinitionsSchema,
      z
        .any()
        .meta({
          description:
            'You can group the data using the attributes <code>INSTANCE_FAMILY</code>, <code>REGION</code>, or <code>SERVICE</code>.',
        }),
    )
    .exactOptional(),
  Granularity: z
    .intersection(
      GranularitySchema,
      z
        .any()
        .meta({
          description:
            "<p>The granularity of the Amazon Web Services cost data for your Savings Plans. <code>Granularity</code> can't be set if <code>GroupBy</code> is set.</p> <p>The <code>GetSavingsPlansCoverage</code> operation supports only <code>DAILY</code> and <code>MONTHLY</code> granularities.</p>",
        }),
    )
    .exactOptional(),
  Filter: z
    .intersection(
      ExpressionSchema,
      z
        .any()
        .meta({
          description:
            '<p>Filters Savings Plans coverage data by dimensions. You can filter data for Savings Plans usage with the following dimensions:</p> <ul> <li> <p> <code>LINKED_ACCOUNT</code> </p> </li> <li> <p> <code>REGION</code> </p> </li> <li> <p> <code>SERVICE</code> </p> </li> <li> <p> <code>INSTANCE_FAMILY</code> </p> </li> </ul> <p> <code>GetSavingsPlansCoverage</code> uses the same <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_Expression.html">Expression</a> object as the other operations, but only <code>AND</code> is supported among each dimension. If there are multiple values for a dimension, they are OR\'d together.</p> <p>Cost category is also supported.</p>',
        }),
    )
    .exactOptional(),
  Metrics: z
    .intersection(
      MetricNamesSchema,
      z
        .any()
        .meta({
          description:
            'The measurement that you want your Savings Plans coverage reported in. The only valid value is <code>SpendCoveredBySavingsPlans</code>.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextPageTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to retrieve the next set of results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The number of items to be returned in a response. The default is <code>20</code>, with a minimum value of <code>1</code>.',
        }),
    )
    .exactOptional(),
  SortBy: z
    .intersection(
      SortDefinitionSchema,
      z
        .any()
        .meta({
          description:
            '<p>The value that you want to sort the data by.</p> <p>The following values are supported for <code>Key</code>:</p> <ul> <li> <p> <code>SpendCoveredBySavingsPlan</code> </p> </li> <li> <p> <code>OnDemandCost</code> </p> </li> <li> <p> <code>CoveragePercentage</code> </p> </li> <li> <p> <code>TotalCost</code> </p> </li> <li> <p> <code>InstanceFamily</code> </p> </li> <li> <p> <code>Region</code> </p> </li> <li> <p> <code>Service</code> </p> </li> </ul> <p>The supported values for <code>SortOrder</code> are <code>ASCENDING</code> and <code>DESCENDING</code>.</p>',
        }),
    )
    .exactOptional(),
})

export type GetSavingsPlansCoverageRequest = z.infer<typeof GetSavingsPlansCoverageRequestSchema>

export const SavingsPlansPurchaseRecommendationMetadataSchema = z
  .object({
    RecommendationId: z
      .intersection(
        GenericStringSchema,
        z.any().meta({ description: 'The unique identifier for the recommendation set.' }),
      )
      .exactOptional(),
    GenerationTimestamp: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description: 'The timestamp that shows when the recommendations were generated.',
          }),
      )
      .exactOptional(),
    AdditionalMetadata: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description: 'Additional metadata that might be applicable to the recommendation.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Metadata about your Savings Plans Purchase Recommendations.' })

export type SavingsPlansPurchaseRecommendationMetadata = z.infer<
  typeof SavingsPlansPurchaseRecommendationMetadataSchema
>

export const SupportedSavingsPlansTypeSchema = z.enum([
  'COMPUTE_SP',
  'EC2_INSTANCE_SP',
  'SAGEMAKER_SP',
])

export type SupportedSavingsPlansType = z.infer<typeof SupportedSavingsPlansTypeSchema>

export const SavingsPlansDetailsSchema = z
  .object({
    Region: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              'A collection of Amazon Web Services resources in a geographic area. Each Amazon Web Services Region is isolated and independent of the other Regions.',
          }),
      )
      .exactOptional(),
    InstanceFamily: z
      .intersection(
        GenericStringSchema,
        z.any().meta({ description: 'A group of instance types that Savings Plans applies to.' }),
      )
      .exactOptional(),
    OfferingId: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description: "The unique ID that's used to distinguish Savings Plans from one another.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The attribute details on a specific Savings Plan.' })

export type SavingsPlansDetails = z.infer<typeof SavingsPlansDetailsSchema>

export const SavingsPlansPurchaseRecommendationDetailSchema = z
  .object({
    SavingsPlansDetails: z
      .intersection(
        SavingsPlansDetailsSchema,
        z.any().meta({ description: 'Details for your recommended Savings Plans.' }),
      )
      .exactOptional(),
    AccountId: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({ description: 'The <code>AccountID</code> the recommendation is generated for.' }),
      )
      .exactOptional(),
    UpfrontCost: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              'The upfront cost of the recommended Savings Plans, based on the selected payment option.',
          }),
      )
      .exactOptional(),
    EstimatedROI: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              "The estimated return on investment that's based on the recommended Savings Plans that you purchased. This is calculated as <code>estimatedSavingsAmount</code>/ <code>estimatedSPCost</code>*100.",
          }),
      )
      .exactOptional(),
    CurrencyCode: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              'The currency code that Amazon Web Services used to generate the recommendations and present potential savings.',
          }),
      )
      .exactOptional(),
    EstimatedSPCost: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              'The cost of the recommended Savings Plans over the length of the lookback period.',
          }),
      )
      .exactOptional(),
    EstimatedOnDemandCost: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              'The remaining On-Demand cost estimated to not be covered by the recommended Savings Plans, over the length of the lookback period.',
          }),
      )
      .exactOptional(),
    EstimatedOnDemandCostWithCurrentCommitment: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              ' The estimated On-Demand costs you expect with no additional commitment, based on your usage of the selected time period and the Savings Plans you own. ',
          }),
      )
      .exactOptional(),
    EstimatedSavingsAmount: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              "The estimated savings amount that's based on the recommended Savings Plans over the length of the lookback period.",
          }),
      )
      .exactOptional(),
    EstimatedSavingsPercentage: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              'The estimated savings percentage relative to the total cost of applicable On-Demand usage over the lookback period.',
          }),
      )
      .exactOptional(),
    HourlyCommitmentToPurchase: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              "The recommended hourly commitment level for the Savings Plans type and the configuration that's based on the usage during the lookback period.",
          }),
      )
      .exactOptional(),
    EstimatedAverageUtilization: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({ description: 'The estimated utilization of the recommended Savings Plans.' }),
      )
      .exactOptional(),
    EstimatedMonthlySavingsAmount: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              'The estimated monthly savings amount based on the recommended Savings Plans.',
          }),
      )
      .exactOptional(),
    CurrentMinimumHourlyOnDemandSpend: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              'The lowest value of hourly On-Demand spend over the lookback period of the applicable usage type.',
          }),
      )
      .exactOptional(),
    CurrentMaximumHourlyOnDemandSpend: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              'The highest value of hourly On-Demand spend over the lookback period of the applicable usage type.',
          }),
      )
      .exactOptional(),
    CurrentAverageHourlyOnDemandSpend: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              'The average value of hourly On-Demand spend over the lookback period of the applicable usage type.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Details for your recommended Savings Plans.' })

export type SavingsPlansPurchaseRecommendationDetail = z.infer<
  typeof SavingsPlansPurchaseRecommendationDetailSchema
>

export const SavingsPlansPurchaseRecommendationDetailListSchema = z.array(
  SavingsPlansPurchaseRecommendationDetailSchema,
)

export type SavingsPlansPurchaseRecommendationDetailList = z.infer<
  typeof SavingsPlansPurchaseRecommendationDetailListSchema
>

export const SavingsPlansPurchaseRecommendationSummarySchema = z
  .object({
    EstimatedROI: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              "The estimated return on investment that's based on the recommended Savings Plans and estimated savings.",
          }),
      )
      .exactOptional(),
    CurrencyCode: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              'The currency code that Amazon Web Services used to generate the recommendations and present potential savings.',
          }),
      )
      .exactOptional(),
    EstimatedTotalCost: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              'The estimated total cost of the usage after purchasing the recommended Savings Plans. This is a sum of the cost of Savings Plans during this term, and the remaining On-Demand usage.',
          }),
      )
      .exactOptional(),
    CurrentOnDemandSpend: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              'The current total on demand spend of the applicable usage types over the lookback period.',
          }),
      )
      .exactOptional(),
    EstimatedSavingsAmount: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              'The estimated total savings over the lookback period, based on the purchase of the recommended Savings Plans.',
          }),
      )
      .exactOptional(),
    TotalRecommendationCount: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              'The aggregate number of Savings Plans recommendations that exist for your account.',
          }),
      )
      .exactOptional(),
    DailyCommitmentToPurchase: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description: 'The recommended Savings Plans cost on a daily (24 hourly) basis.',
          }),
      )
      .exactOptional(),
    HourlyCommitmentToPurchase: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              "The recommended hourly commitment that's based on the recommendation parameters.",
          }),
      )
      .exactOptional(),
    EstimatedSavingsPercentage: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              'The estimated savings relative to the total cost of On-Demand usage, over the lookback period. This is calculated as <code>estimatedSavingsAmount</code>/ <code>CurrentOnDemandSpend</code>*100.',
          }),
      )
      .exactOptional(),
    EstimatedMonthlySavingsAmount: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              "The estimated monthly savings amount that's based on the recommended Savings Plans purchase.",
          }),
      )
      .exactOptional(),
    EstimatedOnDemandCostWithCurrentCommitment: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              "The estimated On-Demand costs you expect with no additional commitment. It's based on your usage of the selected time period and the Savings Plans you own. ",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Summary metrics for your Savings Plans Purchase Recommendations.' })

export type SavingsPlansPurchaseRecommendationSummary = z.infer<
  typeof SavingsPlansPurchaseRecommendationSummarySchema
>

export const SavingsPlansPurchaseRecommendationSchema = z
  .object({
    AccountScope: z
      .intersection(
        AccountScopeSchema,
        z
          .any()
          .meta({
            description:
              'The account scope that you want your recommendations for. Amazon Web Services calculates recommendations that include the management account and member accounts if the value is set to <code>PAYER</code>. If the value is <code>LINKED</code>, recommendations are calculated for individual member accounts only.',
          }),
      )
      .exactOptional(),
    SavingsPlansType: z
      .intersection(
        SupportedSavingsPlansTypeSchema,
        z.any().meta({ description: 'The requested Savings Plans recommendation type.' }),
      )
      .exactOptional(),
    TermInYears: z
      .intersection(
        TermInYearsSchema,
        z
          .any()
          .meta({
            description:
              "The Savings Plans recommendation term in years. It's used to generate the recommendation.",
          }),
      )
      .exactOptional(),
    PaymentOption: z
      .intersection(
        PaymentOptionSchema,
        z
          .any()
          .meta({ description: "The payment option that's used to generate the recommendation." }),
      )
      .exactOptional(),
    LookbackPeriodInDays: z
      .intersection(
        LookbackPeriodInDaysSchema,
        z
          .any()
          .meta({
            description: "The lookback period in days that's used to generate the recommendation.",
          }),
      )
      .exactOptional(),
    SavingsPlansPurchaseRecommendationDetails: z
      .intersection(
        SavingsPlansPurchaseRecommendationDetailListSchema,
        z
          .any()
          .meta({
            description:
              'Details for the Savings Plans that we recommend that you purchase to cover existing Savings Plans eligible workloads.',
          }),
      )
      .exactOptional(),
    SavingsPlansPurchaseRecommendationSummary: z
      .intersection(
        SavingsPlansPurchaseRecommendationSummarySchema,
        z.any().meta({ description: 'Summary metrics for your Savings Plans Recommendations. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains your request parameters, Savings Plan Recommendations Summary, and Details.',
  })

export type SavingsPlansPurchaseRecommendation = z.infer<
  typeof SavingsPlansPurchaseRecommendationSchema
>

export const GetSavingsPlansPurchaseRecommendationResponseSchema = z.object({
  Metadata: z
    .intersection(
      SavingsPlansPurchaseRecommendationMetadataSchema,
      z.any().meta({ description: 'Information that regards this specific recommendation set.' }),
    )
    .exactOptional(),
  SavingsPlansPurchaseRecommendation: z
    .intersection(
      SavingsPlansPurchaseRecommendationSchema,
      z
        .any()
        .meta({
          description:
            'Contains your request parameters, Savings Plan Recommendations Summary, and Details.',
        }),
    )
    .exactOptional(),
  NextPageToken: z
    .intersection(
      NextPageTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of retrievable results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size.',
        }),
    )
    .exactOptional(),
})

export type GetSavingsPlansPurchaseRecommendationResponse = z.infer<
  typeof GetSavingsPlansPurchaseRecommendationResponseSchema
>

export const GetSavingsPlansPurchaseRecommendationRequestSchema = z.object({
  SavingsPlansType: z.intersection(
    SupportedSavingsPlansTypeSchema,
    z.any().meta({ description: "The Savings Plans recommendation type that's requested." }),
  ),
  TermInYears: z.intersection(
    TermInYearsSchema,
    z
      .any()
      .meta({
        description:
          "The savings plan recommendation term that's used to generate these recommendations.",
      }),
  ),
  PaymentOption: z.intersection(
    PaymentOptionSchema,
    z
      .any()
      .meta({ description: "The payment option that's used to generate these recommendations." }),
  ),
  AccountScope: z
    .intersection(
      AccountScopeSchema,
      z
        .any()
        .meta({
          description:
            'The account scope that you want your recommendations for. Amazon Web Services calculates recommendations including the management account and member accounts if the value is set to <code>PAYER</code>. If the value is <code>LINKED</code>, recommendations are calculated for individual member accounts only.',
        }),
    )
    .exactOptional(),
  NextPageToken: z
    .intersection(
      NextPageTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to retrieve the next set of results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size.',
        }),
    )
    .exactOptional(),
  PageSize: z
    .intersection(
      NonNegativeIntegerSchema,
      z
        .any()
        .meta({
          description:
            'The number of recommendations that you want returned in a single response object.',
        }),
    )
    .exactOptional(),
  LookbackPeriodInDays: z.intersection(
    LookbackPeriodInDaysSchema,
    z
      .any()
      .meta({ description: "The lookback period that's used to generate the recommendation." }),
  ),
  Filter: z
    .intersection(
      ExpressionSchema,
      z
        .any()
        .meta({
          description:
            "<p>You can filter your recommendations by Account ID with the <code>LINKED_ACCOUNT</code> dimension. To filter your recommendations by Account ID, specify <code>Key</code> as <code>LINKED_ACCOUNT</code> and <code>Value</code> as the comma-separated Acount ID(s) that you want to see Savings Plans purchase recommendations for.</p> <p>For GetSavingsPlansPurchaseRecommendation, the <code>Filter</code> doesn't include <code>CostCategories</code> or <code>Tags</code>. It only includes <code>Dimensions</code>. With <code>Dimensions</code>, <code>Key</code> must be <code>LINKED_ACCOUNT</code> and <code>Value</code> can be a single Account ID or multiple comma-separated Account IDs that you want to see Savings Plans Purchase Recommendations for. <code>AND</code> and <code>OR</code> operators are not supported.</p>",
        }),
    )
    .exactOptional(),
})

export type GetSavingsPlansPurchaseRecommendationRequest = z.infer<
  typeof GetSavingsPlansPurchaseRecommendationRequestSchema
>

export const SavingsPlansUtilizationSchema = z
  .object({
    TotalCommitment: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              "The total amount of Savings Plans commitment that's been purchased in an account (or set of accounts).",
          }),
      )
      .exactOptional(),
    UsedCommitment: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              'The amount of your Savings Plans commitment that was consumed from Savings Plans eligible usage in a specific period.',
          }),
      )
      .exactOptional(),
    UnusedCommitment: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              "The amount of your Savings Plans commitment that wasn't consumed from Savings Plans eligible usage in a specific period.",
          }),
      )
      .exactOptional(),
    UtilizationPercentage: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              'The amount of <code>UsedCommitment</code> divided by the <code>TotalCommitment</code> for your Savings Plans.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: "The measurement of how well you're using your existing Savings Plans." })

export type SavingsPlansUtilization = z.infer<typeof SavingsPlansUtilizationSchema>

export const SavingsPlansSavingsSchema = z
  .object({
    NetSavings: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              "The savings amount that you're accumulating for the usage that's covered by a Savings Plans, when compared to the On-Demand equivalent of the same usage.",
          }),
      )
      .exactOptional(),
    OnDemandCostEquivalent: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              'How much the amount that the usage would have cost if it was accrued at the On-Demand rate.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "The amount of savings that you're accumulating, against the public On-Demand rate of the usage accrued in an account.",
  })

export type SavingsPlansSavings = z.infer<typeof SavingsPlansSavingsSchema>

export const SavingsPlansAmortizedCommitmentSchema = z
  .object({
    AmortizedRecurringCommitment: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              'The amortized amount of your Savings Plans commitment that was purchased with either a <code>Partial</code> or a <code>NoUpfront</code>.',
          }),
      )
      .exactOptional(),
    AmortizedUpfrontCommitment: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              'The amortized amount of your Savings Plans commitment that was purchased with an <code>Upfront</code> or <code>PartialUpfront</code> Savings Plans.',
          }),
      )
      .exactOptional(),
    TotalAmortizedCommitment: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              'The total amortized amount of your Savings Plans commitment, regardless of your Savings Plans purchase method. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The amortized amount of Savings Plans purchased in a specific account during a specific time interval.',
  })

export type SavingsPlansAmortizedCommitment = z.infer<typeof SavingsPlansAmortizedCommitmentSchema>

export const SavingsPlansUtilizationByTimeSchema = z
  .object({
    TimePeriod: DateIntervalSchema,
    Utilization: z.intersection(
      SavingsPlansUtilizationSchema,
      z
        .any()
        .meta({
          description:
            'A ratio of your effectiveness of using existing Savings Plans to apply to workloads that are Savings Plans eligible.',
        }),
    ),
    Savings: z
      .intersection(
        SavingsPlansSavingsSchema,
        z
          .any()
          .meta({
            description:
              "The amount that's saved by using existing Savings Plans. Savings returns both net savings from Savings Plans and also the <code>onDemandCostEquivalent</code> of the Savings Plans when considering the utilization rate.",
          }),
      )
      .exactOptional(),
    AmortizedCommitment: z
      .intersection(
        SavingsPlansAmortizedCommitmentSchema,
        z
          .any()
          .meta({
            description:
              'The total amortized commitment for a Savings Plans. This includes the sum of the upfront and recurring Savings Plans fees.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The amount of Savings Plans utilization (in hours).' })

export type SavingsPlansUtilizationByTime = z.infer<typeof SavingsPlansUtilizationByTimeSchema>

export const SavingsPlansUtilizationsByTimeSchema = z.array(SavingsPlansUtilizationByTimeSchema)

export type SavingsPlansUtilizationsByTime = z.infer<typeof SavingsPlansUtilizationsByTimeSchema>

export const SavingsPlansUtilizationAggregatesSchema = z
  .object({
    Utilization: z.intersection(
      SavingsPlansUtilizationSchema,
      z
        .any()
        .meta({
          description:
            'A ratio of your effectiveness of using existing Savings Plans to apply to workloads that are Savings Plans eligible.',
        }),
    ),
    Savings: z
      .intersection(
        SavingsPlansSavingsSchema,
        z
          .any()
          .meta({
            description:
              "The amount that's saved by using existing Savings Plans. Savings returns both net savings from Savings Plans and also the <code>onDemandCostEquivalent</code> of the Savings Plans when considering the utilization rate.",
          }),
      )
      .exactOptional(),
    AmortizedCommitment: z
      .intersection(
        SavingsPlansAmortizedCommitmentSchema,
        z
          .any()
          .meta({
            description:
              'The total amortized commitment for a Savings Plans. This includes the sum of the upfront and recurring Savings Plans fees.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The aggregated utilization metrics for your Savings Plans usage.' })

export type SavingsPlansUtilizationAggregates = z.infer<
  typeof SavingsPlansUtilizationAggregatesSchema
>

export const GetSavingsPlansUtilizationResponseSchema = z.object({
  SavingsPlansUtilizationsByTime: z
    .intersection(
      SavingsPlansUtilizationsByTimeSchema,
      z
        .any()
        .meta({
          description:
            'The amount of cost/commitment that you used your Savings Plans. You can use it to specify date ranges.',
        }),
    )
    .exactOptional(),
  Total: z.intersection(
    SavingsPlansUtilizationAggregatesSchema,
    z
      .any()
      .meta({
        description:
          'The total amount of cost/commitment that you used your Savings Plans, regardless of date ranges.',
      }),
  ),
})

export type GetSavingsPlansUtilizationResponse = z.infer<
  typeof GetSavingsPlansUtilizationResponseSchema
>

export const GetSavingsPlansUtilizationRequestSchema = z.object({
  TimePeriod: z.intersection(
    DateIntervalSchema,
    z
      .any()
      .meta({
        description:
          "The time period that you want the usage and costs for. The <code>Start</code> date must be within 13 months. The <code>End</code> date must be after the <code>Start</code> date, and before the current date. Future dates can't be used as an <code>End</code> date.",
      }),
  ),
  Granularity: z
    .intersection(
      GranularitySchema,
      z
        .any()
        .meta({
          description:
            '<p>The granularity of the Amazon Web Services utillization data for your Savings Plans.</p> <p>The <code>GetSavingsPlansUtilization</code> operation supports only <code>DAILY</code> and <code>MONTHLY</code> granularities.</p>',
        }),
    )
    .exactOptional(),
  Filter: z
    .intersection(
      ExpressionSchema,
      z
        .any()
        .meta({
          description:
            '<p>Filters Savings Plans utilization coverage data for active Savings Plans dimensions. You can filter data with the following dimensions:</p> <ul> <li> <p> <code>LINKED_ACCOUNT</code> </p> </li> <li> <p> <code>SAVINGS_PLAN_ARN</code> </p> </li> <li> <p> <code>SAVINGS_PLANS_TYPE</code> </p> </li> <li> <p> <code>REGION</code> </p> </li> <li> <p> <code>PAYMENT_OPTION</code> </p> </li> <li> <p> <code>INSTANCE_TYPE_FAMILY</code> </p> </li> </ul> <p> <code>GetSavingsPlansUtilization</code> uses the same <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_Expression.html">Expression</a> object as the other operations, but only <code>AND</code> is supported among each dimension.</p>',
        }),
    )
    .exactOptional(),
  SortBy: z
    .intersection(
      SortDefinitionSchema,
      z
        .any()
        .meta({
          description:
            '<p>The value that you want to sort the data by.</p> <p>The following values are supported for <code>Key</code>:</p> <ul> <li> <p> <code>UtilizationPercentage</code> </p> </li> <li> <p> <code>TotalCommitment</code> </p> </li> <li> <p> <code>UsedCommitment</code> </p> </li> <li> <p> <code>UnusedCommitment</code> </p> </li> <li> <p> <code>NetSavings</code> </p> </li> </ul> <p>The supported values for <code>SortOrder</code> are <code>ASCENDING</code> and <code>DESCENDING</code>.</p>',
        }),
    )
    .exactOptional(),
})

export type GetSavingsPlansUtilizationRequest = z.infer<
  typeof GetSavingsPlansUtilizationRequestSchema
>

export const SavingsPlanArnSchema = z.string()

export type SavingsPlanArn = z.infer<typeof SavingsPlanArnSchema>

export const SavingsPlansUtilizationDetailSchema = z
  .object({
    SavingsPlanArn: z
      .intersection(
        SavingsPlanArnSchema,
        z
          .any()
          .meta({
            description: 'The unique Amazon Resource Name (ARN) for a particular Savings Plan.',
          }),
      )
      .exactOptional(),
    Attributes: z
      .intersection(
        AttributesSchema,
        z
          .any()
          .meta({
            description: 'The attribute that applies to a specific <code>Dimension</code>.',
          }),
      )
      .exactOptional(),
    Utilization: z
      .intersection(
        SavingsPlansUtilizationSchema,
        z
          .any()
          .meta({
            description:
              'A ratio of your effectiveness of using existing Savings Plans to apply to workloads that are Savings Plans eligible.',
          }),
      )
      .exactOptional(),
    Savings: z
      .intersection(
        SavingsPlansSavingsSchema,
        z
          .any()
          .meta({
            description:
              'The amount saved by using existing Savings Plans. Savings returns both net savings from savings plans and also the <code>onDemandCostEquivalent</code> of the Savings Plans when considering the utilization rate.',
          }),
      )
      .exactOptional(),
    AmortizedCommitment: z
      .intersection(
        SavingsPlansAmortizedCommitmentSchema,
        z
          .any()
          .meta({
            description:
              'The total amortized commitment for a Savings Plans. Includes the sum of the upfront and recurring Savings Plans fees.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A single daily or monthly Savings Plans utilization rate and details for your account. A management account in an organization have access to member accounts. You can use <code>GetDimensionValues</code> to determine the possible dimension values. ',
  })

export type SavingsPlansUtilizationDetail = z.infer<typeof SavingsPlansUtilizationDetailSchema>

export const SavingsPlansUtilizationDetailsSchema = z.array(SavingsPlansUtilizationDetailSchema)

export type SavingsPlansUtilizationDetails = z.infer<typeof SavingsPlansUtilizationDetailsSchema>

export const GetSavingsPlansUtilizationDetailsResponseSchema = z.object({
  SavingsPlansUtilizationDetails: z.intersection(
    SavingsPlansUtilizationDetailsSchema,
    z
      .any()
      .meta({
        description:
          'Retrieves a single daily or monthly Savings Plans utilization rate and details for your account.',
      }),
  ),
  Total: z
    .intersection(
      SavingsPlansUtilizationAggregatesSchema,
      z
        .any()
        .meta({ description: 'The total Savings Plans utilization, regardless of time period.' }),
    )
    .exactOptional(),
  TimePeriod: DateIntervalSchema,
  NextToken: z
    .intersection(
      NextPageTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to retrieve the next set of results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size.',
        }),
    )
    .exactOptional(),
})

export type GetSavingsPlansUtilizationDetailsResponse = z.infer<
  typeof GetSavingsPlansUtilizationDetailsResponseSchema
>

export const SavingsPlansDataTypeSchema = z.enum([
  'ATTRIBUTES',
  'UTILIZATION',
  'AMORTIZED_COMMITMENT',
  'SAVINGS',
])

export type SavingsPlansDataType = z.infer<typeof SavingsPlansDataTypeSchema>

export const SavingsPlansDataTypesSchema = z.array(SavingsPlansDataTypeSchema)

export type SavingsPlansDataTypes = z.infer<typeof SavingsPlansDataTypesSchema>

export const GetSavingsPlansUtilizationDetailsRequestSchema = z.object({
  TimePeriod: z.intersection(
    DateIntervalSchema,
    z
      .any()
      .meta({
        description:
          "The time period that you want the usage and costs for. The <code>Start</code> date must be within 13 months. The <code>End</code> date must be after the <code>Start</code> date, and before the current date. Future dates can't be used as an <code>End</code> date.",
      }),
  ),
  Filter: z
    .intersection(
      ExpressionSchema,
      z
        .any()
        .meta({
          description:
            '<p>Filters Savings Plans utilization coverage data for active Savings Plans dimensions. You can filter data with the following dimensions:</p> <ul> <li> <p> <code>LINKED_ACCOUNT</code> </p> </li> <li> <p> <code>SAVINGS_PLAN_ARN</code> </p> </li> <li> <p> <code>REGION</code> </p> </li> <li> <p> <code>PAYMENT_OPTION</code> </p> </li> <li> <p> <code>INSTANCE_TYPE_FAMILY</code> </p> </li> </ul> <p> <code>GetSavingsPlansUtilizationDetails</code> uses the same <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_Expression.html">Expression</a> object as the other operations, but only <code>AND</code> is supported among each dimension.</p>',
        }),
    )
    .exactOptional(),
  DataType: z
    .intersection(SavingsPlansDataTypesSchema, z.any().meta({ description: 'The data type.' }))
    .exactOptional(),
  NextToken: z
    .intersection(
      NextPageTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to retrieve the next set of results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The number of items to be returned in a response. The default is <code>20</code>, with a minimum value of <code>1</code>.',
        }),
    )
    .exactOptional(),
  SortBy: z
    .intersection(
      SortDefinitionSchema,
      z
        .any()
        .meta({
          description:
            '<p>The value that you want to sort the data by.</p> <p>The following values are supported for <code>Key</code>:</p> <ul> <li> <p> <code>UtilizationPercentage</code> </p> </li> <li> <p> <code>TotalCommitment</code> </p> </li> <li> <p> <code>UsedCommitment</code> </p> </li> <li> <p> <code>UnusedCommitment</code> </p> </li> <li> <p> <code>NetSavings</code> </p> </li> <li> <p> <code>AmortizedRecurringCommitment</code> </p> </li> <li> <p> <code>AmortizedUpfrontCommitment</code> </p> </li> </ul> <p>The supported values for <code>SortOrder</code> are <code>ASCENDING</code> and <code>DESCENDING</code>.</p>',
        }),
    )
    .exactOptional(),
})

export type GetSavingsPlansUtilizationDetailsRequest = z.infer<
  typeof GetSavingsPlansUtilizationDetailsRequestSchema
>

export const EntitySchema = z.string()

export type Entity = z.infer<typeof EntitySchema>

export const TagListSchema = z.array(EntitySchema)

export type TagList = z.infer<typeof TagListSchema>

export const GetTagsResponseSchema = z.object({
  NextPageToken: z
    .intersection(
      NextPageTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of retrievable results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size.',
        }),
    )
    .exactOptional(),
  Tags: z.intersection(
    TagListSchema,
    z.any().meta({ description: 'The tags that match your request.' }),
  ),
  ReturnSize: z.intersection(
    PageSizeSchema,
    z
      .any()
      .meta({
        description: 'The number of query results that Amazon Web Services returns at a time.',
      }),
  ),
  TotalSize: z.intersection(
    PageSizeSchema,
    z.any().meta({ description: 'The total number of query results.' }),
  ),
})

export type GetTagsResponse = z.infer<typeof GetTagsResponseSchema>

export const GetTagsRequestSchema = z.object({
  SearchString: z
    .intersection(
      SearchStringSchema,
      z.any().meta({ description: 'The value that you want to search for.' }),
    )
    .exactOptional(),
  TimePeriod: z.intersection(
    DateIntervalSchema,
    z
      .any()
      .meta({
        description:
          'The start and end dates for retrieving the dimension values. The start date is inclusive, but the end date is exclusive. For example, if <code>start</code> is <code>2017-01-01</code> and <code>end</code> is <code>2017-05-01</code>, then the cost and usage data is retrieved from <code>2017-01-01</code> up to and including <code>2017-04-30</code> but not including <code>2017-05-01</code>.',
      }),
  ),
  TagKey: z
    .intersection(
      TagKeySchema,
      z.any().meta({ description: 'The key of the tag that you want to return values for.' }),
    )
    .exactOptional(),
  Filter: ExpressionSchema.exactOptional(),
  SortBy: z
    .intersection(
      SortDefinitionsSchema,
      z
        .any()
        .meta({
          description:
            "<p>The value that you want to sort the data by.</p> <p>The key represents cost and usage metrics. The following values are supported:</p> <ul> <li> <p> <code>BlendedCost</code> </p> </li> <li> <p> <code>UnblendedCost</code> </p> </li> <li> <p> <code>AmortizedCost</code> </p> </li> <li> <p> <code>NetAmortizedCost</code> </p> </li> <li> <p> <code>NetUnblendedCost</code> </p> </li> <li> <p> <code>UsageQuantity</code> </p> </li> <li> <p> <code>NormalizedUsageAmount</code> </p> </li> </ul> <p>The supported values for <code>SortOrder</code> are <code>ASCENDING</code> and <code>DESCENDING</code>.</p> <p>When you use <code>SortBy</code>, <code>NextPageToken</code> and <code>SearchString</code> aren't supported.</p>",
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            "<p>This field is only used when SortBy is provided in the request. The maximum number of objects that are returned for this request. If MaxResults isn't specified with SortBy, the request returns 1000 results as the default value for this parameter.</p> <p>For <code>GetTags</code>, MaxResults has an upper quota of 1000.</p>",
        }),
    )
    .exactOptional(),
  NextPageToken: z
    .intersection(
      NextPageTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to retrieve the next set of results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size.',
        }),
    )
    .exactOptional(),
})

export type GetTagsRequest = z.infer<typeof GetTagsRequestSchema>

export const GetUsageForecastResponseSchema = z.object({
  Total: z
    .intersection(
      MetricValueSchema,
      z.any().meta({ description: "How much you're forecasted to use over the forecast period." }),
    )
    .exactOptional(),
  ForecastResultsByTime: z
    .intersection(
      ForecastResultsByTimeSchema,
      z
        .any()
        .meta({
          description:
            'The forecasts for your query, in order. For <code>DAILY</code> forecasts, this is a list of days. For <code>MONTHLY</code> forecasts, this is a list of months.',
        }),
    )
    .exactOptional(),
})

export type GetUsageForecastResponse = z.infer<typeof GetUsageForecastResponseSchema>

export const GetUsageForecastRequestSchema = z.object({
  TimePeriod: z.intersection(
    DateIntervalSchema,
    z
      .any()
      .meta({
        description:
          "The start and end dates of the period that you want to retrieve usage forecast for. The start date is included in the period, but the end date isn't included in the period. For example, if <code>start</code> is <code>2017-01-01</code> and <code>end</code> is <code>2017-05-01</code>, then the cost and usage data is retrieved from <code>2017-01-01</code> up to and including <code>2017-04-30</code> but not including <code>2017-05-01</code>. The start date must be equal to or later than the current date to avoid a validation error.",
      }),
  ),
  Metric: z.intersection(
    MetricSchema,
    z
      .any()
      .meta({
        description:
          '<p>Which metric Cost Explorer uses to create your forecast.</p> <p>Valid values for a <code>GetUsageForecast</code> call are the following:</p> <ul> <li> <p>USAGE_QUANTITY</p> </li> <li> <p>NORMALIZED_USAGE_AMOUNT</p> </li> </ul>',
      }),
  ),
  Granularity: z.intersection(
    GranularitySchema,
    z
      .any()
      .meta({
        description:
          '<p>How granular you want the forecast to be. You can get 3 months of <code>DAILY</code> forecasts or 12 months of <code>MONTHLY</code> forecasts.</p> <p>The <code>GetUsageForecast</code> operation supports only <code>DAILY</code> and <code>MONTHLY</code> granularities.</p>',
      }),
  ),
  Filter: z
    .intersection(
      ExpressionSchema,
      z
        .any()
        .meta({
          description:
            '<p>The filters that you want to use to filter your forecast. The <code>GetUsageForecast</code> API supports filtering by the following dimensions:</p> <ul> <li> <p> <code>AZ</code> </p> </li> <li> <p> <code>INSTANCE_TYPE</code> </p> </li> <li> <p> <code>LINKED_ACCOUNT</code> </p> </li> <li> <p> <code>LINKED_ACCOUNT_NAME</code> </p> </li> <li> <p> <code>OPERATION</code> </p> </li> <li> <p> <code>PURCHASE_TYPE</code> </p> </li> <li> <p> <code>REGION</code> </p> </li> <li> <p> <code>SERVICE</code> </p> </li> <li> <p> <code>USAGE_TYPE</code> </p> </li> <li> <p> <code>USAGE_TYPE_GROUP</code> </p> </li> <li> <p> <code>RECORD_TYPE</code> </p> </li> <li> <p> <code>OPERATING_SYSTEM</code> </p> </li> <li> <p> <code>TENANCY</code> </p> </li> <li> <p> <code>SCOPE</code> </p> </li> <li> <p> <code>PLATFORM</code> </p> </li> <li> <p> <code>SUBSCRIPTION_ID</code> </p> </li> <li> <p> <code>LEGAL_ENTITY_NAME</code> </p> </li> <li> <p> <code>DEPLOYMENT_OPTION</code> </p> </li> <li> <p> <code>DATABASE_ENGINE</code> </p> </li> <li> <p> <code>INSTANCE_TYPE_FAMILY</code> </p> </li> <li> <p> <code>BILLING_ENTITY</code> </p> </li> <li> <p> <code>RESERVATION_ID</code> </p> </li> <li> <p> <code>SAVINGS_PLAN_ARN</code> </p> </li> </ul>',
        }),
    )
    .exactOptional(),
  PredictionIntervalLevel: z
    .intersection(
      PredictionIntervalLevelSchema,
      z
        .any()
        .meta({
          description:
            'Amazon Web Services Cost Explorer always returns the mean forecast as a single point. You can request a prediction interval around the mean by specifying a confidence level. The higher the confidence level, the more confident Cost Explorer is about the actual value falling in the prediction interval. Higher confidence levels result in wider prediction intervals.',
        }),
    )
    .exactOptional(),
})

export type GetUsageForecastRequest = z.infer<typeof GetUsageForecastRequestSchema>

export const UnresolvableUsageUnitExceptionSchema = z.any()

export type UnresolvableUsageUnitException = z.infer<typeof UnresolvableUsageUnitExceptionSchema>

export const CostAllocationTagTypeSchema = z.enum(['AWSGenerated', 'UserDefined'])

export type CostAllocationTagType = z.infer<typeof CostAllocationTagTypeSchema>

export const CostAllocationTagStatusSchema = z.enum(['Active', 'Inactive'])

export type CostAllocationTagStatus = z.infer<typeof CostAllocationTagStatusSchema>

export const CostAllocationTagSchema = z
  .object({
    TagKey: z.intersection(
      TagKeySchema,
      z.any().meta({ description: 'The key for the cost allocation tag. ' }),
    ),
    Type: z.intersection(
      CostAllocationTagTypeSchema,
      z
        .any()
        .meta({
          description:
            'The type of cost allocation tag. You can use <code>AWSGenerated</code> or <code>UserDefined</code> type tags. <code>AWSGenerated</code> type tags are tags that Amazon Web Services defines and applies to support Amazon Web Services resources for cost allocation purposes. <code>UserDefined</code> type tags are tags that you define, create, and apply to resources. ',
        }),
    ),
    Status: z.intersection(
      CostAllocationTagStatusSchema,
      z.any().meta({ description: 'The status of a cost allocation tag. ' }),
    ),
  })
  .meta({
    description:
      'The cost allocation tag structure. This includes detailed metadata for the <code>CostAllocationTag</code> object. ',
  })

export type CostAllocationTag = z.infer<typeof CostAllocationTagSchema>

export const CostAllocationTagListSchema = z.array(CostAllocationTagSchema).min(0).max(100)

export type CostAllocationTagList = z.infer<typeof CostAllocationTagListSchema>

export const ListCostAllocationTagsResponseSchema = z.object({
  CostAllocationTags: z
    .intersection(
      CostAllocationTagListSchema,
      z
        .any()
        .meta({
          description:
            'A list of cost allocation tags that includes the detailed metadata for each one. ',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextPageTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to retrieve the next set of results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size. ',
        }),
    )
    .exactOptional(),
})

export type ListCostAllocationTagsResponse = z.infer<typeof ListCostAllocationTagsResponseSchema>

export const CostAllocationTagKeyListSchema = z.array(TagKeySchema).min(1).max(100)

export type CostAllocationTagKeyList = z.infer<typeof CostAllocationTagKeyListSchema>

export const CostAllocationTagsMaxResultsSchema = z.int().min(1).max(1000)

export type CostAllocationTagsMaxResults = z.infer<typeof CostAllocationTagsMaxResultsSchema>

export const ListCostAllocationTagsRequestSchema = z.object({
  Status: z
    .intersection(
      CostAllocationTagStatusSchema,
      z
        .any()
        .meta({
          description:
            'The status of cost allocation tag keys that are returned for this request. ',
        }),
    )
    .exactOptional(),
  TagKeys: z
    .intersection(
      CostAllocationTagKeyListSchema,
      z
        .any()
        .meta({
          description: 'The list of cost allocation tag keys that are returned for this request. ',
        }),
    )
    .exactOptional(),
  Type: z
    .intersection(
      CostAllocationTagTypeSchema,
      z
        .any()
        .meta({
          description:
            'The type of <code>CostAllocationTag</code> object that are returned for this request. The <code>AWSGenerated</code> type tags are tags that Amazon Web Services defines and applies to support Amazon Web Services resources for cost allocation purposes. The <code>UserDefined</code> type tags are tags that you define, create, and apply to resources. ',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextPageTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to retrieve the next set of results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size. ',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      CostAllocationTagsMaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of objects that are returned for this request. By default, the request returns 100 results. ',
        }),
    )
    .exactOptional(),
})

export type ListCostAllocationTagsRequest = z.infer<typeof ListCostAllocationTagsRequestSchema>

export const CostCategoryReferenceSchema = z
  .object({
    CostCategoryArn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The unique identifier for your Cost Category. ' }),
      )
      .exactOptional(),
    Name: CostCategoryNameSchema.exactOptional(),
    EffectiveStart: z
      .intersection(
        ZonedDateTimeSchema,
        z.any().meta({ description: "The Cost Category's effective start date." }),
      )
      .exactOptional(),
    EffectiveEnd: z
      .intersection(
        ZonedDateTimeSchema,
        z.any().meta({ description: "The Cost Category's effective end date." }),
      )
      .exactOptional(),
    NumberOfRules: z
      .intersection(
        NonNegativeIntegerSchema,
        z
          .any()
          .meta({
            description: 'The number of rules that are associated with a specific Cost Category. ',
          }),
      )
      .exactOptional(),
    ProcessingStatus: z
      .intersection(
        CostCategoryProcessingStatusListSchema,
        z
          .any()
          .meta({
            description:
              'The list of processing statuses for Cost Management products for a specific cost category. ',
          }),
      )
      .exactOptional(),
    Values: z
      .intersection(
        CostCategoryValuesListSchema,
        z
          .any()
          .meta({
            description: 'A list of unique cost category values in a specific cost category. ',
          }),
      )
      .exactOptional(),
    DefaultValue: CostCategoryValueSchema.exactOptional(),
  })
  .meta({
    description:
      '<p>A reference to a Cost Category containing only enough information to identify the Cost Category.</p> <p>You can use this information to retrieve the full Cost Category information using <code>DescribeCostCategory</code>.</p>',
  })

export type CostCategoryReference = z.infer<typeof CostCategoryReferenceSchema>

export const CostCategoryReferencesListSchema = z.array(CostCategoryReferenceSchema)

export type CostCategoryReferencesList = z.infer<typeof CostCategoryReferencesListSchema>

export const ListCostCategoryDefinitionsResponseSchema = z.object({
  CostCategoryReferences: z
    .intersection(
      CostCategoryReferencesListSchema,
      z
        .any()
        .meta({
          description:
            'A reference to a Cost Category that contains enough information to identify the Cost Category. ',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextPageTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to retrieve the next set of results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size. ',
        }),
    )
    .exactOptional(),
})

export type ListCostCategoryDefinitionsResponse = z.infer<
  typeof ListCostCategoryDefinitionsResponseSchema
>

export const CostCategoryMaxResultsSchema = z.int().min(1).max(100)

export type CostCategoryMaxResults = z.infer<typeof CostCategoryMaxResultsSchema>

export const ListCostCategoryDefinitionsRequestSchema = z.object({
  EffectiveOn: z
    .intersection(
      ZonedDateTimeSchema,
      z.any().meta({ description: 'The date when the Cost Category was effective. ' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextPageTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to retrieve the next set of results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size. ',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      CostCategoryMaxResultsSchema,
      z.any().meta({ description: 'The number of entries a paginated response contains. ' }),
    )
    .exactOptional(),
})

export type ListCostCategoryDefinitionsRequest = z.infer<
  typeof ListCostCategoryDefinitionsRequestSchema
>

export const RecommendationIdSchema = z
  .string()
  .regex(/^[\S\s]{8}-[\S\s]{4}-[\S\s]{4}-[\S\s]{4}-[\S\s]{12}$/)
  .length(36)

export type RecommendationId = z.infer<typeof RecommendationIdSchema>

export const GenerationStatusSchema = z.enum(['SUCCEEDED', 'PROCESSING', 'FAILED'])

export type GenerationStatus = z.infer<typeof GenerationStatusSchema>

export const GenerationSummarySchema = z
  .object({
    RecommendationId: z
      .intersection(
        RecommendationIdSchema,
        z.any().meta({ description: 'Indicates the ID for this specific recommendation.' }),
      )
      .exactOptional(),
    GenerationStatus: z
      .intersection(
        GenerationStatusSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether the recommendation generation succeeded, is processing, or failed.',
          }),
      )
      .exactOptional(),
    GenerationStartedTime: z
      .intersection(
        ZonedDateTimeSchema,
        z.any().meta({ description: 'Indicates the start time of the recommendation generation.' }),
      )
      .exactOptional(),
    GenerationCompletionTime: z
      .intersection(
        ZonedDateTimeSchema,
        z
          .any()
          .meta({ description: 'Indicates the completion time of the recommendation generation.' }),
      )
      .exactOptional(),
    EstimatedCompletionTime: z
      .intersection(
        ZonedDateTimeSchema,
        z
          .any()
          .meta({
            description:
              'Indicates the estimated time for when the recommendation generation will complete.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The summary of the Savings Plans recommendation generation.' })

export type GenerationSummary = z.infer<typeof GenerationSummarySchema>

export const GenerationSummaryListSchema = z.array(GenerationSummarySchema)

export type GenerationSummaryList = z.infer<typeof GenerationSummaryListSchema>

export const ListSavingsPlansPurchaseRecommendationGenerationResponseSchema = z.object({
  GenerationSummaryList: z
    .intersection(
      GenerationSummaryListSchema,
      z.any().meta({ description: 'The list of historical recommendation generations.' }),
    )
    .exactOptional(),
  NextPageToken: z
    .intersection(
      NextPageTokenSchema,
      z.any().meta({ description: 'The token to retrieve the next set of results.' }),
    )
    .exactOptional(),
})

export type ListSavingsPlansPurchaseRecommendationGenerationResponse = z.infer<
  typeof ListSavingsPlansPurchaseRecommendationGenerationResponseSchema
>

export const RecommendationIdListSchema = z.array(RecommendationIdSchema)

export type RecommendationIdList = z.infer<typeof RecommendationIdListSchema>

export const ListSavingsPlansPurchaseRecommendationGenerationRequestSchema = z.object({
  GenerationStatus: z
    .intersection(
      GenerationStatusSchema,
      z.any().meta({ description: 'The status of the recommendation generation.' }),
    )
    .exactOptional(),
  RecommendationIds: z
    .intersection(
      RecommendationIdListSchema,
      z.any().meta({ description: 'The IDs for each specific recommendation.' }),
    )
    .exactOptional(),
  PageSize: z
    .intersection(
      NonNegativeIntegerSchema,
      z
        .any()
        .meta({
          description:
            'The number of recommendations that you want returned in a single response object.',
        }),
    )
    .exactOptional(),
  NextPageToken: z
    .intersection(
      NextPageTokenSchema,
      z.any().meta({ description: 'The token to retrieve the next set of results.' }),
    )
    .exactOptional(),
})

export type ListSavingsPlansPurchaseRecommendationGenerationRequest = z.infer<
  typeof ListSavingsPlansPurchaseRecommendationGenerationRequestSchema
>

export const ListTagsForResourceResponseSchema = z.object({
  ResourceTags: z
    .intersection(
      ResourceTagListSchema,
      z
        .any()
        .meta({
          description: 'A list of tag key value pairs that are associated with the resource. ',
        }),
    )
    .exactOptional(),
})

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const ListTagsForResourceRequestSchema = z.object({
  ResourceArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the resource. For a list of supported resources, see <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_ResourceTag.html">ResourceTag</a>.',
      }),
  ),
})

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const ProvideAnomalyFeedbackResponseSchema = z.object({
  AnomalyId: z.intersection(
    GenericStringSchema,
    z.any().meta({ description: 'The ID of the modified cost anomaly. ' }),
  ),
})

export type ProvideAnomalyFeedbackResponse = z.infer<typeof ProvideAnomalyFeedbackResponseSchema>

export const ProvideAnomalyFeedbackRequestSchema = z.object({
  AnomalyId: z.intersection(
    GenericStringSchema,
    z.any().meta({ description: 'A cost anomaly ID. ' }),
  ),
  Feedback: z.intersection(
    AnomalyFeedbackTypeSchema,
    z
      .any()
      .meta({
        description:
          'Describes whether the cost anomaly was a planned activity or you considered it an anomaly. ',
      }),
  ),
})

export type ProvideAnomalyFeedbackRequest = z.infer<typeof ProvideAnomalyFeedbackRequestSchema>

export const StartSavingsPlansPurchaseRecommendationGenerationResponseSchema = z.object({
  RecommendationId: z
    .intersection(
      RecommendationIdSchema,
      z.any().meta({ description: 'The ID for this specific recommendation.' }),
    )
    .exactOptional(),
  GenerationStartedTime: z
    .intersection(
      ZonedDateTimeSchema,
      z.any().meta({ description: 'The start time of the recommendation generation.' }),
    )
    .exactOptional(),
  EstimatedCompletionTime: z
    .intersection(
      ZonedDateTimeSchema,
      z
        .any()
        .meta({
          description: 'The estimated time for when the recommendation generation will complete.',
        }),
    )
    .exactOptional(),
})

export type StartSavingsPlansPurchaseRecommendationGenerationResponse = z.infer<
  typeof StartSavingsPlansPurchaseRecommendationGenerationResponseSchema
>

export const StartSavingsPlansPurchaseRecommendationGenerationRequestSchema = z.object({})

export type StartSavingsPlansPurchaseRecommendationGenerationRequest = z.infer<
  typeof StartSavingsPlansPurchaseRecommendationGenerationRequestSchema
>

export const GenerationExistsExceptionSchema = z.any()

export type GenerationExistsException = z.infer<typeof GenerationExistsExceptionSchema>

export const TagResourceResponseSchema = z.object({})

export type TagResourceResponse = z.infer<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = z.object({
  ResourceArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the resource. For a list of supported resources, see <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_ResourceTag.html">ResourceTag</a>. ',
      }),
  ),
  ResourceTags: z.intersection(
    ResourceTagListSchema,
    z
      .any()
      .meta({
        description:
          '<p> A list of tag key-value pairs to be added to the resource.</p> <p>Each tag consists of a key and a value, and each key must be unique for the resource. The following restrictions apply to resource tags:</p> <ul> <li> <p>Although the maximum number of array members is 200, you can assign a maximum of 50 user-tags to one resource. The remaining are reserved for Amazon Web Services use</p> </li> <li> <p>The maximum length of a key is 128 characters</p> </li> <li> <p>The maximum length of a value is 256 characters</p> </li> <li> <p>Keys and values can only contain alphanumeric characters, spaces, and any of the following: <code>_.:/=+@-</code> </p> </li> <li> <p>Keys and values are case sensitive</p> </li> <li> <p>Keys and values are trimmed for any leading or trailing whitespaces</p> </li> <li> <p>Don’t use <code>aws:</code> as a prefix for your keys. This prefix is reserved for Amazon Web Services use</p> </li> </ul>',
      }),
  ),
})

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const TooManyTagsExceptionSchema = z.any()

export type TooManyTagsException = z.infer<typeof TooManyTagsExceptionSchema>

export const UntagResourceResponseSchema = z.object({})

export type UntagResourceResponse = z.infer<typeof UntagResourceResponseSchema>

export const ResourceTagKeyListSchema = z.array(ResourceTagKeySchema).min(0).max(200)

export type ResourceTagKeyList = z.infer<typeof ResourceTagKeyListSchema>

export const UntagResourceRequestSchema = z.object({
  ResourceArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the resource. For a list of supported resources, see <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_ResourceTag.html">ResourceTag</a>. ',
      }),
  ),
  ResourceTagKeys: z.intersection(
    ResourceTagKeyListSchema,
    z
      .any()
      .meta({
        description:
          "A list of tag keys associated with tags that need to be removed from the resource. If you specify a tag key that doesn't exist, it's ignored. Although the maximum number of array members is 200, user-tag maximum is 50. The remaining are reserved for Amazon Web Services use. ",
      }),
  ),
})

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdateAnomalyMonitorResponseSchema = z.object({
  MonitorArn: z.intersection(
    GenericStringSchema,
    z.any().meta({ description: 'A cost anomaly monitor ARN. ' }),
  ),
})

export type UpdateAnomalyMonitorResponse = z.infer<typeof UpdateAnomalyMonitorResponseSchema>

export const UpdateAnomalyMonitorRequestSchema = z.object({
  MonitorArn: z.intersection(
    GenericStringSchema,
    z.any().meta({ description: 'Cost anomaly monitor Amazon Resource Names (ARNs). ' }),
  ),
  MonitorName: z
    .intersection(
      GenericStringSchema,
      z.any().meta({ description: 'The new name for the cost anomaly monitor. ' }),
    )
    .exactOptional(),
})

export type UpdateAnomalyMonitorRequest = z.infer<typeof UpdateAnomalyMonitorRequestSchema>

export const UpdateAnomalySubscriptionResponseSchema = z.object({
  SubscriptionArn: z.intersection(
    GenericStringSchema,
    z.any().meta({ description: 'A cost anomaly subscription ARN. ' }),
  ),
})

export type UpdateAnomalySubscriptionResponse = z.infer<
  typeof UpdateAnomalySubscriptionResponseSchema
>

export const UpdateAnomalySubscriptionRequestSchema = z.object({
  SubscriptionArn: z.intersection(
    GenericStringSchema,
    z.any().meta({ description: 'A cost anomaly subscription Amazon Resource Name (ARN). ' }),
  ),
  Threshold: z
    .intersection(
      NullableNonNegativeDoubleSchema,
      z
        .any()
        .meta({
          description:
            '<p>(deprecated)</p> <p>The update to the threshold value for receiving notifications. </p> <p>This field has been deprecated. To update a threshold, use ThresholdExpression. Continued use of Threshold will be treated as shorthand syntax for a ThresholdExpression.</p>Threshold has been deprecated in favor of ThresholdExpression',
          deprecated: true,
        }),
    )
    .exactOptional(),
  Frequency: z
    .intersection(
      AnomalySubscriptionFrequencySchema,
      z
        .any()
        .meta({
          description: 'The update to the frequency value that subscribers receive notifications. ',
        }),
    )
    .exactOptional(),
  MonitorArnList: z
    .intersection(
      MonitorArnListSchema,
      z.any().meta({ description: 'A list of cost anomaly monitor ARNs. ' }),
    )
    .exactOptional(),
  Subscribers: z
    .intersection(
      SubscribersSchema,
      z.any().meta({ description: 'The update to the subscriber list. ' }),
    )
    .exactOptional(),
  SubscriptionName: z
    .intersection(
      GenericStringSchema,
      z.any().meta({ description: 'The new name of the subscription. ' }),
    )
    .exactOptional(),
  ThresholdExpression: z
    .intersection(
      ExpressionSchema,
      z
        .any()
        .meta({
          description:
            '<p>The update to the <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_Expression.html">Expression</a> object used to specify the anomalies that you want to generate alerts for. This supports dimensions and nested expressions. The supported dimensions are <code>ANOMALY_TOTAL_IMPACT_ABSOLUTE</code> and <code>ANOMALY_TOTAL_IMPACT_PERCENTAGE</code>. The supported nested expression types are <code>AND</code> and <code>OR</code>. The match option <code>GREATER_THAN_OR_EQUAL</code> is required. Values must be numbers between 0 and 10,000,000,000.</p> <p>The following are examples of valid ThresholdExpressions:</p> <ul> <li> <p>Absolute threshold: <code>{ "Dimensions": { "Key": "ANOMALY_TOTAL_IMPACT_ABSOLUTE", "MatchOptions": [ "GREATER_THAN_OR_EQUAL" ], "Values": [ "100" ] } }</code> </p> </li> <li> <p>Percentage threshold: <code>{ "Dimensions": { "Key": "ANOMALY_TOTAL_IMPACT_PERCENTAGE", "MatchOptions": [ "GREATER_THAN_OR_EQUAL" ], "Values": [ "100" ] } }</code> </p> </li> <li> <p> <code>AND</code> two thresholds together: <code>{ "And": [ { "Dimensions": { "Key": "ANOMALY_TOTAL_IMPACT_ABSOLUTE", "MatchOptions": [ "GREATER_THAN_OR_EQUAL" ], "Values": [ "100" ] } }, { "Dimensions": { "Key": "ANOMALY_TOTAL_IMPACT_PERCENTAGE", "MatchOptions": [ "GREATER_THAN_OR_EQUAL" ], "Values": [ "100" ] } } ] }</code> </p> </li> <li> <p> <code>OR</code> two thresholds together: <code>{ "Or": [ { "Dimensions": { "Key": "ANOMALY_TOTAL_IMPACT_ABSOLUTE", "MatchOptions": [ "GREATER_THAN_OR_EQUAL" ], "Values": [ "100" ] } }, { "Dimensions": { "Key": "ANOMALY_TOTAL_IMPACT_PERCENTAGE", "MatchOptions": [ "GREATER_THAN_OR_EQUAL" ], "Values": [ "100" ] } } ] }</code> </p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type UpdateAnomalySubscriptionRequest = z.infer<
  typeof UpdateAnomalySubscriptionRequestSchema
>

export const ErrorMessageSchema = z.string()

export type ErrorMessage = z.infer<typeof ErrorMessageSchema>

export const UpdateCostAllocationTagsStatusErrorSchema = z
  .object({
    TagKey: z
      .intersection(
        TagKeySchema,
        z.any().meta({ description: 'The key for the cost allocation tag. ' }),
      )
      .exactOptional(),
    Code: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description: 'An error code representing why the action failed on this entry. ',
          }),
      )
      .exactOptional(),
    Message: z
      .intersection(
        ErrorMessageSchema,
        z.any().meta({ description: 'A message explaining why the action failed on this entry. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Gives a detailed description of the result of an action. It's on each cost allocation tag entry in the request. ",
  })

export type UpdateCostAllocationTagsStatusError = z.infer<
  typeof UpdateCostAllocationTagsStatusErrorSchema
>

export const UpdateCostAllocationTagsStatusErrorsSchema = z
  .array(UpdateCostAllocationTagsStatusErrorSchema)
  .min(0)
  .max(20)

export type UpdateCostAllocationTagsStatusErrors = z.infer<
  typeof UpdateCostAllocationTagsStatusErrorsSchema
>

export const UpdateCostAllocationTagsStatusResponseSchema = z.object({
  Errors: z
    .intersection(
      UpdateCostAllocationTagsStatusErrorsSchema,
      z
        .any()
        .meta({
          description:
            "A list of <code>UpdateCostAllocationTagsStatusError</code> objects with error details about each cost allocation tag that can't be updated. If there's no failure, an empty array returns. ",
        }),
    )
    .exactOptional(),
})

export type UpdateCostAllocationTagsStatusResponse = z.infer<
  typeof UpdateCostAllocationTagsStatusResponseSchema
>

export const CostAllocationTagStatusEntrySchema = z
  .object({
    TagKey: z.intersection(
      TagKeySchema,
      z.any().meta({ description: 'The key for the cost allocation tag. ' }),
    ),
    Status: z.intersection(
      CostAllocationTagStatusSchema,
      z.any().meta({ description: 'The status of a cost allocation tag. ' }),
    ),
  })
  .meta({
    description:
      'The cost allocation tag status. The status of a key can either be active or inactive. ',
  })

export type CostAllocationTagStatusEntry = z.infer<typeof CostAllocationTagStatusEntrySchema>

export const CostAllocationTagStatusListSchema = z
  .array(CostAllocationTagStatusEntrySchema)
  .min(1)
  .max(20)

export type CostAllocationTagStatusList = z.infer<typeof CostAllocationTagStatusListSchema>

export const UpdateCostAllocationTagsStatusRequestSchema = z.object({
  CostAllocationTagsStatus: z.intersection(
    CostAllocationTagStatusListSchema,
    z
      .any()
      .meta({
        description:
          'The list of <code>CostAllocationTagStatusEntry</code> objects that are used to update cost allocation tags status for this request. ',
      }),
  ),
})

export type UpdateCostAllocationTagsStatusRequest = z.infer<
  typeof UpdateCostAllocationTagsStatusRequestSchema
>

export const UpdateCostCategoryDefinitionResponseSchema = z.object({
  CostCategoryArn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The unique identifier for your Cost Category. ' }),
    )
    .exactOptional(),
  EffectiveStart: z
    .intersection(
      ZonedDateTimeSchema,
      z
        .any()
        .meta({
          description:
            "The Cost Category's effective start date. It can only be a billing start date (first day of the month).",
        }),
    )
    .exactOptional(),
})

export type UpdateCostCategoryDefinitionResponse = z.infer<
  typeof UpdateCostCategoryDefinitionResponseSchema
>

export const UpdateCostCategoryDefinitionRequestSchema = z.object({
  CostCategoryArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The unique identifier for your Cost Category.' }),
  ),
  EffectiveStart: z
    .intersection(
      ZonedDateTimeSchema,
      z
        .any()
        .meta({
          description:
            "The Cost Category's effective start date. It can only be a billing start date (first day of the month). If the date isn't provided, it's the first day of the current month. Dates can't be before the previous twelve months, or in the future.",
        }),
    )
    .exactOptional(),
  RuleVersion: CostCategoryRuleVersionSchema,
  Rules: z.intersection(
    CostCategoryRulesListSchema,
    z
      .any()
      .meta({
        description:
          'The <code>Expression</code> object used to categorize costs. For more information, see <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_CostCategoryRule.html">CostCategoryRule </a>. ',
      }),
  ),
  DefaultValue: CostCategoryValueSchema.exactOptional(),
  SplitChargeRules: z
    .intersection(
      CostCategorySplitChargeRulesListSchema,
      z
        .any()
        .meta({
          description:
            ' The split charge rules used to allocate your charges between your Cost Category values. ',
        }),
    )
    .exactOptional(),
})

export type UpdateCostCategoryDefinitionRequest = z.infer<
  typeof UpdateCostCategoryDefinitionRequestSchema
>

export const AttributeTypeSchema = z.string()

export type AttributeType = z.infer<typeof AttributeTypeSchema>

export const XAmzContentSha256ParamsSchema = z.string()
export const XAmzDateParamsSchema = z.string()
export const XAmzAlgorithmParamsSchema = z.string()
export const XAmzCredentialParamsSchema = z.string()
export const XAmzSecurityTokenParamsSchema = z.string()
export const XAmzSignatureParamsSchema = z.string()
export const XAmzSignedHeadersParamsSchema = z.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetAWSInsightsIndexServiceCreateAnomalyMonitorHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSInsightsIndexService.CreateAnomalyMonitor'),
  }),
  json: CreateAnomalyMonitorRequestSchema,
  response: CreateAnomalyMonitorResponseSchema,
})

export const postXAmzTargetAWSInsightsIndexServiceCreateAnomalySubscriptionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSInsightsIndexService.CreateAnomalySubscription'),
  }),
  json: CreateAnomalySubscriptionRequestSchema,
  response: CreateAnomalySubscriptionResponseSchema,
})

export const postXAmzTargetAWSInsightsIndexServiceCreateCostCategoryDefinitionHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSInsightsIndexService.CreateCostCategoryDefinition'),
    }),
    json: CreateCostCategoryDefinitionRequestSchema,
    response: CreateCostCategoryDefinitionResponseSchema,
  })

export const postXAmzTargetAWSInsightsIndexServiceDeleteAnomalyMonitorHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSInsightsIndexService.DeleteAnomalyMonitor'),
  }),
  json: DeleteAnomalyMonitorRequestSchema,
  response: DeleteAnomalyMonitorResponseSchema,
})

export const postXAmzTargetAWSInsightsIndexServiceDeleteAnomalySubscriptionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSInsightsIndexService.DeleteAnomalySubscription'),
  }),
  json: DeleteAnomalySubscriptionRequestSchema,
  response: DeleteAnomalySubscriptionResponseSchema,
})

export const postXAmzTargetAWSInsightsIndexServiceDeleteCostCategoryDefinitionHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSInsightsIndexService.DeleteCostCategoryDefinition'),
    }),
    json: DeleteCostCategoryDefinitionRequestSchema,
    response: DeleteCostCategoryDefinitionResponseSchema,
  })

export const postXAmzTargetAWSInsightsIndexServiceDescribeCostCategoryDefinitionHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSInsightsIndexService.DescribeCostCategoryDefinition'),
    }),
    json: DescribeCostCategoryDefinitionRequestSchema,
    response: DescribeCostCategoryDefinitionResponseSchema,
  })

export const postXAmzTargetAWSInsightsIndexServiceGetAnomaliesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSInsightsIndexService.GetAnomalies'),
  }),
  json: GetAnomaliesRequestSchema,
  response: GetAnomaliesResponseSchema,
})

export const postXAmzTargetAWSInsightsIndexServiceGetAnomalyMonitorsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSInsightsIndexService.GetAnomalyMonitors'),
  }),
  json: GetAnomalyMonitorsRequestSchema,
  response: GetAnomalyMonitorsResponseSchema,
})

export const postXAmzTargetAWSInsightsIndexServiceGetAnomalySubscriptionsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSInsightsIndexService.GetAnomalySubscriptions'),
  }),
  json: GetAnomalySubscriptionsRequestSchema,
  response: GetAnomalySubscriptionsResponseSchema,
})

export const postXAmzTargetAWSInsightsIndexServiceGetCostAndUsageHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSInsightsIndexService.GetCostAndUsage'),
  }),
  json: GetCostAndUsageRequestSchema,
  response: GetCostAndUsageResponseSchema,
})

export const postXAmzTargetAWSInsightsIndexServiceGetCostAndUsageWithResourcesHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSInsightsIndexService.GetCostAndUsageWithResources'),
    }),
    json: GetCostAndUsageWithResourcesRequestSchema,
    response: GetCostAndUsageWithResourcesResponseSchema,
  })

export const postXAmzTargetAWSInsightsIndexServiceGetCostCategoriesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSInsightsIndexService.GetCostCategories'),
  }),
  json: GetCostCategoriesRequestSchema,
  response: GetCostCategoriesResponseSchema,
})

export const postXAmzTargetAWSInsightsIndexServiceGetCostForecastHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSInsightsIndexService.GetCostForecast'),
  }),
  json: GetCostForecastRequestSchema,
  response: GetCostForecastResponseSchema,
})

export const postXAmzTargetAWSInsightsIndexServiceGetDimensionValuesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSInsightsIndexService.GetDimensionValues'),
  }),
  json: GetDimensionValuesRequestSchema,
  response: GetDimensionValuesResponseSchema,
})

export const postXAmzTargetAWSInsightsIndexServiceGetReservationCoverageHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSInsightsIndexService.GetReservationCoverage'),
  }),
  json: GetReservationCoverageRequestSchema,
  response: GetReservationCoverageResponseSchema,
})

export const postXAmzTargetAWSInsightsIndexServiceGetReservationPurchaseRecommendationHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSInsightsIndexService.GetReservationPurchaseRecommendation'),
    }),
    json: GetReservationPurchaseRecommendationRequestSchema,
    response: GetReservationPurchaseRecommendationResponseSchema,
  })

export const postXAmzTargetAWSInsightsIndexServiceGetReservationUtilizationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSInsightsIndexService.GetReservationUtilization'),
  }),
  json: GetReservationUtilizationRequestSchema,
  response: GetReservationUtilizationResponseSchema,
})

export const postXAmzTargetAWSInsightsIndexServiceGetRightsizingRecommendationHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSInsightsIndexService.GetRightsizingRecommendation'),
    }),
    json: GetRightsizingRecommendationRequestSchema,
    response: GetRightsizingRecommendationResponseSchema,
  })

export const postXAmzTargetAWSInsightsIndexServiceGetSavingsPlansCoverageHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSInsightsIndexService.GetSavingsPlansCoverage'),
  }),
  json: GetSavingsPlansCoverageRequestSchema,
  response: GetSavingsPlansCoverageResponseSchema,
})

export const postXAmzTargetAWSInsightsIndexServiceGetSavingsPlansPurchaseRecommendationHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSInsightsIndexService.GetSavingsPlansPurchaseRecommendation'),
    }),
    json: GetSavingsPlansPurchaseRecommendationRequestSchema,
    response: GetSavingsPlansPurchaseRecommendationResponseSchema,
  })

export const postXAmzTargetAWSInsightsIndexServiceGetSavingsPlansUtilizationHandler = defineHandler(
  {
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSInsightsIndexService.GetSavingsPlansUtilization'),
    }),
    json: GetSavingsPlansUtilizationRequestSchema,
    response: GetSavingsPlansUtilizationResponseSchema,
  },
)

export const postXAmzTargetAWSInsightsIndexServiceGetSavingsPlansUtilizationDetailsHandler =
  defineHandler({
    query: z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSInsightsIndexService.GetSavingsPlansUtilizationDetails'),
    }),
    json: GetSavingsPlansUtilizationDetailsRequestSchema,
    response: GetSavingsPlansUtilizationDetailsResponseSchema,
  })

export const postXAmzTargetAWSInsightsIndexServiceGetTagsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSInsightsIndexService.GetTags'),
  }),
  json: GetTagsRequestSchema,
  response: GetTagsResponseSchema,
})

export const postXAmzTargetAWSInsightsIndexServiceGetUsageForecastHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSInsightsIndexService.GetUsageForecast'),
  }),
  json: GetUsageForecastRequestSchema,
  response: GetUsageForecastResponseSchema,
})

export const postXAmzTargetAWSInsightsIndexServiceListCostAllocationTagsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSInsightsIndexService.ListCostAllocationTags'),
  }),
  json: ListCostAllocationTagsRequestSchema,
  response: ListCostAllocationTagsResponseSchema,
})

export const postXAmzTargetAWSInsightsIndexServiceListCostCategoryDefinitionsHandler =
  defineHandler({
    query: z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSInsightsIndexService.ListCostCategoryDefinitions'),
    }),
    json: ListCostCategoryDefinitionsRequestSchema,
    response: ListCostCategoryDefinitionsResponseSchema,
  })

export const postXAmzTargetAWSInsightsIndexServiceListSavingsPlansPurchaseRecommendationGenerationHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal(
        'AWSInsightsIndexService.ListSavingsPlansPurchaseRecommendationGeneration',
      ),
    }),
    json: ListSavingsPlansPurchaseRecommendationGenerationRequestSchema,
    response: ListSavingsPlansPurchaseRecommendationGenerationResponseSchema,
  })

export const postXAmzTargetAWSInsightsIndexServiceListTagsForResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSInsightsIndexService.ListTagsForResource'),
  }),
  json: ListTagsForResourceRequestSchema,
  response: ListTagsForResourceResponseSchema,
})

export const postXAmzTargetAWSInsightsIndexServiceProvideAnomalyFeedbackHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSInsightsIndexService.ProvideAnomalyFeedback'),
  }),
  json: ProvideAnomalyFeedbackRequestSchema,
  response: ProvideAnomalyFeedbackResponseSchema,
})

export const postXAmzTargetAWSInsightsIndexServiceStartSavingsPlansPurchaseRecommendationGenerationHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal(
        'AWSInsightsIndexService.StartSavingsPlansPurchaseRecommendationGeneration',
      ),
    }),
    json: StartSavingsPlansPurchaseRecommendationGenerationRequestSchema,
    response: StartSavingsPlansPurchaseRecommendationGenerationResponseSchema,
  })

export const postXAmzTargetAWSInsightsIndexServiceTagResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSInsightsIndexService.TagResource'),
  }),
  json: TagResourceRequestSchema,
  response: TagResourceResponseSchema,
})

export const postXAmzTargetAWSInsightsIndexServiceUntagResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSInsightsIndexService.UntagResource'),
  }),
  json: UntagResourceRequestSchema,
  response: UntagResourceResponseSchema,
})

export const postXAmzTargetAWSInsightsIndexServiceUpdateAnomalyMonitorHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSInsightsIndexService.UpdateAnomalyMonitor'),
  }),
  json: UpdateAnomalyMonitorRequestSchema,
  response: UpdateAnomalyMonitorResponseSchema,
})

export const postXAmzTargetAWSInsightsIndexServiceUpdateAnomalySubscriptionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSInsightsIndexService.UpdateAnomalySubscription'),
  }),
  json: UpdateAnomalySubscriptionRequestSchema,
  response: UpdateAnomalySubscriptionResponseSchema,
})

export const postXAmzTargetAWSInsightsIndexServiceUpdateCostAllocationTagsStatusHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSInsightsIndexService.UpdateCostAllocationTagsStatus'),
    }),
    json: UpdateCostAllocationTagsStatusRequestSchema,
    response: UpdateCostAllocationTagsStatusResponseSchema,
  })

export const postXAmzTargetAWSInsightsIndexServiceUpdateCostCategoryDefinitionHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSInsightsIndexService.UpdateCostCategoryDefinition'),
    }),
    json: UpdateCostCategoryDefinitionRequestSchema,
    response: UpdateCostCategoryDefinitionResponseSchema,
  })
