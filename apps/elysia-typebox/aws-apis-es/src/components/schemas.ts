import { t } from 'elysia'

export const OwnerIdSchema = t.String({ minLength: 12, maxLength: 12 })

export const DomainNameSchema = t.String({
  pattern: '[a-z][a-z0-9\\-]+',
  minLength: 3,
  maxLength: 28,
  description:
    'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
})

export const RegionSchema = t.String()

export const DomainInformationSchema = t.Object({
  OwnerId: t.Optional(OwnerIdSchema),
  DomainName: DomainNameSchema,
  Region: t.Optional(RegionSchema),
})

export const CrossClusterSearchConnectionIdSchema = t.String()

export const InboundCrossClusterSearchConnectionStatusCodeSchema = t.UnionEnum(
  ['PENDING_ACCEPTANCE', 'APPROVED', 'REJECTING', 'REJECTED', 'DELETING', 'DELETED'],
  { default: undefined },
)

export const CrossClusterSearchConnectionStatusMessageSchema = t.String()

export const InboundCrossClusterSearchConnectionStatusSchema = t.Object(
  {
    StatusCode: t.Optional(
      t.Intersect([InboundCrossClusterSearchConnectionStatusCodeSchema, t.Unknown()]),
    ),
    Message: t.Optional(
      t.Intersect([CrossClusterSearchConnectionStatusMessageSchema, t.Unknown()]),
    ),
  },
  { description: 'Specifies the coonection status of an inbound cross-cluster search connection.' },
)

export const InboundCrossClusterSearchConnectionSchema = t.Object(
  {
    SourceDomainInfo: t.Optional(t.Intersect([DomainInformationSchema, t.Unknown()])),
    DestinationDomainInfo: t.Optional(t.Intersect([DomainInformationSchema, t.Unknown()])),
    CrossClusterSearchConnectionId: t.Optional(
      t.Intersect([CrossClusterSearchConnectionIdSchema, t.Unknown()]),
    ),
    ConnectionStatus: t.Optional(
      t.Intersect([InboundCrossClusterSearchConnectionStatusSchema, t.Unknown()]),
    ),
  },
  { description: 'Specifies details of an inbound connection.' },
)

export const AcceptInboundCrossClusterSearchConnectionResponseSchema = t.Object(
  {
    CrossClusterSearchConnection: t.Optional(
      t.Intersect([InboundCrossClusterSearchConnectionSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'The result of a <code><a>AcceptInboundCrossClusterSearchConnection</a></code> operation. Contains details of accepted inbound connection.',
  },
)

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const LimitExceededExceptionSchema = t.Unknown()

export const DisabledOperationExceptionSchema = t.Unknown()

export const TagKeySchema = t.String({
  minLength: 1,
  maxLength: 128,
  description:
    'A string of length from 1 to 128 characters that specifies the key for a Tag. Tag keys must be unique for the Elasticsearch domain to which they are attached.',
})

export const TagValueSchema = t.String({
  minLength: 0,
  maxLength: 256,
  description:
    'A string of length from 0 to 256 characters that specifies the value for a Tag. Tag values can be null and do not have to be unique in a tag set.',
})

export const TagSchema = t.Object(
  {
    Key: t.Intersect([TagKeySchema, t.Unknown()]),
    Value: t.Intersect([TagValueSchema, t.Unknown()]),
  },
  { description: 'Specifies a key value pair for a resource tag.' },
)

export const BaseExceptionSchema = t.Unknown()

export const ValidationExceptionSchema = t.Unknown()

export const InternalExceptionSchema = t.Unknown()

export const PackageIDSchema = t.String()

export const PackageNameSchema = t.String({
  pattern: '[a-z][a-z0-9\\-]+',
  minLength: 3,
  maxLength: 28,
})

export const PackageTypeSchema = t.Literal('TXT-DICTIONARY')

export const LastUpdatedSchema = t.Date()

export const DomainPackageStatusSchema = t.UnionEnum(
  ['ASSOCIATING', 'ASSOCIATION_FAILED', 'ACTIVE', 'DISSOCIATING', 'DISSOCIATION_FAILED'],
  { default: undefined },
)

export const PackageVersionSchema = t.String()

export const ReferencePathSchema = t.String()

export const ErrorTypeSchema = t.String()

export const ErrorMessageSchema = t.String()

export const ErrorDetailsSchema = t.Object({
  ErrorType: t.Optional(ErrorTypeSchema),
  ErrorMessage: t.Optional(ErrorMessageSchema),
})

export const DomainPackageDetailsSchema = t.Object(
  {
    PackageID: t.Optional(t.Intersect([PackageIDSchema, t.Unknown()])),
    PackageName: t.Optional(t.Intersect([PackageNameSchema, t.Unknown()])),
    PackageType: t.Optional(t.Intersect([PackageTypeSchema, t.Unknown()])),
    LastUpdated: t.Optional(t.Intersect([LastUpdatedSchema, t.Unknown()])),
    DomainName: t.Optional(t.Intersect([DomainNameSchema, t.Unknown()])),
    DomainPackageStatus: t.Optional(t.Intersect([DomainPackageStatusSchema, t.Unknown()])),
    PackageVersion: t.Optional(PackageVersionSchema),
    ReferencePath: t.Optional(t.Intersect([ReferencePathSchema, t.Unknown()])),
    ErrorDetails: t.Optional(t.Intersect([ErrorDetailsSchema, t.Unknown()])),
  },
  { description: 'Information on a package that is associated with a domain.' },
)

export const AssociatePackageResponseSchema = t.Object(
  { DomainPackageDetails: t.Optional(t.Intersect([DomainPackageDetailsSchema, t.Unknown()])) },
  {
    description:
      ' Container for response returned by <code> <a>AssociatePackage</a> </code> operation. ',
  },
)

export const AccessDeniedExceptionSchema = t.Unknown()

export const ConflictExceptionSchema = t.Unknown()

export const PrincipalTypeSchema = t.UnionEnum(['AWS_ACCOUNT', 'AWS_SERVICE'], {
  description:
    'Specifies the type of AWS account permitted to manage VPC endpoints.: <ul> <li>AWS_ACCOUNT: Indicates that the account is owned by an AWS user.</li> <li>AWS_SERVICE: Indicates the the account is owned by an AWS service.</li> </ul> ',
  default: undefined,
})

export const StringSchema = t.String()

export const AuthorizedPrincipalSchema = t.Object(
  {
    PrincipalType: t.Optional(t.Intersect([PrincipalTypeSchema, t.Unknown()])),
    Principal: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Information about an account or service that has access to an Amazon OpenSearch Service domain through the use of an interface VPC endpoint.',
  },
)

export const AuthorizeVpcEndpointAccessResponseSchema = t.Object(
  { AuthorizedPrincipal: t.Intersect([AuthorizedPrincipalSchema, t.Unknown()]) },
  {
    description:
      'Container for response parameters to the <code><a>AuthorizeVpcEndpointAccess</a></code> operation. Contains the account ID and the type of the account being authorized to access the VPC endpoint.',
  },
)

export const BooleanSchema = t.Boolean()

export const DeploymentStatusSchema = t.UnionEnum(
  ['PENDING_UPDATE', 'IN_PROGRESS', 'COMPLETED', 'NOT_ELIGIBLE', 'ELIGIBLE'],
  { default: undefined },
)

export const DeploymentCloseDateTimeStampSchema = t.Date()

export const ServiceSoftwareOptionsSchema = t.Object(
  {
    CurrentVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NewVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    UpdateAvailable: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Cancellable: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    UpdateStatus: t.Optional(t.Intersect([DeploymentStatusSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AutomatedUpdateDate: t.Optional(t.Intersect([DeploymentCloseDateTimeStampSchema, t.Unknown()])),
    OptionalDeployment: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'The current options of an Elasticsearch domain service software options.' },
)

export const CancelElasticsearchServiceSoftwareUpdateResponseSchema = t.Object(
  { ServiceSoftwareOptions: t.Optional(t.Intersect([ServiceSoftwareOptionsSchema, t.Unknown()])) },
  {
    description:
      'The result of a <code>CancelElasticsearchServiceSoftwareUpdate</code> operation. Contains the status of the update.',
  },
)

export const DomainIdSchema = t.String({
  minLength: 1,
  maxLength: 64,
  description: 'Unique identifier for an Elasticsearch domain.',
})

export const ARNSchema = t.String({
  description:
    'The Amazon Resource Name (ARN) of the Elasticsearch domain. See <a href="http://docs.aws.amazon.com/IAM/latest/UserGuide/index.html?Using_Identifiers.html" target="_blank">Identifiers for IAM Entities</a> in <i>Using AWS Identity and Access Management</i> for more information.',
})

export const ServiceUrlSchema = t.String({
  description:
    'The endpoint to which service requests are submitted. For example, <code>search-imdb-movies-oopcnjfn6ugofer3zx5iadxxca.eu-west-1.es.amazonaws.com</code> or <code>doc-imdb-movies-oopcnjfn6ugofer3zx5iadxxca.eu-west-1.es.amazonaws.com</code>.',
})

export const EndpointsMapSchema = t.Record(t.String(), ServiceUrlSchema)

export const ElasticsearchVersionStringSchema = t.String({
  pattern: '^[0-9]{1}\\.[0-9]{1,2}$|^OpenSearch_[0-9]{1,2}\\.[0-9]{1,2}$',
})

export const ESPartitionInstanceTypeSchema = t.UnionEnum(
  [
    'm3.medium.elasticsearch',
    'm3.large.elasticsearch',
    'm3.xlarge.elasticsearch',
    'm3.2xlarge.elasticsearch',
    'm4.large.elasticsearch',
    'm4.xlarge.elasticsearch',
    'm4.2xlarge.elasticsearch',
    'm4.4xlarge.elasticsearch',
    'm4.10xlarge.elasticsearch',
    'm5.large.elasticsearch',
    'm5.xlarge.elasticsearch',
    'm5.2xlarge.elasticsearch',
    'm5.4xlarge.elasticsearch',
    'm5.12xlarge.elasticsearch',
    'r5.large.elasticsearch',
    'r5.xlarge.elasticsearch',
    'r5.2xlarge.elasticsearch',
    'r5.4xlarge.elasticsearch',
    'r5.12xlarge.elasticsearch',
    'c5.large.elasticsearch',
    'c5.xlarge.elasticsearch',
    'c5.2xlarge.elasticsearch',
    'c5.4xlarge.elasticsearch',
    'c5.9xlarge.elasticsearch',
    'c5.18xlarge.elasticsearch',
    'ultrawarm1.medium.elasticsearch',
    'ultrawarm1.large.elasticsearch',
    't2.micro.elasticsearch',
    't2.small.elasticsearch',
    't2.medium.elasticsearch',
    'r3.large.elasticsearch',
    'r3.xlarge.elasticsearch',
    'r3.2xlarge.elasticsearch',
    'r3.4xlarge.elasticsearch',
    'r3.8xlarge.elasticsearch',
    'i2.xlarge.elasticsearch',
    'i2.2xlarge.elasticsearch',
    'd2.xlarge.elasticsearch',
    'd2.2xlarge.elasticsearch',
    'd2.4xlarge.elasticsearch',
    'd2.8xlarge.elasticsearch',
    'c4.large.elasticsearch',
    'c4.xlarge.elasticsearch',
    'c4.2xlarge.elasticsearch',
    'c4.4xlarge.elasticsearch',
    'c4.8xlarge.elasticsearch',
    'r4.large.elasticsearch',
    'r4.xlarge.elasticsearch',
    'r4.2xlarge.elasticsearch',
    'r4.4xlarge.elasticsearch',
    'r4.8xlarge.elasticsearch',
    'r4.16xlarge.elasticsearch',
    'i3.large.elasticsearch',
    'i3.xlarge.elasticsearch',
    'i3.2xlarge.elasticsearch',
    'i3.4xlarge.elasticsearch',
    'i3.8xlarge.elasticsearch',
    'i3.16xlarge.elasticsearch',
  ],
  { default: undefined },
)

export const IntegerClassSchema = t.Integer({ maximum: 9007199254740991 })

export const ZoneAwarenessConfigSchema = t.Object(
  { AvailabilityZoneCount: t.Optional(t.Intersect([IntegerClassSchema, t.Unknown()])) },
  {
    description:
      'Specifies the zone awareness configuration for the domain cluster, such as the number of availability zones.',
  },
)

export const ESWarmPartitionInstanceTypeSchema = t.UnionEnum(
  ['ultrawarm1.medium.elasticsearch', 'ultrawarm1.large.elasticsearch'],
  { default: undefined },
)

export const ColdStorageOptionsSchema = t.Object(
  { Enabled: t.Intersect([BooleanSchema, t.Unknown()]) },
  { description: 'Specifies the configuration for cold storage options such as enabled' },
)

export const ElasticsearchClusterConfigSchema = t.Object(
  {
    InstanceType: t.Optional(t.Intersect([ESPartitionInstanceTypeSchema, t.Unknown()])),
    InstanceCount: t.Optional(t.Intersect([IntegerClassSchema, t.Unknown()])),
    DedicatedMasterEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ZoneAwarenessEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ZoneAwarenessConfig: t.Optional(t.Intersect([ZoneAwarenessConfigSchema, t.Unknown()])),
    DedicatedMasterType: t.Optional(t.Intersect([ESPartitionInstanceTypeSchema, t.Unknown()])),
    DedicatedMasterCount: t.Optional(t.Intersect([IntegerClassSchema, t.Unknown()])),
    WarmEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    WarmType: t.Optional(t.Intersect([ESWarmPartitionInstanceTypeSchema, t.Unknown()])),
    WarmCount: t.Optional(t.Intersect([IntegerClassSchema, t.Unknown()])),
    ColdStorageOptions: t.Optional(t.Intersect([ColdStorageOptionsSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies the configuration for the domain cluster, such as the type and number of instances.',
  },
)

export const VolumeTypeSchema = t.UnionEnum(['standard', 'gp2', 'io1', 'gp3'], {
  description:
    ' The type of EBS volume, standard, gp2, gp3 or io1. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-ebs" target="_blank">Configuring EBS-based Storage</a>for more information.',
  default: undefined,
})

export const EBSOptionsSchema = t.Object(
  {
    EBSEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    VolumeType: t.Optional(t.Intersect([VolumeTypeSchema, t.Unknown()])),
    VolumeSize: t.Optional(t.Intersect([IntegerClassSchema, t.Unknown()])),
    Iops: t.Optional(t.Intersect([IntegerClassSchema, t.Unknown()])),
    Throughput: t.Optional(t.Intersect([IntegerClassSchema, t.Unknown()])),
  },
  {
    description:
      'Options to enable, disable, and specify the properties of EBS storage volumes. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-ebs" target="_blank"> Configuring EBS-based Storage</a>.',
  },
)

export const PolicyDocumentSchema = t.String({
  description:
    'Access policy rules for an Elasticsearch domain service endpoints. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-access-policies" target="_blank">Configuring Access Policies</a> in the <i>Amazon Elasticsearch Service Developer Guide</i>. The maximum size of a policy document is 100 KB.',
})

export const SnapshotOptionsSchema = t.Object(
  { AutomatedSnapshotStartHour: t.Optional(t.Intersect([IntegerClassSchema, t.Unknown()])) },
  {
    description:
      'Specifies the time, in UTC format, when the service takes a daily automated snapshot of the specified Elasticsearch domain. Default value is <code>0</code> hours.',
  },
)

export const StringListSchema = t.Array(StringSchema)

export const VPCDerivedInfoSchema = t.Object(
  {
    VPCId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SubnetIds: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    AvailabilityZones: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    SecurityGroupIds: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
  },
  {
    description:
      'Options to specify the subnets and security groups for VPC endpoint. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-vpc.html" target="_blank"> VPC Endpoints for Amazon Elasticsearch Service Domains</a>.',
  },
)

export const UserPoolIdSchema = t.String({
  pattern: '[\\w-]+_[0-9a-zA-Z]+',
  minLength: 1,
  maxLength: 55,
})

export const IdentityPoolIdSchema = t.String({
  pattern: '[\\w-]+:[0-9a-f-]+',
  minLength: 1,
  maxLength: 55,
})

export const RoleArnSchema = t.String({ minLength: 20, maxLength: 2048 })

export const CognitoOptionsSchema = t.Object(
  {
    Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    UserPoolId: t.Optional(t.Intersect([UserPoolIdSchema, t.Unknown()])),
    IdentityPoolId: t.Optional(t.Intersect([IdentityPoolIdSchema, t.Unknown()])),
    RoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
  },
  {
    description:
      'Options to specify the Cognito user and identity pools for Kibana authentication. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-cognito-auth.html" target="_blank">Amazon Cognito Authentication for Kibana</a>.',
  },
)

export const KmsKeyIdSchema = t.String({ minLength: 1, maxLength: 500 })

export const EncryptionAtRestOptionsSchema = t.Object(
  {
    Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    KmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
  },
  { description: 'Specifies the Encryption At Rest Options.' },
)

export const NodeToNodeEncryptionOptionsSchema = t.Object(
  { Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
  { description: 'Specifies the node-to-node encryption options.' },
)

export const AdvancedOptionsSchema = t.Record(t.String(), StringSchema, {
  description:
    '<p> Exposes select native Elasticsearch configuration values from <code>elasticsearch.yml</code>. Currently, the following advanced options are available:</p> <ul> <li>Option to allow references to indices in an HTTP request body. Must be <code>false</code> when configuring access to individual sub-resources. By default, the value is <code>true</code>. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-advanced-options" target="_blank">Configuration Advanced Options</a> for more information.</li> <li>Option to specify the percentage of heap space that is allocated to field data. By default, this setting is unbounded.</li> </ul> <p>For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-advanced-options">Configuring Advanced Options</a>.</p>',
})

export const CloudWatchLogsLogGroupArnSchema = t.String({
  description: 'ARN of the Cloudwatch log group to which log needs to be published.',
})

export const LogPublishingOptionSchema = t.Object(
  {
    CloudWatchLogsLogGroupArn: t.Optional(CloudWatchLogsLogGroupArnSchema),
    Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      'Log Publishing option that is set for given domain. <br/>Attributes and their details: <ul> <li>CloudWatchLogsLogGroupArn: ARN of the Cloudwatch log group to which log needs to be published.</li> <li>Enabled: Whether the log publishing for given log type is enabled or not</li> </ul> ',
  },
)

export const LogPublishingOptionsSchema = t.Record(t.String(), LogPublishingOptionSchema)

export const TLSSecurityPolicySchema = t.UnionEnum(
  ['Policy-Min-TLS-1-0-2019-07', 'Policy-Min-TLS-1-2-2019-07'],
  { default: undefined },
)

export const DomainNameFqdnSchema = t.String({
  pattern: '^(((?!-)[A-Za-z0-9-]{0,62}[A-Za-z0-9])\\.)+((?!-)[A-Za-z0-9-]{1,62}[A-Za-z0-9])$',
  minLength: 1,
  maxLength: 255,
})

export const DomainEndpointOptionsSchema = t.Object(
  {
    EnforceHTTPS: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    TLSSecurityPolicy: t.Optional(t.Intersect([TLSSecurityPolicySchema, t.Unknown()])),
    CustomEndpointEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    CustomEndpoint: t.Optional(t.Intersect([DomainNameFqdnSchema, t.Unknown()])),
    CustomEndpointCertificateArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
  },
  { description: 'Options to configure endpoint for the Elasticsearch domain.' },
)

export const SAMLMetadataSchema = t.String({ minLength: 1, maxLength: 1048576 })

export const SAMLEntityIdSchema = t.String({ minLength: 8, maxLength: 512 })

export const SAMLIdpSchema = t.Object(
  {
    MetadataContent: t.Intersect([SAMLMetadataSchema, t.Unknown()]),
    EntityId: t.Intersect([SAMLEntityIdSchema, t.Unknown()]),
  },
  { description: "Specifies the SAML Identity Provider's information." },
)

export const SAMLOptionsOutputSchema = t.Object(
  {
    Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Idp: t.Optional(t.Intersect([SAMLIdpSchema, t.Unknown()])),
    SubjectKey: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RolesKey: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SessionTimeoutMinutes: t.Optional(t.Intersect([IntegerClassSchema, t.Unknown()])),
  },
  { description: 'Describes the SAML application configured for the domain.' },
)

export const DisableTimestampSchema = t.Date()

export const AdvancedSecurityOptionsSchema = t.Object(
  {
    Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    InternalUserDatabaseEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    SAMLOptions: t.Optional(t.Intersect([SAMLOptionsOutputSchema, t.Unknown()])),
    AnonymousAuthDisableDate: t.Optional(t.Intersect([DisableTimestampSchema, t.Unknown()])),
    AnonymousAuthEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies the advanced security configuration: whether advanced security is enabled, whether the internal database option is enabled.',
  },
)

export const AutoTuneStateSchema = t.UnionEnum(
  [
    'ENABLED',
    'DISABLED',
    'ENABLE_IN_PROGRESS',
    'DISABLE_IN_PROGRESS',
    'DISABLED_AND_ROLLBACK_SCHEDULED',
    'DISABLED_AND_ROLLBACK_IN_PROGRESS',
    'DISABLED_AND_ROLLBACK_COMPLETE',
    'DISABLED_AND_ROLLBACK_ERROR',
    'ERROR',
  ],
  {
    description:
      'Specifies the Auto-Tune state for the Elasticsearch domain. For valid states see the <a href="https://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/auto-tune.html" target="_blank">Developer Guide</a>.',
    default: undefined,
  },
)

export const AutoTuneOptionsOutputSchema = t.Object(
  {
    State: t.Optional(t.Intersect([AutoTuneStateSchema, t.Unknown()])),
    ErrorMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies the Auto-Tune options: the Auto-Tune desired state for the domain and list of maintenance schedules.',
  },
)

export const GUIDSchema = t.String({
  pattern: '\\p{XDigit}{8}-\\p{XDigit}{4}-\\p{XDigit}{4}-\\p{XDigit}{4}-\\p{XDigit}{12}',
})

export const MessageSchema = t.String({ minLength: 0, maxLength: 1024 })

export const ChangeProgressDetailsSchema = t.Object(
  {
    ChangeId: t.Optional(t.Intersect([GUIDSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([MessageSchema, t.Unknown()])),
  },
  { description: 'Specifies change details of the domain configuration change.' },
)

export const ElasticsearchDomainStatusSchema = t.Object(
  {
    DomainId: t.Intersect([DomainIdSchema, t.Unknown()]),
    DomainName: t.Intersect([DomainNameSchema, t.Unknown()]),
    ARN: t.Intersect([ARNSchema, t.Unknown()]),
    Created: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Deleted: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Endpoint: t.Optional(t.Intersect([ServiceUrlSchema, t.Unknown()])),
    Endpoints: t.Optional(t.Intersect([EndpointsMapSchema, t.Unknown()])),
    Processing: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    UpgradeProcessing: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ElasticsearchVersion: t.Optional(ElasticsearchVersionStringSchema),
    ElasticsearchClusterConfig: t.Intersect([ElasticsearchClusterConfigSchema, t.Unknown()]),
    EBSOptions: t.Optional(t.Intersect([EBSOptionsSchema, t.Unknown()])),
    AccessPolicies: t.Optional(t.Intersect([PolicyDocumentSchema, t.Unknown()])),
    SnapshotOptions: t.Optional(t.Intersect([SnapshotOptionsSchema, t.Unknown()])),
    VPCOptions: t.Optional(t.Intersect([VPCDerivedInfoSchema, t.Unknown()])),
    CognitoOptions: t.Optional(t.Intersect([CognitoOptionsSchema, t.Unknown()])),
    EncryptionAtRestOptions: t.Optional(t.Intersect([EncryptionAtRestOptionsSchema, t.Unknown()])),
    NodeToNodeEncryptionOptions: t.Optional(
      t.Intersect([NodeToNodeEncryptionOptionsSchema, t.Unknown()]),
    ),
    AdvancedOptions: t.Optional(t.Intersect([AdvancedOptionsSchema, t.Unknown()])),
    LogPublishingOptions: t.Optional(t.Intersect([LogPublishingOptionsSchema, t.Unknown()])),
    ServiceSoftwareOptions: t.Optional(t.Intersect([ServiceSoftwareOptionsSchema, t.Unknown()])),
    DomainEndpointOptions: t.Optional(t.Intersect([DomainEndpointOptionsSchema, t.Unknown()])),
    AdvancedSecurityOptions: t.Optional(t.Intersect([AdvancedSecurityOptionsSchema, t.Unknown()])),
    AutoTuneOptions: t.Optional(t.Intersect([AutoTuneOptionsOutputSchema, t.Unknown()])),
    ChangeProgressDetails: t.Optional(t.Intersect([ChangeProgressDetailsSchema, t.Unknown()])),
  },
  { description: 'The current status of an Elasticsearch domain.' },
)

export const CreateElasticsearchDomainResponseSchema = t.Object(
  { DomainStatus: t.Optional(t.Intersect([ElasticsearchDomainStatusSchema, t.Unknown()])) },
  {
    description:
      'The result of a <code>CreateElasticsearchDomain</code> operation. Contains the status of the newly created Elasticsearch domain.',
  },
)

export const UsernameSchema = t.String({ minLength: 1 })

export const PasswordSchema = t.String({ minLength: 8 })

export const MasterUserOptionsSchema = t.Object(
  {
    MasterUserARN: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
    MasterUserName: t.Optional(t.Intersect([UsernameSchema, t.Unknown()])),
    MasterUserPassword: t.Optional(t.Intersect([PasswordSchema, t.Unknown()])),
  },
  { description: 'Credentials for the master user: username and password, ARN, or both.' },
)

export const BackendRoleSchema = t.String({ minLength: 1, maxLength: 256 })

export const SAMLOptionsInputSchema = t.Object(
  {
    Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Idp: t.Optional(t.Intersect([SAMLIdpSchema, t.Unknown()])),
    MasterUserName: t.Optional(t.Intersect([UsernameSchema, t.Unknown()])),
    MasterBackendRole: t.Optional(t.Intersect([BackendRoleSchema, t.Unknown()])),
    SubjectKey: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RolesKey: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SessionTimeoutMinutes: t.Optional(t.Intersect([IntegerClassSchema, t.Unknown()])),
  },
  { description: 'Specifies the SAML application configuration for the domain.' },
)

export const AutoTuneDesiredStateSchema = t.UnionEnum(['ENABLED', 'DISABLED'], {
  description: 'Specifies the Auto-Tune desired state. Valid values are ENABLED, DISABLED.',
  default: undefined,
})

export const StartAtSchema = t.Date()

export const DurationValueSchema = t.Integer({
  minimum: 1,
  maximum: 24,
  description:
    ' Integer to specify the value of a maintenance schedule duration. See the <a href="https://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/auto-tune.html" target="_blank">Developer Guide</a> for more information.',
})

export const TimeUnitSchema = t.Literal('HOURS', {
  description:
    'Specifies the unit of a maintenance schedule duration. Valid value is HOUR. See the <a href="https://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/auto-tune.html" target="_blank">Developer Guide</a> for more information.',
})

export const DurationSchema = t.Object(
  {
    Value: t.Optional(t.Intersect([DurationValueSchema, t.Unknown()])),
    Unit: t.Optional(t.Intersect([TimeUnitSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies maintenance schedule duration: duration value and duration unit. See the <a href="https://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/auto-tune.html" target="_blank">Developer Guide</a> for more information.',
  },
)

export const AutoTuneMaintenanceScheduleSchema = t.Object(
  {
    StartAt: t.Optional(t.Intersect([StartAtSchema, t.Unknown()])),
    Duration: t.Optional(t.Intersect([DurationSchema, t.Unknown()])),
    CronExpressionForRecurrence: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies Auto-Tune maitenance schedule. See the <a href="https://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/auto-tune.html" target="_blank">Developer Guide</a> for more information.',
  },
)

export const AutoTuneMaintenanceScheduleListSchema = t.Array(AutoTuneMaintenanceScheduleSchema, {
  maxItems: 100,
})

export const InvalidTypeExceptionSchema = t.Unknown()

export const ResourceAlreadyExistsExceptionSchema = t.Unknown()

export const ConnectionAliasSchema = t.String({ maxLength: 20 })

export const OutboundCrossClusterSearchConnectionStatusCodeSchema = t.UnionEnum(
  [
    'PENDING_ACCEPTANCE',
    'VALIDATING',
    'VALIDATION_FAILED',
    'PROVISIONING',
    'ACTIVE',
    'REJECTED',
    'DELETING',
    'DELETED',
  ],
  { default: undefined },
)

export const OutboundCrossClusterSearchConnectionStatusSchema = t.Object(
  {
    StatusCode: t.Optional(
      t.Intersect([OutboundCrossClusterSearchConnectionStatusCodeSchema, t.Unknown()]),
    ),
    Message: t.Optional(
      t.Intersect([CrossClusterSearchConnectionStatusMessageSchema, t.Unknown()]),
    ),
  },
  {
    description: 'Specifies the connection status of an outbound cross-cluster search connection.',
  },
)

export const CreateOutboundCrossClusterSearchConnectionResponseSchema = t.Object(
  {
    SourceDomainInfo: t.Optional(t.Intersect([DomainInformationSchema, t.Unknown()])),
    DestinationDomainInfo: t.Optional(t.Intersect([DomainInformationSchema, t.Unknown()])),
    ConnectionAlias: t.Optional(t.Intersect([ConnectionAliasSchema, t.Unknown()])),
    ConnectionStatus: t.Optional(
      t.Intersect([OutboundCrossClusterSearchConnectionStatusSchema, t.Unknown()]),
    ),
    CrossClusterSearchConnectionId: t.Optional(
      t.Intersect([CrossClusterSearchConnectionIdSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'The result of a <code><a>CreateOutboundCrossClusterSearchConnection</a></code> request. Contains the details of the newly created cross-cluster search connection.',
  },
)

export const PackageDescriptionSchema = t.String({ maxLength: 1024 })

export const PackageStatusSchema = t.UnionEnum(
  [
    'COPYING',
    'COPY_FAILED',
    'VALIDATING',
    'VALIDATION_FAILED',
    'AVAILABLE',
    'DELETING',
    'DELETED',
    'DELETE_FAILED',
  ],
  { default: undefined },
)

export const CreatedAtSchema = t.Date()

export const PackageDetailsSchema = t.Object(
  {
    PackageID: t.Optional(t.Intersect([PackageIDSchema, t.Unknown()])),
    PackageName: t.Optional(t.Intersect([PackageNameSchema, t.Unknown()])),
    PackageType: t.Optional(t.Intersect([PackageTypeSchema, t.Unknown()])),
    PackageDescription: t.Optional(t.Intersect([PackageDescriptionSchema, t.Unknown()])),
    PackageStatus: t.Optional(t.Intersect([PackageStatusSchema, t.Unknown()])),
    CreatedAt: t.Optional(t.Intersect([CreatedAtSchema, t.Unknown()])),
    LastUpdatedAt: t.Optional(LastUpdatedSchema),
    AvailablePackageVersion: t.Optional(PackageVersionSchema),
    ErrorDetails: t.Optional(t.Intersect([ErrorDetailsSchema, t.Unknown()])),
  },
  { description: 'Basic information about a package.' },
)

export const CreatePackageResponseSchema = t.Object(
  { PackageDetails: t.Optional(t.Intersect([PackageDetailsSchema, t.Unknown()])) },
  {
    description:
      ' Container for response returned by <code> <a>CreatePackage</a> </code> operation. ',
  },
)

export const S3BucketNameSchema = t.String({ minLength: 3, maxLength: 63 })

export const S3KeySchema = t.String()

export const VpcEndpointIdSchema = t.String({
  pattern: '^aos-[a-zA-Z0-9]*$',
  minLength: 5,
  maxLength: 256,
})

export const AWSAccountSchema = t.String({ pattern: '^[0-9]+$' })

export const DomainArnSchema = t.String({
  pattern: 'arn:aws[a-z\\-]*:[a-z]+:[a-z0-9\\-]+:[0-9]+:domain\\/[a-z0-9\\-]+',
  minLength: 1,
  maxLength: 512,
})

export const VpcEndpointStatusSchema = t.UnionEnum(
  ['CREATING', 'CREATE_FAILED', 'ACTIVE', 'UPDATING', 'UPDATE_FAILED', 'DELETING', 'DELETE_FAILED'],
  {
    description:
      'Specifies the current status of the VPC endpoint: <ul> <li>CREATING: Indicates that the VPC endpoint is currently being created.</li> <li>CREATE_FAILED: Indicates that the VPC endpoint creation failed.</li> <li>ACTIVE: Indicates that the VPC endpoint is currently active.</li> <li>UPDATING: Indicates that the VPC endpoint is currently being updated.</li> <li>UPDATE_FAILED: Indicates that the VPC endpoint update failed.</li> <li>DELETING: Indicates that the VPC endpoint is currently being deleted.</li> <li>DELETE_FAILED: Indicates that the VPC endpoint deletion failed.</li> </ul> ',
    default: undefined,
  },
)

export const EndpointSchema = t.String({ pattern: '^[A-Za-z0-9\\-\\.]+$' })

export const VpcEndpointSchema = t.Object(
  {
    VpcEndpointId: t.Optional(t.Intersect([VpcEndpointIdSchema, t.Unknown()])),
    VpcEndpointOwner: t.Optional(t.Intersect([AWSAccountSchema, t.Unknown()])),
    DomainArn: t.Optional(t.Intersect([DomainArnSchema, t.Unknown()])),
    VpcOptions: t.Optional(t.Intersect([VPCDerivedInfoSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([VpcEndpointStatusSchema, t.Unknown()])),
    Endpoint: t.Optional(t.Intersect([EndpointSchema, t.Unknown()])),
  },
  {
    description:
      'The connection endpoint for connecting to an Amazon OpenSearch Service domain through a proxy.',
  },
)

export const CreateVpcEndpointResponseSchema = t.Object(
  { VpcEndpoint: t.Intersect([VpcEndpointSchema, t.Unknown()]) },
  {
    description:
      'Container for response parameters to the <code><a>CreateVpcEndpoint</a></code> operation. Contains the configuration and status of the VPC Endpoint being created.',
  },
)

export const DeleteElasticsearchDomainResponseSchema = t.Object(
  { DomainStatus: t.Optional(t.Intersect([ElasticsearchDomainStatusSchema, t.Unknown()])) },
  {
    description:
      'The result of a <code>DeleteElasticsearchDomain</code> request. Contains the status of the pending deletion, or no status if the domain and all of its resources have been deleted.',
  },
)

export const DeleteInboundCrossClusterSearchConnectionResponseSchema = t.Object(
  {
    CrossClusterSearchConnection: t.Optional(
      t.Intersect([InboundCrossClusterSearchConnectionSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'The result of a <code><a>DeleteInboundCrossClusterSearchConnection</a></code> operation. Contains details of deleted inbound connection.',
  },
)

export const OutboundCrossClusterSearchConnectionSchema = t.Object(
  {
    SourceDomainInfo: t.Optional(t.Intersect([DomainInformationSchema, t.Unknown()])),
    DestinationDomainInfo: t.Optional(t.Intersect([DomainInformationSchema, t.Unknown()])),
    CrossClusterSearchConnectionId: t.Optional(
      t.Intersect([CrossClusterSearchConnectionIdSchema, t.Unknown()]),
    ),
    ConnectionAlias: t.Optional(t.Intersect([ConnectionAliasSchema, t.Unknown()])),
    ConnectionStatus: t.Optional(
      t.Intersect([OutboundCrossClusterSearchConnectionStatusSchema, t.Unknown()]),
    ),
  },
  { description: 'Specifies details of an outbound connection.' },
)

export const DeleteOutboundCrossClusterSearchConnectionResponseSchema = t.Object(
  {
    CrossClusterSearchConnection: t.Optional(
      t.Intersect([OutboundCrossClusterSearchConnectionSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'The result of a <code><a>DeleteOutboundCrossClusterSearchConnection</a></code> operation. Contains details of deleted outbound connection.',
  },
)

export const DeletePackageResponseSchema = t.Object(
  { PackageDetails: t.Optional(t.Intersect([PackageDetailsSchema, t.Unknown()])) },
  {
    description:
      ' Container for response parameters to <code> <a>DeletePackage</a> </code> operation. ',
  },
)

export const VpcEndpointSummarySchema = t.Object(
  {
    VpcEndpointId: t.Optional(t.Intersect([VpcEndpointIdSchema, t.Unknown()])),
    VpcEndpointOwner: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DomainArn: t.Optional(t.Intersect([DomainArnSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([VpcEndpointStatusSchema, t.Unknown()])),
  },
  { description: 'Summary information for an Amazon OpenSearch Service-managed VPC endpoint.' },
)

export const DeleteVpcEndpointResponseSchema = t.Object(
  { VpcEndpointSummary: t.Intersect([VpcEndpointSummarySchema, t.Unknown()]) },
  {
    description:
      'Container for response parameters to the <code><a>DeleteVpcEndpoint</a></code> operation. Contains the summarized detail of the VPC Endpoint being deleted.',
  },
)

export const AutoTuneTypeSchema = t.Literal('SCHEDULED_ACTION', {
  description: 'Specifies Auto-Tune type. Valid value is SCHEDULED_ACTION. ',
})

export const AutoTuneDateSchema = t.Date({
  description: 'Specifies timestamp for the Auto-Tune action scheduled for the domain. ',
})

export const ScheduledAutoTuneActionTypeSchema = t.UnionEnum(
  ['JVM_HEAP_SIZE_TUNING', 'JVM_YOUNG_GEN_TUNING'],
  {
    description:
      'Specifies Auto-Tune action type. Valid values are JVM_HEAP_SIZE_TUNING and JVM_YOUNG_GEN_TUNING. ',
    default: undefined,
  },
)

export const ScheduledAutoTuneDescriptionSchema = t.String({
  description: 'Specifies Auto-Tune action description. ',
})

export const ScheduledAutoTuneSeverityTypeSchema = t.UnionEnum(['LOW', 'MEDIUM', 'HIGH'], {
  description: 'Specifies Auto-Tune action severity. Valid values are LOW, MEDIUM and HIGH. ',
  default: undefined,
})

export const ScheduledAutoTuneDetailsSchema = t.Object(
  {
    Date: t.Optional(t.Intersect([AutoTuneDateSchema, t.Unknown()])),
    ActionType: t.Optional(t.Intersect([ScheduledAutoTuneActionTypeSchema, t.Unknown()])),
    Action: t.Optional(t.Intersect([ScheduledAutoTuneDescriptionSchema, t.Unknown()])),
    Severity: t.Optional(t.Intersect([ScheduledAutoTuneSeverityTypeSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies details of the scheduled Auto-Tune action. See the <a href="https://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/auto-tune.html" target="_blank">Developer Guide</a> for more information. ',
  },
)

export const AutoTuneDetailsSchema = t.Object(
  { ScheduledAutoTuneDetails: t.Optional(ScheduledAutoTuneDetailsSchema) },
  {
    description:
      'Specifies details of the Auto-Tune action. See the <a href="https://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/auto-tune.html" target="_blank">Developer Guide</a> for more information. ',
  },
)

export const AutoTuneSchema = t.Object(
  {
    AutoTuneType: t.Optional(t.Intersect([AutoTuneTypeSchema, t.Unknown()])),
    AutoTuneDetails: t.Optional(t.Intersect([AutoTuneDetailsSchema, t.Unknown()])),
  },
  { description: 'Specifies Auto-Tune type and Auto-Tune action details. ' },
)

export const AutoTuneListSchema = t.Array(AutoTuneSchema)

export const NextTokenSchema = t.String({
  description:
    ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
})

export const DescribeDomainAutoTunesResponseSchema = t.Object(
  {
    AutoTunes: t.Optional(t.Intersect([AutoTuneListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  {
    description:
      'The result of <code>DescribeDomainAutoTunes</code> request. See the <a href="https://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/auto-tune.html" target="_blank">Developer Guide</a> for more information. ',
  },
)

export const UpdateTimestampSchema = t.Date()

export const OverallChangeStatusSchema = t.UnionEnum(
  ['PENDING', 'PROCESSING', 'COMPLETED', 'FAILED'],
  {
    description: 'The overall status value of the domain configuration change.',
    default: undefined,
  },
)

export const TotalNumberOfStagesSchema = t.Integer({ maximum: 9007199254740991 })

export const ChangeProgressStageNameSchema = t.String({ minLength: 1, maxLength: 64 })

export const ChangeProgressStageStatusSchema = t.String({ minLength: 1, maxLength: 256 })

export const DescriptionSchema = t.String()

export const ChangeProgressStageSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([ChangeProgressStageNameSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([ChangeProgressStageStatusSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    LastUpdated: t.Optional(t.Intersect([LastUpdatedSchema, t.Unknown()])),
  },
  { description: 'A progress stage details of a specific domain configuration change.' },
)

export const ChangeProgressStageListSchema = t.Array(ChangeProgressStageSchema, {
  description: 'The list of progress stages of a specific domain configuration change.',
})

export const ChangeProgressStatusDetailsSchema = t.Object(
  {
    ChangeId: t.Optional(t.Intersect([GUIDSchema, t.Unknown()])),
    StartTime: t.Optional(t.Intersect([UpdateTimestampSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([OverallChangeStatusSchema, t.Unknown()])),
    PendingProperties: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    CompletedProperties: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    TotalNumberOfStages: t.Optional(t.Intersect([TotalNumberOfStagesSchema, t.Unknown()])),
    ChangeProgressStages: t.Optional(t.Intersect([ChangeProgressStageListSchema, t.Unknown()])),
  },
  { description: 'The progress details of a specific domain configuration change.' },
)

export const DescribeDomainChangeProgressResponseSchema = t.Object(
  {
    ChangeProgressStatus: t.Optional(t.Intersect([ChangeProgressStatusDetailsSchema, t.Unknown()])),
  },
  {
    description:
      'The result of a <code>DescribeDomainChangeProgress</code> request. Contains the progress information of the requested domain change. ',
  },
)

export const DescribeElasticsearchDomainResponseSchema = t.Object(
  { DomainStatus: t.Intersect([ElasticsearchDomainStatusSchema, t.Unknown()]) },
  {
    description:
      'The result of a <code>DescribeElasticsearchDomain</code> request. Contains the status of the domain specified in the request.',
  },
)

export const UIntValueSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const OptionStateSchema = t.UnionEnum(['RequiresIndexDocuments', 'Processing', 'Active'], {
  description:
    '<p>The state of a requested change. One of the following:</p> <ul> <li>Processing: The request change is still in-process.</li> <li>Active: The request change is processed and deployed to the Elasticsearch domain.</li> </ul>',
  default: undefined,
})

export const OptionStatusSchema = t.Object(
  {
    CreationDate: t.Intersect([UpdateTimestampSchema, t.Unknown()]),
    UpdateDate: t.Intersect([UpdateTimestampSchema, t.Unknown()]),
    UpdateVersion: t.Optional(t.Intersect([UIntValueSchema, t.Unknown()])),
    State: t.Intersect([OptionStateSchema, t.Unknown()]),
    PendingDeletion: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'Provides the current status of the entity.' },
)

export const ElasticsearchVersionStatusSchema = t.Object(
  {
    Options: t.Intersect([ElasticsearchVersionStringSchema, t.Unknown()]),
    Status: t.Intersect([OptionStatusSchema, t.Unknown()]),
  },
  {
    description:
      ' Status of the Elasticsearch version options for the specified Elasticsearch domain.',
  },
)

export const ElasticsearchClusterConfigStatusSchema = t.Object(
  {
    Options: t.Intersect([ElasticsearchClusterConfigSchema, t.Unknown()]),
    Status: t.Intersect([OptionStatusSchema, t.Unknown()]),
  },
  { description: ' Specifies the configuration status for the specified Elasticsearch domain.' },
)

export const EBSOptionsStatusSchema = t.Object(
  {
    Options: t.Intersect([EBSOptionsSchema, t.Unknown()]),
    Status: t.Intersect([OptionStatusSchema, t.Unknown()]),
  },
  { description: ' Status of the EBS options for the specified Elasticsearch domain.' },
)

export const AccessPoliciesStatusSchema = t.Object(
  {
    Options: t.Intersect([PolicyDocumentSchema, t.Unknown()]),
    Status: t.Intersect([OptionStatusSchema, t.Unknown()]),
  },
  {
    description:
      "The configured access rules for the domain's document and search endpoints, and the current status of those rules.",
  },
)

export const SnapshotOptionsStatusSchema = t.Object(
  {
    Options: t.Intersect([SnapshotOptionsSchema, t.Unknown()]),
    Status: t.Intersect([OptionStatusSchema, t.Unknown()]),
  },
  { description: 'Status of a daily automated snapshot.' },
)

export const VPCDerivedInfoStatusSchema = t.Object(
  {
    Options: t.Intersect([VPCDerivedInfoSchema, t.Unknown()]),
    Status: t.Intersect([OptionStatusSchema, t.Unknown()]),
  },
  { description: ' Status of the VPC options for the specified Elasticsearch domain.' },
)

export const CognitoOptionsStatusSchema = t.Object(
  {
    Options: t.Intersect([CognitoOptionsSchema, t.Unknown()]),
    Status: t.Intersect([OptionStatusSchema, t.Unknown()]),
  },
  { description: 'Status of the Cognito options for the specified Elasticsearch domain.' },
)

export const EncryptionAtRestOptionsStatusSchema = t.Object(
  {
    Options: t.Intersect([EncryptionAtRestOptionsSchema, t.Unknown()]),
    Status: t.Intersect([OptionStatusSchema, t.Unknown()]),
  },
  {
    description:
      ' Status of the Encryption At Rest options for the specified Elasticsearch domain.',
  },
)

export const NodeToNodeEncryptionOptionsStatusSchema = t.Object(
  {
    Options: t.Intersect([NodeToNodeEncryptionOptionsSchema, t.Unknown()]),
    Status: t.Intersect([OptionStatusSchema, t.Unknown()]),
  },
  {
    description:
      'Status of the node-to-node encryption options for the specified Elasticsearch domain.',
  },
)

export const AdvancedOptionsStatusSchema = t.Object(
  {
    Options: t.Intersect([AdvancedOptionsSchema, t.Unknown()]),
    Status: t.Intersect([OptionStatusSchema, t.Unknown()]),
  },
  {
    description:
      '<p> Status of the advanced options for the specified Elasticsearch domain. Currently, the following advanced options are available:</p> <ul> <li>Option to allow references to indices in an HTTP request body. Must be <code>false</code> when configuring access to individual sub-resources. By default, the value is <code>true</code>. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-advanced-options" target="_blank">Configuration Advanced Options</a> for more information.</li> <li>Option to specify the percentage of heap space that is allocated to field data. By default, this setting is unbounded.</li> </ul> <p>For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-advanced-options">Configuring Advanced Options</a>.</p>',
  },
)

export const LogPublishingOptionsStatusSchema = t.Object(
  {
    Options: t.Optional(t.Intersect([LogPublishingOptionsSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([OptionStatusSchema, t.Unknown()])),
  },
  { description: 'The configured log publishing options for the domain and their current status.' },
)

export const DomainEndpointOptionsStatusSchema = t.Object(
  {
    Options: t.Intersect([DomainEndpointOptionsSchema, t.Unknown()]),
    Status: t.Intersect([OptionStatusSchema, t.Unknown()]),
  },
  { description: 'The configured endpoint options for the domain and their current status.' },
)

export const AdvancedSecurityOptionsStatusSchema = t.Object(
  {
    Options: t.Intersect([AdvancedSecurityOptionsSchema, t.Unknown()]),
    Status: t.Intersect([OptionStatusSchema, t.Unknown()]),
  },
  {
    description:
      ' Specifies the status of advanced security options for the specified Elasticsearch domain.',
  },
)

export const RollbackOnDisableSchema = t.UnionEnum(['NO_ROLLBACK', 'DEFAULT_ROLLBACK'], {
  description:
    'Specifies the rollback state while disabling Auto-Tune for the domain. Valid values are NO_ROLLBACK, DEFAULT_ROLLBACK.',
  default: undefined,
})

export const AutoTuneOptionsSchema = t.Object(
  {
    DesiredState: t.Optional(t.Intersect([AutoTuneDesiredStateSchema, t.Unknown()])),
    RollbackOnDisable: t.Optional(t.Intersect([RollbackOnDisableSchema, t.Unknown()])),
    MaintenanceSchedules: t.Optional(
      t.Intersect([AutoTuneMaintenanceScheduleListSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Specifies the Auto-Tune options: the Auto-Tune desired state for the domain, rollback state when disabling Auto-Tune options and list of maintenance schedules.',
  },
)

export const AutoTuneStatusSchema = t.Object(
  {
    CreationDate: t.Intersect([UpdateTimestampSchema, t.Unknown()]),
    UpdateDate: t.Intersect([UpdateTimestampSchema, t.Unknown()]),
    UpdateVersion: t.Optional(t.Intersect([UIntValueSchema, t.Unknown()])),
    State: t.Intersect([AutoTuneStateSchema, t.Unknown()]),
    ErrorMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PendingDeletion: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'Provides the current status of the Auto-Tune options. ' },
)

export const AutoTuneOptionsStatusSchema = t.Object(
  {
    Options: t.Optional(t.Intersect([AutoTuneOptionsSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([AutoTuneStatusSchema, t.Unknown()])),
  },
  {
    description:
      ' Specifies the status of Auto-Tune options for the specified Elasticsearch domain.',
  },
)

export const ElasticsearchDomainConfigSchema = t.Object(
  {
    ElasticsearchVersion: t.Optional(t.Intersect([ElasticsearchVersionStatusSchema, t.Unknown()])),
    ElasticsearchClusterConfig: t.Optional(
      t.Intersect([ElasticsearchClusterConfigStatusSchema, t.Unknown()]),
    ),
    EBSOptions: t.Optional(t.Intersect([EBSOptionsStatusSchema, t.Unknown()])),
    AccessPolicies: t.Optional(t.Intersect([AccessPoliciesStatusSchema, t.Unknown()])),
    SnapshotOptions: t.Optional(t.Intersect([SnapshotOptionsStatusSchema, t.Unknown()])),
    VPCOptions: t.Optional(t.Intersect([VPCDerivedInfoStatusSchema, t.Unknown()])),
    CognitoOptions: t.Optional(t.Intersect([CognitoOptionsStatusSchema, t.Unknown()])),
    EncryptionAtRestOptions: t.Optional(
      t.Intersect([EncryptionAtRestOptionsStatusSchema, t.Unknown()]),
    ),
    NodeToNodeEncryptionOptions: t.Optional(
      t.Intersect([NodeToNodeEncryptionOptionsStatusSchema, t.Unknown()]),
    ),
    AdvancedOptions: t.Optional(t.Intersect([AdvancedOptionsStatusSchema, t.Unknown()])),
    LogPublishingOptions: t.Optional(t.Intersect([LogPublishingOptionsStatusSchema, t.Unknown()])),
    DomainEndpointOptions: t.Optional(
      t.Intersect([DomainEndpointOptionsStatusSchema, t.Unknown()]),
    ),
    AdvancedSecurityOptions: t.Optional(
      t.Intersect([AdvancedSecurityOptionsStatusSchema, t.Unknown()]),
    ),
    AutoTuneOptions: t.Optional(t.Intersect([AutoTuneOptionsStatusSchema, t.Unknown()])),
    ChangeProgressDetails: t.Optional(t.Intersect([ChangeProgressDetailsSchema, t.Unknown()])),
  },
  { description: 'The configuration of an Elasticsearch domain.' },
)

export const DescribeElasticsearchDomainConfigResponseSchema = t.Object(
  { DomainConfig: t.Intersect([ElasticsearchDomainConfigSchema, t.Unknown()]) },
  {
    description:
      'The result of a <code>DescribeElasticsearchDomainConfig</code> request. Contains the configuration information of the requested domain.',
  },
)

export const ElasticsearchDomainStatusListSchema = t.Array(ElasticsearchDomainStatusSchema, {
  description: 'A list that contains the status of each requested Elasticsearch domain.',
})

export const DescribeElasticsearchDomainsResponseSchema = t.Object(
  { DomainStatusList: t.Intersect([ElasticsearchDomainStatusListSchema, t.Unknown()]) },
  {
    description:
      'The result of a <code>DescribeElasticsearchDomains</code> request. Contains the status of the specified domains or all domains owned by the account.',
  },
)

export const StorageTypeNameSchema = t.String({
  description:
    ' Type of the storage. List of available storage options: <ol> <li>instance</li> Inbuilt storage available for the given Instance <li>ebs</li> Elastic block storage that would be attached to the given Instance </ol> ',
})

export const StorageSubTypeNameSchema = t.String({
  description:
    ' SubType of the given storage type. List of available sub-storage options: For "instance" storageType we wont have any storageSubType, in case of "ebs" storageType we will have following valid storageSubTypes <ol> <li>standard</li> <li>gp2</li> <li>gp3</li> <li>io1</li> </ol> Refer <code><a>VolumeType</a></code> for more information regarding above EBS storage options. ',
})

export const LimitNameSchema = t.String()

export const LimitValueSchema = t.String()

export const LimitValueListSchema = t.Array(LimitValueSchema)

export const StorageTypeLimitSchema = t.Object(
  {
    LimitName: t.Optional(t.Intersect([LimitNameSchema, t.Unknown()])),
    LimitValues: t.Optional(t.Intersect([LimitValueListSchema, t.Unknown()])),
  },
  { description: 'Limits that are applicable for given storage type. ' },
)

export const StorageTypeLimitListSchema = t.Array(StorageTypeLimitSchema)

export const StorageTypeSchema = t.Object(
  {
    StorageTypeName: t.Optional(StorageTypeNameSchema),
    StorageSubTypeName: t.Optional(StorageSubTypeNameSchema),
    StorageTypeLimits: t.Optional(t.Intersect([StorageTypeLimitListSchema, t.Unknown()])),
  },
  {
    description:
      'StorageTypes represents the list of storage related types and their attributes that are available for given InstanceType. ',
  },
)

export const StorageTypeListSchema = t.Array(StorageTypeSchema)

export const MinimumInstanceCountSchema = t.Integer({
  maximum: 9007199254740991,
  description: ' Minimum number of Instances that can be instantiated for given InstanceType. ',
})

export const MaximumInstanceCountSchema = t.Integer({
  maximum: 9007199254740991,
  description: ' Maximum number of Instances that can be instantiated for given InstanceType. ',
})

export const InstanceCountLimitsSchema = t.Object(
  {
    MinimumInstanceCount: t.Optional(MinimumInstanceCountSchema),
    MaximumInstanceCount: t.Optional(MaximumInstanceCountSchema),
  },
  {
    description:
      ' InstanceCountLimits represents the limits on number of instances that be created in Amazon Elasticsearch for given InstanceType. ',
  },
)

export const InstanceLimitsSchema = t.Object(
  { InstanceCountLimits: t.Optional(InstanceCountLimitsSchema) },
  {
    description:
      'InstanceLimits represents the list of instance related attributes that are available for given InstanceType. ',
  },
)

export const AdditionalLimitSchema = t.Object(
  {
    LimitName: t.Optional(t.Intersect([LimitNameSchema, t.Unknown()])),
    LimitValues: t.Optional(t.Intersect([LimitValueListSchema, t.Unknown()])),
  },
  {
    description:
      " List of limits that are specific to a given InstanceType and for each of it's <code> <a>InstanceRole</a> </code> . ",
  },
)

export const AdditionalLimitListSchema = t.Array(AdditionalLimitSchema)

export const LimitsSchema = t.Object(
  {
    StorageTypes: t.Optional(t.Intersect([StorageTypeListSchema, t.Unknown()])),
    InstanceLimits: t.Optional(InstanceLimitsSchema),
    AdditionalLimits: t.Optional(t.Intersect([AdditionalLimitListSchema, t.Unknown()])),
  },
  {
    description:
      " Limits for given InstanceType and for each of it's role. <br/> Limits contains following <code> <a>StorageTypes,</a> </code> <code> <a>InstanceLimits</a> </code> and <code> <a>AdditionalLimits</a> </code> ",
  },
)

export const LimitsByRoleSchema = t.Record(t.String(), LimitsSchema, {
  description:
    ' Map of Role of the Instance and Limits that are applicable. Role performed by given Instance in Elasticsearch can be one of the following: <ul> <li>data: If the given InstanceType is used as data node</li> <li>master: If the given InstanceType is used as master node</li> <li>ultra_warm: If the given InstanceType is used as warm node</li> </ul> ',
})

export const DescribeElasticsearchInstanceTypeLimitsResponseSchema = t.Object(
  { LimitsByRole: t.Optional(LimitsByRoleSchema) },
  {
    description:
      ' Container for the parameters received from <code> <a>DescribeElasticsearchInstanceTypeLimits</a> </code> operation. ',
  },
)

export const InboundCrossClusterSearchConnectionsSchema = t.Array(
  InboundCrossClusterSearchConnectionSchema,
)

export const DescribeInboundCrossClusterSearchConnectionsResponseSchema = t.Object(
  {
    CrossClusterSearchConnections: t.Optional(
      t.Intersect([InboundCrossClusterSearchConnectionsSchema, t.Unknown()]),
    ),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  {
    description:
      'The result of a <code><a>DescribeInboundCrossClusterSearchConnections</a></code> request. Contains the list of connections matching the filter criteria.',
  },
)

export const NonEmptyStringSchema = t.String({ minLength: 1 })

export const ValueStringListSchema = t.Array(NonEmptyStringSchema, { minItems: 1 })

export const FilterSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Values: t.Optional(t.Intersect([ValueStringListSchema, t.Unknown()])),
  },
  {
    description:
      ' A filter used to limit results when describing inbound or outbound cross-cluster search connections. Multiple values can be specified per filter. A cross-cluster search connection must match at least one of the specified values for it to be returned from an operation. ',
  },
)

export const InvalidPaginationTokenExceptionSchema = t.Unknown()

export const OutboundCrossClusterSearchConnectionsSchema = t.Array(
  OutboundCrossClusterSearchConnectionSchema,
)

export const DescribeOutboundCrossClusterSearchConnectionsResponseSchema = t.Object(
  {
    CrossClusterSearchConnections: t.Optional(
      t.Intersect([OutboundCrossClusterSearchConnectionsSchema, t.Unknown()]),
    ),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  {
    description:
      'The result of a <code><a>DescribeOutboundCrossClusterSearchConnections</a></code> request. Contains the list of connections matching the filter criteria.',
  },
)

export const PackageDetailsListSchema = t.Array(PackageDetailsSchema)

export const DescribePackagesResponseSchema = t.Object(
  {
    PackageDetailsList: t.Optional(t.Intersect([PackageDetailsListSchema, t.Unknown()])),
    NextToken: t.Optional(StringSchema),
  },
  {
    description:
      ' Container for response returned by <code> <a>DescribePackages</a> </code> operation. ',
  },
)

export const DescribePackagesFilterNameSchema = t.UnionEnum(
  ['PackageID', 'PackageName', 'PackageStatus'],
  { default: undefined },
)

export const DescribePackagesFilterValueSchema = t.String({
  pattern: '^[0-9a-zA-Z\\*\\.\\\\/\\?-]*$',
})

export const DescribePackagesFilterValuesSchema = t.Array(DescribePackagesFilterValueSchema)

export const DescribePackagesFilterSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([DescribePackagesFilterNameSchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([DescribePackagesFilterValuesSchema, t.Unknown()])),
  },
  { description: 'Filter to apply in <code>DescribePackage</code> response.' },
)

export const IntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const DoubleSchema = t.Number({ format: 'double' })

export const ReservedElasticsearchInstancePaymentOptionSchema = t.UnionEnum(
  ['ALL_UPFRONT', 'PARTIAL_UPFRONT', 'NO_UPFRONT'],
  { default: undefined },
)

export const RecurringChargeSchema = t.Object(
  {
    RecurringChargeAmount: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    RecurringChargeFrequency: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Contains the specific price and frequency of a recurring charges for a reserved Elasticsearch instance, or for a reserved Elasticsearch instance offering.',
  },
)

export const RecurringChargeListSchema = t.Array(RecurringChargeSchema)

export const ReservedElasticsearchInstanceOfferingSchema = t.Object(
  {
    ReservedElasticsearchInstanceOfferingId: t.Optional(t.Intersect([GUIDSchema, t.Unknown()])),
    ElasticsearchInstanceType: t.Optional(
      t.Intersect([ESPartitionInstanceTypeSchema, t.Unknown()]),
    ),
    Duration: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    FixedPrice: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    UsagePrice: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    CurrencyCode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PaymentOption: t.Optional(
      t.Intersect([ReservedElasticsearchInstancePaymentOptionSchema, t.Unknown()]),
    ),
    RecurringCharges: t.Optional(t.Intersect([RecurringChargeListSchema, t.Unknown()])),
  },
  { description: 'Details of a reserved Elasticsearch instance offering.' },
)

export const ReservedElasticsearchInstanceOfferingListSchema = t.Array(
  ReservedElasticsearchInstanceOfferingSchema,
)

export const DescribeReservedElasticsearchInstanceOfferingsResponseSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    ReservedElasticsearchInstanceOfferings: t.Optional(
      t.Intersect([ReservedElasticsearchInstanceOfferingListSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Container for results from <code>DescribeReservedElasticsearchInstanceOfferings</code>',
  },
)

export const ReservationTokenSchema = t.String({ minLength: 5, maxLength: 64 })

export const ReservedElasticsearchInstanceSchema = t.Object(
  {
    ReservationName: t.Optional(t.Intersect([ReservationTokenSchema, t.Unknown()])),
    ReservedElasticsearchInstanceId: t.Optional(t.Intersect([GUIDSchema, t.Unknown()])),
    ReservedElasticsearchInstanceOfferingId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ElasticsearchInstanceType: t.Optional(
      t.Intersect([ESPartitionInstanceTypeSchema, t.Unknown()]),
    ),
    StartTime: t.Optional(t.Intersect([UpdateTimestampSchema, t.Unknown()])),
    Duration: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    FixedPrice: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    UsagePrice: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    CurrencyCode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ElasticsearchInstanceCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PaymentOption: t.Optional(
      t.Intersect([ReservedElasticsearchInstancePaymentOptionSchema, t.Unknown()]),
    ),
    RecurringCharges: t.Optional(t.Intersect([RecurringChargeListSchema, t.Unknown()])),
  },
  { description: 'Details of a reserved Elasticsearch instance.' },
)

export const ReservedElasticsearchInstanceListSchema = t.Array(ReservedElasticsearchInstanceSchema)

export const DescribeReservedElasticsearchInstancesResponseSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ReservedElasticsearchInstances: t.Optional(
      t.Intersect([ReservedElasticsearchInstanceListSchema, t.Unknown()]),
    ),
  },
  { description: 'Container for results from <code>DescribeReservedElasticsearchInstances</code>' },
)

export const VpcEndpointsSchema = t.Array(VpcEndpointSchema)

export const VpcEndpointErrorCodeSchema = t.UnionEnum(['ENDPOINT_NOT_FOUND', 'SERVER_ERROR'], {
  description:
    'Specifies the error code of the failure encountered while describing the VPC endpoint: <ul> <li>ENDPOINT_NOT_FOUND: Indicates that the requested VPC endpoint does not exist.</li> <li>SERVER_ERROR: Indicates the describe endpoint operation failed due to an internal server error.</li> </ul> ',
  default: undefined,
})

export const VpcEndpointErrorSchema = t.Object(
  {
    VpcEndpointId: t.Optional(t.Intersect([VpcEndpointIdSchema, t.Unknown()])),
    ErrorCode: t.Optional(t.Intersect([VpcEndpointErrorCodeSchema, t.Unknown()])),
    ErrorMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Error information when attempting to describe an Amazon OpenSearch Service-managed VPC endpoint.',
  },
)

export const VpcEndpointErrorListSchema = t.Array(VpcEndpointErrorSchema)

export const DescribeVpcEndpointsResponseSchema = t.Object(
  {
    VpcEndpoints: t.Intersect([VpcEndpointsSchema, t.Unknown()]),
    VpcEndpointErrors: t.Intersect([VpcEndpointErrorListSchema, t.Unknown()]),
  },
  {
    description:
      'Container for response parameters to the <code><a>DescribeVpcEndpoints</a></code> operation. Returns a list containing configuration details and status of the VPC Endpoints as well as a list containing error responses of the endpoints that could not be described',
  },
)

export const DissociatePackageResponseSchema = t.Object(
  { DomainPackageDetails: t.Optional(t.Intersect([DomainPackageDetailsSchema, t.Unknown()])) },
  {
    description:
      ' Container for response returned by <code> <a>DissociatePackage</a> </code> operation. ',
  },
)

export const ElasticsearchVersionListSchema = t.Array(ElasticsearchVersionStringSchema, {
  description: 'List of supported elastic search versions. ',
})

export const CompatibleVersionsMapSchema = t.Object(
  {
    SourceVersion: t.Optional(t.Intersect([ElasticsearchVersionStringSchema, t.Unknown()])),
    TargetVersions: t.Optional(ElasticsearchVersionListSchema),
  },
  {
    description:
      ' A map from an <code> <a>ElasticsearchVersion</a> </code> to a list of compatible <code> <a>ElasticsearchVersion</a> </code> s to which the domain can be upgraded. ',
  },
)

export const CompatibleElasticsearchVersionsListSchema = t.Array(CompatibleVersionsMapSchema)

export const GetCompatibleElasticsearchVersionsResponseSchema = t.Object(
  {
    CompatibleElasticsearchVersions: t.Optional(
      t.Intersect([CompatibleElasticsearchVersionsListSchema, t.Unknown()]),
    ),
  },
  {
    description:
      ' Container for response returned by <code> <a>GetCompatibleElasticsearchVersions</a> </code> operation. ',
  },
)

export const CommitMessageSchema = t.String({ maxLength: 160 })

export const PackageVersionHistorySchema = t.Object(
  {
    PackageVersion: t.Optional(t.Intersect([PackageVersionSchema, t.Unknown()])),
    CommitMessage: t.Optional(t.Intersect([CommitMessageSchema, t.Unknown()])),
    CreatedAt: t.Optional(t.Intersect([CreatedAtSchema, t.Unknown()])),
  },
  { description: 'Details of a package version.' },
)

export const PackageVersionHistoryListSchema = t.Array(PackageVersionHistorySchema)

export const GetPackageVersionHistoryResponseSchema = t.Object(
  {
    PackageID: t.Optional(PackageIDSchema),
    PackageVersionHistoryList: t.Optional(
      t.Intersect([PackageVersionHistoryListSchema, t.Unknown()]),
    ),
    NextToken: t.Optional(StringSchema),
  },
  {
    description:
      ' Container for response returned by <code> <a>GetPackageVersionHistory</a> </code> operation. ',
  },
)

export const UpgradeNameSchema = t.String()

export const StartTimestampSchema = t.Date()

export const UpgradeStatusSchema = t.UnionEnum(
  ['IN_PROGRESS', 'SUCCEEDED', 'SUCCEEDED_WITH_ISSUES', 'FAILED'],
  { default: undefined },
)

export const UpgradeStepSchema = t.UnionEnum(['PRE_UPGRADE_CHECK', 'SNAPSHOT', 'UPGRADE'], {
  default: undefined,
})

export const IssueSchema = t.String()

export const IssuesSchema = t.Array(IssueSchema)

export const UpgradeStepItemSchema = t.Object(
  {
    UpgradeStep: t.Optional(t.Intersect([UpgradeStepSchema, t.Unknown()])),
    UpgradeStepStatus: t.Optional(t.Intersect([UpgradeStatusSchema, t.Unknown()])),
    Issues: t.Optional(t.Intersect([IssuesSchema, t.Unknown()])),
    ProgressPercent: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
  },
  { description: 'Represents a single step of the Upgrade or Upgrade Eligibility Check workflow.' },
)

export const UpgradeStepsListSchema = t.Array(UpgradeStepItemSchema)

export const UpgradeHistorySchema = t.Object(
  {
    UpgradeName: t.Optional(t.Intersect([UpgradeNameSchema, t.Unknown()])),
    StartTimestamp: t.Optional(t.Intersect([StartTimestampSchema, t.Unknown()])),
    UpgradeStatus: t.Optional(t.Intersect([UpgradeStatusSchema, t.Unknown()])),
    StepsList: t.Optional(t.Intersect([UpgradeStepsListSchema, t.Unknown()])),
  },
  { description: 'History of the last 10 Upgrades and Upgrade Eligibility Checks.' },
)

export const UpgradeHistoryListSchema = t.Array(UpgradeHistorySchema)

export const GetUpgradeHistoryResponseSchema = t.Object(
  {
    UpgradeHistories: t.Optional(t.Intersect([UpgradeHistoryListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      ' Container for response returned by <code> <a>GetUpgradeHistory</a> </code> operation. ',
  },
)

export const GetUpgradeStatusResponseSchema = t.Object(
  {
    UpgradeStep: t.Optional(t.Intersect([UpgradeStepSchema, t.Unknown()])),
    StepStatus: t.Optional(t.Intersect([UpgradeStatusSchema, t.Unknown()])),
    UpgradeName: t.Optional(t.Intersect([UpgradeNameSchema, t.Unknown()])),
  },
  {
    description:
      ' Container for response returned by <code> <a>GetUpgradeStatus</a> </code> operation. ',
  },
)

export const EngineTypeSchema = t.UnionEnum(['OpenSearch', 'Elasticsearch'], { default: undefined })

export const DomainInfoSchema = t.Object({
  DomainName: t.Optional(t.Intersect([DomainNameSchema, t.Unknown()])),
  EngineType: t.Optional(t.Intersect([EngineTypeSchema, t.Unknown()])),
})

export const DomainInfoListSchema = t.Array(DomainInfoSchema, {
  description: ' Contains the list of Elasticsearch domain information.',
})

export const ListDomainNamesResponseSchema = t.Object(
  { DomainNames: t.Optional(t.Intersect([DomainInfoListSchema, t.Unknown()])) },
  {
    description:
      'The result of a <code>ListDomainNames</code> operation. Contains the names of all domains owned by this account and their respective engine types.',
  },
)

export const DomainPackageDetailsListSchema = t.Array(DomainPackageDetailsSchema)

export const ListDomainsForPackageResponseSchema = t.Object(
  {
    DomainPackageDetailsList: t.Optional(
      t.Intersect([DomainPackageDetailsListSchema, t.Unknown()]),
    ),
    NextToken: t.Optional(StringSchema),
  },
  {
    description:
      ' Container for response parameters to <code> <a>ListDomainsForPackage</a> </code> operation. ',
  },
)

export const ElasticsearchInstanceTypeListSchema = t.Array(ESPartitionInstanceTypeSchema, {
  description: ' List of instance types supported by Amazon Elasticsearch service. ',
})

export const ListElasticsearchInstanceTypesResponseSchema = t.Object(
  {
    ElasticsearchInstanceTypes: t.Optional(
      t.Intersect([ElasticsearchInstanceTypeListSchema, t.Unknown()]),
    ),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  {
    description:
      ' Container for the parameters returned by <code> <a>ListElasticsearchInstanceTypes</a> </code> operation. ',
  },
)

export const ListElasticsearchVersionsResponseSchema = t.Object(
  {
    ElasticsearchVersions: t.Optional(ElasticsearchVersionListSchema),
    NextToken: t.Optional(NextTokenSchema),
  },
  {
    description:
      ' Container for the parameters for response received from <code> <a>ListElasticsearchVersions</a> </code> operation. ',
  },
)

export const ListPackagesForDomainResponseSchema = t.Object(
  {
    DomainPackageDetailsList: t.Optional(
      t.Intersect([DomainPackageDetailsListSchema, t.Unknown()]),
    ),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      ' Container for response parameters to <code> <a>ListPackagesForDomain</a> </code> operation. ',
  },
)

export const TagListSchema = t.Array(TagSchema, { description: 'A list of <code>Tag</code> ' })

export const ListTagsResponseSchema = t.Object(
  { TagList: t.Optional(t.Intersect([TagListSchema, t.Unknown()])) },
  {
    description:
      'The result of a <code>ListTags</code> operation. Contains tags for all requested Elasticsearch domains.',
  },
)

export const AuthorizedPrincipalListSchema = t.Array(AuthorizedPrincipalSchema)

export const ListVpcEndpointAccessResponseSchema = t.Object(
  {
    AuthorizedPrincipalList: t.Intersect([AuthorizedPrincipalListSchema, t.Unknown()]),
    NextToken: t.Intersect([NextTokenSchema, t.Unknown()]),
  },
  {
    description:
      'Container for response parameters to the <code><a>ListVpcEndpointAccess</a></code> operation. Returns a list of accounts id and account type authorized to manage VPC endpoints.',
  },
)

export const VpcEndpointSummaryListSchema = t.Array(VpcEndpointSummarySchema)

export const ListVpcEndpointsResponseSchema = t.Object(
  {
    VpcEndpointSummaryList: t.Intersect([VpcEndpointSummaryListSchema, t.Unknown()]),
    NextToken: t.Intersect([NextTokenSchema, t.Unknown()]),
  },
  {
    description:
      'Container for response parameters to the <code><a>ListVpcEndpoints</a></code> operation. Returns a list containing summarized details of the VPC endpoints.',
  },
)

export const ListVpcEndpointsForDomainResponseSchema = t.Object(
  {
    VpcEndpointSummaryList: t.Intersect([VpcEndpointSummaryListSchema, t.Unknown()]),
    NextToken: t.Intersect([NextTokenSchema, t.Unknown()]),
  },
  {
    description:
      'Container for response parameters to the <code><a>ListVpcEndpointsForDomain</a></code> operation. Returns a list containing summarized details of the VPC endpoints.',
  },
)

export const PurchaseReservedElasticsearchInstanceOfferingResponseSchema = t.Object(
  {
    ReservedElasticsearchInstanceId: t.Optional(t.Intersect([GUIDSchema, t.Unknown()])),
    ReservationName: t.Optional(t.Intersect([ReservationTokenSchema, t.Unknown()])),
  },
  {
    description:
      'Represents the output of a <code>PurchaseReservedElasticsearchInstanceOffering</code> operation.',
  },
)

export const RejectInboundCrossClusterSearchConnectionResponseSchema = t.Object(
  {
    CrossClusterSearchConnection: t.Optional(
      t.Intersect([InboundCrossClusterSearchConnectionSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'The result of a <code><a>RejectInboundCrossClusterSearchConnection</a></code> operation. Contains details of rejected inbound connection.',
  },
)

export const RevokeVpcEndpointAccessResponseSchema = t.Object(
  {},
  {
    description:
      'Container for response parameters to the <code><a>RevokeVpcEndpointAccess</a></code> operation. The response body for this operation is empty.',
  },
)

export const StartElasticsearchServiceSoftwareUpdateResponseSchema = t.Object(
  { ServiceSoftwareOptions: t.Optional(t.Intersect([ServiceSoftwareOptionsSchema, t.Unknown()])) },
  {
    description:
      'The result of a <code>StartElasticsearchServiceSoftwareUpdate</code> operation. Contains the status of the update.',
  },
)

export const DeploymentTypeSchema = t.String({ minLength: 2, maxLength: 128 })

export const DryRunResultsSchema = t.Object({
  DeploymentType: t.Optional(t.Intersect([DeploymentTypeSchema, t.Unknown()])),
  Message: t.Optional(t.Intersect([MessageSchema, t.Unknown()])),
})

export const UpdateElasticsearchDomainConfigResponseSchema = t.Object(
  {
    DomainConfig: t.Intersect([ElasticsearchDomainConfigSchema, t.Unknown()]),
    DryRunResults: t.Optional(t.Intersect([DryRunResultsSchema, t.Unknown()])),
  },
  {
    description:
      'The result of an <code>UpdateElasticsearchDomain</code> request. Contains the status of the Elasticsearch domain being updated.',
  },
)

export const UpdatePackageResponseSchema = t.Object(
  { PackageDetails: t.Optional(t.Intersect([PackageDetailsSchema, t.Unknown()])) },
  {
    description:
      ' Container for response returned by <code> <a>UpdatePackage</a> </code> operation. ',
  },
)

export const UpdateVpcEndpointResponseSchema = t.Object(
  { VpcEndpoint: t.Intersect([VpcEndpointSchema, t.Unknown()]) },
  { description: 'Contains the configuration and status of the VPC endpoint being updated.' },
)

export const UpgradeElasticsearchDomainResponseSchema = t.Object(
  {
    DomainName: t.Optional(DomainNameSchema),
    TargetVersion: t.Optional(t.Intersect([ElasticsearchVersionStringSchema, t.Unknown()])),
    PerformCheckOnly: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ChangeProgressDetails: t.Optional(ChangeProgressDetailsSchema),
  },
  {
    description:
      ' Container for response returned by <code> <a>UpgradeElasticsearchDomain</a> </code> operation. ',
  },
)

export const AcceptInboundCrossClusterSearchConnectionRequestSchema = t.Object(
  {},
  {
    title: 'AcceptInboundCrossClusterSearchConnectionRequest',
    description:
      'Container for the parameters to the <code><a>AcceptInboundCrossClusterSearchConnection</a></code> operation.',
  },
)

export const AddTagsRequestSchema = t.Object(
  {
    ARN: t.Intersect([ARNSchema, t.Unknown()]),
    TagList: t.Intersect([TagListSchema, t.Unknown()]),
  },
  {
    title: 'AddTagsRequest',
    description:
      'Container for the parameters to the <code><a>AddTags</a></code> operation. Specify the tags that you want to attach to the Elasticsearch domain.',
  },
)

export const AdvancedSecurityOptionsInputSchema = t.Object(
  {
    Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    InternalUserDatabaseEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    MasterUserOptions: t.Optional(t.Intersect([MasterUserOptionsSchema, t.Unknown()])),
    SAMLOptions: t.Optional(t.Intersect([SAMLOptionsInputSchema, t.Unknown()])),
    AnonymousAuthEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies the advanced security configuration: whether advanced security is enabled, whether the internal database option is enabled, master username and password (if internal database is enabled), and master user ARN (if IAM is enabled).',
  },
)

export const AssociatePackageRequestSchema = t.Object(
  {},
  {
    title: 'AssociatePackageRequest',
    description:
      ' Container for request parameters to <code> <a>AssociatePackage</a> </code> operation. ',
  },
)

export const AuthorizeVpcEndpointAccessRequestSchema = t.Object(
  { Account: t.Intersect([AWSAccountSchema, t.Unknown()]) },
  {
    title: 'AuthorizeVpcEndpointAccessRequest',
    description:
      'Container for request parameters to the <code><a>AuthorizeVpcEndpointAccess</a></code> operation. Specifies the account to be permitted to manage VPC endpoints against the domain.',
  },
)

export const AutoTuneOptionsInputSchema = t.Object(
  {
    DesiredState: t.Optional(t.Intersect([AutoTuneDesiredStateSchema, t.Unknown()])),
    MaintenanceSchedules: t.Optional(
      t.Intersect([AutoTuneMaintenanceScheduleListSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Specifies the Auto-Tune options: the Auto-Tune desired state for the domain and list of maintenance schedules.',
  },
)

export const CancelElasticsearchServiceSoftwareUpdateRequestSchema = t.Object(
  { DomainName: t.Intersect([DomainNameSchema, t.Unknown()]) },
  {
    title: 'CancelElasticsearchServiceSoftwareUpdateRequest',
    description:
      'Container for the parameters to the <code><a>CancelElasticsearchServiceSoftwareUpdate</a></code> operation. Specifies the name of the Elasticsearch domain that you wish to cancel a service software update on.',
  },
)

export const ClientTokenSchema = t.String({ minLength: 1, maxLength: 64 })

export const VPCOptionsSchema = t.Object(
  {
    SubnetIds: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    SecurityGroupIds: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
  },
  {
    description:
      'Options to specify the subnets and security groups for VPC endpoint. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-vpc.html" target="_blank"> VPC Endpoints for Amazon Elasticsearch Service Domains</a>.',
  },
)

export const CreateElasticsearchDomainRequestSchema = t.Object(
  {
    DomainName: t.Intersect([DomainNameSchema, t.Unknown()]),
    ElasticsearchVersion: t.Optional(t.Intersect([ElasticsearchVersionStringSchema, t.Unknown()])),
    ElasticsearchClusterConfig: t.Optional(
      t.Intersect([ElasticsearchClusterConfigSchema, t.Unknown()]),
    ),
    EBSOptions: t.Optional(t.Intersect([EBSOptionsSchema, t.Unknown()])),
    AccessPolicies: t.Optional(t.Intersect([PolicyDocumentSchema, t.Unknown()])),
    SnapshotOptions: t.Optional(t.Intersect([SnapshotOptionsSchema, t.Unknown()])),
    VPCOptions: t.Optional(t.Intersect([VPCOptionsSchema, t.Unknown()])),
    CognitoOptions: t.Optional(t.Intersect([CognitoOptionsSchema, t.Unknown()])),
    EncryptionAtRestOptions: t.Optional(t.Intersect([EncryptionAtRestOptionsSchema, t.Unknown()])),
    NodeToNodeEncryptionOptions: t.Optional(
      t.Intersect([NodeToNodeEncryptionOptionsSchema, t.Unknown()]),
    ),
    AdvancedOptions: t.Optional(t.Intersect([AdvancedOptionsSchema, t.Unknown()])),
    LogPublishingOptions: t.Optional(t.Intersect([LogPublishingOptionsSchema, t.Unknown()])),
    DomainEndpointOptions: t.Optional(t.Intersect([DomainEndpointOptionsSchema, t.Unknown()])),
    AdvancedSecurityOptions: t.Optional(
      t.Intersect([AdvancedSecurityOptionsInputSchema, t.Unknown()]),
    ),
    AutoTuneOptions: t.Optional(t.Intersect([AutoTuneOptionsInputSchema, t.Unknown()])),
    TagList: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateElasticsearchDomainRequest' },
)

export const CreateOutboundCrossClusterSearchConnectionRequestSchema = t.Object(
  {
    SourceDomainInfo: t.Intersect([DomainInformationSchema, t.Unknown()]),
    DestinationDomainInfo: t.Intersect([DomainInformationSchema, t.Unknown()]),
    ConnectionAlias: t.Intersect([ConnectionAliasSchema, t.Unknown()]),
  },
  {
    title: 'CreateOutboundCrossClusterSearchConnectionRequest',
    description:
      'Container for the parameters to the <code><a>CreateOutboundCrossClusterSearchConnection</a></code> operation.',
  },
)

export const PackageSourceSchema = t.Object(
  {
    S3BucketName: t.Optional(t.Intersect([S3BucketNameSchema, t.Unknown()])),
    S3Key: t.Optional(t.Intersect([S3KeySchema, t.Unknown()])),
  },
  {
    description:
      'The S3 location for importing the package specified as <code>S3BucketName</code> and <code>S3Key</code>',
  },
)

export const CreatePackageRequestSchema = t.Object(
  {
    PackageName: t.Intersect([PackageNameSchema, t.Unknown()]),
    PackageType: t.Intersect([PackageTypeSchema, t.Unknown()]),
    PackageDescription: t.Optional(t.Intersect([PackageDescriptionSchema, t.Unknown()])),
    PackageSource: t.Intersect([PackageSourceSchema, t.Unknown()]),
  },
  {
    title: 'CreatePackageRequest',
    description:
      ' Container for request parameters to <code> <a>CreatePackage</a> </code> operation. ',
  },
)

export const CreateVpcEndpointRequestSchema = t.Object(
  {
    DomainArn: t.Intersect([DomainArnSchema, t.Unknown()]),
    VpcOptions: t.Intersect([VPCOptionsSchema, t.Unknown()]),
    ClientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
  },
  {
    title: 'CreateVpcEndpointRequest',
    description:
      'Container for the parameters to the <code><a>CreateVpcEndpointRequest</a></code> operation.',
  },
)

export const DeleteElasticsearchDomainRequestSchema = t.Object(
  {},
  {
    title: 'DeleteElasticsearchDomainRequest',
    description:
      'Container for the parameters to the <code><a>DeleteElasticsearchDomain</a></code> operation. Specifies the name of the Elasticsearch domain that you want to delete.',
  },
)

export const DeleteInboundCrossClusterSearchConnectionRequestSchema = t.Object(
  {},
  {
    title: 'DeleteInboundCrossClusterSearchConnectionRequest',
    description:
      'Container for the parameters to the <code><a>DeleteInboundCrossClusterSearchConnection</a></code> operation.',
  },
)

export const DeleteOutboundCrossClusterSearchConnectionRequestSchema = t.Object(
  {},
  {
    title: 'DeleteOutboundCrossClusterSearchConnectionRequest',
    description:
      'Container for the parameters to the <code><a>DeleteOutboundCrossClusterSearchConnection</a></code> operation.',
  },
)

export const DeletePackageRequestSchema = t.Object(
  {},
  {
    title: 'DeletePackageRequest',
    description:
      ' Container for request parameters to <code> <a>DeletePackage</a> </code> operation. ',
  },
)

export const DeleteVpcEndpointRequestSchema = t.Object(
  {},
  {
    title: 'DeleteVpcEndpointRequest',
    description: 'Deletes an Amazon OpenSearch Service-managed interface VPC endpoint.',
  },
)

export const MaxResultsSchema = t.Integer({
  maximum: 100,
  description: ' Set this value to limit the number of results returned. ',
})

export const DescribeDomainAutoTunesRequestSchema = t.Object(
  {
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  {
    title: 'DescribeDomainAutoTunesRequest',
    description:
      'Container for the parameters to the <code>DescribeDomainAutoTunes</code> operation.',
  },
)

export const DescribeDomainChangeProgressRequestSchema = t.Object(
  {},
  {
    title: 'DescribeDomainChangeProgressRequest',
    description:
      'Container for the parameters to the <code>DescribeDomainChangeProgress</code> operation. Specifies the domain name and optional change specific identity for which you want progress information. ',
  },
)

export const DescribeElasticsearchDomainConfigRequestSchema = t.Object(
  {},
  {
    title: 'DescribeElasticsearchDomainConfigRequest',
    description:
      ' Container for the parameters to the <code>DescribeElasticsearchDomainConfig</code> operation. Specifies the domain name for which you want configuration information.',
  },
)

export const DescribeElasticsearchDomainRequestSchema = t.Object(
  {},
  {
    title: 'DescribeElasticsearchDomainRequest',
    description:
      'Container for the parameters to the <code><a>DescribeElasticsearchDomain</a></code> operation.',
  },
)

export const DomainNameListSchema = t.Array(DomainNameSchema, {
  description: 'A list of Elasticsearch domain names.',
})

export const DescribeElasticsearchDomainsRequestSchema = t.Object(
  { DomainNames: t.Intersect([DomainNameListSchema, t.Unknown()]) },
  {
    title: 'DescribeElasticsearchDomainsRequest',
    description:
      'Container for the parameters to the <code><a>DescribeElasticsearchDomains</a></code> operation. By default, the API returns the status of all Elasticsearch domains.',
  },
)

export const DescribeElasticsearchInstanceTypeLimitsRequestSchema = t.Object(
  {},
  {
    title: 'DescribeElasticsearchInstanceTypeLimitsRequest',
    description:
      ' Container for the parameters to <code> <a>DescribeElasticsearchInstanceTypeLimits</a> </code> operation. ',
  },
)

export const FilterListSchema = t.Array(FilterSchema)

export const DescribeInboundCrossClusterSearchConnectionsRequestSchema = t.Object(
  {
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  {
    title: 'DescribeInboundCrossClusterSearchConnectionsRequest',
    description:
      'Container for the parameters to the <code><a>DescribeInboundCrossClusterSearchConnections</a></code> operation.',
  },
)

export const DescribeOutboundCrossClusterSearchConnectionsRequestSchema = t.Object(
  {
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  {
    title: 'DescribeOutboundCrossClusterSearchConnectionsRequest',
    description:
      'Container for the parameters to the <code><a>DescribeOutboundCrossClusterSearchConnections</a></code> operation.',
  },
)

export const DescribePackagesFilterListSchema = t.Array(DescribePackagesFilterSchema, {
  description:
    'A list of <code>DescribePackagesFilter</code> to filter the packages included in a <code>DescribePackages</code> response.',
})

export const DescribePackagesRequestSchema = t.Object(
  {
    Filters: t.Optional(t.Intersect([DescribePackagesFilterListSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  {
    title: 'DescribePackagesRequest',
    description:
      ' Container for request parameters to <code> <a>DescribePackage</a> </code> operation. ',
  },
)

export const DescribeReservedElasticsearchInstanceOfferingsRequestSchema = t.Object(
  {},
  {
    title: 'DescribeReservedElasticsearchInstanceOfferingsRequest',
    description:
      'Container for parameters to <code>DescribeReservedElasticsearchInstanceOfferings</code>',
  },
)

export const DescribeReservedElasticsearchInstancesRequestSchema = t.Object(
  {},
  {
    title: 'DescribeReservedElasticsearchInstancesRequest',
    description: 'Container for parameters to <code>DescribeReservedElasticsearchInstances</code>',
  },
)

export const VpcEndpointIdListSchema = t.Array(VpcEndpointIdSchema)

export const DescribeVpcEndpointsRequestSchema = t.Object(
  { VpcEndpointIds: t.Intersect([VpcEndpointIdListSchema, t.Unknown()]) },
  {
    title: 'DescribeVpcEndpointsRequest',
    description:
      'Container for request parameters to the <code><a>DescribeVpcEndpoints</a></code> operation. Specifies the list of VPC endpoints to be described.',
  },
)

export const DissociatePackageRequestSchema = t.Object(
  {},
  {
    title: 'DissociatePackageRequest',
    description:
      ' Container for request parameters to <code> <a>DissociatePackage</a> </code> operation. ',
  },
)

export const DryRunSchema = t.Boolean()

export const GetCompatibleElasticsearchVersionsRequestSchema = t.Object(
  {},
  {
    title: 'GetCompatibleElasticsearchVersionsRequest',
    description:
      ' Container for request parameters to <code> <a>GetCompatibleElasticsearchVersions</a> </code> operation. ',
  },
)

export const GetPackageVersionHistoryRequestSchema = t.Object(
  {},
  {
    title: 'GetPackageVersionHistoryRequest',
    description:
      ' Container for request parameters to <code> <a>GetPackageVersionHistory</a> </code> operation. ',
  },
)

export const GetUpgradeHistoryRequestSchema = t.Object(
  {},
  {
    title: 'GetUpgradeHistoryRequest',
    description:
      ' Container for request parameters to <code> <a>GetUpgradeHistory</a> </code> operation. ',
  },
)

export const GetUpgradeStatusRequestSchema = t.Object(
  {},
  {
    title: 'GetUpgradeStatusRequest',
    description:
      ' Container for request parameters to <code> <a>GetUpgradeStatus</a> </code> operation. ',
  },
)

export const InstanceCountSchema = t.Integer({
  minimum: 1,
  maximum: 9007199254740991,
  description: 'Specifies the number of EC2 instances in the Elasticsearch domain.',
})

export const InstanceRoleSchema = t.String()

export const ListDomainNamesRequestSchema = t.Object(
  {},
  {
    title: 'ListDomainNamesRequest',
    description:
      ' Container for the parameters to the <code><a>ListDomainNames</a></code> operation.',
  },
)

export const ListDomainsForPackageRequestSchema = t.Object(
  {},
  {
    title: 'ListDomainsForPackageRequest',
    description:
      ' Container for request parameters to <code> <a>ListDomainsForPackage</a> </code> operation. ',
  },
)

export const ListElasticsearchInstanceTypesRequestSchema = t.Object(
  {},
  {
    title: 'ListElasticsearchInstanceTypesRequest',
    description:
      ' Container for the parameters to the <code> <a>ListElasticsearchInstanceTypes</a> </code> operation. ',
  },
)

export const ListElasticsearchVersionsRequestSchema = t.Object(
  {},
  {
    title: 'ListElasticsearchVersionsRequest',
    description:
      '<p> Container for the parameters to the <code> <a>ListElasticsearchVersions</a> </code> operation. <p> Use <code> <a>MaxResults</a> </code> to control the maximum number of results to retrieve in a single call. </p> <p> Use <code> <a>NextToken</a> </code> in response to retrieve more results. If the received response does not contain a NextToken, then there are no more results to retrieve. </p> </p>',
  },
)

export const ListPackagesForDomainRequestSchema = t.Object(
  {},
  {
    title: 'ListPackagesForDomainRequest',
    description:
      ' Container for request parameters to <code> <a>ListPackagesForDomain</a> </code> operation. ',
  },
)

export const ListTagsRequestSchema = t.Object(
  {},
  {
    title: 'ListTagsRequest',
    description:
      'Container for the parameters to the <code><a>ListTags</a></code> operation. Specify the <code>ARN</code> for the Elasticsearch domain to which the tags are attached that you want to view are attached.',
  },
)

export const ListVpcEndpointAccessRequestSchema = t.Object(
  {},
  {
    title: 'ListVpcEndpointAccessRequest',
    description:
      'Retrieves information about each principal that is allowed to access a given Amazon OpenSearch Service domain through the use of an interface VPC endpoint',
  },
)

export const ListVpcEndpointsForDomainRequestSchema = t.Object(
  {},
  {
    title: 'ListVpcEndpointsForDomainRequest',
    description:
      'Container for request parameters to the <code><a>ListVpcEndpointsForDomain</a></code> operation. Specifies the domain whose VPC endpoints will be listed.',
  },
)

export const ListVpcEndpointsRequestSchema = t.Object(
  {},
  {
    title: 'ListVpcEndpointsRequest',
    description:
      'Container for request parameters to the <code><a>ListVpcEndpoints</a></code> operation.',
  },
)

export const LogTypeSchema = t.UnionEnum(
  ['INDEX_SLOW_LOGS', 'SEARCH_SLOW_LOGS', 'ES_APPLICATION_LOGS', 'AUDIT_LOGS'],
  {
    description:
      'Type of Log File, it can be one of the following: <ul> <li>INDEX_SLOW_LOGS: Index slow logs contain insert requests that took more time than configured index query log threshold to execute.</li> <li>SEARCH_SLOW_LOGS: Search slow logs contain search queries that took more time than configured search query log threshold to execute.</li> <li>ES_APPLICATION_LOGS: Elasticsearch application logs contain information about errors and warnings raised during the operation of the service and can be useful for troubleshooting.</li> <li>AUDIT_LOGS: Audit logs contain records of user requests for access from the domain.</li> </ul> ',
    default: undefined,
  },
)

export const PurchaseReservedElasticsearchInstanceOfferingRequestSchema = t.Object(
  {
    ReservedElasticsearchInstanceOfferingId: t.Intersect([GUIDSchema, t.Unknown()]),
    ReservationName: t.Intersect([ReservationTokenSchema, t.Unknown()]),
    InstanceCount: t.Optional(t.Intersect([InstanceCountSchema, t.Unknown()])),
  },
  {
    title: 'PurchaseReservedElasticsearchInstanceOfferingRequest',
    description:
      'Container for parameters to <code>PurchaseReservedElasticsearchInstanceOffering</code>',
  },
)

export const RejectInboundCrossClusterSearchConnectionRequestSchema = t.Object(
  {},
  {
    title: 'RejectInboundCrossClusterSearchConnectionRequest',
    description:
      'Container for the parameters to the <code><a>RejectInboundCrossClusterSearchConnection</a></code> operation.',
  },
)

export const RemoveTagsRequestSchema = t.Object(
  {
    ARN: t.Intersect([ARNSchema, t.Unknown()]),
    TagKeys: t.Intersect([StringListSchema, t.Unknown()]),
  },
  {
    title: 'RemoveTagsRequest',
    description:
      'Container for the parameters to the <code><a>RemoveTags</a></code> operation. Specify the <code>ARN</code> for the Elasticsearch domain from which you want to remove the specified <code>TagKey</code>.',
  },
)

export const RevokeVpcEndpointAccessRequestSchema = t.Object(
  { Account: t.Intersect([AWSAccountSchema, t.Unknown()]) },
  {
    title: 'RevokeVpcEndpointAccessRequest',
    description:
      'Revokes access to an Amazon OpenSearch Service domain that was provided through an interface VPC endpoint.',
  },
)

export const StartElasticsearchServiceSoftwareUpdateRequestSchema = t.Object(
  { DomainName: t.Intersect([DomainNameSchema, t.Unknown()]) },
  {
    title: 'StartElasticsearchServiceSoftwareUpdateRequest',
    description:
      'Container for the parameters to the <code><a>StartElasticsearchServiceSoftwareUpdate</a></code> operation. Specifies the name of the Elasticsearch domain that you wish to schedule a service software update on.',
  },
)

export const UpdateElasticsearchDomainConfigRequestSchema = t.Object(
  {
    ElasticsearchClusterConfig: t.Optional(
      t.Intersect([ElasticsearchClusterConfigSchema, t.Unknown()]),
    ),
    EBSOptions: t.Optional(t.Intersect([EBSOptionsSchema, t.Unknown()])),
    SnapshotOptions: t.Optional(t.Intersect([SnapshotOptionsSchema, t.Unknown()])),
    VPCOptions: t.Optional(t.Intersect([VPCOptionsSchema, t.Unknown()])),
    CognitoOptions: t.Optional(t.Intersect([CognitoOptionsSchema, t.Unknown()])),
    AdvancedOptions: t.Optional(t.Intersect([AdvancedOptionsSchema, t.Unknown()])),
    AccessPolicies: t.Optional(t.Intersect([PolicyDocumentSchema, t.Unknown()])),
    LogPublishingOptions: t.Optional(t.Intersect([LogPublishingOptionsSchema, t.Unknown()])),
    DomainEndpointOptions: t.Optional(t.Intersect([DomainEndpointOptionsSchema, t.Unknown()])),
    AdvancedSecurityOptions: t.Optional(
      t.Intersect([AdvancedSecurityOptionsInputSchema, t.Unknown()]),
    ),
    NodeToNodeEncryptionOptions: t.Optional(
      t.Intersect([NodeToNodeEncryptionOptionsSchema, t.Unknown()]),
    ),
    EncryptionAtRestOptions: t.Optional(t.Intersect([EncryptionAtRestOptionsSchema, t.Unknown()])),
    AutoTuneOptions: t.Optional(t.Intersect([AutoTuneOptionsSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([DryRunSchema, t.Unknown()])),
  },
  {
    title: 'UpdateElasticsearchDomainConfigRequest',
    description:
      'Container for the parameters to the <code><a>UpdateElasticsearchDomain</a></code> operation. Specifies the type and number of instances in the domain cluster.',
  },
)

export const UpdatePackageRequestSchema = t.Object(
  {
    PackageID: t.Intersect([PackageIDSchema, t.Unknown()]),
    PackageSource: PackageSourceSchema,
    PackageDescription: t.Optional(t.Intersect([PackageDescriptionSchema, t.Unknown()])),
    CommitMessage: t.Optional(t.Intersect([CommitMessageSchema, t.Unknown()])),
  },
  {
    title: 'UpdatePackageRequest',
    description:
      ' Container for request parameters to <code> <a>UpdatePackage</a> </code> operation. ',
  },
)

export const UpdateVpcEndpointRequestSchema = t.Object(
  {
    VpcEndpointId: t.Intersect([VpcEndpointIdSchema, t.Unknown()]),
    VpcOptions: t.Intersect([VPCOptionsSchema, t.Unknown()]),
  },
  {
    title: 'UpdateVpcEndpointRequest',
    description: 'Modifies an Amazon OpenSearch Service-managed interface VPC endpoint.',
  },
)

export const UpgradeElasticsearchDomainRequestSchema = t.Object(
  {
    DomainName: DomainNameSchema,
    TargetVersion: t.Intersect([ElasticsearchVersionStringSchema, t.Unknown()]),
    PerformCheckOnly: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    title: 'UpgradeElasticsearchDomainRequest',
    description:
      ' Container for request parameters to <code> <a>UpgradeElasticsearchDomain</a> </code> operation. ',
  },
)
