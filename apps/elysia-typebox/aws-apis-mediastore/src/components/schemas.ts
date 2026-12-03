import { t } from 'elysia'

export const EndpointSchema = t.String({
  pattern: '[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+',
  minLength: 1,
  maxLength: 255,
})

export const TimeStampSchema = t.Date()

export const ContainerARNSchema = t.String({
  pattern: 'arn:aws:mediastore:[a-z]+-[a-z]+-\\d:\\d{12}:container/[\\w-]{1,255}',
  minLength: 1,
  maxLength: 1024,
})

export const ContainerNameSchema = t.String({ pattern: '[\\w-]+', minLength: 1, maxLength: 255 })

export const ContainerStatusSchema = t.UnionEnum(['ACTIVE', 'CREATING', 'DELETING'], {
  default: undefined,
})

export const ContainerAccessLoggingEnabledSchema = t.Boolean()

export const ContainerSchema = t.Object(
  {
    Endpoint: t.Optional(t.Intersect([EndpointSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([TimeStampSchema, t.Unknown()])),
    ARN: t.Optional(t.Intersect([ContainerARNSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([ContainerNameSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([ContainerStatusSchema, t.Unknown()])),
    AccessLoggingEnabled: t.Optional(
      t.Intersect([ContainerAccessLoggingEnabledSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'This section describes operations that you can perform on an AWS Elemental MediaStore container.',
  },
)

export const CreateContainerOutputSchema = t.Object({
  Container: t.Intersect([ContainerSchema, t.Unknown()]),
})

export const TagKeySchema = t.String({
  pattern: '[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*',
  minLength: 1,
  maxLength: 128,
})

export const TagValueSchema = t.String({
  pattern: '[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*',
  minLength: 0,
  maxLength: 256,
})

export const TagSchema = t.Object(
  {
    Key: t.Intersect([TagKeySchema, t.Unknown()]),
    Value: t.Optional(t.Intersect([TagValueSchema, t.Unknown()])),
  },
  {
    description:
      'A collection of tags associated with a container. Each tag consists of a key:value pair, which can be anything you define. Typically, the tag key represents a category (such as "environment") and the tag value represents a specific value within that category (such as "test," "development," or "production"). You can add up to 50 tags to each container. For more information about tagging, including naming and usage conventions, see <a href="https://docs.aws.amazon.com/mediastore/latest/ug/tagging.html">Tagging Resources in MediaStore</a>.',
  },
)

export const TagListSchema = t.Array(TagSchema, { minItems: 1, maxItems: 200 })

export const CreateContainerInputSchema = t.Object(
  {
    ContainerName: t.Intersect([ContainerNameSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateContainerInput' },
)

export const ContainerInUseExceptionSchema = t.Unknown()

export const LimitExceededExceptionSchema = t.Unknown()

export const InternalServerErrorSchema = t.Unknown()

export const DeleteContainerOutputSchema = t.Object({})

export const DeleteContainerInputSchema = t.Object(
  { ContainerName: t.Intersect([ContainerNameSchema, t.Unknown()]) },
  { title: 'DeleteContainerInput' },
)

export const ContainerNotFoundExceptionSchema = t.Unknown()

export const DeleteContainerPolicyOutputSchema = t.Object({})

export const DeleteContainerPolicyInputSchema = t.Object(
  { ContainerName: t.Intersect([ContainerNameSchema, t.Unknown()]) },
  { title: 'DeleteContainerPolicyInput' },
)

export const PolicyNotFoundExceptionSchema = t.Unknown()

export const DeleteCorsPolicyOutputSchema = t.Object({})

export const DeleteCorsPolicyInputSchema = t.Object(
  { ContainerName: t.Intersect([ContainerNameSchema, t.Unknown()]) },
  { title: 'DeleteCorsPolicyInput' },
)

export const CorsPolicyNotFoundExceptionSchema = t.Unknown()

export const DeleteLifecyclePolicyOutputSchema = t.Object({})

export const DeleteLifecyclePolicyInputSchema = t.Object(
  { ContainerName: t.Intersect([ContainerNameSchema, t.Unknown()]) },
  { title: 'DeleteLifecyclePolicyInput' },
)

export const DeleteMetricPolicyOutputSchema = t.Object({})

export const DeleteMetricPolicyInputSchema = t.Object(
  { ContainerName: t.Intersect([ContainerNameSchema, t.Unknown()]) },
  { title: 'DeleteMetricPolicyInput' },
)

export const DescribeContainerOutputSchema = t.Object({
  Container: t.Optional(t.Intersect([ContainerSchema, t.Unknown()])),
})

export const DescribeContainerInputSchema = t.Object(
  { ContainerName: t.Optional(t.Intersect([ContainerNameSchema, t.Unknown()])) },
  { title: 'DescribeContainerInput' },
)

export const ContainerPolicySchema = t.String({
  pattern: '[\\x00-\\x7F]+',
  minLength: 1,
  maxLength: 8192,
})

export const GetContainerPolicyOutputSchema = t.Object({
  Policy: t.Intersect([ContainerPolicySchema, t.Unknown()]),
})

export const GetContainerPolicyInputSchema = t.Object(
  { ContainerName: t.Intersect([ContainerNameSchema, t.Unknown()]) },
  { title: 'GetContainerPolicyInput' },
)

export const OriginSchema = t.String({
  pattern: '[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+',
  minLength: 1,
  maxLength: 2048,
})

export const AllowedOriginsSchema = t.Array(OriginSchema, { minItems: 1, maxItems: 100 })

export const MethodNameSchema = t.UnionEnum(['PUT', 'GET', 'DELETE', 'HEAD'], {
  default: undefined,
})

export const AllowedMethodsSchema = t.Array(MethodNameSchema, { minItems: 1, maxItems: 4 })

export const HeaderSchema = t.String({
  pattern: '[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+',
  minLength: 1,
  maxLength: 8192,
})

export const AllowedHeadersSchema = t.Array(HeaderSchema, { minItems: 0, maxItems: 100 })

export const MaxAgeSecondsSchema = t.Integer({ minimum: 0, maximum: 2147483647 })

export const ExposeHeadersSchema = t.Array(HeaderSchema, { minItems: 0, maxItems: 100 })

export const CorsRuleSchema = t.Object(
  {
    AllowedOrigins: t.Intersect([AllowedOriginsSchema, t.Unknown()]),
    AllowedMethods: t.Optional(t.Intersect([AllowedMethodsSchema, t.Unknown()])),
    AllowedHeaders: t.Intersect([AllowedHeadersSchema, t.Unknown()]),
    MaxAgeSeconds: t.Optional(t.Intersect([MaxAgeSecondsSchema, t.Unknown()])),
    ExposeHeaders: t.Optional(t.Intersect([ExposeHeadersSchema, t.Unknown()])),
  },
  {
    description:
      'A rule for a CORS policy. You can add up to 100 rules to a CORS policy. If more than one rule applies, the service uses the first applicable rule listed.',
  },
)

export const CorsPolicySchema = t.Array(CorsRuleSchema, {
  minItems: 1,
  maxItems: 100,
  description: 'The CORS policy of the container. ',
})

export const GetCorsPolicyOutputSchema = t.Object({
  CorsPolicy: t.Intersect([CorsPolicySchema, t.Unknown()]),
})

export const GetCorsPolicyInputSchema = t.Object(
  { ContainerName: t.Intersect([ContainerNameSchema, t.Unknown()]) },
  { title: 'GetCorsPolicyInput' },
)

export const LifecyclePolicySchema = t.String({
  pattern: '[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+',
  minLength: 0,
  maxLength: 8192,
})

export const GetLifecyclePolicyOutputSchema = t.Object({
  LifecyclePolicy: t.Intersect([LifecyclePolicySchema, t.Unknown()]),
})

export const GetLifecyclePolicyInputSchema = t.Object(
  { ContainerName: t.Intersect([ContainerNameSchema, t.Unknown()]) },
  { title: 'GetLifecyclePolicyInput' },
)

export const ContainerLevelMetricsSchema = t.UnionEnum(['ENABLED', 'DISABLED'], {
  default: undefined,
})

export const ObjectGroupSchema = t.String({
  pattern: '/?(?:[A-Za-z0-9_=:\\.\\-\\~\\*]+/){0,10}(?:[A-Za-z0-9_=:\\.\\-\\~\\*]+)?/?',
  minLength: 1,
  maxLength: 900,
})

export const ObjectGroupNameSchema = t.String({
  pattern: '[a-zA-Z0-9_]+',
  minLength: 1,
  maxLength: 30,
})

export const MetricPolicyRuleSchema = t.Object(
  {
    ObjectGroup: t.Intersect([ObjectGroupSchema, t.Unknown()]),
    ObjectGroupName: t.Intersect([ObjectGroupNameSchema, t.Unknown()]),
  },
  {
    description:
      'A setting that enables metrics at the object level. Each rule contains an object group and an object group name. If the policy includes the MetricPolicyRules parameter, you must include at least one rule. Each metric policy can include up to five rules by default. You can also <a href="https://console.aws.amazon.com/servicequotas/home?region=us-east-1#!/services/mediastore/quotas">request a quota increase</a> to allow up to 300 rules per policy.',
  },
)

export const MetricPolicyRulesSchema = t.Array(MetricPolicyRuleSchema, {
  minItems: 1,
  maxItems: 300,
})

export const MetricPolicySchema = t.Object(
  {
    ContainerLevelMetrics: t.Intersect([ContainerLevelMetricsSchema, t.Unknown()]),
    MetricPolicyRules: t.Optional(t.Intersect([MetricPolicyRulesSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The metric policy that is associated with the container. A metric policy allows AWS Elemental MediaStore to send metrics to Amazon CloudWatch. In the policy, you must indicate whether you want MediaStore to send container-level metrics. You can also include rules to define groups of objects that you want MediaStore to send object-level metrics for.</p> <p>To view examples of how to construct a metric policy for your use case, see <a href="https://docs.aws.amazon.com/mediastore/latest/ug/policies-metric-examples.html">Example Metric Policies</a>.</p>',
  },
)

export const GetMetricPolicyOutputSchema = t.Object({
  MetricPolicy: t.Intersect([MetricPolicySchema, t.Unknown()]),
})

export const GetMetricPolicyInputSchema = t.Object(
  { ContainerName: t.Intersect([ContainerNameSchema, t.Unknown()]) },
  { title: 'GetMetricPolicyInput' },
)

export const ContainerListSchema = t.Array(ContainerSchema)

export const PaginationTokenSchema = t.String({
  pattern: '[0-9A-Za-z=/+]+',
  minLength: 1,
  maxLength: 1024,
})

export const ListContainersOutputSchema = t.Object({
  Containers: t.Intersect([ContainerListSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const ContainerListLimitSchema = t.Integer({ minimum: 1, maximum: 100 })

export const ListContainersInputSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([ContainerListLimitSchema, t.Unknown()])),
  },
  { title: 'ListContainersInput' },
)

export const ListTagsForResourceOutputSchema = t.Object({
  Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
})

export const ListTagsForResourceInputSchema = t.Object(
  { Resource: t.Intersect([ContainerARNSchema, t.Unknown()]) },
  { title: 'ListTagsForResourceInput' },
)

export const PutContainerPolicyOutputSchema = t.Object({})

export const PutContainerPolicyInputSchema = t.Object(
  {
    ContainerName: t.Intersect([ContainerNameSchema, t.Unknown()]),
    Policy: t.Intersect([ContainerPolicySchema, t.Unknown()]),
  },
  { title: 'PutContainerPolicyInput' },
)

export const PutCorsPolicyOutputSchema = t.Object({})

export const PutCorsPolicyInputSchema = t.Object(
  {
    ContainerName: t.Intersect([ContainerNameSchema, t.Unknown()]),
    CorsPolicy: t.Intersect([CorsPolicySchema, t.Unknown()]),
  },
  { title: 'PutCorsPolicyInput' },
)

export const PutLifecyclePolicyOutputSchema = t.Object({})

export const PutLifecyclePolicyInputSchema = t.Object(
  {
    ContainerName: t.Intersect([ContainerNameSchema, t.Unknown()]),
    LifecyclePolicy: t.Intersect([LifecyclePolicySchema, t.Unknown()]),
  },
  { title: 'PutLifecyclePolicyInput' },
)

export const PutMetricPolicyOutputSchema = t.Object({})

export const PutMetricPolicyInputSchema = t.Object(
  {
    ContainerName: t.Intersect([ContainerNameSchema, t.Unknown()]),
    MetricPolicy: t.Intersect([MetricPolicySchema, t.Unknown()]),
  },
  { title: 'PutMetricPolicyInput' },
)

export const StartAccessLoggingOutputSchema = t.Object({})

export const StartAccessLoggingInputSchema = t.Object(
  { ContainerName: t.Intersect([ContainerNameSchema, t.Unknown()]) },
  { title: 'StartAccessLoggingInput' },
)

export const StopAccessLoggingOutputSchema = t.Object({})

export const StopAccessLoggingInputSchema = t.Object(
  { ContainerName: t.Intersect([ContainerNameSchema, t.Unknown()]) },
  { title: 'StopAccessLoggingInput' },
)

export const TagResourceOutputSchema = t.Object({})

export const TagResourceInputSchema = t.Object(
  {
    Resource: t.Intersect([ContainerARNSchema, t.Unknown()]),
    Tags: t.Intersect([TagListSchema, t.Unknown()]),
  },
  { title: 'TagResourceInput' },
)

export const UntagResourceOutputSchema = t.Object({})

export const TagKeyListSchema = t.Array(TagKeySchema)

export const UntagResourceInputSchema = t.Object(
  {
    Resource: t.Intersect([ContainerARNSchema, t.Unknown()]),
    TagKeys: t.Intersect([TagKeyListSchema, t.Unknown()]),
  },
  { title: 'UntagResourceInput' },
)
