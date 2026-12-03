import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const StringSchema = v.string()

export type String = v.InferOutput<typeof StringSchema>

export const UpdateStatusSchema = v.picklist(['InProgress', 'Failed', 'Cancelled', 'Successful'])

export type UpdateStatus = v.InferOutput<typeof UpdateStatusSchema>

export const UpdateTypeSchema = v.picklist([
  'VersionUpdate',
  'EndpointAccessUpdate',
  'LoggingUpdate',
  'ConfigUpdate',
  'AssociateIdentityProviderConfig',
  'DisassociateIdentityProviderConfig',
  'AssociateEncryptionConfig',
  'AddonUpdate',
])

export type UpdateType = v.InferOutput<typeof UpdateTypeSchema>

export const UpdateParamTypeSchema = v.picklist([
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

export type UpdateParamType = v.InferOutput<typeof UpdateParamTypeSchema>

export const UpdateParamSchema = v.pipe(
  v.partial(
    v.object({
      type: v.intersect([
        UpdateParamTypeSchema,
        v.pipe(v.any(), v.description('The keys associated with an update request.')),
      ]),
      value: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The value of the keys submitted as part of an update request.'),
        ),
      ]),
    }),
  ),
  v.description('An object representing the details of an update request.'),
)

export type UpdateParam = v.InferOutput<typeof UpdateParamSchema>

export const UpdateParamsSchema = v.array(UpdateParamSchema)

export type UpdateParams = v.InferOutput<typeof UpdateParamsSchema>

export const TimestampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const ErrorCodeSchema = v.picklist([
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

export type ErrorCode = v.InferOutput<typeof ErrorCodeSchema>

export const StringListSchema = v.array(StringSchema)

export type StringList = v.InferOutput<typeof StringListSchema>

export const ErrorDetailSchema = v.pipe(
  v.partial(
    v.object({
      errorCode: v.intersect([
        ErrorCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A brief description of the error. </p> <ul> <li> <p> <b>SubnetNotFound</b>: We couldn't find one of the subnets associated with the cluster.</p> </li> <li> <p> <b>SecurityGroupNotFound</b>: We couldn't find one of the security groups associated with the cluster.</p> </li> <li> <p> <b>EniLimitReached</b>: You have reached the elastic network interface limit for your account.</p> </li> <li> <p> <b>IpNotAvailable</b>: A subnet associated with the cluster doesn't have any free IP addresses.</p> </li> <li> <p> <b>AccessDenied</b>: You don't have permissions to perform the specified operation.</p> </li> <li> <p> <b>OperationNotPermitted</b>: The service role associated with the cluster doesn't have the required access permissions for Amazon EKS.</p> </li> <li> <p> <b>VpcIdNotFound</b>: We couldn't find the VPC associated with the cluster.</p> </li> </ul>",
          ),
        ),
      ]),
      errorMessage: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A more complete description of the error.')),
      ]),
      resourceIds: v.intersect([
        StringListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional field that contains the resource IDs associated with the error.',
          ),
        ),
      ]),
    }),
  ),
  v.description('An object representing an error when an asynchronous operation fails.'),
)

export type ErrorDetail = v.InferOutput<typeof ErrorDetailSchema>

export const ErrorDetailsSchema = v.array(ErrorDetailSchema)

export type ErrorDetails = v.InferOutput<typeof ErrorDetailsSchema>

export const UpdateSchema = v.pipe(
  v.partial(
    v.object({
      id: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A UUID that is used to track the update.')),
      ]),
      status: v.intersect([
        UpdateStatusSchema,
        v.pipe(v.any(), v.description('The current status of the update.')),
      ]),
      type: v.intersect([
        UpdateTypeSchema,
        v.pipe(v.any(), v.description('The type of the update.')),
      ]),
      params: v.intersect([
        UpdateParamsSchema,
        v.pipe(
          v.any(),
          v.description('A key-value map that contains the parameters associated with the update.'),
        ),
      ]),
      createdAt: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The Unix epoch timestamp in seconds for when the update was created.'),
        ),
      ]),
      errors: v.intersect([
        ErrorDetailsSchema,
        v.pipe(v.any(), v.description('Any errors associated with a <code>Failed</code> update.')),
      ]),
    }),
  ),
  v.description('An object representing an asynchronous update.'),
)

export type Update = v.InferOutput<typeof UpdateSchema>

export const AssociateEncryptionConfigResponseSchema = v.partial(v.object({ update: UpdateSchema }))

export type AssociateEncryptionConfigResponse = v.InferOutput<
  typeof AssociateEncryptionConfigResponseSchema
>

export const ProviderSchema = v.pipe(
  v.partial(
    v.object({
      keyArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Amazon Resource Name (ARN) or alias of the KMS key. The KMS key must be symmetric, created in the same region as the cluster, and if the KMS key was created in a different account, the user must have access to the KMS key. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/key-policy-modifying-external-accounts.html">Allowing Users in Other Accounts to Use a KMS key</a> in the <i>Key Management Service Developer Guide</i>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Identifies the Key Management Service (KMS) key used to encrypt the secrets.'),
)

export type Provider = v.InferOutput<typeof ProviderSchema>

export const EncryptionConfigSchema = v.pipe(
  v.partial(
    v.object({
      resources: v.intersect([
        StringListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the resources to be encrypted. The only supported value is "secrets".',
          ),
        ),
      ]),
      provider: v.intersect([
        ProviderSchema,
        v.pipe(
          v.any(),
          v.description(
            'Key Management Service (KMS) key. Either the ARN or the alias can be used.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The encryption configuration for the cluster.'),
)

export type EncryptionConfig = v.InferOutput<typeof EncryptionConfigSchema>

export const InvalidParameterExceptionSchema = v.any()

export type InvalidParameterException = v.InferOutput<typeof InvalidParameterExceptionSchema>

export const ClientExceptionSchema = v.any()

export type ClientException = v.InferOutput<typeof ClientExceptionSchema>

export const ServerExceptionSchema = v.any()

export type ServerException = v.InferOutput<typeof ServerExceptionSchema>

export const ResourceInUseExceptionSchema = v.any()

export type ResourceInUseException = v.InferOutput<typeof ResourceInUseExceptionSchema>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const InvalidRequestExceptionSchema = v.any()

export type InvalidRequestException = v.InferOutput<typeof InvalidRequestExceptionSchema>

export const TagValueSchema = v.pipe(v.string(), v.maxCodePoints(256))

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagMapSchema = v.record(v.string(), TagValueSchema)

export type TagMap = v.InferOutput<typeof TagMapSchema>

export const AssociateIdentityProviderConfigResponseSchema = v.partial(
  v.object({
    update: UpdateSchema,
    tags: v.intersect([TagMapSchema, v.pipe(v.any(), v.description('The tags for the resource.'))]),
  }),
)

export type AssociateIdentityProviderConfigResponse = v.InferOutput<
  typeof AssociateIdentityProviderConfigResponseSchema
>

export const RequiredClaimsValueSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(253),
)

export type RequiredClaimsValue = v.InferOutput<typeof RequiredClaimsValueSchema>

export const RequiredClaimsMapSchema = v.record(v.string(), RequiredClaimsValueSchema)

export type RequiredClaimsMap = v.InferOutput<typeof RequiredClaimsMapSchema>

export const ClusterNameSchema = v.pipe(
  v.string(),
  v.regex(/^[0-9A-Za-z][A-Za-z0-9\-_]*/),
  v.minCodePoints(1),
  v.maxCodePoints(100),
)

export type ClusterName = v.InferOutput<typeof ClusterNameSchema>

export const AddonStatusSchema = v.picklist([
  'CREATING',
  'ACTIVE',
  'CREATE_FAILED',
  'UPDATING',
  'DELETING',
  'DELETE_FAILED',
  'DEGRADED',
  'UPDATE_FAILED',
])

export type AddonStatus = v.InferOutput<typeof AddonStatusSchema>

export const AddonIssueCodeSchema = v.picklist([
  'AccessDenied',
  'InternalFailure',
  'ClusterUnreachable',
  'InsufficientNumberOfReplicas',
  'ConfigurationConflict',
  'AdmissionRequestDenied',
  'UnsupportedAddonModification',
  'K8sResourceNotFound',
])

export type AddonIssueCode = v.InferOutput<typeof AddonIssueCodeSchema>

export const AddonIssueSchema = v.pipe(
  v.partial(
    v.object({
      code: v.intersect([
        AddonIssueCodeSchema,
        v.pipe(v.any(), v.description('A code that describes the type of issue.')),
      ]),
      message: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('A message that provides details about the issue and what might cause it.'),
        ),
      ]),
      resourceIds: v.intersect([
        StringListSchema,
        v.pipe(v.any(), v.description('The resource IDs of the issue.')),
      ]),
    }),
  ),
  v.description('An issue related to an add-on.'),
)

export type AddonIssue = v.InferOutput<typeof AddonIssueSchema>

export const AddonIssueListSchema = v.array(AddonIssueSchema)

export type AddonIssueList = v.InferOutput<typeof AddonIssueListSchema>

export const AddonHealthSchema = v.pipe(
  v.partial(
    v.object({
      issues: v.intersect([
        AddonIssueListSchema,
        v.pipe(v.any(), v.description('An object representing the health issues for an add-on.')),
      ]),
    }),
  ),
  v.description('The health of the add-on.'),
)

export type AddonHealth = v.InferOutput<typeof AddonHealthSchema>

export const MarketplaceInformationSchema = v.pipe(
  v.partial(
    v.object({
      productId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The product ID from the Amazon Web Services Marketplace.')),
      ]),
      productUrl: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The product URL from the Amazon Web Services Marketplace.')),
      ]),
    }),
  ),
  v.description('Information about an Amazon EKS add-on from the Amazon Web Services Marketplace.'),
)

export type MarketplaceInformation = v.InferOutput<typeof MarketplaceInformationSchema>

export const AddonSchema = v.pipe(
  v.partial(
    v.object({
      addonName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the add-on.')),
      ]),
      clusterName: v.intersect([
        ClusterNameSchema,
        v.pipe(v.any(), v.description('The name of the cluster.')),
      ]),
      status: v.intersect([
        AddonStatusSchema,
        v.pipe(v.any(), v.description('The status of the add-on.')),
      ]),
      addonVersion: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The version of the add-on.')),
      ]),
      health: v.intersect([
        AddonHealthSchema,
        v.pipe(v.any(), v.description('An object that represents the health of the add-on.')),
      ]),
      addonArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the add-on.')),
      ]),
      createdAt: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The date and time that the add-on was created.')),
      ]),
      modifiedAt: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The date and time that the add-on was last modified.')),
      ]),
      serviceAccountRoleArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The Amazon Resource Name (ARN) of the IAM role that's bound to the Kubernetes service account that the add-on uses.",
          ),
        ),
      ]),
      tags: v.intersect([
        TagMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'The metadata that you apply to the add-on to assist with categorization and organization. Each tag consists of a key and an optional value. You define both. Add-on tags do not propagate to any other resources associated with the cluster. ',
          ),
        ),
      ]),
      publisher: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The publisher of the add-on.')),
      ]),
      owner: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The owner of the add-on.')),
      ]),
      marketplaceInformation: v.intersect([
        MarketplaceInformationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about an Amazon EKS add-on from the Amazon Web Services Marketplace.',
          ),
        ),
      ]),
      configurationValues: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The configuration values that you provided.')),
      ]),
    }),
  ),
  v.description(
    'An Amazon EKS add-on. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-add-ons.html">Amazon EKS add-ons</a> in the <i>Amazon EKS User Guide</i>.',
  ),
)

export type Addon = v.InferOutput<typeof AddonSchema>

export const CreateAddonResponseSchema = v.partial(v.object({ addon: AddonSchema }))

export type CreateAddonResponse = v.InferOutput<typeof CreateAddonResponseSchema>

export const BooleanSchema = v.boolean()

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const VpcConfigResponseSchema = v.pipe(
  v.partial(
    v.object({
      subnetIds: v.intersect([
        StringListSchema,
        v.pipe(v.any(), v.description('The subnets associated with your cluster.')),
      ]),
      securityGroupIds: v.intersect([
        StringListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The security groups associated with the cross-account elastic network interfaces that are used to allow communication between your nodes and the Kubernetes control plane.',
          ),
        ),
      ]),
      clusterSecurityGroupId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The cluster security group that was created by Amazon EKS for the cluster. Managed node groups use this security group for control-plane-to-data-plane communication.',
          ),
        ),
      ]),
      vpcId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The VPC associated with your cluster.')),
      ]),
      endpointPublicAccess: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            "This parameter indicates whether the Amazon EKS public API server endpoint is enabled. If the Amazon EKS public API server endpoint is disabled, your cluster's Kubernetes API server can only receive requests that originate from within the cluster VPC.",
          ),
        ),
      ]),
      endpointPrivateAccess: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'This parameter indicates whether the Amazon EKS private API server endpoint is enabled. If the Amazon EKS private API server endpoint is enabled, Kubernetes API requests that originate from within your cluster\'s VPC use the private VPC endpoint instead of traversing the internet. If this value is disabled and you have nodes or Fargate pods in the cluster, then ensure that <code>publicAccessCidrs</code> includes the necessary CIDR blocks for communication with the nodes or Fargate pods. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/cluster-endpoint.html">Amazon EKS cluster endpoint access control</a> in the <i> <i>Amazon EKS User Guide</i> </i>.',
          ),
        ),
      ]),
      publicAccessCidrs: v.intersect([
        StringListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The CIDR blocks that are allowed access to your cluster\'s public Kubernetes API server endpoint. Communication to the endpoint from addresses outside of the listed CIDR blocks is denied. The default value is <code>0.0.0.0/0</code>. If you\'ve disabled private endpoint access and you have nodes or Fargate pods in the cluster, then ensure that the necessary CIDR blocks are listed. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/cluster-endpoint.html">Amazon EKS cluster endpoint access control</a> in the <i> <i>Amazon EKS User Guide</i> </i>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('An object representing an Amazon EKS cluster VPC configuration response.'),
)

export type VpcConfigResponse = v.InferOutput<typeof VpcConfigResponseSchema>

export const IpFamilySchema = v.picklist(['ipv4', 'ipv6'])

export type IpFamily = v.InferOutput<typeof IpFamilySchema>

export const KubernetesNetworkConfigResponseSchema = v.pipe(
  v.partial(
    v.object({
      serviceIpv4Cidr: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The CIDR block that Kubernetes pod and service IP addresses are assigned from. Kubernetes assigns addresses from an IPv4 CIDR block assigned to a subnet that the node is in. If you didn't specify a CIDR block when you created the cluster, then Kubernetes assigns addresses from either the <code>10.100.0.0/16</code> or <code>172.20.0.0/16</code> CIDR blocks. If this was specified, then it was specified when the cluster was created and it can't be changed.",
          ),
        ),
      ]),
      serviceIpv6Cidr: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The CIDR block that Kubernetes pod and service IP addresses are assigned from if you created a 1.21 or later cluster with version 1.10.1 or later of the Amazon VPC CNI add-on and specified <code>ipv6</code> for <b>ipFamily</b> when you created the cluster. Kubernetes assigns service addresses from the unique local address range (<code>fc00::/7</code>) because you can't specify a custom IPv6 CIDR block when you create the cluster.",
          ),
        ),
      ]),
      ipFamily: v.intersect([
        IpFamilySchema,
        v.pipe(
          v.any(),
          v.description(
            'The IP family used to assign Kubernetes pod and service IP addresses. The IP family is always <code>ipv4</code>, unless you have a <code>1.21</code> or later cluster running version 1.10.1 or later of the Amazon VPC CNI add-on and specified <code>ipv6</code> when you created the cluster. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The Kubernetes network configuration for the cluster. The response contains a value for <b>serviceIpv6Cidr</b> or <b>serviceIpv4Cidr</b>, but not both. ',
  ),
)

export type KubernetesNetworkConfigResponse = v.InferOutput<
  typeof KubernetesNetworkConfigResponseSchema
>

export const LogTypeSchema = v.picklist([
  'api',
  'audit',
  'authenticator',
  'controllerManager',
  'scheduler',
])

export type LogType = v.InferOutput<typeof LogTypeSchema>

export const LogTypesSchema = v.array(LogTypeSchema)

export type LogTypes = v.InferOutput<typeof LogTypesSchema>

export const BoxedBooleanSchema = v.boolean()

export type BoxedBoolean = v.InferOutput<typeof BoxedBooleanSchema>

export const LogSetupSchema = v.pipe(
  v.partial(
    v.object({
      types: v.intersect([
        LogTypesSchema,
        v.pipe(v.any(), v.description('The available cluster control plane log types.')),
      ]),
      enabled: v.intersect([
        BoxedBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            "If a log type is enabled, that log type exports its control plane logs to CloudWatch Logs. If a log type isn't enabled, that log type doesn't export its control plane logs. Each individual log type can be enabled or disabled independently.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'An object representing the enabled or disabled Kubernetes control plane logs for your cluster.',
  ),
)

export type LogSetup = v.InferOutput<typeof LogSetupSchema>

export const LogSetupsSchema = v.array(LogSetupSchema)

export type LogSetups = v.InferOutput<typeof LogSetupsSchema>

export const LoggingSchema = v.pipe(
  v.partial(
    v.object({
      clusterLogging: v.intersect([
        LogSetupsSchema,
        v.pipe(
          v.any(),
          v.description('The cluster control plane logging configuration for your cluster.'),
        ),
      ]),
    }),
  ),
  v.description('An object representing the logging configuration for resources in your cluster.'),
)

export type Logging = v.InferOutput<typeof LoggingSchema>

export const OIDCSchema = v.pipe(
  v.partial(
    v.object({
      issuer: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The issuer URL for the OIDC identity provider.')),
      ]),
    }),
  ),
  v.description(
    'An object representing the <a href="https://openid.net/connect/">OpenID Connect</a> (OIDC) identity provider information for the cluster.',
  ),
)

export type OIDC = v.InferOutput<typeof OIDCSchema>

export const IdentitySchema = v.pipe(
  v.partial(
    v.object({
      oidc: v.intersect([
        OIDCSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object representing the <a href="https://openid.net/connect/">OpenID Connect</a> identity provider information.',
          ),
        ),
      ]),
    }),
  ),
  v.description('An object representing an identity provider.'),
)

export type Identity = v.InferOutput<typeof IdentitySchema>

export const ClusterStatusSchema = v.picklist([
  'CREATING',
  'ACTIVE',
  'DELETING',
  'FAILED',
  'UPDATING',
  'PENDING',
])

export type ClusterStatus = v.InferOutput<typeof ClusterStatusSchema>

export const CertificateSchema = v.pipe(
  v.partial(
    v.object({
      data: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Base64-encoded certificate data required to communicate with your cluster. Add this to the <code>certificate-authority-data</code> section of the <code>kubeconfig</code> file for your cluster.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'An object representing the <code>certificate-authority-data</code> for your cluster.',
  ),
)

export type Certificate = v.InferOutput<typeof CertificateSchema>

export const EncryptionConfigListSchema = v.pipe(v.array(EncryptionConfigSchema), v.maxLength(1))

export type EncryptionConfigList = v.InferOutput<typeof EncryptionConfigListSchema>

export const ConnectorConfigResponseSchema = v.pipe(
  v.partial(
    v.object({
      activationId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('A unique ID associated with the cluster for registration purposes.'),
        ),
      ]),
      activationCode: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('A unique code associated with the cluster for registration purposes.'),
        ),
      ]),
      activationExpiry: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            "The expiration time of the connected cluster. The cluster's YAML file must be applied through the native provider.",
          ),
        ),
      ]),
      provider: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description("The cluster's cloud service provider.")),
      ]),
      roleArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the role to communicate with services from the connected Kubernetes cluster.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The full description of your connected cluster.'),
)

export type ConnectorConfigResponse = v.InferOutput<typeof ConnectorConfigResponseSchema>

export const ClusterIssueCodeSchema = v.picklist([
  'AccessDenied',
  'ClusterUnreachable',
  'ConfigurationConflict',
  'InternalFailure',
  'ResourceLimitExceeded',
  'ResourceNotFound',
])

export type ClusterIssueCode = v.InferOutput<typeof ClusterIssueCodeSchema>

export const ClusterIssueSchema = v.pipe(
  v.partial(
    v.object({
      code: v.intersect([
        ClusterIssueCodeSchema,
        v.pipe(v.any(), v.description('The error code of the issue.')),
      ]),
      message: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A description of the issue.')),
      ]),
      resourceIds: v.intersect([
        StringListSchema,
        v.pipe(v.any(), v.description('The resource IDs that the issue relates to.')),
      ]),
    }),
  ),
  v.description(
    "An issue with your local Amazon EKS cluster on an Amazon Web Services Outpost. You can't use this API with an Amazon EKS cluster on the Amazon Web Services cloud.",
  ),
)

export type ClusterIssue = v.InferOutput<typeof ClusterIssueSchema>

export const ClusterIssueListSchema = v.array(ClusterIssueSchema)

export type ClusterIssueList = v.InferOutput<typeof ClusterIssueListSchema>

export const ClusterHealthSchema = v.pipe(
  v.partial(
    v.object({
      issues: v.intersect([
        ClusterIssueListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object representing the health issues of your local Amazon EKS cluster on an Amazon Web Services Outpost.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "An object representing the health of your local Amazon EKS cluster on an Amazon Web Services Outpost. You can't use this API with an Amazon EKS cluster on the Amazon Web Services cloud. ",
  ),
)

export type ClusterHealth = v.InferOutput<typeof ClusterHealthSchema>

export const ControlPlanePlacementResponseSchema = v.pipe(
  v.partial(
    v.object({
      groupName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the placement group for the Kubernetes control plane instances.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The placement configuration for all the control plane instances of your local Amazon EKS cluster on an Amazon Web Services Outpost. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-outposts-capacity-considerations.html">Capacity considerations</a> in the <i>Amazon EKS User Guide</i>.',
  ),
)

export type ControlPlanePlacementResponse = v.InferOutput<
  typeof ControlPlanePlacementResponseSchema
>

export const OutpostConfigResponseSchema = v.pipe(
  v.object({
    outpostArns: v.intersect([
      StringListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the Outpost that you specified for use with your local Amazon EKS cluster on Outposts.',
        ),
      ),
    ]),
    controlPlaneInstanceType: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon EC2 instance type used for the control plane. The instance type is the same for all control plane instances.',
        ),
      ),
    ]),
    controlPlanePlacement: v.optional(
      v.intersect([
        ControlPlanePlacementResponseSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object representing the placement configuration for all the control plane instances of your local Amazon EKS cluster on an Amazon Web Services Outpost. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-outposts-capacity-considerations.html">Capacity considerations</a> in the <i>Amazon EKS User Guide</i>.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    "An object representing the configuration of your local Amazon EKS cluster on an Amazon Web Services Outpost. This API isn't available for Amazon EKS clusters on the Amazon Web Services cloud.",
  ),
)

export type OutpostConfigResponse = v.InferOutput<typeof OutpostConfigResponseSchema>

export const ClusterSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([StringSchema, v.pipe(v.any(), v.description('The name of the cluster.'))]),
      arn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the cluster.')),
      ]),
      createdAt: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The Unix epoch timestamp in seconds for when the cluster was created.'),
        ),
      ]),
      version: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Kubernetes server version for the cluster.')),
      ]),
      endpoint: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The endpoint for your Kubernetes API server.')),
      ]),
      roleArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the IAM role that provides permissions for the Kubernetes control plane to make calls to Amazon Web Services API operations on your behalf.',
          ),
        ),
      ]),
      resourcesVpcConfig: v.intersect([
        VpcConfigResponseSchema,
        v.pipe(
          v.any(),
          v.description(
            'The VPC configuration used by the cluster control plane. Amazon EKS VPC resources have specific requirements to work properly with Kubernetes. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/network_reqs.html">Cluster VPC Considerations</a> and <a href="https://docs.aws.amazon.com/eks/latest/userguide/sec-group-reqs.html">Cluster Security Group Considerations</a> in the <i>Amazon EKS User Guide</i>.',
          ),
        ),
      ]),
      kubernetesNetworkConfig: v.intersect([
        KubernetesNetworkConfigResponseSchema,
        v.pipe(v.any(), v.description('The Kubernetes network configuration for the cluster.')),
      ]),
      logging: v.intersect([
        LoggingSchema,
        v.pipe(v.any(), v.description('The logging configuration for your cluster.')),
      ]),
      identity: v.intersect([
        IdentitySchema,
        v.pipe(v.any(), v.description('The identity provider information for the cluster.')),
      ]),
      status: v.intersect([
        ClusterStatusSchema,
        v.pipe(v.any(), v.description('The current status of the cluster.')),
      ]),
      certificateAuthority: v.intersect([
        CertificateSchema,
        v.pipe(
          v.any(),
          v.description('The <code>certificate-authority-data</code> for your cluster.'),
        ),
      ]),
      clientRequestToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
          ),
        ),
      ]),
      platformVersion: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The platform version of your Amazon EKS cluster. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/platform-versions.html">Platform Versions</a> in the <i> <i>Amazon EKS User Guide</i> </i>.',
          ),
        ),
      ]),
      tags: v.intersect([
        TagMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'The metadata that you apply to the cluster to assist with categorization and organization. Each tag consists of a key and an optional value. You define both. Cluster tags do not propagate to any other resources associated with the cluster.',
          ),
        ),
      ]),
      encryptionConfig: v.intersect([
        EncryptionConfigListSchema,
        v.pipe(v.any(), v.description('The encryption configuration for the cluster.')),
      ]),
      connectorConfig: v.intersect([
        ConnectorConfigResponseSchema,
        v.pipe(
          v.any(),
          v.description('The configuration used to connect to a cluster for registration.'),
        ),
      ]),
      id: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The ID of your local Amazon EKS cluster on an Amazon Web Services Outpost. This property isn't available for an Amazon EKS cluster on the Amazon Web Services cloud.",
          ),
        ),
      ]),
      health: v.intersect([
        ClusterHealthSchema,
        v.pipe(
          v.any(),
          v.description(
            "An object representing the health of your local Amazon EKS cluster on an Amazon Web Services Outpost. This object isn't available for clusters on the Amazon Web Services cloud.",
          ),
        ),
      ]),
      outpostConfig: v.intersect([
        OutpostConfigResponseSchema,
        v.pipe(
          v.any(),
          v.description(
            "An object representing the configuration of your local Amazon EKS cluster on an Amazon Web Services Outpost. This object isn't available for clusters on the Amazon Web Services cloud.",
          ),
        ),
      ]),
    }),
  ),
  v.description('An object representing an Amazon EKS cluster.'),
)

export type Cluster = v.InferOutput<typeof ClusterSchema>

export const CreateClusterResponseSchema = v.pipe(
  v.partial(
    v.object({
      cluster: v.intersect([
        ClusterSchema,
        v.pipe(v.any(), v.description('The full description of your new cluster.')),
      ]),
    }),
  ),
  v.metadata({ examples: [{}] }),
)

export type CreateClusterResponse = v.InferOutput<typeof CreateClusterResponseSchema>

export const ControlPlanePlacementRequestSchema = v.pipe(
  v.partial(
    v.object({
      groupName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The name of the placement group for the Kubernetes control plane instances. This setting can't be changed after cluster creation. ",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The placement configuration for all the control plane instances of your local Amazon EKS cluster on an Amazon Web Services Outpost. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-outposts-capacity-considerations.html">Capacity considerations</a> in the <i>Amazon EKS User Guide</i> ',
  ),
)

export type ControlPlanePlacementRequest = v.InferOutput<typeof ControlPlanePlacementRequestSchema>

export const ResourceLimitExceededExceptionSchema = v.any()

export type ResourceLimitExceededException = v.InferOutput<
  typeof ResourceLimitExceededExceptionSchema
>

export const ServiceUnavailableExceptionSchema = v.any()

export type ServiceUnavailableException = v.InferOutput<typeof ServiceUnavailableExceptionSchema>

export const UnsupportedAvailabilityZoneExceptionSchema = v.any()

export type UnsupportedAvailabilityZoneException = v.InferOutput<
  typeof UnsupportedAvailabilityZoneExceptionSchema
>

export const FargateProfileLabelSchema = v.record(v.string(), StringSchema)

export type FargateProfileLabel = v.InferOutput<typeof FargateProfileLabelSchema>

export const FargateProfileSelectorSchema = v.pipe(
  v.partial(
    v.object({
      namespace: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Kubernetes namespace that the selector should match.')),
      ]),
      labels: v.intersect([
        FargateProfileLabelSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Kubernetes labels that the selector should match. A pod must contain all of the labels that are specified in the selector for it to be considered a match.',
          ),
        ),
      ]),
    }),
  ),
  v.description('An object representing an Fargate profile selector.'),
)

export type FargateProfileSelector = v.InferOutput<typeof FargateProfileSelectorSchema>

export const FargateProfileSelectorsSchema = v.array(FargateProfileSelectorSchema)

export type FargateProfileSelectors = v.InferOutput<typeof FargateProfileSelectorsSchema>

export const FargateProfileStatusSchema = v.picklist([
  'CREATING',
  'ACTIVE',
  'DELETING',
  'CREATE_FAILED',
  'DELETE_FAILED',
])

export type FargateProfileStatus = v.InferOutput<typeof FargateProfileStatusSchema>

export const FargateProfileSchema = v.pipe(
  v.partial(
    v.object({
      fargateProfileName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the Fargate profile.')),
      ]),
      fargateProfileArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The full Amazon Resource Name (ARN) of the Fargate profile.'),
        ),
      ]),
      clusterName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The name of the Amazon EKS cluster that the Fargate profile belongs to.'),
        ),
      ]),
      createdAt: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Unix epoch timestamp in seconds for when the Fargate profile was created.',
          ),
        ),
      ]),
      podExecutionRoleArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the pod execution role to use for pods that match the selectors in the Fargate profile. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/pod-execution-role.html">Pod Execution Role</a> in the <i>Amazon EKS User Guide</i>.',
          ),
        ),
      ]),
      subnets: v.intersect([
        StringListSchema,
        v.pipe(v.any(), v.description('The IDs of subnets to launch pods into.')),
      ]),
      selectors: v.intersect([
        FargateProfileSelectorsSchema,
        v.pipe(
          v.any(),
          v.description('The selectors to match for pods to use this Fargate profile.'),
        ),
      ]),
      status: v.intersect([
        FargateProfileStatusSchema,
        v.pipe(v.any(), v.description('The current status of the Fargate profile.')),
      ]),
      tags: v.intersect([
        TagMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'The metadata applied to the Fargate profile to assist with categorization and organization. Each tag consists of a key and an optional value. You define both. Fargate profile tags do not propagate to any other resources associated with the Fargate profile, such as the pods that are scheduled with it.',
          ),
        ),
      ]),
    }),
  ),
  v.description('An object representing an Fargate profile.'),
)

export type FargateProfile = v.InferOutput<typeof FargateProfileSchema>

export const CreateFargateProfileResponseSchema = v.partial(
  v.object({
    fargateProfile: v.intersect([
      FargateProfileSchema,
      v.pipe(v.any(), v.description('The full description of your new Fargate profile.')),
    ]),
  }),
)

export type CreateFargateProfileResponse = v.InferOutput<typeof CreateFargateProfileResponseSchema>

export const NodegroupStatusSchema = v.picklist([
  'CREATING',
  'ACTIVE',
  'UPDATING',
  'DELETING',
  'CREATE_FAILED',
  'DELETE_FAILED',
  'DEGRADED',
])

export type NodegroupStatus = v.InferOutput<typeof NodegroupStatusSchema>

export const CapacityTypesSchema = v.picklist(['ON_DEMAND', 'SPOT'])

export type CapacityTypes = v.InferOutput<typeof CapacityTypesSchema>

export const ZeroCapacitySchema = v.pipe(v.number(), v.integer(), v.minValue(0))

export type ZeroCapacity = v.InferOutput<typeof ZeroCapacitySchema>

export const CapacitySchema = v.pipe(v.number(), v.integer(), v.minValue(1))

export type Capacity = v.InferOutput<typeof CapacitySchema>

export const NodegroupScalingConfigSchema = v.pipe(
  v.partial(
    v.object({
      minSize: v.intersect([
        ZeroCapacitySchema,
        v.pipe(
          v.any(),
          v.description('The minimum number of nodes that the managed node group can scale in to.'),
        ),
      ]),
      maxSize: v.intersect([
        CapacitySchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of nodes that the managed node group can scale out to. For information about the maximum number that you can specify, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/service-quotas.html">Amazon EKS service quotas</a> in the <i>Amazon EKS User Guide</i>.',
          ),
        ),
      ]),
      desiredSize: v.intersect([
        ZeroCapacitySchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The current number of nodes that the managed node group should maintain.</p> <important> <p>If you use Cluster Autoscaler, you shouldn't change the desiredSize value directly, as this can cause the Cluster Autoscaler to suddenly scale up or scale down.</p> </important> <p>Whenever this parameter changes, the number of worker nodes in the node group is updated to the specified size. If this parameter is given a value that is smaller than the current number of running worker nodes, the necessary number of worker nodes are terminated to match the given value. When using CloudFormation, no action occurs if you remove this parameter from your CFN template.</p> <p>This parameter can be different from minSize in some cases, such as when starting with extra hosts for testing. This parameter can also be different when you want to start with an estimated number of needed hosts, but let Cluster Autoscaler reduce the number if there are too many. When Cluster Autoscaler is used, the desiredSize parameter is altered by Cluster Autoscaler (but can be out-of-date for short periods of time). Cluster Autoscaler doesn't scale a managed node group lower than minSize or higher than maxSize.</p>",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'An object representing the scaling configuration details for the Auto Scaling group that is associated with your node group. When creating a node group, you must specify all or none of the properties. When updating a node group, you can specify any or none of the properties.',
  ),
)

export type NodegroupScalingConfig = v.InferOutput<typeof NodegroupScalingConfigSchema>

export const RemoteAccessConfigSchema = v.pipe(
  v.partial(
    v.object({
      ec2SshKey: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon EC2 SSH key name that provides access for SSH communication with the nodes in the managed node group. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-key-pairs.html">Amazon EC2 key pairs and Linux instances</a> in the <i>Amazon Elastic Compute Cloud User Guide for Linux Instances</i>. For Windows, an Amazon EC2 SSH key is used to obtain the RDP password. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/ec2-key-pairs.html">Amazon EC2 key pairs and Windows instances</a> in the <i>Amazon Elastic Compute Cloud User Guide for Windows Instances</i>.',
          ),
        ),
      ]),
      sourceSecurityGroups: v.intersect([
        StringListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The security group IDs that are allowed SSH access (port 22) to the nodes. For Windows, the port is 3389. If you specify an Amazon EC2 SSH key but don\'t specify a source security group when you create a managed node group, then the port on the nodes is opened to the internet (<code>0.0.0.0/0</code>). For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/VPC_SecurityGroups.html">Security Groups for Your VPC</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'An object representing the remote access configuration for the managed node group.',
  ),
)

export type RemoteAccessConfig = v.InferOutput<typeof RemoteAccessConfigSchema>

export const AMITypesSchema = v.picklist([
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

export type AMITypes = v.InferOutput<typeof AMITypesSchema>

export const LabelValueSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(63))

export type LabelValue = v.InferOutput<typeof LabelValueSchema>

export const LabelsMapSchema = v.record(v.string(), LabelValueSchema)

export type LabelsMap = v.InferOutput<typeof LabelsMapSchema>

export const TaintKeySchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(63))

export type TaintKey = v.InferOutput<typeof TaintKeySchema>

export const TaintValueSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(63))

export type TaintValue = v.InferOutput<typeof TaintValueSchema>

export const TaintEffectSchema = v.picklist(['NO_SCHEDULE', 'NO_EXECUTE', 'PREFER_NO_SCHEDULE'])

export type TaintEffect = v.InferOutput<typeof TaintEffectSchema>

export const TaintSchema = v.pipe(
  v.partial(
    v.object({
      key: v.intersect([TaintKeySchema, v.pipe(v.any(), v.description('The key of the taint.'))]),
      value: v.intersect([
        TaintValueSchema,
        v.pipe(v.any(), v.description('The value of the taint.')),
      ]),
      effect: v.intersect([
        TaintEffectSchema,
        v.pipe(v.any(), v.description('The effect of the taint.')),
      ]),
    }),
  ),
  v.description(
    'A property that allows a node to repel a set of pods. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/node-taints-managed-node-groups.html">Node taints on managed node groups</a>.',
  ),
)

export type Taint = v.InferOutput<typeof TaintSchema>

export const TaintsListSchema = v.array(TaintSchema)

export type TaintsList = v.InferOutput<typeof TaintsListSchema>

export const AutoScalingGroupSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the Auto Scaling group associated with an Amazon EKS managed node group.',
          ),
        ),
      ]),
    }),
  ),
  v.description('An Auto Scaling group that is associated with an Amazon EKS managed node group.'),
)

export type AutoScalingGroup = v.InferOutput<typeof AutoScalingGroupSchema>

export const AutoScalingGroupListSchema = v.array(AutoScalingGroupSchema)

export type AutoScalingGroupList = v.InferOutput<typeof AutoScalingGroupListSchema>

export const NodegroupResourcesSchema = v.pipe(
  v.partial(
    v.object({
      autoScalingGroups: v.intersect([
        AutoScalingGroupListSchema,
        v.pipe(v.any(), v.description('The Auto Scaling groups associated with the node group.')),
      ]),
      remoteAccessSecurityGroup: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The remote access security group associated with the node group. This security group controls SSH access to the nodes.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'An object representing the resources associated with the node group, such as Auto Scaling groups and security groups for remote access.',
  ),
)

export type NodegroupResources = v.InferOutput<typeof NodegroupResourcesSchema>

export const BoxedIntegerSchema = v.pipe(v.number(), v.integer())

export type BoxedInteger = v.InferOutput<typeof BoxedIntegerSchema>

export const NodegroupIssueCodeSchema = v.picklist([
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

export type NodegroupIssueCode = v.InferOutput<typeof NodegroupIssueCodeSchema>

export const IssueSchema = v.pipe(
  v.partial(
    v.object({
      code: v.intersect([
        NodegroupIssueCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A brief description of the error.</p> <ul> <li> <p> <b>AccessDenied</b>: Amazon EKS or one or more of your managed nodes is failing to authenticate or authorize with your Kubernetes cluster API server.</p> </li> <li> <p> <b>AsgInstanceLaunchFailures</b>: Your Auto Scaling group is experiencing failures while attempting to launch instances.</p> </li> <li> <p> <b>AutoScalingGroupNotFound</b>: We couldn't find the Auto Scaling group associated with the managed node group. You may be able to recreate an Auto Scaling group with the same settings to recover.</p> </li> <li> <p> <b>ClusterUnreachable</b>: Amazon EKS or one or more of your managed nodes is unable to to communicate with your Kubernetes cluster API server. This can happen if there are network disruptions or if API servers are timing out processing requests. </p> </li> <li> <p> <b>Ec2LaunchTemplateNotFound</b>: We couldn't find the Amazon EC2 launch template for your managed node group. You may be able to recreate a launch template with the same settings to recover.</p> </li> <li> <p> <b>Ec2LaunchTemplateVersionMismatch</b>: The Amazon EC2 launch template version for your managed node group does not match the version that Amazon EKS created. You may be able to revert to the version that Amazon EKS created to recover.</p> </li> <li> <p> <b>Ec2SecurityGroupDeletionFailure</b>: We could not delete the remote access security group for your managed node group. Remove any dependencies from the security group.</p> </li> <li> <p> <b>Ec2SecurityGroupNotFound</b>: We couldn't find the cluster security group for the cluster. You must recreate your cluster.</p> </li> <li> <p> <b>Ec2SubnetInvalidConfiguration</b>: One or more Amazon EC2 subnets specified for a node group do not automatically assign public IP addresses to instances launched into it. If you want your instances to be assigned a public IP address, then you need to enable the <code>auto-assign public IP address</code> setting for the subnet. See <a href=\"https://docs.aws.amazon.com/vpc/latest/userguide/vpc-ip-addressing.html#subnet-public-ip\">Modifying the public IPv4 addressing attribute for your subnet</a> in the <i>Amazon VPC User Guide</i>.</p> </li> <li> <p> <b>IamInstanceProfileNotFound</b>: We couldn't find the IAM instance profile for your managed node group. You may be able to recreate an instance profile with the same settings to recover.</p> </li> <li> <p> <b>IamNodeRoleNotFound</b>: We couldn't find the IAM role for your managed node group. You may be able to recreate an IAM role with the same settings to recover.</p> </li> <li> <p> <b>InstanceLimitExceeded</b>: Your Amazon Web Services account is unable to launch any more instances of the specified instance type. You may be able to request an Amazon EC2 instance limit increase to recover.</p> </li> <li> <p> <b>InsufficientFreeAddresses</b>: One or more of the subnets associated with your managed node group does not have enough available IP addresses for new nodes.</p> </li> <li> <p> <b>InternalFailure</b>: These errors are usually caused by an Amazon EKS server-side issue.</p> </li> <li> <p> <b>NodeCreationFailure</b>: Your launched instances are unable to register with your Amazon EKS cluster. Common causes of this failure are insufficient <a href=\"https://docs.aws.amazon.com/eks/latest/userguide/create-node-role.html\">node IAM role</a> permissions or lack of outbound internet access for the nodes. </p> </li> </ul>",
          ),
        ),
      ]),
      message: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The error message associated with the issue.')),
      ]),
      resourceIds: v.intersect([
        StringListSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Web Services resources that are afflicted by this issue.'),
        ),
      ]),
    }),
  ),
  v.description('An object representing an issue with an Amazon EKS resource.'),
)

export type Issue = v.InferOutput<typeof IssueSchema>

export const IssueListSchema = v.array(IssueSchema)

export type IssueList = v.InferOutput<typeof IssueListSchema>

export const NodegroupHealthSchema = v.pipe(
  v.partial(
    v.object({
      issues: v.intersect([
        IssueListSchema,
        v.pipe(v.any(), v.description('Any issues that are associated with the node group. ')),
      ]),
    }),
  ),
  v.description('An object representing the health status of the node group.'),
)

export type NodegroupHealth = v.InferOutput<typeof NodegroupHealthSchema>

export const NonZeroIntegerSchema = v.pipe(v.number(), v.integer(), v.minValue(1))

export type NonZeroInteger = v.InferOutput<typeof NonZeroIntegerSchema>

export const PercentCapacitySchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))

export type PercentCapacity = v.InferOutput<typeof PercentCapacitySchema>

export const NodegroupUpdateConfigSchema = v.pipe(
  v.partial(
    v.object({
      maxUnavailable: v.intersect([
        NonZeroIntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of nodes unavailable at once during a version update. Nodes will be updated in parallel. This value or <code>maxUnavailablePercentage</code> is required to have a value.The maximum number is 100.',
          ),
        ),
      ]),
      maxUnavailablePercentage: v.intersect([
        PercentCapacitySchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum percentage of nodes unavailable during a version update. This percentage of nodes will be updated in parallel, up to 100 nodes at once. This value or <code>maxUnavailable</code> is required to have a value.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The node group update configuration.'),
)

export type NodegroupUpdateConfig = v.InferOutput<typeof NodegroupUpdateConfigSchema>

export const LaunchTemplateSpecificationSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of the launch template.</p> <p>You must specify either the launch template name or the launch template ID in the request, but not both.</p>',
          ),
        ),
      ]),
      version: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The version number of the launch template to use. If no version is specified, then the template's default version is used.",
          ),
        ),
      ]),
      id: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The ID of the launch template.</p> <p>You must specify either the launch template ID or the launch template name in the request, but not both.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>An object representing a node group launch template specification. The launch template can\'t include <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateNetworkInterface.html"> <code>SubnetId</code> </a>, <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_IamInstanceProfile.html"> <code>IamInstanceProfile</code> </a>, <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_RequestSpotInstances.html"> <code>RequestSpotInstances</code> </a>, <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_HibernationOptionsRequest.html"> <code>HibernationOptions</code> </a>, or <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_TerminateInstances.html"> <code>TerminateInstances</code> </a>, or the node group deployment or update will fail. For more information about launch templates, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateLaunchTemplate.html"> <code>CreateLaunchTemplate</code> </a> in the Amazon EC2 API Reference. For more information about using launch templates with Amazon EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Launch template support</a> in the <i>Amazon EKS User Guide</i>.</p> <p>You must specify either the launch template ID or the launch template name in the request, but not both.</p>',
  ),
)

export type LaunchTemplateSpecification = v.InferOutput<typeof LaunchTemplateSpecificationSchema>

export const NodegroupSchema = v.pipe(
  v.partial(
    v.object({
      nodegroupName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The name associated with an Amazon EKS managed node group.'),
        ),
      ]),
      nodegroupArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) associated with the managed node group.'),
        ),
      ]),
      clusterName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The name of the cluster that the managed node group resides in.'),
        ),
      ]),
      version: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Kubernetes version of the managed node group.')),
      ]),
      releaseVersion: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "If the node group was deployed using a launch template with a custom AMI, then this is the AMI ID that was specified in the launch template. For node groups that weren't deployed using a launch template, this is the version of the Amazon EKS optimized AMI that the node group was deployed with.",
          ),
        ),
      ]),
      createdAt: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Unix epoch timestamp in seconds for when the managed node group was created.',
          ),
        ),
      ]),
      modifiedAt: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Unix epoch timestamp in seconds for when the managed node group was last modified.',
          ),
        ),
      ]),
      status: v.intersect([
        NodegroupStatusSchema,
        v.pipe(v.any(), v.description('The current status of the managed node group.')),
      ]),
      capacityType: v.intersect([
        CapacityTypesSchema,
        v.pipe(v.any(), v.description('The capacity type of your managed node group.')),
      ]),
      scalingConfig: v.intersect([
        NodegroupScalingConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'The scaling configuration details for the Auto Scaling group that is associated with your node group.',
          ),
        ),
      ]),
      instanceTypes: v.intersect([
        StringListSchema,
        v.pipe(
          v.any(),
          v.description(
            "If the node group wasn't deployed with a launch template, then this is the instance type that is associated with the node group. If the node group was deployed with a launch template, then this is <code>null</code>.",
          ),
        ),
      ]),
      subnets: v.intersect([
        StringListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The subnets that were specified for the Auto Scaling group that is associated with your node group.',
          ),
        ),
      ]),
      remoteAccess: v.intersect([
        RemoteAccessConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            "If the node group wasn't deployed with a launch template, then this is the remote access configuration that is associated with the node group. If the node group was deployed with a launch template, then this is <code>null</code>.",
          ),
        ),
      ]),
      amiType: v.intersect([
        AMITypesSchema,
        v.pipe(
          v.any(),
          v.description(
            "If the node group was deployed using a launch template with a custom AMI, then this is <code>CUSTOM</code>. For node groups that weren't deployed using a launch template, this is the AMI type that was specified in the node group configuration.",
          ),
        ),
      ]),
      nodeRole: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The IAM role associated with your node group. The Amazon EKS node <code>kubelet</code> daemon makes calls to Amazon Web Services APIs on your behalf. Nodes receive permissions for these API calls through an IAM instance profile and associated policies.',
          ),
        ),
      ]),
      labels: v.intersect([
        LabelsMapSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Kubernetes labels applied to the nodes in the node group.</p> <note> <p>Only labels that are applied with the Amazon EKS API are shown here. There may be other Kubernetes labels applied to the nodes in this group.</p> </note>',
          ),
        ),
      ]),
      taints: v.intersect([
        TaintsListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Kubernetes taints to be applied to the nodes in the node group when they are created. Effect is one of <code>No_Schedule</code>, <code>Prefer_No_Schedule</code>, or <code>No_Execute</code>. Kubernetes taints can be used together with tolerations to control how workloads are scheduled to your nodes. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/node-taints-managed-node-groups.html">Node taints on managed node groups</a>.',
          ),
        ),
      ]),
      resources: v.intersect([
        NodegroupResourcesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The resources associated with the node group, such as Auto Scaling groups and security groups for remote access.',
          ),
        ),
      ]),
      diskSize: v.intersect([
        BoxedIntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            "If the node group wasn't deployed with a launch template, then this is the disk size in the node group configuration. If the node group was deployed with a launch template, then this is <code>null</code>.",
          ),
        ),
      ]),
      health: v.intersect([
        NodegroupHealthSchema,
        v.pipe(
          v.any(),
          v.description(
            "The health status of the node group. If there are issues with your node group's health, they are listed here.",
          ),
        ),
      ]),
      updateConfig: v.intersect([
        NodegroupUpdateConfigSchema,
        v.pipe(v.any(), v.description('The node group update configuration.')),
      ]),
      launchTemplate: v.intersect([
        LaunchTemplateSpecificationSchema,
        v.pipe(
          v.any(),
          v.description(
            'If a launch template was used to create the node group, then this is the launch template that was used.',
          ),
        ),
      ]),
      tags: v.intersect([
        TagMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'The metadata applied to the node group to assist with categorization and organization. Each tag consists of a key and an optional value. You define both. Node group tags do not propagate to any other resources associated with the node group, such as the Amazon EC2 instances or subnets. ',
          ),
        ),
      ]),
    }),
  ),
  v.description('An object representing an Amazon EKS managed node group.'),
)

export type Nodegroup = v.InferOutput<typeof NodegroupSchema>

export const CreateNodegroupResponseSchema = v.partial(
  v.object({
    nodegroup: v.intersect([
      NodegroupSchema,
      v.pipe(v.any(), v.description('The full description of your new node group.')),
    ]),
  }),
)

export type CreateNodegroupResponse = v.InferOutput<typeof CreateNodegroupResponseSchema>

export const DeleteAddonResponseSchema = v.partial(v.object({ addon: AddonSchema }))

export type DeleteAddonResponse = v.InferOutput<typeof DeleteAddonResponseSchema>

export const DeleteClusterResponseSchema = v.pipe(
  v.partial(
    v.object({
      cluster: v.intersect([
        ClusterSchema,
        v.pipe(v.any(), v.description('The full description of the cluster to delete.')),
      ]),
    }),
  ),
  v.metadata({ examples: [{}] }),
)

export type DeleteClusterResponse = v.InferOutput<typeof DeleteClusterResponseSchema>

export const DeleteFargateProfileResponseSchema = v.partial(
  v.object({
    fargateProfile: v.intersect([
      FargateProfileSchema,
      v.pipe(v.any(), v.description('The deleted Fargate profile.')),
    ]),
  }),
)

export type DeleteFargateProfileResponse = v.InferOutput<typeof DeleteFargateProfileResponseSchema>

export const DeleteNodegroupResponseSchema = v.partial(
  v.object({
    nodegroup: v.intersect([
      NodegroupSchema,
      v.pipe(v.any(), v.description('The full description of your deleted node group.')),
    ]),
  }),
)

export type DeleteNodegroupResponse = v.InferOutput<typeof DeleteNodegroupResponseSchema>

export const DeregisterClusterResponseSchema = v.partial(v.object({ cluster: ClusterSchema }))

export type DeregisterClusterResponse = v.InferOutput<typeof DeregisterClusterResponseSchema>

export const AccessDeniedExceptionSchema = v.any()

export type AccessDeniedException = v.InferOutput<typeof AccessDeniedExceptionSchema>

export const DescribeAddonResponseSchema = v.partial(v.object({ addon: AddonSchema }))

export type DescribeAddonResponse = v.InferOutput<typeof DescribeAddonResponseSchema>

export const DescribeAddonConfigurationResponseSchema = v.partial(
  v.object({
    addonName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the add-on.')),
    ]),
    addonVersion: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The version of the add-on. The version must match one of the versions returned by <a href="https://docs.aws.amazon.com/eks/latest/APIReference/API_DescribeAddonVersions.html"> <code>DescribeAddonVersions</code> </a>.',
        ),
      ),
    ]),
    configurationSchema: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "A JSON schema that's used to validate the configuration values that you provide when an addon is created or updated.",
        ),
      ),
    ]),
  }),
)

export type DescribeAddonConfigurationResponse = v.InferOutput<
  typeof DescribeAddonConfigurationResponseSchema
>

export const CompatibilitySchema = v.pipe(
  v.partial(
    v.object({
      clusterVersion: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The supported Kubernetes version of the cluster.')),
      ]),
      platformVersions: v.intersect([
        StringListSchema,
        v.pipe(v.any(), v.description('The supported compute platform.')),
      ]),
      defaultVersion: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('The supported default version.')),
      ]),
    }),
  ),
  v.description('Compatibility information.'),
)

export type Compatibility = v.InferOutput<typeof CompatibilitySchema>

export const CompatibilitiesSchema = v.array(CompatibilitySchema)

export type Compatibilities = v.InferOutput<typeof CompatibilitiesSchema>

export const AddonVersionInfoSchema = v.pipe(
  v.partial(
    v.object({
      addonVersion: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The version of the add-on.')),
      ]),
      architecture: v.intersect([
        StringListSchema,
        v.pipe(v.any(), v.description('The architectures that the version supports.')),
      ]),
      compatibilities: v.intersect([
        CompatibilitiesSchema,
        v.pipe(v.any(), v.description('An object representing the compatibilities of a version.')),
      ]),
      requiresConfiguration: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Whether the add-on requires configuration.')),
      ]),
    }),
  ),
  v.description('Information about an add-on version.'),
)

export type AddonVersionInfo = v.InferOutput<typeof AddonVersionInfoSchema>

export const AddonVersionInfoListSchema = v.array(AddonVersionInfoSchema)

export type AddonVersionInfoList = v.InferOutput<typeof AddonVersionInfoListSchema>

export const AddonInfoSchema = v.pipe(
  v.partial(
    v.object({
      addonName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the add-on.')),
      ]),
      type: v.intersect([StringSchema, v.pipe(v.any(), v.description('The type of the add-on.'))]),
      addonVersions: v.intersect([
        AddonVersionInfoListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object representing information about available add-on versions and compatible Kubernetes versions.',
          ),
        ),
      ]),
      publisher: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The publisher of the add-on.')),
      ]),
      owner: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The owner of the add-on.')),
      ]),
      marketplaceInformation: v.intersect([
        MarketplaceInformationSchema,
        v.pipe(
          v.any(),
          v.description('Information about the add-on from the Amazon Web Services Marketplace.'),
        ),
      ]),
    }),
  ),
  v.description('Information about an add-on.'),
)

export type AddonInfo = v.InferOutput<typeof AddonInfoSchema>

export const AddonsSchema = v.array(AddonInfoSchema)

export type Addons = v.InferOutput<typeof AddonsSchema>

export const DescribeAddonVersionsResponseSchema = v.partial(
  v.object({
    addons: v.intersect([
      AddonsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The list of available versions with Kubernetes version compatibility and other properties.',
        ),
      ),
    ]),
    nextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The <code>nextToken</code> value returned from a previous paginated <code>DescribeAddonVersionsResponse</code> where <code>maxResults</code> was used and the results exceeded the value of that parameter. Pagination continues from the end of the previous results that returned the <code>nextToken</code> value.</p> <note> <p>This token should be treated as an opaque identifier that is used only to retrieve the next items in a list and not for other programmatic purposes.</p> </note>',
        ),
      ),
    ]),
  }),
)

export type DescribeAddonVersionsResponse = v.InferOutput<
  typeof DescribeAddonVersionsResponseSchema
>

export const DescribeClusterResponseSchema = v.pipe(
  v.partial(
    v.object({
      cluster: v.intersect([
        ClusterSchema,
        v.pipe(v.any(), v.description('The full description of your specified cluster.')),
      ]),
    }),
  ),
  v.metadata({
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
  }),
)

export type DescribeClusterResponse = v.InferOutput<typeof DescribeClusterResponseSchema>

export const DescribeFargateProfileResponseSchema = v.partial(
  v.object({
    fargateProfile: v.intersect([
      FargateProfileSchema,
      v.pipe(v.any(), v.description('The full description of your Fargate profile.')),
    ]),
  }),
)

export type DescribeFargateProfileResponse = v.InferOutput<
  typeof DescribeFargateProfileResponseSchema
>

export const ConfigStatusSchema = v.picklist(['CREATING', 'DELETING', 'ACTIVE'])

export type ConfigStatus = v.InferOutput<typeof ConfigStatusSchema>

export const OidcIdentityProviderConfigSchema = v.pipe(
  v.partial(
    v.object({
      identityProviderConfigName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the configuration.')),
      ]),
      identityProviderConfigArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ARN of the configuration.')),
      ]),
      clusterName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The cluster that the configuration is associated to.')),
      ]),
      issuerUrl: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The URL of the OIDC identity provider that allows the API server to discover public signing keys for verifying tokens.',
          ),
        ),
      ]),
      clientId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'This is also known as <i>audience</i>. The ID of the client application that makes authentication requests to the OIDC identity provider.',
          ),
        ),
      ]),
      usernameClaim: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The JSON Web token (JWT) claim that is used as the username.'),
        ),
      ]),
      usernamePrefix: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The prefix that is prepended to username claims to prevent clashes with existing names. The prefix can't contain <code>system:</code> ",
          ),
        ),
      ]),
      groupsClaim: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The JSON web token (JWT) claim that the provider uses to return your groups.',
          ),
        ),
      ]),
      groupsPrefix: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The prefix that is prepended to group claims to prevent clashes with existing names (such as <code>system:</code> groups). For example, the value<code> oidc:</code> creates group names like <code>oidc:engineering</code> and <code>oidc:infra</code>. The prefix can't contain <code>system:</code> ",
          ),
        ),
      ]),
      requiredClaims: v.intersect([
        RequiredClaimsMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'The key-value pairs that describe required claims in the identity token. If set, each claim is verified to be present in the token with a matching value.',
          ),
        ),
      ]),
      tags: v.intersect([
        TagMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'The metadata to apply to the provider configuration to assist with categorization and organization. Each tag consists of a key and an optional value. You define both.',
          ),
        ),
      ]),
      status: v.intersect([
        ConfigStatusSchema,
        v.pipe(v.any(), v.description('The status of the OIDC identity provider.')),
      ]),
    }),
  ),
  v.description(
    'An object representing the configuration for an OpenID Connect (OIDC) identity provider. ',
  ),
)

export type OidcIdentityProviderConfig = v.InferOutput<typeof OidcIdentityProviderConfigSchema>

export const IdentityProviderConfigResponseSchema = v.pipe(
  v.partial(
    v.object({
      oidc: v.intersect([
        OidcIdentityProviderConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object representing an OpenID Connect (OIDC) identity provider configuration.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The full description of your identity configuration.'),
)

export type IdentityProviderConfigResponse = v.InferOutput<
  typeof IdentityProviderConfigResponseSchema
>

export const DescribeIdentityProviderConfigResponseSchema = v.partial(
  v.object({
    identityProviderConfig: v.intersect([
      IdentityProviderConfigResponseSchema,
      v.pipe(
        v.any(),
        v.description(
          'The object that represents an OpenID Connect (OIDC) identity provider configuration.',
        ),
      ),
    ]),
  }),
)

export type DescribeIdentityProviderConfigResponse = v.InferOutput<
  typeof DescribeIdentityProviderConfigResponseSchema
>

export const DescribeNodegroupResponseSchema = v.partial(
  v.object({
    nodegroup: v.intersect([
      NodegroupSchema,
      v.pipe(v.any(), v.description('The full description of your node group.')),
    ]),
  }),
)

export type DescribeNodegroupResponse = v.InferOutput<typeof DescribeNodegroupResponseSchema>

export const DescribeUpdateResponseSchema = v.partial(
  v.object({
    update: v.intersect([
      UpdateSchema,
      v.pipe(v.any(), v.description('The full description of the specified update.')),
    ]),
  }),
)

export type DescribeUpdateResponse = v.InferOutput<typeof DescribeUpdateResponseSchema>

export const DisassociateIdentityProviderConfigResponseSchema = v.partial(
  v.object({ update: UpdateSchema }),
)

export type DisassociateIdentityProviderConfigResponse = v.InferOutput<
  typeof DisassociateIdentityProviderConfigResponseSchema
>

export const ListAddonsResponseSchema = v.partial(
  v.object({
    addons: v.intersect([
      StringListSchema,
      v.pipe(v.any(), v.description('A list of available add-ons.')),
    ]),
    nextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The <code>nextToken</code> value returned from a previous paginated <code>ListAddonsResponse</code> where <code>maxResults</code> was used and the results exceeded the value of that parameter. Pagination continues from the end of the previous results that returned the <code>nextToken</code> value.</p> <note> <p>This token should be treated as an opaque identifier that is used only to retrieve the next items in a list and not for other programmatic purposes.</p> </note>',
        ),
      ),
    ]),
  }),
)

export type ListAddonsResponse = v.InferOutput<typeof ListAddonsResponseSchema>

export const ListClustersResponseSchema = v.pipe(
  v.partial(
    v.object({
      clusters: v.intersect([
        StringListSchema,
        v.pipe(
          v.any(),
          v.description('A list of all of the clusters for your account in the specified Region.'),
        ),
      ]),
      nextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>nextToken</code> value to include in a future <code>ListClusters</code> request. When the results of a <code>ListClusters</code> request exceed <code>maxResults</code>, you can use this value to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ examples: [{ clusters: ['devel', 'prod'] }] }),
)

export type ListClustersResponse = v.InferOutput<typeof ListClustersResponseSchema>

export const ListFargateProfilesResponseSchema = v.partial(
  v.object({
    fargateProfileNames: v.intersect([
      StringListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of all of the Fargate profiles associated with the specified cluster.',
        ),
      ),
    ]),
    nextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The <code>nextToken</code> value to include in a future <code>ListFargateProfiles</code> request. When the results of a <code>ListFargateProfiles</code> request exceed <code>maxResults</code>, you can use this value to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
        ),
      ),
    ]),
  }),
)

export type ListFargateProfilesResponse = v.InferOutput<typeof ListFargateProfilesResponseSchema>

export const IdentityProviderConfigSchema = v.pipe(
  v.object({
    type: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The type of the identity provider configuration. The only type available is <code>oidc</code>.',
        ),
      ),
    ]),
    name: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the identity provider configuration.')),
    ]),
  }),
  v.description('An object representing an identity provider configuration.'),
)

export type IdentityProviderConfig = v.InferOutput<typeof IdentityProviderConfigSchema>

export const IdentityProviderConfigsSchema = v.array(IdentityProviderConfigSchema)

export type IdentityProviderConfigs = v.InferOutput<typeof IdentityProviderConfigsSchema>

export const ListIdentityProviderConfigsResponseSchema = v.partial(
  v.object({
    identityProviderConfigs: v.intersect([
      IdentityProviderConfigsSchema,
      v.pipe(v.any(), v.description('The identity provider configurations for the cluster.')),
    ]),
    nextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The <code>nextToken</code> value returned from a previous paginated <code>ListIdentityProviderConfigsResponse</code> where <code>maxResults</code> was used and the results exceeded the value of that parameter. Pagination continues from the end of the previous results that returned the <code>nextToken</code> value.',
        ),
      ),
    ]),
  }),
)

export type ListIdentityProviderConfigsResponse = v.InferOutput<
  typeof ListIdentityProviderConfigsResponseSchema
>

export const ListNodegroupsResponseSchema = v.partial(
  v.object({
    nodegroups: v.intersect([
      StringListSchema,
      v.pipe(
        v.any(),
        v.description('A list of all of the node groups associated with the specified cluster.'),
      ),
    ]),
    nextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The <code>nextToken</code> value to include in a future <code>ListNodegroups</code> request. When the results of a <code>ListNodegroups</code> request exceed <code>maxResults</code>, you can use this value to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
        ),
      ),
    ]),
  }),
)

export type ListNodegroupsResponse = v.InferOutput<typeof ListNodegroupsResponseSchema>

export const ListTagsForResourceResponseSchema = v.pipe(
  v.partial(
    v.object({
      tags: v.intersect([
        TagMapSchema,
        v.pipe(v.any(), v.description('The tags for the resource.')),
      ]),
    }),
  ),
  v.metadata({ examples: [{ tags: { 'aws:tag:domain': 'beta' } }] }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const BadRequestExceptionSchema = v.any()

export type BadRequestException = v.InferOutput<typeof BadRequestExceptionSchema>

export const NotFoundExceptionSchema = v.any()

export type NotFoundException = v.InferOutput<typeof NotFoundExceptionSchema>

export const ListUpdatesResponseSchema = v.partial(
  v.object({
    updateIds: v.intersect([
      StringListSchema,
      v.pipe(
        v.any(),
        v.description('A list of all the updates for the specified cluster and Region.'),
      ),
    ]),
    nextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The <code>nextToken</code> value to include in a future <code>ListUpdates</code> request. When the results of a <code>ListUpdates</code> request exceed <code>maxResults</code>, you can use this value to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
        ),
      ),
    ]),
  }),
)

export type ListUpdatesResponse = v.InferOutput<typeof ListUpdatesResponseSchema>

export const RegisterClusterResponseSchema = v.partial(v.object({ cluster: ClusterSchema }))

export type RegisterClusterResponse = v.InferOutput<typeof RegisterClusterResponseSchema>

export const ConnectorConfigProviderSchema = v.picklist([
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

export type ConnectorConfigProvider = v.InferOutput<typeof ConnectorConfigProviderSchema>

export const ResourcePropagationDelayExceptionSchema = v.any()

export type ResourcePropagationDelayException = v.InferOutput<
  typeof ResourcePropagationDelayExceptionSchema
>

export const TagResourceResponseSchema = v.partial(v.object({}))

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = v.partial(v.object({}))

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const TagKeySchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const UpdateAddonResponseSchema = v.partial(v.object({ update: UpdateSchema }))

export type UpdateAddonResponse = v.InferOutput<typeof UpdateAddonResponseSchema>

export const UpdateClusterConfigResponseSchema = v.partial(v.object({ update: UpdateSchema }))

export type UpdateClusterConfigResponse = v.InferOutput<typeof UpdateClusterConfigResponseSchema>

export const UpdateClusterVersionResponseSchema = v.partial(
  v.object({
    update: v.intersect([
      UpdateSchema,
      v.pipe(v.any(), v.description('The full description of the specified update')),
    ]),
  }),
)

export type UpdateClusterVersionResponse = v.InferOutput<typeof UpdateClusterVersionResponseSchema>

export const UpdateNodegroupConfigResponseSchema = v.partial(v.object({ update: UpdateSchema }))

export type UpdateNodegroupConfigResponse = v.InferOutput<
  typeof UpdateNodegroupConfigResponseSchema
>

export const LabelsKeyListSchema = v.array(StringSchema)

export type LabelsKeyList = v.InferOutput<typeof LabelsKeyListSchema>

export const UpdateNodegroupVersionResponseSchema = v.partial(v.object({ update: UpdateSchema }))

export type UpdateNodegroupVersionResponse = v.InferOutput<
  typeof UpdateNodegroupVersionResponseSchema
>

export const AssociateEncryptionConfigRequestSchema = v.object({
  encryptionConfig: v.intersect([
    EncryptionConfigListSchema,
    v.pipe(v.any(), v.description('The configuration you are using for encryption.')),
  ]),
  clientRequestToken: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The client request token you are using with the encryption configuration.'),
      ),
    ]),
  ),
})

export type AssociateEncryptionConfigRequest = v.InferOutput<
  typeof AssociateEncryptionConfigRequestSchema
>

export const OidcIdentityProviderConfigRequestSchema = v.pipe(
  v.object({
    identityProviderConfigName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the OIDC provider configuration.')),
    ]),
    issuerUrl: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "The URL of the OpenID identity provider that allows the API server to discover public signing keys for verifying tokens. The URL must begin with <code>https://</code> and should correspond to the <code>iss</code> claim in the provider's OIDC ID tokens. Per the OIDC standard, path components are allowed but query parameters are not. Typically the URL consists of only a hostname, like <code>https://server.example.org</code> or <code>https://example.com</code>. This URL should point to the level below <code>.well-known/openid-configuration</code> and must be publicly accessible over the internet.",
        ),
      ),
    ]),
    clientId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'This is also known as <i>audience</i>. The ID for the client application that makes authentication requests to the OpenID identity provider.',
        ),
      ),
    ]),
    usernameClaim: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The JSON Web Token (JWT) claim to use as the username. The default is <code>sub</code>, which is expected to be a unique identifier of the end user. You can choose other claims, such as <code>email</code> or <code>name</code>, depending on the OpenID identity provider. Claims other than <code>email</code> are prefixed with the issuer URL to prevent naming clashes with other plug-ins.',
          ),
        ),
      ]),
    ),
    usernamePrefix: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The prefix that is prepended to username claims to prevent clashes with existing names. If you do not provide this field, and <code>username</code> is a value other than <code>email</code>, the prefix defaults to <code>issuerurl#</code>. You can use the value <code>-</code> to disable all prefixing.',
          ),
        ),
      ]),
    ),
    groupsClaim: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The JWT claim that the provider uses to return your groups.'),
        ),
      ]),
    ),
    groupsPrefix: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The prefix that is prepended to group claims to prevent clashes with existing names (such as <code>system:</code> groups). For example, the value<code> oidc:</code> will create group names like <code>oidc:engineering</code> and <code>oidc:infra</code>.',
          ),
        ),
      ]),
    ),
    requiredClaims: v.optional(
      v.intersect([
        RequiredClaimsMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'The key value pairs that describe required claims in the identity token. If set, each claim is verified to be present in the token with a matching value. For the maximum number of claims that you can require, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/service-quotas.html">Amazon EKS service quotas</a> in the <i>Amazon EKS User Guide</i>.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'An object representing an OpenID Connect (OIDC) configuration. Before associating an OIDC identity provider to your cluster, review the considerations in <a href="https://docs.aws.amazon.com/eks/latest/userguide/authenticate-oidc-identity-provider.html">Authenticating users for your cluster from an OpenID Connect identity provider</a> in the <i>Amazon EKS User Guide</i>.',
  ),
)

export type OidcIdentityProviderConfigRequest = v.InferOutput<
  typeof OidcIdentityProviderConfigRequestSchema
>

export const AssociateIdentityProviderConfigRequestSchema = v.object({
  oidc: v.intersect([
    OidcIdentityProviderConfigRequestSchema,
    v.pipe(
      v.any(),
      v.description(
        'An object representing an OpenID Connect (OIDC) identity provider configuration.',
      ),
    ),
  ]),
  tags: v.optional(
    v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'The metadata to apply to the configuration to assist with categorization and organization. Each tag consists of a key and an optional value. You define both.',
        ),
      ),
    ]),
  ),
  clientRequestToken: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        ),
      ),
    ]),
  ),
})

export type AssociateIdentityProviderConfigRequest = v.InferOutput<
  typeof AssociateIdentityProviderConfigRequestSchema
>

export const ConnectorConfigRequestSchema = v.pipe(
  v.object({
    roleArn: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the role that is authorized to request the connector configuration.',
        ),
      ),
    ]),
    provider: v.intersect([
      ConnectorConfigProviderSchema,
      v.pipe(v.any(), v.description('The cloud provider for the target cluster to connect.')),
    ]),
  }),
  v.description('The configuration sent to a cluster for configuration.'),
)

export type ConnectorConfigRequest = v.InferOutput<typeof ConnectorConfigRequestSchema>

export const RoleArnSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))

export type RoleArn = v.InferOutput<typeof RoleArnSchema>

export const ResolveConflictsSchema = v.picklist(['OVERWRITE', 'NONE', 'PRESERVE'])

export type ResolveConflicts = v.InferOutput<typeof ResolveConflictsSchema>

export const CreateAddonRequestSchema = v.object({
  addonName: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of the add-on. The name must match one of the names that <a href="https://docs.aws.amazon.com/eks/latest/APIReference/API_DescribeAddonVersions.html"> <code>DescribeAddonVersions</code> </a> returns.',
      ),
    ),
  ]),
  addonVersion: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The version of the add-on. The version must match one of the versions returned by <a href="https://docs.aws.amazon.com/eks/latest/APIReference/API_DescribeAddonVersions.html"> <code>DescribeAddonVersions</code> </a>.',
        ),
      ),
    ]),
  ),
  serviceAccountRoleArn: v.optional(
    v.intersect([
      RoleArnSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Resource Name (ARN) of an existing IAM role to bind to the add-on\'s service account. The role must be assigned the IAM permissions required by the add-on. If you don\'t specify an existing IAM role, then the add-on uses the permissions assigned to the node IAM role. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/create-node-role.html">Amazon EKS node IAM role</a> in the <i>Amazon EKS User Guide</i>.</p> <note> <p>To specify an existing IAM role, you must have an IAM OpenID Connect (OIDC) provider created for your cluster. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/enable-iam-roles-for-service-accounts.html">Enabling IAM roles for service accounts on your cluster</a> in the <i>Amazon EKS User Guide</i>.</p> </note>',
        ),
      ),
    ]),
  ),
  resolveConflicts: v.optional(
    v.intersect([
      ResolveConflictsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>How to resolve field value conflicts for an Amazon EKS add-on. Conflicts are handled based on the value you choose:</p> <ul> <li> <p> <b>None</b> – If the self-managed version of the add-on is installed on your cluster, Amazon EKS doesn\'t change the value. Creation of the add-on might fail.</p> </li> <li> <p> <b>Overwrite</b> – If the self-managed version of the add-on is installed on your cluster and the Amazon EKS default value is different than the existing value, Amazon EKS changes the value to the Amazon EKS default value.</p> </li> <li> <p> <b>Preserve</b> – Not supported. You can set this value when updating an add-on though. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/APIReference/API_UpdateAddon.html">UpdateAddon</a>.</p> </li> </ul> <p>If you don\'t currently have the self-managed version of the add-on installed on your cluster, the Amazon EKS add-on is installed. Amazon EKS sets all values to default values, regardless of the option that you specify.</p>',
        ),
      ),
    ]),
  ),
  clientRequestToken: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        ),
      ),
    ]),
  ),
  tags: v.optional(
    v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'The metadata to apply to the cluster to assist with categorization and organization. Each tag consists of a key and an optional value. You define both.',
        ),
      ),
    ]),
  ),
  configurationValues: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The set of configuration values for the add-on that\'s created. The values that you provide are validated against the schema in <a href="https://docs.aws.amazon.com/eks/latest/APIReference/API_DescribeAddonConfiguration.html"> <code>DescribeAddonConfiguration</code> </a>.',
        ),
      ),
    ]),
  ),
})

export type CreateAddonRequest = v.InferOutput<typeof CreateAddonRequestSchema>

export const VpcConfigRequestSchema = v.pipe(
  v.partial(
    v.object({
      subnetIds: v.intersect([
        StringListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specify subnets for your Amazon EKS nodes. Amazon EKS creates cross-account elastic network interfaces in these subnets to allow communication between your nodes and the Kubernetes control plane.',
          ),
        ),
      ]),
      securityGroupIds: v.intersect([
        StringListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specify one or more security groups for the cross-account elastic network interfaces that Amazon EKS creates to use that allow communication between your nodes and the Kubernetes control plane. If you don\'t specify any security groups, then familiarize yourself with the difference between Amazon EKS defaults for clusters deployed with Kubernetes. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/sec-group-reqs.html">Amazon EKS security group considerations</a> in the <i> <i>Amazon EKS User Guide</i> </i>.',
          ),
        ),
      ]),
      endpointPublicAccess: v.intersect([
        BoxedBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Set this value to <code>false</code> to disable public access to your cluster\'s Kubernetes API server endpoint. If you disable public access, your cluster\'s Kubernetes API server can only receive requests from within the cluster VPC. The default value for this parameter is <code>true</code>, which enables public access for your Kubernetes API server. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/cluster-endpoint.html">Amazon EKS cluster endpoint access control</a> in the <i> <i>Amazon EKS User Guide</i> </i>.',
          ),
        ),
      ]),
      endpointPrivateAccess: v.intersect([
        BoxedBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Set this value to <code>true</code> to enable private access for your cluster\'s Kubernetes API server endpoint. If you enable private access, Kubernetes API requests from within your cluster\'s VPC use the private VPC endpoint. The default value for this parameter is <code>false</code>, which disables private access for your Kubernetes API server. If you disable private access and you have nodes or Fargate pods in the cluster, then ensure that <code>publicAccessCidrs</code> includes the necessary CIDR blocks for communication with the nodes or Fargate pods. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/cluster-endpoint.html">Amazon EKS cluster endpoint access control</a> in the <i> <i>Amazon EKS User Guide</i> </i>.',
          ),
        ),
      ]),
      publicAccessCidrs: v.intersect([
        StringListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The CIDR blocks that are allowed access to your cluster\'s public Kubernetes API server endpoint. Communication to the endpoint from addresses outside of the CIDR blocks that you specify is denied. The default value is <code>0.0.0.0/0</code>. If you\'ve disabled private endpoint access and you have nodes or Fargate pods in the cluster, then ensure that you specify the necessary CIDR blocks. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/cluster-endpoint.html">Amazon EKS cluster endpoint access control</a> in the <i> <i>Amazon EKS User Guide</i> </i>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('An object representing the VPC configuration to use for an Amazon EKS cluster.'),
)

export type VpcConfigRequest = v.InferOutput<typeof VpcConfigRequestSchema>

export const KubernetesNetworkConfigRequestSchema = v.pipe(
  v.partial(
    v.object({
      serviceIpv4Cidr: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Don't specify a value if you select <code>ipv6</code> for <b>ipFamily</b>. The CIDR block to assign Kubernetes service IP addresses from. If you don't specify a block, Kubernetes assigns addresses from either the <code>10.100.0.0/16</code> or <code>172.20.0.0/16</code> CIDR blocks. We recommend that you specify a block that does not overlap with resources in other networks that are peered or connected to your VPC. The block must meet the following requirements:</p> <ul> <li> <p>Within one of the following private IP address blocks: <code>10.0.0.0/8</code>, <code>172.16.0.0/12</code>, or <code>192.168.0.0/16</code>.</p> </li> <li> <p>Doesn't overlap with any CIDR block assigned to the VPC that you selected for VPC.</p> </li> <li> <p>Between /24 and /12.</p> </li> </ul> <important> <p>You can only specify a custom CIDR block when you create a cluster and can't change this value once the cluster is created.</p> </important>",
          ),
        ),
      ]),
      ipFamily: v.intersect([
        IpFamilySchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Specify which IP family is used to assign Kubernetes pod and service IP addresses. If you don't specify a value, <code>ipv4</code> is used by default. You can only specify an IP family when you create a cluster and can't change this value once the cluster is created. If you specify <code>ipv6</code>, the VPC and subnets that you specify for cluster creation must have both <code>IPv4</code> and <code>IPv6</code> CIDR blocks assigned to them. You can't specify <code>ipv6</code> for clusters in China Regions.</p> <p>You can only specify <code>ipv6</code> for <code>1.21</code> and later clusters that use version <code>1.10.1</code> or later of the Amazon VPC CNI add-on. If you specify <code>ipv6</code>, then ensure that your VPC meets the requirements listed in the considerations listed in <a href=\"https://docs.aws.amazon.com/eks/latest/userguide/cni-ipv6.html\">Assigning IPv6 addresses to pods and services</a> in the Amazon EKS User Guide. Kubernetes assigns services <code>IPv6</code> addresses from the unique local address range <code>(fc00::/7)</code>. You can't specify a custom <code>IPv6</code> CIDR block. Pod addresses are assigned from the subnet's <code>IPv6</code> CIDR.</p>",
          ),
        ),
      ]),
    }),
  ),
  v.description('The Kubernetes network configuration for the cluster.'),
)

export type KubernetesNetworkConfigRequest = v.InferOutput<
  typeof KubernetesNetworkConfigRequestSchema
>

export const OutpostConfigRequestSchema = v.pipe(
  v.object({
    outpostArns: v.intersect([
      StringListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the Outpost that you want to use for your local Amazon EKS cluster on Outposts. Only a single Outpost ARN is supported.',
        ),
      ),
    ]),
    controlPlaneInstanceType: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon EC2 instance type that you want to use for your local Amazon EKS cluster on Outposts. Choose an instance type based on the number of nodes that your cluster will have. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-outposts-capacity-considerations.html">Capacity considerations</a> in the <i>Amazon EKS User Guide</i>.</p> <p>The instance type that you specify is used for all Kubernetes control plane instances. The instance type can\'t be changed after cluster creation. The control plane is not automatically scaled by Amazon EKS.</p> <p> </p>',
        ),
      ),
    ]),
    controlPlanePlacement: v.optional(
      v.intersect([
        ControlPlanePlacementRequestSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object representing the placement configuration for all the control plane instances of your local Amazon EKS cluster on an Amazon Web Services Outpost. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-outposts-capacity-considerations.html">Capacity considerations</a> in the <i>Amazon EKS User Guide</i>.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'The configuration of your local Amazon EKS cluster on an Amazon Web Services Outpost. Before creating a cluster on an Outpost, review <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-outposts-local-cluster-create.html">Creating a local cluster on an Outpost</a> in the <i>Amazon EKS User Guide</i>. This API isn\'t available for Amazon EKS clusters on the Amazon Web Services cloud.',
  ),
)

export type OutpostConfigRequest = v.InferOutput<typeof OutpostConfigRequestSchema>

export const CreateClusterRequestSchema = v.object({
  name: v.intersect([
    ClusterNameSchema,
    v.pipe(v.any(), v.description('The unique name to give to your cluster.')),
  ]),
  version: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The desired Kubernetes version for your cluster. If you don't specify a value here, the default version available in Amazon EKS is used.</p> <note> <p>The default version might not be the latest version available.</p> </note>",
        ),
      ),
    ]),
  ),
  roleArn: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the IAM role that provides permissions for the Kubernetes control plane to make calls to Amazon Web Services API operations on your behalf. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/service_IAM_role.html">Amazon EKS Service IAM Role</a> in the <i> <i>Amazon EKS User Guide</i> </i>.',
      ),
    ),
  ]),
  resourcesVpcConfig: v.intersect([
    VpcConfigRequestSchema,
    v.pipe(
      v.any(),
      v.description(
        'The VPC configuration that\'s used by the cluster control plane. Amazon EKS VPC resources have specific requirements to work properly with Kubernetes. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/network_reqs.html">Cluster VPC Considerations</a> and <a href="https://docs.aws.amazon.com/eks/latest/userguide/sec-group-reqs.html">Cluster Security Group Considerations</a> in the <i>Amazon EKS User Guide</i>. You must specify at least two subnets. You can specify up to five security groups. However, we recommend that you use a dedicated security group for your cluster control plane.',
      ),
    ),
  ]),
  kubernetesNetworkConfig: v.optional(
    v.intersect([
      KubernetesNetworkConfigRequestSchema,
      v.pipe(v.any(), v.description('The Kubernetes network configuration for the cluster.')),
    ]),
  ),
  logging: v.optional(
    v.intersect([
      LoggingSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Enable or disable exporting the Kubernetes control plane logs for your cluster to CloudWatch Logs. By default, cluster control plane logs aren\'t exported to CloudWatch Logs. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/control-plane-logs.html">Amazon EKS Cluster control plane logs</a> in the <i> <i>Amazon EKS User Guide</i> </i>.</p> <note> <p>CloudWatch Logs ingestion, archive storage, and data scanning rates apply to exported control plane logs. For more information, see <a href="http://aws.amazon.com/cloudwatch/pricing/">CloudWatch Pricing</a>.</p> </note>',
        ),
      ),
    ]),
  ),
  clientRequestToken: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        ),
      ),
    ]),
  ),
  tags: v.optional(
    v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'The metadata to apply to the cluster to assist with categorization and organization. Each tag consists of a key and an optional value. You define both.',
        ),
      ),
    ]),
  ),
  encryptionConfig: v.optional(
    v.intersect([
      EncryptionConfigListSchema,
      v.pipe(v.any(), v.description('The encryption configuration for the cluster.')),
    ]),
  ),
  outpostConfig: v.optional(
    v.intersect([
      OutpostConfigRequestSchema,
      v.pipe(
        v.any(),
        v.description(
          'An object representing the configuration of your local Amazon EKS cluster on an Amazon Web Services Outpost. Before creating a local cluster on an Outpost, review <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-outposts-local-cluster-overview.html">Local clusters for Amazon EKS on Amazon Web Services Outposts</a> in the <i>Amazon EKS User Guide</i>. This object isn\'t available for creating Amazon EKS clusters on the Amazon Web Services cloud.',
        ),
      ),
    ]),
  ),
})

export type CreateClusterRequest = v.InferOutput<typeof CreateClusterRequestSchema>

export const CreateFargateProfileRequestSchema = v.object({
  fargateProfileName: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('The name of the Fargate profile.')),
  ]),
  podExecutionRoleArn: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the pod execution role to use for pods that match the selectors in the Fargate profile. The pod execution role allows Fargate infrastructure to register with your cluster as a node, and it provides read access to Amazon ECR image repositories. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/pod-execution-role.html">Pod Execution Role</a> in the <i>Amazon EKS User Guide</i>.',
      ),
    ),
  ]),
  subnets: v.optional(
    v.intersect([
      StringListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The IDs of subnets to launch your pods into. At this time, pods running on Fargate are not assigned public IP addresses, so only private subnets (with no direct route to an Internet Gateway) are accepted for this parameter.',
        ),
      ),
    ]),
  ),
  selectors: v.optional(
    v.intersect([
      FargateProfileSelectorsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The selectors to match for pods to use this Fargate profile. Each selector must have an associated namespace. Optionally, you can also specify labels for a namespace. You may specify up to five selectors in a Fargate profile.',
        ),
      ),
    ]),
  ),
  clientRequestToken: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        ),
      ),
    ]),
  ),
  tags: v.optional(
    v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'The metadata to apply to the Fargate profile to assist with categorization and organization. Each tag consists of a key and an optional value. You define both. Fargate profile tags do not propagate to any other resources associated with the Fargate profile, such as the pods that are scheduled with it.',
        ),
      ),
    ]),
  ),
})

export type CreateFargateProfileRequest = v.InferOutput<typeof CreateFargateProfileRequestSchema>

export const CreateNodegroupRequestSchema = v.object({
  nodegroupName: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('The unique name to give your node group.')),
  ]),
  scalingConfig: v.optional(
    v.intersect([
      NodegroupScalingConfigSchema,
      v.pipe(
        v.any(),
        v.description(
          'The scaling configuration details for the Auto Scaling group that is created for your node group.',
        ),
      ),
    ]),
  ),
  diskSize: v.optional(
    v.intersect([
      BoxedIntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          'The root device disk size (in GiB) for your node group instances. The default disk size is 20 GiB for Linux and Bottlerocket. The default disk size is 50 GiB for Windows. If you specify <code>launchTemplate</code>, then don\'t specify <code>diskSize</code>, or the node group deployment will fail. For more information about using launch templates with Amazon EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Launch template support</a> in the <i>Amazon EKS User Guide</i>.',
        ),
      ),
    ]),
  ),
  subnets: v.intersect([
    StringListSchema,
    v.pipe(
      v.any(),
      v.description(
        'The subnets to use for the Auto Scaling group that is created for your node group. If you specify <code>launchTemplate</code>, then don\'t specify <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateNetworkInterface.html"> <code>SubnetId</code> </a> in your launch template, or the node group deployment will fail. For more information about using launch templates with Amazon EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Launch template support</a> in the <i>Amazon EKS User Guide</i>.',
      ),
    ),
  ]),
  instanceTypes: v.optional(
    v.intersect([
      StringListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specify the instance types for a node group. If you specify a GPU instance type, make sure to also specify an applicable GPU AMI type with the <code>amiType</code> parameter. If you specify <code>launchTemplate</code>, then you can specify zero or one instance type in your launch template <i>or</i> you can specify 0-20 instance types for <code>instanceTypes</code>. If however, you specify an instance type in your launch template <i>and</i> specify any <code>instanceTypes</code>, the node group deployment will fail. If you don\'t specify an instance type in a launch template or for <code>instanceTypes</code>, then <code>t3.medium</code> is used, by default. If you specify <code>Spot</code> for <code>capacityType</code>, then we recommend specifying multiple values for <code>instanceTypes</code>. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/managed-node-groups.html#managed-node-group-capacity-types">Managed node group capacity types</a> and <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Launch template support</a> in the <i>Amazon EKS User Guide</i>.',
        ),
      ),
    ]),
  ),
  amiType: v.optional(
    v.intersect([
      AMITypesSchema,
      v.pipe(
        v.any(),
        v.description(
          'The AMI type for your node group. If you specify <code>launchTemplate</code>, and your launch template uses a custom AMI, then don\'t specify <code>amiType</code>, or the node group deployment will fail. If your launch template uses a Windows custom AMI, then add <code>eks:kube-proxy-windows</code> to your Windows nodes <code>rolearn</code> in the <code>aws-auth</code> <code>ConfigMap</code>. For more information about using launch templates with Amazon EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Launch template support</a> in the <i>Amazon EKS User Guide</i>.',
        ),
      ),
    ]),
  ),
  remoteAccess: v.optional(
    v.intersect([
      RemoteAccessConfigSchema,
      v.pipe(
        v.any(),
        v.description(
          'The remote access configuration to use with your node group. For Linux, the protocol is SSH. For Windows, the protocol is RDP. If you specify <code>launchTemplate</code>, then don\'t specify <code>remoteAccess</code>, or the node group deployment will fail. For more information about using launch templates with Amazon EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Launch template support</a> in the <i>Amazon EKS User Guide</i>.',
        ),
      ),
    ]),
  ),
  nodeRole: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the IAM role to associate with your node group. The Amazon EKS worker node <code>kubelet</code> daemon makes calls to Amazon Web Services APIs on your behalf. Nodes receive permissions for these API calls through an IAM instance profile and associated policies. Before you can launch nodes and register them into a cluster, you must create an IAM role for those nodes to use when they are launched. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/create-node-role.html">Amazon EKS node IAM role</a> in the <i> <i>Amazon EKS User Guide</i> </i>. If you specify <code>launchTemplate</code>, then don\'t specify <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_IamInstanceProfile.html"> <code>IamInstanceProfile</code> </a> in your launch template, or the node group deployment will fail. For more information about using launch templates with Amazon EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Launch template support</a> in the <i>Amazon EKS User Guide</i>.',
      ),
    ),
  ]),
  labels: v.optional(
    v.intersect([
      LabelsMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Kubernetes labels to be applied to the nodes in the node group when they are created.',
        ),
      ),
    ]),
  ),
  taints: v.optional(
    v.intersect([
      TaintsListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Kubernetes taints to be applied to the nodes in the node group. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/node-taints-managed-node-groups.html">Node taints on managed node groups</a>.',
        ),
      ),
    ]),
  ),
  tags: v.optional(
    v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'The metadata to apply to the node group to assist with categorization and organization. Each tag consists of a key and an optional value. You define both. Node group tags do not propagate to any other resources associated with the node group, such as the Amazon EC2 instances or subnets.',
        ),
      ),
    ]),
  ),
  clientRequestToken: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        ),
      ),
    ]),
  ),
  launchTemplate: v.optional(
    v.intersect([
      LaunchTemplateSpecificationSchema,
      v.pipe(
        v.any(),
        v.description(
          "An object representing a node group's launch template specification. If specified, then do not specify <code>instanceTypes</code>, <code>diskSize</code>, or <code>remoteAccess</code> and make sure that the launch template meets the requirements in <code>launchTemplateSpecification</code>.",
        ),
      ),
    ]),
  ),
  updateConfig: v.optional(
    v.intersect([
      NodegroupUpdateConfigSchema,
      v.pipe(v.any(), v.description('The node group update configuration.')),
    ]),
  ),
  capacityType: v.optional(
    v.intersect([
      CapacityTypesSchema,
      v.pipe(v.any(), v.description('The capacity type for your node group.')),
    ]),
  ),
  version: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Kubernetes version to use for your managed nodes. By default, the Kubernetes version of the cluster is used, and this is the only accepted specified value. If you specify <code>launchTemplate</code>, and your launch template uses a custom AMI, then don\'t specify <code>version</code>, or the node group deployment will fail. For more information about using launch templates with Amazon EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Launch template support</a> in the <i>Amazon EKS User Guide</i>.',
        ),
      ),
    ]),
  ),
  releaseVersion: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The AMI version of the Amazon EKS optimized AMI to use with your node group. By default, the latest available AMI version for the node group\'s current Kubernetes version is used. For information about Linux versions, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-linux-ami-versions.html">Amazon EKS optimized Amazon Linux AMI versions</a> in the <i>Amazon EKS User Guide</i>. Amazon EKS managed node groups support the November 2022 and later releases of the Windows AMIs. For information about Windows versions, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-ami-versions-windows.html">Amazon EKS optimized Windows AMI versions</a> in the <i>Amazon EKS User Guide</i>.</p> <p>If you specify <code>launchTemplate</code>, and your launch template uses a custom AMI, then don\'t specify <code>releaseVersion</code>, or the node group deployment will fail. For more information about using launch templates with Amazon EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Launch template support</a> in the <i>Amazon EKS User Guide</i>.</p>',
        ),
      ),
    ]),
  ),
})

export type CreateNodegroupRequest = v.InferOutput<typeof CreateNodegroupRequestSchema>

export const DeleteAddonRequestSchema = v.partial(v.object({}))

export type DeleteAddonRequest = v.InferOutput<typeof DeleteAddonRequestSchema>

export const DeleteClusterRequestSchema = v.partial(v.object({}))

export type DeleteClusterRequest = v.InferOutput<typeof DeleteClusterRequestSchema>

export const DeleteFargateProfileRequestSchema = v.partial(v.object({}))

export type DeleteFargateProfileRequest = v.InferOutput<typeof DeleteFargateProfileRequestSchema>

export const DeleteNodegroupRequestSchema = v.partial(v.object({}))

export type DeleteNodegroupRequest = v.InferOutput<typeof DeleteNodegroupRequestSchema>

export const DeregisterClusterRequestSchema = v.partial(v.object({}))

export type DeregisterClusterRequest = v.InferOutput<typeof DeregisterClusterRequestSchema>

export const DescribeAddonConfigurationRequestSchema = v.partial(v.object({}))

export type DescribeAddonConfigurationRequest = v.InferOutput<
  typeof DescribeAddonConfigurationRequestSchema
>

export const DescribeAddonRequestSchema = v.partial(v.object({}))

export type DescribeAddonRequest = v.InferOutput<typeof DescribeAddonRequestSchema>

export const DescribeAddonVersionsRequestMaxResultsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(100),
)

export type DescribeAddonVersionsRequestMaxResults = v.InferOutput<
  typeof DescribeAddonVersionsRequestMaxResultsSchema
>

export const DescribeAddonVersionsRequestSchema = v.partial(v.object({}))

export type DescribeAddonVersionsRequest = v.InferOutput<typeof DescribeAddonVersionsRequestSchema>

export const DescribeClusterRequestSchema = v.partial(v.object({}))

export type DescribeClusterRequest = v.InferOutput<typeof DescribeClusterRequestSchema>

export const DescribeFargateProfileRequestSchema = v.partial(v.object({}))

export type DescribeFargateProfileRequest = v.InferOutput<
  typeof DescribeFargateProfileRequestSchema
>

export const DescribeIdentityProviderConfigRequestSchema = v.object({
  identityProviderConfig: v.intersect([
    IdentityProviderConfigSchema,
    v.pipe(v.any(), v.description('An object representing an identity provider configuration.')),
  ]),
})

export type DescribeIdentityProviderConfigRequest = v.InferOutput<
  typeof DescribeIdentityProviderConfigRequestSchema
>

export const DescribeNodegroupRequestSchema = v.partial(v.object({}))

export type DescribeNodegroupRequest = v.InferOutput<typeof DescribeNodegroupRequestSchema>

export const DescribeUpdateRequestSchema = v.partial(v.object({}))

export type DescribeUpdateRequest = v.InferOutput<typeof DescribeUpdateRequestSchema>

export const DisassociateIdentityProviderConfigRequestSchema = v.object({
  identityProviderConfig: v.intersect([
    IdentityProviderConfigSchema,
    v.pipe(v.any(), v.description('An object representing an identity provider configuration.')),
  ]),
  clientRequestToken: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        ),
      ),
    ]),
  ),
})

export type DisassociateIdentityProviderConfigRequest = v.InferOutput<
  typeof DisassociateIdentityProviderConfigRequestSchema
>

export const FargateProfilesRequestMaxResultsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(100),
)

export type FargateProfilesRequestMaxResults = v.InferOutput<
  typeof FargateProfilesRequestMaxResultsSchema
>

export const IncludeClustersListSchema = v.array(StringSchema)

export type IncludeClustersList = v.InferOutput<typeof IncludeClustersListSchema>

export const ListAddonsRequestMaxResultsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(100),
)

export type ListAddonsRequestMaxResults = v.InferOutput<typeof ListAddonsRequestMaxResultsSchema>

export const ListAddonsRequestSchema = v.partial(v.object({}))

export type ListAddonsRequest = v.InferOutput<typeof ListAddonsRequestSchema>

export const ListClustersRequestMaxResultsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(100),
)

export type ListClustersRequestMaxResults = v.InferOutput<
  typeof ListClustersRequestMaxResultsSchema
>

export const ListClustersRequestSchema = v.partial(v.object({}))

export type ListClustersRequest = v.InferOutput<typeof ListClustersRequestSchema>

export const ListFargateProfilesRequestSchema = v.partial(v.object({}))

export type ListFargateProfilesRequest = v.InferOutput<typeof ListFargateProfilesRequestSchema>

export const ListIdentityProviderConfigsRequestMaxResultsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(100),
)

export type ListIdentityProviderConfigsRequestMaxResults = v.InferOutput<
  typeof ListIdentityProviderConfigsRequestMaxResultsSchema
>

export const ListIdentityProviderConfigsRequestSchema = v.partial(v.object({}))

export type ListIdentityProviderConfigsRequest = v.InferOutput<
  typeof ListIdentityProviderConfigsRequestSchema
>

export const ListNodegroupsRequestMaxResultsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(100),
)

export type ListNodegroupsRequestMaxResults = v.InferOutput<
  typeof ListNodegroupsRequestMaxResultsSchema
>

export const ListNodegroupsRequestSchema = v.partial(v.object({}))

export type ListNodegroupsRequest = v.InferOutput<typeof ListNodegroupsRequestSchema>

export const ListTagsForResourceRequestSchema = v.partial(v.object({}))

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const ListUpdatesRequestMaxResultsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(100),
)

export type ListUpdatesRequestMaxResults = v.InferOutput<typeof ListUpdatesRequestMaxResultsSchema>

export const ListUpdatesRequestSchema = v.partial(v.object({}))

export type ListUpdatesRequest = v.InferOutput<typeof ListUpdatesRequestSchema>

export const RegisterClusterRequestSchema = v.object({
  name: v.intersect([
    ClusterNameSchema,
    v.pipe(v.any(), v.description('Define a unique name for this cluster for your Region.')),
  ]),
  connectorConfig: v.intersect([
    ConnectorConfigRequestSchema,
    v.pipe(
      v.any(),
      v.description(
        'The configuration settings required to connect the Kubernetes cluster to the Amazon EKS control plane.',
      ),
    ),
  ]),
  clientRequestToken: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        ),
      ),
    ]),
  ),
  tags: v.optional(
    v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'The metadata that you apply to the cluster to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Cluster tags do not propagate to any other resources associated with the cluster.',
        ),
      ),
    ]),
  ),
})

export type RegisterClusterRequest = v.InferOutput<typeof RegisterClusterRequestSchema>

export const TagKeyListSchema = v.pipe(v.array(TagKeySchema), v.minLength(1), v.maxLength(50))

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const TagResourceRequestSchema = v.object({
  tags: v.intersect([
    TagMapSchema,
    v.pipe(
      v.any(),
      v.description('The tags to add to the resource. A tag is an array of key-value pairs.'),
    ),
  ]),
})

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = v.partial(v.object({}))

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateAddonRequestSchema = v.partial(
  v.object({
    addonVersion: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The version of the add-on. The version must match one of the versions returned by <a href="https://docs.aws.amazon.com/eks/latest/APIReference/API_DescribeAddonVersions.html"> <code>DescribeAddonVersions</code> </a>.',
        ),
      ),
    ]),
    serviceAccountRoleArn: v.intersect([
      RoleArnSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Resource Name (ARN) of an existing IAM role to bind to the add-on\'s service account. The role must be assigned the IAM permissions required by the add-on. If you don\'t specify an existing IAM role, then the add-on uses the permissions assigned to the node IAM role. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/create-node-role.html">Amazon EKS node IAM role</a> in the <i>Amazon EKS User Guide</i>.</p> <note> <p>To specify an existing IAM role, you must have an IAM OpenID Connect (OIDC) provider created for your cluster. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/enable-iam-roles-for-service-accounts.html">Enabling IAM roles for service accounts on your cluster</a> in the <i>Amazon EKS User Guide</i>.</p> </note>',
        ),
      ),
    ]),
    resolveConflicts: v.intersect([
      ResolveConflictsSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>How to resolve field value conflicts for an Amazon EKS add-on if you've changed a value from the Amazon EKS default value. Conflicts are handled based on the option you choose:</p> <ul> <li> <p> <b>None</b> – Amazon EKS doesn't change the value. The update might fail.</p> </li> <li> <p> <b>Overwrite</b> – Amazon EKS overwrites the changed value back to the Amazon EKS default value.</p> </li> <li> <p> <b>Preserve</b> – Amazon EKS preserves the value. If you choose this option, we recommend that you test any field and value changes on a non-production cluster before updating the add-on on your production cluster.</p> </li> </ul>",
        ),
      ),
    ]),
    clientRequestToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        ),
      ),
    ]),
    configurationValues: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The set of configuration values for the add-on that\'s created. The values that you provide are validated against the schema in <a href="https://docs.aws.amazon.com/eks/latest/APIReference/API_DescribeAddonConfiguration.html">DescribeAddonConfiguration</a>.',
        ),
      ),
    ]),
  }),
)

export type UpdateAddonRequest = v.InferOutput<typeof UpdateAddonRequestSchema>

export const UpdateClusterConfigRequestSchema = v.partial(
  v.object({
    resourcesVpcConfig: VpcConfigRequestSchema,
    logging: v.intersect([
      LoggingSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Enable or disable exporting the Kubernetes control plane logs for your cluster to CloudWatch Logs. By default, cluster control plane logs aren\'t exported to CloudWatch Logs. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/control-plane-logs.html">Amazon EKS cluster control plane logs</a> in the <i> <i>Amazon EKS User Guide</i> </i>.</p> <note> <p>CloudWatch Logs ingestion, archive storage, and data scanning rates apply to exported control plane logs. For more information, see <a href="http://aws.amazon.com/cloudwatch/pricing/">CloudWatch Pricing</a>.</p> </note>',
        ),
      ),
    ]),
    clientRequestToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        ),
      ),
    ]),
  }),
)

export type UpdateClusterConfigRequest = v.InferOutput<typeof UpdateClusterConfigRequestSchema>

export const UpdateClusterVersionRequestSchema = v.object({
  version: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('The desired Kubernetes version following a successful update.')),
  ]),
  clientRequestToken: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        ),
      ),
    ]),
  ),
})

export type UpdateClusterVersionRequest = v.InferOutput<typeof UpdateClusterVersionRequestSchema>

export const UpdateLabelsPayloadSchema = v.pipe(
  v.partial(
    v.object({
      addOrUpdateLabels: v.intersect([
        LabelsMapSchema,
        v.pipe(v.any(), v.description('Kubernetes labels to be added or updated.')),
      ]),
      removeLabels: v.intersect([
        LabelsKeyListSchema,
        v.pipe(v.any(), v.description('Kubernetes labels to be removed.')),
      ]),
    }),
  ),
  v.description('An object representing a Kubernetes label change for a managed node group.'),
)

export type UpdateLabelsPayload = v.InferOutput<typeof UpdateLabelsPayloadSchema>

export const UpdateTaintsPayloadSchema = v.pipe(
  v.partial(
    v.object({
      addOrUpdateTaints: v.intersect([
        TaintsListSchema,
        v.pipe(v.any(), v.description('Kubernetes taints to be added or updated.')),
      ]),
      removeTaints: v.intersect([
        TaintsListSchema,
        v.pipe(v.any(), v.description('Kubernetes taints to remove.')),
      ]),
    }),
  ),
  v.description(
    'An object representing the details of an update to a taints payload. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/node-taints-managed-node-groups.html">Node taints on managed node groups</a>.',
  ),
)

export type UpdateTaintsPayload = v.InferOutput<typeof UpdateTaintsPayloadSchema>

export const UpdateNodegroupConfigRequestSchema = v.partial(
  v.object({
    labels: v.intersect([
      UpdateLabelsPayloadSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Kubernetes labels to be applied to the nodes in the node group after the update.',
        ),
      ),
    ]),
    taints: v.intersect([
      UpdateTaintsPayloadSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Kubernetes taints to be applied to the nodes in the node group after the update. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/node-taints-managed-node-groups.html">Node taints on managed node groups</a>.',
        ),
      ),
    ]),
    scalingConfig: v.intersect([
      NodegroupScalingConfigSchema,
      v.pipe(
        v.any(),
        v.description(
          'The scaling configuration details for the Auto Scaling group after the update.',
        ),
      ),
    ]),
    updateConfig: v.intersect([
      NodegroupUpdateConfigSchema,
      v.pipe(v.any(), v.description('The node group update configuration.')),
    ]),
    clientRequestToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        ),
      ),
    ]),
  }),
)

export type UpdateNodegroupConfigRequest = v.InferOutput<typeof UpdateNodegroupConfigRequestSchema>

export const UpdateNodegroupVersionRequestSchema = v.partial(
  v.object({
    version: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Kubernetes version to update to. If no version is specified, then the Kubernetes version of the node group does not change. You can specify the Kubernetes version of the cluster to update the node group to the latest AMI version of the cluster\'s Kubernetes version. If you specify <code>launchTemplate</code>, and your launch template uses a custom AMI, then don\'t specify <code>version</code>, or the node group update will fail. For more information about using launch templates with Amazon EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Launch template support</a> in the <i>Amazon EKS User Guide</i>.',
        ),
      ),
    ]),
    releaseVersion: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The AMI version of the Amazon EKS optimized AMI to use for the update. By default, the latest available AMI version for the node group\'s Kubernetes version is used. For information about Linux versions, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-linux-ami-versions.html">Amazon EKS optimized Amazon Linux AMI versions</a> in the <i>Amazon EKS User Guide</i>. Amazon EKS managed node groups support the November 2022 and later releases of the Windows AMIs. For information about Windows versions, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-ami-versions-windows.html">Amazon EKS optimized Windows AMI versions</a> in the <i>Amazon EKS User Guide</i>.</p> <p>If you specify <code>launchTemplate</code>, and your launch template uses a custom AMI, then don\'t specify <code>releaseVersion</code>, or the node group update will fail. For more information about using launch templates with Amazon EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Launch template support</a> in the <i>Amazon EKS User Guide</i>.</p>',
        ),
      ),
    ]),
    launchTemplate: v.intersect([
      LaunchTemplateSpecificationSchema,
      v.pipe(
        v.any(),
        v.description(
          "An object representing a node group's launch template specification. You can only update a node group using a launch template if the node group was originally deployed with a launch template.",
        ),
      ),
    ]),
    force: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          "Force the update if the existing node group's pods are unable to be drained due to a pod disruption budget issue. If an update fails because pods could not be drained, you can force the update after it fails to terminate the old node whether or not any pods are running on the node.",
        ),
      ),
    ]),
    clientRequestToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        ),
      ),
    ]),
  }),
)

export type UpdateNodegroupVersionRequest = v.InferOutput<
  typeof UpdateNodegroupVersionRequestSchema
>

export const LabelKeySchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(63))

export type LabelKey = v.InferOutput<typeof LabelKeySchema>

export const RequiredClaimsKeySchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(63))

export type RequiredClaimsKey = v.InferOutput<typeof RequiredClaimsKeySchema>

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

export const postClustersNameEncryptionConfigAssociateHandler = defineHandler({
  param: v.object({ name: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    encryptionConfig: v.pipe(
      v.pipe(v.array(EncryptionConfigSchema), v.maxLength(1)),
      v.description('The configuration you are using for encryption.'),
    ),
    clientRequestToken: v.optional(
      v.pipe(
        v.string(),
        v.description('The client request token you are using with the encryption configuration.'),
      ),
    ),
  }),
  response: AssociateEncryptionConfigResponseSchema,
})

export const postClustersNameIdentityProviderConfigsAssociateHandler = defineHandler({
  param: v.object({ name: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    oidc: v.pipe(
      v.partial(
        v.object({
          identityProviderConfigName: v.intersect([
            StringSchema,
            v.pipe(v.any(), v.description('The name of the OIDC provider configuration.')),
          ]),
          issuerUrl: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                "The URL of the OpenID identity provider that allows the API server to discover public signing keys for verifying tokens. The URL must begin with <code>https://</code> and should correspond to the <code>iss</code> claim in the provider's OIDC ID tokens. Per the OIDC standard, path components are allowed but query parameters are not. Typically the URL consists of only a hostname, like <code>https://server.example.org</code> or <code>https://example.com</code>. This URL should point to the level below <code>.well-known/openid-configuration</code> and must be publicly accessible over the internet.",
              ),
            ),
          ]),
          clientId: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'This is also known as <i>audience</i>. The ID for the client application that makes authentication requests to the OpenID identity provider.',
              ),
            ),
          ]),
          usernameClaim: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'The JSON Web Token (JWT) claim to use as the username. The default is <code>sub</code>, which is expected to be a unique identifier of the end user. You can choose other claims, such as <code>email</code> or <code>name</code>, depending on the OpenID identity provider. Claims other than <code>email</code> are prefixed with the issuer URL to prevent naming clashes with other plug-ins.',
              ),
            ),
          ]),
          usernamePrefix: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'The prefix that is prepended to username claims to prevent clashes with existing names. If you do not provide this field, and <code>username</code> is a value other than <code>email</code>, the prefix defaults to <code>issuerurl#</code>. You can use the value <code>-</code> to disable all prefixing.',
              ),
            ),
          ]),
          groupsClaim: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description('The JWT claim that the provider uses to return your groups.'),
            ),
          ]),
          groupsPrefix: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'The prefix that is prepended to group claims to prevent clashes with existing names (such as <code>system:</code> groups). For example, the value<code> oidc:</code> will create group names like <code>oidc:engineering</code> and <code>oidc:infra</code>.',
              ),
            ),
          ]),
          requiredClaims: v.intersect([
            RequiredClaimsMapSchema,
            v.pipe(
              v.any(),
              v.description(
                'The key value pairs that describe required claims in the identity token. If set, each claim is verified to be present in the token with a matching value. For the maximum number of claims that you can require, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/service-quotas.html">Amazon EKS service quotas</a> in the <i>Amazon EKS User Guide</i>.',
              ),
            ),
          ]),
        }),
      ),
      v.description(
        'An object representing an OpenID Connect (OIDC) configuration. Before associating an OIDC identity provider to your cluster, review the considerations in <a href="https://docs.aws.amazon.com/eks/latest/userguide/authenticate-oidc-identity-provider.html">Authenticating users for your cluster from an OpenID Connect identity provider</a> in the <i>Amazon EKS User Guide</i>.',
      ),
    ),
    tags: v.optional(
      v.pipe(
        v.record(v.string(), TagValueSchema),
        v.description(
          'The metadata to apply to the configuration to assist with categorization and organization. Each tag consists of a key and an optional value. You define both.',
        ),
      ),
    ),
    clientRequestToken: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        ),
      ),
    ),
  }),
  response: AssociateIdentityProviderConfigResponseSchema,
})

export const getClustersNameAddonsHandler = defineHandler({
  param: v.object({
    name: v.pipe(
      v.string(),
      v.regex(/^[0-9A-Za-z][A-Za-z0-9\-_]*/),
      v.minCodePoints(1),
      v.maxCodePoints(100),
    ),
  }),
  query: v.partial(
    v.object({
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
      nextToken: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListAddonsResponseSchema,
})

export const postClustersNameAddonsHandler = defineHandler({
  param: v.object({
    name: v.pipe(
      v.string(),
      v.regex(/^[0-9A-Za-z][A-Za-z0-9\-_]*/),
      v.minCodePoints(1),
      v.maxCodePoints(100),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    addonName: v.pipe(
      v.string(),
      v.description(
        'The name of the add-on. The name must match one of the names that <a href="https://docs.aws.amazon.com/eks/latest/APIReference/API_DescribeAddonVersions.html"> <code>DescribeAddonVersions</code> </a> returns.',
      ),
    ),
    addonVersion: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The version of the add-on. The version must match one of the versions returned by <a href="https://docs.aws.amazon.com/eks/latest/APIReference/API_DescribeAddonVersions.html"> <code>DescribeAddonVersions</code> </a>.',
        ),
      ),
    ),
    serviceAccountRoleArn: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description(
          '<p>The Amazon Resource Name (ARN) of an existing IAM role to bind to the add-on\'s service account. The role must be assigned the IAM permissions required by the add-on. If you don\'t specify an existing IAM role, then the add-on uses the permissions assigned to the node IAM role. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/create-node-role.html">Amazon EKS node IAM role</a> in the <i>Amazon EKS User Guide</i>.</p> <note> <p>To specify an existing IAM role, you must have an IAM OpenID Connect (OIDC) provider created for your cluster. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/enable-iam-roles-for-service-accounts.html">Enabling IAM roles for service accounts on your cluster</a> in the <i>Amazon EKS User Guide</i>.</p> </note>',
        ),
      ),
    ),
    resolveConflicts: v.optional(
      v.pipe(
        v.picklist(['OVERWRITE', 'NONE', 'PRESERVE']),
        v.description(
          '<p>How to resolve field value conflicts for an Amazon EKS add-on. Conflicts are handled based on the value you choose:</p> <ul> <li> <p> <b>None</b> – If the self-managed version of the add-on is installed on your cluster, Amazon EKS doesn\'t change the value. Creation of the add-on might fail.</p> </li> <li> <p> <b>Overwrite</b> – If the self-managed version of the add-on is installed on your cluster and the Amazon EKS default value is different than the existing value, Amazon EKS changes the value to the Amazon EKS default value.</p> </li> <li> <p> <b>Preserve</b> – Not supported. You can set this value when updating an add-on though. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/APIReference/API_UpdateAddon.html">UpdateAddon</a>.</p> </li> </ul> <p>If you don\'t currently have the self-managed version of the add-on installed on your cluster, the Amazon EKS add-on is installed. Amazon EKS sets all values to default values, regardless of the option that you specify.</p>',
        ),
      ),
    ),
    clientRequestToken: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        ),
      ),
    ),
    tags: v.optional(
      v.pipe(
        v.record(v.string(), TagValueSchema),
        v.description(
          'The metadata to apply to the cluster to assist with categorization and organization. Each tag consists of a key and an optional value. You define both.',
        ),
      ),
    ),
    configurationValues: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The set of configuration values for the add-on that\'s created. The values that you provide are validated against the schema in <a href="https://docs.aws.amazon.com/eks/latest/APIReference/API_DescribeAddonConfiguration.html"> <code>DescribeAddonConfiguration</code> </a>.',
        ),
      ),
    ),
  }),
  response: CreateAddonResponseSchema,
})

export const getClustersHandler = defineHandler({
  query: v.partial(
    v.object({
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
      nextToken: v.string(),
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(StringSchema),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListClustersResponseSchema,
})

export const postClustersHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    name: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^[0-9A-Za-z][A-Za-z0-9\-_]*/),
        v.minCodePoints(1),
        v.maxCodePoints(100),
      ),
      v.description('The unique name to give to your cluster.'),
    ),
    version: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "<p>The desired Kubernetes version for your cluster. If you don't specify a value here, the default version available in Amazon EKS is used.</p> <note> <p>The default version might not be the latest version available.</p> </note>",
        ),
      ),
    ),
    roleArn: v.pipe(
      v.string(),
      v.description(
        'The Amazon Resource Name (ARN) of the IAM role that provides permissions for the Kubernetes control plane to make calls to Amazon Web Services API operations on your behalf. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/service_IAM_role.html">Amazon EKS Service IAM Role</a> in the <i> <i>Amazon EKS User Guide</i> </i>.',
      ),
    ),
    resourcesVpcConfig: v.pipe(
      v.partial(
        v.object({
          subnetIds: v.intersect([
            StringListSchema,
            v.pipe(
              v.any(),
              v.description(
                'Specify subnets for your Amazon EKS nodes. Amazon EKS creates cross-account elastic network interfaces in these subnets to allow communication between your nodes and the Kubernetes control plane.',
              ),
            ),
          ]),
          securityGroupIds: v.intersect([
            StringListSchema,
            v.pipe(
              v.any(),
              v.description(
                'Specify one or more security groups for the cross-account elastic network interfaces that Amazon EKS creates to use that allow communication between your nodes and the Kubernetes control plane. If you don\'t specify any security groups, then familiarize yourself with the difference between Amazon EKS defaults for clusters deployed with Kubernetes. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/sec-group-reqs.html">Amazon EKS security group considerations</a> in the <i> <i>Amazon EKS User Guide</i> </i>.',
              ),
            ),
          ]),
          endpointPublicAccess: v.intersect([
            BoxedBooleanSchema,
            v.pipe(
              v.any(),
              v.description(
                'Set this value to <code>false</code> to disable public access to your cluster\'s Kubernetes API server endpoint. If you disable public access, your cluster\'s Kubernetes API server can only receive requests from within the cluster VPC. The default value for this parameter is <code>true</code>, which enables public access for your Kubernetes API server. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/cluster-endpoint.html">Amazon EKS cluster endpoint access control</a> in the <i> <i>Amazon EKS User Guide</i> </i>.',
              ),
            ),
          ]),
          endpointPrivateAccess: v.intersect([
            BoxedBooleanSchema,
            v.pipe(
              v.any(),
              v.description(
                'Set this value to <code>true</code> to enable private access for your cluster\'s Kubernetes API server endpoint. If you enable private access, Kubernetes API requests from within your cluster\'s VPC use the private VPC endpoint. The default value for this parameter is <code>false</code>, which disables private access for your Kubernetes API server. If you disable private access and you have nodes or Fargate pods in the cluster, then ensure that <code>publicAccessCidrs</code> includes the necessary CIDR blocks for communication with the nodes or Fargate pods. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/cluster-endpoint.html">Amazon EKS cluster endpoint access control</a> in the <i> <i>Amazon EKS User Guide</i> </i>.',
              ),
            ),
          ]),
          publicAccessCidrs: v.intersect([
            StringListSchema,
            v.pipe(
              v.any(),
              v.description(
                'The CIDR blocks that are allowed access to your cluster\'s public Kubernetes API server endpoint. Communication to the endpoint from addresses outside of the CIDR blocks that you specify is denied. The default value is <code>0.0.0.0/0</code>. If you\'ve disabled private endpoint access and you have nodes or Fargate pods in the cluster, then ensure that you specify the necessary CIDR blocks. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/cluster-endpoint.html">Amazon EKS cluster endpoint access control</a> in the <i> <i>Amazon EKS User Guide</i> </i>.',
              ),
            ),
          ]),
        }),
      ),
      v.description(
        'An object representing the VPC configuration to use for an Amazon EKS cluster.',
      ),
    ),
    kubernetesNetworkConfig: v.optional(
      v.pipe(
        v.partial(
          v.object({
            serviceIpv4Cidr: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  "<p>Don't specify a value if you select <code>ipv6</code> for <b>ipFamily</b>. The CIDR block to assign Kubernetes service IP addresses from. If you don't specify a block, Kubernetes assigns addresses from either the <code>10.100.0.0/16</code> or <code>172.20.0.0/16</code> CIDR blocks. We recommend that you specify a block that does not overlap with resources in other networks that are peered or connected to your VPC. The block must meet the following requirements:</p> <ul> <li> <p>Within one of the following private IP address blocks: <code>10.0.0.0/8</code>, <code>172.16.0.0/12</code>, or <code>192.168.0.0/16</code>.</p> </li> <li> <p>Doesn't overlap with any CIDR block assigned to the VPC that you selected for VPC.</p> </li> <li> <p>Between /24 and /12.</p> </li> </ul> <important> <p>You can only specify a custom CIDR block when you create a cluster and can't change this value once the cluster is created.</p> </important>",
                ),
              ),
            ]),
            ipFamily: v.intersect([
              IpFamilySchema,
              v.pipe(
                v.any(),
                v.description(
                  "<p>Specify which IP family is used to assign Kubernetes pod and service IP addresses. If you don't specify a value, <code>ipv4</code> is used by default. You can only specify an IP family when you create a cluster and can't change this value once the cluster is created. If you specify <code>ipv6</code>, the VPC and subnets that you specify for cluster creation must have both <code>IPv4</code> and <code>IPv6</code> CIDR blocks assigned to them. You can't specify <code>ipv6</code> for clusters in China Regions.</p> <p>You can only specify <code>ipv6</code> for <code>1.21</code> and later clusters that use version <code>1.10.1</code> or later of the Amazon VPC CNI add-on. If you specify <code>ipv6</code>, then ensure that your VPC meets the requirements listed in the considerations listed in <a href=\"https://docs.aws.amazon.com/eks/latest/userguide/cni-ipv6.html\">Assigning IPv6 addresses to pods and services</a> in the Amazon EKS User Guide. Kubernetes assigns services <code>IPv6</code> addresses from the unique local address range <code>(fc00::/7)</code>. You can't specify a custom <code>IPv6</code> CIDR block. Pod addresses are assigned from the subnet's <code>IPv6</code> CIDR.</p>",
                ),
              ),
            ]),
          }),
        ),
        v.description('The Kubernetes network configuration for the cluster.'),
      ),
    ),
    logging: v.optional(
      v.pipe(
        v.partial(
          v.object({
            clusterLogging: v.intersect([
              LogSetupsSchema,
              v.pipe(
                v.any(),
                v.description('The cluster control plane logging configuration for your cluster.'),
              ),
            ]),
          }),
        ),
        v.description(
          'An object representing the logging configuration for resources in your cluster.',
        ),
      ),
    ),
    clientRequestToken: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        ),
      ),
    ),
    tags: v.optional(
      v.pipe(
        v.record(v.string(), TagValueSchema),
        v.description(
          'The metadata to apply to the cluster to assist with categorization and organization. Each tag consists of a key and an optional value. You define both.',
        ),
      ),
    ),
    encryptionConfig: v.optional(
      v.pipe(
        v.pipe(v.array(EncryptionConfigSchema), v.maxLength(1)),
        v.description('The encryption configuration for the cluster.'),
      ),
    ),
    outpostConfig: v.optional(
      v.pipe(
        v.partial(
          v.object({
            outpostArns: v.intersect([
              StringListSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The ARN of the Outpost that you want to use for your local Amazon EKS cluster on Outposts. Only a single Outpost ARN is supported.',
                ),
              ),
            ]),
            controlPlaneInstanceType: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>The Amazon EC2 instance type that you want to use for your local Amazon EKS cluster on Outposts. Choose an instance type based on the number of nodes that your cluster will have. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-outposts-capacity-considerations.html">Capacity considerations</a> in the <i>Amazon EKS User Guide</i>.</p> <p>The instance type that you specify is used for all Kubernetes control plane instances. The instance type can\'t be changed after cluster creation. The control plane is not automatically scaled by Amazon EKS.</p> <p> </p>',
                ),
              ),
            ]),
            controlPlanePlacement: v.intersect([
              ControlPlanePlacementRequestSchema,
              v.pipe(
                v.any(),
                v.description(
                  'An object representing the placement configuration for all the control plane instances of your local Amazon EKS cluster on an Amazon Web Services Outpost. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-outposts-capacity-considerations.html">Capacity considerations</a> in the <i>Amazon EKS User Guide</i>.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'The configuration of your local Amazon EKS cluster on an Amazon Web Services Outpost. Before creating a cluster on an Outpost, review <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-outposts-local-cluster-create.html">Creating a local cluster on an Outpost</a> in the <i>Amazon EKS User Guide</i>. This API isn\'t available for Amazon EKS clusters on the Amazon Web Services cloud.',
        ),
      ),
    ),
  }),
  response: CreateClusterResponseSchema,
})

export const getClustersNameFargateProfilesHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
      nextToken: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListFargateProfilesResponseSchema,
})

export const postClustersNameFargateProfilesHandler = defineHandler({
  param: v.object({ name: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    fargateProfileName: v.pipe(v.string(), v.description('The name of the Fargate profile.')),
    podExecutionRoleArn: v.pipe(
      v.string(),
      v.description(
        'The Amazon Resource Name (ARN) of the pod execution role to use for pods that match the selectors in the Fargate profile. The pod execution role allows Fargate infrastructure to register with your cluster as a node, and it provides read access to Amazon ECR image repositories. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/pod-execution-role.html">Pod Execution Role</a> in the <i>Amazon EKS User Guide</i>.',
      ),
    ),
    subnets: v.optional(
      v.pipe(
        v.array(StringSchema),
        v.description(
          'The IDs of subnets to launch your pods into. At this time, pods running on Fargate are not assigned public IP addresses, so only private subnets (with no direct route to an Internet Gateway) are accepted for this parameter.',
        ),
      ),
    ),
    selectors: v.optional(
      v.pipe(
        v.array(FargateProfileSelectorSchema),
        v.description(
          'The selectors to match for pods to use this Fargate profile. Each selector must have an associated namespace. Optionally, you can also specify labels for a namespace. You may specify up to five selectors in a Fargate profile.',
        ),
      ),
    ),
    clientRequestToken: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        ),
      ),
    ),
    tags: v.optional(
      v.pipe(
        v.record(v.string(), TagValueSchema),
        v.description(
          'The metadata to apply to the Fargate profile to assist with categorization and organization. Each tag consists of a key and an optional value. You define both. Fargate profile tags do not propagate to any other resources associated with the Fargate profile, such as the pods that are scheduled with it.',
        ),
      ),
    ),
  }),
  response: CreateFargateProfileResponseSchema,
})

export const getClustersNameNodeGroupsHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
      nextToken: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListNodegroupsResponseSchema,
})

export const postClustersNameNodeGroupsHandler = defineHandler({
  param: v.object({ name: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    nodegroupName: v.pipe(v.string(), v.description('The unique name to give your node group.')),
    scalingConfig: v.optional(
      v.pipe(
        v.partial(
          v.object({
            minSize: v.intersect([
              ZeroCapacitySchema,
              v.pipe(
                v.any(),
                v.description(
                  'The minimum number of nodes that the managed node group can scale in to.',
                ),
              ),
            ]),
            maxSize: v.intersect([
              CapacitySchema,
              v.pipe(
                v.any(),
                v.description(
                  'The maximum number of nodes that the managed node group can scale out to. For information about the maximum number that you can specify, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/service-quotas.html">Amazon EKS service quotas</a> in the <i>Amazon EKS User Guide</i>.',
                ),
              ),
            ]),
            desiredSize: v.intersect([
              ZeroCapacitySchema,
              v.pipe(
                v.any(),
                v.description(
                  "<p>The current number of nodes that the managed node group should maintain.</p> <important> <p>If you use Cluster Autoscaler, you shouldn't change the desiredSize value directly, as this can cause the Cluster Autoscaler to suddenly scale up or scale down.</p> </important> <p>Whenever this parameter changes, the number of worker nodes in the node group is updated to the specified size. If this parameter is given a value that is smaller than the current number of running worker nodes, the necessary number of worker nodes are terminated to match the given value. When using CloudFormation, no action occurs if you remove this parameter from your CFN template.</p> <p>This parameter can be different from minSize in some cases, such as when starting with extra hosts for testing. This parameter can also be different when you want to start with an estimated number of needed hosts, but let Cluster Autoscaler reduce the number if there are too many. When Cluster Autoscaler is used, the desiredSize parameter is altered by Cluster Autoscaler (but can be out-of-date for short periods of time). Cluster Autoscaler doesn't scale a managed node group lower than minSize or higher than maxSize.</p>",
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'An object representing the scaling configuration details for the Auto Scaling group that is associated with your node group. When creating a node group, you must specify all or none of the properties. When updating a node group, you can specify any or none of the properties.',
        ),
      ),
    ),
    diskSize: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The root device disk size (in GiB) for your node group instances. The default disk size is 20 GiB for Linux and Bottlerocket. The default disk size is 50 GiB for Windows. If you specify <code>launchTemplate</code>, then don\'t specify <code>diskSize</code>, or the node group deployment will fail. For more information about using launch templates with Amazon EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Launch template support</a> in the <i>Amazon EKS User Guide</i>.',
        ),
      ),
    ),
    subnets: v.pipe(
      v.array(StringSchema),
      v.description(
        'The subnets to use for the Auto Scaling group that is created for your node group. If you specify <code>launchTemplate</code>, then don\'t specify <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateNetworkInterface.html"> <code>SubnetId</code> </a> in your launch template, or the node group deployment will fail. For more information about using launch templates with Amazon EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Launch template support</a> in the <i>Amazon EKS User Guide</i>.',
      ),
    ),
    instanceTypes: v.optional(
      v.pipe(
        v.array(StringSchema),
        v.description(
          'Specify the instance types for a node group. If you specify a GPU instance type, make sure to also specify an applicable GPU AMI type with the <code>amiType</code> parameter. If you specify <code>launchTemplate</code>, then you can specify zero or one instance type in your launch template <i>or</i> you can specify 0-20 instance types for <code>instanceTypes</code>. If however, you specify an instance type in your launch template <i>and</i> specify any <code>instanceTypes</code>, the node group deployment will fail. If you don\'t specify an instance type in a launch template or for <code>instanceTypes</code>, then <code>t3.medium</code> is used, by default. If you specify <code>Spot</code> for <code>capacityType</code>, then we recommend specifying multiple values for <code>instanceTypes</code>. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/managed-node-groups.html#managed-node-group-capacity-types">Managed node group capacity types</a> and <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Launch template support</a> in the <i>Amazon EKS User Guide</i>.',
        ),
      ),
    ),
    amiType: v.optional(
      v.pipe(
        v.picklist([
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
        ]),
        v.description(
          'The AMI type for your node group. If you specify <code>launchTemplate</code>, and your launch template uses a custom AMI, then don\'t specify <code>amiType</code>, or the node group deployment will fail. If your launch template uses a Windows custom AMI, then add <code>eks:kube-proxy-windows</code> to your Windows nodes <code>rolearn</code> in the <code>aws-auth</code> <code>ConfigMap</code>. For more information about using launch templates with Amazon EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Launch template support</a> in the <i>Amazon EKS User Guide</i>.',
        ),
      ),
    ),
    remoteAccess: v.optional(
      v.pipe(
        v.partial(
          v.object({
            ec2SshKey: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The Amazon EC2 SSH key name that provides access for SSH communication with the nodes in the managed node group. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-key-pairs.html">Amazon EC2 key pairs and Linux instances</a> in the <i>Amazon Elastic Compute Cloud User Guide for Linux Instances</i>. For Windows, an Amazon EC2 SSH key is used to obtain the RDP password. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/ec2-key-pairs.html">Amazon EC2 key pairs and Windows instances</a> in the <i>Amazon Elastic Compute Cloud User Guide for Windows Instances</i>.',
                ),
              ),
            ]),
            sourceSecurityGroups: v.intersect([
              StringListSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The security group IDs that are allowed SSH access (port 22) to the nodes. For Windows, the port is 3389. If you specify an Amazon EC2 SSH key but don\'t specify a source security group when you create a managed node group, then the port on the nodes is opened to the internet (<code>0.0.0.0/0</code>). For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/VPC_SecurityGroups.html">Security Groups for Your VPC</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'An object representing the remote access configuration for the managed node group.',
        ),
      ),
    ),
    nodeRole: v.pipe(
      v.string(),
      v.description(
        'The Amazon Resource Name (ARN) of the IAM role to associate with your node group. The Amazon EKS worker node <code>kubelet</code> daemon makes calls to Amazon Web Services APIs on your behalf. Nodes receive permissions for these API calls through an IAM instance profile and associated policies. Before you can launch nodes and register them into a cluster, you must create an IAM role for those nodes to use when they are launched. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/create-node-role.html">Amazon EKS node IAM role</a> in the <i> <i>Amazon EKS User Guide</i> </i>. If you specify <code>launchTemplate</code>, then don\'t specify <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_IamInstanceProfile.html"> <code>IamInstanceProfile</code> </a> in your launch template, or the node group deployment will fail. For more information about using launch templates with Amazon EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Launch template support</a> in the <i>Amazon EKS User Guide</i>.',
      ),
    ),
    labels: v.optional(
      v.pipe(
        v.record(v.string(), LabelValueSchema),
        v.description(
          'The Kubernetes labels to be applied to the nodes in the node group when they are created.',
        ),
      ),
    ),
    taints: v.optional(
      v.pipe(
        v.array(TaintSchema),
        v.description(
          'The Kubernetes taints to be applied to the nodes in the node group. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/node-taints-managed-node-groups.html">Node taints on managed node groups</a>.',
        ),
      ),
    ),
    tags: v.optional(
      v.pipe(
        v.record(v.string(), TagValueSchema),
        v.description(
          'The metadata to apply to the node group to assist with categorization and organization. Each tag consists of a key and an optional value. You define both. Node group tags do not propagate to any other resources associated with the node group, such as the Amazon EC2 instances or subnets.',
        ),
      ),
    ),
    clientRequestToken: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        ),
      ),
    ),
    launchTemplate: v.optional(
      v.pipe(
        v.partial(
          v.object({
            name: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>The name of the launch template.</p> <p>You must specify either the launch template name or the launch template ID in the request, but not both.</p>',
                ),
              ),
            ]),
            version: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  "The version number of the launch template to use. If no version is specified, then the template's default version is used.",
                ),
              ),
            ]),
            id: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>The ID of the launch template.</p> <p>You must specify either the launch template ID or the launch template name in the request, but not both.</p>',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          '<p>An object representing a node group launch template specification. The launch template can\'t include <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateNetworkInterface.html"> <code>SubnetId</code> </a>, <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_IamInstanceProfile.html"> <code>IamInstanceProfile</code> </a>, <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_RequestSpotInstances.html"> <code>RequestSpotInstances</code> </a>, <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_HibernationOptionsRequest.html"> <code>HibernationOptions</code> </a>, or <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_TerminateInstances.html"> <code>TerminateInstances</code> </a>, or the node group deployment or update will fail. For more information about launch templates, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateLaunchTemplate.html"> <code>CreateLaunchTemplate</code> </a> in the Amazon EC2 API Reference. For more information about using launch templates with Amazon EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Launch template support</a> in the <i>Amazon EKS User Guide</i>.</p> <p>You must specify either the launch template ID or the launch template name in the request, but not both.</p>',
        ),
      ),
    ),
    updateConfig: v.optional(
      v.pipe(
        v.partial(
          v.object({
            maxUnavailable: v.intersect([
              NonZeroIntegerSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The maximum number of nodes unavailable at once during a version update. Nodes will be updated in parallel. This value or <code>maxUnavailablePercentage</code> is required to have a value.The maximum number is 100.',
                ),
              ),
            ]),
            maxUnavailablePercentage: v.intersect([
              PercentCapacitySchema,
              v.pipe(
                v.any(),
                v.description(
                  'The maximum percentage of nodes unavailable during a version update. This percentage of nodes will be updated in parallel, up to 100 nodes at once. This value or <code>maxUnavailable</code> is required to have a value.',
                ),
              ),
            ]),
          }),
        ),
        v.description('The node group update configuration.'),
      ),
    ),
    capacityType: v.optional(
      v.pipe(
        v.picklist(['ON_DEMAND', 'SPOT']),
        v.description('The capacity type for your node group.'),
      ),
    ),
    version: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The Kubernetes version to use for your managed nodes. By default, the Kubernetes version of the cluster is used, and this is the only accepted specified value. If you specify <code>launchTemplate</code>, and your launch template uses a custom AMI, then don\'t specify <code>version</code>, or the node group deployment will fail. For more information about using launch templates with Amazon EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Launch template support</a> in the <i>Amazon EKS User Guide</i>.',
        ),
      ),
    ),
    releaseVersion: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '<p>The AMI version of the Amazon EKS optimized AMI to use with your node group. By default, the latest available AMI version for the node group\'s current Kubernetes version is used. For information about Linux versions, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-linux-ami-versions.html">Amazon EKS optimized Amazon Linux AMI versions</a> in the <i>Amazon EKS User Guide</i>. Amazon EKS managed node groups support the November 2022 and later releases of the Windows AMIs. For information about Windows versions, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-ami-versions-windows.html">Amazon EKS optimized Windows AMI versions</a> in the <i>Amazon EKS User Guide</i>.</p> <p>If you specify <code>launchTemplate</code>, and your launch template uses a custom AMI, then don\'t specify <code>releaseVersion</code>, or the node group deployment will fail. For more information about using launch templates with Amazon EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Launch template support</a> in the <i>Amazon EKS User Guide</i>.</p>',
        ),
      ),
    ),
  }),
  response: CreateNodegroupResponseSchema,
})

export const getClustersNameAddonsAddonNameHandler = defineHandler({
  param: v.object({
    name: v.pipe(
      v.string(),
      v.regex(/^[0-9A-Za-z][A-Za-z0-9\-_]*/),
      v.minCodePoints(1),
      v.maxCodePoints(100),
    ),
    addonName: v.string(),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DescribeAddonResponseSchema,
})

export const deleteClustersNameAddonsAddonNameHandler = defineHandler({
  param: v.object({
    name: v.pipe(
      v.string(),
      v.regex(/^[0-9A-Za-z][A-Za-z0-9\-_]*/),
      v.minCodePoints(1),
      v.maxCodePoints(100),
    ),
    addonName: v.string(),
  }),
  query: v.partial(
    v.object({
      preserve: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DeleteAddonResponseSchema,
})

export const getClustersNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DescribeClusterResponseSchema,
})

export const deleteClustersNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DeleteClusterResponseSchema,
})

export const getClustersNameFargateProfilesFargateProfileNameHandler = defineHandler({
  param: v.object({ name: v.string(), fargateProfileName: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DescribeFargateProfileResponseSchema,
})

export const deleteClustersNameFargateProfilesFargateProfileNameHandler = defineHandler({
  param: v.object({ name: v.string(), fargateProfileName: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DeleteFargateProfileResponseSchema,
})

export const getClustersNameNodeGroupsNodegroupNameHandler = defineHandler({
  param: v.object({ name: v.string(), nodegroupName: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DescribeNodegroupResponseSchema,
})

export const deleteClustersNameNodeGroupsNodegroupNameHandler = defineHandler({
  param: v.object({ name: v.string(), nodegroupName: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DeleteNodegroupResponseSchema,
})

export const postClustersNameIdentityProviderConfigsDescribeHandler = defineHandler({
  param: v.object({ name: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    identityProviderConfig: v.pipe(
      v.partial(
        v.object({
          type: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'The type of the identity provider configuration. The only type available is <code>oidc</code>.',
              ),
            ),
          ]),
          name: v.intersect([
            StringSchema,
            v.pipe(v.any(), v.description('The name of the identity provider configuration.')),
          ]),
        }),
      ),
      v.description('An object representing an identity provider configuration.'),
    ),
  }),
  response: DescribeIdentityProviderConfigResponseSchema,
})

export const getClustersNameUpdatesUpdateIdHandler = defineHandler({
  param: v.object({ name: v.string(), updateId: v.string() }),
  query: v.partial(v.object({ nodegroupName: v.string(), addonName: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DescribeUpdateResponseSchema,
})

export const postClustersNameIdentityProviderConfigsDisassociateHandler = defineHandler({
  param: v.object({ name: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    identityProviderConfig: v.pipe(
      v.partial(
        v.object({
          type: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'The type of the identity provider configuration. The only type available is <code>oidc</code>.',
              ),
            ),
          ]),
          name: v.intersect([
            StringSchema,
            v.pipe(v.any(), v.description('The name of the identity provider configuration.')),
          ]),
        }),
      ),
      v.description('An object representing an identity provider configuration.'),
    ),
    clientRequestToken: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        ),
      ),
    ),
  }),
  response: DisassociateIdentityProviderConfigResponseSchema,
})

export const getClustersNameIdentityProviderConfigsHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
      nextToken: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListIdentityProviderConfigsResponseSchema,
})

export const getClustersNameUpdatesHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      nodegroupName: v.string(),
      addonName: v.string(),
      nextToken: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListUpdatesResponseSchema,
})

export const postClustersNameUpdatesHandler = defineHandler({
  param: v.object({ name: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    version: v.pipe(
      v.string(),
      v.description('The desired Kubernetes version following a successful update.'),
    ),
    clientRequestToken: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        ),
      ),
    ),
  }),
  response: UpdateClusterVersionResponseSchema,
})

export const postClustersNameAddonsAddonNameUpdateHandler = defineHandler({
  param: v.object({
    name: v.pipe(
      v.string(),
      v.regex(/^[0-9A-Za-z][A-Za-z0-9\-_]*/),
      v.minCodePoints(1),
      v.maxCodePoints(100),
    ),
    addonName: v.string(),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      addonVersion: v.pipe(
        v.string(),
        v.description(
          'The version of the add-on. The version must match one of the versions returned by <a href="https://docs.aws.amazon.com/eks/latest/APIReference/API_DescribeAddonVersions.html"> <code>DescribeAddonVersions</code> </a>.',
        ),
      ),
      serviceAccountRoleArn: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description(
          '<p>The Amazon Resource Name (ARN) of an existing IAM role to bind to the add-on\'s service account. The role must be assigned the IAM permissions required by the add-on. If you don\'t specify an existing IAM role, then the add-on uses the permissions assigned to the node IAM role. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/create-node-role.html">Amazon EKS node IAM role</a> in the <i>Amazon EKS User Guide</i>.</p> <note> <p>To specify an existing IAM role, you must have an IAM OpenID Connect (OIDC) provider created for your cluster. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/enable-iam-roles-for-service-accounts.html">Enabling IAM roles for service accounts on your cluster</a> in the <i>Amazon EKS User Guide</i>.</p> </note>',
        ),
      ),
      resolveConflicts: v.pipe(
        v.picklist(['OVERWRITE', 'NONE', 'PRESERVE']),
        v.description(
          "<p>How to resolve field value conflicts for an Amazon EKS add-on if you've changed a value from the Amazon EKS default value. Conflicts are handled based on the option you choose:</p> <ul> <li> <p> <b>None</b> – Amazon EKS doesn't change the value. The update might fail.</p> </li> <li> <p> <b>Overwrite</b> – Amazon EKS overwrites the changed value back to the Amazon EKS default value.</p> </li> <li> <p> <b>Preserve</b> – Amazon EKS preserves the value. If you choose this option, we recommend that you test any field and value changes on a non-production cluster before updating the add-on on your production cluster.</p> </li> </ul>",
        ),
      ),
      clientRequestToken: v.pipe(
        v.string(),
        v.description(
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        ),
      ),
      configurationValues: v.pipe(
        v.string(),
        v.description(
          'The set of configuration values for the add-on that\'s created. The values that you provide are validated against the schema in <a href="https://docs.aws.amazon.com/eks/latest/APIReference/API_DescribeAddonConfiguration.html">DescribeAddonConfiguration</a>.',
        ),
      ),
    }),
  ),
  response: UpdateAddonResponseSchema,
})

export const postClustersNameUpdateConfigHandler = defineHandler({
  param: v.object({ name: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      resourcesVpcConfig: v.pipe(
        v.partial(
          v.object({
            subnetIds: v.intersect([
              StringListSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Specify subnets for your Amazon EKS nodes. Amazon EKS creates cross-account elastic network interfaces in these subnets to allow communication between your nodes and the Kubernetes control plane.',
                ),
              ),
            ]),
            securityGroupIds: v.intersect([
              StringListSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Specify one or more security groups for the cross-account elastic network interfaces that Amazon EKS creates to use that allow communication between your nodes and the Kubernetes control plane. If you don\'t specify any security groups, then familiarize yourself with the difference between Amazon EKS defaults for clusters deployed with Kubernetes. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/sec-group-reqs.html">Amazon EKS security group considerations</a> in the <i> <i>Amazon EKS User Guide</i> </i>.',
                ),
              ),
            ]),
            endpointPublicAccess: v.intersect([
              BoxedBooleanSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Set this value to <code>false</code> to disable public access to your cluster\'s Kubernetes API server endpoint. If you disable public access, your cluster\'s Kubernetes API server can only receive requests from within the cluster VPC. The default value for this parameter is <code>true</code>, which enables public access for your Kubernetes API server. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/cluster-endpoint.html">Amazon EKS cluster endpoint access control</a> in the <i> <i>Amazon EKS User Guide</i> </i>.',
                ),
              ),
            ]),
            endpointPrivateAccess: v.intersect([
              BoxedBooleanSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Set this value to <code>true</code> to enable private access for your cluster\'s Kubernetes API server endpoint. If you enable private access, Kubernetes API requests from within your cluster\'s VPC use the private VPC endpoint. The default value for this parameter is <code>false</code>, which disables private access for your Kubernetes API server. If you disable private access and you have nodes or Fargate pods in the cluster, then ensure that <code>publicAccessCidrs</code> includes the necessary CIDR blocks for communication with the nodes or Fargate pods. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/cluster-endpoint.html">Amazon EKS cluster endpoint access control</a> in the <i> <i>Amazon EKS User Guide</i> </i>.',
                ),
              ),
            ]),
            publicAccessCidrs: v.intersect([
              StringListSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The CIDR blocks that are allowed access to your cluster\'s public Kubernetes API server endpoint. Communication to the endpoint from addresses outside of the CIDR blocks that you specify is denied. The default value is <code>0.0.0.0/0</code>. If you\'ve disabled private endpoint access and you have nodes or Fargate pods in the cluster, then ensure that you specify the necessary CIDR blocks. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/cluster-endpoint.html">Amazon EKS cluster endpoint access control</a> in the <i> <i>Amazon EKS User Guide</i> </i>.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'An object representing the VPC configuration to use for an Amazon EKS cluster.',
        ),
      ),
      logging: v.pipe(
        v.partial(
          v.object({
            clusterLogging: v.intersect([
              LogSetupsSchema,
              v.pipe(
                v.any(),
                v.description('The cluster control plane logging configuration for your cluster.'),
              ),
            ]),
          }),
        ),
        v.description(
          'An object representing the logging configuration for resources in your cluster.',
        ),
      ),
      clientRequestToken: v.pipe(
        v.string(),
        v.description(
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        ),
      ),
    }),
  ),
  response: UpdateClusterConfigResponseSchema,
})

export const postClustersNameNodeGroupsNodegroupNameUpdateConfigHandler = defineHandler({
  param: v.object({ name: v.string(), nodegroupName: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      labels: v.pipe(
        v.partial(
          v.object({
            addOrUpdateLabels: v.intersect([
              LabelsMapSchema,
              v.pipe(v.any(), v.description('Kubernetes labels to be added or updated.')),
            ]),
            removeLabels: v.intersect([
              LabelsKeyListSchema,
              v.pipe(v.any(), v.description('Kubernetes labels to be removed.')),
            ]),
          }),
        ),
        v.description('An object representing a Kubernetes label change for a managed node group.'),
      ),
      taints: v.pipe(
        v.partial(
          v.object({
            addOrUpdateTaints: v.intersect([
              TaintsListSchema,
              v.pipe(v.any(), v.description('Kubernetes taints to be added or updated.')),
            ]),
            removeTaints: v.intersect([
              TaintsListSchema,
              v.pipe(v.any(), v.description('Kubernetes taints to remove.')),
            ]),
          }),
        ),
        v.description(
          'An object representing the details of an update to a taints payload. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/node-taints-managed-node-groups.html">Node taints on managed node groups</a>.',
        ),
      ),
      scalingConfig: v.pipe(
        v.partial(
          v.object({
            minSize: v.intersect([
              ZeroCapacitySchema,
              v.pipe(
                v.any(),
                v.description(
                  'The minimum number of nodes that the managed node group can scale in to.',
                ),
              ),
            ]),
            maxSize: v.intersect([
              CapacitySchema,
              v.pipe(
                v.any(),
                v.description(
                  'The maximum number of nodes that the managed node group can scale out to. For information about the maximum number that you can specify, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/service-quotas.html">Amazon EKS service quotas</a> in the <i>Amazon EKS User Guide</i>.',
                ),
              ),
            ]),
            desiredSize: v.intersect([
              ZeroCapacitySchema,
              v.pipe(
                v.any(),
                v.description(
                  "<p>The current number of nodes that the managed node group should maintain.</p> <important> <p>If you use Cluster Autoscaler, you shouldn't change the desiredSize value directly, as this can cause the Cluster Autoscaler to suddenly scale up or scale down.</p> </important> <p>Whenever this parameter changes, the number of worker nodes in the node group is updated to the specified size. If this parameter is given a value that is smaller than the current number of running worker nodes, the necessary number of worker nodes are terminated to match the given value. When using CloudFormation, no action occurs if you remove this parameter from your CFN template.</p> <p>This parameter can be different from minSize in some cases, such as when starting with extra hosts for testing. This parameter can also be different when you want to start with an estimated number of needed hosts, but let Cluster Autoscaler reduce the number if there are too many. When Cluster Autoscaler is used, the desiredSize parameter is altered by Cluster Autoscaler (but can be out-of-date for short periods of time). Cluster Autoscaler doesn't scale a managed node group lower than minSize or higher than maxSize.</p>",
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'An object representing the scaling configuration details for the Auto Scaling group that is associated with your node group. When creating a node group, you must specify all or none of the properties. When updating a node group, you can specify any or none of the properties.',
        ),
      ),
      updateConfig: v.pipe(
        v.partial(
          v.object({
            maxUnavailable: v.intersect([
              NonZeroIntegerSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The maximum number of nodes unavailable at once during a version update. Nodes will be updated in parallel. This value or <code>maxUnavailablePercentage</code> is required to have a value.The maximum number is 100.',
                ),
              ),
            ]),
            maxUnavailablePercentage: v.intersect([
              PercentCapacitySchema,
              v.pipe(
                v.any(),
                v.description(
                  'The maximum percentage of nodes unavailable during a version update. This percentage of nodes will be updated in parallel, up to 100 nodes at once. This value or <code>maxUnavailable</code> is required to have a value.',
                ),
              ),
            ]),
          }),
        ),
        v.description('The node group update configuration.'),
      ),
      clientRequestToken: v.pipe(
        v.string(),
        v.description(
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        ),
      ),
    }),
  ),
  response: UpdateNodegroupConfigResponseSchema,
})

export const postClustersNameNodeGroupsNodegroupNameUpdateVersionHandler = defineHandler({
  param: v.object({ name: v.string(), nodegroupName: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      version: v.pipe(
        v.string(),
        v.description(
          'The Kubernetes version to update to. If no version is specified, then the Kubernetes version of the node group does not change. You can specify the Kubernetes version of the cluster to update the node group to the latest AMI version of the cluster\'s Kubernetes version. If you specify <code>launchTemplate</code>, and your launch template uses a custom AMI, then don\'t specify <code>version</code>, or the node group update will fail. For more information about using launch templates with Amazon EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Launch template support</a> in the <i>Amazon EKS User Guide</i>.',
        ),
      ),
      releaseVersion: v.pipe(
        v.string(),
        v.description(
          '<p>The AMI version of the Amazon EKS optimized AMI to use for the update. By default, the latest available AMI version for the node group\'s Kubernetes version is used. For information about Linux versions, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-linux-ami-versions.html">Amazon EKS optimized Amazon Linux AMI versions</a> in the <i>Amazon EKS User Guide</i>. Amazon EKS managed node groups support the November 2022 and later releases of the Windows AMIs. For information about Windows versions, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-ami-versions-windows.html">Amazon EKS optimized Windows AMI versions</a> in the <i>Amazon EKS User Guide</i>.</p> <p>If you specify <code>launchTemplate</code>, and your launch template uses a custom AMI, then don\'t specify <code>releaseVersion</code>, or the node group update will fail. For more information about using launch templates with Amazon EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Launch template support</a> in the <i>Amazon EKS User Guide</i>.</p>',
        ),
      ),
      launchTemplate: v.pipe(
        v.partial(
          v.object({
            name: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>The name of the launch template.</p> <p>You must specify either the launch template name or the launch template ID in the request, but not both.</p>',
                ),
              ),
            ]),
            version: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  "The version number of the launch template to use. If no version is specified, then the template's default version is used.",
                ),
              ),
            ]),
            id: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>The ID of the launch template.</p> <p>You must specify either the launch template ID or the launch template name in the request, but not both.</p>',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          '<p>An object representing a node group launch template specification. The launch template can\'t include <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateNetworkInterface.html"> <code>SubnetId</code> </a>, <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_IamInstanceProfile.html"> <code>IamInstanceProfile</code> </a>, <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_RequestSpotInstances.html"> <code>RequestSpotInstances</code> </a>, <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_HibernationOptionsRequest.html"> <code>HibernationOptions</code> </a>, or <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_TerminateInstances.html"> <code>TerminateInstances</code> </a>, or the node group deployment or update will fail. For more information about launch templates, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateLaunchTemplate.html"> <code>CreateLaunchTemplate</code> </a> in the Amazon EC2 API Reference. For more information about using launch templates with Amazon EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Launch template support</a> in the <i>Amazon EKS User Guide</i>.</p> <p>You must specify either the launch template ID or the launch template name in the request, but not both.</p>',
        ),
      ),
      force: v.pipe(
        v.boolean(),
        v.description(
          "Force the update if the existing node group's pods are unable to be drained due to a pod disruption budget issue. If an update fails because pods could not be drained, you can force the update after it fails to terminate the old node whether or not any pods are running on the node.",
        ),
      ),
      clientRequestToken: v.pipe(
        v.string(),
        v.description(
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        ),
      ),
    }),
  ),
  response: UpdateNodegroupVersionResponseSchema,
})

export const deleteClusterRegistrationsNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DeregisterClusterResponseSchema,
})

export const postClusterRegistrationsHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    name: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^[0-9A-Za-z][A-Za-z0-9\-_]*/),
        v.minCodePoints(1),
        v.maxCodePoints(100),
      ),
      v.description('Define a unique name for this cluster for your Region.'),
    ),
    connectorConfig: v.pipe(
      v.partial(
        v.object({
          roleArn: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'The Amazon Resource Name (ARN) of the role that is authorized to request the connector configuration.',
              ),
            ),
          ]),
          provider: v.intersect([
            ConnectorConfigProviderSchema,
            v.pipe(v.any(), v.description('The cloud provider for the target cluster to connect.')),
          ]),
        }),
      ),
      v.description('The configuration sent to a cluster for configuration.'),
    ),
    clientRequestToken: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        ),
      ),
    ),
    tags: v.optional(
      v.pipe(
        v.record(v.string(), TagValueSchema),
        v.description(
          'The metadata that you apply to the cluster to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Cluster tags do not propagate to any other resources associated with the cluster.',
        ),
      ),
    ),
  }),
  response: RegisterClusterResponseSchema,
})

export const getAddonsConfigurationSchemasAddonNameAddonVersionHandler = defineHandler({
  query: v.object({ addonName: v.string(), addonVersion: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DescribeAddonConfigurationResponseSchema,
})

export const getAddonsSupportedVersionsHandler = defineHandler({
  query: v.partial(
    v.object({
      kubernetesVersion: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
      nextToken: v.string(),
      addonName: v.string(),
      types: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(StringSchema),
      ),
      publishers: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(StringSchema),
      ),
      owners: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(StringSchema),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DescribeAddonVersionsResponseSchema,
})

export const getTagsResourceArnHandler = defineHandler({
  param: v.object({ resourceArn: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListTagsForResourceResponseSchema,
})

export const postTagsResourceArnHandler = defineHandler({
  param: v.object({ resourceArn: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    tags: v.pipe(
      v.record(v.string(), TagValueSchema),
      v.description('The tags to add to the resource. A tag is an array of key-value pairs.'),
    ),
  }),
  response: TagResourceResponseSchema,
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  param: v.object({ resourceArn: v.string() }),
  query: v.object({
    tagKeys: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(TagKeySchema),
      v.minLength(1),
      v.maxLength(50),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: UntagResourceResponseSchema,
})
