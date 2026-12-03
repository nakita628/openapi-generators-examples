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

export const StringSchema = Type.String({ ref: 'String' })

export type String = Static<typeof StringSchema>

export const UpdateStatusSchema = Type.Union(
  [
    Type.Literal('InProgress'),
    Type.Literal('Failed'),
    Type.Literal('Cancelled'),
    Type.Literal('Successful'),
  ],
  { ref: 'UpdateStatus' },
)

export type UpdateStatus = Static<typeof UpdateStatusSchema>

export const UpdateTypeSchema = Type.Union(
  [
    Type.Literal('VersionUpdate'),
    Type.Literal('EndpointAccessUpdate'),
    Type.Literal('LoggingUpdate'),
    Type.Literal('ConfigUpdate'),
    Type.Literal('AssociateIdentityProviderConfig'),
    Type.Literal('DisassociateIdentityProviderConfig'),
    Type.Literal('AssociateEncryptionConfig'),
    Type.Literal('AddonUpdate'),
  ],
  { ref: 'UpdateType' },
)

export type UpdateType = Static<typeof UpdateTypeSchema>

export const UpdateParamTypeSchema = Type.Union(
  [
    Type.Literal('Version'),
    Type.Literal('PlatformVersion'),
    Type.Literal('EndpointPrivateAccess'),
    Type.Literal('EndpointPublicAccess'),
    Type.Literal('ClusterLogging'),
    Type.Literal('DesiredSize'),
    Type.Literal('LabelsToAdd'),
    Type.Literal('LabelsToRemove'),
    Type.Literal('TaintsToAdd'),
    Type.Literal('TaintsToRemove'),
    Type.Literal('MaxSize'),
    Type.Literal('MinSize'),
    Type.Literal('ReleaseVersion'),
    Type.Literal('PublicAccessCidrs'),
    Type.Literal('LaunchTemplateName'),
    Type.Literal('LaunchTemplateVersion'),
    Type.Literal('IdentityProviderConfig'),
    Type.Literal('EncryptionConfig'),
    Type.Literal('AddonVersion'),
    Type.Literal('ServiceAccountRoleArn'),
    Type.Literal('ResolveConflicts'),
    Type.Literal('MaxUnavailable'),
    Type.Literal('MaxUnavailablePercentage'),
  ],
  { ref: 'UpdateParamType' },
)

export type UpdateParamType = Static<typeof UpdateParamTypeSchema>

export const UpdateParamSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Intersect([
        UpdateParamTypeSchema,
        Type.Any({ description: 'The keys associated with an update request.' }),
      ]),
    ),
    value: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The value of the keys submitted as part of an update request.' }),
      ]),
    ),
  },
  { ref: 'UpdateParam', description: 'An object representing the details of an update request.' },
)

export type UpdateParam = Static<typeof UpdateParamSchema>

export const UpdateParamsSchema = Type.Array(UpdateParamSchema, { ref: 'UpdateParams' })

export type UpdateParams = Static<typeof UpdateParamsSchema>

export const TimestampSchema = Type.String({ ref: 'Timestamp', format: 'date-time' })

export type Timestamp = Static<typeof TimestampSchema>

export const ErrorCodeSchema = Type.Union(
  [
    Type.Literal('SubnetNotFound'),
    Type.Literal('SecurityGroupNotFound'),
    Type.Literal('EniLimitReached'),
    Type.Literal('IpNotAvailable'),
    Type.Literal('AccessDenied'),
    Type.Literal('OperationNotPermitted'),
    Type.Literal('VpcIdNotFound'),
    Type.Literal('Unknown'),
    Type.Literal('NodeCreationFailure'),
    Type.Literal('PodEvictionFailure'),
    Type.Literal('InsufficientFreeAddresses'),
    Type.Literal('ClusterUnreachable'),
    Type.Literal('InsufficientNumberOfReplicas'),
    Type.Literal('ConfigurationConflict'),
    Type.Literal('AdmissionRequestDenied'),
    Type.Literal('UnsupportedAddonModification'),
    Type.Literal('K8sResourceNotFound'),
  ],
  { ref: 'ErrorCode' },
)

export type ErrorCode = Static<typeof ErrorCodeSchema>

export const StringListSchema = Type.Array(StringSchema, { ref: 'StringList' })

export type StringList = Static<typeof StringListSchema>

export const ErrorDetailSchema = Type.Object(
  {
    errorCode: Type.Optional(
      Type.Intersect([
        ErrorCodeSchema,
        Type.Any({
          description:
            "<p>A brief description of the error. </p> <ul> <li> <p> <b>SubnetNotFound</b>: We couldn't find one of the subnets associated with the cluster.</p> </li> <li> <p> <b>SecurityGroupNotFound</b>: We couldn't find one of the security groups associated with the cluster.</p> </li> <li> <p> <b>EniLimitReached</b>: You have reached the elastic network interface limit for your account.</p> </li> <li> <p> <b>IpNotAvailable</b>: A subnet associated with the cluster doesn't have any free IP addresses.</p> </li> <li> <p> <b>AccessDenied</b>: You don't have permissions to perform the specified operation.</p> </li> <li> <p> <b>OperationNotPermitted</b>: The service role associated with the cluster doesn't have the required access permissions for Amazon EKS.</p> </li> <li> <p> <b>VpcIdNotFound</b>: We couldn't find the VPC associated with the cluster.</p> </li> </ul>",
        }),
      ]),
    ),
    errorMessage: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A more complete description of the error.' }),
      ]),
    ),
    resourceIds: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            'An optional field that contains the resource IDs associated with the error.',
        }),
      ]),
    ),
  },
  {
    ref: 'ErrorDetail',
    description: 'An object representing an error when an asynchronous operation fails.',
  },
)

export type ErrorDetail = Static<typeof ErrorDetailSchema>

export const ErrorDetailsSchema = Type.Array(ErrorDetailSchema, { ref: 'ErrorDetails' })

export type ErrorDetails = Static<typeof ErrorDetailsSchema>

export const UpdateSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A UUID that is used to track the update.' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        UpdateStatusSchema,
        Type.Any({ description: 'The current status of the update.' }),
      ]),
    ),
    type: Type.Optional(
      Type.Intersect([UpdateTypeSchema, Type.Any({ description: 'The type of the update.' })]),
    ),
    params: Type.Optional(
      Type.Intersect([
        UpdateParamsSchema,
        Type.Any({
          description: 'A key-value map that contains the parameters associated with the update.',
        }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The Unix epoch timestamp in seconds for when the update was created.',
        }),
      ]),
    ),
    errors: Type.Optional(
      Type.Intersect([
        ErrorDetailsSchema,
        Type.Any({ description: 'Any errors associated with a <code>Failed</code> update.' }),
      ]),
    ),
  },
  { ref: 'Update', description: 'An object representing an asynchronous update.' },
)

export type Update = Static<typeof UpdateSchema>

export const AssociateEncryptionConfigResponseSchema = Type.Object(
  { update: Type.Optional(UpdateSchema) },
  { ref: 'AssociateEncryptionConfigResponse' },
)

export type AssociateEncryptionConfigResponse = Static<
  typeof AssociateEncryptionConfigResponseSchema
>

export const ProviderSchema = Type.Object(
  {
    keyArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Amazon Resource Name (ARN) or alias of the KMS key. The KMS key must be symmetric, created in the same region as the cluster, and if the KMS key was created in a different account, the user must have access to the KMS key. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/key-policy-modifying-external-accounts.html">Allowing Users in Other Accounts to Use a KMS key</a> in the <i>Key Management Service Developer Guide</i>.',
        }),
      ]),
    ),
  },
  {
    ref: 'Provider',
    description: 'Identifies the Key Management Service (KMS) key used to encrypt the secrets.',
  },
)

export type Provider = Static<typeof ProviderSchema>

export const EncryptionConfigSchema = Type.Object(
  {
    resources: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            'Specifies the resources to be encrypted. The only supported value is "secrets".',
        }),
      ]),
    ),
    provider: Type.Optional(
      Type.Intersect([
        ProviderSchema,
        Type.Any({
          description: 'Key Management Service (KMS) key. Either the ARN or the alias can be used.',
        }),
      ]),
    ),
  },
  { ref: 'EncryptionConfig', description: 'The encryption configuration for the cluster.' },
)

export type EncryptionConfig = Static<typeof EncryptionConfigSchema>

export const InvalidParameterExceptionSchema = Type.Any({ ref: 'InvalidParameterException' })

export type InvalidParameterException = Static<typeof InvalidParameterExceptionSchema>

export const ClientExceptionSchema = Type.Any({ ref: 'ClientException' })

export type ClientException = Static<typeof ClientExceptionSchema>

export const ServerExceptionSchema = Type.Any({ ref: 'ServerException' })

export type ServerException = Static<typeof ServerExceptionSchema>

export const ResourceInUseExceptionSchema = Type.Any({ ref: 'ResourceInUseException' })

export type ResourceInUseException = Static<typeof ResourceInUseExceptionSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const InvalidRequestExceptionSchema = Type.Any({ ref: 'InvalidRequestException' })

export type InvalidRequestException = Static<typeof InvalidRequestExceptionSchema>

export const TagValueSchema = Type.String({ ref: 'TagValue', maxLength: 256 })

export type TagValue = Static<typeof TagValueSchema>

export const TagMapSchema = Type.Record(Type.String(), TagValueSchema, {
  ref: 'TagMap',
  minProperties: 1,
  maxProperties: 50,
})

export type TagMap = Static<typeof TagMapSchema>

export const AssociateIdentityProviderConfigResponseSchema = Type.Object(
  {
    update: Type.Optional(UpdateSchema),
    tags: Type.Optional(
      Type.Intersect([TagMapSchema, Type.Any({ description: 'The tags for the resource.' })]),
    ),
  },
  { ref: 'AssociateIdentityProviderConfigResponse' },
)

export type AssociateIdentityProviderConfigResponse = Static<
  typeof AssociateIdentityProviderConfigResponseSchema
>

export const RequiredClaimsValueSchema = Type.String({
  ref: 'requiredClaimsValue',
  minLength: 1,
  maxLength: 253,
})

export type RequiredClaimsValue = Static<typeof RequiredClaimsValueSchema>

export const RequiredClaimsMapSchema = Type.Record(Type.String(), RequiredClaimsValueSchema, {
  ref: 'requiredClaimsMap',
})

export type RequiredClaimsMap = Static<typeof RequiredClaimsMapSchema>

export const ClusterNameSchema = Type.String({
  ref: 'ClusterName',
  pattern: '^[0-9A-Za-z][A-Za-z0-9\\-_]*',
  minLength: 1,
  maxLength: 100,
})

export type ClusterName = Static<typeof ClusterNameSchema>

export const AddonStatusSchema = Type.Union(
  [
    Type.Literal('CREATING'),
    Type.Literal('ACTIVE'),
    Type.Literal('CREATE_FAILED'),
    Type.Literal('UPDATING'),
    Type.Literal('DELETING'),
    Type.Literal('DELETE_FAILED'),
    Type.Literal('DEGRADED'),
    Type.Literal('UPDATE_FAILED'),
  ],
  { ref: 'AddonStatus' },
)

export type AddonStatus = Static<typeof AddonStatusSchema>

export const AddonIssueCodeSchema = Type.Union(
  [
    Type.Literal('AccessDenied'),
    Type.Literal('InternalFailure'),
    Type.Literal('ClusterUnreachable'),
    Type.Literal('InsufficientNumberOfReplicas'),
    Type.Literal('ConfigurationConflict'),
    Type.Literal('AdmissionRequestDenied'),
    Type.Literal('UnsupportedAddonModification'),
    Type.Literal('K8sResourceNotFound'),
  ],
  { ref: 'AddonIssueCode' },
)

export type AddonIssueCode = Static<typeof AddonIssueCodeSchema>

export const AddonIssueSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Intersect([
        AddonIssueCodeSchema,
        Type.Any({ description: 'A code that describes the type of issue.' }),
      ]),
    ),
    message: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'A message that provides details about the issue and what might cause it.',
        }),
      ]),
    ),
    resourceIds: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({ description: 'The resource IDs of the issue.' }),
      ]),
    ),
  },
  { ref: 'AddonIssue', description: 'An issue related to an add-on.' },
)

export type AddonIssue = Static<typeof AddonIssueSchema>

export const AddonIssueListSchema = Type.Array(AddonIssueSchema, { ref: 'AddonIssueList' })

export type AddonIssueList = Static<typeof AddonIssueListSchema>

export const AddonHealthSchema = Type.Object(
  {
    issues: Type.Optional(
      Type.Intersect([
        AddonIssueListSchema,
        Type.Any({ description: 'An object representing the health issues for an add-on.' }),
      ]),
    ),
  },
  { ref: 'AddonHealth', description: 'The health of the add-on.' },
)

export type AddonHealth = Static<typeof AddonHealthSchema>

export const MarketplaceInformationSchema = Type.Object(
  {
    productId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The product ID from the Amazon Web Services Marketplace.' }),
      ]),
    ),
    productUrl: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The product URL from the Amazon Web Services Marketplace.' }),
      ]),
    ),
  },
  {
    ref: 'MarketplaceInformation',
    description: 'Information about an Amazon EKS add-on from the Amazon Web Services Marketplace.',
  },
)

export type MarketplaceInformation = Static<typeof MarketplaceInformationSchema>

export const AddonSchema = Type.Object(
  {
    addonName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the add-on.' })]),
    ),
    clusterName: Type.Optional(
      Type.Intersect([ClusterNameSchema, Type.Any({ description: 'The name of the cluster.' })]),
    ),
    status: Type.Optional(
      Type.Intersect([AddonStatusSchema, Type.Any({ description: 'The status of the add-on.' })]),
    ),
    addonVersion: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The version of the add-on.' })]),
    ),
    health: Type.Optional(
      Type.Intersect([
        AddonHealthSchema,
        Type.Any({ description: 'An object that represents the health of the add-on.' }),
      ]),
    ),
    addonArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the add-on.' }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time that the add-on was created.' }),
      ]),
    ),
    modifiedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time that the add-on was last modified.' }),
      ]),
    ),
    serviceAccountRoleArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The Amazon Resource Name (ARN) of the IAM role that's bound to the Kubernetes service account that the add-on uses.",
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'The metadata that you apply to the add-on to assist with categorization and organization. Each tag consists of a key and an optional value. You define both. Add-on tags do not propagate to any other resources associated with the cluster. ',
        }),
      ]),
    ),
    publisher: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The publisher of the add-on.' })]),
    ),
    owner: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The owner of the add-on.' })]),
    ),
    marketplaceInformation: Type.Optional(
      Type.Intersect([
        MarketplaceInformationSchema,
        Type.Any({
          description:
            'Information about an Amazon EKS add-on from the Amazon Web Services Marketplace.',
        }),
      ]),
    ),
    configurationValues: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The configuration values that you provided.' }),
      ]),
    ),
  },
  {
    ref: 'Addon',
    description:
      'An Amazon EKS add-on. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-add-ons.html">Amazon EKS add-ons</a> in the <i>Amazon EKS User Guide</i>.',
  },
)

export type Addon = Static<typeof AddonSchema>

export const CreateAddonResponseSchema = Type.Object(
  { addon: Type.Optional(AddonSchema) },
  { ref: 'CreateAddonResponse' },
)

export type CreateAddonResponse = Static<typeof CreateAddonResponseSchema>

export const BooleanSchema = Type.Boolean({ ref: 'Boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const VpcConfigResponseSchema = Type.Object(
  {
    subnetIds: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({ description: 'The subnets associated with your cluster.' }),
      ]),
    ),
    securityGroupIds: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            'The security groups associated with the cross-account elastic network interfaces that are used to allow communication between your nodes and the Kubernetes control plane.',
        }),
      ]),
    ),
    clusterSecurityGroupId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The cluster security group that was created by Amazon EKS for the cluster. Managed node groups use this security group for control-plane-to-data-plane communication.',
        }),
      ]),
    ),
    vpcId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The VPC associated with your cluster.' }),
      ]),
    ),
    endpointPublicAccess: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "This parameter indicates whether the Amazon EKS public API server endpoint is enabled. If the Amazon EKS public API server endpoint is disabled, your cluster's Kubernetes API server can only receive requests that originate from within the cluster VPC.",
        }),
      ]),
    ),
    endpointPrivateAccess: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'This parameter indicates whether the Amazon EKS private API server endpoint is enabled. If the Amazon EKS private API server endpoint is enabled, Kubernetes API requests that originate from within your cluster\'s VPC use the private VPC endpoint instead of traversing the internet. If this value is disabled and you have nodes or Fargate pods in the cluster, then ensure that <code>publicAccessCidrs</code> includes the necessary CIDR blocks for communication with the nodes or Fargate pods. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/cluster-endpoint.html">Amazon EKS cluster endpoint access control</a> in the <i> <i>Amazon EKS User Guide</i> </i>.',
        }),
      ]),
    ),
    publicAccessCidrs: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            'The CIDR blocks that are allowed access to your cluster\'s public Kubernetes API server endpoint. Communication to the endpoint from addresses outside of the listed CIDR blocks is denied. The default value is <code>0.0.0.0/0</code>. If you\'ve disabled private endpoint access and you have nodes or Fargate pods in the cluster, then ensure that the necessary CIDR blocks are listed. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/cluster-endpoint.html">Amazon EKS cluster endpoint access control</a> in the <i> <i>Amazon EKS User Guide</i> </i>.',
        }),
      ]),
    ),
  },
  {
    ref: 'VpcConfigResponse',
    description: 'An object representing an Amazon EKS cluster VPC configuration response.',
  },
)

export type VpcConfigResponse = Static<typeof VpcConfigResponseSchema>

export const IpFamilySchema = Type.Union([Type.Literal('ipv4'), Type.Literal('ipv6')], {
  ref: 'IpFamily',
})

export type IpFamily = Static<typeof IpFamilySchema>

export const KubernetesNetworkConfigResponseSchema = Type.Object(
  {
    serviceIpv4Cidr: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The CIDR block that Kubernetes pod and service IP addresses are assigned from. Kubernetes assigns addresses from an IPv4 CIDR block assigned to a subnet that the node is in. If you didn't specify a CIDR block when you created the cluster, then Kubernetes assigns addresses from either the <code>10.100.0.0/16</code> or <code>172.20.0.0/16</code> CIDR blocks. If this was specified, then it was specified when the cluster was created and it can't be changed.",
        }),
      ]),
    ),
    serviceIpv6Cidr: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The CIDR block that Kubernetes pod and service IP addresses are assigned from if you created a 1.21 or later cluster with version 1.10.1 or later of the Amazon VPC CNI add-on and specified <code>ipv6</code> for <b>ipFamily</b> when you created the cluster. Kubernetes assigns service addresses from the unique local address range (<code>fc00::/7</code>) because you can't specify a custom IPv6 CIDR block when you create the cluster.",
        }),
      ]),
    ),
    ipFamily: Type.Optional(
      Type.Intersect([
        IpFamilySchema,
        Type.Any({
          description:
            'The IP family used to assign Kubernetes pod and service IP addresses. The IP family is always <code>ipv4</code>, unless you have a <code>1.21</code> or later cluster running version 1.10.1 or later of the Amazon VPC CNI add-on and specified <code>ipv6</code> when you created the cluster. ',
        }),
      ]),
    ),
  },
  {
    ref: 'KubernetesNetworkConfigResponse',
    description:
      'The Kubernetes network configuration for the cluster. The response contains a value for <b>serviceIpv6Cidr</b> or <b>serviceIpv4Cidr</b>, but not both. ',
  },
)

export type KubernetesNetworkConfigResponse = Static<typeof KubernetesNetworkConfigResponseSchema>

export const LogTypeSchema = Type.Union(
  [
    Type.Literal('api'),
    Type.Literal('audit'),
    Type.Literal('authenticator'),
    Type.Literal('controllerManager'),
    Type.Literal('scheduler'),
  ],
  { ref: 'LogType' },
)

export type LogType = Static<typeof LogTypeSchema>

export const LogTypesSchema = Type.Array(LogTypeSchema, { ref: 'LogTypes' })

export type LogTypes = Static<typeof LogTypesSchema>

export const BoxedBooleanSchema = Type.Boolean({ ref: 'BoxedBoolean' })

export type BoxedBoolean = Static<typeof BoxedBooleanSchema>

export const LogSetupSchema = Type.Object(
  {
    types: Type.Optional(
      Type.Intersect([
        LogTypesSchema,
        Type.Any({ description: 'The available cluster control plane log types.' }),
      ]),
    ),
    enabled: Type.Optional(
      Type.Intersect([
        BoxedBooleanSchema,
        Type.Any({
          description:
            "If a log type is enabled, that log type exports its control plane logs to CloudWatch Logs. If a log type isn't enabled, that log type doesn't export its control plane logs. Each individual log type can be enabled or disabled independently.",
        }),
      ]),
    ),
  },
  {
    ref: 'LogSetup',
    description:
      'An object representing the enabled or disabled Kubernetes control plane logs for your cluster.',
  },
)

export type LogSetup = Static<typeof LogSetupSchema>

export const LogSetupsSchema = Type.Array(LogSetupSchema, { ref: 'LogSetups' })

export type LogSetups = Static<typeof LogSetupsSchema>

export const LoggingSchema = Type.Object(
  {
    clusterLogging: Type.Optional(
      Type.Intersect([
        LogSetupsSchema,
        Type.Any({
          description: 'The cluster control plane logging configuration for your cluster.',
        }),
      ]),
    ),
  },
  {
    ref: 'Logging',
    description: 'An object representing the logging configuration for resources in your cluster.',
  },
)

export type Logging = Static<typeof LoggingSchema>

export const OIDCSchema = Type.Object(
  {
    issuer: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The issuer URL for the OIDC identity provider.' }),
      ]),
    ),
  },
  {
    ref: 'OIDC',
    description:
      'An object representing the <a href="https://openid.net/connect/">OpenID Connect</a> (OIDC) identity provider information for the cluster.',
  },
)

export type OIDC = Static<typeof OIDCSchema>

export const IdentitySchema = Type.Object(
  {
    oidc: Type.Optional(
      Type.Intersect([
        OIDCSchema,
        Type.Any({
          description:
            'An object representing the <a href="https://openid.net/connect/">OpenID Connect</a> identity provider information.',
        }),
      ]),
    ),
  },
  { ref: 'Identity', description: 'An object representing an identity provider.' },
)

export type Identity = Static<typeof IdentitySchema>

export const ClusterStatusSchema = Type.Union(
  [
    Type.Literal('CREATING'),
    Type.Literal('ACTIVE'),
    Type.Literal('DELETING'),
    Type.Literal('FAILED'),
    Type.Literal('UPDATING'),
    Type.Literal('PENDING'),
  ],
  { ref: 'ClusterStatus' },
)

export type ClusterStatus = Static<typeof ClusterStatusSchema>

export const CertificateSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Base64-encoded certificate data required to communicate with your cluster. Add this to the <code>certificate-authority-data</code> section of the <code>kubeconfig</code> file for your cluster.',
        }),
      ]),
    ),
  },
  {
    ref: 'Certificate',
    description:
      'An object representing the <code>certificate-authority-data</code> for your cluster.',
  },
)

export type Certificate = Static<typeof CertificateSchema>

export const EncryptionConfigListSchema = Type.Array(EncryptionConfigSchema, {
  ref: 'EncryptionConfigList',
  maxItems: 1,
})

export type EncryptionConfigList = Static<typeof EncryptionConfigListSchema>

export const ConnectorConfigResponseSchema = Type.Object(
  {
    activationId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'A unique ID associated with the cluster for registration purposes.',
        }),
      ]),
    ),
    activationCode: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'A unique code associated with the cluster for registration purposes.',
        }),
      ]),
    ),
    activationExpiry: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            "The expiration time of the connected cluster. The cluster's YAML file must be applied through the native provider.",
        }),
      ]),
    ),
    provider: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: "The cluster's cloud service provider." }),
      ]),
    ),
    roleArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the role to communicate with services from the connected Kubernetes cluster.',
        }),
      ]),
    ),
  },
  {
    ref: 'ConnectorConfigResponse',
    description: 'The full description of your connected cluster.',
  },
)

export type ConnectorConfigResponse = Static<typeof ConnectorConfigResponseSchema>

export const ClusterIssueCodeSchema = Type.Union(
  [
    Type.Literal('AccessDenied'),
    Type.Literal('ClusterUnreachable'),
    Type.Literal('ConfigurationConflict'),
    Type.Literal('InternalFailure'),
    Type.Literal('ResourceLimitExceeded'),
    Type.Literal('ResourceNotFound'),
  ],
  { ref: 'ClusterIssueCode' },
)

export type ClusterIssueCode = Static<typeof ClusterIssueCodeSchema>

export const ClusterIssueSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Intersect([
        ClusterIssueCodeSchema,
        Type.Any({ description: 'The error code of the issue.' }),
      ]),
    ),
    message: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'A description of the issue.' })]),
    ),
    resourceIds: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({ description: 'The resource IDs that the issue relates to.' }),
      ]),
    ),
  },
  {
    ref: 'ClusterIssue',
    description:
      "An issue with your local Amazon EKS cluster on an Amazon Web Services Outpost. You can't use this API with an Amazon EKS cluster on the Amazon Web Services cloud.",
  },
)

export type ClusterIssue = Static<typeof ClusterIssueSchema>

export const ClusterIssueListSchema = Type.Array(ClusterIssueSchema, { ref: 'ClusterIssueList' })

export type ClusterIssueList = Static<typeof ClusterIssueListSchema>

export const ClusterHealthSchema = Type.Object(
  {
    issues: Type.Optional(
      Type.Intersect([
        ClusterIssueListSchema,
        Type.Any({
          description:
            'An object representing the health issues of your local Amazon EKS cluster on an Amazon Web Services Outpost.',
        }),
      ]),
    ),
  },
  {
    ref: 'ClusterHealth',
    description:
      "An object representing the health of your local Amazon EKS cluster on an Amazon Web Services Outpost. You can't use this API with an Amazon EKS cluster on the Amazon Web Services cloud. ",
  },
)

export type ClusterHealth = Static<typeof ClusterHealthSchema>

export const ControlPlanePlacementResponseSchema = Type.Object(
  {
    groupName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the placement group for the Kubernetes control plane instances.',
        }),
      ]),
    ),
  },
  {
    ref: 'ControlPlanePlacementResponse',
    description:
      'The placement configuration for all the control plane instances of your local Amazon EKS cluster on an Amazon Web Services Outpost. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-outposts-capacity-considerations.html">Capacity considerations</a> in the <i>Amazon EKS User Guide</i>.',
  },
)

export type ControlPlanePlacementResponse = Static<typeof ControlPlanePlacementResponseSchema>

export const OutpostConfigResponseSchema = Type.Object(
  {
    outpostArns: Type.Intersect([
      StringListSchema,
      Type.Any({
        description:
          'The ARN of the Outpost that you specified for use with your local Amazon EKS cluster on Outposts.',
      }),
    ]),
    controlPlaneInstanceType: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The Amazon EC2 instance type used for the control plane. The instance type is the same for all control plane instances.',
      }),
    ]),
    controlPlanePlacement: Type.Optional(
      Type.Intersect([
        ControlPlanePlacementResponseSchema,
        Type.Any({
          description:
            'An object representing the placement configuration for all the control plane instances of your local Amazon EKS cluster on an Amazon Web Services Outpost. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-outposts-capacity-considerations.html">Capacity considerations</a> in the <i>Amazon EKS User Guide</i>.',
        }),
      ]),
    ),
  },
  {
    ref: 'OutpostConfigResponse',
    description:
      "An object representing the configuration of your local Amazon EKS cluster on an Amazon Web Services Outpost. This API isn't available for Amazon EKS clusters on the Amazon Web Services cloud.",
  },
)

export type OutpostConfigResponse = Static<typeof OutpostConfigResponseSchema>

export const ClusterSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the cluster.' })]),
    ),
    arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the cluster.' }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The Unix epoch timestamp in seconds for when the cluster was created.',
        }),
      ]),
    ),
    version: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Kubernetes server version for the cluster.' }),
      ]),
    ),
    endpoint: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The endpoint for your Kubernetes API server.' }),
      ]),
    ),
    roleArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the IAM role that provides permissions for the Kubernetes control plane to make calls to Amazon Web Services API operations on your behalf.',
        }),
      ]),
    ),
    resourcesVpcConfig: Type.Optional(
      Type.Intersect([
        VpcConfigResponseSchema,
        Type.Any({
          description:
            'The VPC configuration used by the cluster control plane. Amazon EKS VPC resources have specific requirements to work properly with Kubernetes. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/network_reqs.html">Cluster VPC Considerations</a> and <a href="https://docs.aws.amazon.com/eks/latest/userguide/sec-group-reqs.html">Cluster Security Group Considerations</a> in the <i>Amazon EKS User Guide</i>.',
        }),
      ]),
    ),
    kubernetesNetworkConfig: Type.Optional(
      Type.Intersect([
        KubernetesNetworkConfigResponseSchema,
        Type.Any({ description: 'The Kubernetes network configuration for the cluster.' }),
      ]),
    ),
    logging: Type.Optional(
      Type.Intersect([
        LoggingSchema,
        Type.Any({ description: 'The logging configuration for your cluster.' }),
      ]),
    ),
    identity: Type.Optional(
      Type.Intersect([
        IdentitySchema,
        Type.Any({ description: 'The identity provider information for the cluster.' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        ClusterStatusSchema,
        Type.Any({ description: 'The current status of the cluster.' }),
      ]),
    ),
    certificateAuthority: Type.Optional(
      Type.Intersect([
        CertificateSchema,
        Type.Any({ description: 'The <code>certificate-authority-data</code> for your cluster.' }),
      ]),
    ),
    clientRequestToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        }),
      ]),
    ),
    platformVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The platform version of your Amazon EKS cluster. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/platform-versions.html">Platform Versions</a> in the <i> <i>Amazon EKS User Guide</i> </i>.',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'The metadata that you apply to the cluster to assist with categorization and organization. Each tag consists of a key and an optional value. You define both. Cluster tags do not propagate to any other resources associated with the cluster.',
        }),
      ]),
    ),
    encryptionConfig: Type.Optional(
      Type.Intersect([
        EncryptionConfigListSchema,
        Type.Any({ description: 'The encryption configuration for the cluster.' }),
      ]),
    ),
    connectorConfig: Type.Optional(
      Type.Intersect([
        ConnectorConfigResponseSchema,
        Type.Any({
          description: 'The configuration used to connect to a cluster for registration.',
        }),
      ]),
    ),
    id: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The ID of your local Amazon EKS cluster on an Amazon Web Services Outpost. This property isn't available for an Amazon EKS cluster on the Amazon Web Services cloud.",
        }),
      ]),
    ),
    health: Type.Optional(
      Type.Intersect([
        ClusterHealthSchema,
        Type.Any({
          description:
            "An object representing the health of your local Amazon EKS cluster on an Amazon Web Services Outpost. This object isn't available for clusters on the Amazon Web Services cloud.",
        }),
      ]),
    ),
    outpostConfig: Type.Optional(
      Type.Intersect([
        OutpostConfigResponseSchema,
        Type.Any({
          description:
            "An object representing the configuration of your local Amazon EKS cluster on an Amazon Web Services Outpost. This object isn't available for clusters on the Amazon Web Services cloud.",
        }),
      ]),
    ),
  },
  { ref: 'Cluster', description: 'An object representing an Amazon EKS cluster.' },
)

export type Cluster = Static<typeof ClusterSchema>

export const CreateClusterResponseSchema = Type.Object(
  {
    cluster: Type.Optional(
      Type.Intersect([
        ClusterSchema,
        Type.Any({ description: 'The full description of your new cluster.' }),
      ]),
    ),
  },
  { ref: 'CreateClusterResponse', examples: [{}] },
)

export type CreateClusterResponse = Static<typeof CreateClusterResponseSchema>

export const ControlPlanePlacementRequestSchema = Type.Object(
  {
    groupName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The name of the placement group for the Kubernetes control plane instances. This setting can't be changed after cluster creation. ",
        }),
      ]),
    ),
  },
  {
    ref: 'ControlPlanePlacementRequest',
    description:
      'The placement configuration for all the control plane instances of your local Amazon EKS cluster on an Amazon Web Services Outpost. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-outposts-capacity-considerations.html">Capacity considerations</a> in the <i>Amazon EKS User Guide</i> ',
  },
)

export type ControlPlanePlacementRequest = Static<typeof ControlPlanePlacementRequestSchema>

export const ResourceLimitExceededExceptionSchema = Type.Any({
  ref: 'ResourceLimitExceededException',
})

export type ResourceLimitExceededException = Static<typeof ResourceLimitExceededExceptionSchema>

export const ServiceUnavailableExceptionSchema = Type.Any({ ref: 'ServiceUnavailableException' })

export type ServiceUnavailableException = Static<typeof ServiceUnavailableExceptionSchema>

export const UnsupportedAvailabilityZoneExceptionSchema = Type.Any({
  ref: 'UnsupportedAvailabilityZoneException',
})

export type UnsupportedAvailabilityZoneException = Static<
  typeof UnsupportedAvailabilityZoneExceptionSchema
>

export const FargateProfileLabelSchema = Type.Record(Type.String(), StringSchema, {
  ref: 'FargateProfileLabel',
})

export type FargateProfileLabel = Static<typeof FargateProfileLabelSchema>

export const FargateProfileSelectorSchema = Type.Object(
  {
    namespace: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Kubernetes namespace that the selector should match.' }),
      ]),
    ),
    labels: Type.Optional(
      Type.Intersect([
        FargateProfileLabelSchema,
        Type.Any({
          description:
            'The Kubernetes labels that the selector should match. A pod must contain all of the labels that are specified in the selector for it to be considered a match.',
        }),
      ]),
    ),
  },
  {
    ref: 'FargateProfileSelector',
    description: 'An object representing an Fargate profile selector.',
  },
)

export type FargateProfileSelector = Static<typeof FargateProfileSelectorSchema>

export const FargateProfileSelectorsSchema = Type.Array(FargateProfileSelectorSchema, {
  ref: 'FargateProfileSelectors',
})

export type FargateProfileSelectors = Static<typeof FargateProfileSelectorsSchema>

export const FargateProfileStatusSchema = Type.Union(
  [
    Type.Literal('CREATING'),
    Type.Literal('ACTIVE'),
    Type.Literal('DELETING'),
    Type.Literal('CREATE_FAILED'),
    Type.Literal('DELETE_FAILED'),
  ],
  { ref: 'FargateProfileStatus' },
)

export type FargateProfileStatus = Static<typeof FargateProfileStatusSchema>

export const FargateProfileSchema = Type.Object(
  {
    fargateProfileName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the Fargate profile.' })]),
    ),
    fargateProfileArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The full Amazon Resource Name (ARN) of the Fargate profile.' }),
      ]),
    ),
    clusterName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The name of the Amazon EKS cluster that the Fargate profile belongs to.',
        }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The Unix epoch timestamp in seconds for when the Fargate profile was created.',
        }),
      ]),
    ),
    podExecutionRoleArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the pod execution role to use for pods that match the selectors in the Fargate profile. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/pod-execution-role.html">Pod Execution Role</a> in the <i>Amazon EKS User Guide</i>.',
        }),
      ]),
    ),
    subnets: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({ description: 'The IDs of subnets to launch pods into.' }),
      ]),
    ),
    selectors: Type.Optional(
      Type.Intersect([
        FargateProfileSelectorsSchema,
        Type.Any({ description: 'The selectors to match for pods to use this Fargate profile.' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        FargateProfileStatusSchema,
        Type.Any({ description: 'The current status of the Fargate profile.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'The metadata applied to the Fargate profile to assist with categorization and organization. Each tag consists of a key and an optional value. You define both. Fargate profile tags do not propagate to any other resources associated with the Fargate profile, such as the pods that are scheduled with it.',
        }),
      ]),
    ),
  },
  { ref: 'FargateProfile', description: 'An object representing an Fargate profile.' },
)

export type FargateProfile = Static<typeof FargateProfileSchema>

export const CreateFargateProfileResponseSchema = Type.Object(
  {
    fargateProfile: Type.Optional(
      Type.Intersect([
        FargateProfileSchema,
        Type.Any({ description: 'The full description of your new Fargate profile.' }),
      ]),
    ),
  },
  { ref: 'CreateFargateProfileResponse' },
)

export type CreateFargateProfileResponse = Static<typeof CreateFargateProfileResponseSchema>

export const NodegroupStatusSchema = Type.Union(
  [
    Type.Literal('CREATING'),
    Type.Literal('ACTIVE'),
    Type.Literal('UPDATING'),
    Type.Literal('DELETING'),
    Type.Literal('CREATE_FAILED'),
    Type.Literal('DELETE_FAILED'),
    Type.Literal('DEGRADED'),
  ],
  { ref: 'NodegroupStatus' },
)

export type NodegroupStatus = Static<typeof NodegroupStatusSchema>

export const CapacityTypesSchema = Type.Union([Type.Literal('ON_DEMAND'), Type.Literal('SPOT')], {
  ref: 'CapacityTypes',
})

export type CapacityTypes = Static<typeof CapacityTypesSchema>

export const ZeroCapacitySchema = Type.Integer({ ref: 'ZeroCapacity', minimum: 0 })

export type ZeroCapacity = Static<typeof ZeroCapacitySchema>

export const CapacitySchema = Type.Integer({ ref: 'Capacity', minimum: 1 })

export type Capacity = Static<typeof CapacitySchema>

export const NodegroupScalingConfigSchema = Type.Object(
  {
    minSize: Type.Optional(
      Type.Intersect([
        ZeroCapacitySchema,
        Type.Any({
          description: 'The minimum number of nodes that the managed node group can scale in to.',
        }),
      ]),
    ),
    maxSize: Type.Optional(
      Type.Intersect([
        CapacitySchema,
        Type.Any({
          description:
            'The maximum number of nodes that the managed node group can scale out to. For information about the maximum number that you can specify, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/service-quotas.html">Amazon EKS service quotas</a> in the <i>Amazon EKS User Guide</i>.',
        }),
      ]),
    ),
    desiredSize: Type.Optional(
      Type.Intersect([
        ZeroCapacitySchema,
        Type.Any({
          description:
            "<p>The current number of nodes that the managed node group should maintain.</p> <important> <p>If you use Cluster Autoscaler, you shouldn't change the desiredSize value directly, as this can cause the Cluster Autoscaler to suddenly scale up or scale down.</p> </important> <p>Whenever this parameter changes, the number of worker nodes in the node group is updated to the specified size. If this parameter is given a value that is smaller than the current number of running worker nodes, the necessary number of worker nodes are terminated to match the given value. When using CloudFormation, no action occurs if you remove this parameter from your CFN template.</p> <p>This parameter can be different from minSize in some cases, such as when starting with extra hosts for testing. This parameter can also be different when you want to start with an estimated number of needed hosts, but let Cluster Autoscaler reduce the number if there are too many. When Cluster Autoscaler is used, the desiredSize parameter is altered by Cluster Autoscaler (but can be out-of-date for short periods of time). Cluster Autoscaler doesn't scale a managed node group lower than minSize or higher than maxSize.</p>",
        }),
      ]),
    ),
  },
  {
    ref: 'NodegroupScalingConfig',
    description:
      'An object representing the scaling configuration details for the Auto Scaling group that is associated with your node group. When creating a node group, you must specify all or none of the properties. When updating a node group, you can specify any or none of the properties.',
  },
)

export type NodegroupScalingConfig = Static<typeof NodegroupScalingConfigSchema>

export const RemoteAccessConfigSchema = Type.Object(
  {
    ec2SshKey: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon EC2 SSH key name that provides access for SSH communication with the nodes in the managed node group. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-key-pairs.html">Amazon EC2 key pairs and Linux instances</a> in the <i>Amazon Elastic Compute Cloud User Guide for Linux Instances</i>. For Windows, an Amazon EC2 SSH key is used to obtain the RDP password. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/ec2-key-pairs.html">Amazon EC2 key pairs and Windows instances</a> in the <i>Amazon Elastic Compute Cloud User Guide for Windows Instances</i>.',
        }),
      ]),
    ),
    sourceSecurityGroups: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            'The security group IDs that are allowed SSH access (port 22) to the nodes. For Windows, the port is 3389. If you specify an Amazon EC2 SSH key but don\'t specify a source security group when you create a managed node group, then the port on the nodes is opened to the internet (<code>0.0.0.0/0</code>). For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/VPC_SecurityGroups.html">Security Groups for Your VPC</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.',
        }),
      ]),
    ),
  },
  {
    ref: 'RemoteAccessConfig',
    description:
      'An object representing the remote access configuration for the managed node group.',
  },
)

export type RemoteAccessConfig = Static<typeof RemoteAccessConfigSchema>

export const AMITypesSchema = Type.Union(
  [
    Type.Literal('AL2_x86_64'),
    Type.Literal('AL2_x86_64_GPU'),
    Type.Literal('AL2_ARM_64'),
    Type.Literal('CUSTOM'),
    Type.Literal('BOTTLEROCKET_ARM_64'),
    Type.Literal('BOTTLEROCKET_x86_64'),
    Type.Literal('BOTTLEROCKET_ARM_64_NVIDIA'),
    Type.Literal('BOTTLEROCKET_x86_64_NVIDIA'),
    Type.Literal('WINDOWS_CORE_2019_x86_64'),
    Type.Literal('WINDOWS_FULL_2019_x86_64'),
    Type.Literal('WINDOWS_CORE_2022_x86_64'),
    Type.Literal('WINDOWS_FULL_2022_x86_64'),
  ],
  { ref: 'AMITypes' },
)

export type AMITypes = Static<typeof AMITypesSchema>

export const LabelValueSchema = Type.String({ ref: 'labelValue', minLength: 1, maxLength: 63 })

export type LabelValue = Static<typeof LabelValueSchema>

export const LabelsMapSchema = Type.Record(Type.String(), LabelValueSchema, { ref: 'labelsMap' })

export type LabelsMap = Static<typeof LabelsMapSchema>

export const TaintKeySchema = Type.String({ ref: 'taintKey', minLength: 1, maxLength: 63 })

export type TaintKey = Static<typeof TaintKeySchema>

export const TaintValueSchema = Type.String({ ref: 'taintValue', minLength: 0, maxLength: 63 })

export type TaintValue = Static<typeof TaintValueSchema>

export const TaintEffectSchema = Type.Union(
  [Type.Literal('NO_SCHEDULE'), Type.Literal('NO_EXECUTE'), Type.Literal('PREFER_NO_SCHEDULE')],
  { ref: 'TaintEffect' },
)

export type TaintEffect = Static<typeof TaintEffectSchema>

export const TaintSchema = Type.Object(
  {
    key: Type.Optional(
      Type.Intersect([TaintKeySchema, Type.Any({ description: 'The key of the taint.' })]),
    ),
    value: Type.Optional(
      Type.Intersect([TaintValueSchema, Type.Any({ description: 'The value of the taint.' })]),
    ),
    effect: Type.Optional(
      Type.Intersect([TaintEffectSchema, Type.Any({ description: 'The effect of the taint.' })]),
    ),
  },
  {
    ref: 'Taint',
    description:
      'A property that allows a node to repel a set of pods. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/node-taints-managed-node-groups.html">Node taints on managed node groups</a>.',
  },
)

export type Taint = Static<typeof TaintSchema>

export const TaintsListSchema = Type.Array(TaintSchema, { ref: 'taintsList' })

export type TaintsList = Static<typeof TaintsListSchema>

export const AutoScalingGroupSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the Auto Scaling group associated with an Amazon EKS managed node group.',
        }),
      ]),
    ),
  },
  {
    ref: 'AutoScalingGroup',
    description: 'An Auto Scaling group that is associated with an Amazon EKS managed node group.',
  },
)

export type AutoScalingGroup = Static<typeof AutoScalingGroupSchema>

export const AutoScalingGroupListSchema = Type.Array(AutoScalingGroupSchema, {
  ref: 'AutoScalingGroupList',
})

export type AutoScalingGroupList = Static<typeof AutoScalingGroupListSchema>

export const NodegroupResourcesSchema = Type.Object(
  {
    autoScalingGroups: Type.Optional(
      Type.Intersect([
        AutoScalingGroupListSchema,
        Type.Any({ description: 'The Auto Scaling groups associated with the node group.' }),
      ]),
    ),
    remoteAccessSecurityGroup: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The remote access security group associated with the node group. This security group controls SSH access to the nodes.',
        }),
      ]),
    ),
  },
  {
    ref: 'NodegroupResources',
    description:
      'An object representing the resources associated with the node group, such as Auto Scaling groups and security groups for remote access.',
  },
)

export type NodegroupResources = Static<typeof NodegroupResourcesSchema>

export const BoxedIntegerSchema = Type.Integer({ ref: 'BoxedInteger' })

export type BoxedInteger = Static<typeof BoxedIntegerSchema>

export const NodegroupIssueCodeSchema = Type.Union(
  [
    Type.Literal('AutoScalingGroupNotFound'),
    Type.Literal('AutoScalingGroupInvalidConfiguration'),
    Type.Literal('Ec2SecurityGroupNotFound'),
    Type.Literal('Ec2SecurityGroupDeletionFailure'),
    Type.Literal('Ec2LaunchTemplateNotFound'),
    Type.Literal('Ec2LaunchTemplateVersionMismatch'),
    Type.Literal('Ec2SubnetNotFound'),
    Type.Literal('Ec2SubnetInvalidConfiguration'),
    Type.Literal('IamInstanceProfileNotFound'),
    Type.Literal('Ec2SubnetMissingIpv6Assignment'),
    Type.Literal('IamLimitExceeded'),
    Type.Literal('IamNodeRoleNotFound'),
    Type.Literal('NodeCreationFailure'),
    Type.Literal('AsgInstanceLaunchFailures'),
    Type.Literal('InstanceLimitExceeded'),
    Type.Literal('InsufficientFreeAddresses'),
    Type.Literal('AccessDenied'),
    Type.Literal('InternalFailure'),
    Type.Literal('ClusterUnreachable'),
    Type.Literal('AmiIdNotFound'),
    Type.Literal('AutoScalingGroupOptInRequired'),
    Type.Literal('AutoScalingGroupRateLimitExceeded'),
    Type.Literal('Ec2LaunchTemplateDeletionFailure'),
    Type.Literal('Ec2LaunchTemplateInvalidConfiguration'),
    Type.Literal('Ec2LaunchTemplateMaxLimitExceeded'),
    Type.Literal('Ec2SubnetListTooLong'),
    Type.Literal('IamThrottling'),
    Type.Literal('NodeTerminationFailure'),
    Type.Literal('PodEvictionFailure'),
    Type.Literal('SourceEc2LaunchTemplateNotFound'),
    Type.Literal('LimitExceeded'),
    Type.Literal('Unknown'),
    Type.Literal('AutoScalingGroupInstanceRefreshActive'),
  ],
  { ref: 'NodegroupIssueCode' },
)

export type NodegroupIssueCode = Static<typeof NodegroupIssueCodeSchema>

export const IssueSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Intersect([
        NodegroupIssueCodeSchema,
        Type.Any({
          description:
            "<p>A brief description of the error.</p> <ul> <li> <p> <b>AccessDenied</b>: Amazon EKS or one or more of your managed nodes is failing to authenticate or authorize with your Kubernetes cluster API server.</p> </li> <li> <p> <b>AsgInstanceLaunchFailures</b>: Your Auto Scaling group is experiencing failures while attempting to launch instances.</p> </li> <li> <p> <b>AutoScalingGroupNotFound</b>: We couldn't find the Auto Scaling group associated with the managed node group. You may be able to recreate an Auto Scaling group with the same settings to recover.</p> </li> <li> <p> <b>ClusterUnreachable</b>: Amazon EKS or one or more of your managed nodes is unable to to communicate with your Kubernetes cluster API server. This can happen if there are network disruptions or if API servers are timing out processing requests. </p> </li> <li> <p> <b>Ec2LaunchTemplateNotFound</b>: We couldn't find the Amazon EC2 launch template for your managed node group. You may be able to recreate a launch template with the same settings to recover.</p> </li> <li> <p> <b>Ec2LaunchTemplateVersionMismatch</b>: The Amazon EC2 launch template version for your managed node group does not match the version that Amazon EKS created. You may be able to revert to the version that Amazon EKS created to recover.</p> </li> <li> <p> <b>Ec2SecurityGroupDeletionFailure</b>: We could not delete the remote access security group for your managed node group. Remove any dependencies from the security group.</p> </li> <li> <p> <b>Ec2SecurityGroupNotFound</b>: We couldn't find the cluster security group for the cluster. You must recreate your cluster.</p> </li> <li> <p> <b>Ec2SubnetInvalidConfiguration</b>: One or more Amazon EC2 subnets specified for a node group do not automatically assign public IP addresses to instances launched into it. If you want your instances to be assigned a public IP address, then you need to enable the <code>auto-assign public IP address</code> setting for the subnet. See <a href=\"https://docs.aws.amazon.com/vpc/latest/userguide/vpc-ip-addressing.html#subnet-public-ip\">Modifying the public IPv4 addressing attribute for your subnet</a> in the <i>Amazon VPC User Guide</i>.</p> </li> <li> <p> <b>IamInstanceProfileNotFound</b>: We couldn't find the IAM instance profile for your managed node group. You may be able to recreate an instance profile with the same settings to recover.</p> </li> <li> <p> <b>IamNodeRoleNotFound</b>: We couldn't find the IAM role for your managed node group. You may be able to recreate an IAM role with the same settings to recover.</p> </li> <li> <p> <b>InstanceLimitExceeded</b>: Your Amazon Web Services account is unable to launch any more instances of the specified instance type. You may be able to request an Amazon EC2 instance limit increase to recover.</p> </li> <li> <p> <b>InsufficientFreeAddresses</b>: One or more of the subnets associated with your managed node group does not have enough available IP addresses for new nodes.</p> </li> <li> <p> <b>InternalFailure</b>: These errors are usually caused by an Amazon EKS server-side issue.</p> </li> <li> <p> <b>NodeCreationFailure</b>: Your launched instances are unable to register with your Amazon EKS cluster. Common causes of this failure are insufficient <a href=\"https://docs.aws.amazon.com/eks/latest/userguide/create-node-role.html\">node IAM role</a> permissions or lack of outbound internet access for the nodes. </p> </li> </ul>",
        }),
      ]),
    ),
    message: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The error message associated with the issue.' }),
      ]),
    ),
    resourceIds: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description: 'The Amazon Web Services resources that are afflicted by this issue.',
        }),
      ]),
    ),
  },
  { ref: 'Issue', description: 'An object representing an issue with an Amazon EKS resource.' },
)

export type Issue = Static<typeof IssueSchema>

export const IssueListSchema = Type.Array(IssueSchema, { ref: 'IssueList' })

export type IssueList = Static<typeof IssueListSchema>

export const NodegroupHealthSchema = Type.Object(
  {
    issues: Type.Optional(
      Type.Intersect([
        IssueListSchema,
        Type.Any({ description: 'Any issues that are associated with the node group. ' }),
      ]),
    ),
  },
  {
    ref: 'NodegroupHealth',
    description: 'An object representing the health status of the node group.',
  },
)

export type NodegroupHealth = Static<typeof NodegroupHealthSchema>

export const NonZeroIntegerSchema = Type.Integer({ ref: 'NonZeroInteger', minimum: 1 })

export type NonZeroInteger = Static<typeof NonZeroIntegerSchema>

export const PercentCapacitySchema = Type.Integer({
  ref: 'PercentCapacity',
  minimum: 1,
  maximum: 100,
})

export type PercentCapacity = Static<typeof PercentCapacitySchema>

export const NodegroupUpdateConfigSchema = Type.Object(
  {
    maxUnavailable: Type.Optional(
      Type.Intersect([
        NonZeroIntegerSchema,
        Type.Any({
          description:
            'The maximum number of nodes unavailable at once during a version update. Nodes will be updated in parallel. This value or <code>maxUnavailablePercentage</code> is required to have a value.The maximum number is 100.',
        }),
      ]),
    ),
    maxUnavailablePercentage: Type.Optional(
      Type.Intersect([
        PercentCapacitySchema,
        Type.Any({
          description:
            'The maximum percentage of nodes unavailable during a version update. This percentage of nodes will be updated in parallel, up to 100 nodes at once. This value or <code>maxUnavailable</code> is required to have a value.',
        }),
      ]),
    ),
  },
  { ref: 'NodegroupUpdateConfig', description: 'The node group update configuration.' },
)

export type NodegroupUpdateConfig = Static<typeof NodegroupUpdateConfigSchema>

export const LaunchTemplateSpecificationSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The name of the launch template.</p> <p>You must specify either the launch template name or the launch template ID in the request, but not both.</p>',
        }),
      ]),
    ),
    version: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The version number of the launch template to use. If no version is specified, then the template's default version is used.",
        }),
      ]),
    ),
    id: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The ID of the launch template.</p> <p>You must specify either the launch template ID or the launch template name in the request, but not both.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'LaunchTemplateSpecification',
    description:
      '<p>An object representing a node group launch template specification. The launch template can\'t include <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateNetworkInterface.html"> <code>SubnetId</code> </a>, <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_IamInstanceProfile.html"> <code>IamInstanceProfile</code> </a>, <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_RequestSpotInstances.html"> <code>RequestSpotInstances</code> </a>, <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_HibernationOptionsRequest.html"> <code>HibernationOptions</code> </a>, or <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_TerminateInstances.html"> <code>TerminateInstances</code> </a>, or the node group deployment or update will fail. For more information about launch templates, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateLaunchTemplate.html"> <code>CreateLaunchTemplate</code> </a> in the Amazon EC2 API Reference. For more information about using launch templates with Amazon EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Launch template support</a> in the <i>Amazon EKS User Guide</i>.</p> <p>You must specify either the launch template ID or the launch template name in the request, but not both.</p>',
  },
)

export type LaunchTemplateSpecification = Static<typeof LaunchTemplateSpecificationSchema>

export const NodegroupSchema = Type.Object(
  {
    nodegroupName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name associated with an Amazon EKS managed node group.' }),
      ]),
    ),
    nodegroupArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) associated with the managed node group.',
        }),
      ]),
    ),
    clusterName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The name of the cluster that the managed node group resides in.',
        }),
      ]),
    ),
    version: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Kubernetes version of the managed node group.' }),
      ]),
    ),
    releaseVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "If the node group was deployed using a launch template with a custom AMI, then this is the AMI ID that was specified in the launch template. For node groups that weren't deployed using a launch template, this is the version of the Amazon EKS optimized AMI that the node group was deployed with.",
        }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The Unix epoch timestamp in seconds for when the managed node group was created.',
        }),
      ]),
    ),
    modifiedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The Unix epoch timestamp in seconds for when the managed node group was last modified.',
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        NodegroupStatusSchema,
        Type.Any({ description: 'The current status of the managed node group.' }),
      ]),
    ),
    capacityType: Type.Optional(
      Type.Intersect([
        CapacityTypesSchema,
        Type.Any({ description: 'The capacity type of your managed node group.' }),
      ]),
    ),
    scalingConfig: Type.Optional(
      Type.Intersect([
        NodegroupScalingConfigSchema,
        Type.Any({
          description:
            'The scaling configuration details for the Auto Scaling group that is associated with your node group.',
        }),
      ]),
    ),
    instanceTypes: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            "If the node group wasn't deployed with a launch template, then this is the instance type that is associated with the node group. If the node group was deployed with a launch template, then this is <code>null</code>.",
        }),
      ]),
    ),
    subnets: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            'The subnets that were specified for the Auto Scaling group that is associated with your node group.',
        }),
      ]),
    ),
    remoteAccess: Type.Optional(
      Type.Intersect([
        RemoteAccessConfigSchema,
        Type.Any({
          description:
            "If the node group wasn't deployed with a launch template, then this is the remote access configuration that is associated with the node group. If the node group was deployed with a launch template, then this is <code>null</code>.",
        }),
      ]),
    ),
    amiType: Type.Optional(
      Type.Intersect([
        AMITypesSchema,
        Type.Any({
          description:
            "If the node group was deployed using a launch template with a custom AMI, then this is <code>CUSTOM</code>. For node groups that weren't deployed using a launch template, this is the AMI type that was specified in the node group configuration.",
        }),
      ]),
    ),
    nodeRole: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The IAM role associated with your node group. The Amazon EKS node <code>kubelet</code> daemon makes calls to Amazon Web Services APIs on your behalf. Nodes receive permissions for these API calls through an IAM instance profile and associated policies.',
        }),
      ]),
    ),
    labels: Type.Optional(
      Type.Intersect([
        LabelsMapSchema,
        Type.Any({
          description:
            '<p>The Kubernetes labels applied to the nodes in the node group.</p> <note> <p>Only labels that are applied with the Amazon EKS API are shown here. There may be other Kubernetes labels applied to the nodes in this group.</p> </note>',
        }),
      ]),
    ),
    taints: Type.Optional(
      Type.Intersect([
        TaintsListSchema,
        Type.Any({
          description:
            'The Kubernetes taints to be applied to the nodes in the node group when they are created. Effect is one of <code>No_Schedule</code>, <code>Prefer_No_Schedule</code>, or <code>No_Execute</code>. Kubernetes taints can be used together with tolerations to control how workloads are scheduled to your nodes. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/node-taints-managed-node-groups.html">Node taints on managed node groups</a>.',
        }),
      ]),
    ),
    resources: Type.Optional(
      Type.Intersect([
        NodegroupResourcesSchema,
        Type.Any({
          description:
            'The resources associated with the node group, such as Auto Scaling groups and security groups for remote access.',
        }),
      ]),
    ),
    diskSize: Type.Optional(
      Type.Intersect([
        BoxedIntegerSchema,
        Type.Any({
          description:
            "If the node group wasn't deployed with a launch template, then this is the disk size in the node group configuration. If the node group was deployed with a launch template, then this is <code>null</code>.",
        }),
      ]),
    ),
    health: Type.Optional(
      Type.Intersect([
        NodegroupHealthSchema,
        Type.Any({
          description:
            "The health status of the node group. If there are issues with your node group's health, they are listed here.",
        }),
      ]),
    ),
    updateConfig: Type.Optional(
      Type.Intersect([
        NodegroupUpdateConfigSchema,
        Type.Any({ description: 'The node group update configuration.' }),
      ]),
    ),
    launchTemplate: Type.Optional(
      Type.Intersect([
        LaunchTemplateSpecificationSchema,
        Type.Any({
          description:
            'If a launch template was used to create the node group, then this is the launch template that was used.',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'The metadata applied to the node group to assist with categorization and organization. Each tag consists of a key and an optional value. You define both. Node group tags do not propagate to any other resources associated with the node group, such as the Amazon EC2 instances or subnets. ',
        }),
      ]),
    ),
  },
  { ref: 'Nodegroup', description: 'An object representing an Amazon EKS managed node group.' },
)

export type Nodegroup = Static<typeof NodegroupSchema>

export const CreateNodegroupResponseSchema = Type.Object(
  {
    nodegroup: Type.Optional(
      Type.Intersect([
        NodegroupSchema,
        Type.Any({ description: 'The full description of your new node group.' }),
      ]),
    ),
  },
  { ref: 'CreateNodegroupResponse' },
)

export type CreateNodegroupResponse = Static<typeof CreateNodegroupResponseSchema>

export const DeleteAddonResponseSchema = Type.Object(
  { addon: Type.Optional(AddonSchema) },
  { ref: 'DeleteAddonResponse' },
)

export type DeleteAddonResponse = Static<typeof DeleteAddonResponseSchema>

export const DeleteClusterResponseSchema = Type.Object(
  {
    cluster: Type.Optional(
      Type.Intersect([
        ClusterSchema,
        Type.Any({ description: 'The full description of the cluster to delete.' }),
      ]),
    ),
  },
  { ref: 'DeleteClusterResponse', examples: [{}] },
)

export type DeleteClusterResponse = Static<typeof DeleteClusterResponseSchema>

export const DeleteFargateProfileResponseSchema = Type.Object(
  {
    fargateProfile: Type.Optional(
      Type.Intersect([
        FargateProfileSchema,
        Type.Any({ description: 'The deleted Fargate profile.' }),
      ]),
    ),
  },
  { ref: 'DeleteFargateProfileResponse' },
)

export type DeleteFargateProfileResponse = Static<typeof DeleteFargateProfileResponseSchema>

export const DeleteNodegroupResponseSchema = Type.Object(
  {
    nodegroup: Type.Optional(
      Type.Intersect([
        NodegroupSchema,
        Type.Any({ description: 'The full description of your deleted node group.' }),
      ]),
    ),
  },
  { ref: 'DeleteNodegroupResponse' },
)

export type DeleteNodegroupResponse = Static<typeof DeleteNodegroupResponseSchema>

export const DeregisterClusterResponseSchema = Type.Object(
  { cluster: Type.Optional(ClusterSchema) },
  { ref: 'DeregisterClusterResponse' },
)

export type DeregisterClusterResponse = Static<typeof DeregisterClusterResponseSchema>

export const AccessDeniedExceptionSchema = Type.Any({ ref: 'AccessDeniedException' })

export type AccessDeniedException = Static<typeof AccessDeniedExceptionSchema>

export const DescribeAddonResponseSchema = Type.Object(
  { addon: Type.Optional(AddonSchema) },
  { ref: 'DescribeAddonResponse' },
)

export type DescribeAddonResponse = Static<typeof DescribeAddonResponseSchema>

export const DescribeAddonConfigurationResponseSchema = Type.Object(
  {
    addonName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the add-on.' })]),
    ),
    addonVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The version of the add-on. The version must match one of the versions returned by <a href="https://docs.aws.amazon.com/eks/latest/APIReference/API_DescribeAddonVersions.html"> <code>DescribeAddonVersions</code> </a>.',
        }),
      ]),
    ),
    configurationSchema: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "A JSON schema that's used to validate the configuration values that you provide when an addon is created or updated.",
        }),
      ]),
    ),
  },
  { ref: 'DescribeAddonConfigurationResponse' },
)

export type DescribeAddonConfigurationResponse = Static<
  typeof DescribeAddonConfigurationResponseSchema
>

export const CompatibilitySchema = Type.Object(
  {
    clusterVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The supported Kubernetes version of the cluster.' }),
      ]),
    ),
    platformVersions: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({ description: 'The supported compute platform.' }),
      ]),
    ),
    defaultVersion: Type.Optional(
      Type.Intersect([BooleanSchema, Type.Any({ description: 'The supported default version.' })]),
    ),
  },
  { ref: 'Compatibility', description: 'Compatibility information.' },
)

export type Compatibility = Static<typeof CompatibilitySchema>

export const CompatibilitiesSchema = Type.Array(CompatibilitySchema, { ref: 'Compatibilities' })

export type Compatibilities = Static<typeof CompatibilitiesSchema>

export const AddonVersionInfoSchema = Type.Object(
  {
    addonVersion: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The version of the add-on.' })]),
    ),
    architecture: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({ description: 'The architectures that the version supports.' }),
      ]),
    ),
    compatibilities: Type.Optional(
      Type.Intersect([
        CompatibilitiesSchema,
        Type.Any({ description: 'An object representing the compatibilities of a version.' }),
      ]),
    ),
    requiresConfiguration: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Whether the add-on requires configuration.' }),
      ]),
    ),
  },
  { ref: 'AddonVersionInfo', description: 'Information about an add-on version.' },
)

export type AddonVersionInfo = Static<typeof AddonVersionInfoSchema>

export const AddonVersionInfoListSchema = Type.Array(AddonVersionInfoSchema, {
  ref: 'AddonVersionInfoList',
})

export type AddonVersionInfoList = Static<typeof AddonVersionInfoListSchema>

export const AddonInfoSchema = Type.Object(
  {
    addonName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the add-on.' })]),
    ),
    type: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The type of the add-on.' })]),
    ),
    addonVersions: Type.Optional(
      Type.Intersect([
        AddonVersionInfoListSchema,
        Type.Any({
          description:
            'An object representing information about available add-on versions and compatible Kubernetes versions.',
        }),
      ]),
    ),
    publisher: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The publisher of the add-on.' })]),
    ),
    owner: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The owner of the add-on.' })]),
    ),
    marketplaceInformation: Type.Optional(
      Type.Intersect([
        MarketplaceInformationSchema,
        Type.Any({
          description: 'Information about the add-on from the Amazon Web Services Marketplace.',
        }),
      ]),
    ),
  },
  { ref: 'AddonInfo', description: 'Information about an add-on.' },
)

export type AddonInfo = Static<typeof AddonInfoSchema>

export const AddonsSchema = Type.Array(AddonInfoSchema, { ref: 'Addons' })

export type Addons = Static<typeof AddonsSchema>

export const DescribeAddonVersionsResponseSchema = Type.Object(
  {
    addons: Type.Optional(
      Type.Intersect([
        AddonsSchema,
        Type.Any({
          description:
            'The list of available versions with Kubernetes version compatibility and other properties.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The <code>nextToken</code> value returned from a previous paginated <code>DescribeAddonVersionsResponse</code> where <code>maxResults</code> was used and the results exceeded the value of that parameter. Pagination continues from the end of the previous results that returned the <code>nextToken</code> value.</p> <note> <p>This token should be treated as an opaque identifier that is used only to retrieve the next items in a list and not for other programmatic purposes.</p> </note>',
        }),
      ]),
    ),
  },
  { ref: 'DescribeAddonVersionsResponse' },
)

export type DescribeAddonVersionsResponse = Static<typeof DescribeAddonVersionsResponseSchema>

export const DescribeClusterResponseSchema = Type.Object(
  {
    cluster: Type.Optional(
      Type.Intersect([
        ClusterSchema,
        Type.Any({ description: 'The full description of your specified cluster.' }),
      ]),
    ),
  },
  {
    ref: 'DescribeClusterResponse',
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
  },
)

export type DescribeClusterResponse = Static<typeof DescribeClusterResponseSchema>

export const DescribeFargateProfileResponseSchema = Type.Object(
  {
    fargateProfile: Type.Optional(
      Type.Intersect([
        FargateProfileSchema,
        Type.Any({ description: 'The full description of your Fargate profile.' }),
      ]),
    ),
  },
  { ref: 'DescribeFargateProfileResponse' },
)

export type DescribeFargateProfileResponse = Static<typeof DescribeFargateProfileResponseSchema>

export const ConfigStatusSchema = Type.Union(
  [Type.Literal('CREATING'), Type.Literal('DELETING'), Type.Literal('ACTIVE')],
  { ref: 'configStatus' },
)

export type ConfigStatus = Static<typeof ConfigStatusSchema>

export const OidcIdentityProviderConfigSchema = Type.Object(
  {
    identityProviderConfigName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the configuration.' })]),
    ),
    identityProviderConfigArn: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ARN of the configuration.' })]),
    ),
    clusterName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The cluster that the configuration is associated to.' }),
      ]),
    ),
    issuerUrl: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The URL of the OIDC identity provider that allows the API server to discover public signing keys for verifying tokens.',
        }),
      ]),
    ),
    clientId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'This is also known as <i>audience</i>. The ID of the client application that makes authentication requests to the OIDC identity provider.',
        }),
      ]),
    ),
    usernameClaim: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The JSON Web token (JWT) claim that is used as the username.' }),
      ]),
    ),
    usernamePrefix: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The prefix that is prepended to username claims to prevent clashes with existing names. The prefix can't contain <code>system:</code> ",
        }),
      ]),
    ),
    groupsClaim: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The JSON web token (JWT) claim that the provider uses to return your groups.',
        }),
      ]),
    ),
    groupsPrefix: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The prefix that is prepended to group claims to prevent clashes with existing names (such as <code>system:</code> groups). For example, the value<code> oidc:</code> creates group names like <code>oidc:engineering</code> and <code>oidc:infra</code>. The prefix can't contain <code>system:</code> ",
        }),
      ]),
    ),
    requiredClaims: Type.Optional(
      Type.Intersect([
        RequiredClaimsMapSchema,
        Type.Any({
          description:
            'The key-value pairs that describe required claims in the identity token. If set, each claim is verified to be present in the token with a matching value.',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'The metadata to apply to the provider configuration to assist with categorization and organization. Each tag consists of a key and an optional value. You define both.',
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        ConfigStatusSchema,
        Type.Any({ description: 'The status of the OIDC identity provider.' }),
      ]),
    ),
  },
  {
    ref: 'OidcIdentityProviderConfig',
    description:
      'An object representing the configuration for an OpenID Connect (OIDC) identity provider. ',
  },
)

export type OidcIdentityProviderConfig = Static<typeof OidcIdentityProviderConfigSchema>

export const IdentityProviderConfigResponseSchema = Type.Object(
  {
    oidc: Type.Optional(
      Type.Intersect([
        OidcIdentityProviderConfigSchema,
        Type.Any({
          description:
            'An object representing an OpenID Connect (OIDC) identity provider configuration.',
        }),
      ]),
    ),
  },
  {
    ref: 'IdentityProviderConfigResponse',
    description: 'The full description of your identity configuration.',
  },
)

export type IdentityProviderConfigResponse = Static<typeof IdentityProviderConfigResponseSchema>

export const DescribeIdentityProviderConfigResponseSchema = Type.Object(
  {
    identityProviderConfig: Type.Optional(
      Type.Intersect([
        IdentityProviderConfigResponseSchema,
        Type.Any({
          description:
            'The object that represents an OpenID Connect (OIDC) identity provider configuration.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeIdentityProviderConfigResponse' },
)

export type DescribeIdentityProviderConfigResponse = Static<
  typeof DescribeIdentityProviderConfigResponseSchema
>

export const DescribeNodegroupResponseSchema = Type.Object(
  {
    nodegroup: Type.Optional(
      Type.Intersect([
        NodegroupSchema,
        Type.Any({ description: 'The full description of your node group.' }),
      ]),
    ),
  },
  { ref: 'DescribeNodegroupResponse' },
)

export type DescribeNodegroupResponse = Static<typeof DescribeNodegroupResponseSchema>

export const DescribeUpdateResponseSchema = Type.Object(
  {
    update: Type.Optional(
      Type.Intersect([
        UpdateSchema,
        Type.Any({ description: 'The full description of the specified update.' }),
      ]),
    ),
  },
  { ref: 'DescribeUpdateResponse' },
)

export type DescribeUpdateResponse = Static<typeof DescribeUpdateResponseSchema>

export const DisassociateIdentityProviderConfigResponseSchema = Type.Object(
  { update: Type.Optional(UpdateSchema) },
  { ref: 'DisassociateIdentityProviderConfigResponse' },
)

export type DisassociateIdentityProviderConfigResponse = Static<
  typeof DisassociateIdentityProviderConfigResponseSchema
>

export const ListAddonsResponseSchema = Type.Object(
  {
    addons: Type.Optional(
      Type.Intersect([StringListSchema, Type.Any({ description: 'A list of available add-ons.' })]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The <code>nextToken</code> value returned from a previous paginated <code>ListAddonsResponse</code> where <code>maxResults</code> was used and the results exceeded the value of that parameter. Pagination continues from the end of the previous results that returned the <code>nextToken</code> value.</p> <note> <p>This token should be treated as an opaque identifier that is used only to retrieve the next items in a list and not for other programmatic purposes.</p> </note>',
        }),
      ]),
    ),
  },
  { ref: 'ListAddonsResponse' },
)

export type ListAddonsResponse = Static<typeof ListAddonsResponseSchema>

export const ListClustersResponseSchema = Type.Object(
  {
    clusters: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description: 'A list of all of the clusters for your account in the specified Region.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> value to include in a future <code>ListClusters</code> request. When the results of a <code>ListClusters</code> request exceed <code>maxResults</code>, you can use this value to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
        }),
      ]),
    ),
  },
  { ref: 'ListClustersResponse', examples: [{ clusters: ['devel', 'prod'] }] },
)

export type ListClustersResponse = Static<typeof ListClustersResponseSchema>

export const ListFargateProfilesResponseSchema = Type.Object(
  {
    fargateProfileNames: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            'A list of all of the Fargate profiles associated with the specified cluster.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> value to include in a future <code>ListFargateProfiles</code> request. When the results of a <code>ListFargateProfiles</code> request exceed <code>maxResults</code>, you can use this value to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
        }),
      ]),
    ),
  },
  { ref: 'ListFargateProfilesResponse' },
)

export type ListFargateProfilesResponse = Static<typeof ListFargateProfilesResponseSchema>

export const IdentityProviderConfigSchema = Type.Object(
  {
    type: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The type of the identity provider configuration. The only type available is <code>oidc</code>.',
      }),
    ]),
    name: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the identity provider configuration.' }),
    ]),
  },
  {
    ref: 'IdentityProviderConfig',
    description: 'An object representing an identity provider configuration.',
  },
)

export type IdentityProviderConfig = Static<typeof IdentityProviderConfigSchema>

export const IdentityProviderConfigsSchema = Type.Array(IdentityProviderConfigSchema, {
  ref: 'IdentityProviderConfigs',
})

export type IdentityProviderConfigs = Static<typeof IdentityProviderConfigsSchema>

export const ListIdentityProviderConfigsResponseSchema = Type.Object(
  {
    identityProviderConfigs: Type.Optional(
      Type.Intersect([
        IdentityProviderConfigsSchema,
        Type.Any({ description: 'The identity provider configurations for the cluster.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> value returned from a previous paginated <code>ListIdentityProviderConfigsResponse</code> where <code>maxResults</code> was used and the results exceeded the value of that parameter. Pagination continues from the end of the previous results that returned the <code>nextToken</code> value.',
        }),
      ]),
    ),
  },
  { ref: 'ListIdentityProviderConfigsResponse' },
)

export type ListIdentityProviderConfigsResponse = Static<
  typeof ListIdentityProviderConfigsResponseSchema
>

export const ListNodegroupsResponseSchema = Type.Object(
  {
    nodegroups: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description: 'A list of all of the node groups associated with the specified cluster.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> value to include in a future <code>ListNodegroups</code> request. When the results of a <code>ListNodegroups</code> request exceed <code>maxResults</code>, you can use this value to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
        }),
      ]),
    ),
  },
  { ref: 'ListNodegroupsResponse' },
)

export type ListNodegroupsResponse = Static<typeof ListNodegroupsResponseSchema>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    tags: Type.Optional(
      Type.Intersect([TagMapSchema, Type.Any({ description: 'The tags for the resource.' })]),
    ),
  },
  { ref: 'ListTagsForResourceResponse', examples: [{ tags: { 'aws:tag:domain': 'beta' } }] },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const BadRequestExceptionSchema = Type.Any({ ref: 'BadRequestException' })

export type BadRequestException = Static<typeof BadRequestExceptionSchema>

export const NotFoundExceptionSchema = Type.Any({ ref: 'NotFoundException' })

export type NotFoundException = Static<typeof NotFoundExceptionSchema>

export const ListUpdatesResponseSchema = Type.Object(
  {
    updateIds: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description: 'A list of all the updates for the specified cluster and Region.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The <code>nextToken</code> value to include in a future <code>ListUpdates</code> request. When the results of a <code>ListUpdates</code> request exceed <code>maxResults</code>, you can use this value to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
        }),
      ]),
    ),
  },
  { ref: 'ListUpdatesResponse' },
)

export type ListUpdatesResponse = Static<typeof ListUpdatesResponseSchema>

export const RegisterClusterResponseSchema = Type.Object(
  { cluster: Type.Optional(ClusterSchema) },
  { ref: 'RegisterClusterResponse' },
)

export type RegisterClusterResponse = Static<typeof RegisterClusterResponseSchema>

export const ConnectorConfigProviderSchema = Type.Union(
  [
    Type.Literal('EKS_ANYWHERE'),
    Type.Literal('ANTHOS'),
    Type.Literal('GKE'),
    Type.Literal('AKS'),
    Type.Literal('OPENSHIFT'),
    Type.Literal('TANZU'),
    Type.Literal('RANCHER'),
    Type.Literal('EC2'),
    Type.Literal('OTHER'),
  ],
  { ref: 'ConnectorConfigProvider' },
)

export type ConnectorConfigProvider = Static<typeof ConnectorConfigProviderSchema>

export const ResourcePropagationDelayExceptionSchema = Type.Any({
  ref: 'ResourcePropagationDelayException',
})

export type ResourcePropagationDelayException = Static<
  typeof ResourcePropagationDelayExceptionSchema
>

export const TagResourceResponseSchema = Type.Object({}, { ref: 'TagResourceResponse' })

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = Type.Object({}, { ref: 'UntagResourceResponse' })

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const TagKeySchema = Type.String({ ref: 'TagKey', minLength: 1, maxLength: 128 })

export type TagKey = Static<typeof TagKeySchema>

export const UpdateAddonResponseSchema = Type.Object(
  { update: Type.Optional(UpdateSchema) },
  { ref: 'UpdateAddonResponse' },
)

export type UpdateAddonResponse = Static<typeof UpdateAddonResponseSchema>

export const UpdateClusterConfigResponseSchema = Type.Object(
  { update: Type.Optional(UpdateSchema) },
  { ref: 'UpdateClusterConfigResponse' },
)

export type UpdateClusterConfigResponse = Static<typeof UpdateClusterConfigResponseSchema>

export const UpdateClusterVersionResponseSchema = Type.Object(
  {
    update: Type.Optional(
      Type.Intersect([
        UpdateSchema,
        Type.Any({ description: 'The full description of the specified update' }),
      ]),
    ),
  },
  { ref: 'UpdateClusterVersionResponse' },
)

export type UpdateClusterVersionResponse = Static<typeof UpdateClusterVersionResponseSchema>

export const UpdateNodegroupConfigResponseSchema = Type.Object(
  { update: Type.Optional(UpdateSchema) },
  { ref: 'UpdateNodegroupConfigResponse' },
)

export type UpdateNodegroupConfigResponse = Static<typeof UpdateNodegroupConfigResponseSchema>

export const LabelsKeyListSchema = Type.Array(StringSchema, { ref: 'labelsKeyList' })

export type LabelsKeyList = Static<typeof LabelsKeyListSchema>

export const UpdateNodegroupVersionResponseSchema = Type.Object(
  { update: Type.Optional(UpdateSchema) },
  { ref: 'UpdateNodegroupVersionResponse' },
)

export type UpdateNodegroupVersionResponse = Static<typeof UpdateNodegroupVersionResponseSchema>

export const AssociateEncryptionConfigRequestSchema = Type.Object(
  {
    encryptionConfig: Type.Intersect([
      EncryptionConfigListSchema,
      Type.Any({ description: 'The configuration you are using for encryption.' }),
    ]),
    clientRequestToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The client request token you are using with the encryption configuration.',
        }),
      ]),
    ),
  },
  { ref: 'AssociateEncryptionConfigRequest' },
)

export type AssociateEncryptionConfigRequest = Static<typeof AssociateEncryptionConfigRequestSchema>

export const OidcIdentityProviderConfigRequestSchema = Type.Object(
  {
    identityProviderConfigName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the OIDC provider configuration.' }),
    ]),
    issuerUrl: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "The URL of the OpenID identity provider that allows the API server to discover public signing keys for verifying tokens. The URL must begin with <code>https://</code> and should correspond to the <code>iss</code> claim in the provider's OIDC ID tokens. Per the OIDC standard, path components are allowed but query parameters are not. Typically the URL consists of only a hostname, like <code>https://server.example.org</code> or <code>https://example.com</code>. This URL should point to the level below <code>.well-known/openid-configuration</code> and must be publicly accessible over the internet.",
      }),
    ]),
    clientId: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'This is also known as <i>audience</i>. The ID for the client application that makes authentication requests to the OpenID identity provider.',
      }),
    ]),
    usernameClaim: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The JSON Web Token (JWT) claim to use as the username. The default is <code>sub</code>, which is expected to be a unique identifier of the end user. You can choose other claims, such as <code>email</code> or <code>name</code>, depending on the OpenID identity provider. Claims other than <code>email</code> are prefixed with the issuer URL to prevent naming clashes with other plug-ins.',
        }),
      ]),
    ),
    usernamePrefix: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The prefix that is prepended to username claims to prevent clashes with existing names. If you do not provide this field, and <code>username</code> is a value other than <code>email</code>, the prefix defaults to <code>issuerurl#</code>. You can use the value <code>-</code> to disable all prefixing.',
        }),
      ]),
    ),
    groupsClaim: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The JWT claim that the provider uses to return your groups.' }),
      ]),
    ),
    groupsPrefix: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The prefix that is prepended to group claims to prevent clashes with existing names (such as <code>system:</code> groups). For example, the value<code> oidc:</code> will create group names like <code>oidc:engineering</code> and <code>oidc:infra</code>.',
        }),
      ]),
    ),
    requiredClaims: Type.Optional(
      Type.Intersect([
        RequiredClaimsMapSchema,
        Type.Any({
          description:
            'The key value pairs that describe required claims in the identity token. If set, each claim is verified to be present in the token with a matching value. For the maximum number of claims that you can require, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/service-quotas.html">Amazon EKS service quotas</a> in the <i>Amazon EKS User Guide</i>.',
        }),
      ]),
    ),
  },
  {
    ref: 'OidcIdentityProviderConfigRequest',
    description:
      'An object representing an OpenID Connect (OIDC) configuration. Before associating an OIDC identity provider to your cluster, review the considerations in <a href="https://docs.aws.amazon.com/eks/latest/userguide/authenticate-oidc-identity-provider.html">Authenticating users for your cluster from an OpenID Connect identity provider</a> in the <i>Amazon EKS User Guide</i>.',
  },
)

export type OidcIdentityProviderConfigRequest = Static<
  typeof OidcIdentityProviderConfigRequestSchema
>

export const AssociateIdentityProviderConfigRequestSchema = Type.Object(
  {
    oidc: Type.Intersect([
      OidcIdentityProviderConfigRequestSchema,
      Type.Any({
        description:
          'An object representing an OpenID Connect (OIDC) identity provider configuration.',
      }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'The metadata to apply to the configuration to assist with categorization and organization. Each tag consists of a key and an optional value. You define both.',
        }),
      ]),
    ),
    clientRequestToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        }),
      ]),
    ),
  },
  { ref: 'AssociateIdentityProviderConfigRequest' },
)

export type AssociateIdentityProviderConfigRequest = Static<
  typeof AssociateIdentityProviderConfigRequestSchema
>

export const ConnectorConfigRequestSchema = Type.Object(
  {
    roleArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the role that is authorized to request the connector configuration.',
      }),
    ]),
    provider: Type.Intersect([
      ConnectorConfigProviderSchema,
      Type.Any({ description: 'The cloud provider for the target cluster to connect.' }),
    ]),
  },
  {
    ref: 'ConnectorConfigRequest',
    description: 'The configuration sent to a cluster for configuration.',
  },
)

export type ConnectorConfigRequest = Static<typeof ConnectorConfigRequestSchema>

export const RoleArnSchema = Type.String({ ref: 'RoleArn', minLength: 1, maxLength: 255 })

export type RoleArn = Static<typeof RoleArnSchema>

export const ResolveConflictsSchema = Type.Union(
  [Type.Literal('OVERWRITE'), Type.Literal('NONE'), Type.Literal('PRESERVE')],
  { ref: 'ResolveConflicts' },
)

export type ResolveConflicts = Static<typeof ResolveConflictsSchema>

export const CreateAddonRequestSchema = Type.Object(
  {
    addonName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The name of the add-on. The name must match one of the names that <a href="https://docs.aws.amazon.com/eks/latest/APIReference/API_DescribeAddonVersions.html"> <code>DescribeAddonVersions</code> </a> returns.',
      }),
    ]),
    addonVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The version of the add-on. The version must match one of the versions returned by <a href="https://docs.aws.amazon.com/eks/latest/APIReference/API_DescribeAddonVersions.html"> <code>DescribeAddonVersions</code> </a>.',
        }),
      ]),
    ),
    serviceAccountRoleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of an existing IAM role to bind to the add-on\'s service account. The role must be assigned the IAM permissions required by the add-on. If you don\'t specify an existing IAM role, then the add-on uses the permissions assigned to the node IAM role. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/create-node-role.html">Amazon EKS node IAM role</a> in the <i>Amazon EKS User Guide</i>.</p> <note> <p>To specify an existing IAM role, you must have an IAM OpenID Connect (OIDC) provider created for your cluster. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/enable-iam-roles-for-service-accounts.html">Enabling IAM roles for service accounts on your cluster</a> in the <i>Amazon EKS User Guide</i>.</p> </note>',
        }),
      ]),
    ),
    resolveConflicts: Type.Optional(
      Type.Intersect([
        ResolveConflictsSchema,
        Type.Any({
          description:
            '<p>How to resolve field value conflicts for an Amazon EKS add-on. Conflicts are handled based on the value you choose:</p> <ul> <li> <p> <b>None</b> – If the self-managed version of the add-on is installed on your cluster, Amazon EKS doesn\'t change the value. Creation of the add-on might fail.</p> </li> <li> <p> <b>Overwrite</b> – If the self-managed version of the add-on is installed on your cluster and the Amazon EKS default value is different than the existing value, Amazon EKS changes the value to the Amazon EKS default value.</p> </li> <li> <p> <b>Preserve</b> – Not supported. You can set this value when updating an add-on though. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/APIReference/API_UpdateAddon.html">UpdateAddon</a>.</p> </li> </ul> <p>If you don\'t currently have the self-managed version of the add-on installed on your cluster, the Amazon EKS add-on is installed. Amazon EKS sets all values to default values, regardless of the option that you specify.</p>',
        }),
      ]),
    ),
    clientRequestToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'The metadata to apply to the cluster to assist with categorization and organization. Each tag consists of a key and an optional value. You define both.',
        }),
      ]),
    ),
    configurationValues: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The set of configuration values for the add-on that\'s created. The values that you provide are validated against the schema in <a href="https://docs.aws.amazon.com/eks/latest/APIReference/API_DescribeAddonConfiguration.html"> <code>DescribeAddonConfiguration</code> </a>.',
        }),
      ]),
    ),
  },
  { ref: 'CreateAddonRequest' },
)

export type CreateAddonRequest = Static<typeof CreateAddonRequestSchema>

export const VpcConfigRequestSchema = Type.Object(
  {
    subnetIds: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            'Specify subnets for your Amazon EKS nodes. Amazon EKS creates cross-account elastic network interfaces in these subnets to allow communication between your nodes and the Kubernetes control plane.',
        }),
      ]),
    ),
    securityGroupIds: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            'Specify one or more security groups for the cross-account elastic network interfaces that Amazon EKS creates to use that allow communication between your nodes and the Kubernetes control plane. If you don\'t specify any security groups, then familiarize yourself with the difference between Amazon EKS defaults for clusters deployed with Kubernetes. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/sec-group-reqs.html">Amazon EKS security group considerations</a> in the <i> <i>Amazon EKS User Guide</i> </i>.',
        }),
      ]),
    ),
    endpointPublicAccess: Type.Optional(
      Type.Intersect([
        BoxedBooleanSchema,
        Type.Any({
          description:
            'Set this value to <code>false</code> to disable public access to your cluster\'s Kubernetes API server endpoint. If you disable public access, your cluster\'s Kubernetes API server can only receive requests from within the cluster VPC. The default value for this parameter is <code>true</code>, which enables public access for your Kubernetes API server. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/cluster-endpoint.html">Amazon EKS cluster endpoint access control</a> in the <i> <i>Amazon EKS User Guide</i> </i>.',
        }),
      ]),
    ),
    endpointPrivateAccess: Type.Optional(
      Type.Intersect([
        BoxedBooleanSchema,
        Type.Any({
          description:
            'Set this value to <code>true</code> to enable private access for your cluster\'s Kubernetes API server endpoint. If you enable private access, Kubernetes API requests from within your cluster\'s VPC use the private VPC endpoint. The default value for this parameter is <code>false</code>, which disables private access for your Kubernetes API server. If you disable private access and you have nodes or Fargate pods in the cluster, then ensure that <code>publicAccessCidrs</code> includes the necessary CIDR blocks for communication with the nodes or Fargate pods. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/cluster-endpoint.html">Amazon EKS cluster endpoint access control</a> in the <i> <i>Amazon EKS User Guide</i> </i>.',
        }),
      ]),
    ),
    publicAccessCidrs: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            'The CIDR blocks that are allowed access to your cluster\'s public Kubernetes API server endpoint. Communication to the endpoint from addresses outside of the CIDR blocks that you specify is denied. The default value is <code>0.0.0.0/0</code>. If you\'ve disabled private endpoint access and you have nodes or Fargate pods in the cluster, then ensure that you specify the necessary CIDR blocks. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/cluster-endpoint.html">Amazon EKS cluster endpoint access control</a> in the <i> <i>Amazon EKS User Guide</i> </i>.',
        }),
      ]),
    ),
  },
  {
    ref: 'VpcConfigRequest',
    description: 'An object representing the VPC configuration to use for an Amazon EKS cluster.',
  },
)

export type VpcConfigRequest = Static<typeof VpcConfigRequestSchema>

export const KubernetesNetworkConfigRequestSchema = Type.Object(
  {
    serviceIpv4Cidr: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>Don't specify a value if you select <code>ipv6</code> for <b>ipFamily</b>. The CIDR block to assign Kubernetes service IP addresses from. If you don't specify a block, Kubernetes assigns addresses from either the <code>10.100.0.0/16</code> or <code>172.20.0.0/16</code> CIDR blocks. We recommend that you specify a block that does not overlap with resources in other networks that are peered or connected to your VPC. The block must meet the following requirements:</p> <ul> <li> <p>Within one of the following private IP address blocks: <code>10.0.0.0/8</code>, <code>172.16.0.0/12</code>, or <code>192.168.0.0/16</code>.</p> </li> <li> <p>Doesn't overlap with any CIDR block assigned to the VPC that you selected for VPC.</p> </li> <li> <p>Between /24 and /12.</p> </li> </ul> <important> <p>You can only specify a custom CIDR block when you create a cluster and can't change this value once the cluster is created.</p> </important>",
        }),
      ]),
    ),
    ipFamily: Type.Optional(
      Type.Intersect([
        IpFamilySchema,
        Type.Any({
          description:
            "<p>Specify which IP family is used to assign Kubernetes pod and service IP addresses. If you don't specify a value, <code>ipv4</code> is used by default. You can only specify an IP family when you create a cluster and can't change this value once the cluster is created. If you specify <code>ipv6</code>, the VPC and subnets that you specify for cluster creation must have both <code>IPv4</code> and <code>IPv6</code> CIDR blocks assigned to them. You can't specify <code>ipv6</code> for clusters in China Regions.</p> <p>You can only specify <code>ipv6</code> for <code>1.21</code> and later clusters that use version <code>1.10.1</code> or later of the Amazon VPC CNI add-on. If you specify <code>ipv6</code>, then ensure that your VPC meets the requirements listed in the considerations listed in <a href=\"https://docs.aws.amazon.com/eks/latest/userguide/cni-ipv6.html\">Assigning IPv6 addresses to pods and services</a> in the Amazon EKS User Guide. Kubernetes assigns services <code>IPv6</code> addresses from the unique local address range <code>(fc00::/7)</code>. You can't specify a custom <code>IPv6</code> CIDR block. Pod addresses are assigned from the subnet's <code>IPv6</code> CIDR.</p>",
        }),
      ]),
    ),
  },
  {
    ref: 'KubernetesNetworkConfigRequest',
    description: 'The Kubernetes network configuration for the cluster.',
  },
)

export type KubernetesNetworkConfigRequest = Static<typeof KubernetesNetworkConfigRequestSchema>

export const OutpostConfigRequestSchema = Type.Object(
  {
    outpostArns: Type.Intersect([
      StringListSchema,
      Type.Any({
        description:
          'The ARN of the Outpost that you want to use for your local Amazon EKS cluster on Outposts. Only a single Outpost ARN is supported.',
      }),
    ]),
    controlPlaneInstanceType: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The Amazon EC2 instance type that you want to use for your local Amazon EKS cluster on Outposts. Choose an instance type based on the number of nodes that your cluster will have. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-outposts-capacity-considerations.html">Capacity considerations</a> in the <i>Amazon EKS User Guide</i>.</p> <p>The instance type that you specify is used for all Kubernetes control plane instances. The instance type can\'t be changed after cluster creation. The control plane is not automatically scaled by Amazon EKS.</p> <p> </p>',
      }),
    ]),
    controlPlanePlacement: Type.Optional(
      Type.Intersect([
        ControlPlanePlacementRequestSchema,
        Type.Any({
          description:
            'An object representing the placement configuration for all the control plane instances of your local Amazon EKS cluster on an Amazon Web Services Outpost. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-outposts-capacity-considerations.html">Capacity considerations</a> in the <i>Amazon EKS User Guide</i>.',
        }),
      ]),
    ),
  },
  {
    ref: 'OutpostConfigRequest',
    description:
      'The configuration of your local Amazon EKS cluster on an Amazon Web Services Outpost. Before creating a cluster on an Outpost, review <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-outposts-local-cluster-create.html">Creating a local cluster on an Outpost</a> in the <i>Amazon EKS User Guide</i>. This API isn\'t available for Amazon EKS clusters on the Amazon Web Services cloud.',
  },
)

export type OutpostConfigRequest = Static<typeof OutpostConfigRequestSchema>

export const CreateClusterRequestSchema = Type.Object(
  {
    name: Type.Intersect([
      ClusterNameSchema,
      Type.Any({ description: 'The unique name to give to your cluster.' }),
    ]),
    version: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>The desired Kubernetes version for your cluster. If you don't specify a value here, the default version available in Amazon EKS is used.</p> <note> <p>The default version might not be the latest version available.</p> </note>",
        }),
      ]),
    ),
    roleArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the IAM role that provides permissions for the Kubernetes control plane to make calls to Amazon Web Services API operations on your behalf. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/service_IAM_role.html">Amazon EKS Service IAM Role</a> in the <i> <i>Amazon EKS User Guide</i> </i>.',
      }),
    ]),
    resourcesVpcConfig: Type.Intersect([
      VpcConfigRequestSchema,
      Type.Any({
        description:
          'The VPC configuration that\'s used by the cluster control plane. Amazon EKS VPC resources have specific requirements to work properly with Kubernetes. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/network_reqs.html">Cluster VPC Considerations</a> and <a href="https://docs.aws.amazon.com/eks/latest/userguide/sec-group-reqs.html">Cluster Security Group Considerations</a> in the <i>Amazon EKS User Guide</i>. You must specify at least two subnets. You can specify up to five security groups. However, we recommend that you use a dedicated security group for your cluster control plane.',
      }),
    ]),
    kubernetesNetworkConfig: Type.Optional(
      Type.Intersect([
        KubernetesNetworkConfigRequestSchema,
        Type.Any({ description: 'The Kubernetes network configuration for the cluster.' }),
      ]),
    ),
    logging: Type.Optional(
      Type.Intersect([
        LoggingSchema,
        Type.Any({
          description:
            '<p>Enable or disable exporting the Kubernetes control plane logs for your cluster to CloudWatch Logs. By default, cluster control plane logs aren\'t exported to CloudWatch Logs. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/control-plane-logs.html">Amazon EKS Cluster control plane logs</a> in the <i> <i>Amazon EKS User Guide</i> </i>.</p> <note> <p>CloudWatch Logs ingestion, archive storage, and data scanning rates apply to exported control plane logs. For more information, see <a href="http://aws.amazon.com/cloudwatch/pricing/">CloudWatch Pricing</a>.</p> </note>',
        }),
      ]),
    ),
    clientRequestToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'The metadata to apply to the cluster to assist with categorization and organization. Each tag consists of a key and an optional value. You define both.',
        }),
      ]),
    ),
    encryptionConfig: Type.Optional(
      Type.Intersect([
        EncryptionConfigListSchema,
        Type.Any({ description: 'The encryption configuration for the cluster.' }),
      ]),
    ),
    outpostConfig: Type.Optional(
      Type.Intersect([
        OutpostConfigRequestSchema,
        Type.Any({
          description:
            'An object representing the configuration of your local Amazon EKS cluster on an Amazon Web Services Outpost. Before creating a local cluster on an Outpost, review <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-outposts-local-cluster-overview.html">Local clusters for Amazon EKS on Amazon Web Services Outposts</a> in the <i>Amazon EKS User Guide</i>. This object isn\'t available for creating Amazon EKS clusters on the Amazon Web Services cloud.',
        }),
      ]),
    ),
  },
  { ref: 'CreateClusterRequest' },
)

export type CreateClusterRequest = Static<typeof CreateClusterRequestSchema>

export const CreateFargateProfileRequestSchema = Type.Object(
  {
    fargateProfileName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the Fargate profile.' }),
    ]),
    podExecutionRoleArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the pod execution role to use for pods that match the selectors in the Fargate profile. The pod execution role allows Fargate infrastructure to register with your cluster as a node, and it provides read access to Amazon ECR image repositories. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/pod-execution-role.html">Pod Execution Role</a> in the <i>Amazon EKS User Guide</i>.',
      }),
    ]),
    subnets: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            'The IDs of subnets to launch your pods into. At this time, pods running on Fargate are not assigned public IP addresses, so only private subnets (with no direct route to an Internet Gateway) are accepted for this parameter.',
        }),
      ]),
    ),
    selectors: Type.Optional(
      Type.Intersect([
        FargateProfileSelectorsSchema,
        Type.Any({
          description:
            'The selectors to match for pods to use this Fargate profile. Each selector must have an associated namespace. Optionally, you can also specify labels for a namespace. You may specify up to five selectors in a Fargate profile.',
        }),
      ]),
    ),
    clientRequestToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'The metadata to apply to the Fargate profile to assist with categorization and organization. Each tag consists of a key and an optional value. You define both. Fargate profile tags do not propagate to any other resources associated with the Fargate profile, such as the pods that are scheduled with it.',
        }),
      ]),
    ),
  },
  { ref: 'CreateFargateProfileRequest' },
)

export type CreateFargateProfileRequest = Static<typeof CreateFargateProfileRequestSchema>

export const CreateNodegroupRequestSchema = Type.Object(
  {
    nodegroupName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The unique name to give your node group.' }),
    ]),
    scalingConfig: Type.Optional(
      Type.Intersect([
        NodegroupScalingConfigSchema,
        Type.Any({
          description:
            'The scaling configuration details for the Auto Scaling group that is created for your node group.',
        }),
      ]),
    ),
    diskSize: Type.Optional(
      Type.Intersect([
        BoxedIntegerSchema,
        Type.Any({
          description:
            'The root device disk size (in GiB) for your node group instances. The default disk size is 20 GiB for Linux and Bottlerocket. The default disk size is 50 GiB for Windows. If you specify <code>launchTemplate</code>, then don\'t specify <code>diskSize</code>, or the node group deployment will fail. For more information about using launch templates with Amazon EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Launch template support</a> in the <i>Amazon EKS User Guide</i>.',
        }),
      ]),
    ),
    subnets: Type.Intersect([
      StringListSchema,
      Type.Any({
        description:
          'The subnets to use for the Auto Scaling group that is created for your node group. If you specify <code>launchTemplate</code>, then don\'t specify <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateNetworkInterface.html"> <code>SubnetId</code> </a> in your launch template, or the node group deployment will fail. For more information about using launch templates with Amazon EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Launch template support</a> in the <i>Amazon EKS User Guide</i>.',
      }),
    ]),
    instanceTypes: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            'Specify the instance types for a node group. If you specify a GPU instance type, make sure to also specify an applicable GPU AMI type with the <code>amiType</code> parameter. If you specify <code>launchTemplate</code>, then you can specify zero or one instance type in your launch template <i>or</i> you can specify 0-20 instance types for <code>instanceTypes</code>. If however, you specify an instance type in your launch template <i>and</i> specify any <code>instanceTypes</code>, the node group deployment will fail. If you don\'t specify an instance type in a launch template or for <code>instanceTypes</code>, then <code>t3.medium</code> is used, by default. If you specify <code>Spot</code> for <code>capacityType</code>, then we recommend specifying multiple values for <code>instanceTypes</code>. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/managed-node-groups.html#managed-node-group-capacity-types">Managed node group capacity types</a> and <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Launch template support</a> in the <i>Amazon EKS User Guide</i>.',
        }),
      ]),
    ),
    amiType: Type.Optional(
      Type.Intersect([
        AMITypesSchema,
        Type.Any({
          description:
            'The AMI type for your node group. If you specify <code>launchTemplate</code>, and your launch template uses a custom AMI, then don\'t specify <code>amiType</code>, or the node group deployment will fail. If your launch template uses a Windows custom AMI, then add <code>eks:kube-proxy-windows</code> to your Windows nodes <code>rolearn</code> in the <code>aws-auth</code> <code>ConfigMap</code>. For more information about using launch templates with Amazon EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Launch template support</a> in the <i>Amazon EKS User Guide</i>.',
        }),
      ]),
    ),
    remoteAccess: Type.Optional(
      Type.Intersect([
        RemoteAccessConfigSchema,
        Type.Any({
          description:
            'The remote access configuration to use with your node group. For Linux, the protocol is SSH. For Windows, the protocol is RDP. If you specify <code>launchTemplate</code>, then don\'t specify <code>remoteAccess</code>, or the node group deployment will fail. For more information about using launch templates with Amazon EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Launch template support</a> in the <i>Amazon EKS User Guide</i>.',
        }),
      ]),
    ),
    nodeRole: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the IAM role to associate with your node group. The Amazon EKS worker node <code>kubelet</code> daemon makes calls to Amazon Web Services APIs on your behalf. Nodes receive permissions for these API calls through an IAM instance profile and associated policies. Before you can launch nodes and register them into a cluster, you must create an IAM role for those nodes to use when they are launched. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/create-node-role.html">Amazon EKS node IAM role</a> in the <i> <i>Amazon EKS User Guide</i> </i>. If you specify <code>launchTemplate</code>, then don\'t specify <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_IamInstanceProfile.html"> <code>IamInstanceProfile</code> </a> in your launch template, or the node group deployment will fail. For more information about using launch templates with Amazon EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Launch template support</a> in the <i>Amazon EKS User Guide</i>.',
      }),
    ]),
    labels: Type.Optional(
      Type.Intersect([
        LabelsMapSchema,
        Type.Any({
          description:
            'The Kubernetes labels to be applied to the nodes in the node group when they are created.',
        }),
      ]),
    ),
    taints: Type.Optional(
      Type.Intersect([
        TaintsListSchema,
        Type.Any({
          description:
            'The Kubernetes taints to be applied to the nodes in the node group. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/node-taints-managed-node-groups.html">Node taints on managed node groups</a>.',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'The metadata to apply to the node group to assist with categorization and organization. Each tag consists of a key and an optional value. You define both. Node group tags do not propagate to any other resources associated with the node group, such as the Amazon EC2 instances or subnets.',
        }),
      ]),
    ),
    clientRequestToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        }),
      ]),
    ),
    launchTemplate: Type.Optional(
      Type.Intersect([
        LaunchTemplateSpecificationSchema,
        Type.Any({
          description:
            "An object representing a node group's launch template specification. If specified, then do not specify <code>instanceTypes</code>, <code>diskSize</code>, or <code>remoteAccess</code> and make sure that the launch template meets the requirements in <code>launchTemplateSpecification</code>.",
        }),
      ]),
    ),
    updateConfig: Type.Optional(
      Type.Intersect([
        NodegroupUpdateConfigSchema,
        Type.Any({ description: 'The node group update configuration.' }),
      ]),
    ),
    capacityType: Type.Optional(
      Type.Intersect([
        CapacityTypesSchema,
        Type.Any({ description: 'The capacity type for your node group.' }),
      ]),
    ),
    version: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Kubernetes version to use for your managed nodes. By default, the Kubernetes version of the cluster is used, and this is the only accepted specified value. If you specify <code>launchTemplate</code>, and your launch template uses a custom AMI, then don\'t specify <code>version</code>, or the node group deployment will fail. For more information about using launch templates with Amazon EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Launch template support</a> in the <i>Amazon EKS User Guide</i>.',
        }),
      ]),
    ),
    releaseVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The AMI version of the Amazon EKS optimized AMI to use with your node group. By default, the latest available AMI version for the node group\'s current Kubernetes version is used. For information about Linux versions, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-linux-ami-versions.html">Amazon EKS optimized Amazon Linux AMI versions</a> in the <i>Amazon EKS User Guide</i>. Amazon EKS managed node groups support the November 2022 and later releases of the Windows AMIs. For information about Windows versions, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-ami-versions-windows.html">Amazon EKS optimized Windows AMI versions</a> in the <i>Amazon EKS User Guide</i>.</p> <p>If you specify <code>launchTemplate</code>, and your launch template uses a custom AMI, then don\'t specify <code>releaseVersion</code>, or the node group deployment will fail. For more information about using launch templates with Amazon EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Launch template support</a> in the <i>Amazon EKS User Guide</i>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'CreateNodegroupRequest' },
)

export type CreateNodegroupRequest = Static<typeof CreateNodegroupRequestSchema>

export const DeleteAddonRequestSchema = Type.Object({}, { ref: 'DeleteAddonRequest' })

export type DeleteAddonRequest = Static<typeof DeleteAddonRequestSchema>

export const DeleteClusterRequestSchema = Type.Object({}, { ref: 'DeleteClusterRequest' })

export type DeleteClusterRequest = Static<typeof DeleteClusterRequestSchema>

export const DeleteFargateProfileRequestSchema = Type.Object(
  {},
  { ref: 'DeleteFargateProfileRequest' },
)

export type DeleteFargateProfileRequest = Static<typeof DeleteFargateProfileRequestSchema>

export const DeleteNodegroupRequestSchema = Type.Object({}, { ref: 'DeleteNodegroupRequest' })

export type DeleteNodegroupRequest = Static<typeof DeleteNodegroupRequestSchema>

export const DeregisterClusterRequestSchema = Type.Object({}, { ref: 'DeregisterClusterRequest' })

export type DeregisterClusterRequest = Static<typeof DeregisterClusterRequestSchema>

export const DescribeAddonConfigurationRequestSchema = Type.Object(
  {},
  { ref: 'DescribeAddonConfigurationRequest' },
)

export type DescribeAddonConfigurationRequest = Static<
  typeof DescribeAddonConfigurationRequestSchema
>

export const DescribeAddonRequestSchema = Type.Object({}, { ref: 'DescribeAddonRequest' })

export type DescribeAddonRequest = Static<typeof DescribeAddonRequestSchema>

export const DescribeAddonVersionsRequestMaxResultsSchema = Type.Integer({
  ref: 'DescribeAddonVersionsRequestMaxResults',
  minimum: 1,
  maximum: 100,
})

export type DescribeAddonVersionsRequestMaxResults = Static<
  typeof DescribeAddonVersionsRequestMaxResultsSchema
>

export const DescribeAddonVersionsRequestSchema = Type.Object(
  {},
  { ref: 'DescribeAddonVersionsRequest' },
)

export type DescribeAddonVersionsRequest = Static<typeof DescribeAddonVersionsRequestSchema>

export const DescribeClusterRequestSchema = Type.Object({}, { ref: 'DescribeClusterRequest' })

export type DescribeClusterRequest = Static<typeof DescribeClusterRequestSchema>

export const DescribeFargateProfileRequestSchema = Type.Object(
  {},
  { ref: 'DescribeFargateProfileRequest' },
)

export type DescribeFargateProfileRequest = Static<typeof DescribeFargateProfileRequestSchema>

export const DescribeIdentityProviderConfigRequestSchema = Type.Object(
  {
    identityProviderConfig: Type.Intersect([
      IdentityProviderConfigSchema,
      Type.Any({ description: 'An object representing an identity provider configuration.' }),
    ]),
  },
  { ref: 'DescribeIdentityProviderConfigRequest' },
)

export type DescribeIdentityProviderConfigRequest = Static<
  typeof DescribeIdentityProviderConfigRequestSchema
>

export const DescribeNodegroupRequestSchema = Type.Object({}, { ref: 'DescribeNodegroupRequest' })

export type DescribeNodegroupRequest = Static<typeof DescribeNodegroupRequestSchema>

export const DescribeUpdateRequestSchema = Type.Object({}, { ref: 'DescribeUpdateRequest' })

export type DescribeUpdateRequest = Static<typeof DescribeUpdateRequestSchema>

export const DisassociateIdentityProviderConfigRequestSchema = Type.Object(
  {
    identityProviderConfig: Type.Intersect([
      IdentityProviderConfigSchema,
      Type.Any({ description: 'An object representing an identity provider configuration.' }),
    ]),
    clientRequestToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        }),
      ]),
    ),
  },
  { ref: 'DisassociateIdentityProviderConfigRequest' },
)

export type DisassociateIdentityProviderConfigRequest = Static<
  typeof DisassociateIdentityProviderConfigRequestSchema
>

export const FargateProfilesRequestMaxResultsSchema = Type.Integer({
  ref: 'FargateProfilesRequestMaxResults',
  minimum: 1,
  maximum: 100,
})

export type FargateProfilesRequestMaxResults = Static<typeof FargateProfilesRequestMaxResultsSchema>

export const IncludeClustersListSchema = Type.Array(StringSchema, { ref: 'IncludeClustersList' })

export type IncludeClustersList = Static<typeof IncludeClustersListSchema>

export const ListAddonsRequestMaxResultsSchema = Type.Integer({
  ref: 'ListAddonsRequestMaxResults',
  minimum: 1,
  maximum: 100,
})

export type ListAddonsRequestMaxResults = Static<typeof ListAddonsRequestMaxResultsSchema>

export const ListAddonsRequestSchema = Type.Object({}, { ref: 'ListAddonsRequest' })

export type ListAddonsRequest = Static<typeof ListAddonsRequestSchema>

export const ListClustersRequestMaxResultsSchema = Type.Integer({
  ref: 'ListClustersRequestMaxResults',
  minimum: 1,
  maximum: 100,
})

export type ListClustersRequestMaxResults = Static<typeof ListClustersRequestMaxResultsSchema>

export const ListClustersRequestSchema = Type.Object({}, { ref: 'ListClustersRequest' })

export type ListClustersRequest = Static<typeof ListClustersRequestSchema>

export const ListFargateProfilesRequestSchema = Type.Object(
  {},
  { ref: 'ListFargateProfilesRequest' },
)

export type ListFargateProfilesRequest = Static<typeof ListFargateProfilesRequestSchema>

export const ListIdentityProviderConfigsRequestMaxResultsSchema = Type.Integer({
  ref: 'ListIdentityProviderConfigsRequestMaxResults',
  minimum: 1,
  maximum: 100,
})

export type ListIdentityProviderConfigsRequestMaxResults = Static<
  typeof ListIdentityProviderConfigsRequestMaxResultsSchema
>

export const ListIdentityProviderConfigsRequestSchema = Type.Object(
  {},
  { ref: 'ListIdentityProviderConfigsRequest' },
)

export type ListIdentityProviderConfigsRequest = Static<
  typeof ListIdentityProviderConfigsRequestSchema
>

export const ListNodegroupsRequestMaxResultsSchema = Type.Integer({
  ref: 'ListNodegroupsRequestMaxResults',
  minimum: 1,
  maximum: 100,
})

export type ListNodegroupsRequestMaxResults = Static<typeof ListNodegroupsRequestMaxResultsSchema>

export const ListNodegroupsRequestSchema = Type.Object({}, { ref: 'ListNodegroupsRequest' })

export type ListNodegroupsRequest = Static<typeof ListNodegroupsRequestSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {},
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const ListUpdatesRequestMaxResultsSchema = Type.Integer({
  ref: 'ListUpdatesRequestMaxResults',
  minimum: 1,
  maximum: 100,
})

export type ListUpdatesRequestMaxResults = Static<typeof ListUpdatesRequestMaxResultsSchema>

export const ListUpdatesRequestSchema = Type.Object({}, { ref: 'ListUpdatesRequest' })

export type ListUpdatesRequest = Static<typeof ListUpdatesRequestSchema>

export const RegisterClusterRequestSchema = Type.Object(
  {
    name: Type.Intersect([
      ClusterNameSchema,
      Type.Any({ description: 'Define a unique name for this cluster for your Region.' }),
    ]),
    connectorConfig: Type.Intersect([
      ConnectorConfigRequestSchema,
      Type.Any({
        description:
          'The configuration settings required to connect the Kubernetes cluster to the Amazon EKS control plane.',
      }),
    ]),
    clientRequestToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'The metadata that you apply to the cluster to assist with categorization and organization. Each tag consists of a key and an optional value, both of which you define. Cluster tags do not propagate to any other resources associated with the cluster.',
        }),
      ]),
    ),
  },
  { ref: 'RegisterClusterRequest' },
)

export type RegisterClusterRequest = Static<typeof RegisterClusterRequestSchema>

export const TagKeyListSchema = Type.Array(TagKeySchema, {
  ref: 'TagKeyList',
  minItems: 1,
  maxItems: 50,
})

export type TagKeyList = Static<typeof TagKeyListSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    tags: Type.Intersect([
      TagMapSchema,
      Type.Any({
        description: 'The tags to add to the resource. A tag is an array of key-value pairs.',
      }),
    ]),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = Type.Object({}, { ref: 'UntagResourceRequest' })

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateAddonRequestSchema = Type.Object(
  {
    addonVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The version of the add-on. The version must match one of the versions returned by <a href="https://docs.aws.amazon.com/eks/latest/APIReference/API_DescribeAddonVersions.html"> <code>DescribeAddonVersions</code> </a>.',
        }),
      ]),
    ),
    serviceAccountRoleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of an existing IAM role to bind to the add-on\'s service account. The role must be assigned the IAM permissions required by the add-on. If you don\'t specify an existing IAM role, then the add-on uses the permissions assigned to the node IAM role. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/create-node-role.html">Amazon EKS node IAM role</a> in the <i>Amazon EKS User Guide</i>.</p> <note> <p>To specify an existing IAM role, you must have an IAM OpenID Connect (OIDC) provider created for your cluster. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/enable-iam-roles-for-service-accounts.html">Enabling IAM roles for service accounts on your cluster</a> in the <i>Amazon EKS User Guide</i>.</p> </note>',
        }),
      ]),
    ),
    resolveConflicts: Type.Optional(
      Type.Intersect([
        ResolveConflictsSchema,
        Type.Any({
          description:
            "<p>How to resolve field value conflicts for an Amazon EKS add-on if you've changed a value from the Amazon EKS default value. Conflicts are handled based on the option you choose:</p> <ul> <li> <p> <b>None</b> – Amazon EKS doesn't change the value. The update might fail.</p> </li> <li> <p> <b>Overwrite</b> – Amazon EKS overwrites the changed value back to the Amazon EKS default value.</p> </li> <li> <p> <b>Preserve</b> – Amazon EKS preserves the value. If you choose this option, we recommend that you test any field and value changes on a non-production cluster before updating the add-on on your production cluster.</p> </li> </ul>",
        }),
      ]),
    ),
    clientRequestToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        }),
      ]),
    ),
    configurationValues: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The set of configuration values for the add-on that\'s created. The values that you provide are validated against the schema in <a href="https://docs.aws.amazon.com/eks/latest/APIReference/API_DescribeAddonConfiguration.html">DescribeAddonConfiguration</a>.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateAddonRequest' },
)

export type UpdateAddonRequest = Static<typeof UpdateAddonRequestSchema>

export const UpdateClusterConfigRequestSchema = Type.Object(
  {
    resourcesVpcConfig: Type.Optional(VpcConfigRequestSchema),
    logging: Type.Optional(
      Type.Intersect([
        LoggingSchema,
        Type.Any({
          description:
            '<p>Enable or disable exporting the Kubernetes control plane logs for your cluster to CloudWatch Logs. By default, cluster control plane logs aren\'t exported to CloudWatch Logs. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/control-plane-logs.html">Amazon EKS cluster control plane logs</a> in the <i> <i>Amazon EKS User Guide</i> </i>.</p> <note> <p>CloudWatch Logs ingestion, archive storage, and data scanning rates apply to exported control plane logs. For more information, see <a href="http://aws.amazon.com/cloudwatch/pricing/">CloudWatch Pricing</a>.</p> </note>',
        }),
      ]),
    ),
    clientRequestToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateClusterConfigRequest' },
)

export type UpdateClusterConfigRequest = Static<typeof UpdateClusterConfigRequestSchema>

export const UpdateClusterVersionRequestSchema = Type.Object(
  {
    version: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The desired Kubernetes version following a successful update.' }),
    ]),
    clientRequestToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateClusterVersionRequest' },
)

export type UpdateClusterVersionRequest = Static<typeof UpdateClusterVersionRequestSchema>

export const UpdateLabelsPayloadSchema = Type.Object(
  {
    addOrUpdateLabels: Type.Optional(
      Type.Intersect([
        LabelsMapSchema,
        Type.Any({ description: 'Kubernetes labels to be added or updated.' }),
      ]),
    ),
    removeLabels: Type.Optional(
      Type.Intersect([
        LabelsKeyListSchema,
        Type.Any({ description: 'Kubernetes labels to be removed.' }),
      ]),
    ),
  },
  {
    ref: 'UpdateLabelsPayload',
    description: 'An object representing a Kubernetes label change for a managed node group.',
  },
)

export type UpdateLabelsPayload = Static<typeof UpdateLabelsPayloadSchema>

export const UpdateTaintsPayloadSchema = Type.Object(
  {
    addOrUpdateTaints: Type.Optional(
      Type.Intersect([
        TaintsListSchema,
        Type.Any({ description: 'Kubernetes taints to be added or updated.' }),
      ]),
    ),
    removeTaints: Type.Optional(
      Type.Intersect([TaintsListSchema, Type.Any({ description: 'Kubernetes taints to remove.' })]),
    ),
  },
  {
    ref: 'UpdateTaintsPayload',
    description:
      'An object representing the details of an update to a taints payload. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/node-taints-managed-node-groups.html">Node taints on managed node groups</a>.',
  },
)

export type UpdateTaintsPayload = Static<typeof UpdateTaintsPayloadSchema>

export const UpdateNodegroupConfigRequestSchema = Type.Object(
  {
    labels: Type.Optional(
      Type.Intersect([
        UpdateLabelsPayloadSchema,
        Type.Any({
          description:
            'The Kubernetes labels to be applied to the nodes in the node group after the update.',
        }),
      ]),
    ),
    taints: Type.Optional(
      Type.Intersect([
        UpdateTaintsPayloadSchema,
        Type.Any({
          description:
            'The Kubernetes taints to be applied to the nodes in the node group after the update. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/node-taints-managed-node-groups.html">Node taints on managed node groups</a>.',
        }),
      ]),
    ),
    scalingConfig: Type.Optional(
      Type.Intersect([
        NodegroupScalingConfigSchema,
        Type.Any({
          description:
            'The scaling configuration details for the Auto Scaling group after the update.',
        }),
      ]),
    ),
    updateConfig: Type.Optional(
      Type.Intersect([
        NodegroupUpdateConfigSchema,
        Type.Any({ description: 'The node group update configuration.' }),
      ]),
    ),
    clientRequestToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateNodegroupConfigRequest' },
)

export type UpdateNodegroupConfigRequest = Static<typeof UpdateNodegroupConfigRequestSchema>

export const UpdateNodegroupVersionRequestSchema = Type.Object(
  {
    version: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Kubernetes version to update to. If no version is specified, then the Kubernetes version of the node group does not change. You can specify the Kubernetes version of the cluster to update the node group to the latest AMI version of the cluster\'s Kubernetes version. If you specify <code>launchTemplate</code>, and your launch template uses a custom AMI, then don\'t specify <code>version</code>, or the node group update will fail. For more information about using launch templates with Amazon EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Launch template support</a> in the <i>Amazon EKS User Guide</i>.',
        }),
      ]),
    ),
    releaseVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The AMI version of the Amazon EKS optimized AMI to use for the update. By default, the latest available AMI version for the node group\'s Kubernetes version is used. For information about Linux versions, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-linux-ami-versions.html">Amazon EKS optimized Amazon Linux AMI versions</a> in the <i>Amazon EKS User Guide</i>. Amazon EKS managed node groups support the November 2022 and later releases of the Windows AMIs. For information about Windows versions, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-ami-versions-windows.html">Amazon EKS optimized Windows AMI versions</a> in the <i>Amazon EKS User Guide</i>.</p> <p>If you specify <code>launchTemplate</code>, and your launch template uses a custom AMI, then don\'t specify <code>releaseVersion</code>, or the node group update will fail. For more information about using launch templates with Amazon EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Launch template support</a> in the <i>Amazon EKS User Guide</i>.</p>',
        }),
      ]),
    ),
    launchTemplate: Type.Optional(
      Type.Intersect([
        LaunchTemplateSpecificationSchema,
        Type.Any({
          description:
            "An object representing a node group's launch template specification. You can only update a node group using a launch template if the node group was originally deployed with a launch template.",
        }),
      ]),
    ),
    force: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "Force the update if the existing node group's pods are unable to be drained due to a pod disruption budget issue. If an update fails because pods could not be drained, you can force the update after it fails to terminate the old node whether or not any pods are running on the node.",
        }),
      ]),
    ),
    clientRequestToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateNodegroupVersionRequest' },
)

export type UpdateNodegroupVersionRequest = Static<typeof UpdateNodegroupVersionRequestSchema>

export const LabelKeySchema = Type.String({ ref: 'labelKey', minLength: 1, maxLength: 63 })

export type LabelKey = Static<typeof LabelKeySchema>

export const RequiredClaimsKeySchema = Type.String({
  ref: 'requiredClaimsKey',
  minLength: 1,
  maxLength: 63,
})

export type RequiredClaimsKey = Static<typeof RequiredClaimsKeySchema>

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
