import { t } from 'elysia'

export const StringSchema = t.String()

export const UpdateStatusSchema = t.UnionEnum(['InProgress', 'Failed', 'Cancelled', 'Successful'], {
  default: undefined,
})

export const UpdateTypeSchema = t.UnionEnum(
  [
    'VersionUpdate',
    'EndpointAccessUpdate',
    'LoggingUpdate',
    'ConfigUpdate',
    'AssociateIdentityProviderConfig',
    'DisassociateIdentityProviderConfig',
    'AssociateEncryptionConfig',
    'AddonUpdate',
  ],
  { default: undefined },
)

export const UpdateParamTypeSchema = t.UnionEnum(
  [
    'Version',
    'PlatformVersion',
    'EndpointPrivateAccess',
    'EndpointPublicAccess',
    'ClusterLogging',
    'DesiredSize',
    'LabelsToAdd',
    'LabelsToRemove',
    'TaintsToAdd',
    'TaintsToRemove',
    'MaxSize',
    'MinSize',
    'ReleaseVersion',
    'PublicAccessCidrs',
    'LaunchTemplateName',
    'LaunchTemplateVersion',
    'IdentityProviderConfig',
    'EncryptionConfig',
    'AddonVersion',
    'ServiceAccountRoleArn',
    'ResolveConflicts',
    'MaxUnavailable',
    'MaxUnavailablePercentage',
  ],
  { default: undefined },
)

export const UpdateParamSchema = t.Object(
  {
    type: t.Optional(t.Intersect([UpdateParamTypeSchema, t.Unknown()])),
    value: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'An object representing the details of an update request.' },
)

export const UpdateParamsSchema = t.Array(UpdateParamSchema)

export const TimestampSchema = t.Date()

export const ErrorCodeSchema = t.UnionEnum(
  [
    'SubnetNotFound',
    'SecurityGroupNotFound',
    'EniLimitReached',
    'IpNotAvailable',
    'AccessDenied',
    'OperationNotPermitted',
    'VpcIdNotFound',
    'Unknown',
    'NodeCreationFailure',
    'PodEvictionFailure',
    'InsufficientFreeAddresses',
    'ClusterUnreachable',
    'InsufficientNumberOfReplicas',
    'ConfigurationConflict',
    'AdmissionRequestDenied',
    'UnsupportedAddonModification',
    'K8sResourceNotFound',
  ],
  { default: undefined },
)

export const StringListSchema = t.Array(StringSchema)

export const ErrorDetailSchema = t.Object(
  {
    errorCode: t.Optional(t.Intersect([ErrorCodeSchema, t.Unknown()])),
    errorMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    resourceIds: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
  },
  { description: 'An object representing an error when an asynchronous operation fails.' },
)

export const ErrorDetailsSchema = t.Array(ErrorDetailSchema)

export const UpdateSchema = t.Object(
  {
    id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([UpdateStatusSchema, t.Unknown()])),
    type: t.Optional(t.Intersect([UpdateTypeSchema, t.Unknown()])),
    params: t.Optional(t.Intersect([UpdateParamsSchema, t.Unknown()])),
    createdAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    errors: t.Optional(t.Intersect([ErrorDetailsSchema, t.Unknown()])),
  },
  { description: 'An object representing an asynchronous update.' },
)

export const AssociateEncryptionConfigResponseSchema = t.Object({
  update: t.Optional(UpdateSchema),
})

export const ProviderSchema = t.Object(
  { keyArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'Identifies the Key Management Service (KMS) key used to encrypt the secrets.' },
)

export const EncryptionConfigSchema = t.Object(
  {
    resources: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    provider: t.Optional(t.Intersect([ProviderSchema, t.Unknown()])),
  },
  { description: 'The encryption configuration for the cluster.' },
)

export const InvalidParameterExceptionSchema = t.Unknown()

export const ClientExceptionSchema = t.Unknown()

export const ServerExceptionSchema = t.Unknown()

export const ResourceInUseExceptionSchema = t.Unknown()

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const InvalidRequestExceptionSchema = t.Unknown()

export const TagValueSchema = t.String({ maxLength: 256 })

export const TagMapSchema = t.Record(t.String(), TagValueSchema, {
  minProperties: 1,
  maxProperties: 50,
})

export const AssociateIdentityProviderConfigResponseSchema = t.Object({
  update: t.Optional(UpdateSchema),
  tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
})

export const RequiredClaimsValueSchema = t.String({ minLength: 1, maxLength: 253 })

export const RequiredClaimsMapSchema = t.Record(t.String(), RequiredClaimsValueSchema)

export const ClusterNameSchema = t.String({
  pattern: '^[0-9A-Za-z][A-Za-z0-9\\-_]*',
  minLength: 1,
  maxLength: 100,
})

export const AddonStatusSchema = t.UnionEnum(
  [
    'CREATING',
    'ACTIVE',
    'CREATE_FAILED',
    'UPDATING',
    'DELETING',
    'DELETE_FAILED',
    'DEGRADED',
    'UPDATE_FAILED',
  ],
  { default: undefined },
)

export const AddonIssueCodeSchema = t.UnionEnum(
  [
    'AccessDenied',
    'InternalFailure',
    'ClusterUnreachable',
    'InsufficientNumberOfReplicas',
    'ConfigurationConflict',
    'AdmissionRequestDenied',
    'UnsupportedAddonModification',
    'K8sResourceNotFound',
  ],
  { default: undefined },
)

export const AddonIssueSchema = t.Object(
  {
    code: t.Optional(t.Intersect([AddonIssueCodeSchema, t.Unknown()])),
    message: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    resourceIds: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
  },
  { description: 'An issue related to an add-on.' },
)

export const AddonIssueListSchema = t.Array(AddonIssueSchema)

export const AddonHealthSchema = t.Object(
  { issues: t.Optional(t.Intersect([AddonIssueListSchema, t.Unknown()])) },
  { description: 'The health of the add-on.' },
)

export const MarketplaceInformationSchema = t.Object(
  {
    productId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    productUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description: 'Information about an Amazon EKS add-on from the Amazon Web Services Marketplace.',
  },
)

export const AddonSchema = t.Object(
  {
    addonName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    clusterName: t.Optional(t.Intersect([ClusterNameSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([AddonStatusSchema, t.Unknown()])),
    addonVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    health: t.Optional(t.Intersect([AddonHealthSchema, t.Unknown()])),
    addonArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    createdAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    modifiedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    serviceAccountRoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    publisher: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    owner: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    marketplaceInformation: t.Optional(t.Intersect([MarketplaceInformationSchema, t.Unknown()])),
    configurationValues: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'An Amazon EKS add-on. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-add-ons.html">Amazon EKS add-ons</a> in the <i>Amazon EKS User Guide</i>.',
  },
)

export const CreateAddonResponseSchema = t.Object({ addon: t.Optional(AddonSchema) })

export const BooleanSchema = t.Boolean()

export const VpcConfigResponseSchema = t.Object(
  {
    subnetIds: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    securityGroupIds: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    clusterSecurityGroupId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    vpcId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    endpointPublicAccess: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    endpointPrivateAccess: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    publicAccessCidrs: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
  },
  { description: 'An object representing an Amazon EKS cluster VPC configuration response.' },
)

export const IpFamilySchema = t.UnionEnum(['ipv4', 'ipv6'], { default: undefined })

export const KubernetesNetworkConfigResponseSchema = t.Object(
  {
    serviceIpv4Cidr: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    serviceIpv6Cidr: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ipFamily: t.Optional(t.Intersect([IpFamilySchema, t.Unknown()])),
  },
  {
    description:
      'The Kubernetes network configuration for the cluster. The response contains a value for <b>serviceIpv6Cidr</b> or <b>serviceIpv4Cidr</b>, but not both. ',
  },
)

export const LogTypeSchema = t.UnionEnum(
  ['api', 'audit', 'authenticator', 'controllerManager', 'scheduler'],
  { default: undefined },
)

export const LogTypesSchema = t.Array(LogTypeSchema)

export const BoxedBooleanSchema = t.Boolean()

export const LogSetupSchema = t.Object(
  {
    types: t.Optional(t.Intersect([LogTypesSchema, t.Unknown()])),
    enabled: t.Optional(t.Intersect([BoxedBooleanSchema, t.Unknown()])),
  },
  {
    description:
      'An object representing the enabled or disabled Kubernetes control plane logs for your cluster.',
  },
)

export const LogSetupsSchema = t.Array(LogSetupSchema)

export const LoggingSchema = t.Object(
  { clusterLogging: t.Optional(t.Intersect([LogSetupsSchema, t.Unknown()])) },
  {
    description: 'An object representing the logging configuration for resources in your cluster.',
  },
)

export const OIDCSchema = t.Object(
  { issuer: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  {
    description:
      'An object representing the <a href="https://openid.net/connect/">OpenID Connect</a> (OIDC) identity provider information for the cluster.',
  },
)

export const IdentitySchema = t.Object(
  { oidc: t.Optional(t.Intersect([OIDCSchema, t.Unknown()])) },
  { description: 'An object representing an identity provider.' },
)

export const ClusterStatusSchema = t.UnionEnum(
  ['CREATING', 'ACTIVE', 'DELETING', 'FAILED', 'UPDATING', 'PENDING'],
  { default: undefined },
)

export const CertificateSchema = t.Object(
  { data: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  {
    description:
      'An object representing the <code>certificate-authority-data</code> for your cluster.',
  },
)

export const EncryptionConfigListSchema = t.Array(EncryptionConfigSchema, { maxItems: 1 })

export const ConnectorConfigResponseSchema = t.Object(
  {
    activationId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    activationCode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    activationExpiry: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    provider: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    roleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'The full description of your connected cluster.' },
)

export const ClusterIssueCodeSchema = t.UnionEnum(
  [
    'AccessDenied',
    'ClusterUnreachable',
    'ConfigurationConflict',
    'InternalFailure',
    'ResourceLimitExceeded',
    'ResourceNotFound',
  ],
  { default: undefined },
)

export const ClusterIssueSchema = t.Object(
  {
    code: t.Optional(t.Intersect([ClusterIssueCodeSchema, t.Unknown()])),
    message: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    resourceIds: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
  },
  {
    description:
      "An issue with your local Amazon EKS cluster on an Amazon Web Services Outpost. You can't use this API with an Amazon EKS cluster on the Amazon Web Services cloud.",
  },
)

export const ClusterIssueListSchema = t.Array(ClusterIssueSchema)

export const ClusterHealthSchema = t.Object(
  { issues: t.Optional(t.Intersect([ClusterIssueListSchema, t.Unknown()])) },
  {
    description:
      "An object representing the health of your local Amazon EKS cluster on an Amazon Web Services Outpost. You can't use this API with an Amazon EKS cluster on the Amazon Web Services cloud. ",
  },
)

export const ControlPlanePlacementResponseSchema = t.Object(
  { groupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  {
    description:
      'The placement configuration for all the control plane instances of your local Amazon EKS cluster on an Amazon Web Services Outpost. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-outposts-capacity-considerations.html">Capacity considerations</a> in the <i>Amazon EKS User Guide</i>.',
  },
)

export const OutpostConfigResponseSchema = t.Object(
  {
    outpostArns: t.Intersect([StringListSchema, t.Unknown()]),
    controlPlaneInstanceType: t.Intersect([StringSchema, t.Unknown()]),
    controlPlanePlacement: t.Optional(
      t.Intersect([ControlPlanePlacementResponseSchema, t.Unknown()]),
    ),
  },
  {
    description:
      "An object representing the configuration of your local Amazon EKS cluster on an Amazon Web Services Outpost. This API isn't available for Amazon EKS clusters on the Amazon Web Services cloud.",
  },
)

export const ClusterSchema = t.Object(
  {
    name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    createdAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    version: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    endpoint: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    roleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    resourcesVpcConfig: t.Optional(t.Intersect([VpcConfigResponseSchema, t.Unknown()])),
    kubernetesNetworkConfig: t.Optional(
      t.Intersect([KubernetesNetworkConfigResponseSchema, t.Unknown()]),
    ),
    logging: t.Optional(t.Intersect([LoggingSchema, t.Unknown()])),
    identity: t.Optional(t.Intersect([IdentitySchema, t.Unknown()])),
    status: t.Optional(t.Intersect([ClusterStatusSchema, t.Unknown()])),
    certificateAuthority: t.Optional(t.Intersect([CertificateSchema, t.Unknown()])),
    clientRequestToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    platformVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    encryptionConfig: t.Optional(t.Intersect([EncryptionConfigListSchema, t.Unknown()])),
    connectorConfig: t.Optional(t.Intersect([ConnectorConfigResponseSchema, t.Unknown()])),
    id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    health: t.Optional(t.Intersect([ClusterHealthSchema, t.Unknown()])),
    outpostConfig: t.Optional(t.Intersect([OutpostConfigResponseSchema, t.Unknown()])),
  },
  { description: 'An object representing an Amazon EKS cluster.' },
)

export const CreateClusterResponseSchema = t.Object(
  { cluster: t.Optional(t.Intersect([ClusterSchema, t.Unknown()])) },
  { example: {} },
)

export const ControlPlanePlacementRequestSchema = t.Object(
  { groupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  {
    description:
      'The placement configuration for all the control plane instances of your local Amazon EKS cluster on an Amazon Web Services Outpost. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-outposts-capacity-considerations.html">Capacity considerations</a> in the <i>Amazon EKS User Guide</i> ',
  },
)

export const ResourceLimitExceededExceptionSchema = t.Unknown()

export const ServiceUnavailableExceptionSchema = t.Unknown()

export const UnsupportedAvailabilityZoneExceptionSchema = t.Unknown()

export const FargateProfileLabelSchema = t.Record(t.String(), StringSchema)

export const FargateProfileSelectorSchema = t.Object(
  {
    namespace: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    labels: t.Optional(t.Intersect([FargateProfileLabelSchema, t.Unknown()])),
  },
  { description: 'An object representing an Fargate profile selector.' },
)

export const FargateProfileSelectorsSchema = t.Array(FargateProfileSelectorSchema)

export const FargateProfileStatusSchema = t.UnionEnum(
  ['CREATING', 'ACTIVE', 'DELETING', 'CREATE_FAILED', 'DELETE_FAILED'],
  { default: undefined },
)

export const FargateProfileSchema = t.Object(
  {
    fargateProfileName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    fargateProfileArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    clusterName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    createdAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    podExecutionRoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    subnets: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    selectors: t.Optional(t.Intersect([FargateProfileSelectorsSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([FargateProfileStatusSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { description: 'An object representing an Fargate profile.' },
)

export const CreateFargateProfileResponseSchema = t.Object({
  fargateProfile: t.Optional(t.Intersect([FargateProfileSchema, t.Unknown()])),
})

export const NodegroupStatusSchema = t.UnionEnum(
  ['CREATING', 'ACTIVE', 'UPDATING', 'DELETING', 'CREATE_FAILED', 'DELETE_FAILED', 'DEGRADED'],
  { default: undefined },
)

export const CapacityTypesSchema = t.UnionEnum(['ON_DEMAND', 'SPOT'], { default: undefined })

export const ZeroCapacitySchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const CapacitySchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const NodegroupScalingConfigSchema = t.Object(
  {
    minSize: t.Optional(t.Intersect([ZeroCapacitySchema, t.Unknown()])),
    maxSize: t.Optional(t.Intersect([CapacitySchema, t.Unknown()])),
    desiredSize: t.Optional(t.Intersect([ZeroCapacitySchema, t.Unknown()])),
  },
  {
    description:
      'An object representing the scaling configuration details for the Auto Scaling group that is associated with your node group. When creating a node group, you must specify all or none of the properties. When updating a node group, you can specify any or none of the properties.',
  },
)

export const RemoteAccessConfigSchema = t.Object(
  {
    ec2SshKey: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    sourceSecurityGroups: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
  },
  {
    description:
      'An object representing the remote access configuration for the managed node group.',
  },
)

export const AMITypesSchema = t.UnionEnum(
  [
    'AL2_x86_64',
    'AL2_x86_64_GPU',
    'AL2_ARM_64',
    'CUSTOM',
    'BOTTLEROCKET_ARM_64',
    'BOTTLEROCKET_x86_64',
    'BOTTLEROCKET_ARM_64_NVIDIA',
    'BOTTLEROCKET_x86_64_NVIDIA',
    'WINDOWS_CORE_2019_x86_64',
    'WINDOWS_FULL_2019_x86_64',
    'WINDOWS_CORE_2022_x86_64',
    'WINDOWS_FULL_2022_x86_64',
  ],
  { default: undefined },
)

export const LabelValueSchema = t.String({ minLength: 1, maxLength: 63 })

export const LabelsMapSchema = t.Record(t.String(), LabelValueSchema)

export const TaintKeySchema = t.String({ minLength: 1, maxLength: 63 })

export const TaintValueSchema = t.String({ minLength: 0, maxLength: 63 })

export const TaintEffectSchema = t.UnionEnum(['NO_SCHEDULE', 'NO_EXECUTE', 'PREFER_NO_SCHEDULE'], {
  default: undefined,
})

export const TaintSchema = t.Object(
  {
    key: t.Optional(t.Intersect([TaintKeySchema, t.Unknown()])),
    value: t.Optional(t.Intersect([TaintValueSchema, t.Unknown()])),
    effect: t.Optional(t.Intersect([TaintEffectSchema, t.Unknown()])),
  },
  {
    description:
      'A property that allows a node to repel a set of pods. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/node-taints-managed-node-groups.html">Node taints on managed node groups</a>.',
  },
)

export const TaintsListSchema = t.Array(TaintSchema)

export const AutoScalingGroupSchema = t.Object(
  { name: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  {
    description: 'An Auto Scaling group that is associated with an Amazon EKS managed node group.',
  },
)

export const AutoScalingGroupListSchema = t.Array(AutoScalingGroupSchema)

export const NodegroupResourcesSchema = t.Object(
  {
    autoScalingGroups: t.Optional(t.Intersect([AutoScalingGroupListSchema, t.Unknown()])),
    remoteAccessSecurityGroup: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'An object representing the resources associated with the node group, such as Auto Scaling groups and security groups for remote access.',
  },
)

export const BoxedIntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const NodegroupIssueCodeSchema = t.UnionEnum(
  [
    'AutoScalingGroupNotFound',
    'AutoScalingGroupInvalidConfiguration',
    'Ec2SecurityGroupNotFound',
    'Ec2SecurityGroupDeletionFailure',
    'Ec2LaunchTemplateNotFound',
    'Ec2LaunchTemplateVersionMismatch',
    'Ec2SubnetNotFound',
    'Ec2SubnetInvalidConfiguration',
    'IamInstanceProfileNotFound',
    'Ec2SubnetMissingIpv6Assignment',
    'IamLimitExceeded',
    'IamNodeRoleNotFound',
    'NodeCreationFailure',
    'AsgInstanceLaunchFailures',
    'InstanceLimitExceeded',
    'InsufficientFreeAddresses',
    'AccessDenied',
    'InternalFailure',
    'ClusterUnreachable',
    'AmiIdNotFound',
    'AutoScalingGroupOptInRequired',
    'AutoScalingGroupRateLimitExceeded',
    'Ec2LaunchTemplateDeletionFailure',
    'Ec2LaunchTemplateInvalidConfiguration',
    'Ec2LaunchTemplateMaxLimitExceeded',
    'Ec2SubnetListTooLong',
    'IamThrottling',
    'NodeTerminationFailure',
    'PodEvictionFailure',
    'SourceEc2LaunchTemplateNotFound',
    'LimitExceeded',
    'Unknown',
    'AutoScalingGroupInstanceRefreshActive',
  ],
  { default: undefined },
)

export const IssueSchema = t.Object(
  {
    code: t.Optional(t.Intersect([NodegroupIssueCodeSchema, t.Unknown()])),
    message: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    resourceIds: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
  },
  { description: 'An object representing an issue with an Amazon EKS resource.' },
)

export const IssueListSchema = t.Array(IssueSchema)

export const NodegroupHealthSchema = t.Object(
  { issues: t.Optional(t.Intersect([IssueListSchema, t.Unknown()])) },
  { description: 'An object representing the health status of the node group.' },
)

export const NonZeroIntegerSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const PercentCapacitySchema = t.Integer({ minimum: 1, maximum: 100 })

export const NodegroupUpdateConfigSchema = t.Object(
  {
    maxUnavailable: t.Optional(t.Intersect([NonZeroIntegerSchema, t.Unknown()])),
    maxUnavailablePercentage: t.Optional(t.Intersect([PercentCapacitySchema, t.Unknown()])),
  },
  { description: 'The node group update configuration.' },
)

export const LaunchTemplateSpecificationSchema = t.Object(
  {
    name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    version: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      '<p>An object representing a node group launch template specification. The launch template can\'t include <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateNetworkInterface.html"> <code>SubnetId</code> </a>, <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_IamInstanceProfile.html"> <code>IamInstanceProfile</code> </a>, <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_RequestSpotInstances.html"> <code>RequestSpotInstances</code> </a>, <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_HibernationOptionsRequest.html"> <code>HibernationOptions</code> </a>, or <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_TerminateInstances.html"> <code>TerminateInstances</code> </a>, or the node group deployment or update will fail. For more information about launch templates, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateLaunchTemplate.html"> <code>CreateLaunchTemplate</code> </a> in the Amazon EC2 API Reference. For more information about using launch templates with Amazon EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Launch template support</a> in the <i>Amazon EKS User Guide</i>.</p> <p>You must specify either the launch template ID or the launch template name in the request, but not both.</p>',
  },
)

export const NodegroupSchema = t.Object(
  {
    nodegroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    nodegroupArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    clusterName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    version: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    releaseVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    createdAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    modifiedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([NodegroupStatusSchema, t.Unknown()])),
    capacityType: t.Optional(t.Intersect([CapacityTypesSchema, t.Unknown()])),
    scalingConfig: t.Optional(t.Intersect([NodegroupScalingConfigSchema, t.Unknown()])),
    instanceTypes: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    subnets: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    remoteAccess: t.Optional(t.Intersect([RemoteAccessConfigSchema, t.Unknown()])),
    amiType: t.Optional(t.Intersect([AMITypesSchema, t.Unknown()])),
    nodeRole: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    labels: t.Optional(t.Intersect([LabelsMapSchema, t.Unknown()])),
    taints: t.Optional(t.Intersect([TaintsListSchema, t.Unknown()])),
    resources: t.Optional(t.Intersect([NodegroupResourcesSchema, t.Unknown()])),
    diskSize: t.Optional(t.Intersect([BoxedIntegerSchema, t.Unknown()])),
    health: t.Optional(t.Intersect([NodegroupHealthSchema, t.Unknown()])),
    updateConfig: t.Optional(t.Intersect([NodegroupUpdateConfigSchema, t.Unknown()])),
    launchTemplate: t.Optional(t.Intersect([LaunchTemplateSpecificationSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { description: 'An object representing an Amazon EKS managed node group.' },
)

export const CreateNodegroupResponseSchema = t.Object({
  nodegroup: t.Optional(t.Intersect([NodegroupSchema, t.Unknown()])),
})

export const DeleteAddonResponseSchema = t.Object({ addon: t.Optional(AddonSchema) })

export const DeleteClusterResponseSchema = t.Object(
  { cluster: t.Optional(t.Intersect([ClusterSchema, t.Unknown()])) },
  { example: {} },
)

export const DeleteFargateProfileResponseSchema = t.Object({
  fargateProfile: t.Optional(t.Intersect([FargateProfileSchema, t.Unknown()])),
})

export const DeleteNodegroupResponseSchema = t.Object({
  nodegroup: t.Optional(t.Intersect([NodegroupSchema, t.Unknown()])),
})

export const DeregisterClusterResponseSchema = t.Object({ cluster: t.Optional(ClusterSchema) })

export const AccessDeniedExceptionSchema = t.Unknown()

export const DescribeAddonResponseSchema = t.Object({ addon: t.Optional(AddonSchema) })

export const DescribeAddonConfigurationResponseSchema = t.Object({
  addonName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  addonVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  configurationSchema: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const CompatibilitySchema = t.Object(
  {
    clusterVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    platformVersions: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    defaultVersion: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'Compatibility information.' },
)

export const CompatibilitiesSchema = t.Array(CompatibilitySchema)

export const AddonVersionInfoSchema = t.Object(
  {
    addonVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    architecture: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    compatibilities: t.Optional(t.Intersect([CompatibilitiesSchema, t.Unknown()])),
    requiresConfiguration: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'Information about an add-on version.' },
)

export const AddonVersionInfoListSchema = t.Array(AddonVersionInfoSchema)

export const AddonInfoSchema = t.Object(
  {
    addonName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    type: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    addonVersions: t.Optional(t.Intersect([AddonVersionInfoListSchema, t.Unknown()])),
    publisher: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    owner: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    marketplaceInformation: t.Optional(t.Intersect([MarketplaceInformationSchema, t.Unknown()])),
  },
  { description: 'Information about an add-on.' },
)

export const AddonsSchema = t.Array(AddonInfoSchema)

export const DescribeAddonVersionsResponseSchema = t.Object({
  addons: t.Optional(t.Intersect([AddonsSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DescribeClusterResponseSchema = t.Object(
  { cluster: t.Optional(t.Intersect([ClusterSchema, t.Unknown()])) },
  {
    example: {
      cluster: {
        version: '1.10',
        name: 'devel',
        arn: 'arn:aws:eks:us-west-2:012345678910:cluster/devel',
        certificateAuthority: {
          data: 'LS0tLS1CRUdJTiBDRVJUSUZJQ0FURS0tLS0tCk1JSUN5RENDQWJDZ0F3SUJBZ0lCQURBTkJna3Foa2lHOXcwQkFRc0ZBREFWTVJNd0VRWURWUVFERXdwcmRXSmwKY201bGRHVnpNQjRYRFRFNE1EVXpNVEl6TVRFek1Wb1hEVEk0TURVeU9ESXpNVEV6TVZvd0ZURVRNQkVHQTFVRQpBeE1LYTNWaVpYSnVaWFJsY3pDQ0FTSXdEUVlKS29aSWh2Y05BUUVCQlFBRGdnRVBBRENDQVFvQ2dnRUJBTTZWCjVUaG4rdFcySm9Xa2hQMzRlVUZMNitaRXJOZGIvWVdrTmtDdWNGS2RaaXl2TjlMVmdvUmV2MjlFVFZlN1ZGbSsKUTJ3ZURyRXJiQyt0dVlibkFuN1ZLYmE3ay9hb1BHekZMdmVnb0t6b0M1N2NUdGVwZzRIazRlK2tIWHNaME10MApyb3NzcjhFM1ROeExETnNJTThGL1cwdjhsTGNCbWRPcjQyV2VuTjFHZXJnaDNSZ2wzR3JIazBnNTU0SjFWenJZCm9hTi8zODFUczlOTFF2QTBXb0xIcjBFRlZpTFdSZEoyZ3lXaC9ybDVyOFNDOHZaQXg1YW1BU0hVd01aTFpWRC8KTDBpOW4wRVM0MkpVdzQyQmxHOEdpd3NhTkJWV3lUTHZKclNhRXlDSHFtVVZaUTFDZkFXUjl0L3JleVVOVXM3TApWV1FqM3BFbk9RMitMSWJrc0RzQ0F3RUFBYU1qTUNFd0RnWURWUjBQQVFIL0JBUURBZ0trTUE4R0ExVWRFd0VCCi93UUZNQU1CQWY4d0RRWUpLb1pJaHZjTkFRRUxCUUFEZ2dFQkFNZ3RsQ1dIQ2U2YzVHMXl2YlFTS0Q4K2hUalkKSm1NSG56L2EvRGt0WG9YUjFVQzIrZUgzT1BZWmVjRVZZZHVaSlZCckNNQ2VWR0ZkeWdBYlNLc1FxWDg0S2RXbAp1MU5QaERDSmEyRHliN2pVMUV6VThTQjFGZUZ5ZFE3a0hNS1E1blpBRVFQOTY4S01hSGUrSm0yQ2x1UFJWbEJVCjF4WlhTS1gzTVZ0K1Q0SU1EV2d6c3JRSjVuQkRjdEtLcUZtM3pKdVVubHo5ZEpVckdscEltMjVJWXJDckxYUFgKWkUwRUtRNWEzMHhkVWNrTHRGQkQrOEtBdFdqSS9yZUZPNzM1YnBMdVoyOTBaNm42QlF3elRrS0p4cnhVc3QvOAppNGsxcnlsaUdWMm5SSjBUYjNORkczNHgrYWdzYTRoSTFPbU90TFM0TmgvRXJxT3lIUXNDc2hEQUtKUT0KLS0tLS1FTkQgQ0VSVElGSUNBVEUtLS0tLQo=',
        },
        createdAt: 1527807879.988,
        endpoint: 'https://A0DCCD80A04F01705DD065655C30CC3D.yl4.us-west-2.eks.amazonaws.com',
        resourcesVpcConfig: {
          securityGroupIds: ['sg-6979fe18'],
          subnetIds: ['subnet-6782e71e', 'subnet-e7e761ac'],
          vpcId: 'vpc-950809ec',
        },
        roleArn:
          'arn:aws:iam::012345678910:role/eks-service-role-AWSServiceRoleForAmazonEKS-J7ONKE3BQ4PI',
        status: 'ACTIVE',
      },
    },
  },
)

export const DescribeFargateProfileResponseSchema = t.Object({
  fargateProfile: t.Optional(t.Intersect([FargateProfileSchema, t.Unknown()])),
})

export const ConfigStatusSchema = t.UnionEnum(['CREATING', 'DELETING', 'ACTIVE'], {
  default: undefined,
})

export const OidcIdentityProviderConfigSchema = t.Object(
  {
    identityProviderConfigName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    identityProviderConfigArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    clusterName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    issuerUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    clientId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    usernameClaim: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    usernamePrefix: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    groupsClaim: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    groupsPrefix: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    requiredClaims: t.Optional(t.Intersect([RequiredClaimsMapSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([ConfigStatusSchema, t.Unknown()])),
  },
  {
    description:
      'An object representing the configuration for an OpenID Connect (OIDC) identity provider. ',
  },
)

export const IdentityProviderConfigResponseSchema = t.Object(
  { oidc: t.Optional(t.Intersect([OidcIdentityProviderConfigSchema, t.Unknown()])) },
  { description: 'The full description of your identity configuration.' },
)

export const DescribeIdentityProviderConfigResponseSchema = t.Object({
  identityProviderConfig: t.Optional(
    t.Intersect([IdentityProviderConfigResponseSchema, t.Unknown()]),
  ),
})

export const DescribeNodegroupResponseSchema = t.Object({
  nodegroup: t.Optional(t.Intersect([NodegroupSchema, t.Unknown()])),
})

export const DescribeUpdateResponseSchema = t.Object({
  update: t.Optional(t.Intersect([UpdateSchema, t.Unknown()])),
})

export const DisassociateIdentityProviderConfigResponseSchema = t.Object({
  update: t.Optional(UpdateSchema),
})

export const ListAddonsResponseSchema = t.Object({
  addons: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ListClustersResponseSchema = t.Object(
  {
    clusters: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { example: { clusters: ['devel', 'prod'] } },
)

export const ListFargateProfilesResponseSchema = t.Object({
  fargateProfileNames: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const IdentityProviderConfigSchema = t.Object(
  {
    type: t.Intersect([StringSchema, t.Unknown()]),
    name: t.Intersect([StringSchema, t.Unknown()]),
  },
  { description: 'An object representing an identity provider configuration.' },
)

export const IdentityProviderConfigsSchema = t.Array(IdentityProviderConfigSchema)

export const ListIdentityProviderConfigsResponseSchema = t.Object({
  identityProviderConfigs: t.Optional(t.Intersect([IdentityProviderConfigsSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ListNodegroupsResponseSchema = t.Object({
  nodegroups: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ListTagsForResourceResponseSchema = t.Object(
  { tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])) },
  { example: { tags: { 'aws:tag:domain': 'beta' } } },
)

export const BadRequestExceptionSchema = t.Unknown()

export const NotFoundExceptionSchema = t.Unknown()

export const ListUpdatesResponseSchema = t.Object({
  updateIds: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const RegisterClusterResponseSchema = t.Object({ cluster: t.Optional(ClusterSchema) })

export const ConnectorConfigProviderSchema = t.UnionEnum(
  ['EKS_ANYWHERE', 'ANTHOS', 'GKE', 'AKS', 'OPENSHIFT', 'TANZU', 'RANCHER', 'EC2', 'OTHER'],
  { default: undefined },
)

export const ResourcePropagationDelayExceptionSchema = t.Unknown()

export const TagResourceResponseSchema = t.Object({})

export const UntagResourceResponseSchema = t.Object({})

export const TagKeySchema = t.String({ minLength: 1, maxLength: 128 })

export const UpdateAddonResponseSchema = t.Object({ update: t.Optional(UpdateSchema) })

export const UpdateClusterConfigResponseSchema = t.Object({ update: t.Optional(UpdateSchema) })

export const UpdateClusterVersionResponseSchema = t.Object({
  update: t.Optional(t.Intersect([UpdateSchema, t.Unknown()])),
})

export const UpdateNodegroupConfigResponseSchema = t.Object({ update: t.Optional(UpdateSchema) })

export const LabelsKeyListSchema = t.Array(StringSchema)

export const UpdateNodegroupVersionResponseSchema = t.Object({ update: t.Optional(UpdateSchema) })

export const AssociateEncryptionConfigRequestSchema = t.Object(
  {
    encryptionConfig: t.Intersect([EncryptionConfigListSchema, t.Unknown()]),
    clientRequestToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'AssociateEncryptionConfigRequest' },
)

export const OidcIdentityProviderConfigRequestSchema = t.Object(
  {
    identityProviderConfigName: t.Intersect([StringSchema, t.Unknown()]),
    issuerUrl: t.Intersect([StringSchema, t.Unknown()]),
    clientId: t.Intersect([StringSchema, t.Unknown()]),
    usernameClaim: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    usernamePrefix: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    groupsClaim: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    groupsPrefix: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    requiredClaims: t.Optional(t.Intersect([RequiredClaimsMapSchema, t.Unknown()])),
  },
  {
    description:
      'An object representing an OpenID Connect (OIDC) configuration. Before associating an OIDC identity provider to your cluster, review the considerations in <a href="https://docs.aws.amazon.com/eks/latest/userguide/authenticate-oidc-identity-provider.html">Authenticating users for your cluster from an OpenID Connect identity provider</a> in the <i>Amazon EKS User Guide</i>.',
  },
)

export const AssociateIdentityProviderConfigRequestSchema = t.Object(
  {
    oidc: t.Intersect([OidcIdentityProviderConfigRequestSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    clientRequestToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'AssociateIdentityProviderConfigRequest' },
)

export const ConnectorConfigRequestSchema = t.Object(
  {
    roleArn: t.Intersect([StringSchema, t.Unknown()]),
    provider: t.Intersect([ConnectorConfigProviderSchema, t.Unknown()]),
  },
  { description: 'The configuration sent to a cluster for configuration.' },
)

export const RoleArnSchema = t.String({ minLength: 1, maxLength: 255 })

export const ResolveConflictsSchema = t.UnionEnum(['OVERWRITE', 'NONE', 'PRESERVE'], {
  default: undefined,
})

export const CreateAddonRequestSchema = t.Object(
  {
    addonName: t.Intersect([StringSchema, t.Unknown()]),
    addonVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    serviceAccountRoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
    resolveConflicts: t.Optional(t.Intersect([ResolveConflictsSchema, t.Unknown()])),
    clientRequestToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    configurationValues: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'CreateAddonRequest' },
)

export const VpcConfigRequestSchema = t.Object(
  {
    subnetIds: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    securityGroupIds: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    endpointPublicAccess: t.Optional(t.Intersect([BoxedBooleanSchema, t.Unknown()])),
    endpointPrivateAccess: t.Optional(t.Intersect([BoxedBooleanSchema, t.Unknown()])),
    publicAccessCidrs: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
  },
  { description: 'An object representing the VPC configuration to use for an Amazon EKS cluster.' },
)

export const KubernetesNetworkConfigRequestSchema = t.Object(
  {
    serviceIpv4Cidr: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ipFamily: t.Optional(t.Intersect([IpFamilySchema, t.Unknown()])),
  },
  { description: 'The Kubernetes network configuration for the cluster.' },
)

export const OutpostConfigRequestSchema = t.Object(
  {
    outpostArns: t.Intersect([StringListSchema, t.Unknown()]),
    controlPlaneInstanceType: t.Intersect([StringSchema, t.Unknown()]),
    controlPlanePlacement: t.Optional(
      t.Intersect([ControlPlanePlacementRequestSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'The configuration of your local Amazon EKS cluster on an Amazon Web Services Outpost. Before creating a cluster on an Outpost, review <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-outposts-local-cluster-create.html">Creating a local cluster on an Outpost</a> in the <i>Amazon EKS User Guide</i>. This API isn\'t available for Amazon EKS clusters on the Amazon Web Services cloud.',
  },
)

export const CreateClusterRequestSchema = t.Object(
  {
    name: t.Intersect([ClusterNameSchema, t.Unknown()]),
    version: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    roleArn: t.Intersect([StringSchema, t.Unknown()]),
    resourcesVpcConfig: t.Intersect([VpcConfigRequestSchema, t.Unknown()]),
    kubernetesNetworkConfig: t.Optional(
      t.Intersect([KubernetesNetworkConfigRequestSchema, t.Unknown()]),
    ),
    logging: t.Optional(t.Intersect([LoggingSchema, t.Unknown()])),
    clientRequestToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    encryptionConfig: t.Optional(t.Intersect([EncryptionConfigListSchema, t.Unknown()])),
    outpostConfig: t.Optional(t.Intersect([OutpostConfigRequestSchema, t.Unknown()])),
  },
  { title: 'CreateClusterRequest' },
)

export const CreateFargateProfileRequestSchema = t.Object(
  {
    fargateProfileName: t.Intersect([StringSchema, t.Unknown()]),
    podExecutionRoleArn: t.Intersect([StringSchema, t.Unknown()]),
    subnets: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    selectors: t.Optional(t.Intersect([FargateProfileSelectorsSchema, t.Unknown()])),
    clientRequestToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { title: 'CreateFargateProfileRequest' },
)

export const CreateNodegroupRequestSchema = t.Object(
  {
    nodegroupName: t.Intersect([StringSchema, t.Unknown()]),
    scalingConfig: t.Optional(t.Intersect([NodegroupScalingConfigSchema, t.Unknown()])),
    diskSize: t.Optional(t.Intersect([BoxedIntegerSchema, t.Unknown()])),
    subnets: t.Intersect([StringListSchema, t.Unknown()]),
    instanceTypes: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    amiType: t.Optional(t.Intersect([AMITypesSchema, t.Unknown()])),
    remoteAccess: t.Optional(t.Intersect([RemoteAccessConfigSchema, t.Unknown()])),
    nodeRole: t.Intersect([StringSchema, t.Unknown()]),
    labels: t.Optional(t.Intersect([LabelsMapSchema, t.Unknown()])),
    taints: t.Optional(t.Intersect([TaintsListSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    clientRequestToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    launchTemplate: t.Optional(t.Intersect([LaunchTemplateSpecificationSchema, t.Unknown()])),
    updateConfig: t.Optional(t.Intersect([NodegroupUpdateConfigSchema, t.Unknown()])),
    capacityType: t.Optional(t.Intersect([CapacityTypesSchema, t.Unknown()])),
    version: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    releaseVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'CreateNodegroupRequest' },
)

export const DeleteAddonRequestSchema = t.Object({}, { title: 'DeleteAddonRequest' })

export const DeleteClusterRequestSchema = t.Object({}, { title: 'DeleteClusterRequest' })

export const DeleteFargateProfileRequestSchema = t.Object(
  {},
  { title: 'DeleteFargateProfileRequest' },
)

export const DeleteNodegroupRequestSchema = t.Object({}, { title: 'DeleteNodegroupRequest' })

export const DeregisterClusterRequestSchema = t.Object({}, { title: 'DeregisterClusterRequest' })

export const DescribeAddonConfigurationRequestSchema = t.Object(
  {},
  { title: 'DescribeAddonConfigurationRequest' },
)

export const DescribeAddonRequestSchema = t.Object({}, { title: 'DescribeAddonRequest' })

export const DescribeAddonVersionsRequestMaxResultsSchema = t.Integer({ minimum: 1, maximum: 100 })

export const DescribeAddonVersionsRequestSchema = t.Object(
  {},
  { title: 'DescribeAddonVersionsRequest' },
)

export const DescribeClusterRequestSchema = t.Object({}, { title: 'DescribeClusterRequest' })

export const DescribeFargateProfileRequestSchema = t.Object(
  {},
  { title: 'DescribeFargateProfileRequest' },
)

export const DescribeIdentityProviderConfigRequestSchema = t.Object(
  { identityProviderConfig: t.Intersect([IdentityProviderConfigSchema, t.Unknown()]) },
  { title: 'DescribeIdentityProviderConfigRequest' },
)

export const DescribeNodegroupRequestSchema = t.Object({}, { title: 'DescribeNodegroupRequest' })

export const DescribeUpdateRequestSchema = t.Object({}, { title: 'DescribeUpdateRequest' })

export const DisassociateIdentityProviderConfigRequestSchema = t.Object(
  {
    identityProviderConfig: t.Intersect([IdentityProviderConfigSchema, t.Unknown()]),
    clientRequestToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DisassociateIdentityProviderConfigRequest' },
)

export const FargateProfilesRequestMaxResultsSchema = t.Integer({ minimum: 1, maximum: 100 })

export const IncludeClustersListSchema = t.Array(StringSchema)

export const ListAddonsRequestMaxResultsSchema = t.Integer({ minimum: 1, maximum: 100 })

export const ListAddonsRequestSchema = t.Object({}, { title: 'ListAddonsRequest' })

export const ListClustersRequestMaxResultsSchema = t.Integer({ minimum: 1, maximum: 100 })

export const ListClustersRequestSchema = t.Object({}, { title: 'ListClustersRequest' })

export const ListFargateProfilesRequestSchema = t.Object(
  {},
  { title: 'ListFargateProfilesRequest' },
)

export const ListIdentityProviderConfigsRequestMaxResultsSchema = t.Integer({
  minimum: 1,
  maximum: 100,
})

export const ListIdentityProviderConfigsRequestSchema = t.Object(
  {},
  { title: 'ListIdentityProviderConfigsRequest' },
)

export const ListNodegroupsRequestMaxResultsSchema = t.Integer({ minimum: 1, maximum: 100 })

export const ListNodegroupsRequestSchema = t.Object({}, { title: 'ListNodegroupsRequest' })

export const ListTagsForResourceRequestSchema = t.Object(
  {},
  { title: 'ListTagsForResourceRequest' },
)

export const ListUpdatesRequestMaxResultsSchema = t.Integer({ minimum: 1, maximum: 100 })

export const ListUpdatesRequestSchema = t.Object({}, { title: 'ListUpdatesRequest' })

export const RegisterClusterRequestSchema = t.Object(
  {
    name: t.Intersect([ClusterNameSchema, t.Unknown()]),
    connectorConfig: t.Intersect([ConnectorConfigRequestSchema, t.Unknown()]),
    clientRequestToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { title: 'RegisterClusterRequest' },
)

export const TagKeyListSchema = t.Array(TagKeySchema, { minItems: 1, maxItems: 50 })

export const TagResourceRequestSchema = t.Object(
  { tags: t.Intersect([TagMapSchema, t.Unknown()]) },
  { title: 'TagResourceRequest' },
)

export const UntagResourceRequestSchema = t.Object({}, { title: 'UntagResourceRequest' })

export const UpdateAddonRequestSchema = t.Object(
  {
    addonVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    serviceAccountRoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
    resolveConflicts: t.Optional(t.Intersect([ResolveConflictsSchema, t.Unknown()])),
    clientRequestToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    configurationValues: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'UpdateAddonRequest' },
)

export const UpdateClusterConfigRequestSchema = t.Object(
  {
    resourcesVpcConfig: t.Optional(VpcConfigRequestSchema),
    logging: t.Optional(t.Intersect([LoggingSchema, t.Unknown()])),
    clientRequestToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'UpdateClusterConfigRequest' },
)

export const UpdateClusterVersionRequestSchema = t.Object(
  {
    version: t.Intersect([StringSchema, t.Unknown()]),
    clientRequestToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'UpdateClusterVersionRequest' },
)

export const UpdateLabelsPayloadSchema = t.Object(
  {
    addOrUpdateLabels: t.Optional(t.Intersect([LabelsMapSchema, t.Unknown()])),
    removeLabels: t.Optional(t.Intersect([LabelsKeyListSchema, t.Unknown()])),
  },
  { description: 'An object representing a Kubernetes label change for a managed node group.' },
)

export const UpdateTaintsPayloadSchema = t.Object(
  {
    addOrUpdateTaints: t.Optional(t.Intersect([TaintsListSchema, t.Unknown()])),
    removeTaints: t.Optional(t.Intersect([TaintsListSchema, t.Unknown()])),
  },
  {
    description:
      'An object representing the details of an update to a taints payload. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/node-taints-managed-node-groups.html">Node taints on managed node groups</a>.',
  },
)

export const UpdateNodegroupConfigRequestSchema = t.Object(
  {
    labels: t.Optional(t.Intersect([UpdateLabelsPayloadSchema, t.Unknown()])),
    taints: t.Optional(t.Intersect([UpdateTaintsPayloadSchema, t.Unknown()])),
    scalingConfig: t.Optional(t.Intersect([NodegroupScalingConfigSchema, t.Unknown()])),
    updateConfig: t.Optional(t.Intersect([NodegroupUpdateConfigSchema, t.Unknown()])),
    clientRequestToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'UpdateNodegroupConfigRequest' },
)

export const UpdateNodegroupVersionRequestSchema = t.Object(
  {
    version: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    releaseVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    launchTemplate: t.Optional(t.Intersect([LaunchTemplateSpecificationSchema, t.Unknown()])),
    force: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    clientRequestToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'UpdateNodegroupVersionRequest' },
)

export const LabelKeySchema = t.String({ minLength: 1, maxLength: 63 })

export const RequiredClaimsKeySchema = t.String({ minLength: 1, maxLength: 63 })
