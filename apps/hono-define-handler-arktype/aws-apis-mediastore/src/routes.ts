import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const EndpointSchema = type('string')
  .and(/[\u0009\u000A\u000D\u0020-\u00FF]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type Endpoint = typeof EndpointSchema.infer

export const TimeStampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type TimeStamp = typeof TimeStampSchema.infer

export const ContainerARNSchema = type('string')
  .and(/arn:aws:mediastore:[a-z]+-[a-z]+-\d:\d{12}:container\/[\w-]{1,255}/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type ContainerARN = typeof ContainerARNSchema.infer

export const ContainerNameSchema = type('string')
  .and(/[\w-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type ContainerName = typeof ContainerNameSchema.infer

export const ContainerStatusSchema = type("'ACTIVE' | 'CREATING' | 'DELETING'")

export type ContainerStatus = typeof ContainerStatusSchema.infer

export const ContainerAccessLoggingEnabledSchema = type('boolean')

export type ContainerAccessLoggingEnabled = typeof ContainerAccessLoggingEnabledSchema.infer

export const ContainerSchema = type({
  'Endpoint?': type(EndpointSchema).and(
    type('unknown').describe(
      'The DNS endpoint of the container. Use the endpoint to identify the specific container when sending requests to the data plane. The service assigns this value when the container is created. Once the value has been assigned, it does not change.',
    ),
  ),
  'CreationTime?': type(TimeStampSchema).and(type('unknown').describe('Unix timestamp.')),
  'ARN?': type(ContainerARNSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the container. The ARN has the following format:</p> <p>arn:aws:&lt;region&gt;:&lt;account that owns this container&gt;:container/&lt;name of container&gt; </p> <p>For example: arn:aws:mediastore:us-west-2:111122223333:container/movies </p>',
    ),
  ),
  'Name?': type(ContainerNameSchema).and(type('unknown').describe('The name of the container.')),
  'Status?': type(ContainerStatusSchema).and(
    type('unknown').describe(
      'The status of container creation or deletion. The status is one of the following: <code>CREATING</code>, <code>ACTIVE</code>, or <code>DELETING</code>. While the service is creating the container, the status is <code>CREATING</code>. When the endpoint is available, the status changes to <code>ACTIVE</code>.',
    ),
  ),
  'AccessLoggingEnabled?': type(ContainerAccessLoggingEnabledSchema).and(
    type('unknown').describe(
      'The state of access logging on the container. This value is <code>false</code> by default, indicating that AWS Elemental MediaStore does not send access logs to Amazon CloudWatch Logs. When you enable access logging on the container, MediaStore changes this value to <code>true</code>, indicating that the service delivers access logs for objects stored in that container to CloudWatch Logs.',
    ),
  ),
}).describe(
  'This section describes operations that you can perform on an AWS Elemental MediaStore container.',
)

export type Container = typeof ContainerSchema.infer

export const CreateContainerOutputSchema = type({
  Container: type(ContainerSchema).and(
    type('unknown').describe(
      "<p>ContainerARN: The Amazon Resource Name (ARN) of the newly created container. The ARN has the following format: arn:aws:&lt;region&gt;:&lt;account that owns this container&gt;:container/&lt;name of container&gt;. For example: arn:aws:mediastore:us-west-2:111122223333:container/movies </p> <p>ContainerName: The container name as specified in the request.</p> <p>CreationTime: Unix time stamp.</p> <p>Status: The status of container creation or deletion. The status is one of the following: <code>CREATING</code>, <code>ACTIVE</code>, or <code>DELETING</code>. While the service is creating the container, the status is <code>CREATING</code>. When an endpoint is available, the status changes to <code>ACTIVE</code>.</p> <p>The return value does not include the container's endpoint. To make downstream requests, you must obtain this value by using <a>DescribeContainer</a> or <a>ListContainers</a>.</p>",
    ),
  ),
})

export type CreateContainerOutput = typeof CreateContainerOutputSchema.infer

export const TagKeySchema = type('string')
  .and(/[\p{L}\p{Z}\p{N}_.:\/=+\-@]*/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKey = typeof TagKeySchema.infer

export const TagValueSchema = type('string')
  .and(/[\p{L}\p{Z}\p{N}_.:\/=+\-@]*/u)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagValue = typeof TagValueSchema.infer

export const TagSchema = type({
  Key: type(TagKeySchema).and(
    type('unknown').describe(
      'Part of the key:value pair that defines a tag. You can use a tag key to describe a category of information, such as "customer." Tag keys are case-sensitive.',
    ),
  ),
  'Value?': type(TagValueSchema).and(
    type('unknown').describe(
      'Part of the key:value pair that defines a tag. You can use a tag value to describe a specific value within a category, such as "companyA" or "companyB." Tag values are case-sensitive.',
    ),
  ),
}).describe(
  'A collection of tags associated with a container. Each tag consists of a key:value pair, which can be anything you define. Typically, the tag key represents a category (such as "environment") and the tag value represents a specific value within that category (such as "test," "development," or "production"). You can add up to 50 tags to each container. For more information about tagging, including naming and usage conventions, see <a href="https://docs.aws.amazon.com/mediastore/latest/ug/tagging.html">Tagging Resources in MediaStore</a>.',
)

export type Tag = typeof TagSchema.infer

export const TagListSchema = type(type(TagSchema).array()).and(type('1 <= unknown[] <= 200'))

export type TagList = typeof TagListSchema.infer

export const CreateContainerInputSchema = type({
  ContainerName: type(ContainerNameSchema).and(
    type('unknown').describe(
      'The name for the container. The name must be from 1 to 255 characters. Container names must be unique to your AWS account within a specific region. As an example, you could create a container named <code>movies</code> in every region, as long as you don’t have an existing container with that name.',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'An array of key:value pairs that you define. These values can be anything that you want. Typically, the tag key represents a category (such as "environment") and the tag value represents a specific value within that category (such as "test," "development," or "production"). You can add up to 50 tags to each container. For more information about tagging, including naming and usage conventions, see <a href="https://docs.aws.amazon.com/mediastore/latest/ug/tagging.html">Tagging Resources in MediaStore</a>.',
    ),
  ),
})

export type CreateContainerInput = typeof CreateContainerInputSchema.infer

export const ContainerInUseExceptionSchema = type('unknown')

export type ContainerInUseException = typeof ContainerInUseExceptionSchema.infer

export const LimitExceededExceptionSchema = type('unknown')

export type LimitExceededException = typeof LimitExceededExceptionSchema.infer

export const InternalServerErrorSchema = type('unknown')

export type InternalServerError = typeof InternalServerErrorSchema.infer

export const DeleteContainerOutputSchema = type({})

export type DeleteContainerOutput = typeof DeleteContainerOutputSchema.infer

export const DeleteContainerInputSchema = type({
  ContainerName: type(ContainerNameSchema).and(
    type('unknown').describe('The name of the container to delete. '),
  ),
})

export type DeleteContainerInput = typeof DeleteContainerInputSchema.infer

export const ContainerNotFoundExceptionSchema = type('unknown')

export type ContainerNotFoundException = typeof ContainerNotFoundExceptionSchema.infer

export const DeleteContainerPolicyOutputSchema = type({})

export type DeleteContainerPolicyOutput = typeof DeleteContainerPolicyOutputSchema.infer

export const DeleteContainerPolicyInputSchema = type({
  ContainerName: type(ContainerNameSchema).and(
    type('unknown').describe('The name of the container that holds the policy.'),
  ),
})

export type DeleteContainerPolicyInput = typeof DeleteContainerPolicyInputSchema.infer

export const PolicyNotFoundExceptionSchema = type('unknown')

export type PolicyNotFoundException = typeof PolicyNotFoundExceptionSchema.infer

export const DeleteCorsPolicyOutputSchema = type({})

export type DeleteCorsPolicyOutput = typeof DeleteCorsPolicyOutputSchema.infer

export const DeleteCorsPolicyInputSchema = type({
  ContainerName: type(ContainerNameSchema).and(
    type('unknown').describe('The name of the container to remove the policy from.'),
  ),
})

export type DeleteCorsPolicyInput = typeof DeleteCorsPolicyInputSchema.infer

export const CorsPolicyNotFoundExceptionSchema = type('unknown')

export type CorsPolicyNotFoundException = typeof CorsPolicyNotFoundExceptionSchema.infer

export const DeleteLifecyclePolicyOutputSchema = type({})

export type DeleteLifecyclePolicyOutput = typeof DeleteLifecyclePolicyOutputSchema.infer

export const DeleteLifecyclePolicyInputSchema = type({
  ContainerName: type(ContainerNameSchema).and(
    type('unknown').describe('The name of the container that holds the object lifecycle policy.'),
  ),
})

export type DeleteLifecyclePolicyInput = typeof DeleteLifecyclePolicyInputSchema.infer

export const DeleteMetricPolicyOutputSchema = type({})

export type DeleteMetricPolicyOutput = typeof DeleteMetricPolicyOutputSchema.infer

export const DeleteMetricPolicyInputSchema = type({
  ContainerName: type(ContainerNameSchema).and(
    type('unknown').describe(
      'The name of the container that is associated with the metric policy that you want to delete.',
    ),
  ),
})

export type DeleteMetricPolicyInput = typeof DeleteMetricPolicyInputSchema.infer

export const DescribeContainerOutputSchema = type({
  'Container?': type(ContainerSchema).and(
    type('unknown').describe('The name of the queried container.'),
  ),
})

export type DescribeContainerOutput = typeof DescribeContainerOutputSchema.infer

export const DescribeContainerInputSchema = type({
  'ContainerName?': type(ContainerNameSchema).and(
    type('unknown').describe('The name of the container to query.'),
  ),
})

export type DescribeContainerInput = typeof DescribeContainerInputSchema.infer

export const ContainerPolicySchema = type('string')
  .and(/[\x00-\x7F]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 8192 || ctx.mustBe('at most 8192 characters'))

export type ContainerPolicy = typeof ContainerPolicySchema.infer

export const GetContainerPolicyOutputSchema = type({
  Policy: type(ContainerPolicySchema).and(
    type('unknown').describe('The contents of the access policy.'),
  ),
})

export type GetContainerPolicyOutput = typeof GetContainerPolicyOutputSchema.infer

export const GetContainerPolicyInputSchema = type({
  ContainerName: type(ContainerNameSchema).and(
    type('unknown').describe('The name of the container. '),
  ),
})

export type GetContainerPolicyInput = typeof GetContainerPolicyInputSchema.infer

export const OriginSchema = type('string')
  .and(/[\u0009\u000A\u000D\u0020-\u00FF]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type Origin = typeof OriginSchema.infer

export const AllowedOriginsSchema = type(type(OriginSchema).array()).and(
  type('1 <= unknown[] <= 100'),
)

export type AllowedOrigins = typeof AllowedOriginsSchema.infer

export const MethodNameSchema = type("'PUT' | 'GET' | 'DELETE' | 'HEAD'")

export type MethodName = typeof MethodNameSchema.infer

export const AllowedMethodsSchema = type(type(MethodNameSchema).array()).and(
  type('1 <= unknown[] <= 4'),
)

export type AllowedMethods = typeof AllowedMethodsSchema.infer

export const HeaderSchema = type('string')
  .and(/[\u0009\u000A\u000D\u0020-\u00FF]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 8192 || ctx.mustBe('at most 8192 characters'))

export type Header = typeof HeaderSchema.infer

export const AllowedHeadersSchema = type(type(HeaderSchema).array()).and(
  type('0 <= unknown[] <= 100'),
)

export type AllowedHeaders = typeof AllowedHeadersSchema.infer

export const MaxAgeSecondsSchema = type('number.integer >= 0 & number.integer <= 2147483647')

export type MaxAgeSeconds = typeof MaxAgeSecondsSchema.infer

export const ExposeHeadersSchema = type(type(HeaderSchema).array()).and(
  type('0 <= unknown[] <= 100'),
)

export type ExposeHeaders = typeof ExposeHeadersSchema.infer

export const CorsRuleSchema = type({
  AllowedOrigins: type(AllowedOriginsSchema).and(
    type('unknown').describe(
      '<p>One or more response headers that you want users to be able to access from their applications (for example, from a JavaScript <code>XMLHttpRequest</code> object).</p> <p>Each CORS rule must have at least one <code>AllowedOrigins</code> element. The string value can include only one wildcard character (*), for example, http://*.example.com. Additionally, you can specify only one wildcard character to allow cross-origin access for all origins.</p>',
    ),
  ),
  'AllowedMethods?': type(AllowedMethodsSchema).and(
    type('unknown').describe(
      '<p>Identifies an HTTP method that the origin that is specified in the rule is allowed to execute.</p> <p>Each CORS rule must contain at least one <code>AllowedMethods</code> and one <code>AllowedOrigins</code> element.</p>',
    ),
  ),
  AllowedHeaders: type(AllowedHeadersSchema).and(
    type('unknown').describe(
      '<p>Specifies which headers are allowed in a preflight <code>OPTIONS</code> request through the <code>Access-Control-Request-Headers</code> header. Each header name that is specified in <code>Access-Control-Request-Headers</code> must have a corresponding entry in the rule. Only the headers that were requested are sent back. </p> <p>This element can contain only one wildcard character (*).</p>',
    ),
  ),
  'MaxAgeSeconds?': type(MaxAgeSecondsSchema).and(
    type('unknown').describe(
      '<p>The time in seconds that your browser caches the preflight response for the specified resource.</p> <p>A CORS rule can have only one <code>MaxAgeSeconds</code> element.</p>',
    ),
  ),
  'ExposeHeaders?': type(ExposeHeadersSchema).and(
    type('unknown').describe(
      '<p>One or more headers in the response that you want users to be able to access from their applications (for example, from a JavaScript <code>XMLHttpRequest</code> object).</p> <p>This element is optional for each rule.</p>',
    ),
  ),
}).describe(
  'A rule for a CORS policy. You can add up to 100 rules to a CORS policy. If more than one rule applies, the service uses the first applicable rule listed.',
)

export type CorsRule = typeof CorsRuleSchema.infer

export const CorsPolicySchema = type(type(CorsRuleSchema).array())
  .and(type('1 <= unknown[] <= 100'))
  .describe('The CORS policy of the container. ')

export type CorsPolicy = typeof CorsPolicySchema.infer

export const GetCorsPolicyOutputSchema = type({
  CorsPolicy: type(CorsPolicySchema).and(
    type('unknown').describe('The CORS policy assigned to the container.'),
  ),
})

export type GetCorsPolicyOutput = typeof GetCorsPolicyOutputSchema.infer

export const GetCorsPolicyInputSchema = type({
  ContainerName: type(ContainerNameSchema).and(
    type('unknown').describe('The name of the container that the policy is assigned to.'),
  ),
})

export type GetCorsPolicyInput = typeof GetCorsPolicyInputSchema.infer

export const LifecyclePolicySchema = type('string')
  .and(/[\u0009\u000A\u000D\u0020-\u00FF]+/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 8192 || ctx.mustBe('at most 8192 characters'))

export type LifecyclePolicy = typeof LifecyclePolicySchema.infer

export const GetLifecyclePolicyOutputSchema = type({
  LifecyclePolicy: type(LifecyclePolicySchema).and(
    type('unknown').describe('The object lifecycle policy that is assigned to the container.'),
  ),
})

export type GetLifecyclePolicyOutput = typeof GetLifecyclePolicyOutputSchema.infer

export const GetLifecyclePolicyInputSchema = type({
  ContainerName: type(ContainerNameSchema).and(
    type('unknown').describe(
      'The name of the container that the object lifecycle policy is assigned to.',
    ),
  ),
})

export type GetLifecyclePolicyInput = typeof GetLifecyclePolicyInputSchema.infer

export const ContainerLevelMetricsSchema = type("'ENABLED' | 'DISABLED'")

export type ContainerLevelMetrics = typeof ContainerLevelMetricsSchema.infer

export const ObjectGroupSchema = type('string')
  .and(/\/?(?:[A-Za-z0-9_=:\.\-\~\*]+\/){0,10}(?:[A-Za-z0-9_=:\.\-\~\*]+)?\/?/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 900 || ctx.mustBe('at most 900 characters'))

export type ObjectGroup = typeof ObjectGroupSchema.infer

export const ObjectGroupNameSchema = type('string')
  .and(/[a-zA-Z0-9_]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))

export type ObjectGroupName = typeof ObjectGroupNameSchema.infer

export const MetricPolicyRuleSchema = type({
  ObjectGroup: type(ObjectGroupSchema).and(
    type('unknown').describe(
      'A path or file name that defines which objects to include in the group. Wildcards (*) are acceptable.',
    ),
  ),
  ObjectGroupName: type(ObjectGroupNameSchema).and(
    type('unknown').describe('A name that allows you to refer to the object group.'),
  ),
}).describe(
  'A setting that enables metrics at the object level. Each rule contains an object group and an object group name. If the policy includes the MetricPolicyRules parameter, you must include at least one rule. Each metric policy can include up to five rules by default. You can also <a href="https://console.aws.amazon.com/servicequotas/home?region=us-east-1#!/services/mediastore/quotas">request a quota increase</a> to allow up to 300 rules per policy.',
)

export type MetricPolicyRule = typeof MetricPolicyRuleSchema.infer

export const MetricPolicyRulesSchema = type(type(MetricPolicyRuleSchema).array()).and(
  type('1 <= unknown[] <= 300'),
)

export type MetricPolicyRules = typeof MetricPolicyRulesSchema.infer

export const MetricPolicySchema = type({
  ContainerLevelMetrics: type(ContainerLevelMetricsSchema).and(
    type('unknown').describe('A setting to enable or disable metrics at the container level.'),
  ),
  'MetricPolicyRules?': type(MetricPolicyRulesSchema).and(
    type('unknown').describe(
      'A parameter that holds an array of rules that enable metrics at the object level. This parameter is optional, but if you choose to include it, you must also include at least one rule. By default, you can include up to five rules. You can also <a href="https://console.aws.amazon.com/servicequotas/home?region=us-east-1#!/services/mediastore/quotas">request a quota increase</a> to allow up to 300 rules per policy.',
    ),
  ),
}).describe(
  '<p>The metric policy that is associated with the container. A metric policy allows AWS Elemental MediaStore to send metrics to Amazon CloudWatch. In the policy, you must indicate whether you want MediaStore to send container-level metrics. You can also include rules to define groups of objects that you want MediaStore to send object-level metrics for.</p> <p>To view examples of how to construct a metric policy for your use case, see <a href="https://docs.aws.amazon.com/mediastore/latest/ug/policies-metric-examples.html">Example Metric Policies</a>.</p>',
)

export type MetricPolicy = typeof MetricPolicySchema.infer

export const GetMetricPolicyOutputSchema = type({
  MetricPolicy: type(MetricPolicySchema).and(
    type('unknown').describe('The metric policy that is associated with the specific container.'),
  ),
})

export type GetMetricPolicyOutput = typeof GetMetricPolicyOutputSchema.infer

export const GetMetricPolicyInputSchema = type({
  ContainerName: type(ContainerNameSchema).and(
    type('unknown').describe(
      'The name of the container that is associated with the metric policy.',
    ),
  ),
})

export type GetMetricPolicyInput = typeof GetMetricPolicyInputSchema.infer

export const ContainerListSchema = type(ContainerSchema).array()

export type ContainerList = typeof ContainerListSchema.infer

export const PaginationTokenSchema = type('string')
  .and(/[0-9A-Za-z=\/+]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type PaginationToken = typeof PaginationTokenSchema.infer

export const ListContainersOutputSchema = type({
  Containers: type(ContainerListSchema).and(
    type('unknown').describe('The names of the containers.'),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      ' <code>NextToken</code> is the token to use in the next call to <code>ListContainers</code>. This token is returned only if you included the <code>MaxResults</code> tag in the original command, and only if there are still containers to return. ',
    ),
  ),
})

export type ListContainersOutput = typeof ListContainersOutputSchema.infer

export const ContainerListLimitSchema = type('number.integer >= 1 & number.integer <= 100')

export type ContainerListLimit = typeof ContainerListLimitSchema.infer

export const ListContainersInputSchema = type({
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'Only if you used <code>MaxResults</code> in the first command, enter the token (which was included in the previous response) to obtain the next set of containers. This token is included in a response only if there actually are more containers to list.',
    ),
  ),
  'MaxResults?': type(ContainerListLimitSchema).and(
    type('unknown').describe(
      'Enter the maximum number of containers in the response. Use from 1 to 255 characters. ',
    ),
  ),
})

export type ListContainersInput = typeof ListContainersInputSchema.infer

export const ListTagsForResourceOutputSchema = type({
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('An array of key:value pairs that are assigned to the container.'),
  ),
})

export type ListTagsForResourceOutput = typeof ListTagsForResourceOutputSchema.infer

export const ListTagsForResourceInputSchema = type({
  Resource: type(ContainerARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the container.'),
  ),
})

export type ListTagsForResourceInput = typeof ListTagsForResourceInputSchema.infer

export const PutContainerPolicyOutputSchema = type({})

export type PutContainerPolicyOutput = typeof PutContainerPolicyOutputSchema.infer

export const PutContainerPolicyInputSchema = type({
  ContainerName: type(ContainerNameSchema).and(
    type('unknown').describe('The name of the container.'),
  ),
  Policy: type(ContainerPolicySchema).and(
    type('unknown').describe(
      '<p>The contents of the policy, which includes the following: </p> <ul> <li> <p>One <code>Version</code> tag</p> </li> <li> <p>One <code>Statement</code> tag that contains the standard tags for the policy.</p> </li> </ul>',
    ),
  ),
})

export type PutContainerPolicyInput = typeof PutContainerPolicyInputSchema.infer

export const PutCorsPolicyOutputSchema = type({})

export type PutCorsPolicyOutput = typeof PutCorsPolicyOutputSchema.infer

export const PutCorsPolicyInputSchema = type({
  ContainerName: type(ContainerNameSchema).and(
    type('unknown').describe(
      'The name of the container that you want to assign the CORS policy to.',
    ),
  ),
  CorsPolicy: type(CorsPolicySchema).and(
    type('unknown').describe('The CORS policy to apply to the container. '),
  ),
})

export type PutCorsPolicyInput = typeof PutCorsPolicyInputSchema.infer

export const PutLifecyclePolicyOutputSchema = type({})

export type PutLifecyclePolicyOutput = typeof PutLifecyclePolicyOutputSchema.infer

export const PutLifecyclePolicyInputSchema = type({
  ContainerName: type(ContainerNameSchema).and(
    type('unknown').describe(
      'The name of the container that you want to assign the object lifecycle policy to.',
    ),
  ),
  LifecyclePolicy: type(LifecyclePolicySchema).and(
    type('unknown').describe('The object lifecycle policy to apply to the container.'),
  ),
})

export type PutLifecyclePolicyInput = typeof PutLifecyclePolicyInputSchema.infer

export const PutMetricPolicyOutputSchema = type({})

export type PutMetricPolicyOutput = typeof PutMetricPolicyOutputSchema.infer

export const PutMetricPolicyInputSchema = type({
  ContainerName: type(ContainerNameSchema).and(
    type('unknown').describe(
      'The name of the container that you want to add the metric policy to.',
    ),
  ),
  MetricPolicy: type(MetricPolicySchema).and(
    type('unknown').describe(
      "<p>The metric policy that you want to associate with the container. In the policy, you must indicate whether you want MediaStore to send container-level metrics. You can also include up to five rules to define groups of objects that you want MediaStore to send object-level metrics for. If you include rules in the policy, construct each rule with both of the following:</p> <ul> <li> <p>An object group that defines which objects to include in the group. The definition can be a path or a file name, but it can't have more than 900 characters. Valid characters are: a-z, A-Z, 0-9, _ (underscore), = (equal), : (colon), . (period), - (hyphen), ~ (tilde), / (forward slash), and * (asterisk). Wildcards (*) are acceptable.</p> </li> <li> <p>An object group name that allows you to refer to the object group. The name can't have more than 30 characters. Valid characters are: a-z, A-Z, 0-9, and _ (underscore).</p> </li> </ul>",
    ),
  ),
})

export type PutMetricPolicyInput = typeof PutMetricPolicyInputSchema.infer

export const StartAccessLoggingOutputSchema = type({})

export type StartAccessLoggingOutput = typeof StartAccessLoggingOutputSchema.infer

export const StartAccessLoggingInputSchema = type({
  ContainerName: type(ContainerNameSchema).and(
    type('unknown').describe('The name of the container that you want to start access logging on.'),
  ),
})

export type StartAccessLoggingInput = typeof StartAccessLoggingInputSchema.infer

export const StopAccessLoggingOutputSchema = type({})

export type StopAccessLoggingOutput = typeof StopAccessLoggingOutputSchema.infer

export const StopAccessLoggingInputSchema = type({
  ContainerName: type(ContainerNameSchema).and(
    type('unknown').describe('The name of the container that you want to stop access logging on.'),
  ),
})

export type StopAccessLoggingInput = typeof StopAccessLoggingInputSchema.infer

export const TagResourceOutputSchema = type({})

export type TagResourceOutput = typeof TagResourceOutputSchema.infer

export const TagResourceInputSchema = type({
  Resource: type(ContainerARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the container. '),
  ),
  Tags: type(TagListSchema).and(
    type('unknown').describe(
      'An array of key:value pairs that you want to add to the container. You need to specify only the tags that you want to add or update. For example, suppose a container already has two tags (customer:CompanyA and priority:High). You want to change the priority tag and also add a third tag (type:Contract). For TagResource, you specify the following tags: priority:Medium, type:Contract. The result is that your container has three tags: customer:CompanyA, priority:Medium, and type:Contract.',
    ),
  ),
})

export type TagResourceInput = typeof TagResourceInputSchema.infer

export const UntagResourceOutputSchema = type({})

export type UntagResourceOutput = typeof UntagResourceOutputSchema.infer

export const TagKeyListSchema = type(TagKeySchema).array()

export type TagKeyList = typeof TagKeyListSchema.infer

export const UntagResourceInputSchema = type({
  Resource: type(ContainerARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the container.'),
  ),
  TagKeys: type(TagKeyListSchema).and(
    type('unknown').describe(
      'A comma-separated list of keys for tags that you want to remove from the container. For example, if your container has two tags (customer:CompanyA and priority:High) and you want to remove one of the tags (priority:High), you specify the key for the tag that you want to remove (priority).',
    ),
  ),
})

export type UntagResourceInput = typeof UntagResourceInputSchema.infer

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

export const postXAmzTargetMediaStore20170901CreateContainerHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'MediaStore_20170901.CreateContainer'",
    })['~standard'],
  },
  json: { '~standard': CreateContainerInputSchema['~standard'] },
  response: { '~standard': CreateContainerOutputSchema['~standard'] },
})

export const postXAmzTargetMediaStore20170901DeleteContainerHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'MediaStore_20170901.DeleteContainer'",
    })['~standard'],
  },
  json: { '~standard': DeleteContainerInputSchema['~standard'] },
  response: { '~standard': DeleteContainerOutputSchema['~standard'] },
})

export const postXAmzTargetMediaStore20170901DeleteContainerPolicyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'MediaStore_20170901.DeleteContainerPolicy'",
    })['~standard'],
  },
  json: { '~standard': DeleteContainerPolicyInputSchema['~standard'] },
  response: { '~standard': DeleteContainerPolicyOutputSchema['~standard'] },
})

export const postXAmzTargetMediaStore20170901DeleteCorsPolicyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'MediaStore_20170901.DeleteCorsPolicy'",
    })['~standard'],
  },
  json: { '~standard': DeleteCorsPolicyInputSchema['~standard'] },
  response: { '~standard': DeleteCorsPolicyOutputSchema['~standard'] },
})

export const postXAmzTargetMediaStore20170901DeleteLifecyclePolicyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'MediaStore_20170901.DeleteLifecyclePolicy'",
    })['~standard'],
  },
  json: { '~standard': DeleteLifecyclePolicyInputSchema['~standard'] },
  response: { '~standard': DeleteLifecyclePolicyOutputSchema['~standard'] },
})

export const postXAmzTargetMediaStore20170901DeleteMetricPolicyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'MediaStore_20170901.DeleteMetricPolicy'",
    })['~standard'],
  },
  json: { '~standard': DeleteMetricPolicyInputSchema['~standard'] },
  response: { '~standard': DeleteMetricPolicyOutputSchema['~standard'] },
})

export const postXAmzTargetMediaStore20170901DescribeContainerHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'MediaStore_20170901.DescribeContainer'",
    })['~standard'],
  },
  json: { '~standard': DescribeContainerInputSchema['~standard'] },
  response: { '~standard': DescribeContainerOutputSchema['~standard'] },
})

export const postXAmzTargetMediaStore20170901GetContainerPolicyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'MediaStore_20170901.GetContainerPolicy'",
    })['~standard'],
  },
  json: { '~standard': GetContainerPolicyInputSchema['~standard'] },
  response: { '~standard': GetContainerPolicyOutputSchema['~standard'] },
})

export const postXAmzTargetMediaStore20170901GetCorsPolicyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'MediaStore_20170901.GetCorsPolicy'",
    })['~standard'],
  },
  json: { '~standard': GetCorsPolicyInputSchema['~standard'] },
  response: { '~standard': GetCorsPolicyOutputSchema['~standard'] },
})

export const postXAmzTargetMediaStore20170901GetLifecyclePolicyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'MediaStore_20170901.GetLifecyclePolicy'",
    })['~standard'],
  },
  json: { '~standard': GetLifecyclePolicyInputSchema['~standard'] },
  response: { '~standard': GetLifecyclePolicyOutputSchema['~standard'] },
})

export const postXAmzTargetMediaStore20170901GetMetricPolicyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'MediaStore_20170901.GetMetricPolicy'",
    })['~standard'],
  },
  json: { '~standard': GetMetricPolicyInputSchema['~standard'] },
  response: { '~standard': GetMetricPolicyOutputSchema['~standard'] },
})

export const postXAmzTargetMediaStore20170901ListContainersHandler = defineHandler({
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
      'x-amz-target': "'MediaStore_20170901.ListContainers'",
    })['~standard'],
  },
  json: { '~standard': ListContainersInputSchema['~standard'] },
  response: { '~standard': ListContainersOutputSchema['~standard'] },
})

export const postXAmzTargetMediaStore20170901ListTagsForResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'MediaStore_20170901.ListTagsForResource'",
    })['~standard'],
  },
  json: { '~standard': ListTagsForResourceInputSchema['~standard'] },
  response: { '~standard': ListTagsForResourceOutputSchema['~standard'] },
})

export const postXAmzTargetMediaStore20170901PutContainerPolicyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'MediaStore_20170901.PutContainerPolicy'",
    })['~standard'],
  },
  json: { '~standard': PutContainerPolicyInputSchema['~standard'] },
  response: { '~standard': PutContainerPolicyOutputSchema['~standard'] },
})

export const postXAmzTargetMediaStore20170901PutCorsPolicyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'MediaStore_20170901.PutCorsPolicy'",
    })['~standard'],
  },
  json: { '~standard': PutCorsPolicyInputSchema['~standard'] },
  response: { '~standard': PutCorsPolicyOutputSchema['~standard'] },
})

export const postXAmzTargetMediaStore20170901PutLifecyclePolicyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'MediaStore_20170901.PutLifecyclePolicy'",
    })['~standard'],
  },
  json: { '~standard': PutLifecyclePolicyInputSchema['~standard'] },
  response: { '~standard': PutLifecyclePolicyOutputSchema['~standard'] },
})

export const postXAmzTargetMediaStore20170901PutMetricPolicyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'MediaStore_20170901.PutMetricPolicy'",
    })['~standard'],
  },
  json: { '~standard': PutMetricPolicyInputSchema['~standard'] },
  response: { '~standard': PutMetricPolicyOutputSchema['~standard'] },
})

export const postXAmzTargetMediaStore20170901StartAccessLoggingHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'MediaStore_20170901.StartAccessLogging'",
    })['~standard'],
  },
  json: { '~standard': StartAccessLoggingInputSchema['~standard'] },
  response: { '~standard': StartAccessLoggingOutputSchema['~standard'] },
})

export const postXAmzTargetMediaStore20170901StopAccessLoggingHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'MediaStore_20170901.StopAccessLogging'",
    })['~standard'],
  },
  json: { '~standard': StopAccessLoggingInputSchema['~standard'] },
  response: { '~standard': StopAccessLoggingOutputSchema['~standard'] },
})

export const postXAmzTargetMediaStore20170901TagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'MediaStore_20170901.TagResource'",
    })['~standard'],
  },
  json: { '~standard': TagResourceInputSchema['~standard'] },
  response: { '~standard': TagResourceOutputSchema['~standard'] },
})

export const postXAmzTargetMediaStore20170901UntagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'MediaStore_20170901.UntagResource'",
    })['~standard'],
  },
  json: { '~standard': UntagResourceInputSchema['~standard'] },
  response: { '~standard': UntagResourceOutputSchema['~standard'] },
})
