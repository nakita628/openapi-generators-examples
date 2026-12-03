import { t } from 'elysia'

export const KeySchema = t.String()

export const ValueSchema = t.String()

export const TagSchema = t.Object(
  {
    Key: t.Optional(t.Intersect([KeySchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([ValueSchema, t.Unknown()])),
  },
  { description: 'Information about a tag.' },
)

export const TagListSchema = t.Array(TagSchema)

export const InstanceNameSchema = t.String()

export const InstanceNameListSchema = t.Array(InstanceNameSchema)

export const AddTagsToOnPremisesInstancesInputSchema = t.Object(
  {
    tags: t.Intersect([TagListSchema, t.Unknown()]),
    instanceNames: t.Intersect([InstanceNameListSchema, t.Unknown()]),
  },
  {
    title: 'AddTagsToOnPremisesInstancesInput',
    description: 'Represents the input of, and adds tags to, an on-premises instance operation.',
  },
)

export const InstanceNameRequiredExceptionSchema = t.Unknown()

export const InvalidInstanceNameExceptionSchema = t.Unknown()

export const TagRequiredExceptionSchema = t.Unknown()

export const InvalidTagExceptionSchema = t.Unknown()

export const TagLimitExceededExceptionSchema = t.Unknown()

export const InstanceLimitExceededExceptionSchema = t.Unknown()

export const InstanceNotRegisteredExceptionSchema = t.Unknown()

export const ApplicationNameSchema = t.String({ minLength: 1, maxLength: 100 })

export const ErrorMessageSchema = t.String()

export const RevisionLocationTypeSchema = t.UnionEnum(
  ['S3', 'GitHub', 'String', 'AppSpecContent'],
  { default: undefined },
)

export const S3BucketSchema = t.String()

export const S3KeySchema = t.String()

export const BundleTypeSchema = t.UnionEnum(['tar', 'tgz', 'zip', 'YAML', 'JSON'], {
  default: undefined,
})

export const VersionIdSchema = t.String()

export const ETagSchema = t.String()

export const S3LocationSchema = t.Object(
  {
    bucket: t.Optional(t.Intersect([S3BucketSchema, t.Unknown()])),
    key: t.Optional(t.Intersect([S3KeySchema, t.Unknown()])),
    bundleType: t.Optional(t.Intersect([BundleTypeSchema, t.Unknown()])),
    version: t.Optional(t.Intersect([VersionIdSchema, t.Unknown()])),
    eTag: t.Optional(t.Intersect([ETagSchema, t.Unknown()])),
  },
  { description: 'Information about the location of application artifacts stored in Amazon S3.' },
)

export const RepositorySchema = t.String()

export const CommitIdSchema = t.String()

export const GitHubLocationSchema = t.Object(
  {
    repository: t.Optional(t.Intersect([RepositorySchema, t.Unknown()])),
    commitId: t.Optional(t.Intersect([CommitIdSchema, t.Unknown()])),
  },
  { description: 'Information about the location of application artifacts stored in GitHub.' },
)

export const RawStringContentSchema = t.String()

export const RawStringSha256Schema = t.String()

export const RawStringSchema = t.Object(
  {
    content: t.Optional(t.Intersect([RawStringContentSchema, t.Unknown()])),
    sha256: t.Optional(t.Intersect([RawStringSha256Schema, t.Unknown()])),
  },
  {
    description:
      'A revision for an Lambda deployment that is a YAML-formatted or JSON-formatted string. For Lambda deployments, the revision is the same as the AppSpec file.RawString and String revision type are deprecated, use AppSpecContent type instead.',
    deprecated: true,
  },
)

export const AppSpecContentSchema = t.Object(
  {
    content: t.Optional(t.Intersect([RawStringContentSchema, t.Unknown()])),
    sha256: t.Optional(t.Intersect([RawStringSha256Schema, t.Unknown()])),
  },
  {
    description:
      ' A revision for an Lambda or Amazon ECS deployment that is a YAML-formatted or JSON-formatted string. For Lambda and Amazon ECS deployments, the revision is the same as the AppSpec file. This method replaces the deprecated <code>RawString</code> data type. ',
  },
)

export const RevisionLocationSchema = t.Object(
  {
    revisionType: t.Optional(t.Intersect([RevisionLocationTypeSchema, t.Unknown()])),
    s3Location: t.Optional(t.Intersect([S3LocationSchema, t.Unknown()])),
    gitHubLocation: t.Optional(t.Intersect([GitHubLocationSchema, t.Unknown()])),
    string: t.Optional(t.Intersect([RawStringSchema, t.Unknown()])),
    appSpecContent: t.Optional(t.Intersect([AppSpecContentSchema, t.Unknown()])),
  },
  { description: 'Information about the location of an application revision.' },
)

export const DescriptionSchema = t.String()

export const DeploymentGroupNameSchema = t.String({ minLength: 1, maxLength: 100 })

export const DeploymentGroupsListSchema = t.Array(DeploymentGroupNameSchema)

export const TimestampSchema = t.Date()

export const GenericRevisionInfoSchema = t.Object(
  {
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    deploymentGroups: t.Optional(t.Intersect([DeploymentGroupsListSchema, t.Unknown()])),
    firstUsedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    lastUsedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    registerTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'Information about an application revision.' },
)

export const RevisionInfoSchema = t.Object(
  {
    revisionLocation: t.Optional(t.Intersect([RevisionLocationSchema, t.Unknown()])),
    genericRevisionInfo: t.Optional(t.Intersect([GenericRevisionInfoSchema, t.Unknown()])),
  },
  { description: 'Information about an application revision.' },
)

export const RevisionInfoListSchema = t.Array(RevisionInfoSchema)

export const BatchGetApplicationRevisionsOutputSchema = t.Object(
  {
    applicationName: t.Optional(t.Intersect([ApplicationNameSchema, t.Unknown()])),
    errorMessage: t.Optional(t.Intersect([ErrorMessageSchema, t.Unknown()])),
    revisions: t.Optional(t.Intersect([RevisionInfoListSchema, t.Unknown()])),
  },
  {
    description: 'Represents the output of a <code>BatchGetApplicationRevisions</code> operation.',
  },
)

export const RevisionLocationListSchema = t.Array(RevisionLocationSchema)

export const BatchGetApplicationRevisionsInputSchema = t.Object(
  {
    applicationName: t.Intersect([ApplicationNameSchema, t.Unknown()]),
    revisions: t.Intersect([RevisionLocationListSchema, t.Unknown()]),
  },
  {
    title: 'BatchGetApplicationRevisionsInput',
    description: 'Represents the input of a <code>BatchGetApplicationRevisions</code> operation.',
  },
)

export const ApplicationDoesNotExistExceptionSchema = t.Unknown()

export const ApplicationNameRequiredExceptionSchema = t.Unknown()

export const InvalidApplicationNameExceptionSchema = t.Unknown()

export const RevisionRequiredExceptionSchema = t.Unknown()

export const InvalidRevisionExceptionSchema = t.Unknown()

export const BatchLimitExceededExceptionSchema = t.Unknown()

export const ApplicationIdSchema = t.String()

export const BooleanSchema = t.Boolean()

export const GitHubAccountTokenNameSchema = t.String()

export const ComputePlatformSchema = t.UnionEnum(['Server', 'Lambda', 'ECS'], {
  default: undefined,
})

export const ApplicationInfoSchema = t.Object(
  {
    applicationId: t.Optional(t.Intersect([ApplicationIdSchema, t.Unknown()])),
    applicationName: t.Optional(t.Intersect([ApplicationNameSchema, t.Unknown()])),
    createTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    linkedToGitHub: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    gitHubAccountName: t.Optional(t.Intersect([GitHubAccountTokenNameSchema, t.Unknown()])),
    computePlatform: t.Optional(t.Intersect([ComputePlatformSchema, t.Unknown()])),
  },
  { description: 'Information about an application.' },
)

export const ApplicationsInfoListSchema = t.Array(ApplicationInfoSchema)

export const BatchGetApplicationsOutputSchema = t.Object(
  { applicationsInfo: t.Optional(t.Intersect([ApplicationsInfoListSchema, t.Unknown()])) },
  { description: 'Represents the output of a <code>BatchGetApplications</code> operation.' },
)

export const ApplicationsListSchema = t.Array(ApplicationNameSchema)

export const BatchGetApplicationsInputSchema = t.Object(
  { applicationNames: t.Intersect([ApplicationsListSchema, t.Unknown()]) },
  {
    title: 'BatchGetApplicationsInput',
    description: 'Represents the input of a <code>BatchGetApplications</code> operation.',
  },
)

export const DeploymentGroupIdSchema = t.String()

export const DeploymentConfigNameSchema = t.String({ minLength: 1, maxLength: 100 })

export const EC2TagFilterTypeSchema = t.UnionEnum(['KEY_ONLY', 'VALUE_ONLY', 'KEY_AND_VALUE'], {
  default: undefined,
})

export const EC2TagFilterSchema = t.Object(
  {
    Key: t.Optional(t.Intersect([KeySchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([ValueSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([EC2TagFilterTypeSchema, t.Unknown()])),
  },
  { description: 'Information about an EC2 tag filter.' },
)

export const EC2TagFilterListSchema = t.Array(EC2TagFilterSchema)

export const TagFilterTypeSchema = t.UnionEnum(['KEY_ONLY', 'VALUE_ONLY', 'KEY_AND_VALUE'], {
  default: undefined,
})

export const TagFilterSchema = t.Object(
  {
    Key: t.Optional(t.Intersect([KeySchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([ValueSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([TagFilterTypeSchema, t.Unknown()])),
  },
  { description: 'Information about an on-premises instance tag filter.' },
)

export const TagFilterListSchema = t.Array(TagFilterSchema)

export const AutoScalingGroupNameSchema = t.String()

export const AutoScalingGroupHookSchema = t.String()

export const AutoScalingGroupSchema = t.Object(
  {
    name: t.Optional(t.Intersect([AutoScalingGroupNameSchema, t.Unknown()])),
    hook: t.Optional(t.Intersect([AutoScalingGroupHookSchema, t.Unknown()])),
  },
  { description: 'Information about an Auto Scaling group.' },
)

export const AutoScalingGroupListSchema = t.Array(AutoScalingGroupSchema)

export const RoleSchema = t.String()

export const TriggerNameSchema = t.String()

export const TriggerTargetArnSchema = t.String()

export const TriggerEventTypeSchema = t.UnionEnum(
  [
    'DeploymentStart',
    'DeploymentSuccess',
    'DeploymentFailure',
    'DeploymentStop',
    'DeploymentRollback',
    'DeploymentReady',
    'InstanceStart',
    'InstanceSuccess',
    'InstanceFailure',
    'InstanceReady',
  ],
  { default: undefined },
)

export const TriggerEventTypeListSchema = t.Array(TriggerEventTypeSchema)

export const TriggerConfigSchema = t.Object(
  {
    triggerName: t.Optional(t.Intersect([TriggerNameSchema, t.Unknown()])),
    triggerTargetArn: t.Optional(t.Intersect([TriggerTargetArnSchema, t.Unknown()])),
    triggerEvents: t.Optional(t.Intersect([TriggerEventTypeListSchema, t.Unknown()])),
  },
  { description: 'Information about notification triggers for the deployment group.' },
)

export const TriggerConfigListSchema = t.Array(TriggerConfigSchema)

export const AlarmNameSchema = t.String()

export const AlarmSchema = t.Object(
  { name: t.Optional(t.Intersect([AlarmNameSchema, t.Unknown()])) },
  { description: 'Information about an alarm.' },
)

export const AlarmListSchema = t.Array(AlarmSchema)

export const AlarmConfigurationSchema = t.Object(
  {
    enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ignorePollAlarmFailure: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    alarms: t.Optional(t.Intersect([AlarmListSchema, t.Unknown()])),
  },
  { description: 'Information about alarms associated with a deployment or deployment group.' },
)

export const AutoRollbackEventSchema = t.UnionEnum(
  ['DEPLOYMENT_FAILURE', 'DEPLOYMENT_STOP_ON_ALARM', 'DEPLOYMENT_STOP_ON_REQUEST'],
  { default: undefined },
)

export const AutoRollbackEventsListSchema = t.Array(AutoRollbackEventSchema)

export const AutoRollbackConfigurationSchema = t.Object(
  {
    enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    events: t.Optional(t.Intersect([AutoRollbackEventsListSchema, t.Unknown()])),
  },
  {
    description:
      'Information about a configuration for automatically rolling back to a previous version of an application revision when a deployment is not completed successfully.',
  },
)

export const DeploymentTypeSchema = t.UnionEnum(['IN_PLACE', 'BLUE_GREEN'], { default: undefined })

export const DeploymentOptionSchema = t.UnionEnum(
  ['WITH_TRAFFIC_CONTROL', 'WITHOUT_TRAFFIC_CONTROL'],
  { default: undefined },
)

export const DeploymentStyleSchema = t.Object(
  {
    deploymentType: t.Optional(t.Intersect([DeploymentTypeSchema, t.Unknown()])),
    deploymentOption: t.Optional(t.Intersect([DeploymentOptionSchema, t.Unknown()])),
  },
  {
    description:
      'Information about the type of deployment, either in-place or blue/green, you want to run and whether to route deployment traffic behind a load balancer.',
  },
)

export const OutdatedInstancesStrategySchema = t.UnionEnum(['UPDATE', 'IGNORE'], {
  default: undefined,
})

export const InstanceActionSchema = t.UnionEnum(['TERMINATE', 'KEEP_ALIVE'], { default: undefined })

export const DurationSchema = t.Integer({ maximum: 9007199254740991 })

export const BlueInstanceTerminationOptionSchema = t.Object(
  {
    action: t.Optional(t.Intersect([InstanceActionSchema, t.Unknown()])),
    terminationWaitTimeInMinutes: t.Optional(t.Intersect([DurationSchema, t.Unknown()])),
  },
  {
    description:
      'Information about whether instances in the original environment are terminated when a blue/green deployment is successful. <code>BlueInstanceTerminationOption</code> does not apply to Lambda deployments. ',
  },
)

export const DeploymentReadyActionSchema = t.UnionEnum(['CONTINUE_DEPLOYMENT', 'STOP_DEPLOYMENT'], {
  default: undefined,
})

export const DeploymentReadyOptionSchema = t.Object(
  {
    actionOnTimeout: t.Optional(t.Intersect([DeploymentReadyActionSchema, t.Unknown()])),
    waitTimeInMinutes: t.Optional(t.Intersect([DurationSchema, t.Unknown()])),
  },
  {
    description:
      'Information about how traffic is rerouted to instances in a replacement environment in a blue/green deployment.',
  },
)

export const GreenFleetProvisioningActionSchema = t.UnionEnum(
  ['DISCOVER_EXISTING', 'COPY_AUTO_SCALING_GROUP'],
  { default: undefined },
)

export const GreenFleetProvisioningOptionSchema = t.Object(
  { action: t.Optional(t.Intersect([GreenFleetProvisioningActionSchema, t.Unknown()])) },
  {
    description:
      'Information about the instances that belong to the replacement environment in a blue/green deployment.',
  },
)

export const BlueGreenDeploymentConfigurationSchema = t.Object(
  {
    terminateBlueInstancesOnDeploymentSuccess: t.Optional(
      t.Intersect([BlueInstanceTerminationOptionSchema, t.Unknown()]),
    ),
    deploymentReadyOption: t.Optional(t.Intersect([DeploymentReadyOptionSchema, t.Unknown()])),
    greenFleetProvisioningOption: t.Optional(
      t.Intersect([GreenFleetProvisioningOptionSchema, t.Unknown()]),
    ),
  },
  { description: 'Information about blue/green deployment options for a deployment group.' },
)

export const ELBNameSchema = t.String()

export const ELBInfoSchema = t.Object(
  { name: t.Optional(t.Intersect([ELBNameSchema, t.Unknown()])) },
  {
    description:
      'Information about a load balancer in Elastic Load Balancing to use in a deployment. Instances are registered directly with a load balancer, and traffic is routed to the load balancer.',
  },
)

export const ELBInfoListSchema = t.Array(ELBInfoSchema)

export const TargetGroupNameSchema = t.String()

export const TargetGroupInfoSchema = t.Object(
  { name: t.Optional(t.Intersect([TargetGroupNameSchema, t.Unknown()])) },
  {
    description:
      'Information about a target group in Elastic Load Balancing to use in a deployment. Instances are registered as targets in a target group, and traffic is routed to the target group.',
  },
)

export const TargetGroupInfoListSchema = t.Array(TargetGroupInfoSchema)

export const ListenerArnSchema = t.String()

export const ListenerArnListSchema = t.Array(ListenerArnSchema)

export const TrafficRouteSchema = t.Object(
  { listenerArns: t.Optional(t.Intersect([ListenerArnListSchema, t.Unknown()])) },
  {
    description:
      ' Information about a listener. The listener contains the path used to route traffic that is received from the load balancer to a target group. ',
  },
)

export const TargetGroupPairInfoSchema = t.Object(
  {
    targetGroups: t.Optional(t.Intersect([TargetGroupInfoListSchema, t.Unknown()])),
    prodTrafficRoute: t.Optional(t.Intersect([TrafficRouteSchema, t.Unknown()])),
    testTrafficRoute: t.Optional(t.Intersect([TrafficRouteSchema, t.Unknown()])),
  },
  {
    description:
      ' Information about two target groups and how traffic is routed during an Amazon ECS deployment. An optional test traffic route can be specified. ',
  },
)

export const TargetGroupPairInfoListSchema = t.Array(TargetGroupPairInfoSchema)

export const LoadBalancerInfoSchema = t.Object(
  {
    elbInfoList: t.Optional(t.Intersect([ELBInfoListSchema, t.Unknown()])),
    targetGroupInfoList: t.Optional(t.Intersect([TargetGroupInfoListSchema, t.Unknown()])),
    targetGroupPairInfoList: t.Optional(t.Intersect([TargetGroupPairInfoListSchema, t.Unknown()])),
  },
  {
    description:
      'Information about the Elastic Load Balancing load balancer or target group used in a deployment.',
  },
)

export const DeploymentIdSchema = t.String()

export const DeploymentStatusSchema = t.UnionEnum(
  ['Created', 'Queued', 'InProgress', 'Baking', 'Succeeded', 'Failed', 'Stopped', 'Ready'],
  { default: undefined },
)

export const LastDeploymentInfoSchema = t.Object(
  {
    deploymentId: t.Optional(t.Intersect([DeploymentIdSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([DeploymentStatusSchema, t.Unknown()])),
    endTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    createTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      'Information about the most recent attempted or successful deployment to a deployment group.',
  },
)

export const EC2TagSetListSchema = t.Array(EC2TagFilterListSchema)

export const EC2TagSetSchema = t.Object(
  { ec2TagSetList: t.Optional(t.Intersect([EC2TagSetListSchema, t.Unknown()])) },
  { description: 'Information about groups of Amazon EC2 instance tags.' },
)

export const OnPremisesTagSetListSchema = t.Array(TagFilterListSchema)

export const OnPremisesTagSetSchema = t.Object(
  { onPremisesTagSetList: t.Optional(t.Intersect([OnPremisesTagSetListSchema, t.Unknown()])) },
  { description: 'Information about groups of on-premises instance tags.' },
)

export const ECSServiceNameSchema = t.String()

export const ECSClusterNameSchema = t.String()

export const ECSServiceSchema = t.Object(
  {
    serviceName: t.Optional(t.Intersect([ECSServiceNameSchema, t.Unknown()])),
    clusterName: t.Optional(t.Intersect([ECSClusterNameSchema, t.Unknown()])),
  },
  {
    description:
      " Contains the service and cluster names used to identify an Amazon ECS deployment's target. ",
  },
)

export const ECSServiceListSchema = t.Array(ECSServiceSchema)

export const DeploymentGroupInfoSchema = t.Object(
  {
    applicationName: t.Optional(t.Intersect([ApplicationNameSchema, t.Unknown()])),
    deploymentGroupId: t.Optional(t.Intersect([DeploymentGroupIdSchema, t.Unknown()])),
    deploymentGroupName: t.Optional(t.Intersect([DeploymentGroupNameSchema, t.Unknown()])),
    deploymentConfigName: t.Optional(t.Intersect([DeploymentConfigNameSchema, t.Unknown()])),
    ec2TagFilters: t.Optional(t.Intersect([EC2TagFilterListSchema, t.Unknown()])),
    onPremisesInstanceTagFilters: t.Optional(t.Intersect([TagFilterListSchema, t.Unknown()])),
    autoScalingGroups: t.Optional(t.Intersect([AutoScalingGroupListSchema, t.Unknown()])),
    serviceRoleArn: t.Optional(t.Intersect([RoleSchema, t.Unknown()])),
    targetRevision: t.Optional(t.Intersect([RevisionLocationSchema, t.Unknown()])),
    triggerConfigurations: t.Optional(t.Intersect([TriggerConfigListSchema, t.Unknown()])),
    alarmConfiguration: t.Optional(t.Intersect([AlarmConfigurationSchema, t.Unknown()])),
    autoRollbackConfiguration: t.Optional(
      t.Intersect([AutoRollbackConfigurationSchema, t.Unknown()]),
    ),
    deploymentStyle: t.Optional(t.Intersect([DeploymentStyleSchema, t.Unknown()])),
    outdatedInstancesStrategy: t.Optional(
      t.Intersect([OutdatedInstancesStrategySchema, t.Unknown()]),
    ),
    blueGreenDeploymentConfiguration: t.Optional(
      t.Intersect([BlueGreenDeploymentConfigurationSchema, t.Unknown()]),
    ),
    loadBalancerInfo: t.Optional(t.Intersect([LoadBalancerInfoSchema, t.Unknown()])),
    lastSuccessfulDeployment: t.Optional(t.Intersect([LastDeploymentInfoSchema, t.Unknown()])),
    lastAttemptedDeployment: t.Optional(t.Intersect([LastDeploymentInfoSchema, t.Unknown()])),
    ec2TagSet: t.Optional(t.Intersect([EC2TagSetSchema, t.Unknown()])),
    onPremisesTagSet: t.Optional(t.Intersect([OnPremisesTagSetSchema, t.Unknown()])),
    computePlatform: t.Optional(t.Intersect([ComputePlatformSchema, t.Unknown()])),
    ecsServices: t.Optional(t.Intersect([ECSServiceListSchema, t.Unknown()])),
  },
  { description: 'Information about a deployment group.' },
)

export const DeploymentGroupInfoListSchema = t.Array(DeploymentGroupInfoSchema)

export const BatchGetDeploymentGroupsOutputSchema = t.Object(
  {
    deploymentGroupsInfo: t.Optional(t.Intersect([DeploymentGroupInfoListSchema, t.Unknown()])),
    errorMessage: t.Optional(t.Intersect([ErrorMessageSchema, t.Unknown()])),
  },
  { description: 'Represents the output of a <code>BatchGetDeploymentGroups</code> operation.' },
)

export const BatchGetDeploymentGroupsInputSchema = t.Object(
  {
    applicationName: t.Intersect([ApplicationNameSchema, t.Unknown()]),
    deploymentGroupNames: t.Intersect([DeploymentGroupsListSchema, t.Unknown()]),
  },
  {
    title: 'BatchGetDeploymentGroupsInput',
    description: 'Represents the input of a <code>BatchGetDeploymentGroups</code> operation.',
  },
)

export const DeploymentGroupNameRequiredExceptionSchema = t.Unknown()

export const InvalidDeploymentGroupNameExceptionSchema = t.Unknown()

export const DeploymentConfigDoesNotExistExceptionSchema = t.Unknown()

export const InstanceIdSchema = t.String()

export const InstanceStatusSchema = t.UnionEnum(
  ['Pending', 'InProgress', 'Succeeded', 'Failed', 'Skipped', 'Unknown', 'Ready'],
  {
    description: 'InstanceStatus is deprecated, use TargetStatus instead.',
    deprecated: true,
    default: undefined,
  },
)

export const LifecycleEventNameSchema = t.String()

export const LifecycleErrorCodeSchema = t.UnionEnum(
  [
    'Success',
    'ScriptMissing',
    'ScriptNotExecutable',
    'ScriptTimedOut',
    'ScriptFailed',
    'UnknownError',
  ],
  { default: undefined },
)

export const ScriptNameSchema = t.String()

export const LifecycleMessageSchema = t.String()

export const LogTailSchema = t.String()

export const DiagnosticsSchema = t.Object(
  {
    errorCode: t.Optional(t.Intersect([LifecycleErrorCodeSchema, t.Unknown()])),
    scriptName: t.Optional(t.Intersect([ScriptNameSchema, t.Unknown()])),
    message: t.Optional(t.Intersect([LifecycleMessageSchema, t.Unknown()])),
    logTail: t.Optional(t.Intersect([LogTailSchema, t.Unknown()])),
  },
  { description: 'Diagnostic information about executable scripts that are part of a deployment.' },
)

export const LifecycleEventStatusSchema = t.UnionEnum(
  ['Pending', 'InProgress', 'Succeeded', 'Failed', 'Skipped', 'Unknown'],
  { default: undefined },
)

export const LifecycleEventSchema = t.Object(
  {
    lifecycleEventName: t.Optional(t.Intersect([LifecycleEventNameSchema, t.Unknown()])),
    diagnostics: t.Optional(t.Intersect([DiagnosticsSchema, t.Unknown()])),
    startTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    endTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([LifecycleEventStatusSchema, t.Unknown()])),
  },
  { description: 'Information about a deployment lifecycle event.' },
)

export const LifecycleEventListSchema = t.Array(LifecycleEventSchema)

export const InstanceTypeSchema = t.UnionEnum(['Blue', 'Green'], { default: undefined })

export const InstanceSummarySchema = t.Object(
  {
    deploymentId: t.Optional(t.Intersect([DeploymentIdSchema, t.Unknown()])),
    instanceId: t.Optional(t.Intersect([InstanceIdSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([InstanceStatusSchema, t.Unknown()])),
    lastUpdatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    lifecycleEvents: t.Optional(t.Intersect([LifecycleEventListSchema, t.Unknown()])),
    instanceType: t.Optional(t.Intersect([InstanceTypeSchema, t.Unknown()])),
  },
  {
    description:
      'Information about an instance in a deployment.InstanceSummary is deprecated, use DeploymentTarget instead.',
    deprecated: true,
  },
)

export const InstanceSummaryListSchema = t.Array(InstanceSummarySchema)

export const BatchGetDeploymentInstancesOutputSchema = t.Object(
  {
    instancesSummary: t.Optional(t.Intersect([InstanceSummaryListSchema, t.Unknown()])),
    errorMessage: t.Optional(t.Intersect([ErrorMessageSchema, t.Unknown()])),
  },
  { description: 'Represents the output of a <code>BatchGetDeploymentInstances</code> operation.' },
)

export const InstancesListSchema = t.Array(InstanceIdSchema)

export const BatchGetDeploymentInstancesInputSchema = t.Object(
  {
    deploymentId: t.Intersect([DeploymentIdSchema, t.Unknown()]),
    instanceIds: t.Intersect([InstancesListSchema, t.Unknown()]),
  },
  {
    title: 'BatchGetDeploymentInstancesInput',
    description: ' Represents the input of a <code>BatchGetDeploymentInstances</code> operation. ',
  },
)

export const DeploymentIdRequiredExceptionSchema = t.Unknown()

export const DeploymentDoesNotExistExceptionSchema = t.Unknown()

export const InstanceIdRequiredExceptionSchema = t.Unknown()

export const InvalidDeploymentIdExceptionSchema = t.Unknown()

export const InvalidComputePlatformExceptionSchema = t.Unknown()

export const DeploymentTargetTypeSchema = t.UnionEnum(
  ['InstanceTarget', 'LambdaTarget', 'ECSTarget', 'CloudFormationTarget'],
  { default: undefined },
)

export const TargetIdSchema = t.String()

export const TargetArnSchema = t.String()

export const TargetStatusSchema = t.UnionEnum(
  ['Pending', 'InProgress', 'Succeeded', 'Failed', 'Skipped', 'Unknown', 'Ready'],
  { default: undefined },
)

export const TimeSchema = t.Date()

export const TargetLabelSchema = t.UnionEnum(['Blue', 'Green'], { default: undefined })

export const InstanceTargetSchema = t.Object(
  {
    deploymentId: t.Optional(t.Intersect([DeploymentIdSchema, t.Unknown()])),
    targetId: t.Optional(t.Intersect([TargetIdSchema, t.Unknown()])),
    targetArn: t.Optional(t.Intersect([TargetArnSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([TargetStatusSchema, t.Unknown()])),
    lastUpdatedAt: t.Optional(t.Intersect([TimeSchema, t.Unknown()])),
    lifecycleEvents: t.Optional(t.Intersect([LifecycleEventListSchema, t.Unknown()])),
    instanceLabel: t.Optional(t.Intersect([TargetLabelSchema, t.Unknown()])),
  },
  {
    description:
      ' A target Amazon EC2 or on-premises instance during a deployment that uses the EC2/On-premises compute platform. ',
  },
)

export const LambdaFunctionNameSchema = t.String()

export const LambdaFunctionAliasSchema = t.String()

export const VersionSchema = t.String()

export const TrafficWeightSchema = t.Number({ format: 'double' })

export const LambdaFunctionInfoSchema = t.Object(
  {
    functionName: t.Optional(t.Intersect([LambdaFunctionNameSchema, t.Unknown()])),
    functionAlias: t.Optional(t.Intersect([LambdaFunctionAliasSchema, t.Unknown()])),
    currentVersion: t.Optional(t.Intersect([VersionSchema, t.Unknown()])),
    targetVersion: t.Optional(t.Intersect([VersionSchema, t.Unknown()])),
    targetVersionWeight: t.Optional(t.Intersect([TrafficWeightSchema, t.Unknown()])),
  },
  { description: ' Information about a Lambda function specified in a deployment. ' },
)

export const LambdaTargetSchema = t.Object(
  {
    deploymentId: t.Optional(t.Intersect([DeploymentIdSchema, t.Unknown()])),
    targetId: t.Optional(t.Intersect([TargetIdSchema, t.Unknown()])),
    targetArn: t.Optional(t.Intersect([TargetArnSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([TargetStatusSchema, t.Unknown()])),
    lastUpdatedAt: t.Optional(t.Intersect([TimeSchema, t.Unknown()])),
    lifecycleEvents: t.Optional(t.Intersect([LifecycleEventListSchema, t.Unknown()])),
    lambdaFunctionInfo: t.Optional(t.Intersect([LambdaFunctionInfoSchema, t.Unknown()])),
  },
  { description: ' Information about the target Lambda function during an Lambda deployment. ' },
)

export const ECSTaskSetIdentifierSchema = t.String()

export const ECSTaskSetCountSchema = t.Integer({ maximum: 9007199254740991 })

export const ECSTaskSetStatusSchema = t.String()

export const ECSTaskSetSchema = t.Object(
  {
    identifer: t.Optional(t.Intersect([ECSTaskSetIdentifierSchema, t.Unknown()])),
    desiredCount: t.Optional(t.Intersect([ECSTaskSetCountSchema, t.Unknown()])),
    pendingCount: t.Optional(t.Intersect([ECSTaskSetCountSchema, t.Unknown()])),
    runningCount: t.Optional(t.Intersect([ECSTaskSetCountSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([ECSTaskSetStatusSchema, t.Unknown()])),
    trafficWeight: t.Optional(t.Intersect([TrafficWeightSchema, t.Unknown()])),
    targetGroup: t.Optional(t.Intersect([TargetGroupInfoSchema, t.Unknown()])),
    taskSetLabel: t.Optional(t.Intersect([TargetLabelSchema, t.Unknown()])),
  },
  {
    description:
      ' Information about a set of Amazon ECS tasks in an CodeDeploy deployment. An Amazon ECS task set includes details such as the desired number of tasks, how many tasks are running, and whether the task set serves production traffic. An CodeDeploy application that uses the Amazon ECS compute platform deploys a containerized application in an Amazon ECS service as a task set. ',
  },
)

export const ECSTaskSetListSchema = t.Array(ECSTaskSetSchema)

export const ECSTargetSchema = t.Object(
  {
    deploymentId: t.Optional(t.Intersect([DeploymentIdSchema, t.Unknown()])),
    targetId: t.Optional(t.Intersect([TargetIdSchema, t.Unknown()])),
    targetArn: t.Optional(t.Intersect([TargetArnSchema, t.Unknown()])),
    lastUpdatedAt: t.Optional(t.Intersect([TimeSchema, t.Unknown()])),
    lifecycleEvents: t.Optional(t.Intersect([LifecycleEventListSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([TargetStatusSchema, t.Unknown()])),
    taskSetsInfo: t.Optional(t.Intersect([ECSTaskSetListSchema, t.Unknown()])),
  },
  { description: ' Information about the target of an Amazon ECS deployment. ' },
)

export const CloudFormationResourceTypeSchema = t.String()

export const CloudFormationTargetSchema = t.Object(
  {
    deploymentId: t.Optional(t.Intersect([DeploymentIdSchema, t.Unknown()])),
    targetId: t.Optional(t.Intersect([TargetIdSchema, t.Unknown()])),
    lastUpdatedAt: t.Optional(t.Intersect([TimeSchema, t.Unknown()])),
    lifecycleEvents: t.Optional(t.Intersect([LifecycleEventListSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([TargetStatusSchema, t.Unknown()])),
    resourceType: t.Optional(t.Intersect([CloudFormationResourceTypeSchema, t.Unknown()])),
    targetVersionWeight: t.Optional(t.Intersect([TrafficWeightSchema, t.Unknown()])),
  },
  {
    description:
      ' Information about the target to be updated by an CloudFormation blue/green deployment. This target type is used for all deployments initiated by a CloudFormation stack update.',
  },
)

export const DeploymentTargetSchema = t.Object(
  {
    deploymentTargetType: t.Optional(t.Intersect([DeploymentTargetTypeSchema, t.Unknown()])),
    instanceTarget: t.Optional(t.Intersect([InstanceTargetSchema, t.Unknown()])),
    lambdaTarget: t.Optional(t.Intersect([LambdaTargetSchema, t.Unknown()])),
    ecsTarget: t.Optional(t.Intersect([ECSTargetSchema, t.Unknown()])),
    cloudFormationTarget: t.Optional(CloudFormationTargetSchema),
  },
  { description: ' Information about the deployment target. ' },
)

export const DeploymentTargetListSchema = t.Array(DeploymentTargetSchema)

export const BatchGetDeploymentTargetsOutputSchema = t.Object({
  deploymentTargets: t.Optional(t.Intersect([DeploymentTargetListSchema, t.Unknown()])),
})

export const TargetIdListSchema = t.Array(TargetIdSchema)

export const BatchGetDeploymentTargetsInputSchema = t.Object(
  {
    deploymentId: t.Optional(t.Intersect([DeploymentIdSchema, t.Unknown()])),
    targetIds: t.Optional(t.Intersect([TargetIdListSchema, t.Unknown()])),
  },
  { title: 'BatchGetDeploymentTargetsInput' },
)

export const DeploymentNotStartedExceptionSchema = t.Unknown()

export const DeploymentTargetIdRequiredExceptionSchema = t.Unknown()

export const InvalidDeploymentTargetIdExceptionSchema = t.Unknown()

export const DeploymentTargetDoesNotExistExceptionSchema = t.Unknown()

export const DeploymentTargetListSizeExceededExceptionSchema = t.Unknown()

export const InstanceDoesNotExistExceptionSchema = t.Unknown()

export const ErrorCodeSchema = t.UnionEnum(
  [
    'AGENT_ISSUE',
    'ALARM_ACTIVE',
    'APPLICATION_MISSING',
    'AUTOSCALING_VALIDATION_ERROR',
    'AUTO_SCALING_CONFIGURATION',
    'AUTO_SCALING_IAM_ROLE_PERMISSIONS',
    'CODEDEPLOY_RESOURCE_CANNOT_BE_FOUND',
    'CUSTOMER_APPLICATION_UNHEALTHY',
    'DEPLOYMENT_GROUP_MISSING',
    'ECS_UPDATE_ERROR',
    'ELASTIC_LOAD_BALANCING_INVALID',
    'ELB_INVALID_INSTANCE',
    'HEALTH_CONSTRAINTS',
    'HEALTH_CONSTRAINTS_INVALID',
    'HOOK_EXECUTION_FAILURE',
    'IAM_ROLE_MISSING',
    'IAM_ROLE_PERMISSIONS',
    'INTERNAL_ERROR',
    'INVALID_ECS_SERVICE',
    'INVALID_LAMBDA_CONFIGURATION',
    'INVALID_LAMBDA_FUNCTION',
    'INVALID_REVISION',
    'MANUAL_STOP',
    'MISSING_BLUE_GREEN_DEPLOYMENT_CONFIGURATION',
    'MISSING_ELB_INFORMATION',
    'MISSING_GITHUB_TOKEN',
    'NO_EC2_SUBSCRIPTION',
    'NO_INSTANCES',
    'OVER_MAX_INSTANCES',
    'RESOURCE_LIMIT_EXCEEDED',
    'REVISION_MISSING',
    'THROTTLED',
    'TIMEOUT',
    'CLOUDFORMATION_STACK_FAILURE',
  ],
  { default: undefined },
)

export const ErrorInformationSchema = t.Object(
  {
    code: t.Optional(t.Intersect([ErrorCodeSchema, t.Unknown()])),
    message: t.Optional(t.Intersect([ErrorMessageSchema, t.Unknown()])),
  },
  { description: 'Information about a deployment error.' },
)

export const InstanceCountSchema = t.Integer({ maximum: 9007199254740991 })

export const DeploymentOverviewSchema = t.Object(
  {
    Pending: t.Optional(t.Intersect([InstanceCountSchema, t.Unknown()])),
    InProgress: t.Optional(t.Intersect([InstanceCountSchema, t.Unknown()])),
    Succeeded: t.Optional(t.Intersect([InstanceCountSchema, t.Unknown()])),
    Failed: t.Optional(t.Intersect([InstanceCountSchema, t.Unknown()])),
    Skipped: t.Optional(t.Intersect([InstanceCountSchema, t.Unknown()])),
    Ready: t.Optional(t.Intersect([InstanceCountSchema, t.Unknown()])),
  },
  { description: 'Information about the deployment status of the instances in the deployment.' },
)

export const DeploymentCreatorSchema = t.UnionEnum(
  [
    'user',
    'autoscaling',
    'codeDeployRollback',
    'CodeDeploy',
    'CodeDeployAutoUpdate',
    'CloudFormation',
    'CloudFormationRollback',
  ],
  { default: undefined },
)

export const RollbackInfoSchema = t.Object(
  {
    rollbackDeploymentId: t.Optional(t.Intersect([DeploymentIdSchema, t.Unknown()])),
    rollbackTriggeringDeploymentId: t.Optional(t.Intersect([DeploymentIdSchema, t.Unknown()])),
    rollbackMessage: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
  },
  { description: 'Information about a deployment rollback.' },
)

export const AutoScalingGroupNameListSchema = t.Array(AutoScalingGroupNameSchema)

export const TargetInstancesSchema = t.Object(
  {
    tagFilters: t.Optional(t.Intersect([EC2TagFilterListSchema, t.Unknown()])),
    autoScalingGroups: t.Optional(t.Intersect([AutoScalingGroupNameListSchema, t.Unknown()])),
    ec2TagSet: t.Optional(t.Intersect([EC2TagSetSchema, t.Unknown()])),
  },
  {
    description:
      'Information about the instances to be used in the replacement environment in a blue/green deployment.',
  },
)

export const AdditionalDeploymentStatusInfoSchema = t.String({
  description:
    'AdditionalDeploymentStatusInfo is deprecated, use DeploymentStatusMessageList instead.',
  deprecated: true,
})

export const FileExistsBehaviorSchema = t.UnionEnum(['DISALLOW', 'OVERWRITE', 'RETAIN'], {
  default: undefined,
})

export const DeploymentStatusMessageListSchema = t.Array(ErrorMessageSchema)

export const ExternalIdSchema = t.String()

export const DeploymentsListSchema = t.Array(DeploymentIdSchema)

export const RelatedDeploymentsSchema = t.Object(
  {
    autoUpdateOutdatedInstancesRootDeploymentId: t.Optional(
      t.Intersect([DeploymentIdSchema, t.Unknown()]),
    ),
    autoUpdateOutdatedInstancesDeploymentIds: t.Optional(
      t.Intersect([DeploymentsListSchema, t.Unknown()]),
    ),
  },
  { description: 'Information about deployments related to the specified deployment.' },
)

export const DeploymentInfoSchema = t.Object(
  {
    applicationName: t.Optional(t.Intersect([ApplicationNameSchema, t.Unknown()])),
    deploymentGroupName: t.Optional(t.Intersect([DeploymentGroupNameSchema, t.Unknown()])),
    deploymentConfigName: t.Optional(t.Intersect([DeploymentConfigNameSchema, t.Unknown()])),
    deploymentId: t.Optional(t.Intersect([DeploymentIdSchema, t.Unknown()])),
    previousRevision: t.Optional(t.Intersect([RevisionLocationSchema, t.Unknown()])),
    revision: t.Optional(t.Intersect([RevisionLocationSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([DeploymentStatusSchema, t.Unknown()])),
    errorInformation: t.Optional(t.Intersect([ErrorInformationSchema, t.Unknown()])),
    createTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    startTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    completeTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    deploymentOverview: t.Optional(t.Intersect([DeploymentOverviewSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    creator: t.Optional(t.Intersect([DeploymentCreatorSchema, t.Unknown()])),
    ignoreApplicationStopFailures: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    autoRollbackConfiguration: t.Optional(
      t.Intersect([AutoRollbackConfigurationSchema, t.Unknown()]),
    ),
    updateOutdatedInstancesOnly: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    rollbackInfo: t.Optional(t.Intersect([RollbackInfoSchema, t.Unknown()])),
    deploymentStyle: t.Optional(t.Intersect([DeploymentStyleSchema, t.Unknown()])),
    targetInstances: t.Optional(t.Intersect([TargetInstancesSchema, t.Unknown()])),
    instanceTerminationWaitTimeStarted: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    blueGreenDeploymentConfiguration: t.Optional(
      t.Intersect([BlueGreenDeploymentConfigurationSchema, t.Unknown()]),
    ),
    loadBalancerInfo: t.Optional(t.Intersect([LoadBalancerInfoSchema, t.Unknown()])),
    additionalDeploymentStatusInfo: t.Optional(
      t.Intersect([AdditionalDeploymentStatusInfoSchema, t.Unknown()]),
    ),
    fileExistsBehavior: t.Optional(t.Intersect([FileExistsBehaviorSchema, t.Unknown()])),
    deploymentStatusMessages: t.Optional(
      t.Intersect([DeploymentStatusMessageListSchema, t.Unknown()]),
    ),
    computePlatform: t.Optional(t.Intersect([ComputePlatformSchema, t.Unknown()])),
    externalId: t.Optional(t.Intersect([ExternalIdSchema, t.Unknown()])),
    relatedDeployments: t.Optional(RelatedDeploymentsSchema),
    overrideAlarmConfiguration: t.Optional(AlarmConfigurationSchema),
  },
  { description: 'Information about a deployment.' },
)

export const DeploymentsInfoListSchema = t.Array(DeploymentInfoSchema)

export const BatchGetDeploymentsOutputSchema = t.Object(
  { deploymentsInfo: t.Optional(t.Intersect([DeploymentsInfoListSchema, t.Unknown()])) },
  { description: ' Represents the output of a <code>BatchGetDeployments</code> operation. ' },
)

export const BatchGetDeploymentsInputSchema = t.Object(
  { deploymentIds: t.Intersect([DeploymentsListSchema, t.Unknown()]) },
  {
    title: 'BatchGetDeploymentsInput',
    description: ' Represents the input of a <code>BatchGetDeployments</code> operation. ',
  },
)

export const IamSessionArnSchema = t.String()

export const IamUserArnSchema = t.String()

export const InstanceArnSchema = t.String()

export const InstanceInfoSchema = t.Object(
  {
    instanceName: t.Optional(t.Intersect([InstanceNameSchema, t.Unknown()])),
    iamSessionArn: t.Optional(t.Intersect([IamSessionArnSchema, t.Unknown()])),
    iamUserArn: t.Optional(t.Intersect([IamUserArnSchema, t.Unknown()])),
    instanceArn: t.Optional(t.Intersect([InstanceArnSchema, t.Unknown()])),
    registerTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    deregisterTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { description: 'Information about an on-premises instance.' },
)

export const InstanceInfoListSchema = t.Array(InstanceInfoSchema)

export const BatchGetOnPremisesInstancesOutputSchema = t.Object(
  { instanceInfos: t.Optional(t.Intersect([InstanceInfoListSchema, t.Unknown()])) },
  { description: 'Represents the output of a <code>BatchGetOnPremisesInstances</code> operation.' },
)

export const BatchGetOnPremisesInstancesInputSchema = t.Object(
  { instanceNames: t.Intersect([InstanceNameListSchema, t.Unknown()]) },
  {
    title: 'BatchGetOnPremisesInstancesInput',
    description: 'Represents the input of a <code>BatchGetOnPremisesInstances</code> operation.',
  },
)

export const DeploymentWaitTypeSchema = t.UnionEnum(['READY_WAIT', 'TERMINATION_WAIT'], {
  default: undefined,
})

export const ContinueDeploymentInputSchema = t.Object(
  {
    deploymentId: t.Optional(t.Intersect([DeploymentIdSchema, t.Unknown()])),
    deploymentWaitType: t.Optional(t.Intersect([DeploymentWaitTypeSchema, t.Unknown()])),
  },
  { title: 'ContinueDeploymentInput' },
)

export const DeploymentAlreadyCompletedExceptionSchema = t.Unknown()

export const DeploymentIsNotInReadyStateExceptionSchema = t.Unknown()

export const UnsupportedActionForDeploymentTypeExceptionSchema = t.Unknown()

export const InvalidDeploymentWaitTypeExceptionSchema = t.Unknown()

export const InvalidDeploymentStatusExceptionSchema = t.Unknown()

export const CreateApplicationOutputSchema = t.Object(
  { applicationId: t.Optional(t.Intersect([ApplicationIdSchema, t.Unknown()])) },
  { description: 'Represents the output of a <code>CreateApplication</code> operation.' },
)

export const CreateApplicationInputSchema = t.Object(
  {
    applicationName: t.Intersect([ApplicationNameSchema, t.Unknown()]),
    computePlatform: t.Optional(t.Intersect([ComputePlatformSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  {
    title: 'CreateApplicationInput',
    description: 'Represents the input of a <code>CreateApplication</code> operation.',
  },
)

export const ApplicationAlreadyExistsExceptionSchema = t.Unknown()

export const ApplicationLimitExceededExceptionSchema = t.Unknown()

export const InvalidTagsToAddExceptionSchema = t.Unknown()

export const CreateDeploymentOutputSchema = t.Object(
  { deploymentId: t.Optional(t.Intersect([DeploymentIdSchema, t.Unknown()])) },
  { description: ' Represents the output of a <code>CreateDeployment</code> operation. ' },
)

export const CreateDeploymentInputSchema = t.Object(
  {
    applicationName: t.Intersect([ApplicationNameSchema, t.Unknown()]),
    deploymentGroupName: t.Optional(t.Intersect([DeploymentGroupNameSchema, t.Unknown()])),
    revision: t.Optional(t.Intersect([RevisionLocationSchema, t.Unknown()])),
    deploymentConfigName: t.Optional(t.Intersect([DeploymentConfigNameSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    ignoreApplicationStopFailures: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    targetInstances: t.Optional(t.Intersect([TargetInstancesSchema, t.Unknown()])),
    autoRollbackConfiguration: t.Optional(
      t.Intersect([AutoRollbackConfigurationSchema, t.Unknown()]),
    ),
    updateOutdatedInstancesOnly: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    fileExistsBehavior: t.Optional(t.Intersect([FileExistsBehaviorSchema, t.Unknown()])),
    overrideAlarmConfiguration: t.Optional(t.Intersect([AlarmConfigurationSchema, t.Unknown()])),
  },
  {
    title: 'CreateDeploymentInput',
    description: 'Represents the input of a <code>CreateDeployment</code> operation.',
  },
)

export const DeploymentGroupDoesNotExistExceptionSchema = t.Unknown()

export const RevisionDoesNotExistExceptionSchema = t.Unknown()

export const InvalidDeploymentConfigNameExceptionSchema = t.Unknown()

export const DescriptionTooLongExceptionSchema = t.Unknown()

export const DeploymentLimitExceededExceptionSchema = t.Unknown()

export const InvalidTargetInstancesExceptionSchema = t.Unknown()

export const InvalidAlarmConfigExceptionSchema = t.Unknown()

export const AlarmsLimitExceededExceptionSchema = t.Unknown()

export const InvalidAutoRollbackConfigExceptionSchema = t.Unknown()

export const InvalidLoadBalancerInfoExceptionSchema = t.Unknown()

export const InvalidFileExistsBehaviorExceptionSchema = t.Unknown()

export const InvalidRoleExceptionSchema = t.Unknown()

export const InvalidAutoScalingGroupExceptionSchema = t.Unknown()

export const ThrottlingExceptionSchema = t.Unknown()

export const InvalidUpdateOutdatedInstancesOnlyValueExceptionSchema = t.Unknown()

export const InvalidIgnoreApplicationStopFailuresValueExceptionSchema = t.Unknown()

export const InvalidGitHubAccountTokenExceptionSchema = t.Unknown()

export const InvalidTrafficRoutingConfigurationExceptionSchema = t.Unknown()

export const DeploymentConfigIdSchema = t.String()

export const CreateDeploymentConfigOutputSchema = t.Object(
  { deploymentConfigId: t.Optional(t.Intersect([DeploymentConfigIdSchema, t.Unknown()])) },
  { description: 'Represents the output of a <code>CreateDeploymentConfig</code> operation.' },
)

export const MinimumHealthyHostsTypeSchema = t.UnionEnum(['HOST_COUNT', 'FLEET_PERCENT'], {
  default: undefined,
})

export const MinimumHealthyHostsValueSchema = t.Integer({ maximum: 9007199254740991 })

export const MinimumHealthyHostsSchema = t.Object(
  {
    type: t.Optional(t.Intersect([MinimumHealthyHostsTypeSchema, t.Unknown()])),
    value: t.Optional(t.Intersect([MinimumHealthyHostsValueSchema, t.Unknown()])),
  },
  { description: 'Information about minimum healthy instance.' },
)

export const TrafficRoutingTypeSchema = t.UnionEnum(
  ['TimeBasedCanary', 'TimeBasedLinear', 'AllAtOnce'],
  { default: undefined },
)

export const PercentageSchema = t.Integer({ maximum: 9007199254740991 })

export const WaitTimeInMinsSchema = t.Integer({ maximum: 9007199254740991 })

export const TimeBasedCanarySchema = t.Object(
  {
    canaryPercentage: t.Optional(t.Intersect([PercentageSchema, t.Unknown()])),
    canaryInterval: t.Optional(t.Intersect([WaitTimeInMinsSchema, t.Unknown()])),
  },
  {
    description:
      "A configuration that shifts traffic from one version of a Lambda function or Amazon ECS task set to another in two increments. The original and target Lambda function versions or ECS task sets are specified in the deployment's AppSpec file.",
  },
)

export const TimeBasedLinearSchema = t.Object(
  {
    linearPercentage: t.Optional(t.Intersect([PercentageSchema, t.Unknown()])),
    linearInterval: t.Optional(t.Intersect([WaitTimeInMinsSchema, t.Unknown()])),
  },
  {
    description:
      "A configuration that shifts traffic from one version of a Lambda function or ECS task set to another in equal increments, with an equal number of minutes between each increment. The original and target Lambda function versions or ECS task sets are specified in the deployment's AppSpec file.",
  },
)

export const TrafficRoutingConfigSchema = t.Object(
  {
    type: t.Optional(t.Intersect([TrafficRoutingTypeSchema, t.Unknown()])),
    timeBasedCanary: t.Optional(t.Intersect([TimeBasedCanarySchema, t.Unknown()])),
    timeBasedLinear: t.Optional(t.Intersect([TimeBasedLinearSchema, t.Unknown()])),
  },
  {
    description:
      'The configuration that specifies how traffic is shifted from one version of a Lambda function to another version during an Lambda deployment, or from one Amazon ECS task set to another during an Amazon ECS deployment.',
  },
)

export const CreateDeploymentConfigInputSchema = t.Object(
  {
    deploymentConfigName: t.Intersect([DeploymentConfigNameSchema, t.Unknown()]),
    minimumHealthyHosts: t.Optional(t.Intersect([MinimumHealthyHostsSchema, t.Unknown()])),
    trafficRoutingConfig: t.Optional(t.Intersect([TrafficRoutingConfigSchema, t.Unknown()])),
    computePlatform: t.Optional(t.Intersect([ComputePlatformSchema, t.Unknown()])),
  },
  {
    title: 'CreateDeploymentConfigInput',
    description: 'Represents the input of a <code>CreateDeploymentConfig</code> operation.',
  },
)

export const DeploymentConfigNameRequiredExceptionSchema = t.Unknown()

export const DeploymentConfigAlreadyExistsExceptionSchema = t.Unknown()

export const InvalidMinimumHealthyHostValueExceptionSchema = t.Unknown()

export const DeploymentConfigLimitExceededExceptionSchema = t.Unknown()

export const CreateDeploymentGroupOutputSchema = t.Object(
  { deploymentGroupId: t.Optional(t.Intersect([DeploymentGroupIdSchema, t.Unknown()])) },
  { description: 'Represents the output of a <code>CreateDeploymentGroup</code> operation.' },
)

export const CreateDeploymentGroupInputSchema = t.Object(
  {
    applicationName: t.Intersect([ApplicationNameSchema, t.Unknown()]),
    deploymentGroupName: t.Intersect([DeploymentGroupNameSchema, t.Unknown()]),
    deploymentConfigName: t.Optional(t.Intersect([DeploymentConfigNameSchema, t.Unknown()])),
    ec2TagFilters: t.Optional(t.Intersect([EC2TagFilterListSchema, t.Unknown()])),
    onPremisesInstanceTagFilters: t.Optional(t.Intersect([TagFilterListSchema, t.Unknown()])),
    autoScalingGroups: t.Optional(t.Intersect([AutoScalingGroupNameListSchema, t.Unknown()])),
    serviceRoleArn: t.Intersect([RoleSchema, t.Unknown()]),
    triggerConfigurations: t.Optional(t.Intersect([TriggerConfigListSchema, t.Unknown()])),
    alarmConfiguration: t.Optional(t.Intersect([AlarmConfigurationSchema, t.Unknown()])),
    autoRollbackConfiguration: t.Optional(
      t.Intersect([AutoRollbackConfigurationSchema, t.Unknown()]),
    ),
    outdatedInstancesStrategy: t.Optional(
      t.Intersect([OutdatedInstancesStrategySchema, t.Unknown()]),
    ),
    deploymentStyle: t.Optional(t.Intersect([DeploymentStyleSchema, t.Unknown()])),
    blueGreenDeploymentConfiguration: t.Optional(
      t.Intersect([BlueGreenDeploymentConfigurationSchema, t.Unknown()]),
    ),
    loadBalancerInfo: t.Optional(t.Intersect([LoadBalancerInfoSchema, t.Unknown()])),
    ec2TagSet: t.Optional(t.Intersect([EC2TagSetSchema, t.Unknown()])),
    ecsServices: t.Optional(t.Intersect([ECSServiceListSchema, t.Unknown()])),
    onPremisesTagSet: t.Optional(t.Intersect([OnPremisesTagSetSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  {
    title: 'CreateDeploymentGroupInput',
    description: 'Represents the input of a <code>CreateDeploymentGroup</code> operation.',
  },
)

export const DeploymentGroupAlreadyExistsExceptionSchema = t.Unknown()

export const InvalidEC2TagExceptionSchema = t.Unknown()

export const RoleRequiredExceptionSchema = t.Unknown()

export const DeploymentGroupLimitExceededExceptionSchema = t.Unknown()

export const LifecycleHookLimitExceededExceptionSchema = t.Unknown()

export const InvalidTriggerConfigExceptionSchema = t.Unknown()

export const TriggerTargetsLimitExceededExceptionSchema = t.Unknown()

export const InvalidDeploymentStyleExceptionSchema = t.Unknown()

export const InvalidBlueGreenDeploymentConfigurationExceptionSchema = t.Unknown()

export const InvalidEC2TagCombinationExceptionSchema = t.Unknown()

export const InvalidOnPremisesTagCombinationExceptionSchema = t.Unknown()

export const TagSetListLimitExceededExceptionSchema = t.Unknown()

export const InvalidInputExceptionSchema = t.Unknown()

export const InvalidECSServiceExceptionSchema = t.Unknown()

export const InvalidTargetGroupPairExceptionSchema = t.Unknown()

export const ECSServiceMappingLimitExceededExceptionSchema = t.Unknown()

export const DeleteApplicationInputSchema = t.Object(
  { applicationName: t.Intersect([ApplicationNameSchema, t.Unknown()]) },
  {
    title: 'DeleteApplicationInput',
    description: 'Represents the input of a <code>DeleteApplication</code> operation.',
  },
)

export const DeleteDeploymentConfigInputSchema = t.Object(
  { deploymentConfigName: t.Intersect([DeploymentConfigNameSchema, t.Unknown()]) },
  {
    title: 'DeleteDeploymentConfigInput',
    description: 'Represents the input of a <code>DeleteDeploymentConfig</code> operation.',
  },
)

export const DeploymentConfigInUseExceptionSchema = t.Unknown()

export const InvalidOperationExceptionSchema = t.Unknown()

export const DeleteDeploymentGroupOutputSchema = t.Object(
  { hooksNotCleanedUp: t.Optional(t.Intersect([AutoScalingGroupListSchema, t.Unknown()])) },
  { description: 'Represents the output of a <code>DeleteDeploymentGroup</code> operation.' },
)

export const DeleteDeploymentGroupInputSchema = t.Object(
  {
    applicationName: t.Intersect([ApplicationNameSchema, t.Unknown()]),
    deploymentGroupName: t.Intersect([DeploymentGroupNameSchema, t.Unknown()]),
  },
  {
    title: 'DeleteDeploymentGroupInput',
    description: 'Represents the input of a <code>DeleteDeploymentGroup</code> operation.',
  },
)

export const DeleteGitHubAccountTokenOutputSchema = t.Object(
  { tokenName: t.Optional(t.Intersect([GitHubAccountTokenNameSchema, t.Unknown()])) },
  { description: 'Represents the output of a <code>DeleteGitHubAccountToken</code> operation.' },
)

export const DeleteGitHubAccountTokenInputSchema = t.Object(
  { tokenName: t.Optional(t.Intersect([GitHubAccountTokenNameSchema, t.Unknown()])) },
  {
    title: 'DeleteGitHubAccountTokenInput',
    description: 'Represents the input of a <code>DeleteGitHubAccount</code> operation.',
  },
)

export const GitHubAccountTokenNameRequiredExceptionSchema = t.Unknown()

export const GitHubAccountTokenDoesNotExistExceptionSchema = t.Unknown()

export const InvalidGitHubAccountTokenNameExceptionSchema = t.Unknown()

export const ResourceValidationExceptionSchema = t.Unknown()

export const OperationNotSupportedExceptionSchema = t.Unknown()

export const DeleteResourcesByExternalIdOutputSchema = t.Object({})

export const DeleteResourcesByExternalIdInputSchema = t.Object(
  { externalId: t.Optional(t.Intersect([ExternalIdSchema, t.Unknown()])) },
  { title: 'DeleteResourcesByExternalIdInput' },
)

export const DeregisterOnPremisesInstanceInputSchema = t.Object(
  { instanceName: t.Intersect([InstanceNameSchema, t.Unknown()]) },
  {
    title: 'DeregisterOnPremisesInstanceInput',
    description: 'Represents the input of a <code>DeregisterOnPremisesInstance</code> operation.',
  },
)

export const GetApplicationOutputSchema = t.Object(
  { application: t.Optional(t.Intersect([ApplicationInfoSchema, t.Unknown()])) },
  { description: 'Represents the output of a <code>GetApplication</code> operation.' },
)

export const GetApplicationInputSchema = t.Object(
  { applicationName: t.Intersect([ApplicationNameSchema, t.Unknown()]) },
  {
    title: 'GetApplicationInput',
    description: 'Represents the input of a <code>GetApplication</code> operation.',
  },
)

export const GetApplicationRevisionOutputSchema = t.Object(
  {
    applicationName: t.Optional(t.Intersect([ApplicationNameSchema, t.Unknown()])),
    revision: t.Optional(t.Intersect([RevisionLocationSchema, t.Unknown()])),
    revisionInfo: t.Optional(t.Intersect([GenericRevisionInfoSchema, t.Unknown()])),
  },
  { description: 'Represents the output of a <code>GetApplicationRevision</code> operation.' },
)

export const GetApplicationRevisionInputSchema = t.Object(
  {
    applicationName: t.Intersect([ApplicationNameSchema, t.Unknown()]),
    revision: t.Intersect([RevisionLocationSchema, t.Unknown()]),
  },
  {
    title: 'GetApplicationRevisionInput',
    description: 'Represents the input of a <code>GetApplicationRevision</code> operation.',
  },
)

export const GetDeploymentOutputSchema = t.Object(
  { deploymentInfo: t.Optional(t.Intersect([DeploymentInfoSchema, t.Unknown()])) },
  { description: 'Represents the output of a <code>GetDeployment</code> operation.' },
)

export const GetDeploymentInputSchema = t.Object(
  { deploymentId: t.Intersect([DeploymentIdSchema, t.Unknown()]) },
  {
    title: 'GetDeploymentInput',
    description: 'Represents the input of a <code>GetDeployment</code> operation.',
  },
)

export const DeploymentConfigInfoSchema = t.Object(
  {
    deploymentConfigId: t.Optional(t.Intersect([DeploymentConfigIdSchema, t.Unknown()])),
    deploymentConfigName: t.Optional(t.Intersect([DeploymentConfigNameSchema, t.Unknown()])),
    minimumHealthyHosts: t.Optional(t.Intersect([MinimumHealthyHostsSchema, t.Unknown()])),
    createTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    computePlatform: t.Optional(t.Intersect([ComputePlatformSchema, t.Unknown()])),
    trafficRoutingConfig: t.Optional(t.Intersect([TrafficRoutingConfigSchema, t.Unknown()])),
  },
  { description: 'Information about a deployment configuration.' },
)

export const GetDeploymentConfigOutputSchema = t.Object(
  { deploymentConfigInfo: t.Optional(t.Intersect([DeploymentConfigInfoSchema, t.Unknown()])) },
  { description: 'Represents the output of a <code>GetDeploymentConfig</code> operation.' },
)

export const GetDeploymentConfigInputSchema = t.Object(
  { deploymentConfigName: t.Intersect([DeploymentConfigNameSchema, t.Unknown()]) },
  {
    title: 'GetDeploymentConfigInput',
    description: 'Represents the input of a <code>GetDeploymentConfig</code> operation.',
  },
)

export const GetDeploymentGroupOutputSchema = t.Object(
  { deploymentGroupInfo: t.Optional(t.Intersect([DeploymentGroupInfoSchema, t.Unknown()])) },
  { description: 'Represents the output of a <code>GetDeploymentGroup</code> operation.' },
)

export const GetDeploymentGroupInputSchema = t.Object(
  {
    applicationName: t.Intersect([ApplicationNameSchema, t.Unknown()]),
    deploymentGroupName: t.Intersect([DeploymentGroupNameSchema, t.Unknown()]),
  },
  {
    title: 'GetDeploymentGroupInput',
    description: 'Represents the input of a <code>GetDeploymentGroup</code> operation.',
  },
)

export const GetDeploymentInstanceOutputSchema = t.Object(
  { instanceSummary: t.Optional(t.Intersect([InstanceSummarySchema, t.Unknown()])) },
  { description: ' Represents the output of a <code>GetDeploymentInstance</code> operation. ' },
)

export const GetDeploymentInstanceInputSchema = t.Object(
  {
    deploymentId: t.Intersect([DeploymentIdSchema, t.Unknown()]),
    instanceId: t.Intersect([InstanceIdSchema, t.Unknown()]),
  },
  {
    title: 'GetDeploymentInstanceInput',
    description: ' Represents the input of a <code>GetDeploymentInstance</code> operation. ',
  },
)

export const GetDeploymentTargetOutputSchema = t.Object({
  deploymentTarget: t.Optional(t.Intersect([DeploymentTargetSchema, t.Unknown()])),
})

export const GetDeploymentTargetInputSchema = t.Object(
  {
    deploymentId: t.Optional(t.Intersect([DeploymentIdSchema, t.Unknown()])),
    targetId: t.Optional(t.Intersect([TargetIdSchema, t.Unknown()])),
  },
  { title: 'GetDeploymentTargetInput' },
)

export const GetOnPremisesInstanceOutputSchema = t.Object(
  { instanceInfo: t.Optional(t.Intersect([InstanceInfoSchema, t.Unknown()])) },
  { description: ' Represents the output of a <code>GetOnPremisesInstance</code> operation. ' },
)

export const GetOnPremisesInstanceInputSchema = t.Object(
  { instanceName: t.Intersect([InstanceNameSchema, t.Unknown()]) },
  {
    title: 'GetOnPremisesInstanceInput',
    description: ' Represents the input of a <code>GetOnPremisesInstance</code> operation. ',
  },
)

export const NextTokenSchema = t.String()

export const ListApplicationRevisionsOutputSchema = t.Object(
  {
    revisions: t.Optional(t.Intersect([RevisionLocationListSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { description: 'Represents the output of a <code>ListApplicationRevisions</code> operation.' },
)

export const ApplicationRevisionSortBySchema = t.UnionEnum(
  ['registerTime', 'firstUsedTime', 'lastUsedTime'],
  { default: undefined },
)

export const SortOrderSchema = t.UnionEnum(['ascending', 'descending'], { default: undefined })

export const ListStateFilterActionSchema = t.UnionEnum(['include', 'exclude', 'ignore'], {
  default: undefined,
})

export const ListApplicationRevisionsInputSchema = t.Object(
  {
    applicationName: t.Intersect([ApplicationNameSchema, t.Unknown()]),
    sortBy: t.Optional(t.Intersect([ApplicationRevisionSortBySchema, t.Unknown()])),
    sortOrder: t.Optional(t.Intersect([SortOrderSchema, t.Unknown()])),
    s3Bucket: t.Optional(t.Intersect([S3BucketSchema, t.Unknown()])),
    s3KeyPrefix: t.Optional(t.Intersect([S3KeySchema, t.Unknown()])),
    deployed: t.Optional(t.Intersect([ListStateFilterActionSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  {
    title: 'ListApplicationRevisionsInput',
    description: ' Represents the input of a <code>ListApplicationRevisions</code> operation. ',
  },
)

export const InvalidSortByExceptionSchema = t.Unknown()

export const InvalidSortOrderExceptionSchema = t.Unknown()

export const InvalidBucketNameFilterExceptionSchema = t.Unknown()

export const InvalidKeyPrefixFilterExceptionSchema = t.Unknown()

export const BucketNameFilterRequiredExceptionSchema = t.Unknown()

export const InvalidDeployedStateFilterExceptionSchema = t.Unknown()

export const InvalidNextTokenExceptionSchema = t.Unknown()

export const ListApplicationsOutputSchema = t.Object(
  {
    applications: t.Optional(t.Intersect([ApplicationsListSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { description: 'Represents the output of a ListApplications operation.' },
)

export const ListApplicationsInputSchema = t.Object(
  { nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])) },
  {
    title: 'ListApplicationsInput',
    description: 'Represents the input of a <code>ListApplications</code> operation.',
  },
)

export const DeploymentConfigsListSchema = t.Array(DeploymentConfigNameSchema)

export const ListDeploymentConfigsOutputSchema = t.Object(
  {
    deploymentConfigsList: t.Optional(t.Intersect([DeploymentConfigsListSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { description: 'Represents the output of a <code>ListDeploymentConfigs</code> operation.' },
)

export const ListDeploymentConfigsInputSchema = t.Object(
  { nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])) },
  {
    title: 'ListDeploymentConfigsInput',
    description: 'Represents the input of a <code>ListDeploymentConfigs</code> operation.',
  },
)

export const ListDeploymentGroupsOutputSchema = t.Object(
  {
    applicationName: t.Optional(t.Intersect([ApplicationNameSchema, t.Unknown()])),
    deploymentGroups: t.Optional(t.Intersect([DeploymentGroupsListSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { description: 'Represents the output of a <code>ListDeploymentGroups</code> operation.' },
)

export const ListDeploymentGroupsInputSchema = t.Object(
  {
    applicationName: t.Intersect([ApplicationNameSchema, t.Unknown()]),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  {
    title: 'ListDeploymentGroupsInput',
    description: 'Represents the input of a <code>ListDeploymentGroups</code> operation.',
  },
)

export const ListDeploymentInstancesOutputSchema = t.Object(
  {
    instancesList: t.Optional(t.Intersect([InstancesListSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { description: 'Represents the output of a <code>ListDeploymentInstances</code> operation.' },
)

export const InstanceStatusListSchema = t.Array(InstanceStatusSchema)

export const InstanceTypeListSchema = t.Array(InstanceTypeSchema)

export const ListDeploymentInstancesInputSchema = t.Object(
  {
    deploymentId: t.Intersect([DeploymentIdSchema, t.Unknown()]),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    instanceStatusFilter: t.Optional(t.Intersect([InstanceStatusListSchema, t.Unknown()])),
    instanceTypeFilter: t.Optional(t.Intersect([InstanceTypeListSchema, t.Unknown()])),
  },
  {
    title: 'ListDeploymentInstancesInput',
    description: ' Represents the input of a <code>ListDeploymentInstances</code> operation. ',
  },
)

export const InvalidInstanceStatusExceptionSchema = t.Unknown()

export const InvalidInstanceTypeExceptionSchema = t.Unknown()

export const InvalidDeploymentInstanceTypeExceptionSchema = t.Unknown()

export const InvalidTargetFilterNameExceptionSchema = t.Unknown()

export const ListDeploymentTargetsOutputSchema = t.Object({
  targetIds: t.Optional(t.Intersect([TargetIdListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const FilterValueSchema = t.String()

export const FilterValueListSchema = t.Array(FilterValueSchema)

export const TargetFiltersSchema = t.Record(t.String(), FilterValueListSchema)

export const ListDeploymentTargetsInputSchema = t.Object(
  {
    deploymentId: t.Optional(t.Intersect([DeploymentIdSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    targetFilters: t.Optional(t.Intersect([TargetFiltersSchema, t.Unknown()])),
  },
  { title: 'ListDeploymentTargetsInput' },
)

export const ListDeploymentsOutputSchema = t.Object(
  {
    deployments: t.Optional(t.Intersect([DeploymentsListSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { description: 'Represents the output of a <code>ListDeployments</code> operation.' },
)

export const DeploymentStatusListSchema = t.Array(DeploymentStatusSchema)

export const TimeRangeSchema = t.Object(
  {
    start: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    end: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'Information about a time range.' },
)

export const ListDeploymentsInputSchema = t.Object(
  {
    applicationName: t.Optional(t.Intersect([ApplicationNameSchema, t.Unknown()])),
    deploymentGroupName: t.Optional(t.Intersect([DeploymentGroupNameSchema, t.Unknown()])),
    externalId: t.Optional(t.Intersect([ExternalIdSchema, t.Unknown()])),
    includeOnlyStatuses: t.Optional(t.Intersect([DeploymentStatusListSchema, t.Unknown()])),
    createTimeRange: t.Optional(t.Intersect([TimeRangeSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  {
    title: 'ListDeploymentsInput',
    description: 'Represents the input of a <code>ListDeployments</code> operation.',
  },
)

export const InvalidTimeRangeExceptionSchema = t.Unknown()

export const InvalidExternalIdExceptionSchema = t.Unknown()

export const GitHubAccountTokenNameListSchema = t.Array(GitHubAccountTokenNameSchema)

export const ListGitHubAccountTokenNamesOutputSchema = t.Object(
  {
    tokenNameList: t.Optional(t.Intersect([GitHubAccountTokenNameListSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { description: 'Represents the output of a <code>ListGitHubAccountTokenNames</code> operation.' },
)

export const ListGitHubAccountTokenNamesInputSchema = t.Object(
  { nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])) },
  {
    title: 'ListGitHubAccountTokenNamesInput',
    description: 'Represents the input of a <code>ListGitHubAccountTokenNames</code> operation.',
  },
)

export const ListOnPremisesInstancesOutputSchema = t.Object(
  {
    instanceNames: t.Optional(t.Intersect([InstanceNameListSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { description: 'Represents the output of the list on-premises instances operation.' },
)

export const RegistrationStatusSchema = t.UnionEnum(['Registered', 'Deregistered'], {
  default: undefined,
})

export const ListOnPremisesInstancesInputSchema = t.Object(
  {
    registrationStatus: t.Optional(t.Intersect([RegistrationStatusSchema, t.Unknown()])),
    tagFilters: t.Optional(t.Intersect([TagFilterListSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  {
    title: 'ListOnPremisesInstancesInput',
    description: 'Represents the input of a <code>ListOnPremisesInstances</code> operation.',
  },
)

export const InvalidRegistrationStatusExceptionSchema = t.Unknown()

export const InvalidTagFilterExceptionSchema = t.Unknown()

export const ListTagsForResourceOutputSchema = t.Object({
  Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ArnSchema = t.String({ minLength: 1, maxLength: 1011 })

export const ListTagsForResourceInputSchema = t.Object(
  {
    ResourceArn: t.Intersect([ArnSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'ListTagsForResourceInput' },
)

export const ArnNotSupportedExceptionSchema = t.Unknown()

export const InvalidArnExceptionSchema = t.Unknown()

export const ResourceArnRequiredExceptionSchema = t.Unknown()

export const LifecycleEventHookExecutionIdSchema = t.String()

export const PutLifecycleEventHookExecutionStatusOutputSchema = t.Object({
  lifecycleEventHookExecutionId: t.Optional(
    t.Intersect([LifecycleEventHookExecutionIdSchema, t.Unknown()]),
  ),
})

export const PutLifecycleEventHookExecutionStatusInputSchema = t.Object(
  {
    deploymentId: t.Optional(t.Intersect([DeploymentIdSchema, t.Unknown()])),
    lifecycleEventHookExecutionId: t.Optional(
      t.Intersect([LifecycleEventHookExecutionIdSchema, t.Unknown()]),
    ),
    status: t.Optional(t.Intersect([LifecycleEventStatusSchema, t.Unknown()])),
  },
  { title: 'PutLifecycleEventHookExecutionStatusInput' },
)

export const InvalidLifecycleEventHookExecutionStatusExceptionSchema = t.Unknown()

export const InvalidLifecycleEventHookExecutionIdExceptionSchema = t.Unknown()

export const LifecycleEventAlreadyCompletedExceptionSchema = t.Unknown()

export const RegisterApplicationRevisionInputSchema = t.Object(
  {
    applicationName: t.Intersect([ApplicationNameSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    revision: t.Intersect([RevisionLocationSchema, t.Unknown()]),
  },
  {
    title: 'RegisterApplicationRevisionInput',
    description: 'Represents the input of a RegisterApplicationRevision operation.',
  },
)

export const RegisterOnPremisesInstanceInputSchema = t.Object(
  {
    instanceName: t.Intersect([InstanceNameSchema, t.Unknown()]),
    iamSessionArn: t.Optional(t.Intersect([IamSessionArnSchema, t.Unknown()])),
    iamUserArn: t.Optional(t.Intersect([IamUserArnSchema, t.Unknown()])),
  },
  {
    title: 'RegisterOnPremisesInstanceInput',
    description: 'Represents the input of the register on-premises instance operation.',
  },
)

export const InstanceNameAlreadyRegisteredExceptionSchema = t.Unknown()

export const IamArnRequiredExceptionSchema = t.Unknown()

export const IamSessionArnAlreadyRegisteredExceptionSchema = t.Unknown()

export const IamUserArnAlreadyRegisteredExceptionSchema = t.Unknown()

export const IamUserArnRequiredExceptionSchema = t.Unknown()

export const InvalidIamSessionArnExceptionSchema = t.Unknown()

export const InvalidIamUserArnExceptionSchema = t.Unknown()

export const MultipleIamArnsProvidedExceptionSchema = t.Unknown()

export const RemoveTagsFromOnPremisesInstancesInputSchema = t.Object(
  {
    tags: t.Intersect([TagListSchema, t.Unknown()]),
    instanceNames: t.Intersect([InstanceNameListSchema, t.Unknown()]),
  },
  {
    title: 'RemoveTagsFromOnPremisesInstancesInput',
    description:
      'Represents the input of a <code>RemoveTagsFromOnPremisesInstances</code> operation.',
  },
)

export const SkipWaitTimeForInstanceTerminationInputSchema = t.Object(
  { deploymentId: t.Optional(t.Intersect([DeploymentIdSchema, t.Unknown()])) },
  { title: 'SkipWaitTimeForInstanceTerminationInput' },
)

export const StopStatusSchema = t.UnionEnum(['Pending', 'Succeeded'], { default: undefined })

export const MessageSchema = t.String()

export const StopDeploymentOutputSchema = t.Object(
  {
    status: t.Optional(t.Intersect([StopStatusSchema, t.Unknown()])),
    statusMessage: t.Optional(t.Intersect([MessageSchema, t.Unknown()])),
  },
  { description: ' Represents the output of a <code>StopDeployment</code> operation. ' },
)

export const NullableBooleanSchema = t.Boolean()

export const StopDeploymentInputSchema = t.Object(
  {
    deploymentId: t.Intersect([DeploymentIdSchema, t.Unknown()]),
    autoRollbackEnabled: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
  },
  {
    title: 'StopDeploymentInput',
    description: ' Represents the input of a <code>StopDeployment</code> operation. ',
  },
)

export const TagResourceOutputSchema = t.Object({})

export const TagResourceInputSchema = t.Object(
  {
    ResourceArn: t.Intersect([ArnSchema, t.Unknown()]),
    Tags: t.Intersect([TagListSchema, t.Unknown()]),
  },
  { title: 'TagResourceInput' },
)

export const UntagResourceOutputSchema = t.Object({})

export const TagKeyListSchema = t.Array(KeySchema)

export const UntagResourceInputSchema = t.Object(
  {
    ResourceArn: t.Intersect([ArnSchema, t.Unknown()]),
    TagKeys: t.Intersect([TagKeyListSchema, t.Unknown()]),
  },
  { title: 'UntagResourceInput' },
)

export const UpdateApplicationInputSchema = t.Object(
  {
    applicationName: t.Optional(t.Intersect([ApplicationNameSchema, t.Unknown()])),
    newApplicationName: t.Optional(t.Intersect([ApplicationNameSchema, t.Unknown()])),
  },
  {
    title: 'UpdateApplicationInput',
    description: 'Represents the input of an <code>UpdateApplication</code> operation.',
  },
)

export const UpdateDeploymentGroupOutputSchema = t.Object(
  { hooksNotCleanedUp: t.Optional(t.Intersect([AutoScalingGroupListSchema, t.Unknown()])) },
  { description: 'Represents the output of an <code>UpdateDeploymentGroup</code> operation.' },
)

export const UpdateDeploymentGroupInputSchema = t.Object(
  {
    applicationName: t.Intersect([ApplicationNameSchema, t.Unknown()]),
    currentDeploymentGroupName: t.Intersect([DeploymentGroupNameSchema, t.Unknown()]),
    newDeploymentGroupName: t.Optional(t.Intersect([DeploymentGroupNameSchema, t.Unknown()])),
    deploymentConfigName: t.Optional(t.Intersect([DeploymentConfigNameSchema, t.Unknown()])),
    ec2TagFilters: t.Optional(t.Intersect([EC2TagFilterListSchema, t.Unknown()])),
    onPremisesInstanceTagFilters: t.Optional(t.Intersect([TagFilterListSchema, t.Unknown()])),
    autoScalingGroups: t.Optional(t.Intersect([AutoScalingGroupNameListSchema, t.Unknown()])),
    serviceRoleArn: t.Optional(t.Intersect([RoleSchema, t.Unknown()])),
    triggerConfigurations: t.Optional(t.Intersect([TriggerConfigListSchema, t.Unknown()])),
    alarmConfiguration: t.Optional(t.Intersect([AlarmConfigurationSchema, t.Unknown()])),
    autoRollbackConfiguration: t.Optional(
      t.Intersect([AutoRollbackConfigurationSchema, t.Unknown()]),
    ),
    outdatedInstancesStrategy: t.Optional(
      t.Intersect([OutdatedInstancesStrategySchema, t.Unknown()]),
    ),
    deploymentStyle: t.Optional(t.Intersect([DeploymentStyleSchema, t.Unknown()])),
    blueGreenDeploymentConfiguration: t.Optional(
      t.Intersect([BlueGreenDeploymentConfigurationSchema, t.Unknown()]),
    ),
    loadBalancerInfo: t.Optional(t.Intersect([LoadBalancerInfoSchema, t.Unknown()])),
    ec2TagSet: t.Optional(t.Intersect([EC2TagSetSchema, t.Unknown()])),
    ecsServices: t.Optional(t.Intersect([ECSServiceListSchema, t.Unknown()])),
    onPremisesTagSet: t.Optional(t.Intersect([OnPremisesTagSetSchema, t.Unknown()])),
  },
  {
    title: 'UpdateDeploymentGroupInput',
    description: 'Represents the input of an <code>UpdateDeploymentGroup</code> operation.',
  },
)

export const TargetFilterNameSchema = t.UnionEnum(['TargetStatus', 'ServerInstanceLabel'], {
  default: undefined,
})
