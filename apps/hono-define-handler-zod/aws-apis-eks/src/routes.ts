import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const StringSchema = z.string()

export type String = z.infer<typeof StringSchema>

export const UpdateStatusSchema = z.enum(['InProgress', 'Failed', 'Cancelled', 'Successful'])

export type UpdateStatus = z.infer<typeof UpdateStatusSchema>

export const UpdateTypeSchema = z.enum([
  'VersionUpdate',
  'EndpointAccessUpdate',
  'LoggingUpdate',
  'ConfigUpdate',
  'AssociateIdentityProviderConfig',
  'DisassociateIdentityProviderConfig',
  'AssociateEncryptionConfig',
  'AddonUpdate',
])

export type UpdateType = z.infer<typeof UpdateTypeSchema>

export const UpdateParamTypeSchema = z.enum([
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
])

export type UpdateParamType = z.infer<typeof UpdateParamTypeSchema>

export const UpdateParamSchema = z
  .object({
    type: z
      .intersection(
        UpdateParamTypeSchema,
        z.any().meta({ description: 'The keys associated with an update request.' }),
      )
      .exactOptional(),
    value: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The value of the keys submitted as part of an update request.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object representing the details of an update request.' })

export type UpdateParam = z.infer<typeof UpdateParamSchema>

export const UpdateParamsSchema = z.array(UpdateParamSchema)

export type UpdateParams = z.infer<typeof UpdateParamsSchema>

export const TimestampSchema = z.iso.datetime({ offset: true })

export type Timestamp = z.infer<typeof TimestampSchema>

export const ErrorCodeSchema = z.enum([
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
])

export type ErrorCode = z.infer<typeof ErrorCodeSchema>

export const StringListSchema = z.array(StringSchema)

export type StringList = z.infer<typeof StringListSchema>

export const ErrorDetailSchema = z
  .object({
    errorCode: z
      .intersection(
        ErrorCodeSchema,
        z
          .any()
          .meta({
            description:
              "<p>A brief description of the error. </p> <ul> <li> <p> <b>SubnetNotFound</b>: We couldn't find one of the subnets associated with the cluster.</p> </li> <li> <p> <b>SecurityGroupNotFound</b>: We couldn't find one of the security groups associated with the cluster.</p> </li> <li> <p> <b>EniLimitReached</b>: You have reached the elastic network interface limit for your account.</p> </li> <li> <p> <b>IpNotAvailable</b>: A subnet associated with the cluster doesn't have any free IP addresses.</p> </li> <li> <p> <b>AccessDenied</b>: You don't have permissions to perform the specified operation.</p> </li> <li> <p> <b>OperationNotPermitted</b>: The service role associated with the cluster doesn't have the required access permissions for Amazon EKS.</p> </li> <li> <p> <b>VpcIdNotFound</b>: We couldn't find the VPC associated with the cluster.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    errorMessage: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'A more complete description of the error.' }),
      )
      .exactOptional(),
    resourceIds: z
      .intersection(
        StringListSchema,
        z
          .any()
          .meta({
            description:
              'An optional field that contains the resource IDs associated with the error.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object representing an error when an asynchronous operation fails.' })

export type ErrorDetail = z.infer<typeof ErrorDetailSchema>

export const ErrorDetailsSchema = z.array(ErrorDetailSchema)

export type ErrorDetails = z.infer<typeof ErrorDetailsSchema>

export const UpdateSchema = z
  .object({
    id: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'A UUID that is used to track the update.' }),
      )
      .exactOptional(),
    status: z
      .intersection(
        UpdateStatusSchema,
        z.any().meta({ description: 'The current status of the update.' }),
      )
      .exactOptional(),
    type: z
      .intersection(UpdateTypeSchema, z.any().meta({ description: 'The type of the update.' }))
      .exactOptional(),
    params: z
      .intersection(
        UpdateParamsSchema,
        z
          .any()
          .meta({
            description: 'A key-value map that contains the parameters associated with the update.',
          }),
      )
      .exactOptional(),
    createdAt: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: 'The Unix epoch timestamp in seconds for when the update was created.',
          }),
      )
      .exactOptional(),
    errors: z
      .intersection(
        ErrorDetailsSchema,
        z.any().meta({ description: 'Any errors associated with a <code>Failed</code> update.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object representing an asynchronous update.' })

export type Update = z.infer<typeof UpdateSchema>

export const AssociateEncryptionConfigResponseSchema = z.object({
  update: UpdateSchema.exactOptional(),
})

export type AssociateEncryptionConfigResponse = z.infer<
  typeof AssociateEncryptionConfigResponseSchema
>

export const ProviderSchema = z
  .object({
    keyArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Amazon Resource Name (ARN) or alias of the KMS key. The KMS key must be symmetric, created in the same region as the cluster, and if the KMS key was created in a different account, the user must have access to the KMS key. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/key-policy-modifying-external-accounts.html">Allowing Users in Other Accounts to Use a KMS key</a> in the <i>Key Management Service Developer Guide</i>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Identifies the Key Management Service (KMS) key used to encrypt the secrets.',
  })

export type Provider = z.infer<typeof ProviderSchema>

export const EncryptionConfigSchema = z
  .object({
    resources: z
      .intersection(
        StringListSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the resources to be encrypted. The only supported value is "secrets".',
          }),
      )
      .exactOptional(),
    provider: z
      .intersection(
        ProviderSchema,
        z
          .any()
          .meta({
            description:
              'Key Management Service (KMS) key. Either the ARN or the alias can be used.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The encryption configuration for the cluster.' })

export type EncryptionConfig = z.infer<typeof EncryptionConfigSchema>

export const InvalidParameterExceptionSchema = z.any()

export type InvalidParameterException = z.infer<typeof InvalidParameterExceptionSchema>

export const ClientExceptionSchema = z.any()

export type ClientException = z.infer<typeof ClientExceptionSchema>

export const ServerExceptionSchema = z.any()

export type ServerException = z.infer<typeof ServerExceptionSchema>

export const ResourceInUseExceptionSchema = z.any()

export type ResourceInUseException = z.infer<typeof ResourceInUseExceptionSchema>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const InvalidRequestExceptionSchema = z.any()

export type InvalidRequestException = z.infer<typeof InvalidRequestExceptionSchema>

export const TagValueSchema = z.string().max(256)

export type TagValue = z.infer<typeof TagValueSchema>

export const TagMapSchema = z.record(z.string(), TagValueSchema)

export type TagMap = z.infer<typeof TagMapSchema>

export const AssociateIdentityProviderConfigResponseSchema = z.object({
  update: UpdateSchema.exactOptional(),
  tags: z
    .intersection(TagMapSchema, z.any().meta({ description: 'The tags for the resource.' }))
    .exactOptional(),
})

export type AssociateIdentityProviderConfigResponse = z.infer<
  typeof AssociateIdentityProviderConfigResponseSchema
>

export const RequiredClaimsValueSchema = z.string().min(1).max(253)

export type RequiredClaimsValue = z.infer<typeof RequiredClaimsValueSchema>

export const RequiredClaimsMapSchema = z.record(z.string(), RequiredClaimsValueSchema)

export type RequiredClaimsMap = z.infer<typeof RequiredClaimsMapSchema>

export const ClusterNameSchema = z
  .string()
  .regex(/^[0-9A-Za-z][A-Za-z0-9\-_]*/)
  .min(1)
  .max(100)

export type ClusterName = z.infer<typeof ClusterNameSchema>

export const AddonStatusSchema = z.enum([
  'CREATING',
  'ACTIVE',
  'CREATE_FAILED',
  'UPDATING',
  'DELETING',
  'DELETE_FAILED',
  'DEGRADED',
  'UPDATE_FAILED',
])

export type AddonStatus = z.infer<typeof AddonStatusSchema>

export const AddonIssueCodeSchema = z.enum([
  'AccessDenied',
  'InternalFailure',
  'ClusterUnreachable',
  'InsufficientNumberOfReplicas',
  'ConfigurationConflict',
  'AdmissionRequestDenied',
  'UnsupportedAddonModification',
  'K8sResourceNotFound',
])

export type AddonIssueCode = z.infer<typeof AddonIssueCodeSchema>

export const AddonIssueSchema = z
  .object({
    code: z
      .intersection(
        AddonIssueCodeSchema,
        z.any().meta({ description: 'A code that describes the type of issue.' }),
      )
      .exactOptional(),
    message: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'A message that provides details about the issue and what might cause it.',
          }),
      )
      .exactOptional(),
    resourceIds: z
      .intersection(
        StringListSchema,
        z.any().meta({ description: 'The resource IDs of the issue.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An issue related to an add-on.' })

export type AddonIssue = z.infer<typeof AddonIssueSchema>

export const AddonIssueListSchema = z.array(AddonIssueSchema)

export type AddonIssueList = z.infer<typeof AddonIssueListSchema>

export const AddonHealthSchema = z
  .object({
    issues: z
      .intersection(
        AddonIssueListSchema,
        z.any().meta({ description: 'An object representing the health issues for an add-on.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The health of the add-on.' })

export type AddonHealth = z.infer<typeof AddonHealthSchema>

export const MarketplaceInformationSchema = z
  .object({
    productId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The product ID from the Amazon Web Services Marketplace.' }),
      )
      .exactOptional(),
    productUrl: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The product URL from the Amazon Web Services Marketplace.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Information about an Amazon EKS add-on from the Amazon Web Services Marketplace.',
  })

export type MarketplaceInformation = z.infer<typeof MarketplaceInformationSchema>

export const AddonSchema = z
  .object({
    addonName: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the add-on.' }))
      .exactOptional(),
    clusterName: z
      .intersection(ClusterNameSchema, z.any().meta({ description: 'The name of the cluster.' }))
      .exactOptional(),
    status: z
      .intersection(AddonStatusSchema, z.any().meta({ description: 'The status of the add-on.' }))
      .exactOptional(),
    addonVersion: z
      .intersection(StringSchema, z.any().meta({ description: 'The version of the add-on.' }))
      .exactOptional(),
    health: z
      .intersection(
        AddonHealthSchema,
        z.any().meta({ description: 'An object that represents the health of the add-on.' }),
      )
      .exactOptional(),
    addonArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the add-on.' }),
      )
      .exactOptional(),
    createdAt: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date and time that the add-on was created.' }),
      )
      .exactOptional(),
    modifiedAt: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date and time that the add-on was last modified.' }),
      )
      .exactOptional(),
    serviceAccountRoleArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The Amazon Resource Name (ARN) of the IAM role that's bound to the Kubernetes service account that the add-on uses.",
          }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagMapSchema,
        z
          .any()
          .meta({
            description:
              'The metadata that you apply to the add-on to assist with categorization and organization. Each tag consists of a key and an optional value. You define both. Add-on tags do not propagate to any other resources associated with the cluster. ',
          }),
      )
      .exactOptional(),
    publisher: z
      .intersection(StringSchema, z.any().meta({ description: 'The publisher of the add-on.' }))
      .exactOptional(),
    owner: z
      .intersection(StringSchema, z.any().meta({ description: 'The owner of the add-on.' }))
      .exactOptional(),
    marketplaceInformation: z
      .intersection(
        MarketplaceInformationSchema,
        z
          .any()
          .meta({
            description:
              'Information about an Amazon EKS add-on from the Amazon Web Services Marketplace.',
          }),
      )
      .exactOptional(),
    configurationValues: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The configuration values that you provided.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An Amazon EKS add-on. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-add-ons.html">Amazon EKS add-ons</a> in the <i>Amazon EKS User Guide</i>.',
  })

export type Addon = z.infer<typeof AddonSchema>

export const CreateAddonResponseSchema = z.object({ addon: AddonSchema.exactOptional() })

export type CreateAddonResponse = z.infer<typeof CreateAddonResponseSchema>

export const BooleanSchema = z.boolean()

export type Boolean = z.infer<typeof BooleanSchema>

export const VpcConfigResponseSchema = z
  .object({
    subnetIds: z
      .intersection(
        StringListSchema,
        z.any().meta({ description: 'The subnets associated with your cluster.' }),
      )
      .exactOptional(),
    securityGroupIds: z
      .intersection(
        StringListSchema,
        z
          .any()
          .meta({
            description:
              'The security groups associated with the cross-account elastic network interfaces that are used to allow communication between your nodes and the Kubernetes control plane.',
          }),
      )
      .exactOptional(),
    clusterSecurityGroupId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The cluster security group that was created by Amazon EKS for the cluster. Managed node groups use this security group for control-plane-to-data-plane communication.',
          }),
      )
      .exactOptional(),
    vpcId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The VPC associated with your cluster.' }),
      )
      .exactOptional(),
    endpointPublicAccess: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              "This parameter indicates whether the Amazon EKS public API server endpoint is enabled. If the Amazon EKS public API server endpoint is disabled, your cluster's Kubernetes API server can only receive requests that originate from within the cluster VPC.",
          }),
      )
      .exactOptional(),
    endpointPrivateAccess: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'This parameter indicates whether the Amazon EKS private API server endpoint is enabled. If the Amazon EKS private API server endpoint is enabled, Kubernetes API requests that originate from within your cluster\'s VPC use the private VPC endpoint instead of traversing the internet. If this value is disabled and you have nodes or Fargate pods in the cluster, then ensure that <code>publicAccessCidrs</code> includes the necessary CIDR blocks for communication with the nodes or Fargate pods. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/cluster-endpoint.html">Amazon EKS cluster endpoint access control</a> in the <i> <i>Amazon EKS User Guide</i> </i>.',
          }),
      )
      .exactOptional(),
    publicAccessCidrs: z
      .intersection(
        StringListSchema,
        z
          .any()
          .meta({
            description:
              'The CIDR blocks that are allowed access to your cluster\'s public Kubernetes API server endpoint. Communication to the endpoint from addresses outside of the listed CIDR blocks is denied. The default value is <code>0.0.0.0/0</code>. If you\'ve disabled private endpoint access and you have nodes or Fargate pods in the cluster, then ensure that the necessary CIDR blocks are listed. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/cluster-endpoint.html">Amazon EKS cluster endpoint access control</a> in the <i> <i>Amazon EKS User Guide</i> </i>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object representing an Amazon EKS cluster VPC configuration response.' })

export type VpcConfigResponse = z.infer<typeof VpcConfigResponseSchema>

export const IpFamilySchema = z.enum(['ipv4', 'ipv6'])

export type IpFamily = z.infer<typeof IpFamilySchema>

export const KubernetesNetworkConfigResponseSchema = z
  .object({
    serviceIpv4Cidr: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The CIDR block that Kubernetes pod and service IP addresses are assigned from. Kubernetes assigns addresses from an IPv4 CIDR block assigned to a subnet that the node is in. If you didn't specify a CIDR block when you created the cluster, then Kubernetes assigns addresses from either the <code>10.100.0.0/16</code> or <code>172.20.0.0/16</code> CIDR blocks. If this was specified, then it was specified when the cluster was created and it can't be changed.",
          }),
      )
      .exactOptional(),
    serviceIpv6Cidr: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The CIDR block that Kubernetes pod and service IP addresses are assigned from if you created a 1.21 or later cluster with version 1.10.1 or later of the Amazon VPC CNI add-on and specified <code>ipv6</code> for <b>ipFamily</b> when you created the cluster. Kubernetes assigns service addresses from the unique local address range (<code>fc00::/7</code>) because you can't specify a custom IPv6 CIDR block when you create the cluster.",
          }),
      )
      .exactOptional(),
    ipFamily: z
      .intersection(
        IpFamilySchema,
        z
          .any()
          .meta({
            description:
              'The IP family used to assign Kubernetes pod and service IP addresses. The IP family is always <code>ipv4</code>, unless you have a <code>1.21</code> or later cluster running version 1.10.1 or later of the Amazon VPC CNI add-on and specified <code>ipv6</code> when you created the cluster. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The Kubernetes network configuration for the cluster. The response contains a value for <b>serviceIpv6Cidr</b> or <b>serviceIpv4Cidr</b>, but not both. ',
  })

export type KubernetesNetworkConfigResponse = z.infer<typeof KubernetesNetworkConfigResponseSchema>

export const LogTypeSchema = z.enum([
  'api',
  'audit',
  'authenticator',
  'controllerManager',
  'scheduler',
])

export type LogType = z.infer<typeof LogTypeSchema>

export const LogTypesSchema = z.array(LogTypeSchema)

export type LogTypes = z.infer<typeof LogTypesSchema>

export const BoxedBooleanSchema = z.boolean()

export type BoxedBoolean = z.infer<typeof BoxedBooleanSchema>

export const LogSetupSchema = z
  .object({
    types: z
      .intersection(
        LogTypesSchema,
        z.any().meta({ description: 'The available cluster control plane log types.' }),
      )
      .exactOptional(),
    enabled: z
      .intersection(
        BoxedBooleanSchema,
        z
          .any()
          .meta({
            description:
              "If a log type is enabled, that log type exports its control plane logs to CloudWatch Logs. If a log type isn't enabled, that log type doesn't export its control plane logs. Each individual log type can be enabled or disabled independently.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object representing the enabled or disabled Kubernetes control plane logs for your cluster.',
  })

export type LogSetup = z.infer<typeof LogSetupSchema>

export const LogSetupsSchema = z.array(LogSetupSchema)

export type LogSetups = z.infer<typeof LogSetupsSchema>

export const LoggingSchema = z
  .object({
    clusterLogging: z
      .intersection(
        LogSetupsSchema,
        z
          .any()
          .meta({
            description: 'The cluster control plane logging configuration for your cluster.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'An object representing the logging configuration for resources in your cluster.',
  })

export type Logging = z.infer<typeof LoggingSchema>

export const OIDCSchema = z
  .object({
    issuer: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The issuer URL for the OIDC identity provider.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object representing the <a href="https://openid.net/connect/">OpenID Connect</a> (OIDC) identity provider information for the cluster.',
  })

export type OIDC = z.infer<typeof OIDCSchema>

export const IdentitySchema = z
  .object({
    oidc: z
      .intersection(
        OIDCSchema,
        z
          .any()
          .meta({
            description:
              'An object representing the <a href="https://openid.net/connect/">OpenID Connect</a> identity provider information.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object representing an identity provider.' })

export type Identity = z.infer<typeof IdentitySchema>

export const ClusterStatusSchema = z.enum([
  'CREATING',
  'ACTIVE',
  'DELETING',
  'FAILED',
  'UPDATING',
  'PENDING',
])

export type ClusterStatus = z.infer<typeof ClusterStatusSchema>

export const CertificateSchema = z
  .object({
    data: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Base64-encoded certificate data required to communicate with your cluster. Add this to the <code>certificate-authority-data</code> section of the <code>kubeconfig</code> file for your cluster.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object representing the <code>certificate-authority-data</code> for your cluster.',
  })

export type Certificate = z.infer<typeof CertificateSchema>

export const EncryptionConfigListSchema = z.array(EncryptionConfigSchema).max(1)

export type EncryptionConfigList = z.infer<typeof EncryptionConfigListSchema>

export const ConnectorConfigResponseSchema = z
  .object({
    activationId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'A unique ID associated with the cluster for registration purposes.',
          }),
      )
      .exactOptional(),
    activationCode: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'A unique code associated with the cluster for registration purposes.',
          }),
      )
      .exactOptional(),
    activationExpiry: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              "The expiration time of the connected cluster. The cluster's YAML file must be applied through the native provider.",
          }),
      )
      .exactOptional(),
    provider: z
      .intersection(
        StringSchema,
        z.any().meta({ description: "The cluster's cloud service provider." }),
      )
      .exactOptional(),
    roleArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the role to communicate with services from the connected Kubernetes cluster.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The full description of your connected cluster.' })

export type ConnectorConfigResponse = z.infer<typeof ConnectorConfigResponseSchema>

export const ClusterIssueCodeSchema = z.enum([
  'AccessDenied',
  'ClusterUnreachable',
  'ConfigurationConflict',
  'InternalFailure',
  'ResourceLimitExceeded',
  'ResourceNotFound',
])

export type ClusterIssueCode = z.infer<typeof ClusterIssueCodeSchema>

export const ClusterIssueSchema = z
  .object({
    code: z
      .intersection(
        ClusterIssueCodeSchema,
        z.any().meta({ description: 'The error code of the issue.' }),
      )
      .exactOptional(),
    message: z
      .intersection(StringSchema, z.any().meta({ description: 'A description of the issue.' }))
      .exactOptional(),
    resourceIds: z
      .intersection(
        StringListSchema,
        z.any().meta({ description: 'The resource IDs that the issue relates to.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "An issue with your local Amazon EKS cluster on an Amazon Web Services Outpost. You can't use this API with an Amazon EKS cluster on the Amazon Web Services cloud.",
  })

export type ClusterIssue = z.infer<typeof ClusterIssueSchema>

export const ClusterIssueListSchema = z.array(ClusterIssueSchema)

export type ClusterIssueList = z.infer<typeof ClusterIssueListSchema>

export const ClusterHealthSchema = z
  .object({
    issues: z
      .intersection(
        ClusterIssueListSchema,
        z
          .any()
          .meta({
            description:
              'An object representing the health issues of your local Amazon EKS cluster on an Amazon Web Services Outpost.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "An object representing the health of your local Amazon EKS cluster on an Amazon Web Services Outpost. You can't use this API with an Amazon EKS cluster on the Amazon Web Services cloud. ",
  })

export type ClusterHealth = z.infer<typeof ClusterHealthSchema>

export const ControlPlanePlacementResponseSchema = z
  .object({
    groupName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the placement group for the Kubernetes control plane instances.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The placement configuration for all the control plane instances of your local Amazon EKS cluster on an Amazon Web Services Outpost. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-outposts-capacity-considerations.html">Capacity considerations</a> in the <i>Amazon EKS User Guide</i>.',
  })

export type ControlPlanePlacementResponse = z.infer<typeof ControlPlanePlacementResponseSchema>

export const OutpostConfigResponseSchema = z
  .object({
    outpostArns: z.intersection(
      StringListSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of the Outpost that you specified for use with your local Amazon EKS cluster on Outposts.',
        }),
    ),
    controlPlaneInstanceType: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon EC2 instance type used for the control plane. The instance type is the same for all control plane instances.',
        }),
    ),
    controlPlanePlacement: z
      .intersection(
        ControlPlanePlacementResponseSchema,
        z
          .any()
          .meta({
            description:
              'An object representing the placement configuration for all the control plane instances of your local Amazon EKS cluster on an Amazon Web Services Outpost. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-outposts-capacity-considerations.html">Capacity considerations</a> in the <i>Amazon EKS User Guide</i>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "An object representing the configuration of your local Amazon EKS cluster on an Amazon Web Services Outpost. This API isn't available for Amazon EKS clusters on the Amazon Web Services cloud.",
  })

export type OutpostConfigResponse = z.infer<typeof OutpostConfigResponseSchema>

export const ClusterSchema = z
  .object({
    name: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the cluster.' }))
      .exactOptional(),
    arn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the cluster.' }),
      )
      .exactOptional(),
    createdAt: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: 'The Unix epoch timestamp in seconds for when the cluster was created.',
          }),
      )
      .exactOptional(),
    version: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The Kubernetes server version for the cluster.' }),
      )
      .exactOptional(),
    endpoint: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The endpoint for your Kubernetes API server.' }),
      )
      .exactOptional(),
    roleArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the IAM role that provides permissions for the Kubernetes control plane to make calls to Amazon Web Services API operations on your behalf.',
          }),
      )
      .exactOptional(),
    resourcesVpcConfig: z
      .intersection(
        VpcConfigResponseSchema,
        z
          .any()
          .meta({
            description:
              'The VPC configuration used by the cluster control plane. Amazon EKS VPC resources have specific requirements to work properly with Kubernetes. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/network_reqs.html">Cluster VPC Considerations</a> and <a href="https://docs.aws.amazon.com/eks/latest/userguide/sec-group-reqs.html">Cluster Security Group Considerations</a> in the <i>Amazon EKS User Guide</i>.',
          }),
      )
      .exactOptional(),
    kubernetesNetworkConfig: z
      .intersection(
        KubernetesNetworkConfigResponseSchema,
        z.any().meta({ description: 'The Kubernetes network configuration for the cluster.' }),
      )
      .exactOptional(),
    logging: z
      .intersection(
        LoggingSchema,
        z.any().meta({ description: 'The logging configuration for your cluster.' }),
      )
      .exactOptional(),
    identity: z
      .intersection(
        IdentitySchema,
        z.any().meta({ description: 'The identity provider information for the cluster.' }),
      )
      .exactOptional(),
    status: z
      .intersection(
        ClusterStatusSchema,
        z.any().meta({ description: 'The current status of the cluster.' }),
      )
      .exactOptional(),
    certificateAuthority: z
      .intersection(
        CertificateSchema,
        z
          .any()
          .meta({ description: 'The <code>certificate-authority-data</code> for your cluster.' }),
      )
      .exactOptional(),
    clientRequestToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
          }),
      )
      .exactOptional(),
    platformVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The platform version of your Amazon EKS cluster. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/platform-versions.html">Platform Versions</a> in the <i> <i>Amazon EKS User Guide</i> </i>.',
          }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagMapSchema,
        z
          .any()
          .meta({
            description:
              'The metadata that you apply to the cluster to assist with categorization and organization. Each tag consists of a key and an optional value. You define both. Cluster tags do not propagate to any other resources associated with the cluster.',
          }),
      )
      .exactOptional(),
    encryptionConfig: z
      .intersection(
        EncryptionConfigListSchema,
        z.any().meta({ description: 'The encryption configuration for the cluster.' }),
      )
      .exactOptional(),
    connectorConfig: z
      .intersection(
        ConnectorConfigResponseSchema,
        z
          .any()
          .meta({
            description: 'The configuration used to connect to a cluster for registration.',
          }),
      )
      .exactOptional(),
    id: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The ID of your local Amazon EKS cluster on an Amazon Web Services Outpost. This property isn't available for an Amazon EKS cluster on the Amazon Web Services cloud.",
          }),
      )
      .exactOptional(),
    health: z
      .intersection(
        ClusterHealthSchema,
        z
          .any()
          .meta({
            description:
              "An object representing the health of your local Amazon EKS cluster on an Amazon Web Services Outpost. This object isn't available for clusters on the Amazon Web Services cloud.",
          }),
      )
      .exactOptional(),
    outpostConfig: z
      .intersection(
        OutpostConfigResponseSchema,
        z
          .any()
          .meta({
            description:
              "An object representing the configuration of your local Amazon EKS cluster on an Amazon Web Services Outpost. This object isn't available for clusters on the Amazon Web Services cloud.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object representing an Amazon EKS cluster.' })

export type Cluster = z.infer<typeof ClusterSchema>

export const CreateClusterResponseSchema = z
  .object({
    cluster: z
      .intersection(
        ClusterSchema,
        z.any().meta({ description: 'The full description of your new cluster.' }),
      )
      .exactOptional(),
  })
  .meta({ examples: [{}] })

export type CreateClusterResponse = z.infer<typeof CreateClusterResponseSchema>

export const ControlPlanePlacementRequestSchema = z
  .object({
    groupName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The name of the placement group for the Kubernetes control plane instances. This setting can't be changed after cluster creation. ",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The placement configuration for all the control plane instances of your local Amazon EKS cluster on an Amazon Web Services Outpost. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-outposts-capacity-considerations.html">Capacity considerations</a> in the <i>Amazon EKS User Guide</i> ',
  })

export type ControlPlanePlacementRequest = z.infer<typeof ControlPlanePlacementRequestSchema>

export const ResourceLimitExceededExceptionSchema = z.any()

export type ResourceLimitExceededException = z.infer<typeof ResourceLimitExceededExceptionSchema>

export const ServiceUnavailableExceptionSchema = z.any()

export type ServiceUnavailableException = z.infer<typeof ServiceUnavailableExceptionSchema>

export const UnsupportedAvailabilityZoneExceptionSchema = z.any()

export type UnsupportedAvailabilityZoneException = z.infer<
  typeof UnsupportedAvailabilityZoneExceptionSchema
>

export const FargateProfileLabelSchema = z.record(z.string(), StringSchema)

export type FargateProfileLabel = z.infer<typeof FargateProfileLabelSchema>

export const FargateProfileSelectorSchema = z
  .object({
    namespace: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The Kubernetes namespace that the selector should match.' }),
      )
      .exactOptional(),
    labels: z
      .intersection(
        FargateProfileLabelSchema,
        z
          .any()
          .meta({
            description:
              'The Kubernetes labels that the selector should match. A pod must contain all of the labels that are specified in the selector for it to be considered a match.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object representing an Fargate profile selector.' })

export type FargateProfileSelector = z.infer<typeof FargateProfileSelectorSchema>

export const FargateProfileSelectorsSchema = z.array(FargateProfileSelectorSchema)

export type FargateProfileSelectors = z.infer<typeof FargateProfileSelectorsSchema>

export const FargateProfileStatusSchema = z.enum([
  'CREATING',
  'ACTIVE',
  'DELETING',
  'CREATE_FAILED',
  'DELETE_FAILED',
])

export type FargateProfileStatus = z.infer<typeof FargateProfileStatusSchema>

export const FargateProfileSchema = z
  .object({
    fargateProfileName: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the Fargate profile.' }))
      .exactOptional(),
    fargateProfileArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The full Amazon Resource Name (ARN) of the Fargate profile.' }),
      )
      .exactOptional(),
    clusterName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The name of the Amazon EKS cluster that the Fargate profile belongs to.',
          }),
      )
      .exactOptional(),
    createdAt: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The Unix epoch timestamp in seconds for when the Fargate profile was created.',
          }),
      )
      .exactOptional(),
    podExecutionRoleArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the pod execution role to use for pods that match the selectors in the Fargate profile. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/pod-execution-role.html">Pod Execution Role</a> in the <i>Amazon EKS User Guide</i>.',
          }),
      )
      .exactOptional(),
    subnets: z
      .intersection(
        StringListSchema,
        z.any().meta({ description: 'The IDs of subnets to launch pods into.' }),
      )
      .exactOptional(),
    selectors: z
      .intersection(
        FargateProfileSelectorsSchema,
        z
          .any()
          .meta({ description: 'The selectors to match for pods to use this Fargate profile.' }),
      )
      .exactOptional(),
    status: z
      .intersection(
        FargateProfileStatusSchema,
        z.any().meta({ description: 'The current status of the Fargate profile.' }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagMapSchema,
        z
          .any()
          .meta({
            description:
              'The metadata applied to the Fargate profile to assist with categorization and organization. Each tag consists of a key and an optional value. You define both. Fargate profile tags do not propagate to any other resources associated with the Fargate profile, such as the pods that are scheduled with it.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object representing an Fargate profile.' })

export type FargateProfile = z.infer<typeof FargateProfileSchema>

export const CreateFargateProfileResponseSchema = z.object({
  fargateProfile: z
    .intersection(
      FargateProfileSchema,
      z.any().meta({ description: 'The full description of your new Fargate profile.' }),
    )
    .exactOptional(),
})

export type CreateFargateProfileResponse = z.infer<typeof CreateFargateProfileResponseSchema>

export const NodegroupStatusSchema = z.enum([
  'CREATING',
  'ACTIVE',
  'UPDATING',
  'DELETING',
  'CREATE_FAILED',
  'DELETE_FAILED',
  'DEGRADED',
])

export type NodegroupStatus = z.infer<typeof NodegroupStatusSchema>

export const CapacityTypesSchema = z.enum(['ON_DEMAND', 'SPOT'])

export type CapacityTypes = z.infer<typeof CapacityTypesSchema>

export const ZeroCapacitySchema = z.int().min(0)

export type ZeroCapacity = z.infer<typeof ZeroCapacitySchema>

export const CapacitySchema = z.int().min(1)

export type Capacity = z.infer<typeof CapacitySchema>

export const NodegroupScalingConfigSchema = z
  .object({
    minSize: z
      .intersection(
        ZeroCapacitySchema,
        z
          .any()
          .meta({
            description: 'The minimum number of nodes that the managed node group can scale in to.',
          }),
      )
      .exactOptional(),
    maxSize: z
      .intersection(
        CapacitySchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of nodes that the managed node group can scale out to. For information about the maximum number that you can specify, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/service-quotas.html">Amazon EKS service quotas</a> in the <i>Amazon EKS User Guide</i>.',
          }),
      )
      .exactOptional(),
    desiredSize: z
      .intersection(
        ZeroCapacitySchema,
        z
          .any()
          .meta({
            description:
              "<p>The current number of nodes that the managed node group should maintain.</p> <important> <p>If you use Cluster Autoscaler, you shouldn't change the desiredSize value directly, as this can cause the Cluster Autoscaler to suddenly scale up or scale down.</p> </important> <p>Whenever this parameter changes, the number of worker nodes in the node group is updated to the specified size. If this parameter is given a value that is smaller than the current number of running worker nodes, the necessary number of worker nodes are terminated to match the given value. When using CloudFormation, no action occurs if you remove this parameter from your CFN template.</p> <p>This parameter can be different from minSize in some cases, such as when starting with extra hosts for testing. This parameter can also be different when you want to start with an estimated number of needed hosts, but let Cluster Autoscaler reduce the number if there are too many. When Cluster Autoscaler is used, the desiredSize parameter is altered by Cluster Autoscaler (but can be out-of-date for short periods of time). Cluster Autoscaler doesn't scale a managed node group lower than minSize or higher than maxSize.</p>",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object representing the scaling configuration details for the Auto Scaling group that is associated with your node group. When creating a node group, you must specify all or none of the properties. When updating a node group, you can specify any or none of the properties.',
  })

export type NodegroupScalingConfig = z.infer<typeof NodegroupScalingConfigSchema>

export const RemoteAccessConfigSchema = z
  .object({
    ec2SshKey: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon EC2 SSH key name that provides access for SSH communication with the nodes in the managed node group. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-key-pairs.html">Amazon EC2 key pairs and Linux instances</a> in the <i>Amazon Elastic Compute Cloud User Guide for Linux Instances</i>. For Windows, an Amazon EC2 SSH key is used to obtain the RDP password. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/ec2-key-pairs.html">Amazon EC2 key pairs and Windows instances</a> in the <i>Amazon Elastic Compute Cloud User Guide for Windows Instances</i>.',
          }),
      )
      .exactOptional(),
    sourceSecurityGroups: z
      .intersection(
        StringListSchema,
        z
          .any()
          .meta({
            description:
              'The security group IDs that are allowed SSH access (port 22) to the nodes. For Windows, the port is 3389. If you specify an Amazon EC2 SSH key but don\'t specify a source security group when you create a managed node group, then the port on the nodes is opened to the internet (<code>0.0.0.0/0</code>). For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/VPC_SecurityGroups.html">Security Groups for Your VPC</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object representing the remote access configuration for the managed node group.',
  })

export type RemoteAccessConfig = z.infer<typeof RemoteAccessConfigSchema>

export const AMITypesSchema = z.enum([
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
])

export type AMITypes = z.infer<typeof AMITypesSchema>

export const LabelValueSchema = z.string().min(1).max(63)

export type LabelValue = z.infer<typeof LabelValueSchema>

export const LabelsMapSchema = z.record(z.string(), LabelValueSchema)

export type LabelsMap = z.infer<typeof LabelsMapSchema>

export const TaintKeySchema = z.string().min(1).max(63)

export type TaintKey = z.infer<typeof TaintKeySchema>

export const TaintValueSchema = z.string().min(0).max(63)

export type TaintValue = z.infer<typeof TaintValueSchema>

export const TaintEffectSchema = z.enum(['NO_SCHEDULE', 'NO_EXECUTE', 'PREFER_NO_SCHEDULE'])

export type TaintEffect = z.infer<typeof TaintEffectSchema>

export const TaintSchema = z
  .object({
    key: z
      .intersection(TaintKeySchema, z.any().meta({ description: 'The key of the taint.' }))
      .exactOptional(),
    value: z
      .intersection(TaintValueSchema, z.any().meta({ description: 'The value of the taint.' }))
      .exactOptional(),
    effect: z
      .intersection(TaintEffectSchema, z.any().meta({ description: 'The effect of the taint.' }))
      .exactOptional(),
  })
  .meta({
    description:
      'A property that allows a node to repel a set of pods. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/node-taints-managed-node-groups.html">Node taints on managed node groups</a>.',
  })

export type Taint = z.infer<typeof TaintSchema>

export const TaintsListSchema = z.array(TaintSchema)

export type TaintsList = z.infer<typeof TaintsListSchema>

export const AutoScalingGroupSchema = z
  .object({
    name: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the Auto Scaling group associated with an Amazon EKS managed node group.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'An Auto Scaling group that is associated with an Amazon EKS managed node group.',
  })

export type AutoScalingGroup = z.infer<typeof AutoScalingGroupSchema>

export const AutoScalingGroupListSchema = z.array(AutoScalingGroupSchema)

export type AutoScalingGroupList = z.infer<typeof AutoScalingGroupListSchema>

export const NodegroupResourcesSchema = z
  .object({
    autoScalingGroups: z
      .intersection(
        AutoScalingGroupListSchema,
        z.any().meta({ description: 'The Auto Scaling groups associated with the node group.' }),
      )
      .exactOptional(),
    remoteAccessSecurityGroup: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The remote access security group associated with the node group. This security group controls SSH access to the nodes.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object representing the resources associated with the node group, such as Auto Scaling groups and security groups for remote access.',
  })

export type NodegroupResources = z.infer<typeof NodegroupResourcesSchema>

export const BoxedIntegerSchema = z.int()

export type BoxedInteger = z.infer<typeof BoxedIntegerSchema>

export const NodegroupIssueCodeSchema = z.enum([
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
])

export type NodegroupIssueCode = z.infer<typeof NodegroupIssueCodeSchema>

export const IssueSchema = z
  .object({
    code: z
      .intersection(
        NodegroupIssueCodeSchema,
        z
          .any()
          .meta({
            description:
              "<p>A brief description of the error.</p> <ul> <li> <p> <b>AccessDenied</b>: Amazon EKS or one or more of your managed nodes is failing to authenticate or authorize with your Kubernetes cluster API server.</p> </li> <li> <p> <b>AsgInstanceLaunchFailures</b>: Your Auto Scaling group is experiencing failures while attempting to launch instances.</p> </li> <li> <p> <b>AutoScalingGroupNotFound</b>: We couldn't find the Auto Scaling group associated with the managed node group. You may be able to recreate an Auto Scaling group with the same settings to recover.</p> </li> <li> <p> <b>ClusterUnreachable</b>: Amazon EKS or one or more of your managed nodes is unable to to communicate with your Kubernetes cluster API server. This can happen if there are network disruptions or if API servers are timing out processing requests. </p> </li> <li> <p> <b>Ec2LaunchTemplateNotFound</b>: We couldn't find the Amazon EC2 launch template for your managed node group. You may be able to recreate a launch template with the same settings to recover.</p> </li> <li> <p> <b>Ec2LaunchTemplateVersionMismatch</b>: The Amazon EC2 launch template version for your managed node group does not match the version that Amazon EKS created. You may be able to revert to the version that Amazon EKS created to recover.</p> </li> <li> <p> <b>Ec2SecurityGroupDeletionFailure</b>: We could not delete the remote access security group for your managed node group. Remove any dependencies from the security group.</p> </li> <li> <p> <b>Ec2SecurityGroupNotFound</b>: We couldn't find the cluster security group for the cluster. You must recreate your cluster.</p> </li> <li> <p> <b>Ec2SubnetInvalidConfiguration</b>: One or more Amazon EC2 subnets specified for a node group do not automatically assign public IP addresses to instances launched into it. If you want your instances to be assigned a public IP address, then you need to enable the <code>auto-assign public IP address</code> setting for the subnet. See <a href=\"https://docs.aws.amazon.com/vpc/latest/userguide/vpc-ip-addressing.html#subnet-public-ip\">Modifying the public IPv4 addressing attribute for your subnet</a> in the <i>Amazon VPC User Guide</i>.</p> </li> <li> <p> <b>IamInstanceProfileNotFound</b>: We couldn't find the IAM instance profile for your managed node group. You may be able to recreate an instance profile with the same settings to recover.</p> </li> <li> <p> <b>IamNodeRoleNotFound</b>: We couldn't find the IAM role for your managed node group. You may be able to recreate an IAM role with the same settings to recover.</p> </li> <li> <p> <b>InstanceLimitExceeded</b>: Your Amazon Web Services account is unable to launch any more instances of the specified instance type. You may be able to request an Amazon EC2 instance limit increase to recover.</p> </li> <li> <p> <b>InsufficientFreeAddresses</b>: One or more of the subnets associated with your managed node group does not have enough available IP addresses for new nodes.</p> </li> <li> <p> <b>InternalFailure</b>: These errors are usually caused by an Amazon EKS server-side issue.</p> </li> <li> <p> <b>NodeCreationFailure</b>: Your launched instances are unable to register with your Amazon EKS cluster. Common causes of this failure are insufficient <a href=\"https://docs.aws.amazon.com/eks/latest/userguide/create-node-role.html\">node IAM role</a> permissions or lack of outbound internet access for the nodes. </p> </li> </ul>",
          }),
      )
      .exactOptional(),
    message: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The error message associated with the issue.' }),
      )
      .exactOptional(),
    resourceIds: z
      .intersection(
        StringListSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Web Services resources that are afflicted by this issue.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object representing an issue with an Amazon EKS resource.' })

export type Issue = z.infer<typeof IssueSchema>

export const IssueListSchema = z.array(IssueSchema)

export type IssueList = z.infer<typeof IssueListSchema>

export const NodegroupHealthSchema = z
  .object({
    issues: z
      .intersection(
        IssueListSchema,
        z.any().meta({ description: 'Any issues that are associated with the node group. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object representing the health status of the node group.' })

export type NodegroupHealth = z.infer<typeof NodegroupHealthSchema>

export const NonZeroIntegerSchema = z.int().min(1)

export type NonZeroInteger = z.infer<typeof NonZeroIntegerSchema>

export const PercentCapacitySchema = z.int().min(1).max(100)

export type PercentCapacity = z.infer<typeof PercentCapacitySchema>

export const NodegroupUpdateConfigSchema = z
  .object({
    maxUnavailable: z
      .intersection(
        NonZeroIntegerSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of nodes unavailable at once during a version update. Nodes will be updated in parallel. This value or <code>maxUnavailablePercentage</code> is required to have a value.The maximum number is 100.',
          }),
      )
      .exactOptional(),
    maxUnavailablePercentage: z
      .intersection(
        PercentCapacitySchema,
        z
          .any()
          .meta({
            description:
              'The maximum percentage of nodes unavailable during a version update. This percentage of nodes will be updated in parallel, up to 100 nodes at once. This value or <code>maxUnavailable</code> is required to have a value.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The node group update configuration.' })

export type NodegroupUpdateConfig = z.infer<typeof NodegroupUpdateConfigSchema>

export const LaunchTemplateSpecificationSchema = z
  .object({
    name: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of the launch template.</p> <p>You must specify either the launch template name or the launch template ID in the request, but not both.</p>',
          }),
      )
      .exactOptional(),
    version: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The version number of the launch template to use. If no version is specified, then the template's default version is used.",
          }),
      )
      .exactOptional(),
    id: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The ID of the launch template.</p> <p>You must specify either the launch template ID or the launch template name in the request, but not both.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>An object representing a node group launch template specification. The launch template can\'t include <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateNetworkInterface.html"> <code>SubnetId</code> </a>, <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_IamInstanceProfile.html"> <code>IamInstanceProfile</code> </a>, <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_RequestSpotInstances.html"> <code>RequestSpotInstances</code> </a>, <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_HibernationOptionsRequest.html"> <code>HibernationOptions</code> </a>, or <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_TerminateInstances.html"> <code>TerminateInstances</code> </a>, or the node group deployment or update will fail. For more information about launch templates, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateLaunchTemplate.html"> <code>CreateLaunchTemplate</code> </a> in the Amazon EC2 API Reference. For more information about using launch templates with Amazon EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Launch template support</a> in the <i>Amazon EKS User Guide</i>.</p> <p>You must specify either the launch template ID or the launch template name in the request, but not both.</p>',
  })

export type LaunchTemplateSpecification = z.infer<typeof LaunchTemplateSpecificationSchema>

export const NodegroupSchema = z
  .object({
    nodegroupName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name associated with an Amazon EKS managed node group.' }),
      )
      .exactOptional(),
    nodegroupArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) associated with the managed node group.',
          }),
      )
      .exactOptional(),
    clusterName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The name of the cluster that the managed node group resides in.' }),
      )
      .exactOptional(),
    version: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The Kubernetes version of the managed node group.' }),
      )
      .exactOptional(),
    releaseVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "If the node group was deployed using a launch template with a custom AMI, then this is the AMI ID that was specified in the launch template. For node groups that weren't deployed using a launch template, this is the version of the Amazon EKS optimized AMI that the node group was deployed with.",
          }),
      )
      .exactOptional(),
    createdAt: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The Unix epoch timestamp in seconds for when the managed node group was created.',
          }),
      )
      .exactOptional(),
    modifiedAt: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The Unix epoch timestamp in seconds for when the managed node group was last modified.',
          }),
      )
      .exactOptional(),
    status: z
      .intersection(
        NodegroupStatusSchema,
        z.any().meta({ description: 'The current status of the managed node group.' }),
      )
      .exactOptional(),
    capacityType: z
      .intersection(
        CapacityTypesSchema,
        z.any().meta({ description: 'The capacity type of your managed node group.' }),
      )
      .exactOptional(),
    scalingConfig: z
      .intersection(
        NodegroupScalingConfigSchema,
        z
          .any()
          .meta({
            description:
              'The scaling configuration details for the Auto Scaling group that is associated with your node group.',
          }),
      )
      .exactOptional(),
    instanceTypes: z
      .intersection(
        StringListSchema,
        z
          .any()
          .meta({
            description:
              "If the node group wasn't deployed with a launch template, then this is the instance type that is associated with the node group. If the node group was deployed with a launch template, then this is <code>null</code>.",
          }),
      )
      .exactOptional(),
    subnets: z
      .intersection(
        StringListSchema,
        z
          .any()
          .meta({
            description:
              'The subnets that were specified for the Auto Scaling group that is associated with your node group.',
          }),
      )
      .exactOptional(),
    remoteAccess: z
      .intersection(
        RemoteAccessConfigSchema,
        z
          .any()
          .meta({
            description:
              "If the node group wasn't deployed with a launch template, then this is the remote access configuration that is associated with the node group. If the node group was deployed with a launch template, then this is <code>null</code>.",
          }),
      )
      .exactOptional(),
    amiType: z
      .intersection(
        AMITypesSchema,
        z
          .any()
          .meta({
            description:
              "If the node group was deployed using a launch template with a custom AMI, then this is <code>CUSTOM</code>. For node groups that weren't deployed using a launch template, this is the AMI type that was specified in the node group configuration.",
          }),
      )
      .exactOptional(),
    nodeRole: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The IAM role associated with your node group. The Amazon EKS node <code>kubelet</code> daemon makes calls to Amazon Web Services APIs on your behalf. Nodes receive permissions for these API calls through an IAM instance profile and associated policies.',
          }),
      )
      .exactOptional(),
    labels: z
      .intersection(
        LabelsMapSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Kubernetes labels applied to the nodes in the node group.</p> <note> <p>Only labels that are applied with the Amazon EKS API are shown here. There may be other Kubernetes labels applied to the nodes in this group.</p> </note>',
          }),
      )
      .exactOptional(),
    taints: z
      .intersection(
        TaintsListSchema,
        z
          .any()
          .meta({
            description:
              'The Kubernetes taints to be applied to the nodes in the node group when they are created. Effect is one of <code>No_Schedule</code>, <code>Prefer_No_Schedule</code>, or <code>No_Execute</code>. Kubernetes taints can be used together with tolerations to control how workloads are scheduled to your nodes. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/node-taints-managed-node-groups.html">Node taints on managed node groups</a>.',
          }),
      )
      .exactOptional(),
    resources: z
      .intersection(
        NodegroupResourcesSchema,
        z
          .any()
          .meta({
            description:
              'The resources associated with the node group, such as Auto Scaling groups and security groups for remote access.',
          }),
      )
      .exactOptional(),
    diskSize: z
      .intersection(
        BoxedIntegerSchema,
        z
          .any()
          .meta({
            description:
              "If the node group wasn't deployed with a launch template, then this is the disk size in the node group configuration. If the node group was deployed with a launch template, then this is <code>null</code>.",
          }),
      )
      .exactOptional(),
    health: z
      .intersection(
        NodegroupHealthSchema,
        z
          .any()
          .meta({
            description:
              "The health status of the node group. If there are issues with your node group's health, they are listed here.",
          }),
      )
      .exactOptional(),
    updateConfig: z
      .intersection(
        NodegroupUpdateConfigSchema,
        z.any().meta({ description: 'The node group update configuration.' }),
      )
      .exactOptional(),
    launchTemplate: z
      .intersection(
        LaunchTemplateSpecificationSchema,
        z
          .any()
          .meta({
            description:
              'If a launch template was used to create the node group, then this is the launch template that was used.',
          }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagMapSchema,
        z
          .any()
          .meta({
            description:
              'The metadata applied to the node group to assist with categorization and organization. Each tag consists of a key and an optional value. You define both. Node group tags do not propagate to any other resources associated with the node group, such as the Amazon EC2 instances or subnets. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object representing an Amazon EKS managed node group.' })

export type Nodegroup = z.infer<typeof NodegroupSchema>

export const CreateNodegroupResponseSchema = z.object({
  nodegroup: z
    .intersection(
      NodegroupSchema,
      z.any().meta({ description: 'The full description of your new node group.' }),
    )
    .exactOptional(),
})

export type CreateNodegroupResponse = z.infer<typeof CreateNodegroupResponseSchema>

export const DeleteAddonResponseSchema = z.object({ addon: AddonSchema.exactOptional() })

export type DeleteAddonResponse = z.infer<typeof DeleteAddonResponseSchema>

export const DeleteClusterResponseSchema = z
  .object({
    cluster: z
      .intersection(
        ClusterSchema,
        z.any().meta({ description: 'The full description of the cluster to delete.' }),
      )
      .exactOptional(),
  })
  .meta({ examples: [{}] })

export type DeleteClusterResponse = z.infer<typeof DeleteClusterResponseSchema>

export const DeleteFargateProfileResponseSchema = z.object({
  fargateProfile: z
    .intersection(
      FargateProfileSchema,
      z.any().meta({ description: 'The deleted Fargate profile.' }),
    )
    .exactOptional(),
})

export type DeleteFargateProfileResponse = z.infer<typeof DeleteFargateProfileResponseSchema>

export const DeleteNodegroupResponseSchema = z.object({
  nodegroup: z
    .intersection(
      NodegroupSchema,
      z.any().meta({ description: 'The full description of your deleted node group.' }),
    )
    .exactOptional(),
})

export type DeleteNodegroupResponse = z.infer<typeof DeleteNodegroupResponseSchema>

export const DeregisterClusterResponseSchema = z.object({ cluster: ClusterSchema.exactOptional() })

export type DeregisterClusterResponse = z.infer<typeof DeregisterClusterResponseSchema>

export const AccessDeniedExceptionSchema = z.any()

export type AccessDeniedException = z.infer<typeof AccessDeniedExceptionSchema>

export const DescribeAddonResponseSchema = z.object({ addon: AddonSchema.exactOptional() })

export type DescribeAddonResponse = z.infer<typeof DescribeAddonResponseSchema>

export const DescribeAddonConfigurationResponseSchema = z.object({
  addonName: z
    .intersection(StringSchema, z.any().meta({ description: 'The name of the add-on.' }))
    .exactOptional(),
  addonVersion: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The version of the add-on. The version must match one of the versions returned by <a href="https://docs.aws.amazon.com/eks/latest/APIReference/API_DescribeAddonVersions.html"> <code>DescribeAddonVersions</code> </a>.',
        }),
    )
    .exactOptional(),
  configurationSchema: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "A JSON schema that's used to validate the configuration values that you provide when an addon is created or updated.",
        }),
    )
    .exactOptional(),
})

export type DescribeAddonConfigurationResponse = z.infer<
  typeof DescribeAddonConfigurationResponseSchema
>

export const CompatibilitySchema = z
  .object({
    clusterVersion: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The supported Kubernetes version of the cluster.' }),
      )
      .exactOptional(),
    platformVersions: z
      .intersection(
        StringListSchema,
        z.any().meta({ description: 'The supported compute platform.' }),
      )
      .exactOptional(),
    defaultVersion: z
      .intersection(BooleanSchema, z.any().meta({ description: 'The supported default version.' }))
      .exactOptional(),
  })
  .meta({ description: 'Compatibility information.' })

export type Compatibility = z.infer<typeof CompatibilitySchema>

export const CompatibilitiesSchema = z.array(CompatibilitySchema)

export type Compatibilities = z.infer<typeof CompatibilitiesSchema>

export const AddonVersionInfoSchema = z
  .object({
    addonVersion: z
      .intersection(StringSchema, z.any().meta({ description: 'The version of the add-on.' }))
      .exactOptional(),
    architecture: z
      .intersection(
        StringListSchema,
        z.any().meta({ description: 'The architectures that the version supports.' }),
      )
      .exactOptional(),
    compatibilities: z
      .intersection(
        CompatibilitiesSchema,
        z.any().meta({ description: 'An object representing the compatibilities of a version.' }),
      )
      .exactOptional(),
    requiresConfiguration: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Whether the add-on requires configuration.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about an add-on version.' })

export type AddonVersionInfo = z.infer<typeof AddonVersionInfoSchema>

export const AddonVersionInfoListSchema = z.array(AddonVersionInfoSchema)

export type AddonVersionInfoList = z.infer<typeof AddonVersionInfoListSchema>

export const AddonInfoSchema = z
  .object({
    addonName: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the add-on.' }))
      .exactOptional(),
    type: z
      .intersection(StringSchema, z.any().meta({ description: 'The type of the add-on.' }))
      .exactOptional(),
    addonVersions: z
      .intersection(
        AddonVersionInfoListSchema,
        z
          .any()
          .meta({
            description:
              'An object representing information about available add-on versions and compatible Kubernetes versions.',
          }),
      )
      .exactOptional(),
    publisher: z
      .intersection(StringSchema, z.any().meta({ description: 'The publisher of the add-on.' }))
      .exactOptional(),
    owner: z
      .intersection(StringSchema, z.any().meta({ description: 'The owner of the add-on.' }))
      .exactOptional(),
    marketplaceInformation: z
      .intersection(
        MarketplaceInformationSchema,
        z
          .any()
          .meta({
            description: 'Information about the add-on from the Amazon Web Services Marketplace.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about an add-on.' })

export type AddonInfo = z.infer<typeof AddonInfoSchema>

export const AddonsSchema = z.array(AddonInfoSchema)

export type Addons = z.infer<typeof AddonsSchema>

export const DescribeAddonVersionsResponseSchema = z.object({
  addons: z
    .intersection(
      AddonsSchema,
      z
        .any()
        .meta({
          description:
            'The list of available versions with Kubernetes version compatibility and other properties.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The <code>nextToken</code> value returned from a previous paginated <code>DescribeAddonVersionsResponse</code> where <code>maxResults</code> was used and the results exceeded the value of that parameter. Pagination continues from the end of the previous results that returned the <code>nextToken</code> value.</p> <note> <p>This token should be treated as an opaque identifier that is used only to retrieve the next items in a list and not for other programmatic purposes.</p> </note>',
        }),
    )
    .exactOptional(),
})

export type DescribeAddonVersionsResponse = z.infer<typeof DescribeAddonVersionsResponseSchema>

export const DescribeClusterResponseSchema = z
  .object({
    cluster: z
      .intersection(
        ClusterSchema,
        z.any().meta({ description: 'The full description of your specified cluster.' }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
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
    ],
  })

export type DescribeClusterResponse = z.infer<typeof DescribeClusterResponseSchema>

export const DescribeFargateProfileResponseSchema = z.object({
  fargateProfile: z
    .intersection(
      FargateProfileSchema,
      z.any().meta({ description: 'The full description of your Fargate profile.' }),
    )
    .exactOptional(),
})

export type DescribeFargateProfileResponse = z.infer<typeof DescribeFargateProfileResponseSchema>

export const ConfigStatusSchema = z.enum(['CREATING', 'DELETING', 'ACTIVE'])

export type ConfigStatus = z.infer<typeof ConfigStatusSchema>

export const OidcIdentityProviderConfigSchema = z
  .object({
    identityProviderConfigName: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the configuration.' }))
      .exactOptional(),
    identityProviderConfigArn: z
      .intersection(StringSchema, z.any().meta({ description: 'The ARN of the configuration.' }))
      .exactOptional(),
    clusterName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The cluster that the configuration is associated to.' }),
      )
      .exactOptional(),
    issuerUrl: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The URL of the OIDC identity provider that allows the API server to discover public signing keys for verifying tokens.',
          }),
      )
      .exactOptional(),
    clientId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'This is also known as <i>audience</i>. The ID of the client application that makes authentication requests to the OIDC identity provider.',
          }),
      )
      .exactOptional(),
    usernameClaim: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The JSON Web token (JWT) claim that is used as the username.' }),
      )
      .exactOptional(),
    usernamePrefix: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The prefix that is prepended to username claims to prevent clashes with existing names. The prefix can't contain <code>system:</code> ",
          }),
      )
      .exactOptional(),
    groupsClaim: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The JSON web token (JWT) claim that the provider uses to return your groups.',
          }),
      )
      .exactOptional(),
    groupsPrefix: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The prefix that is prepended to group claims to prevent clashes with existing names (such as <code>system:</code> groups). For example, the value<code> oidc:</code> creates group names like <code>oidc:engineering</code> and <code>oidc:infra</code>. The prefix can't contain <code>system:</code> ",
          }),
      )
      .exactOptional(),
    requiredClaims: z
      .intersection(
        RequiredClaimsMapSchema,
        z
          .any()
          .meta({
            description:
              'The key-value pairs that describe required claims in the identity token. If set, each claim is verified to be present in the token with a matching value.',
          }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagMapSchema,
        z
          .any()
          .meta({
            description:
              'The metadata to apply to the provider configuration to assist with categorization and organization. Each tag consists of a key and an optional value. You define both.',
          }),
      )
      .exactOptional(),
    status: z
      .intersection(
        ConfigStatusSchema,
        z.any().meta({ description: 'The status of the OIDC identity provider.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object representing the configuration for an OpenID Connect (OIDC) identity provider. ',
  })

export type OidcIdentityProviderConfig = z.infer<typeof OidcIdentityProviderConfigSchema>

export const IdentityProviderConfigResponseSchema = z
  .object({
    oidc: z
      .intersection(
        OidcIdentityProviderConfigSchema,
        z
          .any()
          .meta({
            description:
              'An object representing an OpenID Connect (OIDC) identity provider configuration.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The full description of your identity configuration.' })

export type IdentityProviderConfigResponse = z.infer<typeof IdentityProviderConfigResponseSchema>

export const DescribeIdentityProviderConfigResponseSchema = z.object({
  identityProviderConfig: z
    .intersection(
      IdentityProviderConfigResponseSchema,
      z
        .any()
        .meta({
          description:
            'The object that represents an OpenID Connect (OIDC) identity provider configuration.',
        }),
    )
    .exactOptional(),
})

export type DescribeIdentityProviderConfigResponse = z.infer<
  typeof DescribeIdentityProviderConfigResponseSchema
>

export const DescribeNodegroupResponseSchema = z.object({
  nodegroup: z
    .intersection(
      NodegroupSchema,
      z.any().meta({ description: 'The full description of your node group.' }),
    )
    .exactOptional(),
})

export type DescribeNodegroupResponse = z.infer<typeof DescribeNodegroupResponseSchema>

export const DescribeUpdateResponseSchema = z.object({
  update: z
    .intersection(
      UpdateSchema,
      z.any().meta({ description: 'The full description of the specified update.' }),
    )
    .exactOptional(),
})

export type DescribeUpdateResponse = z.infer<typeof DescribeUpdateResponseSchema>

export const DisassociateIdentityProviderConfigResponseSchema = z.object({
  update: UpdateSchema.exactOptional(),
})

export type DisassociateIdentityProviderConfigResponse = z.infer<
  typeof DisassociateIdentityProviderConfigResponseSchema
>

export const ListAddonsResponseSchema = z.object({
  addons: z
    .intersection(StringListSchema, z.any().meta({ description: 'A list of available add-ons.' }))
    .exactOptional(),
  nextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The <code>nextToken</code> value returned from a previous paginated <code>ListAddonsResponse</code> where <code>maxResults</code> was used and the results exceeded the value of that parameter. Pagination continues from the end of the previous results that returned the <code>nextToken</code> value.</p> <note> <p>This token should be treated as an opaque identifier that is used only to retrieve the next items in a list and not for other programmatic purposes.</p> </note>',
        }),
    )
    .exactOptional(),
})

export type ListAddonsResponse = z.infer<typeof ListAddonsResponseSchema>

export const ListClustersResponseSchema = z
  .object({
    clusters: z
      .intersection(
        StringListSchema,
        z
          .any()
          .meta({
            description: 'A list of all of the clusters for your account in the specified Region.',
          }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The <code>nextToken</code> value to include in a future <code>ListClusters</code> request. When the results of a <code>ListClusters</code> request exceed <code>maxResults</code>, you can use this value to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
          }),
      )
      .exactOptional(),
  })
  .meta({ examples: [{ clusters: ['devel', 'prod'] }] })

export type ListClustersResponse = z.infer<typeof ListClustersResponseSchema>

export const ListFargateProfilesResponseSchema = z.object({
  fargateProfileNames: z
    .intersection(
      StringListSchema,
      z
        .any()
        .meta({
          description:
            'A list of all of the Fargate profiles associated with the specified cluster.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The <code>nextToken</code> value to include in a future <code>ListFargateProfiles</code> request. When the results of a <code>ListFargateProfiles</code> request exceed <code>maxResults</code>, you can use this value to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
        }),
    )
    .exactOptional(),
})

export type ListFargateProfilesResponse = z.infer<typeof ListFargateProfilesResponseSchema>

export const IdentityProviderConfigSchema = z
  .object({
    type: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The type of the identity provider configuration. The only type available is <code>oidc</code>.',
        }),
    ),
    name: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the identity provider configuration.' }),
    ),
  })
  .meta({ description: 'An object representing an identity provider configuration.' })

export type IdentityProviderConfig = z.infer<typeof IdentityProviderConfigSchema>

export const IdentityProviderConfigsSchema = z.array(IdentityProviderConfigSchema)

export type IdentityProviderConfigs = z.infer<typeof IdentityProviderConfigsSchema>

export const ListIdentityProviderConfigsResponseSchema = z.object({
  identityProviderConfigs: z
    .intersection(
      IdentityProviderConfigsSchema,
      z.any().meta({ description: 'The identity provider configurations for the cluster.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The <code>nextToken</code> value returned from a previous paginated <code>ListIdentityProviderConfigsResponse</code> where <code>maxResults</code> was used and the results exceeded the value of that parameter. Pagination continues from the end of the previous results that returned the <code>nextToken</code> value.',
        }),
    )
    .exactOptional(),
})

export type ListIdentityProviderConfigsResponse = z.infer<
  typeof ListIdentityProviderConfigsResponseSchema
>

export const ListNodegroupsResponseSchema = z.object({
  nodegroups: z
    .intersection(
      StringListSchema,
      z
        .any()
        .meta({
          description: 'A list of all of the node groups associated with the specified cluster.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The <code>nextToken</code> value to include in a future <code>ListNodegroups</code> request. When the results of a <code>ListNodegroups</code> request exceed <code>maxResults</code>, you can use this value to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
        }),
    )
    .exactOptional(),
})

export type ListNodegroupsResponse = z.infer<typeof ListNodegroupsResponseSchema>

export const ListTagsForResourceResponseSchema = z
  .object({
    tags: z
      .intersection(TagMapSchema, z.any().meta({ description: 'The tags for the resource.' }))
      .exactOptional(),
  })
  .meta({ examples: [{ tags: { 'aws:tag:domain': 'beta' } }] })

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const BadRequestExceptionSchema = z.any()

export type BadRequestException = z.infer<typeof BadRequestExceptionSchema>

export const NotFoundExceptionSchema = z.any()

export type NotFoundException = z.infer<typeof NotFoundExceptionSchema>

export const ListUpdatesResponseSchema = z.object({
  updateIds: z
    .intersection(
      StringListSchema,
      z
        .any()
        .meta({ description: 'A list of all the updates for the specified cluster and Region.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The <code>nextToken</code> value to include in a future <code>ListUpdates</code> request. When the results of a <code>ListUpdates</code> request exceed <code>maxResults</code>, you can use this value to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
        }),
    )
    .exactOptional(),
})

export type ListUpdatesResponse = z.infer<typeof ListUpdatesResponseSchema>

export const RegisterClusterResponseSchema = z.object({ cluster: ClusterSchema.exactOptional() })

export type RegisterClusterResponse = z.infer<typeof RegisterClusterResponseSchema>

export const ConnectorConfigProviderSchema = z.enum([
  'EKS_ANYWHERE',
  'ANTHOS',
  'GKE',
  'AKS',
  'OPENSHIFT',
  'TANZU',
  'RANCHER',
  'EC2',
  'OTHER',
])

export type ConnectorConfigProvider = z.infer<typeof ConnectorConfigProviderSchema>

export const ResourcePropagationDelayExceptionSchema = z.any()

export type ResourcePropagationDelayException = z.infer<
  typeof ResourcePropagationDelayExceptionSchema
>

export const TagResourceResponseSchema = z.object({})

export type TagResourceResponse = z.infer<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = z.object({})

export type UntagResourceResponse = z.infer<typeof UntagResourceResponseSchema>

export const TagKeySchema = z.string().min(1).max(128)

export type TagKey = z.infer<typeof TagKeySchema>

export const UpdateAddonResponseSchema = z.object({ update: UpdateSchema.exactOptional() })

export type UpdateAddonResponse = z.infer<typeof UpdateAddonResponseSchema>

export const UpdateClusterConfigResponseSchema = z.object({ update: UpdateSchema.exactOptional() })

export type UpdateClusterConfigResponse = z.infer<typeof UpdateClusterConfigResponseSchema>

export const UpdateClusterVersionResponseSchema = z.object({
  update: z
    .intersection(
      UpdateSchema,
      z.any().meta({ description: 'The full description of the specified update' }),
    )
    .exactOptional(),
})

export type UpdateClusterVersionResponse = z.infer<typeof UpdateClusterVersionResponseSchema>

export const UpdateNodegroupConfigResponseSchema = z.object({
  update: UpdateSchema.exactOptional(),
})

export type UpdateNodegroupConfigResponse = z.infer<typeof UpdateNodegroupConfigResponseSchema>

export const LabelsKeyListSchema = z.array(StringSchema)

export type LabelsKeyList = z.infer<typeof LabelsKeyListSchema>

export const UpdateNodegroupVersionResponseSchema = z.object({
  update: UpdateSchema.exactOptional(),
})

export type UpdateNodegroupVersionResponse = z.infer<typeof UpdateNodegroupVersionResponseSchema>

export const AssociateEncryptionConfigRequestSchema = z.object({
  encryptionConfig: z.intersection(
    EncryptionConfigListSchema,
    z.any().meta({ description: 'The configuration you are using for encryption.' }),
  ),
  clientRequestToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'The client request token you are using with the encryption configuration.',
        }),
    )
    .exactOptional(),
})

export type AssociateEncryptionConfigRequest = z.infer<
  typeof AssociateEncryptionConfigRequestSchema
>

export const OidcIdentityProviderConfigRequestSchema = z
  .object({
    identityProviderConfigName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the OIDC provider configuration.' }),
    ),
    issuerUrl: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "The URL of the OpenID identity provider that allows the API server to discover public signing keys for verifying tokens. The URL must begin with <code>https://</code> and should correspond to the <code>iss</code> claim in the provider's OIDC ID tokens. Per the OIDC standard, path components are allowed but query parameters are not. Typically the URL consists of only a hostname, like <code>https://server.example.org</code> or <code>https://example.com</code>. This URL should point to the level below <code>.well-known/openid-configuration</code> and must be publicly accessible over the internet.",
        }),
    ),
    clientId: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'This is also known as <i>audience</i>. The ID for the client application that makes authentication requests to the OpenID identity provider.',
        }),
    ),
    usernameClaim: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The JSON Web Token (JWT) claim to use as the username. The default is <code>sub</code>, which is expected to be a unique identifier of the end user. You can choose other claims, such as <code>email</code> or <code>name</code>, depending on the OpenID identity provider. Claims other than <code>email</code> are prefixed with the issuer URL to prevent naming clashes with other plug-ins.',
          }),
      )
      .exactOptional(),
    usernamePrefix: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The prefix that is prepended to username claims to prevent clashes with existing names. If you do not provide this field, and <code>username</code> is a value other than <code>email</code>, the prefix defaults to <code>issuerurl#</code>. You can use the value <code>-</code> to disable all prefixing.',
          }),
      )
      .exactOptional(),
    groupsClaim: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The JWT claim that the provider uses to return your groups.' }),
      )
      .exactOptional(),
    groupsPrefix: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The prefix that is prepended to group claims to prevent clashes with existing names (such as <code>system:</code> groups). For example, the value<code> oidc:</code> will create group names like <code>oidc:engineering</code> and <code>oidc:infra</code>.',
          }),
      )
      .exactOptional(),
    requiredClaims: z
      .intersection(
        RequiredClaimsMapSchema,
        z
          .any()
          .meta({
            description:
              'The key value pairs that describe required claims in the identity token. If set, each claim is verified to be present in the token with a matching value. For the maximum number of claims that you can require, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/service-quotas.html">Amazon EKS service quotas</a> in the <i>Amazon EKS User Guide</i>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object representing an OpenID Connect (OIDC) configuration. Before associating an OIDC identity provider to your cluster, review the considerations in <a href="https://docs.aws.amazon.com/eks/latest/userguide/authenticate-oidc-identity-provider.html">Authenticating users for your cluster from an OpenID Connect identity provider</a> in the <i>Amazon EKS User Guide</i>.',
  })

export type OidcIdentityProviderConfigRequest = z.infer<
  typeof OidcIdentityProviderConfigRequestSchema
>

export const AssociateIdentityProviderConfigRequestSchema = z.object({
  oidc: z.intersection(
    OidcIdentityProviderConfigRequestSchema,
    z
      .any()
      .meta({
        description:
          'An object representing an OpenID Connect (OIDC) identity provider configuration.',
      }),
  ),
  tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description:
            'The metadata to apply to the configuration to assist with categorization and organization. Each tag consists of a key and an optional value. You define both.',
        }),
    )
    .exactOptional(),
  clientRequestToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        }),
    )
    .exactOptional(),
})

export type AssociateIdentityProviderConfigRequest = z.infer<
  typeof AssociateIdentityProviderConfigRequestSchema
>

export const ConnectorConfigRequestSchema = z
  .object({
    roleArn: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the role that is authorized to request the connector configuration.',
        }),
    ),
    provider: z.intersection(
      ConnectorConfigProviderSchema,
      z.any().meta({ description: 'The cloud provider for the target cluster to connect.' }),
    ),
  })
  .meta({ description: 'The configuration sent to a cluster for configuration.' })

export type ConnectorConfigRequest = z.infer<typeof ConnectorConfigRequestSchema>

export const RoleArnSchema = z.string().min(1).max(255)

export type RoleArn = z.infer<typeof RoleArnSchema>

export const ResolveConflictsSchema = z.enum(['OVERWRITE', 'NONE', 'PRESERVE'])

export type ResolveConflicts = z.infer<typeof ResolveConflictsSchema>

export const CreateAddonRequestSchema = z.object({
  addonName: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'The name of the add-on. The name must match one of the names that <a href="https://docs.aws.amazon.com/eks/latest/APIReference/API_DescribeAddonVersions.html"> <code>DescribeAddonVersions</code> </a> returns.',
      }),
  ),
  addonVersion: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The version of the add-on. The version must match one of the versions returned by <a href="https://docs.aws.amazon.com/eks/latest/APIReference/API_DescribeAddonVersions.html"> <code>DescribeAddonVersions</code> </a>.',
        }),
    )
    .exactOptional(),
  serviceAccountRoleArn: z
    .intersection(
      RoleArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of an existing IAM role to bind to the add-on\'s service account. The role must be assigned the IAM permissions required by the add-on. If you don\'t specify an existing IAM role, then the add-on uses the permissions assigned to the node IAM role. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/create-node-role.html">Amazon EKS node IAM role</a> in the <i>Amazon EKS User Guide</i>.</p> <note> <p>To specify an existing IAM role, you must have an IAM OpenID Connect (OIDC) provider created for your cluster. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/enable-iam-roles-for-service-accounts.html">Enabling IAM roles for service accounts on your cluster</a> in the <i>Amazon EKS User Guide</i>.</p> </note>',
        }),
    )
    .exactOptional(),
  resolveConflicts: z
    .intersection(
      ResolveConflictsSchema,
      z
        .any()
        .meta({
          description:
            '<p>How to resolve field value conflicts for an Amazon EKS add-on. Conflicts are handled based on the value you choose:</p> <ul> <li> <p> <b>None</b> – If the self-managed version of the add-on is installed on your cluster, Amazon EKS doesn\'t change the value. Creation of the add-on might fail.</p> </li> <li> <p> <b>Overwrite</b> – If the self-managed version of the add-on is installed on your cluster and the Amazon EKS default value is different than the existing value, Amazon EKS changes the value to the Amazon EKS default value.</p> </li> <li> <p> <b>Preserve</b> – Not supported. You can set this value when updating an add-on though. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/APIReference/API_UpdateAddon.html">UpdateAddon</a>.</p> </li> </ul> <p>If you don\'t currently have the self-managed version of the add-on installed on your cluster, the Amazon EKS add-on is installed. Amazon EKS sets all values to default values, regardless of the option that you specify.</p>',
        }),
    )
    .exactOptional(),
  clientRequestToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description:
            'The metadata to apply to the cluster to assist with categorization and organization. Each tag consists of a key and an optional value. You define both.',
        }),
    )
    .exactOptional(),
  configurationValues: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The set of configuration values for the add-on that\'s created. The values that you provide are validated against the schema in <a href="https://docs.aws.amazon.com/eks/latest/APIReference/API_DescribeAddonConfiguration.html"> <code>DescribeAddonConfiguration</code> </a>.',
        }),
    )
    .exactOptional(),
})

export type CreateAddonRequest = z.infer<typeof CreateAddonRequestSchema>

export const VpcConfigRequestSchema = z
  .object({
    subnetIds: z
      .intersection(
        StringListSchema,
        z
          .any()
          .meta({
            description:
              'Specify subnets for your Amazon EKS nodes. Amazon EKS creates cross-account elastic network interfaces in these subnets to allow communication between your nodes and the Kubernetes control plane.',
          }),
      )
      .exactOptional(),
    securityGroupIds: z
      .intersection(
        StringListSchema,
        z
          .any()
          .meta({
            description:
              'Specify one or more security groups for the cross-account elastic network interfaces that Amazon EKS creates to use that allow communication between your nodes and the Kubernetes control plane. If you don\'t specify any security groups, then familiarize yourself with the difference between Amazon EKS defaults for clusters deployed with Kubernetes. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/sec-group-reqs.html">Amazon EKS security group considerations</a> in the <i> <i>Amazon EKS User Guide</i> </i>.',
          }),
      )
      .exactOptional(),
    endpointPublicAccess: z
      .intersection(
        BoxedBooleanSchema,
        z
          .any()
          .meta({
            description:
              'Set this value to <code>false</code> to disable public access to your cluster\'s Kubernetes API server endpoint. If you disable public access, your cluster\'s Kubernetes API server can only receive requests from within the cluster VPC. The default value for this parameter is <code>true</code>, which enables public access for your Kubernetes API server. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/cluster-endpoint.html">Amazon EKS cluster endpoint access control</a> in the <i> <i>Amazon EKS User Guide</i> </i>.',
          }),
      )
      .exactOptional(),
    endpointPrivateAccess: z
      .intersection(
        BoxedBooleanSchema,
        z
          .any()
          .meta({
            description:
              'Set this value to <code>true</code> to enable private access for your cluster\'s Kubernetes API server endpoint. If you enable private access, Kubernetes API requests from within your cluster\'s VPC use the private VPC endpoint. The default value for this parameter is <code>false</code>, which disables private access for your Kubernetes API server. If you disable private access and you have nodes or Fargate pods in the cluster, then ensure that <code>publicAccessCidrs</code> includes the necessary CIDR blocks for communication with the nodes or Fargate pods. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/cluster-endpoint.html">Amazon EKS cluster endpoint access control</a> in the <i> <i>Amazon EKS User Guide</i> </i>.',
          }),
      )
      .exactOptional(),
    publicAccessCidrs: z
      .intersection(
        StringListSchema,
        z
          .any()
          .meta({
            description:
              'The CIDR blocks that are allowed access to your cluster\'s public Kubernetes API server endpoint. Communication to the endpoint from addresses outside of the CIDR blocks that you specify is denied. The default value is <code>0.0.0.0/0</code>. If you\'ve disabled private endpoint access and you have nodes or Fargate pods in the cluster, then ensure that you specify the necessary CIDR blocks. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/cluster-endpoint.html">Amazon EKS cluster endpoint access control</a> in the <i> <i>Amazon EKS User Guide</i> </i>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'An object representing the VPC configuration to use for an Amazon EKS cluster.',
  })

export type VpcConfigRequest = z.infer<typeof VpcConfigRequestSchema>

export const KubernetesNetworkConfigRequestSchema = z
  .object({
    serviceIpv4Cidr: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>Don't specify a value if you select <code>ipv6</code> for <b>ipFamily</b>. The CIDR block to assign Kubernetes service IP addresses from. If you don't specify a block, Kubernetes assigns addresses from either the <code>10.100.0.0/16</code> or <code>172.20.0.0/16</code> CIDR blocks. We recommend that you specify a block that does not overlap with resources in other networks that are peered or connected to your VPC. The block must meet the following requirements:</p> <ul> <li> <p>Within one of the following private IP address blocks: <code>10.0.0.0/8</code>, <code>172.16.0.0/12</code>, or <code>192.168.0.0/16</code>.</p> </li> <li> <p>Doesn't overlap with any CIDR block assigned to the VPC that you selected for VPC.</p> </li> <li> <p>Between /24 and /12.</p> </li> </ul> <important> <p>You can only specify a custom CIDR block when you create a cluster and can't change this value once the cluster is created.</p> </important>",
          }),
      )
      .exactOptional(),
    ipFamily: z
      .intersection(
        IpFamilySchema,
        z
          .any()
          .meta({
            description:
              "<p>Specify which IP family is used to assign Kubernetes pod and service IP addresses. If you don't specify a value, <code>ipv4</code> is used by default. You can only specify an IP family when you create a cluster and can't change this value once the cluster is created. If you specify <code>ipv6</code>, the VPC and subnets that you specify for cluster creation must have both <code>IPv4</code> and <code>IPv6</code> CIDR blocks assigned to them. You can't specify <code>ipv6</code> for clusters in China Regions.</p> <p>You can only specify <code>ipv6</code> for <code>1.21</code> and later clusters that use version <code>1.10.1</code> or later of the Amazon VPC CNI add-on. If you specify <code>ipv6</code>, then ensure that your VPC meets the requirements listed in the considerations listed in <a href=\"https://docs.aws.amazon.com/eks/latest/userguide/cni-ipv6.html\">Assigning IPv6 addresses to pods and services</a> in the Amazon EKS User Guide. Kubernetes assigns services <code>IPv6</code> addresses from the unique local address range <code>(fc00::/7)</code>. You can't specify a custom <code>IPv6</code> CIDR block. Pod addresses are assigned from the subnet's <code>IPv6</code> CIDR.</p>",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The Kubernetes network configuration for the cluster.' })

export type KubernetesNetworkConfigRequest = z.infer<typeof KubernetesNetworkConfigRequestSchema>

export const OutpostConfigRequestSchema = z
  .object({
    outpostArns: z.intersection(
      StringListSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of the Outpost that you want to use for your local Amazon EKS cluster on Outposts. Only a single Outpost ARN is supported.',
        }),
    ),
    controlPlaneInstanceType: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon EC2 instance type that you want to use for your local Amazon EKS cluster on Outposts. Choose an instance type based on the number of nodes that your cluster will have. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-outposts-capacity-considerations.html">Capacity considerations</a> in the <i>Amazon EKS User Guide</i>.</p> <p>The instance type that you specify is used for all Kubernetes control plane instances. The instance type can\'t be changed after cluster creation. The control plane is not automatically scaled by Amazon EKS.</p> <p> </p>',
        }),
    ),
    controlPlanePlacement: z
      .intersection(
        ControlPlanePlacementRequestSchema,
        z
          .any()
          .meta({
            description:
              'An object representing the placement configuration for all the control plane instances of your local Amazon EKS cluster on an Amazon Web Services Outpost. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-outposts-capacity-considerations.html">Capacity considerations</a> in the <i>Amazon EKS User Guide</i>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The configuration of your local Amazon EKS cluster on an Amazon Web Services Outpost. Before creating a cluster on an Outpost, review <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-outposts-local-cluster-create.html">Creating a local cluster on an Outpost</a> in the <i>Amazon EKS User Guide</i>. This API isn\'t available for Amazon EKS clusters on the Amazon Web Services cloud.',
  })

export type OutpostConfigRequest = z.infer<typeof OutpostConfigRequestSchema>

export const CreateClusterRequestSchema = z.object({
  name: z.intersection(
    ClusterNameSchema,
    z.any().meta({ description: 'The unique name to give to your cluster.' }),
  ),
  version: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "<p>The desired Kubernetes version for your cluster. If you don't specify a value here, the default version available in Amazon EKS is used.</p> <note> <p>The default version might not be the latest version available.</p> </note>",
        }),
    )
    .exactOptional(),
  roleArn: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the IAM role that provides permissions for the Kubernetes control plane to make calls to Amazon Web Services API operations on your behalf. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/service_IAM_role.html">Amazon EKS Service IAM Role</a> in the <i> <i>Amazon EKS User Guide</i> </i>.',
      }),
  ),
  resourcesVpcConfig: z.intersection(
    VpcConfigRequestSchema,
    z
      .any()
      .meta({
        description:
          'The VPC configuration that\'s used by the cluster control plane. Amazon EKS VPC resources have specific requirements to work properly with Kubernetes. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/network_reqs.html">Cluster VPC Considerations</a> and <a href="https://docs.aws.amazon.com/eks/latest/userguide/sec-group-reqs.html">Cluster Security Group Considerations</a> in the <i>Amazon EKS User Guide</i>. You must specify at least two subnets. You can specify up to five security groups. However, we recommend that you use a dedicated security group for your cluster control plane.',
      }),
  ),
  kubernetesNetworkConfig: z
    .intersection(
      KubernetesNetworkConfigRequestSchema,
      z.any().meta({ description: 'The Kubernetes network configuration for the cluster.' }),
    )
    .exactOptional(),
  logging: z
    .intersection(
      LoggingSchema,
      z
        .any()
        .meta({
          description:
            '<p>Enable or disable exporting the Kubernetes control plane logs for your cluster to CloudWatch Logs. By default, cluster control plane logs aren\'t exported to CloudWatch Logs. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/control-plane-logs.html">Amazon EKS Cluster control plane logs</a> in the <i> <i>Amazon EKS User Guide</i> </i>.</p> <note> <p>CloudWatch Logs ingestion, archive storage, and data scanning rates apply to exported control plane logs. For more information, see <a href="http://aws.amazon.com/cloudwatch/pricing/">CloudWatch Pricing</a>.</p> </note>',
        }),
    )
    .exactOptional(),
  clientRequestToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description:
            'The metadata to apply to the cluster to assist with categorization and organization. Each tag consists of a key and an optional value. You define both.',
        }),
    )
    .exactOptional(),
  encryptionConfig: z
    .intersection(
      EncryptionConfigListSchema,
      z.any().meta({ description: 'The encryption configuration for the cluster.' }),
    )
    .exactOptional(),
  outpostConfig: z
    .intersection(
      OutpostConfigRequestSchema,
      z
        .any()
        .meta({
          description:
            'An object representing the configuration of your local Amazon EKS cluster on an Amazon Web Services Outpost. Before creating a local cluster on an Outpost, review <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-outposts-local-cluster-overview.html">Local clusters for Amazon EKS on Amazon Web Services Outposts</a> in the <i>Amazon EKS User Guide</i>. This object isn\'t available for creating Amazon EKS clusters on the Amazon Web Services cloud.',
        }),
    )
    .exactOptional(),
})

export type CreateClusterRequest = z.infer<typeof CreateClusterRequestSchema>

export const CreateFargateProfileRequestSchema = z.object({
  fargateProfileName: z.intersection(
    StringSchema,
    z.any().meta({ description: 'The name of the Fargate profile.' }),
  ),
  podExecutionRoleArn: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the pod execution role to use for pods that match the selectors in the Fargate profile. The pod execution role allows Fargate infrastructure to register with your cluster as a node, and it provides read access to Amazon ECR image repositories. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/pod-execution-role.html">Pod Execution Role</a> in the <i>Amazon EKS User Guide</i>.',
      }),
  ),
  subnets: z
    .intersection(
      StringListSchema,
      z
        .any()
        .meta({
          description:
            'The IDs of subnets to launch your pods into. At this time, pods running on Fargate are not assigned public IP addresses, so only private subnets (with no direct route to an Internet Gateway) are accepted for this parameter.',
        }),
    )
    .exactOptional(),
  selectors: z
    .intersection(
      FargateProfileSelectorsSchema,
      z
        .any()
        .meta({
          description:
            'The selectors to match for pods to use this Fargate profile. Each selector must have an associated namespace. Optionally, you can also specify labels for a namespace. You may specify up to five selectors in a Fargate profile.',
        }),
    )
    .exactOptional(),
  clientRequestToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description:
            'The metadata to apply to the Fargate profile to assist with categorization and organization. Each tag consists of a key and an optional value. You define both. Fargate profile tags do not propagate to any other resources associated with the Fargate profile, such as the pods that are scheduled with it.',
        }),
    )
    .exactOptional(),
})

export type CreateFargateProfileRequest = z.infer<typeof CreateFargateProfileRequestSchema>

export const CreateNodegroupRequestSchema = z.object({
  nodegroupName: z.intersection(
    StringSchema,
    z.any().meta({ description: 'The unique name to give your node group.' }),
  ),
  scalingConfig: z
    .intersection(
      NodegroupScalingConfigSchema,
      z
        .any()
        .meta({
          description:
            'The scaling configuration details for the Auto Scaling group that is created for your node group.',
        }),
    )
    .exactOptional(),
  diskSize: z
    .intersection(
      BoxedIntegerSchema,
      z
        .any()
        .meta({
          description:
            'The root device disk size (in GiB) for your node group instances. The default disk size is 20 GiB for Linux and Bottlerocket. The default disk size is 50 GiB for Windows. If you specify <code>launchTemplate</code>, then don\'t specify <code>diskSize</code>, or the node group deployment will fail. For more information about using launch templates with Amazon EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Launch template support</a> in the <i>Amazon EKS User Guide</i>.',
        }),
    )
    .exactOptional(),
  subnets: z.intersection(
    StringListSchema,
    z
      .any()
      .meta({
        description:
          'The subnets to use for the Auto Scaling group that is created for your node group. If you specify <code>launchTemplate</code>, then don\'t specify <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateNetworkInterface.html"> <code>SubnetId</code> </a> in your launch template, or the node group deployment will fail. For more information about using launch templates with Amazon EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Launch template support</a> in the <i>Amazon EKS User Guide</i>.',
      }),
  ),
  instanceTypes: z
    .intersection(
      StringListSchema,
      z
        .any()
        .meta({
          description:
            'Specify the instance types for a node group. If you specify a GPU instance type, make sure to also specify an applicable GPU AMI type with the <code>amiType</code> parameter. If you specify <code>launchTemplate</code>, then you can specify zero or one instance type in your launch template <i>or</i> you can specify 0-20 instance types for <code>instanceTypes</code>. If however, you specify an instance type in your launch template <i>and</i> specify any <code>instanceTypes</code>, the node group deployment will fail. If you don\'t specify an instance type in a launch template or for <code>instanceTypes</code>, then <code>t3.medium</code> is used, by default. If you specify <code>Spot</code> for <code>capacityType</code>, then we recommend specifying multiple values for <code>instanceTypes</code>. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/managed-node-groups.html#managed-node-group-capacity-types">Managed node group capacity types</a> and <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Launch template support</a> in the <i>Amazon EKS User Guide</i>.',
        }),
    )
    .exactOptional(),
  amiType: z
    .intersection(
      AMITypesSchema,
      z
        .any()
        .meta({
          description:
            'The AMI type for your node group. If you specify <code>launchTemplate</code>, and your launch template uses a custom AMI, then don\'t specify <code>amiType</code>, or the node group deployment will fail. If your launch template uses a Windows custom AMI, then add <code>eks:kube-proxy-windows</code> to your Windows nodes <code>rolearn</code> in the <code>aws-auth</code> <code>ConfigMap</code>. For more information about using launch templates with Amazon EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Launch template support</a> in the <i>Amazon EKS User Guide</i>.',
        }),
    )
    .exactOptional(),
  remoteAccess: z
    .intersection(
      RemoteAccessConfigSchema,
      z
        .any()
        .meta({
          description:
            'The remote access configuration to use with your node group. For Linux, the protocol is SSH. For Windows, the protocol is RDP. If you specify <code>launchTemplate</code>, then don\'t specify <code>remoteAccess</code>, or the node group deployment will fail. For more information about using launch templates with Amazon EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Launch template support</a> in the <i>Amazon EKS User Guide</i>.',
        }),
    )
    .exactOptional(),
  nodeRole: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the IAM role to associate with your node group. The Amazon EKS worker node <code>kubelet</code> daemon makes calls to Amazon Web Services APIs on your behalf. Nodes receive permissions for these API calls through an IAM instance profile and associated policies. Before you can launch nodes and register them into a cluster, you must create an IAM role for those nodes to use when they are launched. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/create-node-role.html">Amazon EKS node IAM role</a> in the <i> <i>Amazon EKS User Guide</i> </i>. If you specify <code>launchTemplate</code>, then don\'t specify <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_IamInstanceProfile.html"> <code>IamInstanceProfile</code> </a> in your launch template, or the node group deployment will fail. For more information about using launch templates with Amazon EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Launch template support</a> in the <i>Amazon EKS User Guide</i>.',
      }),
  ),
  labels: z
    .intersection(
      LabelsMapSchema,
      z
        .any()
        .meta({
          description:
            'The Kubernetes labels to be applied to the nodes in the node group when they are created.',
        }),
    )
    .exactOptional(),
  taints: z
    .intersection(
      TaintsListSchema,
      z
        .any()
        .meta({
          description:
            'The Kubernetes taints to be applied to the nodes in the node group. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/node-taints-managed-node-groups.html">Node taints on managed node groups</a>.',
        }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description:
            'The metadata to apply to the node group to assist with categorization and organization. Each tag consists of a key and an optional value. You define both. Node group tags do not propagate to any other resources associated with the node group, such as the Amazon EC2 instances or subnets.',
        }),
    )
    .exactOptional(),
  clientRequestToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        }),
    )
    .exactOptional(),
  launchTemplate: z
    .intersection(
      LaunchTemplateSpecificationSchema,
      z
        .any()
        .meta({
          description:
            "An object representing a node group's launch template specification. If specified, then do not specify <code>instanceTypes</code>, <code>diskSize</code>, or <code>remoteAccess</code> and make sure that the launch template meets the requirements in <code>launchTemplateSpecification</code>.",
        }),
    )
    .exactOptional(),
  updateConfig: z
    .intersection(
      NodegroupUpdateConfigSchema,
      z.any().meta({ description: 'The node group update configuration.' }),
    )
    .exactOptional(),
  capacityType: z
    .intersection(
      CapacityTypesSchema,
      z.any().meta({ description: 'The capacity type for your node group.' }),
    )
    .exactOptional(),
  version: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The Kubernetes version to use for your managed nodes. By default, the Kubernetes version of the cluster is used, and this is the only accepted specified value. If you specify <code>launchTemplate</code>, and your launch template uses a custom AMI, then don\'t specify <code>version</code>, or the node group deployment will fail. For more information about using launch templates with Amazon EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Launch template support</a> in the <i>Amazon EKS User Guide</i>.',
        }),
    )
    .exactOptional(),
  releaseVersion: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The AMI version of the Amazon EKS optimized AMI to use with your node group. By default, the latest available AMI version for the node group\'s current Kubernetes version is used. For information about Linux versions, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-linux-ami-versions.html">Amazon EKS optimized Amazon Linux AMI versions</a> in the <i>Amazon EKS User Guide</i>. Amazon EKS managed node groups support the November 2022 and later releases of the Windows AMIs. For information about Windows versions, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-ami-versions-windows.html">Amazon EKS optimized Windows AMI versions</a> in the <i>Amazon EKS User Guide</i>.</p> <p>If you specify <code>launchTemplate</code>, and your launch template uses a custom AMI, then don\'t specify <code>releaseVersion</code>, or the node group deployment will fail. For more information about using launch templates with Amazon EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Launch template support</a> in the <i>Amazon EKS User Guide</i>.</p>',
        }),
    )
    .exactOptional(),
})

export type CreateNodegroupRequest = z.infer<typeof CreateNodegroupRequestSchema>

export const DeleteAddonRequestSchema = z.object({})

export type DeleteAddonRequest = z.infer<typeof DeleteAddonRequestSchema>

export const DeleteClusterRequestSchema = z.object({})

export type DeleteClusterRequest = z.infer<typeof DeleteClusterRequestSchema>

export const DeleteFargateProfileRequestSchema = z.object({})

export type DeleteFargateProfileRequest = z.infer<typeof DeleteFargateProfileRequestSchema>

export const DeleteNodegroupRequestSchema = z.object({})

export type DeleteNodegroupRequest = z.infer<typeof DeleteNodegroupRequestSchema>

export const DeregisterClusterRequestSchema = z.object({})

export type DeregisterClusterRequest = z.infer<typeof DeregisterClusterRequestSchema>

export const DescribeAddonConfigurationRequestSchema = z.object({})

export type DescribeAddonConfigurationRequest = z.infer<
  typeof DescribeAddonConfigurationRequestSchema
>

export const DescribeAddonRequestSchema = z.object({})

export type DescribeAddonRequest = z.infer<typeof DescribeAddonRequestSchema>

export const DescribeAddonVersionsRequestMaxResultsSchema = z.int().min(1).max(100)

export type DescribeAddonVersionsRequestMaxResults = z.infer<
  typeof DescribeAddonVersionsRequestMaxResultsSchema
>

export const DescribeAddonVersionsRequestSchema = z.object({})

export type DescribeAddonVersionsRequest = z.infer<typeof DescribeAddonVersionsRequestSchema>

export const DescribeClusterRequestSchema = z.object({})

export type DescribeClusterRequest = z.infer<typeof DescribeClusterRequestSchema>

export const DescribeFargateProfileRequestSchema = z.object({})

export type DescribeFargateProfileRequest = z.infer<typeof DescribeFargateProfileRequestSchema>

export const DescribeIdentityProviderConfigRequestSchema = z.object({
  identityProviderConfig: z.intersection(
    IdentityProviderConfigSchema,
    z.any().meta({ description: 'An object representing an identity provider configuration.' }),
  ),
})

export type DescribeIdentityProviderConfigRequest = z.infer<
  typeof DescribeIdentityProviderConfigRequestSchema
>

export const DescribeNodegroupRequestSchema = z.object({})

export type DescribeNodegroupRequest = z.infer<typeof DescribeNodegroupRequestSchema>

export const DescribeUpdateRequestSchema = z.object({})

export type DescribeUpdateRequest = z.infer<typeof DescribeUpdateRequestSchema>

export const DisassociateIdentityProviderConfigRequestSchema = z.object({
  identityProviderConfig: z.intersection(
    IdentityProviderConfigSchema,
    z.any().meta({ description: 'An object representing an identity provider configuration.' }),
  ),
  clientRequestToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        }),
    )
    .exactOptional(),
})

export type DisassociateIdentityProviderConfigRequest = z.infer<
  typeof DisassociateIdentityProviderConfigRequestSchema
>

export const FargateProfilesRequestMaxResultsSchema = z.int().min(1).max(100)

export type FargateProfilesRequestMaxResults = z.infer<
  typeof FargateProfilesRequestMaxResultsSchema
>

export const IncludeClustersListSchema = z.array(StringSchema)

export type IncludeClustersList = z.infer<typeof IncludeClustersListSchema>

export const ListAddonsRequestMaxResultsSchema = z.int().min(1).max(100)

export type ListAddonsRequestMaxResults = z.infer<typeof ListAddonsRequestMaxResultsSchema>

export const ListAddonsRequestSchema = z.object({})

export type ListAddonsRequest = z.infer<typeof ListAddonsRequestSchema>

export const ListClustersRequestMaxResultsSchema = z.int().min(1).max(100)

export type ListClustersRequestMaxResults = z.infer<typeof ListClustersRequestMaxResultsSchema>

export const ListClustersRequestSchema = z.object({})

export type ListClustersRequest = z.infer<typeof ListClustersRequestSchema>

export const ListFargateProfilesRequestSchema = z.object({})

export type ListFargateProfilesRequest = z.infer<typeof ListFargateProfilesRequestSchema>

export const ListIdentityProviderConfigsRequestMaxResultsSchema = z.int().min(1).max(100)

export type ListIdentityProviderConfigsRequestMaxResults = z.infer<
  typeof ListIdentityProviderConfigsRequestMaxResultsSchema
>

export const ListIdentityProviderConfigsRequestSchema = z.object({})

export type ListIdentityProviderConfigsRequest = z.infer<
  typeof ListIdentityProviderConfigsRequestSchema
>

export const ListNodegroupsRequestMaxResultsSchema = z.int().min(1).max(100)

export type ListNodegroupsRequestMaxResults = z.infer<typeof ListNodegroupsRequestMaxResultsSchema>

export const ListNodegroupsRequestSchema = z.object({})

export type ListNodegroupsRequest = z.infer<typeof ListNodegroupsRequestSchema>

export const ListTagsForResourceRequestSchema = z.object({})

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const ListUpdatesRequestMaxResultsSchema = z.int().min(1).max(100)

export type ListUpdatesRequestMaxResults = z.infer<typeof ListUpdatesRequestMaxResultsSchema>

export const ListUpdatesRequestSchema = z.object({})

export type ListUpdatesRequest = z.infer<typeof ListUpdatesRequestSchema>

export const RegisterClusterRequestSchema = z.object({
  name: z.intersection(
    ClusterNameSchema,
    z.any().meta({ description: 'Define a unique name for this cluster for your Region.' }),
  ),
  connectorConfig: z.intersection(
    ConnectorConfigRequestSchema,
    z
      .any()
      .meta({
        description:
          'The configuration settings required to connect the Kubernetes cluster to the Amazon EKS control plane.',
      }),
  ),
  clientRequestToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description:
            'The metadata that you apply to the cluster to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Cluster tags do not propagate to any other resources associated with the cluster.',
        }),
    )
    .exactOptional(),
})

export type RegisterClusterRequest = z.infer<typeof RegisterClusterRequestSchema>

export const TagKeyListSchema = z.array(TagKeySchema).min(1).max(50)

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const TagResourceRequestSchema = z.object({
  tags: z.intersection(
    TagMapSchema,
    z
      .any()
      .meta({
        description: 'The tags to add to the resource. A tag is an array of key-value pairs.',
      }),
  ),
})

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = z.object({})

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdateAddonRequestSchema = z.object({
  addonVersion: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The version of the add-on. The version must match one of the versions returned by <a href="https://docs.aws.amazon.com/eks/latest/APIReference/API_DescribeAddonVersions.html"> <code>DescribeAddonVersions</code> </a>.',
        }),
    )
    .exactOptional(),
  serviceAccountRoleArn: z
    .intersection(
      RoleArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of an existing IAM role to bind to the add-on\'s service account. The role must be assigned the IAM permissions required by the add-on. If you don\'t specify an existing IAM role, then the add-on uses the permissions assigned to the node IAM role. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/create-node-role.html">Amazon EKS node IAM role</a> in the <i>Amazon EKS User Guide</i>.</p> <note> <p>To specify an existing IAM role, you must have an IAM OpenID Connect (OIDC) provider created for your cluster. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/enable-iam-roles-for-service-accounts.html">Enabling IAM roles for service accounts on your cluster</a> in the <i>Amazon EKS User Guide</i>.</p> </note>',
        }),
    )
    .exactOptional(),
  resolveConflicts: z
    .intersection(
      ResolveConflictsSchema,
      z
        .any()
        .meta({
          description:
            "<p>How to resolve field value conflicts for an Amazon EKS add-on if you've changed a value from the Amazon EKS default value. Conflicts are handled based on the option you choose:</p> <ul> <li> <p> <b>None</b> – Amazon EKS doesn't change the value. The update might fail.</p> </li> <li> <p> <b>Overwrite</b> – Amazon EKS overwrites the changed value back to the Amazon EKS default value.</p> </li> <li> <p> <b>Preserve</b> – Amazon EKS preserves the value. If you choose this option, we recommend that you test any field and value changes on a non-production cluster before updating the add-on on your production cluster.</p> </li> </ul>",
        }),
    )
    .exactOptional(),
  clientRequestToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        }),
    )
    .exactOptional(),
  configurationValues: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The set of configuration values for the add-on that\'s created. The values that you provide are validated against the schema in <a href="https://docs.aws.amazon.com/eks/latest/APIReference/API_DescribeAddonConfiguration.html">DescribeAddonConfiguration</a>.',
        }),
    )
    .exactOptional(),
})

export type UpdateAddonRequest = z.infer<typeof UpdateAddonRequestSchema>

export const UpdateClusterConfigRequestSchema = z.object({
  resourcesVpcConfig: VpcConfigRequestSchema.exactOptional(),
  logging: z
    .intersection(
      LoggingSchema,
      z
        .any()
        .meta({
          description:
            '<p>Enable or disable exporting the Kubernetes control plane logs for your cluster to CloudWatch Logs. By default, cluster control plane logs aren\'t exported to CloudWatch Logs. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/control-plane-logs.html">Amazon EKS cluster control plane logs</a> in the <i> <i>Amazon EKS User Guide</i> </i>.</p> <note> <p>CloudWatch Logs ingestion, archive storage, and data scanning rates apply to exported control plane logs. For more information, see <a href="http://aws.amazon.com/cloudwatch/pricing/">CloudWatch Pricing</a>.</p> </note>',
        }),
    )
    .exactOptional(),
  clientRequestToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        }),
    )
    .exactOptional(),
})

export type UpdateClusterConfigRequest = z.infer<typeof UpdateClusterConfigRequestSchema>

export const UpdateClusterVersionRequestSchema = z.object({
  version: z.intersection(
    StringSchema,
    z.any().meta({ description: 'The desired Kubernetes version following a successful update.' }),
  ),
  clientRequestToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        }),
    )
    .exactOptional(),
})

export type UpdateClusterVersionRequest = z.infer<typeof UpdateClusterVersionRequestSchema>

export const UpdateLabelsPayloadSchema = z
  .object({
    addOrUpdateLabels: z
      .intersection(
        LabelsMapSchema,
        z.any().meta({ description: 'Kubernetes labels to be added or updated.' }),
      )
      .exactOptional(),
    removeLabels: z
      .intersection(
        LabelsKeyListSchema,
        z.any().meta({ description: 'Kubernetes labels to be removed.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'An object representing a Kubernetes label change for a managed node group.',
  })

export type UpdateLabelsPayload = z.infer<typeof UpdateLabelsPayloadSchema>

export const UpdateTaintsPayloadSchema = z
  .object({
    addOrUpdateTaints: z
      .intersection(
        TaintsListSchema,
        z.any().meta({ description: 'Kubernetes taints to be added or updated.' }),
      )
      .exactOptional(),
    removeTaints: z
      .intersection(TaintsListSchema, z.any().meta({ description: 'Kubernetes taints to remove.' }))
      .exactOptional(),
  })
  .meta({
    description:
      'An object representing the details of an update to a taints payload. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/node-taints-managed-node-groups.html">Node taints on managed node groups</a>.',
  })

export type UpdateTaintsPayload = z.infer<typeof UpdateTaintsPayloadSchema>

export const UpdateNodegroupConfigRequestSchema = z.object({
  labels: z
    .intersection(
      UpdateLabelsPayloadSchema,
      z
        .any()
        .meta({
          description:
            'The Kubernetes labels to be applied to the nodes in the node group after the update.',
        }),
    )
    .exactOptional(),
  taints: z
    .intersection(
      UpdateTaintsPayloadSchema,
      z
        .any()
        .meta({
          description:
            'The Kubernetes taints to be applied to the nodes in the node group after the update. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/node-taints-managed-node-groups.html">Node taints on managed node groups</a>.',
        }),
    )
    .exactOptional(),
  scalingConfig: z
    .intersection(
      NodegroupScalingConfigSchema,
      z
        .any()
        .meta({
          description:
            'The scaling configuration details for the Auto Scaling group after the update.',
        }),
    )
    .exactOptional(),
  updateConfig: z
    .intersection(
      NodegroupUpdateConfigSchema,
      z.any().meta({ description: 'The node group update configuration.' }),
    )
    .exactOptional(),
  clientRequestToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        }),
    )
    .exactOptional(),
})

export type UpdateNodegroupConfigRequest = z.infer<typeof UpdateNodegroupConfigRequestSchema>

export const UpdateNodegroupVersionRequestSchema = z.object({
  version: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The Kubernetes version to update to. If no version is specified, then the Kubernetes version of the node group does not change. You can specify the Kubernetes version of the cluster to update the node group to the latest AMI version of the cluster\'s Kubernetes version. If you specify <code>launchTemplate</code>, and your launch template uses a custom AMI, then don\'t specify <code>version</code>, or the node group update will fail. For more information about using launch templates with Amazon EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Launch template support</a> in the <i>Amazon EKS User Guide</i>.',
        }),
    )
    .exactOptional(),
  releaseVersion: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The AMI version of the Amazon EKS optimized AMI to use for the update. By default, the latest available AMI version for the node group\'s Kubernetes version is used. For information about Linux versions, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-linux-ami-versions.html">Amazon EKS optimized Amazon Linux AMI versions</a> in the <i>Amazon EKS User Guide</i>. Amazon EKS managed node groups support the November 2022 and later releases of the Windows AMIs. For information about Windows versions, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-ami-versions-windows.html">Amazon EKS optimized Windows AMI versions</a> in the <i>Amazon EKS User Guide</i>.</p> <p>If you specify <code>launchTemplate</code>, and your launch template uses a custom AMI, then don\'t specify <code>releaseVersion</code>, or the node group update will fail. For more information about using launch templates with Amazon EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Launch template support</a> in the <i>Amazon EKS User Guide</i>.</p>',
        }),
    )
    .exactOptional(),
  launchTemplate: z
    .intersection(
      LaunchTemplateSpecificationSchema,
      z
        .any()
        .meta({
          description:
            "An object representing a node group's launch template specification. You can only update a node group using a launch template if the node group was originally deployed with a launch template.",
        }),
    )
    .exactOptional(),
  force: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            "Force the update if the existing node group's pods are unable to be drained due to a pod disruption budget issue. If an update fails because pods could not be drained, you can force the update after it fails to terminate the old node whether or not any pods are running on the node.",
        }),
    )
    .exactOptional(),
  clientRequestToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        }),
    )
    .exactOptional(),
})

export type UpdateNodegroupVersionRequest = z.infer<typeof UpdateNodegroupVersionRequestSchema>

export const LabelKeySchema = z.string().min(1).max(63)

export type LabelKey = z.infer<typeof LabelKeySchema>

export const RequiredClaimsKeySchema = z.string().min(1).max(63)

export type RequiredClaimsKey = z.infer<typeof RequiredClaimsKeySchema>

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

export const postClustersNameEncryptionConfigAssociateHandler = defineHandler({
  param: z.object({ name: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    encryptionConfig: z
      .array(EncryptionConfigSchema)
      .max(1)
      .meta({ description: 'The configuration you are using for encryption.' }),
    clientRequestToken: z
      .string()
      .meta({
        description: 'The client request token you are using with the encryption configuration.',
      })
      .exactOptional(),
  }),
  response: AssociateEncryptionConfigResponseSchema,
})

export const postClustersNameIdentityProviderConfigsAssociateHandler = defineHandler({
  param: z.object({ name: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    oidc: z
      .object({
        identityProviderConfigName: z
          .intersection(
            StringSchema,
            z.any().meta({ description: 'The name of the OIDC provider configuration.' }),
          )
          .exactOptional(),
        issuerUrl: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  "The URL of the OpenID identity provider that allows the API server to discover public signing keys for verifying tokens. The URL must begin with <code>https://</code> and should correspond to the <code>iss</code> claim in the provider's OIDC ID tokens. Per the OIDC standard, path components are allowed but query parameters are not. Typically the URL consists of only a hostname, like <code>https://server.example.org</code> or <code>https://example.com</code>. This URL should point to the level below <code>.well-known/openid-configuration</code> and must be publicly accessible over the internet.",
              }),
          )
          .exactOptional(),
        clientId: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'This is also known as <i>audience</i>. The ID for the client application that makes authentication requests to the OpenID identity provider.',
              }),
          )
          .exactOptional(),
        usernameClaim: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The JSON Web Token (JWT) claim to use as the username. The default is <code>sub</code>, which is expected to be a unique identifier of the end user. You can choose other claims, such as <code>email</code> or <code>name</code>, depending on the OpenID identity provider. Claims other than <code>email</code> are prefixed with the issuer URL to prevent naming clashes with other plug-ins.',
              }),
          )
          .exactOptional(),
        usernamePrefix: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The prefix that is prepended to username claims to prevent clashes with existing names. If you do not provide this field, and <code>username</code> is a value other than <code>email</code>, the prefix defaults to <code>issuerurl#</code>. You can use the value <code>-</code> to disable all prefixing.',
              }),
          )
          .exactOptional(),
        groupsClaim: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({ description: 'The JWT claim that the provider uses to return your groups.' }),
          )
          .exactOptional(),
        groupsPrefix: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The prefix that is prepended to group claims to prevent clashes with existing names (such as <code>system:</code> groups). For example, the value<code> oidc:</code> will create group names like <code>oidc:engineering</code> and <code>oidc:infra</code>.',
              }),
          )
          .exactOptional(),
        requiredClaims: z
          .intersection(
            RequiredClaimsMapSchema,
            z
              .any()
              .meta({
                description:
                  'The key value pairs that describe required claims in the identity token. If set, each claim is verified to be present in the token with a matching value. For the maximum number of claims that you can require, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/service-quotas.html">Amazon EKS service quotas</a> in the <i>Amazon EKS User Guide</i>.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'An object representing an OpenID Connect (OIDC) configuration. Before associating an OIDC identity provider to your cluster, review the considerations in <a href="https://docs.aws.amazon.com/eks/latest/userguide/authenticate-oidc-identity-provider.html">Authenticating users for your cluster from an OpenID Connect identity provider</a> in the <i>Amazon EKS User Guide</i>.',
      }),
    tags: z
      .record(z.string(), TagValueSchema)
      .meta({
        description:
          'The metadata to apply to the configuration to assist with categorization and organization. Each tag consists of a key and an optional value. You define both.',
      })
      .exactOptional(),
    clientRequestToken: z
      .string()
      .meta({
        description:
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
      })
      .exactOptional(),
  }),
  response: AssociateIdentityProviderConfigResponseSchema,
})

export const getClustersNameAddonsHandler = defineHandler({
  param: z.object({
    name: z
      .string()
      .regex(/^[0-9A-Za-z][A-Za-z0-9\-_]*/)
      .min(1)
      .max(100),
  }),
  query: z.object({
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListAddonsResponseSchema,
})

export const postClustersNameAddonsHandler = defineHandler({
  param: z.object({
    name: z
      .string()
      .regex(/^[0-9A-Za-z][A-Za-z0-9\-_]*/)
      .min(1)
      .max(100),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    addonName: z
      .string()
      .meta({
        description:
          'The name of the add-on. The name must match one of the names that <a href="https://docs.aws.amazon.com/eks/latest/APIReference/API_DescribeAddonVersions.html"> <code>DescribeAddonVersions</code> </a> returns.',
      }),
    addonVersion: z
      .string()
      .meta({
        description:
          'The version of the add-on. The version must match one of the versions returned by <a href="https://docs.aws.amazon.com/eks/latest/APIReference/API_DescribeAddonVersions.html"> <code>DescribeAddonVersions</code> </a>.',
      })
      .exactOptional(),
    serviceAccountRoleArn: z
      .string()
      .min(1)
      .max(255)
      .meta({
        description:
          '<p>The Amazon Resource Name (ARN) of an existing IAM role to bind to the add-on\'s service account. The role must be assigned the IAM permissions required by the add-on. If you don\'t specify an existing IAM role, then the add-on uses the permissions assigned to the node IAM role. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/create-node-role.html">Amazon EKS node IAM role</a> in the <i>Amazon EKS User Guide</i>.</p> <note> <p>To specify an existing IAM role, you must have an IAM OpenID Connect (OIDC) provider created for your cluster. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/enable-iam-roles-for-service-accounts.html">Enabling IAM roles for service accounts on your cluster</a> in the <i>Amazon EKS User Guide</i>.</p> </note>',
      })
      .exactOptional(),
    resolveConflicts: z
      .enum(['OVERWRITE', 'NONE', 'PRESERVE'])
      .meta({
        description:
          '<p>How to resolve field value conflicts for an Amazon EKS add-on. Conflicts are handled based on the value you choose:</p> <ul> <li> <p> <b>None</b> – If the self-managed version of the add-on is installed on your cluster, Amazon EKS doesn\'t change the value. Creation of the add-on might fail.</p> </li> <li> <p> <b>Overwrite</b> – If the self-managed version of the add-on is installed on your cluster and the Amazon EKS default value is different than the existing value, Amazon EKS changes the value to the Amazon EKS default value.</p> </li> <li> <p> <b>Preserve</b> – Not supported. You can set this value when updating an add-on though. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/APIReference/API_UpdateAddon.html">UpdateAddon</a>.</p> </li> </ul> <p>If you don\'t currently have the self-managed version of the add-on installed on your cluster, the Amazon EKS add-on is installed. Amazon EKS sets all values to default values, regardless of the option that you specify.</p>',
      })
      .exactOptional(),
    clientRequestToken: z
      .string()
      .meta({
        description:
          'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
      })
      .exactOptional(),
    tags: z
      .record(z.string(), TagValueSchema)
      .meta({
        description:
          'The metadata to apply to the cluster to assist with categorization and organization. Each tag consists of a key and an optional value. You define both.',
      })
      .exactOptional(),
    configurationValues: z
      .string()
      .meta({
        description:
          'The set of configuration values for the add-on that\'s created. The values that you provide are validated against the schema in <a href="https://docs.aws.amazon.com/eks/latest/APIReference/API_DescribeAddonConfiguration.html"> <code>DescribeAddonConfiguration</code> </a>.',
      })
      .exactOptional(),
  }),
  response: CreateAddonResponseSchema,
})

export const getClustersHandler = defineHandler({
  query: z.object({
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    nextToken: z.string().exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(StringSchema),
      )
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListClustersResponseSchema,
})

export const postClustersHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    name: z
      .string()
      .regex(/^[0-9A-Za-z][A-Za-z0-9\-_]*/)
      .min(1)
      .max(100)
      .meta({ description: 'The unique name to give to your cluster.' }),
    version: z
      .string()
      .meta({
        description:
          "<p>The desired Kubernetes version for your cluster. If you don't specify a value here, the default version available in Amazon EKS is used.</p> <note> <p>The default version might not be the latest version available.</p> </note>",
      })
      .exactOptional(),
    roleArn: z
      .string()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the IAM role that provides permissions for the Kubernetes control plane to make calls to Amazon Web Services API operations on your behalf. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/service_IAM_role.html">Amazon EKS Service IAM Role</a> in the <i> <i>Amazon EKS User Guide</i> </i>.',
      }),
    resourcesVpcConfig: z
      .object({
        subnetIds: z
          .intersection(
            StringListSchema,
            z
              .any()
              .meta({
                description:
                  'Specify subnets for your Amazon EKS nodes. Amazon EKS creates cross-account elastic network interfaces in these subnets to allow communication between your nodes and the Kubernetes control plane.',
              }),
          )
          .exactOptional(),
        securityGroupIds: z
          .intersection(
            StringListSchema,
            z
              .any()
              .meta({
                description:
                  'Specify one or more security groups for the cross-account elastic network interfaces that Amazon EKS creates to use that allow communication between your nodes and the Kubernetes control plane. If you don\'t specify any security groups, then familiarize yourself with the difference between Amazon EKS defaults for clusters deployed with Kubernetes. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/sec-group-reqs.html">Amazon EKS security group considerations</a> in the <i> <i>Amazon EKS User Guide</i> </i>.',
              }),
          )
          .exactOptional(),
        endpointPublicAccess: z
          .intersection(
            BoxedBooleanSchema,
            z
              .any()
              .meta({
                description:
                  'Set this value to <code>false</code> to disable public access to your cluster\'s Kubernetes API server endpoint. If you disable public access, your cluster\'s Kubernetes API server can only receive requests from within the cluster VPC. The default value for this parameter is <code>true</code>, which enables public access for your Kubernetes API server. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/cluster-endpoint.html">Amazon EKS cluster endpoint access control</a> in the <i> <i>Amazon EKS User Guide</i> </i>.',
              }),
          )
          .exactOptional(),
        endpointPrivateAccess: z
          .intersection(
            BoxedBooleanSchema,
            z
              .any()
              .meta({
                description:
                  'Set this value to <code>true</code> to enable private access for your cluster\'s Kubernetes API server endpoint. If you enable private access, Kubernetes API requests from within your cluster\'s VPC use the private VPC endpoint. The default value for this parameter is <code>false</code>, which disables private access for your Kubernetes API server. If you disable private access and you have nodes or Fargate pods in the cluster, then ensure that <code>publicAccessCidrs</code> includes the necessary CIDR blocks for communication with the nodes or Fargate pods. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/cluster-endpoint.html">Amazon EKS cluster endpoint access control</a> in the <i> <i>Amazon EKS User Guide</i> </i>.',
              }),
          )
          .exactOptional(),
        publicAccessCidrs: z
          .intersection(
            StringListSchema,
            z
              .any()
              .meta({
                description:
                  'The CIDR blocks that are allowed access to your cluster\'s public Kubernetes API server endpoint. Communication to the endpoint from addresses outside of the CIDR blocks that you specify is denied. The default value is <code>0.0.0.0/0</code>. If you\'ve disabled private endpoint access and you have nodes or Fargate pods in the cluster, then ensure that you specify the necessary CIDR blocks. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/cluster-endpoint.html">Amazon EKS cluster endpoint access control</a> in the <i> <i>Amazon EKS User Guide</i> </i>.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'An object representing the VPC configuration to use for an Amazon EKS cluster.',
      }),
    kubernetesNetworkConfig: z
      .object({
        serviceIpv4Cidr: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  "<p>Don't specify a value if you select <code>ipv6</code> for <b>ipFamily</b>. The CIDR block to assign Kubernetes service IP addresses from. If you don't specify a block, Kubernetes assigns addresses from either the <code>10.100.0.0/16</code> or <code>172.20.0.0/16</code> CIDR blocks. We recommend that you specify a block that does not overlap with resources in other networks that are peered or connected to your VPC. The block must meet the following requirements:</p> <ul> <li> <p>Within one of the following private IP address blocks: <code>10.0.0.0/8</code>, <code>172.16.0.0/12</code>, or <code>192.168.0.0/16</code>.</p> </li> <li> <p>Doesn't overlap with any CIDR block assigned to the VPC that you selected for VPC.</p> </li> <li> <p>Between /24 and /12.</p> </li> </ul> <important> <p>You can only specify a custom CIDR block when you create a cluster and can't change this value once the cluster is created.</p> </important>",
              }),
          )
          .exactOptional(),
        ipFamily: z
          .intersection(
            IpFamilySchema,
            z
              .any()
              .meta({
                description:
                  "<p>Specify which IP family is used to assign Kubernetes pod and service IP addresses. If you don't specify a value, <code>ipv4</code> is used by default. You can only specify an IP family when you create a cluster and can't change this value once the cluster is created. If you specify <code>ipv6</code>, the VPC and subnets that you specify for cluster creation must have both <code>IPv4</code> and <code>IPv6</code> CIDR blocks assigned to them. You can't specify <code>ipv6</code> for clusters in China Regions.</p> <p>You can only specify <code>ipv6</code> for <code>1.21</code> and later clusters that use version <code>1.10.1</code> or later of the Amazon VPC CNI add-on. If you specify <code>ipv6</code>, then ensure that your VPC meets the requirements listed in the considerations listed in <a href=\"https://docs.aws.amazon.com/eks/latest/userguide/cni-ipv6.html\">Assigning IPv6 addresses to pods and services</a> in the Amazon EKS User Guide. Kubernetes assigns services <code>IPv6</code> addresses from the unique local address range <code>(fc00::/7)</code>. You can't specify a custom <code>IPv6</code> CIDR block. Pod addresses are assigned from the subnet's <code>IPv6</code> CIDR.</p>",
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'The Kubernetes network configuration for the cluster.' })
      .exactOptional(),
    logging: z
      .object({
        clusterLogging: z
          .intersection(
            LogSetupsSchema,
            z
              .any()
              .meta({
                description: 'The cluster control plane logging configuration for your cluster.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'An object representing the logging configuration for resources in your cluster.',
      })
      .exactOptional(),
    clientRequestToken: z
      .string()
      .meta({
        description:
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
      })
      .exactOptional(),
    tags: z
      .record(z.string(), TagValueSchema)
      .meta({
        description:
          'The metadata to apply to the cluster to assist with categorization and organization. Each tag consists of a key and an optional value. You define both.',
      })
      .exactOptional(),
    encryptionConfig: z
      .array(EncryptionConfigSchema)
      .max(1)
      .meta({ description: 'The encryption configuration for the cluster.' })
      .exactOptional(),
    outpostConfig: z
      .object({
        outpostArns: z
          .intersection(
            StringListSchema,
            z
              .any()
              .meta({
                description:
                  'The ARN of the Outpost that you want to use for your local Amazon EKS cluster on Outposts. Only a single Outpost ARN is supported.',
              }),
          )
          .exactOptional(),
        controlPlaneInstanceType: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The Amazon EC2 instance type that you want to use for your local Amazon EKS cluster on Outposts. Choose an instance type based on the number of nodes that your cluster will have. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-outposts-capacity-considerations.html">Capacity considerations</a> in the <i>Amazon EKS User Guide</i>.</p> <p>The instance type that you specify is used for all Kubernetes control plane instances. The instance type can\'t be changed after cluster creation. The control plane is not automatically scaled by Amazon EKS.</p> <p> </p>',
              }),
          )
          .exactOptional(),
        controlPlanePlacement: z
          .intersection(
            ControlPlanePlacementRequestSchema,
            z
              .any()
              .meta({
                description:
                  'An object representing the placement configuration for all the control plane instances of your local Amazon EKS cluster on an Amazon Web Services Outpost. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-outposts-capacity-considerations.html">Capacity considerations</a> in the <i>Amazon EKS User Guide</i>.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'The configuration of your local Amazon EKS cluster on an Amazon Web Services Outpost. Before creating a cluster on an Outpost, review <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-outposts-local-cluster-create.html">Creating a local cluster on an Outpost</a> in the <i>Amazon EKS User Guide</i>. This API isn\'t available for Amazon EKS clusters on the Amazon Web Services cloud.',
      })
      .exactOptional(),
  }),
  response: CreateClusterResponseSchema,
})

export const getClustersNameFargateProfilesHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListFargateProfilesResponseSchema,
})

export const postClustersNameFargateProfilesHandler = defineHandler({
  param: z.object({ name: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    fargateProfileName: z.string().meta({ description: 'The name of the Fargate profile.' }),
    podExecutionRoleArn: z
      .string()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the pod execution role to use for pods that match the selectors in the Fargate profile. The pod execution role allows Fargate infrastructure to register with your cluster as a node, and it provides read access to Amazon ECR image repositories. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/pod-execution-role.html">Pod Execution Role</a> in the <i>Amazon EKS User Guide</i>.',
      }),
    subnets: z
      .array(StringSchema)
      .meta({
        description:
          'The IDs of subnets to launch your pods into. At this time, pods running on Fargate are not assigned public IP addresses, so only private subnets (with no direct route to an Internet Gateway) are accepted for this parameter.',
      })
      .exactOptional(),
    selectors: z
      .array(FargateProfileSelectorSchema)
      .meta({
        description:
          'The selectors to match for pods to use this Fargate profile. Each selector must have an associated namespace. Optionally, you can also specify labels for a namespace. You may specify up to five selectors in a Fargate profile.',
      })
      .exactOptional(),
    clientRequestToken: z
      .string()
      .meta({
        description:
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
      })
      .exactOptional(),
    tags: z
      .record(z.string(), TagValueSchema)
      .meta({
        description:
          'The metadata to apply to the Fargate profile to assist with categorization and organization. Each tag consists of a key and an optional value. You define both. Fargate profile tags do not propagate to any other resources associated with the Fargate profile, such as the pods that are scheduled with it.',
      })
      .exactOptional(),
  }),
  response: CreateFargateProfileResponseSchema,
})

export const getClustersNameNodeGroupsHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListNodegroupsResponseSchema,
})

export const postClustersNameNodeGroupsHandler = defineHandler({
  param: z.object({ name: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    nodegroupName: z.string().meta({ description: 'The unique name to give your node group.' }),
    scalingConfig: z
      .object({
        minSize: z
          .intersection(
            ZeroCapacitySchema,
            z
              .any()
              .meta({
                description:
                  'The minimum number of nodes that the managed node group can scale in to.',
              }),
          )
          .exactOptional(),
        maxSize: z
          .intersection(
            CapacitySchema,
            z
              .any()
              .meta({
                description:
                  'The maximum number of nodes that the managed node group can scale out to. For information about the maximum number that you can specify, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/service-quotas.html">Amazon EKS service quotas</a> in the <i>Amazon EKS User Guide</i>.',
              }),
          )
          .exactOptional(),
        desiredSize: z
          .intersection(
            ZeroCapacitySchema,
            z
              .any()
              .meta({
                description:
                  "<p>The current number of nodes that the managed node group should maintain.</p> <important> <p>If you use Cluster Autoscaler, you shouldn't change the desiredSize value directly, as this can cause the Cluster Autoscaler to suddenly scale up or scale down.</p> </important> <p>Whenever this parameter changes, the number of worker nodes in the node group is updated to the specified size. If this parameter is given a value that is smaller than the current number of running worker nodes, the necessary number of worker nodes are terminated to match the given value. When using CloudFormation, no action occurs if you remove this parameter from your CFN template.</p> <p>This parameter can be different from minSize in some cases, such as when starting with extra hosts for testing. This parameter can also be different when you want to start with an estimated number of needed hosts, but let Cluster Autoscaler reduce the number if there are too many. When Cluster Autoscaler is used, the desiredSize parameter is altered by Cluster Autoscaler (but can be out-of-date for short periods of time). Cluster Autoscaler doesn't scale a managed node group lower than minSize or higher than maxSize.</p>",
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'An object representing the scaling configuration details for the Auto Scaling group that is associated with your node group. When creating a node group, you must specify all or none of the properties. When updating a node group, you can specify any or none of the properties.',
      })
      .exactOptional(),
    diskSize: z
      .int()
      .meta({
        description:
          'The root device disk size (in GiB) for your node group instances. The default disk size is 20 GiB for Linux and Bottlerocket. The default disk size is 50 GiB for Windows. If you specify <code>launchTemplate</code>, then don\'t specify <code>diskSize</code>, or the node group deployment will fail. For more information about using launch templates with Amazon EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Launch template support</a> in the <i>Amazon EKS User Guide</i>.',
      })
      .exactOptional(),
    subnets: z
      .array(StringSchema)
      .meta({
        description:
          'The subnets to use for the Auto Scaling group that is created for your node group. If you specify <code>launchTemplate</code>, then don\'t specify <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateNetworkInterface.html"> <code>SubnetId</code> </a> in your launch template, or the node group deployment will fail. For more information about using launch templates with Amazon EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Launch template support</a> in the <i>Amazon EKS User Guide</i>.',
      }),
    instanceTypes: z
      .array(StringSchema)
      .meta({
        description:
          'Specify the instance types for a node group. If you specify a GPU instance type, make sure to also specify an applicable GPU AMI type with the <code>amiType</code> parameter. If you specify <code>launchTemplate</code>, then you can specify zero or one instance type in your launch template <i>or</i> you can specify 0-20 instance types for <code>instanceTypes</code>. If however, you specify an instance type in your launch template <i>and</i> specify any <code>instanceTypes</code>, the node group deployment will fail. If you don\'t specify an instance type in a launch template or for <code>instanceTypes</code>, then <code>t3.medium</code> is used, by default. If you specify <code>Spot</code> for <code>capacityType</code>, then we recommend specifying multiple values for <code>instanceTypes</code>. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/managed-node-groups.html#managed-node-group-capacity-types">Managed node group capacity types</a> and <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Launch template support</a> in the <i>Amazon EKS User Guide</i>.',
      })
      .exactOptional(),
    amiType: z
      .enum([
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
      ])
      .meta({
        description:
          'The AMI type for your node group. If you specify <code>launchTemplate</code>, and your launch template uses a custom AMI, then don\'t specify <code>amiType</code>, or the node group deployment will fail. If your launch template uses a Windows custom AMI, then add <code>eks:kube-proxy-windows</code> to your Windows nodes <code>rolearn</code> in the <code>aws-auth</code> <code>ConfigMap</code>. For more information about using launch templates with Amazon EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Launch template support</a> in the <i>Amazon EKS User Guide</i>.',
      })
      .exactOptional(),
    remoteAccess: z
      .object({
        ec2SshKey: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The Amazon EC2 SSH key name that provides access for SSH communication with the nodes in the managed node group. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-key-pairs.html">Amazon EC2 key pairs and Linux instances</a> in the <i>Amazon Elastic Compute Cloud User Guide for Linux Instances</i>. For Windows, an Amazon EC2 SSH key is used to obtain the RDP password. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/ec2-key-pairs.html">Amazon EC2 key pairs and Windows instances</a> in the <i>Amazon Elastic Compute Cloud User Guide for Windows Instances</i>.',
              }),
          )
          .exactOptional(),
        sourceSecurityGroups: z
          .intersection(
            StringListSchema,
            z
              .any()
              .meta({
                description:
                  'The security group IDs that are allowed SSH access (port 22) to the nodes. For Windows, the port is 3389. If you specify an Amazon EC2 SSH key but don\'t specify a source security group when you create a managed node group, then the port on the nodes is opened to the internet (<code>0.0.0.0/0</code>). For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/VPC_SecurityGroups.html">Security Groups for Your VPC</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'An object representing the remote access configuration for the managed node group.',
      })
      .exactOptional(),
    nodeRole: z
      .string()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the IAM role to associate with your node group. The Amazon EKS worker node <code>kubelet</code> daemon makes calls to Amazon Web Services APIs on your behalf. Nodes receive permissions for these API calls through an IAM instance profile and associated policies. Before you can launch nodes and register them into a cluster, you must create an IAM role for those nodes to use when they are launched. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/create-node-role.html">Amazon EKS node IAM role</a> in the <i> <i>Amazon EKS User Guide</i> </i>. If you specify <code>launchTemplate</code>, then don\'t specify <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_IamInstanceProfile.html"> <code>IamInstanceProfile</code> </a> in your launch template, or the node group deployment will fail. For more information about using launch templates with Amazon EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Launch template support</a> in the <i>Amazon EKS User Guide</i>.',
      }),
    labels: z
      .record(z.string(), LabelValueSchema)
      .meta({
        description:
          'The Kubernetes labels to be applied to the nodes in the node group when they are created.',
      })
      .exactOptional(),
    taints: z
      .array(TaintSchema)
      .meta({
        description:
          'The Kubernetes taints to be applied to the nodes in the node group. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/node-taints-managed-node-groups.html">Node taints on managed node groups</a>.',
      })
      .exactOptional(),
    tags: z
      .record(z.string(), TagValueSchema)
      .meta({
        description:
          'The metadata to apply to the node group to assist with categorization and organization. Each tag consists of a key and an optional value. You define both. Node group tags do not propagate to any other resources associated with the node group, such as the Amazon EC2 instances or subnets.',
      })
      .exactOptional(),
    clientRequestToken: z
      .string()
      .meta({
        description:
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
      })
      .exactOptional(),
    launchTemplate: z
      .object({
        name: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The name of the launch template.</p> <p>You must specify either the launch template name or the launch template ID in the request, but not both.</p>',
              }),
          )
          .exactOptional(),
        version: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  "The version number of the launch template to use. If no version is specified, then the template's default version is used.",
              }),
          )
          .exactOptional(),
        id: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The ID of the launch template.</p> <p>You must specify either the launch template ID or the launch template name in the request, but not both.</p>',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          '<p>An object representing a node group launch template specification. The launch template can\'t include <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateNetworkInterface.html"> <code>SubnetId</code> </a>, <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_IamInstanceProfile.html"> <code>IamInstanceProfile</code> </a>, <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_RequestSpotInstances.html"> <code>RequestSpotInstances</code> </a>, <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_HibernationOptionsRequest.html"> <code>HibernationOptions</code> </a>, or <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_TerminateInstances.html"> <code>TerminateInstances</code> </a>, or the node group deployment or update will fail. For more information about launch templates, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateLaunchTemplate.html"> <code>CreateLaunchTemplate</code> </a> in the Amazon EC2 API Reference. For more information about using launch templates with Amazon EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Launch template support</a> in the <i>Amazon EKS User Guide</i>.</p> <p>You must specify either the launch template ID or the launch template name in the request, but not both.</p>',
      })
      .exactOptional(),
    updateConfig: z
      .object({
        maxUnavailable: z
          .intersection(
            NonZeroIntegerSchema,
            z
              .any()
              .meta({
                description:
                  'The maximum number of nodes unavailable at once during a version update. Nodes will be updated in parallel. This value or <code>maxUnavailablePercentage</code> is required to have a value.The maximum number is 100.',
              }),
          )
          .exactOptional(),
        maxUnavailablePercentage: z
          .intersection(
            PercentCapacitySchema,
            z
              .any()
              .meta({
                description:
                  'The maximum percentage of nodes unavailable during a version update. This percentage of nodes will be updated in parallel, up to 100 nodes at once. This value or <code>maxUnavailable</code> is required to have a value.',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'The node group update configuration.' })
      .exactOptional(),
    capacityType: z
      .enum(['ON_DEMAND', 'SPOT'])
      .meta({ description: 'The capacity type for your node group.' })
      .exactOptional(),
    version: z
      .string()
      .meta({
        description:
          'The Kubernetes version to use for your managed nodes. By default, the Kubernetes version of the cluster is used, and this is the only accepted specified value. If you specify <code>launchTemplate</code>, and your launch template uses a custom AMI, then don\'t specify <code>version</code>, or the node group deployment will fail. For more information about using launch templates with Amazon EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Launch template support</a> in the <i>Amazon EKS User Guide</i>.',
      })
      .exactOptional(),
    releaseVersion: z
      .string()
      .meta({
        description:
          '<p>The AMI version of the Amazon EKS optimized AMI to use with your node group. By default, the latest available AMI version for the node group\'s current Kubernetes version is used. For information about Linux versions, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-linux-ami-versions.html">Amazon EKS optimized Amazon Linux AMI versions</a> in the <i>Amazon EKS User Guide</i>. Amazon EKS managed node groups support the November 2022 and later releases of the Windows AMIs. For information about Windows versions, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-ami-versions-windows.html">Amazon EKS optimized Windows AMI versions</a> in the <i>Amazon EKS User Guide</i>.</p> <p>If you specify <code>launchTemplate</code>, and your launch template uses a custom AMI, then don\'t specify <code>releaseVersion</code>, or the node group deployment will fail. For more information about using launch templates with Amazon EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Launch template support</a> in the <i>Amazon EKS User Guide</i>.</p>',
      })
      .exactOptional(),
  }),
  response: CreateNodegroupResponseSchema,
})

export const getClustersNameAddonsAddonNameHandler = defineHandler({
  param: z.object({
    name: z
      .string()
      .regex(/^[0-9A-Za-z][A-Za-z0-9\-_]*/)
      .min(1)
      .max(100),
    addonName: z.string(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeAddonResponseSchema,
})

export const deleteClustersNameAddonsAddonNameHandler = defineHandler({
  param: z.object({
    name: z
      .string()
      .regex(/^[0-9A-Za-z][A-Za-z0-9\-_]*/)
      .min(1)
      .max(100),
    addonName: z.string(),
  }),
  query: z.object({ preserve: z.stringbool().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteAddonResponseSchema,
})

export const getClustersNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeClusterResponseSchema,
})

export const deleteClustersNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteClusterResponseSchema,
})

export const getClustersNameFargateProfilesFargateProfileNameHandler = defineHandler({
  param: z.object({ name: z.string(), fargateProfileName: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeFargateProfileResponseSchema,
})

export const deleteClustersNameFargateProfilesFargateProfileNameHandler = defineHandler({
  param: z.object({ name: z.string(), fargateProfileName: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteFargateProfileResponseSchema,
})

export const getClustersNameNodeGroupsNodegroupNameHandler = defineHandler({
  param: z.object({ name: z.string(), nodegroupName: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeNodegroupResponseSchema,
})

export const deleteClustersNameNodeGroupsNodegroupNameHandler = defineHandler({
  param: z.object({ name: z.string(), nodegroupName: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteNodegroupResponseSchema,
})

export const postClustersNameIdentityProviderConfigsDescribeHandler = defineHandler({
  param: z.object({ name: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    identityProviderConfig: z
      .object({
        type: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The type of the identity provider configuration. The only type available is <code>oidc</code>.',
              }),
          )
          .exactOptional(),
        name: z
          .intersection(
            StringSchema,
            z.any().meta({ description: 'The name of the identity provider configuration.' }),
          )
          .exactOptional(),
      })
      .meta({ description: 'An object representing an identity provider configuration.' }),
  }),
  response: DescribeIdentityProviderConfigResponseSchema,
})

export const getClustersNameUpdatesUpdateIdHandler = defineHandler({
  param: z.object({ name: z.string(), updateId: z.string() }),
  query: z.object({
    nodegroupName: z.string().exactOptional(),
    addonName: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeUpdateResponseSchema,
})

export const postClustersNameIdentityProviderConfigsDisassociateHandler = defineHandler({
  param: z.object({ name: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    identityProviderConfig: z
      .object({
        type: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The type of the identity provider configuration. The only type available is <code>oidc</code>.',
              }),
          )
          .exactOptional(),
        name: z
          .intersection(
            StringSchema,
            z.any().meta({ description: 'The name of the identity provider configuration.' }),
          )
          .exactOptional(),
      })
      .meta({ description: 'An object representing an identity provider configuration.' }),
    clientRequestToken: z
      .string()
      .meta({
        description:
          'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
      })
      .exactOptional(),
  }),
  response: DisassociateIdentityProviderConfigResponseSchema,
})

export const getClustersNameIdentityProviderConfigsHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListIdentityProviderConfigsResponseSchema,
})

export const getClustersNameUpdatesHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    nodegroupName: z.string().exactOptional(),
    addonName: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListUpdatesResponseSchema,
})

export const postClustersNameUpdatesHandler = defineHandler({
  param: z.object({ name: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    version: z
      .string()
      .meta({ description: 'The desired Kubernetes version following a successful update.' }),
    clientRequestToken: z
      .string()
      .meta({
        description:
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
      })
      .exactOptional(),
  }),
  response: UpdateClusterVersionResponseSchema,
})

export const postClustersNameAddonsAddonNameUpdateHandler = defineHandler({
  param: z.object({
    name: z
      .string()
      .regex(/^[0-9A-Za-z][A-Za-z0-9\-_]*/)
      .min(1)
      .max(100),
    addonName: z.string(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    addonVersion: z
      .string()
      .meta({
        description:
          'The version of the add-on. The version must match one of the versions returned by <a href="https://docs.aws.amazon.com/eks/latest/APIReference/API_DescribeAddonVersions.html"> <code>DescribeAddonVersions</code> </a>.',
      })
      .exactOptional(),
    serviceAccountRoleArn: z
      .string()
      .min(1)
      .max(255)
      .meta({
        description:
          '<p>The Amazon Resource Name (ARN) of an existing IAM role to bind to the add-on\'s service account. The role must be assigned the IAM permissions required by the add-on. If you don\'t specify an existing IAM role, then the add-on uses the permissions assigned to the node IAM role. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/create-node-role.html">Amazon EKS node IAM role</a> in the <i>Amazon EKS User Guide</i>.</p> <note> <p>To specify an existing IAM role, you must have an IAM OpenID Connect (OIDC) provider created for your cluster. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/enable-iam-roles-for-service-accounts.html">Enabling IAM roles for service accounts on your cluster</a> in the <i>Amazon EKS User Guide</i>.</p> </note>',
      })
      .exactOptional(),
    resolveConflicts: z
      .enum(['OVERWRITE', 'NONE', 'PRESERVE'])
      .meta({
        description:
          "<p>How to resolve field value conflicts for an Amazon EKS add-on if you've changed a value from the Amazon EKS default value. Conflicts are handled based on the option you choose:</p> <ul> <li> <p> <b>None</b> – Amazon EKS doesn't change the value. The update might fail.</p> </li> <li> <p> <b>Overwrite</b> – Amazon EKS overwrites the changed value back to the Amazon EKS default value.</p> </li> <li> <p> <b>Preserve</b> – Amazon EKS preserves the value. If you choose this option, we recommend that you test any field and value changes on a non-production cluster before updating the add-on on your production cluster.</p> </li> </ul>",
      })
      .exactOptional(),
    clientRequestToken: z
      .string()
      .meta({
        description:
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
      })
      .exactOptional(),
    configurationValues: z
      .string()
      .meta({
        description:
          'The set of configuration values for the add-on that\'s created. The values that you provide are validated against the schema in <a href="https://docs.aws.amazon.com/eks/latest/APIReference/API_DescribeAddonConfiguration.html">DescribeAddonConfiguration</a>.',
      })
      .exactOptional(),
  }),
  response: UpdateAddonResponseSchema,
})

export const postClustersNameUpdateConfigHandler = defineHandler({
  param: z.object({ name: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    resourcesVpcConfig: z
      .object({
        subnetIds: z
          .intersection(
            StringListSchema,
            z
              .any()
              .meta({
                description:
                  'Specify subnets for your Amazon EKS nodes. Amazon EKS creates cross-account elastic network interfaces in these subnets to allow communication between your nodes and the Kubernetes control plane.',
              }),
          )
          .exactOptional(),
        securityGroupIds: z
          .intersection(
            StringListSchema,
            z
              .any()
              .meta({
                description:
                  'Specify one or more security groups for the cross-account elastic network interfaces that Amazon EKS creates to use that allow communication between your nodes and the Kubernetes control plane. If you don\'t specify any security groups, then familiarize yourself with the difference between Amazon EKS defaults for clusters deployed with Kubernetes. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/sec-group-reqs.html">Amazon EKS security group considerations</a> in the <i> <i>Amazon EKS User Guide</i> </i>.',
              }),
          )
          .exactOptional(),
        endpointPublicAccess: z
          .intersection(
            BoxedBooleanSchema,
            z
              .any()
              .meta({
                description:
                  'Set this value to <code>false</code> to disable public access to your cluster\'s Kubernetes API server endpoint. If you disable public access, your cluster\'s Kubernetes API server can only receive requests from within the cluster VPC. The default value for this parameter is <code>true</code>, which enables public access for your Kubernetes API server. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/cluster-endpoint.html">Amazon EKS cluster endpoint access control</a> in the <i> <i>Amazon EKS User Guide</i> </i>.',
              }),
          )
          .exactOptional(),
        endpointPrivateAccess: z
          .intersection(
            BoxedBooleanSchema,
            z
              .any()
              .meta({
                description:
                  'Set this value to <code>true</code> to enable private access for your cluster\'s Kubernetes API server endpoint. If you enable private access, Kubernetes API requests from within your cluster\'s VPC use the private VPC endpoint. The default value for this parameter is <code>false</code>, which disables private access for your Kubernetes API server. If you disable private access and you have nodes or Fargate pods in the cluster, then ensure that <code>publicAccessCidrs</code> includes the necessary CIDR blocks for communication with the nodes or Fargate pods. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/cluster-endpoint.html">Amazon EKS cluster endpoint access control</a> in the <i> <i>Amazon EKS User Guide</i> </i>.',
              }),
          )
          .exactOptional(),
        publicAccessCidrs: z
          .intersection(
            StringListSchema,
            z
              .any()
              .meta({
                description:
                  'The CIDR blocks that are allowed access to your cluster\'s public Kubernetes API server endpoint. Communication to the endpoint from addresses outside of the CIDR blocks that you specify is denied. The default value is <code>0.0.0.0/0</code>. If you\'ve disabled private endpoint access and you have nodes or Fargate pods in the cluster, then ensure that you specify the necessary CIDR blocks. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/cluster-endpoint.html">Amazon EKS cluster endpoint access control</a> in the <i> <i>Amazon EKS User Guide</i> </i>.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'An object representing the VPC configuration to use for an Amazon EKS cluster.',
      })
      .exactOptional(),
    logging: z
      .object({
        clusterLogging: z
          .intersection(
            LogSetupsSchema,
            z
              .any()
              .meta({
                description: 'The cluster control plane logging configuration for your cluster.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'An object representing the logging configuration for resources in your cluster.',
      })
      .exactOptional(),
    clientRequestToken: z
      .string()
      .meta({
        description:
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
      })
      .exactOptional(),
  }),
  response: UpdateClusterConfigResponseSchema,
})

export const postClustersNameNodeGroupsNodegroupNameUpdateConfigHandler = defineHandler({
  param: z.object({ name: z.string(), nodegroupName: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    labels: z
      .object({
        addOrUpdateLabels: z
          .intersection(
            LabelsMapSchema,
            z.any().meta({ description: 'Kubernetes labels to be added or updated.' }),
          )
          .exactOptional(),
        removeLabels: z
          .intersection(
            LabelsKeyListSchema,
            z.any().meta({ description: 'Kubernetes labels to be removed.' }),
          )
          .exactOptional(),
      })
      .meta({
        description: 'An object representing a Kubernetes label change for a managed node group.',
      })
      .exactOptional(),
    taints: z
      .object({
        addOrUpdateTaints: z
          .intersection(
            TaintsListSchema,
            z.any().meta({ description: 'Kubernetes taints to be added or updated.' }),
          )
          .exactOptional(),
        removeTaints: z
          .intersection(
            TaintsListSchema,
            z.any().meta({ description: 'Kubernetes taints to remove.' }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'An object representing the details of an update to a taints payload. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/node-taints-managed-node-groups.html">Node taints on managed node groups</a>.',
      })
      .exactOptional(),
    scalingConfig: z
      .object({
        minSize: z
          .intersection(
            ZeroCapacitySchema,
            z
              .any()
              .meta({
                description:
                  'The minimum number of nodes that the managed node group can scale in to.',
              }),
          )
          .exactOptional(),
        maxSize: z
          .intersection(
            CapacitySchema,
            z
              .any()
              .meta({
                description:
                  'The maximum number of nodes that the managed node group can scale out to. For information about the maximum number that you can specify, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/service-quotas.html">Amazon EKS service quotas</a> in the <i>Amazon EKS User Guide</i>.',
              }),
          )
          .exactOptional(),
        desiredSize: z
          .intersection(
            ZeroCapacitySchema,
            z
              .any()
              .meta({
                description:
                  "<p>The current number of nodes that the managed node group should maintain.</p> <important> <p>If you use Cluster Autoscaler, you shouldn't change the desiredSize value directly, as this can cause the Cluster Autoscaler to suddenly scale up or scale down.</p> </important> <p>Whenever this parameter changes, the number of worker nodes in the node group is updated to the specified size. If this parameter is given a value that is smaller than the current number of running worker nodes, the necessary number of worker nodes are terminated to match the given value. When using CloudFormation, no action occurs if you remove this parameter from your CFN template.</p> <p>This parameter can be different from minSize in some cases, such as when starting with extra hosts for testing. This parameter can also be different when you want to start with an estimated number of needed hosts, but let Cluster Autoscaler reduce the number if there are too many. When Cluster Autoscaler is used, the desiredSize parameter is altered by Cluster Autoscaler (but can be out-of-date for short periods of time). Cluster Autoscaler doesn't scale a managed node group lower than minSize or higher than maxSize.</p>",
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'An object representing the scaling configuration details for the Auto Scaling group that is associated with your node group. When creating a node group, you must specify all or none of the properties. When updating a node group, you can specify any or none of the properties.',
      })
      .exactOptional(),
    updateConfig: z
      .object({
        maxUnavailable: z
          .intersection(
            NonZeroIntegerSchema,
            z
              .any()
              .meta({
                description:
                  'The maximum number of nodes unavailable at once during a version update. Nodes will be updated in parallel. This value or <code>maxUnavailablePercentage</code> is required to have a value.The maximum number is 100.',
              }),
          )
          .exactOptional(),
        maxUnavailablePercentage: z
          .intersection(
            PercentCapacitySchema,
            z
              .any()
              .meta({
                description:
                  'The maximum percentage of nodes unavailable during a version update. This percentage of nodes will be updated in parallel, up to 100 nodes at once. This value or <code>maxUnavailable</code> is required to have a value.',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'The node group update configuration.' })
      .exactOptional(),
    clientRequestToken: z
      .string()
      .meta({
        description:
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
      })
      .exactOptional(),
  }),
  response: UpdateNodegroupConfigResponseSchema,
})

export const postClustersNameNodeGroupsNodegroupNameUpdateVersionHandler = defineHandler({
  param: z.object({ name: z.string(), nodegroupName: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    version: z
      .string()
      .meta({
        description:
          'The Kubernetes version to update to. If no version is specified, then the Kubernetes version of the node group does not change. You can specify the Kubernetes version of the cluster to update the node group to the latest AMI version of the cluster\'s Kubernetes version. If you specify <code>launchTemplate</code>, and your launch template uses a custom AMI, then don\'t specify <code>version</code>, or the node group update will fail. For more information about using launch templates with Amazon EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Launch template support</a> in the <i>Amazon EKS User Guide</i>.',
      })
      .exactOptional(),
    releaseVersion: z
      .string()
      .meta({
        description:
          '<p>The AMI version of the Amazon EKS optimized AMI to use for the update. By default, the latest available AMI version for the node group\'s Kubernetes version is used. For information about Linux versions, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-linux-ami-versions.html">Amazon EKS optimized Amazon Linux AMI versions</a> in the <i>Amazon EKS User Guide</i>. Amazon EKS managed node groups support the November 2022 and later releases of the Windows AMIs. For information about Windows versions, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-ami-versions-windows.html">Amazon EKS optimized Windows AMI versions</a> in the <i>Amazon EKS User Guide</i>.</p> <p>If you specify <code>launchTemplate</code>, and your launch template uses a custom AMI, then don\'t specify <code>releaseVersion</code>, or the node group update will fail. For more information about using launch templates with Amazon EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Launch template support</a> in the <i>Amazon EKS User Guide</i>.</p>',
      })
      .exactOptional(),
    launchTemplate: z
      .object({
        name: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The name of the launch template.</p> <p>You must specify either the launch template name or the launch template ID in the request, but not both.</p>',
              }),
          )
          .exactOptional(),
        version: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  "The version number of the launch template to use. If no version is specified, then the template's default version is used.",
              }),
          )
          .exactOptional(),
        id: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The ID of the launch template.</p> <p>You must specify either the launch template ID or the launch template name in the request, but not both.</p>',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          '<p>An object representing a node group launch template specification. The launch template can\'t include <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateNetworkInterface.html"> <code>SubnetId</code> </a>, <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_IamInstanceProfile.html"> <code>IamInstanceProfile</code> </a>, <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_RequestSpotInstances.html"> <code>RequestSpotInstances</code> </a>, <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_HibernationOptionsRequest.html"> <code>HibernationOptions</code> </a>, or <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_TerminateInstances.html"> <code>TerminateInstances</code> </a>, or the node group deployment or update will fail. For more information about launch templates, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateLaunchTemplate.html"> <code>CreateLaunchTemplate</code> </a> in the Amazon EC2 API Reference. For more information about using launch templates with Amazon EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Launch template support</a> in the <i>Amazon EKS User Guide</i>.</p> <p>You must specify either the launch template ID or the launch template name in the request, but not both.</p>',
      })
      .exactOptional(),
    force: z
      .boolean()
      .meta({
        description:
          "Force the update if the existing node group's pods are unable to be drained due to a pod disruption budget issue. If an update fails because pods could not be drained, you can force the update after it fails to terminate the old node whether or not any pods are running on the node.",
      })
      .exactOptional(),
    clientRequestToken: z
      .string()
      .meta({
        description:
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
      })
      .exactOptional(),
  }),
  response: UpdateNodegroupVersionResponseSchema,
})

export const deleteClusterRegistrationsNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeregisterClusterResponseSchema,
})

export const postClusterRegistrationsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    name: z
      .string()
      .regex(/^[0-9A-Za-z][A-Za-z0-9\-_]*/)
      .min(1)
      .max(100)
      .meta({ description: 'Define a unique name for this cluster for your Region.' }),
    connectorConfig: z
      .object({
        roleArn: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The Amazon Resource Name (ARN) of the role that is authorized to request the connector configuration.',
              }),
          )
          .exactOptional(),
        provider: z
          .intersection(
            ConnectorConfigProviderSchema,
            z.any().meta({ description: 'The cloud provider for the target cluster to connect.' }),
          )
          .exactOptional(),
      })
      .meta({ description: 'The configuration sent to a cluster for configuration.' }),
    clientRequestToken: z
      .string()
      .meta({
        description:
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
      })
      .exactOptional(),
    tags: z
      .record(z.string(), TagValueSchema)
      .meta({
        description:
          'The metadata that you apply to the cluster to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Cluster tags do not propagate to any other resources associated with the cluster.',
      })
      .exactOptional(),
  }),
  response: RegisterClusterResponseSchema,
})

export const getAddonsConfigurationSchemasAddonNameAddonVersionHandler = defineHandler({
  query: z.object({ addonName: z.string(), addonVersion: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeAddonConfigurationResponseSchema,
})

export const getAddonsSupportedVersionsHandler = defineHandler({
  query: z.object({
    kubernetesVersion: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    nextToken: z.string().exactOptional(),
    addonName: z.string().exactOptional(),
    types: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(StringSchema),
      )
      .exactOptional(),
    publishers: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(StringSchema),
      )
      .exactOptional(),
    owners: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(StringSchema),
      )
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeAddonVersionsResponseSchema,
})

export const getTagsResourceArnHandler = defineHandler({
  param: z.object({ resourceArn: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListTagsForResourceResponseSchema,
})

export const postTagsResourceArnHandler = defineHandler({
  param: z.object({ resourceArn: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    tags: z
      .record(z.string(), TagValueSchema)
      .meta({
        description: 'The tags to add to the resource. A tag is an array of key-value pairs.',
      }),
  }),
  response: TagResourceResponseSchema,
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  param: z.object({ resourceArn: z.string() }),
  query: z.object({
    tagKeys: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(TagKeySchema).min(1).max(50),
    ),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: UntagResourceResponseSchema,
})
