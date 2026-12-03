import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const EndpointSchema = v.pipe(
  v.string(),
  v.regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export type Endpoint = v.InferOutput<typeof EndpointSchema>

export const TimeStampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type TimeStamp = v.InferOutput<typeof TimeStampSchema>

export const ContainerARNSchema = v.pipe(
  v.string(),
  v.regex(/arn:aws:mediastore:[a-z]+-[a-z]+-\d:\d{12}:container\/[\w-]{1,255}/),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type ContainerARN = v.InferOutput<typeof ContainerARNSchema>

export const ContainerNameSchema = v.pipe(
  v.string(),
  v.regex(/[\w-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export type ContainerName = v.InferOutput<typeof ContainerNameSchema>

export const ContainerStatusSchema = v.picklist(['ACTIVE', 'CREATING', 'DELETING'])

export type ContainerStatus = v.InferOutput<typeof ContainerStatusSchema>

export const ContainerAccessLoggingEnabledSchema = v.boolean()

export type ContainerAccessLoggingEnabled = v.InferOutput<
  typeof ContainerAccessLoggingEnabledSchema
>

export const ContainerSchema = v.pipe(
  v.partial(
    v.object({
      Endpoint: v.intersect([
        EndpointSchema,
        v.pipe(
          v.any(),
          v.description(
            'The DNS endpoint of the container. Use the endpoint to identify the specific container when sending requests to the data plane. The service assigns this value when the container is created. Once the value has been assigned, it does not change.',
          ),
        ),
      ]),
      CreationTime: v.intersect([
        TimeStampSchema,
        v.pipe(v.any(), v.description('Unix timestamp.')),
      ]),
      ARN: v.intersect([
        ContainerARNSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Amazon Resource Name (ARN) of the container. The ARN has the following format:</p> <p>arn:aws:&lt;region&gt;:&lt;account that owns this container&gt;:container/&lt;name of container&gt; </p> <p>For example: arn:aws:mediastore:us-west-2:111122223333:container/movies </p>',
          ),
        ),
      ]),
      Name: v.intersect([
        ContainerNameSchema,
        v.pipe(v.any(), v.description('The name of the container.')),
      ]),
      Status: v.intersect([
        ContainerStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The status of container creation or deletion. The status is one of the following: <code>CREATING</code>, <code>ACTIVE</code>, or <code>DELETING</code>. While the service is creating the container, the status is <code>CREATING</code>. When the endpoint is available, the status changes to <code>ACTIVE</code>.',
          ),
        ),
      ]),
      AccessLoggingEnabled: v.intersect([
        ContainerAccessLoggingEnabledSchema,
        v.pipe(
          v.any(),
          v.description(
            'The state of access logging on the container. This value is <code>false</code> by default, indicating that AWS Elemental MediaStore does not send access logs to Amazon CloudWatch Logs. When you enable access logging on the container, MediaStore changes this value to <code>true</code>, indicating that the service delivers access logs for objects stored in that container to CloudWatch Logs.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'This section describes operations that you can perform on an AWS Elemental MediaStore container.',
  ),
)

export type Container = v.InferOutput<typeof ContainerSchema>

export const CreateContainerOutputSchema = v.object({
  Container: v.intersect([
    ContainerSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>ContainerARN: The Amazon Resource Name (ARN) of the newly created container. The ARN has the following format: arn:aws:&lt;region&gt;:&lt;account that owns this container&gt;:container/&lt;name of container&gt;. For example: arn:aws:mediastore:us-west-2:111122223333:container/movies </p> <p>ContainerName: The container name as specified in the request.</p> <p>CreationTime: Unix time stamp.</p> <p>Status: The status of container creation or deletion. The status is one of the following: <code>CREATING</code>, <code>ACTIVE</code>, or <code>DELETING</code>. While the service is creating the container, the status is <code>CREATING</code>. When an endpoint is available, the status changes to <code>ACTIVE</code>.</p> <p>The return value does not include the container's endpoint. To make downstream requests, you must obtain this value by using <a>DescribeContainer</a> or <a>ListContainers</a>.</p>",
      ),
    ),
  ]),
})

export type CreateContainerOutput = v.InferOutput<typeof CreateContainerOutputSchema>

export const TagKeySchema = v.pipe(
  v.string(),
  v.regex(/[\p{L}\p{Z}\p{N}_.:\/=+\-@]*/u),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(
  v.string(),
  v.regex(/[\p{L}\p{Z}\p{N}_.:\/=+\-@]*/u),
  v.minCodePoints(0),
  v.maxCodePoints(256),
)

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.object({
    Key: v.intersect([
      TagKeySchema,
      v.pipe(
        v.any(),
        v.description(
          'Part of the key:value pair that defines a tag. You can use a tag key to describe a category of information, such as "customer." Tag keys are case-sensitive.',
        ),
      ),
    ]),
    Value: v.optional(
      v.intersect([
        TagValueSchema,
        v.pipe(
          v.any(),
          v.description(
            'Part of the key:value pair that defines a tag. You can use a tag value to describe a specific value within a category, such as "companyA" or "companyB." Tag values are case-sensitive.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'A collection of tags associated with a container. Each tag consists of a key:value pair, which can be anything you define. Typically, the tag key represents a category (such as "environment") and the tag value represents a specific value within that category (such as "test," "development," or "production"). You can add up to 50 tags to each container. For more information about tagging, including naming and usage conventions, see <a href="https://docs.aws.amazon.com/mediastore/latest/ug/tagging.html">Tagging Resources in MediaStore</a>.',
  ),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TagListSchema = v.pipe(v.array(TagSchema), v.minLength(1), v.maxLength(200))

export type TagList = v.InferOutput<typeof TagListSchema>

export const CreateContainerInputSchema = v.object({
  ContainerName: v.intersect([
    ContainerNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name for the container. The name must be from 1 to 255 characters. Container names must be unique to your AWS account within a specific region. As an example, you could create a container named <code>movies</code> in every region, as long as you don’t have an existing container with that name.',
      ),
    ),
  ]),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of key:value pairs that you define. These values can be anything that you want. Typically, the tag key represents a category (such as "environment") and the tag value represents a specific value within that category (such as "test," "development," or "production"). You can add up to 50 tags to each container. For more information about tagging, including naming and usage conventions, see <a href="https://docs.aws.amazon.com/mediastore/latest/ug/tagging.html">Tagging Resources in MediaStore</a>.',
        ),
      ),
    ]),
  ),
})

export type CreateContainerInput = v.InferOutput<typeof CreateContainerInputSchema>

export const ContainerInUseExceptionSchema = v.any()

export type ContainerInUseException = v.InferOutput<typeof ContainerInUseExceptionSchema>

export const LimitExceededExceptionSchema = v.any()

export type LimitExceededException = v.InferOutput<typeof LimitExceededExceptionSchema>

export const InternalServerErrorSchema = v.any()

export type InternalServerError = v.InferOutput<typeof InternalServerErrorSchema>

export const DeleteContainerOutputSchema = v.partial(v.object({}))

export type DeleteContainerOutput = v.InferOutput<typeof DeleteContainerOutputSchema>

export const DeleteContainerInputSchema = v.object({
  ContainerName: v.intersect([
    ContainerNameSchema,
    v.pipe(v.any(), v.description('The name of the container to delete. ')),
  ]),
})

export type DeleteContainerInput = v.InferOutput<typeof DeleteContainerInputSchema>

export const ContainerNotFoundExceptionSchema = v.any()

export type ContainerNotFoundException = v.InferOutput<typeof ContainerNotFoundExceptionSchema>

export const DeleteContainerPolicyOutputSchema = v.partial(v.object({}))

export type DeleteContainerPolicyOutput = v.InferOutput<typeof DeleteContainerPolicyOutputSchema>

export const DeleteContainerPolicyInputSchema = v.object({
  ContainerName: v.intersect([
    ContainerNameSchema,
    v.pipe(v.any(), v.description('The name of the container that holds the policy.')),
  ]),
})

export type DeleteContainerPolicyInput = v.InferOutput<typeof DeleteContainerPolicyInputSchema>

export const PolicyNotFoundExceptionSchema = v.any()

export type PolicyNotFoundException = v.InferOutput<typeof PolicyNotFoundExceptionSchema>

export const DeleteCorsPolicyOutputSchema = v.partial(v.object({}))

export type DeleteCorsPolicyOutput = v.InferOutput<typeof DeleteCorsPolicyOutputSchema>

export const DeleteCorsPolicyInputSchema = v.object({
  ContainerName: v.intersect([
    ContainerNameSchema,
    v.pipe(v.any(), v.description('The name of the container to remove the policy from.')),
  ]),
})

export type DeleteCorsPolicyInput = v.InferOutput<typeof DeleteCorsPolicyInputSchema>

export const CorsPolicyNotFoundExceptionSchema = v.any()

export type CorsPolicyNotFoundException = v.InferOutput<typeof CorsPolicyNotFoundExceptionSchema>

export const DeleteLifecyclePolicyOutputSchema = v.partial(v.object({}))

export type DeleteLifecyclePolicyOutput = v.InferOutput<typeof DeleteLifecyclePolicyOutputSchema>

export const DeleteLifecyclePolicyInputSchema = v.object({
  ContainerName: v.intersect([
    ContainerNameSchema,
    v.pipe(
      v.any(),
      v.description('The name of the container that holds the object lifecycle policy.'),
    ),
  ]),
})

export type DeleteLifecyclePolicyInput = v.InferOutput<typeof DeleteLifecyclePolicyInputSchema>

export const DeleteMetricPolicyOutputSchema = v.partial(v.object({}))

export type DeleteMetricPolicyOutput = v.InferOutput<typeof DeleteMetricPolicyOutputSchema>

export const DeleteMetricPolicyInputSchema = v.object({
  ContainerName: v.intersect([
    ContainerNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of the container that is associated with the metric policy that you want to delete.',
      ),
    ),
  ]),
})

export type DeleteMetricPolicyInput = v.InferOutput<typeof DeleteMetricPolicyInputSchema>

export const DescribeContainerOutputSchema = v.partial(
  v.object({
    Container: v.intersect([
      ContainerSchema,
      v.pipe(v.any(), v.description('The name of the queried container.')),
    ]),
  }),
)

export type DescribeContainerOutput = v.InferOutput<typeof DescribeContainerOutputSchema>

export const DescribeContainerInputSchema = v.partial(
  v.object({
    ContainerName: v.intersect([
      ContainerNameSchema,
      v.pipe(v.any(), v.description('The name of the container to query.')),
    ]),
  }),
)

export type DescribeContainerInput = v.InferOutput<typeof DescribeContainerInputSchema>

export const ContainerPolicySchema = v.pipe(
  v.string(),
  v.regex(/[\x00-\x7F]+/),
  v.minCodePoints(1),
  v.maxCodePoints(8192),
)

export type ContainerPolicy = v.InferOutput<typeof ContainerPolicySchema>

export const GetContainerPolicyOutputSchema = v.object({
  Policy: v.intersect([
    ContainerPolicySchema,
    v.pipe(v.any(), v.description('The contents of the access policy.')),
  ]),
})

export type GetContainerPolicyOutput = v.InferOutput<typeof GetContainerPolicyOutputSchema>

export const GetContainerPolicyInputSchema = v.object({
  ContainerName: v.intersect([
    ContainerNameSchema,
    v.pipe(v.any(), v.description('The name of the container. ')),
  ]),
})

export type GetContainerPolicyInput = v.InferOutput<typeof GetContainerPolicyInputSchema>

export const OriginSchema = v.pipe(
  v.string(),
  v.regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/),
  v.minCodePoints(1),
  v.maxCodePoints(2048),
)

export type Origin = v.InferOutput<typeof OriginSchema>

export const AllowedOriginsSchema = v.pipe(v.array(OriginSchema), v.minLength(1), v.maxLength(100))

export type AllowedOrigins = v.InferOutput<typeof AllowedOriginsSchema>

export const MethodNameSchema = v.picklist(['PUT', 'GET', 'DELETE', 'HEAD'])

export type MethodName = v.InferOutput<typeof MethodNameSchema>

export const AllowedMethodsSchema = v.pipe(
  v.array(MethodNameSchema),
  v.minLength(1),
  v.maxLength(4),
)

export type AllowedMethods = v.InferOutput<typeof AllowedMethodsSchema>

export const HeaderSchema = v.pipe(
  v.string(),
  v.regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/),
  v.minCodePoints(1),
  v.maxCodePoints(8192),
)

export type Header = v.InferOutput<typeof HeaderSchema>

export const AllowedHeadersSchema = v.pipe(v.array(HeaderSchema), v.minLength(0), v.maxLength(100))

export type AllowedHeaders = v.InferOutput<typeof AllowedHeadersSchema>

export const MaxAgeSecondsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(0),
  v.maxValue(2147483647),
)

export type MaxAgeSeconds = v.InferOutput<typeof MaxAgeSecondsSchema>

export const ExposeHeadersSchema = v.pipe(v.array(HeaderSchema), v.minLength(0), v.maxLength(100))

export type ExposeHeaders = v.InferOutput<typeof ExposeHeadersSchema>

export const CorsRuleSchema = v.pipe(
  v.object({
    AllowedOrigins: v.intersect([
      AllowedOriginsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>One or more response headers that you want users to be able to access from their applications (for example, from a JavaScript <code>XMLHttpRequest</code> object).</p> <p>Each CORS rule must have at least one <code>AllowedOrigins</code> element. The string value can include only one wildcard character (*), for example, http://*.example.com. Additionally, you can specify only one wildcard character to allow cross-origin access for all origins.</p>',
        ),
      ),
    ]),
    AllowedMethods: v.optional(
      v.intersect([
        AllowedMethodsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Identifies an HTTP method that the origin that is specified in the rule is allowed to execute.</p> <p>Each CORS rule must contain at least one <code>AllowedMethods</code> and one <code>AllowedOrigins</code> element.</p>',
          ),
        ),
      ]),
    ),
    AllowedHeaders: v.intersect([
      AllowedHeadersSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies which headers are allowed in a preflight <code>OPTIONS</code> request through the <code>Access-Control-Request-Headers</code> header. Each header name that is specified in <code>Access-Control-Request-Headers</code> must have a corresponding entry in the rule. Only the headers that were requested are sent back. </p> <p>This element can contain only one wildcard character (*).</p>',
        ),
      ),
    ]),
    MaxAgeSeconds: v.optional(
      v.intersect([
        MaxAgeSecondsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The time in seconds that your browser caches the preflight response for the specified resource.</p> <p>A CORS rule can have only one <code>MaxAgeSeconds</code> element.</p>',
          ),
        ),
      ]),
    ),
    ExposeHeaders: v.optional(
      v.intersect([
        ExposeHeadersSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>One or more headers in the response that you want users to be able to access from their applications (for example, from a JavaScript <code>XMLHttpRequest</code> object).</p> <p>This element is optional for each rule.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'A rule for a CORS policy. You can add up to 100 rules to a CORS policy. If more than one rule applies, the service uses the first applicable rule listed.',
  ),
)

export type CorsRule = v.InferOutput<typeof CorsRuleSchema>

export const CorsPolicySchema = v.pipe(
  v.pipe(v.array(CorsRuleSchema), v.minLength(1), v.maxLength(100)),
  v.description('The CORS policy of the container. '),
)

export type CorsPolicy = v.InferOutput<typeof CorsPolicySchema>

export const GetCorsPolicyOutputSchema = v.object({
  CorsPolicy: v.intersect([
    CorsPolicySchema,
    v.pipe(v.any(), v.description('The CORS policy assigned to the container.')),
  ]),
})

export type GetCorsPolicyOutput = v.InferOutput<typeof GetCorsPolicyOutputSchema>

export const GetCorsPolicyInputSchema = v.object({
  ContainerName: v.intersect([
    ContainerNameSchema,
    v.pipe(v.any(), v.description('The name of the container that the policy is assigned to.')),
  ]),
})

export type GetCorsPolicyInput = v.InferOutput<typeof GetCorsPolicyInputSchema>

export const LifecyclePolicySchema = v.pipe(
  v.string(),
  v.regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/),
  v.minCodePoints(0),
  v.maxCodePoints(8192),
)

export type LifecyclePolicy = v.InferOutput<typeof LifecyclePolicySchema>

export const GetLifecyclePolicyOutputSchema = v.object({
  LifecyclePolicy: v.intersect([
    LifecyclePolicySchema,
    v.pipe(
      v.any(),
      v.description('The object lifecycle policy that is assigned to the container.'),
    ),
  ]),
})

export type GetLifecyclePolicyOutput = v.InferOutput<typeof GetLifecyclePolicyOutputSchema>

export const GetLifecyclePolicyInputSchema = v.object({
  ContainerName: v.intersect([
    ContainerNameSchema,
    v.pipe(
      v.any(),
      v.description('The name of the container that the object lifecycle policy is assigned to.'),
    ),
  ]),
})

export type GetLifecyclePolicyInput = v.InferOutput<typeof GetLifecyclePolicyInputSchema>

export const ContainerLevelMetricsSchema = v.picklist(['ENABLED', 'DISABLED'])

export type ContainerLevelMetrics = v.InferOutput<typeof ContainerLevelMetricsSchema>

export const ObjectGroupSchema = v.pipe(
  v.string(),
  v.regex(/\/?(?:[A-Za-z0-9_=:\.\-\~\*]+\/){0,10}(?:[A-Za-z0-9_=:\.\-\~\*]+)?\/?/),
  v.minCodePoints(1),
  v.maxCodePoints(900),
)

export type ObjectGroup = v.InferOutput<typeof ObjectGroupSchema>

export const ObjectGroupNameSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9_]+/),
  v.minCodePoints(1),
  v.maxCodePoints(30),
)

export type ObjectGroupName = v.InferOutput<typeof ObjectGroupNameSchema>

export const MetricPolicyRuleSchema = v.pipe(
  v.object({
    ObjectGroup: v.intersect([
      ObjectGroupSchema,
      v.pipe(
        v.any(),
        v.description(
          'A path or file name that defines which objects to include in the group. Wildcards (*) are acceptable.',
        ),
      ),
    ]),
    ObjectGroupName: v.intersect([
      ObjectGroupNameSchema,
      v.pipe(v.any(), v.description('A name that allows you to refer to the object group.')),
    ]),
  }),
  v.description(
    'A setting that enables metrics at the object level. Each rule contains an object group and an object group name. If the policy includes the MetricPolicyRules parameter, you must include at least one rule. Each metric policy can include up to five rules by default. You can also <a href="https://console.aws.amazon.com/servicequotas/home?region=us-east-1#!/services/mediastore/quotas">request a quota increase</a> to allow up to 300 rules per policy.',
  ),
)

export type MetricPolicyRule = v.InferOutput<typeof MetricPolicyRuleSchema>

export const MetricPolicyRulesSchema = v.pipe(
  v.array(MetricPolicyRuleSchema),
  v.minLength(1),
  v.maxLength(300),
)

export type MetricPolicyRules = v.InferOutput<typeof MetricPolicyRulesSchema>

export const MetricPolicySchema = v.pipe(
  v.object({
    ContainerLevelMetrics: v.intersect([
      ContainerLevelMetricsSchema,
      v.pipe(
        v.any(),
        v.description('A setting to enable or disable metrics at the container level.'),
      ),
    ]),
    MetricPolicyRules: v.optional(
      v.intersect([
        MetricPolicyRulesSchema,
        v.pipe(
          v.any(),
          v.description(
            'A parameter that holds an array of rules that enable metrics at the object level. This parameter is optional, but if you choose to include it, you must also include at least one rule. By default, you can include up to five rules. You can also <a href="https://console.aws.amazon.com/servicequotas/home?region=us-east-1#!/services/mediastore/quotas">request a quota increase</a> to allow up to 300 rules per policy.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    '<p>The metric policy that is associated with the container. A metric policy allows AWS Elemental MediaStore to send metrics to Amazon CloudWatch. In the policy, you must indicate whether you want MediaStore to send container-level metrics. You can also include rules to define groups of objects that you want MediaStore to send object-level metrics for.</p> <p>To view examples of how to construct a metric policy for your use case, see <a href="https://docs.aws.amazon.com/mediastore/latest/ug/policies-metric-examples.html">Example Metric Policies</a>.</p>',
  ),
)

export type MetricPolicy = v.InferOutput<typeof MetricPolicySchema>

export const GetMetricPolicyOutputSchema = v.object({
  MetricPolicy: v.intersect([
    MetricPolicySchema,
    v.pipe(
      v.any(),
      v.description('The metric policy that is associated with the specific container.'),
    ),
  ]),
})

export type GetMetricPolicyOutput = v.InferOutput<typeof GetMetricPolicyOutputSchema>

export const GetMetricPolicyInputSchema = v.object({
  ContainerName: v.intersect([
    ContainerNameSchema,
    v.pipe(
      v.any(),
      v.description('The name of the container that is associated with the metric policy.'),
    ),
  ]),
})

export type GetMetricPolicyInput = v.InferOutput<typeof GetMetricPolicyInputSchema>

export const ContainerListSchema = v.array(ContainerSchema)

export type ContainerList = v.InferOutput<typeof ContainerListSchema>

export const PaginationTokenSchema = v.pipe(
  v.string(),
  v.regex(/[0-9A-Za-z=\/+]+/),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type PaginationToken = v.InferOutput<typeof PaginationTokenSchema>

export const ListContainersOutputSchema = v.object({
  Containers: v.intersect([
    ContainerListSchema,
    v.pipe(v.any(), v.description('The names of the containers.')),
  ]),
  NextToken: v.optional(
    v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          ' <code>NextToken</code> is the token to use in the next call to <code>ListContainers</code>. This token is returned only if you included the <code>MaxResults</code> tag in the original command, and only if there are still containers to return. ',
        ),
      ),
    ]),
  ),
})

export type ListContainersOutput = v.InferOutput<typeof ListContainersOutputSchema>

export const ContainerListLimitSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(100),
)

export type ContainerListLimit = v.InferOutput<typeof ContainerListLimitSchema>

export const ListContainersInputSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'Only if you used <code>MaxResults</code> in the first command, enter the token (which was included in the previous response) to obtain the next set of containers. This token is included in a response only if there actually are more containers to list.',
        ),
      ),
    ]),
    MaxResults: v.intersect([
      ContainerListLimitSchema,
      v.pipe(
        v.any(),
        v.description(
          'Enter the maximum number of containers in the response. Use from 1 to 255 characters. ',
        ),
      ),
    ]),
  }),
)

export type ListContainersInput = v.InferOutput<typeof ListContainersInputSchema>

export const ListTagsForResourceOutputSchema = v.partial(
  v.object({
    Tags: v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description('An array of key:value pairs that are assigned to the container.'),
      ),
    ]),
  }),
)

export type ListTagsForResourceOutput = v.InferOutput<typeof ListTagsForResourceOutputSchema>

export const ListTagsForResourceInputSchema = v.object({
  Resource: v.intersect([
    ContainerARNSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) for the container.')),
  ]),
})

export type ListTagsForResourceInput = v.InferOutput<typeof ListTagsForResourceInputSchema>

export const PutContainerPolicyOutputSchema = v.partial(v.object({}))

export type PutContainerPolicyOutput = v.InferOutput<typeof PutContainerPolicyOutputSchema>

export const PutContainerPolicyInputSchema = v.object({
  ContainerName: v.intersect([
    ContainerNameSchema,
    v.pipe(v.any(), v.description('The name of the container.')),
  ]),
  Policy: v.intersect([
    ContainerPolicySchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The contents of the policy, which includes the following: </p> <ul> <li> <p>One <code>Version</code> tag</p> </li> <li> <p>One <code>Statement</code> tag that contains the standard tags for the policy.</p> </li> </ul>',
      ),
    ),
  ]),
})

export type PutContainerPolicyInput = v.InferOutput<typeof PutContainerPolicyInputSchema>

export const PutCorsPolicyOutputSchema = v.partial(v.object({}))

export type PutCorsPolicyOutput = v.InferOutput<typeof PutCorsPolicyOutputSchema>

export const PutCorsPolicyInputSchema = v.object({
  ContainerName: v.intersect([
    ContainerNameSchema,
    v.pipe(
      v.any(),
      v.description('The name of the container that you want to assign the CORS policy to.'),
    ),
  ]),
  CorsPolicy: v.intersect([
    CorsPolicySchema,
    v.pipe(v.any(), v.description('The CORS policy to apply to the container. ')),
  ]),
})

export type PutCorsPolicyInput = v.InferOutput<typeof PutCorsPolicyInputSchema>

export const PutLifecyclePolicyOutputSchema = v.partial(v.object({}))

export type PutLifecyclePolicyOutput = v.InferOutput<typeof PutLifecyclePolicyOutputSchema>

export const PutLifecyclePolicyInputSchema = v.object({
  ContainerName: v.intersect([
    ContainerNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of the container that you want to assign the object lifecycle policy to.',
      ),
    ),
  ]),
  LifecyclePolicy: v.intersect([
    LifecyclePolicySchema,
    v.pipe(v.any(), v.description('The object lifecycle policy to apply to the container.')),
  ]),
})

export type PutLifecyclePolicyInput = v.InferOutput<typeof PutLifecyclePolicyInputSchema>

export const PutMetricPolicyOutputSchema = v.partial(v.object({}))

export type PutMetricPolicyOutput = v.InferOutput<typeof PutMetricPolicyOutputSchema>

export const PutMetricPolicyInputSchema = v.object({
  ContainerName: v.intersect([
    ContainerNameSchema,
    v.pipe(
      v.any(),
      v.description('The name of the container that you want to add the metric policy to.'),
    ),
  ]),
  MetricPolicy: v.intersect([
    MetricPolicySchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>The metric policy that you want to associate with the container. In the policy, you must indicate whether you want MediaStore to send container-level metrics. You can also include up to five rules to define groups of objects that you want MediaStore to send object-level metrics for. If you include rules in the policy, construct each rule with both of the following:</p> <ul> <li> <p>An object group that defines which objects to include in the group. The definition can be a path or a file name, but it can't have more than 900 characters. Valid characters are: a-z, A-Z, 0-9, _ (underscore), = (equal), : (colon), . (period), - (hyphen), ~ (tilde), / (forward slash), and * (asterisk). Wildcards (*) are acceptable.</p> </li> <li> <p>An object group name that allows you to refer to the object group. The name can't have more than 30 characters. Valid characters are: a-z, A-Z, 0-9, and _ (underscore).</p> </li> </ul>",
      ),
    ),
  ]),
})

export type PutMetricPolicyInput = v.InferOutput<typeof PutMetricPolicyInputSchema>

export const StartAccessLoggingOutputSchema = v.partial(v.object({}))

export type StartAccessLoggingOutput = v.InferOutput<typeof StartAccessLoggingOutputSchema>

export const StartAccessLoggingInputSchema = v.object({
  ContainerName: v.intersect([
    ContainerNameSchema,
    v.pipe(
      v.any(),
      v.description('The name of the container that you want to start access logging on.'),
    ),
  ]),
})

export type StartAccessLoggingInput = v.InferOutput<typeof StartAccessLoggingInputSchema>

export const StopAccessLoggingOutputSchema = v.partial(v.object({}))

export type StopAccessLoggingOutput = v.InferOutput<typeof StopAccessLoggingOutputSchema>

export const StopAccessLoggingInputSchema = v.object({
  ContainerName: v.intersect([
    ContainerNameSchema,
    v.pipe(
      v.any(),
      v.description('The name of the container that you want to stop access logging on.'),
    ),
  ]),
})

export type StopAccessLoggingInput = v.InferOutput<typeof StopAccessLoggingInputSchema>

export const TagResourceOutputSchema = v.partial(v.object({}))

export type TagResourceOutput = v.InferOutput<typeof TagResourceOutputSchema>

export const TagResourceInputSchema = v.object({
  Resource: v.intersect([
    ContainerARNSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) for the container. ')),
  ]),
  Tags: v.intersect([
    TagListSchema,
    v.pipe(
      v.any(),
      v.description(
        'An array of key:value pairs that you want to add to the container. You need to specify only the tags that you want to add or update. For example, suppose a container already has two tags (customer:CompanyA and priority:High). You want to change the priority tag and also add a third tag (type:Contract). For TagResource, you specify the following tags: priority:Medium, type:Contract. The result is that your container has three tags: customer:CompanyA, priority:Medium, and type:Contract.',
      ),
    ),
  ]),
})

export type TagResourceInput = v.InferOutput<typeof TagResourceInputSchema>

export const UntagResourceOutputSchema = v.partial(v.object({}))

export type UntagResourceOutput = v.InferOutput<typeof UntagResourceOutputSchema>

export const TagKeyListSchema = v.array(TagKeySchema)

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const UntagResourceInputSchema = v.object({
  Resource: v.intersect([
    ContainerARNSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) for the container.')),
  ]),
  TagKeys: v.intersect([
    TagKeyListSchema,
    v.pipe(
      v.any(),
      v.description(
        'A comma-separated list of keys for tags that you want to remove from the container. For example, if your container has two tags (customer:CompanyA and priority:High) and you want to remove one of the tags (priority:High), you specify the key for the tag that you want to remove (priority).',
      ),
    ),
  ]),
})

export type UntagResourceInput = v.InferOutput<typeof UntagResourceInputSchema>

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

export const postXAmzTargetMediaStore20170901CreateContainerHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('MediaStore_20170901.CreateContainer'),
  }),
  json: CreateContainerInputSchema,
  response: CreateContainerOutputSchema,
})

export const postXAmzTargetMediaStore20170901DeleteContainerHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('MediaStore_20170901.DeleteContainer'),
  }),
  json: DeleteContainerInputSchema,
  response: DeleteContainerOutputSchema,
})

export const postXAmzTargetMediaStore20170901DeleteContainerPolicyHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('MediaStore_20170901.DeleteContainerPolicy'),
  }),
  json: DeleteContainerPolicyInputSchema,
  response: DeleteContainerPolicyOutputSchema,
})

export const postXAmzTargetMediaStore20170901DeleteCorsPolicyHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('MediaStore_20170901.DeleteCorsPolicy'),
  }),
  json: DeleteCorsPolicyInputSchema,
  response: DeleteCorsPolicyOutputSchema,
})

export const postXAmzTargetMediaStore20170901DeleteLifecyclePolicyHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('MediaStore_20170901.DeleteLifecyclePolicy'),
  }),
  json: DeleteLifecyclePolicyInputSchema,
  response: DeleteLifecyclePolicyOutputSchema,
})

export const postXAmzTargetMediaStore20170901DeleteMetricPolicyHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('MediaStore_20170901.DeleteMetricPolicy'),
  }),
  json: DeleteMetricPolicyInputSchema,
  response: DeleteMetricPolicyOutputSchema,
})

export const postXAmzTargetMediaStore20170901DescribeContainerHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('MediaStore_20170901.DescribeContainer'),
  }),
  json: DescribeContainerInputSchema,
  response: DescribeContainerOutputSchema,
})

export const postXAmzTargetMediaStore20170901GetContainerPolicyHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('MediaStore_20170901.GetContainerPolicy'),
  }),
  json: GetContainerPolicyInputSchema,
  response: GetContainerPolicyOutputSchema,
})

export const postXAmzTargetMediaStore20170901GetCorsPolicyHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('MediaStore_20170901.GetCorsPolicy'),
  }),
  json: GetCorsPolicyInputSchema,
  response: GetCorsPolicyOutputSchema,
})

export const postXAmzTargetMediaStore20170901GetLifecyclePolicyHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('MediaStore_20170901.GetLifecyclePolicy'),
  }),
  json: GetLifecyclePolicyInputSchema,
  response: GetLifecyclePolicyOutputSchema,
})

export const postXAmzTargetMediaStore20170901GetMetricPolicyHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('MediaStore_20170901.GetMetricPolicy'),
  }),
  json: GetMetricPolicyInputSchema,
  response: GetMetricPolicyOutputSchema,
})

export const postXAmzTargetMediaStore20170901ListContainersHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('MediaStore_20170901.ListContainers'),
  }),
  json: ListContainersInputSchema,
  response: ListContainersOutputSchema,
})

export const postXAmzTargetMediaStore20170901ListTagsForResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('MediaStore_20170901.ListTagsForResource'),
  }),
  json: ListTagsForResourceInputSchema,
  response: ListTagsForResourceOutputSchema,
})

export const postXAmzTargetMediaStore20170901PutContainerPolicyHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('MediaStore_20170901.PutContainerPolicy'),
  }),
  json: PutContainerPolicyInputSchema,
  response: PutContainerPolicyOutputSchema,
})

export const postXAmzTargetMediaStore20170901PutCorsPolicyHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('MediaStore_20170901.PutCorsPolicy'),
  }),
  json: PutCorsPolicyInputSchema,
  response: PutCorsPolicyOutputSchema,
})

export const postXAmzTargetMediaStore20170901PutLifecyclePolicyHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('MediaStore_20170901.PutLifecyclePolicy'),
  }),
  json: PutLifecyclePolicyInputSchema,
  response: PutLifecyclePolicyOutputSchema,
})

export const postXAmzTargetMediaStore20170901PutMetricPolicyHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('MediaStore_20170901.PutMetricPolicy'),
  }),
  json: PutMetricPolicyInputSchema,
  response: PutMetricPolicyOutputSchema,
})

export const postXAmzTargetMediaStore20170901StartAccessLoggingHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('MediaStore_20170901.StartAccessLogging'),
  }),
  json: StartAccessLoggingInputSchema,
  response: StartAccessLoggingOutputSchema,
})

export const postXAmzTargetMediaStore20170901StopAccessLoggingHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('MediaStore_20170901.StopAccessLogging'),
  }),
  json: StopAccessLoggingInputSchema,
  response: StopAccessLoggingOutputSchema,
})

export const postXAmzTargetMediaStore20170901TagResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('MediaStore_20170901.TagResource'),
  }),
  json: TagResourceInputSchema,
  response: TagResourceOutputSchema,
})

export const postXAmzTargetMediaStore20170901UntagResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('MediaStore_20170901.UntagResource'),
  }),
  json: UntagResourceInputSchema,
  response: UntagResourceOutputSchema,
})
