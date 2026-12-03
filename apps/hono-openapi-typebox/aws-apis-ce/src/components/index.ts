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

export const GenericStringSchema = Type.String({
  ref: 'GenericString',
  pattern: '[\\S\\s]*',
  minLength: 0,
  maxLength: 1024,
})

export type GenericString = Static<typeof GenericStringSchema>

export const CreateAnomalyMonitorResponseSchema = Type.Object(
  {
    MonitorArn: Type.Intersect([
      GenericStringSchema,
      Type.Any({
        description: 'The unique identifier of your newly created cost anomaly detection monitor.',
      }),
    ]),
  },
  { ref: 'CreateAnomalyMonitorResponse' },
)

export type CreateAnomalyMonitorResponse = Static<typeof CreateAnomalyMonitorResponseSchema>

export const YearMonthDaySchema = Type.String({
  ref: 'YearMonthDay',
  pattern: '(\\d{4}-\\d{2}-\\d{2})(T\\d{2}:\\d{2}:\\d{2}Z)?',
  minLength: 0,
  maxLength: 40,
})

export type YearMonthDay = Static<typeof YearMonthDaySchema>

export const MonitorTypeSchema = Type.Union([Type.Literal('DIMENSIONAL'), Type.Literal('CUSTOM')], {
  ref: 'MonitorType',
})

export type MonitorType = Static<typeof MonitorTypeSchema>

export const MonitorDimensionSchema = Type.Literal('SERVICE', { ref: 'MonitorDimension' })

export type MonitorDimension = Static<typeof MonitorDimensionSchema>

export const DimensionSchema = Type.Union(
  [
    Type.Literal('AZ'),
    Type.Literal('INSTANCE_TYPE'),
    Type.Literal('LINKED_ACCOUNT'),
    Type.Literal('LINKED_ACCOUNT_NAME'),
    Type.Literal('OPERATION'),
    Type.Literal('PURCHASE_TYPE'),
    Type.Literal('REGION'),
    Type.Literal('SERVICE'),
    Type.Literal('SERVICE_CODE'),
    Type.Literal('USAGE_TYPE'),
    Type.Literal('USAGE_TYPE_GROUP'),
    Type.Literal('RECORD_TYPE'),
    Type.Literal('OPERATING_SYSTEM'),
    Type.Literal('TENANCY'),
    Type.Literal('SCOPE'),
    Type.Literal('PLATFORM'),
    Type.Literal('SUBSCRIPTION_ID'),
    Type.Literal('LEGAL_ENTITY_NAME'),
    Type.Literal('DEPLOYMENT_OPTION'),
    Type.Literal('DATABASE_ENGINE'),
    Type.Literal('CACHE_ENGINE'),
    Type.Literal('INSTANCE_TYPE_FAMILY'),
    Type.Literal('BILLING_ENTITY'),
    Type.Literal('RESERVATION_ID'),
    Type.Literal('RESOURCE_ID'),
    Type.Literal('RIGHTSIZING_TYPE'),
    Type.Literal('SAVINGS_PLANS_TYPE'),
    Type.Literal('SAVINGS_PLAN_ARN'),
    Type.Literal('PAYMENT_OPTION'),
    Type.Literal('AGREEMENT_END_DATE_TIME_AFTER'),
    Type.Literal('AGREEMENT_END_DATE_TIME_BEFORE'),
    Type.Literal('INVOICING_ENTITY'),
    Type.Literal('ANOMALY_TOTAL_IMPACT_ABSOLUTE'),
    Type.Literal('ANOMALY_TOTAL_IMPACT_PERCENTAGE'),
  ],
  { ref: 'Dimension' },
)

export type Dimension = Static<typeof DimensionSchema>

export const ValueSchema = Type.String({
  ref: 'Value',
  pattern: '[\\S\\s]*',
  minLength: 0,
  maxLength: 1024,
})

export type Value = Static<typeof ValueSchema>

export const ValuesSchema = Type.Array(ValueSchema, { ref: 'Values' })

export type Values = Static<typeof ValuesSchema>

export const MatchOptionSchema = Type.Union(
  [
    Type.Literal('EQUALS'),
    Type.Literal('ABSENT'),
    Type.Literal('STARTS_WITH'),
    Type.Literal('ENDS_WITH'),
    Type.Literal('CONTAINS'),
    Type.Literal('CASE_SENSITIVE'),
    Type.Literal('CASE_INSENSITIVE'),
    Type.Literal('GREATER_THAN_OR_EQUAL'),
  ],
  { ref: 'MatchOption' },
)

export type MatchOption = Static<typeof MatchOptionSchema>

export const MatchOptionsSchema = Type.Array(MatchOptionSchema, { ref: 'MatchOptions' })

export type MatchOptions = Static<typeof MatchOptionsSchema>

export const DimensionValuesSchema = Type.Object(
  {
    Key: Type.Optional(
      Type.Intersect([
        DimensionSchema,
        Type.Any({
          description:
            '<p>The names of the metadata types that you can use to filter and group your results. For example, <code>AZ</code> returns a list of Availability Zones.</p> <p>Not all dimensions are supported in each API. Refer to the documentation for each specific API to see what is supported.</p> <p> <code>LINK_ACCOUNT_NAME</code> and <code>SERVICE_CODE</code> can only be used in <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_CostCategoryRule.html">CostCategoryRule</a>.</p> <p> <code>ANOMALY_TOTAL_IMPACT_ABSOLUTE</code> and <code>ANOMALY_TOTAL_IMPACT_PERCENTAGE</code> can only be used in <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_AnomalySubscription.html">AnomalySubscriptions</a>.</p>',
        }),
      ]),
    ),
    Values: Type.Optional(
      Type.Intersect([
        ValuesSchema,
        Type.Any({
          description:
            'The metadata values that you can use to filter and group your results. You can use <code>GetDimensionValues</code> to find specific values.',
        }),
      ]),
    ),
    MatchOptions: Type.Optional(
      Type.Intersect([
        MatchOptionsSchema,
        Type.Any({
          description:
            '<p>The match options that you can use to filter your results.</p> <p> <code>MatchOptions</code> is only applicable for actions related to Cost Category and Anomaly Subscriptions. Refer to the documentation for each specific API to see what is supported.</p> <p>The default values for <code>MatchOptions</code> are <code>EQUALS</code> and <code>CASE_SENSITIVE</code>.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'DimensionValues',
    description:
      'The metadata that you can use to filter and group your results. You can use <code>GetDimensionValues</code> to find specific values.',
  },
)

export type DimensionValues = Static<typeof DimensionValuesSchema>

export const TagKeySchema = Type.String({
  ref: 'TagKey',
  pattern: '[\\S\\s]*',
  minLength: 0,
  maxLength: 1024,
})

export type TagKey = Static<typeof TagKeySchema>

export const TagValuesSchema = Type.Object(
  {
    Key: Type.Optional(
      Type.Intersect([TagKeySchema, Type.Any({ description: 'The key for the tag.' })]),
    ),
    Values: Type.Optional(
      Type.Intersect([ValuesSchema, Type.Any({ description: 'The specific value of the tag.' })]),
    ),
    MatchOptions: Type.Optional(
      Type.Intersect([
        MatchOptionsSchema,
        Type.Any({
          description:
            'The match options that you can use to filter your results. <code>MatchOptions</code> is only applicable for actions related to Cost Category. The default values for <code>MatchOptions</code> are <code>EQUALS</code> and <code>CASE_SENSITIVE</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'TagValues',
    description:
      "<p>The values that are available for a tag.</p> <p>If <code>Values</code> and <code>Key</code> aren't specified, the <code>ABSENT</code> <code>MatchOption</code> is applied to all tags. That is, it's filtered on resources with no tags.</p> <p>If <code>Key</code> is provided and <code>Values</code> isn't specified, the <code>ABSENT</code> <code>MatchOption</code> is applied to the tag <code>Key</code> only. That is, it's filtered on resources without the given tag key.</p>",
  },
)

export type TagValues = Static<typeof TagValuesSchema>

export const CostCategoryNameSchema = Type.String({
  ref: 'CostCategoryName',
  minLength: 1,
  maxLength: 50,
  description: 'The unique name of the Cost Category.',
})

export type CostCategoryName = Static<typeof CostCategoryNameSchema>

export const CostCategoryValuesSchema = Type.Object(
  {
    Key: Type.Optional(CostCategoryNameSchema),
    Values: Type.Optional(
      Type.Intersect([
        ValuesSchema,
        Type.Any({ description: 'The specific value of the Cost Category.' }),
      ]),
    ),
    MatchOptions: Type.Optional(
      Type.Intersect([
        MatchOptionsSchema,
        Type.Any({
          description:
            'The match options that you can use to filter your results. MatchOptions is only applicable for actions related to cost category. The default values for <code>MatchOptions</code> is <code>EQUALS</code> and <code>CASE_SENSITIVE</code>. ',
        }),
      ]),
    ),
  },
  {
    ref: 'CostCategoryValues',
    description:
      "<p>The Cost Categories values used for filtering the costs.</p> <p>If <code>Values</code> and <code>Key</code> are not specified, the <code>ABSENT</code> <code>MatchOption</code> is applied to all Cost Categories. That is, it filters on resources that aren't mapped to any Cost Categories.</p> <p>If <code>Values</code> is provided and <code>Key</code> isn't specified, the <code>ABSENT</code> <code>MatchOption</code> is applied to the Cost Categories <code>Key</code> only. That is, it filters on resources without the given Cost Categories key.</p>",
  },
)

export type CostCategoryValues = Static<typeof CostCategoryValuesSchema>

export const ExpressionSchema = Type.Cyclic(
  {
    ExpressionsSchema: Type.Array(Type.Ref('ExpressionSchema')),
    ExpressionSchema: Type.Object(
      {
        Or: Type.Optional(
          Type.Intersect([
            Type.Ref('ExpressionsSchema'),
            Type.Any({
              description: 'Return results that match either <code>Dimension</code> object.',
            }),
          ]),
        ),
        And: Type.Optional(
          Type.Intersect([
            Type.Ref('ExpressionsSchema'),
            Type.Any({
              description: 'Return results that match both <code>Dimension</code> objects.',
            }),
          ]),
        ),
        Not: Type.Optional(
          Type.Intersect([
            Type.Ref('ExpressionSchema'),
            Type.Any({
              description: "Return results that don't match a <code>Dimension</code> object.",
            }),
          ]),
        ),
        Dimensions: Type.Optional(
          Type.Intersect([
            DimensionValuesSchema,
            Type.Any({
              description:
                'The specific <code>Dimension</code> to use for <code>Expression</code>.',
            }),
          ]),
        ),
        Tags: Type.Optional(
          Type.Intersect([
            TagValuesSchema,
            Type.Any({
              description: 'The specific <code>Tag</code> to use for <code>Expression</code>.',
            }),
          ]),
        ),
        CostCategories: Type.Optional(
          Type.Intersect([
            CostCategoryValuesSchema,
            Type.Any({
              description: "The filter that's based on <code>CostCategory</code> values.",
            }),
          ]),
        ),
      },
      {
        description:
          '<p>Use <code>Expression</code> to filter in various Cost Explorer APIs.</p> <p>Not all <code>Expression</code> types are supported in each API. Refer to the documentation for each specific API to see what is supported.</p> <p>There are two patterns:</p> <ul> <li> <p>Simple dimension values.</p> <ul> <li> <p>There are three types of simple dimension values: <code>CostCategories</code>, <code>Tags</code>, and <code>Dimensions</code>.</p> <ul> <li> <p>Specify the <code>CostCategories</code> field to define a filter that acts on Cost Categories.</p> </li> <li> <p>Specify the <code>Tags</code> field to define a filter that acts on Cost Allocation Tags.</p> </li> <li> <p>Specify the <code>Dimensions</code> field to define a filter that acts on the <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_DimensionValues.html"> <code>DimensionValues</code> </a>.</p> </li> </ul> </li> <li> <p>For each filter type, you can set the dimension name and values for the filters that you plan to use.</p> <ul> <li> <p>For example, you can filter for <code>REGION==us-east-1 OR REGION==us-west-1</code>. For <code>GetRightsizingRecommendation</code>, the Region is a full name (for example, <code>REGION==US East (N. Virginia)</code>.</p> </li> <li> <p>The corresponding <code>Expression</code> for this example is as follows: <code>{ "Dimensions": { "Key": "REGION", "Values": [ "us-east-1", “us-west-1” ] } }</code> </p> </li> <li> <p>As shown in the previous example, lists of dimension values are combined with <code>OR</code> when applying the filter.</p> </li> </ul> </li> <li> <p>You can also set different match options to further control how the filter behaves. Not all APIs support match options. Refer to the documentation for each specific API to see what is supported.</p> <ul> <li> <p>For example, you can filter for linked account names that start with “a”.</p> </li> <li> <p>The corresponding <code>Expression</code> for this example is as follows: <code>{ "Dimensions": { "Key": "LINKED_ACCOUNT_NAME", "MatchOptions": [ "STARTS_WITH" ], "Values": [ "a" ] } }</code> </p> </li> </ul> </li> </ul> </li> <li> <p>Compound <code>Expression</code> types with logical operations.</p> <ul> <li> <p>You can use multiple <code>Expression</code> types and the logical operators <code>AND/OR/NOT</code> to create a list of one or more <code>Expression</code> objects. By doing this, you can filter by more advanced options.</p> </li> <li> <p>For example, you can filter by <code>((REGION == us-east-1 OR REGION == us-west-1) OR (TAG.Type == Type1)) AND (USAGE_TYPE != DataTransfer)</code>.</p> </li> <li> <p>The corresponding <code>Expression</code> for this example is as follows: <code>{ "And": [ {"Or": [ {"Dimensions": { "Key": "REGION", "Values": [ "us-east-1", "us-west-1" ] }}, {"Tags": { "Key": "TagName", "Values": ["Value1"] } } ]}, {"Not": {"Dimensions": { "Key": "USAGE_TYPE", "Values": ["DataTransfer"] }}} ] } </code> </p> </li> </ul> <note> <p>Because each <code>Expression</code> can have only one operator, the service returns an error if more than one is specified. The following example shows an <code>Expression</code> object that creates an error: <code> { "And": [ ... ], "Dimensions": { "Key": "USAGE_TYPE", "Values": [ "DataTransfer" ] } } </code> </p> <p>The following is an example of the corresponding error message: <code>"Expression has more than one roots. Only one root operator is allowed for each expression: And, Or, Not, Dimensions, Tags, CostCategories"</code> </p> </note> </li> </ul> <note> <p>For the <code>GetRightsizingRecommendation</code> action, a combination of OR and NOT isn\'t supported. OR isn\'t supported between different dimensions, or dimensions and tags. NOT operators aren\'t supported. Dimensions are also limited to <code>LINKED_ACCOUNT</code>, <code>REGION</code>, or <code>RIGHTSIZING_TYPE</code>.</p> <p>For the <code>GetReservationPurchaseRecommendation</code> action, only NOT is supported. AND and OR aren\'t supported. Dimensions are limited to <code>LINKED_ACCOUNT</code>.</p> </note>',
      },
    ),
  },
  'ExpressionSchema',
  { ref: 'Expression' },
)

export type Expression = Static<typeof ExpressionSchema>

export const ExpressionsSchema = Type.Cyclic(
  {
    ExpressionSchema: Type.Object(
      {
        Or: Type.Optional(
          Type.Intersect([
            Type.Ref('ExpressionsSchema'),
            Type.Any({
              description: 'Return results that match either <code>Dimension</code> object.',
            }),
          ]),
        ),
        And: Type.Optional(
          Type.Intersect([
            Type.Ref('ExpressionsSchema'),
            Type.Any({
              description: 'Return results that match both <code>Dimension</code> objects.',
            }),
          ]),
        ),
        Not: Type.Optional(
          Type.Intersect([
            Type.Ref('ExpressionSchema'),
            Type.Any({
              description: "Return results that don't match a <code>Dimension</code> object.",
            }),
          ]),
        ),
        Dimensions: Type.Optional(
          Type.Intersect([
            DimensionValuesSchema,
            Type.Any({
              description:
                'The specific <code>Dimension</code> to use for <code>Expression</code>.',
            }),
          ]),
        ),
        Tags: Type.Optional(
          Type.Intersect([
            TagValuesSchema,
            Type.Any({
              description: 'The specific <code>Tag</code> to use for <code>Expression</code>.',
            }),
          ]),
        ),
        CostCategories: Type.Optional(
          Type.Intersect([
            CostCategoryValuesSchema,
            Type.Any({
              description: "The filter that's based on <code>CostCategory</code> values.",
            }),
          ]),
        ),
      },
      {
        description:
          '<p>Use <code>Expression</code> to filter in various Cost Explorer APIs.</p> <p>Not all <code>Expression</code> types are supported in each API. Refer to the documentation for each specific API to see what is supported.</p> <p>There are two patterns:</p> <ul> <li> <p>Simple dimension values.</p> <ul> <li> <p>There are three types of simple dimension values: <code>CostCategories</code>, <code>Tags</code>, and <code>Dimensions</code>.</p> <ul> <li> <p>Specify the <code>CostCategories</code> field to define a filter that acts on Cost Categories.</p> </li> <li> <p>Specify the <code>Tags</code> field to define a filter that acts on Cost Allocation Tags.</p> </li> <li> <p>Specify the <code>Dimensions</code> field to define a filter that acts on the <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_DimensionValues.html"> <code>DimensionValues</code> </a>.</p> </li> </ul> </li> <li> <p>For each filter type, you can set the dimension name and values for the filters that you plan to use.</p> <ul> <li> <p>For example, you can filter for <code>REGION==us-east-1 OR REGION==us-west-1</code>. For <code>GetRightsizingRecommendation</code>, the Region is a full name (for example, <code>REGION==US East (N. Virginia)</code>.</p> </li> <li> <p>The corresponding <code>Expression</code> for this example is as follows: <code>{ "Dimensions": { "Key": "REGION", "Values": [ "us-east-1", “us-west-1” ] } }</code> </p> </li> <li> <p>As shown in the previous example, lists of dimension values are combined with <code>OR</code> when applying the filter.</p> </li> </ul> </li> <li> <p>You can also set different match options to further control how the filter behaves. Not all APIs support match options. Refer to the documentation for each specific API to see what is supported.</p> <ul> <li> <p>For example, you can filter for linked account names that start with “a”.</p> </li> <li> <p>The corresponding <code>Expression</code> for this example is as follows: <code>{ "Dimensions": { "Key": "LINKED_ACCOUNT_NAME", "MatchOptions": [ "STARTS_WITH" ], "Values": [ "a" ] } }</code> </p> </li> </ul> </li> </ul> </li> <li> <p>Compound <code>Expression</code> types with logical operations.</p> <ul> <li> <p>You can use multiple <code>Expression</code> types and the logical operators <code>AND/OR/NOT</code> to create a list of one or more <code>Expression</code> objects. By doing this, you can filter by more advanced options.</p> </li> <li> <p>For example, you can filter by <code>((REGION == us-east-1 OR REGION == us-west-1) OR (TAG.Type == Type1)) AND (USAGE_TYPE != DataTransfer)</code>.</p> </li> <li> <p>The corresponding <code>Expression</code> for this example is as follows: <code>{ "And": [ {"Or": [ {"Dimensions": { "Key": "REGION", "Values": [ "us-east-1", "us-west-1" ] }}, {"Tags": { "Key": "TagName", "Values": ["Value1"] } } ]}, {"Not": {"Dimensions": { "Key": "USAGE_TYPE", "Values": ["DataTransfer"] }}} ] } </code> </p> </li> </ul> <note> <p>Because each <code>Expression</code> can have only one operator, the service returns an error if more than one is specified. The following example shows an <code>Expression</code> object that creates an error: <code> { "And": [ ... ], "Dimensions": { "Key": "USAGE_TYPE", "Values": [ "DataTransfer" ] } } </code> </p> <p>The following is an example of the corresponding error message: <code>"Expression has more than one roots. Only one root operator is allowed for each expression: And, Or, Not, Dimensions, Tags, CostCategories"</code> </p> </note> </li> </ul> <note> <p>For the <code>GetRightsizingRecommendation</code> action, a combination of OR and NOT isn\'t supported. OR isn\'t supported between different dimensions, or dimensions and tags. NOT operators aren\'t supported. Dimensions are also limited to <code>LINKED_ACCOUNT</code>, <code>REGION</code>, or <code>RIGHTSIZING_TYPE</code>.</p> <p>For the <code>GetReservationPurchaseRecommendation</code> action, only NOT is supported. AND and OR aren\'t supported. Dimensions are limited to <code>LINKED_ACCOUNT</code>.</p> </note>',
      },
    ),
    ExpressionsSchema: Type.Array(Type.Ref('ExpressionSchema')),
  },
  'ExpressionsSchema',
  { ref: 'Expressions' },
)

export type Expressions = Static<typeof ExpressionsSchema>

export const NonNegativeIntegerSchema = Type.Integer({ ref: 'NonNegativeInteger', minimum: 0 })

export type NonNegativeInteger = Static<typeof NonNegativeIntegerSchema>

export const AnomalyMonitorSchema = Type.Object(
  {
    MonitorArn: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) value. ' }),
      ]),
    ),
    MonitorName: Type.Intersect([
      GenericStringSchema,
      Type.Any({ description: 'The name of the monitor. ' }),
    ]),
    CreationDate: Type.Optional(
      Type.Intersect([
        YearMonthDaySchema,
        Type.Any({ description: 'The date when the monitor was created. ' }),
      ]),
    ),
    LastUpdatedDate: Type.Optional(
      Type.Intersect([
        YearMonthDaySchema,
        Type.Any({ description: 'The date when the monitor was last updated. ' }),
      ]),
    ),
    LastEvaluatedDate: Type.Optional(
      Type.Intersect([
        YearMonthDaySchema,
        Type.Any({ description: 'The date when the monitor last evaluated for anomalies. ' }),
      ]),
    ),
    MonitorType: Type.Intersect([
      MonitorTypeSchema,
      Type.Any({ description: 'The possible type values. ' }),
    ]),
    MonitorDimension: Type.Optional(
      Type.Intersect([
        MonitorDimensionSchema,
        Type.Any({ description: 'The dimensions to evaluate. ' }),
      ]),
    ),
    MonitorSpecification: Type.Optional(ExpressionSchema),
    DimensionalValueCount: Type.Optional(
      Type.Intersect([
        NonNegativeIntegerSchema,
        Type.Any({ description: 'The value for evaluated dimensions. ' }),
      ]),
    ),
  },
  {
    ref: 'AnomalyMonitor',
    description:
      "This object continuously inspects your account's cost data for anomalies. It's based on <code>MonitorType</code> and <code>MonitorSpecification</code>. The content consists of detailed metadata and the current status of the monitor object. ",
  },
)

export type AnomalyMonitor = Static<typeof AnomalyMonitorSchema>

export const ResourceTagKeySchema = Type.String({
  ref: 'ResourceTagKey',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 128,
})

export type ResourceTagKey = Static<typeof ResourceTagKeySchema>

export const ResourceTagValueSchema = Type.String({
  ref: 'ResourceTagValue',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 0,
  maxLength: 256,
})

export type ResourceTagValue = Static<typeof ResourceTagValueSchema>

export const ResourceTagSchema = Type.Object(
  {
    Key: Type.Intersect([
      ResourceTagKeySchema,
      Type.Any({ description: "The key that's associated with the tag. " }),
    ]),
    Value: Type.Intersect([
      ResourceTagValueSchema,
      Type.Any({ description: "The value that's associated with the tag. " }),
    ]),
  },
  {
    ref: 'ResourceTag',
    description:
      '<p>The tag structure that contains a tag key and value. </p> <note> <p>Tagging is supported only for the following Cost Explorer resource types: <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_AnomalyMonitor.html"> <code>AnomalyMonitor</code> </a>, <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_AnomalySubscription.html"> <code>AnomalySubscription</code> </a>, <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_CostCategory.html"> <code>CostCategory</code> </a>.</p> </note>',
  },
)

export type ResourceTag = Static<typeof ResourceTagSchema>

export const ResourceTagListSchema = Type.Array(ResourceTagSchema, {
  ref: 'ResourceTagList',
  minItems: 0,
  maxItems: 200,
})

export type ResourceTagList = Static<typeof ResourceTagListSchema>

export const CreateAnomalyMonitorRequestSchema = Type.Object(
  {
    AnomalyMonitor: Type.Intersect([
      AnomalyMonitorSchema,
      Type.Any({
        description: 'The cost anomaly detection monitor object that you want to create.',
      }),
    ]),
    ResourceTags: Type.Optional(
      Type.Intersect([
        ResourceTagListSchema,
        Type.Any({
          description:
            '<p>An optional list of tags to associate with the specified <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_AnomalyMonitor.html"> <code>AnomalyMonitor</code> </a>. You can use resource tags to control access to your <code>monitor</code> using IAM policies.</p> <p>Each tag consists of a key and a value, and each key must be unique for the resource. The following restrictions apply to resource tags:</p> <ul> <li> <p>Although the maximum number of array members is 200, you can assign a maximum of 50 user-tags to one resource. The remaining are reserved for Amazon Web Services use</p> </li> <li> <p>The maximum length of a key is 128 characters</p> </li> <li> <p>The maximum length of a value is 256 characters</p> </li> <li> <p>Keys and values can only contain alphanumeric characters, spaces, and any of the following: <code>_.:/=+@-</code> </p> </li> <li> <p>Keys and values are case sensitive</p> </li> <li> <p>Keys and values are trimmed for any leading or trailing whitespaces</p> </li> <li> <p>Don’t use <code>aws:</code> as a prefix for your keys. This prefix is reserved for Amazon Web Services use</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'CreateAnomalyMonitorRequest' },
)

export type CreateAnomalyMonitorRequest = Static<typeof CreateAnomalyMonitorRequestSchema>

export const LimitExceededExceptionSchema = Type.Any({ ref: 'LimitExceededException' })

export type LimitExceededException = Static<typeof LimitExceededExceptionSchema>

export const CreateAnomalySubscriptionResponseSchema = Type.Object(
  {
    SubscriptionArn: Type.Intersect([
      GenericStringSchema,
      Type.Any({
        description: 'The unique identifier of your newly created cost anomaly subscription. ',
      }),
    ]),
  },
  { ref: 'CreateAnomalySubscriptionResponse' },
)

export type CreateAnomalySubscriptionResponse = Static<
  typeof CreateAnomalySubscriptionResponseSchema
>

export const ArnSchema = Type.String({
  ref: 'Arn',
  pattern: 'arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:[-a-zA-Z0-9/:_]+',
  minLength: 20,
  maxLength: 2048,
})

export type Arn = Static<typeof ArnSchema>

export const MonitorArnListSchema = Type.Array(ArnSchema, { ref: 'MonitorArnList' })

export type MonitorArnList = Static<typeof MonitorArnListSchema>

export const SubscriberAddressSchema = Type.String({
  ref: 'SubscriberAddress',
  pattern:
    "(^[a-zA-Z0-9.!#$%&'*+=?^_‘{|}~-]+@[a-zA-Z0-9_-]+(\\.[a-zA-Z0-9_-]+)+$)|(^arn:(aws[a-zA-Z-]*):sns:[a-zA-Z0-9-]+:[0-9]{12}:[a-zA-Z0-9_-]+(\\.fifo)?$)",
  minLength: 6,
  maxLength: 302,
})

export type SubscriberAddress = Static<typeof SubscriberAddressSchema>

export const SubscriberTypeSchema = Type.Union([Type.Literal('EMAIL'), Type.Literal('SNS')], {
  ref: 'SubscriberType',
})

export type SubscriberType = Static<typeof SubscriberTypeSchema>

export const SubscriberStatusSchema = Type.Union(
  [Type.Literal('CONFIRMED'), Type.Literal('DECLINED')],
  { ref: 'SubscriberStatus' },
)

export type SubscriberStatus = Static<typeof SubscriberStatusSchema>

export const SubscriberSchema = Type.Object(
  {
    Address: Type.Optional(
      Type.Intersect([
        SubscriberAddressSchema,
        Type.Any({
          description:
            'The email address or SNS Amazon Resource Name (ARN). This depends on the <code>Type</code>. ',
        }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        SubscriberTypeSchema,
        Type.Any({ description: 'The notification delivery channel. ' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        SubscriberStatusSchema,
        Type.Any({ description: 'Indicates if the subscriber accepts the notifications. ' }),
      ]),
    ),
  },
  {
    ref: 'Subscriber',
    description: 'The recipient of <code>AnomalySubscription</code> notifications. ',
  },
)

export type Subscriber = Static<typeof SubscriberSchema>

export const SubscribersSchema = Type.Array(SubscriberSchema, { ref: 'Subscribers' })

export type Subscribers = Static<typeof SubscribersSchema>

export const NullableNonNegativeDoubleSchema = Type.Number({
  ref: 'NullableNonNegativeDouble',
  minimum: 0,
})

export type NullableNonNegativeDouble = Static<typeof NullableNonNegativeDoubleSchema>

export const AnomalySubscriptionFrequencySchema = Type.Union(
  [Type.Literal('DAILY'), Type.Literal('IMMEDIATE'), Type.Literal('WEEKLY')],
  { ref: 'AnomalySubscriptionFrequency' },
)

export type AnomalySubscriptionFrequency = Static<typeof AnomalySubscriptionFrequencySchema>

export const AnomalySubscriptionSchema = Type.Object(
  {
    SubscriptionArn: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description: 'The <code>AnomalySubscription</code> Amazon Resource Name (ARN). ',
        }),
      ]),
    ),
    AccountId: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'Your unique account identifier. ' }),
      ]),
    ),
    MonitorArnList: Type.Intersect([
      MonitorArnListSchema,
      Type.Any({ description: 'A list of cost anomaly monitors. ' }),
    ]),
    Subscribers: Type.Intersect([
      SubscribersSchema,
      Type.Any({ description: 'A list of subscribers to notify. ' }),
    ]),
    Threshold: Type.Optional(
      Type.Intersect([
        NullableNonNegativeDoubleSchema,
        Type.Any({
          description:
            '<p>(deprecated)</p> <p>The dollar value that triggers a notification if the threshold is exceeded. </p> <p>This field has been deprecated. To specify a threshold, use ThresholdExpression. Continued use of Threshold will be treated as shorthand syntax for a ThresholdExpression.</p> <p>One of Threshold or ThresholdExpression is required for this resource.</p>Threshold has been deprecated in favor of ThresholdExpression',
          deprecated: true,
        }),
      ]),
    ),
    Frequency: Type.Intersect([
      AnomalySubscriptionFrequencySchema,
      Type.Any({ description: 'The frequency that anomaly reports are sent over email. ' }),
    ]),
    SubscriptionName: Type.Intersect([
      GenericStringSchema,
      Type.Any({ description: 'The name for the subscription. ' }),
    ]),
    ThresholdExpression: Type.Optional(
      Type.Intersect([
        ExpressionSchema,
        Type.Any({
          description:
            '<p>An <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_Expression.html">Expression</a> object used to specify the anomalies that you want to generate alerts for. This supports dimensions and nested expressions. The supported dimensions are <code>ANOMALY_TOTAL_IMPACT_ABSOLUTE</code> and <code>ANOMALY_TOTAL_IMPACT_PERCENTAGE</code>. The supported nested expression types are <code>AND</code> and <code>OR</code>. The match option <code>GREATER_THAN_OR_EQUAL</code> is required. Values must be numbers between 0 and 10,000,000,000.</p> <p>One of Threshold or ThresholdExpression is required for this resource.</p> <p>The following are examples of valid ThresholdExpressions:</p> <ul> <li> <p>Absolute threshold: <code>{ "Dimensions": { "Key": "ANOMALY_TOTAL_IMPACT_ABSOLUTE", "MatchOptions": [ "GREATER_THAN_OR_EQUAL" ], "Values": [ "100" ] } }</code> </p> </li> <li> <p>Percentage threshold: <code>{ "Dimensions": { "Key": "ANOMALY_TOTAL_IMPACT_PERCENTAGE", "MatchOptions": [ "GREATER_THAN_OR_EQUAL" ], "Values": [ "100" ] } }</code> </p> </li> <li> <p> <code>AND</code> two thresholds together: <code>{ "And": [ { "Dimensions": { "Key": "ANOMALY_TOTAL_IMPACT_ABSOLUTE", "MatchOptions": [ "GREATER_THAN_OR_EQUAL" ], "Values": [ "100" ] } }, { "Dimensions": { "Key": "ANOMALY_TOTAL_IMPACT_PERCENTAGE", "MatchOptions": [ "GREATER_THAN_OR_EQUAL" ], "Values": [ "100" ] } } ] }</code> </p> </li> <li> <p> <code>OR</code> two thresholds together: <code>{ "Or": [ { "Dimensions": { "Key": "ANOMALY_TOTAL_IMPACT_ABSOLUTE", "MatchOptions": [ "GREATER_THAN_OR_EQUAL" ], "Values": [ "100" ] } }, { "Dimensions": { "Key": "ANOMALY_TOTAL_IMPACT_PERCENTAGE", "MatchOptions": [ "GREATER_THAN_OR_EQUAL" ], "Values": [ "100" ] } } ] }</code> </p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'AnomalySubscription',
    description:
      'The association between a monitor, threshold, and list of subscribers used to deliver notifications about anomalies detected by a monitor that exceeds a threshold. The content consists of the detailed metadata and the current status of the <code>AnomalySubscription</code> object. ',
  },
)

export type AnomalySubscription = Static<typeof AnomalySubscriptionSchema>

export const CreateAnomalySubscriptionRequestSchema = Type.Object(
  {
    AnomalySubscription: Type.Intersect([
      AnomalySubscriptionSchema,
      Type.Any({ description: 'The cost anomaly subscription object that you want to create. ' }),
    ]),
    ResourceTags: Type.Optional(
      Type.Intersect([
        ResourceTagListSchema,
        Type.Any({
          description:
            '<p>An optional list of tags to associate with the specified <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_AnomalySubscription.html"> <code>AnomalySubscription</code> </a>. You can use resource tags to control access to your <code>subscription</code> using IAM policies.</p> <p>Each tag consists of a key and a value, and each key must be unique for the resource. The following restrictions apply to resource tags:</p> <ul> <li> <p>Although the maximum number of array members is 200, you can assign a maximum of 50 user-tags to one resource. The remaining are reserved for Amazon Web Services use</p> </li> <li> <p>The maximum length of a key is 128 characters</p> </li> <li> <p>The maximum length of a value is 256 characters</p> </li> <li> <p>Keys and values can only contain alphanumeric characters, spaces, and any of the following: <code>_.:/=+@-</code> </p> </li> <li> <p>Keys and values are case sensitive</p> </li> <li> <p>Keys and values are trimmed for any leading or trailing whitespaces</p> </li> <li> <p>Don’t use <code>aws:</code> as a prefix for your keys. This prefix is reserved for Amazon Web Services use</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'CreateAnomalySubscriptionRequest' },
)

export type CreateAnomalySubscriptionRequest = Static<typeof CreateAnomalySubscriptionRequestSchema>

export const UnknownMonitorExceptionSchema = Type.Any({ ref: 'UnknownMonitorException' })

export type UnknownMonitorException = Static<typeof UnknownMonitorExceptionSchema>

export const ZonedDateTimeSchema = Type.String({
  ref: 'ZonedDateTime',
  pattern: '^\\d{4}-\\d\\d-\\d\\dT\\d\\d:\\d\\d:\\d\\d(([+-]\\d\\d:\\d\\d)|Z)$',
  minLength: 20,
  maxLength: 25,
  description: 'The period of time that you want the usage and costs for.',
})

export type ZonedDateTime = Static<typeof ZonedDateTimeSchema>

export const CreateCostCategoryDefinitionResponseSchema = Type.Object(
  {
    CostCategoryArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The unique identifier for your newly created Cost Category. ' }),
      ]),
    ),
    EffectiveStart: Type.Optional(
      Type.Intersect([
        ZonedDateTimeSchema,
        Type.Any({
          description:
            "The Cost Category's effective start date. It can only be a billing start date (first day of the month).",
        }),
      ]),
    ),
  },
  { ref: 'CreateCostCategoryDefinitionResponse' },
)

export type CreateCostCategoryDefinitionResponse = Static<
  typeof CreateCostCategoryDefinitionResponseSchema
>

export const CostCategoryRuleVersionSchema = Type.Literal('CostCategoryExpression.v1', {
  ref: 'CostCategoryRuleVersion',
  description: 'The rule schema version in this particular Cost Category.',
})

export type CostCategoryRuleVersion = Static<typeof CostCategoryRuleVersionSchema>

export const CostCategoryValueSchema = Type.String({
  ref: 'CostCategoryValue',
  minLength: 1,
  maxLength: 50,
  description: 'The default value for the cost category.',
})

export type CostCategoryValue = Static<typeof CostCategoryValueSchema>

export const CostCategoryInheritedValueDimensionNameSchema = Type.Union(
  [Type.Literal('LINKED_ACCOUNT_NAME'), Type.Literal('TAG')],
  { ref: 'CostCategoryInheritedValueDimensionName' },
)

export type CostCategoryInheritedValueDimensionName = Static<
  typeof CostCategoryInheritedValueDimensionNameSchema
>

export const CostCategoryInheritedValueDimensionSchema = Type.Object(
  {
    DimensionName: Type.Optional(
      Type.Intersect([
        CostCategoryInheritedValueDimensionNameSchema,
        Type.Any({
          description:
            "<p>The name of the dimension that's used to group costs.</p> <p>If you specify <code>LINKED_ACCOUNT_NAME</code>, the cost category value is based on account name. If you specify <code>TAG</code>, the cost category value is based on the value of the specified tag key.</p>",
        }),
      ]),
    ),
    DimensionKey: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'The key to extract cost category values.' }),
      ]),
    ),
  },
  {
    ref: 'CostCategoryInheritedValueDimension',
    description:
      "When you create or update a cost category, you can define the <code>CostCategoryRule</code> rule type as <code>INHERITED_VALUE</code>. This rule type adds the flexibility to define a rule that dynamically inherits the cost category value from the dimension value that's defined by <code>CostCategoryInheritedValueDimension</code>. For example, suppose that you want to dynamically group costs that are based on the value of a specific tag key. First, choose an inherited value rule type, and then choose the tag dimension and specify the tag key to use.",
  },
)

export type CostCategoryInheritedValueDimension = Static<
  typeof CostCategoryInheritedValueDimensionSchema
>

export const CostCategoryRuleTypeSchema = Type.Union(
  [Type.Literal('REGULAR'), Type.Literal('INHERITED_VALUE')],
  { ref: 'CostCategoryRuleType' },
)

export type CostCategoryRuleType = Static<typeof CostCategoryRuleTypeSchema>

export const CostCategoryRuleSchema = Type.Object(
  {
    Value: Type.Optional(CostCategoryValueSchema),
    Rule: Type.Optional(
      Type.Intersect([
        ExpressionSchema,
        Type.Any({
          description:
            '<p>An <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_Expression.html">Expression</a> object used to categorize costs. This supports dimensions, tags, and nested expressions. Currently the only dimensions supported are <code>LINKED_ACCOUNT</code>, <code>SERVICE_CODE</code>, <code>RECORD_TYPE</code>, and <code>LINKED_ACCOUNT_NAME</code>.</p> <p>Root level <code>OR</code> isn\'t supported. We recommend that you create a separate rule instead.</p> <p> <code>RECORD_TYPE</code> is a dimension used for Cost Explorer APIs, and is also supported for Cost Category expressions. This dimension uses different terms, depending on whether you\'re using the console or API/JSON editor. For a detailed comparison, see <a href="https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/manage-cost-categories.html#cost-categories-terms">Term Comparisons</a> in the <i>Billing and Cost Management User Guide</i>.</p>',
        }),
      ]),
    ),
    InheritedValue: Type.Optional(
      Type.Intersect([
        CostCategoryInheritedValueDimensionSchema,
        Type.Any({
          description:
            'The value the line item is categorized as if the line item contains the matched dimension.',
        }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        CostCategoryRuleTypeSchema,
        Type.Any({
          description:
            "You can define the <code>CostCategoryRule</code> rule type as either <code>REGULAR</code> or <code>INHERITED_VALUE</code>. The <code>INHERITED_VALUE</code> rule type adds the flexibility to define a rule that dynamically inherits the cost category value. This value is from the dimension value that's defined by <code>CostCategoryInheritedValueDimension</code>. For example, suppose that you want to costs to be dynamically grouped based on the value of a specific tag key. First, choose an inherited value rule type, and then choose the tag dimension and specify the tag key to use.",
        }),
      ]),
    ),
  },
  {
    ref: 'CostCategoryRule',
    description:
      'Rules are processed in order. If there are multiple rules that match the line item, then the first rule to match is used to determine that Cost Category value.',
  },
)

export type CostCategoryRule = Static<typeof CostCategoryRuleSchema>

export const CostCategoryRulesListSchema = Type.Array(CostCategoryRuleSchema, {
  ref: 'CostCategoryRulesList',
  minItems: 1,
  maxItems: 500,
})

export type CostCategoryRulesList = Static<typeof CostCategoryRulesListSchema>

export const CostCategorySplitChargeRuleTargetsListSchema = Type.Array(GenericStringSchema, {
  ref: 'CostCategorySplitChargeRuleTargetsList',
  minItems: 1,
  maxItems: 500,
})

export type CostCategorySplitChargeRuleTargetsList = Static<
  typeof CostCategorySplitChargeRuleTargetsListSchema
>

export const CostCategorySplitChargeMethodSchema = Type.Union(
  [Type.Literal('FIXED'), Type.Literal('PROPORTIONAL'), Type.Literal('EVEN')],
  { ref: 'CostCategorySplitChargeMethod' },
)

export type CostCategorySplitChargeMethod = Static<typeof CostCategorySplitChargeMethodSchema>

export const CostCategorySplitChargeRuleParameterTypeSchema = Type.Literal(
  'ALLOCATION_PERCENTAGES',
  { ref: 'CostCategorySplitChargeRuleParameterType' },
)

export type CostCategorySplitChargeRuleParameterType = Static<
  typeof CostCategorySplitChargeRuleParameterTypeSchema
>

export const CostCategorySplitChargeRuleParameterValuesListSchema = Type.Array(
  GenericStringSchema,
  { ref: 'CostCategorySplitChargeRuleParameterValuesList', minItems: 1, maxItems: 500 },
)

export type CostCategorySplitChargeRuleParameterValuesList = Static<
  typeof CostCategorySplitChargeRuleParameterValuesListSchema
>

export const CostCategorySplitChargeRuleParameterSchema = Type.Object(
  {
    Type: Type.Intersect([
      CostCategorySplitChargeRuleParameterTypeSchema,
      Type.Any({ description: 'The parameter type. ' }),
    ]),
    Values: Type.Intersect([
      CostCategorySplitChargeRuleParameterValuesListSchema,
      Type.Any({ description: 'The parameter values. ' }),
    ]),
  },
  {
    ref: 'CostCategorySplitChargeRuleParameter',
    description: 'The parameters for a split charge method. ',
  },
)

export type CostCategorySplitChargeRuleParameter = Static<
  typeof CostCategorySplitChargeRuleParameterSchema
>

export const CostCategorySplitChargeRuleParametersListSchema = Type.Array(
  CostCategorySplitChargeRuleParameterSchema,
  { ref: 'CostCategorySplitChargeRuleParametersList', minItems: 1, maxItems: 10 },
)

export type CostCategorySplitChargeRuleParametersList = Static<
  typeof CostCategorySplitChargeRuleParametersListSchema
>

export const CostCategorySplitChargeRuleSchema = Type.Object(
  {
    Source: Type.Intersect([
      GenericStringSchema,
      Type.Any({
        description:
          "The Cost Category value that you want to split. That value can't be used as a source or a target in other split charge rules. To indicate uncategorized costs, you can use an empty string as the source.",
      }),
    ]),
    Targets: Type.Intersect([
      CostCategorySplitChargeRuleTargetsListSchema,
      Type.Any({
        description:
          "The Cost Category values that you want to split costs across. These values can't be used as a source in other split charge rules. ",
      }),
    ]),
    Method: Type.Intersect([
      CostCategorySplitChargeMethodSchema,
      Type.Any({
        description:
          "<p>The method that's used to define how to split your source costs across your targets. </p> <p> <code>Proportional</code> - Allocates charges across your targets based on the proportional weighted cost of each target.</p> <p> <code>Fixed</code> - Allocates charges across your targets based on your defined allocation percentage.</p> <p>&gt;<code>Even</code> - Allocates costs evenly across all targets.</p>",
      }),
    ]),
    Parameters: Type.Optional(
      Type.Intersect([
        CostCategorySplitChargeRuleParametersListSchema,
        Type.Any({
          description:
            'The parameters for a split charge method. This is only required for the <code>FIXED</code> method. ',
        }),
      ]),
    ),
  },
  {
    ref: 'CostCategorySplitChargeRule',
    description:
      'Use the split charge rule to split the cost of one Cost Category value across several other target values. ',
  },
)

export type CostCategorySplitChargeRule = Static<typeof CostCategorySplitChargeRuleSchema>

export const CostCategorySplitChargeRulesListSchema = Type.Array(
  CostCategorySplitChargeRuleSchema,
  { ref: 'CostCategorySplitChargeRulesList', minItems: 1, maxItems: 10 },
)

export type CostCategorySplitChargeRulesList = Static<typeof CostCategorySplitChargeRulesListSchema>

export const CreateCostCategoryDefinitionRequestSchema = Type.Object(
  {
    Name: CostCategoryNameSchema,
    EffectiveStart: Type.Optional(
      Type.Intersect([
        ZonedDateTimeSchema,
        Type.Any({
          description:
            "The Cost Category's effective start date. It can only be a billing start date (first day of the month). If the date isn't provided, it's the first day of the current month. Dates can't be before the previous twelve months, or in the future.",
        }),
      ]),
    ),
    RuleVersion: CostCategoryRuleVersionSchema,
    Rules: Type.Intersect([
      CostCategoryRulesListSchema,
      Type.Any({
        description:
          'The Cost Category rules used to categorize costs. For more information, see <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_CostCategoryRule.html">CostCategoryRule</a>.',
      }),
    ]),
    DefaultValue: Type.Optional(CostCategoryValueSchema),
    SplitChargeRules: Type.Optional(
      Type.Intersect([
        CostCategorySplitChargeRulesListSchema,
        Type.Any({
          description:
            ' The split charge rules used to allocate your charges between your Cost Category values. ',
        }),
      ]),
    ),
    ResourceTags: Type.Optional(
      Type.Intersect([
        ResourceTagListSchema,
        Type.Any({
          description:
            '<p>An optional list of tags to associate with the specified <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_CostCategory.html"> <code>CostCategory</code> </a>. You can use resource tags to control access to your <code>cost category</code> using IAM policies.</p> <p>Each tag consists of a key and a value, and each key must be unique for the resource. The following restrictions apply to resource tags:</p> <ul> <li> <p>Although the maximum number of array members is 200, you can assign a maximum of 50 user-tags to one resource. The remaining are reserved for Amazon Web Services use</p> </li> <li> <p>The maximum length of a key is 128 characters</p> </li> <li> <p>The maximum length of a value is 256 characters</p> </li> <li> <p>Keys and values can only contain alphanumeric characters, spaces, and any of the following: <code>_.:/=+@-</code> </p> </li> <li> <p>Keys and values are case sensitive</p> </li> <li> <p>Keys and values are trimmed for any leading or trailing whitespaces</p> </li> <li> <p>Don’t use <code>aws:</code> as a prefix for your keys. This prefix is reserved for Amazon Web Services use</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'CreateCostCategoryDefinitionRequest' },
)

export type CreateCostCategoryDefinitionRequest = Static<
  typeof CreateCostCategoryDefinitionRequestSchema
>

export const ServiceQuotaExceededExceptionSchema = Type.Any({
  ref: 'ServiceQuotaExceededException',
})

export type ServiceQuotaExceededException = Static<typeof ServiceQuotaExceededExceptionSchema>

export const DeleteAnomalyMonitorResponseSchema = Type.Object(
  {},
  { ref: 'DeleteAnomalyMonitorResponse' },
)

export type DeleteAnomalyMonitorResponse = Static<typeof DeleteAnomalyMonitorResponseSchema>

export const DeleteAnomalyMonitorRequestSchema = Type.Object(
  {
    MonitorArn: Type.Intersect([
      GenericStringSchema,
      Type.Any({
        description: 'The unique identifier of the cost anomaly monitor that you want to delete. ',
      }),
    ]),
  },
  { ref: 'DeleteAnomalyMonitorRequest' },
)

export type DeleteAnomalyMonitorRequest = Static<typeof DeleteAnomalyMonitorRequestSchema>

export const DeleteAnomalySubscriptionResponseSchema = Type.Object(
  {},
  { ref: 'DeleteAnomalySubscriptionResponse' },
)

export type DeleteAnomalySubscriptionResponse = Static<
  typeof DeleteAnomalySubscriptionResponseSchema
>

export const DeleteAnomalySubscriptionRequestSchema = Type.Object(
  {
    SubscriptionArn: Type.Intersect([
      GenericStringSchema,
      Type.Any({
        description:
          'The unique identifier of the cost anomaly subscription that you want to delete. ',
      }),
    ]),
  },
  { ref: 'DeleteAnomalySubscriptionRequest' },
)

export type DeleteAnomalySubscriptionRequest = Static<typeof DeleteAnomalySubscriptionRequestSchema>

export const UnknownSubscriptionExceptionSchema = Type.Any({ ref: 'UnknownSubscriptionException' })

export type UnknownSubscriptionException = Static<typeof UnknownSubscriptionExceptionSchema>

export const DeleteCostCategoryDefinitionResponseSchema = Type.Object(
  {
    CostCategoryArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The unique identifier for your Cost Category. ' }),
      ]),
    ),
    EffectiveEnd: Type.Optional(
      Type.Intersect([
        ZonedDateTimeSchema,
        Type.Any({
          description:
            'The effective end date of the Cost Category as a result of deleting it. No costs after this date is categorized by the deleted Cost Category. ',
        }),
      ]),
    ),
  },
  { ref: 'DeleteCostCategoryDefinitionResponse' },
)

export type DeleteCostCategoryDefinitionResponse = Static<
  typeof DeleteCostCategoryDefinitionResponseSchema
>

export const DeleteCostCategoryDefinitionRequestSchema = Type.Object(
  {
    CostCategoryArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The unique identifier for your Cost Category. ' }),
    ]),
  },
  { ref: 'DeleteCostCategoryDefinitionRequest' },
)

export type DeleteCostCategoryDefinitionRequest = Static<
  typeof DeleteCostCategoryDefinitionRequestSchema
>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const CostCategoryStatusComponentSchema = Type.Literal('COST_EXPLORER', {
  ref: 'CostCategoryStatusComponent',
})

export type CostCategoryStatusComponent = Static<typeof CostCategoryStatusComponentSchema>

export const CostCategoryStatusSchema = Type.Union(
  [Type.Literal('PROCESSING'), Type.Literal('APPLIED')],
  { ref: 'CostCategoryStatus' },
)

export type CostCategoryStatus = Static<typeof CostCategoryStatusSchema>

export const CostCategoryProcessingStatusSchema = Type.Object(
  {
    Component: Type.Optional(
      Type.Intersect([
        CostCategoryStatusComponentSchema,
        Type.Any({ description: 'The Cost Management product name of the applied status. ' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        CostCategoryStatusSchema,
        Type.Any({ description: 'The process status for a specific cost category. ' }),
      ]),
    ),
  },
  {
    ref: 'CostCategoryProcessingStatus',
    description:
      'The list of processing statuses for Cost Management products for a specific cost category. ',
  },
)

export type CostCategoryProcessingStatus = Static<typeof CostCategoryProcessingStatusSchema>

export const CostCategoryProcessingStatusListSchema = Type.Array(
  CostCategoryProcessingStatusSchema,
  { ref: 'CostCategoryProcessingStatusList' },
)

export type CostCategoryProcessingStatusList = Static<typeof CostCategoryProcessingStatusListSchema>

export const CostCategorySchema = Type.Object(
  {
    CostCategoryArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The unique identifier for your Cost Category. ' }),
    ]),
    EffectiveStart: Type.Intersect([
      ZonedDateTimeSchema,
      Type.Any({ description: 'The effective start date of your Cost Category.' }),
    ]),
    EffectiveEnd: Type.Optional(
      Type.Intersect([
        ZonedDateTimeSchema,
        Type.Any({ description: 'The effective end date of your Cost Category.' }),
      ]),
    ),
    Name: CostCategoryNameSchema,
    RuleVersion: CostCategoryRuleVersionSchema,
    Rules: Type.Intersect([
      CostCategoryRulesListSchema,
      Type.Any({
        description:
          'The rules are processed in order. If there are multiple rules that match the line item, then the first rule to match is used to determine that Cost Category value. ',
      }),
    ]),
    SplitChargeRules: Type.Optional(
      Type.Intersect([
        CostCategorySplitChargeRulesListSchema,
        Type.Any({
          description:
            ' The split charge rules that are used to allocate your charges between your Cost Category values. ',
        }),
      ]),
    ),
    ProcessingStatus: Type.Optional(
      Type.Intersect([
        CostCategoryProcessingStatusListSchema,
        Type.Any({
          description:
            'The list of processing statuses for Cost Management products for a specific cost category. ',
        }),
      ]),
    ),
    DefaultValue: Type.Optional(CostCategoryValueSchema),
  },
  {
    ref: 'CostCategory',
    description:
      'The structure of Cost Categories. This includes detailed metadata and the set of rules for the <code>CostCategory</code> object.',
  },
)

export type CostCategory = Static<typeof CostCategorySchema>

export const DescribeCostCategoryDefinitionResponseSchema = Type.Object(
  { CostCategory: Type.Optional(CostCategorySchema) },
  { ref: 'DescribeCostCategoryDefinitionResponse' },
)

export type DescribeCostCategoryDefinitionResponse = Static<
  typeof DescribeCostCategoryDefinitionResponseSchema
>

export const DescribeCostCategoryDefinitionRequestSchema = Type.Object(
  {
    CostCategoryArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The unique identifier for your Cost Category. ' }),
    ]),
    EffectiveOn: Type.Optional(
      Type.Intersect([
        ZonedDateTimeSchema,
        Type.Any({ description: 'The date when the Cost Category was effective. ' }),
      ]),
    ),
  },
  { ref: 'DescribeCostCategoryDefinitionRequest' },
)

export type DescribeCostCategoryDefinitionRequest = Static<
  typeof DescribeCostCategoryDefinitionRequestSchema
>

export const RootCauseSchema = Type.Object(
  {
    Service: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description: "The Amazon Web Service name that's associated with the cost anomaly. ",
        }),
      ]),
    ),
    Region: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description: "The Amazon Web Services Region that's associated with the cost anomaly. ",
        }),
      ]),
    ),
    LinkedAccount: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description: "The member account value that's associated with the cost anomaly. ",
        }),
      ]),
    ),
    UsageType: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description: "The <code>UsageType</code> value that's associated with the cost anomaly. ",
        }),
      ]),
    ),
    LinkedAccountName: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description: "The member account name value that's associated with the cost anomaly.",
        }),
      ]),
    ),
  },
  {
    ref: 'RootCause',
    description:
      'The combination of Amazon Web Service, linked account, linked account name, Region, and usage type where a cost anomaly is observed. The linked account name will only be available when the account name can be identified.',
  },
)

export type RootCause = Static<typeof RootCauseSchema>

export const RootCausesSchema = Type.Array(RootCauseSchema, { ref: 'RootCauses' })

export type RootCauses = Static<typeof RootCausesSchema>

export const GenericDoubleSchema = Type.Number({ ref: 'GenericDouble' })

export type GenericDouble = Static<typeof GenericDoubleSchema>

export const AnomalyScoreSchema = Type.Object(
  {
    MaxScore: Type.Intersect([
      GenericDoubleSchema,
      Type.Any({
        description:
          "The maximum score that's observed during the <code>AnomalyDateInterval</code>. ",
      }),
    ]),
    CurrentScore: Type.Intersect([
      GenericDoubleSchema,
      Type.Any({ description: 'The last observed score. ' }),
    ]),
  },
  {
    ref: 'AnomalyScore',
    description: "Quantifies the anomaly. The higher score means that it's more anomalous. ",
  },
)

export type AnomalyScore = Static<typeof AnomalyScoreSchema>

export const ImpactSchema = Type.Object(
  {
    MaxImpact: Type.Intersect([
      GenericDoubleSchema,
      Type.Any({ description: "The maximum dollar value that's observed for an anomaly." }),
    ]),
    TotalImpact: Type.Optional(
      Type.Intersect([
        GenericDoubleSchema,
        Type.Any({
          description:
            'The cumulative dollar difference between the total actual spend and total expected spend. It is calculated as <code>TotalActualSpend - TotalExpectedSpend</code>.',
        }),
      ]),
    ),
    TotalActualSpend: Type.Optional(
      Type.Intersect([
        NullableNonNegativeDoubleSchema,
        Type.Any({
          description: 'The cumulative dollar amount that was actually spent during the anomaly.',
        }),
      ]),
    ),
    TotalExpectedSpend: Type.Optional(
      Type.Intersect([
        NullableNonNegativeDoubleSchema,
        Type.Any({
          description:
            'The cumulative dollar amount that was expected to be spent during the anomaly. It is calculated using advanced machine learning models to determine the typical spending pattern based on historical data for a customer.',
        }),
      ]),
    ),
    TotalImpactPercentage: Type.Optional(
      Type.Intersect([
        NullableNonNegativeDoubleSchema,
        Type.Any({
          description:
            'The cumulative percentage difference between the total actual spend and total expected spend. It is calculated as <code>(TotalImpact / TotalExpectedSpend) * 100</code>. When <code>TotalExpectedSpend</code> is zero, this field is omitted. Expected spend can be zero in situations such as when you start to use a service for the first time.',
        }),
      ]),
    ),
  },
  { ref: 'Impact', description: 'The dollar value of the anomaly. ' },
)

export type Impact = Static<typeof ImpactSchema>

export const AnomalyFeedbackTypeSchema = Type.Union(
  [Type.Literal('YES'), Type.Literal('NO'), Type.Literal('PLANNED_ACTIVITY')],
  { ref: 'AnomalyFeedbackType' },
)

export type AnomalyFeedbackType = Static<typeof AnomalyFeedbackTypeSchema>

export const AnomalySchema = Type.Object(
  {
    AnomalyId: Type.Intersect([
      GenericStringSchema,
      Type.Any({ description: 'The unique identifier for the anomaly. ' }),
    ]),
    AnomalyStartDate: Type.Optional(
      Type.Intersect([
        YearMonthDaySchema,
        Type.Any({ description: 'The first day the anomaly is detected. ' }),
      ]),
    ),
    AnomalyEndDate: Type.Optional(
      Type.Intersect([
        YearMonthDaySchema,
        Type.Any({ description: 'The last day the anomaly is detected. ' }),
      ]),
    ),
    DimensionValue: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'The dimension for the anomaly (for example, an Amazon Web Service in a service monitor). ',
        }),
      ]),
    ),
    RootCauses: Type.Optional(
      Type.Intersect([
        RootCausesSchema,
        Type.Any({ description: 'The list of identified root causes for the anomaly. ' }),
      ]),
    ),
    AnomalyScore: Type.Intersect([
      AnomalyScoreSchema,
      Type.Any({ description: 'The latest and maximum score for the anomaly. ' }),
    ]),
    Impact: Type.Intersect([
      ImpactSchema,
      Type.Any({ description: 'The dollar impact for the anomaly. ' }),
    ]),
    MonitorArn: Type.Intersect([
      GenericStringSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) for the cost monitor that generated this anomaly. ',
      }),
    ]),
    Feedback: Type.Optional(
      Type.Intersect([
        AnomalyFeedbackTypeSchema,
        Type.Any({ description: 'The feedback value. ' }),
      ]),
    ),
  },
  {
    ref: 'Anomaly',
    description:
      'An unusual cost pattern. This consists of the detailed metadata and the current status of the anomaly object. ',
  },
)

export type Anomaly = Static<typeof AnomalySchema>

export const AnomaliesSchema = Type.Array(AnomalySchema, { ref: 'Anomalies' })

export type Anomalies = Static<typeof AnomaliesSchema>

export const NextPageTokenSchema = Type.String({
  ref: 'NextPageToken',
  pattern: '[\\S\\s]*',
  minLength: 0,
  maxLength: 8192,
})

export type NextPageToken = Static<typeof NextPageTokenSchema>

export const GetAnomaliesResponseSchema = Type.Object(
  {
    Anomalies: Type.Intersect([
      AnomaliesSchema,
      Type.Any({ description: 'A list of cost anomalies. ' }),
    ]),
    NextPageToken: Type.Optional(
      Type.Intersect([
        NextPageTokenSchema,
        Type.Any({
          description:
            'The token to retrieve the next set of results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size. ',
        }),
      ]),
    ),
  },
  { ref: 'GetAnomaliesResponse' },
)

export type GetAnomaliesResponse = Static<typeof GetAnomaliesResponseSchema>

export const AnomalyDateIntervalSchema = Type.Object(
  {
    StartDate: Type.Intersect([
      YearMonthDaySchema,
      Type.Any({ description: 'The first date an anomaly was observed. ' }),
    ]),
    EndDate: Type.Optional(
      Type.Intersect([
        YearMonthDaySchema,
        Type.Any({ description: 'The last date an anomaly was observed. ' }),
      ]),
    ),
  },
  { ref: 'AnomalyDateInterval', description: 'The time period for an anomaly. ' },
)

export type AnomalyDateInterval = Static<typeof AnomalyDateIntervalSchema>

export const NumericOperatorSchema = Type.Union(
  [
    Type.Literal('EQUAL'),
    Type.Literal('GREATER_THAN_OR_EQUAL'),
    Type.Literal('LESS_THAN_OR_EQUAL'),
    Type.Literal('GREATER_THAN'),
    Type.Literal('LESS_THAN'),
    Type.Literal('BETWEEN'),
  ],
  { ref: 'NumericOperator' },
)

export type NumericOperator = Static<typeof NumericOperatorSchema>

export const TotalImpactFilterSchema = Type.Object(
  {
    NumericOperator: Type.Intersect([
      NumericOperatorSchema,
      Type.Any({ description: "The comparing value that's used in the filter. " }),
    ]),
    StartValue: Type.Intersect([
      GenericDoubleSchema,
      Type.Any({ description: "The lower bound dollar value that's used in the filter. " }),
    ]),
    EndValue: Type.Optional(
      Type.Intersect([
        GenericDoubleSchema,
        Type.Any({ description: "The upper bound dollar value that's used in the filter. " }),
      ]),
    ),
  },
  { ref: 'TotalImpactFilter', description: 'Filters cost anomalies based on the total impact. ' },
)

export type TotalImpactFilter = Static<typeof TotalImpactFilterSchema>

export const PageSizeSchema = Type.Integer({ ref: 'PageSize' })

export type PageSize = Static<typeof PageSizeSchema>

export const GetAnomaliesRequestSchema = Type.Object(
  {
    MonitorArn: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'Retrieves all of the cost anomalies detected for a specific cost anomaly monitor Amazon Resource Name (ARN). ',
        }),
      ]),
    ),
    DateInterval: Type.Intersect([
      AnomalyDateIntervalSchema,
      Type.Any({
        description:
          'Assigns the start and end dates for retrieving cost anomalies. The returned anomaly object will have an <code>AnomalyEndDate</code> in the specified time range. ',
      }),
    ]),
    Feedback: Type.Optional(
      Type.Intersect([
        AnomalyFeedbackTypeSchema,
        Type.Any({
          description: 'Filters anomaly results by the feedback field on the anomaly object. ',
        }),
      ]),
    ),
    TotalImpact: Type.Optional(
      Type.Intersect([
        TotalImpactFilterSchema,
        Type.Any({
          description:
            'Filters anomaly results by the total impact field on the anomaly object. For example, you can filter anomalies <code>GREATER_THAN 200.00</code> to retrieve anomalies, with an estimated dollar impact greater than 200. ',
        }),
      ]),
    ),
    NextPageToken: Type.Optional(
      Type.Intersect([
        NextPageTokenSchema,
        Type.Any({
          description:
            'The token to retrieve the next set of results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size. ',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        PageSizeSchema,
        Type.Any({ description: 'The number of entries a paginated response contains. ' }),
      ]),
    ),
  },
  { ref: 'GetAnomaliesRequest' },
)

export type GetAnomaliesRequest = Static<typeof GetAnomaliesRequestSchema>

export const InvalidNextTokenExceptionSchema = Type.Any({ ref: 'InvalidNextTokenException' })

export type InvalidNextTokenException = Static<typeof InvalidNextTokenExceptionSchema>

export const AnomalyMonitorsSchema = Type.Array(AnomalyMonitorSchema, { ref: 'AnomalyMonitors' })

export type AnomalyMonitors = Static<typeof AnomalyMonitorsSchema>

export const GetAnomalyMonitorsResponseSchema = Type.Object(
  {
    AnomalyMonitors: Type.Intersect([
      AnomalyMonitorsSchema,
      Type.Any({
        description:
          'A list of cost anomaly monitors that includes the detailed metadata for each monitor. ',
      }),
    ]),
    NextPageToken: Type.Optional(
      Type.Intersect([
        NextPageTokenSchema,
        Type.Any({
          description:
            'The token to retrieve the next set of results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size. ',
        }),
      ]),
    ),
  },
  { ref: 'GetAnomalyMonitorsResponse' },
)

export type GetAnomalyMonitorsResponse = Static<typeof GetAnomalyMonitorsResponseSchema>

export const GetAnomalyMonitorsRequestSchema = Type.Object(
  {
    MonitorArnList: Type.Optional(
      Type.Intersect([
        ValuesSchema,
        Type.Any({ description: 'A list of cost anomaly monitor ARNs. ' }),
      ]),
    ),
    NextPageToken: Type.Optional(
      Type.Intersect([
        NextPageTokenSchema,
        Type.Any({
          description:
            'The token to retrieve the next set of results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size. ',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        PageSizeSchema,
        Type.Any({ description: 'The number of entries that a paginated response contains. ' }),
      ]),
    ),
  },
  { ref: 'GetAnomalyMonitorsRequest' },
)

export type GetAnomalyMonitorsRequest = Static<typeof GetAnomalyMonitorsRequestSchema>

export const AnomalySubscriptionsSchema = Type.Array(AnomalySubscriptionSchema, {
  ref: 'AnomalySubscriptions',
})

export type AnomalySubscriptions = Static<typeof AnomalySubscriptionsSchema>

export const GetAnomalySubscriptionsResponseSchema = Type.Object(
  {
    AnomalySubscriptions: Type.Intersect([
      AnomalySubscriptionsSchema,
      Type.Any({
        description:
          'A list of cost anomaly subscriptions that includes the detailed metadata for each one. ',
      }),
    ]),
    NextPageToken: Type.Optional(
      Type.Intersect([
        NextPageTokenSchema,
        Type.Any({
          description:
            'The token to retrieve the next set of results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size. ',
        }),
      ]),
    ),
  },
  { ref: 'GetAnomalySubscriptionsResponse' },
)

export type GetAnomalySubscriptionsResponse = Static<typeof GetAnomalySubscriptionsResponseSchema>

export const GetAnomalySubscriptionsRequestSchema = Type.Object(
  {
    SubscriptionArnList: Type.Optional(
      Type.Intersect([
        ValuesSchema,
        Type.Any({ description: 'A list of cost anomaly subscription ARNs. ' }),
      ]),
    ),
    MonitorArn: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'Cost anomaly monitor ARNs. ' }),
      ]),
    ),
    NextPageToken: Type.Optional(
      Type.Intersect([
        NextPageTokenSchema,
        Type.Any({
          description:
            'The token to retrieve the next set of results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size. ',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        PageSizeSchema,
        Type.Any({ description: 'The number of entries a paginated response contains. ' }),
      ]),
    ),
  },
  { ref: 'GetAnomalySubscriptionsRequest' },
)

export type GetAnomalySubscriptionsRequest = Static<typeof GetAnomalySubscriptionsRequestSchema>

export const GroupDefinitionTypeSchema = Type.Union(
  [Type.Literal('DIMENSION'), Type.Literal('TAG'), Type.Literal('COST_CATEGORY')],
  { ref: 'GroupDefinitionType' },
)

export type GroupDefinitionType = Static<typeof GroupDefinitionTypeSchema>

export const GroupDefinitionKeySchema = Type.String({
  ref: 'GroupDefinitionKey',
  pattern: '[\\S\\s]*',
  minLength: 0,
  maxLength: 1024,
})

export type GroupDefinitionKey = Static<typeof GroupDefinitionKeySchema>

export const GroupDefinitionSchema = Type.Object(
  {
    Type: Type.Optional(
      Type.Intersect([
        GroupDefinitionTypeSchema,
        Type.Any({ description: 'The string that represents the type of group.' }),
      ]),
    ),
    Key: Type.Optional(
      Type.Intersect([
        GroupDefinitionKeySchema,
        Type.Any({ description: 'The string that represents a key for a specified group.' }),
      ]),
    ),
  },
  {
    ref: 'GroupDefinition',
    description:
      'Represents a group when you specify a group by criteria or in the response to a query with a specific grouping.',
  },
)

export type GroupDefinition = Static<typeof GroupDefinitionSchema>

export const GroupDefinitionsSchema = Type.Array(GroupDefinitionSchema, { ref: 'GroupDefinitions' })

export type GroupDefinitions = Static<typeof GroupDefinitionsSchema>

export const DateIntervalSchema = Type.Object(
  {
    Start: Type.Intersect([
      YearMonthDaySchema,
      Type.Any({
        description:
          'The beginning of the time period. The start date is inclusive. For example, if <code>start</code> is <code>2017-01-01</code>, Amazon Web Services retrieves cost and usage data starting at <code>2017-01-01</code> up to the end date. The start date must be equal to or no later than the current date to avoid a validation error.',
      }),
    ]),
    End: Type.Intersect([
      YearMonthDaySchema,
      Type.Any({
        description:
          'The end of the time period. The end date is exclusive. For example, if <code>end</code> is <code>2017-05-01</code>, Amazon Web Services retrieves cost and usage data from the start date up to, but not including, <code>2017-05-01</code>.',
      }),
    ]),
  },
  { ref: 'DateInterval', description: 'The time period of the request. ' },
)

export type DateInterval = Static<typeof DateIntervalSchema>

export const MetricAmountSchema = Type.String({ ref: 'MetricAmount' })

export type MetricAmount = Static<typeof MetricAmountSchema>

export const MetricUnitSchema = Type.String({ ref: 'MetricUnit' })

export type MetricUnit = Static<typeof MetricUnitSchema>

export const MetricValueSchema = Type.Object(
  {
    Amount: Type.Optional(
      Type.Intersect([
        MetricAmountSchema,
        Type.Any({ description: 'The actual number that represents the metric.' }),
      ]),
    ),
    Unit: Type.Optional(
      Type.Intersect([
        MetricUnitSchema,
        Type.Any({ description: 'The unit that the metric is given in.' }),
      ]),
    ),
  },
  { ref: 'MetricValue', description: 'The aggregated value for a metric.' },
)

export type MetricValue = Static<typeof MetricValueSchema>

export const MetricsSchema = Type.Record(Type.String(), MetricValueSchema, { ref: 'Metrics' })

export type Metrics = Static<typeof MetricsSchema>

export const KeySchema = Type.String({ ref: 'Key' })

export type Key = Static<typeof KeySchema>

export const KeysSchema = Type.Array(KeySchema, { ref: 'Keys' })

export type Keys = Static<typeof KeysSchema>

export const GroupSchema = Type.Object(
  {
    Keys: Type.Optional(
      Type.Intersect([
        KeysSchema,
        Type.Any({ description: 'The keys that are included in this group.' }),
      ]),
    ),
    Metrics: Type.Optional(
      Type.Intersect([
        MetricsSchema,
        Type.Any({ description: 'The metrics that are included in this group.' }),
      ]),
    ),
  },
  { ref: 'Group', description: 'One level of grouped data in the results.' },
)

export type Group = Static<typeof GroupSchema>

export const GroupsSchema = Type.Array(GroupSchema, { ref: 'Groups' })

export type Groups = Static<typeof GroupsSchema>

export const EstimatedSchema = Type.Boolean({ ref: 'Estimated' })

export type Estimated = Static<typeof EstimatedSchema>

export const ResultByTimeSchema = Type.Object(
  {
    TimePeriod: Type.Optional(
      Type.Intersect([
        DateIntervalSchema,
        Type.Any({ description: 'The time period that the result covers.' }),
      ]),
    ),
    Total: Type.Optional(
      Type.Intersect([
        MetricsSchema,
        Type.Any({
          description: 'The total amount of cost or usage accrued during the time period.',
        }),
      ]),
    ),
    Groups: Type.Optional(
      Type.Intersect([
        GroupsSchema,
        Type.Any({ description: 'The groups that this time period includes.' }),
      ]),
    ),
    Estimated: Type.Optional(
      Type.Intersect([
        EstimatedSchema,
        Type.Any({ description: 'Determines whether the result is estimated.' }),
      ]),
    ),
  },
  { ref: 'ResultByTime', description: "The result that's associated with a time period." },
)

export type ResultByTime = Static<typeof ResultByTimeSchema>

export const ResultsByTimeSchema = Type.Array(ResultByTimeSchema, { ref: 'ResultsByTime' })

export type ResultsByTime = Static<typeof ResultsByTimeSchema>

export const AttributeValueSchema = Type.String({ ref: 'AttributeValue' })

export type AttributeValue = Static<typeof AttributeValueSchema>

export const AttributesSchema = Type.Record(Type.String(), AttributeValueSchema, {
  ref: 'Attributes',
})

export type Attributes = Static<typeof AttributesSchema>

export const DimensionValuesWithAttributesSchema = Type.Object(
  {
    Value: Type.Optional(
      Type.Intersect([
        ValueSchema,
        Type.Any({ description: 'The value of a dimension with a specific attribute.' }),
      ]),
    ),
    Attributes: Type.Optional(
      Type.Intersect([
        AttributesSchema,
        Type.Any({
          description: 'The attribute that applies to a specific <code>Dimension</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'DimensionValuesWithAttributes',
    description:
      'The metadata of a specific type that you can use to filter and group your results. You can use <code>GetDimensionValues</code> to find specific values.',
  },
)

export type DimensionValuesWithAttributes = Static<typeof DimensionValuesWithAttributesSchema>

export const DimensionValuesWithAttributesListSchema = Type.Array(
  DimensionValuesWithAttributesSchema,
  { ref: 'DimensionValuesWithAttributesList' },
)

export type DimensionValuesWithAttributesList = Static<
  typeof DimensionValuesWithAttributesListSchema
>

export const GetCostAndUsageResponseSchema = Type.Object(
  {
    NextPageToken: Type.Optional(
      Type.Intersect([
        NextPageTokenSchema,
        Type.Any({
          description:
            'The token for the next set of retrievable results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size.',
        }),
      ]),
    ),
    GroupDefinitions: Type.Optional(
      Type.Intersect([
        GroupDefinitionsSchema,
        Type.Any({
          description:
            'The groups that are specified by the <code>Filter</code> or <code>GroupBy</code> parameters in the request.',
        }),
      ]),
    ),
    ResultsByTime: Type.Optional(
      Type.Intersect([
        ResultsByTimeSchema,
        Type.Any({ description: "The time period that's covered by the results in the response." }),
      ]),
    ),
    DimensionValueAttributes: Type.Optional(
      Type.Intersect([
        DimensionValuesWithAttributesListSchema,
        Type.Any({
          description:
            'The attributes that apply to a specific dimension value. For example, if the value is a linked account, the attribute is that account name.',
        }),
      ]),
    ),
  },
  { ref: 'GetCostAndUsageResponse' },
)

export type GetCostAndUsageResponse = Static<typeof GetCostAndUsageResponseSchema>

export const GranularitySchema = Type.Union(
  [Type.Literal('DAILY'), Type.Literal('MONTHLY'), Type.Literal('HOURLY')],
  { ref: 'Granularity' },
)

export type Granularity = Static<typeof GranularitySchema>

export const MetricNameSchema = Type.String({
  ref: 'MetricName',
  pattern: '[\\S\\s]*',
  minLength: 0,
  maxLength: 1024,
})

export type MetricName = Static<typeof MetricNameSchema>

export const MetricNamesSchema = Type.Array(MetricNameSchema, { ref: 'MetricNames' })

export type MetricNames = Static<typeof MetricNamesSchema>

export const GetCostAndUsageRequestSchema = Type.Object(
  {
    TimePeriod: Type.Intersect([
      DateIntervalSchema,
      Type.Any({
        description:
          'Sets the start date and end date for retrieving Amazon Web Services costs. The start date is inclusive, but the end date is exclusive. For example, if <code>start</code> is <code>2017-01-01</code> and <code>end</code> is <code>2017-05-01</code>, then the cost and usage data is retrieved from <code>2017-01-01</code> up to and including <code>2017-04-30</code> but not including <code>2017-05-01</code>.',
      }),
    ]),
    Granularity: Type.Intersect([
      GranularitySchema,
      Type.Any({
        description:
          "Sets the Amazon Web Services cost granularity to <code>MONTHLY</code> or <code>DAILY</code>, or <code>HOURLY</code>. If <code>Granularity</code> isn't set, the response object doesn't include the <code>Granularity</code>, either <code>MONTHLY</code> or <code>DAILY</code>, or <code>HOURLY</code>. ",
      }),
    ]),
    Filter: Type.Optional(
      Type.Intersect([
        ExpressionSchema,
        Type.Any({
          description:
            '<p>Filters Amazon Web Services costs by different dimensions. For example, you can specify <code>SERVICE</code> and <code>LINKED_ACCOUNT</code> and get the costs that are associated with that account\'s usage of that service. You can nest <code>Expression</code> objects to define any combination of dimension filters. For more information, see <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_Expression.html">Expression</a>. </p> <p>Valid values for <code>MatchOptions</code> for <code>Dimensions</code> are <code>EQUALS</code> and <code>CASE_SENSITIVE</code>.</p> <p>Valid values for <code>MatchOptions</code> for <code>CostCategories</code> and <code>Tags</code> are <code>EQUALS</code>, <code>ABSENT</code>, and <code>CASE_SENSITIVE</code>. Default values are <code>EQUALS</code> and <code>CASE_SENSITIVE</code>.</p>',
        }),
      ]),
    ),
    Metrics: Type.Intersect([
      MetricNamesSchema,
      Type.Any({
        description:
          '<p>Which metrics are returned in the query. For more information about blended and unblended rates, see <a href="http://aws.amazon.com/premiumsupport/knowledge-center/blended-rates-intro/">Why does the "blended" annotation appear on some line items in my bill?</a>. </p> <p>Valid values are <code>AmortizedCost</code>, <code>BlendedCost</code>, <code>NetAmortizedCost</code>, <code>NetUnblendedCost</code>, <code>NormalizedUsageAmount</code>, <code>UnblendedCost</code>, and <code>UsageQuantity</code>. </p> <note> <p>If you return the <code>UsageQuantity</code> metric, the service aggregates all usage numbers without taking into account the units. For example, if you aggregate <code>usageQuantity</code> across all of Amazon EC2, the results aren\'t meaningful because Amazon EC2 compute hours and data transfer are measured in different units (for example, hours and GB). To get more meaningful <code>UsageQuantity</code> metrics, filter by <code>UsageType</code> or <code>UsageTypeGroups</code>. </p> </note> <p> <code>Metrics</code> is required for <code>GetCostAndUsage</code> requests.</p>',
      }),
    ]),
    GroupBy: Type.Optional(
      Type.Intersect([
        GroupDefinitionsSchema,
        Type.Any({
          description:
            '<p>You can group Amazon Web Services costs using up to two different groups, either dimensions, tag keys, cost categories, or any two group by types.</p> <p>Valid values for the <code>DIMENSION</code> type are <code>AZ</code>, <code>INSTANCE_TYPE</code>, <code>LEGAL_ENTITY_NAME</code>, <code>INVOICING_ENTITY</code>, <code>LINKED_ACCOUNT</code>, <code>OPERATION</code>, <code>PLATFORM</code>, <code>PURCHASE_TYPE</code>, <code>SERVICE</code>, <code>TENANCY</code>, <code>RECORD_TYPE</code>, and <code>USAGE_TYPE</code>.</p> <p>When you group by the <code>TAG</code> type and include a valid tag key, you get all tag values, including empty strings.</p>',
        }),
      ]),
    ),
    NextPageToken: Type.Optional(
      Type.Intersect([
        NextPageTokenSchema,
        Type.Any({
          description:
            'The token to retrieve the next set of results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size.',
        }),
      ]),
    ),
  },
  { ref: 'GetCostAndUsageRequest' },
)

export type GetCostAndUsageRequest = Static<typeof GetCostAndUsageRequestSchema>

export const BillExpirationExceptionSchema = Type.Any({ ref: 'BillExpirationException' })

export type BillExpirationException = Static<typeof BillExpirationExceptionSchema>

export const DataUnavailableExceptionSchema = Type.Any({ ref: 'DataUnavailableException' })

export type DataUnavailableException = Static<typeof DataUnavailableExceptionSchema>

export const RequestChangedExceptionSchema = Type.Any({ ref: 'RequestChangedException' })

export type RequestChangedException = Static<typeof RequestChangedExceptionSchema>

export const GetCostAndUsageWithResourcesResponseSchema = Type.Object(
  {
    NextPageToken: Type.Optional(
      Type.Intersect([
        NextPageTokenSchema,
        Type.Any({
          description:
            'The token for the next set of retrievable results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size.',
        }),
      ]),
    ),
    GroupDefinitions: Type.Optional(
      Type.Intersect([
        GroupDefinitionsSchema,
        Type.Any({
          description:
            'The groups that are specified by the <code>Filter</code> or <code>GroupBy</code> parameters in the request.',
        }),
      ]),
    ),
    ResultsByTime: Type.Optional(
      Type.Intersect([
        ResultsByTimeSchema,
        Type.Any({ description: "The time period that's covered by the results in the response." }),
      ]),
    ),
    DimensionValueAttributes: Type.Optional(
      Type.Intersect([
        DimensionValuesWithAttributesListSchema,
        Type.Any({
          description:
            'The attributes that apply to a specific dimension value. For example, if the value is a linked account, the attribute is that account name.',
        }),
      ]),
    ),
  },
  { ref: 'GetCostAndUsageWithResourcesResponse' },
)

export type GetCostAndUsageWithResourcesResponse = Static<
  typeof GetCostAndUsageWithResourcesResponseSchema
>

export const GetCostAndUsageWithResourcesRequestSchema = Type.Object(
  {
    TimePeriod: Type.Intersect([
      DateIntervalSchema,
      Type.Any({
        description:
          'Sets the start and end dates for retrieving Amazon Web Services costs. The range must be within the last 14 days (the start date cannot be earlier than 14 days ago). The start date is inclusive, but the end date is exclusive. For example, if <code>start</code> is <code>2017-01-01</code> and <code>end</code> is <code>2017-05-01</code>, then the cost and usage data is retrieved from <code>2017-01-01</code> up to and including <code>2017-04-30</code> but not including <code>2017-05-01</code>.',
      }),
    ]),
    Granularity: Type.Intersect([
      GranularitySchema,
      Type.Any({
        description:
          "Sets the Amazon Web Services cost granularity to <code>MONTHLY</code>, <code>DAILY</code>, or <code>HOURLY</code>. If <code>Granularity</code> isn't set, the response object doesn't include the <code>Granularity</code>, <code>MONTHLY</code>, <code>DAILY</code>, or <code>HOURLY</code>. ",
      }),
    ]),
    Filter: Type.Intersect([
      ExpressionSchema,
      Type.Any({
        description:
          '<p>Filters Amazon Web Services costs by different dimensions. For example, you can specify <code>SERVICE</code> and <code>LINKED_ACCOUNT</code> and get the costs that are associated with that account\'s usage of that service. You can nest <code>Expression</code> objects to define any combination of dimension filters. For more information, see <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_Expression.html">Expression</a>. </p> <p>The <code>GetCostAndUsageWithResources</code> operation requires that you either group by or filter by a <code>ResourceId</code>. It requires the <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_Expression.html">Expression</a> <code>"SERVICE = Amazon Elastic Compute Cloud - Compute"</code> in the filter.</p> <p>Valid values for <code>MatchOptions</code> for <code>Dimensions</code> are <code>EQUALS</code> and <code>CASE_SENSITIVE</code>.</p> <p>Valid values for <code>MatchOptions</code> for <code>CostCategories</code> and <code>Tags</code> are <code>EQUALS</code>, <code>ABSENT</code>, and <code>CASE_SENSITIVE</code>. Default values are <code>EQUALS</code> and <code>CASE_SENSITIVE</code>.</p>',
      }),
    ]),
    Metrics: Type.Optional(
      Type.Intersect([
        MetricNamesSchema,
        Type.Any({
          description:
            '<p>Which metrics are returned in the query. For more information about blended and unblended rates, see <a href="http://aws.amazon.com/premiumsupport/knowledge-center/blended-rates-intro/">Why does the "blended" annotation appear on some line items in my bill?</a>. </p> <p>Valid values are <code>AmortizedCost</code>, <code>BlendedCost</code>, <code>NetAmortizedCost</code>, <code>NetUnblendedCost</code>, <code>NormalizedUsageAmount</code>, <code>UnblendedCost</code>, and <code>UsageQuantity</code>. </p> <note> <p>If you return the <code>UsageQuantity</code> metric, the service aggregates all usage numbers without taking the units into account. For example, if you aggregate <code>usageQuantity</code> across all of Amazon EC2, the results aren\'t meaningful because Amazon EC2 compute hours and data transfer are measured in different units (for example, hour or GB). To get more meaningful <code>UsageQuantity</code> metrics, filter by <code>UsageType</code> or <code>UsageTypeGroups</code>. </p> </note> <p> <code>Metrics</code> is required for <code>GetCostAndUsageWithResources</code> requests.</p>',
        }),
      ]),
    ),
    GroupBy: Type.Optional(
      Type.Intersect([
        GroupDefinitionsSchema,
        Type.Any({
          description:
            'You can group Amazon Web Services costs using up to two different groups: <code>DIMENSION</code>, <code>TAG</code>, <code>COST_CATEGORY</code>.',
        }),
      ]),
    ),
    NextPageToken: Type.Optional(
      Type.Intersect([
        NextPageTokenSchema,
        Type.Any({
          description:
            'The token to retrieve the next set of results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size.',
        }),
      ]),
    ),
  },
  { ref: 'GetCostAndUsageWithResourcesRequest' },
)

export type GetCostAndUsageWithResourcesRequest = Static<
  typeof GetCostAndUsageWithResourcesRequestSchema
>

export const CostCategoryNamesListSchema = Type.Array(CostCategoryNameSchema, {
  ref: 'CostCategoryNamesList',
})

export type CostCategoryNamesList = Static<typeof CostCategoryNamesListSchema>

export const CostCategoryValuesListSchema = Type.Array(CostCategoryValueSchema, {
  ref: 'CostCategoryValuesList',
})

export type CostCategoryValuesList = Static<typeof CostCategoryValuesListSchema>

export const GetCostCategoriesResponseSchema = Type.Object(
  {
    NextPageToken: Type.Optional(
      Type.Intersect([
        NextPageTokenSchema,
        Type.Any({
          description:
            'If the number of objects that are still available for retrieval exceeds the quota, Amazon Web Services returns a NextPageToken value in the response. To retrieve the next batch of objects, provide the marker from the prior call in your next request.',
        }),
      ]),
    ),
    CostCategoryNames: Type.Optional(
      Type.Intersect([
        CostCategoryNamesListSchema,
        Type.Any({ description: 'The names of the Cost Categories.' }),
      ]),
    ),
    CostCategoryValues: Type.Optional(
      Type.Intersect([
        CostCategoryValuesListSchema,
        Type.Any({
          description:
            "<p>The Cost Category values.</p> <p>If the <code>CostCategoryName</code> key isn't specified in the request, the <code>CostCategoryValues</code> fields aren't returned. </p>",
        }),
      ]),
    ),
    ReturnSize: Type.Intersect([
      PageSizeSchema,
      Type.Any({ description: 'The number of objects that are returned.' }),
    ]),
    TotalSize: Type.Intersect([
      PageSizeSchema,
      Type.Any({ description: 'The total number of objects.' }),
    ]),
  },
  { ref: 'GetCostCategoriesResponse' },
)

export type GetCostCategoriesResponse = Static<typeof GetCostCategoriesResponseSchema>

export const SearchStringSchema = Type.String({
  ref: 'SearchString',
  pattern: '[\\S\\s]*',
  minLength: 0,
  maxLength: 1024,
})

export type SearchString = Static<typeof SearchStringSchema>

export const SortDefinitionKeySchema = Type.String({
  ref: 'SortDefinitionKey',
  pattern: '[\\S\\s]*',
  minLength: 0,
  maxLength: 1024,
})

export type SortDefinitionKey = Static<typeof SortDefinitionKeySchema>

export const SortOrderSchema = Type.Union([Type.Literal('ASCENDING'), Type.Literal('DESCENDING')], {
  ref: 'SortOrder',
})

export type SortOrder = Static<typeof SortOrderSchema>

export const SortDefinitionSchema = Type.Object(
  {
    Key: Type.Intersect([
      SortDefinitionKeySchema,
      Type.Any({ description: "The key that's used to sort the data." }),
    ]),
    SortOrder: Type.Optional(
      Type.Intersect([
        SortOrderSchema,
        Type.Any({ description: "The order that's used to sort the data." }),
      ]),
    ),
  },
  { ref: 'SortDefinition', description: 'The details for how to sort the data.' },
)

export type SortDefinition = Static<typeof SortDefinitionSchema>

export const SortDefinitionsSchema = Type.Array(SortDefinitionSchema, { ref: 'SortDefinitions' })

export type SortDefinitions = Static<typeof SortDefinitionsSchema>

export const MaxResultsSchema = Type.Integer({ ref: 'MaxResults', minimum: 1 })

export type MaxResults = Static<typeof MaxResultsSchema>

export const GetCostCategoriesRequestSchema = Type.Object(
  {
    SearchString: Type.Optional(
      Type.Intersect([
        SearchStringSchema,
        Type.Any({
          description:
            "<p>The value that you want to search the filter values for.</p> <p>If you don't specify a <code>CostCategoryName</code>, <code>SearchString</code> is used to filter Cost Category names that match the <code>SearchString</code> pattern. If you specify a <code>CostCategoryName</code>, <code>SearchString</code> is used to filter Cost Category values that match the <code>SearchString</code> pattern.</p>",
        }),
      ]),
    ),
    TimePeriod: DateIntervalSchema,
    CostCategoryName: Type.Optional(CostCategoryNameSchema),
    Filter: Type.Optional(ExpressionSchema),
    SortBy: Type.Optional(
      Type.Intersect([
        SortDefinitionsSchema,
        Type.Any({
          description:
            "<p>The value that you sort the data by.</p> <p>The key represents the cost and usage metrics. The following values are supported:</p> <ul> <li> <p> <code>BlendedCost</code> </p> </li> <li> <p> <code>UnblendedCost</code> </p> </li> <li> <p> <code>AmortizedCost</code> </p> </li> <li> <p> <code>NetAmortizedCost</code> </p> </li> <li> <p> <code>NetUnblendedCost</code> </p> </li> <li> <p> <code>UsageQuantity</code> </p> </li> <li> <p> <code>NormalizedUsageAmount</code> </p> </li> </ul> <p>The supported key values for the <code>SortOrder</code> value are <code>ASCENDING</code> and <code>DESCENDING</code>.</p> <p>When you use the <code>SortBy</code> value, the <code>NextPageToken</code> and <code>SearchString</code> key values aren't supported.</p>",
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            "<p>This field is only used when the <code>SortBy</code> value is provided in the request.</p> <p>The maximum number of objects that are returned for this request. If <code>MaxResults</code> isn't specified with the <code>SortBy</code> value, the request returns 1000 results as the default value for this parameter.</p> <p>For <code>GetCostCategories</code>, MaxResults has an upper quota of 1000.</p>",
        }),
      ]),
    ),
    NextPageToken: Type.Optional(
      Type.Intersect([
        NextPageTokenSchema,
        Type.Any({
          description:
            'If the number of objects that are still available for retrieval exceeds the quota, Amazon Web Services returns a NextPageToken value in the response. To retrieve the next batch of objects, provide the NextPageToken from the previous call in your next request.',
        }),
      ]),
    ),
  },
  { ref: 'GetCostCategoriesRequest' },
)

export type GetCostCategoriesRequest = Static<typeof GetCostCategoriesRequestSchema>

export const ForecastResultSchema = Type.Object(
  {
    TimePeriod: Type.Optional(
      Type.Intersect([
        DateIntervalSchema,
        Type.Any({ description: 'The period of time that the forecast covers.' }),
      ]),
    ),
    MeanValue: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'The mean value of the forecast.' }),
      ]),
    ),
    PredictionIntervalLowerBound: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'The lower limit for the prediction interval. ' }),
      ]),
    ),
    PredictionIntervalUpperBound: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'The upper limit for the prediction interval. ' }),
      ]),
    ),
  },
  { ref: 'ForecastResult', description: "The forecast that's created for your query." },
)

export type ForecastResult = Static<typeof ForecastResultSchema>

export const ForecastResultsByTimeSchema = Type.Array(ForecastResultSchema, {
  ref: 'ForecastResultsByTime',
})

export type ForecastResultsByTime = Static<typeof ForecastResultsByTimeSchema>

export const GetCostForecastResponseSchema = Type.Object(
  {
    Total: Type.Optional(
      Type.Intersect([
        MetricValueSchema,
        Type.Any({
          description:
            'How much you are forecasted to spend over the forecast period, in <code>USD</code>.',
        }),
      ]),
    ),
    ForecastResultsByTime: Type.Optional(
      Type.Intersect([
        ForecastResultsByTimeSchema,
        Type.Any({
          description:
            'The forecasts for your query, in order. For <code>DAILY</code> forecasts, this is a list of days. For <code>MONTHLY</code> forecasts, this is a list of months.',
        }),
      ]),
    ),
  },
  { ref: 'GetCostForecastResponse' },
)

export type GetCostForecastResponse = Static<typeof GetCostForecastResponseSchema>

export const MetricSchema = Type.Union(
  [
    Type.Literal('BLENDED_COST'),
    Type.Literal('UNBLENDED_COST'),
    Type.Literal('AMORTIZED_COST'),
    Type.Literal('NET_UNBLENDED_COST'),
    Type.Literal('NET_AMORTIZED_COST'),
    Type.Literal('USAGE_QUANTITY'),
    Type.Literal('NORMALIZED_USAGE_AMOUNT'),
  ],
  { ref: 'Metric' },
)

export type Metric = Static<typeof MetricSchema>

export const PredictionIntervalLevelSchema = Type.Integer({
  ref: 'PredictionIntervalLevel',
  minimum: 51,
  maximum: 99,
})

export type PredictionIntervalLevel = Static<typeof PredictionIntervalLevelSchema>

export const GetCostForecastRequestSchema = Type.Object(
  {
    TimePeriod: Type.Intersect([
      DateIntervalSchema,
      Type.Any({
        description:
          'The period of time that you want the forecast to cover. The start date must be equal to or no later than the current date to avoid a validation error.',
      }),
    ]),
    Metric: Type.Intersect([
      MetricSchema,
      Type.Any({
        description:
          '<p>Which metric Cost Explorer uses to create your forecast. For more information about blended and unblended rates, see <a href="http://aws.amazon.com/premiumsupport/knowledge-center/blended-rates-intro/">Why does the "blended" annotation appear on some line items in my bill?</a>. </p> <p>Valid values for a <code>GetCostForecast</code> call are the following:</p> <ul> <li> <p>AMORTIZED_COST</p> </li> <li> <p>BLENDED_COST</p> </li> <li> <p>NET_AMORTIZED_COST</p> </li> <li> <p>NET_UNBLENDED_COST</p> </li> <li> <p>UNBLENDED_COST</p> </li> </ul>',
      }),
    ]),
    Granularity: Type.Intersect([
      GranularitySchema,
      Type.Any({
        description:
          '<p>How granular you want the forecast to be. You can get 3 months of <code>DAILY</code> forecasts or 12 months of <code>MONTHLY</code> forecasts.</p> <p>The <code>GetCostForecast</code> operation supports only <code>DAILY</code> and <code>MONTHLY</code> granularities.</p>',
      }),
    ]),
    Filter: Type.Optional(
      Type.Intersect([
        ExpressionSchema,
        Type.Any({
          description:
            '<p>The filters that you want to use to filter your forecast. The <code>GetCostForecast</code> API supports filtering by the following dimensions:</p> <ul> <li> <p> <code>AZ</code> </p> </li> <li> <p> <code>INSTANCE_TYPE</code> </p> </li> <li> <p> <code>LINKED_ACCOUNT</code> </p> </li> <li> <p> <code>LINKED_ACCOUNT_NAME</code> </p> </li> <li> <p> <code>OPERATION</code> </p> </li> <li> <p> <code>PURCHASE_TYPE</code> </p> </li> <li> <p> <code>REGION</code> </p> </li> <li> <p> <code>SERVICE</code> </p> </li> <li> <p> <code>USAGE_TYPE</code> </p> </li> <li> <p> <code>USAGE_TYPE_GROUP</code> </p> </li> <li> <p> <code>RECORD_TYPE</code> </p> </li> <li> <p> <code>OPERATING_SYSTEM</code> </p> </li> <li> <p> <code>TENANCY</code> </p> </li> <li> <p> <code>SCOPE</code> </p> </li> <li> <p> <code>PLATFORM</code> </p> </li> <li> <p> <code>SUBSCRIPTION_ID</code> </p> </li> <li> <p> <code>LEGAL_ENTITY_NAME</code> </p> </li> <li> <p> <code>DEPLOYMENT_OPTION</code> </p> </li> <li> <p> <code>DATABASE_ENGINE</code> </p> </li> <li> <p> <code>INSTANCE_TYPE_FAMILY</code> </p> </li> <li> <p> <code>BILLING_ENTITY</code> </p> </li> <li> <p> <code>RESERVATION_ID</code> </p> </li> <li> <p> <code>SAVINGS_PLAN_ARN</code> </p> </li> </ul>',
        }),
      ]),
    ),
    PredictionIntervalLevel: Type.Optional(
      Type.Intersect([
        PredictionIntervalLevelSchema,
        Type.Any({
          description:
            'Cost Explorer always returns the mean forecast as a single point. You can request a prediction interval around the mean by specifying a confidence level. The higher the confidence level, the more confident Cost Explorer is about the actual value falling in the prediction interval. Higher confidence levels result in wider prediction intervals.',
        }),
      ]),
    ),
  },
  { ref: 'GetCostForecastRequest' },
)

export type GetCostForecastRequest = Static<typeof GetCostForecastRequestSchema>

export const GetDimensionValuesResponseSchema = Type.Object(
  {
    DimensionValues: Type.Intersect([
      DimensionValuesWithAttributesListSchema,
      Type.Any({
        description:
          '<p>The filters that you used to filter your request. Some dimensions are available only for a specific context.</p> <p>If you set the context to <code>COST_AND_USAGE</code>, you can use the following dimensions for searching:</p> <ul> <li> <p>AZ - The Availability Zone. An example is <code>us-east-1a</code>.</p> </li> <li> <p>DATABASE_ENGINE - The Amazon Relational Database Service database. Examples are Aurora or MySQL.</p> </li> <li> <p>INSTANCE_TYPE - The type of Amazon EC2 instance. An example is <code>m4.xlarge</code>.</p> </li> <li> <p>LEGAL_ENTITY_NAME - The name of the organization that sells you Amazon Web Services services, such as Amazon Web Services.</p> </li> <li> <p>LINKED_ACCOUNT - The description in the attribute map that includes the full name of the member account. The value field contains the Amazon Web Services ID of the member account.</p> </li> <li> <p>OPERATING_SYSTEM - The operating system. Examples are Windows or Linux.</p> </li> <li> <p>OPERATION - The action performed. Examples include <code>RunInstance</code> and <code>CreateBucket</code>.</p> </li> <li> <p>PLATFORM - The Amazon EC2 operating system. Examples are Windows or Linux.</p> </li> <li> <p>PURCHASE_TYPE - The reservation type of the purchase to which this usage is related. Examples include On-Demand Instances and Standard Reserved Instances.</p> </li> <li> <p>SERVICE - The Amazon Web Services service such as Amazon DynamoDB.</p> </li> <li> <p>USAGE_TYPE - The type of usage. An example is DataTransfer-In-Bytes. The response for the <code>GetDimensionValues</code> operation includes a unit attribute. Examples include GB and Hrs.</p> </li> <li> <p>USAGE_TYPE_GROUP - The grouping of common usage types. An example is Amazon EC2: CloudWatch – Alarms. The response for this operation includes a unit attribute.</p> </li> <li> <p>RECORD_TYPE - The different types of charges such as RI fees, usage costs, tax refunds, and credits.</p> </li> <li> <p>RESOURCE_ID - The unique identifier of the resource. ResourceId is an opt-in feature only available for last 14 days for EC2-Compute Service. You can opt-in by enabling <code>Hourly</code> and <code>Resource Level Data</code> in Cost Management Console preferences.</p> </li> </ul> <p>If you set the context to <code>RESERVATIONS</code>, you can use the following dimensions for searching:</p> <ul> <li> <p>AZ - The Availability Zone. An example is <code>us-east-1a</code>.</p> </li> <li> <p>CACHE_ENGINE - The Amazon ElastiCache operating system. Examples are Windows or Linux.</p> </li> <li> <p>DEPLOYMENT_OPTION - The scope of Amazon Relational Database Service deployments. Valid values are <code>SingleAZ</code> and <code>MultiAZ</code>.</p> </li> <li> <p>INSTANCE_TYPE - The type of Amazon EC2 instance. An example is <code>m4.xlarge</code>.</p> </li> <li> <p>LINKED_ACCOUNT - The description in the attribute map that includes the full name of the member account. The value field contains the Amazon Web Services ID of the member account.</p> </li> <li> <p>PLATFORM - The Amazon EC2 operating system. Examples are Windows or Linux.</p> </li> <li> <p>REGION - The Amazon Web Services Region.</p> </li> <li> <p>SCOPE (Utilization only) - The scope of a Reserved Instance (RI). Values are regional or a single Availability Zone.</p> </li> <li> <p>TAG (Coverage only) - The tags that are associated with a Reserved Instance (RI).</p> </li> <li> <p>TENANCY - The tenancy of a resource. Examples are shared or dedicated.</p> </li> </ul> <p>If you set the context to <code>SAVINGS_PLANS</code>, you can use the following dimensions for searching:</p> <ul> <li> <p>SAVINGS_PLANS_TYPE - Type of Savings Plans (EC2 Instance or Compute)</p> </li> <li> <p>PAYMENT_OPTION - Payment option for the given Savings Plans (for example, All Upfront)</p> </li> <li> <p>REGION - The Amazon Web Services Region.</p> </li> <li> <p>INSTANCE_TYPE_FAMILY - The family of instances (For example, <code>m5</code>)</p> </li> <li> <p>LINKED_ACCOUNT - The description in the attribute map that includes the full name of the member account. The value field contains the Amazon Web Services ID of the member account.</p> </li> <li> <p>SAVINGS_PLAN_ARN - The unique identifier for your Savings Plan</p> </li> </ul>',
      }),
    ]),
    ReturnSize: Type.Intersect([
      PageSizeSchema,
      Type.Any({
        description: 'The number of results that Amazon Web Services returned at one time.',
      }),
    ]),
    TotalSize: Type.Intersect([
      PageSizeSchema,
      Type.Any({ description: 'The total number of search results.' }),
    ]),
    NextPageToken: Type.Optional(
      Type.Intersect([
        NextPageTokenSchema,
        Type.Any({
          description:
            'The token for the next set of retrievable results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size.',
        }),
      ]),
    ),
  },
  { ref: 'GetDimensionValuesResponse' },
)

export type GetDimensionValuesResponse = Static<typeof GetDimensionValuesResponseSchema>

export const ContextSchema = Type.Union(
  [Type.Literal('COST_AND_USAGE'), Type.Literal('RESERVATIONS'), Type.Literal('SAVINGS_PLANS')],
  { ref: 'Context' },
)

export type Context = Static<typeof ContextSchema>

export const GetDimensionValuesRequestSchema = Type.Object(
  {
    SearchString: Type.Optional(
      Type.Intersect([
        SearchStringSchema,
        Type.Any({ description: 'The value that you want to search the filter values for.' }),
      ]),
    ),
    TimePeriod: Type.Intersect([
      DateIntervalSchema,
      Type.Any({
        description:
          'The start date and end date for retrieving the dimension values. The start date is inclusive, but the end date is exclusive. For example, if <code>start</code> is <code>2017-01-01</code> and <code>end</code> is <code>2017-05-01</code>, then the cost and usage data is retrieved from <code>2017-01-01</code> up to and including <code>2017-04-30</code> but not including <code>2017-05-01</code>.',
      }),
    ]),
    Dimension: Type.Intersect([
      DimensionSchema,
      Type.Any({
        description:
          'The name of the dimension. Each <code>Dimension</code> is available for a different <code>Context</code>. For more information, see <code>Context</code>. <code>LINK_ACCOUNT_NAME</code> and <code>SERVICE_CODE</code> can only be used in <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/AAPI_CostCategoryRule.html">CostCategoryRule</a>. ',
      }),
    ]),
    Context: Type.Optional(
      Type.Intersect([
        ContextSchema,
        Type.Any({
          description:
            "<p>The context for the call to <code>GetDimensionValues</code>. This can be <code>RESERVATIONS</code> or <code>COST_AND_USAGE</code>. The default value is <code>COST_AND_USAGE</code>. If the context is set to <code>RESERVATIONS</code>, the resulting dimension values can be used in the <code>GetReservationUtilization</code> operation. If the context is set to <code>COST_AND_USAGE</code>, the resulting dimension values can be used in the <code>GetCostAndUsage</code> operation.</p> <p>If you set the context to <code>COST_AND_USAGE</code>, you can use the following dimensions for searching:</p> <ul> <li> <p>AZ - The Availability Zone. An example is <code>us-east-1a</code>.</p> </li> <li> <p>BILLING_ENTITY - The Amazon Web Services seller that your account is with. Possible values are the following:</p> <p>- Amazon Web Services(Amazon Web Services): The entity that sells Amazon Web Services.</p> <p>- AISPL (Amazon Internet Services Pvt. Ltd.): The local Indian entity that's an acting reseller for Amazon Web Services in India.</p> <p>- Amazon Web Services Marketplace: The entity that supports the sale of solutions that are built on Amazon Web Services by third-party software providers.</p> </li> <li> <p>CACHE_ENGINE - The Amazon ElastiCache operating system. Examples are Windows or Linux.</p> </li> <li> <p>DEPLOYMENT_OPTION - The scope of Amazon Relational Database Service deployments. Valid values are <code>SingleAZ</code> and <code>MultiAZ</code>.</p> </li> <li> <p>DATABASE_ENGINE - The Amazon Relational Database Service database. Examples are Aurora or MySQL.</p> </li> <li> <p>INSTANCE_TYPE - The type of Amazon EC2 instance. An example is <code>m4.xlarge</code>.</p> </li> <li> <p>INSTANCE_TYPE_FAMILY - A family of instance types optimized to fit different use cases. Examples are <code>Compute Optimized</code> (for example, <code>C4</code>, <code>C5</code>, <code>C6g</code>, and <code>C7g</code>), <code>Memory Optimization</code> (for example, <code>R4</code>, <code>R5n</code>, <code>R5b</code>, and <code>R6g</code>).</p> </li> <li> <p>INVOICING_ENTITY - The name of the entity that issues the Amazon Web Services invoice.</p> </li> <li> <p>LEGAL_ENTITY_NAME - The name of the organization that sells you Amazon Web Services services, such as Amazon Web Services.</p> </li> <li> <p>LINKED_ACCOUNT - The description in the attribute map that includes the full name of the member account. The value field contains the Amazon Web Services ID of the member account.</p> </li> <li> <p>OPERATING_SYSTEM - The operating system. Examples are Windows or Linux.</p> </li> <li> <p>OPERATION - The action performed. Examples include <code>RunInstance</code> and <code>CreateBucket</code>.</p> </li> <li> <p>PLATFORM - The Amazon EC2 operating system. Examples are Windows or Linux.</p> </li> <li> <p>PURCHASE_TYPE - The reservation type of the purchase that this usage is related to. Examples include On-Demand Instances and Standard Reserved Instances.</p> </li> <li> <p>RESERVATION_ID - The unique identifier for an Amazon Web Services Reservation Instance.</p> </li> <li> <p>SAVINGS_PLAN_ARN - The unique identifier for your Savings Plans.</p> </li> <li> <p>SAVINGS_PLANS_TYPE - Type of Savings Plans (EC2 Instance or Compute).</p> </li> <li> <p>SERVICE - The Amazon Web Services service such as Amazon DynamoDB.</p> </li> <li> <p>TENANCY - The tenancy of a resource. Examples are shared or dedicated.</p> </li> <li> <p>USAGE_TYPE - The type of usage. An example is DataTransfer-In-Bytes. The response for the <code>GetDimensionValues</code> operation includes a unit attribute. Examples include GB and Hrs.</p> </li> <li> <p>USAGE_TYPE_GROUP - The grouping of common usage types. An example is Amazon EC2: CloudWatch – Alarms. The response for this operation includes a unit attribute.</p> </li> <li> <p>REGION - The Amazon Web Services Region.</p> </li> <li> <p>RECORD_TYPE - The different types of charges such as Reserved Instance (RI) fees, usage costs, tax refunds, and credits.</p> </li> <li> <p>RESOURCE_ID - The unique identifier of the resource. ResourceId is an opt-in feature only available for last 14 days for EC2-Compute Service.</p> </li> </ul> <p>If you set the context to <code>RESERVATIONS</code>, you can use the following dimensions for searching:</p> <ul> <li> <p>AZ - The Availability Zone. An example is <code>us-east-1a</code>.</p> </li> <li> <p>CACHE_ENGINE - The Amazon ElastiCache operating system. Examples are Windows or Linux.</p> </li> <li> <p>DEPLOYMENT_OPTION - The scope of Amazon Relational Database Service deployments. Valid values are <code>SingleAZ</code> and <code>MultiAZ</code>.</p> </li> <li> <p>INSTANCE_TYPE - The type of Amazon EC2 instance. An example is <code>m4.xlarge</code>.</p> </li> <li> <p>LINKED_ACCOUNT - The description in the attribute map that includes the full name of the member account. The value field contains the Amazon Web Services ID of the member account.</p> </li> <li> <p>PLATFORM - The Amazon EC2 operating system. Examples are Windows or Linux.</p> </li> <li> <p>REGION - The Amazon Web Services Region.</p> </li> <li> <p>SCOPE (Utilization only) - The scope of a Reserved Instance (RI). Values are regional or a single Availability Zone.</p> </li> <li> <p>TAG (Coverage only) - The tags that are associated with a Reserved Instance (RI).</p> </li> <li> <p>TENANCY - The tenancy of a resource. Examples are shared or dedicated.</p> </li> </ul> <p>If you set the context to <code>SAVINGS_PLANS</code>, you can use the following dimensions for searching:</p> <ul> <li> <p>SAVINGS_PLANS_TYPE - Type of Savings Plans (EC2 Instance or Compute)</p> </li> <li> <p>PAYMENT_OPTION - The payment option for the given Savings Plans (for example, All Upfront)</p> </li> <li> <p>REGION - The Amazon Web Services Region.</p> </li> <li> <p>INSTANCE_TYPE_FAMILY - The family of instances (For example, <code>m5</code>)</p> </li> <li> <p>LINKED_ACCOUNT - The description in the attribute map that includes the full name of the member account. The value field contains the Amazon Web Services ID of the member account.</p> </li> <li> <p>SAVINGS_PLAN_ARN - The unique identifier for your Savings Plans.</p> </li> </ul>",
        }),
      ]),
    ),
    Filter: Type.Optional(ExpressionSchema),
    SortBy: Type.Optional(
      Type.Intersect([
        SortDefinitionsSchema,
        Type.Any({
          description:
            "<p>The value that you want to sort the data by.</p> <p>The key represents cost and usage metrics. The following values are supported:</p> <ul> <li> <p> <code>BlendedCost</code> </p> </li> <li> <p> <code>UnblendedCost</code> </p> </li> <li> <p> <code>AmortizedCost</code> </p> </li> <li> <p> <code>NetAmortizedCost</code> </p> </li> <li> <p> <code>NetUnblendedCost</code> </p> </li> <li> <p> <code>UsageQuantity</code> </p> </li> <li> <p> <code>NormalizedUsageAmount</code> </p> </li> </ul> <p>The supported values for the <code>SortOrder</code> key are <code>ASCENDING</code> or <code>DESCENDING</code>.</p> <p>When you specify a <code>SortBy</code> paramater, the context must be <code>COST_AND_USAGE</code>. Further, when using <code>SortBy</code>, <code>NextPageToken</code> and <code>SearchString</code> aren't supported.</p>",
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            "<p>This field is only used when SortBy is provided in the request. The maximum number of objects that are returned for this request. If MaxResults isn't specified with SortBy, the request returns 1000 results as the default value for this parameter.</p> <p>For <code>GetDimensionValues</code>, MaxResults has an upper limit of 1000.</p>",
        }),
      ]),
    ),
    NextPageToken: Type.Optional(
      Type.Intersect([
        NextPageTokenSchema,
        Type.Any({
          description:
            'The token to retrieve the next set of results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size.',
        }),
      ]),
    ),
  },
  { ref: 'GetDimensionValuesRequest' },
)

export type GetDimensionValuesRequest = Static<typeof GetDimensionValuesRequestSchema>

export const OnDemandHoursSchema = Type.String({ ref: 'OnDemandHours' })

export type OnDemandHours = Static<typeof OnDemandHoursSchema>

export const ReservedHoursSchema = Type.String({ ref: 'ReservedHours' })

export type ReservedHours = Static<typeof ReservedHoursSchema>

export const TotalRunningHoursSchema = Type.String({ ref: 'TotalRunningHours' })

export type TotalRunningHours = Static<typeof TotalRunningHoursSchema>

export const CoverageHoursPercentageSchema = Type.String({ ref: 'CoverageHoursPercentage' })

export type CoverageHoursPercentage = Static<typeof CoverageHoursPercentageSchema>

export const CoverageHoursSchema = Type.Object(
  {
    OnDemandHours: Type.Optional(
      Type.Intersect([
        OnDemandHoursSchema,
        Type.Any({
          description: 'The number of instance running hours that On-Demand Instances covered.',
        }),
      ]),
    ),
    ReservedHours: Type.Optional(
      Type.Intersect([
        ReservedHoursSchema,
        Type.Any({
          description: 'The number of instance running hours that reservations covered.',
        }),
      ]),
    ),
    TotalRunningHours: Type.Optional(
      Type.Intersect([
        TotalRunningHoursSchema,
        Type.Any({ description: 'The total instance usage, in hours.' }),
      ]),
    ),
    CoverageHoursPercentage: Type.Optional(
      Type.Intersect([
        CoverageHoursPercentageSchema,
        Type.Any({ description: 'The percentage of instance hours that a reservation covered.' }),
      ]),
    ),
  },
  {
    ref: 'CoverageHours',
    description: 'How long a running instance either used a reservation or was On-Demand.',
  },
)

export type CoverageHours = Static<typeof CoverageHoursSchema>

export const OnDemandNormalizedUnitsSchema = Type.String({ ref: 'OnDemandNormalizedUnits' })

export type OnDemandNormalizedUnits = Static<typeof OnDemandNormalizedUnitsSchema>

export const ReservedNormalizedUnitsSchema = Type.String({ ref: 'ReservedNormalizedUnits' })

export type ReservedNormalizedUnits = Static<typeof ReservedNormalizedUnitsSchema>

export const TotalRunningNormalizedUnitsSchema = Type.String({ ref: 'TotalRunningNormalizedUnits' })

export type TotalRunningNormalizedUnits = Static<typeof TotalRunningNormalizedUnitsSchema>

export const CoverageNormalizedUnitsPercentageSchema = Type.String({
  ref: 'CoverageNormalizedUnitsPercentage',
})

export type CoverageNormalizedUnitsPercentage = Static<
  typeof CoverageNormalizedUnitsPercentageSchema
>

export const CoverageNormalizedUnitsSchema = Type.Object(
  {
    OnDemandNormalizedUnits: Type.Optional(
      Type.Intersect([
        OnDemandNormalizedUnitsSchema,
        Type.Any({
          description:
            'The number of normalized units that are covered by On-Demand Instances instead of a reservation.',
        }),
      ]),
    ),
    ReservedNormalizedUnits: Type.Optional(
      Type.Intersect([
        ReservedNormalizedUnitsSchema,
        Type.Any({ description: 'The number of normalized units that a reservation covers.' }),
      ]),
    ),
    TotalRunningNormalizedUnits: Type.Optional(
      Type.Intersect([
        TotalRunningNormalizedUnitsSchema,
        Type.Any({ description: 'The total number of normalized units that you used.' }),
      ]),
    ),
    CoverageNormalizedUnitsPercentage: Type.Optional(
      Type.Intersect([
        CoverageNormalizedUnitsPercentageSchema,
        Type.Any({
          description:
            'The percentage of your used instance normalized units that a reservation covers.',
        }),
      ]),
    ),
  },
  {
    ref: 'CoverageNormalizedUnits',
    description:
      '<p>The amount of instance usage, in normalized units. You can use normalized units to see your EC2 usage for multiple sizes of instances in a uniform way. For example, suppose that you run an xlarge instance and a 2xlarge instance. If you run both instances for the same amount of time, the 2xlarge instance uses twice as much of your reservation as the xlarge instance, even though both instances show only one instance-hour. When you use normalized units instead of instance-hours, the xlarge instance used 8 normalized units, and the 2xlarge instance used 16 normalized units.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ri-modifying.html">Modifying Reserved Instances</a> in the <i>Amazon Elastic Compute Cloud User Guide for Linux Instances</i>.</p>',
  },
)

export type CoverageNormalizedUnits = Static<typeof CoverageNormalizedUnitsSchema>

export const OnDemandCostSchema = Type.String({ ref: 'OnDemandCost' })

export type OnDemandCost = Static<typeof OnDemandCostSchema>

export const CoverageCostSchema = Type.Object(
  {
    OnDemandCost: Type.Optional(
      Type.Intersect([
        OnDemandCostSchema,
        Type.Any({ description: 'How much an On-Demand Instance costs.' }),
      ]),
    ),
  },
  { ref: 'CoverageCost', description: 'How much it costs to run an instance.' },
)

export type CoverageCost = Static<typeof CoverageCostSchema>

export const CoverageSchema = Type.Object(
  {
    CoverageHours: Type.Optional(
      Type.Intersect([
        CoverageHoursSchema,
        Type.Any({
          description: 'The amount of instance usage that the reservation covered, in hours.',
        }),
      ]),
    ),
    CoverageNormalizedUnits: Type.Optional(
      Type.Intersect([
        CoverageNormalizedUnitsSchema,
        Type.Any({
          description:
            'The amount of instance usage that the reservation covered, in normalized units.',
        }),
      ]),
    ),
    CoverageCost: Type.Optional(
      Type.Intersect([
        CoverageCostSchema,
        Type.Any({ description: 'The amount of cost that the reservation covered.' }),
      ]),
    ),
  },
  { ref: 'Coverage', description: 'The amount of instance usage that a reservation covered.' },
)

export type Coverage = Static<typeof CoverageSchema>

export const ReservationCoverageGroupSchema = Type.Object(
  {
    Attributes: Type.Optional(
      Type.Intersect([
        AttributesSchema,
        Type.Any({ description: 'The attributes for this group of reservations.' }),
      ]),
    ),
    Coverage: Type.Optional(
      Type.Intersect([
        CoverageSchema,
        Type.Any({ description: 'How much instance usage this group of reservations covered.' }),
      ]),
    ),
  },
  {
    ref: 'ReservationCoverageGroup',
    description: 'A group of reservations that share a set of attributes.',
  },
)

export type ReservationCoverageGroup = Static<typeof ReservationCoverageGroupSchema>

export const ReservationCoverageGroupsSchema = Type.Array(ReservationCoverageGroupSchema, {
  ref: 'ReservationCoverageGroups',
})

export type ReservationCoverageGroups = Static<typeof ReservationCoverageGroupsSchema>

export const CoverageByTimeSchema = Type.Object(
  {
    TimePeriod: Type.Optional(
      Type.Intersect([
        DateIntervalSchema,
        Type.Any({ description: 'The period that this coverage was used over.' }),
      ]),
    ),
    Groups: Type.Optional(
      Type.Intersect([
        ReservationCoverageGroupsSchema,
        Type.Any({ description: 'The groups of instances that the reservation covered.' }),
      ]),
    ),
    Total: Type.Optional(
      Type.Intersect([
        CoverageSchema,
        Type.Any({ description: 'The total reservation coverage, in hours.' }),
      ]),
    ),
  },
  { ref: 'CoverageByTime', description: 'Reservation coverage for a specified period, in hours.' },
)

export type CoverageByTime = Static<typeof CoverageByTimeSchema>

export const CoveragesByTimeSchema = Type.Array(CoverageByTimeSchema, { ref: 'CoveragesByTime' })

export type CoveragesByTime = Static<typeof CoveragesByTimeSchema>

export const GetReservationCoverageResponseSchema = Type.Object(
  {
    CoveragesByTime: Type.Intersect([
      CoveragesByTimeSchema,
      Type.Any({ description: 'The amount of time that your reservations covered.' }),
    ]),
    Total: Type.Optional(
      Type.Intersect([
        CoverageSchema,
        Type.Any({ description: 'The total amount of instance usage that a reservation covered.' }),
      ]),
    ),
    NextPageToken: Type.Optional(
      Type.Intersect([
        NextPageTokenSchema,
        Type.Any({
          description:
            'The token for the next set of retrievable results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size.',
        }),
      ]),
    ),
  },
  { ref: 'GetReservationCoverageResponse' },
)

export type GetReservationCoverageResponse = Static<typeof GetReservationCoverageResponseSchema>

export const GetReservationCoverageRequestSchema = Type.Object(
  {
    TimePeriod: Type.Intersect([
      DateIntervalSchema,
      Type.Any({
        description:
          'The start and end dates of the period that you want to retrieve data about reservation coverage for. You can retrieve data for a maximum of 13 months: the last 12 months and the current month. The start date is inclusive, but the end date is exclusive. For example, if <code>start</code> is <code>2017-01-01</code> and <code>end</code> is <code>2017-05-01</code>, then the cost and usage data is retrieved from <code>2017-01-01</code> up to and including <code>2017-04-30</code> but not including <code>2017-05-01</code>. ',
      }),
    ]),
    GroupBy: Type.Optional(
      Type.Intersect([
        GroupDefinitionsSchema,
        Type.Any({
          description:
            '<p>You can group the data by the following attributes:</p> <ul> <li> <p>AZ</p> </li> <li> <p>CACHE_ENGINE</p> </li> <li> <p>DATABASE_ENGINE</p> </li> <li> <p>DEPLOYMENT_OPTION</p> </li> <li> <p>INSTANCE_TYPE</p> </li> <li> <p>INVOICING_ENTITY</p> </li> <li> <p>LINKED_ACCOUNT</p> </li> <li> <p>OPERATING_SYSTEM</p> </li> <li> <p>PLATFORM</p> </li> <li> <p>REGION</p> </li> <li> <p>TENANCY</p> </li> </ul>',
        }),
      ]),
    ),
    Granularity: Type.Optional(
      Type.Intersect([
        GranularitySchema,
        Type.Any({
          description:
            "<p>The granularity of the Amazon Web Services cost data for the reservation. Valid values are <code>MONTHLY</code> and <code>DAILY</code>.</p> <p>If <code>GroupBy</code> is set, <code>Granularity</code> can't be set. If <code>Granularity</code> isn't set, the response object doesn't include <code>Granularity</code>, either <code>MONTHLY</code> or <code>DAILY</code>.</p> <p>The <code>GetReservationCoverage</code> operation supports only <code>DAILY</code> and <code>MONTHLY</code> granularities.</p>",
        }),
      ]),
    ),
    Filter: Type.Optional(
      Type.Intersect([
        ExpressionSchema,
        Type.Any({
          description:
            '<p>Filters utilization data by dimensions. You can filter by the following dimensions:</p> <ul> <li> <p>AZ</p> </li> <li> <p>CACHE_ENGINE</p> </li> <li> <p>DATABASE_ENGINE</p> </li> <li> <p>DEPLOYMENT_OPTION</p> </li> <li> <p>INSTANCE_TYPE</p> </li> <li> <p>LINKED_ACCOUNT</p> </li> <li> <p>OPERATING_SYSTEM</p> </li> <li> <p>PLATFORM</p> </li> <li> <p>REGION</p> </li> <li> <p>SERVICE</p> </li> <li> <p>TAG</p> </li> <li> <p>TENANCY</p> </li> </ul> <p> <code>GetReservationCoverage</code> uses the same <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_Expression.html">Expression</a> object as the other operations, but only <code>AND</code> is supported among each dimension. You can nest only one level deep. If there are multiple values for a dimension, they are OR\'d together.</p> <p>If you don\'t provide a <code>SERVICE</code> filter, Cost Explorer defaults to EC2.</p> <p>Cost category is also supported.</p>',
        }),
      ]),
    ),
    Metrics: Type.Optional(
      Type.Intersect([
        MetricNamesSchema,
        Type.Any({
          description:
            '<p>The measurement that you want your reservation coverage reported in.</p> <p>Valid values are <code>Hour</code>, <code>Unit</code>, and <code>Cost</code>. You can use multiple values in a request.</p>',
        }),
      ]),
    ),
    NextPageToken: Type.Optional(
      Type.Intersect([
        NextPageTokenSchema,
        Type.Any({
          description:
            'The token to retrieve the next set of results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size.',
        }),
      ]),
    ),
    SortBy: Type.Optional(
      Type.Intersect([
        SortDefinitionSchema,
        Type.Any({
          description:
            '<p>The value by which you want to sort the data.</p> <p>The following values are supported for <code>Key</code>:</p> <ul> <li> <p> <code>OnDemandCost</code> </p> </li> <li> <p> <code>CoverageHoursPercentage</code> </p> </li> <li> <p> <code>OnDemandHours</code> </p> </li> <li> <p> <code>ReservedHours</code> </p> </li> <li> <p> <code>TotalRunningHours</code> </p> </li> <li> <p> <code>CoverageNormalizedUnitsPercentage</code> </p> </li> <li> <p> <code>OnDemandNormalizedUnits</code> </p> </li> <li> <p> <code>ReservedNormalizedUnits</code> </p> </li> <li> <p> <code>TotalRunningNormalizedUnits</code> </p> </li> <li> <p> <code>Time</code> </p> </li> </ul> <p>Supported values for <code>SortOrder</code> are <code>ASCENDING</code> or <code>DESCENDING</code>.</p>',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of objects that you returned for this request. If more objects are available, in the response, Amazon Web Services provides a NextPageToken value that you can use in a subsequent call to get the next batch of objects.',
        }),
      ]),
    ),
  },
  {
    ref: 'GetReservationCoverageRequest',
    description:
      'You can use the following request parameters to query for how much of your instance usage a reservation covered.',
  },
)

export type GetReservationCoverageRequest = Static<typeof GetReservationCoverageRequestSchema>

export const ReservationPurchaseRecommendationMetadataSchema = Type.Object(
  {
    RecommendationId: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'The ID for this specific recommendation.' }),
      ]),
    ),
    GenerationTimestamp: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description: 'The timestamp for when Amazon Web Services made this recommendation.',
        }),
      ]),
    ),
  },
  {
    ref: 'ReservationPurchaseRecommendationMetadata',
    description:
      'Information about this specific recommendation, such as the timestamp for when Amazon Web Services made a specific recommendation.',
  },
)

export type ReservationPurchaseRecommendationMetadata = Static<
  typeof ReservationPurchaseRecommendationMetadataSchema
>

export const AccountScopeSchema = Type.Union([Type.Literal('PAYER'), Type.Literal('LINKED')], {
  ref: 'AccountScope',
})

export type AccountScope = Static<typeof AccountScopeSchema>

export const LookbackPeriodInDaysSchema = Type.Union(
  [Type.Literal('SEVEN_DAYS'), Type.Literal('THIRTY_DAYS'), Type.Literal('SIXTY_DAYS')],
  { ref: 'LookbackPeriodInDays' },
)

export type LookbackPeriodInDays = Static<typeof LookbackPeriodInDaysSchema>

export const TermInYearsSchema = Type.Union(
  [Type.Literal('ONE_YEAR'), Type.Literal('THREE_YEARS')],
  { ref: 'TermInYears' },
)

export type TermInYears = Static<typeof TermInYearsSchema>

export const PaymentOptionSchema = Type.Union(
  [
    Type.Literal('NO_UPFRONT'),
    Type.Literal('PARTIAL_UPFRONT'),
    Type.Literal('ALL_UPFRONT'),
    Type.Literal('LIGHT_UTILIZATION'),
    Type.Literal('MEDIUM_UTILIZATION'),
    Type.Literal('HEAVY_UTILIZATION'),
  ],
  { ref: 'PaymentOption' },
)

export type PaymentOption = Static<typeof PaymentOptionSchema>

export const OfferingClassSchema = Type.Union(
  [Type.Literal('STANDARD'), Type.Literal('CONVERTIBLE')],
  { ref: 'OfferingClass' },
)

export type OfferingClass = Static<typeof OfferingClassSchema>

export const EC2SpecificationSchema = Type.Object(
  {
    OfferingClass: Type.Optional(
      Type.Intersect([
        OfferingClassSchema,
        Type.Any({
          description:
            'Indicates whether you want a recommendation for standard or convertible reservations.',
        }),
      ]),
    ),
  },
  {
    ref: 'EC2Specification',
    description:
      'The Amazon EC2 hardware specifications that you want Amazon Web Services to provide recommendations for.',
  },
)

export type EC2Specification = Static<typeof EC2SpecificationSchema>

export const ServiceSpecificationSchema = Type.Object(
  {
    EC2Specification: Type.Optional(
      Type.Intersect([
        EC2SpecificationSchema,
        Type.Any({
          description:
            'The Amazon EC2 hardware specifications that you want Amazon Web Services to provide recommendations for.',
        }),
      ]),
    ),
  },
  {
    ref: 'ServiceSpecification',
    description: 'Hardware specifications for the service that you want recommendations for.',
  },
)

export type ServiceSpecification = Static<typeof ServiceSpecificationSchema>

export const GenericBooleanSchema = Type.Boolean({ ref: 'GenericBoolean' })

export type GenericBoolean = Static<typeof GenericBooleanSchema>

export const EC2InstanceDetailsSchema = Type.Object(
  {
    Family: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'The instance family of the recommended reservation.' }),
      ]),
    ),
    InstanceType: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'The type of instance that Amazon Web Services recommends.' }),
      ]),
    ),
    Region: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'The Amazon Web Services Region of the recommended reservation.' }),
      ]),
    ),
    AvailabilityZone: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'The Availability Zone of the recommended reservation.' }),
      ]),
    ),
    Platform: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'The platform of the recommended reservation. The platform is the specific combination of operating system, license model, and software on an instance.',
        }),
      ]),
    ),
    Tenancy: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description: 'Determines whether the recommended reservation is dedicated or shared.',
        }),
      ]),
    ),
    CurrentGeneration: Type.Optional(
      Type.Intersect([
        GenericBooleanSchema,
        Type.Any({
          description:
            'Determines whether the recommendation is for a current-generation instance. ',
        }),
      ]),
    ),
    SizeFlexEligible: Type.Optional(
      Type.Intersect([
        GenericBooleanSchema,
        Type.Any({
          description: 'Determines whether the recommended reservation is size flexible.',
        }),
      ]),
    ),
  },
  {
    ref: 'EC2InstanceDetails',
    description:
      'Details about the Amazon EC2 instances that Amazon Web Services recommends that you purchase.',
  },
)

export type EC2InstanceDetails = Static<typeof EC2InstanceDetailsSchema>

export const RDSInstanceDetailsSchema = Type.Object(
  {
    Family: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'The instance family of the recommended reservation.' }),
      ]),
    ),
    InstanceType: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'The type of instance that Amazon Web Services recommends.' }),
      ]),
    ),
    Region: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'The Amazon Web Services Region of the recommended reservation.' }),
      ]),
    ),
    DatabaseEngine: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'The database engine that the recommended reservation supports.' }),
      ]),
    ),
    DatabaseEdition: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description: 'The database edition that the recommended reservation supports.',
        }),
      ]),
    ),
    DeploymentOption: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'Determines whether the recommendation is for a reservation in a single Availability Zone or a reservation with a backup in a second Availability Zone.',
        }),
      ]),
    ),
    LicenseModel: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'The license model that the recommended reservation supports.' }),
      ]),
    ),
    CurrentGeneration: Type.Optional(
      Type.Intersect([
        GenericBooleanSchema,
        Type.Any({
          description:
            'Determines whether the recommendation is for a current-generation instance. ',
        }),
      ]),
    ),
    SizeFlexEligible: Type.Optional(
      Type.Intersect([
        GenericBooleanSchema,
        Type.Any({
          description: 'Determines whether the recommended reservation is size flexible.',
        }),
      ]),
    ),
  },
  {
    ref: 'RDSInstanceDetails',
    description:
      'Details about the Amazon RDS instances that Amazon Web Services recommends that you purchase.',
  },
)

export type RDSInstanceDetails = Static<typeof RDSInstanceDetailsSchema>

export const RedshiftInstanceDetailsSchema = Type.Object(
  {
    Family: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'The instance family of the recommended reservation.' }),
      ]),
    ),
    NodeType: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'The type of node that Amazon Web Services recommends.' }),
      ]),
    ),
    Region: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'The Amazon Web Services Region of the recommended reservation.' }),
      ]),
    ),
    CurrentGeneration: Type.Optional(
      Type.Intersect([
        GenericBooleanSchema,
        Type.Any({
          description:
            'Determines whether the recommendation is for a current-generation instance.',
        }),
      ]),
    ),
    SizeFlexEligible: Type.Optional(
      Type.Intersect([
        GenericBooleanSchema,
        Type.Any({
          description: 'Determines whether the recommended reservation is size flexible.',
        }),
      ]),
    ),
  },
  {
    ref: 'RedshiftInstanceDetails',
    description:
      'Details about the Amazon Redshift instances that Amazon Web Services recommends that you purchase.',
  },
)

export type RedshiftInstanceDetails = Static<typeof RedshiftInstanceDetailsSchema>

export const ElastiCacheInstanceDetailsSchema = Type.Object(
  {
    Family: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'The instance family of the recommended reservation.' }),
      ]),
    ),
    NodeType: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'The type of node that Amazon Web Services recommends.' }),
      ]),
    ),
    Region: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'The Amazon Web Services Region of the recommended reservation.' }),
      ]),
    ),
    ProductDescription: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'The description of the recommended reservation.' }),
      ]),
    ),
    CurrentGeneration: Type.Optional(
      Type.Intersect([
        GenericBooleanSchema,
        Type.Any({
          description:
            'Determines whether the recommendation is for a current generation instance.',
        }),
      ]),
    ),
    SizeFlexEligible: Type.Optional(
      Type.Intersect([
        GenericBooleanSchema,
        Type.Any({
          description: 'Determines whether the recommended reservation is size flexible.',
        }),
      ]),
    ),
  },
  {
    ref: 'ElastiCacheInstanceDetails',
    description:
      'Details about the Amazon ElastiCache instances that Amazon Web Services recommends that you purchase.',
  },
)

export type ElastiCacheInstanceDetails = Static<typeof ElastiCacheInstanceDetailsSchema>

export const ESInstanceDetailsSchema = Type.Object(
  {
    InstanceClass: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'The class of instance that Amazon Web Services recommends.' }),
      ]),
    ),
    InstanceSize: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'The size of instance that Amazon Web Services recommends.' }),
      ]),
    ),
    Region: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'The Amazon Web Services Region of the recommended reservation.' }),
      ]),
    ),
    CurrentGeneration: Type.Optional(
      Type.Intersect([
        GenericBooleanSchema,
        Type.Any({
          description:
            'Determines whether the recommendation is for a current-generation instance.',
        }),
      ]),
    ),
    SizeFlexEligible: Type.Optional(
      Type.Intersect([
        GenericBooleanSchema,
        Type.Any({
          description: 'Determines whether the recommended reservation is size flexible.',
        }),
      ]),
    ),
  },
  {
    ref: 'ESInstanceDetails',
    description:
      'Details about the Amazon OpenSearch Service instances that Amazon Web Services recommends that you purchase.',
  },
)

export type ESInstanceDetails = Static<typeof ESInstanceDetailsSchema>

export const InstanceDetailsSchema = Type.Object(
  {
    EC2InstanceDetails: Type.Optional(
      Type.Intersect([
        EC2InstanceDetailsSchema,
        Type.Any({
          description:
            'The Amazon EC2 instances that Amazon Web Services recommends that you purchase.',
        }),
      ]),
    ),
    RDSInstanceDetails: Type.Optional(
      Type.Intersect([
        RDSInstanceDetailsSchema,
        Type.Any({
          description:
            'The Amazon RDS instances that Amazon Web Services recommends that you purchase.',
        }),
      ]),
    ),
    RedshiftInstanceDetails: Type.Optional(
      Type.Intersect([
        RedshiftInstanceDetailsSchema,
        Type.Any({
          description:
            'The Amazon Redshift instances that Amazon Web Services recommends that you purchase.',
        }),
      ]),
    ),
    ElastiCacheInstanceDetails: Type.Optional(
      Type.Intersect([
        ElastiCacheInstanceDetailsSchema,
        Type.Any({
          description:
            'The ElastiCache instances that Amazon Web Services recommends that you purchase.',
        }),
      ]),
    ),
    ESInstanceDetails: Type.Optional(
      Type.Intersect([
        ESInstanceDetailsSchema,
        Type.Any({
          description:
            'The Amazon OpenSearch Service instances that Amazon Web Services recommends that you purchase.',
        }),
      ]),
    ),
  },
  {
    ref: 'InstanceDetails',
    description:
      'Details about the instances that Amazon Web Services recommends that you purchase.',
  },
)

export type InstanceDetails = Static<typeof InstanceDetailsSchema>

export const ReservationPurchaseRecommendationDetailSchema = Type.Object(
  {
    AccountId: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description: 'The account that this Reserved Instance (RI) recommendation is for.',
        }),
      ]),
    ),
    InstanceDetails: Type.Optional(
      Type.Intersect([
        InstanceDetailsSchema,
        Type.Any({
          description:
            'Details about the instances that Amazon Web Services recommends that you purchase.',
        }),
      ]),
    ),
    RecommendedNumberOfInstancesToPurchase: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'The number of instances that Amazon Web Services recommends that you purchase.',
        }),
      ]),
    ),
    RecommendedNormalizedUnitsToPurchase: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'The number of normalized units that Amazon Web Services recommends that you purchase.',
        }),
      ]),
    ),
    MinimumNumberOfInstancesUsedPerHour: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'The minimum number of instances that you used in an hour during the historical period. Amazon Web Services uses this to calculate your recommended reservation purchases.',
        }),
      ]),
    ),
    MinimumNormalizedUnitsUsedPerHour: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'The minimum number of normalized units that you used in an hour during the historical period. Amazon Web Services uses this to calculate your recommended reservation purchases.',
        }),
      ]),
    ),
    MaximumNumberOfInstancesUsedPerHour: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'The maximum number of instances that you used in an hour during the historical period. Amazon Web Services uses this to calculate your recommended reservation purchases.',
        }),
      ]),
    ),
    MaximumNormalizedUnitsUsedPerHour: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'The maximum number of normalized units that you used in an hour during the historical period. Amazon Web Services uses this to calculate your recommended reservation purchases.',
        }),
      ]),
    ),
    AverageNumberOfInstancesUsedPerHour: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'The average number of instances that you used in an hour during the historical period. Amazon Web Services uses this to calculate your recommended reservation purchases.',
        }),
      ]),
    ),
    AverageNormalizedUnitsUsedPerHour: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'The average number of normalized units that you used in an hour during the historical period. Amazon Web Services uses this to calculate your recommended reservation purchases.',
        }),
      ]),
    ),
    AverageUtilization: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'The average utilization of your instances. Amazon Web Services uses this to calculate your recommended reservation purchases.',
        }),
      ]),
    ),
    EstimatedBreakEvenInMonths: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'How long Amazon Web Services estimates that it takes for this instance to start saving you money, in months.',
        }),
      ]),
    ),
    CurrencyCode: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'The currency code that Amazon Web Services used to calculate the costs for this instance.',
        }),
      ]),
    ),
    EstimatedMonthlySavingsAmount: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'How much Amazon Web Services estimates that this specific recommendation might save you in a month.',
        }),
      ]),
    ),
    EstimatedMonthlySavingsPercentage: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'How much Amazon Web Services estimates that this specific recommendation might save you in a month, as a percentage of your overall costs.',
        }),
      ]),
    ),
    EstimatedMonthlyOnDemandCost: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'How much Amazon Web Services estimates that you spend on On-Demand Instances in a month.',
        }),
      ]),
    ),
    EstimatedReservationCostForLookbackPeriod: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'How much Amazon Web Services estimates that you might spend for all usage during the specified historical period if you had a reservation.',
        }),
      ]),
    ),
    UpfrontCost: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'How much purchasing this instance costs you upfront.' }),
      ]),
    ),
    RecurringStandardMonthlyCost: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description: 'How much purchasing this instance costs you on a monthly basis.',
        }),
      ]),
    ),
  },
  {
    ref: 'ReservationPurchaseRecommendationDetail',
    description: 'Details about your recommended reservation purchase.',
  },
)

export type ReservationPurchaseRecommendationDetail = Static<
  typeof ReservationPurchaseRecommendationDetailSchema
>

export const ReservationPurchaseRecommendationDetailsSchema = Type.Array(
  ReservationPurchaseRecommendationDetailSchema,
  { ref: 'ReservationPurchaseRecommendationDetails' },
)

export type ReservationPurchaseRecommendationDetails = Static<
  typeof ReservationPurchaseRecommendationDetailsSchema
>

export const ReservationPurchaseRecommendationSummarySchema = Type.Object(
  {
    TotalEstimatedMonthlySavingsAmount: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'The total amount that Amazon Web Services estimates that this recommendation could save you in a month.',
        }),
      ]),
    ),
    TotalEstimatedMonthlySavingsPercentage: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'The total amount that Amazon Web Services estimates that this recommendation could save you in a month, as a percentage of your costs.',
        }),
      ]),
    ),
    CurrencyCode: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'The currency code used for this recommendation.' }),
      ]),
    ),
  },
  {
    ref: 'ReservationPurchaseRecommendationSummary',
    description:
      'A summary about this recommendation, such as the currency code, the amount that Amazon Web Services estimates that you could save, and the total amount of reservation to purchase.',
  },
)

export type ReservationPurchaseRecommendationSummary = Static<
  typeof ReservationPurchaseRecommendationSummarySchema
>

export const ReservationPurchaseRecommendationSchema = Type.Object(
  {
    AccountScope: Type.Optional(
      Type.Intersect([
        AccountScopeSchema,
        Type.Any({
          description:
            'The account scope that Amazon Web Services recommends that you purchase this instance for. For example, you can purchase this reservation for an entire organization in Amazon Web Services Organizations.',
        }),
      ]),
    ),
    LookbackPeriodInDays: Type.Optional(
      Type.Intersect([
        LookbackPeriodInDaysSchema,
        Type.Any({
          description:
            'How many days of previous usage that Amazon Web Services considers when making this recommendation.',
        }),
      ]),
    ),
    TermInYears: Type.Optional(
      Type.Intersect([
        TermInYearsSchema,
        Type.Any({
          description: 'The term of the reservation that you want recommendations for, in years.',
        }),
      ]),
    ),
    PaymentOption: Type.Optional(
      Type.Intersect([
        PaymentOptionSchema,
        Type.Any({
          description:
            'The payment option for the reservation (for example, <code>AllUpfront</code> or <code>NoUpfront</code>).',
        }),
      ]),
    ),
    ServiceSpecification: Type.Optional(
      Type.Intersect([
        ServiceSpecificationSchema,
        Type.Any({
          description: 'Hardware specifications for the service that you want recommendations for.',
        }),
      ]),
    ),
    RecommendationDetails: Type.Optional(
      Type.Intersect([
        ReservationPurchaseRecommendationDetailsSchema,
        Type.Any({ description: 'Details about the recommended purchases.' }),
      ]),
    ),
    RecommendationSummary: Type.Optional(
      Type.Intersect([
        ReservationPurchaseRecommendationSummarySchema,
        Type.Any({ description: 'A summary about the recommended purchase.' }),
      ]),
    ),
  },
  {
    ref: 'ReservationPurchaseRecommendation',
    description: 'A specific reservation that Amazon Web Services recommends for purchase.',
  },
)

export type ReservationPurchaseRecommendation = Static<
  typeof ReservationPurchaseRecommendationSchema
>

export const ReservationPurchaseRecommendationsSchema = Type.Array(
  ReservationPurchaseRecommendationSchema,
  { ref: 'ReservationPurchaseRecommendations' },
)

export type ReservationPurchaseRecommendations = Static<
  typeof ReservationPurchaseRecommendationsSchema
>

export const GetReservationPurchaseRecommendationResponseSchema = Type.Object(
  {
    Metadata: Type.Optional(
      Type.Intersect([
        ReservationPurchaseRecommendationMetadataSchema,
        Type.Any({
          description:
            'Information about this specific recommendation call, such as the time stamp for when Cost Explorer generated this recommendation.',
        }),
      ]),
    ),
    Recommendations: Type.Optional(
      Type.Intersect([
        ReservationPurchaseRecommendationsSchema,
        Type.Any({ description: 'Recommendations for reservations to purchase.' }),
      ]),
    ),
    NextPageToken: Type.Optional(
      Type.Intersect([
        NextPageTokenSchema,
        Type.Any({ description: 'The pagination token for the next set of retrievable results.' }),
      ]),
    ),
  },
  { ref: 'GetReservationPurchaseRecommendationResponse' },
)

export type GetReservationPurchaseRecommendationResponse = Static<
  typeof GetReservationPurchaseRecommendationResponseSchema
>

export const GetReservationPurchaseRecommendationRequestSchema = Type.Object(
  {
    AccountId: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: "The account ID that's associated with the recommendation. " }),
      ]),
    ),
    Service: Type.Intersect([
      GenericStringSchema,
      Type.Any({ description: 'The specific service that you want recommendations for.' }),
    ]),
    Filter: Type.Optional(ExpressionSchema),
    AccountScope: Type.Optional(
      Type.Intersect([
        AccountScopeSchema,
        Type.Any({
          description:
            'The account scope that you want your recommendations for. Amazon Web Services calculates recommendations including the management account and member accounts if the value is set to <code>PAYER</code>. If the value is <code>LINKED</code>, recommendations are calculated for individual member accounts only.',
        }),
      ]),
    ),
    LookbackPeriodInDays: Type.Optional(
      Type.Intersect([
        LookbackPeriodInDaysSchema,
        Type.Any({
          description:
            'The number of previous days that you want Amazon Web Services to consider when it calculates your recommendations.',
        }),
      ]),
    ),
    TermInYears: Type.Optional(
      Type.Intersect([
        TermInYearsSchema,
        Type.Any({ description: 'The reservation term that you want recommendations for.' }),
      ]),
    ),
    PaymentOption: Type.Optional(
      Type.Intersect([
        PaymentOptionSchema,
        Type.Any({
          description: 'The reservation purchase option that you want recommendations for.',
        }),
      ]),
    ),
    ServiceSpecification: Type.Optional(
      Type.Intersect([
        ServiceSpecificationSchema,
        Type.Any({
          description:
            'The hardware specifications for the service instances that you want recommendations for, such as standard or convertible Amazon EC2 instances.',
        }),
      ]),
    ),
    PageSize: Type.Optional(
      Type.Intersect([
        NonNegativeIntegerSchema,
        Type.Any({
          description:
            'The number of recommendations that you want returned in a single response object.',
        }),
      ]),
    ),
    NextPageToken: Type.Optional(
      Type.Intersect([
        NextPageTokenSchema,
        Type.Any({
          description:
            'The pagination token that indicates the next set of results that you want to retrieve.',
        }),
      ]),
    ),
  },
  { ref: 'GetReservationPurchaseRecommendationRequest' },
)

export type GetReservationPurchaseRecommendationRequest = Static<
  typeof GetReservationPurchaseRecommendationRequestSchema
>

export const ReservationGroupKeySchema = Type.String({ ref: 'ReservationGroupKey' })

export type ReservationGroupKey = Static<typeof ReservationGroupKeySchema>

export const ReservationGroupValueSchema = Type.String({ ref: 'ReservationGroupValue' })

export type ReservationGroupValue = Static<typeof ReservationGroupValueSchema>

export const UtilizationPercentageSchema = Type.String({ ref: 'UtilizationPercentage' })

export type UtilizationPercentage = Static<typeof UtilizationPercentageSchema>

export const UtilizationPercentageInUnitsSchema = Type.String({
  ref: 'UtilizationPercentageInUnits',
})

export type UtilizationPercentageInUnits = Static<typeof UtilizationPercentageInUnitsSchema>

export const PurchasedHoursSchema = Type.String({ ref: 'PurchasedHours' })

export type PurchasedHours = Static<typeof PurchasedHoursSchema>

export const PurchasedUnitsSchema = Type.String({ ref: 'PurchasedUnits' })

export type PurchasedUnits = Static<typeof PurchasedUnitsSchema>

export const TotalActualHoursSchema = Type.String({ ref: 'TotalActualHours' })

export type TotalActualHours = Static<typeof TotalActualHoursSchema>

export const TotalActualUnitsSchema = Type.String({ ref: 'TotalActualUnits' })

export type TotalActualUnits = Static<typeof TotalActualUnitsSchema>

export const UnusedHoursSchema = Type.String({ ref: 'UnusedHours' })

export type UnusedHours = Static<typeof UnusedHoursSchema>

export const UnusedUnitsSchema = Type.String({ ref: 'UnusedUnits' })

export type UnusedUnits = Static<typeof UnusedUnitsSchema>

export const OnDemandCostOfRIHoursUsedSchema = Type.String({ ref: 'OnDemandCostOfRIHoursUsed' })

export type OnDemandCostOfRIHoursUsed = Static<typeof OnDemandCostOfRIHoursUsedSchema>

export const NetRISavingsSchema = Type.String({ ref: 'NetRISavings' })

export type NetRISavings = Static<typeof NetRISavingsSchema>

export const TotalPotentialRISavingsSchema = Type.String({ ref: 'TotalPotentialRISavings' })

export type TotalPotentialRISavings = Static<typeof TotalPotentialRISavingsSchema>

export const AmortizedUpfrontFeeSchema = Type.String({ ref: 'AmortizedUpfrontFee' })

export type AmortizedUpfrontFee = Static<typeof AmortizedUpfrontFeeSchema>

export const AmortizedRecurringFeeSchema = Type.String({ ref: 'AmortizedRecurringFee' })

export type AmortizedRecurringFee = Static<typeof AmortizedRecurringFeeSchema>

export const TotalAmortizedFeeSchema = Type.String({ ref: 'TotalAmortizedFee' })

export type TotalAmortizedFee = Static<typeof TotalAmortizedFeeSchema>

export const RICostForUnusedHoursSchema = Type.String({ ref: 'RICostForUnusedHours' })

export type RICostForUnusedHours = Static<typeof RICostForUnusedHoursSchema>

export const RealizedSavingsSchema = Type.String({ ref: 'RealizedSavings' })

export type RealizedSavings = Static<typeof RealizedSavingsSchema>

export const UnrealizedSavingsSchema = Type.String({ ref: 'UnrealizedSavings' })

export type UnrealizedSavings = Static<typeof UnrealizedSavingsSchema>

export const ReservationAggregatesSchema = Type.Object(
  {
    UtilizationPercentage: Type.Optional(
      Type.Intersect([
        UtilizationPercentageSchema,
        Type.Any({ description: 'The percentage of reservation time that you used.' }),
      ]),
    ),
    UtilizationPercentageInUnits: Type.Optional(
      Type.Intersect([
        UtilizationPercentageInUnitsSchema,
        Type.Any({
          description:
            "The percentage of Amazon EC2 reservation time that you used. It's converted to normalized units. Normalized units are available only for Amazon EC2 usage after November 11, 2017.",
        }),
      ]),
    ),
    PurchasedHours: Type.Optional(
      Type.Intersect([
        PurchasedHoursSchema,
        Type.Any({ description: 'How many reservation hours that you purchased.' }),
      ]),
    ),
    PurchasedUnits: Type.Optional(
      Type.Intersect([
        PurchasedUnitsSchema,
        Type.Any({
          description:
            "The number of Amazon EC2 reservation hours that you purchased. It's converted to normalized units. Normalized units are available only for Amazon EC2 usage after November 11, 2017.",
        }),
      ]),
    ),
    TotalActualHours: Type.Optional(
      Type.Intersect([
        TotalActualHoursSchema,
        Type.Any({ description: 'The total number of reservation hours that you used.' }),
      ]),
    ),
    TotalActualUnits: Type.Optional(
      Type.Intersect([
        TotalActualUnitsSchema,
        Type.Any({
          description:
            "The total number of Amazon EC2 reservation hours that you used. It's converted to normalized units. Normalized units are available only for Amazon EC2 usage after November 11, 2017.",
        }),
      ]),
    ),
    UnusedHours: Type.Optional(
      Type.Intersect([
        UnusedHoursSchema,
        Type.Any({ description: "The number of reservation hours that you didn't use." }),
      ]),
    ),
    UnusedUnits: Type.Optional(
      Type.Intersect([
        UnusedUnitsSchema,
        Type.Any({
          description:
            "The number of Amazon EC2 reservation hours that you didn't use. It's converted to normalized units. Normalized units are available only for Amazon EC2 usage after November 11, 2017.",
        }),
      ]),
    ),
    OnDemandCostOfRIHoursUsed: Type.Optional(
      Type.Intersect([
        OnDemandCostOfRIHoursUsedSchema,
        Type.Any({ description: 'How much your reservation costs if charged On-Demand rates.' }),
      ]),
    ),
    NetRISavings: Type.Optional(
      Type.Intersect([
        NetRISavingsSchema,
        Type.Any({
          description:
            'How much you saved due to purchasing and utilizing reservation. Amazon Web Services calculates this by subtracting <code>TotalAmortizedFee</code> from <code>OnDemandCostOfRIHoursUsed</code>.',
        }),
      ]),
    ),
    TotalPotentialRISavings: Type.Optional(
      Type.Intersect([
        TotalPotentialRISavingsSchema,
        Type.Any({ description: 'How much you might save if you use your entire reservation.' }),
      ]),
    ),
    AmortizedUpfrontFee: Type.Optional(
      Type.Intersect([
        AmortizedUpfrontFeeSchema,
        Type.Any({
          description:
            "The upfront cost of your reservation. It's amortized over the reservation period.",
        }),
      ]),
    ),
    AmortizedRecurringFee: Type.Optional(
      Type.Intersect([
        AmortizedRecurringFeeSchema,
        Type.Any({
          description:
            "The monthly cost of your reservation. It's amortized over the reservation period.",
        }),
      ]),
    ),
    TotalAmortizedFee: Type.Optional(
      Type.Intersect([
        TotalAmortizedFeeSchema,
        Type.Any({
          description:
            "The total cost of your reservation. It's amortized over the reservation period.",
        }),
      ]),
    ),
    RICostForUnusedHours: Type.Optional(
      Type.Intersect([
        RICostForUnusedHoursSchema,
        Type.Any({ description: 'The cost of unused hours for your reservation.' }),
      ]),
    ),
    RealizedSavings: Type.Optional(
      Type.Intersect([
        RealizedSavingsSchema,
        Type.Any({
          description: 'The realized savings because of purchasing and using a reservation.',
        }),
      ]),
    ),
    UnrealizedSavings: Type.Optional(
      Type.Intersect([
        UnrealizedSavingsSchema,
        Type.Any({
          description: 'The unrealized savings because of purchasing and using a reservation.',
        }),
      ]),
    ),
  },
  {
    ref: 'ReservationAggregates',
    description: 'The aggregated numbers for your reservation usage.',
  },
)

export type ReservationAggregates = Static<typeof ReservationAggregatesSchema>

export const ReservationUtilizationGroupSchema = Type.Object(
  {
    Key: Type.Optional(
      Type.Intersect([
        ReservationGroupKeySchema,
        Type.Any({ description: 'The key for a specific reservation attribute.' }),
      ]),
    ),
    Value: Type.Optional(
      Type.Intersect([
        ReservationGroupValueSchema,
        Type.Any({ description: 'The value of a specific reservation attribute.' }),
      ]),
    ),
    Attributes: Type.Optional(
      Type.Intersect([
        AttributesSchema,
        Type.Any({ description: 'The attributes for this group of reservations.' }),
      ]),
    ),
    Utilization: Type.Optional(
      Type.Intersect([
        ReservationAggregatesSchema,
        Type.Any({ description: 'How much you used this group of reservations.' }),
      ]),
    ),
  },
  {
    ref: 'ReservationUtilizationGroup',
    description: 'A group of reservations that share a set of attributes.',
  },
)

export type ReservationUtilizationGroup = Static<typeof ReservationUtilizationGroupSchema>

export const ReservationUtilizationGroupsSchema = Type.Array(ReservationUtilizationGroupSchema, {
  ref: 'ReservationUtilizationGroups',
})

export type ReservationUtilizationGroups = Static<typeof ReservationUtilizationGroupsSchema>

export const UtilizationByTimeSchema = Type.Object(
  {
    TimePeriod: Type.Optional(
      Type.Intersect([
        DateIntervalSchema,
        Type.Any({ description: 'The period of time that this utilization was used for.' }),
      ]),
    ),
    Groups: Type.Optional(
      Type.Intersect([
        ReservationUtilizationGroupsSchema,
        Type.Any({ description: 'The groups that this utilization result uses.' }),
      ]),
    ),
    Total: Type.Optional(
      Type.Intersect([
        ReservationAggregatesSchema,
        Type.Any({ description: 'The total number of reservation hours that were used.' }),
      ]),
    ),
  },
  { ref: 'UtilizationByTime', description: 'The amount of utilization, in hours.' },
)

export type UtilizationByTime = Static<typeof UtilizationByTimeSchema>

export const UtilizationsByTimeSchema = Type.Array(UtilizationByTimeSchema, {
  ref: 'UtilizationsByTime',
})

export type UtilizationsByTime = Static<typeof UtilizationsByTimeSchema>

export const GetReservationUtilizationResponseSchema = Type.Object(
  {
    UtilizationsByTime: Type.Intersect([
      UtilizationsByTimeSchema,
      Type.Any({ description: 'The amount of time that you used your Reserved Instances (RIs).' }),
    ]),
    Total: Type.Optional(
      Type.Intersect([
        ReservationAggregatesSchema,
        Type.Any({
          description: 'The total amount of time that you used your Reserved Instances (RIs).',
        }),
      ]),
    ),
    NextPageToken: Type.Optional(
      Type.Intersect([
        NextPageTokenSchema,
        Type.Any({
          description:
            'The token for the next set of retrievable results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size.',
        }),
      ]),
    ),
  },
  { ref: 'GetReservationUtilizationResponse' },
)

export type GetReservationUtilizationResponse = Static<
  typeof GetReservationUtilizationResponseSchema
>

export const GetReservationUtilizationRequestSchema = Type.Object(
  {
    TimePeriod: Type.Intersect([
      DateIntervalSchema,
      Type.Any({
        description:
          'Sets the start and end dates for retrieving Reserved Instance (RI) utilization. The start date is inclusive, but the end date is exclusive. For example, if <code>start</code> is <code>2017-01-01</code> and <code>end</code> is <code>2017-05-01</code>, then the cost and usage data is retrieved from <code>2017-01-01</code> up to and including <code>2017-04-30</code> but not including <code>2017-05-01</code>. ',
      }),
    ]),
    GroupBy: Type.Optional(
      Type.Intersect([
        GroupDefinitionsSchema,
        Type.Any({
          description: 'Groups only by <code>SUBSCRIPTION_ID</code>. Metadata is included.',
        }),
      ]),
    ),
    Granularity: Type.Optional(
      Type.Intersect([
        GranularitySchema,
        Type.Any({
          description:
            "<p>If <code>GroupBy</code> is set, <code>Granularity</code> can't be set. If <code>Granularity</code> isn't set, the response object doesn't include <code>Granularity</code>, either <code>MONTHLY</code> or <code>DAILY</code>. If both <code>GroupBy</code> and <code>Granularity</code> aren't set, <code>GetReservationUtilization</code> defaults to <code>DAILY</code>.</p> <p>The <code>GetReservationUtilization</code> operation supports only <code>DAILY</code> and <code>MONTHLY</code> granularities.</p>",
        }),
      ]),
    ),
    Filter: Type.Optional(
      Type.Intersect([
        ExpressionSchema,
        Type.Any({
          description:
            '<p>Filters utilization data by dimensions. You can filter by the following dimensions:</p> <ul> <li> <p>AZ</p> </li> <li> <p>CACHE_ENGINE</p> </li> <li> <p>DEPLOYMENT_OPTION</p> </li> <li> <p>INSTANCE_TYPE</p> </li> <li> <p>LINKED_ACCOUNT</p> </li> <li> <p>OPERATING_SYSTEM</p> </li> <li> <p>PLATFORM</p> </li> <li> <p>REGION</p> </li> <li> <p>SERVICE</p> </li> <li> <p>SCOPE</p> </li> <li> <p>TENANCY</p> </li> </ul> <p> <code>GetReservationUtilization</code> uses the same <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_Expression.html">Expression</a> object as the other operations, but only <code>AND</code> is supported among each dimension, and nesting is supported up to only one level deep. If there are multiple values for a dimension, they are OR\'d together.</p>',
        }),
      ]),
    ),
    SortBy: Type.Optional(
      Type.Intersect([
        SortDefinitionSchema,
        Type.Any({
          description:
            '<p>The value that you want to sort the data by.</p> <p>The following values are supported for <code>Key</code>:</p> <ul> <li> <p> <code>UtilizationPercentage</code> </p> </li> <li> <p> <code>UtilizationPercentageInUnits</code> </p> </li> <li> <p> <code>PurchasedHours</code> </p> </li> <li> <p> <code>PurchasedUnits</code> </p> </li> <li> <p> <code>TotalActualHours</code> </p> </li> <li> <p> <code>TotalActualUnits</code> </p> </li> <li> <p> <code>UnusedHours</code> </p> </li> <li> <p> <code>UnusedUnits</code> </p> </li> <li> <p> <code>OnDemandCostOfRIHoursUsed</code> </p> </li> <li> <p> <code>NetRISavings</code> </p> </li> <li> <p> <code>TotalPotentialRISavings</code> </p> </li> <li> <p> <code>AmortizedUpfrontFee</code> </p> </li> <li> <p> <code>AmortizedRecurringFee</code> </p> </li> <li> <p> <code>TotalAmortizedFee</code> </p> </li> <li> <p> <code>RICostForUnusedHours</code> </p> </li> <li> <p> <code>RealizedSavings</code> </p> </li> <li> <p> <code>UnrealizedSavings</code> </p> </li> </ul> <p>The supported values for <code>SortOrder</code> are <code>ASCENDING</code> and <code>DESCENDING</code>.</p>',
        }),
      ]),
    ),
    NextPageToken: Type.Optional(
      Type.Intersect([
        NextPageTokenSchema,
        Type.Any({
          description:
            'The token to retrieve the next set of results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of objects that you returned for this request. If more objects are available, in the response, Amazon Web Services provides a NextPageToken value that you can use in a subsequent call to get the next batch of objects.',
        }),
      ]),
    ),
  },
  { ref: 'GetReservationUtilizationRequest' },
)

export type GetReservationUtilizationRequest = Static<typeof GetReservationUtilizationRequestSchema>

export const RightsizingRecommendationMetadataSchema = Type.Object(
  {
    RecommendationId: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'The ID for this specific recommendation.' }),
      ]),
    ),
    GenerationTimestamp: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description: 'The timestamp for when Amazon Web Services made this recommendation.',
        }),
      ]),
    ),
    LookbackPeriodInDays: Type.Optional(
      Type.Intersect([
        LookbackPeriodInDaysSchema,
        Type.Any({
          description:
            'The number of days of previous usage that Amazon Web Services considers when making this recommendation.',
        }),
      ]),
    ),
    AdditionalMetadata: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description: 'Additional metadata that might be applicable to the recommendation.',
        }),
      ]),
    ),
  },
  {
    ref: 'RightsizingRecommendationMetadata',
    description: 'Metadata for this recommendation set.',
  },
)

export type RightsizingRecommendationMetadata = Static<
  typeof RightsizingRecommendationMetadataSchema
>

export const RightsizingRecommendationSummarySchema = Type.Object(
  {
    TotalRecommendationCount: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'The total number of instance recommendations.' }),
      ]),
    ),
    EstimatedTotalMonthlySavingsAmount: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'The estimated total savings resulting from modifications, on a monthly basis.',
        }),
      ]),
    ),
    SavingsCurrencyCode: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description: 'The currency code that Amazon Web Services used to calculate the savings.',
        }),
      ]),
    ),
    SavingsPercentage: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            " The savings percentage based on the recommended modifications. It's relative to the total On-Demand costs that are associated with these instances.",
        }),
      ]),
    ),
  },
  {
    ref: 'RightsizingRecommendationSummary',
    description: 'The summary of rightsizing recommendations ',
  },
)

export type RightsizingRecommendationSummary = Static<typeof RightsizingRecommendationSummarySchema>

export const TagValuesListSchema = Type.Array(TagValuesSchema, { ref: 'TagValuesList' })

export type TagValuesList = Static<typeof TagValuesListSchema>

export const EC2ResourceDetailsSchema = Type.Object(
  {
    HourlyOnDemandRate: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'The hourly public On-Demand rate for the instance type.' }),
      ]),
    ),
    InstanceType: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'The type of Amazon Web Services instance.' }),
      ]),
    ),
    Platform: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'The platform of the Amazon Web Services instance. The platform is the specific combination of operating system, license model, and software on an instance.',
        }),
      ]),
    ),
    Region: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'The Amazon Web Services Region of the instance.' }),
      ]),
    ),
    Sku: Type.Optional(
      Type.Intersect([GenericStringSchema, Type.Any({ description: 'The SKU of the product.' })]),
    ),
    Memory: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'The memory capacity of the Amazon Web Services instance.' }),
      ]),
    ),
    NetworkPerformance: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description: 'The network performance capacity of the Amazon Web Services instance.',
        }),
      ]),
    ),
    Storage: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            "The disk storage of the Amazon Web Services instance. This doesn't include EBS storage.",
        }),
      ]),
    ),
    Vcpu: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description: 'The number of VCPU cores in the Amazon Web Services instance type.',
        }),
      ]),
    ),
  },
  { ref: 'EC2ResourceDetails', description: 'Details on the Amazon EC2 Resource.' },
)

export type EC2ResourceDetails = Static<typeof EC2ResourceDetailsSchema>

export const ResourceDetailsSchema = Type.Object(
  {
    EC2ResourceDetails: Type.Optional(
      Type.Intersect([
        EC2ResourceDetailsSchema,
        Type.Any({ description: 'Details for the Amazon EC2 resource.' }),
      ]),
    ),
  },
  { ref: 'ResourceDetails', description: 'Details for the resource.' },
)

export type ResourceDetails = Static<typeof ResourceDetailsSchema>

export const EBSResourceUtilizationSchema = Type.Object(
  {
    EbsReadOpsPerSecond: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'The maximum number of read operations per second. ' }),
      ]),
    ),
    EbsWriteOpsPerSecond: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'The maximum number of write operations per second. ' }),
      ]),
    ),
    EbsReadBytesPerSecond: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'The maximum size of read operations per second ' }),
      ]),
    ),
    EbsWriteBytesPerSecond: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'The maximum size of write operations per second. ' }),
      ]),
    ),
  },
  {
    ref: 'EBSResourceUtilization',
    description:
      'The EBS field that contains a list of EBS metrics that are associated with the current instance. ',
  },
)

export type EBSResourceUtilization = Static<typeof EBSResourceUtilizationSchema>

export const DiskResourceUtilizationSchema = Type.Object(
  {
    DiskReadOpsPerSecond: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'The maximum number of read operations per second. ' }),
      ]),
    ),
    DiskWriteOpsPerSecond: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'The maximum number of write operations per second. ' }),
      ]),
    ),
    DiskReadBytesPerSecond: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'The maximum read throughput operations per second. ' }),
      ]),
    ),
    DiskWriteBytesPerSecond: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'The maximum write throughput operations per second. ' }),
      ]),
    ),
  },
  {
    ref: 'DiskResourceUtilization',
    description:
      'The field that contains a list of disk (local storage) metrics that are associated with the current instance. ',
  },
)

export type DiskResourceUtilization = Static<typeof DiskResourceUtilizationSchema>

export const NetworkResourceUtilizationSchema = Type.Object(
  {
    NetworkInBytesPerSecond: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'The network inbound throughput utilization measured in Bytes per second (Bps). ',
        }),
      ]),
    ),
    NetworkOutBytesPerSecond: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'The network outbound throughput utilization measured in Bytes per second (Bps). ',
        }),
      ]),
    ),
    NetworkPacketsInPerSecond: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description: 'The network inbound packets that are measured in packets per second. ',
        }),
      ]),
    ),
    NetworkPacketsOutPerSecond: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description: 'The network outbound packets that are measured in packets per second. ',
        }),
      ]),
    ),
  },
  {
    ref: 'NetworkResourceUtilization',
    description:
      'The network field that contains a list of network metrics that are associated with the current instance. ',
  },
)

export type NetworkResourceUtilization = Static<typeof NetworkResourceUtilizationSchema>

export const EC2ResourceUtilizationSchema = Type.Object(
  {
    MaxCpuUtilizationPercentage: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description: 'The maximum observed or expected CPU utilization of the instance.',
        }),
      ]),
    ),
    MaxMemoryUtilizationPercentage: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description: 'The maximum observed or expected memory utilization of the instance.',
        }),
      ]),
    ),
    MaxStorageUtilizationPercentage: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            "The maximum observed or expected storage utilization of the instance. This doesn't include EBS storage.",
        }),
      ]),
    ),
    EBSResourceUtilization: Type.Optional(
      Type.Intersect([
        EBSResourceUtilizationSchema,
        Type.Any({
          description:
            'The EBS field that contains a list of EBS metrics that are associated with the current instance. ',
        }),
      ]),
    ),
    DiskResourceUtilization: Type.Optional(
      Type.Intersect([
        DiskResourceUtilizationSchema,
        Type.Any({
          description:
            'The field that contains a list of disk (local storage) metrics that are associated with the current instance. ',
        }),
      ]),
    ),
    NetworkResourceUtilization: Type.Optional(
      Type.Intersect([
        NetworkResourceUtilizationSchema,
        Type.Any({
          description:
            'The network field that contains a list of network metrics that are associated with the current instance. ',
        }),
      ]),
    ),
  },
  { ref: 'EC2ResourceUtilization', description: 'Utilization metrics for the instance. ' },
)

export type EC2ResourceUtilization = Static<typeof EC2ResourceUtilizationSchema>

export const ResourceUtilizationSchema = Type.Object(
  {
    EC2ResourceUtilization: Type.Optional(
      Type.Intersect([
        EC2ResourceUtilizationSchema,
        Type.Any({ description: 'The utilization of current Amazon EC2 instance. ' }),
      ]),
    ),
  },
  { ref: 'ResourceUtilization', description: 'Resource utilization of current resource. ' },
)

export type ResourceUtilization = Static<typeof ResourceUtilizationSchema>

export const CurrentInstanceSchema = Type.Object(
  {
    ResourceId: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'Resource ID of the current instance.' }),
      ]),
    ),
    InstanceName: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            "The name that you given an instance. This field shows as blank if you haven't given the instance a name.",
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagValuesListSchema,
        Type.Any({
          description: 'Cost allocation resource tags that are applied to the instance.',
        }),
      ]),
    ),
    ResourceDetails: Type.Optional(
      Type.Intersect([
        ResourceDetailsSchema,
        Type.Any({ description: 'Details about the resource and utilization.' }),
      ]),
    ),
    ResourceUtilization: Type.Optional(
      Type.Intersect([
        ResourceUtilizationSchema,
        Type.Any({
          description:
            'Utilization information of the current instance during the lookback period.',
        }),
      ]),
    ),
    ReservationCoveredHoursInLookbackPeriod: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            "The number of hours during the lookback period that's covered by reservations.",
        }),
      ]),
    ),
    SavingsPlansCoveredHoursInLookbackPeriod: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            "The number of hours during the lookback period that's covered by Savings Plans.",
        }),
      ]),
    ),
    OnDemandHoursInLookbackPeriod: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            "The number of hours during the lookback period that's billed at On-Demand rates.",
        }),
      ]),
    ),
    TotalRunningHoursInLookbackPeriod: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'The total number of hours that the instance ran during the lookback period.',
        }),
      ]),
    ),
    MonthlyCost: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description: 'The current On-Demand cost of operating this instance on a monthly basis.',
        }),
      ]),
    ),
    CurrencyCode: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'The currency code that Amazon Web Services used to calculate the costs for this instance.',
        }),
      ]),
    ),
  },
  { ref: 'CurrentInstance', description: 'Context about the current instance.' },
)

export type CurrentInstance = Static<typeof CurrentInstanceSchema>

export const RightsizingTypeSchema = Type.Union(
  [Type.Literal('TERMINATE'), Type.Literal('MODIFY')],
  { ref: 'RightsizingType' },
)

export type RightsizingType = Static<typeof RightsizingTypeSchema>

export const PlatformDifferenceSchema = Type.Union(
  [
    Type.Literal('HYPERVISOR'),
    Type.Literal('NETWORK_INTERFACE'),
    Type.Literal('STORAGE_INTERFACE'),
    Type.Literal('INSTANCE_STORE_AVAILABILITY'),
    Type.Literal('VIRTUALIZATION_TYPE'),
  ],
  { ref: 'PlatformDifference' },
)

export type PlatformDifference = Static<typeof PlatformDifferenceSchema>

export const PlatformDifferencesSchema = Type.Array(PlatformDifferenceSchema, {
  ref: 'PlatformDifferences',
})

export type PlatformDifferences = Static<typeof PlatformDifferencesSchema>

export const TargetInstanceSchema = Type.Object(
  {
    EstimatedMonthlyCost: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description: 'The expected cost to operate this instance type on a monthly basis.',
        }),
      ]),
    ),
    EstimatedMonthlySavings: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description: 'The estimated savings that result from modification, on a monthly basis.',
        }),
      ]),
    ),
    CurrencyCode: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'The currency code that Amazon Web Services used to calculate the costs for this instance.',
        }),
      ]),
    ),
    DefaultTargetInstance: Type.Optional(
      Type.Intersect([
        GenericBooleanSchema,
        Type.Any({
          description:
            'Determines whether this recommendation is the defaulted Amazon Web Services recommendation.',
        }),
      ]),
    ),
    ResourceDetails: Type.Optional(
      Type.Intersect([
        ResourceDetailsSchema,
        Type.Any({ description: 'Details on the target instance type. ' }),
      ]),
    ),
    ExpectedResourceUtilization: Type.Optional(
      Type.Intersect([
        ResourceUtilizationSchema,
        Type.Any({ description: 'The expected utilization metrics for target instance type.' }),
      ]),
    ),
    PlatformDifferences: Type.Optional(
      Type.Intersect([
        PlatformDifferencesSchema,
        Type.Any({
          description:
            'Explains the actions that you might need to take to successfully migrate your workloads from the current instance type to the recommended instance type. ',
        }),
      ]),
    ),
  },
  { ref: 'TargetInstance', description: 'Details on recommended instance.' },
)

export type TargetInstance = Static<typeof TargetInstanceSchema>

export const TargetInstancesListSchema = Type.Array(TargetInstanceSchema, {
  ref: 'TargetInstancesList',
})

export type TargetInstancesList = Static<typeof TargetInstancesListSchema>

export const ModifyRecommendationDetailSchema = Type.Object(
  {
    TargetInstances: Type.Optional(
      Type.Intersect([
        TargetInstancesListSchema,
        Type.Any({
          description:
            'Determines whether this instance type is the Amazon Web Services default recommendation.',
        }),
      ]),
    ),
  },
  {
    ref: 'ModifyRecommendationDetail',
    description: 'Details for the modification recommendation.',
  },
)

export type ModifyRecommendationDetail = Static<typeof ModifyRecommendationDetailSchema>

export const TerminateRecommendationDetailSchema = Type.Object(
  {
    EstimatedMonthlySavings: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description: 'The estimated savings that result from modification, on a monthly basis.',
        }),
      ]),
    ),
    CurrencyCode: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'The currency code that Amazon Web Services used to calculate the costs for this instance.',
        }),
      ]),
    ),
  },
  { ref: 'TerminateRecommendationDetail', description: 'Details on termination recommendation. ' },
)

export type TerminateRecommendationDetail = Static<typeof TerminateRecommendationDetailSchema>

export const FindingReasonCodeSchema = Type.Union(
  [
    Type.Literal('CPU_OVER_PROVISIONED'),
    Type.Literal('CPU_UNDER_PROVISIONED'),
    Type.Literal('MEMORY_OVER_PROVISIONED'),
    Type.Literal('MEMORY_UNDER_PROVISIONED'),
    Type.Literal('EBS_THROUGHPUT_OVER_PROVISIONED'),
    Type.Literal('EBS_THROUGHPUT_UNDER_PROVISIONED'),
    Type.Literal('EBS_IOPS_OVER_PROVISIONED'),
    Type.Literal('EBS_IOPS_UNDER_PROVISIONED'),
    Type.Literal('NETWORK_BANDWIDTH_OVER_PROVISIONED'),
    Type.Literal('NETWORK_BANDWIDTH_UNDER_PROVISIONED'),
    Type.Literal('NETWORK_PPS_OVER_PROVISIONED'),
    Type.Literal('NETWORK_PPS_UNDER_PROVISIONED'),
    Type.Literal('DISK_IOPS_OVER_PROVISIONED'),
    Type.Literal('DISK_IOPS_UNDER_PROVISIONED'),
    Type.Literal('DISK_THROUGHPUT_OVER_PROVISIONED'),
    Type.Literal('DISK_THROUGHPUT_UNDER_PROVISIONED'),
  ],
  { ref: 'FindingReasonCode' },
)

export type FindingReasonCode = Static<typeof FindingReasonCodeSchema>

export const FindingReasonCodesSchema = Type.Array(FindingReasonCodeSchema, {
  ref: 'FindingReasonCodes',
})

export type FindingReasonCodes = Static<typeof FindingReasonCodesSchema>

export const RightsizingRecommendationSchema = Type.Object(
  {
    AccountId: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'The account that this recommendation is for.' }),
      ]),
    ),
    CurrentInstance: Type.Optional(
      Type.Intersect([
        CurrentInstanceSchema,
        Type.Any({ description: 'Context regarding the current instance.' }),
      ]),
    ),
    RightsizingType: Type.Optional(
      Type.Intersect([
        RightsizingTypeSchema,
        Type.Any({ description: 'A recommendation to either terminate or modify the resource.' }),
      ]),
    ),
    ModifyRecommendationDetail: Type.Optional(
      Type.Intersect([
        ModifyRecommendationDetailSchema,
        Type.Any({ description: 'The details for the modification recommendations. ' }),
      ]),
    ),
    TerminateRecommendationDetail: Type.Optional(
      Type.Intersect([
        TerminateRecommendationDetailSchema,
        Type.Any({ description: 'The details for termination recommendations.' }),
      ]),
    ),
    FindingReasonCodes: Type.Optional(
      Type.Intersect([
        FindingReasonCodesSchema,
        Type.Any({
          description:
            'The list of possible reasons why the recommendation is generated, such as under- or over-utilization of specific metrics (for example, CPU, Memory, Network). ',
        }),
      ]),
    ),
  },
  { ref: 'RightsizingRecommendation', description: 'Recommendations to rightsize resources.' },
)

export type RightsizingRecommendation = Static<typeof RightsizingRecommendationSchema>

export const RightsizingRecommendationListSchema = Type.Array(RightsizingRecommendationSchema, {
  ref: 'RightsizingRecommendationList',
})

export type RightsizingRecommendationList = Static<typeof RightsizingRecommendationListSchema>

export const RecommendationTargetSchema = Type.Union(
  [Type.Literal('SAME_INSTANCE_FAMILY'), Type.Literal('CROSS_INSTANCE_FAMILY')],
  { ref: 'RecommendationTarget' },
)

export type RecommendationTarget = Static<typeof RecommendationTargetSchema>

export const RightsizingRecommendationConfigurationSchema = Type.Object(
  {
    RecommendationTarget: Type.Intersect([
      RecommendationTargetSchema,
      Type.Any({
        description:
          'The option to see recommendations within the same instance family or recommendations for instances across other families. The default value is <code>SAME_INSTANCE_FAMILY</code>. ',
      }),
    ]),
    BenefitsConsidered: Type.Intersect([
      GenericBooleanSchema,
      Type.Any({
        description:
          'The option to consider RI or Savings Plans discount benefits in your savings calculation. The default value is <code>TRUE</code>. ',
      }),
    ]),
  },
  {
    ref: 'RightsizingRecommendationConfiguration',
    description:
      'You can use <code>RightsizingRecommendationConfiguration</code> to customize recommendations across two attributes. You can choose to view recommendations for instances within the same instance families or across different instance families. You can also choose to view your estimated savings that are associated with recommendations with consideration of existing Savings Plans or Reserved Instance (RI) benefits, or neither. ',
  },
)

export type RightsizingRecommendationConfiguration = Static<
  typeof RightsizingRecommendationConfigurationSchema
>

export const GetRightsizingRecommendationResponseSchema = Type.Object(
  {
    Metadata: Type.Optional(
      Type.Intersect([
        RightsizingRecommendationMetadataSchema,
        Type.Any({ description: 'Information regarding this specific recommendation set.' }),
      ]),
    ),
    Summary: Type.Optional(
      Type.Intersect([
        RightsizingRecommendationSummarySchema,
        Type.Any({ description: 'Summary of this recommendation set.' }),
      ]),
    ),
    RightsizingRecommendations: Type.Optional(
      Type.Intersect([
        RightsizingRecommendationListSchema,
        Type.Any({ description: 'Recommendations to rightsize resources.' }),
      ]),
    ),
    NextPageToken: Type.Optional(
      Type.Intersect([
        NextPageTokenSchema,
        Type.Any({ description: 'The token to retrieve the next set of results.' }),
      ]),
    ),
    Configuration: Type.Optional(
      Type.Intersect([
        RightsizingRecommendationConfigurationSchema,
        Type.Any({
          description:
            'You can use Configuration to customize recommendations across two attributes. You can choose to view recommendations for instances within the same instance families or across different instance families. You can also choose to view your estimated savings that are associated with recommendations with consideration of existing Savings Plans or RI benefits, or neither. ',
        }),
      ]),
    ),
  },
  { ref: 'GetRightsizingRecommendationResponse' },
)

export type GetRightsizingRecommendationResponse = Static<
  typeof GetRightsizingRecommendationResponseSchema
>

export const GetRightsizingRecommendationRequestSchema = Type.Object(
  {
    Filter: Type.Optional(ExpressionSchema),
    Configuration: Type.Optional(
      Type.Intersect([
        RightsizingRecommendationConfigurationSchema,
        Type.Any({
          description:
            'You can use Configuration to customize recommendations across two attributes. You can choose to view recommendations for instances within the same instance families or across different instance families. You can also choose to view your estimated savings that are associated with recommendations with consideration of existing Savings Plans or RI benefits, or neither. ',
        }),
      ]),
    ),
    Service: Type.Intersect([
      GenericStringSchema,
      Type.Any({
        description:
          'The specific service that you want recommendations for. The only valid value for <code>GetRightsizingRecommendation</code> is "<code>AmazonEC2</code>".',
      }),
    ]),
    PageSize: Type.Optional(
      Type.Intersect([
        NonNegativeIntegerSchema,
        Type.Any({
          description:
            'The number of recommendations that you want returned in a single response object.',
        }),
      ]),
    ),
    NextPageToken: Type.Optional(
      Type.Intersect([
        NextPageTokenSchema,
        Type.Any({
          description:
            'The pagination token that indicates the next set of results that you want to retrieve.',
        }),
      ]),
    ),
  },
  { ref: 'GetRightsizingRecommendationRequest' },
)

export type GetRightsizingRecommendationRequest = Static<
  typeof GetRightsizingRecommendationRequestSchema
>

export const SavingsPlansCoverageDataSchema = Type.Object(
  {
    SpendCoveredBySavingsPlans: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            "The amount of your Amazon Web Services usage that's covered by a Savings Plans.",
        }),
      ]),
    ),
    OnDemandCost: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description: 'The cost of your Amazon Web Services usage at the public On-Demand rate.',
        }),
      ]),
    ),
    TotalCost: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'The total cost of your Amazon Web Services usage, regardless of your purchase option.',
        }),
      ]),
    ),
    CoveragePercentage: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'The percentage of your existing Savings Plans covered usage, divided by all of your eligible Savings Plans usage in an account (or set of accounts).',
        }),
      ]),
    ),
  },
  {
    ref: 'SavingsPlansCoverageData',
    description:
      'Specific coverage percentage, On-Demand costs, and spend covered by Savings Plans, and total Savings Plans costs for an account.',
  },
)

export type SavingsPlansCoverageData = Static<typeof SavingsPlansCoverageDataSchema>

export const SavingsPlansCoverageSchema = Type.Object(
  {
    Attributes: Type.Optional(
      Type.Intersect([
        AttributesSchema,
        Type.Any({
          description: 'The attribute that applies to a specific <code>Dimension</code>.',
        }),
      ]),
    ),
    Coverage: Type.Optional(
      Type.Intersect([
        SavingsPlansCoverageDataSchema,
        Type.Any({
          description: 'The amount of Savings Plans eligible usage that the Savings Plans covered.',
        }),
      ]),
    ),
    TimePeriod: Type.Optional(DateIntervalSchema),
  },
  {
    ref: 'SavingsPlansCoverage',
    description:
      "The amount of Savings Plans eligible usage that's covered by Savings Plans. All calculations consider the On-Demand equivalent of your Savings Plans usage.",
  },
)

export type SavingsPlansCoverage = Static<typeof SavingsPlansCoverageSchema>

export const SavingsPlansCoveragesSchema = Type.Array(SavingsPlansCoverageSchema, {
  ref: 'SavingsPlansCoverages',
})

export type SavingsPlansCoverages = Static<typeof SavingsPlansCoveragesSchema>

export const GetSavingsPlansCoverageResponseSchema = Type.Object(
  {
    SavingsPlansCoverages: Type.Intersect([
      SavingsPlansCoveragesSchema,
      Type.Any({ description: 'The amount of spend that your Savings Plans covered.' }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        NextPageTokenSchema,
        Type.Any({
          description:
            'The token to retrieve the next set of results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size.',
        }),
      ]),
    ),
  },
  { ref: 'GetSavingsPlansCoverageResponse' },
)

export type GetSavingsPlansCoverageResponse = Static<typeof GetSavingsPlansCoverageResponseSchema>

export const GetSavingsPlansCoverageRequestSchema = Type.Object(
  {
    TimePeriod: Type.Intersect([
      DateIntervalSchema,
      Type.Any({
        description:
          "The time period that you want the usage and costs for. The <code>Start</code> date must be within 13 months. The <code>End</code> date must be after the <code>Start</code> date, and before the current date. Future dates can't be used as an <code>End</code> date.",
      }),
    ]),
    GroupBy: Type.Optional(
      Type.Intersect([
        GroupDefinitionsSchema,
        Type.Any({
          description:
            'You can group the data using the attributes <code>INSTANCE_FAMILY</code>, <code>REGION</code>, or <code>SERVICE</code>.',
        }),
      ]),
    ),
    Granularity: Type.Optional(
      Type.Intersect([
        GranularitySchema,
        Type.Any({
          description:
            "<p>The granularity of the Amazon Web Services cost data for your Savings Plans. <code>Granularity</code> can't be set if <code>GroupBy</code> is set.</p> <p>The <code>GetSavingsPlansCoverage</code> operation supports only <code>DAILY</code> and <code>MONTHLY</code> granularities.</p>",
        }),
      ]),
    ),
    Filter: Type.Optional(
      Type.Intersect([
        ExpressionSchema,
        Type.Any({
          description:
            '<p>Filters Savings Plans coverage data by dimensions. You can filter data for Savings Plans usage with the following dimensions:</p> <ul> <li> <p> <code>LINKED_ACCOUNT</code> </p> </li> <li> <p> <code>REGION</code> </p> </li> <li> <p> <code>SERVICE</code> </p> </li> <li> <p> <code>INSTANCE_FAMILY</code> </p> </li> </ul> <p> <code>GetSavingsPlansCoverage</code> uses the same <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_Expression.html">Expression</a> object as the other operations, but only <code>AND</code> is supported among each dimension. If there are multiple values for a dimension, they are OR\'d together.</p> <p>Cost category is also supported.</p>',
        }),
      ]),
    ),
    Metrics: Type.Optional(
      Type.Intersect([
        MetricNamesSchema,
        Type.Any({
          description:
            'The measurement that you want your Savings Plans coverage reported in. The only valid value is <code>SpendCoveredBySavingsPlans</code>.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextPageTokenSchema,
        Type.Any({
          description:
            'The token to retrieve the next set of results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The number of items to be returned in a response. The default is <code>20</code>, with a minimum value of <code>1</code>.',
        }),
      ]),
    ),
    SortBy: Type.Optional(
      Type.Intersect([
        SortDefinitionSchema,
        Type.Any({
          description:
            '<p>The value that you want to sort the data by.</p> <p>The following values are supported for <code>Key</code>:</p> <ul> <li> <p> <code>SpendCoveredBySavingsPlan</code> </p> </li> <li> <p> <code>OnDemandCost</code> </p> </li> <li> <p> <code>CoveragePercentage</code> </p> </li> <li> <p> <code>TotalCost</code> </p> </li> <li> <p> <code>InstanceFamily</code> </p> </li> <li> <p> <code>Region</code> </p> </li> <li> <p> <code>Service</code> </p> </li> </ul> <p>The supported values for <code>SortOrder</code> are <code>ASCENDING</code> and <code>DESCENDING</code>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'GetSavingsPlansCoverageRequest' },
)

export type GetSavingsPlansCoverageRequest = Static<typeof GetSavingsPlansCoverageRequestSchema>

export const SavingsPlansPurchaseRecommendationMetadataSchema = Type.Object(
  {
    RecommendationId: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'The unique identifier for the recommendation set.' }),
      ]),
    ),
    GenerationTimestamp: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description: 'The timestamp that shows when the recommendations were generated.',
        }),
      ]),
    ),
    AdditionalMetadata: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description: 'Additional metadata that might be applicable to the recommendation.',
        }),
      ]),
    ),
  },
  {
    ref: 'SavingsPlansPurchaseRecommendationMetadata',
    description: 'Metadata about your Savings Plans Purchase Recommendations.',
  },
)

export type SavingsPlansPurchaseRecommendationMetadata = Static<
  typeof SavingsPlansPurchaseRecommendationMetadataSchema
>

export const SupportedSavingsPlansTypeSchema = Type.Union(
  [Type.Literal('COMPUTE_SP'), Type.Literal('EC2_INSTANCE_SP'), Type.Literal('SAGEMAKER_SP')],
  { ref: 'SupportedSavingsPlansType' },
)

export type SupportedSavingsPlansType = Static<typeof SupportedSavingsPlansTypeSchema>

export const SavingsPlansDetailsSchema = Type.Object(
  {
    Region: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'A collection of Amazon Web Services resources in a geographic area. Each Amazon Web Services Region is isolated and independent of the other Regions.',
        }),
      ]),
    ),
    InstanceFamily: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'A group of instance types that Savings Plans applies to.' }),
      ]),
    ),
    OfferingId: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description: "The unique ID that's used to distinguish Savings Plans from one another.",
        }),
      ]),
    ),
  },
  { ref: 'SavingsPlansDetails', description: 'The attribute details on a specific Savings Plan.' },
)

export type SavingsPlansDetails = Static<typeof SavingsPlansDetailsSchema>

export const SavingsPlansPurchaseRecommendationDetailSchema = Type.Object(
  {
    SavingsPlansDetails: Type.Optional(
      Type.Intersect([
        SavingsPlansDetailsSchema,
        Type.Any({ description: 'Details for your recommended Savings Plans.' }),
      ]),
    ),
    AccountId: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description: 'The <code>AccountID</code> the recommendation is generated for.',
        }),
      ]),
    ),
    UpfrontCost: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'The upfront cost of the recommended Savings Plans, based on the selected payment option.',
        }),
      ]),
    ),
    EstimatedROI: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            "The estimated return on investment that's based on the recommended Savings Plans that you purchased. This is calculated as <code>estimatedSavingsAmount</code>/ <code>estimatedSPCost</code>*100.",
        }),
      ]),
    ),
    CurrencyCode: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'The currency code that Amazon Web Services used to generate the recommendations and present potential savings.',
        }),
      ]),
    ),
    EstimatedSPCost: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'The cost of the recommended Savings Plans over the length of the lookback period.',
        }),
      ]),
    ),
    EstimatedOnDemandCost: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'The remaining On-Demand cost estimated to not be covered by the recommended Savings Plans, over the length of the lookback period.',
        }),
      ]),
    ),
    EstimatedOnDemandCostWithCurrentCommitment: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            ' The estimated On-Demand costs you expect with no additional commitment, based on your usage of the selected time period and the Savings Plans you own. ',
        }),
      ]),
    ),
    EstimatedSavingsAmount: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            "The estimated savings amount that's based on the recommended Savings Plans over the length of the lookback period.",
        }),
      ]),
    ),
    EstimatedSavingsPercentage: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'The estimated savings percentage relative to the total cost of applicable On-Demand usage over the lookback period.',
        }),
      ]),
    ),
    HourlyCommitmentToPurchase: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            "The recommended hourly commitment level for the Savings Plans type and the configuration that's based on the usage during the lookback period.",
        }),
      ]),
    ),
    EstimatedAverageUtilization: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'The estimated utilization of the recommended Savings Plans.' }),
      ]),
    ),
    EstimatedMonthlySavingsAmount: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'The estimated monthly savings amount based on the recommended Savings Plans.',
        }),
      ]),
    ),
    CurrentMinimumHourlyOnDemandSpend: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'The lowest value of hourly On-Demand spend over the lookback period of the applicable usage type.',
        }),
      ]),
    ),
    CurrentMaximumHourlyOnDemandSpend: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'The highest value of hourly On-Demand spend over the lookback period of the applicable usage type.',
        }),
      ]),
    ),
    CurrentAverageHourlyOnDemandSpend: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'The average value of hourly On-Demand spend over the lookback period of the applicable usage type.',
        }),
      ]),
    ),
  },
  {
    ref: 'SavingsPlansPurchaseRecommendationDetail',
    description: 'Details for your recommended Savings Plans.',
  },
)

export type SavingsPlansPurchaseRecommendationDetail = Static<
  typeof SavingsPlansPurchaseRecommendationDetailSchema
>

export const SavingsPlansPurchaseRecommendationDetailListSchema = Type.Array(
  SavingsPlansPurchaseRecommendationDetailSchema,
  { ref: 'SavingsPlansPurchaseRecommendationDetailList' },
)

export type SavingsPlansPurchaseRecommendationDetailList = Static<
  typeof SavingsPlansPurchaseRecommendationDetailListSchema
>

export const SavingsPlansPurchaseRecommendationSummarySchema = Type.Object(
  {
    EstimatedROI: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            "The estimated return on investment that's based on the recommended Savings Plans and estimated savings.",
        }),
      ]),
    ),
    CurrencyCode: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'The currency code that Amazon Web Services used to generate the recommendations and present potential savings.',
        }),
      ]),
    ),
    EstimatedTotalCost: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'The estimated total cost of the usage after purchasing the recommended Savings Plans. This is a sum of the cost of Savings Plans during this term, and the remaining On-Demand usage.',
        }),
      ]),
    ),
    CurrentOnDemandSpend: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'The current total on demand spend of the applicable usage types over the lookback period.',
        }),
      ]),
    ),
    EstimatedSavingsAmount: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'The estimated total savings over the lookback period, based on the purchase of the recommended Savings Plans.',
        }),
      ]),
    ),
    TotalRecommendationCount: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'The aggregate number of Savings Plans recommendations that exist for your account.',
        }),
      ]),
    ),
    DailyCommitmentToPurchase: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description: 'The recommended Savings Plans cost on a daily (24 hourly) basis.',
        }),
      ]),
    ),
    HourlyCommitmentToPurchase: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            "The recommended hourly commitment that's based on the recommendation parameters.",
        }),
      ]),
    ),
    EstimatedSavingsPercentage: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'The estimated savings relative to the total cost of On-Demand usage, over the lookback period. This is calculated as <code>estimatedSavingsAmount</code>/ <code>CurrentOnDemandSpend</code>*100.',
        }),
      ]),
    ),
    EstimatedMonthlySavingsAmount: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            "The estimated monthly savings amount that's based on the recommended Savings Plans purchase.",
        }),
      ]),
    ),
    EstimatedOnDemandCostWithCurrentCommitment: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            "The estimated On-Demand costs you expect with no additional commitment. It's based on your usage of the selected time period and the Savings Plans you own. ",
        }),
      ]),
    ),
  },
  {
    ref: 'SavingsPlansPurchaseRecommendationSummary',
    description: 'Summary metrics for your Savings Plans Purchase Recommendations.',
  },
)

export type SavingsPlansPurchaseRecommendationSummary = Static<
  typeof SavingsPlansPurchaseRecommendationSummarySchema
>

export const SavingsPlansPurchaseRecommendationSchema = Type.Object(
  {
    AccountScope: Type.Optional(
      Type.Intersect([
        AccountScopeSchema,
        Type.Any({
          description:
            'The account scope that you want your recommendations for. Amazon Web Services calculates recommendations that include the management account and member accounts if the value is set to <code>PAYER</code>. If the value is <code>LINKED</code>, recommendations are calculated for individual member accounts only.',
        }),
      ]),
    ),
    SavingsPlansType: Type.Optional(
      Type.Intersect([
        SupportedSavingsPlansTypeSchema,
        Type.Any({ description: 'The requested Savings Plans recommendation type.' }),
      ]),
    ),
    TermInYears: Type.Optional(
      Type.Intersect([
        TermInYearsSchema,
        Type.Any({
          description:
            "The Savings Plans recommendation term in years. It's used to generate the recommendation.",
        }),
      ]),
    ),
    PaymentOption: Type.Optional(
      Type.Intersect([
        PaymentOptionSchema,
        Type.Any({ description: "The payment option that's used to generate the recommendation." }),
      ]),
    ),
    LookbackPeriodInDays: Type.Optional(
      Type.Intersect([
        LookbackPeriodInDaysSchema,
        Type.Any({
          description: "The lookback period in days that's used to generate the recommendation.",
        }),
      ]),
    ),
    SavingsPlansPurchaseRecommendationDetails: Type.Optional(
      Type.Intersect([
        SavingsPlansPurchaseRecommendationDetailListSchema,
        Type.Any({
          description:
            'Details for the Savings Plans that we recommend that you purchase to cover existing Savings Plans eligible workloads.',
        }),
      ]),
    ),
    SavingsPlansPurchaseRecommendationSummary: Type.Optional(
      Type.Intersect([
        SavingsPlansPurchaseRecommendationSummarySchema,
        Type.Any({ description: 'Summary metrics for your Savings Plans Recommendations. ' }),
      ]),
    ),
  },
  {
    ref: 'SavingsPlansPurchaseRecommendation',
    description:
      'Contains your request parameters, Savings Plan Recommendations Summary, and Details.',
  },
)

export type SavingsPlansPurchaseRecommendation = Static<
  typeof SavingsPlansPurchaseRecommendationSchema
>

export const GetSavingsPlansPurchaseRecommendationResponseSchema = Type.Object(
  {
    Metadata: Type.Optional(
      Type.Intersect([
        SavingsPlansPurchaseRecommendationMetadataSchema,
        Type.Any({ description: 'Information that regards this specific recommendation set.' }),
      ]),
    ),
    SavingsPlansPurchaseRecommendation: Type.Optional(
      Type.Intersect([
        SavingsPlansPurchaseRecommendationSchema,
        Type.Any({
          description:
            'Contains your request parameters, Savings Plan Recommendations Summary, and Details.',
        }),
      ]),
    ),
    NextPageToken: Type.Optional(
      Type.Intersect([
        NextPageTokenSchema,
        Type.Any({
          description:
            'The token for the next set of retrievable results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size.',
        }),
      ]),
    ),
  },
  { ref: 'GetSavingsPlansPurchaseRecommendationResponse' },
)

export type GetSavingsPlansPurchaseRecommendationResponse = Static<
  typeof GetSavingsPlansPurchaseRecommendationResponseSchema
>

export const GetSavingsPlansPurchaseRecommendationRequestSchema = Type.Object(
  {
    SavingsPlansType: Type.Intersect([
      SupportedSavingsPlansTypeSchema,
      Type.Any({ description: "The Savings Plans recommendation type that's requested." }),
    ]),
    TermInYears: Type.Intersect([
      TermInYearsSchema,
      Type.Any({
        description:
          "The savings plan recommendation term that's used to generate these recommendations.",
      }),
    ]),
    PaymentOption: Type.Intersect([
      PaymentOptionSchema,
      Type.Any({
        description: "The payment option that's used to generate these recommendations.",
      }),
    ]),
    AccountScope: Type.Optional(
      Type.Intersect([
        AccountScopeSchema,
        Type.Any({
          description:
            'The account scope that you want your recommendations for. Amazon Web Services calculates recommendations including the management account and member accounts if the value is set to <code>PAYER</code>. If the value is <code>LINKED</code>, recommendations are calculated for individual member accounts only.',
        }),
      ]),
    ),
    NextPageToken: Type.Optional(
      Type.Intersect([
        NextPageTokenSchema,
        Type.Any({
          description:
            'The token to retrieve the next set of results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size.',
        }),
      ]),
    ),
    PageSize: Type.Optional(
      Type.Intersect([
        NonNegativeIntegerSchema,
        Type.Any({
          description:
            'The number of recommendations that you want returned in a single response object.',
        }),
      ]),
    ),
    LookbackPeriodInDays: Type.Intersect([
      LookbackPeriodInDaysSchema,
      Type.Any({ description: "The lookback period that's used to generate the recommendation." }),
    ]),
    Filter: Type.Optional(
      Type.Intersect([
        ExpressionSchema,
        Type.Any({
          description:
            "<p>You can filter your recommendations by Account ID with the <code>LINKED_ACCOUNT</code> dimension. To filter your recommendations by Account ID, specify <code>Key</code> as <code>LINKED_ACCOUNT</code> and <code>Value</code> as the comma-separated Acount ID(s) that you want to see Savings Plans purchase recommendations for.</p> <p>For GetSavingsPlansPurchaseRecommendation, the <code>Filter</code> doesn't include <code>CostCategories</code> or <code>Tags</code>. It only includes <code>Dimensions</code>. With <code>Dimensions</code>, <code>Key</code> must be <code>LINKED_ACCOUNT</code> and <code>Value</code> can be a single Account ID or multiple comma-separated Account IDs that you want to see Savings Plans Purchase Recommendations for. <code>AND</code> and <code>OR</code> operators are not supported.</p>",
        }),
      ]),
    ),
  },
  { ref: 'GetSavingsPlansPurchaseRecommendationRequest' },
)

export type GetSavingsPlansPurchaseRecommendationRequest = Static<
  typeof GetSavingsPlansPurchaseRecommendationRequestSchema
>

export const SavingsPlansUtilizationSchema = Type.Object(
  {
    TotalCommitment: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            "The total amount of Savings Plans commitment that's been purchased in an account (or set of accounts).",
        }),
      ]),
    ),
    UsedCommitment: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'The amount of your Savings Plans commitment that was consumed from Savings Plans eligible usage in a specific period.',
        }),
      ]),
    ),
    UnusedCommitment: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            "The amount of your Savings Plans commitment that wasn't consumed from Savings Plans eligible usage in a specific period.",
        }),
      ]),
    ),
    UtilizationPercentage: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'The amount of <code>UsedCommitment</code> divided by the <code>TotalCommitment</code> for your Savings Plans.',
        }),
      ]),
    ),
  },
  {
    ref: 'SavingsPlansUtilization',
    description: "The measurement of how well you're using your existing Savings Plans.",
  },
)

export type SavingsPlansUtilization = Static<typeof SavingsPlansUtilizationSchema>

export const SavingsPlansSavingsSchema = Type.Object(
  {
    NetSavings: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            "The savings amount that you're accumulating for the usage that's covered by a Savings Plans, when compared to the On-Demand equivalent of the same usage.",
        }),
      ]),
    ),
    OnDemandCostEquivalent: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'How much the amount that the usage would have cost if it was accrued at the On-Demand rate.',
        }),
      ]),
    ),
  },
  {
    ref: 'SavingsPlansSavings',
    description:
      "The amount of savings that you're accumulating, against the public On-Demand rate of the usage accrued in an account.",
  },
)

export type SavingsPlansSavings = Static<typeof SavingsPlansSavingsSchema>

export const SavingsPlansAmortizedCommitmentSchema = Type.Object(
  {
    AmortizedRecurringCommitment: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'The amortized amount of your Savings Plans commitment that was purchased with either a <code>Partial</code> or a <code>NoUpfront</code>.',
        }),
      ]),
    ),
    AmortizedUpfrontCommitment: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'The amortized amount of your Savings Plans commitment that was purchased with an <code>Upfront</code> or <code>PartialUpfront</code> Savings Plans.',
        }),
      ]),
    ),
    TotalAmortizedCommitment: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'The total amortized amount of your Savings Plans commitment, regardless of your Savings Plans purchase method. ',
        }),
      ]),
    ),
  },
  {
    ref: 'SavingsPlansAmortizedCommitment',
    description:
      'The amortized amount of Savings Plans purchased in a specific account during a specific time interval.',
  },
)

export type SavingsPlansAmortizedCommitment = Static<typeof SavingsPlansAmortizedCommitmentSchema>

export const SavingsPlansUtilizationByTimeSchema = Type.Object(
  {
    TimePeriod: DateIntervalSchema,
    Utilization: Type.Intersect([
      SavingsPlansUtilizationSchema,
      Type.Any({
        description:
          'A ratio of your effectiveness of using existing Savings Plans to apply to workloads that are Savings Plans eligible.',
      }),
    ]),
    Savings: Type.Optional(
      Type.Intersect([
        SavingsPlansSavingsSchema,
        Type.Any({
          description:
            "The amount that's saved by using existing Savings Plans. Savings returns both net savings from Savings Plans and also the <code>onDemandCostEquivalent</code> of the Savings Plans when considering the utilization rate.",
        }),
      ]),
    ),
    AmortizedCommitment: Type.Optional(
      Type.Intersect([
        SavingsPlansAmortizedCommitmentSchema,
        Type.Any({
          description:
            'The total amortized commitment for a Savings Plans. This includes the sum of the upfront and recurring Savings Plans fees.',
        }),
      ]),
    ),
  },
  {
    ref: 'SavingsPlansUtilizationByTime',
    description: 'The amount of Savings Plans utilization (in hours).',
  },
)

export type SavingsPlansUtilizationByTime = Static<typeof SavingsPlansUtilizationByTimeSchema>

export const SavingsPlansUtilizationsByTimeSchema = Type.Array(
  SavingsPlansUtilizationByTimeSchema,
  { ref: 'SavingsPlansUtilizationsByTime' },
)

export type SavingsPlansUtilizationsByTime = Static<typeof SavingsPlansUtilizationsByTimeSchema>

export const SavingsPlansUtilizationAggregatesSchema = Type.Object(
  {
    Utilization: Type.Intersect([
      SavingsPlansUtilizationSchema,
      Type.Any({
        description:
          'A ratio of your effectiveness of using existing Savings Plans to apply to workloads that are Savings Plans eligible.',
      }),
    ]),
    Savings: Type.Optional(
      Type.Intersect([
        SavingsPlansSavingsSchema,
        Type.Any({
          description:
            "The amount that's saved by using existing Savings Plans. Savings returns both net savings from Savings Plans and also the <code>onDemandCostEquivalent</code> of the Savings Plans when considering the utilization rate.",
        }),
      ]),
    ),
    AmortizedCommitment: Type.Optional(
      Type.Intersect([
        SavingsPlansAmortizedCommitmentSchema,
        Type.Any({
          description:
            'The total amortized commitment for a Savings Plans. This includes the sum of the upfront and recurring Savings Plans fees.',
        }),
      ]),
    ),
  },
  {
    ref: 'SavingsPlansUtilizationAggregates',
    description: 'The aggregated utilization metrics for your Savings Plans usage.',
  },
)

export type SavingsPlansUtilizationAggregates = Static<
  typeof SavingsPlansUtilizationAggregatesSchema
>

export const GetSavingsPlansUtilizationResponseSchema = Type.Object(
  {
    SavingsPlansUtilizationsByTime: Type.Optional(
      Type.Intersect([
        SavingsPlansUtilizationsByTimeSchema,
        Type.Any({
          description:
            'The amount of cost/commitment that you used your Savings Plans. You can use it to specify date ranges.',
        }),
      ]),
    ),
    Total: Type.Intersect([
      SavingsPlansUtilizationAggregatesSchema,
      Type.Any({
        description:
          'The total amount of cost/commitment that you used your Savings Plans, regardless of date ranges.',
      }),
    ]),
  },
  { ref: 'GetSavingsPlansUtilizationResponse' },
)

export type GetSavingsPlansUtilizationResponse = Static<
  typeof GetSavingsPlansUtilizationResponseSchema
>

export const GetSavingsPlansUtilizationRequestSchema = Type.Object(
  {
    TimePeriod: Type.Intersect([
      DateIntervalSchema,
      Type.Any({
        description:
          "The time period that you want the usage and costs for. The <code>Start</code> date must be within 13 months. The <code>End</code> date must be after the <code>Start</code> date, and before the current date. Future dates can't be used as an <code>End</code> date.",
      }),
    ]),
    Granularity: Type.Optional(
      Type.Intersect([
        GranularitySchema,
        Type.Any({
          description:
            '<p>The granularity of the Amazon Web Services utillization data for your Savings Plans.</p> <p>The <code>GetSavingsPlansUtilization</code> operation supports only <code>DAILY</code> and <code>MONTHLY</code> granularities.</p>',
        }),
      ]),
    ),
    Filter: Type.Optional(
      Type.Intersect([
        ExpressionSchema,
        Type.Any({
          description:
            '<p>Filters Savings Plans utilization coverage data for active Savings Plans dimensions. You can filter data with the following dimensions:</p> <ul> <li> <p> <code>LINKED_ACCOUNT</code> </p> </li> <li> <p> <code>SAVINGS_PLAN_ARN</code> </p> </li> <li> <p> <code>SAVINGS_PLANS_TYPE</code> </p> </li> <li> <p> <code>REGION</code> </p> </li> <li> <p> <code>PAYMENT_OPTION</code> </p> </li> <li> <p> <code>INSTANCE_TYPE_FAMILY</code> </p> </li> </ul> <p> <code>GetSavingsPlansUtilization</code> uses the same <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_Expression.html">Expression</a> object as the other operations, but only <code>AND</code> is supported among each dimension.</p>',
        }),
      ]),
    ),
    SortBy: Type.Optional(
      Type.Intersect([
        SortDefinitionSchema,
        Type.Any({
          description:
            '<p>The value that you want to sort the data by.</p> <p>The following values are supported for <code>Key</code>:</p> <ul> <li> <p> <code>UtilizationPercentage</code> </p> </li> <li> <p> <code>TotalCommitment</code> </p> </li> <li> <p> <code>UsedCommitment</code> </p> </li> <li> <p> <code>UnusedCommitment</code> </p> </li> <li> <p> <code>NetSavings</code> </p> </li> </ul> <p>The supported values for <code>SortOrder</code> are <code>ASCENDING</code> and <code>DESCENDING</code>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'GetSavingsPlansUtilizationRequest' },
)

export type GetSavingsPlansUtilizationRequest = Static<
  typeof GetSavingsPlansUtilizationRequestSchema
>

export const SavingsPlanArnSchema = Type.String({ ref: 'SavingsPlanArn' })

export type SavingsPlanArn = Static<typeof SavingsPlanArnSchema>

export const SavingsPlansUtilizationDetailSchema = Type.Object(
  {
    SavingsPlanArn: Type.Optional(
      Type.Intersect([
        SavingsPlanArnSchema,
        Type.Any({
          description: 'The unique Amazon Resource Name (ARN) for a particular Savings Plan.',
        }),
      ]),
    ),
    Attributes: Type.Optional(
      Type.Intersect([
        AttributesSchema,
        Type.Any({
          description: 'The attribute that applies to a specific <code>Dimension</code>.',
        }),
      ]),
    ),
    Utilization: Type.Optional(
      Type.Intersect([
        SavingsPlansUtilizationSchema,
        Type.Any({
          description:
            'A ratio of your effectiveness of using existing Savings Plans to apply to workloads that are Savings Plans eligible.',
        }),
      ]),
    ),
    Savings: Type.Optional(
      Type.Intersect([
        SavingsPlansSavingsSchema,
        Type.Any({
          description:
            'The amount saved by using existing Savings Plans. Savings returns both net savings from savings plans and also the <code>onDemandCostEquivalent</code> of the Savings Plans when considering the utilization rate.',
        }),
      ]),
    ),
    AmortizedCommitment: Type.Optional(
      Type.Intersect([
        SavingsPlansAmortizedCommitmentSchema,
        Type.Any({
          description:
            'The total amortized commitment for a Savings Plans. Includes the sum of the upfront and recurring Savings Plans fees.',
        }),
      ]),
    ),
  },
  {
    ref: 'SavingsPlansUtilizationDetail',
    description:
      'A single daily or monthly Savings Plans utilization rate and details for your account. A management account in an organization have access to member accounts. You can use <code>GetDimensionValues</code> to determine the possible dimension values. ',
  },
)

export type SavingsPlansUtilizationDetail = Static<typeof SavingsPlansUtilizationDetailSchema>

export const SavingsPlansUtilizationDetailsSchema = Type.Array(
  SavingsPlansUtilizationDetailSchema,
  { ref: 'SavingsPlansUtilizationDetails' },
)

export type SavingsPlansUtilizationDetails = Static<typeof SavingsPlansUtilizationDetailsSchema>

export const GetSavingsPlansUtilizationDetailsResponseSchema = Type.Object(
  {
    SavingsPlansUtilizationDetails: Type.Intersect([
      SavingsPlansUtilizationDetailsSchema,
      Type.Any({
        description:
          'Retrieves a single daily or monthly Savings Plans utilization rate and details for your account.',
      }),
    ]),
    Total: Type.Optional(
      Type.Intersect([
        SavingsPlansUtilizationAggregatesSchema,
        Type.Any({
          description: 'The total Savings Plans utilization, regardless of time period.',
        }),
      ]),
    ),
    TimePeriod: DateIntervalSchema,
    NextToken: Type.Optional(
      Type.Intersect([
        NextPageTokenSchema,
        Type.Any({
          description:
            'The token to retrieve the next set of results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size.',
        }),
      ]),
    ),
  },
  { ref: 'GetSavingsPlansUtilizationDetailsResponse' },
)

export type GetSavingsPlansUtilizationDetailsResponse = Static<
  typeof GetSavingsPlansUtilizationDetailsResponseSchema
>

export const SavingsPlansDataTypeSchema = Type.Union(
  [
    Type.Literal('ATTRIBUTES'),
    Type.Literal('UTILIZATION'),
    Type.Literal('AMORTIZED_COMMITMENT'),
    Type.Literal('SAVINGS'),
  ],
  { ref: 'SavingsPlansDataType' },
)

export type SavingsPlansDataType = Static<typeof SavingsPlansDataTypeSchema>

export const SavingsPlansDataTypesSchema = Type.Array(SavingsPlansDataTypeSchema, {
  ref: 'SavingsPlansDataTypes',
})

export type SavingsPlansDataTypes = Static<typeof SavingsPlansDataTypesSchema>

export const GetSavingsPlansUtilizationDetailsRequestSchema = Type.Object(
  {
    TimePeriod: Type.Intersect([
      DateIntervalSchema,
      Type.Any({
        description:
          "The time period that you want the usage and costs for. The <code>Start</code> date must be within 13 months. The <code>End</code> date must be after the <code>Start</code> date, and before the current date. Future dates can't be used as an <code>End</code> date.",
      }),
    ]),
    Filter: Type.Optional(
      Type.Intersect([
        ExpressionSchema,
        Type.Any({
          description:
            '<p>Filters Savings Plans utilization coverage data for active Savings Plans dimensions. You can filter data with the following dimensions:</p> <ul> <li> <p> <code>LINKED_ACCOUNT</code> </p> </li> <li> <p> <code>SAVINGS_PLAN_ARN</code> </p> </li> <li> <p> <code>REGION</code> </p> </li> <li> <p> <code>PAYMENT_OPTION</code> </p> </li> <li> <p> <code>INSTANCE_TYPE_FAMILY</code> </p> </li> </ul> <p> <code>GetSavingsPlansUtilizationDetails</code> uses the same <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_Expression.html">Expression</a> object as the other operations, but only <code>AND</code> is supported among each dimension.</p>',
        }),
      ]),
    ),
    DataType: Type.Optional(
      Type.Intersect([SavingsPlansDataTypesSchema, Type.Any({ description: 'The data type.' })]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextPageTokenSchema,
        Type.Any({
          description:
            'The token to retrieve the next set of results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The number of items to be returned in a response. The default is <code>20</code>, with a minimum value of <code>1</code>.',
        }),
      ]),
    ),
    SortBy: Type.Optional(
      Type.Intersect([
        SortDefinitionSchema,
        Type.Any({
          description:
            '<p>The value that you want to sort the data by.</p> <p>The following values are supported for <code>Key</code>:</p> <ul> <li> <p> <code>UtilizationPercentage</code> </p> </li> <li> <p> <code>TotalCommitment</code> </p> </li> <li> <p> <code>UsedCommitment</code> </p> </li> <li> <p> <code>UnusedCommitment</code> </p> </li> <li> <p> <code>NetSavings</code> </p> </li> <li> <p> <code>AmortizedRecurringCommitment</code> </p> </li> <li> <p> <code>AmortizedUpfrontCommitment</code> </p> </li> </ul> <p>The supported values for <code>SortOrder</code> are <code>ASCENDING</code> and <code>DESCENDING</code>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'GetSavingsPlansUtilizationDetailsRequest' },
)

export type GetSavingsPlansUtilizationDetailsRequest = Static<
  typeof GetSavingsPlansUtilizationDetailsRequestSchema
>

export const EntitySchema = Type.String({ ref: 'Entity' })

export type Entity = Static<typeof EntitySchema>

export const TagListSchema = Type.Array(EntitySchema, { ref: 'TagList' })

export type TagList = Static<typeof TagListSchema>

export const GetTagsResponseSchema = Type.Object(
  {
    NextPageToken: Type.Optional(
      Type.Intersect([
        NextPageTokenSchema,
        Type.Any({
          description:
            'The token for the next set of retrievable results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size.',
        }),
      ]),
    ),
    Tags: Type.Intersect([
      TagListSchema,
      Type.Any({ description: 'The tags that match your request.' }),
    ]),
    ReturnSize: Type.Intersect([
      PageSizeSchema,
      Type.Any({
        description: 'The number of query results that Amazon Web Services returns at a time.',
      }),
    ]),
    TotalSize: Type.Intersect([
      PageSizeSchema,
      Type.Any({ description: 'The total number of query results.' }),
    ]),
  },
  { ref: 'GetTagsResponse' },
)

export type GetTagsResponse = Static<typeof GetTagsResponseSchema>

export const GetTagsRequestSchema = Type.Object(
  {
    SearchString: Type.Optional(
      Type.Intersect([
        SearchStringSchema,
        Type.Any({ description: 'The value that you want to search for.' }),
      ]),
    ),
    TimePeriod: Type.Intersect([
      DateIntervalSchema,
      Type.Any({
        description:
          'The start and end dates for retrieving the dimension values. The start date is inclusive, but the end date is exclusive. For example, if <code>start</code> is <code>2017-01-01</code> and <code>end</code> is <code>2017-05-01</code>, then the cost and usage data is retrieved from <code>2017-01-01</code> up to and including <code>2017-04-30</code> but not including <code>2017-05-01</code>.',
      }),
    ]),
    TagKey: Type.Optional(
      Type.Intersect([
        TagKeySchema,
        Type.Any({ description: 'The key of the tag that you want to return values for.' }),
      ]),
    ),
    Filter: Type.Optional(ExpressionSchema),
    SortBy: Type.Optional(
      Type.Intersect([
        SortDefinitionsSchema,
        Type.Any({
          description:
            "<p>The value that you want to sort the data by.</p> <p>The key represents cost and usage metrics. The following values are supported:</p> <ul> <li> <p> <code>BlendedCost</code> </p> </li> <li> <p> <code>UnblendedCost</code> </p> </li> <li> <p> <code>AmortizedCost</code> </p> </li> <li> <p> <code>NetAmortizedCost</code> </p> </li> <li> <p> <code>NetUnblendedCost</code> </p> </li> <li> <p> <code>UsageQuantity</code> </p> </li> <li> <p> <code>NormalizedUsageAmount</code> </p> </li> </ul> <p>The supported values for <code>SortOrder</code> are <code>ASCENDING</code> and <code>DESCENDING</code>.</p> <p>When you use <code>SortBy</code>, <code>NextPageToken</code> and <code>SearchString</code> aren't supported.</p>",
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            "<p>This field is only used when SortBy is provided in the request. The maximum number of objects that are returned for this request. If MaxResults isn't specified with SortBy, the request returns 1000 results as the default value for this parameter.</p> <p>For <code>GetTags</code>, MaxResults has an upper quota of 1000.</p>",
        }),
      ]),
    ),
    NextPageToken: Type.Optional(
      Type.Intersect([
        NextPageTokenSchema,
        Type.Any({
          description:
            'The token to retrieve the next set of results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size.',
        }),
      ]),
    ),
  },
  { ref: 'GetTagsRequest' },
)

export type GetTagsRequest = Static<typeof GetTagsRequestSchema>

export const GetUsageForecastResponseSchema = Type.Object(
  {
    Total: Type.Optional(
      Type.Intersect([
        MetricValueSchema,
        Type.Any({ description: "How much you're forecasted to use over the forecast period." }),
      ]),
    ),
    ForecastResultsByTime: Type.Optional(
      Type.Intersect([
        ForecastResultsByTimeSchema,
        Type.Any({
          description:
            'The forecasts for your query, in order. For <code>DAILY</code> forecasts, this is a list of days. For <code>MONTHLY</code> forecasts, this is a list of months.',
        }),
      ]),
    ),
  },
  { ref: 'GetUsageForecastResponse' },
)

export type GetUsageForecastResponse = Static<typeof GetUsageForecastResponseSchema>

export const GetUsageForecastRequestSchema = Type.Object(
  {
    TimePeriod: Type.Intersect([
      DateIntervalSchema,
      Type.Any({
        description:
          "The start and end dates of the period that you want to retrieve usage forecast for. The start date is included in the period, but the end date isn't included in the period. For example, if <code>start</code> is <code>2017-01-01</code> and <code>end</code> is <code>2017-05-01</code>, then the cost and usage data is retrieved from <code>2017-01-01</code> up to and including <code>2017-04-30</code> but not including <code>2017-05-01</code>. The start date must be equal to or later than the current date to avoid a validation error.",
      }),
    ]),
    Metric: Type.Intersect([
      MetricSchema,
      Type.Any({
        description:
          '<p>Which metric Cost Explorer uses to create your forecast.</p> <p>Valid values for a <code>GetUsageForecast</code> call are the following:</p> <ul> <li> <p>USAGE_QUANTITY</p> </li> <li> <p>NORMALIZED_USAGE_AMOUNT</p> </li> </ul>',
      }),
    ]),
    Granularity: Type.Intersect([
      GranularitySchema,
      Type.Any({
        description:
          '<p>How granular you want the forecast to be. You can get 3 months of <code>DAILY</code> forecasts or 12 months of <code>MONTHLY</code> forecasts.</p> <p>The <code>GetUsageForecast</code> operation supports only <code>DAILY</code> and <code>MONTHLY</code> granularities.</p>',
      }),
    ]),
    Filter: Type.Optional(
      Type.Intersect([
        ExpressionSchema,
        Type.Any({
          description:
            '<p>The filters that you want to use to filter your forecast. The <code>GetUsageForecast</code> API supports filtering by the following dimensions:</p> <ul> <li> <p> <code>AZ</code> </p> </li> <li> <p> <code>INSTANCE_TYPE</code> </p> </li> <li> <p> <code>LINKED_ACCOUNT</code> </p> </li> <li> <p> <code>LINKED_ACCOUNT_NAME</code> </p> </li> <li> <p> <code>OPERATION</code> </p> </li> <li> <p> <code>PURCHASE_TYPE</code> </p> </li> <li> <p> <code>REGION</code> </p> </li> <li> <p> <code>SERVICE</code> </p> </li> <li> <p> <code>USAGE_TYPE</code> </p> </li> <li> <p> <code>USAGE_TYPE_GROUP</code> </p> </li> <li> <p> <code>RECORD_TYPE</code> </p> </li> <li> <p> <code>OPERATING_SYSTEM</code> </p> </li> <li> <p> <code>TENANCY</code> </p> </li> <li> <p> <code>SCOPE</code> </p> </li> <li> <p> <code>PLATFORM</code> </p> </li> <li> <p> <code>SUBSCRIPTION_ID</code> </p> </li> <li> <p> <code>LEGAL_ENTITY_NAME</code> </p> </li> <li> <p> <code>DEPLOYMENT_OPTION</code> </p> </li> <li> <p> <code>DATABASE_ENGINE</code> </p> </li> <li> <p> <code>INSTANCE_TYPE_FAMILY</code> </p> </li> <li> <p> <code>BILLING_ENTITY</code> </p> </li> <li> <p> <code>RESERVATION_ID</code> </p> </li> <li> <p> <code>SAVINGS_PLAN_ARN</code> </p> </li> </ul>',
        }),
      ]),
    ),
    PredictionIntervalLevel: Type.Optional(
      Type.Intersect([
        PredictionIntervalLevelSchema,
        Type.Any({
          description:
            'Amazon Web Services Cost Explorer always returns the mean forecast as a single point. You can request a prediction interval around the mean by specifying a confidence level. The higher the confidence level, the more confident Cost Explorer is about the actual value falling in the prediction interval. Higher confidence levels result in wider prediction intervals.',
        }),
      ]),
    ),
  },
  { ref: 'GetUsageForecastRequest' },
)

export type GetUsageForecastRequest = Static<typeof GetUsageForecastRequestSchema>

export const UnresolvableUsageUnitExceptionSchema = Type.Any({
  ref: 'UnresolvableUsageUnitException',
})

export type UnresolvableUsageUnitException = Static<typeof UnresolvableUsageUnitExceptionSchema>

export const CostAllocationTagTypeSchema = Type.Union(
  [Type.Literal('AWSGenerated'), Type.Literal('UserDefined')],
  { ref: 'CostAllocationTagType' },
)

export type CostAllocationTagType = Static<typeof CostAllocationTagTypeSchema>

export const CostAllocationTagStatusSchema = Type.Union(
  [Type.Literal('Active'), Type.Literal('Inactive')],
  { ref: 'CostAllocationTagStatus' },
)

export type CostAllocationTagStatus = Static<typeof CostAllocationTagStatusSchema>

export const CostAllocationTagSchema = Type.Object(
  {
    TagKey: Type.Intersect([
      TagKeySchema,
      Type.Any({ description: 'The key for the cost allocation tag. ' }),
    ]),
    Type: Type.Intersect([
      CostAllocationTagTypeSchema,
      Type.Any({
        description:
          'The type of cost allocation tag. You can use <code>AWSGenerated</code> or <code>UserDefined</code> type tags. <code>AWSGenerated</code> type tags are tags that Amazon Web Services defines and applies to support Amazon Web Services resources for cost allocation purposes. <code>UserDefined</code> type tags are tags that you define, create, and apply to resources. ',
      }),
    ]),
    Status: Type.Intersect([
      CostAllocationTagStatusSchema,
      Type.Any({ description: 'The status of a cost allocation tag. ' }),
    ]),
  },
  {
    ref: 'CostAllocationTag',
    description:
      'The cost allocation tag structure. This includes detailed metadata for the <code>CostAllocationTag</code> object. ',
  },
)

export type CostAllocationTag = Static<typeof CostAllocationTagSchema>

export const CostAllocationTagListSchema = Type.Array(CostAllocationTagSchema, {
  ref: 'CostAllocationTagList',
  minItems: 0,
  maxItems: 100,
})

export type CostAllocationTagList = Static<typeof CostAllocationTagListSchema>

export const ListCostAllocationTagsResponseSchema = Type.Object(
  {
    CostAllocationTags: Type.Optional(
      Type.Intersect([
        CostAllocationTagListSchema,
        Type.Any({
          description:
            'A list of cost allocation tags that includes the detailed metadata for each one. ',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextPageTokenSchema,
        Type.Any({
          description:
            'The token to retrieve the next set of results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size. ',
        }),
      ]),
    ),
  },
  { ref: 'ListCostAllocationTagsResponse' },
)

export type ListCostAllocationTagsResponse = Static<typeof ListCostAllocationTagsResponseSchema>

export const CostAllocationTagKeyListSchema = Type.Array(TagKeySchema, {
  ref: 'CostAllocationTagKeyList',
  minItems: 1,
  maxItems: 100,
})

export type CostAllocationTagKeyList = Static<typeof CostAllocationTagKeyListSchema>

export const CostAllocationTagsMaxResultsSchema = Type.Integer({
  ref: 'CostAllocationTagsMaxResults',
  minimum: 1,
  maximum: 1000,
})

export type CostAllocationTagsMaxResults = Static<typeof CostAllocationTagsMaxResultsSchema>

export const ListCostAllocationTagsRequestSchema = Type.Object(
  {
    Status: Type.Optional(
      Type.Intersect([
        CostAllocationTagStatusSchema,
        Type.Any({
          description:
            'The status of cost allocation tag keys that are returned for this request. ',
        }),
      ]),
    ),
    TagKeys: Type.Optional(
      Type.Intersect([
        CostAllocationTagKeyListSchema,
        Type.Any({
          description: 'The list of cost allocation tag keys that are returned for this request. ',
        }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        CostAllocationTagTypeSchema,
        Type.Any({
          description:
            'The type of <code>CostAllocationTag</code> object that are returned for this request. The <code>AWSGenerated</code> type tags are tags that Amazon Web Services defines and applies to support Amazon Web Services resources for cost allocation purposes. The <code>UserDefined</code> type tags are tags that you define, create, and apply to resources. ',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextPageTokenSchema,
        Type.Any({
          description:
            'The token to retrieve the next set of results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size. ',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        CostAllocationTagsMaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of objects that are returned for this request. By default, the request returns 100 results. ',
        }),
      ]),
    ),
  },
  { ref: 'ListCostAllocationTagsRequest' },
)

export type ListCostAllocationTagsRequest = Static<typeof ListCostAllocationTagsRequestSchema>

export const CostCategoryReferenceSchema = Type.Object(
  {
    CostCategoryArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The unique identifier for your Cost Category. ' }),
      ]),
    ),
    Name: Type.Optional(CostCategoryNameSchema),
    EffectiveStart: Type.Optional(
      Type.Intersect([
        ZonedDateTimeSchema,
        Type.Any({ description: "The Cost Category's effective start date." }),
      ]),
    ),
    EffectiveEnd: Type.Optional(
      Type.Intersect([
        ZonedDateTimeSchema,
        Type.Any({ description: "The Cost Category's effective end date." }),
      ]),
    ),
    NumberOfRules: Type.Optional(
      Type.Intersect([
        NonNegativeIntegerSchema,
        Type.Any({
          description: 'The number of rules that are associated with a specific Cost Category. ',
        }),
      ]),
    ),
    ProcessingStatus: Type.Optional(
      Type.Intersect([
        CostCategoryProcessingStatusListSchema,
        Type.Any({
          description:
            'The list of processing statuses for Cost Management products for a specific cost category. ',
        }),
      ]),
    ),
    Values: Type.Optional(
      Type.Intersect([
        CostCategoryValuesListSchema,
        Type.Any({
          description: 'A list of unique cost category values in a specific cost category. ',
        }),
      ]),
    ),
    DefaultValue: Type.Optional(CostCategoryValueSchema),
  },
  {
    ref: 'CostCategoryReference',
    description:
      '<p>A reference to a Cost Category containing only enough information to identify the Cost Category.</p> <p>You can use this information to retrieve the full Cost Category information using <code>DescribeCostCategory</code>.</p>',
  },
)

export type CostCategoryReference = Static<typeof CostCategoryReferenceSchema>

export const CostCategoryReferencesListSchema = Type.Array(CostCategoryReferenceSchema, {
  ref: 'CostCategoryReferencesList',
})

export type CostCategoryReferencesList = Static<typeof CostCategoryReferencesListSchema>

export const ListCostCategoryDefinitionsResponseSchema = Type.Object(
  {
    CostCategoryReferences: Type.Optional(
      Type.Intersect([
        CostCategoryReferencesListSchema,
        Type.Any({
          description:
            'A reference to a Cost Category that contains enough information to identify the Cost Category. ',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextPageTokenSchema,
        Type.Any({
          description:
            'The token to retrieve the next set of results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size. ',
        }),
      ]),
    ),
  },
  { ref: 'ListCostCategoryDefinitionsResponse' },
)

export type ListCostCategoryDefinitionsResponse = Static<
  typeof ListCostCategoryDefinitionsResponseSchema
>

export const CostCategoryMaxResultsSchema = Type.Integer({
  ref: 'CostCategoryMaxResults',
  minimum: 1,
  maximum: 100,
})

export type CostCategoryMaxResults = Static<typeof CostCategoryMaxResultsSchema>

export const ListCostCategoryDefinitionsRequestSchema = Type.Object(
  {
    EffectiveOn: Type.Optional(
      Type.Intersect([
        ZonedDateTimeSchema,
        Type.Any({ description: 'The date when the Cost Category was effective. ' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextPageTokenSchema,
        Type.Any({
          description:
            'The token to retrieve the next set of results. Amazon Web Services provides the token when the response from a previous call has more results than the maximum page size. ',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        CostCategoryMaxResultsSchema,
        Type.Any({ description: 'The number of entries a paginated response contains. ' }),
      ]),
    ),
  },
  { ref: 'ListCostCategoryDefinitionsRequest' },
)

export type ListCostCategoryDefinitionsRequest = Static<
  typeof ListCostCategoryDefinitionsRequestSchema
>

export const RecommendationIdSchema = Type.String({
  ref: 'RecommendationId',
  pattern: '^[\\S\\s]{8}-[\\S\\s]{4}-[\\S\\s]{4}-[\\S\\s]{4}-[\\S\\s]{12}$',
  minLength: 36,
  maxLength: 36,
})

export type RecommendationId = Static<typeof RecommendationIdSchema>

export const GenerationStatusSchema = Type.Union(
  [Type.Literal('SUCCEEDED'), Type.Literal('PROCESSING'), Type.Literal('FAILED')],
  { ref: 'GenerationStatus' },
)

export type GenerationStatus = Static<typeof GenerationStatusSchema>

export const GenerationSummarySchema = Type.Object(
  {
    RecommendationId: Type.Optional(
      Type.Intersect([
        RecommendationIdSchema,
        Type.Any({ description: 'Indicates the ID for this specific recommendation.' }),
      ]),
    ),
    GenerationStatus: Type.Optional(
      Type.Intersect([
        GenerationStatusSchema,
        Type.Any({
          description:
            'Indicates whether the recommendation generation succeeded, is processing, or failed.',
        }),
      ]),
    ),
    GenerationStartedTime: Type.Optional(
      Type.Intersect([
        ZonedDateTimeSchema,
        Type.Any({ description: 'Indicates the start time of the recommendation generation.' }),
      ]),
    ),
    GenerationCompletionTime: Type.Optional(
      Type.Intersect([
        ZonedDateTimeSchema,
        Type.Any({
          description: 'Indicates the completion time of the recommendation generation.',
        }),
      ]),
    ),
    EstimatedCompletionTime: Type.Optional(
      Type.Intersect([
        ZonedDateTimeSchema,
        Type.Any({
          description:
            'Indicates the estimated time for when the recommendation generation will complete.',
        }),
      ]),
    ),
  },
  {
    ref: 'GenerationSummary',
    description: 'The summary of the Savings Plans recommendation generation.',
  },
)

export type GenerationSummary = Static<typeof GenerationSummarySchema>

export const GenerationSummaryListSchema = Type.Array(GenerationSummarySchema, {
  ref: 'GenerationSummaryList',
})

export type GenerationSummaryList = Static<typeof GenerationSummaryListSchema>

export const ListSavingsPlansPurchaseRecommendationGenerationResponseSchema = Type.Object(
  {
    GenerationSummaryList: Type.Optional(
      Type.Intersect([
        GenerationSummaryListSchema,
        Type.Any({ description: 'The list of historical recommendation generations.' }),
      ]),
    ),
    NextPageToken: Type.Optional(
      Type.Intersect([
        NextPageTokenSchema,
        Type.Any({ description: 'The token to retrieve the next set of results.' }),
      ]),
    ),
  },
  { ref: 'ListSavingsPlansPurchaseRecommendationGenerationResponse' },
)

export type ListSavingsPlansPurchaseRecommendationGenerationResponse = Static<
  typeof ListSavingsPlansPurchaseRecommendationGenerationResponseSchema
>

export const RecommendationIdListSchema = Type.Array(RecommendationIdSchema, {
  ref: 'RecommendationIdList',
})

export type RecommendationIdList = Static<typeof RecommendationIdListSchema>

export const ListSavingsPlansPurchaseRecommendationGenerationRequestSchema = Type.Object(
  {
    GenerationStatus: Type.Optional(
      Type.Intersect([
        GenerationStatusSchema,
        Type.Any({ description: 'The status of the recommendation generation.' }),
      ]),
    ),
    RecommendationIds: Type.Optional(
      Type.Intersect([
        RecommendationIdListSchema,
        Type.Any({ description: 'The IDs for each specific recommendation.' }),
      ]),
    ),
    PageSize: Type.Optional(
      Type.Intersect([
        NonNegativeIntegerSchema,
        Type.Any({
          description:
            'The number of recommendations that you want returned in a single response object.',
        }),
      ]),
    ),
    NextPageToken: Type.Optional(
      Type.Intersect([
        NextPageTokenSchema,
        Type.Any({ description: 'The token to retrieve the next set of results.' }),
      ]),
    ),
  },
  { ref: 'ListSavingsPlansPurchaseRecommendationGenerationRequest' },
)

export type ListSavingsPlansPurchaseRecommendationGenerationRequest = Static<
  typeof ListSavingsPlansPurchaseRecommendationGenerationRequestSchema
>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    ResourceTags: Type.Optional(
      Type.Intersect([
        ResourceTagListSchema,
        Type.Any({
          description: 'A list of tag key value pairs that are associated with the resource. ',
        }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceResponse' },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the resource. For a list of supported resources, see <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_ResourceTag.html">ResourceTag</a>.',
      }),
    ]),
  },
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const ProvideAnomalyFeedbackResponseSchema = Type.Object(
  {
    AnomalyId: Type.Intersect([
      GenericStringSchema,
      Type.Any({ description: 'The ID of the modified cost anomaly. ' }),
    ]),
  },
  { ref: 'ProvideAnomalyFeedbackResponse' },
)

export type ProvideAnomalyFeedbackResponse = Static<typeof ProvideAnomalyFeedbackResponseSchema>

export const ProvideAnomalyFeedbackRequestSchema = Type.Object(
  {
    AnomalyId: Type.Intersect([
      GenericStringSchema,
      Type.Any({ description: 'A cost anomaly ID. ' }),
    ]),
    Feedback: Type.Intersect([
      AnomalyFeedbackTypeSchema,
      Type.Any({
        description:
          'Describes whether the cost anomaly was a planned activity or you considered it an anomaly. ',
      }),
    ]),
  },
  { ref: 'ProvideAnomalyFeedbackRequest' },
)

export type ProvideAnomalyFeedbackRequest = Static<typeof ProvideAnomalyFeedbackRequestSchema>

export const StartSavingsPlansPurchaseRecommendationGenerationResponseSchema = Type.Object(
  {
    RecommendationId: Type.Optional(
      Type.Intersect([
        RecommendationIdSchema,
        Type.Any({ description: 'The ID for this specific recommendation.' }),
      ]),
    ),
    GenerationStartedTime: Type.Optional(
      Type.Intersect([
        ZonedDateTimeSchema,
        Type.Any({ description: 'The start time of the recommendation generation.' }),
      ]),
    ),
    EstimatedCompletionTime: Type.Optional(
      Type.Intersect([
        ZonedDateTimeSchema,
        Type.Any({
          description: 'The estimated time for when the recommendation generation will complete.',
        }),
      ]),
    ),
  },
  { ref: 'StartSavingsPlansPurchaseRecommendationGenerationResponse' },
)

export type StartSavingsPlansPurchaseRecommendationGenerationResponse = Static<
  typeof StartSavingsPlansPurchaseRecommendationGenerationResponseSchema
>

export const StartSavingsPlansPurchaseRecommendationGenerationRequestSchema = Type.Object(
  {},
  { ref: 'StartSavingsPlansPurchaseRecommendationGenerationRequest' },
)

export type StartSavingsPlansPurchaseRecommendationGenerationRequest = Static<
  typeof StartSavingsPlansPurchaseRecommendationGenerationRequestSchema
>

export const GenerationExistsExceptionSchema = Type.Any({ ref: 'GenerationExistsException' })

export type GenerationExistsException = Static<typeof GenerationExistsExceptionSchema>

export const TagResourceResponseSchema = Type.Object({}, { ref: 'TagResourceResponse' })

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the resource. For a list of supported resources, see <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_ResourceTag.html">ResourceTag</a>. ',
      }),
    ]),
    ResourceTags: Type.Intersect([
      ResourceTagListSchema,
      Type.Any({
        description:
          '<p> A list of tag key-value pairs to be added to the resource.</p> <p>Each tag consists of a key and a value, and each key must be unique for the resource. The following restrictions apply to resource tags:</p> <ul> <li> <p>Although the maximum number of array members is 200, you can assign a maximum of 50 user-tags to one resource. The remaining are reserved for Amazon Web Services use</p> </li> <li> <p>The maximum length of a key is 128 characters</p> </li> <li> <p>The maximum length of a value is 256 characters</p> </li> <li> <p>Keys and values can only contain alphanumeric characters, spaces, and any of the following: <code>_.:/=+@-</code> </p> </li> <li> <p>Keys and values are case sensitive</p> </li> <li> <p>Keys and values are trimmed for any leading or trailing whitespaces</p> </li> <li> <p>Don’t use <code>aws:</code> as a prefix for your keys. This prefix is reserved for Amazon Web Services use</p> </li> </ul>',
      }),
    ]),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const TooManyTagsExceptionSchema = Type.Any({ ref: 'TooManyTagsException' })

export type TooManyTagsException = Static<typeof TooManyTagsExceptionSchema>

export const UntagResourceResponseSchema = Type.Object({}, { ref: 'UntagResourceResponse' })

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const ResourceTagKeyListSchema = Type.Array(ResourceTagKeySchema, {
  ref: 'ResourceTagKeyList',
  minItems: 0,
  maxItems: 200,
})

export type ResourceTagKeyList = Static<typeof ResourceTagKeyListSchema>

export const UntagResourceRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the resource. For a list of supported resources, see <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_ResourceTag.html">ResourceTag</a>. ',
      }),
    ]),
    ResourceTagKeys: Type.Intersect([
      ResourceTagKeyListSchema,
      Type.Any({
        description:
          "A list of tag keys associated with tags that need to be removed from the resource. If you specify a tag key that doesn't exist, it's ignored. Although the maximum number of array members is 200, user-tag maximum is 50. The remaining are reserved for Amazon Web Services use. ",
      }),
    ]),
  },
  { ref: 'UntagResourceRequest' },
)

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateAnomalyMonitorResponseSchema = Type.Object(
  {
    MonitorArn: Type.Intersect([
      GenericStringSchema,
      Type.Any({ description: 'A cost anomaly monitor ARN. ' }),
    ]),
  },
  { ref: 'UpdateAnomalyMonitorResponse' },
)

export type UpdateAnomalyMonitorResponse = Static<typeof UpdateAnomalyMonitorResponseSchema>

export const UpdateAnomalyMonitorRequestSchema = Type.Object(
  {
    MonitorArn: Type.Intersect([
      GenericStringSchema,
      Type.Any({ description: 'Cost anomaly monitor Amazon Resource Names (ARNs). ' }),
    ]),
    MonitorName: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'The new name for the cost anomaly monitor. ' }),
      ]),
    ),
  },
  { ref: 'UpdateAnomalyMonitorRequest' },
)

export type UpdateAnomalyMonitorRequest = Static<typeof UpdateAnomalyMonitorRequestSchema>

export const UpdateAnomalySubscriptionResponseSchema = Type.Object(
  {
    SubscriptionArn: Type.Intersect([
      GenericStringSchema,
      Type.Any({ description: 'A cost anomaly subscription ARN. ' }),
    ]),
  },
  { ref: 'UpdateAnomalySubscriptionResponse' },
)

export type UpdateAnomalySubscriptionResponse = Static<
  typeof UpdateAnomalySubscriptionResponseSchema
>

export const UpdateAnomalySubscriptionRequestSchema = Type.Object(
  {
    SubscriptionArn: Type.Intersect([
      GenericStringSchema,
      Type.Any({ description: 'A cost anomaly subscription Amazon Resource Name (ARN). ' }),
    ]),
    Threshold: Type.Optional(
      Type.Intersect([
        NullableNonNegativeDoubleSchema,
        Type.Any({
          description:
            '<p>(deprecated)</p> <p>The update to the threshold value for receiving notifications. </p> <p>This field has been deprecated. To update a threshold, use ThresholdExpression. Continued use of Threshold will be treated as shorthand syntax for a ThresholdExpression.</p>Threshold has been deprecated in favor of ThresholdExpression',
          deprecated: true,
        }),
      ]),
    ),
    Frequency: Type.Optional(
      Type.Intersect([
        AnomalySubscriptionFrequencySchema,
        Type.Any({
          description: 'The update to the frequency value that subscribers receive notifications. ',
        }),
      ]),
    ),
    MonitorArnList: Type.Optional(
      Type.Intersect([
        MonitorArnListSchema,
        Type.Any({ description: 'A list of cost anomaly monitor ARNs. ' }),
      ]),
    ),
    Subscribers: Type.Optional(
      Type.Intersect([
        SubscribersSchema,
        Type.Any({ description: 'The update to the subscriber list. ' }),
      ]),
    ),
    SubscriptionName: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'The new name of the subscription. ' }),
      ]),
    ),
    ThresholdExpression: Type.Optional(
      Type.Intersect([
        ExpressionSchema,
        Type.Any({
          description:
            '<p>The update to the <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_Expression.html">Expression</a> object used to specify the anomalies that you want to generate alerts for. This supports dimensions and nested expressions. The supported dimensions are <code>ANOMALY_TOTAL_IMPACT_ABSOLUTE</code> and <code>ANOMALY_TOTAL_IMPACT_PERCENTAGE</code>. The supported nested expression types are <code>AND</code> and <code>OR</code>. The match option <code>GREATER_THAN_OR_EQUAL</code> is required. Values must be numbers between 0 and 10,000,000,000.</p> <p>The following are examples of valid ThresholdExpressions:</p> <ul> <li> <p>Absolute threshold: <code>{ "Dimensions": { "Key": "ANOMALY_TOTAL_IMPACT_ABSOLUTE", "MatchOptions": [ "GREATER_THAN_OR_EQUAL" ], "Values": [ "100" ] } }</code> </p> </li> <li> <p>Percentage threshold: <code>{ "Dimensions": { "Key": "ANOMALY_TOTAL_IMPACT_PERCENTAGE", "MatchOptions": [ "GREATER_THAN_OR_EQUAL" ], "Values": [ "100" ] } }</code> </p> </li> <li> <p> <code>AND</code> two thresholds together: <code>{ "And": [ { "Dimensions": { "Key": "ANOMALY_TOTAL_IMPACT_ABSOLUTE", "MatchOptions": [ "GREATER_THAN_OR_EQUAL" ], "Values": [ "100" ] } }, { "Dimensions": { "Key": "ANOMALY_TOTAL_IMPACT_PERCENTAGE", "MatchOptions": [ "GREATER_THAN_OR_EQUAL" ], "Values": [ "100" ] } } ] }</code> </p> </li> <li> <p> <code>OR</code> two thresholds together: <code>{ "Or": [ { "Dimensions": { "Key": "ANOMALY_TOTAL_IMPACT_ABSOLUTE", "MatchOptions": [ "GREATER_THAN_OR_EQUAL" ], "Values": [ "100" ] } }, { "Dimensions": { "Key": "ANOMALY_TOTAL_IMPACT_PERCENTAGE", "MatchOptions": [ "GREATER_THAN_OR_EQUAL" ], "Values": [ "100" ] } } ] }</code> </p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'UpdateAnomalySubscriptionRequest' },
)

export type UpdateAnomalySubscriptionRequest = Static<typeof UpdateAnomalySubscriptionRequestSchema>

export const ErrorMessageSchema = Type.String({ ref: 'ErrorMessage' })

export type ErrorMessage = Static<typeof ErrorMessageSchema>

export const UpdateCostAllocationTagsStatusErrorSchema = Type.Object(
  {
    TagKey: Type.Optional(
      Type.Intersect([
        TagKeySchema,
        Type.Any({ description: 'The key for the cost allocation tag. ' }),
      ]),
    ),
    Code: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description: 'An error code representing why the action failed on this entry. ',
        }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([
        ErrorMessageSchema,
        Type.Any({ description: 'A message explaining why the action failed on this entry. ' }),
      ]),
    ),
  },
  {
    ref: 'UpdateCostAllocationTagsStatusError',
    description:
      "Gives a detailed description of the result of an action. It's on each cost allocation tag entry in the request. ",
  },
)

export type UpdateCostAllocationTagsStatusError = Static<
  typeof UpdateCostAllocationTagsStatusErrorSchema
>

export const UpdateCostAllocationTagsStatusErrorsSchema = Type.Array(
  UpdateCostAllocationTagsStatusErrorSchema,
  { ref: 'UpdateCostAllocationTagsStatusErrors', minItems: 0, maxItems: 20 },
)

export type UpdateCostAllocationTagsStatusErrors = Static<
  typeof UpdateCostAllocationTagsStatusErrorsSchema
>

export const UpdateCostAllocationTagsStatusResponseSchema = Type.Object(
  {
    Errors: Type.Optional(
      Type.Intersect([
        UpdateCostAllocationTagsStatusErrorsSchema,
        Type.Any({
          description:
            "A list of <code>UpdateCostAllocationTagsStatusError</code> objects with error details about each cost allocation tag that can't be updated. If there's no failure, an empty array returns. ",
        }),
      ]),
    ),
  },
  { ref: 'UpdateCostAllocationTagsStatusResponse' },
)

export type UpdateCostAllocationTagsStatusResponse = Static<
  typeof UpdateCostAllocationTagsStatusResponseSchema
>

export const CostAllocationTagStatusEntrySchema = Type.Object(
  {
    TagKey: Type.Intersect([
      TagKeySchema,
      Type.Any({ description: 'The key for the cost allocation tag. ' }),
    ]),
    Status: Type.Intersect([
      CostAllocationTagStatusSchema,
      Type.Any({ description: 'The status of a cost allocation tag. ' }),
    ]),
  },
  {
    ref: 'CostAllocationTagStatusEntry',
    description:
      'The cost allocation tag status. The status of a key can either be active or inactive. ',
  },
)

export type CostAllocationTagStatusEntry = Static<typeof CostAllocationTagStatusEntrySchema>

export const CostAllocationTagStatusListSchema = Type.Array(CostAllocationTagStatusEntrySchema, {
  ref: 'CostAllocationTagStatusList',
  minItems: 1,
  maxItems: 20,
})

export type CostAllocationTagStatusList = Static<typeof CostAllocationTagStatusListSchema>

export const UpdateCostAllocationTagsStatusRequestSchema = Type.Object(
  {
    CostAllocationTagsStatus: Type.Intersect([
      CostAllocationTagStatusListSchema,
      Type.Any({
        description:
          'The list of <code>CostAllocationTagStatusEntry</code> objects that are used to update cost allocation tags status for this request. ',
      }),
    ]),
  },
  { ref: 'UpdateCostAllocationTagsStatusRequest' },
)

export type UpdateCostAllocationTagsStatusRequest = Static<
  typeof UpdateCostAllocationTagsStatusRequestSchema
>

export const UpdateCostCategoryDefinitionResponseSchema = Type.Object(
  {
    CostCategoryArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The unique identifier for your Cost Category. ' }),
      ]),
    ),
    EffectiveStart: Type.Optional(
      Type.Intersect([
        ZonedDateTimeSchema,
        Type.Any({
          description:
            "The Cost Category's effective start date. It can only be a billing start date (first day of the month).",
        }),
      ]),
    ),
  },
  { ref: 'UpdateCostCategoryDefinitionResponse' },
)

export type UpdateCostCategoryDefinitionResponse = Static<
  typeof UpdateCostCategoryDefinitionResponseSchema
>

export const UpdateCostCategoryDefinitionRequestSchema = Type.Object(
  {
    CostCategoryArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The unique identifier for your Cost Category.' }),
    ]),
    EffectiveStart: Type.Optional(
      Type.Intersect([
        ZonedDateTimeSchema,
        Type.Any({
          description:
            "The Cost Category's effective start date. It can only be a billing start date (first day of the month). If the date isn't provided, it's the first day of the current month. Dates can't be before the previous twelve months, or in the future.",
        }),
      ]),
    ),
    RuleVersion: CostCategoryRuleVersionSchema,
    Rules: Type.Intersect([
      CostCategoryRulesListSchema,
      Type.Any({
        description:
          'The <code>Expression</code> object used to categorize costs. For more information, see <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_CostCategoryRule.html">CostCategoryRule </a>. ',
      }),
    ]),
    DefaultValue: Type.Optional(CostCategoryValueSchema),
    SplitChargeRules: Type.Optional(
      Type.Intersect([
        CostCategorySplitChargeRulesListSchema,
        Type.Any({
          description:
            ' The split charge rules used to allocate your charges between your Cost Category values. ',
        }),
      ]),
    ),
  },
  { ref: 'UpdateCostCategoryDefinitionRequest' },
)

export type UpdateCostCategoryDefinitionRequest = Static<
  typeof UpdateCostCategoryDefinitionRequestSchema
>

export const AttributeTypeSchema = Type.String({ ref: 'AttributeType' })

export type AttributeType = Static<typeof AttributeTypeSchema>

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
