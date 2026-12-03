import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const StringSchema = type('string')

export type String = typeof StringSchema.infer

export const UpdateStatusSchema = type("'InProgress' | 'Failed' | 'Cancelled' | 'Successful'")

export type UpdateStatus = typeof UpdateStatusSchema.infer

export const UpdateTypeSchema = type(
  "'VersionUpdate' | 'EndpointAccessUpdate' | 'LoggingUpdate' | 'ConfigUpdate' | 'AssociateIdentityProviderConfig' | 'DisassociateIdentityProviderConfig' | 'AssociateEncryptionConfig' | 'AddonUpdate'",
)

export type UpdateType = typeof UpdateTypeSchema.infer

export const UpdateParamTypeSchema = type.enumerated(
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
)

export type UpdateParamType = typeof UpdateParamTypeSchema.infer

export const UpdateParamSchema = type({
  'type?': type(UpdateParamTypeSchema).and(
    type('unknown').describe('The keys associated with an update request.'),
  ),
  'value?': type(StringSchema).and(
    type('unknown').describe('The value of the keys submitted as part of an update request.'),
  ),
}).describe('An object representing the details of an update request.')

export type UpdateParam = typeof UpdateParamSchema.infer

export const UpdateParamsSchema = type(UpdateParamSchema).array()

export type UpdateParams = typeof UpdateParamsSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type Timestamp = typeof TimestampSchema.infer

export const ErrorCodeSchema = type.enumerated(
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
)

export type ErrorCode = typeof ErrorCodeSchema.infer

export const StringListSchema = type(StringSchema).array()

export type StringList = typeof StringListSchema.infer

export const ErrorDetailSchema = type({
  'errorCode?': type(ErrorCodeSchema).and(
    type('unknown').describe(
      "<p>A brief description of the error. </p> <ul> <li> <p> <b>SubnetNotFound</b>: We couldn't find one of the subnets associated with the cluster.</p> </li> <li> <p> <b>SecurityGroupNotFound</b>: We couldn't find one of the security groups associated with the cluster.</p> </li> <li> <p> <b>EniLimitReached</b>: You have reached the elastic network interface limit for your account.</p> </li> <li> <p> <b>IpNotAvailable</b>: A subnet associated with the cluster doesn't have any free IP addresses.</p> </li> <li> <p> <b>AccessDenied</b>: You don't have permissions to perform the specified operation.</p> </li> <li> <p> <b>OperationNotPermitted</b>: The service role associated with the cluster doesn't have the required access permissions for Amazon EKS.</p> </li> <li> <p> <b>VpcIdNotFound</b>: We couldn't find the VPC associated with the cluster.</p> </li> </ul>",
    ),
  ),
  'errorMessage?': type(StringSchema).and(
    type('unknown').describe('A more complete description of the error.'),
  ),
  'resourceIds?': type(StringListSchema).and(
    type('unknown').describe(
      'An optional field that contains the resource IDs associated with the error.',
    ),
  ),
}).describe('An object representing an error when an asynchronous operation fails.')

export type ErrorDetail = typeof ErrorDetailSchema.infer

export const ErrorDetailsSchema = type(ErrorDetailSchema).array()

export type ErrorDetails = typeof ErrorDetailsSchema.infer

export const UpdateSchema = type({
  'id?': type(StringSchema).and(
    type('unknown').describe('A UUID that is used to track the update.'),
  ),
  'status?': type(UpdateStatusSchema).and(
    type('unknown').describe('The current status of the update.'),
  ),
  'type?': type(UpdateTypeSchema).and(type('unknown').describe('The type of the update.')),
  'params?': type(UpdateParamsSchema).and(
    type('unknown').describe(
      'A key-value map that contains the parameters associated with the update.',
    ),
  ),
  'createdAt?': type(TimestampSchema).and(
    type('unknown').describe(
      'The Unix epoch timestamp in seconds for when the update was created.',
    ),
  ),
  'errors?': type(ErrorDetailsSchema).and(
    type('unknown').describe('Any errors associated with a <code>Failed</code> update.'),
  ),
}).describe('An object representing an asynchronous update.')

export type Update = typeof UpdateSchema.infer

export const AssociateEncryptionConfigResponseSchema = type({ 'update?': UpdateSchema })

export type AssociateEncryptionConfigResponse = typeof AssociateEncryptionConfigResponseSchema.infer

export const ProviderSchema = type({
  'keyArn?': type(StringSchema).and(
    type('unknown').describe(
      'Amazon Resource Name (ARN) or alias of the KMS key. The KMS key must be symmetric, created in the same region as the cluster, and if the KMS key was created in a different account, the user must have access to the KMS key. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/key-policy-modifying-external-accounts.html">Allowing Users in Other Accounts to Use a KMS key</a> in the <i>Key Management Service Developer Guide</i>.',
    ),
  ),
}).describe('Identifies the Key Management Service (KMS) key used to encrypt the secrets.')

export type Provider = typeof ProviderSchema.infer

export const EncryptionConfigSchema = type({
  'resources?': type(StringListSchema).and(
    type('unknown').describe(
      'Specifies the resources to be encrypted. The only supported value is "secrets".',
    ),
  ),
  'provider?': type(ProviderSchema).and(
    type('unknown').describe(
      'Key Management Service (KMS) key. Either the ARN or the alias can be used.',
    ),
  ),
}).describe('The encryption configuration for the cluster.')

export type EncryptionConfig = typeof EncryptionConfigSchema.infer

export const InvalidParameterExceptionSchema = type('unknown')

export type InvalidParameterException = typeof InvalidParameterExceptionSchema.infer

export const ClientExceptionSchema = type('unknown')

export type ClientException = typeof ClientExceptionSchema.infer

export const ServerExceptionSchema = type('unknown')

export type ServerException = typeof ServerExceptionSchema.infer

export const ResourceInUseExceptionSchema = type('unknown')

export type ResourceInUseException = typeof ResourceInUseExceptionSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const InvalidRequestExceptionSchema = type('unknown')

export type InvalidRequestException = typeof InvalidRequestExceptionSchema.infer

export const TagValueSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
)

export type TagValue = typeof TagValueSchema.infer

export const TagMapSchema = type({ '[string]': TagValueSchema })

export type TagMap = typeof TagMapSchema.infer

export const AssociateIdentityProviderConfigResponseSchema = type({
  'update?': UpdateSchema,
  'tags?': type(TagMapSchema).and(type('unknown').describe('The tags for the resource.')),
})

export type AssociateIdentityProviderConfigResponse =
  typeof AssociateIdentityProviderConfigResponseSchema.infer

export const RequiredClaimsValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 253 || ctx.mustBe('at most 253 characters'))

export type RequiredClaimsValue = typeof RequiredClaimsValueSchema.infer

export const RequiredClaimsMapSchema = type({ '[string]': RequiredClaimsValueSchema })

export type RequiredClaimsMap = typeof RequiredClaimsMapSchema.infer

export const ClusterNameSchema = type('string')
  .and(/^[0-9A-Za-z][A-Za-z0-9\-_]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type ClusterName = typeof ClusterNameSchema.infer

export const AddonStatusSchema = type(
  "'CREATING' | 'ACTIVE' | 'CREATE_FAILED' | 'UPDATING' | 'DELETING' | 'DELETE_FAILED' | 'DEGRADED' | 'UPDATE_FAILED'",
)

export type AddonStatus = typeof AddonStatusSchema.infer

export const AddonIssueCodeSchema = type(
  "'AccessDenied' | 'InternalFailure' | 'ClusterUnreachable' | 'InsufficientNumberOfReplicas' | 'ConfigurationConflict' | 'AdmissionRequestDenied' | 'UnsupportedAddonModification' | 'K8sResourceNotFound'",
)

export type AddonIssueCode = typeof AddonIssueCodeSchema.infer

export const AddonIssueSchema = type({
  'code?': type(AddonIssueCodeSchema).and(
    type('unknown').describe('A code that describes the type of issue.'),
  ),
  'message?': type(StringSchema).and(
    type('unknown').describe(
      'A message that provides details about the issue and what might cause it.',
    ),
  ),
  'resourceIds?': type(StringListSchema).and(
    type('unknown').describe('The resource IDs of the issue.'),
  ),
}).describe('An issue related to an add-on.')

export type AddonIssue = typeof AddonIssueSchema.infer

export const AddonIssueListSchema = type(AddonIssueSchema).array()

export type AddonIssueList = typeof AddonIssueListSchema.infer

export const AddonHealthSchema = type({
  'issues?': type(AddonIssueListSchema).and(
    type('unknown').describe('An object representing the health issues for an add-on.'),
  ),
}).describe('The health of the add-on.')

export type AddonHealth = typeof AddonHealthSchema.infer

export const MarketplaceInformationSchema = type({
  'productId?': type(StringSchema).and(
    type('unknown').describe('The product ID from the Amazon Web Services Marketplace.'),
  ),
  'productUrl?': type(StringSchema).and(
    type('unknown').describe('The product URL from the Amazon Web Services Marketplace.'),
  ),
}).describe('Information about an Amazon EKS add-on from the Amazon Web Services Marketplace.')

export type MarketplaceInformation = typeof MarketplaceInformationSchema.infer

export const AddonSchema = type({
  'addonName?': type(StringSchema).and(type('unknown').describe('The name of the add-on.')),
  'clusterName?': type(ClusterNameSchema).and(type('unknown').describe('The name of the cluster.')),
  'status?': type(AddonStatusSchema).and(type('unknown').describe('The status of the add-on.')),
  'addonVersion?': type(StringSchema).and(type('unknown').describe('The version of the add-on.')),
  'health?': type(AddonHealthSchema).and(
    type('unknown').describe('An object that represents the health of the add-on.'),
  ),
  'addonArn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the add-on.'),
  ),
  'createdAt?': type(TimestampSchema).and(
    type('unknown').describe('The date and time that the add-on was created.'),
  ),
  'modifiedAt?': type(TimestampSchema).and(
    type('unknown').describe('The date and time that the add-on was last modified.'),
  ),
  'serviceAccountRoleArn?': type(StringSchema).and(
    type('unknown').describe(
      "The Amazon Resource Name (ARN) of the IAM role that's bound to the Kubernetes service account that the add-on uses.",
    ),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'The metadata that you apply to the add-on to assist with categorization and organization. Each tag consists of a key and an optional value. You define both. Add-on tags do not propagate to any other resources associated with the cluster. ',
    ),
  ),
  'publisher?': type(StringSchema).and(type('unknown').describe('The publisher of the add-on.')),
  'owner?': type(StringSchema).and(type('unknown').describe('The owner of the add-on.')),
  'marketplaceInformation?': type(MarketplaceInformationSchema).and(
    type('unknown').describe(
      'Information about an Amazon EKS add-on from the Amazon Web Services Marketplace.',
    ),
  ),
  'configurationValues?': type(StringSchema).and(
    type('unknown').describe('The configuration values that you provided.'),
  ),
}).describe(
  'An Amazon EKS add-on. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-add-ons.html">Amazon EKS add-ons</a> in the <i>Amazon EKS User Guide</i>.',
)

export type Addon = typeof AddonSchema.infer

export const CreateAddonResponseSchema = type({ 'addon?': AddonSchema })

export type CreateAddonResponse = typeof CreateAddonResponseSchema.infer

export const BooleanSchema = type('boolean')

export type Boolean = typeof BooleanSchema.infer

export const VpcConfigResponseSchema = type({
  'subnetIds?': type(StringListSchema).and(
    type('unknown').describe('The subnets associated with your cluster.'),
  ),
  'securityGroupIds?': type(StringListSchema).and(
    type('unknown').describe(
      'The security groups associated with the cross-account elastic network interfaces that are used to allow communication between your nodes and the Kubernetes control plane.',
    ),
  ),
  'clusterSecurityGroupId?': type(StringSchema).and(
    type('unknown').describe(
      'The cluster security group that was created by Amazon EKS for the cluster. Managed node groups use this security group for control-plane-to-data-plane communication.',
    ),
  ),
  'vpcId?': type(StringSchema).and(
    type('unknown').describe('The VPC associated with your cluster.'),
  ),
  'endpointPublicAccess?': type(BooleanSchema).and(
    type('unknown').describe(
      "This parameter indicates whether the Amazon EKS public API server endpoint is enabled. If the Amazon EKS public API server endpoint is disabled, your cluster's Kubernetes API server can only receive requests that originate from within the cluster VPC.",
    ),
  ),
  'endpointPrivateAccess?': type(BooleanSchema).and(
    type('unknown').describe(
      'This parameter indicates whether the Amazon EKS private API server endpoint is enabled. If the Amazon EKS private API server endpoint is enabled, Kubernetes API requests that originate from within your cluster\'s VPC use the private VPC endpoint instead of traversing the internet. If this value is disabled and you have nodes or Fargate pods in the cluster, then ensure that <code>publicAccessCidrs</code> includes the necessary CIDR blocks for communication with the nodes or Fargate pods. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/cluster-endpoint.html">Amazon EKS cluster endpoint access control</a> in the <i> <i>Amazon EKS User Guide</i> </i>.',
    ),
  ),
  'publicAccessCidrs?': type(StringListSchema).and(
    type('unknown').describe(
      'The CIDR blocks that are allowed access to your cluster\'s public Kubernetes API server endpoint. Communication to the endpoint from addresses outside of the listed CIDR blocks is denied. The default value is <code>0.0.0.0/0</code>. If you\'ve disabled private endpoint access and you have nodes or Fargate pods in the cluster, then ensure that the necessary CIDR blocks are listed. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/cluster-endpoint.html">Amazon EKS cluster endpoint access control</a> in the <i> <i>Amazon EKS User Guide</i> </i>.',
    ),
  ),
}).describe('An object representing an Amazon EKS cluster VPC configuration response.')

export type VpcConfigResponse = typeof VpcConfigResponseSchema.infer

export const IpFamilySchema = type("'ipv4' | 'ipv6'")

export type IpFamily = typeof IpFamilySchema.infer

export const KubernetesNetworkConfigResponseSchema = type({
  'serviceIpv4Cidr?': type(StringSchema).and(
    type('unknown').describe(
      "The CIDR block that Kubernetes pod and service IP addresses are assigned from. Kubernetes assigns addresses from an IPv4 CIDR block assigned to a subnet that the node is in. If you didn't specify a CIDR block when you created the cluster, then Kubernetes assigns addresses from either the <code>10.100.0.0/16</code> or <code>172.20.0.0/16</code> CIDR blocks. If this was specified, then it was specified when the cluster was created and it can't be changed.",
    ),
  ),
  'serviceIpv6Cidr?': type(StringSchema).and(
    type('unknown').describe(
      "The CIDR block that Kubernetes pod and service IP addresses are assigned from if you created a 1.21 or later cluster with version 1.10.1 or later of the Amazon VPC CNI add-on and specified <code>ipv6</code> for <b>ipFamily</b> when you created the cluster. Kubernetes assigns service addresses from the unique local address range (<code>fc00::/7</code>) because you can't specify a custom IPv6 CIDR block when you create the cluster.",
    ),
  ),
  'ipFamily?': type(IpFamilySchema).and(
    type('unknown').describe(
      'The IP family used to assign Kubernetes pod and service IP addresses. The IP family is always <code>ipv4</code>, unless you have a <code>1.21</code> or later cluster running version 1.10.1 or later of the Amazon VPC CNI add-on and specified <code>ipv6</code> when you created the cluster. ',
    ),
  ),
}).describe(
  'The Kubernetes network configuration for the cluster. The response contains a value for <b>serviceIpv6Cidr</b> or <b>serviceIpv4Cidr</b>, but not both. ',
)

export type KubernetesNetworkConfigResponse = typeof KubernetesNetworkConfigResponseSchema.infer

export const LogTypeSchema = type(
  "'api' | 'audit' | 'authenticator' | 'controllerManager' | 'scheduler'",
)

export type LogType = typeof LogTypeSchema.infer

export const LogTypesSchema = type(LogTypeSchema).array()

export type LogTypes = typeof LogTypesSchema.infer

export const BoxedBooleanSchema = type('boolean')

export type BoxedBoolean = typeof BoxedBooleanSchema.infer

export const LogSetupSchema = type({
  'types?': type(LogTypesSchema).and(
    type('unknown').describe('The available cluster control plane log types.'),
  ),
  'enabled?': type(BoxedBooleanSchema).and(
    type('unknown').describe(
      "If a log type is enabled, that log type exports its control plane logs to CloudWatch Logs. If a log type isn't enabled, that log type doesn't export its control plane logs. Each individual log type can be enabled or disabled independently.",
    ),
  ),
}).describe(
  'An object representing the enabled or disabled Kubernetes control plane logs for your cluster.',
)

export type LogSetup = typeof LogSetupSchema.infer

export const LogSetupsSchema = type(LogSetupSchema).array()

export type LogSetups = typeof LogSetupsSchema.infer

export const LoggingSchema = type({
  'clusterLogging?': type(LogSetupsSchema).and(
    type('unknown').describe('The cluster control plane logging configuration for your cluster.'),
  ),
}).describe('An object representing the logging configuration for resources in your cluster.')

export type Logging = typeof LoggingSchema.infer

export const OIDCSchema = type({
  'issuer?': type(StringSchema).and(
    type('unknown').describe('The issuer URL for the OIDC identity provider.'),
  ),
}).describe(
  'An object representing the <a href="https://openid.net/connect/">OpenID Connect</a> (OIDC) identity provider information for the cluster.',
)

export type OIDC = typeof OIDCSchema.infer

export const IdentitySchema = type({
  'oidc?': type(OIDCSchema).and(
    type('unknown').describe(
      'An object representing the <a href="https://openid.net/connect/">OpenID Connect</a> identity provider information.',
    ),
  ),
}).describe('An object representing an identity provider.')

export type Identity = typeof IdentitySchema.infer

export const ClusterStatusSchema = type(
  "'CREATING' | 'ACTIVE' | 'DELETING' | 'FAILED' | 'UPDATING' | 'PENDING'",
)

export type ClusterStatus = typeof ClusterStatusSchema.infer

export const CertificateSchema = type({
  'data?': type(StringSchema).and(
    type('unknown').describe(
      'The Base64-encoded certificate data required to communicate with your cluster. Add this to the <code>certificate-authority-data</code> section of the <code>kubeconfig</code> file for your cluster.',
    ),
  ),
}).describe('An object representing the <code>certificate-authority-data</code> for your cluster.')

export type Certificate = typeof CertificateSchema.infer

export const EncryptionConfigListSchema = type(type(EncryptionConfigSchema).array()).and(
  type('unknown[] <= 1'),
)

export type EncryptionConfigList = typeof EncryptionConfigListSchema.infer

export const ConnectorConfigResponseSchema = type({
  'activationId?': type(StringSchema).and(
    type('unknown').describe('A unique ID associated with the cluster for registration purposes.'),
  ),
  'activationCode?': type(StringSchema).and(
    type('unknown').describe(
      'A unique code associated with the cluster for registration purposes.',
    ),
  ),
  'activationExpiry?': type(TimestampSchema).and(
    type('unknown').describe(
      "The expiration time of the connected cluster. The cluster's YAML file must be applied through the native provider.",
    ),
  ),
  'provider?': type(StringSchema).and(
    type('unknown').describe("The cluster's cloud service provider."),
  ),
  'roleArn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the role to communicate with services from the connected Kubernetes cluster.',
    ),
  ),
}).describe('The full description of your connected cluster.')

export type ConnectorConfigResponse = typeof ConnectorConfigResponseSchema.infer

export const ClusterIssueCodeSchema = type(
  "'AccessDenied' | 'ClusterUnreachable' | 'ConfigurationConflict' | 'InternalFailure' | 'ResourceLimitExceeded' | 'ResourceNotFound'",
)

export type ClusterIssueCode = typeof ClusterIssueCodeSchema.infer

export const ClusterIssueSchema = type({
  'code?': type(ClusterIssueCodeSchema).and(
    type('unknown').describe('The error code of the issue.'),
  ),
  'message?': type(StringSchema).and(type('unknown').describe('A description of the issue.')),
  'resourceIds?': type(StringListSchema).and(
    type('unknown').describe('The resource IDs that the issue relates to.'),
  ),
}).describe(
  "An issue with your local Amazon EKS cluster on an Amazon Web Services Outpost. You can't use this API with an Amazon EKS cluster on the Amazon Web Services cloud.",
)

export type ClusterIssue = typeof ClusterIssueSchema.infer

export const ClusterIssueListSchema = type(ClusterIssueSchema).array()

export type ClusterIssueList = typeof ClusterIssueListSchema.infer

export const ClusterHealthSchema = type({
  'issues?': type(ClusterIssueListSchema).and(
    type('unknown').describe(
      'An object representing the health issues of your local Amazon EKS cluster on an Amazon Web Services Outpost.',
    ),
  ),
}).describe(
  "An object representing the health of your local Amazon EKS cluster on an Amazon Web Services Outpost. You can't use this API with an Amazon EKS cluster on the Amazon Web Services cloud. ",
)

export type ClusterHealth = typeof ClusterHealthSchema.infer

export const ControlPlanePlacementResponseSchema = type({
  'groupName?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the placement group for the Kubernetes control plane instances.',
    ),
  ),
}).describe(
  'The placement configuration for all the control plane instances of your local Amazon EKS cluster on an Amazon Web Services Outpost. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-outposts-capacity-considerations.html">Capacity considerations</a> in the <i>Amazon EKS User Guide</i>.',
)

export type ControlPlanePlacementResponse = typeof ControlPlanePlacementResponseSchema.infer

export const OutpostConfigResponseSchema = type({
  outpostArns: type(StringListSchema).and(
    type('unknown').describe(
      'The ARN of the Outpost that you specified for use with your local Amazon EKS cluster on Outposts.',
    ),
  ),
  controlPlaneInstanceType: type(StringSchema).and(
    type('unknown').describe(
      'The Amazon EC2 instance type used for the control plane. The instance type is the same for all control plane instances.',
    ),
  ),
  'controlPlanePlacement?': type(ControlPlanePlacementResponseSchema).and(
    type('unknown').describe(
      'An object representing the placement configuration for all the control plane instances of your local Amazon EKS cluster on an Amazon Web Services Outpost. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-outposts-capacity-considerations.html">Capacity considerations</a> in the <i>Amazon EKS User Guide</i>.',
    ),
  ),
}).describe(
  "An object representing the configuration of your local Amazon EKS cluster on an Amazon Web Services Outpost. This API isn't available for Amazon EKS clusters on the Amazon Web Services cloud.",
)

export type OutpostConfigResponse = typeof OutpostConfigResponseSchema.infer

export const ClusterSchema = type({
  'name?': type(StringSchema).and(type('unknown').describe('The name of the cluster.')),
  'arn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the cluster.'),
  ),
  'createdAt?': type(TimestampSchema).and(
    type('unknown').describe(
      'The Unix epoch timestamp in seconds for when the cluster was created.',
    ),
  ),
  'version?': type(StringSchema).and(
    type('unknown').describe('The Kubernetes server version for the cluster.'),
  ),
  'endpoint?': type(StringSchema).and(
    type('unknown').describe('The endpoint for your Kubernetes API server.'),
  ),
  'roleArn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the IAM role that provides permissions for the Kubernetes control plane to make calls to Amazon Web Services API operations on your behalf.',
    ),
  ),
  'resourcesVpcConfig?': type(VpcConfigResponseSchema).and(
    type('unknown').describe(
      'The VPC configuration used by the cluster control plane. Amazon EKS VPC resources have specific requirements to work properly with Kubernetes. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/network_reqs.html">Cluster VPC Considerations</a> and <a href="https://docs.aws.amazon.com/eks/latest/userguide/sec-group-reqs.html">Cluster Security Group Considerations</a> in the <i>Amazon EKS User Guide</i>.',
    ),
  ),
  'kubernetesNetworkConfig?': type(KubernetesNetworkConfigResponseSchema).and(
    type('unknown').describe('The Kubernetes network configuration for the cluster.'),
  ),
  'logging?': type(LoggingSchema).and(
    type('unknown').describe('The logging configuration for your cluster.'),
  ),
  'identity?': type(IdentitySchema).and(
    type('unknown').describe('The identity provider information for the cluster.'),
  ),
  'status?': type(ClusterStatusSchema).and(
    type('unknown').describe('The current status of the cluster.'),
  ),
  'certificateAuthority?': type(CertificateSchema).and(
    type('unknown').describe('The <code>certificate-authority-data</code> for your cluster.'),
  ),
  'clientRequestToken?': type(StringSchema).and(
    type('unknown').describe(
      'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
    ),
  ),
  'platformVersion?': type(StringSchema).and(
    type('unknown').describe(
      'The platform version of your Amazon EKS cluster. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/platform-versions.html">Platform Versions</a> in the <i> <i>Amazon EKS User Guide</i> </i>.',
    ),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'The metadata that you apply to the cluster to assist with categorization and organization. Each tag consists of a key and an optional value. You define both. Cluster tags do not propagate to any other resources associated with the cluster.',
    ),
  ),
  'encryptionConfig?': type(EncryptionConfigListSchema).and(
    type('unknown').describe('The encryption configuration for the cluster.'),
  ),
  'connectorConfig?': type(ConnectorConfigResponseSchema).and(
    type('unknown').describe('The configuration used to connect to a cluster for registration.'),
  ),
  'id?': type(StringSchema).and(
    type('unknown').describe(
      "The ID of your local Amazon EKS cluster on an Amazon Web Services Outpost. This property isn't available for an Amazon EKS cluster on the Amazon Web Services cloud.",
    ),
  ),
  'health?': type(ClusterHealthSchema).and(
    type('unknown').describe(
      "An object representing the health of your local Amazon EKS cluster on an Amazon Web Services Outpost. This object isn't available for clusters on the Amazon Web Services cloud.",
    ),
  ),
  'outpostConfig?': type(OutpostConfigResponseSchema).and(
    type('unknown').describe(
      "An object representing the configuration of your local Amazon EKS cluster on an Amazon Web Services Outpost. This object isn't available for clusters on the Amazon Web Services cloud.",
    ),
  ),
}).describe('An object representing an Amazon EKS cluster.')

export type Cluster = typeof ClusterSchema.infer

export const CreateClusterResponseSchema = type({
  'cluster?': type(ClusterSchema).and(
    type('unknown').describe('The full description of your new cluster.'),
  ),
})

export type CreateClusterResponse = typeof CreateClusterResponseSchema.infer

export const ControlPlanePlacementRequestSchema = type({
  'groupName?': type(StringSchema).and(
    type('unknown').describe(
      "The name of the placement group for the Kubernetes control plane instances. This setting can't be changed after cluster creation. ",
    ),
  ),
}).describe(
  'The placement configuration for all the control plane instances of your local Amazon EKS cluster on an Amazon Web Services Outpost. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-outposts-capacity-considerations.html">Capacity considerations</a> in the <i>Amazon EKS User Guide</i> ',
)

export type ControlPlanePlacementRequest = typeof ControlPlanePlacementRequestSchema.infer

export const ResourceLimitExceededExceptionSchema = type('unknown')

export type ResourceLimitExceededException = typeof ResourceLimitExceededExceptionSchema.infer

export const ServiceUnavailableExceptionSchema = type('unknown')

export type ServiceUnavailableException = typeof ServiceUnavailableExceptionSchema.infer

export const UnsupportedAvailabilityZoneExceptionSchema = type('unknown')

export type UnsupportedAvailabilityZoneException =
  typeof UnsupportedAvailabilityZoneExceptionSchema.infer

export const FargateProfileLabelSchema = type({ '[string]': StringSchema })

export type FargateProfileLabel = typeof FargateProfileLabelSchema.infer

export const FargateProfileSelectorSchema = type({
  'namespace?': type(StringSchema).and(
    type('unknown').describe('The Kubernetes namespace that the selector should match.'),
  ),
  'labels?': type(FargateProfileLabelSchema).and(
    type('unknown').describe(
      'The Kubernetes labels that the selector should match. A pod must contain all of the labels that are specified in the selector for it to be considered a match.',
    ),
  ),
}).describe('An object representing an Fargate profile selector.')

export type FargateProfileSelector = typeof FargateProfileSelectorSchema.infer

export const FargateProfileSelectorsSchema = type(FargateProfileSelectorSchema).array()

export type FargateProfileSelectors = typeof FargateProfileSelectorsSchema.infer

export const FargateProfileStatusSchema = type(
  "'CREATING' | 'ACTIVE' | 'DELETING' | 'CREATE_FAILED' | 'DELETE_FAILED'",
)

export type FargateProfileStatus = typeof FargateProfileStatusSchema.infer

export const FargateProfileSchema = type({
  'fargateProfileName?': type(StringSchema).and(
    type('unknown').describe('The name of the Fargate profile.'),
  ),
  'fargateProfileArn?': type(StringSchema).and(
    type('unknown').describe('The full Amazon Resource Name (ARN) of the Fargate profile.'),
  ),
  'clusterName?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the Amazon EKS cluster that the Fargate profile belongs to.',
    ),
  ),
  'createdAt?': type(TimestampSchema).and(
    type('unknown').describe(
      'The Unix epoch timestamp in seconds for when the Fargate profile was created.',
    ),
  ),
  'podExecutionRoleArn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the pod execution role to use for pods that match the selectors in the Fargate profile. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/pod-execution-role.html">Pod Execution Role</a> in the <i>Amazon EKS User Guide</i>.',
    ),
  ),
  'subnets?': type(StringListSchema).and(
    type('unknown').describe('The IDs of subnets to launch pods into.'),
  ),
  'selectors?': type(FargateProfileSelectorsSchema).and(
    type('unknown').describe('The selectors to match for pods to use this Fargate profile.'),
  ),
  'status?': type(FargateProfileStatusSchema).and(
    type('unknown').describe('The current status of the Fargate profile.'),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'The metadata applied to the Fargate profile to assist with categorization and organization. Each tag consists of a key and an optional value. You define both. Fargate profile tags do not propagate to any other resources associated with the Fargate profile, such as the pods that are scheduled with it.',
    ),
  ),
}).describe('An object representing an Fargate profile.')

export type FargateProfile = typeof FargateProfileSchema.infer

export const CreateFargateProfileResponseSchema = type({
  'fargateProfile?': type(FargateProfileSchema).and(
    type('unknown').describe('The full description of your new Fargate profile.'),
  ),
})

export type CreateFargateProfileResponse = typeof CreateFargateProfileResponseSchema.infer

export const NodegroupStatusSchema = type(
  "'CREATING' | 'ACTIVE' | 'UPDATING' | 'DELETING' | 'CREATE_FAILED' | 'DELETE_FAILED' | 'DEGRADED'",
)

export type NodegroupStatus = typeof NodegroupStatusSchema.infer

export const CapacityTypesSchema = type("'ON_DEMAND' | 'SPOT'")

export type CapacityTypes = typeof CapacityTypesSchema.infer

export const ZeroCapacitySchema = type('number.integer >= 0')

export type ZeroCapacity = typeof ZeroCapacitySchema.infer

export const CapacitySchema = type('number.integer >= 1')

export type Capacity = typeof CapacitySchema.infer

export const NodegroupScalingConfigSchema = type({
  'minSize?': type(ZeroCapacitySchema).and(
    type('unknown').describe(
      'The minimum number of nodes that the managed node group can scale in to.',
    ),
  ),
  'maxSize?': type(CapacitySchema).and(
    type('unknown').describe(
      'The maximum number of nodes that the managed node group can scale out to. For information about the maximum number that you can specify, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/service-quotas.html">Amazon EKS service quotas</a> in the <i>Amazon EKS User Guide</i>.',
    ),
  ),
  'desiredSize?': type(ZeroCapacitySchema).and(
    type('unknown').describe(
      "<p>The current number of nodes that the managed node group should maintain.</p> <important> <p>If you use Cluster Autoscaler, you shouldn't change the desiredSize value directly, as this can cause the Cluster Autoscaler to suddenly scale up or scale down.</p> </important> <p>Whenever this parameter changes, the number of worker nodes in the node group is updated to the specified size. If this parameter is given a value that is smaller than the current number of running worker nodes, the necessary number of worker nodes are terminated to match the given value. When using CloudFormation, no action occurs if you remove this parameter from your CFN template.</p> <p>This parameter can be different from minSize in some cases, such as when starting with extra hosts for testing. This parameter can also be different when you want to start with an estimated number of needed hosts, but let Cluster Autoscaler reduce the number if there are too many. When Cluster Autoscaler is used, the desiredSize parameter is altered by Cluster Autoscaler (but can be out-of-date for short periods of time). Cluster Autoscaler doesn't scale a managed node group lower than minSize or higher than maxSize.</p>",
    ),
  ),
}).describe(
  'An object representing the scaling configuration details for the Auto Scaling group that is associated with your node group. When creating a node group, you must specify all or none of the properties. When updating a node group, you can specify any or none of the properties.',
)

export type NodegroupScalingConfig = typeof NodegroupScalingConfigSchema.infer

export const RemoteAccessConfigSchema = type({
  'ec2SshKey?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon EC2 SSH key name that provides access for SSH communication with the nodes in the managed node group. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-key-pairs.html">Amazon EC2 key pairs and Linux instances</a> in the <i>Amazon Elastic Compute Cloud User Guide for Linux Instances</i>. For Windows, an Amazon EC2 SSH key is used to obtain the RDP password. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/ec2-key-pairs.html">Amazon EC2 key pairs and Windows instances</a> in the <i>Amazon Elastic Compute Cloud User Guide for Windows Instances</i>.',
    ),
  ),
  'sourceSecurityGroups?': type(StringListSchema).and(
    type('unknown').describe(
      'The security group IDs that are allowed SSH access (port 22) to the nodes. For Windows, the port is 3389. If you specify an Amazon EC2 SSH key but don\'t specify a source security group when you create a managed node group, then the port on the nodes is opened to the internet (<code>0.0.0.0/0</code>). For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/VPC_SecurityGroups.html">Security Groups for Your VPC</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.',
    ),
  ),
}).describe('An object representing the remote access configuration for the managed node group.')

export type RemoteAccessConfig = typeof RemoteAccessConfigSchema.infer

export const AMITypesSchema = type(
  "'AL2_x86_64' | 'AL2_x86_64_GPU' | 'AL2_ARM_64' | 'CUSTOM' | 'BOTTLEROCKET_ARM_64' | 'BOTTLEROCKET_x86_64' | 'BOTTLEROCKET_ARM_64_NVIDIA' | 'BOTTLEROCKET_x86_64_NVIDIA' | 'WINDOWS_CORE_2019_x86_64' | 'WINDOWS_FULL_2019_x86_64' | 'WINDOWS_CORE_2022_x86_64' | 'WINDOWS_FULL_2022_x86_64'",
)

export type AMITypes = typeof AMITypesSchema.infer

export const LabelValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))

export type LabelValue = typeof LabelValueSchema.infer

export const LabelsMapSchema = type({ '[string]': LabelValueSchema })

export type LabelsMap = typeof LabelsMapSchema.infer

export const TaintKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))

export type TaintKey = typeof TaintKeySchema.infer

export const TaintValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))

export type TaintValue = typeof TaintValueSchema.infer

export const TaintEffectSchema = type("'NO_SCHEDULE' | 'NO_EXECUTE' | 'PREFER_NO_SCHEDULE'")

export type TaintEffect = typeof TaintEffectSchema.infer

export const TaintSchema = type({
  'key?': type(TaintKeySchema).and(type('unknown').describe('The key of the taint.')),
  'value?': type(TaintValueSchema).and(type('unknown').describe('The value of the taint.')),
  'effect?': type(TaintEffectSchema).and(type('unknown').describe('The effect of the taint.')),
}).describe(
  'A property that allows a node to repel a set of pods. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/node-taints-managed-node-groups.html">Node taints on managed node groups</a>.',
)

export type Taint = typeof TaintSchema.infer

export const TaintsListSchema = type(TaintSchema).array()

export type TaintsList = typeof TaintsListSchema.infer

export const AutoScalingGroupSchema = type({
  'name?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the Auto Scaling group associated with an Amazon EKS managed node group.',
    ),
  ),
}).describe('An Auto Scaling group that is associated with an Amazon EKS managed node group.')

export type AutoScalingGroup = typeof AutoScalingGroupSchema.infer

export const AutoScalingGroupListSchema = type(AutoScalingGroupSchema).array()

export type AutoScalingGroupList = typeof AutoScalingGroupListSchema.infer

export const NodegroupResourcesSchema = type({
  'autoScalingGroups?': type(AutoScalingGroupListSchema).and(
    type('unknown').describe('The Auto Scaling groups associated with the node group.'),
  ),
  'remoteAccessSecurityGroup?': type(StringSchema).and(
    type('unknown').describe(
      'The remote access security group associated with the node group. This security group controls SSH access to the nodes.',
    ),
  ),
}).describe(
  'An object representing the resources associated with the node group, such as Auto Scaling groups and security groups for remote access.',
)

export type NodegroupResources = typeof NodegroupResourcesSchema.infer

export const BoxedIntegerSchema = type('number.integer')

export type BoxedInteger = typeof BoxedIntegerSchema.infer

export const NodegroupIssueCodeSchema = type.enumerated(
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
)

export type NodegroupIssueCode = typeof NodegroupIssueCodeSchema.infer

export const IssueSchema = type({
  'code?': type(NodegroupIssueCodeSchema).and(
    type('unknown').describe(
      "<p>A brief description of the error.</p> <ul> <li> <p> <b>AccessDenied</b>: Amazon EKS or one or more of your managed nodes is failing to authenticate or authorize with your Kubernetes cluster API server.</p> </li> <li> <p> <b>AsgInstanceLaunchFailures</b>: Your Auto Scaling group is experiencing failures while attempting to launch instances.</p> </li> <li> <p> <b>AutoScalingGroupNotFound</b>: We couldn't find the Auto Scaling group associated with the managed node group. You may be able to recreate an Auto Scaling group with the same settings to recover.</p> </li> <li> <p> <b>ClusterUnreachable</b>: Amazon EKS or one or more of your managed nodes is unable to to communicate with your Kubernetes cluster API server. This can happen if there are network disruptions or if API servers are timing out processing requests. </p> </li> <li> <p> <b>Ec2LaunchTemplateNotFound</b>: We couldn't find the Amazon EC2 launch template for your managed node group. You may be able to recreate a launch template with the same settings to recover.</p> </li> <li> <p> <b>Ec2LaunchTemplateVersionMismatch</b>: The Amazon EC2 launch template version for your managed node group does not match the version that Amazon EKS created. You may be able to revert to the version that Amazon EKS created to recover.</p> </li> <li> <p> <b>Ec2SecurityGroupDeletionFailure</b>: We could not delete the remote access security group for your managed node group. Remove any dependencies from the security group.</p> </li> <li> <p> <b>Ec2SecurityGroupNotFound</b>: We couldn't find the cluster security group for the cluster. You must recreate your cluster.</p> </li> <li> <p> <b>Ec2SubnetInvalidConfiguration</b>: One or more Amazon EC2 subnets specified for a node group do not automatically assign public IP addresses to instances launched into it. If you want your instances to be assigned a public IP address, then you need to enable the <code>auto-assign public IP address</code> setting for the subnet. See <a href=\"https://docs.aws.amazon.com/vpc/latest/userguide/vpc-ip-addressing.html#subnet-public-ip\">Modifying the public IPv4 addressing attribute for your subnet</a> in the <i>Amazon VPC User Guide</i>.</p> </li> <li> <p> <b>IamInstanceProfileNotFound</b>: We couldn't find the IAM instance profile for your managed node group. You may be able to recreate an instance profile with the same settings to recover.</p> </li> <li> <p> <b>IamNodeRoleNotFound</b>: We couldn't find the IAM role for your managed node group. You may be able to recreate an IAM role with the same settings to recover.</p> </li> <li> <p> <b>InstanceLimitExceeded</b>: Your Amazon Web Services account is unable to launch any more instances of the specified instance type. You may be able to request an Amazon EC2 instance limit increase to recover.</p> </li> <li> <p> <b>InsufficientFreeAddresses</b>: One or more of the subnets associated with your managed node group does not have enough available IP addresses for new nodes.</p> </li> <li> <p> <b>InternalFailure</b>: These errors are usually caused by an Amazon EKS server-side issue.</p> </li> <li> <p> <b>NodeCreationFailure</b>: Your launched instances are unable to register with your Amazon EKS cluster. Common causes of this failure are insufficient <a href=\"https://docs.aws.amazon.com/eks/latest/userguide/create-node-role.html\">node IAM role</a> permissions or lack of outbound internet access for the nodes. </p> </li> </ul>",
    ),
  ),
  'message?': type(StringSchema).and(
    type('unknown').describe('The error message associated with the issue.'),
  ),
  'resourceIds?': type(StringListSchema).and(
    type('unknown').describe('The Amazon Web Services resources that are afflicted by this issue.'),
  ),
}).describe('An object representing an issue with an Amazon EKS resource.')

export type Issue = typeof IssueSchema.infer

export const IssueListSchema = type(IssueSchema).array()

export type IssueList = typeof IssueListSchema.infer

export const NodegroupHealthSchema = type({
  'issues?': type(IssueListSchema).and(
    type('unknown').describe('Any issues that are associated with the node group. '),
  ),
}).describe('An object representing the health status of the node group.')

export type NodegroupHealth = typeof NodegroupHealthSchema.infer

export const NonZeroIntegerSchema = type('number.integer >= 1')

export type NonZeroInteger = typeof NonZeroIntegerSchema.infer

export const PercentCapacitySchema = type('number.integer >= 1 & number.integer <= 100')

export type PercentCapacity = typeof PercentCapacitySchema.infer

export const NodegroupUpdateConfigSchema = type({
  'maxUnavailable?': type(NonZeroIntegerSchema).and(
    type('unknown').describe(
      'The maximum number of nodes unavailable at once during a version update. Nodes will be updated in parallel. This value or <code>maxUnavailablePercentage</code> is required to have a value.The maximum number is 100.',
    ),
  ),
  'maxUnavailablePercentage?': type(PercentCapacitySchema).and(
    type('unknown').describe(
      'The maximum percentage of nodes unavailable during a version update. This percentage of nodes will be updated in parallel, up to 100 nodes at once. This value or <code>maxUnavailable</code> is required to have a value.',
    ),
  ),
}).describe('The node group update configuration.')

export type NodegroupUpdateConfig = typeof NodegroupUpdateConfigSchema.infer

export const LaunchTemplateSpecificationSchema = type({
  'name?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The name of the launch template.</p> <p>You must specify either the launch template name or the launch template ID in the request, but not both.</p>',
    ),
  ),
  'version?': type(StringSchema).and(
    type('unknown').describe(
      "The version number of the launch template to use. If no version is specified, then the template's default version is used.",
    ),
  ),
  'id?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The ID of the launch template.</p> <p>You must specify either the launch template ID or the launch template name in the request, but not both.</p>',
    ),
  ),
}).describe(
  '<p>An object representing a node group launch template specification. The launch template can\'t include <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateNetworkInterface.html"> <code>SubnetId</code> </a>, <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_IamInstanceProfile.html"> <code>IamInstanceProfile</code> </a>, <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_RequestSpotInstances.html"> <code>RequestSpotInstances</code> </a>, <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_HibernationOptionsRequest.html"> <code>HibernationOptions</code> </a>, or <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_TerminateInstances.html"> <code>TerminateInstances</code> </a>, or the node group deployment or update will fail. For more information about launch templates, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateLaunchTemplate.html"> <code>CreateLaunchTemplate</code> </a> in the Amazon EC2 API Reference. For more information about using launch templates with Amazon EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Launch template support</a> in the <i>Amazon EKS User Guide</i>.</p> <p>You must specify either the launch template ID or the launch template name in the request, but not both.</p>',
)

export type LaunchTemplateSpecification = typeof LaunchTemplateSpecificationSchema.infer

export const NodegroupSchema = type({
  'nodegroupName?': type(StringSchema).and(
    type('unknown').describe('The name associated with an Amazon EKS managed node group.'),
  ),
  'nodegroupArn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) associated with the managed node group.',
    ),
  ),
  'clusterName?': type(StringSchema).and(
    type('unknown').describe('The name of the cluster that the managed node group resides in.'),
  ),
  'version?': type(StringSchema).and(
    type('unknown').describe('The Kubernetes version of the managed node group.'),
  ),
  'releaseVersion?': type(StringSchema).and(
    type('unknown').describe(
      "If the node group was deployed using a launch template with a custom AMI, then this is the AMI ID that was specified in the launch template. For node groups that weren't deployed using a launch template, this is the version of the Amazon EKS optimized AMI that the node group was deployed with.",
    ),
  ),
  'createdAt?': type(TimestampSchema).and(
    type('unknown').describe(
      'The Unix epoch timestamp in seconds for when the managed node group was created.',
    ),
  ),
  'modifiedAt?': type(TimestampSchema).and(
    type('unknown').describe(
      'The Unix epoch timestamp in seconds for when the managed node group was last modified.',
    ),
  ),
  'status?': type(NodegroupStatusSchema).and(
    type('unknown').describe('The current status of the managed node group.'),
  ),
  'capacityType?': type(CapacityTypesSchema).and(
    type('unknown').describe('The capacity type of your managed node group.'),
  ),
  'scalingConfig?': type(NodegroupScalingConfigSchema).and(
    type('unknown').describe(
      'The scaling configuration details for the Auto Scaling group that is associated with your node group.',
    ),
  ),
  'instanceTypes?': type(StringListSchema).and(
    type('unknown').describe(
      "If the node group wasn't deployed with a launch template, then this is the instance type that is associated with the node group. If the node group was deployed with a launch template, then this is <code>null</code>.",
    ),
  ),
  'subnets?': type(StringListSchema).and(
    type('unknown').describe(
      'The subnets that were specified for the Auto Scaling group that is associated with your node group.',
    ),
  ),
  'remoteAccess?': type(RemoteAccessConfigSchema).and(
    type('unknown').describe(
      "If the node group wasn't deployed with a launch template, then this is the remote access configuration that is associated with the node group. If the node group was deployed with a launch template, then this is <code>null</code>.",
    ),
  ),
  'amiType?': type(AMITypesSchema).and(
    type('unknown').describe(
      "If the node group was deployed using a launch template with a custom AMI, then this is <code>CUSTOM</code>. For node groups that weren't deployed using a launch template, this is the AMI type that was specified in the node group configuration.",
    ),
  ),
  'nodeRole?': type(StringSchema).and(
    type('unknown').describe(
      'The IAM role associated with your node group. The Amazon EKS node <code>kubelet</code> daemon makes calls to Amazon Web Services APIs on your behalf. Nodes receive permissions for these API calls through an IAM instance profile and associated policies.',
    ),
  ),
  'labels?': type(LabelsMapSchema).and(
    type('unknown').describe(
      '<p>The Kubernetes labels applied to the nodes in the node group.</p> <note> <p>Only labels that are applied with the Amazon EKS API are shown here. There may be other Kubernetes labels applied to the nodes in this group.</p> </note>',
    ),
  ),
  'taints?': type(TaintsListSchema).and(
    type('unknown').describe(
      'The Kubernetes taints to be applied to the nodes in the node group when they are created. Effect is one of <code>No_Schedule</code>, <code>Prefer_No_Schedule</code>, or <code>No_Execute</code>. Kubernetes taints can be used together with tolerations to control how workloads are scheduled to your nodes. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/node-taints-managed-node-groups.html">Node taints on managed node groups</a>.',
    ),
  ),
  'resources?': type(NodegroupResourcesSchema).and(
    type('unknown').describe(
      'The resources associated with the node group, such as Auto Scaling groups and security groups for remote access.',
    ),
  ),
  'diskSize?': type(BoxedIntegerSchema).and(
    type('unknown').describe(
      "If the node group wasn't deployed with a launch template, then this is the disk size in the node group configuration. If the node group was deployed with a launch template, then this is <code>null</code>.",
    ),
  ),
  'health?': type(NodegroupHealthSchema).and(
    type('unknown').describe(
      "The health status of the node group. If there are issues with your node group's health, they are listed here.",
    ),
  ),
  'updateConfig?': type(NodegroupUpdateConfigSchema).and(
    type('unknown').describe('The node group update configuration.'),
  ),
  'launchTemplate?': type(LaunchTemplateSpecificationSchema).and(
    type('unknown').describe(
      'If a launch template was used to create the node group, then this is the launch template that was used.',
    ),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'The metadata applied to the node group to assist with categorization and organization. Each tag consists of a key and an optional value. You define both. Node group tags do not propagate to any other resources associated with the node group, such as the Amazon EC2 instances or subnets. ',
    ),
  ),
}).describe('An object representing an Amazon EKS managed node group.')

export type Nodegroup = typeof NodegroupSchema.infer

export const CreateNodegroupResponseSchema = type({
  'nodegroup?': type(NodegroupSchema).and(
    type('unknown').describe('The full description of your new node group.'),
  ),
})

export type CreateNodegroupResponse = typeof CreateNodegroupResponseSchema.infer

export const DeleteAddonResponseSchema = type({ 'addon?': AddonSchema })

export type DeleteAddonResponse = typeof DeleteAddonResponseSchema.infer

export const DeleteClusterResponseSchema = type({
  'cluster?': type(ClusterSchema).and(
    type('unknown').describe('The full description of the cluster to delete.'),
  ),
})

export type DeleteClusterResponse = typeof DeleteClusterResponseSchema.infer

export const DeleteFargateProfileResponseSchema = type({
  'fargateProfile?': type(FargateProfileSchema).and(
    type('unknown').describe('The deleted Fargate profile.'),
  ),
})

export type DeleteFargateProfileResponse = typeof DeleteFargateProfileResponseSchema.infer

export const DeleteNodegroupResponseSchema = type({
  'nodegroup?': type(NodegroupSchema).and(
    type('unknown').describe('The full description of your deleted node group.'),
  ),
})

export type DeleteNodegroupResponse = typeof DeleteNodegroupResponseSchema.infer

export const DeregisterClusterResponseSchema = type({ 'cluster?': ClusterSchema })

export type DeregisterClusterResponse = typeof DeregisterClusterResponseSchema.infer

export const AccessDeniedExceptionSchema = type('unknown')

export type AccessDeniedException = typeof AccessDeniedExceptionSchema.infer

export const DescribeAddonResponseSchema = type({ 'addon?': AddonSchema })

export type DescribeAddonResponse = typeof DescribeAddonResponseSchema.infer

export const DescribeAddonConfigurationResponseSchema = type({
  'addonName?': type(StringSchema).and(type('unknown').describe('The name of the add-on.')),
  'addonVersion?': type(StringSchema).and(
    type('unknown').describe(
      'The version of the add-on. The version must match one of the versions returned by <a href="https://docs.aws.amazon.com/eks/latest/APIReference/API_DescribeAddonVersions.html"> <code>DescribeAddonVersions</code> </a>.',
    ),
  ),
  'configurationSchema?': type(StringSchema).and(
    type('unknown').describe(
      "A JSON schema that's used to validate the configuration values that you provide when an addon is created or updated.",
    ),
  ),
})

export type DescribeAddonConfigurationResponse =
  typeof DescribeAddonConfigurationResponseSchema.infer

export const CompatibilitySchema = type({
  'clusterVersion?': type(StringSchema).and(
    type('unknown').describe('The supported Kubernetes version of the cluster.'),
  ),
  'platformVersions?': type(StringListSchema).and(
    type('unknown').describe('The supported compute platform.'),
  ),
  'defaultVersion?': type(BooleanSchema).and(
    type('unknown').describe('The supported default version.'),
  ),
}).describe('Compatibility information.')

export type Compatibility = typeof CompatibilitySchema.infer

export const CompatibilitiesSchema = type(CompatibilitySchema).array()

export type Compatibilities = typeof CompatibilitiesSchema.infer

export const AddonVersionInfoSchema = type({
  'addonVersion?': type(StringSchema).and(type('unknown').describe('The version of the add-on.')),
  'architecture?': type(StringListSchema).and(
    type('unknown').describe('The architectures that the version supports.'),
  ),
  'compatibilities?': type(CompatibilitiesSchema).and(
    type('unknown').describe('An object representing the compatibilities of a version.'),
  ),
  'requiresConfiguration?': type(BooleanSchema).and(
    type('unknown').describe('Whether the add-on requires configuration.'),
  ),
}).describe('Information about an add-on version.')

export type AddonVersionInfo = typeof AddonVersionInfoSchema.infer

export const AddonVersionInfoListSchema = type(AddonVersionInfoSchema).array()

export type AddonVersionInfoList = typeof AddonVersionInfoListSchema.infer

export const AddonInfoSchema = type({
  'addonName?': type(StringSchema).and(type('unknown').describe('The name of the add-on.')),
  'type?': type(StringSchema).and(type('unknown').describe('The type of the add-on.')),
  'addonVersions?': type(AddonVersionInfoListSchema).and(
    type('unknown').describe(
      'An object representing information about available add-on versions and compatible Kubernetes versions.',
    ),
  ),
  'publisher?': type(StringSchema).and(type('unknown').describe('The publisher of the add-on.')),
  'owner?': type(StringSchema).and(type('unknown').describe('The owner of the add-on.')),
  'marketplaceInformation?': type(MarketplaceInformationSchema).and(
    type('unknown').describe(
      'Information about the add-on from the Amazon Web Services Marketplace.',
    ),
  ),
}).describe('Information about an add-on.')

export type AddonInfo = typeof AddonInfoSchema.infer

export const AddonsSchema = type(AddonInfoSchema).array()

export type Addons = typeof AddonsSchema.infer

export const DescribeAddonVersionsResponseSchema = type({
  'addons?': type(AddonsSchema).and(
    type('unknown').describe(
      'The list of available versions with Kubernetes version compatibility and other properties.',
    ),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The <code>nextToken</code> value returned from a previous paginated <code>DescribeAddonVersionsResponse</code> where <code>maxResults</code> was used and the results exceeded the value of that parameter. Pagination continues from the end of the previous results that returned the <code>nextToken</code> value.</p> <note> <p>This token should be treated as an opaque identifier that is used only to retrieve the next items in a list and not for other programmatic purposes.</p> </note>',
    ),
  ),
})

export type DescribeAddonVersionsResponse = typeof DescribeAddonVersionsResponseSchema.infer

export const DescribeClusterResponseSchema = type({
  'cluster?': type(ClusterSchema).and(
    type('unknown').describe('The full description of your specified cluster.'),
  ),
})

export type DescribeClusterResponse = typeof DescribeClusterResponseSchema.infer

export const DescribeFargateProfileResponseSchema = type({
  'fargateProfile?': type(FargateProfileSchema).and(
    type('unknown').describe('The full description of your Fargate profile.'),
  ),
})

export type DescribeFargateProfileResponse = typeof DescribeFargateProfileResponseSchema.infer

export const ConfigStatusSchema = type("'CREATING' | 'DELETING' | 'ACTIVE'")

export type ConfigStatus = typeof ConfigStatusSchema.infer

export const OidcIdentityProviderConfigSchema = type({
  'identityProviderConfigName?': type(StringSchema).and(
    type('unknown').describe('The name of the configuration.'),
  ),
  'identityProviderConfigArn?': type(StringSchema).and(
    type('unknown').describe('The ARN of the configuration.'),
  ),
  'clusterName?': type(StringSchema).and(
    type('unknown').describe('The cluster that the configuration is associated to.'),
  ),
  'issuerUrl?': type(StringSchema).and(
    type('unknown').describe(
      'The URL of the OIDC identity provider that allows the API server to discover public signing keys for verifying tokens.',
    ),
  ),
  'clientId?': type(StringSchema).and(
    type('unknown').describe(
      'This is also known as <i>audience</i>. The ID of the client application that makes authentication requests to the OIDC identity provider.',
    ),
  ),
  'usernameClaim?': type(StringSchema).and(
    type('unknown').describe('The JSON Web token (JWT) claim that is used as the username.'),
  ),
  'usernamePrefix?': type(StringSchema).and(
    type('unknown').describe(
      "The prefix that is prepended to username claims to prevent clashes with existing names. The prefix can't contain <code>system:</code> ",
    ),
  ),
  'groupsClaim?': type(StringSchema).and(
    type('unknown').describe(
      'The JSON web token (JWT) claim that the provider uses to return your groups.',
    ),
  ),
  'groupsPrefix?': type(StringSchema).and(
    type('unknown').describe(
      "The prefix that is prepended to group claims to prevent clashes with existing names (such as <code>system:</code> groups). For example, the value<code> oidc:</code> creates group names like <code>oidc:engineering</code> and <code>oidc:infra</code>. The prefix can't contain <code>system:</code> ",
    ),
  ),
  'requiredClaims?': type(RequiredClaimsMapSchema).and(
    type('unknown').describe(
      'The key-value pairs that describe required claims in the identity token. If set, each claim is verified to be present in the token with a matching value.',
    ),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'The metadata to apply to the provider configuration to assist with categorization and organization. Each tag consists of a key and an optional value. You define both.',
    ),
  ),
  'status?': type(ConfigStatusSchema).and(
    type('unknown').describe('The status of the OIDC identity provider.'),
  ),
}).describe(
  'An object representing the configuration for an OpenID Connect (OIDC) identity provider. ',
)

export type OidcIdentityProviderConfig = typeof OidcIdentityProviderConfigSchema.infer

export const IdentityProviderConfigResponseSchema = type({
  'oidc?': type(OidcIdentityProviderConfigSchema).and(
    type('unknown').describe(
      'An object representing an OpenID Connect (OIDC) identity provider configuration.',
    ),
  ),
}).describe('The full description of your identity configuration.')

export type IdentityProviderConfigResponse = typeof IdentityProviderConfigResponseSchema.infer

export const DescribeIdentityProviderConfigResponseSchema = type({
  'identityProviderConfig?': type(IdentityProviderConfigResponseSchema).and(
    type('unknown').describe(
      'The object that represents an OpenID Connect (OIDC) identity provider configuration.',
    ),
  ),
})

export type DescribeIdentityProviderConfigResponse =
  typeof DescribeIdentityProviderConfigResponseSchema.infer

export const DescribeNodegroupResponseSchema = type({
  'nodegroup?': type(NodegroupSchema).and(
    type('unknown').describe('The full description of your node group.'),
  ),
})

export type DescribeNodegroupResponse = typeof DescribeNodegroupResponseSchema.infer

export const DescribeUpdateResponseSchema = type({
  'update?': type(UpdateSchema).and(
    type('unknown').describe('The full description of the specified update.'),
  ),
})

export type DescribeUpdateResponse = typeof DescribeUpdateResponseSchema.infer

export const DisassociateIdentityProviderConfigResponseSchema = type({ 'update?': UpdateSchema })

export type DisassociateIdentityProviderConfigResponse =
  typeof DisassociateIdentityProviderConfigResponseSchema.infer

export const ListAddonsResponseSchema = type({
  'addons?': type(StringListSchema).and(type('unknown').describe('A list of available add-ons.')),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The <code>nextToken</code> value returned from a previous paginated <code>ListAddonsResponse</code> where <code>maxResults</code> was used and the results exceeded the value of that parameter. Pagination continues from the end of the previous results that returned the <code>nextToken</code> value.</p> <note> <p>This token should be treated as an opaque identifier that is used only to retrieve the next items in a list and not for other programmatic purposes.</p> </note>',
    ),
  ),
})

export type ListAddonsResponse = typeof ListAddonsResponseSchema.infer

export const ListClustersResponseSchema = type({
  'clusters?': type(StringListSchema).and(
    type('unknown').describe(
      'A list of all of the clusters for your account in the specified Region.',
    ),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> value to include in a future <code>ListClusters</code> request. When the results of a <code>ListClusters</code> request exceed <code>maxResults</code>, you can use this value to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
    ),
  ),
})

export type ListClustersResponse = typeof ListClustersResponseSchema.infer

export const ListFargateProfilesResponseSchema = type({
  'fargateProfileNames?': type(StringListSchema).and(
    type('unknown').describe(
      'A list of all of the Fargate profiles associated with the specified cluster.',
    ),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> value to include in a future <code>ListFargateProfiles</code> request. When the results of a <code>ListFargateProfiles</code> request exceed <code>maxResults</code>, you can use this value to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
    ),
  ),
})

export type ListFargateProfilesResponse = typeof ListFargateProfilesResponseSchema.infer

export const IdentityProviderConfigSchema = type({
  type: type(StringSchema).and(
    type('unknown').describe(
      'The type of the identity provider configuration. The only type available is <code>oidc</code>.',
    ),
  ),
  name: type(StringSchema).and(
    type('unknown').describe('The name of the identity provider configuration.'),
  ),
}).describe('An object representing an identity provider configuration.')

export type IdentityProviderConfig = typeof IdentityProviderConfigSchema.infer

export const IdentityProviderConfigsSchema = type(IdentityProviderConfigSchema).array()

export type IdentityProviderConfigs = typeof IdentityProviderConfigsSchema.infer

export const ListIdentityProviderConfigsResponseSchema = type({
  'identityProviderConfigs?': type(IdentityProviderConfigsSchema).and(
    type('unknown').describe('The identity provider configurations for the cluster.'),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> value returned from a previous paginated <code>ListIdentityProviderConfigsResponse</code> where <code>maxResults</code> was used and the results exceeded the value of that parameter. Pagination continues from the end of the previous results that returned the <code>nextToken</code> value.',
    ),
  ),
})

export type ListIdentityProviderConfigsResponse =
  typeof ListIdentityProviderConfigsResponseSchema.infer

export const ListNodegroupsResponseSchema = type({
  'nodegroups?': type(StringListSchema).and(
    type('unknown').describe(
      'A list of all of the node groups associated with the specified cluster.',
    ),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> value to include in a future <code>ListNodegroups</code> request. When the results of a <code>ListNodegroups</code> request exceed <code>maxResults</code>, you can use this value to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
    ),
  ),
})

export type ListNodegroupsResponse = typeof ListNodegroupsResponseSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'tags?': type(TagMapSchema).and(type('unknown').describe('The tags for the resource.')),
})

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const BadRequestExceptionSchema = type('unknown')

export type BadRequestException = typeof BadRequestExceptionSchema.infer

export const NotFoundExceptionSchema = type('unknown')

export type NotFoundException = typeof NotFoundExceptionSchema.infer

export const ListUpdatesResponseSchema = type({
  'updateIds?': type(StringListSchema).and(
    type('unknown').describe('A list of all the updates for the specified cluster and Region.'),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The <code>nextToken</code> value to include in a future <code>ListUpdates</code> request. When the results of a <code>ListUpdates</code> request exceed <code>maxResults</code>, you can use this value to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
    ),
  ),
})

export type ListUpdatesResponse = typeof ListUpdatesResponseSchema.infer

export const RegisterClusterResponseSchema = type({ 'cluster?': ClusterSchema })

export type RegisterClusterResponse = typeof RegisterClusterResponseSchema.infer

export const ConnectorConfigProviderSchema = type(
  "'EKS_ANYWHERE' | 'ANTHOS' | 'GKE' | 'AKS' | 'OPENSHIFT' | 'TANZU' | 'RANCHER' | 'EC2' | 'OTHER'",
)

export type ConnectorConfigProvider = typeof ConnectorConfigProviderSchema.infer

export const ResourcePropagationDelayExceptionSchema = type('unknown')

export type ResourcePropagationDelayException = typeof ResourcePropagationDelayExceptionSchema.infer

export const TagResourceResponseSchema = type({})

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const UntagResourceResponseSchema = type({})

export type UntagResourceResponse = typeof UntagResourceResponseSchema.infer

export const TagKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKey = typeof TagKeySchema.infer

export const UpdateAddonResponseSchema = type({ 'update?': UpdateSchema })

export type UpdateAddonResponse = typeof UpdateAddonResponseSchema.infer

export const UpdateClusterConfigResponseSchema = type({ 'update?': UpdateSchema })

export type UpdateClusterConfigResponse = typeof UpdateClusterConfigResponseSchema.infer

export const UpdateClusterVersionResponseSchema = type({
  'update?': type(UpdateSchema).and(
    type('unknown').describe('The full description of the specified update'),
  ),
})

export type UpdateClusterVersionResponse = typeof UpdateClusterVersionResponseSchema.infer

export const UpdateNodegroupConfigResponseSchema = type({ 'update?': UpdateSchema })

export type UpdateNodegroupConfigResponse = typeof UpdateNodegroupConfigResponseSchema.infer

export const LabelsKeyListSchema = type(StringSchema).array()

export type LabelsKeyList = typeof LabelsKeyListSchema.infer

export const UpdateNodegroupVersionResponseSchema = type({ 'update?': UpdateSchema })

export type UpdateNodegroupVersionResponse = typeof UpdateNodegroupVersionResponseSchema.infer

export const AssociateEncryptionConfigRequestSchema = type({
  encryptionConfig: type(EncryptionConfigListSchema).and(
    type('unknown').describe('The configuration you are using for encryption.'),
  ),
  'clientRequestToken?': type(StringSchema).and(
    type('unknown').describe(
      'The client request token you are using with the encryption configuration.',
    ),
  ),
})

export type AssociateEncryptionConfigRequest = typeof AssociateEncryptionConfigRequestSchema.infer

export const OidcIdentityProviderConfigRequestSchema = type({
  identityProviderConfigName: type(StringSchema).and(
    type('unknown').describe('The name of the OIDC provider configuration.'),
  ),
  issuerUrl: type(StringSchema).and(
    type('unknown').describe(
      "The URL of the OpenID identity provider that allows the API server to discover public signing keys for verifying tokens. The URL must begin with <code>https://</code> and should correspond to the <code>iss</code> claim in the provider's OIDC ID tokens. Per the OIDC standard, path components are allowed but query parameters are not. Typically the URL consists of only a hostname, like <code>https://server.example.org</code> or <code>https://example.com</code>. This URL should point to the level below <code>.well-known/openid-configuration</code> and must be publicly accessible over the internet.",
    ),
  ),
  clientId: type(StringSchema).and(
    type('unknown').describe(
      'This is also known as <i>audience</i>. The ID for the client application that makes authentication requests to the OpenID identity provider.',
    ),
  ),
  'usernameClaim?': type(StringSchema).and(
    type('unknown').describe(
      'The JSON Web Token (JWT) claim to use as the username. The default is <code>sub</code>, which is expected to be a unique identifier of the end user. You can choose other claims, such as <code>email</code> or <code>name</code>, depending on the OpenID identity provider. Claims other than <code>email</code> are prefixed with the issuer URL to prevent naming clashes with other plug-ins.',
    ),
  ),
  'usernamePrefix?': type(StringSchema).and(
    type('unknown').describe(
      'The prefix that is prepended to username claims to prevent clashes with existing names. If you do not provide this field, and <code>username</code> is a value other than <code>email</code>, the prefix defaults to <code>issuerurl#</code>. You can use the value <code>-</code> to disable all prefixing.',
    ),
  ),
  'groupsClaim?': type(StringSchema).and(
    type('unknown').describe('The JWT claim that the provider uses to return your groups.'),
  ),
  'groupsPrefix?': type(StringSchema).and(
    type('unknown').describe(
      'The prefix that is prepended to group claims to prevent clashes with existing names (such as <code>system:</code> groups). For example, the value<code> oidc:</code> will create group names like <code>oidc:engineering</code> and <code>oidc:infra</code>.',
    ),
  ),
  'requiredClaims?': type(RequiredClaimsMapSchema).and(
    type('unknown').describe(
      'The key value pairs that describe required claims in the identity token. If set, each claim is verified to be present in the token with a matching value. For the maximum number of claims that you can require, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/service-quotas.html">Amazon EKS service quotas</a> in the <i>Amazon EKS User Guide</i>.',
    ),
  ),
}).describe(
  'An object representing an OpenID Connect (OIDC) configuration. Before associating an OIDC identity provider to your cluster, review the considerations in <a href="https://docs.aws.amazon.com/eks/latest/userguide/authenticate-oidc-identity-provider.html">Authenticating users for your cluster from an OpenID Connect identity provider</a> in the <i>Amazon EKS User Guide</i>.',
)

export type OidcIdentityProviderConfigRequest = typeof OidcIdentityProviderConfigRequestSchema.infer

export const AssociateIdentityProviderConfigRequestSchema = type({
  oidc: type(OidcIdentityProviderConfigRequestSchema).and(
    type('unknown').describe(
      'An object representing an OpenID Connect (OIDC) identity provider configuration.',
    ),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'The metadata to apply to the configuration to assist with categorization and organization. Each tag consists of a key and an optional value. You define both.',
    ),
  ),
  'clientRequestToken?': type(StringSchema).and(
    type('unknown').describe(
      'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
    ),
  ),
})

export type AssociateIdentityProviderConfigRequest =
  typeof AssociateIdentityProviderConfigRequestSchema.infer

export const ConnectorConfigRequestSchema = type({
  roleArn: type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the role that is authorized to request the connector configuration.',
    ),
  ),
  provider: type(ConnectorConfigProviderSchema).and(
    type('unknown').describe('The cloud provider for the target cluster to connect.'),
  ),
}).describe('The configuration sent to a cluster for configuration.')

export type ConnectorConfigRequest = typeof ConnectorConfigRequestSchema.infer

export const RoleArnSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type RoleArn = typeof RoleArnSchema.infer

export const ResolveConflictsSchema = type("'OVERWRITE' | 'NONE' | 'PRESERVE'")

export type ResolveConflicts = typeof ResolveConflictsSchema.infer

export const CreateAddonRequestSchema = type({
  addonName: type(StringSchema).and(
    type('unknown').describe(
      'The name of the add-on. The name must match one of the names that <a href="https://docs.aws.amazon.com/eks/latest/APIReference/API_DescribeAddonVersions.html"> <code>DescribeAddonVersions</code> </a> returns.',
    ),
  ),
  'addonVersion?': type(StringSchema).and(
    type('unknown').describe(
      'The version of the add-on. The version must match one of the versions returned by <a href="https://docs.aws.amazon.com/eks/latest/APIReference/API_DescribeAddonVersions.html"> <code>DescribeAddonVersions</code> </a>.',
    ),
  ),
  'serviceAccountRoleArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of an existing IAM role to bind to the add-on\'s service account. The role must be assigned the IAM permissions required by the add-on. If you don\'t specify an existing IAM role, then the add-on uses the permissions assigned to the node IAM role. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/create-node-role.html">Amazon EKS node IAM role</a> in the <i>Amazon EKS User Guide</i>.</p> <note> <p>To specify an existing IAM role, you must have an IAM OpenID Connect (OIDC) provider created for your cluster. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/enable-iam-roles-for-service-accounts.html">Enabling IAM roles for service accounts on your cluster</a> in the <i>Amazon EKS User Guide</i>.</p> </note>',
    ),
  ),
  'resolveConflicts?': type(ResolveConflictsSchema).and(
    type('unknown').describe(
      '<p>How to resolve field value conflicts for an Amazon EKS add-on. Conflicts are handled based on the value you choose:</p> <ul> <li> <p> <b>None</b> – If the self-managed version of the add-on is installed on your cluster, Amazon EKS doesn\'t change the value. Creation of the add-on might fail.</p> </li> <li> <p> <b>Overwrite</b> – If the self-managed version of the add-on is installed on your cluster and the Amazon EKS default value is different than the existing value, Amazon EKS changes the value to the Amazon EKS default value.</p> </li> <li> <p> <b>Preserve</b> – Not supported. You can set this value when updating an add-on though. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/APIReference/API_UpdateAddon.html">UpdateAddon</a>.</p> </li> </ul> <p>If you don\'t currently have the self-managed version of the add-on installed on your cluster, the Amazon EKS add-on is installed. Amazon EKS sets all values to default values, regardless of the option that you specify.</p>',
    ),
  ),
  'clientRequestToken?': type(StringSchema).and(
    type('unknown').describe(
      'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
    ),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'The metadata to apply to the cluster to assist with categorization and organization. Each tag consists of a key and an optional value. You define both.',
    ),
  ),
  'configurationValues?': type(StringSchema).and(
    type('unknown').describe(
      'The set of configuration values for the add-on that\'s created. The values that you provide are validated against the schema in <a href="https://docs.aws.amazon.com/eks/latest/APIReference/API_DescribeAddonConfiguration.html"> <code>DescribeAddonConfiguration</code> </a>.',
    ),
  ),
})

export type CreateAddonRequest = typeof CreateAddonRequestSchema.infer

export const VpcConfigRequestSchema = type({
  'subnetIds?': type(StringListSchema).and(
    type('unknown').describe(
      'Specify subnets for your Amazon EKS nodes. Amazon EKS creates cross-account elastic network interfaces in these subnets to allow communication between your nodes and the Kubernetes control plane.',
    ),
  ),
  'securityGroupIds?': type(StringListSchema).and(
    type('unknown').describe(
      'Specify one or more security groups for the cross-account elastic network interfaces that Amazon EKS creates to use that allow communication between your nodes and the Kubernetes control plane. If you don\'t specify any security groups, then familiarize yourself with the difference between Amazon EKS defaults for clusters deployed with Kubernetes. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/sec-group-reqs.html">Amazon EKS security group considerations</a> in the <i> <i>Amazon EKS User Guide</i> </i>.',
    ),
  ),
  'endpointPublicAccess?': type(BoxedBooleanSchema).and(
    type('unknown').describe(
      'Set this value to <code>false</code> to disable public access to your cluster\'s Kubernetes API server endpoint. If you disable public access, your cluster\'s Kubernetes API server can only receive requests from within the cluster VPC. The default value for this parameter is <code>true</code>, which enables public access for your Kubernetes API server. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/cluster-endpoint.html">Amazon EKS cluster endpoint access control</a> in the <i> <i>Amazon EKS User Guide</i> </i>.',
    ),
  ),
  'endpointPrivateAccess?': type(BoxedBooleanSchema).and(
    type('unknown').describe(
      'Set this value to <code>true</code> to enable private access for your cluster\'s Kubernetes API server endpoint. If you enable private access, Kubernetes API requests from within your cluster\'s VPC use the private VPC endpoint. The default value for this parameter is <code>false</code>, which disables private access for your Kubernetes API server. If you disable private access and you have nodes or Fargate pods in the cluster, then ensure that <code>publicAccessCidrs</code> includes the necessary CIDR blocks for communication with the nodes or Fargate pods. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/cluster-endpoint.html">Amazon EKS cluster endpoint access control</a> in the <i> <i>Amazon EKS User Guide</i> </i>.',
    ),
  ),
  'publicAccessCidrs?': type(StringListSchema).and(
    type('unknown').describe(
      'The CIDR blocks that are allowed access to your cluster\'s public Kubernetes API server endpoint. Communication to the endpoint from addresses outside of the CIDR blocks that you specify is denied. The default value is <code>0.0.0.0/0</code>. If you\'ve disabled private endpoint access and you have nodes or Fargate pods in the cluster, then ensure that you specify the necessary CIDR blocks. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/cluster-endpoint.html">Amazon EKS cluster endpoint access control</a> in the <i> <i>Amazon EKS User Guide</i> </i>.',
    ),
  ),
}).describe('An object representing the VPC configuration to use for an Amazon EKS cluster.')

export type VpcConfigRequest = typeof VpcConfigRequestSchema.infer

export const KubernetesNetworkConfigRequestSchema = type({
  'serviceIpv4Cidr?': type(StringSchema).and(
    type('unknown').describe(
      "<p>Don't specify a value if you select <code>ipv6</code> for <b>ipFamily</b>. The CIDR block to assign Kubernetes service IP addresses from. If you don't specify a block, Kubernetes assigns addresses from either the <code>10.100.0.0/16</code> or <code>172.20.0.0/16</code> CIDR blocks. We recommend that you specify a block that does not overlap with resources in other networks that are peered or connected to your VPC. The block must meet the following requirements:</p> <ul> <li> <p>Within one of the following private IP address blocks: <code>10.0.0.0/8</code>, <code>172.16.0.0/12</code>, or <code>192.168.0.0/16</code>.</p> </li> <li> <p>Doesn't overlap with any CIDR block assigned to the VPC that you selected for VPC.</p> </li> <li> <p>Between /24 and /12.</p> </li> </ul> <important> <p>You can only specify a custom CIDR block when you create a cluster and can't change this value once the cluster is created.</p> </important>",
    ),
  ),
  'ipFamily?': type(IpFamilySchema).and(
    type('unknown').describe(
      "<p>Specify which IP family is used to assign Kubernetes pod and service IP addresses. If you don't specify a value, <code>ipv4</code> is used by default. You can only specify an IP family when you create a cluster and can't change this value once the cluster is created. If you specify <code>ipv6</code>, the VPC and subnets that you specify for cluster creation must have both <code>IPv4</code> and <code>IPv6</code> CIDR blocks assigned to them. You can't specify <code>ipv6</code> for clusters in China Regions.</p> <p>You can only specify <code>ipv6</code> for <code>1.21</code> and later clusters that use version <code>1.10.1</code> or later of the Amazon VPC CNI add-on. If you specify <code>ipv6</code>, then ensure that your VPC meets the requirements listed in the considerations listed in <a href=\"https://docs.aws.amazon.com/eks/latest/userguide/cni-ipv6.html\">Assigning IPv6 addresses to pods and services</a> in the Amazon EKS User Guide. Kubernetes assigns services <code>IPv6</code> addresses from the unique local address range <code>(fc00::/7)</code>. You can't specify a custom <code>IPv6</code> CIDR block. Pod addresses are assigned from the subnet's <code>IPv6</code> CIDR.</p>",
    ),
  ),
}).describe('The Kubernetes network configuration for the cluster.')

export type KubernetesNetworkConfigRequest = typeof KubernetesNetworkConfigRequestSchema.infer

export const OutpostConfigRequestSchema = type({
  outpostArns: type(StringListSchema).and(
    type('unknown').describe(
      'The ARN of the Outpost that you want to use for your local Amazon EKS cluster on Outposts. Only a single Outpost ARN is supported.',
    ),
  ),
  controlPlaneInstanceType: type(StringSchema).and(
    type('unknown').describe(
      '<p>The Amazon EC2 instance type that you want to use for your local Amazon EKS cluster on Outposts. Choose an instance type based on the number of nodes that your cluster will have. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-outposts-capacity-considerations.html">Capacity considerations</a> in the <i>Amazon EKS User Guide</i>.</p> <p>The instance type that you specify is used for all Kubernetes control plane instances. The instance type can\'t be changed after cluster creation. The control plane is not automatically scaled by Amazon EKS.</p> <p> </p>',
    ),
  ),
  'controlPlanePlacement?': type(ControlPlanePlacementRequestSchema).and(
    type('unknown').describe(
      'An object representing the placement configuration for all the control plane instances of your local Amazon EKS cluster on an Amazon Web Services Outpost. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-outposts-capacity-considerations.html">Capacity considerations</a> in the <i>Amazon EKS User Guide</i>.',
    ),
  ),
}).describe(
  'The configuration of your local Amazon EKS cluster on an Amazon Web Services Outpost. Before creating a cluster on an Outpost, review <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-outposts-local-cluster-create.html">Creating a local cluster on an Outpost</a> in the <i>Amazon EKS User Guide</i>. This API isn\'t available for Amazon EKS clusters on the Amazon Web Services cloud.',
)

export type OutpostConfigRequest = typeof OutpostConfigRequestSchema.infer

export const CreateClusterRequestSchema = type({
  name: type(ClusterNameSchema).and(
    type('unknown').describe('The unique name to give to your cluster.'),
  ),
  'version?': type(StringSchema).and(
    type('unknown').describe(
      "<p>The desired Kubernetes version for your cluster. If you don't specify a value here, the default version available in Amazon EKS is used.</p> <note> <p>The default version might not be the latest version available.</p> </note>",
    ),
  ),
  roleArn: type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the IAM role that provides permissions for the Kubernetes control plane to make calls to Amazon Web Services API operations on your behalf. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/service_IAM_role.html">Amazon EKS Service IAM Role</a> in the <i> <i>Amazon EKS User Guide</i> </i>.',
    ),
  ),
  resourcesVpcConfig: type(VpcConfigRequestSchema).and(
    type('unknown').describe(
      'The VPC configuration that\'s used by the cluster control plane. Amazon EKS VPC resources have specific requirements to work properly with Kubernetes. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/network_reqs.html">Cluster VPC Considerations</a> and <a href="https://docs.aws.amazon.com/eks/latest/userguide/sec-group-reqs.html">Cluster Security Group Considerations</a> in the <i>Amazon EKS User Guide</i>. You must specify at least two subnets. You can specify up to five security groups. However, we recommend that you use a dedicated security group for your cluster control plane.',
    ),
  ),
  'kubernetesNetworkConfig?': type(KubernetesNetworkConfigRequestSchema).and(
    type('unknown').describe('The Kubernetes network configuration for the cluster.'),
  ),
  'logging?': type(LoggingSchema).and(
    type('unknown').describe(
      '<p>Enable or disable exporting the Kubernetes control plane logs for your cluster to CloudWatch Logs. By default, cluster control plane logs aren\'t exported to CloudWatch Logs. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/control-plane-logs.html">Amazon EKS Cluster control plane logs</a> in the <i> <i>Amazon EKS User Guide</i> </i>.</p> <note> <p>CloudWatch Logs ingestion, archive storage, and data scanning rates apply to exported control plane logs. For more information, see <a href="http://aws.amazon.com/cloudwatch/pricing/">CloudWatch Pricing</a>.</p> </note>',
    ),
  ),
  'clientRequestToken?': type(StringSchema).and(
    type('unknown').describe(
      'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
    ),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'The metadata to apply to the cluster to assist with categorization and organization. Each tag consists of a key and an optional value. You define both.',
    ),
  ),
  'encryptionConfig?': type(EncryptionConfigListSchema).and(
    type('unknown').describe('The encryption configuration for the cluster.'),
  ),
  'outpostConfig?': type(OutpostConfigRequestSchema).and(
    type('unknown').describe(
      'An object representing the configuration of your local Amazon EKS cluster on an Amazon Web Services Outpost. Before creating a local cluster on an Outpost, review <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-outposts-local-cluster-overview.html">Local clusters for Amazon EKS on Amazon Web Services Outposts</a> in the <i>Amazon EKS User Guide</i>. This object isn\'t available for creating Amazon EKS clusters on the Amazon Web Services cloud.',
    ),
  ),
})

export type CreateClusterRequest = typeof CreateClusterRequestSchema.infer

export const CreateFargateProfileRequestSchema = type({
  fargateProfileName: type(StringSchema).and(
    type('unknown').describe('The name of the Fargate profile.'),
  ),
  podExecutionRoleArn: type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the pod execution role to use for pods that match the selectors in the Fargate profile. The pod execution role allows Fargate infrastructure to register with your cluster as a node, and it provides read access to Amazon ECR image repositories. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/pod-execution-role.html">Pod Execution Role</a> in the <i>Amazon EKS User Guide</i>.',
    ),
  ),
  'subnets?': type(StringListSchema).and(
    type('unknown').describe(
      'The IDs of subnets to launch your pods into. At this time, pods running on Fargate are not assigned public IP addresses, so only private subnets (with no direct route to an Internet Gateway) are accepted for this parameter.',
    ),
  ),
  'selectors?': type(FargateProfileSelectorsSchema).and(
    type('unknown').describe(
      'The selectors to match for pods to use this Fargate profile. Each selector must have an associated namespace. Optionally, you can also specify labels for a namespace. You may specify up to five selectors in a Fargate profile.',
    ),
  ),
  'clientRequestToken?': type(StringSchema).and(
    type('unknown').describe(
      'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
    ),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'The metadata to apply to the Fargate profile to assist with categorization and organization. Each tag consists of a key and an optional value. You define both. Fargate profile tags do not propagate to any other resources associated with the Fargate profile, such as the pods that are scheduled with it.',
    ),
  ),
})

export type CreateFargateProfileRequest = typeof CreateFargateProfileRequestSchema.infer

export const CreateNodegroupRequestSchema = type({
  nodegroupName: type(StringSchema).and(
    type('unknown').describe('The unique name to give your node group.'),
  ),
  'scalingConfig?': type(NodegroupScalingConfigSchema).and(
    type('unknown').describe(
      'The scaling configuration details for the Auto Scaling group that is created for your node group.',
    ),
  ),
  'diskSize?': type(BoxedIntegerSchema).and(
    type('unknown').describe(
      'The root device disk size (in GiB) for your node group instances. The default disk size is 20 GiB for Linux and Bottlerocket. The default disk size is 50 GiB for Windows. If you specify <code>launchTemplate</code>, then don\'t specify <code>diskSize</code>, or the node group deployment will fail. For more information about using launch templates with Amazon EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Launch template support</a> in the <i>Amazon EKS User Guide</i>.',
    ),
  ),
  subnets: type(StringListSchema).and(
    type('unknown').describe(
      'The subnets to use for the Auto Scaling group that is created for your node group. If you specify <code>launchTemplate</code>, then don\'t specify <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateNetworkInterface.html"> <code>SubnetId</code> </a> in your launch template, or the node group deployment will fail. For more information about using launch templates with Amazon EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Launch template support</a> in the <i>Amazon EKS User Guide</i>.',
    ),
  ),
  'instanceTypes?': type(StringListSchema).and(
    type('unknown').describe(
      'Specify the instance types for a node group. If you specify a GPU instance type, make sure to also specify an applicable GPU AMI type with the <code>amiType</code> parameter. If you specify <code>launchTemplate</code>, then you can specify zero or one instance type in your launch template <i>or</i> you can specify 0-20 instance types for <code>instanceTypes</code>. If however, you specify an instance type in your launch template <i>and</i> specify any <code>instanceTypes</code>, the node group deployment will fail. If you don\'t specify an instance type in a launch template or for <code>instanceTypes</code>, then <code>t3.medium</code> is used, by default. If you specify <code>Spot</code> for <code>capacityType</code>, then we recommend specifying multiple values for <code>instanceTypes</code>. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/managed-node-groups.html#managed-node-group-capacity-types">Managed node group capacity types</a> and <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Launch template support</a> in the <i>Amazon EKS User Guide</i>.',
    ),
  ),
  'amiType?': type(AMITypesSchema).and(
    type('unknown').describe(
      'The AMI type for your node group. If you specify <code>launchTemplate</code>, and your launch template uses a custom AMI, then don\'t specify <code>amiType</code>, or the node group deployment will fail. If your launch template uses a Windows custom AMI, then add <code>eks:kube-proxy-windows</code> to your Windows nodes <code>rolearn</code> in the <code>aws-auth</code> <code>ConfigMap</code>. For more information about using launch templates with Amazon EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Launch template support</a> in the <i>Amazon EKS User Guide</i>.',
    ),
  ),
  'remoteAccess?': type(RemoteAccessConfigSchema).and(
    type('unknown').describe(
      'The remote access configuration to use with your node group. For Linux, the protocol is SSH. For Windows, the protocol is RDP. If you specify <code>launchTemplate</code>, then don\'t specify <code>remoteAccess</code>, or the node group deployment will fail. For more information about using launch templates with Amazon EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Launch template support</a> in the <i>Amazon EKS User Guide</i>.',
    ),
  ),
  nodeRole: type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the IAM role to associate with your node group. The Amazon EKS worker node <code>kubelet</code> daemon makes calls to Amazon Web Services APIs on your behalf. Nodes receive permissions for these API calls through an IAM instance profile and associated policies. Before you can launch nodes and register them into a cluster, you must create an IAM role for those nodes to use when they are launched. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/create-node-role.html">Amazon EKS node IAM role</a> in the <i> <i>Amazon EKS User Guide</i> </i>. If you specify <code>launchTemplate</code>, then don\'t specify <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_IamInstanceProfile.html"> <code>IamInstanceProfile</code> </a> in your launch template, or the node group deployment will fail. For more information about using launch templates with Amazon EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Launch template support</a> in the <i>Amazon EKS User Guide</i>.',
    ),
  ),
  'labels?': type(LabelsMapSchema).and(
    type('unknown').describe(
      'The Kubernetes labels to be applied to the nodes in the node group when they are created.',
    ),
  ),
  'taints?': type(TaintsListSchema).and(
    type('unknown').describe(
      'The Kubernetes taints to be applied to the nodes in the node group. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/node-taints-managed-node-groups.html">Node taints on managed node groups</a>.',
    ),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'The metadata to apply to the node group to assist with categorization and organization. Each tag consists of a key and an optional value. You define both. Node group tags do not propagate to any other resources associated with the node group, such as the Amazon EC2 instances or subnets.',
    ),
  ),
  'clientRequestToken?': type(StringSchema).and(
    type('unknown').describe(
      'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
    ),
  ),
  'launchTemplate?': type(LaunchTemplateSpecificationSchema).and(
    type('unknown').describe(
      "An object representing a node group's launch template specification. If specified, then do not specify <code>instanceTypes</code>, <code>diskSize</code>, or <code>remoteAccess</code> and make sure that the launch template meets the requirements in <code>launchTemplateSpecification</code>.",
    ),
  ),
  'updateConfig?': type(NodegroupUpdateConfigSchema).and(
    type('unknown').describe('The node group update configuration.'),
  ),
  'capacityType?': type(CapacityTypesSchema).and(
    type('unknown').describe('The capacity type for your node group.'),
  ),
  'version?': type(StringSchema).and(
    type('unknown').describe(
      'The Kubernetes version to use for your managed nodes. By default, the Kubernetes version of the cluster is used, and this is the only accepted specified value. If you specify <code>launchTemplate</code>, and your launch template uses a custom AMI, then don\'t specify <code>version</code>, or the node group deployment will fail. For more information about using launch templates with Amazon EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Launch template support</a> in the <i>Amazon EKS User Guide</i>.',
    ),
  ),
  'releaseVersion?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The AMI version of the Amazon EKS optimized AMI to use with your node group. By default, the latest available AMI version for the node group\'s current Kubernetes version is used. For information about Linux versions, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-linux-ami-versions.html">Amazon EKS optimized Amazon Linux AMI versions</a> in the <i>Amazon EKS User Guide</i>. Amazon EKS managed node groups support the November 2022 and later releases of the Windows AMIs. For information about Windows versions, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-ami-versions-windows.html">Amazon EKS optimized Windows AMI versions</a> in the <i>Amazon EKS User Guide</i>.</p> <p>If you specify <code>launchTemplate</code>, and your launch template uses a custom AMI, then don\'t specify <code>releaseVersion</code>, or the node group deployment will fail. For more information about using launch templates with Amazon EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Launch template support</a> in the <i>Amazon EKS User Guide</i>.</p>',
    ),
  ),
})

export type CreateNodegroupRequest = typeof CreateNodegroupRequestSchema.infer

export const DeleteAddonRequestSchema = type({})

export type DeleteAddonRequest = typeof DeleteAddonRequestSchema.infer

export const DeleteClusterRequestSchema = type({})

export type DeleteClusterRequest = typeof DeleteClusterRequestSchema.infer

export const DeleteFargateProfileRequestSchema = type({})

export type DeleteFargateProfileRequest = typeof DeleteFargateProfileRequestSchema.infer

export const DeleteNodegroupRequestSchema = type({})

export type DeleteNodegroupRequest = typeof DeleteNodegroupRequestSchema.infer

export const DeregisterClusterRequestSchema = type({})

export type DeregisterClusterRequest = typeof DeregisterClusterRequestSchema.infer

export const DescribeAddonConfigurationRequestSchema = type({})

export type DescribeAddonConfigurationRequest = typeof DescribeAddonConfigurationRequestSchema.infer

export const DescribeAddonRequestSchema = type({})

export type DescribeAddonRequest = typeof DescribeAddonRequestSchema.infer

export const DescribeAddonVersionsRequestMaxResultsSchema = type(
  'number.integer >= 1 & number.integer <= 100',
)

export type DescribeAddonVersionsRequestMaxResults =
  typeof DescribeAddonVersionsRequestMaxResultsSchema.infer

export const DescribeAddonVersionsRequestSchema = type({})

export type DescribeAddonVersionsRequest = typeof DescribeAddonVersionsRequestSchema.infer

export const DescribeClusterRequestSchema = type({})

export type DescribeClusterRequest = typeof DescribeClusterRequestSchema.infer

export const DescribeFargateProfileRequestSchema = type({})

export type DescribeFargateProfileRequest = typeof DescribeFargateProfileRequestSchema.infer

export const DescribeIdentityProviderConfigRequestSchema = type({
  identityProviderConfig: type(IdentityProviderConfigSchema).and(
    type('unknown').describe('An object representing an identity provider configuration.'),
  ),
})

export type DescribeIdentityProviderConfigRequest =
  typeof DescribeIdentityProviderConfigRequestSchema.infer

export const DescribeNodegroupRequestSchema = type({})

export type DescribeNodegroupRequest = typeof DescribeNodegroupRequestSchema.infer

export const DescribeUpdateRequestSchema = type({})

export type DescribeUpdateRequest = typeof DescribeUpdateRequestSchema.infer

export const DisassociateIdentityProviderConfigRequestSchema = type({
  identityProviderConfig: type(IdentityProviderConfigSchema).and(
    type('unknown').describe('An object representing an identity provider configuration.'),
  ),
  'clientRequestToken?': type(StringSchema).and(
    type('unknown').describe(
      'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
    ),
  ),
})

export type DisassociateIdentityProviderConfigRequest =
  typeof DisassociateIdentityProviderConfigRequestSchema.infer

export const FargateProfilesRequestMaxResultsSchema = type(
  'number.integer >= 1 & number.integer <= 100',
)

export type FargateProfilesRequestMaxResults = typeof FargateProfilesRequestMaxResultsSchema.infer

export const IncludeClustersListSchema = type(StringSchema).array()

export type IncludeClustersList = typeof IncludeClustersListSchema.infer

export const ListAddonsRequestMaxResultsSchema = type('number.integer >= 1 & number.integer <= 100')

export type ListAddonsRequestMaxResults = typeof ListAddonsRequestMaxResultsSchema.infer

export const ListAddonsRequestSchema = type({})

export type ListAddonsRequest = typeof ListAddonsRequestSchema.infer

export const ListClustersRequestMaxResultsSchema = type(
  'number.integer >= 1 & number.integer <= 100',
)

export type ListClustersRequestMaxResults = typeof ListClustersRequestMaxResultsSchema.infer

export const ListClustersRequestSchema = type({})

export type ListClustersRequest = typeof ListClustersRequestSchema.infer

export const ListFargateProfilesRequestSchema = type({})

export type ListFargateProfilesRequest = typeof ListFargateProfilesRequestSchema.infer

export const ListIdentityProviderConfigsRequestMaxResultsSchema = type(
  'number.integer >= 1 & number.integer <= 100',
)

export type ListIdentityProviderConfigsRequestMaxResults =
  typeof ListIdentityProviderConfigsRequestMaxResultsSchema.infer

export const ListIdentityProviderConfigsRequestSchema = type({})

export type ListIdentityProviderConfigsRequest =
  typeof ListIdentityProviderConfigsRequestSchema.infer

export const ListNodegroupsRequestMaxResultsSchema = type(
  'number.integer >= 1 & number.integer <= 100',
)

export type ListNodegroupsRequestMaxResults = typeof ListNodegroupsRequestMaxResultsSchema.infer

export const ListNodegroupsRequestSchema = type({})

export type ListNodegroupsRequest = typeof ListNodegroupsRequestSchema.infer

export const ListTagsForResourceRequestSchema = type({})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const ListUpdatesRequestMaxResultsSchema = type(
  'number.integer >= 1 & number.integer <= 100',
)

export type ListUpdatesRequestMaxResults = typeof ListUpdatesRequestMaxResultsSchema.infer

export const ListUpdatesRequestSchema = type({})

export type ListUpdatesRequest = typeof ListUpdatesRequestSchema.infer

export const RegisterClusterRequestSchema = type({
  name: type(ClusterNameSchema).and(
    type('unknown').describe('Define a unique name for this cluster for your Region.'),
  ),
  connectorConfig: type(ConnectorConfigRequestSchema).and(
    type('unknown').describe(
      'The configuration settings required to connect the Kubernetes cluster to the Amazon EKS control plane.',
    ),
  ),
  'clientRequestToken?': type(StringSchema).and(
    type('unknown').describe(
      'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
    ),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'The metadata that you apply to the cluster to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Cluster tags do not propagate to any other resources associated with the cluster.',
    ),
  ),
})

export type RegisterClusterRequest = typeof RegisterClusterRequestSchema.infer

export const TagKeyListSchema = type(type(TagKeySchema).array()).and(type('1 <= unknown[] <= 50'))

export type TagKeyList = typeof TagKeyListSchema.infer

export const TagResourceRequestSchema = type({
  tags: type(TagMapSchema).and(
    type('unknown').describe(
      'The tags to add to the resource. A tag is an array of key-value pairs.',
    ),
  ),
})

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const UntagResourceRequestSchema = type({})

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateAddonRequestSchema = type({
  'addonVersion?': type(StringSchema).and(
    type('unknown').describe(
      'The version of the add-on. The version must match one of the versions returned by <a href="https://docs.aws.amazon.com/eks/latest/APIReference/API_DescribeAddonVersions.html"> <code>DescribeAddonVersions</code> </a>.',
    ),
  ),
  'serviceAccountRoleArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of an existing IAM role to bind to the add-on\'s service account. The role must be assigned the IAM permissions required by the add-on. If you don\'t specify an existing IAM role, then the add-on uses the permissions assigned to the node IAM role. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/create-node-role.html">Amazon EKS node IAM role</a> in the <i>Amazon EKS User Guide</i>.</p> <note> <p>To specify an existing IAM role, you must have an IAM OpenID Connect (OIDC) provider created for your cluster. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/enable-iam-roles-for-service-accounts.html">Enabling IAM roles for service accounts on your cluster</a> in the <i>Amazon EKS User Guide</i>.</p> </note>',
    ),
  ),
  'resolveConflicts?': type(ResolveConflictsSchema).and(
    type('unknown').describe(
      "<p>How to resolve field value conflicts for an Amazon EKS add-on if you've changed a value from the Amazon EKS default value. Conflicts are handled based on the option you choose:</p> <ul> <li> <p> <b>None</b> – Amazon EKS doesn't change the value. The update might fail.</p> </li> <li> <p> <b>Overwrite</b> – Amazon EKS overwrites the changed value back to the Amazon EKS default value.</p> </li> <li> <p> <b>Preserve</b> – Amazon EKS preserves the value. If you choose this option, we recommend that you test any field and value changes on a non-production cluster before updating the add-on on your production cluster.</p> </li> </ul>",
    ),
  ),
  'clientRequestToken?': type(StringSchema).and(
    type('unknown').describe(
      'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
    ),
  ),
  'configurationValues?': type(StringSchema).and(
    type('unknown').describe(
      'The set of configuration values for the add-on that\'s created. The values that you provide are validated against the schema in <a href="https://docs.aws.amazon.com/eks/latest/APIReference/API_DescribeAddonConfiguration.html">DescribeAddonConfiguration</a>.',
    ),
  ),
})

export type UpdateAddonRequest = typeof UpdateAddonRequestSchema.infer

export const UpdateClusterConfigRequestSchema = type({
  'resourcesVpcConfig?': VpcConfigRequestSchema,
  'logging?': type(LoggingSchema).and(
    type('unknown').describe(
      '<p>Enable or disable exporting the Kubernetes control plane logs for your cluster to CloudWatch Logs. By default, cluster control plane logs aren\'t exported to CloudWatch Logs. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/control-plane-logs.html">Amazon EKS cluster control plane logs</a> in the <i> <i>Amazon EKS User Guide</i> </i>.</p> <note> <p>CloudWatch Logs ingestion, archive storage, and data scanning rates apply to exported control plane logs. For more information, see <a href="http://aws.amazon.com/cloudwatch/pricing/">CloudWatch Pricing</a>.</p> </note>',
    ),
  ),
  'clientRequestToken?': type(StringSchema).and(
    type('unknown').describe(
      'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
    ),
  ),
})

export type UpdateClusterConfigRequest = typeof UpdateClusterConfigRequestSchema.infer

export const UpdateClusterVersionRequestSchema = type({
  version: type(StringSchema).and(
    type('unknown').describe('The desired Kubernetes version following a successful update.'),
  ),
  'clientRequestToken?': type(StringSchema).and(
    type('unknown').describe(
      'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
    ),
  ),
})

export type UpdateClusterVersionRequest = typeof UpdateClusterVersionRequestSchema.infer

export const UpdateLabelsPayloadSchema = type({
  'addOrUpdateLabels?': type(LabelsMapSchema).and(
    type('unknown').describe('Kubernetes labels to be added or updated.'),
  ),
  'removeLabels?': type(LabelsKeyListSchema).and(
    type('unknown').describe('Kubernetes labels to be removed.'),
  ),
}).describe('An object representing a Kubernetes label change for a managed node group.')

export type UpdateLabelsPayload = typeof UpdateLabelsPayloadSchema.infer

export const UpdateTaintsPayloadSchema = type({
  'addOrUpdateTaints?': type(TaintsListSchema).and(
    type('unknown').describe('Kubernetes taints to be added or updated.'),
  ),
  'removeTaints?': type(TaintsListSchema).and(
    type('unknown').describe('Kubernetes taints to remove.'),
  ),
}).describe(
  'An object representing the details of an update to a taints payload. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/node-taints-managed-node-groups.html">Node taints on managed node groups</a>.',
)

export type UpdateTaintsPayload = typeof UpdateTaintsPayloadSchema.infer

export const UpdateNodegroupConfigRequestSchema = type({
  'labels?': type(UpdateLabelsPayloadSchema).and(
    type('unknown').describe(
      'The Kubernetes labels to be applied to the nodes in the node group after the update.',
    ),
  ),
  'taints?': type(UpdateTaintsPayloadSchema).and(
    type('unknown').describe(
      'The Kubernetes taints to be applied to the nodes in the node group after the update. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/node-taints-managed-node-groups.html">Node taints on managed node groups</a>.',
    ),
  ),
  'scalingConfig?': type(NodegroupScalingConfigSchema).and(
    type('unknown').describe(
      'The scaling configuration details for the Auto Scaling group after the update.',
    ),
  ),
  'updateConfig?': type(NodegroupUpdateConfigSchema).and(
    type('unknown').describe('The node group update configuration.'),
  ),
  'clientRequestToken?': type(StringSchema).and(
    type('unknown').describe(
      'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
    ),
  ),
})

export type UpdateNodegroupConfigRequest = typeof UpdateNodegroupConfigRequestSchema.infer

export const UpdateNodegroupVersionRequestSchema = type({
  'version?': type(StringSchema).and(
    type('unknown').describe(
      'The Kubernetes version to update to. If no version is specified, then the Kubernetes version of the node group does not change. You can specify the Kubernetes version of the cluster to update the node group to the latest AMI version of the cluster\'s Kubernetes version. If you specify <code>launchTemplate</code>, and your launch template uses a custom AMI, then don\'t specify <code>version</code>, or the node group update will fail. For more information about using launch templates with Amazon EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Launch template support</a> in the <i>Amazon EKS User Guide</i>.',
    ),
  ),
  'releaseVersion?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The AMI version of the Amazon EKS optimized AMI to use for the update. By default, the latest available AMI version for the node group\'s Kubernetes version is used. For information about Linux versions, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-linux-ami-versions.html">Amazon EKS optimized Amazon Linux AMI versions</a> in the <i>Amazon EKS User Guide</i>. Amazon EKS managed node groups support the November 2022 and later releases of the Windows AMIs. For information about Windows versions, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-ami-versions-windows.html">Amazon EKS optimized Windows AMI versions</a> in the <i>Amazon EKS User Guide</i>.</p> <p>If you specify <code>launchTemplate</code>, and your launch template uses a custom AMI, then don\'t specify <code>releaseVersion</code>, or the node group update will fail. For more information about using launch templates with Amazon EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Launch template support</a> in the <i>Amazon EKS User Guide</i>.</p>',
    ),
  ),
  'launchTemplate?': type(LaunchTemplateSpecificationSchema).and(
    type('unknown').describe(
      "An object representing a node group's launch template specification. You can only update a node group using a launch template if the node group was originally deployed with a launch template.",
    ),
  ),
  'force?': type(BooleanSchema).and(
    type('unknown').describe(
      "Force the update if the existing node group's pods are unable to be drained due to a pod disruption budget issue. If an update fails because pods could not be drained, you can force the update after it fails to terminate the old node whether or not any pods are running on the node.",
    ),
  ),
  'clientRequestToken?': type(StringSchema).and(
    type('unknown').describe(
      'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
    ),
  ),
})

export type UpdateNodegroupVersionRequest = typeof UpdateNodegroupVersionRequestSchema.infer

export const LabelKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))

export type LabelKey = typeof LabelKeySchema.infer

export const RequiredClaimsKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))

export type RequiredClaimsKey = typeof RequiredClaimsKeySchema.infer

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

export const postClustersNameEncryptionConfigAssociateHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      encryptionConfig: type(type(EncryptionConfigSchema).array())
        .and(type('unknown[] <= 1'))
        .describe('The configuration you are using for encryption.'),
      'clientRequestToken?': type('string').describe(
        'The client request token you are using with the encryption configuration.',
      ),
    })['~standard'],
  },
  response: { '~standard': AssociateEncryptionConfigResponseSchema['~standard'] },
})

export const postClustersNameIdentityProviderConfigsAssociateHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      oidc: type({
        'identityProviderConfigName?': type(StringSchema).and(
          type('unknown').describe('The name of the OIDC provider configuration.'),
        ),
        'issuerUrl?': type(StringSchema).and(
          type('unknown').describe(
            "The URL of the OpenID identity provider that allows the API server to discover public signing keys for verifying tokens. The URL must begin with <code>https://</code> and should correspond to the <code>iss</code> claim in the provider's OIDC ID tokens. Per the OIDC standard, path components are allowed but query parameters are not. Typically the URL consists of only a hostname, like <code>https://server.example.org</code> or <code>https://example.com</code>. This URL should point to the level below <code>.well-known/openid-configuration</code> and must be publicly accessible over the internet.",
          ),
        ),
        'clientId?': type(StringSchema).and(
          type('unknown').describe(
            'This is also known as <i>audience</i>. The ID for the client application that makes authentication requests to the OpenID identity provider.',
          ),
        ),
        'usernameClaim?': type(StringSchema).and(
          type('unknown').describe(
            'The JSON Web Token (JWT) claim to use as the username. The default is <code>sub</code>, which is expected to be a unique identifier of the end user. You can choose other claims, such as <code>email</code> or <code>name</code>, depending on the OpenID identity provider. Claims other than <code>email</code> are prefixed with the issuer URL to prevent naming clashes with other plug-ins.',
          ),
        ),
        'usernamePrefix?': type(StringSchema).and(
          type('unknown').describe(
            'The prefix that is prepended to username claims to prevent clashes with existing names. If you do not provide this field, and <code>username</code> is a value other than <code>email</code>, the prefix defaults to <code>issuerurl#</code>. You can use the value <code>-</code> to disable all prefixing.',
          ),
        ),
        'groupsClaim?': type(StringSchema).and(
          type('unknown').describe('The JWT claim that the provider uses to return your groups.'),
        ),
        'groupsPrefix?': type(StringSchema).and(
          type('unknown').describe(
            'The prefix that is prepended to group claims to prevent clashes with existing names (such as <code>system:</code> groups). For example, the value<code> oidc:</code> will create group names like <code>oidc:engineering</code> and <code>oidc:infra</code>.',
          ),
        ),
        'requiredClaims?': type(RequiredClaimsMapSchema).and(
          type('unknown').describe(
            'The key value pairs that describe required claims in the identity token. If set, each claim is verified to be present in the token with a matching value. For the maximum number of claims that you can require, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/service-quotas.html">Amazon EKS service quotas</a> in the <i>Amazon EKS User Guide</i>.',
          ),
        ),
      }).describe(
        'An object representing an OpenID Connect (OIDC) configuration. Before associating an OIDC identity provider to your cluster, review the considerations in <a href="https://docs.aws.amazon.com/eks/latest/userguide/authenticate-oidc-identity-provider.html">Authenticating users for your cluster from an OpenID Connect identity provider</a> in the <i>Amazon EKS User Guide</i>.',
      ),
      'tags?': type({ '[string]': TagValueSchema }).describe(
        'The metadata to apply to the configuration to assist with categorization and organization. Each tag consists of a key and an optional value. You define both.',
      ),
      'clientRequestToken?': type('string').describe(
        'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
      ),
    })['~standard'],
  },
  response: { '~standard': AssociateIdentityProviderConfigResponseSchema['~standard'] },
})

export const getClustersNameAddonsHandler = defineHandler({
  param: {
    '~standard': type({
      name: type('string')
        .and(/^[0-9A-Za-z][A-Za-z0-9\-_]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'nextToken?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListAddonsResponseSchema['~standard'] },
})

export const postClustersNameAddonsHandler = defineHandler({
  param: {
    '~standard': type({
      name: type('string')
        .and(/^[0-9A-Za-z][A-Za-z0-9\-_]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      addonName: type('string').describe(
        'The name of the add-on. The name must match one of the names that <a href="https://docs.aws.amazon.com/eks/latest/APIReference/API_DescribeAddonVersions.html"> <code>DescribeAddonVersions</code> </a> returns.',
      ),
      'addonVersion?': type('string').describe(
        'The version of the add-on. The version must match one of the versions returned by <a href="https://docs.aws.amazon.com/eks/latest/APIReference/API_DescribeAddonVersions.html"> <code>DescribeAddonVersions</code> </a>.',
      ),
      'serviceAccountRoleArn?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          '<p>The Amazon Resource Name (ARN) of an existing IAM role to bind to the add-on\'s service account. The role must be assigned the IAM permissions required by the add-on. If you don\'t specify an existing IAM role, then the add-on uses the permissions assigned to the node IAM role. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/create-node-role.html">Amazon EKS node IAM role</a> in the <i>Amazon EKS User Guide</i>.</p> <note> <p>To specify an existing IAM role, you must have an IAM OpenID Connect (OIDC) provider created for your cluster. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/enable-iam-roles-for-service-accounts.html">Enabling IAM roles for service accounts on your cluster</a> in the <i>Amazon EKS User Guide</i>.</p> </note>',
        ),
      'resolveConflicts?': type("'OVERWRITE' | 'NONE' | 'PRESERVE'").describe(
        '<p>How to resolve field value conflicts for an Amazon EKS add-on. Conflicts are handled based on the value you choose:</p> <ul> <li> <p> <b>None</b> – If the self-managed version of the add-on is installed on your cluster, Amazon EKS doesn\'t change the value. Creation of the add-on might fail.</p> </li> <li> <p> <b>Overwrite</b> – If the self-managed version of the add-on is installed on your cluster and the Amazon EKS default value is different than the existing value, Amazon EKS changes the value to the Amazon EKS default value.</p> </li> <li> <p> <b>Preserve</b> – Not supported. You can set this value when updating an add-on though. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/APIReference/API_UpdateAddon.html">UpdateAddon</a>.</p> </li> </ul> <p>If you don\'t currently have the self-managed version of the add-on installed on your cluster, the Amazon EKS add-on is installed. Amazon EKS sets all values to default values, regardless of the option that you specify.</p>',
      ),
      'clientRequestToken?': type('string').describe(
        'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
      ),
      'tags?': type({ '[string]': TagValueSchema }).describe(
        'The metadata to apply to the cluster to assist with categorization and organization. Each tag consists of a key and an optional value. You define both.',
      ),
      'configurationValues?': type('string').describe(
        'The set of configuration values for the add-on that\'s created. The values that you provide are validated against the schema in <a href="https://docs.aws.amazon.com/eks/latest/APIReference/API_DescribeAddonConfiguration.html"> <code>DescribeAddonConfiguration</code> </a>.',
      ),
    })['~standard'],
  },
  response: { '~standard': CreateAddonResponseSchema['~standard'] },
})

export const getClustersHandler = defineHandler({
  query: {
    '~standard': type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'nextToken?': 'string',
      'include?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(StringSchema).array(),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListClustersResponseSchema['~standard'] },
})

export const postClustersHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      name: type('string')
        .and(/^[0-9A-Za-z][A-Za-z0-9\-_]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('The unique name to give to your cluster.'),
      'version?': type('string').describe(
        "<p>The desired Kubernetes version for your cluster. If you don't specify a value here, the default version available in Amazon EKS is used.</p> <note> <p>The default version might not be the latest version available.</p> </note>",
      ),
      roleArn: type('string').describe(
        'The Amazon Resource Name (ARN) of the IAM role that provides permissions for the Kubernetes control plane to make calls to Amazon Web Services API operations on your behalf. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/service_IAM_role.html">Amazon EKS Service IAM Role</a> in the <i> <i>Amazon EKS User Guide</i> </i>.',
      ),
      resourcesVpcConfig: type({
        'subnetIds?': type(StringListSchema).and(
          type('unknown').describe(
            'Specify subnets for your Amazon EKS nodes. Amazon EKS creates cross-account elastic network interfaces in these subnets to allow communication between your nodes and the Kubernetes control plane.',
          ),
        ),
        'securityGroupIds?': type(StringListSchema).and(
          type('unknown').describe(
            'Specify one or more security groups for the cross-account elastic network interfaces that Amazon EKS creates to use that allow communication between your nodes and the Kubernetes control plane. If you don\'t specify any security groups, then familiarize yourself with the difference between Amazon EKS defaults for clusters deployed with Kubernetes. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/sec-group-reqs.html">Amazon EKS security group considerations</a> in the <i> <i>Amazon EKS User Guide</i> </i>.',
          ),
        ),
        'endpointPublicAccess?': type(BoxedBooleanSchema).and(
          type('unknown').describe(
            'Set this value to <code>false</code> to disable public access to your cluster\'s Kubernetes API server endpoint. If you disable public access, your cluster\'s Kubernetes API server can only receive requests from within the cluster VPC. The default value for this parameter is <code>true</code>, which enables public access for your Kubernetes API server. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/cluster-endpoint.html">Amazon EKS cluster endpoint access control</a> in the <i> <i>Amazon EKS User Guide</i> </i>.',
          ),
        ),
        'endpointPrivateAccess?': type(BoxedBooleanSchema).and(
          type('unknown').describe(
            'Set this value to <code>true</code> to enable private access for your cluster\'s Kubernetes API server endpoint. If you enable private access, Kubernetes API requests from within your cluster\'s VPC use the private VPC endpoint. The default value for this parameter is <code>false</code>, which disables private access for your Kubernetes API server. If you disable private access and you have nodes or Fargate pods in the cluster, then ensure that <code>publicAccessCidrs</code> includes the necessary CIDR blocks for communication with the nodes or Fargate pods. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/cluster-endpoint.html">Amazon EKS cluster endpoint access control</a> in the <i> <i>Amazon EKS User Guide</i> </i>.',
          ),
        ),
        'publicAccessCidrs?': type(StringListSchema).and(
          type('unknown').describe(
            'The CIDR blocks that are allowed access to your cluster\'s public Kubernetes API server endpoint. Communication to the endpoint from addresses outside of the CIDR blocks that you specify is denied. The default value is <code>0.0.0.0/0</code>. If you\'ve disabled private endpoint access and you have nodes or Fargate pods in the cluster, then ensure that you specify the necessary CIDR blocks. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/cluster-endpoint.html">Amazon EKS cluster endpoint access control</a> in the <i> <i>Amazon EKS User Guide</i> </i>.',
          ),
        ),
      }).describe('An object representing the VPC configuration to use for an Amazon EKS cluster.'),
      'kubernetesNetworkConfig?': type({
        'serviceIpv4Cidr?': type(StringSchema).and(
          type('unknown').describe(
            "<p>Don't specify a value if you select <code>ipv6</code> for <b>ipFamily</b>. The CIDR block to assign Kubernetes service IP addresses from. If you don't specify a block, Kubernetes assigns addresses from either the <code>10.100.0.0/16</code> or <code>172.20.0.0/16</code> CIDR blocks. We recommend that you specify a block that does not overlap with resources in other networks that are peered or connected to your VPC. The block must meet the following requirements:</p> <ul> <li> <p>Within one of the following private IP address blocks: <code>10.0.0.0/8</code>, <code>172.16.0.0/12</code>, or <code>192.168.0.0/16</code>.</p> </li> <li> <p>Doesn't overlap with any CIDR block assigned to the VPC that you selected for VPC.</p> </li> <li> <p>Between /24 and /12.</p> </li> </ul> <important> <p>You can only specify a custom CIDR block when you create a cluster and can't change this value once the cluster is created.</p> </important>",
          ),
        ),
        'ipFamily?': type(IpFamilySchema).and(
          type('unknown').describe(
            "<p>Specify which IP family is used to assign Kubernetes pod and service IP addresses. If you don't specify a value, <code>ipv4</code> is used by default. You can only specify an IP family when you create a cluster and can't change this value once the cluster is created. If you specify <code>ipv6</code>, the VPC and subnets that you specify for cluster creation must have both <code>IPv4</code> and <code>IPv6</code> CIDR blocks assigned to them. You can't specify <code>ipv6</code> for clusters in China Regions.</p> <p>You can only specify <code>ipv6</code> for <code>1.21</code> and later clusters that use version <code>1.10.1</code> or later of the Amazon VPC CNI add-on. If you specify <code>ipv6</code>, then ensure that your VPC meets the requirements listed in the considerations listed in <a href=\"https://docs.aws.amazon.com/eks/latest/userguide/cni-ipv6.html\">Assigning IPv6 addresses to pods and services</a> in the Amazon EKS User Guide. Kubernetes assigns services <code>IPv6</code> addresses from the unique local address range <code>(fc00::/7)</code>. You can't specify a custom <code>IPv6</code> CIDR block. Pod addresses are assigned from the subnet's <code>IPv6</code> CIDR.</p>",
          ),
        ),
      }).describe('The Kubernetes network configuration for the cluster.'),
      'logging?': type({
        'clusterLogging?': type(LogSetupsSchema).and(
          type('unknown').describe(
            'The cluster control plane logging configuration for your cluster.',
          ),
        ),
      }).describe(
        'An object representing the logging configuration for resources in your cluster.',
      ),
      'clientRequestToken?': type('string').describe(
        'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
      ),
      'tags?': type({ '[string]': TagValueSchema }).describe(
        'The metadata to apply to the cluster to assist with categorization and organization. Each tag consists of a key and an optional value. You define both.',
      ),
      'encryptionConfig?': type(type(EncryptionConfigSchema).array())
        .and(type('unknown[] <= 1'))
        .describe('The encryption configuration for the cluster.'),
      'outpostConfig?': type({
        'outpostArns?': type(StringListSchema).and(
          type('unknown').describe(
            'The ARN of the Outpost that you want to use for your local Amazon EKS cluster on Outposts. Only a single Outpost ARN is supported.',
          ),
        ),
        'controlPlaneInstanceType?': type(StringSchema).and(
          type('unknown').describe(
            '<p>The Amazon EC2 instance type that you want to use for your local Amazon EKS cluster on Outposts. Choose an instance type based on the number of nodes that your cluster will have. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-outposts-capacity-considerations.html">Capacity considerations</a> in the <i>Amazon EKS User Guide</i>.</p> <p>The instance type that you specify is used for all Kubernetes control plane instances. The instance type can\'t be changed after cluster creation. The control plane is not automatically scaled by Amazon EKS.</p> <p> </p>',
          ),
        ),
        'controlPlanePlacement?': type(ControlPlanePlacementRequestSchema).and(
          type('unknown').describe(
            'An object representing the placement configuration for all the control plane instances of your local Amazon EKS cluster on an Amazon Web Services Outpost. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-outposts-capacity-considerations.html">Capacity considerations</a> in the <i>Amazon EKS User Guide</i>.',
          ),
        ),
      }).describe(
        'The configuration of your local Amazon EKS cluster on an Amazon Web Services Outpost. Before creating a cluster on an Outpost, review <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-outposts-local-cluster-create.html">Creating a local cluster on an Outpost</a> in the <i>Amazon EKS User Guide</i>. This API isn\'t available for Amazon EKS clusters on the Amazon Web Services cloud.',
      ),
    })['~standard'],
  },
  response: { '~standard': CreateClusterResponseSchema['~standard'] },
})

export const getClustersNameFargateProfilesHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'nextToken?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListFargateProfilesResponseSchema['~standard'] },
})

export const postClustersNameFargateProfilesHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      fargateProfileName: type('string').describe('The name of the Fargate profile.'),
      podExecutionRoleArn: type('string').describe(
        'The Amazon Resource Name (ARN) of the pod execution role to use for pods that match the selectors in the Fargate profile. The pod execution role allows Fargate infrastructure to register with your cluster as a node, and it provides read access to Amazon ECR image repositories. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/pod-execution-role.html">Pod Execution Role</a> in the <i>Amazon EKS User Guide</i>.',
      ),
      'subnets?': type(StringSchema)
        .array()
        .describe(
          'The IDs of subnets to launch your pods into. At this time, pods running on Fargate are not assigned public IP addresses, so only private subnets (with no direct route to an Internet Gateway) are accepted for this parameter.',
        ),
      'selectors?': type(FargateProfileSelectorSchema)
        .array()
        .describe(
          'The selectors to match for pods to use this Fargate profile. Each selector must have an associated namespace. Optionally, you can also specify labels for a namespace. You may specify up to five selectors in a Fargate profile.',
        ),
      'clientRequestToken?': type('string').describe(
        'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
      ),
      'tags?': type({ '[string]': TagValueSchema }).describe(
        'The metadata to apply to the Fargate profile to assist with categorization and organization. Each tag consists of a key and an optional value. You define both. Fargate profile tags do not propagate to any other resources associated with the Fargate profile, such as the pods that are scheduled with it.',
      ),
    })['~standard'],
  },
  response: { '~standard': CreateFargateProfileResponseSchema['~standard'] },
})

export const getClustersNameNodeGroupsHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'nextToken?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListNodegroupsResponseSchema['~standard'] },
})

export const postClustersNameNodeGroupsHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      nodegroupName: type('string').describe('The unique name to give your node group.'),
      'scalingConfig?': type({
        'minSize?': type(ZeroCapacitySchema).and(
          type('unknown').describe(
            'The minimum number of nodes that the managed node group can scale in to.',
          ),
        ),
        'maxSize?': type(CapacitySchema).and(
          type('unknown').describe(
            'The maximum number of nodes that the managed node group can scale out to. For information about the maximum number that you can specify, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/service-quotas.html">Amazon EKS service quotas</a> in the <i>Amazon EKS User Guide</i>.',
          ),
        ),
        'desiredSize?': type(ZeroCapacitySchema).and(
          type('unknown').describe(
            "<p>The current number of nodes that the managed node group should maintain.</p> <important> <p>If you use Cluster Autoscaler, you shouldn't change the desiredSize value directly, as this can cause the Cluster Autoscaler to suddenly scale up or scale down.</p> </important> <p>Whenever this parameter changes, the number of worker nodes in the node group is updated to the specified size. If this parameter is given a value that is smaller than the current number of running worker nodes, the necessary number of worker nodes are terminated to match the given value. When using CloudFormation, no action occurs if you remove this parameter from your CFN template.</p> <p>This parameter can be different from minSize in some cases, such as when starting with extra hosts for testing. This parameter can also be different when you want to start with an estimated number of needed hosts, but let Cluster Autoscaler reduce the number if there are too many. When Cluster Autoscaler is used, the desiredSize parameter is altered by Cluster Autoscaler (but can be out-of-date for short periods of time). Cluster Autoscaler doesn't scale a managed node group lower than minSize or higher than maxSize.</p>",
          ),
        ),
      }).describe(
        'An object representing the scaling configuration details for the Auto Scaling group that is associated with your node group. When creating a node group, you must specify all or none of the properties. When updating a node group, you can specify any or none of the properties.',
      ),
      'diskSize?': type('number.integer').describe(
        'The root device disk size (in GiB) for your node group instances. The default disk size is 20 GiB for Linux and Bottlerocket. The default disk size is 50 GiB for Windows. If you specify <code>launchTemplate</code>, then don\'t specify <code>diskSize</code>, or the node group deployment will fail. For more information about using launch templates with Amazon EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Launch template support</a> in the <i>Amazon EKS User Guide</i>.',
      ),
      subnets: type(StringSchema)
        .array()
        .describe(
          'The subnets to use for the Auto Scaling group that is created for your node group. If you specify <code>launchTemplate</code>, then don\'t specify <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateNetworkInterface.html"> <code>SubnetId</code> </a> in your launch template, or the node group deployment will fail. For more information about using launch templates with Amazon EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Launch template support</a> in the <i>Amazon EKS User Guide</i>.',
        ),
      'instanceTypes?': type(StringSchema)
        .array()
        .describe(
          'Specify the instance types for a node group. If you specify a GPU instance type, make sure to also specify an applicable GPU AMI type with the <code>amiType</code> parameter. If you specify <code>launchTemplate</code>, then you can specify zero or one instance type in your launch template <i>or</i> you can specify 0-20 instance types for <code>instanceTypes</code>. If however, you specify an instance type in your launch template <i>and</i> specify any <code>instanceTypes</code>, the node group deployment will fail. If you don\'t specify an instance type in a launch template or for <code>instanceTypes</code>, then <code>t3.medium</code> is used, by default. If you specify <code>Spot</code> for <code>capacityType</code>, then we recommend specifying multiple values for <code>instanceTypes</code>. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/managed-node-groups.html#managed-node-group-capacity-types">Managed node group capacity types</a> and <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Launch template support</a> in the <i>Amazon EKS User Guide</i>.',
        ),
      'amiType?': type(
        "'AL2_x86_64' | 'AL2_x86_64_GPU' | 'AL2_ARM_64' | 'CUSTOM' | 'BOTTLEROCKET_ARM_64' | 'BOTTLEROCKET_x86_64' | 'BOTTLEROCKET_ARM_64_NVIDIA' | 'BOTTLEROCKET_x86_64_NVIDIA' | 'WINDOWS_CORE_2019_x86_64' | 'WINDOWS_FULL_2019_x86_64' | 'WINDOWS_CORE_2022_x86_64' | 'WINDOWS_FULL_2022_x86_64'",
      ).describe(
        'The AMI type for your node group. If you specify <code>launchTemplate</code>, and your launch template uses a custom AMI, then don\'t specify <code>amiType</code>, or the node group deployment will fail. If your launch template uses a Windows custom AMI, then add <code>eks:kube-proxy-windows</code> to your Windows nodes <code>rolearn</code> in the <code>aws-auth</code> <code>ConfigMap</code>. For more information about using launch templates with Amazon EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Launch template support</a> in the <i>Amazon EKS User Guide</i>.',
      ),
      'remoteAccess?': type({
        'ec2SshKey?': type(StringSchema).and(
          type('unknown').describe(
            'The Amazon EC2 SSH key name that provides access for SSH communication with the nodes in the managed node group. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-key-pairs.html">Amazon EC2 key pairs and Linux instances</a> in the <i>Amazon Elastic Compute Cloud User Guide for Linux Instances</i>. For Windows, an Amazon EC2 SSH key is used to obtain the RDP password. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/ec2-key-pairs.html">Amazon EC2 key pairs and Windows instances</a> in the <i>Amazon Elastic Compute Cloud User Guide for Windows Instances</i>.',
          ),
        ),
        'sourceSecurityGroups?': type(StringListSchema).and(
          type('unknown').describe(
            'The security group IDs that are allowed SSH access (port 22) to the nodes. For Windows, the port is 3389. If you specify an Amazon EC2 SSH key but don\'t specify a source security group when you create a managed node group, then the port on the nodes is opened to the internet (<code>0.0.0.0/0</code>). For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/VPC_SecurityGroups.html">Security Groups for Your VPC</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.',
          ),
        ),
      }).describe(
        'An object representing the remote access configuration for the managed node group.',
      ),
      nodeRole: type('string').describe(
        'The Amazon Resource Name (ARN) of the IAM role to associate with your node group. The Amazon EKS worker node <code>kubelet</code> daemon makes calls to Amazon Web Services APIs on your behalf. Nodes receive permissions for these API calls through an IAM instance profile and associated policies. Before you can launch nodes and register them into a cluster, you must create an IAM role for those nodes to use when they are launched. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/create-node-role.html">Amazon EKS node IAM role</a> in the <i> <i>Amazon EKS User Guide</i> </i>. If you specify <code>launchTemplate</code>, then don\'t specify <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_IamInstanceProfile.html"> <code>IamInstanceProfile</code> </a> in your launch template, or the node group deployment will fail. For more information about using launch templates with Amazon EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Launch template support</a> in the <i>Amazon EKS User Guide</i>.',
      ),
      'labels?': type({ '[string]': LabelValueSchema }).describe(
        'The Kubernetes labels to be applied to the nodes in the node group when they are created.',
      ),
      'taints?': type(TaintSchema)
        .array()
        .describe(
          'The Kubernetes taints to be applied to the nodes in the node group. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/node-taints-managed-node-groups.html">Node taints on managed node groups</a>.',
        ),
      'tags?': type({ '[string]': TagValueSchema }).describe(
        'The metadata to apply to the node group to assist with categorization and organization. Each tag consists of a key and an optional value. You define both. Node group tags do not propagate to any other resources associated with the node group, such as the Amazon EC2 instances or subnets.',
      ),
      'clientRequestToken?': type('string').describe(
        'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
      ),
      'launchTemplate?': type({
        'name?': type(StringSchema).and(
          type('unknown').describe(
            '<p>The name of the launch template.</p> <p>You must specify either the launch template name or the launch template ID in the request, but not both.</p>',
          ),
        ),
        'version?': type(StringSchema).and(
          type('unknown').describe(
            "The version number of the launch template to use. If no version is specified, then the template's default version is used.",
          ),
        ),
        'id?': type(StringSchema).and(
          type('unknown').describe(
            '<p>The ID of the launch template.</p> <p>You must specify either the launch template ID or the launch template name in the request, but not both.</p>',
          ),
        ),
      }).describe(
        '<p>An object representing a node group launch template specification. The launch template can\'t include <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateNetworkInterface.html"> <code>SubnetId</code> </a>, <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_IamInstanceProfile.html"> <code>IamInstanceProfile</code> </a>, <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_RequestSpotInstances.html"> <code>RequestSpotInstances</code> </a>, <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_HibernationOptionsRequest.html"> <code>HibernationOptions</code> </a>, or <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_TerminateInstances.html"> <code>TerminateInstances</code> </a>, or the node group deployment or update will fail. For more information about launch templates, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateLaunchTemplate.html"> <code>CreateLaunchTemplate</code> </a> in the Amazon EC2 API Reference. For more information about using launch templates with Amazon EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Launch template support</a> in the <i>Amazon EKS User Guide</i>.</p> <p>You must specify either the launch template ID or the launch template name in the request, but not both.</p>',
      ),
      'updateConfig?': type({
        'maxUnavailable?': type(NonZeroIntegerSchema).and(
          type('unknown').describe(
            'The maximum number of nodes unavailable at once during a version update. Nodes will be updated in parallel. This value or <code>maxUnavailablePercentage</code> is required to have a value.The maximum number is 100.',
          ),
        ),
        'maxUnavailablePercentage?': type(PercentCapacitySchema).and(
          type('unknown').describe(
            'The maximum percentage of nodes unavailable during a version update. This percentage of nodes will be updated in parallel, up to 100 nodes at once. This value or <code>maxUnavailable</code> is required to have a value.',
          ),
        ),
      }).describe('The node group update configuration.'),
      'capacityType?': type("'ON_DEMAND' | 'SPOT'").describe(
        'The capacity type for your node group.',
      ),
      'version?': type('string').describe(
        'The Kubernetes version to use for your managed nodes. By default, the Kubernetes version of the cluster is used, and this is the only accepted specified value. If you specify <code>launchTemplate</code>, and your launch template uses a custom AMI, then don\'t specify <code>version</code>, or the node group deployment will fail. For more information about using launch templates with Amazon EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Launch template support</a> in the <i>Amazon EKS User Guide</i>.',
      ),
      'releaseVersion?': type('string').describe(
        '<p>The AMI version of the Amazon EKS optimized AMI to use with your node group. By default, the latest available AMI version for the node group\'s current Kubernetes version is used. For information about Linux versions, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-linux-ami-versions.html">Amazon EKS optimized Amazon Linux AMI versions</a> in the <i>Amazon EKS User Guide</i>. Amazon EKS managed node groups support the November 2022 and later releases of the Windows AMIs. For information about Windows versions, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-ami-versions-windows.html">Amazon EKS optimized Windows AMI versions</a> in the <i>Amazon EKS User Guide</i>.</p> <p>If you specify <code>launchTemplate</code>, and your launch template uses a custom AMI, then don\'t specify <code>releaseVersion</code>, or the node group deployment will fail. For more information about using launch templates with Amazon EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Launch template support</a> in the <i>Amazon EKS User Guide</i>.</p>',
      ),
    })['~standard'],
  },
  response: { '~standard': CreateNodegroupResponseSchema['~standard'] },
})

export const getClustersNameAddonsAddonNameHandler = defineHandler({
  param: {
    '~standard': type({
      name: type('string')
        .and(/^[0-9A-Za-z][A-Za-z0-9\-_]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      addonName: 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribeAddonResponseSchema['~standard'] },
})

export const deleteClustersNameAddonsAddonNameHandler = defineHandler({
  param: {
    '~standard': type({
      name: type('string')
        .and(/^[0-9A-Za-z][A-Za-z0-9\-_]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      addonName: 'string',
    })['~standard'],
  },
  query: {
    '~standard': type({
      'preserve?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteAddonResponseSchema['~standard'] },
})

export const getClustersNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribeClusterResponseSchema['~standard'] },
})

export const deleteClustersNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteClusterResponseSchema['~standard'] },
})

export const getClustersNameFargateProfilesFargateProfileNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string', fargateProfileName: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribeFargateProfileResponseSchema['~standard'] },
})

export const deleteClustersNameFargateProfilesFargateProfileNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string', fargateProfileName: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteFargateProfileResponseSchema['~standard'] },
})

export const getClustersNameNodeGroupsNodegroupNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string', nodegroupName: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribeNodegroupResponseSchema['~standard'] },
})

export const deleteClustersNameNodeGroupsNodegroupNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string', nodegroupName: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteNodegroupResponseSchema['~standard'] },
})

export const postClustersNameIdentityProviderConfigsDescribeHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      identityProviderConfig: type({
        'type?': type(StringSchema).and(
          type('unknown').describe(
            'The type of the identity provider configuration. The only type available is <code>oidc</code>.',
          ),
        ),
        'name?': type(StringSchema).and(
          type('unknown').describe('The name of the identity provider configuration.'),
        ),
      }).describe('An object representing an identity provider configuration.'),
    })['~standard'],
  },
  response: { '~standard': DescribeIdentityProviderConfigResponseSchema['~standard'] },
})

export const getClustersNameUpdatesUpdateIdHandler = defineHandler({
  param: { '~standard': type({ name: 'string', updateId: 'string' })['~standard'] },
  query: { '~standard': type({ 'nodegroupName?': 'string', 'addonName?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribeUpdateResponseSchema['~standard'] },
})

export const postClustersNameIdentityProviderConfigsDisassociateHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      identityProviderConfig: type({
        'type?': type(StringSchema).and(
          type('unknown').describe(
            'The type of the identity provider configuration. The only type available is <code>oidc</code>.',
          ),
        ),
        'name?': type(StringSchema).and(
          type('unknown').describe('The name of the identity provider configuration.'),
        ),
      }).describe('An object representing an identity provider configuration.'),
      'clientRequestToken?': type('string').describe(
        'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
      ),
    })['~standard'],
  },
  response: { '~standard': DisassociateIdentityProviderConfigResponseSchema['~standard'] },
})

export const getClustersNameIdentityProviderConfigsHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'nextToken?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListIdentityProviderConfigsResponseSchema['~standard'] },
})

export const getClustersNameUpdatesHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'nodegroupName?': 'string',
      'addonName?': 'string',
      'nextToken?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListUpdatesResponseSchema['~standard'] },
})

export const postClustersNameUpdatesHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      version: type('string').describe(
        'The desired Kubernetes version following a successful update.',
      ),
      'clientRequestToken?': type('string').describe(
        'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
      ),
    })['~standard'],
  },
  response: { '~standard': UpdateClusterVersionResponseSchema['~standard'] },
})

export const postClustersNameAddonsAddonNameUpdateHandler = defineHandler({
  param: {
    '~standard': type({
      name: type('string')
        .and(/^[0-9A-Za-z][A-Za-z0-9\-_]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      addonName: 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'addonVersion?': type('string').describe(
        'The version of the add-on. The version must match one of the versions returned by <a href="https://docs.aws.amazon.com/eks/latest/APIReference/API_DescribeAddonVersions.html"> <code>DescribeAddonVersions</code> </a>.',
      ),
      'serviceAccountRoleArn?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          '<p>The Amazon Resource Name (ARN) of an existing IAM role to bind to the add-on\'s service account. The role must be assigned the IAM permissions required by the add-on. If you don\'t specify an existing IAM role, then the add-on uses the permissions assigned to the node IAM role. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/create-node-role.html">Amazon EKS node IAM role</a> in the <i>Amazon EKS User Guide</i>.</p> <note> <p>To specify an existing IAM role, you must have an IAM OpenID Connect (OIDC) provider created for your cluster. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/enable-iam-roles-for-service-accounts.html">Enabling IAM roles for service accounts on your cluster</a> in the <i>Amazon EKS User Guide</i>.</p> </note>',
        ),
      'resolveConflicts?': type("'OVERWRITE' | 'NONE' | 'PRESERVE'").describe(
        "<p>How to resolve field value conflicts for an Amazon EKS add-on if you've changed a value from the Amazon EKS default value. Conflicts are handled based on the option you choose:</p> <ul> <li> <p> <b>None</b> – Amazon EKS doesn't change the value. The update might fail.</p> </li> <li> <p> <b>Overwrite</b> – Amazon EKS overwrites the changed value back to the Amazon EKS default value.</p> </li> <li> <p> <b>Preserve</b> – Amazon EKS preserves the value. If you choose this option, we recommend that you test any field and value changes on a non-production cluster before updating the add-on on your production cluster.</p> </li> </ul>",
      ),
      'clientRequestToken?': type('string').describe(
        'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
      ),
      'configurationValues?': type('string').describe(
        'The set of configuration values for the add-on that\'s created. The values that you provide are validated against the schema in <a href="https://docs.aws.amazon.com/eks/latest/APIReference/API_DescribeAddonConfiguration.html">DescribeAddonConfiguration</a>.',
      ),
    })['~standard'],
  },
  response: { '~standard': UpdateAddonResponseSchema['~standard'] },
})

export const postClustersNameUpdateConfigHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'resourcesVpcConfig?': type({
        'subnetIds?': type(StringListSchema).and(
          type('unknown').describe(
            'Specify subnets for your Amazon EKS nodes. Amazon EKS creates cross-account elastic network interfaces in these subnets to allow communication between your nodes and the Kubernetes control plane.',
          ),
        ),
        'securityGroupIds?': type(StringListSchema).and(
          type('unknown').describe(
            'Specify one or more security groups for the cross-account elastic network interfaces that Amazon EKS creates to use that allow communication between your nodes and the Kubernetes control plane. If you don\'t specify any security groups, then familiarize yourself with the difference between Amazon EKS defaults for clusters deployed with Kubernetes. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/sec-group-reqs.html">Amazon EKS security group considerations</a> in the <i> <i>Amazon EKS User Guide</i> </i>.',
          ),
        ),
        'endpointPublicAccess?': type(BoxedBooleanSchema).and(
          type('unknown').describe(
            'Set this value to <code>false</code> to disable public access to your cluster\'s Kubernetes API server endpoint. If you disable public access, your cluster\'s Kubernetes API server can only receive requests from within the cluster VPC. The default value for this parameter is <code>true</code>, which enables public access for your Kubernetes API server. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/cluster-endpoint.html">Amazon EKS cluster endpoint access control</a> in the <i> <i>Amazon EKS User Guide</i> </i>.',
          ),
        ),
        'endpointPrivateAccess?': type(BoxedBooleanSchema).and(
          type('unknown').describe(
            'Set this value to <code>true</code> to enable private access for your cluster\'s Kubernetes API server endpoint. If you enable private access, Kubernetes API requests from within your cluster\'s VPC use the private VPC endpoint. The default value for this parameter is <code>false</code>, which disables private access for your Kubernetes API server. If you disable private access and you have nodes or Fargate pods in the cluster, then ensure that <code>publicAccessCidrs</code> includes the necessary CIDR blocks for communication with the nodes or Fargate pods. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/cluster-endpoint.html">Amazon EKS cluster endpoint access control</a> in the <i> <i>Amazon EKS User Guide</i> </i>.',
          ),
        ),
        'publicAccessCidrs?': type(StringListSchema).and(
          type('unknown').describe(
            'The CIDR blocks that are allowed access to your cluster\'s public Kubernetes API server endpoint. Communication to the endpoint from addresses outside of the CIDR blocks that you specify is denied. The default value is <code>0.0.0.0/0</code>. If you\'ve disabled private endpoint access and you have nodes or Fargate pods in the cluster, then ensure that you specify the necessary CIDR blocks. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/cluster-endpoint.html">Amazon EKS cluster endpoint access control</a> in the <i> <i>Amazon EKS User Guide</i> </i>.',
          ),
        ),
      }).describe('An object representing the VPC configuration to use for an Amazon EKS cluster.'),
      'logging?': type({
        'clusterLogging?': type(LogSetupsSchema).and(
          type('unknown').describe(
            'The cluster control plane logging configuration for your cluster.',
          ),
        ),
      }).describe(
        'An object representing the logging configuration for resources in your cluster.',
      ),
      'clientRequestToken?': type('string').describe(
        'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
      ),
    })['~standard'],
  },
  response: { '~standard': UpdateClusterConfigResponseSchema['~standard'] },
})

export const postClustersNameNodeGroupsNodegroupNameUpdateConfigHandler = defineHandler({
  param: { '~standard': type({ name: 'string', nodegroupName: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'labels?': type({
        'addOrUpdateLabels?': type(LabelsMapSchema).and(
          type('unknown').describe('Kubernetes labels to be added or updated.'),
        ),
        'removeLabels?': type(LabelsKeyListSchema).and(
          type('unknown').describe('Kubernetes labels to be removed.'),
        ),
      }).describe('An object representing a Kubernetes label change for a managed node group.'),
      'taints?': type({
        'addOrUpdateTaints?': type(TaintsListSchema).and(
          type('unknown').describe('Kubernetes taints to be added or updated.'),
        ),
        'removeTaints?': type(TaintsListSchema).and(
          type('unknown').describe('Kubernetes taints to remove.'),
        ),
      }).describe(
        'An object representing the details of an update to a taints payload. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/node-taints-managed-node-groups.html">Node taints on managed node groups</a>.',
      ),
      'scalingConfig?': type({
        'minSize?': type(ZeroCapacitySchema).and(
          type('unknown').describe(
            'The minimum number of nodes that the managed node group can scale in to.',
          ),
        ),
        'maxSize?': type(CapacitySchema).and(
          type('unknown').describe(
            'The maximum number of nodes that the managed node group can scale out to. For information about the maximum number that you can specify, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/service-quotas.html">Amazon EKS service quotas</a> in the <i>Amazon EKS User Guide</i>.',
          ),
        ),
        'desiredSize?': type(ZeroCapacitySchema).and(
          type('unknown').describe(
            "<p>The current number of nodes that the managed node group should maintain.</p> <important> <p>If you use Cluster Autoscaler, you shouldn't change the desiredSize value directly, as this can cause the Cluster Autoscaler to suddenly scale up or scale down.</p> </important> <p>Whenever this parameter changes, the number of worker nodes in the node group is updated to the specified size. If this parameter is given a value that is smaller than the current number of running worker nodes, the necessary number of worker nodes are terminated to match the given value. When using CloudFormation, no action occurs if you remove this parameter from your CFN template.</p> <p>This parameter can be different from minSize in some cases, such as when starting with extra hosts for testing. This parameter can also be different when you want to start with an estimated number of needed hosts, but let Cluster Autoscaler reduce the number if there are too many. When Cluster Autoscaler is used, the desiredSize parameter is altered by Cluster Autoscaler (but can be out-of-date for short periods of time). Cluster Autoscaler doesn't scale a managed node group lower than minSize or higher than maxSize.</p>",
          ),
        ),
      }).describe(
        'An object representing the scaling configuration details for the Auto Scaling group that is associated with your node group. When creating a node group, you must specify all or none of the properties. When updating a node group, you can specify any or none of the properties.',
      ),
      'updateConfig?': type({
        'maxUnavailable?': type(NonZeroIntegerSchema).and(
          type('unknown').describe(
            'The maximum number of nodes unavailable at once during a version update. Nodes will be updated in parallel. This value or <code>maxUnavailablePercentage</code> is required to have a value.The maximum number is 100.',
          ),
        ),
        'maxUnavailablePercentage?': type(PercentCapacitySchema).and(
          type('unknown').describe(
            'The maximum percentage of nodes unavailable during a version update. This percentage of nodes will be updated in parallel, up to 100 nodes at once. This value or <code>maxUnavailable</code> is required to have a value.',
          ),
        ),
      }).describe('The node group update configuration.'),
      'clientRequestToken?': type('string').describe(
        'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
      ),
    })['~standard'],
  },
  response: { '~standard': UpdateNodegroupConfigResponseSchema['~standard'] },
})

export const postClustersNameNodeGroupsNodegroupNameUpdateVersionHandler = defineHandler({
  param: { '~standard': type({ name: 'string', nodegroupName: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'version?': type('string').describe(
        'The Kubernetes version to update to. If no version is specified, then the Kubernetes version of the node group does not change. You can specify the Kubernetes version of the cluster to update the node group to the latest AMI version of the cluster\'s Kubernetes version. If you specify <code>launchTemplate</code>, and your launch template uses a custom AMI, then don\'t specify <code>version</code>, or the node group update will fail. For more information about using launch templates with Amazon EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Launch template support</a> in the <i>Amazon EKS User Guide</i>.',
      ),
      'releaseVersion?': type('string').describe(
        '<p>The AMI version of the Amazon EKS optimized AMI to use for the update. By default, the latest available AMI version for the node group\'s Kubernetes version is used. For information about Linux versions, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-linux-ami-versions.html">Amazon EKS optimized Amazon Linux AMI versions</a> in the <i>Amazon EKS User Guide</i>. Amazon EKS managed node groups support the November 2022 and later releases of the Windows AMIs. For information about Windows versions, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-ami-versions-windows.html">Amazon EKS optimized Windows AMI versions</a> in the <i>Amazon EKS User Guide</i>.</p> <p>If you specify <code>launchTemplate</code>, and your launch template uses a custom AMI, then don\'t specify <code>releaseVersion</code>, or the node group update will fail. For more information about using launch templates with Amazon EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Launch template support</a> in the <i>Amazon EKS User Guide</i>.</p>',
      ),
      'launchTemplate?': type({
        'name?': type(StringSchema).and(
          type('unknown').describe(
            '<p>The name of the launch template.</p> <p>You must specify either the launch template name or the launch template ID in the request, but not both.</p>',
          ),
        ),
        'version?': type(StringSchema).and(
          type('unknown').describe(
            "The version number of the launch template to use. If no version is specified, then the template's default version is used.",
          ),
        ),
        'id?': type(StringSchema).and(
          type('unknown').describe(
            '<p>The ID of the launch template.</p> <p>You must specify either the launch template ID or the launch template name in the request, but not both.</p>',
          ),
        ),
      }).describe(
        '<p>An object representing a node group launch template specification. The launch template can\'t include <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateNetworkInterface.html"> <code>SubnetId</code> </a>, <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_IamInstanceProfile.html"> <code>IamInstanceProfile</code> </a>, <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_RequestSpotInstances.html"> <code>RequestSpotInstances</code> </a>, <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_HibernationOptionsRequest.html"> <code>HibernationOptions</code> </a>, or <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_TerminateInstances.html"> <code>TerminateInstances</code> </a>, or the node group deployment or update will fail. For more information about launch templates, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateLaunchTemplate.html"> <code>CreateLaunchTemplate</code> </a> in the Amazon EC2 API Reference. For more information about using launch templates with Amazon EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Launch template support</a> in the <i>Amazon EKS User Guide</i>.</p> <p>You must specify either the launch template ID or the launch template name in the request, but not both.</p>',
      ),
      'force?': type('boolean').describe(
        "Force the update if the existing node group's pods are unable to be drained due to a pod disruption budget issue. If an update fails because pods could not be drained, you can force the update after it fails to terminate the old node whether or not any pods are running on the node.",
      ),
      'clientRequestToken?': type('string').describe(
        'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
      ),
    })['~standard'],
  },
  response: { '~standard': UpdateNodegroupVersionResponseSchema['~standard'] },
})

export const deleteClusterRegistrationsNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeregisterClusterResponseSchema['~standard'] },
})

export const postClusterRegistrationsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      name: type('string')
        .and(/^[0-9A-Za-z][A-Za-z0-9\-_]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('Define a unique name for this cluster for your Region.'),
      connectorConfig: type({
        'roleArn?': type(StringSchema).and(
          type('unknown').describe(
            'The Amazon Resource Name (ARN) of the role that is authorized to request the connector configuration.',
          ),
        ),
        'provider?': type(ConnectorConfigProviderSchema).and(
          type('unknown').describe('The cloud provider for the target cluster to connect.'),
        ),
      }).describe('The configuration sent to a cluster for configuration.'),
      'clientRequestToken?': type('string').describe(
        'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
      ),
      'tags?': type({ '[string]': TagValueSchema }).describe(
        'The metadata that you apply to the cluster to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Cluster tags do not propagate to any other resources associated with the cluster.',
      ),
    })['~standard'],
  },
  response: { '~standard': RegisterClusterResponseSchema['~standard'] },
})

export const getAddonsConfigurationSchemasAddonNameAddonVersionHandler = defineHandler({
  query: { '~standard': type({ addonName: 'string', addonVersion: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribeAddonConfigurationResponseSchema['~standard'] },
})

export const getAddonsSupportedVersionsHandler = defineHandler({
  query: {
    '~standard': type({
      'kubernetesVersion?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'nextToken?': 'string',
      'addonName?': 'string',
      'types?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(StringSchema).array(),
      ),
      'publishers?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(StringSchema).array(),
      ),
      'owners?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(StringSchema).array(),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribeAddonVersionsResponseSchema['~standard'] },
})

export const getTagsResourceArnHandler = defineHandler({
  param: { '~standard': type({ resourceArn: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListTagsForResourceResponseSchema['~standard'] },
})

export const postTagsResourceArnHandler = defineHandler({
  param: { '~standard': type({ resourceArn: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      tags: type({ '[string]': TagValueSchema }).describe(
        'The tags to add to the resource. A tag is an array of key-value pairs.',
      ),
    })['~standard'],
  },
  response: { '~standard': TagResourceResponseSchema['~standard'] },
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  param: { '~standard': type({ resourceArn: 'string' })['~standard'] },
  query: {
    '~standard': type({
      tagKeys: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagKeySchema).array()).and(type('1 <= unknown[] <= 50')),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': UntagResourceResponseSchema['~standard'] },
})
