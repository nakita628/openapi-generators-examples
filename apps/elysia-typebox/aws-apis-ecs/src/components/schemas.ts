import { t } from 'elysia'

export const StringSchema = t.String()

export const CapacityProviderStatusSchema = t.UnionEnum(['ACTIVE', 'INACTIVE'], {
  default: undefined,
})

export const ManagedScalingStatusSchema = t.UnionEnum(['ENABLED', 'DISABLED'], {
  default: undefined,
})

export const ManagedScalingTargetCapacitySchema = t.Integer({ minimum: 1, maximum: 100 })

export const ManagedScalingStepSizeSchema = t.Integer({ minimum: 1, maximum: 10000 })

export const ManagedScalingInstanceWarmupPeriodSchema = t.Integer({ minimum: 0, maximum: 10000 })

export const ManagedScalingSchema = t.Object(
  {
    status: t.Optional(t.Intersect([ManagedScalingStatusSchema, t.Unknown()])),
    targetCapacity: t.Optional(t.Intersect([ManagedScalingTargetCapacitySchema, t.Unknown()])),
    minimumScalingStepSize: t.Optional(t.Intersect([ManagedScalingStepSizeSchema, t.Unknown()])),
    maximumScalingStepSize: t.Optional(t.Intersect([ManagedScalingStepSizeSchema, t.Unknown()])),
    instanceWarmupPeriod: t.Optional(
      t.Intersect([ManagedScalingInstanceWarmupPeriodSchema, t.Unknown()]),
    ),
  },
  {
    description:
      '<p>The managed scaling settings for the Auto Scaling group capacity provider.</p> <p>When managed scaling is turned on, Amazon ECS manages the scale-in and scale-out actions of the Auto Scaling group. Amazon ECS manages a target tracking scaling policy using an Amazon ECS managed CloudWatch metric with the specified <code>targetCapacity</code> value as the target value for the metric. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/asg-capacity-providers.html#asg-capacity-providers-managed-scaling">Using managed scaling</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <p>If managed scaling is off, the user must manage the scaling of the Auto Scaling group.</p>',
  },
)

export const ManagedTerminationProtectionSchema = t.UnionEnum(['ENABLED', 'DISABLED'], {
  default: undefined,
})

export const AutoScalingGroupProviderSchema = t.Object(
  {
    autoScalingGroupArn: t.Intersect([StringSchema, t.Unknown()]),
    managedScaling: t.Optional(t.Intersect([ManagedScalingSchema, t.Unknown()])),
    managedTerminationProtection: t.Optional(
      t.Intersect([ManagedTerminationProtectionSchema, t.Unknown()]),
    ),
  },
  { description: 'The details of the Auto Scaling group for the capacity provider.' },
)

export const CapacityProviderUpdateStatusSchema = t.UnionEnum(
  [
    'DELETE_IN_PROGRESS',
    'DELETE_COMPLETE',
    'DELETE_FAILED',
    'UPDATE_IN_PROGRESS',
    'UPDATE_COMPLETE',
    'UPDATE_FAILED',
  ],
  { default: undefined },
)

export const TagKeySchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 128,
})

export const TagValueSchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 0,
  maxLength: 256,
})

export const TagSchema = t.Object(
  {
    key: t.Optional(t.Intersect([TagKeySchema, t.Unknown()])),
    value: t.Optional(t.Intersect([TagValueSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The metadata that you apply to a resource to help you categorize and organize them. Each tag consists of a key and an optional value. You define them.</p> <p>The following basic restrictions apply to tags:</p> <ul> <li> <p>Maximum number of tags per resource - 50</p> </li> <li> <p>For each resource, each tag key must be unique, and each tag key can have only one value.</p> </li> <li> <p>Maximum key length - 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length - 256 Unicode characters in UTF-8</p> </li> <li> <p>If your tagging schema is used across multiple services and resources, remember that other services may have restrictions on allowed characters. Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following characters: + - = . _ : / @.</p> </li> <li> <p>Tag keys and values are case-sensitive.</p> </li> <li> <p>Do not use <code>aws:</code>, <code>AWS:</code>, or any upper or lowercase combination of such as a prefix for either keys or values as it is reserved for Amazon Web Services use. You cannot edit or delete tag keys or values with this prefix. Tags with this prefix do not count against your tags per resource limit.</p> </li> </ul>',
  },
)

export const TagsSchema = t.Array(TagSchema, { minItems: 0, maxItems: 50 })

export const CapacityProviderSchema = t.Object(
  {
    capacityProviderArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([CapacityProviderStatusSchema, t.Unknown()])),
    autoScalingGroupProvider: t.Optional(
      t.Intersect([AutoScalingGroupProviderSchema, t.Unknown()]),
    ),
    updateStatus: t.Optional(t.Intersect([CapacityProviderUpdateStatusSchema, t.Unknown()])),
    updateStatusReason: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { description: 'The details for a capacity provider.' },
)

export const CreateCapacityProviderResponseSchema = t.Object({
  capacityProvider: t.Optional(t.Intersect([CapacityProviderSchema, t.Unknown()])),
})

export const CreateCapacityProviderRequestSchema = t.Object(
  {
    name: t.Intersect([StringSchema, t.Unknown()]),
    autoScalingGroupProvider: t.Intersect([AutoScalingGroupProviderSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { title: 'CreateCapacityProviderRequest' },
)

export const ServerExceptionSchema = t.Unknown()

export const ClientExceptionSchema = t.Unknown()

export const InvalidParameterExceptionSchema = t.Unknown()

export const LimitExceededExceptionSchema = t.Unknown()

export const UpdateInProgressExceptionSchema = t.Unknown()

export const ExecuteCommandLoggingSchema = t.UnionEnum(['NONE', 'DEFAULT', 'OVERRIDE'], {
  default: undefined,
})

export const BooleanSchema = t.Boolean()

export const ExecuteCommandLogConfigurationSchema = t.Object(
  {
    cloudWatchLogGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    cloudWatchEncryptionEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    s3BucketName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    s3EncryptionEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    s3KeyPrefix: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'The log configuration for the results of the execute command actions. The logs can be sent to CloudWatch Logs or an Amazon S3 bucket.',
  },
)

export const ExecuteCommandConfigurationSchema = t.Object(
  {
    kmsKeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    logging: t.Optional(t.Intersect([ExecuteCommandLoggingSchema, t.Unknown()])),
    logConfiguration: t.Optional(t.Intersect([ExecuteCommandLogConfigurationSchema, t.Unknown()])),
  },
  { description: 'The details of the execute command configuration.' },
)

export const ClusterConfigurationSchema = t.Object(
  {
    executeCommandConfiguration: t.Optional(
      t.Intersect([ExecuteCommandConfigurationSchema, t.Unknown()]),
    ),
  },
  { description: 'The execute command configuration for the cluster.' },
)

export const IntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const KeyValuePairSchema = t.Object(
  {
    name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    value: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'A key-value pair object.' },
)

export const StatisticsSchema = t.Array(KeyValuePairSchema)

export const ClusterSettingNameSchema = t.Literal('containerInsights')

export const ClusterSettingSchema = t.Object(
  {
    name: t.Optional(t.Intersect([ClusterSettingNameSchema, t.Unknown()])),
    value: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'The settings to use when creating a cluster. This parameter is used to turn on CloudWatch Container Insights for a cluster.',
  },
)

export const ClusterSettingsSchema = t.Array(ClusterSettingSchema)

export const StringListSchema = t.Array(StringSchema)

export const CapacityProviderStrategyItemWeightSchema = t.Integer({ minimum: 0, maximum: 1000 })

export const CapacityProviderStrategyItemBaseSchema = t.Integer({ minimum: 0, maximum: 100000 })

export const CapacityProviderStrategyItemSchema = t.Object(
  {
    capacityProvider: t.Intersect([StringSchema, t.Unknown()]),
    weight: t.Optional(t.Intersect([CapacityProviderStrategyItemWeightSchema, t.Unknown()])),
    base: t.Optional(t.Intersect([CapacityProviderStrategyItemBaseSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The details of a capacity provider strategy. A capacity provider strategy can be set when using the <a>RunTask</a> or <a>CreateCluster</a> APIs or as the default capacity provider strategy for a cluster with the <a>CreateCluster</a> API.</p> <p>Only capacity providers that are already associated with a cluster and have an <code>ACTIVE</code> or <code>UPDATING</code> status can be used in a capacity provider strategy. The <a>PutClusterCapacityProviders</a> API is used to associate a capacity provider with a cluster.</p> <p>If specifying a capacity provider that uses an Auto Scaling group, the capacity provider must already be created. New Auto Scaling group capacity providers can be created with the <a>CreateCapacityProvider</a> API operation.</p> <p>To use a Fargate capacity provider, specify either the <code>FARGATE</code> or <code>FARGATE_SPOT</code> capacity providers. The Fargate capacity providers are available to all accounts and only need to be associated with a cluster to be used in a capacity provider strategy.</p> <p>A capacity provider strategy may contain a maximum of 6 capacity providers.</p>',
  },
)

export const CapacityProviderStrategySchema = t.Array(CapacityProviderStrategyItemSchema)

export const AttachmentDetailsSchema = t.Array(KeyValuePairSchema)

export const AttachmentSchema = t.Object(
  {
    id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    type: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    details: t.Optional(t.Intersect([AttachmentDetailsSchema, t.Unknown()])),
  },
  { description: 'An object representing a container instance or task attachment.' },
)

export const AttachmentsSchema = t.Array(AttachmentSchema)

export const ClusterServiceConnectDefaultsSchema = t.Object(
  { namespace: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  {
    description:
      '<p>Use this parameter to set a default Service Connect namespace. After you set a default Service Connect namespace, any new services with Service Connect turned on that are created in the cluster are added as client services in the namespace. This setting only applies to new services that set the <code>enabled</code> parameter to <code>true</code> in the <code>ServiceConnectConfiguration</code>. You can set the namespace of each service individually in the <code>ServiceConnectConfiguration</code> to override this default parameter.</p> <p>Tasks that run in a namespace can use short names to connect to services in the namespace. Tasks can connect to services across all of the clusters in the namespace. Tasks connect through a managed proxy container that collects logs and metrics for increased visibility. Only the tasks that Amazon ECS services create are supported with Service Connect. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-connect.html">Service Connect</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>',
  },
)

export const ClusterSchema = t.Object(
  {
    clusterArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    clusterName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    configuration: t.Optional(t.Intersect([ClusterConfigurationSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    registeredContainerInstancesCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    runningTasksCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    pendingTasksCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    activeServicesCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    statistics: t.Optional(t.Intersect([StatisticsSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    settings: t.Optional(t.Intersect([ClusterSettingsSchema, t.Unknown()])),
    capacityProviders: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    defaultCapacityProviderStrategy: t.Optional(
      t.Intersect([CapacityProviderStrategySchema, t.Unknown()]),
    ),
    attachments: t.Optional(t.Intersect([AttachmentsSchema, t.Unknown()])),
    attachmentsStatus: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    serviceConnectDefaults: t.Optional(
      t.Intersect([ClusterServiceConnectDefaultsSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'A regional grouping of one or more container instances where you can run task requests. Each account receives a default cluster the first time you use the Amazon ECS service, but you may also create other clusters. Clusters may contain more than one instance type simultaneously.',
  },
)

export const CreateClusterResponseSchema = t.Object(
  { cluster: t.Optional(t.Intersect([ClusterSchema, t.Unknown()])) },
  {
    example: {
      cluster: {
        activeServicesCount: 0,
        clusterArn: 'arn:aws:ecs:us-east-1:012345678910:cluster/my_cluster',
        clusterName: 'my_cluster',
        pendingTasksCount: 0,
        registeredContainerInstancesCount: 0,
        runningTasksCount: 0,
        status: 'ACTIVE',
      },
    },
  },
)

export const ClusterServiceConnectDefaultsRequestSchema = t.Object(
  { namespace: t.Intersect([StringSchema, t.Unknown()]) },
  {
    description:
      '<p>Use this parameter to set a default Service Connect namespace. After you set a default Service Connect namespace, any new services with Service Connect turned on that are created in the cluster are added as client services in the namespace. This setting only applies to new services that set the <code>enabled</code> parameter to <code>true</code> in the <code>ServiceConnectConfiguration</code>. You can set the namespace of each service individually in the <code>ServiceConnectConfiguration</code> to override this default parameter.</p> <p>Tasks that run in a namespace can use short names to connect to services in the namespace. Tasks can connect to services across all of the clusters in the namespace. Tasks connect through a managed proxy container that collects logs and metrics for increased visibility. Only the tasks that Amazon ECS services create are supported with Service Connect. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-connect.html">Service Connect</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>',
  },
)

export const CreateClusterRequestSchema = t.Object(
  {
    clusterName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    settings: t.Optional(t.Intersect([ClusterSettingsSchema, t.Unknown()])),
    configuration: t.Optional(t.Intersect([ClusterConfigurationSchema, t.Unknown()])),
    capacityProviders: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    defaultCapacityProviderStrategy: t.Optional(
      t.Intersect([CapacityProviderStrategySchema, t.Unknown()]),
    ),
    serviceConnectDefaults: t.Optional(
      t.Intersect([ClusterServiceConnectDefaultsRequestSchema, t.Unknown()]),
    ),
  },
  { title: 'CreateClusterRequest' },
)

export const NamespaceNotFoundExceptionSchema = t.Unknown()

export const BoxedIntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const LoadBalancerSchema = t.Object(
  {
    targetGroupArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    loadBalancerName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    containerName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    containerPort: t.Optional(t.Intersect([BoxedIntegerSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The load balancer configuration to use with a service or task set.</p> <p>When you add, update, or remove a load balancer configuration, Amazon ECS starts a new deployment with the updated Elastic Load Balancing configuration. This causes tasks to register to and deregister from load balancers.</p> <p>We recommend that you verify this on a test environment before you update the Elastic Load Balancing configuration. </p> <p>A service-linked role is required for services that use multiple target groups. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/using-service-linked-roles.html">Using service-linked roles</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>',
  },
)

export const LoadBalancersSchema = t.Array(LoadBalancerSchema)

export const ServiceRegistrySchema = t.Object(
  {
    registryArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    port: t.Optional(t.Intersect([BoxedIntegerSchema, t.Unknown()])),
    containerName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    containerPort: t.Optional(t.Intersect([BoxedIntegerSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The details for the service registry.</p> <p>Each service may be associated with one service registry. Multiple service registries for each service are not supported.</p> <p>When you add, update, or remove the service registries configuration, Amazon ECS starts a new deployment. New tasks are registered and deregistered to the updated service registry configuration.</p>',
  },
)

export const ServiceRegistriesSchema = t.Array(ServiceRegistrySchema)

export const LaunchTypeSchema = t.UnionEnum(['EC2', 'FARGATE', 'EXTERNAL'], { default: undefined })

export const DeploymentCircuitBreakerSchema = t.Object(
  {
    enable: t.Intersect([BooleanSchema, t.Unknown()]),
    rollback: t.Intersect([BooleanSchema, t.Unknown()]),
  },
  {
    description:
      '<note> <p>The deployment circuit breaker can only be used for services using the rolling update (<code>ECS</code>) deployment type.</p> </note> <p>The <b>deployment circuit breaker</b> determines whether a service deployment will fail if the service can\'t reach a steady state. If it is turned on, a service deployment will transition to a failed state and stop launching new tasks. You can also configure Amazon ECS to roll back your service to the last completed deployment after a failure. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-type-ecs.html">Rolling update</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <p>For more information about API failure reasons, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/api_failures_messages.html">API failure reasons</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>',
  },
)

export const DeploymentAlarmsSchema = t.Object(
  {
    alarmNames: t.Intersect([StringListSchema, t.Unknown()]),
    enable: t.Intersect([BooleanSchema, t.Unknown()]),
    rollback: t.Intersect([BooleanSchema, t.Unknown()]),
  },
  {
    description:
      '<p>One of the methods which provide a way for you to quickly identify when a deployment has failed, and then to optionally roll back the failure to the last working deployment.</p> <p>When the alarms are generated, Amazon ECS sets the service deployment to failed. Set the rollback parameter to have Amazon ECS to roll back your service to the last completed deployment after a failure.</p> <p>You can only use the <code>DeploymentAlarms</code> method to detect failures when the <code>DeploymentController</code> is set to <code>ECS</code> (rolling update).</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-type-ecs.html">Rolling update</a> in the <i> <i>Amazon Elastic Container Service Developer Guide</i> </i>.</p>',
  },
)

export const DeploymentConfigurationSchema = t.Object(
  {
    deploymentCircuitBreaker: t.Optional(
      t.Intersect([DeploymentCircuitBreakerSchema, t.Unknown()]),
    ),
    maximumPercent: t.Optional(t.Intersect([BoxedIntegerSchema, t.Unknown()])),
    minimumHealthyPercent: t.Optional(t.Intersect([BoxedIntegerSchema, t.Unknown()])),
    alarms: t.Optional(t.Intersect([DeploymentAlarmsSchema, t.Unknown()])),
  },
  {
    description:
      'Optional deployment parameters that control how many tasks run during a deployment and the ordering of stopping and starting tasks.',
  },
)

export const TimestampSchema = t.Date()

export const AssignPublicIpSchema = t.UnionEnum(['ENABLED', 'DISABLED'], { default: undefined })

export const AwsVpcConfigurationSchema = t.Object(
  {
    subnets: t.Intersect([StringListSchema, t.Unknown()]),
    securityGroups: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    assignPublicIp: t.Optional(t.Intersect([AssignPublicIpSchema, t.Unknown()])),
  },
  { description: 'An object representing the networking details for a task or service.' },
)

export const NetworkConfigurationSchema = t.Object(
  { awsvpcConfiguration: t.Optional(t.Intersect([AwsVpcConfigurationSchema, t.Unknown()])) },
  { description: 'The network configuration for a task or service.' },
)

export const DoubleSchema = t.Number({ format: 'double' })

export const ScaleUnitSchema = t.Literal('PERCENT')

export const ScaleSchema = t.Object(
  {
    value: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    unit: t.Optional(t.Intersect([ScaleUnitSchema, t.Unknown()])),
  },
  {
    description:
      'A floating-point percentage of the desired number of tasks to place and keep running in the task set.',
  },
)

export const StabilityStatusSchema = t.UnionEnum(['STEADY_STATE', 'STABILIZING'], {
  default: undefined,
})

export const TaskSetSchema = t.Object(
  {
    id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    taskSetArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    serviceArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    clusterArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    startedBy: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    externalId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    taskDefinition: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    computedDesiredCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    pendingCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    runningCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    createdAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    updatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    launchType: t.Optional(t.Intersect([LaunchTypeSchema, t.Unknown()])),
    capacityProviderStrategy: t.Optional(
      t.Intersect([CapacityProviderStrategySchema, t.Unknown()]),
    ),
    platformVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    platformFamily: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    networkConfiguration: t.Optional(t.Intersect([NetworkConfigurationSchema, t.Unknown()])),
    loadBalancers: t.Optional(t.Intersect([LoadBalancersSchema, t.Unknown()])),
    serviceRegistries: t.Optional(t.Intersect([ServiceRegistriesSchema, t.Unknown()])),
    scale: t.Optional(t.Intersect([ScaleSchema, t.Unknown()])),
    stabilityStatus: t.Optional(t.Intersect([StabilityStatusSchema, t.Unknown()])),
    stabilityStatusAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  {
    description:
      'Information about a set of Amazon ECS tasks in either an CodeDeploy or an <code>EXTERNAL</code> deployment. An Amazon ECS task set includes details such as the desired number of tasks, how many tasks are running, and whether the task set serves production traffic.',
  },
)

export const TaskSetsSchema = t.Array(TaskSetSchema)

export const DeploymentRolloutStateSchema = t.UnionEnum(['COMPLETED', 'FAILED', 'IN_PROGRESS'], {
  default: undefined,
})

export const PortNumberSchema = t.Integer({ minimum: 0, maximum: 65535 })

export const ServiceConnectClientAliasSchema = t.Object(
  {
    port: t.Intersect([PortNumberSchema, t.Unknown()]),
    dnsName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Each alias ("endpoint") is a fully-qualified name and port number that other tasks ("clients") can use to connect to this service.</p> <p>Each name and port mapping must be unique within the namespace.</p> <p>Tasks that run in a namespace can use short names to connect to services in the namespace. Tasks can connect to services across all of the clusters in the namespace. Tasks connect through a managed proxy container that collects logs and metrics for increased visibility. Only the tasks that Amazon ECS services create are supported with Service Connect. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-connect.html">Service Connect</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>',
  },
)

export const ServiceConnectClientAliasListSchema = t.Array(ServiceConnectClientAliasSchema)

export const ServiceConnectServiceSchema = t.Object(
  {
    portName: t.Intersect([StringSchema, t.Unknown()]),
    discoveryName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    clientAliases: t.Optional(t.Intersect([ServiceConnectClientAliasListSchema, t.Unknown()])),
    ingressPortOverride: t.Optional(t.Intersect([PortNumberSchema, t.Unknown()])),
  },
  {
    description:
      'The Service Connect service object configuration. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-connect.html">Service Connect</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
  },
)

export const ServiceConnectServiceListSchema = t.Array(ServiceConnectServiceSchema)

export const LogDriverSchema = t.UnionEnum(
  ['json-file', 'syslog', 'journald', 'gelf', 'fluentd', 'awslogs', 'splunk', 'awsfirelens'],
  { default: undefined },
)

export const LogConfigurationOptionsMapSchema = t.Record(t.String(), StringSchema)

export const SecretSchema = t.Object(
  {
    name: t.Intersect([StringSchema, t.Unknown()]),
    valueFrom: t.Intersect([StringSchema, t.Unknown()]),
  },
  {
    description:
      '<p>An object representing the secret to expose to your container. Secrets can be exposed to a container in the following ways:</p> <ul> <li> <p>To inject sensitive data into your containers as environment variables, use the <code>secrets</code> container definition parameter.</p> </li> <li> <p>To reference sensitive information in the log configuration of a container, use the <code>secretOptions</code> container definition parameter.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/specifying-sensitive-data.html">Specifying sensitive data</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>',
  },
)

export const SecretListSchema = t.Array(SecretSchema)

export const LogConfigurationSchema = t.Object(
  {
    logDriver: t.Intersect([LogDriverSchema, t.Unknown()]),
    options: t.Optional(t.Intersect([LogConfigurationOptionsMapSchema, t.Unknown()])),
    secretOptions: t.Optional(t.Intersect([SecretListSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The log configuration for the container. This parameter maps to <code>LogConfig</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>--log-driver</code> option to <a href="https://docs.docker.com/engine/reference/commandline/run/"> <code>docker run</code> </a>.</p> <p>By default, containers use the same logging driver that the Docker daemon uses. However, the container might use a different logging driver than the Docker daemon by specifying a log driver configuration in the container definition. For more information about the options for different supported log drivers, see <a href="https://docs.docker.com/engine/admin/logging/overview/">Configure logging drivers</a> in the Docker documentation.</p> <p>Understand the following when specifying a log configuration for your containers.</p> <ul> <li> <p>Amazon ECS currently supports a subset of the logging drivers available to the Docker daemon. Additional log drivers may be available in future releases of the Amazon ECS container agent.</p> <p>For tasks on Fargate, the supported log drivers are <code>awslogs</code>, <code>splunk</code>, and <code>awsfirelens</code>.</p> <p>For tasks hosted on Amazon EC2 instances, the supported log drivers are <code>awslogs</code>, <code>fluentd</code>, <code>gelf</code>, <code>json-file</code>, <code>journald</code>, <code>logentries</code>,<code>syslog</code>, <code>splunk</code>, and <code>awsfirelens</code>.</p> </li> <li> <p>This parameter requires version 1.18 of the Docker Remote API or greater on your container instance.</p> </li> <li> <p>For tasks that are hosted on Amazon EC2 instances, the Amazon ECS container agent must register the available logging drivers with the <code>ECS_AVAILABLE_LOGGING_DRIVERS</code> environment variable before containers placed on that instance can use these log configuration options. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-agent-config.html">Amazon ECS container agent configuration</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> </li> <li> <p>For tasks that are on Fargate, because you don\'t have access to the underlying infrastructure your tasks are hosted on, any additional software needed must be installed outside of the task. For example, the Fluentd output aggregators or a remote host running Logstash to send Gelf logs to.</p> </li> </ul>',
  },
)

export const ServiceConnectConfigurationSchema = t.Object(
  {
    enabled: t.Intersect([BooleanSchema, t.Unknown()]),
    namespace: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    services: t.Optional(t.Intersect([ServiceConnectServiceListSchema, t.Unknown()])),
    logConfiguration: t.Optional(LogConfigurationSchema),
  },
  {
    description:
      '<p>The Service Connect configuration of your Amazon ECS service. The configuration for this service to discover and connect to services, and be discovered by, and connected from, other services within a namespace.</p> <p>Tasks that run in a namespace can use short names to connect to services in the namespace. Tasks can connect to services across all of the clusters in the namespace. Tasks connect through a managed proxy container that collects logs and metrics for increased visibility. Only the tasks that Amazon ECS services create are supported with Service Connect. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-connect.html">Service Connect</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>',
  },
)

export const ServiceConnectServiceResourceSchema = t.Object(
  {
    discoveryName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    discoveryArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      "<p>The Service Connect resource. Each configuration maps a discovery name to a Cloud Map service name. The data is stored in Cloud Map as part of the Service Connect configuration for each discovery name of this Amazon ECS service.</p> <p>A task can resolve the <code>dnsName</code> for each of the <code>clientAliases</code> of a service. However a task can't resolve the discovery names. If you want to connect to a service, refer to the <code>ServiceConnectConfiguration</code> of that service for the list of <code>clientAliases</code> that you can use.</p>",
  },
)

export const ServiceConnectServiceResourceListSchema = t.Array(ServiceConnectServiceResourceSchema)

export const DeploymentSchema = t.Object(
  {
    id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    taskDefinition: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    desiredCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    pendingCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    runningCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    failedTasks: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    createdAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    updatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    capacityProviderStrategy: t.Optional(
      t.Intersect([CapacityProviderStrategySchema, t.Unknown()]),
    ),
    launchType: t.Optional(t.Intersect([LaunchTypeSchema, t.Unknown()])),
    platformVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    platformFamily: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    networkConfiguration: t.Optional(t.Intersect([NetworkConfigurationSchema, t.Unknown()])),
    rolloutState: t.Optional(t.Intersect([DeploymentRolloutStateSchema, t.Unknown()])),
    rolloutStateReason: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    serviceConnectConfiguration: t.Optional(
      t.Intersect([ServiceConnectConfigurationSchema, t.Unknown()]),
    ),
    serviceConnectResources: t.Optional(
      t.Intersect([ServiceConnectServiceResourceListSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'The details of an Amazon ECS service deployment. This is used only when a service uses the <code>ECS</code> deployment controller type.',
  },
)

export const DeploymentsSchema = t.Array(DeploymentSchema)

export const ServiceEventSchema = t.Object(
  {
    id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    createdAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    message: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: "The details for an event that's associated with a service." },
)

export const ServiceEventsSchema = t.Array(ServiceEventSchema)

export const PlacementConstraintTypeSchema = t.UnionEnum(['distinctInstance', 'memberOf'], {
  default: undefined,
})

export const PlacementConstraintSchema = t.Object(
  {
    type: t.Optional(t.Intersect([PlacementConstraintTypeSchema, t.Unknown()])),
    expression: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      '<p>An object representing a constraint on task placement. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-placement-constraints.html">Task placement constraints</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <note> <p>If you\'re using the Fargate launch type, task placement constraints aren\'t supported.</p> </note>',
  },
)

export const PlacementConstraintsSchema = t.Array(PlacementConstraintSchema)

export const PlacementStrategyTypeSchema = t.UnionEnum(['random', 'spread', 'binpack'], {
  default: undefined,
})

export const PlacementStrategySchema = t.Object(
  {
    type: t.Optional(t.Intersect([PlacementStrategyTypeSchema, t.Unknown()])),
    field: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'The task placement strategy for a task or service. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-placement-strategies.html">Task placement strategies</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
  },
)

export const PlacementStrategiesSchema = t.Array(PlacementStrategySchema)

export const SchedulingStrategySchema = t.UnionEnum(['REPLICA', 'DAEMON'], { default: undefined })

export const DeploymentControllerTypeSchema = t.UnionEnum(['ECS', 'CODE_DEPLOY', 'EXTERNAL'], {
  default: undefined,
})

export const DeploymentControllerSchema = t.Object(
  { type: t.Intersect([DeploymentControllerTypeSchema, t.Unknown()]) },
  {
    description:
      'The deployment controller to use for the service. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-types.html">Amazon ECS deployment types</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
  },
)

export const PropagateTagsSchema = t.UnionEnum(['TASK_DEFINITION', 'SERVICE', 'NONE'], {
  default: undefined,
})

export const ServiceSchema = t.Object(
  {
    serviceArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    serviceName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    clusterArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    loadBalancers: t.Optional(t.Intersect([LoadBalancersSchema, t.Unknown()])),
    serviceRegistries: t.Optional(t.Intersect([ServiceRegistriesSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    desiredCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    runningCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    pendingCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    launchType: t.Optional(t.Intersect([LaunchTypeSchema, t.Unknown()])),
    capacityProviderStrategy: t.Optional(
      t.Intersect([CapacityProviderStrategySchema, t.Unknown()]),
    ),
    platformVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    platformFamily: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    taskDefinition: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    deploymentConfiguration: t.Optional(t.Intersect([DeploymentConfigurationSchema, t.Unknown()])),
    taskSets: t.Optional(t.Intersect([TaskSetsSchema, t.Unknown()])),
    deployments: t.Optional(t.Intersect([DeploymentsSchema, t.Unknown()])),
    roleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    events: t.Optional(t.Intersect([ServiceEventsSchema, t.Unknown()])),
    createdAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    placementConstraints: t.Optional(t.Intersect([PlacementConstraintsSchema, t.Unknown()])),
    placementStrategy: t.Optional(t.Intersect([PlacementStrategiesSchema, t.Unknown()])),
    networkConfiguration: t.Optional(t.Intersect([NetworkConfigurationSchema, t.Unknown()])),
    healthCheckGracePeriodSeconds: t.Optional(t.Intersect([BoxedIntegerSchema, t.Unknown()])),
    schedulingStrategy: t.Optional(t.Intersect([SchedulingStrategySchema, t.Unknown()])),
    deploymentController: t.Optional(t.Intersect([DeploymentControllerSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    createdBy: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    enableECSManagedTags: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    propagateTags: t.Optional(t.Intersect([PropagateTagsSchema, t.Unknown()])),
    enableExecuteCommand: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'Details on a service within a cluster.' },
)

export const CreateServiceResponseSchema = t.Object(
  { service: t.Optional(t.Intersect([ServiceSchema, t.Unknown()])) },
  {
    example: {
      service: {
        clusterArn: 'arn:aws:ecs:us-east-1:012345678910:cluster/default',
        createdAt: '2016-08-29T16:02:54.884Z',
        deploymentConfiguration: { maximumPercent: 200, minimumHealthyPercent: 100 },
        deployments: [
          {
            createdAt: '2016-08-29T16:02:54.884Z',
            desiredCount: 10,
            id: 'ecs-svc/9223370564343000923',
            pendingCount: 0,
            runningCount: 0,
            status: 'PRIMARY',
            taskDefinition:
              'arn:aws:ecs:us-east-1:012345678910:task-definition/console-sample-app-static:6',
            updatedAt: '2016-08-29T16:02:54.884Z',
          },
        ],
        desiredCount: 10,
        events: [],
        loadBalancers: [
          {
            containerName: 'simple-app',
            containerPort: 80,
            loadBalancerName: 'EC2Contai-EcsElast-15DCDAURT3ZO2',
          },
        ],
        pendingCount: 0,
        roleArn: 'arn:aws:iam::012345678910:role/ecsServiceRole',
        runningCount: 0,
        serviceArn: 'arn:aws:ecs:us-east-1:012345678910:service/ecs-simple-service-elb',
        serviceName: 'ecs-simple-service-elb',
        status: 'ACTIVE',
        taskDefinition:
          'arn:aws:ecs:us-east-1:012345678910:task-definition/console-sample-app-static:6',
      },
    },
  },
)

export const CreateServiceRequestSchema = t.Object(
  {
    cluster: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    serviceName: t.Intersect([StringSchema, t.Unknown()]),
    taskDefinition: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    loadBalancers: t.Optional(t.Intersect([LoadBalancersSchema, t.Unknown()])),
    serviceRegistries: t.Optional(t.Intersect([ServiceRegistriesSchema, t.Unknown()])),
    desiredCount: t.Optional(t.Intersect([BoxedIntegerSchema, t.Unknown()])),
    clientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    launchType: t.Optional(t.Intersect([LaunchTypeSchema, t.Unknown()])),
    capacityProviderStrategy: t.Optional(
      t.Intersect([CapacityProviderStrategySchema, t.Unknown()]),
    ),
    platformVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    role: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    deploymentConfiguration: t.Optional(t.Intersect([DeploymentConfigurationSchema, t.Unknown()])),
    placementConstraints: t.Optional(t.Intersect([PlacementConstraintsSchema, t.Unknown()])),
    placementStrategy: t.Optional(t.Intersect([PlacementStrategiesSchema, t.Unknown()])),
    networkConfiguration: t.Optional(t.Intersect([NetworkConfigurationSchema, t.Unknown()])),
    healthCheckGracePeriodSeconds: t.Optional(t.Intersect([BoxedIntegerSchema, t.Unknown()])),
    schedulingStrategy: t.Optional(t.Intersect([SchedulingStrategySchema, t.Unknown()])),
    deploymentController: t.Optional(t.Intersect([DeploymentControllerSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    enableECSManagedTags: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    propagateTags: t.Optional(t.Intersect([PropagateTagsSchema, t.Unknown()])),
    enableExecuteCommand: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    serviceConnectConfiguration: t.Optional(
      t.Intersect([ServiceConnectConfigurationSchema, t.Unknown()]),
    ),
  },
  { title: 'CreateServiceRequest' },
)

export const ClusterNotFoundExceptionSchema = t.Unknown()

export const UnsupportedFeatureExceptionSchema = t.Unknown()

export const PlatformUnknownExceptionSchema = t.Unknown()

export const PlatformTaskDefinitionIncompatibilityExceptionSchema = t.Unknown()

export const AccessDeniedExceptionSchema = t.Unknown()

export const CreateTaskSetResponseSchema = t.Object({
  taskSet: t.Optional(t.Intersect([TaskSetSchema, t.Unknown()])),
})

export const CreateTaskSetRequestSchema = t.Object(
  {
    service: t.Intersect([StringSchema, t.Unknown()]),
    cluster: t.Intersect([StringSchema, t.Unknown()]),
    externalId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    taskDefinition: t.Intersect([StringSchema, t.Unknown()]),
    networkConfiguration: t.Optional(t.Intersect([NetworkConfigurationSchema, t.Unknown()])),
    loadBalancers: t.Optional(t.Intersect([LoadBalancersSchema, t.Unknown()])),
    serviceRegistries: t.Optional(t.Intersect([ServiceRegistriesSchema, t.Unknown()])),
    launchType: t.Optional(t.Intersect([LaunchTypeSchema, t.Unknown()])),
    capacityProviderStrategy: t.Optional(
      t.Intersect([CapacityProviderStrategySchema, t.Unknown()]),
    ),
    platformVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    scale: t.Optional(t.Intersect([ScaleSchema, t.Unknown()])),
    clientToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { title: 'CreateTaskSetRequest' },
)

export const ServiceNotFoundExceptionSchema = t.Unknown()

export const ServiceNotActiveExceptionSchema = t.Unknown()

export const SettingNameSchema = t.UnionEnum(
  [
    'serviceLongArnFormat',
    'taskLongArnFormat',
    'containerInstanceLongArnFormat',
    'awsvpcTrunking',
    'containerInsights',
    'fargateFIPSMode',
    'tagResourceAuthorization',
  ],
  { default: undefined },
)

export const SettingSchema = t.Object(
  {
    name: t.Optional(t.Intersect([SettingNameSchema, t.Unknown()])),
    value: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    principalArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'The current account setting for a resource.' },
)

export const DeleteAccountSettingResponseSchema = t.Object(
  { setting: t.Optional(t.Intersect([SettingSchema, t.Unknown()])) },
  {
    example: {
      setting: {
        name: 'containerInstanceLongArnFormat',
        value: 'enabled',
        principalArn: 'arn:aws:iam::<aws_account_id>:user/principalName',
      },
    },
  },
)

export const DeleteAccountSettingRequestSchema = t.Object(
  {
    name: t.Intersect([SettingNameSchema, t.Unknown()]),
    principalArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DeleteAccountSettingRequest' },
)

export const TargetTypeSchema = t.Literal('container-instance')

export const AttributeSchema = t.Object(
  {
    name: t.Intersect([StringSchema, t.Unknown()]),
    value: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    targetType: t.Optional(t.Intersect([TargetTypeSchema, t.Unknown()])),
    targetId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'An attribute is a name-value pair that\'s associated with an Amazon ECS object. Use attributes to extend the Amazon ECS data model by adding custom metadata to your resources. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-placement-constraints.html#attributes">Attributes</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
  },
)

export const AttributesSchema = t.Array(AttributeSchema)

export const DeleteAttributesResponseSchema = t.Object({
  attributes: t.Optional(t.Intersect([AttributesSchema, t.Unknown()])),
})

export const DeleteAttributesRequestSchema = t.Object(
  {
    cluster: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    attributes: t.Intersect([AttributesSchema, t.Unknown()]),
  },
  { title: 'DeleteAttributesRequest' },
)

export const TargetNotFoundExceptionSchema = t.Unknown()

export const DeleteCapacityProviderResponseSchema = t.Object({
  capacityProvider: t.Optional(t.Intersect([CapacityProviderSchema, t.Unknown()])),
})

export const DeleteCapacityProviderRequestSchema = t.Object(
  { capacityProvider: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'DeleteCapacityProviderRequest' },
)

export const DeleteClusterResponseSchema = t.Object(
  { cluster: t.Optional(t.Intersect([ClusterSchema, t.Unknown()])) },
  {
    example: {
      cluster: {
        activeServicesCount: 0,
        clusterArn: 'arn:aws:ecs:us-east-1:012345678910:cluster/my_cluster',
        clusterName: 'my_cluster',
        pendingTasksCount: 0,
        registeredContainerInstancesCount: 0,
        runningTasksCount: 0,
        status: 'INACTIVE',
      },
    },
  },
)

export const DeleteClusterRequestSchema = t.Object(
  { cluster: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'DeleteClusterRequest' },
)

export const ClusterContainsContainerInstancesExceptionSchema = t.Unknown()

export const ClusterContainsServicesExceptionSchema = t.Unknown()

export const ClusterContainsTasksExceptionSchema = t.Unknown()

export const DeleteServiceResponseSchema = t.Object(
  { service: t.Optional(t.Intersect([ServiceSchema, t.Unknown()])) },
  { example: {} },
)

export const BoxedBooleanSchema = t.Boolean()

export const DeleteServiceRequestSchema = t.Object(
  {
    cluster: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    service: t.Intersect([StringSchema, t.Unknown()]),
    force: t.Optional(t.Intersect([BoxedBooleanSchema, t.Unknown()])),
  },
  { title: 'DeleteServiceRequest' },
)

export const RepositoryCredentialsSchema = t.Object(
  { credentialsParameter: t.Intersect([StringSchema, t.Unknown()]) },
  { description: 'The repository credentials for private registry authentication.' },
)

export const TransportProtocolSchema = t.UnionEnum(['tcp', 'udp'], { default: undefined })

export const ApplicationProtocolSchema = t.UnionEnum(['http', 'http2', 'grpc'], {
  default: undefined,
})

export const PortMappingSchema = t.Object(
  {
    containerPort: t.Optional(t.Intersect([BoxedIntegerSchema, t.Unknown()])),
    hostPort: t.Optional(t.Intersect([BoxedIntegerSchema, t.Unknown()])),
    protocol: t.Optional(t.Intersect([TransportProtocolSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    appProtocol: t.Optional(t.Intersect([ApplicationProtocolSchema, t.Unknown()])),
    containerPortRange: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Port mappings allow containers to access ports on the host container instance to send or receive traffic. Port mappings are specified as part of the container definition.</p> <p>If you use containers in a task with the <code>awsvpc</code> or <code>host</code> network mode, specify the exposed ports using <code>containerPort</code>. The <code>hostPort</code> can be left blank or it must be the same value as the <code>containerPort</code>.</p> <p>Most fields of this parameter (<code>containerPort</code>, <code>hostPort</code>, <code>protocol</code>) maps to <code>PortBindings</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>--publish</code> option to <a href="https://docs.docker.com/engine/reference/commandline/run/"> <code>docker run</code> </a>. If the network mode of a task definition is set to <code>host</code>, host ports must either be undefined or match the container port in the port mapping.</p> <note> <p>You can\'t expose the same container port for multiple protocols. If you attempt this, an error is returned.</p> </note> <p>After a task reaches the <code>RUNNING</code> status, manual and automatic host and container port assignments are visible in the <code>networkBindings</code> section of <a>DescribeTasks</a> API responses.</p>',
  },
)

export const PortMappingListSchema = t.Array(PortMappingSchema)

export const EnvironmentVariablesSchema = t.Array(KeyValuePairSchema)

export const EnvironmentFileTypeSchema = t.Literal('s3')

export const EnvironmentFileSchema = t.Object(
  {
    value: t.Intersect([StringSchema, t.Unknown()]),
    type: t.Intersect([EnvironmentFileTypeSchema, t.Unknown()]),
  },
  {
    description:
      '<p>A list of files containing the environment variables to pass to a container. You can specify up to ten environment files. The file must have a <code>.env</code> file extension. Each line in an environment file should contain an environment variable in <code>VARIABLE=VALUE</code> format. Lines beginning with <code>#</code> are treated as comments and are ignored. For more information about the environment variable file syntax, see <a href="https://docs.docker.com/compose/env-file/">Declare default environment variables in file</a>.</p> <p>If there are environment variables specified using the <code>environment</code> parameter in a container definition, they take precedence over the variables contained within an environment file. If multiple environment files are specified that contain the same variable, they\'re processed from the top down. We recommend that you use unique variable names. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/taskdef-envfiles.html">Specifying environment variables</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <p>You must use the following platforms for the Fargate launch type:</p> <ul> <li> <p>Linux platform version <code>1.4.0</code> or later.</p> </li> <li> <p>Windows platform version <code>1.0.0</code> or later.</p> </li> </ul>',
  },
)

export const EnvironmentFilesSchema = t.Array(EnvironmentFileSchema)

export const MountPointSchema = t.Object(
  {
    sourceVolume: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    containerPath: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    readOnly: t.Optional(t.Intersect([BoxedBooleanSchema, t.Unknown()])),
  },
  { description: "The details for a volume mount point that's used in a container definition." },
)

export const MountPointListSchema = t.Array(MountPointSchema)

export const VolumeFromSchema = t.Object(
  {
    sourceContainer: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    readOnly: t.Optional(t.Intersect([BoxedBooleanSchema, t.Unknown()])),
  },
  { description: 'Details on a data volume from another container in the same task definition.' },
)

export const VolumeFromListSchema = t.Array(VolumeFromSchema)

export const KernelCapabilitiesSchema = t.Object(
  {
    add: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    drop: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
  },
  {
    description:
      'The Linux capabilities for the container that are added to or dropped from the default configuration provided by Docker. For more information about the default capabilities and the non-default available capabilities, see <a href="https://docs.docker.com/engine/reference/run/#runtime-privilege-and-linux-capabilities">Runtime privilege and Linux capabilities</a> in the <i>Docker run reference</i>. For more detailed information about these Linux capabilities, see the <a href="http://man7.org/linux/man-pages/man7/capabilities.7.html">capabilities(7)</a> Linux manual page.',
  },
)

export const DeviceCgroupPermissionSchema = t.UnionEnum(['read', 'write', 'mknod'], {
  default: undefined,
})

export const DeviceCgroupPermissionsSchema = t.Array(DeviceCgroupPermissionSchema)

export const DeviceSchema = t.Object(
  {
    hostPath: t.Intersect([StringSchema, t.Unknown()]),
    containerPath: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    permissions: t.Optional(t.Intersect([DeviceCgroupPermissionsSchema, t.Unknown()])),
  },
  { description: 'An object representing a container instance host device.' },
)

export const DevicesListSchema = t.Array(DeviceSchema)

export const TmpfsSchema = t.Object(
  {
    containerPath: t.Intersect([StringSchema, t.Unknown()]),
    size: t.Intersect([IntegerSchema, t.Unknown()]),
    mountOptions: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
  },
  { description: 'The container path, mount options, and size of the tmpfs mount.' },
)

export const TmpfsListSchema = t.Array(TmpfsSchema)

export const LinuxParametersSchema = t.Object(
  {
    capabilities: t.Optional(t.Intersect([KernelCapabilitiesSchema, t.Unknown()])),
    devices: t.Optional(t.Intersect([DevicesListSchema, t.Unknown()])),
    initProcessEnabled: t.Optional(t.Intersect([BoxedBooleanSchema, t.Unknown()])),
    sharedMemorySize: t.Optional(t.Intersect([BoxedIntegerSchema, t.Unknown()])),
    tmpfs: t.Optional(t.Intersect([TmpfsListSchema, t.Unknown()])),
    maxSwap: t.Optional(t.Intersect([BoxedIntegerSchema, t.Unknown()])),
    swappiness: t.Optional(t.Intersect([BoxedIntegerSchema, t.Unknown()])),
  },
  {
    description:
      'The Linux-specific options that are applied to the container, such as Linux <a href="https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_KernelCapabilities.html">KernelCapabilities</a>.',
  },
)

export const ContainerConditionSchema = t.UnionEnum(['START', 'COMPLETE', 'SUCCESS', 'HEALTHY'], {
  default: undefined,
})

export const ContainerDependencySchema = t.Object(
  {
    containerName: t.Intersect([StringSchema, t.Unknown()]),
    condition: t.Intersect([ContainerConditionSchema, t.Unknown()]),
  },
  {
    description:
      '<p>The dependencies defined for container startup and shutdown. A container can contain multiple dependencies. When a dependency is defined for container startup, for container shutdown it is reversed.</p> <p>Your Amazon ECS container instances require at least version 1.26.0 of the container agent to use container dependencies. However, we recommend using the latest container agent version. For information about checking your agent version and updating to the latest version, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-agent-update.html">Updating the Amazon ECS Container Agent</a> in the <i>Amazon Elastic Container Service Developer Guide</i>. If you\'re using an Amazon ECS-optimized Linux AMI, your instance needs at least version 1.26.0-1 of the <code>ecs-init</code> package. If your container instances are launched from version <code>20190301</code> or later, then they contain the required versions of the container agent and <code>ecs-init</code>. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-optimized_AMI.html">Amazon ECS-optimized Linux AMI</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <note> <p>For tasks that use the Fargate launch type, the task or service requires the following platforms:</p> <ul> <li> <p>Linux platform version <code>1.3.0</code> or later.</p> </li> <li> <p>Windows platform version <code>1.0.0</code> or later.</p> </li> </ul> </note>',
  },
)

export const ContainerDependenciesSchema = t.Array(ContainerDependencySchema)

export const HostEntrySchema = t.Object(
  {
    hostname: t.Intersect([StringSchema, t.Unknown()]),
    ipAddress: t.Intersect([StringSchema, t.Unknown()]),
  },
  {
    description:
      'Hostnames and IP address entries that are added to the <code>/etc/hosts</code> file of a container via the <code>extraHosts</code> parameter of its <a>ContainerDefinition</a>. ',
  },
)

export const HostEntryListSchema = t.Array(HostEntrySchema)

export const DockerLabelsMapSchema = t.Record(t.String(), StringSchema)

export const UlimitNameSchema = t.UnionEnum(
  [
    'core',
    'cpu',
    'data',
    'fsize',
    'locks',
    'memlock',
    'msgqueue',
    'nice',
    'nofile',
    'nproc',
    'rss',
    'rtprio',
    'rttime',
    'sigpending',
    'stack',
  ],
  { default: undefined },
)

export const UlimitSchema = t.Object(
  {
    name: t.Intersect([UlimitNameSchema, t.Unknown()]),
    softLimit: t.Intersect([IntegerSchema, t.Unknown()]),
    hardLimit: t.Intersect([IntegerSchema, t.Unknown()]),
  },
  {
    description:
      '<p>The <code>ulimit</code> settings to pass to the container.</p> <p>Amazon ECS tasks hosted on Fargate use the default resource limit values set by the operating system with the exception of the <code>nofile</code> resource limit parameter which Fargate overrides. The <code>nofile</code> resource limit sets a restriction on the number of open files that a container can use. The default <code>nofile</code> soft limit is <code>1024</code> and the default hard limit is <code>4096</code>.</p> <p>You can specify the <code>ulimit</code> settings for a container in a task definition.</p>',
  },
)

export const UlimitListSchema = t.Array(UlimitSchema)

export const HealthCheckSchema = t.Object(
  {
    command: t.Intersect([StringListSchema, t.Unknown()]),
    interval: t.Optional(t.Intersect([BoxedIntegerSchema, t.Unknown()])),
    timeout: t.Optional(t.Intersect([BoxedIntegerSchema, t.Unknown()])),
    retries: t.Optional(t.Intersect([BoxedIntegerSchema, t.Unknown()])),
    startPeriod: t.Optional(t.Intersect([BoxedIntegerSchema, t.Unknown()])),
  },
  {
    description:
      '<p>An object representing a container health check. Health check parameters that are specified in a container definition override any Docker health checks that exist in the container image (such as those specified in a parent image or from the image\'s Dockerfile). This configuration maps to the <code>HEALTHCHECK</code> parameter of <a href="https://docs.docker.com/engine/reference/run/">docker run</a>.</p> <note> <p>The Amazon ECS container agent only monitors and reports on the health checks specified in the task definition. Amazon ECS does not monitor Docker health checks that are embedded in a container image and not specified in the container definition. Health check parameters that are specified in a container definition override any Docker health checks that exist in the container image.</p> </note> <p>You can view the health status of both individual containers and a task with the DescribeTasks API operation or when viewing the task details in the console.</p> <p>The health check is designed to make sure that your containers survive agent restarts, upgrades, or temporary unavailability.</p> <p>The following describes the possible <code>healthStatus</code> values for a container:</p> <ul> <li> <p> <code>HEALTHY</code>-The container health check has passed successfully.</p> </li> <li> <p> <code>UNHEALTHY</code>-The container health check has failed.</p> </li> <li> <p> <code>UNKNOWN</code>-The container health check is being evaluated or there\'s no container health check defined.</p> </li> </ul> <p>The following describes the possible <code>healthStatus</code> values for a task. The container health check status of non-essential containers don\'t have an effect on the health status of a task.</p> <ul> <li> <p> <code>HEALTHY</code>-All essential containers within the task have passed their health checks.</p> </li> <li> <p> <code>UNHEALTHY</code>-One or more essential containers have failed their health check.</p> </li> <li> <p> <code>UNKNOWN</code>-The essential containers within the task are still having their health checks evaluated, there are only nonessential containers with health checks defined, or there are no container health checks defined.</p> </li> </ul> <p>If a task is run manually, and not as part of a service, the task will continue its lifecycle regardless of its health status. For tasks that are part of a service, if the task reports as unhealthy then the task will be stopped and the service scheduler will replace it.</p> <p>The following are notes about container health check support:</p> <ul> <li> <p>When the Amazon ECS agent cannot connect to the Amazon ECS service, the service reports the container as <code>UNHEALTHY</code>. </p> </li> <li> <p>The health check statuses are the "last heard from" response from the Amazon ECS agent. There are no assumptions made about the status of the container health checks.</p> </li> <li> <p>Container health checks require version 1.17.0 or greater of the Amazon ECS container agent. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-agent-update.html">Updating the Amazon ECS container agent</a>.</p> </li> <li> <p>Container health checks are supported for Fargate tasks if you\'re using platform version <code>1.1.0</code> or greater. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/platform_versions.html">Fargate platform versions</a>.</p> </li> <li> <p>Container health checks aren\'t supported for tasks that are part of a service that\'s configured to use a Classic Load Balancer.</p> </li> </ul>',
  },
)

export const SystemControlSchema = t.Object(
  {
    namespace: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    value: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      '<p>A list of namespaced kernel parameters to set in the container. This parameter maps to <code>Sysctls</code> in the <a href="https://docs.docker.com/engine/api/v1.35/#operation/ContainerCreate">Create a container</a> section of the <a href="https://docs.docker.com/engine/api/v1.35/">Docker Remote API</a> and the <code>--sysctl</code> option to <a href="https://docs.docker.com/engine/reference/run/#security-configuration">docker run</a>.</p> <p>We don\'t recommend that you specify network-related <code>systemControls</code> parameters for multiple containers in a single task. This task also uses either the <code>awsvpc</code> or <code>host</code> network mode. It does it for the following reasons.</p> <ul> <li> <p>For tasks that use the <code>awsvpc</code> network mode, if you set <code>systemControls</code> for any container, it applies to all containers in the task. If you set different <code>systemControls</code> for multiple containers in a single task, the container that\'s started last determines which <code>systemControls</code> take effect.</p> </li> <li> <p>For tasks that use the <code>host</code> network mode, the <code>systemControls</code> parameter applies to the container instance\'s kernel parameter and that of all containers of any tasks running on that container instance.</p> </li> </ul>',
  },
)

export const SystemControlsSchema = t.Array(SystemControlSchema)

export const ResourceTypeSchema = t.UnionEnum(['GPU', 'InferenceAccelerator'], {
  default: undefined,
})

export const ResourceRequirementSchema = t.Object(
  {
    value: t.Intersect([StringSchema, t.Unknown()]),
    type: t.Intersect([ResourceTypeSchema, t.Unknown()]),
  },
  {
    description:
      'The type and amount of a resource to assign to a container. The supported resource types are GPUs and Elastic Inference accelerators. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-gpu.html">Working with GPUs on Amazon ECS</a> or <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-inference.html">Working with Amazon Elastic Inference on Amazon ECS</a> in the <i>Amazon Elastic Container Service Developer Guide</i> ',
  },
)

export const ResourceRequirementsSchema = t.Array(ResourceRequirementSchema)

export const FirelensConfigurationTypeSchema = t.UnionEnum(['fluentd', 'fluentbit'], {
  default: undefined,
})

export const FirelensConfigurationOptionsMapSchema = t.Record(t.String(), StringSchema)

export const FirelensConfigurationSchema = t.Object(
  {
    type: t.Intersect([FirelensConfigurationTypeSchema, t.Unknown()]),
    options: t.Optional(t.Intersect([FirelensConfigurationOptionsMapSchema, t.Unknown()])),
  },
  {
    description:
      'The FireLens configuration for the container. This is used to specify and configure a log router for container logs. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/using_firelens.html">Custom log routing</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
  },
)

export const ContainerDefinitionSchema = t.Object(
  {
    name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    image: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    repositoryCredentials: t.Optional(t.Intersect([RepositoryCredentialsSchema, t.Unknown()])),
    cpu: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    memory: t.Optional(t.Intersect([BoxedIntegerSchema, t.Unknown()])),
    memoryReservation: t.Optional(t.Intersect([BoxedIntegerSchema, t.Unknown()])),
    links: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    portMappings: t.Optional(t.Intersect([PortMappingListSchema, t.Unknown()])),
    essential: t.Optional(t.Intersect([BoxedBooleanSchema, t.Unknown()])),
    entryPoint: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    command: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    environment: t.Optional(t.Intersect([EnvironmentVariablesSchema, t.Unknown()])),
    environmentFiles: t.Optional(t.Intersect([EnvironmentFilesSchema, t.Unknown()])),
    mountPoints: t.Optional(t.Intersect([MountPointListSchema, t.Unknown()])),
    volumesFrom: t.Optional(t.Intersect([VolumeFromListSchema, t.Unknown()])),
    linuxParameters: t.Optional(t.Intersect([LinuxParametersSchema, t.Unknown()])),
    secrets: t.Optional(t.Intersect([SecretListSchema, t.Unknown()])),
    dependsOn: t.Optional(t.Intersect([ContainerDependenciesSchema, t.Unknown()])),
    startTimeout: t.Optional(t.Intersect([BoxedIntegerSchema, t.Unknown()])),
    stopTimeout: t.Optional(t.Intersect([BoxedIntegerSchema, t.Unknown()])),
    hostname: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    user: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    workingDirectory: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    disableNetworking: t.Optional(t.Intersect([BoxedBooleanSchema, t.Unknown()])),
    privileged: t.Optional(t.Intersect([BoxedBooleanSchema, t.Unknown()])),
    readonlyRootFilesystem: t.Optional(t.Intersect([BoxedBooleanSchema, t.Unknown()])),
    dnsServers: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    dnsSearchDomains: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    extraHosts: t.Optional(t.Intersect([HostEntryListSchema, t.Unknown()])),
    dockerSecurityOptions: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    interactive: t.Optional(t.Intersect([BoxedBooleanSchema, t.Unknown()])),
    pseudoTerminal: t.Optional(t.Intersect([BoxedBooleanSchema, t.Unknown()])),
    dockerLabels: t.Optional(t.Intersect([DockerLabelsMapSchema, t.Unknown()])),
    ulimits: t.Optional(t.Intersect([UlimitListSchema, t.Unknown()])),
    logConfiguration: t.Optional(t.Intersect([LogConfigurationSchema, t.Unknown()])),
    healthCheck: t.Optional(t.Intersect([HealthCheckSchema, t.Unknown()])),
    systemControls: t.Optional(t.Intersect([SystemControlsSchema, t.Unknown()])),
    resourceRequirements: t.Optional(t.Intersect([ResourceRequirementsSchema, t.Unknown()])),
    firelensConfiguration: t.Optional(t.Intersect([FirelensConfigurationSchema, t.Unknown()])),
    credentialSpecs: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
  },
  {
    description:
      'Container definitions are used in task definitions to describe the different containers that are launched as part of a task.',
  },
)

export const ContainerDefinitionsSchema = t.Array(ContainerDefinitionSchema)

export const NetworkModeSchema = t.UnionEnum(['bridge', 'host', 'awsvpc', 'none'], {
  default: undefined,
})

export const HostVolumePropertiesSchema = t.Object(
  { sourcePath: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'Details on a container instance bind mount host volume.' },
)

export const ScopeSchema = t.UnionEnum(['task', 'shared'], { default: undefined })

export const StringMapSchema = t.Record(t.String(), StringSchema)

export const DockerVolumeConfigurationSchema = t.Object(
  {
    scope: t.Optional(t.Intersect([ScopeSchema, t.Unknown()])),
    autoprovision: t.Optional(t.Intersect([BoxedBooleanSchema, t.Unknown()])),
    driver: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    driverOpts: t.Optional(t.Intersect([StringMapSchema, t.Unknown()])),
    labels: t.Optional(t.Intersect([StringMapSchema, t.Unknown()])),
  },
  {
    description:
      "This parameter is specified when you're using Docker volumes. Docker volumes are only supported when you're using the EC2 launch type. Windows containers only support the use of the <code>local</code> driver. To use bind mounts, specify a <code>host</code> instead.",
  },
)

export const EFSTransitEncryptionSchema = t.UnionEnum(['ENABLED', 'DISABLED'], {
  default: undefined,
})

export const EFSAuthorizationConfigIAMSchema = t.UnionEnum(['ENABLED', 'DISABLED'], {
  default: undefined,
})

export const EFSAuthorizationConfigSchema = t.Object(
  {
    accessPointId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    iam: t.Optional(t.Intersect([EFSAuthorizationConfigIAMSchema, t.Unknown()])),
  },
  { description: 'The authorization configuration details for the Amazon EFS file system.' },
)

export const EFSVolumeConfigurationSchema = t.Object(
  {
    fileSystemId: t.Intersect([StringSchema, t.Unknown()]),
    rootDirectory: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    transitEncryption: t.Optional(t.Intersect([EFSTransitEncryptionSchema, t.Unknown()])),
    transitEncryptionPort: t.Optional(t.Intersect([BoxedIntegerSchema, t.Unknown()])),
    authorizationConfig: t.Optional(t.Intersect([EFSAuthorizationConfigSchema, t.Unknown()])),
  },
  {
    description:
      'This parameter is specified when you\'re using an Amazon Elastic File System file system for task storage. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/efs-volumes.html">Amazon EFS volumes</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
  },
)

export const FSxWindowsFileServerAuthorizationConfigSchema = t.Object(
  {
    credentialsParameter: t.Intersect([StringSchema, t.Unknown()]),
    domain: t.Intersect([StringSchema, t.Unknown()]),
  },
  {
    description:
      '<p>The authorization configuration details for Amazon FSx for Windows File Server file system. See <a href="https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_FSxWindowsFileServerVolumeConfiguration.html">FSxWindowsFileServerVolumeConfiguration</a> in the <i>Amazon ECS API Reference</i>.</p> <p>For more information and the input format, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/wfsx-volumes.html">Amazon FSx for Windows File Server Volumes</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>',
  },
)

export const FSxWindowsFileServerVolumeConfigurationSchema = t.Object(
  {
    fileSystemId: t.Intersect([StringSchema, t.Unknown()]),
    rootDirectory: t.Intersect([StringSchema, t.Unknown()]),
    authorizationConfig: t.Intersect([FSxWindowsFileServerAuthorizationConfigSchema, t.Unknown()]),
  },
  {
    description:
      '<p>This parameter is specified when you\'re using <a href="https://docs.aws.amazon.com/fsx/latest/WindowsGuide/what-is.html">Amazon FSx for Windows File Server</a> file system for task storage.</p> <p>For more information and the input format, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/wfsx-volumes.html">Amazon FSx for Windows File Server volumes</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>',
  },
)

export const VolumeSchema = t.Object(
  {
    name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    host: t.Optional(t.Intersect([HostVolumePropertiesSchema, t.Unknown()])),
    dockerVolumeConfiguration: t.Optional(
      t.Intersect([DockerVolumeConfigurationSchema, t.Unknown()]),
    ),
    efsVolumeConfiguration: t.Optional(t.Intersect([EFSVolumeConfigurationSchema, t.Unknown()])),
    fsxWindowsFileServerVolumeConfiguration: t.Optional(
      t.Intersect([FSxWindowsFileServerVolumeConfigurationSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'A data volume that\'s used in a task definition. For tasks that use the Amazon Elastic File System (Amazon EFS), specify an <code>efsVolumeConfiguration</code>. For Windows tasks that use Amazon FSx for Windows File Server file system, specify a <code>fsxWindowsFileServerVolumeConfiguration</code>. For tasks that use a Docker volume, specify a <code>DockerVolumeConfiguration</code>. For tasks that use a bind mount host volume, specify a <code>host</code> and optional <code>sourcePath</code>. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/using_data_volumes.html">Using Data Volumes in Tasks</a>.',
  },
)

export const VolumeListSchema = t.Array(VolumeSchema)

export const TaskDefinitionStatusSchema = t.UnionEnum(
  ['ACTIVE', 'INACTIVE', 'DELETE_IN_PROGRESS'],
  { default: undefined },
)

export const RequiresAttributesSchema = t.Array(AttributeSchema)

export const TaskDefinitionPlacementConstraintTypeSchema = t.Literal('memberOf')

export const TaskDefinitionPlacementConstraintSchema = t.Object(
  {
    type: t.Optional(t.Intersect([TaskDefinitionPlacementConstraintTypeSchema, t.Unknown()])),
    expression: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The constraint on task placement in the task definition. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-placement-constraints.html">Task placement constraints</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> <note> <p>Task placement constraints aren\'t supported for tasks run on Fargate.</p> </note>',
  },
)

export const TaskDefinitionPlacementConstraintsSchema = t.Array(
  TaskDefinitionPlacementConstraintSchema,
)

export const CompatibilitySchema = t.UnionEnum(['EC2', 'FARGATE', 'EXTERNAL'], {
  default: undefined,
})

export const CompatibilityListSchema = t.Array(CompatibilitySchema)

export const CPUArchitectureSchema = t.UnionEnum(['X86_64', 'ARM64'], { default: undefined })

export const OSFamilySchema = t.UnionEnum(
  [
    'WINDOWS_SERVER_2019_FULL',
    'WINDOWS_SERVER_2019_CORE',
    'WINDOWS_SERVER_2016_FULL',
    'WINDOWS_SERVER_2004_CORE',
    'WINDOWS_SERVER_2022_CORE',
    'WINDOWS_SERVER_2022_FULL',
    'WINDOWS_SERVER_20H2_CORE',
    'LINUX',
  ],
  { default: undefined },
)

export const RuntimePlatformSchema = t.Object(
  {
    cpuArchitecture: t.Optional(t.Intersect([CPUArchitectureSchema, t.Unknown()])),
    operatingSystemFamily: t.Optional(t.Intersect([OSFamilySchema, t.Unknown()])),
  },
  {
    description:
      '<p>Information about the platform for the Amazon ECS service or task.</p> <p>For more information about <code>RuntimePlatform</code>, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task_definition_parameters.html#runtime-platform">RuntimePlatform</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>',
  },
)

export const InferenceAcceleratorSchema = t.Object(
  {
    deviceName: t.Intersect([StringSchema, t.Unknown()]),
    deviceType: t.Intersect([StringSchema, t.Unknown()]),
  },
  {
    description:
      'Details on an Elastic Inference accelerator. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-inference.html">Working with Amazon Elastic Inference on Amazon ECS</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
  },
)

export const InferenceAcceleratorsSchema = t.Array(InferenceAcceleratorSchema)

export const PidModeSchema = t.UnionEnum(['host', 'task'], { default: undefined })

export const IpcModeSchema = t.UnionEnum(['host', 'task', 'none'], { default: undefined })

export const ProxyConfigurationTypeSchema = t.Literal('APPMESH')

export const ProxyConfigurationSchema = t.Object(
  {
    type: t.Optional(t.Intersect([ProxyConfigurationTypeSchema, t.Unknown()])),
    containerName: t.Intersect([StringSchema, t.Unknown()]),
    properties: t.Optional(t.Unknown()),
  },
  {
    description:
      '<p>The configuration details for the App Mesh proxy.</p> <p>For tasks that use the EC2 launch type, the container instances require at least version 1.26.0 of the container agent and at least version 1.26.0-1 of the <code>ecs-init</code> package to use a proxy configuration. If your container instances are launched from the Amazon ECS optimized AMI version <code>20190301</code> or later, then they contain the required versions of the container agent and <code>ecs-init</code>. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-optimized_AMI.html">Amazon ECS-optimized Linux AMI</a> </p>',
  },
)

export const EphemeralStorageSchema = t.Object(
  { sizeInGiB: t.Intersect([IntegerSchema, t.Unknown()]) },
  {
    description:
      '<p>The amount of ephemeral storage to allocate for the task. This parameter is used to expand the total amount of ephemeral storage available, beyond the default amount, for tasks hosted on Fargate. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/userguide/using_data_volumes.html">Fargate task storage</a> in the <i>Amazon ECS User Guide for Fargate</i>.</p> <note> <p>For tasks using the Fargate launch type, the task requires the following platforms:</p> <ul> <li> <p>Linux platform version <code>1.4.0</code> or later.</p> </li> <li> <p>Windows platform version <code>1.0.0</code> or later.</p> </li> </ul> </note>',
  },
)

export const TaskDefinitionSchema = t.Object(
  {
    taskDefinitionArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    containerDefinitions: t.Optional(t.Intersect([ContainerDefinitionsSchema, t.Unknown()])),
    family: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    taskRoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    executionRoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    networkMode: t.Optional(t.Intersect([NetworkModeSchema, t.Unknown()])),
    revision: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    volumes: t.Optional(t.Intersect([VolumeListSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([TaskDefinitionStatusSchema, t.Unknown()])),
    requiresAttributes: t.Optional(t.Intersect([RequiresAttributesSchema, t.Unknown()])),
    placementConstraints: t.Optional(
      t.Intersect([TaskDefinitionPlacementConstraintsSchema, t.Unknown()]),
    ),
    compatibilities: t.Optional(t.Intersect([CompatibilityListSchema, t.Unknown()])),
    runtimePlatform: t.Optional(t.Intersect([RuntimePlatformSchema, t.Unknown()])),
    requiresCompatibilities: t.Optional(t.Intersect([CompatibilityListSchema, t.Unknown()])),
    cpu: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    memory: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    inferenceAccelerators: t.Optional(t.Intersect([InferenceAcceleratorsSchema, t.Unknown()])),
    pidMode: t.Optional(t.Intersect([PidModeSchema, t.Unknown()])),
    ipcMode: t.Optional(t.Intersect([IpcModeSchema, t.Unknown()])),
    proxyConfiguration: t.Optional(t.Intersect([ProxyConfigurationSchema, t.Unknown()])),
    registeredAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    deregisteredAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    registeredBy: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ephemeralStorage: t.Optional(t.Intersect([EphemeralStorageSchema, t.Unknown()])),
  },
  {
    description:
      'The details of a task definition which describes the container and volume definitions of an Amazon Elastic Container Service task. You can specify which Docker images to use, the required resources, and other configurations related to launching the task definition through an Amazon ECS service or task.',
  },
)

export const TaskDefinitionListSchema = t.Array(TaskDefinitionSchema)

export const FailureSchema = t.Object(
  {
    arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    reason: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    detail: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'A failed resource. For a list of common causes, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/api_failures_messages.html">API failure reasons</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
  },
)

export const FailuresSchema = t.Array(FailureSchema)

export const DeleteTaskDefinitionsResponseSchema = t.Object({
  taskDefinitions: t.Optional(t.Intersect([TaskDefinitionListSchema, t.Unknown()])),
  failures: t.Optional(t.Intersect([FailuresSchema, t.Unknown()])),
})

export const DeleteTaskDefinitionsRequestSchema = t.Object(
  { taskDefinitions: t.Intersect([StringListSchema, t.Unknown()]) },
  { title: 'DeleteTaskDefinitionsRequest' },
)

export const DeleteTaskSetResponseSchema = t.Object({
  taskSet: t.Optional(t.Intersect([TaskSetSchema, t.Unknown()])),
})

export const DeleteTaskSetRequestSchema = t.Object(
  {
    cluster: t.Intersect([StringSchema, t.Unknown()]),
    service: t.Intersect([StringSchema, t.Unknown()]),
    taskSet: t.Intersect([StringSchema, t.Unknown()]),
    force: t.Optional(t.Intersect([BoxedBooleanSchema, t.Unknown()])),
  },
  { title: 'DeleteTaskSetRequest' },
)

export const TaskSetNotFoundExceptionSchema = t.Unknown()

export const LongSchema = t.Integer({ maximum: 9007199254740991 })

export const VersionInfoSchema = t.Object(
  {
    agentVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    agentHash: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    dockerVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'The Docker and Amazon ECS container agent version information about a container instance.',
  },
)

export const ResourceSchema = t.Object(
  {
    name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    type: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    doubleValue: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    longValue: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    integerValue: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    stringSetValue: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
  },
  { description: 'Describes the resources available for a container instance.' },
)

export const ResourcesSchema = t.Array(ResourceSchema)

export const AgentUpdateStatusSchema = t.UnionEnum(
  ['PENDING', 'STAGING', 'STAGED', 'UPDATING', 'UPDATED', 'FAILED'],
  { default: undefined },
)

export const InstanceHealthCheckStateSchema = t.UnionEnum(
  ['OK', 'IMPAIRED', 'INSUFFICIENT_DATA', 'INITIALIZING'],
  { default: undefined },
)

export const InstanceHealthCheckTypeSchema = t.Literal('CONTAINER_RUNTIME')

export const InstanceHealthCheckResultSchema = t.Object(
  {
    type: t.Optional(t.Intersect([InstanceHealthCheckTypeSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([InstanceHealthCheckStateSchema, t.Unknown()])),
    lastUpdated: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    lastStatusChange: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'An object representing the result of a container instance health status check.' },
)

export const InstanceHealthCheckResultListSchema = t.Array(InstanceHealthCheckResultSchema)

export const ContainerInstanceHealthStatusSchema = t.Object(
  {
    overallStatus: t.Optional(t.Intersect([InstanceHealthCheckStateSchema, t.Unknown()])),
    details: t.Optional(t.Intersect([InstanceHealthCheckResultListSchema, t.Unknown()])),
  },
  { description: 'An object representing the health status of the container instance.' },
)

export const ContainerInstanceSchema = t.Object(
  {
    containerInstanceArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ec2InstanceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    capacityProviderName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    version: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    versionInfo: t.Optional(t.Intersect([VersionInfoSchema, t.Unknown()])),
    remainingResources: t.Optional(t.Intersect([ResourcesSchema, t.Unknown()])),
    registeredResources: t.Optional(t.Intersect([ResourcesSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    statusReason: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    agentConnected: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    runningTasksCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    pendingTasksCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    agentUpdateStatus: t.Optional(t.Intersect([AgentUpdateStatusSchema, t.Unknown()])),
    attributes: t.Optional(t.Intersect([AttributesSchema, t.Unknown()])),
    registeredAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    attachments: t.Optional(t.Intersect([AttachmentsSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    healthStatus: t.Optional(t.Intersect([ContainerInstanceHealthStatusSchema, t.Unknown()])),
  },
  {
    description:
      "An Amazon EC2 or External instance that's running the Amazon ECS agent and has been registered with a cluster.",
  },
)

export const DeregisterContainerInstanceResponseSchema = t.Object(
  { containerInstance: t.Optional(t.Intersect([ContainerInstanceSchema, t.Unknown()])) },
  { example: {} },
)

export const DeregisterContainerInstanceRequestSchema = t.Object(
  {
    cluster: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    containerInstance: t.Intersect([StringSchema, t.Unknown()]),
    force: t.Optional(t.Intersect([BoxedBooleanSchema, t.Unknown()])),
  },
  { title: 'DeregisterContainerInstanceRequest' },
)

export const DeregisterTaskDefinitionResponseSchema = t.Object({
  taskDefinition: t.Optional(t.Intersect([TaskDefinitionSchema, t.Unknown()])),
})

export const DeregisterTaskDefinitionRequestSchema = t.Object(
  { taskDefinition: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'DeregisterTaskDefinitionRequest' },
)

export const CapacityProvidersSchema = t.Array(CapacityProviderSchema)

export const DescribeCapacityProvidersResponseSchema = t.Object({
  capacityProviders: t.Optional(t.Intersect([CapacityProvidersSchema, t.Unknown()])),
  failures: t.Optional(t.Intersect([FailuresSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const CapacityProviderFieldSchema = t.Literal('TAGS')

export const CapacityProviderFieldListSchema = t.Array(CapacityProviderFieldSchema)

export const DescribeCapacityProvidersRequestSchema = t.Object(
  {
    capacityProviders: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    include: t.Optional(t.Intersect([CapacityProviderFieldListSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([BoxedIntegerSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeCapacityProvidersRequest' },
)

export const ClustersSchema = t.Array(ClusterSchema)

export const DescribeClustersResponseSchema = t.Object(
  {
    clusters: t.Optional(t.Intersect([ClustersSchema, t.Unknown()])),
    failures: t.Optional(t.Intersect([FailuresSchema, t.Unknown()])),
  },
  {
    example: {
      clusters: [
        {
          clusterArn: 'arn:aws:ecs:us-east-1:aws_account_id:cluster/default',
          clusterName: 'default',
          status: 'ACTIVE',
        },
      ],
      failures: [],
    },
  },
)

export const ClusterFieldSchema = t.UnionEnum(
  ['ATTACHMENTS', 'CONFIGURATIONS', 'SETTINGS', 'STATISTICS', 'TAGS'],
  { default: undefined },
)

export const ClusterFieldListSchema = t.Array(ClusterFieldSchema)

export const DescribeClustersRequestSchema = t.Object(
  {
    clusters: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    include: t.Optional(t.Intersect([ClusterFieldListSchema, t.Unknown()])),
  },
  { title: 'DescribeClustersRequest' },
)

export const ContainerInstancesSchema = t.Array(ContainerInstanceSchema)

export const DescribeContainerInstancesResponseSchema = t.Object(
  {
    containerInstances: t.Optional(t.Intersect([ContainerInstancesSchema, t.Unknown()])),
    failures: t.Optional(t.Intersect([FailuresSchema, t.Unknown()])),
  },
  {
    example: {
      containerInstances: [
        {
          agentConnected: true,
          containerInstanceArn:
            'arn:aws:ecs:us-east-1:012345678910:container-instance/f2756532-8f13-4d53-87c9-aed50dc94cd7',
          ec2InstanceId: 'i-807f3249',
          pendingTasksCount: 0,
          registeredResources: [
            { name: 'CPU', type: 'INTEGER', doubleValue: 0, integerValue: 2048, longValue: 0 },
            { name: 'MEMORY', type: 'INTEGER', doubleValue: 0, integerValue: 3768, longValue: 0 },
            {
              name: 'PORTS',
              type: 'STRINGSET',
              doubleValue: 0,
              integerValue: 0,
              longValue: 0,
              stringSetValue: ['2376', '22', '51678', '2375'],
            },
          ],
          remainingResources: [
            { name: 'CPU', type: 'INTEGER', doubleValue: 0, integerValue: 1948, longValue: 0 },
            { name: 'MEMORY', type: 'INTEGER', doubleValue: 0, integerValue: 3668, longValue: 0 },
            {
              name: 'PORTS',
              type: 'STRINGSET',
              doubleValue: 0,
              integerValue: 0,
              longValue: 0,
              stringSetValue: ['2376', '22', '80', '51678', '2375'],
            },
          ],
          runningTasksCount: 1,
          status: 'ACTIVE',
        },
      ],
      failures: [],
    },
  },
)

export const ContainerInstanceFieldSchema = t.UnionEnum(['TAGS', 'CONTAINER_INSTANCE_HEALTH'], {
  default: undefined,
})

export const ContainerInstanceFieldListSchema = t.Array(ContainerInstanceFieldSchema)

export const DescribeContainerInstancesRequestSchema = t.Object(
  {
    cluster: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    containerInstances: t.Intersect([StringListSchema, t.Unknown()]),
    include: t.Optional(t.Intersect([ContainerInstanceFieldListSchema, t.Unknown()])),
  },
  { title: 'DescribeContainerInstancesRequest' },
)

export const ServicesSchema = t.Array(ServiceSchema)

export const DescribeServicesResponseSchema = t.Object(
  {
    services: t.Optional(t.Intersect([ServicesSchema, t.Unknown()])),
    failures: t.Optional(t.Intersect([FailuresSchema, t.Unknown()])),
  },
  {
    example: {
      failures: [],
      services: [
        {
          clusterArn: 'arn:aws:ecs:us-east-1:012345678910:cluster/default',
          createdAt: '2016-08-29T16:25:52.130Z',
          deploymentConfiguration: { maximumPercent: 200, minimumHealthyPercent: 100 },
          deployments: [
            {
              createdAt: '2016-08-29T16:25:52.130Z',
              desiredCount: 1,
              id: 'ecs-svc/9223370564341623665',
              pendingCount: 0,
              runningCount: 0,
              status: 'PRIMARY',
              taskDefinition: 'arn:aws:ecs:us-east-1:012345678910:task-definition/hello_world:6',
              updatedAt: '2016-08-29T16:25:52.130Z',
            },
          ],
          desiredCount: 1,
          events: [
            {
              createdAt: '2016-08-29T16:25:58.520Z',
              id: '38c285e5-d335-4b68-8b15-e46dedc8e88d',
              message:
                '(service ecs-simple-service) was unable to place a task because no container instance met all of its requirements. The closest matching (container-instance 3f4de1c5-ffdd-4954-af7e-75b4be0c8841) is already using a port required by your task. For more information, see the Troubleshooting section of the Amazon ECS Developer Guide.',
            },
          ],
          loadBalancers: [],
          pendingCount: 0,
          runningCount: 0,
          serviceArn: 'arn:aws:ecs:us-east-1:012345678910:service/ecs-simple-service',
          serviceName: 'ecs-simple-service',
          status: 'ACTIVE',
          taskDefinition: 'arn:aws:ecs:us-east-1:012345678910:task-definition/hello_world:6',
        },
      ],
    },
  },
)

export const ServiceFieldSchema = t.Literal('TAGS')

export const ServiceFieldListSchema = t.Array(ServiceFieldSchema)

export const DescribeServicesRequestSchema = t.Object(
  {
    cluster: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    services: t.Intersect([StringListSchema, t.Unknown()]),
    include: t.Optional(t.Intersect([ServiceFieldListSchema, t.Unknown()])),
  },
  { title: 'DescribeServicesRequest' },
)

export const DescribeTaskDefinitionResponseSchema = t.Object(
  {
    taskDefinition: t.Optional(t.Intersect([TaskDefinitionSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  {
    example: {
      taskDefinition: {
        containerDefinitions: [
          {
            name: 'wordpress',
            cpu: 10,
            environment: [],
            essential: true,
            image: 'wordpress',
            links: ['mysql'],
            memory: 500,
            mountPoints: [],
            portMappings: [{ containerPort: 80, hostPort: 80 }],
            volumesFrom: [],
          },
          {
            name: 'mysql',
            cpu: 10,
            environment: [{ name: 'MYSQL_ROOT_PASSWORD', value: 'password' }],
            essential: true,
            image: 'mysql',
            memory: 500,
            mountPoints: [],
            portMappings: [],
            volumesFrom: [],
          },
        ],
        family: 'hello_world',
        revision: 8,
        taskDefinitionArn: 'arn:aws:ecs:us-east-1:<aws_account_id>:task-definition/hello_world:8',
        volumes: [],
      },
    },
  },
)

export const TaskDefinitionFieldSchema = t.Literal('TAGS')

export const TaskDefinitionFieldListSchema = t.Array(TaskDefinitionFieldSchema)

export const DescribeTaskDefinitionRequestSchema = t.Object(
  {
    taskDefinition: t.Intersect([StringSchema, t.Unknown()]),
    include: t.Optional(t.Intersect([TaskDefinitionFieldListSchema, t.Unknown()])),
  },
  { title: 'DescribeTaskDefinitionRequest' },
)

export const DescribeTaskSetsResponseSchema = t.Object({
  taskSets: t.Optional(t.Intersect([TaskSetsSchema, t.Unknown()])),
  failures: t.Optional(t.Intersect([FailuresSchema, t.Unknown()])),
})

export const TaskSetFieldSchema = t.Literal('TAGS')

export const TaskSetFieldListSchema = t.Array(TaskSetFieldSchema)

export const DescribeTaskSetsRequestSchema = t.Object(
  {
    cluster: t.Intersect([StringSchema, t.Unknown()]),
    service: t.Intersect([StringSchema, t.Unknown()]),
    taskSets: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    include: t.Optional(t.Intersect([TaskSetFieldListSchema, t.Unknown()])),
  },
  { title: 'DescribeTaskSetsRequest' },
)

export const ConnectivitySchema = t.UnionEnum(['CONNECTED', 'DISCONNECTED'], { default: undefined })

export const NetworkBindingSchema = t.Object(
  {
    bindIP: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    containerPort: t.Optional(t.Intersect([BoxedIntegerSchema, t.Unknown()])),
    hostPort: t.Optional(t.Intersect([BoxedIntegerSchema, t.Unknown()])),
    protocol: t.Optional(t.Intersect([TransportProtocolSchema, t.Unknown()])),
    containerPortRange: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    hostPortRange: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Details on the network bindings between a container and its host container instance. After a task reaches the <code>RUNNING</code> status, manual and automatic host and container port assignments are visible in the <code>networkBindings</code> section of <a>DescribeTasks</a> API responses.',
  },
)

export const NetworkBindingsSchema = t.Array(NetworkBindingSchema)

export const NetworkInterfaceSchema = t.Object(
  {
    attachmentId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    privateIpv4Address: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ipv6Address: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'An object representing the elastic network interface for tasks that use the <code>awsvpc</code> network mode.',
  },
)

export const NetworkInterfacesSchema = t.Array(NetworkInterfaceSchema)

export const HealthStatusSchema = t.UnionEnum(['HEALTHY', 'UNHEALTHY', 'UNKNOWN'], {
  default: undefined,
})

export const ManagedAgentNameSchema = t.Literal('ExecuteCommandAgent')

export const ManagedAgentSchema = t.Object(
  {
    lastStartedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([ManagedAgentNameSchema, t.Unknown()])),
    reason: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    lastStatus: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Details about the managed agent status for the container.' },
)

export const ManagedAgentsSchema = t.Array(ManagedAgentSchema)

export const GpuIdsSchema = t.Array(StringSchema)

export const ContainerSchema = t.Object(
  {
    containerArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    taskArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    image: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    imageDigest: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    runtimeId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    lastStatus: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    exitCode: t.Optional(t.Intersect([BoxedIntegerSchema, t.Unknown()])),
    reason: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    networkBindings: t.Optional(t.Intersect([NetworkBindingsSchema, t.Unknown()])),
    networkInterfaces: t.Optional(t.Intersect([NetworkInterfacesSchema, t.Unknown()])),
    healthStatus: t.Optional(t.Intersect([HealthStatusSchema, t.Unknown()])),
    managedAgents: t.Optional(t.Intersect([ManagedAgentsSchema, t.Unknown()])),
    cpu: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    memory: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    memoryReservation: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    gpuIds: t.Optional(t.Intersect([GpuIdsSchema, t.Unknown()])),
  },
  { description: "A Docker container that's part of a task." },
)

export const ContainersSchema = t.Array(ContainerSchema)

export const ContainerOverrideSchema = t.Object(
  {
    name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    command: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    environment: t.Optional(t.Intersect([EnvironmentVariablesSchema, t.Unknown()])),
    environmentFiles: t.Optional(t.Intersect([EnvironmentFilesSchema, t.Unknown()])),
    cpu: t.Optional(t.Intersect([BoxedIntegerSchema, t.Unknown()])),
    memory: t.Optional(t.Intersect([BoxedIntegerSchema, t.Unknown()])),
    memoryReservation: t.Optional(t.Intersect([BoxedIntegerSchema, t.Unknown()])),
    resourceRequirements: t.Optional(t.Intersect([ResourceRequirementsSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The overrides that are sent to a container. An empty container override can be passed in. An example of an empty container override is <code>{"containerOverrides": [ ] }</code>. If a non-empty container override is specified, the <code>name</code> parameter must be included.</p> <p>You can use Secrets Manager or Amazon Web Services Systems Manager Parameter Store to store the sensitive data. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/secrets-envvar.html">Retrieve secrets through environment variables</a> in the Amazon ECS Developer Guide.</p>',
  },
)

export const ContainerOverridesSchema = t.Array(ContainerOverrideSchema)

export const InferenceAcceleratorOverrideSchema = t.Object(
  {
    deviceName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    deviceType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Details on an Elastic Inference accelerator task override. This parameter is used to override the Elastic Inference accelerator specified in the task definition. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-inference.html">Working with Amazon Elastic Inference on Amazon ECS</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
  },
)

export const InferenceAcceleratorOverridesSchema = t.Array(InferenceAcceleratorOverrideSchema)

export const TaskOverrideSchema = t.Object(
  {
    containerOverrides: t.Optional(t.Intersect([ContainerOverridesSchema, t.Unknown()])),
    cpu: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    inferenceAcceleratorOverrides: t.Optional(
      t.Intersect([InferenceAcceleratorOverridesSchema, t.Unknown()]),
    ),
    executionRoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    memory: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    taskRoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ephemeralStorage: t.Optional(t.Intersect([EphemeralStorageSchema, t.Unknown()])),
  },
  { description: 'The overrides that are associated with a task.' },
)

export const TaskStopCodeSchema = t.UnionEnum(
  [
    'TaskFailedToStart',
    'EssentialContainerExited',
    'UserInitiated',
    'ServiceSchedulerInitiated',
    'SpotInterruption',
    'TerminationNotice',
  ],
  { default: undefined },
)

export const TaskSchema = t.Object(
  {
    attachments: t.Optional(t.Intersect([AttachmentsSchema, t.Unknown()])),
    attributes: t.Optional(t.Intersect([AttributesSchema, t.Unknown()])),
    availabilityZone: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    capacityProviderName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    clusterArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    connectivity: t.Optional(t.Intersect([ConnectivitySchema, t.Unknown()])),
    connectivityAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    containerInstanceArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    containers: t.Optional(t.Intersect([ContainersSchema, t.Unknown()])),
    cpu: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    createdAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    desiredStatus: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    enableExecuteCommand: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    executionStoppedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    group: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    healthStatus: t.Optional(t.Intersect([HealthStatusSchema, t.Unknown()])),
    inferenceAccelerators: t.Optional(t.Intersect([InferenceAcceleratorsSchema, t.Unknown()])),
    lastStatus: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    launchType: t.Optional(t.Intersect([LaunchTypeSchema, t.Unknown()])),
    memory: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    overrides: t.Optional(t.Intersect([TaskOverrideSchema, t.Unknown()])),
    platformVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    platformFamily: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    pullStartedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    pullStoppedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    startedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    startedBy: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    stopCode: t.Optional(t.Intersect([TaskStopCodeSchema, t.Unknown()])),
    stoppedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    stoppedReason: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    stoppingAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    taskArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    taskDefinitionArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    version: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    ephemeralStorage: t.Optional(t.Intersect([EphemeralStorageSchema, t.Unknown()])),
  },
  { description: 'Details on a task in a cluster.' },
)

export const TasksSchema = t.Array(TaskSchema)

export const DescribeTasksResponseSchema = t.Object(
  {
    tasks: t.Optional(t.Intersect([TasksSchema, t.Unknown()])),
    failures: t.Optional(t.Intersect([FailuresSchema, t.Unknown()])),
  },
  {
    example: {
      failures: [],
      tasks: [
        {
          clusterArn: 'arn:aws:ecs:<region>:<aws_account_id>:cluster/default',
          containerInstanceArn:
            'arn:aws:ecs:<region>:<aws_account_id>:container-instance/18f9eda5-27d7-4c19-b133-45adc516e8fb',
          containers: [
            {
              name: 'ecs-demo',
              containerArn:
                'arn:aws:ecs:<region>:<aws_account_id>:container/7c01765b-c588-45b3-8290-4ba38bd6c5a6',
              lastStatus: 'RUNNING',
              networkBindings: [{ bindIP: '0.0.0.0', containerPort: 80, hostPort: 80 }],
              taskArn:
                'arn:aws:ecs:<region>:<aws_account_id>:task/c5cba4eb-5dad-405e-96db-71ef8eefe6a8',
            },
          ],
          desiredStatus: 'RUNNING',
          lastStatus: 'RUNNING',
          overrides: { containerOverrides: [{ name: 'ecs-demo' }] },
          startedBy: 'ecs-svc/9223370608528463088',
          taskArn:
            'arn:aws:ecs:<region>:<aws_account_id>:task/c5cba4eb-5dad-405e-96db-71ef8eefe6a8',
          taskDefinitionArn:
            'arn:aws:ecs:<region>:<aws_account_id>:task-definition/amazon-ecs-sample:1',
        },
      ],
    },
  },
)

export const TaskFieldSchema = t.Literal('TAGS')

export const TaskFieldListSchema = t.Array(TaskFieldSchema)

export const DescribeTasksRequestSchema = t.Object(
  {
    cluster: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    tasks: t.Intersect([StringListSchema, t.Unknown()]),
    include: t.Optional(t.Intersect([TaskFieldListSchema, t.Unknown()])),
  },
  { title: 'DescribeTasksRequest' },
)

export const DiscoverPollEndpointResponseSchema = t.Object({
  endpoint: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  telemetryEndpoint: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  serviceConnectEndpoint: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DiscoverPollEndpointRequestSchema = t.Object(
  {
    containerInstance: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    cluster: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DiscoverPollEndpointRequest' },
)

export const SensitiveStringSchema = t.String()

export const SessionSchema = t.Object(
  {
    sessionId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    streamUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    tokenValue: t.Optional(t.Intersect([SensitiveStringSchema, t.Unknown()])),
  },
  { description: 'The details for the execute command session.' },
)

export const ExecuteCommandResponseSchema = t.Object({
  clusterArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  containerArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  containerName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  interactive: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  session: t.Optional(t.Intersect([SessionSchema, t.Unknown()])),
  taskArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ExecuteCommandRequestSchema = t.Object(
  {
    cluster: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    container: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    command: t.Intersect([StringSchema, t.Unknown()]),
    interactive: t.Intersect([BooleanSchema, t.Unknown()]),
    task: t.Intersect([StringSchema, t.Unknown()]),
  },
  { title: 'ExecuteCommandRequest' },
)

export const TargetNotConnectedExceptionSchema = t.Unknown()

export const ProtectedTaskSchema = t.Object(
  {
    taskArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    protectionEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    expirationDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      'An object representing the protection status details for a task. You can set the protection status with the <a>UpdateTaskProtection</a> API and get the status of tasks with the <a>GetTaskProtection</a> API.',
  },
)

export const ProtectedTasksSchema = t.Array(ProtectedTaskSchema)

export const GetTaskProtectionResponseSchema = t.Object(
  {
    protectedTasks: t.Optional(t.Intersect([ProtectedTasksSchema, t.Unknown()])),
    failures: t.Optional(t.Intersect([FailuresSchema, t.Unknown()])),
  },
  {
    example: {
      failures: [],
      protectedTasks: [
        {
          expirationDate: '2022-11-02T06:56:32.553Z',
          protectionEnabled: true,
          taskArn: 'arn:aws:ecs:us-west-2:012345678910:task/b8b1cf532d0e46ba8d44a40d1de16772',
        },
      ],
    },
  },
)

export const GetTaskProtectionRequestSchema = t.Object(
  {
    cluster: t.Intersect([StringSchema, t.Unknown()]),
    tasks: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
  },
  { title: 'GetTaskProtectionRequest' },
)

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const SettingsSchema = t.Array(SettingSchema)

export const ListAccountSettingsResponseSchema = t.Object(
  {
    settings: t.Optional(t.Intersect([SettingsSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    example: {
      settings: [
        {
          name: 'containerInstanceLongArnFormat',
          value: 'disabled',
          principalArn: 'arn:aws:iam::<aws_account_id>:user/principalName',
        },
        {
          name: 'serviceLongArnFormat',
          value: 'enabled',
          principalArn: 'arn:aws:iam::<aws_account_id>:user/principalName',
        },
        {
          name: 'taskLongArnFormat',
          value: 'disabled',
          principalArn: 'arn:aws:iam::<aws_account_id>:user/principalName',
        },
      ],
    },
  },
)

export const ListAccountSettingsRequestSchema = t.Object(
  {
    name: t.Optional(t.Intersect([SettingNameSchema, t.Unknown()])),
    value: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    principalArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    effectiveSettings: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { title: 'ListAccountSettingsRequest' },
)

export const ListAttributesResponseSchema = t.Object({
  attributes: t.Optional(t.Intersect([AttributesSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ListAttributesRequestSchema = t.Object(
  {
    cluster: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    targetType: t.Intersect([TargetTypeSchema, t.Unknown()]),
    attributeName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    attributeValue: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([BoxedIntegerSchema, t.Unknown()])),
  },
  { title: 'ListAttributesRequest' },
)

export const ListClustersResponseSchema = t.Object(
  {
    clusterArns: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    example: {
      clusterArns: [
        'arn:aws:ecs:us-east-1:<aws_account_id>:cluster/test',
        'arn:aws:ecs:us-east-1:<aws_account_id>:cluster/default',
      ],
    },
  },
)

export const ListClustersRequestSchema = t.Object(
  {
    nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([BoxedIntegerSchema, t.Unknown()])),
  },
  { title: 'ListClustersRequest' },
)

export const ListContainerInstancesResponseSchema = t.Object(
  {
    containerInstanceArns: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    example: {
      containerInstanceArns: [
        'arn:aws:ecs:us-east-1:<aws_account_id>:container-instance/f6bbb147-5370-4ace-8c73-c7181ded911f',
        'arn:aws:ecs:us-east-1:<aws_account_id>:container-instance/ffe3d344-77e2-476c-a4d0-bf560ad50acb',
      ],
    },
  },
)

export const ContainerInstanceStatusSchema = t.UnionEnum(
  ['ACTIVE', 'DRAINING', 'REGISTERING', 'DEREGISTERING', 'REGISTRATION_FAILED'],
  { default: undefined },
)

export const ListContainerInstancesRequestSchema = t.Object(
  {
    cluster: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    filter: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([BoxedIntegerSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([ContainerInstanceStatusSchema, t.Unknown()])),
  },
  { title: 'ListContainerInstancesRequest' },
)

export const ListServicesResponseSchema = t.Object(
  {
    serviceArns: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { example: { serviceArns: ['arn:aws:ecs:us-east-1:012345678910:service/my-http-service'] } },
)

export const ListServicesRequestSchema = t.Object(
  {
    cluster: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([BoxedIntegerSchema, t.Unknown()])),
    launchType: t.Optional(t.Intersect([LaunchTypeSchema, t.Unknown()])),
    schedulingStrategy: t.Optional(t.Intersect([SchedulingStrategySchema, t.Unknown()])),
  },
  { title: 'ListServicesRequest' },
)

export const ListServicesByNamespaceResponseSchema = t.Object({
  serviceArns: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ListServicesByNamespaceRequestSchema = t.Object(
  {
    namespace: t.Intersect([StringSchema, t.Unknown()]),
    nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([BoxedIntegerSchema, t.Unknown()])),
  },
  { title: 'ListServicesByNamespaceRequest' },
)

export const ListTagsForResourceResponseSchema = t.Object(
  { tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])) },
  { example: { tags: [{ key: 'team', value: 'dev' }] } },
)

export const ListTagsForResourceRequestSchema = t.Object(
  { resourceArn: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'ListTagsForResourceRequest' },
)

export const ListTaskDefinitionFamiliesResponseSchema = t.Object(
  {
    families: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { example: { families: ['hpcc', 'hpcc-c4-8xlarge'] } },
)

export const TaskDefinitionFamilyStatusSchema = t.UnionEnum(['ACTIVE', 'INACTIVE', 'ALL'], {
  default: undefined,
})

export const ListTaskDefinitionFamiliesRequestSchema = t.Object(
  {
    familyPrefix: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([TaskDefinitionFamilyStatusSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([BoxedIntegerSchema, t.Unknown()])),
  },
  { title: 'ListTaskDefinitionFamiliesRequest' },
)

export const ListTaskDefinitionsResponseSchema = t.Object(
  {
    taskDefinitionArns: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    example: {
      taskDefinitionArns: [
        'arn:aws:ecs:us-east-1:<aws_account_id>:task-definition/wordpress:3',
        'arn:aws:ecs:us-east-1:<aws_account_id>:task-definition/wordpress:4',
        'arn:aws:ecs:us-east-1:<aws_account_id>:task-definition/wordpress:5',
        'arn:aws:ecs:us-east-1:<aws_account_id>:task-definition/wordpress:6',
      ],
    },
  },
)

export const SortOrderSchema = t.UnionEnum(['ASC', 'DESC'], { default: undefined })

export const ListTaskDefinitionsRequestSchema = t.Object(
  {
    familyPrefix: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([TaskDefinitionStatusSchema, t.Unknown()])),
    sort: t.Optional(t.Intersect([SortOrderSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([BoxedIntegerSchema, t.Unknown()])),
  },
  { title: 'ListTaskDefinitionsRequest' },
)

export const ListTasksResponseSchema = t.Object(
  {
    taskArns: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    example: {
      taskArns: ['arn:aws:ecs:us-east-1:012345678910:task/0cc43cdb-3bee-4407-9c26-c0e6ea5bee84'],
    },
  },
)

export const DesiredStatusSchema = t.UnionEnum(['RUNNING', 'PENDING', 'STOPPED'], {
  default: undefined,
})

export const ListTasksRequestSchema = t.Object(
  {
    cluster: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    containerInstance: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    family: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([BoxedIntegerSchema, t.Unknown()])),
    startedBy: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    serviceName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    desiredStatus: t.Optional(t.Intersect([DesiredStatusSchema, t.Unknown()])),
    launchType: t.Optional(t.Intersect([LaunchTypeSchema, t.Unknown()])),
  },
  { title: 'ListTasksRequest' },
)

export const PutAccountSettingResponseSchema = t.Object(
  { setting: t.Optional(t.Intersect([SettingSchema, t.Unknown()])) },
  {
    example: {
      setting: {
        name: 'containerInstanceLongArnFormat',
        value: 'enabled',
        principalArn: 'arn:aws:iam::<aws_account_id>:user/principalName',
      },
    },
  },
)

export const PutAccountSettingRequestSchema = t.Object(
  {
    name: t.Intersect([SettingNameSchema, t.Unknown()]),
    value: t.Intersect([StringSchema, t.Unknown()]),
    principalArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'PutAccountSettingRequest' },
)

export const PutAccountSettingDefaultResponseSchema = t.Object(
  { setting: t.Optional(t.Intersect([SettingSchema, t.Unknown()])) },
  {
    example: {
      setting: {
        name: 'serviceLongArnFormat',
        value: 'enabled',
        principalArn: 'arn:aws:iam::<aws_account_id>:root',
      },
    },
  },
)

export const PutAccountSettingDefaultRequestSchema = t.Object(
  {
    name: t.Intersect([SettingNameSchema, t.Unknown()]),
    value: t.Intersect([StringSchema, t.Unknown()]),
  },
  { title: 'PutAccountSettingDefaultRequest' },
)

export const PutAttributesResponseSchema = t.Object({
  attributes: t.Optional(t.Intersect([AttributesSchema, t.Unknown()])),
})

export const PutAttributesRequestSchema = t.Object(
  {
    cluster: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    attributes: t.Intersect([AttributesSchema, t.Unknown()]),
  },
  { title: 'PutAttributesRequest' },
)

export const AttributeLimitExceededExceptionSchema = t.Unknown()

export const PutClusterCapacityProvidersResponseSchema = t.Object({
  cluster: t.Optional(t.Intersect([ClusterSchema, t.Unknown()])),
})

export const PutClusterCapacityProvidersRequestSchema = t.Object(
  {
    cluster: t.Intersect([StringSchema, t.Unknown()]),
    capacityProviders: t.Intersect([StringListSchema, t.Unknown()]),
    defaultCapacityProviderStrategy: t.Intersect([CapacityProviderStrategySchema, t.Unknown()]),
  },
  { title: 'PutClusterCapacityProvidersRequest' },
)

export const ResourceInUseExceptionSchema = t.Unknown()

export const RegisterContainerInstanceResponseSchema = t.Object({
  containerInstance: t.Optional(t.Intersect([ContainerInstanceSchema, t.Unknown()])),
})

export const PlatformDeviceTypeSchema = t.Literal('GPU')

export const PlatformDeviceSchema = t.Object(
  {
    id: t.Intersect([StringSchema, t.Unknown()]),
    type: t.Intersect([PlatformDeviceTypeSchema, t.Unknown()]),
  },
  {
    description:
      'The devices that are available on the container instance. The only supported device type is a GPU.',
  },
)

export const PlatformDevicesSchema = t.Array(PlatformDeviceSchema)

export const RegisterContainerInstanceRequestSchema = t.Object(
  {
    cluster: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    instanceIdentityDocument: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    instanceIdentityDocumentSignature: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    totalResources: t.Optional(t.Intersect([ResourcesSchema, t.Unknown()])),
    versionInfo: t.Optional(t.Intersect([VersionInfoSchema, t.Unknown()])),
    containerInstanceArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    attributes: t.Optional(t.Intersect([AttributesSchema, t.Unknown()])),
    platformDevices: t.Optional(t.Intersect([PlatformDevicesSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { title: 'RegisterContainerInstanceRequest' },
)

export const RegisterTaskDefinitionResponseSchema = t.Object(
  {
    taskDefinition: t.Optional(t.Intersect([TaskDefinitionSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  {
    example: {
      taskDefinition: {
        containerDefinitions: [
          {
            name: 'sleep',
            command: ['sleep', '360'],
            cpu: 10,
            environment: [],
            essential: true,
            image: 'busybox',
            memory: 10,
            mountPoints: [],
            portMappings: [],
            volumesFrom: [],
          },
        ],
        family: 'sleep360',
        revision: 1,
        taskDefinitionArn: 'arn:aws:ecs:us-east-1:<aws_account_id>:task-definition/sleep360:19',
        volumes: [],
      },
    },
  },
)

export const RegisterTaskDefinitionRequestSchema = t.Object(
  {
    family: t.Intersect([StringSchema, t.Unknown()]),
    taskRoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    executionRoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    networkMode: t.Optional(t.Intersect([NetworkModeSchema, t.Unknown()])),
    containerDefinitions: t.Intersect([ContainerDefinitionsSchema, t.Unknown()]),
    volumes: t.Optional(t.Intersect([VolumeListSchema, t.Unknown()])),
    placementConstraints: t.Optional(
      t.Intersect([TaskDefinitionPlacementConstraintsSchema, t.Unknown()]),
    ),
    requiresCompatibilities: t.Optional(t.Intersect([CompatibilityListSchema, t.Unknown()])),
    cpu: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    memory: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    pidMode: t.Optional(t.Intersect([PidModeSchema, t.Unknown()])),
    ipcMode: t.Optional(t.Intersect([IpcModeSchema, t.Unknown()])),
    proxyConfiguration: t.Optional(t.Intersect([ProxyConfigurationSchema, t.Unknown()])),
    inferenceAccelerators: t.Optional(t.Intersect([InferenceAcceleratorsSchema, t.Unknown()])),
    ephemeralStorage: t.Optional(t.Intersect([EphemeralStorageSchema, t.Unknown()])),
    runtimePlatform: t.Optional(t.Intersect([RuntimePlatformSchema, t.Unknown()])),
  },
  { title: 'RegisterTaskDefinitionRequest' },
)

export const RunTaskResponseSchema = t.Object(
  {
    tasks: t.Optional(t.Intersect([TasksSchema, t.Unknown()])),
    failures: t.Optional(t.Intersect([FailuresSchema, t.Unknown()])),
  },
  {
    example: {
      tasks: [
        {
          containerInstanceArn:
            'arn:aws:ecs:us-east-1:<aws_account_id>:container-instance/ffe3d344-77e2-476c-a4d0-bf560ad50acb',
          containers: [
            {
              name: 'sleep',
              containerArn:
                'arn:aws:ecs:us-east-1:<aws_account_id>:container/58591c8e-be29-4ddf-95aa-ee459d4c59fd',
              lastStatus: 'PENDING',
              taskArn:
                'arn:aws:ecs:us-east-1:<aws_account_id>:task/a9f21ea7-c9f5-44b1-b8e6-b31f50ed33c0',
            },
          ],
          desiredStatus: 'RUNNING',
          lastStatus: 'PENDING',
          overrides: { containerOverrides: [{ name: 'sleep' }] },
          taskArn:
            'arn:aws:ecs:us-east-1:<aws_account_id>:task/a9f21ea7-c9f5-44b1-b8e6-b31f50ed33c0',
          taskDefinitionArn: 'arn:aws:ecs:us-east-1:<aws_account_id>:task-definition/sleep360:1',
        },
      ],
    },
  },
)

export const RunTaskRequestSchema = t.Object(
  {
    capacityProviderStrategy: t.Optional(
      t.Intersect([CapacityProviderStrategySchema, t.Unknown()]),
    ),
    cluster: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    count: t.Optional(t.Intersect([BoxedIntegerSchema, t.Unknown()])),
    enableECSManagedTags: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    enableExecuteCommand: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    group: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    launchType: t.Optional(t.Intersect([LaunchTypeSchema, t.Unknown()])),
    networkConfiguration: t.Optional(t.Intersect([NetworkConfigurationSchema, t.Unknown()])),
    overrides: t.Optional(t.Intersect([TaskOverrideSchema, t.Unknown()])),
    placementConstraints: t.Optional(t.Intersect([PlacementConstraintsSchema, t.Unknown()])),
    placementStrategy: t.Optional(t.Intersect([PlacementStrategiesSchema, t.Unknown()])),
    platformVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    propagateTags: t.Optional(t.Intersect([PropagateTagsSchema, t.Unknown()])),
    referenceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    startedBy: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    taskDefinition: t.Intersect([StringSchema, t.Unknown()]),
  },
  { title: 'RunTaskRequest' },
)

export const BlockedExceptionSchema = t.Unknown()

export const StartTaskResponseSchema = t.Object({
  tasks: t.Optional(t.Intersect([TasksSchema, t.Unknown()])),
  failures: t.Optional(t.Intersect([FailuresSchema, t.Unknown()])),
})

export const StartTaskRequestSchema = t.Object(
  {
    cluster: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    containerInstances: t.Intersect([StringListSchema, t.Unknown()]),
    enableECSManagedTags: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    enableExecuteCommand: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    group: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    networkConfiguration: t.Optional(t.Intersect([NetworkConfigurationSchema, t.Unknown()])),
    overrides: t.Optional(t.Intersect([TaskOverrideSchema, t.Unknown()])),
    propagateTags: t.Optional(t.Intersect([PropagateTagsSchema, t.Unknown()])),
    referenceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    startedBy: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    taskDefinition: t.Intersect([StringSchema, t.Unknown()]),
  },
  { title: 'StartTaskRequest' },
)

export const StopTaskResponseSchema = t.Object({
  task: t.Optional(t.Intersect([TaskSchema, t.Unknown()])),
})

export const StopTaskRequestSchema = t.Object(
  {
    cluster: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    task: t.Intersect([StringSchema, t.Unknown()]),
    reason: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'StopTaskRequest' },
)

export const SubmitAttachmentStateChangesResponseSchema = t.Object({
  acknowledgment: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const AttachmentStateChangeSchema = t.Object(
  {
    attachmentArn: t.Intersect([StringSchema, t.Unknown()]),
    status: t.Intersect([StringSchema, t.Unknown()]),
  },
  { description: 'An object representing a change in state for a task attachment.' },
)

export const AttachmentStateChangesSchema = t.Array(AttachmentStateChangeSchema)

export const SubmitAttachmentStateChangesRequestSchema = t.Object(
  {
    cluster: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    attachments: t.Intersect([AttachmentStateChangesSchema, t.Unknown()]),
  },
  { title: 'SubmitAttachmentStateChangesRequest' },
)

export const SubmitContainerStateChangeResponseSchema = t.Object({
  acknowledgment: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const SubmitContainerStateChangeRequestSchema = t.Object(
  {
    cluster: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    task: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    containerName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    runtimeId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    exitCode: t.Optional(t.Intersect([BoxedIntegerSchema, t.Unknown()])),
    reason: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    networkBindings: t.Optional(t.Intersect([NetworkBindingsSchema, t.Unknown()])),
  },
  { title: 'SubmitContainerStateChangeRequest' },
)

export const SubmitTaskStateChangeResponseSchema = t.Object({
  acknowledgment: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ContainerStateChangeSchema = t.Object(
  {
    containerName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    imageDigest: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    runtimeId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    exitCode: t.Optional(t.Intersect([BoxedIntegerSchema, t.Unknown()])),
    networkBindings: t.Optional(t.Intersect([NetworkBindingsSchema, t.Unknown()])),
    reason: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'An object that represents a change in state for a container.' },
)

export const ContainerStateChangesSchema = t.Array(ContainerStateChangeSchema)

export const ManagedAgentStateChangeSchema = t.Object(
  {
    containerName: t.Intersect([StringSchema, t.Unknown()]),
    managedAgentName: t.Intersect([ManagedAgentNameSchema, t.Unknown()]),
    status: t.Intersect([StringSchema, t.Unknown()]),
    reason: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'An object representing a change in state for a managed agent.' },
)

export const ManagedAgentStateChangesSchema = t.Array(ManagedAgentStateChangeSchema)

export const SubmitTaskStateChangeRequestSchema = t.Object(
  {
    cluster: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    task: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    reason: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    containers: t.Optional(t.Intersect([ContainerStateChangesSchema, t.Unknown()])),
    attachments: t.Optional(t.Intersect([AttachmentStateChangesSchema, t.Unknown()])),
    managedAgents: t.Optional(t.Intersect([ManagedAgentStateChangesSchema, t.Unknown()])),
    pullStartedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    pullStoppedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    executionStoppedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { title: 'SubmitTaskStateChangeRequest' },
)

export const TagResourceResponseSchema = t.Object({}, { example: {} })

export const TagResourceRequestSchema = t.Object(
  {
    resourceArn: t.Intersect([StringSchema, t.Unknown()]),
    tags: t.Intersect([TagsSchema, t.Unknown()]),
  },
  { title: 'TagResourceRequest' },
)

export const UntagResourceResponseSchema = t.Object({}, { example: {} })

export const TagKeysSchema = t.Array(TagKeySchema)

export const UntagResourceRequestSchema = t.Object(
  {
    resourceArn: t.Intersect([StringSchema, t.Unknown()]),
    tagKeys: t.Intersect([TagKeysSchema, t.Unknown()]),
  },
  { title: 'UntagResourceRequest' },
)

export const UpdateCapacityProviderResponseSchema = t.Object({
  capacityProvider: t.Optional(t.Intersect([CapacityProviderSchema, t.Unknown()])),
})

export const AutoScalingGroupProviderUpdateSchema = t.Object(
  {
    managedScaling: t.Optional(t.Intersect([ManagedScalingSchema, t.Unknown()])),
    managedTerminationProtection: t.Optional(
      t.Intersect([ManagedTerminationProtectionSchema, t.Unknown()]),
    ),
  },
  { description: 'The details of the Auto Scaling group capacity provider to update.' },
)

export const UpdateCapacityProviderRequestSchema = t.Object(
  {
    name: t.Intersect([StringSchema, t.Unknown()]),
    autoScalingGroupProvider: t.Intersect([AutoScalingGroupProviderUpdateSchema, t.Unknown()]),
  },
  { title: 'UpdateCapacityProviderRequest' },
)

export const UpdateClusterResponseSchema = t.Object({
  cluster: t.Optional(t.Intersect([ClusterSchema, t.Unknown()])),
})

export const UpdateClusterRequestSchema = t.Object(
  {
    cluster: t.Intersect([StringSchema, t.Unknown()]),
    settings: t.Optional(t.Intersect([ClusterSettingsSchema, t.Unknown()])),
    configuration: t.Optional(t.Intersect([ClusterConfigurationSchema, t.Unknown()])),
    serviceConnectDefaults: t.Optional(
      t.Intersect([ClusterServiceConnectDefaultsRequestSchema, t.Unknown()]),
    ),
  },
  { title: 'UpdateClusterRequest' },
)

export const UpdateClusterSettingsResponseSchema = t.Object({
  cluster: t.Optional(t.Intersect([ClusterSchema, t.Unknown()])),
})

export const UpdateClusterSettingsRequestSchema = t.Object(
  {
    cluster: t.Intersect([StringSchema, t.Unknown()]),
    settings: t.Intersect([ClusterSettingsSchema, t.Unknown()]),
  },
  { title: 'UpdateClusterSettingsRequest' },
)

export const UpdateContainerAgentResponseSchema = t.Object({
  containerInstance: t.Optional(t.Intersect([ContainerInstanceSchema, t.Unknown()])),
})

export const UpdateContainerAgentRequestSchema = t.Object(
  {
    cluster: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    containerInstance: t.Intersect([StringSchema, t.Unknown()]),
  },
  { title: 'UpdateContainerAgentRequest' },
)

export const NoUpdateAvailableExceptionSchema = t.Unknown()

export const MissingVersionExceptionSchema = t.Unknown()

export const UpdateContainerInstancesStateResponseSchema = t.Object({
  containerInstances: t.Optional(t.Intersect([ContainerInstancesSchema, t.Unknown()])),
  failures: t.Optional(t.Intersect([FailuresSchema, t.Unknown()])),
})

export const UpdateContainerInstancesStateRequestSchema = t.Object(
  {
    cluster: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    containerInstances: t.Intersect([StringListSchema, t.Unknown()]),
    status: t.Intersect([ContainerInstanceStatusSchema, t.Unknown()]),
  },
  { title: 'UpdateContainerInstancesStateRequest' },
)

export const UpdateServiceResponseSchema = t.Object(
  { service: t.Optional(t.Intersect([ServiceSchema, t.Unknown()])) },
  { example: {} },
)

export const UpdateServiceRequestSchema = t.Object(
  {
    cluster: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    service: t.Intersect([StringSchema, t.Unknown()]),
    desiredCount: t.Optional(t.Intersect([BoxedIntegerSchema, t.Unknown()])),
    taskDefinition: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    capacityProviderStrategy: t.Optional(
      t.Intersect([CapacityProviderStrategySchema, t.Unknown()]),
    ),
    deploymentConfiguration: t.Optional(t.Intersect([DeploymentConfigurationSchema, t.Unknown()])),
    networkConfiguration: t.Optional(t.Intersect([NetworkConfigurationSchema, t.Unknown()])),
    placementConstraints: t.Optional(t.Intersect([PlacementConstraintsSchema, t.Unknown()])),
    placementStrategy: t.Optional(t.Intersect([PlacementStrategiesSchema, t.Unknown()])),
    platformVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    forceNewDeployment: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    healthCheckGracePeriodSeconds: t.Optional(t.Intersect([BoxedIntegerSchema, t.Unknown()])),
    enableExecuteCommand: t.Optional(t.Intersect([BoxedBooleanSchema, t.Unknown()])),
    enableECSManagedTags: t.Optional(t.Intersect([BoxedBooleanSchema, t.Unknown()])),
    loadBalancers: t.Optional(t.Intersect([LoadBalancersSchema, t.Unknown()])),
    propagateTags: t.Optional(t.Intersect([PropagateTagsSchema, t.Unknown()])),
    serviceRegistries: t.Optional(t.Intersect([ServiceRegistriesSchema, t.Unknown()])),
    serviceConnectConfiguration: t.Optional(
      t.Intersect([ServiceConnectConfigurationSchema, t.Unknown()]),
    ),
  },
  { title: 'UpdateServiceRequest' },
)

export const UpdateServicePrimaryTaskSetResponseSchema = t.Object({
  taskSet: t.Optional(t.Intersect([TaskSetSchema, t.Unknown()])),
})

export const UpdateServicePrimaryTaskSetRequestSchema = t.Object(
  {
    cluster: t.Intersect([StringSchema, t.Unknown()]),
    service: t.Intersect([StringSchema, t.Unknown()]),
    primaryTaskSet: t.Intersect([StringSchema, t.Unknown()]),
  },
  { title: 'UpdateServicePrimaryTaskSetRequest' },
)

export const UpdateTaskProtectionResponseSchema = t.Object(
  {
    protectedTasks: t.Optional(t.Intersect([ProtectedTasksSchema, t.Unknown()])),
    failures: t.Optional(t.Intersect([FailuresSchema, t.Unknown()])),
  },
  {
    example: {
      failures: [],
      protectedTasks: [
        {
          protectionEnabled: false,
          taskArn: 'arn:aws:ecs:us-west-2:012345678910:task/b8b1cf532d0e46ba8d44a40d1de16772',
        },
      ],
    },
  },
)

export const UpdateTaskProtectionRequestSchema = t.Object(
  {
    cluster: t.Intersect([StringSchema, t.Unknown()]),
    tasks: t.Intersect([StringListSchema, t.Unknown()]),
    protectionEnabled: t.Intersect([BooleanSchema, t.Unknown()]),
    expiresInMinutes: t.Optional(t.Intersect([BoxedIntegerSchema, t.Unknown()])),
  },
  { title: 'UpdateTaskProtectionRequest' },
)

export const UpdateTaskSetResponseSchema = t.Object({
  taskSet: t.Optional(t.Intersect([TaskSetSchema, t.Unknown()])),
})

export const UpdateTaskSetRequestSchema = t.Object(
  {
    cluster: t.Intersect([StringSchema, t.Unknown()]),
    service: t.Intersect([StringSchema, t.Unknown()]),
    taskSet: t.Intersect([StringSchema, t.Unknown()]),
    scale: t.Intersect([ScaleSchema, t.Unknown()]),
  },
  { title: 'UpdateTaskSetRequest' },
)

export const ProxyConfigurationPropertiesSchema = t.Array(KeyValuePairSchema)
