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

export const EndpointSchema = Type.String({
  ref: 'Endpoint',
  pattern: '[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+',
  minLength: 1,
  maxLength: 255,
})

export type Endpoint = Static<typeof EndpointSchema>

export const TimeStampSchema = Type.String({ ref: 'TimeStamp', format: 'date-time' })

export type TimeStamp = Static<typeof TimeStampSchema>

export const ContainerARNSchema = Type.String({
  ref: 'ContainerARN',
  pattern: 'arn:aws:mediastore:[a-z]+-[a-z]+-\\d:\\d{12}:container/[\\w-]{1,255}',
  minLength: 1,
  maxLength: 1024,
})

export type ContainerARN = Static<typeof ContainerARNSchema>

export const ContainerNameSchema = Type.String({
  ref: 'ContainerName',
  pattern: '[\\w-]+',
  minLength: 1,
  maxLength: 255,
})

export type ContainerName = Static<typeof ContainerNameSchema>

export const ContainerStatusSchema = Type.Union(
  [Type.Literal('ACTIVE'), Type.Literal('CREATING'), Type.Literal('DELETING')],
  { ref: 'ContainerStatus' },
)

export type ContainerStatus = Static<typeof ContainerStatusSchema>

export const ContainerAccessLoggingEnabledSchema = Type.Boolean({
  ref: 'ContainerAccessLoggingEnabled',
})

export type ContainerAccessLoggingEnabled = Static<typeof ContainerAccessLoggingEnabledSchema>

export const ContainerSchema = Type.Object(
  {
    Endpoint: Type.Optional(
      Type.Intersect([
        EndpointSchema,
        Type.Any({
          description:
            'The DNS endpoint of the container. Use the endpoint to identify the specific container when sending requests to the data plane. The service assigns this value when the container is created. Once the value has been assigned, it does not change.',
        }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([TimeStampSchema, Type.Any({ description: 'Unix timestamp.' })]),
    ),
    ARN: Type.Optional(
      Type.Intersect([
        ContainerARNSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the container. The ARN has the following format:</p> <p>arn:aws:&lt;region&gt;:&lt;account that owns this container&gt;:container/&lt;name of container&gt; </p> <p>For example: arn:aws:mediastore:us-west-2:111122223333:container/movies </p>',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        ContainerNameSchema,
        Type.Any({ description: 'The name of the container.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        ContainerStatusSchema,
        Type.Any({
          description:
            'The status of container creation or deletion. The status is one of the following: <code>CREATING</code>, <code>ACTIVE</code>, or <code>DELETING</code>. While the service is creating the container, the status is <code>CREATING</code>. When the endpoint is available, the status changes to <code>ACTIVE</code>.',
        }),
      ]),
    ),
    AccessLoggingEnabled: Type.Optional(
      Type.Intersect([
        ContainerAccessLoggingEnabledSchema,
        Type.Any({
          description:
            'The state of access logging on the container. This value is <code>false</code> by default, indicating that AWS Elemental MediaStore does not send access logs to Amazon CloudWatch Logs. When you enable access logging on the container, MediaStore changes this value to <code>true</code>, indicating that the service delivers access logs for objects stored in that container to CloudWatch Logs.',
        }),
      ]),
    ),
  },
  {
    ref: 'Container',
    description:
      'This section describes operations that you can perform on an AWS Elemental MediaStore container.',
  },
)

export type Container = Static<typeof ContainerSchema>

export const CreateContainerOutputSchema = Type.Object(
  {
    Container: Type.Intersect([
      ContainerSchema,
      Type.Any({
        description:
          "<p>ContainerARN: The Amazon Resource Name (ARN) of the newly created container. The ARN has the following format: arn:aws:&lt;region&gt;:&lt;account that owns this container&gt;:container/&lt;name of container&gt;. For example: arn:aws:mediastore:us-west-2:111122223333:container/movies </p> <p>ContainerName: The container name as specified in the request.</p> <p>CreationTime: Unix time stamp.</p> <p>Status: The status of container creation or deletion. The status is one of the following: <code>CREATING</code>, <code>ACTIVE</code>, or <code>DELETING</code>. While the service is creating the container, the status is <code>CREATING</code>. When an endpoint is available, the status changes to <code>ACTIVE</code>.</p> <p>The return value does not include the container's endpoint. To make downstream requests, you must obtain this value by using <a>DescribeContainer</a> or <a>ListContainers</a>.</p>",
      }),
    ]),
  },
  { ref: 'CreateContainerOutput' },
)

export type CreateContainerOutput = Static<typeof CreateContainerOutputSchema>

export const TagKeySchema = Type.String({
  ref: 'TagKey',
  pattern: '[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*',
  minLength: 1,
  maxLength: 128,
})

export type TagKey = Static<typeof TagKeySchema>

export const TagValueSchema = Type.String({
  ref: 'TagValue',
  pattern: '[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*',
  minLength: 0,
  maxLength: 256,
})

export type TagValue = Static<typeof TagValueSchema>

export const TagSchema = Type.Object(
  {
    Key: Type.Intersect([
      TagKeySchema,
      Type.Any({
        description:
          'Part of the key:value pair that defines a tag. You can use a tag key to describe a category of information, such as "customer." Tag keys are case-sensitive.',
      }),
    ]),
    Value: Type.Optional(
      Type.Intersect([
        TagValueSchema,
        Type.Any({
          description:
            'Part of the key:value pair that defines a tag. You can use a tag value to describe a specific value within a category, such as "companyA" or "companyB." Tag values are case-sensitive.',
        }),
      ]),
    ),
  },
  {
    ref: 'Tag',
    description:
      'A collection of tags associated with a container. Each tag consists of a key:value pair, which can be anything you define. Typically, the tag key represents a category (such as "environment") and the tag value represents a specific value within that category (such as "test," "development," or "production"). You can add up to 50 tags to each container. For more information about tagging, including naming and usage conventions, see <a href="https://docs.aws.amazon.com/mediastore/latest/ug/tagging.html">Tagging Resources in MediaStore</a>.',
  },
)

export type Tag = Static<typeof TagSchema>

export const TagListSchema = Type.Array(TagSchema, { ref: 'TagList', minItems: 1, maxItems: 200 })

export type TagList = Static<typeof TagListSchema>

export const CreateContainerInputSchema = Type.Object(
  {
    ContainerName: Type.Intersect([
      ContainerNameSchema,
      Type.Any({
        description:
          'The name for the container. The name must be from 1 to 255 characters. Container names must be unique to your AWS account within a specific region. As an example, you could create a container named <code>movies</code> in every region, as long as you don’t have an existing container with that name.',
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'An array of key:value pairs that you define. These values can be anything that you want. Typically, the tag key represents a category (such as "environment") and the tag value represents a specific value within that category (such as "test," "development," or "production"). You can add up to 50 tags to each container. For more information about tagging, including naming and usage conventions, see <a href="https://docs.aws.amazon.com/mediastore/latest/ug/tagging.html">Tagging Resources in MediaStore</a>.',
        }),
      ]),
    ),
  },
  { ref: 'CreateContainerInput' },
)

export type CreateContainerInput = Static<typeof CreateContainerInputSchema>

export const ContainerInUseExceptionSchema = Type.Any({ ref: 'ContainerInUseException' })

export type ContainerInUseException = Static<typeof ContainerInUseExceptionSchema>

export const LimitExceededExceptionSchema = Type.Any({ ref: 'LimitExceededException' })

export type LimitExceededException = Static<typeof LimitExceededExceptionSchema>

export const InternalServerErrorSchema = Type.Any({ ref: 'InternalServerError' })

export type InternalServerError = Static<typeof InternalServerErrorSchema>

export const DeleteContainerOutputSchema = Type.Object({}, { ref: 'DeleteContainerOutput' })

export type DeleteContainerOutput = Static<typeof DeleteContainerOutputSchema>

export const DeleteContainerInputSchema = Type.Object(
  {
    ContainerName: Type.Intersect([
      ContainerNameSchema,
      Type.Any({ description: 'The name of the container to delete. ' }),
    ]),
  },
  { ref: 'DeleteContainerInput' },
)

export type DeleteContainerInput = Static<typeof DeleteContainerInputSchema>

export const ContainerNotFoundExceptionSchema = Type.Any({ ref: 'ContainerNotFoundException' })

export type ContainerNotFoundException = Static<typeof ContainerNotFoundExceptionSchema>

export const DeleteContainerPolicyOutputSchema = Type.Object(
  {},
  { ref: 'DeleteContainerPolicyOutput' },
)

export type DeleteContainerPolicyOutput = Static<typeof DeleteContainerPolicyOutputSchema>

export const DeleteContainerPolicyInputSchema = Type.Object(
  {
    ContainerName: Type.Intersect([
      ContainerNameSchema,
      Type.Any({ description: 'The name of the container that holds the policy.' }),
    ]),
  },
  { ref: 'DeleteContainerPolicyInput' },
)

export type DeleteContainerPolicyInput = Static<typeof DeleteContainerPolicyInputSchema>

export const PolicyNotFoundExceptionSchema = Type.Any({ ref: 'PolicyNotFoundException' })

export type PolicyNotFoundException = Static<typeof PolicyNotFoundExceptionSchema>

export const DeleteCorsPolicyOutputSchema = Type.Object({}, { ref: 'DeleteCorsPolicyOutput' })

export type DeleteCorsPolicyOutput = Static<typeof DeleteCorsPolicyOutputSchema>

export const DeleteCorsPolicyInputSchema = Type.Object(
  {
    ContainerName: Type.Intersect([
      ContainerNameSchema,
      Type.Any({ description: 'The name of the container to remove the policy from.' }),
    ]),
  },
  { ref: 'DeleteCorsPolicyInput' },
)

export type DeleteCorsPolicyInput = Static<typeof DeleteCorsPolicyInputSchema>

export const CorsPolicyNotFoundExceptionSchema = Type.Any({ ref: 'CorsPolicyNotFoundException' })

export type CorsPolicyNotFoundException = Static<typeof CorsPolicyNotFoundExceptionSchema>

export const DeleteLifecyclePolicyOutputSchema = Type.Object(
  {},
  { ref: 'DeleteLifecyclePolicyOutput' },
)

export type DeleteLifecyclePolicyOutput = Static<typeof DeleteLifecyclePolicyOutputSchema>

export const DeleteLifecyclePolicyInputSchema = Type.Object(
  {
    ContainerName: Type.Intersect([
      ContainerNameSchema,
      Type.Any({
        description: 'The name of the container that holds the object lifecycle policy.',
      }),
    ]),
  },
  { ref: 'DeleteLifecyclePolicyInput' },
)

export type DeleteLifecyclePolicyInput = Static<typeof DeleteLifecyclePolicyInputSchema>

export const DeleteMetricPolicyOutputSchema = Type.Object({}, { ref: 'DeleteMetricPolicyOutput' })

export type DeleteMetricPolicyOutput = Static<typeof DeleteMetricPolicyOutputSchema>

export const DeleteMetricPolicyInputSchema = Type.Object(
  {
    ContainerName: Type.Intersect([
      ContainerNameSchema,
      Type.Any({
        description:
          'The name of the container that is associated with the metric policy that you want to delete.',
      }),
    ]),
  },
  { ref: 'DeleteMetricPolicyInput' },
)

export type DeleteMetricPolicyInput = Static<typeof DeleteMetricPolicyInputSchema>

export const DescribeContainerOutputSchema = Type.Object(
  {
    Container: Type.Optional(
      Type.Intersect([
        ContainerSchema,
        Type.Any({ description: 'The name of the queried container.' }),
      ]),
    ),
  },
  { ref: 'DescribeContainerOutput' },
)

export type DescribeContainerOutput = Static<typeof DescribeContainerOutputSchema>

export const DescribeContainerInputSchema = Type.Object(
  {
    ContainerName: Type.Optional(
      Type.Intersect([
        ContainerNameSchema,
        Type.Any({ description: 'The name of the container to query.' }),
      ]),
    ),
  },
  { ref: 'DescribeContainerInput' },
)

export type DescribeContainerInput = Static<typeof DescribeContainerInputSchema>

export const ContainerPolicySchema = Type.String({
  ref: 'ContainerPolicy',
  pattern: '[\\x00-\\x7F]+',
  minLength: 1,
  maxLength: 8192,
})

export type ContainerPolicy = Static<typeof ContainerPolicySchema>

export const GetContainerPolicyOutputSchema = Type.Object(
  {
    Policy: Type.Intersect([
      ContainerPolicySchema,
      Type.Any({ description: 'The contents of the access policy.' }),
    ]),
  },
  { ref: 'GetContainerPolicyOutput' },
)

export type GetContainerPolicyOutput = Static<typeof GetContainerPolicyOutputSchema>

export const GetContainerPolicyInputSchema = Type.Object(
  {
    ContainerName: Type.Intersect([
      ContainerNameSchema,
      Type.Any({ description: 'The name of the container. ' }),
    ]),
  },
  { ref: 'GetContainerPolicyInput' },
)

export type GetContainerPolicyInput = Static<typeof GetContainerPolicyInputSchema>

export const OriginSchema = Type.String({
  ref: 'Origin',
  pattern: '[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+',
  minLength: 1,
  maxLength: 2048,
})

export type Origin = Static<typeof OriginSchema>

export const AllowedOriginsSchema = Type.Array(OriginSchema, {
  ref: 'AllowedOrigins',
  minItems: 1,
  maxItems: 100,
})

export type AllowedOrigins = Static<typeof AllowedOriginsSchema>

export const MethodNameSchema = Type.Union(
  [Type.Literal('PUT'), Type.Literal('GET'), Type.Literal('DELETE'), Type.Literal('HEAD')],
  { ref: 'MethodName' },
)

export type MethodName = Static<typeof MethodNameSchema>

export const AllowedMethodsSchema = Type.Array(MethodNameSchema, {
  ref: 'AllowedMethods',
  minItems: 1,
  maxItems: 4,
})

export type AllowedMethods = Static<typeof AllowedMethodsSchema>

export const HeaderSchema = Type.String({
  ref: 'Header',
  pattern: '[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+',
  minLength: 1,
  maxLength: 8192,
})

export type Header = Static<typeof HeaderSchema>

export const AllowedHeadersSchema = Type.Array(HeaderSchema, {
  ref: 'AllowedHeaders',
  minItems: 0,
  maxItems: 100,
})

export type AllowedHeaders = Static<typeof AllowedHeadersSchema>

export const MaxAgeSecondsSchema = Type.Integer({
  ref: 'MaxAgeSeconds',
  minimum: 0,
  maximum: 2147483647,
})

export type MaxAgeSeconds = Static<typeof MaxAgeSecondsSchema>

export const ExposeHeadersSchema = Type.Array(HeaderSchema, {
  ref: 'ExposeHeaders',
  minItems: 0,
  maxItems: 100,
})

export type ExposeHeaders = Static<typeof ExposeHeadersSchema>

export const CorsRuleSchema = Type.Object(
  {
    AllowedOrigins: Type.Intersect([
      AllowedOriginsSchema,
      Type.Any({
        description:
          '<p>One or more response headers that you want users to be able to access from their applications (for example, from a JavaScript <code>XMLHttpRequest</code> object).</p> <p>Each CORS rule must have at least one <code>AllowedOrigins</code> element. The string value can include only one wildcard character (*), for example, http://*.example.com. Additionally, you can specify only one wildcard character to allow cross-origin access for all origins.</p>',
      }),
    ]),
    AllowedMethods: Type.Optional(
      Type.Intersect([
        AllowedMethodsSchema,
        Type.Any({
          description:
            '<p>Identifies an HTTP method that the origin that is specified in the rule is allowed to execute.</p> <p>Each CORS rule must contain at least one <code>AllowedMethods</code> and one <code>AllowedOrigins</code> element.</p>',
        }),
      ]),
    ),
    AllowedHeaders: Type.Intersect([
      AllowedHeadersSchema,
      Type.Any({
        description:
          '<p>Specifies which headers are allowed in a preflight <code>OPTIONS</code> request through the <code>Access-Control-Request-Headers</code> header. Each header name that is specified in <code>Access-Control-Request-Headers</code> must have a corresponding entry in the rule. Only the headers that were requested are sent back. </p> <p>This element can contain only one wildcard character (*).</p>',
      }),
    ]),
    MaxAgeSeconds: Type.Optional(
      Type.Intersect([
        MaxAgeSecondsSchema,
        Type.Any({
          description:
            '<p>The time in seconds that your browser caches the preflight response for the specified resource.</p> <p>A CORS rule can have only one <code>MaxAgeSeconds</code> element.</p>',
        }),
      ]),
    ),
    ExposeHeaders: Type.Optional(
      Type.Intersect([
        ExposeHeadersSchema,
        Type.Any({
          description:
            '<p>One or more headers in the response that you want users to be able to access from their applications (for example, from a JavaScript <code>XMLHttpRequest</code> object).</p> <p>This element is optional for each rule.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'CorsRule',
    description:
      'A rule for a CORS policy. You can add up to 100 rules to a CORS policy. If more than one rule applies, the service uses the first applicable rule listed.',
  },
)

export type CorsRule = Static<typeof CorsRuleSchema>

export const CorsPolicySchema = Type.Array(CorsRuleSchema, {
  ref: 'CorsPolicy',
  minItems: 1,
  maxItems: 100,
  description: 'The CORS policy of the container. ',
})

export type CorsPolicy = Static<typeof CorsPolicySchema>

export const GetCorsPolicyOutputSchema = Type.Object(
  {
    CorsPolicy: Type.Intersect([
      CorsPolicySchema,
      Type.Any({ description: 'The CORS policy assigned to the container.' }),
    ]),
  },
  { ref: 'GetCorsPolicyOutput' },
)

export type GetCorsPolicyOutput = Static<typeof GetCorsPolicyOutputSchema>

export const GetCorsPolicyInputSchema = Type.Object(
  {
    ContainerName: Type.Intersect([
      ContainerNameSchema,
      Type.Any({ description: 'The name of the container that the policy is assigned to.' }),
    ]),
  },
  { ref: 'GetCorsPolicyInput' },
)

export type GetCorsPolicyInput = Static<typeof GetCorsPolicyInputSchema>

export const LifecyclePolicySchema = Type.String({
  ref: 'LifecyclePolicy',
  pattern: '[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+',
  minLength: 0,
  maxLength: 8192,
})

export type LifecyclePolicy = Static<typeof LifecyclePolicySchema>

export const GetLifecyclePolicyOutputSchema = Type.Object(
  {
    LifecyclePolicy: Type.Intersect([
      LifecyclePolicySchema,
      Type.Any({ description: 'The object lifecycle policy that is assigned to the container.' }),
    ]),
  },
  { ref: 'GetLifecyclePolicyOutput' },
)

export type GetLifecyclePolicyOutput = Static<typeof GetLifecyclePolicyOutputSchema>

export const GetLifecyclePolicyInputSchema = Type.Object(
  {
    ContainerName: Type.Intersect([
      ContainerNameSchema,
      Type.Any({
        description: 'The name of the container that the object lifecycle policy is assigned to.',
      }),
    ]),
  },
  { ref: 'GetLifecyclePolicyInput' },
)

export type GetLifecyclePolicyInput = Static<typeof GetLifecyclePolicyInputSchema>

export const ContainerLevelMetricsSchema = Type.Union(
  [Type.Literal('ENABLED'), Type.Literal('DISABLED')],
  { ref: 'ContainerLevelMetrics' },
)

export type ContainerLevelMetrics = Static<typeof ContainerLevelMetricsSchema>

export const ObjectGroupSchema = Type.String({
  ref: 'ObjectGroup',
  pattern: '/?(?:[A-Za-z0-9_=:\\.\\-\\~\\*]+/){0,10}(?:[A-Za-z0-9_=:\\.\\-\\~\\*]+)?/?',
  minLength: 1,
  maxLength: 900,
})

export type ObjectGroup = Static<typeof ObjectGroupSchema>

export const ObjectGroupNameSchema = Type.String({
  ref: 'ObjectGroupName',
  pattern: '[a-zA-Z0-9_]+',
  minLength: 1,
  maxLength: 30,
})

export type ObjectGroupName = Static<typeof ObjectGroupNameSchema>

export const MetricPolicyRuleSchema = Type.Object(
  {
    ObjectGroup: Type.Intersect([
      ObjectGroupSchema,
      Type.Any({
        description:
          'A path or file name that defines which objects to include in the group. Wildcards (*) are acceptable.',
      }),
    ]),
    ObjectGroupName: Type.Intersect([
      ObjectGroupNameSchema,
      Type.Any({ description: 'A name that allows you to refer to the object group.' }),
    ]),
  },
  {
    ref: 'MetricPolicyRule',
    description:
      'A setting that enables metrics at the object level. Each rule contains an object group and an object group name. If the policy includes the MetricPolicyRules parameter, you must include at least one rule. Each metric policy can include up to five rules by default. You can also <a href="https://console.aws.amazon.com/servicequotas/home?region=us-east-1#!/services/mediastore/quotas">request a quota increase</a> to allow up to 300 rules per policy.',
  },
)

export type MetricPolicyRule = Static<typeof MetricPolicyRuleSchema>

export const MetricPolicyRulesSchema = Type.Array(MetricPolicyRuleSchema, {
  ref: 'MetricPolicyRules',
  minItems: 1,
  maxItems: 300,
})

export type MetricPolicyRules = Static<typeof MetricPolicyRulesSchema>

export const MetricPolicySchema = Type.Object(
  {
    ContainerLevelMetrics: Type.Intersect([
      ContainerLevelMetricsSchema,
      Type.Any({ description: 'A setting to enable or disable metrics at the container level.' }),
    ]),
    MetricPolicyRules: Type.Optional(
      Type.Intersect([
        MetricPolicyRulesSchema,
        Type.Any({
          description:
            'A parameter that holds an array of rules that enable metrics at the object level. This parameter is optional, but if you choose to include it, you must also include at least one rule. By default, you can include up to five rules. You can also <a href="https://console.aws.amazon.com/servicequotas/home?region=us-east-1#!/services/mediastore/quotas">request a quota increase</a> to allow up to 300 rules per policy.',
        }),
      ]),
    ),
  },
  {
    ref: 'MetricPolicy',
    description:
      '<p>The metric policy that is associated with the container. A metric policy allows AWS Elemental MediaStore to send metrics to Amazon CloudWatch. In the policy, you must indicate whether you want MediaStore to send container-level metrics. You can also include rules to define groups of objects that you want MediaStore to send object-level metrics for.</p> <p>To view examples of how to construct a metric policy for your use case, see <a href="https://docs.aws.amazon.com/mediastore/latest/ug/policies-metric-examples.html">Example Metric Policies</a>.</p>',
  },
)

export type MetricPolicy = Static<typeof MetricPolicySchema>

export const GetMetricPolicyOutputSchema = Type.Object(
  {
    MetricPolicy: Type.Intersect([
      MetricPolicySchema,
      Type.Any({
        description: 'The metric policy that is associated with the specific container.',
      }),
    ]),
  },
  { ref: 'GetMetricPolicyOutput' },
)

export type GetMetricPolicyOutput = Static<typeof GetMetricPolicyOutputSchema>

export const GetMetricPolicyInputSchema = Type.Object(
  {
    ContainerName: Type.Intersect([
      ContainerNameSchema,
      Type.Any({
        description: 'The name of the container that is associated with the metric policy.',
      }),
    ]),
  },
  { ref: 'GetMetricPolicyInput' },
)

export type GetMetricPolicyInput = Static<typeof GetMetricPolicyInputSchema>

export const ContainerListSchema = Type.Array(ContainerSchema, { ref: 'ContainerList' })

export type ContainerList = Static<typeof ContainerListSchema>

export const PaginationTokenSchema = Type.String({
  ref: 'PaginationToken',
  pattern: '[0-9A-Za-z=/+]+',
  minLength: 1,
  maxLength: 1024,
})

export type PaginationToken = Static<typeof PaginationTokenSchema>

export const ListContainersOutputSchema = Type.Object(
  {
    Containers: Type.Intersect([
      ContainerListSchema,
      Type.Any({ description: 'The names of the containers.' }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            ' <code>NextToken</code> is the token to use in the next call to <code>ListContainers</code>. This token is returned only if you included the <code>MaxResults</code> tag in the original command, and only if there are still containers to return. ',
        }),
      ]),
    ),
  },
  { ref: 'ListContainersOutput' },
)

export type ListContainersOutput = Static<typeof ListContainersOutputSchema>

export const ContainerListLimitSchema = Type.Integer({
  ref: 'ContainerListLimit',
  minimum: 1,
  maximum: 100,
})

export type ContainerListLimit = Static<typeof ContainerListLimitSchema>

export const ListContainersInputSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'Only if you used <code>MaxResults</code> in the first command, enter the token (which was included in the previous response) to obtain the next set of containers. This token is included in a response only if there actually are more containers to list.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        ContainerListLimitSchema,
        Type.Any({
          description:
            'Enter the maximum number of containers in the response. Use from 1 to 255 characters. ',
        }),
      ]),
    ),
  },
  { ref: 'ListContainersInput' },
)

export type ListContainersInput = Static<typeof ListContainersInputSchema>

export const ListTagsForResourceOutputSchema = Type.Object(
  {
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description: 'An array of key:value pairs that are assigned to the container.',
        }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceOutput' },
)

export type ListTagsForResourceOutput = Static<typeof ListTagsForResourceOutputSchema>

export const ListTagsForResourceInputSchema = Type.Object(
  {
    Resource: Type.Intersect([
      ContainerARNSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) for the container.' }),
    ]),
  },
  { ref: 'ListTagsForResourceInput' },
)

export type ListTagsForResourceInput = Static<typeof ListTagsForResourceInputSchema>

export const PutContainerPolicyOutputSchema = Type.Object({}, { ref: 'PutContainerPolicyOutput' })

export type PutContainerPolicyOutput = Static<typeof PutContainerPolicyOutputSchema>

export const PutContainerPolicyInputSchema = Type.Object(
  {
    ContainerName: Type.Intersect([
      ContainerNameSchema,
      Type.Any({ description: 'The name of the container.' }),
    ]),
    Policy: Type.Intersect([
      ContainerPolicySchema,
      Type.Any({
        description:
          '<p>The contents of the policy, which includes the following: </p> <ul> <li> <p>One <code>Version</code> tag</p> </li> <li> <p>One <code>Statement</code> tag that contains the standard tags for the policy.</p> </li> </ul>',
      }),
    ]),
  },
  { ref: 'PutContainerPolicyInput' },
)

export type PutContainerPolicyInput = Static<typeof PutContainerPolicyInputSchema>

export const PutCorsPolicyOutputSchema = Type.Object({}, { ref: 'PutCorsPolicyOutput' })

export type PutCorsPolicyOutput = Static<typeof PutCorsPolicyOutputSchema>

export const PutCorsPolicyInputSchema = Type.Object(
  {
    ContainerName: Type.Intersect([
      ContainerNameSchema,
      Type.Any({
        description: 'The name of the container that you want to assign the CORS policy to.',
      }),
    ]),
    CorsPolicy: Type.Intersect([
      CorsPolicySchema,
      Type.Any({ description: 'The CORS policy to apply to the container. ' }),
    ]),
  },
  { ref: 'PutCorsPolicyInput' },
)

export type PutCorsPolicyInput = Static<typeof PutCorsPolicyInputSchema>

export const PutLifecyclePolicyOutputSchema = Type.Object({}, { ref: 'PutLifecyclePolicyOutput' })

export type PutLifecyclePolicyOutput = Static<typeof PutLifecyclePolicyOutputSchema>

export const PutLifecyclePolicyInputSchema = Type.Object(
  {
    ContainerName: Type.Intersect([
      ContainerNameSchema,
      Type.Any({
        description:
          'The name of the container that you want to assign the object lifecycle policy to.',
      }),
    ]),
    LifecyclePolicy: Type.Intersect([
      LifecyclePolicySchema,
      Type.Any({ description: 'The object lifecycle policy to apply to the container.' }),
    ]),
  },
  { ref: 'PutLifecyclePolicyInput' },
)

export type PutLifecyclePolicyInput = Static<typeof PutLifecyclePolicyInputSchema>

export const PutMetricPolicyOutputSchema = Type.Object({}, { ref: 'PutMetricPolicyOutput' })

export type PutMetricPolicyOutput = Static<typeof PutMetricPolicyOutputSchema>

export const PutMetricPolicyInputSchema = Type.Object(
  {
    ContainerName: Type.Intersect([
      ContainerNameSchema,
      Type.Any({
        description: 'The name of the container that you want to add the metric policy to.',
      }),
    ]),
    MetricPolicy: Type.Intersect([
      MetricPolicySchema,
      Type.Any({
        description:
          "<p>The metric policy that you want to associate with the container. In the policy, you must indicate whether you want MediaStore to send container-level metrics. You can also include up to five rules to define groups of objects that you want MediaStore to send object-level metrics for. If you include rules in the policy, construct each rule with both of the following:</p> <ul> <li> <p>An object group that defines which objects to include in the group. The definition can be a path or a file name, but it can't have more than 900 characters. Valid characters are: a-z, A-Z, 0-9, _ (underscore), = (equal), : (colon), . (period), - (hyphen), ~ (tilde), / (forward slash), and * (asterisk). Wildcards (*) are acceptable.</p> </li> <li> <p>An object group name that allows you to refer to the object group. The name can't have more than 30 characters. Valid characters are: a-z, A-Z, 0-9, and _ (underscore).</p> </li> </ul>",
      }),
    ]),
  },
  { ref: 'PutMetricPolicyInput' },
)

export type PutMetricPolicyInput = Static<typeof PutMetricPolicyInputSchema>

export const StartAccessLoggingOutputSchema = Type.Object({}, { ref: 'StartAccessLoggingOutput' })

export type StartAccessLoggingOutput = Static<typeof StartAccessLoggingOutputSchema>

export const StartAccessLoggingInputSchema = Type.Object(
  {
    ContainerName: Type.Intersect([
      ContainerNameSchema,
      Type.Any({
        description: 'The name of the container that you want to start access logging on.',
      }),
    ]),
  },
  { ref: 'StartAccessLoggingInput' },
)

export type StartAccessLoggingInput = Static<typeof StartAccessLoggingInputSchema>

export const StopAccessLoggingOutputSchema = Type.Object({}, { ref: 'StopAccessLoggingOutput' })

export type StopAccessLoggingOutput = Static<typeof StopAccessLoggingOutputSchema>

export const StopAccessLoggingInputSchema = Type.Object(
  {
    ContainerName: Type.Intersect([
      ContainerNameSchema,
      Type.Any({
        description: 'The name of the container that you want to stop access logging on.',
      }),
    ]),
  },
  { ref: 'StopAccessLoggingInput' },
)

export type StopAccessLoggingInput = Static<typeof StopAccessLoggingInputSchema>

export const TagResourceOutputSchema = Type.Object({}, { ref: 'TagResourceOutput' })

export type TagResourceOutput = Static<typeof TagResourceOutputSchema>

export const TagResourceInputSchema = Type.Object(
  {
    Resource: Type.Intersect([
      ContainerARNSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) for the container. ' }),
    ]),
    Tags: Type.Intersect([
      TagListSchema,
      Type.Any({
        description:
          'An array of key:value pairs that you want to add to the container. You need to specify only the tags that you want to add or update. For example, suppose a container already has two tags (customer:CompanyA and priority:High). You want to change the priority tag and also add a third tag (type:Contract). For TagResource, you specify the following tags: priority:Medium, type:Contract. The result is that your container has three tags: customer:CompanyA, priority:Medium, and type:Contract.',
      }),
    ]),
  },
  { ref: 'TagResourceInput' },
)

export type TagResourceInput = Static<typeof TagResourceInputSchema>

export const UntagResourceOutputSchema = Type.Object({}, { ref: 'UntagResourceOutput' })

export type UntagResourceOutput = Static<typeof UntagResourceOutputSchema>

export const TagKeyListSchema = Type.Array(TagKeySchema, { ref: 'TagKeyList' })

export type TagKeyList = Static<typeof TagKeyListSchema>

export const UntagResourceInputSchema = Type.Object(
  {
    Resource: Type.Intersect([
      ContainerARNSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) for the container.' }),
    ]),
    TagKeys: Type.Intersect([
      TagKeyListSchema,
      Type.Any({
        description:
          'A comma-separated list of keys for tags that you want to remove from the container. For example, if your container has two tags (customer:CompanyA and priority:High) and you want to remove one of the tags (priority:High), you specify the key for the tag that you want to remove (priority).',
      }),
    ]),
  },
  { ref: 'UntagResourceInput' },
)

export type UntagResourceInput = Static<typeof UntagResourceInputSchema>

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
