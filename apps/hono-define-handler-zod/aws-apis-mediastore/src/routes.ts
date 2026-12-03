import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const EndpointSchema = z
  .string()
  .regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/)
  .min(1)
  .max(255)

export type Endpoint = z.infer<typeof EndpointSchema>

export const TimeStampSchema = z.iso.datetime({ offset: true })

export type TimeStamp = z.infer<typeof TimeStampSchema>

export const ContainerARNSchema = z
  .string()
  .regex(/arn:aws:mediastore:[a-z]+-[a-z]+-\d:\d{12}:container\/[\w-]{1,255}/)
  .min(1)
  .max(1024)

export type ContainerARN = z.infer<typeof ContainerARNSchema>

export const ContainerNameSchema = z
  .string()
  .regex(/[\w-]+/)
  .min(1)
  .max(255)

export type ContainerName = z.infer<typeof ContainerNameSchema>

export const ContainerStatusSchema = z.enum(['ACTIVE', 'CREATING', 'DELETING'])

export type ContainerStatus = z.infer<typeof ContainerStatusSchema>

export const ContainerAccessLoggingEnabledSchema = z.boolean()

export type ContainerAccessLoggingEnabled = z.infer<typeof ContainerAccessLoggingEnabledSchema>

export const ContainerSchema = z
  .object({
    Endpoint: z
      .intersection(
        EndpointSchema,
        z
          .any()
          .meta({
            description:
              'The DNS endpoint of the container. Use the endpoint to identify the specific container when sending requests to the data plane. The service assigns this value when the container is created. Once the value has been assigned, it does not change.',
          }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(TimeStampSchema, z.any().meta({ description: 'Unix timestamp.' }))
      .exactOptional(),
    ARN: z
      .intersection(
        ContainerARNSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Amazon Resource Name (ARN) of the container. The ARN has the following format:</p> <p>arn:aws:&lt;region&gt;:&lt;account that owns this container&gt;:container/&lt;name of container&gt; </p> <p>For example: arn:aws:mediastore:us-west-2:111122223333:container/movies </p>',
          }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        ContainerNameSchema,
        z.any().meta({ description: 'The name of the container.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        ContainerStatusSchema,
        z
          .any()
          .meta({
            description:
              'The status of container creation or deletion. The status is one of the following: <code>CREATING</code>, <code>ACTIVE</code>, or <code>DELETING</code>. While the service is creating the container, the status is <code>CREATING</code>. When the endpoint is available, the status changes to <code>ACTIVE</code>.',
          }),
      )
      .exactOptional(),
    AccessLoggingEnabled: z
      .intersection(
        ContainerAccessLoggingEnabledSchema,
        z
          .any()
          .meta({
            description:
              'The state of access logging on the container. This value is <code>false</code> by default, indicating that AWS Elemental MediaStore does not send access logs to Amazon CloudWatch Logs. When you enable access logging on the container, MediaStore changes this value to <code>true</code>, indicating that the service delivers access logs for objects stored in that container to CloudWatch Logs.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'This section describes operations that you can perform on an AWS Elemental MediaStore container.',
  })

export type Container = z.infer<typeof ContainerSchema>

export const CreateContainerOutputSchema = z.object({
  Container: z.intersection(
    ContainerSchema,
    z
      .any()
      .meta({
        description:
          "<p>ContainerARN: The Amazon Resource Name (ARN) of the newly created container. The ARN has the following format: arn:aws:&lt;region&gt;:&lt;account that owns this container&gt;:container/&lt;name of container&gt;. For example: arn:aws:mediastore:us-west-2:111122223333:container/movies </p> <p>ContainerName: The container name as specified in the request.</p> <p>CreationTime: Unix time stamp.</p> <p>Status: The status of container creation or deletion. The status is one of the following: <code>CREATING</code>, <code>ACTIVE</code>, or <code>DELETING</code>. While the service is creating the container, the status is <code>CREATING</code>. When an endpoint is available, the status changes to <code>ACTIVE</code>.</p> <p>The return value does not include the container's endpoint. To make downstream requests, you must obtain this value by using <a>DescribeContainer</a> or <a>ListContainers</a>.</p>",
      }),
  ),
})

export type CreateContainerOutput = z.infer<typeof CreateContainerOutputSchema>

export const TagKeySchema = z
  .string()
  .regex(/[\p{L}\p{Z}\p{N}_.:\/=+\-@]*/u)
  .min(1)
  .max(128)

export type TagKey = z.infer<typeof TagKeySchema>

export const TagValueSchema = z
  .string()
  .regex(/[\p{L}\p{Z}\p{N}_.:\/=+\-@]*/u)
  .min(0)
  .max(256)

export type TagValue = z.infer<typeof TagValueSchema>

export const TagSchema = z
  .object({
    Key: z.intersection(
      TagKeySchema,
      z
        .any()
        .meta({
          description:
            'Part of the key:value pair that defines a tag. You can use a tag key to describe a category of information, such as "customer." Tag keys are case-sensitive.',
        }),
    ),
    Value: z
      .intersection(
        TagValueSchema,
        z
          .any()
          .meta({
            description:
              'Part of the key:value pair that defines a tag. You can use a tag value to describe a specific value within a category, such as "companyA" or "companyB." Tag values are case-sensitive.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A collection of tags associated with a container. Each tag consists of a key:value pair, which can be anything you define. Typically, the tag key represents a category (such as "environment") and the tag value represents a specific value within that category (such as "test," "development," or "production"). You can add up to 50 tags to each container. For more information about tagging, including naming and usage conventions, see <a href="https://docs.aws.amazon.com/mediastore/latest/ug/tagging.html">Tagging Resources in MediaStore</a>.',
  })

export type Tag = z.infer<typeof TagSchema>

export const TagListSchema = z.array(TagSchema).min(1).max(200)

export type TagList = z.infer<typeof TagListSchema>

export const CreateContainerInputSchema = z.object({
  ContainerName: z.intersection(
    ContainerNameSchema,
    z
      .any()
      .meta({
        description:
          'The name for the container. The name must be from 1 to 255 characters. Container names must be unique to your AWS account within a specific region. As an example, you could create a container named <code>movies</code> in every region, as long as you don’t have an existing container with that name.',
      }),
  ),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            'An array of key:value pairs that you define. These values can be anything that you want. Typically, the tag key represents a category (such as "environment") and the tag value represents a specific value within that category (such as "test," "development," or "production"). You can add up to 50 tags to each container. For more information about tagging, including naming and usage conventions, see <a href="https://docs.aws.amazon.com/mediastore/latest/ug/tagging.html">Tagging Resources in MediaStore</a>.',
        }),
    )
    .exactOptional(),
})

export type CreateContainerInput = z.infer<typeof CreateContainerInputSchema>

export const ContainerInUseExceptionSchema = z.any()

export type ContainerInUseException = z.infer<typeof ContainerInUseExceptionSchema>

export const LimitExceededExceptionSchema = z.any()

export type LimitExceededException = z.infer<typeof LimitExceededExceptionSchema>

export const InternalServerErrorSchema = z.any()

export type InternalServerError = z.infer<typeof InternalServerErrorSchema>

export const DeleteContainerOutputSchema = z.object({})

export type DeleteContainerOutput = z.infer<typeof DeleteContainerOutputSchema>

export const DeleteContainerInputSchema = z.object({
  ContainerName: z.intersection(
    ContainerNameSchema,
    z.any().meta({ description: 'The name of the container to delete. ' }),
  ),
})

export type DeleteContainerInput = z.infer<typeof DeleteContainerInputSchema>

export const ContainerNotFoundExceptionSchema = z.any()

export type ContainerNotFoundException = z.infer<typeof ContainerNotFoundExceptionSchema>

export const DeleteContainerPolicyOutputSchema = z.object({})

export type DeleteContainerPolicyOutput = z.infer<typeof DeleteContainerPolicyOutputSchema>

export const DeleteContainerPolicyInputSchema = z.object({
  ContainerName: z.intersection(
    ContainerNameSchema,
    z.any().meta({ description: 'The name of the container that holds the policy.' }),
  ),
})

export type DeleteContainerPolicyInput = z.infer<typeof DeleteContainerPolicyInputSchema>

export const PolicyNotFoundExceptionSchema = z.any()

export type PolicyNotFoundException = z.infer<typeof PolicyNotFoundExceptionSchema>

export const DeleteCorsPolicyOutputSchema = z.object({})

export type DeleteCorsPolicyOutput = z.infer<typeof DeleteCorsPolicyOutputSchema>

export const DeleteCorsPolicyInputSchema = z.object({
  ContainerName: z.intersection(
    ContainerNameSchema,
    z.any().meta({ description: 'The name of the container to remove the policy from.' }),
  ),
})

export type DeleteCorsPolicyInput = z.infer<typeof DeleteCorsPolicyInputSchema>

export const CorsPolicyNotFoundExceptionSchema = z.any()

export type CorsPolicyNotFoundException = z.infer<typeof CorsPolicyNotFoundExceptionSchema>

export const DeleteLifecyclePolicyOutputSchema = z.object({})

export type DeleteLifecyclePolicyOutput = z.infer<typeof DeleteLifecyclePolicyOutputSchema>

export const DeleteLifecyclePolicyInputSchema = z.object({
  ContainerName: z.intersection(
    ContainerNameSchema,
    z
      .any()
      .meta({ description: 'The name of the container that holds the object lifecycle policy.' }),
  ),
})

export type DeleteLifecyclePolicyInput = z.infer<typeof DeleteLifecyclePolicyInputSchema>

export const DeleteMetricPolicyOutputSchema = z.object({})

export type DeleteMetricPolicyOutput = z.infer<typeof DeleteMetricPolicyOutputSchema>

export const DeleteMetricPolicyInputSchema = z.object({
  ContainerName: z.intersection(
    ContainerNameSchema,
    z
      .any()
      .meta({
        description:
          'The name of the container that is associated with the metric policy that you want to delete.',
      }),
  ),
})

export type DeleteMetricPolicyInput = z.infer<typeof DeleteMetricPolicyInputSchema>

export const DescribeContainerOutputSchema = z.object({
  Container: z
    .intersection(
      ContainerSchema,
      z.any().meta({ description: 'The name of the queried container.' }),
    )
    .exactOptional(),
})

export type DescribeContainerOutput = z.infer<typeof DescribeContainerOutputSchema>

export const DescribeContainerInputSchema = z.object({
  ContainerName: z
    .intersection(
      ContainerNameSchema,
      z.any().meta({ description: 'The name of the container to query.' }),
    )
    .exactOptional(),
})

export type DescribeContainerInput = z.infer<typeof DescribeContainerInputSchema>

export const ContainerPolicySchema = z
  .string()
  .regex(/[\x00-\x7F]+/)
  .min(1)
  .max(8192)

export type ContainerPolicy = z.infer<typeof ContainerPolicySchema>

export const GetContainerPolicyOutputSchema = z.object({
  Policy: z.intersection(
    ContainerPolicySchema,
    z.any().meta({ description: 'The contents of the access policy.' }),
  ),
})

export type GetContainerPolicyOutput = z.infer<typeof GetContainerPolicyOutputSchema>

export const GetContainerPolicyInputSchema = z.object({
  ContainerName: z.intersection(
    ContainerNameSchema,
    z.any().meta({ description: 'The name of the container. ' }),
  ),
})

export type GetContainerPolicyInput = z.infer<typeof GetContainerPolicyInputSchema>

export const OriginSchema = z
  .string()
  .regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/)
  .min(1)
  .max(2048)

export type Origin = z.infer<typeof OriginSchema>

export const AllowedOriginsSchema = z.array(OriginSchema).min(1).max(100)

export type AllowedOrigins = z.infer<typeof AllowedOriginsSchema>

export const MethodNameSchema = z.enum(['PUT', 'GET', 'DELETE', 'HEAD'])

export type MethodName = z.infer<typeof MethodNameSchema>

export const AllowedMethodsSchema = z.array(MethodNameSchema).min(1).max(4)

export type AllowedMethods = z.infer<typeof AllowedMethodsSchema>

export const HeaderSchema = z
  .string()
  .regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/)
  .min(1)
  .max(8192)

export type Header = z.infer<typeof HeaderSchema>

export const AllowedHeadersSchema = z.array(HeaderSchema).min(0).max(100)

export type AllowedHeaders = z.infer<typeof AllowedHeadersSchema>

export const MaxAgeSecondsSchema = z.int().min(0).max(2147483647)

export type MaxAgeSeconds = z.infer<typeof MaxAgeSecondsSchema>

export const ExposeHeadersSchema = z.array(HeaderSchema).min(0).max(100)

export type ExposeHeaders = z.infer<typeof ExposeHeadersSchema>

export const CorsRuleSchema = z
  .object({
    AllowedOrigins: z.intersection(
      AllowedOriginsSchema,
      z
        .any()
        .meta({
          description:
            '<p>One or more response headers that you want users to be able to access from their applications (for example, from a JavaScript <code>XMLHttpRequest</code> object).</p> <p>Each CORS rule must have at least one <code>AllowedOrigins</code> element. The string value can include only one wildcard character (*), for example, http://*.example.com. Additionally, you can specify only one wildcard character to allow cross-origin access for all origins.</p>',
        }),
    ),
    AllowedMethods: z
      .intersection(
        AllowedMethodsSchema,
        z
          .any()
          .meta({
            description:
              '<p>Identifies an HTTP method that the origin that is specified in the rule is allowed to execute.</p> <p>Each CORS rule must contain at least one <code>AllowedMethods</code> and one <code>AllowedOrigins</code> element.</p>',
          }),
      )
      .exactOptional(),
    AllowedHeaders: z.intersection(
      AllowedHeadersSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies which headers are allowed in a preflight <code>OPTIONS</code> request through the <code>Access-Control-Request-Headers</code> header. Each header name that is specified in <code>Access-Control-Request-Headers</code> must have a corresponding entry in the rule. Only the headers that were requested are sent back. </p> <p>This element can contain only one wildcard character (*).</p>',
        }),
    ),
    MaxAgeSeconds: z
      .intersection(
        MaxAgeSecondsSchema,
        z
          .any()
          .meta({
            description:
              '<p>The time in seconds that your browser caches the preflight response for the specified resource.</p> <p>A CORS rule can have only one <code>MaxAgeSeconds</code> element.</p>',
          }),
      )
      .exactOptional(),
    ExposeHeaders: z
      .intersection(
        ExposeHeadersSchema,
        z
          .any()
          .meta({
            description:
              '<p>One or more headers in the response that you want users to be able to access from their applications (for example, from a JavaScript <code>XMLHttpRequest</code> object).</p> <p>This element is optional for each rule.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A rule for a CORS policy. You can add up to 100 rules to a CORS policy. If more than one rule applies, the service uses the first applicable rule listed.',
  })

export type CorsRule = z.infer<typeof CorsRuleSchema>

export const CorsPolicySchema = z
  .array(CorsRuleSchema)
  .min(1)
  .max(100)
  .meta({ description: 'The CORS policy of the container. ' })

export type CorsPolicy = z.infer<typeof CorsPolicySchema>

export const GetCorsPolicyOutputSchema = z.object({
  CorsPolicy: z.intersection(
    CorsPolicySchema,
    z.any().meta({ description: 'The CORS policy assigned to the container.' }),
  ),
})

export type GetCorsPolicyOutput = z.infer<typeof GetCorsPolicyOutputSchema>

export const GetCorsPolicyInputSchema = z.object({
  ContainerName: z.intersection(
    ContainerNameSchema,
    z.any().meta({ description: 'The name of the container that the policy is assigned to.' }),
  ),
})

export type GetCorsPolicyInput = z.infer<typeof GetCorsPolicyInputSchema>

export const LifecyclePolicySchema = z
  .string()
  .regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/)
  .min(0)
  .max(8192)

export type LifecyclePolicy = z.infer<typeof LifecyclePolicySchema>

export const GetLifecyclePolicyOutputSchema = z.object({
  LifecyclePolicy: z.intersection(
    LifecyclePolicySchema,
    z.any().meta({ description: 'The object lifecycle policy that is assigned to the container.' }),
  ),
})

export type GetLifecyclePolicyOutput = z.infer<typeof GetLifecyclePolicyOutputSchema>

export const GetLifecyclePolicyInputSchema = z.object({
  ContainerName: z.intersection(
    ContainerNameSchema,
    z
      .any()
      .meta({
        description: 'The name of the container that the object lifecycle policy is assigned to.',
      }),
  ),
})

export type GetLifecyclePolicyInput = z.infer<typeof GetLifecyclePolicyInputSchema>

export const ContainerLevelMetricsSchema = z.enum(['ENABLED', 'DISABLED'])

export type ContainerLevelMetrics = z.infer<typeof ContainerLevelMetricsSchema>

export const ObjectGroupSchema = z
  .string()
  .regex(/\/?(?:[A-Za-z0-9_=:\.\-\~\*]+\/){0,10}(?:[A-Za-z0-9_=:\.\-\~\*]+)?\/?/)
  .min(1)
  .max(900)

export type ObjectGroup = z.infer<typeof ObjectGroupSchema>

export const ObjectGroupNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9_]+/)
  .min(1)
  .max(30)

export type ObjectGroupName = z.infer<typeof ObjectGroupNameSchema>

export const MetricPolicyRuleSchema = z
  .object({
    ObjectGroup: z.intersection(
      ObjectGroupSchema,
      z
        .any()
        .meta({
          description:
            'A path or file name that defines which objects to include in the group. Wildcards (*) are acceptable.',
        }),
    ),
    ObjectGroupName: z.intersection(
      ObjectGroupNameSchema,
      z.any().meta({ description: 'A name that allows you to refer to the object group.' }),
    ),
  })
  .meta({
    description:
      'A setting that enables metrics at the object level. Each rule contains an object group and an object group name. If the policy includes the MetricPolicyRules parameter, you must include at least one rule. Each metric policy can include up to five rules by default. You can also <a href="https://console.aws.amazon.com/servicequotas/home?region=us-east-1#!/services/mediastore/quotas">request a quota increase</a> to allow up to 300 rules per policy.',
  })

export type MetricPolicyRule = z.infer<typeof MetricPolicyRuleSchema>

export const MetricPolicyRulesSchema = z.array(MetricPolicyRuleSchema).min(1).max(300)

export type MetricPolicyRules = z.infer<typeof MetricPolicyRulesSchema>

export const MetricPolicySchema = z
  .object({
    ContainerLevelMetrics: z.intersection(
      ContainerLevelMetricsSchema,
      z
        .any()
        .meta({ description: 'A setting to enable or disable metrics at the container level.' }),
    ),
    MetricPolicyRules: z
      .intersection(
        MetricPolicyRulesSchema,
        z
          .any()
          .meta({
            description:
              'A parameter that holds an array of rules that enable metrics at the object level. This parameter is optional, but if you choose to include it, you must also include at least one rule. By default, you can include up to five rules. You can also <a href="https://console.aws.amazon.com/servicequotas/home?region=us-east-1#!/services/mediastore/quotas">request a quota increase</a> to allow up to 300 rules per policy.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The metric policy that is associated with the container. A metric policy allows AWS Elemental MediaStore to send metrics to Amazon CloudWatch. In the policy, you must indicate whether you want MediaStore to send container-level metrics. You can also include rules to define groups of objects that you want MediaStore to send object-level metrics for.</p> <p>To view examples of how to construct a metric policy for your use case, see <a href="https://docs.aws.amazon.com/mediastore/latest/ug/policies-metric-examples.html">Example Metric Policies</a>.</p>',
  })

export type MetricPolicy = z.infer<typeof MetricPolicySchema>

export const GetMetricPolicyOutputSchema = z.object({
  MetricPolicy: z.intersection(
    MetricPolicySchema,
    z
      .any()
      .meta({ description: 'The metric policy that is associated with the specific container.' }),
  ),
})

export type GetMetricPolicyOutput = z.infer<typeof GetMetricPolicyOutputSchema>

export const GetMetricPolicyInputSchema = z.object({
  ContainerName: z.intersection(
    ContainerNameSchema,
    z
      .any()
      .meta({
        description: 'The name of the container that is associated with the metric policy.',
      }),
  ),
})

export type GetMetricPolicyInput = z.infer<typeof GetMetricPolicyInputSchema>

export const ContainerListSchema = z.array(ContainerSchema)

export type ContainerList = z.infer<typeof ContainerListSchema>

export const PaginationTokenSchema = z
  .string()
  .regex(/[0-9A-Za-z=\/+]+/)
  .min(1)
  .max(1024)

export type PaginationToken = z.infer<typeof PaginationTokenSchema>

export const ListContainersOutputSchema = z.object({
  Containers: z.intersection(
    ContainerListSchema,
    z.any().meta({ description: 'The names of the containers.' }),
  ),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            ' <code>NextToken</code> is the token to use in the next call to <code>ListContainers</code>. This token is returned only if you included the <code>MaxResults</code> tag in the original command, and only if there are still containers to return. ',
        }),
    )
    .exactOptional(),
})

export type ListContainersOutput = z.infer<typeof ListContainersOutputSchema>

export const ContainerListLimitSchema = z.int().min(1).max(100)

export type ContainerListLimit = z.infer<typeof ContainerListLimitSchema>

export const ListContainersInputSchema = z.object({
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'Only if you used <code>MaxResults</code> in the first command, enter the token (which was included in the previous response) to obtain the next set of containers. This token is included in a response only if there actually are more containers to list.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      ContainerListLimitSchema,
      z
        .any()
        .meta({
          description:
            'Enter the maximum number of containers in the response. Use from 1 to 255 characters. ',
        }),
    )
    .exactOptional(),
})

export type ListContainersInput = z.infer<typeof ListContainersInputSchema>

export const ListTagsForResourceOutputSchema = z.object({
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({ description: 'An array of key:value pairs that are assigned to the container.' }),
    )
    .exactOptional(),
})

export type ListTagsForResourceOutput = z.infer<typeof ListTagsForResourceOutputSchema>

export const ListTagsForResourceInputSchema = z.object({
  Resource: z.intersection(
    ContainerARNSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) for the container.' }),
  ),
})

export type ListTagsForResourceInput = z.infer<typeof ListTagsForResourceInputSchema>

export const PutContainerPolicyOutputSchema = z.object({})

export type PutContainerPolicyOutput = z.infer<typeof PutContainerPolicyOutputSchema>

export const PutContainerPolicyInputSchema = z.object({
  ContainerName: z.intersection(
    ContainerNameSchema,
    z.any().meta({ description: 'The name of the container.' }),
  ),
  Policy: z.intersection(
    ContainerPolicySchema,
    z
      .any()
      .meta({
        description:
          '<p>The contents of the policy, which includes the following: </p> <ul> <li> <p>One <code>Version</code> tag</p> </li> <li> <p>One <code>Statement</code> tag that contains the standard tags for the policy.</p> </li> </ul>',
      }),
  ),
})

export type PutContainerPolicyInput = z.infer<typeof PutContainerPolicyInputSchema>

export const PutCorsPolicyOutputSchema = z.object({})

export type PutCorsPolicyOutput = z.infer<typeof PutCorsPolicyOutputSchema>

export const PutCorsPolicyInputSchema = z.object({
  ContainerName: z.intersection(
    ContainerNameSchema,
    z
      .any()
      .meta({
        description: 'The name of the container that you want to assign the CORS policy to.',
      }),
  ),
  CorsPolicy: z.intersection(
    CorsPolicySchema,
    z.any().meta({ description: 'The CORS policy to apply to the container. ' }),
  ),
})

export type PutCorsPolicyInput = z.infer<typeof PutCorsPolicyInputSchema>

export const PutLifecyclePolicyOutputSchema = z.object({})

export type PutLifecyclePolicyOutput = z.infer<typeof PutLifecyclePolicyOutputSchema>

export const PutLifecyclePolicyInputSchema = z.object({
  ContainerName: z.intersection(
    ContainerNameSchema,
    z
      .any()
      .meta({
        description:
          'The name of the container that you want to assign the object lifecycle policy to.',
      }),
  ),
  LifecyclePolicy: z.intersection(
    LifecyclePolicySchema,
    z.any().meta({ description: 'The object lifecycle policy to apply to the container.' }),
  ),
})

export type PutLifecyclePolicyInput = z.infer<typeof PutLifecyclePolicyInputSchema>

export const PutMetricPolicyOutputSchema = z.object({})

export type PutMetricPolicyOutput = z.infer<typeof PutMetricPolicyOutputSchema>

export const PutMetricPolicyInputSchema = z.object({
  ContainerName: z.intersection(
    ContainerNameSchema,
    z
      .any()
      .meta({
        description: 'The name of the container that you want to add the metric policy to.',
      }),
  ),
  MetricPolicy: z.intersection(
    MetricPolicySchema,
    z
      .any()
      .meta({
        description:
          "<p>The metric policy that you want to associate with the container. In the policy, you must indicate whether you want MediaStore to send container-level metrics. You can also include up to five rules to define groups of objects that you want MediaStore to send object-level metrics for. If you include rules in the policy, construct each rule with both of the following:</p> <ul> <li> <p>An object group that defines which objects to include in the group. The definition can be a path or a file name, but it can't have more than 900 characters. Valid characters are: a-z, A-Z, 0-9, _ (underscore), = (equal), : (colon), . (period), - (hyphen), ~ (tilde), / (forward slash), and * (asterisk). Wildcards (*) are acceptable.</p> </li> <li> <p>An object group name that allows you to refer to the object group. The name can't have more than 30 characters. Valid characters are: a-z, A-Z, 0-9, and _ (underscore).</p> </li> </ul>",
      }),
  ),
})

export type PutMetricPolicyInput = z.infer<typeof PutMetricPolicyInputSchema>

export const StartAccessLoggingOutputSchema = z.object({})

export type StartAccessLoggingOutput = z.infer<typeof StartAccessLoggingOutputSchema>

export const StartAccessLoggingInputSchema = z.object({
  ContainerName: z.intersection(
    ContainerNameSchema,
    z
      .any()
      .meta({ description: 'The name of the container that you want to start access logging on.' }),
  ),
})

export type StartAccessLoggingInput = z.infer<typeof StartAccessLoggingInputSchema>

export const StopAccessLoggingOutputSchema = z.object({})

export type StopAccessLoggingOutput = z.infer<typeof StopAccessLoggingOutputSchema>

export const StopAccessLoggingInputSchema = z.object({
  ContainerName: z.intersection(
    ContainerNameSchema,
    z
      .any()
      .meta({ description: 'The name of the container that you want to stop access logging on.' }),
  ),
})

export type StopAccessLoggingInput = z.infer<typeof StopAccessLoggingInputSchema>

export const TagResourceOutputSchema = z.object({})

export type TagResourceOutput = z.infer<typeof TagResourceOutputSchema>

export const TagResourceInputSchema = z.object({
  Resource: z.intersection(
    ContainerARNSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) for the container. ' }),
  ),
  Tags: z.intersection(
    TagListSchema,
    z
      .any()
      .meta({
        description:
          'An array of key:value pairs that you want to add to the container. You need to specify only the tags that you want to add or update. For example, suppose a container already has two tags (customer:CompanyA and priority:High). You want to change the priority tag and also add a third tag (type:Contract). For TagResource, you specify the following tags: priority:Medium, type:Contract. The result is that your container has three tags: customer:CompanyA, priority:Medium, and type:Contract.',
      }),
  ),
})

export type TagResourceInput = z.infer<typeof TagResourceInputSchema>

export const UntagResourceOutputSchema = z.object({})

export type UntagResourceOutput = z.infer<typeof UntagResourceOutputSchema>

export const TagKeyListSchema = z.array(TagKeySchema)

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const UntagResourceInputSchema = z.object({
  Resource: z.intersection(
    ContainerARNSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) for the container.' }),
  ),
  TagKeys: z.intersection(
    TagKeyListSchema,
    z
      .any()
      .meta({
        description:
          'A comma-separated list of keys for tags that you want to remove from the container. For example, if your container has two tags (customer:CompanyA and priority:High) and you want to remove one of the tags (priority:High), you specify the key for the tag that you want to remove (priority).',
      }),
  ),
})

export type UntagResourceInput = z.infer<typeof UntagResourceInputSchema>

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

export const postXAmzTargetMediaStore20170901CreateContainerHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('MediaStore_20170901.CreateContainer'),
  }),
  json: CreateContainerInputSchema,
  response: CreateContainerOutputSchema,
})

export const postXAmzTargetMediaStore20170901DeleteContainerHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('MediaStore_20170901.DeleteContainer'),
  }),
  json: DeleteContainerInputSchema,
  response: DeleteContainerOutputSchema,
})

export const postXAmzTargetMediaStore20170901DeleteContainerPolicyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('MediaStore_20170901.DeleteContainerPolicy'),
  }),
  json: DeleteContainerPolicyInputSchema,
  response: DeleteContainerPolicyOutputSchema,
})

export const postXAmzTargetMediaStore20170901DeleteCorsPolicyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('MediaStore_20170901.DeleteCorsPolicy'),
  }),
  json: DeleteCorsPolicyInputSchema,
  response: DeleteCorsPolicyOutputSchema,
})

export const postXAmzTargetMediaStore20170901DeleteLifecyclePolicyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('MediaStore_20170901.DeleteLifecyclePolicy'),
  }),
  json: DeleteLifecyclePolicyInputSchema,
  response: DeleteLifecyclePolicyOutputSchema,
})

export const postXAmzTargetMediaStore20170901DeleteMetricPolicyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('MediaStore_20170901.DeleteMetricPolicy'),
  }),
  json: DeleteMetricPolicyInputSchema,
  response: DeleteMetricPolicyOutputSchema,
})

export const postXAmzTargetMediaStore20170901DescribeContainerHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('MediaStore_20170901.DescribeContainer'),
  }),
  json: DescribeContainerInputSchema,
  response: DescribeContainerOutputSchema,
})

export const postXAmzTargetMediaStore20170901GetContainerPolicyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('MediaStore_20170901.GetContainerPolicy'),
  }),
  json: GetContainerPolicyInputSchema,
  response: GetContainerPolicyOutputSchema,
})

export const postXAmzTargetMediaStore20170901GetCorsPolicyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('MediaStore_20170901.GetCorsPolicy'),
  }),
  json: GetCorsPolicyInputSchema,
  response: GetCorsPolicyOutputSchema,
})

export const postXAmzTargetMediaStore20170901GetLifecyclePolicyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('MediaStore_20170901.GetLifecyclePolicy'),
  }),
  json: GetLifecyclePolicyInputSchema,
  response: GetLifecyclePolicyOutputSchema,
})

export const postXAmzTargetMediaStore20170901GetMetricPolicyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('MediaStore_20170901.GetMetricPolicy'),
  }),
  json: GetMetricPolicyInputSchema,
  response: GetMetricPolicyOutputSchema,
})

export const postXAmzTargetMediaStore20170901ListContainersHandler = defineHandler({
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
    'x-amz-target': z.literal('MediaStore_20170901.ListContainers'),
  }),
  json: ListContainersInputSchema,
  response: ListContainersOutputSchema,
})

export const postXAmzTargetMediaStore20170901ListTagsForResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('MediaStore_20170901.ListTagsForResource'),
  }),
  json: ListTagsForResourceInputSchema,
  response: ListTagsForResourceOutputSchema,
})

export const postXAmzTargetMediaStore20170901PutContainerPolicyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('MediaStore_20170901.PutContainerPolicy'),
  }),
  json: PutContainerPolicyInputSchema,
  response: PutContainerPolicyOutputSchema,
})

export const postXAmzTargetMediaStore20170901PutCorsPolicyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('MediaStore_20170901.PutCorsPolicy'),
  }),
  json: PutCorsPolicyInputSchema,
  response: PutCorsPolicyOutputSchema,
})

export const postXAmzTargetMediaStore20170901PutLifecyclePolicyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('MediaStore_20170901.PutLifecyclePolicy'),
  }),
  json: PutLifecyclePolicyInputSchema,
  response: PutLifecyclePolicyOutputSchema,
})

export const postXAmzTargetMediaStore20170901PutMetricPolicyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('MediaStore_20170901.PutMetricPolicy'),
  }),
  json: PutMetricPolicyInputSchema,
  response: PutMetricPolicyOutputSchema,
})

export const postXAmzTargetMediaStore20170901StartAccessLoggingHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('MediaStore_20170901.StartAccessLogging'),
  }),
  json: StartAccessLoggingInputSchema,
  response: StartAccessLoggingOutputSchema,
})

export const postXAmzTargetMediaStore20170901StopAccessLoggingHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('MediaStore_20170901.StopAccessLogging'),
  }),
  json: StopAccessLoggingInputSchema,
  response: StopAccessLoggingOutputSchema,
})

export const postXAmzTargetMediaStore20170901TagResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('MediaStore_20170901.TagResource'),
  }),
  json: TagResourceInputSchema,
  response: TagResourceOutputSchema,
})

export const postXAmzTargetMediaStore20170901UntagResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('MediaStore_20170901.UntagResource'),
  }),
  json: UntagResourceInputSchema,
  response: UntagResourceOutputSchema,
})
