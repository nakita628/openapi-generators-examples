import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const OwnerIdSchema = type('string').narrow(
  (data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'),
)

export type OwnerId = typeof OwnerIdSchema.infer

export const DomainNameSchema = type('string')
  .and(/[a-z][a-z0-9\-]+/)
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 28 || ctx.mustBe('at most 28 characters'))
  .describe(
    'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
  )

export type DomainName = typeof DomainNameSchema.infer

export const RegionSchema = type('string')

export type Region = typeof RegionSchema.infer

export const DomainInformationSchema = type({
  'OwnerId?': OwnerIdSchema,
  DomainName: DomainNameSchema,
  'Region?': RegionSchema,
})

export type DomainInformation = typeof DomainInformationSchema.infer

export const CrossClusterSearchConnectionIdSchema = type('string')

export type CrossClusterSearchConnectionId = typeof CrossClusterSearchConnectionIdSchema.infer

export const InboundCrossClusterSearchConnectionStatusCodeSchema = type(
  "'PENDING_ACCEPTANCE' | 'APPROVED' | 'REJECTING' | 'REJECTED' | 'DELETING' | 'DELETED'",
)

export type InboundCrossClusterSearchConnectionStatusCode =
  typeof InboundCrossClusterSearchConnectionStatusCodeSchema.infer

export const CrossClusterSearchConnectionStatusMessageSchema = type('string')

export type CrossClusterSearchConnectionStatusMessage =
  typeof CrossClusterSearchConnectionStatusMessageSchema.infer

export const InboundCrossClusterSearchConnectionStatusSchema = type({
  'StatusCode?': type(InboundCrossClusterSearchConnectionStatusCodeSchema).and(
    type('unknown').describe(
      '<p>The state code for inbound connection. This can be one of the following:</p> <ul> <li>PENDING_ACCEPTANCE: Inbound connection is not yet accepted by destination domain owner.</li> <li>APPROVED: Inbound connection is pending acceptance by destination domain owner.</li> <li>REJECTING: Inbound connection rejection is in process.</li> <li>REJECTED: Inbound connection is rejected.</li> <li>DELETING: Inbound connection deletion is in progress.</li> <li>DELETED: Inbound connection is deleted and cannot be used further.</li> </ul>',
    ),
  ),
  'Message?': type(CrossClusterSearchConnectionStatusMessageSchema).and(
    type('unknown').describe('Specifies verbose information for the inbound connection status.'),
  ),
}).describe('Specifies the coonection status of an inbound cross-cluster search connection.')

export type InboundCrossClusterSearchConnectionStatus =
  typeof InboundCrossClusterSearchConnectionStatusSchema.infer

export const InboundCrossClusterSearchConnectionSchema = type({
  'SourceDomainInfo?': type(DomainInformationSchema).and(
    type('unknown').describe(
      'Specifies the <code><a>DomainInformation</a></code> for the source Elasticsearch domain.',
    ),
  ),
  'DestinationDomainInfo?': type(DomainInformationSchema).and(
    type('unknown').describe(
      'Specifies the <code><a>DomainInformation</a></code> for the destination Elasticsearch domain.',
    ),
  ),
  'CrossClusterSearchConnectionId?': type(CrossClusterSearchConnectionIdSchema).and(
    type('unknown').describe(
      'Specifies the connection id for the inbound cross-cluster search connection.',
    ),
  ),
  'ConnectionStatus?': type(InboundCrossClusterSearchConnectionStatusSchema).and(
    type('unknown').describe(
      'Specifies the <code><a>InboundCrossClusterSearchConnectionStatus</a></code> for the outbound connection.',
    ),
  ),
}).describe('Specifies details of an inbound connection.')

export type InboundCrossClusterSearchConnection =
  typeof InboundCrossClusterSearchConnectionSchema.infer

export const AcceptInboundCrossClusterSearchConnectionResponseSchema = type({
  'CrossClusterSearchConnection?': type(InboundCrossClusterSearchConnectionSchema).and(
    type('unknown').describe(
      'Specifies the <code><a>InboundCrossClusterSearchConnection</a></code> of accepted inbound connection. ',
    ),
  ),
}).describe(
  'The result of a <code><a>AcceptInboundCrossClusterSearchConnection</a></code> operation. Contains details of accepted inbound connection.',
)

export type AcceptInboundCrossClusterSearchConnectionResponse =
  typeof AcceptInboundCrossClusterSearchConnectionResponseSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const LimitExceededExceptionSchema = type('unknown')

export type LimitExceededException = typeof LimitExceededExceptionSchema.infer

export const DisabledOperationExceptionSchema = type('unknown')

export type DisabledOperationException = typeof DisabledOperationExceptionSchema.infer

export const TagKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .describe(
    'A string of length from 1 to 128 characters that specifies the key for a Tag. Tag keys must be unique for the Elasticsearch domain to which they are attached.',
  )

export type TagKey = typeof TagKeySchema.infer

export const TagValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .describe(
    'A string of length from 0 to 256 characters that specifies the value for a Tag. Tag values can be null and do not have to be unique in a tag set.',
  )

export type TagValue = typeof TagValueSchema.infer

export const TagSchema = type({
  Key: type(TagKeySchema).and(
    type('unknown').describe(
      'Specifies the <code>TagKey</code>, the name of the tag. Tag keys must be unique for the Elasticsearch domain to which they are attached.',
    ),
  ),
  Value: type(TagValueSchema).and(
    type('unknown').describe(
      'Specifies the <code>TagValue</code>, the value assigned to the corresponding tag key. Tag values can be null and do not have to be unique in a tag set. For example, you can have a key value pair in a tag set of <code>project : Trinity</code> and <code>cost-center : Trinity</code>',
    ),
  ),
}).describe('Specifies a key value pair for a resource tag.')

export type Tag = typeof TagSchema.infer

export const BaseExceptionSchema = type('unknown')

export type BaseException = typeof BaseExceptionSchema.infer

export const ValidationExceptionSchema = type('unknown')

export type ValidationException = typeof ValidationExceptionSchema.infer

export const InternalExceptionSchema = type('unknown')

export type InternalException = typeof InternalExceptionSchema.infer

export const PackageIDSchema = type('string')

export type PackageID = typeof PackageIDSchema.infer

export const PackageNameSchema = type('string')
  .and(/[a-z][a-z0-9\-]+/)
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 28 || ctx.mustBe('at most 28 characters'))

export type PackageName = typeof PackageNameSchema.infer

export const PackageTypeSchema = type("'TXT-DICTIONARY'")

export type PackageType = typeof PackageTypeSchema.infer

export const LastUpdatedSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type LastUpdated = typeof LastUpdatedSchema.infer

export const DomainPackageStatusSchema = type(
  "'ASSOCIATING' | 'ASSOCIATION_FAILED' | 'ACTIVE' | 'DISSOCIATING' | 'DISSOCIATION_FAILED'",
)

export type DomainPackageStatus = typeof DomainPackageStatusSchema.infer

export const PackageVersionSchema = type('string')

export type PackageVersion = typeof PackageVersionSchema.infer

export const ReferencePathSchema = type('string')

export type ReferencePath = typeof ReferencePathSchema.infer

export const ErrorTypeSchema = type('string')

export type ErrorType = typeof ErrorTypeSchema.infer

export const ErrorMessageSchema = type('string')

export type ErrorMessage = typeof ErrorMessageSchema.infer

export const ErrorDetailsSchema = type({
  'ErrorType?': ErrorTypeSchema,
  'ErrorMessage?': ErrorMessageSchema,
})

export type ErrorDetails = typeof ErrorDetailsSchema.infer

export const DomainPackageDetailsSchema = type({
  'PackageID?': type(PackageIDSchema).and(type('unknown').describe('Internal ID of the package.')),
  'PackageName?': type(PackageNameSchema).and(
    type('unknown').describe('User specified name of the package.'),
  ),
  'PackageType?': type(PackageTypeSchema).and(
    type('unknown').describe('Currently supports only TXT-DICTIONARY.'),
  ),
  'LastUpdated?': type(LastUpdatedSchema).and(
    type('unknown').describe('Timestamp of the most-recent update to the association status.'),
  ),
  'DomainName?': type(DomainNameSchema).and(
    type('unknown').describe("Name of the domain you've associated a package with."),
  ),
  'DomainPackageStatus?': type(DomainPackageStatusSchema).and(
    type('unknown').describe(
      'State of the association. Values are ASSOCIATING/ASSOCIATION_FAILED/ACTIVE/DISSOCIATING/DISSOCIATION_FAILED.',
    ),
  ),
  'PackageVersion?': PackageVersionSchema,
  'ReferencePath?': type(ReferencePathSchema).and(
    type('unknown').describe(
      'The relative path on Amazon ES nodes, which can be used as synonym_path when the package is synonym file.',
    ),
  ),
  'ErrorDetails?': type(ErrorDetailsSchema).and(
    type('unknown').describe(
      'Additional information if the package is in an error state. Null otherwise.',
    ),
  ),
}).describe('Information on a package that is associated with a domain.')

export type DomainPackageDetails = typeof DomainPackageDetailsSchema.infer

export const AssociatePackageResponseSchema = type({
  'DomainPackageDetails?': type(DomainPackageDetailsSchema).and(
    type('unknown').describe('<code>DomainPackageDetails</code>'),
  ),
}).describe(
  ' Container for response returned by <code> <a>AssociatePackage</a> </code> operation. ',
)

export type AssociatePackageResponse = typeof AssociatePackageResponseSchema.infer

export const AccessDeniedExceptionSchema = type('unknown')

export type AccessDeniedException = typeof AccessDeniedExceptionSchema.infer

export const ConflictExceptionSchema = type('unknown')

export type ConflictException = typeof ConflictExceptionSchema.infer

export const PrincipalTypeSchema = type("'AWS_ACCOUNT' | 'AWS_SERVICE'").describe(
  'Specifies the type of AWS account permitted to manage VPC endpoints.: <ul> <li>AWS_ACCOUNT: Indicates that the account is owned by an AWS user.</li> <li>AWS_SERVICE: Indicates the the account is owned by an AWS service.</li> </ul> ',
)

export type PrincipalType = typeof PrincipalTypeSchema.infer

export const StringSchema = type('string')

export type String = typeof StringSchema.infer

export const AuthorizedPrincipalSchema = type({
  'PrincipalType?': type(PrincipalTypeSchema).and(
    type('unknown').describe('The type of principal.'),
  ),
  'Principal?': type(StringSchema).and(
    type('unknown').describe('The IAM principal that is allowed access to the domain.'),
  ),
}).describe(
  'Information about an account or service that has access to an Amazon OpenSearch Service domain through the use of an interface VPC endpoint.',
)

export type AuthorizedPrincipal = typeof AuthorizedPrincipalSchema.infer

export const AuthorizeVpcEndpointAccessResponseSchema = type({
  AuthorizedPrincipal: type(AuthorizedPrincipalSchema).and(
    type('unknown').describe(
      'Information about the account or service that was provided access to the domain.',
    ),
  ),
}).describe(
  'Container for response parameters to the <code><a>AuthorizeVpcEndpointAccess</a></code> operation. Contains the account ID and the type of the account being authorized to access the VPC endpoint.',
)

export type AuthorizeVpcEndpointAccessResponse =
  typeof AuthorizeVpcEndpointAccessResponseSchema.infer

export const BooleanSchema = type('boolean')

export type Boolean = typeof BooleanSchema.infer

export const DeploymentStatusSchema = type(
  "'PENDING_UPDATE' | 'IN_PROGRESS' | 'COMPLETED' | 'NOT_ELIGIBLE' | 'ELIGIBLE'",
)

export type DeploymentStatus = typeof DeploymentStatusSchema.infer

export const DeploymentCloseDateTimeStampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type DeploymentCloseDateTimeStamp = typeof DeploymentCloseDateTimeStampSchema.infer

export const ServiceSoftwareOptionsSchema = type({
  'CurrentVersion?': type(StringSchema).and(
    type('unknown').describe('The current service software version that is present on the domain.'),
  ),
  'NewVersion?': type(StringSchema).and(
    type('unknown').describe('The new service software version if one is available.'),
  ),
  'UpdateAvailable?': type(BooleanSchema).and(
    type('unknown').describe(
      '<code>True</code> if you are able to update you service software version. <code>False</code> if you are not able to update your service software version. ',
    ),
  ),
  'Cancellable?': type(BooleanSchema).and(
    type('unknown').describe(
      '<code>True</code> if you are able to cancel your service software version update. <code>False</code> if you are not able to cancel your service software version. ',
    ),
  ),
  'UpdateStatus?': type(DeploymentStatusSchema).and(
    type('unknown').describe(
      'The status of your service software update. This field can take the following values: <code>ELIGIBLE</code>, <code>PENDING_UPDATE</code>, <code>IN_PROGRESS</code>, <code>COMPLETED</code>, and <code>NOT_ELIGIBLE</code>.',
    ),
  ),
  'Description?': type(StringSchema).and(
    type('unknown').describe('The description of the <code>UpdateStatus</code>.'),
  ),
  'AutomatedUpdateDate?': type(DeploymentCloseDateTimeStampSchema).and(
    type('unknown').describe(
      'Timestamp, in Epoch time, until which you can manually request a service software update. After this date, we automatically update your service software.',
    ),
  ),
  'OptionalDeployment?': type(BooleanSchema).and(
    type('unknown').describe(
      '<code>True</code> if a service software is never automatically updated. <code>False</code> if a service software is automatically updated after <code>AutomatedUpdateDate</code>. ',
    ),
  ),
}).describe('The current options of an Elasticsearch domain service software options.')

export type ServiceSoftwareOptions = typeof ServiceSoftwareOptionsSchema.infer

export const CancelElasticsearchServiceSoftwareUpdateResponseSchema = type({
  'ServiceSoftwareOptions?': type(ServiceSoftwareOptionsSchema).and(
    type('unknown').describe('The current status of the Elasticsearch service software update.'),
  ),
}).describe(
  'The result of a <code>CancelElasticsearchServiceSoftwareUpdate</code> operation. Contains the status of the update.',
)

export type CancelElasticsearchServiceSoftwareUpdateResponse =
  typeof CancelElasticsearchServiceSoftwareUpdateResponseSchema.infer

export const DomainIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .describe('Unique identifier for an Elasticsearch domain.')

export type DomainId = typeof DomainIdSchema.infer

export const ARNSchema = type('string').describe(
  'The Amazon Resource Name (ARN) of the Elasticsearch domain. See <a href="http://docs.aws.amazon.com/IAM/latest/UserGuide/index.html?Using_Identifiers.html" target="_blank">Identifiers for IAM Entities</a> in <i>Using AWS Identity and Access Management</i> for more information.',
)

export type ARN = typeof ARNSchema.infer

export const ServiceUrlSchema = type('string').describe(
  'The endpoint to which service requests are submitted. For example, <code>search-imdb-movies-oopcnjfn6ugofer3zx5iadxxca.eu-west-1.es.amazonaws.com</code> or <code>doc-imdb-movies-oopcnjfn6ugofer3zx5iadxxca.eu-west-1.es.amazonaws.com</code>.',
)

export type ServiceUrl = typeof ServiceUrlSchema.infer

export const EndpointsMapSchema = type({ '[string]': ServiceUrlSchema })

export type EndpointsMap = typeof EndpointsMapSchema.infer

export const ElasticsearchVersionStringSchema = type('string').and(
  /^[0-9]{1}\.[0-9]{1,2}$|^OpenSearch_[0-9]{1,2}\.[0-9]{1,2}$/,
)

export type ElasticsearchVersionString = typeof ElasticsearchVersionStringSchema.infer

export const ESPartitionInstanceTypeSchema = type.enumerated(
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
)

export type ESPartitionInstanceType = typeof ESPartitionInstanceTypeSchema.infer

export const IntegerClassSchema = type('number.integer')

export type IntegerClass = typeof IntegerClassSchema.infer

export const ZoneAwarenessConfigSchema = type({
  'AvailabilityZoneCount?': type(IntegerClassSchema).and(
    type('unknown').describe(
      'An integer value to indicate the number of availability zones for a domain when zone awareness is enabled. This should be equal to number of subnets if VPC endpoints is enabled',
    ),
  ),
}).describe(
  'Specifies the zone awareness configuration for the domain cluster, such as the number of availability zones.',
)

export type ZoneAwarenessConfig = typeof ZoneAwarenessConfigSchema.infer

export const ESWarmPartitionInstanceTypeSchema = type(
  "'ultrawarm1.medium.elasticsearch' | 'ultrawarm1.large.elasticsearch'",
)

export type ESWarmPartitionInstanceType = typeof ESWarmPartitionInstanceTypeSchema.infer

export const ColdStorageOptionsSchema = type({
  Enabled: type(BooleanSchema).and(
    type('unknown').describe('Enable cold storage option. Accepted values true or false'),
  ),
}).describe('Specifies the configuration for cold storage options such as enabled')

export type ColdStorageOptions = typeof ColdStorageOptionsSchema.infer

export const ElasticsearchClusterConfigSchema = type({
  'InstanceType?': type(ESPartitionInstanceTypeSchema).and(
    type('unknown').describe(
      'The instance type for an Elasticsearch cluster. UltraWarm instance types are not supported for data instances.',
    ),
  ),
  'InstanceCount?': type(IntegerClassSchema).and(
    type('unknown').describe('The number of instances in the specified domain cluster.'),
  ),
  'DedicatedMasterEnabled?': type(BooleanSchema).and(
    type('unknown').describe(
      'A boolean value to indicate whether a dedicated master node is enabled. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-managedomains.html#es-managedomains-dedicatedmasternodes" target="_blank">About Dedicated Master Nodes</a> for more information.',
    ),
  ),
  'ZoneAwarenessEnabled?': type(BooleanSchema).and(
    type('unknown').describe(
      'A boolean value to indicate whether zone awareness is enabled. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-managedomains.html#es-managedomains-zoneawareness" target="_blank">About Zone Awareness</a> for more information.',
    ),
  ),
  'ZoneAwarenessConfig?': type(ZoneAwarenessConfigSchema).and(
    type('unknown').describe(
      'Specifies the zone awareness configuration for a domain when zone awareness is enabled.',
    ),
  ),
  'DedicatedMasterType?': type(ESPartitionInstanceTypeSchema).and(
    type('unknown').describe('The instance type for a dedicated master node.'),
  ),
  'DedicatedMasterCount?': type(IntegerClassSchema).and(
    type('unknown').describe(
      'Total number of dedicated master nodes, active and on standby, for the cluster.',
    ),
  ),
  'WarmEnabled?': type(BooleanSchema).and(type('unknown').describe('True to enable warm storage.')),
  'WarmType?': type(ESWarmPartitionInstanceTypeSchema).and(
    type('unknown').describe("The instance type for the Elasticsearch cluster's warm nodes."),
  ),
  'WarmCount?': type(IntegerClassSchema).and(
    type('unknown').describe('The number of warm nodes in the cluster.'),
  ),
  'ColdStorageOptions?': type(ColdStorageOptionsSchema).and(
    type('unknown').describe(
      'Specifies the <code>ColdStorageOptions</code> config for Elasticsearch Domain',
    ),
  ),
}).describe(
  'Specifies the configuration for the domain cluster, such as the type and number of instances.',
)

export type ElasticsearchClusterConfig = typeof ElasticsearchClusterConfigSchema.infer

export const VolumeTypeSchema = type("'standard' | 'gp2' | 'io1' | 'gp3'").describe(
  ' The type of EBS volume, standard, gp2, gp3 or io1. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-ebs" target="_blank">Configuring EBS-based Storage</a>for more information.',
)

export type VolumeType = typeof VolumeTypeSchema.infer

export const EBSOptionsSchema = type({
  'EBSEnabled?': type(BooleanSchema).and(
    type('unknown').describe('Specifies whether EBS-based storage is enabled.'),
  ),
  'VolumeType?': type(VolumeTypeSchema).and(
    type('unknown').describe(' Specifies the volume type for EBS-based storage.'),
  ),
  'VolumeSize?': type(IntegerClassSchema).and(
    type('unknown').describe(' Integer to specify the size of an EBS volume.'),
  ),
  'Iops?': type(IntegerClassSchema).and(
    type('unknown').describe('Specifies the IOPS for Provisioned IOPS And GP3 EBS volume (SSD).'),
  ),
  'Throughput?': type(IntegerClassSchema).and(
    type('unknown').describe('Specifies the Throughput for GP3 EBS volume (SSD).'),
  ),
}).describe(
  'Options to enable, disable, and specify the properties of EBS storage volumes. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-ebs" target="_blank"> Configuring EBS-based Storage</a>.',
)

export type EBSOptions = typeof EBSOptionsSchema.infer

export const PolicyDocumentSchema = type('string').describe(
  'Access policy rules for an Elasticsearch domain service endpoints. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-access-policies" target="_blank">Configuring Access Policies</a> in the <i>Amazon Elasticsearch Service Developer Guide</i>. The maximum size of a policy document is 100 KB.',
)

export type PolicyDocument = typeof PolicyDocumentSchema.infer

export const SnapshotOptionsSchema = type({
  'AutomatedSnapshotStartHour?': type(IntegerClassSchema).and(
    type('unknown').describe(
      'Specifies the time, in UTC format, when the service takes a daily automated snapshot of the specified Elasticsearch domain. Default value is <code>0</code> hours.',
    ),
  ),
}).describe(
  'Specifies the time, in UTC format, when the service takes a daily automated snapshot of the specified Elasticsearch domain. Default value is <code>0</code> hours.',
)

export type SnapshotOptions = typeof SnapshotOptionsSchema.infer

export const StringListSchema = type(StringSchema).array()

export type StringList = typeof StringListSchema.infer

export const VPCDerivedInfoSchema = type({
  'VPCId?': type(StringSchema).and(
    type('unknown').describe(
      'The VPC Id for the Elasticsearch domain. Exists only if the domain was created with VPCOptions.',
    ),
  ),
  'SubnetIds?': type(StringListSchema).and(
    type('unknown').describe('Specifies the subnets for VPC endpoint.'),
  ),
  'AvailabilityZones?': type(StringListSchema).and(
    type('unknown').describe(
      'The availability zones for the Elasticsearch domain. Exists only if the domain was created with VPCOptions.',
    ),
  ),
  'SecurityGroupIds?': type(StringListSchema).and(
    type('unknown').describe('Specifies the security groups for VPC endpoint.'),
  ),
}).describe(
  'Options to specify the subnets and security groups for VPC endpoint. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-vpc.html" target="_blank"> VPC Endpoints for Amazon Elasticsearch Service Domains</a>.',
)

export type VPCDerivedInfo = typeof VPCDerivedInfoSchema.infer

export const UserPoolIdSchema = type('string')
  .and(/[\w-]+_[0-9a-zA-Z]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 55 || ctx.mustBe('at most 55 characters'))

export type UserPoolId = typeof UserPoolIdSchema.infer

export const IdentityPoolIdSchema = type('string')
  .and(/[\w-]+:[0-9a-f-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 55 || ctx.mustBe('at most 55 characters'))

export type IdentityPoolId = typeof IdentityPoolIdSchema.infer

export const RoleArnSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type RoleArn = typeof RoleArnSchema.infer

export const CognitoOptionsSchema = type({
  'Enabled?': type(BooleanSchema).and(
    type('unknown').describe('Specifies the option to enable Cognito for Kibana authentication.'),
  ),
  'UserPoolId?': type(UserPoolIdSchema).and(
    type('unknown').describe('Specifies the Cognito user pool ID for Kibana authentication.'),
  ),
  'IdentityPoolId?': type(IdentityPoolIdSchema).and(
    type('unknown').describe('Specifies the Cognito identity pool ID for Kibana authentication.'),
  ),
  'RoleArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      'Specifies the role ARN that provides Elasticsearch permissions for accessing Cognito resources.',
    ),
  ),
}).describe(
  'Options to specify the Cognito user and identity pools for Kibana authentication. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-cognito-auth.html" target="_blank">Amazon Cognito Authentication for Kibana</a>.',
)

export type CognitoOptions = typeof CognitoOptionsSchema.infer

export const KmsKeyIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))

export type KmsKeyId = typeof KmsKeyIdSchema.infer

export const EncryptionAtRestOptionsSchema = type({
  'Enabled?': type(BooleanSchema).and(
    type('unknown').describe('Specifies the option to enable Encryption At Rest.'),
  ),
  'KmsKeyId?': type(KmsKeyIdSchema).and(
    type('unknown').describe(' Specifies the KMS Key ID for Encryption At Rest options.'),
  ),
}).describe('Specifies the Encryption At Rest Options.')

export type EncryptionAtRestOptions = typeof EncryptionAtRestOptionsSchema.infer

export const NodeToNodeEncryptionOptionsSchema = type({
  'Enabled?': type(BooleanSchema).and(
    type('unknown').describe('Specify true to enable node-to-node encryption.'),
  ),
}).describe('Specifies the node-to-node encryption options.')

export type NodeToNodeEncryptionOptions = typeof NodeToNodeEncryptionOptionsSchema.infer

export const AdvancedOptionsSchema = type({ '[string]': StringSchema }).describe(
  '<p> Exposes select native Elasticsearch configuration values from <code>elasticsearch.yml</code>. Currently, the following advanced options are available:</p> <ul> <li>Option to allow references to indices in an HTTP request body. Must be <code>false</code> when configuring access to individual sub-resources. By default, the value is <code>true</code>. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-advanced-options" target="_blank">Configuration Advanced Options</a> for more information.</li> <li>Option to specify the percentage of heap space that is allocated to field data. By default, this setting is unbounded.</li> </ul> <p>For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-advanced-options">Configuring Advanced Options</a>.</p>',
)

export type AdvancedOptions = typeof AdvancedOptionsSchema.infer

export const CloudWatchLogsLogGroupArnSchema = type('string').describe(
  'ARN of the Cloudwatch log group to which log needs to be published.',
)

export type CloudWatchLogsLogGroupArn = typeof CloudWatchLogsLogGroupArnSchema.infer

export const LogPublishingOptionSchema = type({
  'CloudWatchLogsLogGroupArn?': CloudWatchLogsLogGroupArnSchema,
  'Enabled?': type(BooleanSchema).and(
    type('unknown').describe(' Specifies whether given log publishing option is enabled or not.'),
  ),
}).describe(
  'Log Publishing option that is set for given domain. <br/>Attributes and their details: <ul> <li>CloudWatchLogsLogGroupArn: ARN of the Cloudwatch log group to which log needs to be published.</li> <li>Enabled: Whether the log publishing for given log type is enabled or not</li> </ul> ',
)

export type LogPublishingOption = typeof LogPublishingOptionSchema.infer

export const LogPublishingOptionsSchema = type({ '[string]': LogPublishingOptionSchema })

export type LogPublishingOptions = typeof LogPublishingOptionsSchema.infer

export const TLSSecurityPolicySchema = type(
  "'Policy-Min-TLS-1-0-2019-07' | 'Policy-Min-TLS-1-2-2019-07'",
)

export type TLSSecurityPolicy = typeof TLSSecurityPolicySchema.infer

export const DomainNameFqdnSchema = type('string')
  .and(/^(((?!-)[A-Za-z0-9-]{0,62}[A-Za-z0-9])\.)+((?!-)[A-Za-z0-9-]{1,62}[A-Za-z0-9])$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type DomainNameFqdn = typeof DomainNameFqdnSchema.infer

export const DomainEndpointOptionsSchema = type({
  'EnforceHTTPS?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specify if only HTTPS endpoint should be enabled for the Elasticsearch domain.',
    ),
  ),
  'TLSSecurityPolicy?': type(TLSSecurityPolicySchema).and(
    type('unknown').describe(
      'Specify the TLS security policy that needs to be applied to the HTTPS endpoint of Elasticsearch domain. <br/> It can be one of the following values: <ul> <li><b>Policy-Min-TLS-1-0-2019-07: </b> TLS security policy which supports TLSv1.0 and higher.</li> <li><b>Policy-Min-TLS-1-2-2019-07: </b> TLS security policy which supports only TLSv1.2</li> </ul> ',
    ),
  ),
  'CustomEndpointEnabled?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specify if custom endpoint should be enabled for the Elasticsearch domain.',
    ),
  ),
  'CustomEndpoint?': type(DomainNameFqdnSchema).and(
    type('unknown').describe('Specify the fully qualified domain for your custom endpoint.'),
  ),
  'CustomEndpointCertificateArn?': type(ARNSchema).and(
    type('unknown').describe('Specify ACM certificate ARN for your custom endpoint.'),
  ),
}).describe('Options to configure endpoint for the Elasticsearch domain.')

export type DomainEndpointOptions = typeof DomainEndpointOptionsSchema.infer

export const SAMLMetadataSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1048576 || ctx.mustBe('at most 1048576 characters'))

export type SAMLMetadata = typeof SAMLMetadataSchema.infer

export const SAMLEntityIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type SAMLEntityId = typeof SAMLEntityIdSchema.infer

export const SAMLIdpSchema = type({
  MetadataContent: type(SAMLMetadataSchema).and(
    type('unknown').describe('The Metadata of the SAML application in xml format.'),
  ),
  EntityId: type(SAMLEntityIdSchema).and(
    type('unknown').describe('The unique Entity ID of the application in SAML Identity Provider.'),
  ),
}).describe("Specifies the SAML Identity Provider's information.")

export type SAMLIdp = typeof SAMLIdpSchema.infer

export const SAMLOptionsOutputSchema = type({
  'Enabled?': type(BooleanSchema).and(type('unknown').describe('True if SAML is enabled.')),
  'Idp?': type(SAMLIdpSchema).and(
    type('unknown').describe("Describes the SAML Identity Provider's information."),
  ),
  'SubjectKey?': type(StringSchema).and(
    type('unknown').describe('The key used for matching the SAML Subject attribute.'),
  ),
  'RolesKey?': type(StringSchema).and(
    type('unknown').describe('The key used for matching the SAML Roles attribute.'),
  ),
  'SessionTimeoutMinutes?': type(IntegerClassSchema).and(
    type('unknown').describe(
      'The duration, in minutes, after which a user session becomes inactive.',
    ),
  ),
}).describe('Describes the SAML application configured for the domain.')

export type SAMLOptionsOutput = typeof SAMLOptionsOutputSchema.infer

export const DisableTimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type DisableTimestamp = typeof DisableTimestampSchema.infer

export const AdvancedSecurityOptionsSchema = type({
  'Enabled?': type(BooleanSchema).and(
    type('unknown').describe('True if advanced security is enabled.'),
  ),
  'InternalUserDatabaseEnabled?': type(BooleanSchema).and(
    type('unknown').describe('True if the internal user database is enabled.'),
  ),
  'SAMLOptions?': type(SAMLOptionsOutputSchema).and(
    type('unknown').describe('Describes the SAML application configured for a domain.'),
  ),
  'AnonymousAuthDisableDate?': type(DisableTimestampSchema).and(
    type('unknown').describe(
      'Specifies the Anonymous Auth Disable Date when Anonymous Auth is enabled.',
    ),
  ),
  'AnonymousAuthEnabled?': type(BooleanSchema).and(
    type('unknown').describe(
      'True if Anonymous auth is enabled. Anonymous auth can be enabled only when AdvancedSecurity is enabled on existing domains.',
    ),
  ),
}).describe(
  'Specifies the advanced security configuration: whether advanced security is enabled, whether the internal database option is enabled.',
)

export type AdvancedSecurityOptions = typeof AdvancedSecurityOptionsSchema.infer

export const AutoTuneStateSchema = type(
  "'ENABLED' | 'DISABLED' | 'ENABLE_IN_PROGRESS' | 'DISABLE_IN_PROGRESS' | 'DISABLED_AND_ROLLBACK_SCHEDULED' | 'DISABLED_AND_ROLLBACK_IN_PROGRESS' | 'DISABLED_AND_ROLLBACK_COMPLETE' | 'DISABLED_AND_ROLLBACK_ERROR' | 'ERROR'",
).describe(
  'Specifies the Auto-Tune state for the Elasticsearch domain. For valid states see the <a href="https://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/auto-tune.html" target="_blank">Developer Guide</a>.',
)

export type AutoTuneState = typeof AutoTuneStateSchema.infer

export const AutoTuneOptionsOutputSchema = type({
  'State?': type(AutoTuneStateSchema).and(
    type('unknown').describe(
      'Specifies the <code>AutoTuneState</code> for the Elasticsearch domain.',
    ),
  ),
  'ErrorMessage?': type(StringSchema).and(
    type('unknown').describe(
      'Specifies the error message while enabling or disabling the Auto-Tune.',
    ),
  ),
}).describe(
  'Specifies the Auto-Tune options: the Auto-Tune desired state for the domain and list of maintenance schedules.',
)

export type AutoTuneOptionsOutput = typeof AutoTuneOptionsOutputSchema.infer

export const GUIDSchema = type('string').and(
  /\p{XDigit}{8}-\p{XDigit}{4}-\p{XDigit}{4}-\p{XDigit}{4}-\p{XDigit}{12}/u,
)

export type GUID = typeof GUIDSchema.infer

export const MessageSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type Message = typeof MessageSchema.infer

export const ChangeProgressDetailsSchema = type({
  'ChangeId?': type(GUIDSchema).and(
    type('unknown').describe(
      'The unique change identifier associated with a specific domain configuration change.',
    ),
  ),
  'Message?': type(MessageSchema).and(
    type('unknown').describe(
      'Contains an optional message associated with the domain configuration change.',
    ),
  ),
}).describe('Specifies change details of the domain configuration change.')

export type ChangeProgressDetails = typeof ChangeProgressDetailsSchema.infer

export const ElasticsearchDomainStatusSchema = type({
  DomainId: type(DomainIdSchema).and(
    type('unknown').describe('The unique identifier for the specified Elasticsearch domain.'),
  ),
  DomainName: type(DomainNameSchema).and(
    type('unknown').describe(
      'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
    ),
  ),
  ARN: type(ARNSchema).and(
    type('unknown').describe(
      'The Amazon resource name (ARN) of an Elasticsearch domain. See <a href="http://docs.aws.amazon.com/IAM/latest/UserGuide/index.html?Using_Identifiers.html" target="_blank">Identifiers for IAM Entities</a> in <i>Using AWS Identity and Access Management</i> for more information.',
    ),
  ),
  'Created?': type(BooleanSchema).and(
    type('unknown').describe(
      'The domain creation status. <code>True</code> if the creation of an Elasticsearch domain is complete. <code>False</code> if domain creation is still in progress.',
    ),
  ),
  'Deleted?': type(BooleanSchema).and(
    type('unknown').describe(
      'The domain deletion status. <code>True</code> if a delete request has been received for the domain but resource cleanup is still in progress. <code>False</code> if the domain has not been deleted. Once domain deletion is complete, the status of the domain is no longer returned.',
    ),
  ),
  'Endpoint?': type(ServiceUrlSchema).and(
    type('unknown').describe(
      'The Elasticsearch domain endpoint that you use to submit index and search requests.',
    ),
  ),
  'Endpoints?': type(EndpointsMapSchema).and(
    type('unknown').describe(
      "Map containing the Elasticsearch domain endpoints used to submit index and search requests. Example <code>key, value</code>: <code>'vpc','vpc-endpoint-h2dsd34efgyghrtguk5gt6j2foh4.us-east-1.es.amazonaws.com'</code>.",
    ),
  ),
  'Processing?': type(BooleanSchema).and(
    type('unknown').describe(
      'The status of the Elasticsearch domain configuration. <code>True</code> if Amazon Elasticsearch Service is processing configuration changes. <code>False</code> if the configuration is active.',
    ),
  ),
  'UpgradeProcessing?': type(BooleanSchema).and(
    type('unknown').describe(
      'The status of an Elasticsearch domain version upgrade. <code>True</code> if Amazon Elasticsearch Service is undergoing a version upgrade. <code>False</code> if the configuration is active.',
    ),
  ),
  'ElasticsearchVersion?': ElasticsearchVersionStringSchema,
  ElasticsearchClusterConfig: type(ElasticsearchClusterConfigSchema).and(
    type('unknown').describe('The type and number of instances in the domain cluster.'),
  ),
  'EBSOptions?': type(EBSOptionsSchema).and(
    type('unknown').describe(
      'The <code>EBSOptions</code> for the specified domain. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-ebs" target="_blank">Configuring EBS-based Storage</a> for more information.',
    ),
  ),
  'AccessPolicies?': type(PolicyDocumentSchema).and(
    type('unknown').describe(' IAM access policy as a JSON-formatted string.'),
  ),
  'SnapshotOptions?': type(SnapshotOptionsSchema).and(
    type('unknown').describe('Specifies the status of the <code>SnapshotOptions</code>'),
  ),
  'VPCOptions?': type(VPCDerivedInfoSchema).and(
    type('unknown').describe(
      'The <code>VPCOptions</code> for the specified domain. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-vpc.html" target="_blank">VPC Endpoints for Amazon Elasticsearch Service Domains</a>.',
    ),
  ),
  'CognitoOptions?': type(CognitoOptionsSchema).and(
    type('unknown').describe(
      'The <code>CognitoOptions</code> for the specified domain. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-cognito-auth.html" target="_blank">Amazon Cognito Authentication for Kibana</a>.',
    ),
  ),
  'EncryptionAtRestOptions?': type(EncryptionAtRestOptionsSchema).and(
    type('unknown').describe(' Specifies the status of the <code>EncryptionAtRestOptions</code>.'),
  ),
  'NodeToNodeEncryptionOptions?': type(NodeToNodeEncryptionOptionsSchema).and(
    type('unknown').describe(
      'Specifies the status of the <code>NodeToNodeEncryptionOptions</code>.',
    ),
  ),
  'AdvancedOptions?': type(AdvancedOptionsSchema).and(
    type('unknown').describe('Specifies the status of the <code>AdvancedOptions</code>'),
  ),
  'LogPublishingOptions?': type(LogPublishingOptionsSchema).and(
    type('unknown').describe('Log publishing options for the given domain.'),
  ),
  'ServiceSoftwareOptions?': type(ServiceSoftwareOptionsSchema).and(
    type('unknown').describe("The current status of the Elasticsearch domain's service software."),
  ),
  'DomainEndpointOptions?': type(DomainEndpointOptionsSchema).and(
    type('unknown').describe("The current status of the Elasticsearch domain's endpoint options."),
  ),
  'AdvancedSecurityOptions?': type(AdvancedSecurityOptionsSchema).and(
    type('unknown').describe(
      "The current status of the Elasticsearch domain's advanced security options.",
    ),
  ),
  'AutoTuneOptions?': type(AutoTuneOptionsOutputSchema).and(
    type('unknown').describe("The current status of the Elasticsearch domain's Auto-Tune options."),
  ),
  'ChangeProgressDetails?': type(ChangeProgressDetailsSchema).and(
    type('unknown').describe('Specifies change details of the domain configuration change.'),
  ),
}).describe('The current status of an Elasticsearch domain.')

export type ElasticsearchDomainStatus = typeof ElasticsearchDomainStatusSchema.infer

export const CreateElasticsearchDomainResponseSchema = type({
  'DomainStatus?': type(ElasticsearchDomainStatusSchema).and(
    type('unknown').describe('The status of the newly created Elasticsearch domain. '),
  ),
}).describe(
  'The result of a <code>CreateElasticsearchDomain</code> operation. Contains the status of the newly created Elasticsearch domain.',
)

export type CreateElasticsearchDomainResponse = typeof CreateElasticsearchDomainResponseSchema.infer

export const UsernameSchema = type('string').narrow(
  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
)

export type Username = typeof UsernameSchema.infer

export const PasswordSchema = type('string').narrow(
  (data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'),
)

export type Password = typeof PasswordSchema.infer

export const MasterUserOptionsSchema = type({
  'MasterUserARN?': type(ARNSchema).and(
    type('unknown').describe('ARN for the master user (if IAM is enabled).'),
  ),
  'MasterUserName?': type(UsernameSchema).and(
    type('unknown').describe(
      "The master user's username, which is stored in the Amazon Elasticsearch Service domain's internal database.",
    ),
  ),
  'MasterUserPassword?': type(PasswordSchema).and(
    type('unknown').describe(
      "The master user's password, which is stored in the Amazon Elasticsearch Service domain's internal database.",
    ),
  ),
}).describe('Credentials for the master user: username and password, ARN, or both.')

export type MasterUserOptions = typeof MasterUserOptionsSchema.infer

export const BackendRoleSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type BackendRole = typeof BackendRoleSchema.infer

export const SAMLOptionsInputSchema = type({
  'Enabled?': type(BooleanSchema).and(type('unknown').describe('True if SAML is enabled.')),
  'Idp?': type(SAMLIdpSchema).and(
    type('unknown').describe("Specifies the SAML Identity Provider's information."),
  ),
  'MasterUserName?': type(UsernameSchema).and(
    type('unknown').describe(
      "The SAML master username, which is stored in the Amazon Elasticsearch Service domain's internal database.",
    ),
  ),
  'MasterBackendRole?': type(BackendRoleSchema).and(
    type('unknown').describe('The backend role to which the SAML master user is mapped to.'),
  ),
  'SubjectKey?': type(StringSchema).and(
    type('unknown').describe('The key to use for matching the SAML Subject attribute.'),
  ),
  'RolesKey?': type(StringSchema).and(
    type('unknown').describe('The key to use for matching the SAML Roles attribute.'),
  ),
  'SessionTimeoutMinutes?': type(IntegerClassSchema).and(
    type('unknown').describe(
      'The duration, in minutes, after which a user session becomes inactive. Acceptable values are between 1 and 1440, and the default value is 60.',
    ),
  ),
}).describe('Specifies the SAML application configuration for the domain.')

export type SAMLOptionsInput = typeof SAMLOptionsInputSchema.infer

export const AutoTuneDesiredStateSchema = type("'ENABLED' | 'DISABLED'").describe(
  'Specifies the Auto-Tune desired state. Valid values are ENABLED, DISABLED.',
)

export type AutoTuneDesiredState = typeof AutoTuneDesiredStateSchema.infer

export const StartAtSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type StartAt = typeof StartAtSchema.infer

export const DurationValueSchema = type('number.integer >= 1 & number.integer <= 24').describe(
  ' Integer to specify the value of a maintenance schedule duration. See the <a href="https://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/auto-tune.html" target="_blank">Developer Guide</a> for more information.',
)

export type DurationValue = typeof DurationValueSchema.infer

export const TimeUnitSchema = type("'HOURS'").describe(
  'Specifies the unit of a maintenance schedule duration. Valid value is HOUR. See the <a href="https://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/auto-tune.html" target="_blank">Developer Guide</a> for more information.',
)

export type TimeUnit = typeof TimeUnitSchema.infer

export const DurationSchema = type({
  'Value?': type(DurationValueSchema).and(
    type('unknown').describe(
      ' Integer to specify the value of a maintenance schedule duration. See the <a href="https://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/auto-tune.html" target="_blank">Developer Guide</a> for more information.',
    ),
  ),
  'Unit?': type(TimeUnitSchema).and(
    type('unknown').describe(
      'Specifies the unit of a maintenance schedule duration. Valid value is HOURS. See the <a href="https://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/auto-tune.html" target="_blank">Developer Guide</a> for more information.',
    ),
  ),
}).describe(
  'Specifies maintenance schedule duration: duration value and duration unit. See the <a href="https://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/auto-tune.html" target="_blank">Developer Guide</a> for more information.',
)

export type Duration = typeof DurationSchema.infer

export const AutoTuneMaintenanceScheduleSchema = type({
  'StartAt?': type(StartAtSchema).and(
    type('unknown').describe('Specifies timestamp at which Auto-Tune maintenance schedule start. '),
  ),
  'Duration?': type(DurationSchema).and(
    type('unknown').describe(
      'Specifies maintenance schedule duration: duration value and duration unit. See the <a href="https://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/auto-tune.html" target="_blank">Developer Guide</a> for more information.',
    ),
  ),
  'CronExpressionForRecurrence?': type(StringSchema).and(
    type('unknown').describe(
      'Specifies cron expression for a recurring maintenance schedule. See the <a href="https://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/auto-tune.html" target="_blank">Developer Guide</a> for more information.',
    ),
  ),
}).describe(
  'Specifies Auto-Tune maitenance schedule. See the <a href="https://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/auto-tune.html" target="_blank">Developer Guide</a> for more information.',
)

export type AutoTuneMaintenanceSchedule = typeof AutoTuneMaintenanceScheduleSchema.infer

export const AutoTuneMaintenanceScheduleListSchema = type(
  type(AutoTuneMaintenanceScheduleSchema).array(),
).and(type('unknown[] <= 100'))

export type AutoTuneMaintenanceScheduleList = typeof AutoTuneMaintenanceScheduleListSchema.infer

export const InvalidTypeExceptionSchema = type('unknown')

export type InvalidTypeException = typeof InvalidTypeExceptionSchema.infer

export const ResourceAlreadyExistsExceptionSchema = type('unknown')

export type ResourceAlreadyExistsException = typeof ResourceAlreadyExistsExceptionSchema.infer

export const ConnectionAliasSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
)

export type ConnectionAlias = typeof ConnectionAliasSchema.infer

export const OutboundCrossClusterSearchConnectionStatusCodeSchema = type(
  "'PENDING_ACCEPTANCE' | 'VALIDATING' | 'VALIDATION_FAILED' | 'PROVISIONING' | 'ACTIVE' | 'REJECTED' | 'DELETING' | 'DELETED'",
)

export type OutboundCrossClusterSearchConnectionStatusCode =
  typeof OutboundCrossClusterSearchConnectionStatusCodeSchema.infer

export const OutboundCrossClusterSearchConnectionStatusSchema = type({
  'StatusCode?': type(OutboundCrossClusterSearchConnectionStatusCodeSchema).and(
    type('unknown').describe(
      '<p>The state code for outbound connection. This can be one of the following:</p> <ul> <li>VALIDATING: The outbound connection request is being validated.</li> <li>VALIDATION_FAILED: Validation failed for the connection request.</li> <li>PENDING_ACCEPTANCE: Outbound connection request is validated and is not yet accepted by destination domain owner.</li> <li>PROVISIONING: Outbound connection request is in process.</li> <li>ACTIVE: Outbound connection is active and ready to use.</li> <li>REJECTED: Outbound connection request is rejected by destination domain owner.</li> <li>DELETING: Outbound connection deletion is in progress.</li> <li>DELETED: Outbound connection is deleted and cannot be used further.</li> </ul>',
    ),
  ),
  'Message?': type(CrossClusterSearchConnectionStatusMessageSchema).and(
    type('unknown').describe('Specifies verbose information for the outbound connection status.'),
  ),
}).describe('Specifies the connection status of an outbound cross-cluster search connection.')

export type OutboundCrossClusterSearchConnectionStatus =
  typeof OutboundCrossClusterSearchConnectionStatusSchema.infer

export const CreateOutboundCrossClusterSearchConnectionResponseSchema = type({
  'SourceDomainInfo?': type(DomainInformationSchema).and(
    type('unknown').describe(
      'Specifies the <code><a>DomainInformation</a></code> for the source Elasticsearch domain.',
    ),
  ),
  'DestinationDomainInfo?': type(DomainInformationSchema).and(
    type('unknown').describe(
      'Specifies the <code><a>DomainInformation</a></code> for the destination Elasticsearch domain.',
    ),
  ),
  'ConnectionAlias?': type(ConnectionAliasSchema).and(
    type('unknown').describe(
      'Specifies the connection alias provided during the create connection request.',
    ),
  ),
  'ConnectionStatus?': type(OutboundCrossClusterSearchConnectionStatusSchema).and(
    type('unknown').describe(
      'Specifies the <code><a>OutboundCrossClusterSearchConnectionStatus</a></code> for the newly created connection.',
    ),
  ),
  'CrossClusterSearchConnectionId?': type(CrossClusterSearchConnectionIdSchema).and(
    type('unknown').describe(
      'Unique id for the created outbound connection, which is used for subsequent operations on connection.',
    ),
  ),
}).describe(
  'The result of a <code><a>CreateOutboundCrossClusterSearchConnection</a></code> request. Contains the details of the newly created cross-cluster search connection.',
)

export type CreateOutboundCrossClusterSearchConnectionResponse =
  typeof CreateOutboundCrossClusterSearchConnectionResponseSchema.infer

export const PackageDescriptionSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
)

export type PackageDescription = typeof PackageDescriptionSchema.infer

export const PackageStatusSchema = type(
  "'COPYING' | 'COPY_FAILED' | 'VALIDATING' | 'VALIDATION_FAILED' | 'AVAILABLE' | 'DELETING' | 'DELETED' | 'DELETE_FAILED'",
)

export type PackageStatus = typeof PackageStatusSchema.infer

export const CreatedAtSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type CreatedAt = typeof CreatedAtSchema.infer

export const PackageDetailsSchema = type({
  'PackageID?': type(PackageIDSchema).and(type('unknown').describe('Internal ID of the package.')),
  'PackageName?': type(PackageNameSchema).and(
    type('unknown').describe('User specified name of the package.'),
  ),
  'PackageType?': type(PackageTypeSchema).and(
    type('unknown').describe('Currently supports only TXT-DICTIONARY.'),
  ),
  'PackageDescription?': type(PackageDescriptionSchema).and(
    type('unknown').describe('User-specified description of the package.'),
  ),
  'PackageStatus?': type(PackageStatusSchema).and(
    type('unknown').describe(
      'Current state of the package. Values are COPYING/COPY_FAILED/AVAILABLE/DELETING/DELETE_FAILED',
    ),
  ),
  'CreatedAt?': type(CreatedAtSchema).and(
    type('unknown').describe('Timestamp which tells creation date of the package.'),
  ),
  'LastUpdatedAt?': LastUpdatedSchema,
  'AvailablePackageVersion?': PackageVersionSchema,
  'ErrorDetails?': type(ErrorDetailsSchema).and(
    type('unknown').describe(
      'Additional information if the package is in an error state. Null otherwise.',
    ),
  ),
}).describe('Basic information about a package.')

export type PackageDetails = typeof PackageDetailsSchema.infer

export const CreatePackageResponseSchema = type({
  'PackageDetails?': type(PackageDetailsSchema).and(
    type('unknown').describe('Information about the package <code>PackageDetails</code>.'),
  ),
}).describe(' Container for response returned by <code> <a>CreatePackage</a> </code> operation. ')

export type CreatePackageResponse = typeof CreatePackageResponseSchema.infer

export const S3BucketNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))

export type S3BucketName = typeof S3BucketNameSchema.infer

export const S3KeySchema = type('string')

export type S3Key = typeof S3KeySchema.infer

export const VpcEndpointIdSchema = type('string')
  .and(/^aos-[a-zA-Z0-9]*$/)
  .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type VpcEndpointId = typeof VpcEndpointIdSchema.infer

export const AWSAccountSchema = type('string').and(/^[0-9]+$/)

export type AWSAccount = typeof AWSAccountSchema.infer

export const DomainArnSchema = type('string')
  .and(/arn:aws[a-z\-]*:[a-z]+:[a-z0-9\-]+:[0-9]+:domain\/[a-z0-9\-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type DomainArn = typeof DomainArnSchema.infer

export const VpcEndpointStatusSchema = type(
  "'CREATING' | 'CREATE_FAILED' | 'ACTIVE' | 'UPDATING' | 'UPDATE_FAILED' | 'DELETING' | 'DELETE_FAILED'",
).describe(
  'Specifies the current status of the VPC endpoint: <ul> <li>CREATING: Indicates that the VPC endpoint is currently being created.</li> <li>CREATE_FAILED: Indicates that the VPC endpoint creation failed.</li> <li>ACTIVE: Indicates that the VPC endpoint is currently active.</li> <li>UPDATING: Indicates that the VPC endpoint is currently being updated.</li> <li>UPDATE_FAILED: Indicates that the VPC endpoint update failed.</li> <li>DELETING: Indicates that the VPC endpoint is currently being deleted.</li> <li>DELETE_FAILED: Indicates that the VPC endpoint deletion failed.</li> </ul> ',
)

export type VpcEndpointStatus = typeof VpcEndpointStatusSchema.infer

export const EndpointSchema = type('string').and(/^[A-Za-z0-9\-\.]+$/)

export type Endpoint = typeof EndpointSchema.infer

export const VpcEndpointSchema = type({
  'VpcEndpointId?': type(VpcEndpointIdSchema).and(
    type('unknown').describe('The unique identifier of the endpoint.'),
  ),
  'VpcEndpointOwner?': type(AWSAccountSchema).and(
    type('unknown').describe('The creator of the endpoint.'),
  ),
  'DomainArn?': type(DomainArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the domain associated with the endpoint.',
    ),
  ),
  'VpcOptions?': type(VPCDerivedInfoSchema).and(
    type('unknown').describe(
      'Options to specify the subnets and security groups for an Amazon OpenSearch Service VPC endpoint.',
    ),
  ),
  'Status?': type(VpcEndpointStatusSchema).and(
    type('unknown').describe('The current status of the endpoint.'),
  ),
  'Endpoint?': type(EndpointSchema).and(
    type('unknown').describe('The connection endpoint ID for connecting to the domain.'),
  ),
}).describe(
  'The connection endpoint for connecting to an Amazon OpenSearch Service domain through a proxy.',
)

export type VpcEndpoint = typeof VpcEndpointSchema.infer

export const CreateVpcEndpointResponseSchema = type({
  VpcEndpoint: type(VpcEndpointSchema).and(
    type('unknown').describe('Information about the newly created VPC endpoint.'),
  ),
}).describe(
  'Container for response parameters to the <code><a>CreateVpcEndpoint</a></code> operation. Contains the configuration and status of the VPC Endpoint being created.',
)

export type CreateVpcEndpointResponse = typeof CreateVpcEndpointResponseSchema.infer

export const DeleteElasticsearchDomainResponseSchema = type({
  'DomainStatus?': type(ElasticsearchDomainStatusSchema).and(
    type('unknown').describe('The status of the Elasticsearch domain being deleted.'),
  ),
}).describe(
  'The result of a <code>DeleteElasticsearchDomain</code> request. Contains the status of the pending deletion, or no status if the domain and all of its resources have been deleted.',
)

export type DeleteElasticsearchDomainResponse = typeof DeleteElasticsearchDomainResponseSchema.infer

export const DeleteInboundCrossClusterSearchConnectionResponseSchema = type({
  'CrossClusterSearchConnection?': type(InboundCrossClusterSearchConnectionSchema).and(
    type('unknown').describe(
      'Specifies the <code><a>InboundCrossClusterSearchConnection</a></code> of deleted inbound connection. ',
    ),
  ),
}).describe(
  'The result of a <code><a>DeleteInboundCrossClusterSearchConnection</a></code> operation. Contains details of deleted inbound connection.',
)

export type DeleteInboundCrossClusterSearchConnectionResponse =
  typeof DeleteInboundCrossClusterSearchConnectionResponseSchema.infer

export const OutboundCrossClusterSearchConnectionSchema = type({
  'SourceDomainInfo?': type(DomainInformationSchema).and(
    type('unknown').describe(
      'Specifies the <code><a>DomainInformation</a></code> for the source Elasticsearch domain.',
    ),
  ),
  'DestinationDomainInfo?': type(DomainInformationSchema).and(
    type('unknown').describe(
      'Specifies the <code><a>DomainInformation</a></code> for the destination Elasticsearch domain.',
    ),
  ),
  'CrossClusterSearchConnectionId?': type(CrossClusterSearchConnectionIdSchema).and(
    type('unknown').describe(
      'Specifies the connection id for the outbound cross-cluster search connection.',
    ),
  ),
  'ConnectionAlias?': type(ConnectionAliasSchema).and(
    type('unknown').describe(
      'Specifies the connection alias for the outbound cross-cluster search connection.',
    ),
  ),
  'ConnectionStatus?': type(OutboundCrossClusterSearchConnectionStatusSchema).and(
    type('unknown').describe(
      'Specifies the <code><a>OutboundCrossClusterSearchConnectionStatus</a></code> for the outbound connection.',
    ),
  ),
}).describe('Specifies details of an outbound connection.')

export type OutboundCrossClusterSearchConnection =
  typeof OutboundCrossClusterSearchConnectionSchema.infer

export const DeleteOutboundCrossClusterSearchConnectionResponseSchema = type({
  'CrossClusterSearchConnection?': type(OutboundCrossClusterSearchConnectionSchema).and(
    type('unknown').describe(
      'Specifies the <code><a>OutboundCrossClusterSearchConnection</a></code> of deleted outbound connection. ',
    ),
  ),
}).describe(
  'The result of a <code><a>DeleteOutboundCrossClusterSearchConnection</a></code> operation. Contains details of deleted outbound connection.',
)

export type DeleteOutboundCrossClusterSearchConnectionResponse =
  typeof DeleteOutboundCrossClusterSearchConnectionResponseSchema.infer

export const DeletePackageResponseSchema = type({
  'PackageDetails?': type(PackageDetailsSchema).and(
    type('unknown').describe('<code>PackageDetails</code>'),
  ),
}).describe(' Container for response parameters to <code> <a>DeletePackage</a> </code> operation. ')

export type DeletePackageResponse = typeof DeletePackageResponseSchema.infer

export const VpcEndpointSummarySchema = type({
  'VpcEndpointId?': type(VpcEndpointIdSchema).and(
    type('unknown').describe('The unique identifier of the endpoint.'),
  ),
  'VpcEndpointOwner?': type(StringSchema).and(
    type('unknown').describe('The creator of the endpoint.'),
  ),
  'DomainArn?': type(DomainArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the domain associated with the endpoint.',
    ),
  ),
  'Status?': type(VpcEndpointStatusSchema).and(
    type('unknown').describe('The current status of the endpoint.'),
  ),
}).describe('Summary information for an Amazon OpenSearch Service-managed VPC endpoint.')

export type VpcEndpointSummary = typeof VpcEndpointSummarySchema.infer

export const DeleteVpcEndpointResponseSchema = type({
  VpcEndpointSummary: type(VpcEndpointSummarySchema).and(
    type('unknown').describe(
      'Information about the deleted endpoint, including its current status (<code>DELETING</code> or <code>DELETE_FAILED</code>).',
    ),
  ),
}).describe(
  'Container for response parameters to the <code><a>DeleteVpcEndpoint</a></code> operation. Contains the summarized detail of the VPC Endpoint being deleted.',
)

export type DeleteVpcEndpointResponse = typeof DeleteVpcEndpointResponseSchema.infer

export const AutoTuneTypeSchema = type("'SCHEDULED_ACTION'").describe(
  'Specifies Auto-Tune type. Valid value is SCHEDULED_ACTION. ',
)

export type AutoTuneType = typeof AutoTuneTypeSchema.infer

export const AutoTuneDateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).describe('Specifies timestamp for the Auto-Tune action scheduled for the domain. ')

export type AutoTuneDate = typeof AutoTuneDateSchema.infer

export const ScheduledAutoTuneActionTypeSchema = type(
  "'JVM_HEAP_SIZE_TUNING' | 'JVM_YOUNG_GEN_TUNING'",
).describe(
  'Specifies Auto-Tune action type. Valid values are JVM_HEAP_SIZE_TUNING and JVM_YOUNG_GEN_TUNING. ',
)

export type ScheduledAutoTuneActionType = typeof ScheduledAutoTuneActionTypeSchema.infer

export const ScheduledAutoTuneDescriptionSchema = type('string').describe(
  'Specifies Auto-Tune action description. ',
)

export type ScheduledAutoTuneDescription = typeof ScheduledAutoTuneDescriptionSchema.infer

export const ScheduledAutoTuneSeverityTypeSchema = type("'LOW' | 'MEDIUM' | 'HIGH'").describe(
  'Specifies Auto-Tune action severity. Valid values are LOW, MEDIUM and HIGH. ',
)

export type ScheduledAutoTuneSeverityType = typeof ScheduledAutoTuneSeverityTypeSchema.infer

export const ScheduledAutoTuneDetailsSchema = type({
  'Date?': type(AutoTuneDateSchema).and(
    type('unknown').describe(
      'Specifies timestamp for the Auto-Tune action scheduled for the domain. ',
    ),
  ),
  'ActionType?': type(ScheduledAutoTuneActionTypeSchema).and(
    type('unknown').describe(
      'Specifies Auto-Tune action type. Valid values are JVM_HEAP_SIZE_TUNING and JVM_YOUNG_GEN_TUNING. ',
    ),
  ),
  'Action?': type(ScheduledAutoTuneDescriptionSchema).and(
    type('unknown').describe('Specifies Auto-Tune action description. '),
  ),
  'Severity?': type(ScheduledAutoTuneSeverityTypeSchema).and(
    type('unknown').describe(
      'Specifies Auto-Tune action severity. Valid values are LOW, MEDIUM and HIGH. ',
    ),
  ),
}).describe(
  'Specifies details of the scheduled Auto-Tune action. See the <a href="https://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/auto-tune.html" target="_blank">Developer Guide</a> for more information. ',
)

export type ScheduledAutoTuneDetails = typeof ScheduledAutoTuneDetailsSchema.infer

export const AutoTuneDetailsSchema = type({
  'ScheduledAutoTuneDetails?': ScheduledAutoTuneDetailsSchema,
}).describe(
  'Specifies details of the Auto-Tune action. See the <a href="https://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/auto-tune.html" target="_blank">Developer Guide</a> for more information. ',
)

export type AutoTuneDetails = typeof AutoTuneDetailsSchema.infer

export const AutoTuneSchema = type({
  'AutoTuneType?': type(AutoTuneTypeSchema).and(
    type('unknown').describe('Specifies Auto-Tune type. Valid value is SCHEDULED_ACTION. '),
  ),
  'AutoTuneDetails?': type(AutoTuneDetailsSchema).and(
    type('unknown').describe(
      'Specifies details of the Auto-Tune action. See the <a href="https://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/auto-tune.html" target="_blank">Developer Guide</a> for more information. ',
    ),
  ),
}).describe('Specifies Auto-Tune type and Auto-Tune action details. ')

export type AutoTune = typeof AutoTuneSchema.infer

export const AutoTuneListSchema = type(AutoTuneSchema).array()

export type AutoTuneList = typeof AutoTuneListSchema.infer

export const NextTokenSchema = type('string').describe(
  ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
)

export type NextToken = typeof NextTokenSchema.infer

export const DescribeDomainAutoTunesResponseSchema = type({
  'AutoTunes?': type(AutoTuneListSchema).and(
    type('unknown').describe(
      'Specifies the list of setting adjustments that Auto-Tune has made to the domain. See the <a href="https://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/auto-tune.html" target="_blank">Developer Guide</a> for more information.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe('Specifies an identifier to allow retrieval of paginated results.'),
  ),
}).describe(
  'The result of <code>DescribeDomainAutoTunes</code> request. See the <a href="https://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/auto-tune.html" target="_blank">Developer Guide</a> for more information. ',
)

export type DescribeDomainAutoTunesResponse = typeof DescribeDomainAutoTunesResponseSchema.infer

export const UpdateTimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type UpdateTimestamp = typeof UpdateTimestampSchema.infer

export const OverallChangeStatusSchema = type(
  "'PENDING' | 'PROCESSING' | 'COMPLETED' | 'FAILED'",
).describe('The overall status value of the domain configuration change.')

export type OverallChangeStatus = typeof OverallChangeStatusSchema.infer

export const TotalNumberOfStagesSchema = type('number.integer')

export type TotalNumberOfStages = typeof TotalNumberOfStagesSchema.infer

export const ChangeProgressStageNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type ChangeProgressStageName = typeof ChangeProgressStageNameSchema.infer

export const ChangeProgressStageStatusSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type ChangeProgressStageStatus = typeof ChangeProgressStageStatusSchema.infer

export const DescriptionSchema = type('string')

export type Description = typeof DescriptionSchema.infer

export const ChangeProgressStageSchema = type({
  'Name?': type(ChangeProgressStageNameSchema).and(
    type('unknown').describe('The name of the specific progress stage.'),
  ),
  'Status?': type(ChangeProgressStageStatusSchema).and(
    type('unknown').describe('The overall status of a specific progress stage.'),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('The description of the progress stage.'),
  ),
  'LastUpdated?': type(LastUpdatedSchema).and(
    type('unknown').describe('The last updated timestamp of the progress stage.'),
  ),
}).describe('A progress stage details of a specific domain configuration change.')

export type ChangeProgressStage = typeof ChangeProgressStageSchema.infer

export const ChangeProgressStageListSchema = type(ChangeProgressStageSchema)
  .array()
  .describe('The list of progress stages of a specific domain configuration change.')

export type ChangeProgressStageList = typeof ChangeProgressStageListSchema.infer

export const ChangeProgressStatusDetailsSchema = type({
  'ChangeId?': type(GUIDSchema).and(
    type('unknown').describe(
      'The unique change identifier associated with a specific domain configuration change.',
    ),
  ),
  'StartTime?': type(UpdateTimestampSchema).and(
    type('unknown').describe('The time at which the configuration change is made on the domain.'),
  ),
  'Status?': type(OverallChangeStatusSchema).and(
    type('unknown').describe(
      'The overall status of the domain configuration change. This field can take the following values: <code>PENDING</code>, <code>PROCESSING</code>, <code>COMPLETED</code> and <code>FAILED</code>',
    ),
  ),
  'PendingProperties?': type(StringListSchema).and(
    type('unknown').describe(
      'The list of properties involved in the domain configuration change that are still in pending.',
    ),
  ),
  'CompletedProperties?': type(StringListSchema).and(
    type('unknown').describe(
      'The list of properties involved in the domain configuration change that are completed.',
    ),
  ),
  'TotalNumberOfStages?': type(TotalNumberOfStagesSchema).and(
    type('unknown').describe('The total number of stages required for the configuration change.'),
  ),
  'ChangeProgressStages?': type(ChangeProgressStageListSchema).and(
    type('unknown').describe(
      'The specific stages that the domain is going through to perform the configuration change.',
    ),
  ),
}).describe('The progress details of a specific domain configuration change.')

export type ChangeProgressStatusDetails = typeof ChangeProgressStatusDetailsSchema.infer

export const DescribeDomainChangeProgressResponseSchema = type({
  'ChangeProgressStatus?': type(ChangeProgressStatusDetailsSchema).and(
    type('unknown').describe(
      'Progress information for the configuration change that is requested in the <code>DescribeDomainChangeProgress</code> request. ',
    ),
  ),
}).describe(
  'The result of a <code>DescribeDomainChangeProgress</code> request. Contains the progress information of the requested domain change. ',
)

export type DescribeDomainChangeProgressResponse =
  typeof DescribeDomainChangeProgressResponseSchema.infer

export const DescribeElasticsearchDomainResponseSchema = type({
  DomainStatus: type(ElasticsearchDomainStatusSchema).and(
    type('unknown').describe('The current status of the Elasticsearch domain.'),
  ),
}).describe(
  'The result of a <code>DescribeElasticsearchDomain</code> request. Contains the status of the domain specified in the request.',
)

export type DescribeElasticsearchDomainResponse =
  typeof DescribeElasticsearchDomainResponseSchema.infer

export const UIntValueSchema = type('number.integer >= 0')

export type UIntValue = typeof UIntValueSchema.infer

export const OptionStateSchema = type(
  "'RequiresIndexDocuments' | 'Processing' | 'Active'",
).describe(
  '<p>The state of a requested change. One of the following:</p> <ul> <li>Processing: The request change is still in-process.</li> <li>Active: The request change is processed and deployed to the Elasticsearch domain.</li> </ul>',
)

export type OptionState = typeof OptionStateSchema.infer

export const OptionStatusSchema = type({
  CreationDate: type(UpdateTimestampSchema).and(
    type('unknown').describe('Timestamp which tells the creation date for the entity.'),
  ),
  UpdateDate: type(UpdateTimestampSchema).and(
    type('unknown').describe('Timestamp which tells the last updated time for the entity.'),
  ),
  'UpdateVersion?': type(UIntValueSchema).and(
    type('unknown').describe('Specifies the latest version for the entity.'),
  ),
  State: type(OptionStateSchema).and(
    type('unknown').describe('Provides the <code>OptionState</code> for the Elasticsearch domain.'),
  ),
  'PendingDeletion?': type(BooleanSchema).and(
    type('unknown').describe('Indicates whether the Elasticsearch domain is being deleted.'),
  ),
}).describe('Provides the current status of the entity.')

export type OptionStatus = typeof OptionStatusSchema.infer

export const ElasticsearchVersionStatusSchema = type({
  Options: type(ElasticsearchVersionStringSchema).and(
    type('unknown').describe(
      ' Specifies the Elasticsearch version for the specified Elasticsearch domain.',
    ),
  ),
  Status: type(OptionStatusSchema).and(
    type('unknown').describe(
      ' Specifies the status of the Elasticsearch version options for the specified Elasticsearch domain.',
    ),
  ),
}).describe(' Status of the Elasticsearch version options for the specified Elasticsearch domain.')

export type ElasticsearchVersionStatus = typeof ElasticsearchVersionStatusSchema.infer

export const ElasticsearchClusterConfigStatusSchema = type({
  Options: type(ElasticsearchClusterConfigSchema).and(
    type('unknown').describe(
      ' Specifies the cluster configuration for the specified Elasticsearch domain.',
    ),
  ),
  Status: type(OptionStatusSchema).and(
    type('unknown').describe(
      ' Specifies the status of the configuration for the specified Elasticsearch domain.',
    ),
  ),
}).describe(' Specifies the configuration status for the specified Elasticsearch domain.')

export type ElasticsearchClusterConfigStatus = typeof ElasticsearchClusterConfigStatusSchema.infer

export const EBSOptionsStatusSchema = type({
  Options: type(EBSOptionsSchema).and(
    type('unknown').describe(' Specifies the EBS options for the specified Elasticsearch domain.'),
  ),
  Status: type(OptionStatusSchema).and(
    type('unknown').describe(
      ' Specifies the status of the EBS options for the specified Elasticsearch domain.',
    ),
  ),
}).describe(' Status of the EBS options for the specified Elasticsearch domain.')

export type EBSOptionsStatus = typeof EBSOptionsStatusSchema.infer

export const AccessPoliciesStatusSchema = type({
  Options: type(PolicyDocumentSchema).and(
    type('unknown').describe(
      'The access policy configured for the Elasticsearch domain. Access policies may be resource-based, IP-based, or IAM-based. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-access-policies" target="_blank"> Configuring Access Policies</a>for more information.',
    ),
  ),
  Status: type(OptionStatusSchema).and(
    type('unknown').describe(
      "The status of the access policy for the Elasticsearch domain. See <code>OptionStatus</code> for the status information that's included. ",
    ),
  ),
}).describe(
  "The configured access rules for the domain's document and search endpoints, and the current status of those rules.",
)

export type AccessPoliciesStatus = typeof AccessPoliciesStatusSchema.infer

export const SnapshotOptionsStatusSchema = type({
  Options: type(SnapshotOptionsSchema).and(
    type('unknown').describe(
      'Specifies the daily snapshot options specified for the Elasticsearch domain.',
    ),
  ),
  Status: type(OptionStatusSchema).and(
    type('unknown').describe('Specifies the status of a daily automated snapshot.'),
  ),
}).describe('Status of a daily automated snapshot.')

export type SnapshotOptionsStatus = typeof SnapshotOptionsStatusSchema.infer

export const VPCDerivedInfoStatusSchema = type({
  Options: type(VPCDerivedInfoSchema).and(
    type('unknown').describe(' Specifies the VPC options for the specified Elasticsearch domain.'),
  ),
  Status: type(OptionStatusSchema).and(
    type('unknown').describe(
      ' Specifies the status of the VPC options for the specified Elasticsearch domain.',
    ),
  ),
}).describe(' Status of the VPC options for the specified Elasticsearch domain.')

export type VPCDerivedInfoStatus = typeof VPCDerivedInfoStatusSchema.infer

export const CognitoOptionsStatusSchema = type({
  Options: type(CognitoOptionsSchema).and(
    type('unknown').describe(
      'Specifies the Cognito options for the specified Elasticsearch domain.',
    ),
  ),
  Status: type(OptionStatusSchema).and(
    type('unknown').describe(
      'Specifies the status of the Cognito options for the specified Elasticsearch domain.',
    ),
  ),
}).describe('Status of the Cognito options for the specified Elasticsearch domain.')

export type CognitoOptionsStatus = typeof CognitoOptionsStatusSchema.infer

export const EncryptionAtRestOptionsStatusSchema = type({
  Options: type(EncryptionAtRestOptionsSchema).and(
    type('unknown').describe(
      ' Specifies the Encryption At Rest options for the specified Elasticsearch domain.',
    ),
  ),
  Status: type(OptionStatusSchema).and(
    type('unknown').describe(
      ' Specifies the status of the Encryption At Rest options for the specified Elasticsearch domain.',
    ),
  ),
}).describe(' Status of the Encryption At Rest options for the specified Elasticsearch domain.')

export type EncryptionAtRestOptionsStatus = typeof EncryptionAtRestOptionsStatusSchema.infer

export const NodeToNodeEncryptionOptionsStatusSchema = type({
  Options: type(NodeToNodeEncryptionOptionsSchema).and(
    type('unknown').describe(
      'Specifies the node-to-node encryption options for the specified Elasticsearch domain.',
    ),
  ),
  Status: type(OptionStatusSchema).and(
    type('unknown').describe(
      'Specifies the status of the node-to-node encryption options for the specified Elasticsearch domain.',
    ),
  ),
}).describe('Status of the node-to-node encryption options for the specified Elasticsearch domain.')

export type NodeToNodeEncryptionOptionsStatus = typeof NodeToNodeEncryptionOptionsStatusSchema.infer

export const AdvancedOptionsStatusSchema = type({
  Options: type(AdvancedOptionsSchema).and(
    type('unknown').describe(
      ' Specifies the status of advanced options for the specified Elasticsearch domain.',
    ),
  ),
  Status: type(OptionStatusSchema).and(
    type('unknown').describe(
      ' Specifies the status of <code>OptionStatus</code> for advanced options for the specified Elasticsearch domain.',
    ),
  ),
}).describe(
  '<p> Status of the advanced options for the specified Elasticsearch domain. Currently, the following advanced options are available:</p> <ul> <li>Option to allow references to indices in an HTTP request body. Must be <code>false</code> when configuring access to individual sub-resources. By default, the value is <code>true</code>. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-advanced-options" target="_blank">Configuration Advanced Options</a> for more information.</li> <li>Option to specify the percentage of heap space that is allocated to field data. By default, this setting is unbounded.</li> </ul> <p>For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-advanced-options">Configuring Advanced Options</a>.</p>',
)

export type AdvancedOptionsStatus = typeof AdvancedOptionsStatusSchema.infer

export const LogPublishingOptionsStatusSchema = type({
  'Options?': type(LogPublishingOptionsSchema).and(
    type('unknown').describe('The log publishing options configured for the Elasticsearch domain.'),
  ),
  'Status?': type(OptionStatusSchema).and(
    type('unknown').describe(
      "The status of the log publishing options for the Elasticsearch domain. See <code>OptionStatus</code> for the status information that's included. ",
    ),
  ),
}).describe('The configured log publishing options for the domain and their current status.')

export type LogPublishingOptionsStatus = typeof LogPublishingOptionsStatusSchema.infer

export const DomainEndpointOptionsStatusSchema = type({
  Options: type(DomainEndpointOptionsSchema).and(
    type('unknown').describe('Options to configure endpoint for the Elasticsearch domain.'),
  ),
  Status: type(OptionStatusSchema).and(
    type('unknown').describe(
      "The status of the endpoint options for the Elasticsearch domain. See <code>OptionStatus</code> for the status information that's included. ",
    ),
  ),
}).describe('The configured endpoint options for the domain and their current status.')

export type DomainEndpointOptionsStatus = typeof DomainEndpointOptionsStatusSchema.infer

export const AdvancedSecurityOptionsStatusSchema = type({
  Options: type(AdvancedSecurityOptionsSchema).and(
    type('unknown').describe(
      ' Specifies advanced security options for the specified Elasticsearch domain.',
    ),
  ),
  Status: type(OptionStatusSchema).and(
    type('unknown').describe(
      ' Status of the advanced security options for the specified Elasticsearch domain.',
    ),
  ),
}).describe(
  ' Specifies the status of advanced security options for the specified Elasticsearch domain.',
)

export type AdvancedSecurityOptionsStatus = typeof AdvancedSecurityOptionsStatusSchema.infer

export const RollbackOnDisableSchema = type("'NO_ROLLBACK' | 'DEFAULT_ROLLBACK'").describe(
  'Specifies the rollback state while disabling Auto-Tune for the domain. Valid values are NO_ROLLBACK, DEFAULT_ROLLBACK.',
)

export type RollbackOnDisable = typeof RollbackOnDisableSchema.infer

export const AutoTuneOptionsSchema = type({
  'DesiredState?': type(AutoTuneDesiredStateSchema).and(
    type('unknown').describe(
      'Specifies the Auto-Tune desired state. Valid values are ENABLED, DISABLED. ',
    ),
  ),
  'RollbackOnDisable?': type(RollbackOnDisableSchema).and(
    type('unknown').describe(
      'Specifies the rollback state while disabling Auto-Tune for the domain. Valid values are NO_ROLLBACK, DEFAULT_ROLLBACK. ',
    ),
  ),
  'MaintenanceSchedules?': type(AutoTuneMaintenanceScheduleListSchema).and(
    type('unknown').describe(
      'Specifies list of maitenance schedules. See the <a href="https://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/auto-tune.html" target="_blank">Developer Guide</a> for more information.',
    ),
  ),
}).describe(
  'Specifies the Auto-Tune options: the Auto-Tune desired state for the domain, rollback state when disabling Auto-Tune options and list of maintenance schedules.',
)

export type AutoTuneOptions = typeof AutoTuneOptionsSchema.infer

export const AutoTuneStatusSchema = type({
  CreationDate: type(UpdateTimestampSchema).and(
    type('unknown').describe('Timestamp which tells Auto-Tune options creation date .'),
  ),
  UpdateDate: type(UpdateTimestampSchema).and(
    type('unknown').describe('Timestamp which tells Auto-Tune options last updated time.'),
  ),
  'UpdateVersion?': type(UIntValueSchema).and(
    type('unknown').describe('Specifies the Auto-Tune options latest version.'),
  ),
  State: type(AutoTuneStateSchema).and(
    type('unknown').describe(
      'Specifies the <code>AutoTuneState</code> for the Elasticsearch domain.',
    ),
  ),
  'ErrorMessage?': type(StringSchema).and(
    type('unknown').describe(
      'Specifies the error message while enabling or disabling the Auto-Tune options.',
    ),
  ),
  'PendingDeletion?': type(BooleanSchema).and(
    type('unknown').describe('Indicates whether the Elasticsearch domain is being deleted.'),
  ),
}).describe('Provides the current status of the Auto-Tune options. ')

export type AutoTuneStatus = typeof AutoTuneStatusSchema.infer

export const AutoTuneOptionsStatusSchema = type({
  'Options?': type(AutoTuneOptionsSchema).and(
    type('unknown').describe(
      ' Specifies Auto-Tune options for the specified Elasticsearch domain.',
    ),
  ),
  'Status?': type(AutoTuneStatusSchema).and(
    type('unknown').describe(
      ' Specifies Status of the Auto-Tune options for the specified Elasticsearch domain.',
    ),
  ),
}).describe(' Specifies the status of Auto-Tune options for the specified Elasticsearch domain.')

export type AutoTuneOptionsStatus = typeof AutoTuneOptionsStatusSchema.infer

export const ElasticsearchDomainConfigSchema = type({
  'ElasticsearchVersion?': type(ElasticsearchVersionStatusSchema).and(
    type('unknown').describe(
      'String of format X.Y to specify version for the Elasticsearch domain.',
    ),
  ),
  'ElasticsearchClusterConfig?': type(ElasticsearchClusterConfigStatusSchema).and(
    type('unknown').describe(
      'Specifies the <code>ElasticsearchClusterConfig</code> for the Elasticsearch domain.',
    ),
  ),
  'EBSOptions?': type(EBSOptionsStatusSchema).and(
    type('unknown').describe('Specifies the <code>EBSOptions</code> for the Elasticsearch domain.'),
  ),
  'AccessPolicies?': type(AccessPoliciesStatusSchema).and(
    type('unknown').describe('IAM access policy as a JSON-formatted string.'),
  ),
  'SnapshotOptions?': type(SnapshotOptionsStatusSchema).and(
    type('unknown').describe(
      'Specifies the <code>SnapshotOptions</code> for the Elasticsearch domain.',
    ),
  ),
  'VPCOptions?': type(VPCDerivedInfoStatusSchema).and(
    type('unknown').describe(
      'The <code>VPCOptions</code> for the specified domain. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-vpc.html" target="_blank">VPC Endpoints for Amazon Elasticsearch Service Domains</a>.',
    ),
  ),
  'CognitoOptions?': type(CognitoOptionsStatusSchema).and(
    type('unknown').describe(
      'The <code>CognitoOptions</code> for the specified domain. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-cognito-auth.html" target="_blank">Amazon Cognito Authentication for Kibana</a>.',
    ),
  ),
  'EncryptionAtRestOptions?': type(EncryptionAtRestOptionsStatusSchema).and(
    type('unknown').describe(
      'Specifies the <code>EncryptionAtRestOptions</code> for the Elasticsearch domain.',
    ),
  ),
  'NodeToNodeEncryptionOptions?': type(NodeToNodeEncryptionOptionsStatusSchema).and(
    type('unknown').describe(
      'Specifies the <code>NodeToNodeEncryptionOptions</code> for the Elasticsearch domain.',
    ),
  ),
  'AdvancedOptions?': type(AdvancedOptionsStatusSchema).and(
    type('unknown').describe(
      'Specifies the <code>AdvancedOptions</code> for the domain. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-advanced-options" target="_blank">Configuring Advanced Options</a> for more information.',
    ),
  ),
  'LogPublishingOptions?': type(LogPublishingOptionsStatusSchema).and(
    type('unknown').describe('Log publishing options for the given domain.'),
  ),
  'DomainEndpointOptions?': type(DomainEndpointOptionsStatusSchema).and(
    type('unknown').describe(
      'Specifies the <code>DomainEndpointOptions</code> for the Elasticsearch domain.',
    ),
  ),
  'AdvancedSecurityOptions?': type(AdvancedSecurityOptionsStatusSchema).and(
    type('unknown').describe('Specifies <code>AdvancedSecurityOptions</code> for the domain. '),
  ),
  'AutoTuneOptions?': type(AutoTuneOptionsStatusSchema).and(
    type('unknown').describe('Specifies <code>AutoTuneOptions</code> for the domain. '),
  ),
  'ChangeProgressDetails?': type(ChangeProgressDetailsSchema).and(
    type('unknown').describe('Specifies change details of the domain configuration change.'),
  ),
}).describe('The configuration of an Elasticsearch domain.')

export type ElasticsearchDomainConfig = typeof ElasticsearchDomainConfigSchema.infer

export const DescribeElasticsearchDomainConfigResponseSchema = type({
  DomainConfig: type(ElasticsearchDomainConfigSchema).and(
    type('unknown').describe(
      'The configuration information of the domain requested in the <code>DescribeElasticsearchDomainConfig</code> request.',
    ),
  ),
}).describe(
  'The result of a <code>DescribeElasticsearchDomainConfig</code> request. Contains the configuration information of the requested domain.',
)

export type DescribeElasticsearchDomainConfigResponse =
  typeof DescribeElasticsearchDomainConfigResponseSchema.infer

export const ElasticsearchDomainStatusListSchema = type(ElasticsearchDomainStatusSchema)
  .array()
  .describe('A list that contains the status of each requested Elasticsearch domain.')

export type ElasticsearchDomainStatusList = typeof ElasticsearchDomainStatusListSchema.infer

export const DescribeElasticsearchDomainsResponseSchema = type({
  DomainStatusList: type(ElasticsearchDomainStatusListSchema).and(
    type('unknown').describe(
      'The status of the domains requested in the <code>DescribeElasticsearchDomains</code> request.',
    ),
  ),
}).describe(
  'The result of a <code>DescribeElasticsearchDomains</code> request. Contains the status of the specified domains or all domains owned by the account.',
)

export type DescribeElasticsearchDomainsResponse =
  typeof DescribeElasticsearchDomainsResponseSchema.infer

export const StorageTypeNameSchema = type('string').describe(
  ' Type of the storage. List of available storage options: <ol> <li>instance</li> Inbuilt storage available for the given Instance <li>ebs</li> Elastic block storage that would be attached to the given Instance </ol> ',
)

export type StorageTypeName = typeof StorageTypeNameSchema.infer

export const StorageSubTypeNameSchema = type('string').describe(
  ' SubType of the given storage type. List of available sub-storage options: For "instance" storageType we wont have any storageSubType, in case of "ebs" storageType we will have following valid storageSubTypes <ol> <li>standard</li> <li>gp2</li> <li>gp3</li> <li>io1</li> </ol> Refer <code><a>VolumeType</a></code> for more information regarding above EBS storage options. ',
)

export type StorageSubTypeName = typeof StorageSubTypeNameSchema.infer

export const LimitNameSchema = type('string')

export type LimitName = typeof LimitNameSchema.infer

export const LimitValueSchema = type('string')

export type LimitValue = typeof LimitValueSchema.infer

export const LimitValueListSchema = type(LimitValueSchema).array()

export type LimitValueList = typeof LimitValueListSchema.infer

export const StorageTypeLimitSchema = type({
  'LimitName?': type(LimitNameSchema).and(
    type('unknown').describe(
      ' Name of storage limits that are applicable for given storage type. If <code> <a>StorageType</a> </code> is ebs, following storage options are applicable <ol> <li>MinimumVolumeSize</li> Minimum amount of volume size that is applicable for given storage type.It can be empty if it is not applicable. <li>MaximumVolumeSize</li> Maximum amount of volume size that is applicable for given storage type.It can be empty if it is not applicable. <li>MaximumIops</li> Maximum amount of Iops that is applicable for given storage type.It can be empty if it is not applicable. <li>MinimumIops</li> Minimum amount of Iops that is applicable for given storage type.It can be empty if it is not applicable. <li>MaximumThroughput</li> Maximum amount of Throughput that is applicable for given storage type.It can be empty if it is not applicable. <li>MinimumThroughput</li> Minimum amount of Throughput that is applicable for given storage type.It can be empty if it is not applicable. </ol> ',
    ),
  ),
  'LimitValues?': type(LimitValueListSchema).and(
    type('unknown').describe(' Values for the <code> <a>StorageTypeLimit$LimitName</a> </code> . '),
  ),
}).describe('Limits that are applicable for given storage type. ')

export type StorageTypeLimit = typeof StorageTypeLimitSchema.infer

export const StorageTypeLimitListSchema = type(StorageTypeLimitSchema).array()

export type StorageTypeLimitList = typeof StorageTypeLimitListSchema.infer

export const StorageTypeSchema = type({
  'StorageTypeName?': StorageTypeNameSchema,
  'StorageSubTypeName?': StorageSubTypeNameSchema,
  'StorageTypeLimits?': type(StorageTypeLimitListSchema).and(
    type('unknown').describe('List of limits that are applicable for given storage type. '),
  ),
}).describe(
  'StorageTypes represents the list of storage related types and their attributes that are available for given InstanceType. ',
)

export type StorageType = typeof StorageTypeSchema.infer

export const StorageTypeListSchema = type(StorageTypeSchema).array()

export type StorageTypeList = typeof StorageTypeListSchema.infer

export const MinimumInstanceCountSchema = type('number.integer').describe(
  ' Minimum number of Instances that can be instantiated for given InstanceType. ',
)

export type MinimumInstanceCount = typeof MinimumInstanceCountSchema.infer

export const MaximumInstanceCountSchema = type('number.integer').describe(
  ' Maximum number of Instances that can be instantiated for given InstanceType. ',
)

export type MaximumInstanceCount = typeof MaximumInstanceCountSchema.infer

export const InstanceCountLimitsSchema = type({
  'MinimumInstanceCount?': MinimumInstanceCountSchema,
  'MaximumInstanceCount?': MaximumInstanceCountSchema,
}).describe(
  ' InstanceCountLimits represents the limits on number of instances that be created in Amazon Elasticsearch for given InstanceType. ',
)

export type InstanceCountLimits = typeof InstanceCountLimitsSchema.infer

export const InstanceLimitsSchema = type({
  'InstanceCountLimits?': InstanceCountLimitsSchema,
}).describe(
  'InstanceLimits represents the list of instance related attributes that are available for given InstanceType. ',
)

export type InstanceLimits = typeof InstanceLimitsSchema.infer

export const AdditionalLimitSchema = type({
  'LimitName?': type(LimitNameSchema).and(
    type('unknown').describe(
      " Name of Additional Limit is specific to a given InstanceType and for each of it's <code> <a>InstanceRole</a> </code> etc. <br/> Attributes and their details: <br/> <ul> <li>MaximumNumberOfDataNodesSupported</li> This attribute will be present in Master node only to specify how much data nodes upto which given <code> <a>ESPartitionInstanceType</a> </code> can support as master node. <li>MaximumNumberOfDataNodesWithoutMasterNode</li> This attribute will be present in Data node only to specify how much data nodes of given <code> <a>ESPartitionInstanceType</a> </code> upto which you don't need any master nodes to govern them. </ul> ",
    ),
  ),
  'LimitValues?': type(LimitValueListSchema).and(
    type('unknown').describe(' Value for given <code> <a>AdditionalLimit$LimitName</a> </code> . '),
  ),
}).describe(
  " List of limits that are specific to a given InstanceType and for each of it's <code> <a>InstanceRole</a> </code> . ",
)

export type AdditionalLimit = typeof AdditionalLimitSchema.infer

export const AdditionalLimitListSchema = type(AdditionalLimitSchema).array()

export type AdditionalLimitList = typeof AdditionalLimitListSchema.infer

export const LimitsSchema = type({
  'StorageTypes?': type(StorageTypeListSchema).and(
    type('unknown').describe(
      'StorageType represents the list of storage related types and attributes that are available for given InstanceType. ',
    ),
  ),
  'InstanceLimits?': InstanceLimitsSchema,
  'AdditionalLimits?': type(AdditionalLimitListSchema).and(
    type('unknown').describe(
      " List of additional limits that are specific to a given InstanceType and for each of it's <code> <a>InstanceRole</a> </code> . ",
    ),
  ),
}).describe(
  " Limits for given InstanceType and for each of it's role. <br/> Limits contains following <code> <a>StorageTypes,</a> </code> <code> <a>InstanceLimits</a> </code> and <code> <a>AdditionalLimits</a> </code> ",
)

export type Limits = typeof LimitsSchema.infer

export const LimitsByRoleSchema = type({ '[string]': LimitsSchema }).describe(
  ' Map of Role of the Instance and Limits that are applicable. Role performed by given Instance in Elasticsearch can be one of the following: <ul> <li>data: If the given InstanceType is used as data node</li> <li>master: If the given InstanceType is used as master node</li> <li>ultra_warm: If the given InstanceType is used as warm node</li> </ul> ',
)

export type LimitsByRole = typeof LimitsByRoleSchema.infer

export const DescribeElasticsearchInstanceTypeLimitsResponseSchema = type({
  'LimitsByRole?': LimitsByRoleSchema,
}).describe(
  ' Container for the parameters received from <code> <a>DescribeElasticsearchInstanceTypeLimits</a> </code> operation. ',
)

export type DescribeElasticsearchInstanceTypeLimitsResponse =
  typeof DescribeElasticsearchInstanceTypeLimitsResponseSchema.infer

export const InboundCrossClusterSearchConnectionsSchema = type(
  InboundCrossClusterSearchConnectionSchema,
).array()

export type InboundCrossClusterSearchConnections =
  typeof InboundCrossClusterSearchConnectionsSchema.infer

export const DescribeInboundCrossClusterSearchConnectionsResponseSchema = type({
  'CrossClusterSearchConnections?': type(InboundCrossClusterSearchConnectionsSchema).and(
    type('unknown').describe(
      'Consists of list of <code><a>InboundCrossClusterSearchConnection</a></code> matching the specified filter criteria.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If more results are available and NextToken is present, make the next request to the same API with the received NextToken to paginate the remaining results. ',
    ),
  ),
}).describe(
  'The result of a <code><a>DescribeInboundCrossClusterSearchConnections</a></code> request. Contains the list of connections matching the filter criteria.',
)

export type DescribeInboundCrossClusterSearchConnectionsResponse =
  typeof DescribeInboundCrossClusterSearchConnectionsResponseSchema.infer

export const NonEmptyStringSchema = type('string').narrow(
  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
)

export type NonEmptyString = typeof NonEmptyStringSchema.infer

export const ValueStringListSchema = type(type(NonEmptyStringSchema).array()).and(
  type('unknown[] >= 1'),
)

export type ValueStringList = typeof ValueStringListSchema.infer

export const FilterSchema = type({
  'Name?': type(NonEmptyStringSchema).and(
    type('unknown').describe(' Specifies the name of the filter. '),
  ),
  'Values?': type(ValueStringListSchema).and(
    type('unknown').describe(' Contains one or more values for the filter. '),
  ),
}).describe(
  ' A filter used to limit results when describing inbound or outbound cross-cluster search connections. Multiple values can be specified per filter. A cross-cluster search connection must match at least one of the specified values for it to be returned from an operation. ',
)

export type Filter = typeof FilterSchema.infer

export const InvalidPaginationTokenExceptionSchema = type('unknown')

export type InvalidPaginationTokenException = typeof InvalidPaginationTokenExceptionSchema.infer

export const OutboundCrossClusterSearchConnectionsSchema = type(
  OutboundCrossClusterSearchConnectionSchema,
).array()

export type OutboundCrossClusterSearchConnections =
  typeof OutboundCrossClusterSearchConnectionsSchema.infer

export const DescribeOutboundCrossClusterSearchConnectionsResponseSchema = type({
  'CrossClusterSearchConnections?': type(OutboundCrossClusterSearchConnectionsSchema).and(
    type('unknown').describe(
      'Consists of list of <code><a>OutboundCrossClusterSearchConnection</a></code> matching the specified filter criteria.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If more results are available and NextToken is present, make the next request to the same API with the received NextToken to paginate the remaining results. ',
    ),
  ),
}).describe(
  'The result of a <code><a>DescribeOutboundCrossClusterSearchConnections</a></code> request. Contains the list of connections matching the filter criteria.',
)

export type DescribeOutboundCrossClusterSearchConnectionsResponse =
  typeof DescribeOutboundCrossClusterSearchConnectionsResponseSchema.infer

export const PackageDetailsListSchema = type(PackageDetailsSchema).array()

export type PackageDetailsList = typeof PackageDetailsListSchema.infer

export const DescribePackagesResponseSchema = type({
  'PackageDetailsList?': type(PackageDetailsListSchema).and(
    type('unknown').describe('List of <code>PackageDetails</code> objects.'),
  ),
  'NextToken?': StringSchema,
}).describe(
  ' Container for response returned by <code> <a>DescribePackages</a> </code> operation. ',
)

export type DescribePackagesResponse = typeof DescribePackagesResponseSchema.infer

export const DescribePackagesFilterNameSchema = type(
  "'PackageID' | 'PackageName' | 'PackageStatus'",
)

export type DescribePackagesFilterName = typeof DescribePackagesFilterNameSchema.infer

export const DescribePackagesFilterValueSchema = type('string').and(/^[0-9a-zA-Z\*\.\\/\?-]*$/)

export type DescribePackagesFilterValue = typeof DescribePackagesFilterValueSchema.infer

export const DescribePackagesFilterValuesSchema = type(DescribePackagesFilterValueSchema).array()

export type DescribePackagesFilterValues = typeof DescribePackagesFilterValuesSchema.infer

export const DescribePackagesFilterSchema = type({
  'Name?': type(DescribePackagesFilterNameSchema).and(
    type('unknown').describe('Any field from <code>PackageDetails</code>.'),
  ),
  'Value?': type(DescribePackagesFilterValuesSchema).and(
    type('unknown').describe('A list of values for the specified field.'),
  ),
}).describe('Filter to apply in <code>DescribePackage</code> response.')

export type DescribePackagesFilter = typeof DescribePackagesFilterSchema.infer

export const IntegerSchema = type('number.integer')

export type Integer = typeof IntegerSchema.infer

export const DoubleSchema = type('number')

export type Double = typeof DoubleSchema.infer

export const ReservedElasticsearchInstancePaymentOptionSchema = type(
  "'ALL_UPFRONT' | 'PARTIAL_UPFRONT' | 'NO_UPFRONT'",
)

export type ReservedElasticsearchInstancePaymentOption =
  typeof ReservedElasticsearchInstancePaymentOptionSchema.infer

export const RecurringChargeSchema = type({
  'RecurringChargeAmount?': type(DoubleSchema).and(
    type('unknown').describe('The monetary amount of the recurring charge.'),
  ),
  'RecurringChargeFrequency?': type(StringSchema).and(
    type('unknown').describe('The frequency of the recurring charge.'),
  ),
}).describe(
  'Contains the specific price and frequency of a recurring charges for a reserved Elasticsearch instance, or for a reserved Elasticsearch instance offering.',
)

export type RecurringCharge = typeof RecurringChargeSchema.infer

export const RecurringChargeListSchema = type(RecurringChargeSchema).array()

export type RecurringChargeList = typeof RecurringChargeListSchema.infer

export const ReservedElasticsearchInstanceOfferingSchema = type({
  'ReservedElasticsearchInstanceOfferingId?': type(GUIDSchema).and(
    type('unknown').describe('The Elasticsearch reserved instance offering identifier.'),
  ),
  'ElasticsearchInstanceType?': type(ESPartitionInstanceTypeSchema).and(
    type('unknown').describe(
      'The Elasticsearch instance type offered by the reserved instance offering.',
    ),
  ),
  'Duration?': type(IntegerSchema).and(
    type('unknown').describe(
      'The duration, in seconds, for which the offering will reserve the Elasticsearch instance.',
    ),
  ),
  'FixedPrice?': type(DoubleSchema).and(
    type('unknown').describe(
      'The upfront fixed charge you will pay to purchase the specific reserved Elasticsearch instance offering. ',
    ),
  ),
  'UsagePrice?': type(DoubleSchema).and(
    type('unknown').describe(
      'The rate you are charged for each hour the domain that is using the offering is running.',
    ),
  ),
  'CurrencyCode?': type(StringSchema).and(
    type('unknown').describe('The currency code for the reserved Elasticsearch instance offering.'),
  ),
  'PaymentOption?': type(ReservedElasticsearchInstancePaymentOptionSchema).and(
    type('unknown').describe('Payment option for the reserved Elasticsearch instance offering'),
  ),
  'RecurringCharges?': type(RecurringChargeListSchema).and(
    type('unknown').describe(
      'The charge to your account regardless of whether you are creating any domains using the instance offering.',
    ),
  ),
}).describe('Details of a reserved Elasticsearch instance offering.')

export type ReservedElasticsearchInstanceOffering =
  typeof ReservedElasticsearchInstanceOfferingSchema.infer

export const ReservedElasticsearchInstanceOfferingListSchema = type(
  ReservedElasticsearchInstanceOfferingSchema,
).array()

export type ReservedElasticsearchInstanceOfferingList =
  typeof ReservedElasticsearchInstanceOfferingListSchema.infer

export const DescribeReservedElasticsearchInstanceOfferingsResponseSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe('Provides an identifier to allow retrieval of paginated results.'),
  ),
  'ReservedElasticsearchInstanceOfferings?': type(
    ReservedElasticsearchInstanceOfferingListSchema,
  ).and(type('unknown').describe('List of reserved Elasticsearch instance offerings')),
}).describe(
  'Container for results from <code>DescribeReservedElasticsearchInstanceOfferings</code>',
)

export type DescribeReservedElasticsearchInstanceOfferingsResponse =
  typeof DescribeReservedElasticsearchInstanceOfferingsResponseSchema.infer

export const ReservationTokenSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type ReservationToken = typeof ReservationTokenSchema.infer

export const ReservedElasticsearchInstanceSchema = type({
  'ReservationName?': type(ReservationTokenSchema).and(
    type('unknown').describe('The customer-specified identifier to track this reservation.'),
  ),
  'ReservedElasticsearchInstanceId?': type(GUIDSchema).and(
    type('unknown').describe('The unique identifier for the reservation.'),
  ),
  'ReservedElasticsearchInstanceOfferingId?': type(StringSchema).and(
    type('unknown').describe('The offering identifier.'),
  ),
  'ElasticsearchInstanceType?': type(ESPartitionInstanceTypeSchema).and(
    type('unknown').describe(
      'The Elasticsearch instance type offered by the reserved instance offering.',
    ),
  ),
  'StartTime?': type(UpdateTimestampSchema).and(
    type('unknown').describe('The time the reservation started.'),
  ),
  'Duration?': type(IntegerSchema).and(
    type('unknown').describe(
      'The duration, in seconds, for which the Elasticsearch instance is reserved.',
    ),
  ),
  'FixedPrice?': type(DoubleSchema).and(
    type('unknown').describe(
      'The upfront fixed charge you will paid to purchase the specific reserved Elasticsearch instance offering. ',
    ),
  ),
  'UsagePrice?': type(DoubleSchema).and(
    type('unknown').describe(
      'The rate you are charged for each hour for the domain that is using this reserved instance.',
    ),
  ),
  'CurrencyCode?': type(StringSchema).and(
    type('unknown').describe('The currency code for the reserved Elasticsearch instance offering.'),
  ),
  'ElasticsearchInstanceCount?': type(IntegerSchema).and(
    type('unknown').describe('The number of Elasticsearch instances that have been reserved.'),
  ),
  'State?': type(StringSchema).and(
    type('unknown').describe('The state of the reserved Elasticsearch instance.'),
  ),
  'PaymentOption?': type(ReservedElasticsearchInstancePaymentOptionSchema).and(
    type('unknown').describe(
      'The payment option as defined in the reserved Elasticsearch instance offering.',
    ),
  ),
  'RecurringCharges?': type(RecurringChargeListSchema).and(
    type('unknown').describe(
      'The charge to your account regardless of whether you are creating any domains using the instance offering.',
    ),
  ),
}).describe('Details of a reserved Elasticsearch instance.')

export type ReservedElasticsearchInstance = typeof ReservedElasticsearchInstanceSchema.infer

export const ReservedElasticsearchInstanceListSchema = type(
  ReservedElasticsearchInstanceSchema,
).array()

export type ReservedElasticsearchInstanceList = typeof ReservedElasticsearchInstanceListSchema.infer

export const DescribeReservedElasticsearchInstancesResponseSchema = type({
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('Provides an identifier to allow retrieval of paginated results.'),
  ),
  'ReservedElasticsearchInstances?': type(ReservedElasticsearchInstanceListSchema).and(
    type('unknown').describe('List of reserved Elasticsearch instances.'),
  ),
}).describe('Container for results from <code>DescribeReservedElasticsearchInstances</code>')

export type DescribeReservedElasticsearchInstancesResponse =
  typeof DescribeReservedElasticsearchInstancesResponseSchema.infer

export const VpcEndpointsSchema = type(VpcEndpointSchema).array()

export type VpcEndpoints = typeof VpcEndpointsSchema.infer

export const VpcEndpointErrorCodeSchema = type("'ENDPOINT_NOT_FOUND' | 'SERVER_ERROR'").describe(
  'Specifies the error code of the failure encountered while describing the VPC endpoint: <ul> <li>ENDPOINT_NOT_FOUND: Indicates that the requested VPC endpoint does not exist.</li> <li>SERVER_ERROR: Indicates the describe endpoint operation failed due to an internal server error.</li> </ul> ',
)

export type VpcEndpointErrorCode = typeof VpcEndpointErrorCodeSchema.infer

export const VpcEndpointErrorSchema = type({
  'VpcEndpointId?': type(VpcEndpointIdSchema).and(
    type('unknown').describe('The unique identifier of the endpoint. '),
  ),
  'ErrorCode?': type(VpcEndpointErrorCodeSchema).and(
    type('unknown').describe('The code associated with the error.'),
  ),
  'ErrorMessage?': type(StringSchema).and(
    type('unknown').describe('A message describing the error.'),
  ),
}).describe(
  'Error information when attempting to describe an Amazon OpenSearch Service-managed VPC endpoint.',
)

export type VpcEndpointError = typeof VpcEndpointErrorSchema.infer

export const VpcEndpointErrorListSchema = type(VpcEndpointErrorSchema).array()

export type VpcEndpointErrorList = typeof VpcEndpointErrorListSchema.infer

export const DescribeVpcEndpointsResponseSchema = type({
  VpcEndpoints: type(VpcEndpointsSchema).and(
    type('unknown').describe('Information about each requested VPC endpoint.'),
  ),
  VpcEndpointErrors: type(VpcEndpointErrorListSchema).and(
    type('unknown').describe('Any errors associated with the request.'),
  ),
}).describe(
  'Container for response parameters to the <code><a>DescribeVpcEndpoints</a></code> operation. Returns a list containing configuration details and status of the VPC Endpoints as well as a list containing error responses of the endpoints that could not be described',
)

export type DescribeVpcEndpointsResponse = typeof DescribeVpcEndpointsResponseSchema.infer

export const DissociatePackageResponseSchema = type({
  'DomainPackageDetails?': type(DomainPackageDetailsSchema).and(
    type('unknown').describe('<code>DomainPackageDetails</code>'),
  ),
}).describe(
  ' Container for response returned by <code> <a>DissociatePackage</a> </code> operation. ',
)

export type DissociatePackageResponse = typeof DissociatePackageResponseSchema.infer

export const ElasticsearchVersionListSchema = type(ElasticsearchVersionStringSchema)
  .array()
  .describe('List of supported elastic search versions. ')

export type ElasticsearchVersionList = typeof ElasticsearchVersionListSchema.infer

export const CompatibleVersionsMapSchema = type({
  'SourceVersion?': type(ElasticsearchVersionStringSchema).and(
    type('unknown').describe('The current version of Elasticsearch on which a domain is.'),
  ),
  'TargetVersions?': ElasticsearchVersionListSchema,
}).describe(
  ' A map from an <code> <a>ElasticsearchVersion</a> </code> to a list of compatible <code> <a>ElasticsearchVersion</a> </code> s to which the domain can be upgraded. ',
)

export type CompatibleVersionsMap = typeof CompatibleVersionsMapSchema.infer

export const CompatibleElasticsearchVersionsListSchema = type(CompatibleVersionsMapSchema).array()

export type CompatibleElasticsearchVersionsList =
  typeof CompatibleElasticsearchVersionsListSchema.infer

export const GetCompatibleElasticsearchVersionsResponseSchema = type({
  'CompatibleElasticsearchVersions?': type(CompatibleElasticsearchVersionsListSchema).and(
    type('unknown').describe(
      ' A map of compatible Elasticsearch versions returned as part of the <code> <a>GetCompatibleElasticsearchVersions</a> </code> operation. ',
    ),
  ),
}).describe(
  ' Container for response returned by <code> <a>GetCompatibleElasticsearchVersions</a> </code> operation. ',
)

export type GetCompatibleElasticsearchVersionsResponse =
  typeof GetCompatibleElasticsearchVersionsResponseSchema.infer

export const CommitMessageSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 160 || ctx.mustBe('at most 160 characters'),
)

export type CommitMessage = typeof CommitMessageSchema.infer

export const PackageVersionHistorySchema = type({
  'PackageVersion?': type(PackageVersionSchema).and(
    type('unknown').describe('Version of the package.'),
  ),
  'CommitMessage?': type(CommitMessageSchema).and(
    type('unknown').describe('A message associated with the version.'),
  ),
  'CreatedAt?': type(CreatedAtSchema).and(
    type('unknown').describe('Timestamp which tells creation time of the package version.'),
  ),
}).describe('Details of a package version.')

export type PackageVersionHistory = typeof PackageVersionHistorySchema.infer

export const PackageVersionHistoryListSchema = type(PackageVersionHistorySchema).array()

export type PackageVersionHistoryList = typeof PackageVersionHistoryListSchema.infer

export const GetPackageVersionHistoryResponseSchema = type({
  'PackageID?': PackageIDSchema,
  'PackageVersionHistoryList?': type(PackageVersionHistoryListSchema).and(
    type('unknown').describe('List of <code>PackageVersionHistory</code> objects.'),
  ),
  'NextToken?': StringSchema,
}).describe(
  ' Container for response returned by <code> <a>GetPackageVersionHistory</a> </code> operation. ',
)

export type GetPackageVersionHistoryResponse = typeof GetPackageVersionHistoryResponseSchema.infer

export const UpgradeNameSchema = type('string')

export type UpgradeName = typeof UpgradeNameSchema.infer

export const StartTimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type StartTimestamp = typeof StartTimestampSchema.infer

export const UpgradeStatusSchema = type(
  "'IN_PROGRESS' | 'SUCCEEDED' | 'SUCCEEDED_WITH_ISSUES' | 'FAILED'",
)

export type UpgradeStatus = typeof UpgradeStatusSchema.infer

export const UpgradeStepSchema = type("'PRE_UPGRADE_CHECK' | 'SNAPSHOT' | 'UPGRADE'")

export type UpgradeStep = typeof UpgradeStepSchema.infer

export const IssueSchema = type('string')

export type Issue = typeof IssueSchema.infer

export const IssuesSchema = type(IssueSchema).array()

export type Issues = typeof IssuesSchema.infer

export const UpgradeStepItemSchema = type({
  'UpgradeStep?': type(UpgradeStepSchema).and(
    type('unknown').describe(
      ' Represents one of 3 steps that an Upgrade or Upgrade Eligibility Check does through: <ul> <li>PreUpgradeCheck</li> <li>Snapshot</li> <li>Upgrade</li> </ul> ',
    ),
  ),
  'UpgradeStepStatus?': type(UpgradeStatusSchema).and(
    type('unknown').describe(
      ' The status of a particular step during an upgrade. The status can take one of the following values: <ul> <li>In Progress</li> <li>Succeeded</li> <li>Succeeded with Issues</li> <li>Failed</li> </ul> ',
    ),
  ),
  'Issues?': type(IssuesSchema).and(
    type('unknown').describe(
      'A list of strings containing detailed information about the errors encountered in a particular step.',
    ),
  ),
  'ProgressPercent?': type(DoubleSchema).and(
    type('unknown').describe(
      'The Floating point value representing progress percentage of a particular step.',
    ),
  ),
}).describe('Represents a single step of the Upgrade or Upgrade Eligibility Check workflow.')

export type UpgradeStepItem = typeof UpgradeStepItemSchema.infer

export const UpgradeStepsListSchema = type(UpgradeStepItemSchema).array()

export type UpgradeStepsList = typeof UpgradeStepsListSchema.infer

export const UpgradeHistorySchema = type({
  'UpgradeName?': type(UpgradeNameSchema).and(
    type('unknown').describe('A string that describes the update briefly'),
  ),
  'StartTimestamp?': type(StartTimestampSchema).and(
    type('unknown').describe(
      'UTC Timestamp at which the Upgrade API call was made in "yyyy-MM-ddTHH:mm:ssZ" format.',
    ),
  ),
  'UpgradeStatus?': type(UpgradeStatusSchema).and(
    type('unknown').describe(
      ' The overall status of the update. The status can take one of the following values: <ul> <li>In Progress</li> <li>Succeeded</li> <li>Succeeded with Issues</li> <li>Failed</li> </ul> ',
    ),
  ),
  'StepsList?': type(UpgradeStepsListSchema).and(
    type('unknown').describe(
      ' A list of <code> <a>UpgradeStepItem</a> </code> s representing information about each step performed as pard of a specific Upgrade or Upgrade Eligibility Check. ',
    ),
  ),
}).describe('History of the last 10 Upgrades and Upgrade Eligibility Checks.')

export type UpgradeHistory = typeof UpgradeHistorySchema.infer

export const UpgradeHistoryListSchema = type(UpgradeHistorySchema).array()

export type UpgradeHistoryList = typeof UpgradeHistoryListSchema.infer

export const GetUpgradeHistoryResponseSchema = type({
  'UpgradeHistories?': type(UpgradeHistoryListSchema).and(
    type('unknown').describe(
      ' A list of <code> <a>UpgradeHistory</a> </code> objects corresponding to each Upgrade or Upgrade Eligibility Check performed on a domain returned as part of <code> <a>GetUpgradeHistoryResponse</a> </code> object. ',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'Pagination token that needs to be supplied to the next call to get the next page of results',
    ),
  ),
}).describe(
  ' Container for response returned by <code> <a>GetUpgradeHistory</a> </code> operation. ',
)

export type GetUpgradeHistoryResponse = typeof GetUpgradeHistoryResponseSchema.infer

export const GetUpgradeStatusResponseSchema = type({
  'UpgradeStep?': type(UpgradeStepSchema).and(
    type('unknown').describe(
      ' Represents one of 3 steps that an Upgrade or Upgrade Eligibility Check does through: <ul> <li>PreUpgradeCheck</li> <li>Snapshot</li> <li>Upgrade</li> </ul> ',
    ),
  ),
  'StepStatus?': type(UpgradeStatusSchema).and(
    type('unknown').describe(
      ' One of 4 statuses that a step can go through returned as part of the <code> <a>GetUpgradeStatusResponse</a> </code> object. The status can take one of the following values: <ul> <li>In Progress</li> <li>Succeeded</li> <li>Succeeded with Issues</li> <li>Failed</li> </ul> ',
    ),
  ),
  'UpgradeName?': type(UpgradeNameSchema).and(
    type('unknown').describe('A string that describes the update briefly'),
  ),
}).describe(
  ' Container for response returned by <code> <a>GetUpgradeStatus</a> </code> operation. ',
)

export type GetUpgradeStatusResponse = typeof GetUpgradeStatusResponseSchema.infer

export const EngineTypeSchema = type("'OpenSearch' | 'Elasticsearch'")

export type EngineType = typeof EngineTypeSchema.infer

export const DomainInfoSchema = type({
  'DomainName?': type(DomainNameSchema).and(
    type('unknown').describe(' Specifies the <code>DomainName</code>.'),
  ),
  'EngineType?': type(EngineTypeSchema).and(
    type('unknown').describe(' Specifies the <code>EngineType</code> of the domain.'),
  ),
})

export type DomainInfo = typeof DomainInfoSchema.infer

export const DomainInfoListSchema = type(DomainInfoSchema)
  .array()
  .describe(' Contains the list of Elasticsearch domain information.')

export type DomainInfoList = typeof DomainInfoListSchema.infer

export const ListDomainNamesResponseSchema = type({
  'DomainNames?': type(DomainInfoListSchema).and(
    type('unknown').describe('List of domain names and respective engine types.'),
  ),
}).describe(
  'The result of a <code>ListDomainNames</code> operation. Contains the names of all domains owned by this account and their respective engine types.',
)

export type ListDomainNamesResponse = typeof ListDomainNamesResponseSchema.infer

export const DomainPackageDetailsListSchema = type(DomainPackageDetailsSchema).array()

export type DomainPackageDetailsList = typeof DomainPackageDetailsListSchema.infer

export const ListDomainsForPackageResponseSchema = type({
  'DomainPackageDetailsList?': type(DomainPackageDetailsListSchema).and(
    type('unknown').describe('List of <code>DomainPackageDetails</code> objects.'),
  ),
  'NextToken?': StringSchema,
}).describe(
  ' Container for response parameters to <code> <a>ListDomainsForPackage</a> </code> operation. ',
)

export type ListDomainsForPackageResponse = typeof ListDomainsForPackageResponseSchema.infer

export const ElasticsearchInstanceTypeListSchema = type(ESPartitionInstanceTypeSchema)
  .array()
  .describe(' List of instance types supported by Amazon Elasticsearch service. ')

export type ElasticsearchInstanceTypeList = typeof ElasticsearchInstanceTypeListSchema.infer

export const ListElasticsearchInstanceTypesResponseSchema = type({
  'ElasticsearchInstanceTypes?': type(ElasticsearchInstanceTypeListSchema).and(
    type('unknown').describe(
      ' List of instance types supported by Amazon Elasticsearch service for given <code> <a>ElasticsearchVersion</a> </code> ',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'In case if there are more results available NextToken would be present, make further request to the same API with received NextToken to paginate remaining results. ',
    ),
  ),
}).describe(
  ' Container for the parameters returned by <code> <a>ListElasticsearchInstanceTypes</a> </code> operation. ',
)

export type ListElasticsearchInstanceTypesResponse =
  typeof ListElasticsearchInstanceTypesResponseSchema.infer

export const ListElasticsearchVersionsResponseSchema = type({
  'ElasticsearchVersions?': ElasticsearchVersionListSchema,
  'NextToken?': NextTokenSchema,
}).describe(
  ' Container for the parameters for response received from <code> <a>ListElasticsearchVersions</a> </code> operation. ',
)

export type ListElasticsearchVersionsResponse = typeof ListElasticsearchVersionsResponseSchema.infer

export const ListPackagesForDomainResponseSchema = type({
  'DomainPackageDetailsList?': type(DomainPackageDetailsListSchema).and(
    type('unknown').describe('List of <code>DomainPackageDetails</code> objects.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'Pagination token that needs to be supplied to the next call to get the next page of results.',
    ),
  ),
}).describe(
  ' Container for response parameters to <code> <a>ListPackagesForDomain</a> </code> operation. ',
)

export type ListPackagesForDomainResponse = typeof ListPackagesForDomainResponseSchema.infer

export const TagListSchema = type(TagSchema).array().describe('A list of <code>Tag</code> ')

export type TagList = typeof TagListSchema.infer

export const ListTagsResponseSchema = type({
  'TagList?': type(TagListSchema).and(
    type('unknown').describe(' List of <code>Tag</code> for the requested Elasticsearch domain.'),
  ),
}).describe(
  'The result of a <code>ListTags</code> operation. Contains tags for all requested Elasticsearch domains.',
)

export type ListTagsResponse = typeof ListTagsResponseSchema.infer

export const AuthorizedPrincipalListSchema = type(AuthorizedPrincipalSchema).array()

export type AuthorizedPrincipalList = typeof AuthorizedPrincipalListSchema.infer

export const ListVpcEndpointAccessResponseSchema = type({
  AuthorizedPrincipalList: type(AuthorizedPrincipalListSchema).and(
    type('unknown').describe(
      'List of <code>AuthorizedPrincipal</code> describing the details of the permissions to manage VPC endpoints against the specified domain.',
    ),
  ),
  NextToken: type(NextTokenSchema).and(
    type('unknown').describe('Provides an identifier to allow retrieval of paginated results.'),
  ),
}).describe(
  'Container for response parameters to the <code><a>ListVpcEndpointAccess</a></code> operation. Returns a list of accounts id and account type authorized to manage VPC endpoints.',
)

export type ListVpcEndpointAccessResponse = typeof ListVpcEndpointAccessResponseSchema.infer

export const VpcEndpointSummaryListSchema = type(VpcEndpointSummarySchema).array()

export type VpcEndpointSummaryList = typeof VpcEndpointSummaryListSchema.infer

export const ListVpcEndpointsResponseSchema = type({
  VpcEndpointSummaryList: type(VpcEndpointSummaryListSchema).and(
    type('unknown').describe('Information about each endpoint.'),
  ),
  NextToken: type(NextTokenSchema).and(
    type('unknown').describe('Provides an identifier to allow retrieval of paginated results.'),
  ),
}).describe(
  'Container for response parameters to the <code><a>ListVpcEndpoints</a></code> operation. Returns a list containing summarized details of the VPC endpoints.',
)

export type ListVpcEndpointsResponse = typeof ListVpcEndpointsResponseSchema.infer

export const ListVpcEndpointsForDomainResponseSchema = type({
  VpcEndpointSummaryList: type(VpcEndpointSummaryListSchema).and(
    type('unknown').describe(
      'Provides list of <code>VpcEndpointSummary</code> summarizing details of the VPC endpoints.',
    ),
  ),
  NextToken: type(NextTokenSchema).and(
    type('unknown').describe('Information about each endpoint associated with the domain.'),
  ),
}).describe(
  'Container for response parameters to the <code><a>ListVpcEndpointsForDomain</a></code> operation. Returns a list containing summarized details of the VPC endpoints.',
)

export type ListVpcEndpointsForDomainResponse = typeof ListVpcEndpointsForDomainResponseSchema.infer

export const PurchaseReservedElasticsearchInstanceOfferingResponseSchema = type({
  'ReservedElasticsearchInstanceId?': type(GUIDSchema).and(
    type('unknown').describe('Details of the reserved Elasticsearch instance which was purchased.'),
  ),
  'ReservationName?': type(ReservationTokenSchema).and(
    type('unknown').describe('The customer-specified identifier used to track this reservation.'),
  ),
}).describe(
  'Represents the output of a <code>PurchaseReservedElasticsearchInstanceOffering</code> operation.',
)

export type PurchaseReservedElasticsearchInstanceOfferingResponse =
  typeof PurchaseReservedElasticsearchInstanceOfferingResponseSchema.infer

export const RejectInboundCrossClusterSearchConnectionResponseSchema = type({
  'CrossClusterSearchConnection?': type(InboundCrossClusterSearchConnectionSchema).and(
    type('unknown').describe(
      'Specifies the <code><a>InboundCrossClusterSearchConnection</a></code> of rejected inbound connection. ',
    ),
  ),
}).describe(
  'The result of a <code><a>RejectInboundCrossClusterSearchConnection</a></code> operation. Contains details of rejected inbound connection.',
)

export type RejectInboundCrossClusterSearchConnectionResponse =
  typeof RejectInboundCrossClusterSearchConnectionResponseSchema.infer

export const RevokeVpcEndpointAccessResponseSchema = type({}).describe(
  'Container for response parameters to the <code><a>RevokeVpcEndpointAccess</a></code> operation. The response body for this operation is empty.',
)

export type RevokeVpcEndpointAccessResponse = typeof RevokeVpcEndpointAccessResponseSchema.infer

export const StartElasticsearchServiceSoftwareUpdateResponseSchema = type({
  'ServiceSoftwareOptions?': type(ServiceSoftwareOptionsSchema).and(
    type('unknown').describe('The current status of the Elasticsearch service software update.'),
  ),
}).describe(
  'The result of a <code>StartElasticsearchServiceSoftwareUpdate</code> operation. Contains the status of the update.',
)

export type StartElasticsearchServiceSoftwareUpdateResponse =
  typeof StartElasticsearchServiceSoftwareUpdateResponseSchema.infer

export const DeploymentTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type DeploymentType = typeof DeploymentTypeSchema.infer

export const DryRunResultsSchema = type({
  'DeploymentType?': type(DeploymentTypeSchema).and(
    type('unknown').describe(
      ' Specifies the deployment mechanism through which the update shall be applied on the domain. Possible responses are <code>Blue/Green</code> (The update will require a blue/green deployment.) <code>DynamicUpdate</code> (The update can be applied in-place without a Blue/Green deployment required.) <code>Undetermined</code> (The domain is undergoing an update which needs to complete before the deployment type can be predicted.) <code>None</code> (The configuration change matches the current configuration and will not result in any update.) ',
    ),
  ),
  'Message?': type(MessageSchema).and(
    type('unknown').describe('Contains an optional message associated with the DryRunResults.'),
  ),
})

export type DryRunResults = typeof DryRunResultsSchema.infer

export const UpdateElasticsearchDomainConfigResponseSchema = type({
  DomainConfig: type(ElasticsearchDomainConfigSchema).and(
    type('unknown').describe('The status of the updated Elasticsearch domain. '),
  ),
  'DryRunResults?': type(DryRunResultsSchema).and(
    type('unknown').describe('Contains result of DryRun. '),
  ),
}).describe(
  'The result of an <code>UpdateElasticsearchDomain</code> request. Contains the status of the Elasticsearch domain being updated.',
)

export type UpdateElasticsearchDomainConfigResponse =
  typeof UpdateElasticsearchDomainConfigResponseSchema.infer

export const UpdatePackageResponseSchema = type({
  'PackageDetails?': type(PackageDetailsSchema).and(
    type('unknown').describe('Information about the package <code>PackageDetails</code>.'),
  ),
}).describe(' Container for response returned by <code> <a>UpdatePackage</a> </code> operation. ')

export type UpdatePackageResponse = typeof UpdatePackageResponseSchema.infer

export const UpdateVpcEndpointResponseSchema = type({
  VpcEndpoint: type(VpcEndpointSchema).and(type('unknown').describe('The endpoint to be updated.')),
}).describe('Contains the configuration and status of the VPC endpoint being updated.')

export type UpdateVpcEndpointResponse = typeof UpdateVpcEndpointResponseSchema.infer

export const UpgradeElasticsearchDomainResponseSchema = type({
  'DomainName?': DomainNameSchema,
  'TargetVersion?': type(ElasticsearchVersionStringSchema).and(
    type('unknown').describe(
      'The version of Elasticsearch that you intend to upgrade the domain to.',
    ),
  ),
  'PerformCheckOnly?': type(BooleanSchema).and(
    type('unknown').describe(
      ' This flag, when set to True, indicates that an Upgrade Eligibility Check needs to be performed. This will not actually perform the Upgrade. ',
    ),
  ),
  'ChangeProgressDetails?': ChangeProgressDetailsSchema,
}).describe(
  ' Container for response returned by <code> <a>UpgradeElasticsearchDomain</a> </code> operation. ',
)

export type UpgradeElasticsearchDomainResponse =
  typeof UpgradeElasticsearchDomainResponseSchema.infer

export const AcceptInboundCrossClusterSearchConnectionRequestSchema = type({}).describe(
  'Container for the parameters to the <code><a>AcceptInboundCrossClusterSearchConnection</a></code> operation.',
)

export type AcceptInboundCrossClusterSearchConnectionRequest =
  typeof AcceptInboundCrossClusterSearchConnectionRequestSchema.infer

export const AddTagsRequestSchema = type({
  ARN: type(ARNSchema).and(
    type('unknown').describe(' Specify the <code>ARN</code> for which you want to add the tags.'),
  ),
  TagList: type(TagListSchema).and(
    type('unknown').describe(
      ' List of <code>Tag</code> that need to be added for the Elasticsearch domain. ',
    ),
  ),
}).describe(
  'Container for the parameters to the <code><a>AddTags</a></code> operation. Specify the tags that you want to attach to the Elasticsearch domain.',
)

export type AddTagsRequest = typeof AddTagsRequestSchema.infer

export const AdvancedSecurityOptionsInputSchema = type({
  'Enabled?': type(BooleanSchema).and(
    type('unknown').describe('True if advanced security is enabled.'),
  ),
  'InternalUserDatabaseEnabled?': type(BooleanSchema).and(
    type('unknown').describe('True if the internal user database is enabled.'),
  ),
  'MasterUserOptions?': type(MasterUserOptionsSchema).and(
    type('unknown').describe(
      'Credentials for the master user: username and password, ARN, or both.',
    ),
  ),
  'SAMLOptions?': type(SAMLOptionsInputSchema).and(
    type('unknown').describe('Specifies the SAML application configuration for the domain.'),
  ),
  'AnonymousAuthEnabled?': type(BooleanSchema).and(
    type('unknown').describe(
      'True if Anonymous auth is enabled. Anonymous auth can be enabled only when AdvancedSecurity is enabled on existing domains.',
    ),
  ),
}).describe(
  'Specifies the advanced security configuration: whether advanced security is enabled, whether the internal database option is enabled, master username and password (if internal database is enabled), and master user ARN (if IAM is enabled).',
)

export type AdvancedSecurityOptionsInput = typeof AdvancedSecurityOptionsInputSchema.infer

export const AssociatePackageRequestSchema = type({}).describe(
  ' Container for request parameters to <code> <a>AssociatePackage</a> </code> operation. ',
)

export type AssociatePackageRequest = typeof AssociatePackageRequestSchema.infer

export const AuthorizeVpcEndpointAccessRequestSchema = type({
  Account: type(AWSAccountSchema).and(
    type('unknown').describe('The account ID to grant access to.'),
  ),
}).describe(
  'Container for request parameters to the <code><a>AuthorizeVpcEndpointAccess</a></code> operation. Specifies the account to be permitted to manage VPC endpoints against the domain.',
)

export type AuthorizeVpcEndpointAccessRequest = typeof AuthorizeVpcEndpointAccessRequestSchema.infer

export const AutoTuneOptionsInputSchema = type({
  'DesiredState?': type(AutoTuneDesiredStateSchema).and(
    type('unknown').describe(
      'Specifies the Auto-Tune desired state. Valid values are ENABLED, DISABLED. ',
    ),
  ),
  'MaintenanceSchedules?': type(AutoTuneMaintenanceScheduleListSchema).and(
    type('unknown').describe(
      'Specifies list of maitenance schedules. See the <a href="https://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/auto-tune.html" target="_blank">Developer Guide</a> for more information.',
    ),
  ),
}).describe(
  'Specifies the Auto-Tune options: the Auto-Tune desired state for the domain and list of maintenance schedules.',
)

export type AutoTuneOptionsInput = typeof AutoTuneOptionsInputSchema.infer

export const CancelElasticsearchServiceSoftwareUpdateRequestSchema = type({
  DomainName: type(DomainNameSchema).and(
    type('unknown').describe(
      'The name of the domain that you want to stop the latest service software update on.',
    ),
  ),
}).describe(
  'Container for the parameters to the <code><a>CancelElasticsearchServiceSoftwareUpdate</a></code> operation. Specifies the name of the Elasticsearch domain that you wish to cancel a service software update on.',
)

export type CancelElasticsearchServiceSoftwareUpdateRequest =
  typeof CancelElasticsearchServiceSoftwareUpdateRequestSchema.infer

export const ClientTokenSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type ClientToken = typeof ClientTokenSchema.infer

export const VPCOptionsSchema = type({
  'SubnetIds?': type(StringListSchema).and(
    type('unknown').describe('Specifies the subnets for VPC endpoint.'),
  ),
  'SecurityGroupIds?': type(StringListSchema).and(
    type('unknown').describe('Specifies the security groups for VPC endpoint.'),
  ),
}).describe(
  'Options to specify the subnets and security groups for VPC endpoint. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-vpc.html" target="_blank"> VPC Endpoints for Amazon Elasticsearch Service Domains</a>.',
)

export type VPCOptions = typeof VPCOptionsSchema.infer

export const CreateElasticsearchDomainRequestSchema = type({
  DomainName: type(DomainNameSchema).and(
    type('unknown').describe(
      'The name of the Elasticsearch domain that you are creating. Domain names are unique across the domains owned by an account within an AWS region. Domain names must start with a lowercase letter and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
    ),
  ),
  'ElasticsearchVersion?': type(ElasticsearchVersionStringSchema).and(
    type('unknown').describe(
      'String of format X.Y to specify version for the Elasticsearch domain eg. "1.5" or "2.3". For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomains" target="_blank">Creating Elasticsearch Domains</a> in the <i>Amazon Elasticsearch Service Developer Guide</i>.',
    ),
  ),
  'ElasticsearchClusterConfig?': type(ElasticsearchClusterConfigSchema).and(
    type('unknown').describe(
      'Configuration options for an Elasticsearch domain. Specifies the instance type and number of instances in the domain cluster. ',
    ),
  ),
  'EBSOptions?': type(EBSOptionsSchema).and(
    type('unknown').describe(
      'Options to enable, disable and specify the type and size of EBS storage volumes. ',
    ),
  ),
  'AccessPolicies?': type(PolicyDocumentSchema).and(
    type('unknown').describe(' IAM access policy as a JSON-formatted string.'),
  ),
  'SnapshotOptions?': type(SnapshotOptionsSchema).and(
    type('unknown').describe(
      'Option to set time, in UTC format, of the daily automated snapshot. Default value is 0 hours. ',
    ),
  ),
  'VPCOptions?': type(VPCOptionsSchema).and(
    type('unknown').describe(
      'Options to specify the subnets and security groups for VPC endpoint. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-vpc.html#es-creating-vpc" target="_blank">Creating a VPC</a> in <i>VPC Endpoints for Amazon Elasticsearch Service Domains</i>',
    ),
  ),
  'CognitoOptions?': type(CognitoOptionsSchema).and(
    type('unknown').describe(
      'Options to specify the Cognito user and identity pools for Kibana authentication. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-cognito-auth.html" target="_blank">Amazon Cognito Authentication for Kibana</a>.',
    ),
  ),
  'EncryptionAtRestOptions?': type(EncryptionAtRestOptionsSchema).and(
    type('unknown').describe('Specifies the Encryption At Rest Options.'),
  ),
  'NodeToNodeEncryptionOptions?': type(NodeToNodeEncryptionOptionsSchema).and(
    type('unknown').describe('Specifies the NodeToNodeEncryptionOptions.'),
  ),
  'AdvancedOptions?': type(AdvancedOptionsSchema).and(
    type('unknown').describe(
      ' Option to allow references to indices in an HTTP request body. Must be <code>false</code> when configuring access to individual sub-resources. By default, the value is <code>true</code>. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-advanced-options" target="_blank">Configuration Advanced Options</a> for more information.',
    ),
  ),
  'LogPublishingOptions?': type(LogPublishingOptionsSchema).and(
    type('unknown').describe(
      'Map of <code>LogType</code> and <code>LogPublishingOption</code>, each containing options to publish a given type of Elasticsearch log.',
    ),
  ),
  'DomainEndpointOptions?': type(DomainEndpointOptionsSchema).and(
    type('unknown').describe(
      'Options to specify configuration that will be applied to the domain endpoint.',
    ),
  ),
  'AdvancedSecurityOptions?': type(AdvancedSecurityOptionsInputSchema).and(
    type('unknown').describe('Specifies advanced security options.'),
  ),
  'AutoTuneOptions?': type(AutoTuneOptionsInputSchema).and(
    type('unknown').describe('Specifies Auto-Tune options.'),
  ),
  'TagList?': type(TagListSchema).and(
    type('unknown').describe('A list of <code>Tag</code> added during domain creation.'),
  ),
})

export type CreateElasticsearchDomainRequest = typeof CreateElasticsearchDomainRequestSchema.infer

export const CreateOutboundCrossClusterSearchConnectionRequestSchema = type({
  SourceDomainInfo: type(DomainInformationSchema).and(
    type('unknown').describe(
      'Specifies the <code><a>DomainInformation</a></code> for the source Elasticsearch domain.',
    ),
  ),
  DestinationDomainInfo: type(DomainInformationSchema).and(
    type('unknown').describe(
      'Specifies the <code><a>DomainInformation</a></code> for the destination Elasticsearch domain.',
    ),
  ),
  ConnectionAlias: type(ConnectionAliasSchema).and(
    type('unknown').describe(
      'Specifies the connection alias that will be used by the customer for this connection.',
    ),
  ),
}).describe(
  'Container for the parameters to the <code><a>CreateOutboundCrossClusterSearchConnection</a></code> operation.',
)

export type CreateOutboundCrossClusterSearchConnectionRequest =
  typeof CreateOutboundCrossClusterSearchConnectionRequestSchema.infer

export const PackageSourceSchema = type({
  'S3BucketName?': type(S3BucketNameSchema).and(
    type('unknown').describe('Name of the bucket containing the package.'),
  ),
  'S3Key?': type(S3KeySchema).and(type('unknown').describe('Key (file name) of the package.')),
}).describe(
  'The S3 location for importing the package specified as <code>S3BucketName</code> and <code>S3Key</code>',
)

export type PackageSource = typeof PackageSourceSchema.infer

export const CreatePackageRequestSchema = type({
  PackageName: type(PackageNameSchema).and(
    type('unknown').describe('Unique identifier for the package.'),
  ),
  PackageType: type(PackageTypeSchema).and(
    type('unknown').describe('Type of package. Currently supports only TXT-DICTIONARY.'),
  ),
  'PackageDescription?': type(PackageDescriptionSchema).and(
    type('unknown').describe('Description of the package.'),
  ),
  PackageSource: type(PackageSourceSchema).and(
    type('unknown').describe(
      'The customer S3 location <code>PackageSource</code> for importing the package.',
    ),
  ),
}).describe(' Container for request parameters to <code> <a>CreatePackage</a> </code> operation. ')

export type CreatePackageRequest = typeof CreatePackageRequestSchema.infer

export const CreateVpcEndpointRequestSchema = type({
  DomainArn: type(DomainArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the domain to grant access to.'),
  ),
  VpcOptions: type(VPCOptionsSchema).and(
    type('unknown').describe(
      'Options to specify the subnets and security groups for the endpoint.',
    ),
  ),
  'ClientToken?': type(ClientTokenSchema).and(
    type('unknown').describe(
      'Unique, case-sensitive identifier to ensure idempotency of the request.',
    ),
  ),
}).describe(
  'Container for the parameters to the <code><a>CreateVpcEndpointRequest</a></code> operation.',
)

export type CreateVpcEndpointRequest = typeof CreateVpcEndpointRequestSchema.infer

export const DeleteElasticsearchDomainRequestSchema = type({}).describe(
  'Container for the parameters to the <code><a>DeleteElasticsearchDomain</a></code> operation. Specifies the name of the Elasticsearch domain that you want to delete.',
)

export type DeleteElasticsearchDomainRequest = typeof DeleteElasticsearchDomainRequestSchema.infer

export const DeleteInboundCrossClusterSearchConnectionRequestSchema = type({}).describe(
  'Container for the parameters to the <code><a>DeleteInboundCrossClusterSearchConnection</a></code> operation.',
)

export type DeleteInboundCrossClusterSearchConnectionRequest =
  typeof DeleteInboundCrossClusterSearchConnectionRequestSchema.infer

export const DeleteOutboundCrossClusterSearchConnectionRequestSchema = type({}).describe(
  'Container for the parameters to the <code><a>DeleteOutboundCrossClusterSearchConnection</a></code> operation.',
)

export type DeleteOutboundCrossClusterSearchConnectionRequest =
  typeof DeleteOutboundCrossClusterSearchConnectionRequestSchema.infer

export const DeletePackageRequestSchema = type({}).describe(
  ' Container for request parameters to <code> <a>DeletePackage</a> </code> operation. ',
)

export type DeletePackageRequest = typeof DeletePackageRequestSchema.infer

export const DeleteVpcEndpointRequestSchema = type({}).describe(
  'Deletes an Amazon OpenSearch Service-managed interface VPC endpoint.',
)

export type DeleteVpcEndpointRequest = typeof DeleteVpcEndpointRequestSchema.infer

export const MaxResultsSchema = type('number.integer <= 100').describe(
  ' Set this value to limit the number of results returned. ',
)

export type MaxResults = typeof MaxResultsSchema.infer

export const DescribeDomainAutoTunesRequestSchema = type({
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'Set this value to limit the number of results returned. If not specified, defaults to 100.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'NextToken is sent in case the earlier API call results contain the NextToken. It is used for pagination.',
    ),
  ),
}).describe('Container for the parameters to the <code>DescribeDomainAutoTunes</code> operation.')

export type DescribeDomainAutoTunesRequest = typeof DescribeDomainAutoTunesRequestSchema.infer

export const DescribeDomainChangeProgressRequestSchema = type({}).describe(
  'Container for the parameters to the <code>DescribeDomainChangeProgress</code> operation. Specifies the domain name and optional change specific identity for which you want progress information. ',
)

export type DescribeDomainChangeProgressRequest =
  typeof DescribeDomainChangeProgressRequestSchema.infer

export const DescribeElasticsearchDomainConfigRequestSchema = type({}).describe(
  ' Container for the parameters to the <code>DescribeElasticsearchDomainConfig</code> operation. Specifies the domain name for which you want configuration information.',
)

export type DescribeElasticsearchDomainConfigRequest =
  typeof DescribeElasticsearchDomainConfigRequestSchema.infer

export const DescribeElasticsearchDomainRequestSchema = type({}).describe(
  'Container for the parameters to the <code><a>DescribeElasticsearchDomain</a></code> operation.',
)

export type DescribeElasticsearchDomainRequest =
  typeof DescribeElasticsearchDomainRequestSchema.infer

export const DomainNameListSchema = type(DomainNameSchema)
  .array()
  .describe('A list of Elasticsearch domain names.')

export type DomainNameList = typeof DomainNameListSchema.infer

export const DescribeElasticsearchDomainsRequestSchema = type({
  DomainNames: type(DomainNameListSchema).and(
    type('unknown').describe('The Elasticsearch domains for which you want information.'),
  ),
}).describe(
  'Container for the parameters to the <code><a>DescribeElasticsearchDomains</a></code> operation. By default, the API returns the status of all Elasticsearch domains.',
)

export type DescribeElasticsearchDomainsRequest =
  typeof DescribeElasticsearchDomainsRequestSchema.infer

export const DescribeElasticsearchInstanceTypeLimitsRequestSchema = type({}).describe(
  ' Container for the parameters to <code> <a>DescribeElasticsearchInstanceTypeLimits</a> </code> operation. ',
)

export type DescribeElasticsearchInstanceTypeLimitsRequest =
  typeof DescribeElasticsearchInstanceTypeLimitsRequestSchema.infer

export const FilterListSchema = type(FilterSchema).array()

export type FilterList = typeof FilterListSchema.infer

export const DescribeInboundCrossClusterSearchConnectionsRequestSchema = type({
  'Filters?': type(FilterListSchema).and(
    type('unknown').describe(
      ' A list of filters used to match properties for inbound cross-cluster search connection. Available <code><a>Filter</a></code> names for this operation are: <ul> <li>cross-cluster-search-connection-id</li> <li>source-domain-info.domain-name</li> <li>source-domain-info.owner-id</li> <li>source-domain-info.region</li> <li>destination-domain-info.domain-name</li> </ul> ',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'Set this value to limit the number of results returned. If not specified, defaults to 100.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      ' NextToken is sent in case the earlier API call results contain the NextToken. It is used for pagination.',
    ),
  ),
}).describe(
  'Container for the parameters to the <code><a>DescribeInboundCrossClusterSearchConnections</a></code> operation.',
)

export type DescribeInboundCrossClusterSearchConnectionsRequest =
  typeof DescribeInboundCrossClusterSearchConnectionsRequestSchema.infer

export const DescribeOutboundCrossClusterSearchConnectionsRequestSchema = type({
  'Filters?': type(FilterListSchema).and(
    type('unknown').describe(
      ' A list of filters used to match properties for outbound cross-cluster search connection. Available <code><a>Filter</a></code> names for this operation are: <ul> <li>cross-cluster-search-connection-id</li> <li>destination-domain-info.domain-name</li> <li>destination-domain-info.owner-id</li> <li>destination-domain-info.region</li> <li>source-domain-info.domain-name</li> </ul> ',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'Set this value to limit the number of results returned. If not specified, defaults to 100.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      ' NextToken is sent in case the earlier API call results contain the NextToken. It is used for pagination.',
    ),
  ),
}).describe(
  'Container for the parameters to the <code><a>DescribeOutboundCrossClusterSearchConnections</a></code> operation.',
)

export type DescribeOutboundCrossClusterSearchConnectionsRequest =
  typeof DescribeOutboundCrossClusterSearchConnectionsRequestSchema.infer

export const DescribePackagesFilterListSchema = type(DescribePackagesFilterSchema)
  .array()
  .describe(
    'A list of <code>DescribePackagesFilter</code> to filter the packages included in a <code>DescribePackages</code> response.',
  )

export type DescribePackagesFilterList = typeof DescribePackagesFilterListSchema.infer

export const DescribePackagesRequestSchema = type({
  'Filters?': type(DescribePackagesFilterListSchema).and(
    type('unknown').describe(
      'Only returns packages that match the <code>DescribePackagesFilterList</code> values.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('Limits results to a maximum number of packages.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'Used for pagination. Only necessary if a previous API call includes a non-null NextToken value. If provided, returns results for the next page.',
    ),
  ),
}).describe(
  ' Container for request parameters to <code> <a>DescribePackage</a> </code> operation. ',
)

export type DescribePackagesRequest = typeof DescribePackagesRequestSchema.infer

export const DescribeReservedElasticsearchInstanceOfferingsRequestSchema = type({}).describe(
  'Container for parameters to <code>DescribeReservedElasticsearchInstanceOfferings</code>',
)

export type DescribeReservedElasticsearchInstanceOfferingsRequest =
  typeof DescribeReservedElasticsearchInstanceOfferingsRequestSchema.infer

export const DescribeReservedElasticsearchInstancesRequestSchema = type({}).describe(
  'Container for parameters to <code>DescribeReservedElasticsearchInstances</code>',
)

export type DescribeReservedElasticsearchInstancesRequest =
  typeof DescribeReservedElasticsearchInstancesRequestSchema.infer

export const VpcEndpointIdListSchema = type(VpcEndpointIdSchema).array()

export type VpcEndpointIdList = typeof VpcEndpointIdListSchema.infer

export const DescribeVpcEndpointsRequestSchema = type({
  VpcEndpointIds: type(VpcEndpointIdListSchema).and(
    type('unknown').describe('The unique identifiers of the endpoints to get information about.'),
  ),
}).describe(
  'Container for request parameters to the <code><a>DescribeVpcEndpoints</a></code> operation. Specifies the list of VPC endpoints to be described.',
)

export type DescribeVpcEndpointsRequest = typeof DescribeVpcEndpointsRequestSchema.infer

export const DissociatePackageRequestSchema = type({}).describe(
  ' Container for request parameters to <code> <a>DissociatePackage</a> </code> operation. ',
)

export type DissociatePackageRequest = typeof DissociatePackageRequestSchema.infer

export const DryRunSchema = type('boolean')

export type DryRun = typeof DryRunSchema.infer

export const GetCompatibleElasticsearchVersionsRequestSchema = type({}).describe(
  ' Container for request parameters to <code> <a>GetCompatibleElasticsearchVersions</a> </code> operation. ',
)

export type GetCompatibleElasticsearchVersionsRequest =
  typeof GetCompatibleElasticsearchVersionsRequestSchema.infer

export const GetPackageVersionHistoryRequestSchema = type({}).describe(
  ' Container for request parameters to <code> <a>GetPackageVersionHistory</a> </code> operation. ',
)

export type GetPackageVersionHistoryRequest = typeof GetPackageVersionHistoryRequestSchema.infer

export const GetUpgradeHistoryRequestSchema = type({}).describe(
  ' Container for request parameters to <code> <a>GetUpgradeHistory</a> </code> operation. ',
)

export type GetUpgradeHistoryRequest = typeof GetUpgradeHistoryRequestSchema.infer

export const GetUpgradeStatusRequestSchema = type({}).describe(
  ' Container for request parameters to <code> <a>GetUpgradeStatus</a> </code> operation. ',
)

export type GetUpgradeStatusRequest = typeof GetUpgradeStatusRequestSchema.infer

export const InstanceCountSchema = type('number.integer >= 1').describe(
  'Specifies the number of EC2 instances in the Elasticsearch domain.',
)

export type InstanceCount = typeof InstanceCountSchema.infer

export const InstanceRoleSchema = type('string')

export type InstanceRole = typeof InstanceRoleSchema.infer

export const ListDomainNamesRequestSchema = type({}).describe(
  ' Container for the parameters to the <code><a>ListDomainNames</a></code> operation.',
)

export type ListDomainNamesRequest = typeof ListDomainNamesRequestSchema.infer

export const ListDomainsForPackageRequestSchema = type({}).describe(
  ' Container for request parameters to <code> <a>ListDomainsForPackage</a> </code> operation. ',
)

export type ListDomainsForPackageRequest = typeof ListDomainsForPackageRequestSchema.infer

export const ListElasticsearchInstanceTypesRequestSchema = type({}).describe(
  ' Container for the parameters to the <code> <a>ListElasticsearchInstanceTypes</a> </code> operation. ',
)

export type ListElasticsearchInstanceTypesRequest =
  typeof ListElasticsearchInstanceTypesRequestSchema.infer

export const ListElasticsearchVersionsRequestSchema = type({}).describe(
  '<p> Container for the parameters to the <code> <a>ListElasticsearchVersions</a> </code> operation. <p> Use <code> <a>MaxResults</a> </code> to control the maximum number of results to retrieve in a single call. </p> <p> Use <code> <a>NextToken</a> </code> in response to retrieve more results. If the received response does not contain a NextToken, then there are no more results to retrieve. </p> </p>',
)

export type ListElasticsearchVersionsRequest = typeof ListElasticsearchVersionsRequestSchema.infer

export const ListPackagesForDomainRequestSchema = type({}).describe(
  ' Container for request parameters to <code> <a>ListPackagesForDomain</a> </code> operation. ',
)

export type ListPackagesForDomainRequest = typeof ListPackagesForDomainRequestSchema.infer

export const ListTagsRequestSchema = type({}).describe(
  'Container for the parameters to the <code><a>ListTags</a></code> operation. Specify the <code>ARN</code> for the Elasticsearch domain to which the tags are attached that you want to view are attached.',
)

export type ListTagsRequest = typeof ListTagsRequestSchema.infer

export const ListVpcEndpointAccessRequestSchema = type({}).describe(
  'Retrieves information about each principal that is allowed to access a given Amazon OpenSearch Service domain through the use of an interface VPC endpoint',
)

export type ListVpcEndpointAccessRequest = typeof ListVpcEndpointAccessRequestSchema.infer

export const ListVpcEndpointsForDomainRequestSchema = type({}).describe(
  'Container for request parameters to the <code><a>ListVpcEndpointsForDomain</a></code> operation. Specifies the domain whose VPC endpoints will be listed.',
)

export type ListVpcEndpointsForDomainRequest = typeof ListVpcEndpointsForDomainRequestSchema.infer

export const ListVpcEndpointsRequestSchema = type({}).describe(
  'Container for request parameters to the <code><a>ListVpcEndpoints</a></code> operation.',
)

export type ListVpcEndpointsRequest = typeof ListVpcEndpointsRequestSchema.infer

export const LogTypeSchema = type(
  "'INDEX_SLOW_LOGS' | 'SEARCH_SLOW_LOGS' | 'ES_APPLICATION_LOGS' | 'AUDIT_LOGS'",
).describe(
  'Type of Log File, it can be one of the following: <ul> <li>INDEX_SLOW_LOGS: Index slow logs contain insert requests that took more time than configured index query log threshold to execute.</li> <li>SEARCH_SLOW_LOGS: Search slow logs contain search queries that took more time than configured search query log threshold to execute.</li> <li>ES_APPLICATION_LOGS: Elasticsearch application logs contain information about errors and warnings raised during the operation of the service and can be useful for troubleshooting.</li> <li>AUDIT_LOGS: Audit logs contain records of user requests for access from the domain.</li> </ul> ',
)

export type LogType = typeof LogTypeSchema.infer

export const PurchaseReservedElasticsearchInstanceOfferingRequestSchema = type({
  ReservedElasticsearchInstanceOfferingId: type(GUIDSchema).and(
    type('unknown').describe('The ID of the reserved Elasticsearch instance offering to purchase.'),
  ),
  ReservationName: type(ReservationTokenSchema).and(
    type('unknown').describe('A customer-specified identifier to track this reservation.'),
  ),
  'InstanceCount?': type(InstanceCountSchema).and(
    type('unknown').describe('The number of Elasticsearch instances to reserve.'),
  ),
}).describe(
  'Container for parameters to <code>PurchaseReservedElasticsearchInstanceOffering</code>',
)

export type PurchaseReservedElasticsearchInstanceOfferingRequest =
  typeof PurchaseReservedElasticsearchInstanceOfferingRequestSchema.infer

export const RejectInboundCrossClusterSearchConnectionRequestSchema = type({}).describe(
  'Container for the parameters to the <code><a>RejectInboundCrossClusterSearchConnection</a></code> operation.',
)

export type RejectInboundCrossClusterSearchConnectionRequest =
  typeof RejectInboundCrossClusterSearchConnectionRequestSchema.infer

export const RemoveTagsRequestSchema = type({
  ARN: type(ARNSchema).and(
    type('unknown').describe(
      'Specifies the <code>ARN</code> for the Elasticsearch domain from which you want to delete the specified tags.',
    ),
  ),
  TagKeys: type(StringListSchema).and(
    type('unknown').describe(
      'Specifies the <code>TagKey</code> list which you want to remove from the Elasticsearch domain.',
    ),
  ),
}).describe(
  'Container for the parameters to the <code><a>RemoveTags</a></code> operation. Specify the <code>ARN</code> for the Elasticsearch domain from which you want to remove the specified <code>TagKey</code>.',
)

export type RemoveTagsRequest = typeof RemoveTagsRequestSchema.infer

export const RevokeVpcEndpointAccessRequestSchema = type({
  Account: type(AWSAccountSchema).and(
    type('unknown').describe('The account ID to revoke access from.'),
  ),
}).describe(
  'Revokes access to an Amazon OpenSearch Service domain that was provided through an interface VPC endpoint.',
)

export type RevokeVpcEndpointAccessRequest = typeof RevokeVpcEndpointAccessRequestSchema.infer

export const StartElasticsearchServiceSoftwareUpdateRequestSchema = type({
  DomainName: type(DomainNameSchema).and(
    type('unknown').describe(
      'The name of the domain that you want to update to the latest service software.',
    ),
  ),
}).describe(
  'Container for the parameters to the <code><a>StartElasticsearchServiceSoftwareUpdate</a></code> operation. Specifies the name of the Elasticsearch domain that you wish to schedule a service software update on.',
)

export type StartElasticsearchServiceSoftwareUpdateRequest =
  typeof StartElasticsearchServiceSoftwareUpdateRequestSchema.infer

export const UpdateElasticsearchDomainConfigRequestSchema = type({
  'ElasticsearchClusterConfig?': type(ElasticsearchClusterConfigSchema).and(
    type('unknown').describe(
      'The type and number of instances to instantiate for the domain cluster.',
    ),
  ),
  'EBSOptions?': type(EBSOptionsSchema).and(
    type('unknown').describe('Specify the type and size of the EBS volume that you want to use. '),
  ),
  'SnapshotOptions?': type(SnapshotOptionsSchema).and(
    type('unknown').describe(
      'Option to set the time, in UTC format, for the daily automated snapshot. Default value is <code>0</code> hours. ',
    ),
  ),
  'VPCOptions?': type(VPCOptionsSchema).and(
    type('unknown').describe(
      'Options to specify the subnets and security groups for VPC endpoint. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-vpc.html#es-creating-vpc" target="_blank">Creating a VPC</a> in <i>VPC Endpoints for Amazon Elasticsearch Service Domains</i>',
    ),
  ),
  'CognitoOptions?': type(CognitoOptionsSchema).and(
    type('unknown').describe(
      'Options to specify the Cognito user and identity pools for Kibana authentication. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-cognito-auth.html" target="_blank">Amazon Cognito Authentication for Kibana</a>.',
    ),
  ),
  'AdvancedOptions?': type(AdvancedOptionsSchema).and(
    type('unknown').describe(
      'Modifies the advanced option to allow references to indices in an HTTP request body. Must be <code>false</code> when configuring access to individual sub-resources. By default, the value is <code>true</code>. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-advanced-options" target="_blank">Configuration Advanced Options</a> for more information.',
    ),
  ),
  'AccessPolicies?': type(PolicyDocumentSchema).and(
    type('unknown').describe('IAM access policy as a JSON-formatted string.'),
  ),
  'LogPublishingOptions?': type(LogPublishingOptionsSchema).and(
    type('unknown').describe(
      'Map of <code>LogType</code> and <code>LogPublishingOption</code>, each containing options to publish a given type of Elasticsearch log.',
    ),
  ),
  'DomainEndpointOptions?': type(DomainEndpointOptionsSchema).and(
    type('unknown').describe(
      'Options to specify configuration that will be applied to the domain endpoint.',
    ),
  ),
  'AdvancedSecurityOptions?': type(AdvancedSecurityOptionsInputSchema).and(
    type('unknown').describe('Specifies advanced security options.'),
  ),
  'NodeToNodeEncryptionOptions?': type(NodeToNodeEncryptionOptionsSchema).and(
    type('unknown').describe('Specifies the NodeToNodeEncryptionOptions.'),
  ),
  'EncryptionAtRestOptions?': type(EncryptionAtRestOptionsSchema).and(
    type('unknown').describe('Specifies the Encryption At Rest Options.'),
  ),
  'AutoTuneOptions?': type(AutoTuneOptionsSchema).and(
    type('unknown').describe('Specifies Auto-Tune options.'),
  ),
  'DryRun?': type(DryRunSchema).and(
    type('unknown').describe(
      ' This flag, when set to True, specifies whether the <code>UpdateElasticsearchDomain</code> request should return the results of validation checks without actually applying the change. This flag, when set to True, specifies the deployment mechanism through which the update shall be applied on the domain. This will not actually perform the Update. ',
    ),
  ),
}).describe(
  'Container for the parameters to the <code><a>UpdateElasticsearchDomain</a></code> operation. Specifies the type and number of instances in the domain cluster.',
)

export type UpdateElasticsearchDomainConfigRequest =
  typeof UpdateElasticsearchDomainConfigRequestSchema.infer

export const UpdatePackageRequestSchema = type({
  PackageID: type(PackageIDSchema).and(
    type('unknown').describe('Unique identifier for the package.'),
  ),
  PackageSource: PackageSourceSchema,
  'PackageDescription?': type(PackageDescriptionSchema).and(
    type('unknown').describe('New description of the package.'),
  ),
  'CommitMessage?': type(CommitMessageSchema).and(
    type('unknown').describe(
      'An info message for the new version which will be shown as part of <code>GetPackageVersionHistoryResponse</code>.',
    ),
  ),
}).describe(' Container for request parameters to <code> <a>UpdatePackage</a> </code> operation. ')

export type UpdatePackageRequest = typeof UpdatePackageRequestSchema.infer

export const UpdateVpcEndpointRequestSchema = type({
  VpcEndpointId: type(VpcEndpointIdSchema).and(
    type('unknown').describe('Unique identifier of the VPC endpoint to be updated.'),
  ),
  VpcOptions: type(VPCOptionsSchema).and(
    type('unknown').describe('The security groups and/or subnets to add, remove, or modify.'),
  ),
}).describe('Modifies an Amazon OpenSearch Service-managed interface VPC endpoint.')

export type UpdateVpcEndpointRequest = typeof UpdateVpcEndpointRequestSchema.infer

export const UpgradeElasticsearchDomainRequestSchema = type({
  DomainName: DomainNameSchema,
  TargetVersion: type(ElasticsearchVersionStringSchema).and(
    type('unknown').describe(
      'The version of Elasticsearch that you intend to upgrade the domain to.',
    ),
  ),
  'PerformCheckOnly?': type(BooleanSchema).and(
    type('unknown').describe(
      ' This flag, when set to True, indicates that an Upgrade Eligibility Check needs to be performed. This will not actually perform the Upgrade. ',
    ),
  ),
}).describe(
  ' Container for request parameters to <code> <a>UpgradeElasticsearchDomain</a> </code> operation. ',
)

export type UpgradeElasticsearchDomainRequest = typeof UpgradeElasticsearchDomainRequestSchema.infer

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

export const put20150101EsCcsInboundConnectionConnectionIdAcceptHandler = defineHandler({
  param: { '~standard': type({ ConnectionId: 'string' })['~standard'] },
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
  response: { '~standard': AcceptInboundCrossClusterSearchConnectionResponseSchema['~standard'] },
})

export const post20150101TagsHandler = defineHandler({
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
      ARN: type('string').describe(
        'The Amazon Resource Name (ARN) of the Elasticsearch domain. See <a href="http://docs.aws.amazon.com/IAM/latest/UserGuide/index.html?Using_Identifiers.html" target="_blank">Identifiers for IAM Entities</a> in <i>Using AWS Identity and Access Management</i> for more information.',
      ),
      TagList: type(TagSchema).array().describe('A list of <code>Tag</code> '),
    })['~standard'],
  },
})

export const post20150101PackagesAssociatePackageIDDomainNameHandler = defineHandler({
  param: {
    '~standard': type({
      PackageID: 'string',
      DomainName: type('string')
        .and(/[a-z][a-z0-9\-]+/)
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 28 || ctx.mustBe('at most 28 characters'))
        .describe(
          'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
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
  response: { '~standard': AssociatePackageResponseSchema['~standard'] },
})

export const post20150101EsDomainDomainNameAuthorizeVpcEndpointAccessHandler = defineHandler({
  param: {
    '~standard': type({
      DomainName: type('string')
        .and(/[a-z][a-z0-9\-]+/)
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 28 || ctx.mustBe('at most 28 characters'))
        .describe(
          'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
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
  json: {
    '~standard': type({
      Account: type('string')
        .and(/^[0-9]+$/)
        .describe('The account ID to grant access to.'),
    })['~standard'],
  },
  response: { '~standard': AuthorizeVpcEndpointAccessResponseSchema['~standard'] },
})

export const post20150101EsServiceSoftwareUpdateCancelHandler = defineHandler({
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
      DomainName: type('string')
        .and(/[a-z][a-z0-9\-]+/)
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 28 || ctx.mustBe('at most 28 characters'))
        .describe(
          'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
        ),
    })['~standard'],
  },
  response: { '~standard': CancelElasticsearchServiceSoftwareUpdateResponseSchema['~standard'] },
})

export const post20150101EsDomainHandler = defineHandler({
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
      DomainName: type('string')
        .and(/[a-z][a-z0-9\-]+/)
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 28 || ctx.mustBe('at most 28 characters'))
        .describe(
          'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
        ),
      'ElasticsearchVersion?': type('string')
        .and(/^[0-9]{1}\.[0-9]{1,2}$|^OpenSearch_[0-9]{1,2}\.[0-9]{1,2}$/)
        .describe(
          'String of format X.Y to specify version for the Elasticsearch domain eg. "1.5" or "2.3". For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomains" target="_blank">Creating Elasticsearch Domains</a> in the <i>Amazon Elasticsearch Service Developer Guide</i>.',
        ),
      'ElasticsearchClusterConfig?': type({
        'InstanceType?': type(ESPartitionInstanceTypeSchema).and(
          type('unknown').describe(
            'The instance type for an Elasticsearch cluster. UltraWarm instance types are not supported for data instances.',
          ),
        ),
        'InstanceCount?': type(IntegerClassSchema).and(
          type('unknown').describe('The number of instances in the specified domain cluster.'),
        ),
        'DedicatedMasterEnabled?': type(BooleanSchema).and(
          type('unknown').describe(
            'A boolean value to indicate whether a dedicated master node is enabled. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-managedomains.html#es-managedomains-dedicatedmasternodes" target="_blank">About Dedicated Master Nodes</a> for more information.',
          ),
        ),
        'ZoneAwarenessEnabled?': type(BooleanSchema).and(
          type('unknown').describe(
            'A boolean value to indicate whether zone awareness is enabled. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-managedomains.html#es-managedomains-zoneawareness" target="_blank">About Zone Awareness</a> for more information.',
          ),
        ),
        'ZoneAwarenessConfig?': type(ZoneAwarenessConfigSchema).and(
          type('unknown').describe(
            'Specifies the zone awareness configuration for a domain when zone awareness is enabled.',
          ),
        ),
        'DedicatedMasterType?': type(ESPartitionInstanceTypeSchema).and(
          type('unknown').describe('The instance type for a dedicated master node.'),
        ),
        'DedicatedMasterCount?': type(IntegerClassSchema).and(
          type('unknown').describe(
            'Total number of dedicated master nodes, active and on standby, for the cluster.',
          ),
        ),
        'WarmEnabled?': type(BooleanSchema).and(
          type('unknown').describe('True to enable warm storage.'),
        ),
        'WarmType?': type(ESWarmPartitionInstanceTypeSchema).and(
          type('unknown').describe("The instance type for the Elasticsearch cluster's warm nodes."),
        ),
        'WarmCount?': type(IntegerClassSchema).and(
          type('unknown').describe('The number of warm nodes in the cluster.'),
        ),
        'ColdStorageOptions?': type(ColdStorageOptionsSchema).and(
          type('unknown').describe(
            'Specifies the <code>ColdStorageOptions</code> config for Elasticsearch Domain',
          ),
        ),
      }).describe(
        'Specifies the configuration for the domain cluster, such as the type and number of instances.',
      ),
      'EBSOptions?': type({
        'EBSEnabled?': type(BooleanSchema).and(
          type('unknown').describe('Specifies whether EBS-based storage is enabled.'),
        ),
        'VolumeType?': type(VolumeTypeSchema).and(
          type('unknown').describe(' Specifies the volume type for EBS-based storage.'),
        ),
        'VolumeSize?': type(IntegerClassSchema).and(
          type('unknown').describe(' Integer to specify the size of an EBS volume.'),
        ),
        'Iops?': type(IntegerClassSchema).and(
          type('unknown').describe(
            'Specifies the IOPS for Provisioned IOPS And GP3 EBS volume (SSD).',
          ),
        ),
        'Throughput?': type(IntegerClassSchema).and(
          type('unknown').describe('Specifies the Throughput for GP3 EBS volume (SSD).'),
        ),
      }).describe(
        'Options to enable, disable, and specify the properties of EBS storage volumes. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-ebs" target="_blank"> Configuring EBS-based Storage</a>.',
      ),
      'AccessPolicies?': type('string').describe(
        'Access policy rules for an Elasticsearch domain service endpoints. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-access-policies" target="_blank">Configuring Access Policies</a> in the <i>Amazon Elasticsearch Service Developer Guide</i>. The maximum size of a policy document is 100 KB.',
      ),
      'SnapshotOptions?': type({
        'AutomatedSnapshotStartHour?': type(IntegerClassSchema).and(
          type('unknown').describe(
            'Specifies the time, in UTC format, when the service takes a daily automated snapshot of the specified Elasticsearch domain. Default value is <code>0</code> hours.',
          ),
        ),
      }).describe(
        'Specifies the time, in UTC format, when the service takes a daily automated snapshot of the specified Elasticsearch domain. Default value is <code>0</code> hours.',
      ),
      'VPCOptions?': type({
        'SubnetIds?': type(StringListSchema).and(
          type('unknown').describe('Specifies the subnets for VPC endpoint.'),
        ),
        'SecurityGroupIds?': type(StringListSchema).and(
          type('unknown').describe('Specifies the security groups for VPC endpoint.'),
        ),
      }).describe(
        'Options to specify the subnets and security groups for VPC endpoint. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-vpc.html" target="_blank"> VPC Endpoints for Amazon Elasticsearch Service Domains</a>.',
      ),
      'CognitoOptions?': type({
        'Enabled?': type(BooleanSchema).and(
          type('unknown').describe(
            'Specifies the option to enable Cognito for Kibana authentication.',
          ),
        ),
        'UserPoolId?': type(UserPoolIdSchema).and(
          type('unknown').describe('Specifies the Cognito user pool ID for Kibana authentication.'),
        ),
        'IdentityPoolId?': type(IdentityPoolIdSchema).and(
          type('unknown').describe(
            'Specifies the Cognito identity pool ID for Kibana authentication.',
          ),
        ),
        'RoleArn?': type(RoleArnSchema).and(
          type('unknown').describe(
            'Specifies the role ARN that provides Elasticsearch permissions for accessing Cognito resources.',
          ),
        ),
      }).describe(
        'Options to specify the Cognito user and identity pools for Kibana authentication. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-cognito-auth.html" target="_blank">Amazon Cognito Authentication for Kibana</a>.',
      ),
      'EncryptionAtRestOptions?': type({
        'Enabled?': type(BooleanSchema).and(
          type('unknown').describe('Specifies the option to enable Encryption At Rest.'),
        ),
        'KmsKeyId?': type(KmsKeyIdSchema).and(
          type('unknown').describe(' Specifies the KMS Key ID for Encryption At Rest options.'),
        ),
      }).describe('Specifies the Encryption At Rest Options.'),
      'NodeToNodeEncryptionOptions?': type({
        'Enabled?': type(BooleanSchema).and(
          type('unknown').describe('Specify true to enable node-to-node encryption.'),
        ),
      }).describe('Specifies the node-to-node encryption options.'),
      'AdvancedOptions?': type({ '[string]': StringSchema }).describe(
        '<p> Exposes select native Elasticsearch configuration values from <code>elasticsearch.yml</code>. Currently, the following advanced options are available:</p> <ul> <li>Option to allow references to indices in an HTTP request body. Must be <code>false</code> when configuring access to individual sub-resources. By default, the value is <code>true</code>. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-advanced-options" target="_blank">Configuration Advanced Options</a> for more information.</li> <li>Option to specify the percentage of heap space that is allocated to field data. By default, this setting is unbounded.</li> </ul> <p>For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-advanced-options">Configuring Advanced Options</a>.</p>',
      ),
      'LogPublishingOptions?': type({ '[string]': LogPublishingOptionSchema }).describe(
        'Map of <code>LogType</code> and <code>LogPublishingOption</code>, each containing options to publish a given type of Elasticsearch log.',
      ),
      'DomainEndpointOptions?': type({
        'EnforceHTTPS?': type(BooleanSchema).and(
          type('unknown').describe(
            'Specify if only HTTPS endpoint should be enabled for the Elasticsearch domain.',
          ),
        ),
        'TLSSecurityPolicy?': type(TLSSecurityPolicySchema).and(
          type('unknown').describe(
            'Specify the TLS security policy that needs to be applied to the HTTPS endpoint of Elasticsearch domain. <br/> It can be one of the following values: <ul> <li><b>Policy-Min-TLS-1-0-2019-07: </b> TLS security policy which supports TLSv1.0 and higher.</li> <li><b>Policy-Min-TLS-1-2-2019-07: </b> TLS security policy which supports only TLSv1.2</li> </ul> ',
          ),
        ),
        'CustomEndpointEnabled?': type(BooleanSchema).and(
          type('unknown').describe(
            'Specify if custom endpoint should be enabled for the Elasticsearch domain.',
          ),
        ),
        'CustomEndpoint?': type(DomainNameFqdnSchema).and(
          type('unknown').describe('Specify the fully qualified domain for your custom endpoint.'),
        ),
        'CustomEndpointCertificateArn?': type(ARNSchema).and(
          type('unknown').describe('Specify ACM certificate ARN for your custom endpoint.'),
        ),
      }).describe('Options to configure endpoint for the Elasticsearch domain.'),
      'AdvancedSecurityOptions?': type({
        'Enabled?': type(BooleanSchema).and(
          type('unknown').describe('True if advanced security is enabled.'),
        ),
        'InternalUserDatabaseEnabled?': type(BooleanSchema).and(
          type('unknown').describe('True if the internal user database is enabled.'),
        ),
        'MasterUserOptions?': type(MasterUserOptionsSchema).and(
          type('unknown').describe(
            'Credentials for the master user: username and password, ARN, or both.',
          ),
        ),
        'SAMLOptions?': type(SAMLOptionsInputSchema).and(
          type('unknown').describe('Specifies the SAML application configuration for the domain.'),
        ),
        'AnonymousAuthEnabled?': type(BooleanSchema).and(
          type('unknown').describe(
            'True if Anonymous auth is enabled. Anonymous auth can be enabled only when AdvancedSecurity is enabled on existing domains.',
          ),
        ),
      }).describe(
        'Specifies the advanced security configuration: whether advanced security is enabled, whether the internal database option is enabled, master username and password (if internal database is enabled), and master user ARN (if IAM is enabled).',
      ),
      'AutoTuneOptions?': type({
        'DesiredState?': type(AutoTuneDesiredStateSchema).and(
          type('unknown').describe(
            'Specifies the Auto-Tune desired state. Valid values are ENABLED, DISABLED. ',
          ),
        ),
        'MaintenanceSchedules?': type(AutoTuneMaintenanceScheduleListSchema).and(
          type('unknown').describe(
            'Specifies list of maitenance schedules. See the <a href="https://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/auto-tune.html" target="_blank">Developer Guide</a> for more information.',
          ),
        ),
      }).describe(
        'Specifies the Auto-Tune options: the Auto-Tune desired state for the domain and list of maintenance schedules.',
      ),
      'TagList?': type(TagSchema).array().describe('A list of <code>Tag</code> '),
    })['~standard'],
  },
  response: { '~standard': CreateElasticsearchDomainResponseSchema['~standard'] },
})

export const post20150101EsCcsOutboundConnectionHandler = defineHandler({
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
      SourceDomainInfo: type({
        'OwnerId?': OwnerIdSchema,
        'DomainName?': DomainNameSchema,
        'Region?': RegionSchema,
      }).describe(
        'Specifies the <code><a>DomainInformation</a></code> for the source Elasticsearch domain.',
      ),
      DestinationDomainInfo: type({
        'OwnerId?': OwnerIdSchema,
        'DomainName?': DomainNameSchema,
        'Region?': RegionSchema,
      }).describe(
        'Specifies the <code><a>DomainInformation</a></code> for the destination Elasticsearch domain.',
      ),
      ConnectionAlias: type('string')
        .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
        .describe(
          'Specifies the connection alias that will be used by the customer for this connection.',
        ),
    })['~standard'],
  },
  response: { '~standard': CreateOutboundCrossClusterSearchConnectionResponseSchema['~standard'] },
})

export const post20150101PackagesHandler = defineHandler({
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
      PackageName: type('string')
        .and(/[a-z][a-z0-9\-]+/)
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 28 || ctx.mustBe('at most 28 characters'))
        .describe('Unique identifier for the package.'),
      PackageType: type("'TXT-DICTIONARY'").describe(
        'Type of package. Currently supports only TXT-DICTIONARY.',
      ),
      'PackageDescription?': type('string')
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('Description of the package.'),
      PackageSource: type({
        'S3BucketName?': type(S3BucketNameSchema).and(
          type('unknown').describe('Name of the bucket containing the package.'),
        ),
        'S3Key?': type(S3KeySchema).and(
          type('unknown').describe('Key (file name) of the package.'),
        ),
      }).describe(
        'The S3 location for importing the package specified as <code>S3BucketName</code> and <code>S3Key</code>',
      ),
    })['~standard'],
  },
  response: { '~standard': CreatePackageResponseSchema['~standard'] },
})

export const get20150101EsVpcEndpointsHandler = defineHandler({
  query: {
    '~standard': type({
      'nextToken?': type('string').describe(
        ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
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
  response: { '~standard': ListVpcEndpointsResponseSchema['~standard'] },
})

export const post20150101EsVpcEndpointsHandler = defineHandler({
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
      DomainArn: type('string')
        .and(/arn:aws[a-z\-]*:[a-z]+:[a-z0-9\-]+:[0-9]+:domain\/[a-z0-9\-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
        .describe('The Amazon Resource Name (ARN) of the domain to grant access to.'),
      VpcOptions: type({
        'SubnetIds?': type(StringListSchema).and(
          type('unknown').describe('Specifies the subnets for VPC endpoint.'),
        ),
        'SecurityGroupIds?': type(StringListSchema).and(
          type('unknown').describe('Specifies the security groups for VPC endpoint.'),
        ),
      }).describe(
        'Options to specify the subnets and security groups for VPC endpoint. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-vpc.html" target="_blank"> VPC Endpoints for Amazon Elasticsearch Service Domains</a>.',
      ),
      'ClientToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('Unique, case-sensitive identifier to ensure idempotency of the request.'),
    })['~standard'],
  },
  response: { '~standard': CreateVpcEndpointResponseSchema['~standard'] },
})

export const get20150101EsDomainDomainNameHandler = defineHandler({
  param: {
    '~standard': type({
      DomainName: type('string')
        .and(/[a-z][a-z0-9\-]+/)
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 28 || ctx.mustBe('at most 28 characters'))
        .describe(
          'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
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
  response: { '~standard': DescribeElasticsearchDomainResponseSchema['~standard'] },
})

export const delete20150101EsDomainDomainNameHandler = defineHandler({
  param: {
    '~standard': type({
      DomainName: type('string')
        .and(/[a-z][a-z0-9\-]+/)
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 28 || ctx.mustBe('at most 28 characters'))
        .describe(
          'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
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
  response: { '~standard': DeleteElasticsearchDomainResponseSchema['~standard'] },
})

export const delete20150101EsRoleHandler = defineHandler({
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
})

export const delete20150101EsCcsInboundConnectionConnectionIdHandler = defineHandler({
  param: { '~standard': type({ ConnectionId: 'string' })['~standard'] },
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
  response: { '~standard': DeleteInboundCrossClusterSearchConnectionResponseSchema['~standard'] },
})

export const delete20150101EsCcsOutboundConnectionConnectionIdHandler = defineHandler({
  param: { '~standard': type({ ConnectionId: 'string' })['~standard'] },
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
  response: { '~standard': DeleteOutboundCrossClusterSearchConnectionResponseSchema['~standard'] },
})

export const delete20150101PackagesPackageIDHandler = defineHandler({
  param: { '~standard': type({ PackageID: 'string' })['~standard'] },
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
  response: { '~standard': DeletePackageResponseSchema['~standard'] },
})

export const delete20150101EsVpcEndpointsVpcEndpointIdHandler = defineHandler({
  param: {
    '~standard': type({
      VpcEndpointId: type('string')
        .and(/^aos-[a-zA-Z0-9]*$/)
        .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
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
  response: { '~standard': DeleteVpcEndpointResponseSchema['~standard'] },
})

export const get20150101EsDomainDomainNameAutoTunesHandler = defineHandler({
  param: {
    '~standard': type({
      DomainName: type('string')
        .and(/[a-z][a-z0-9\-]+/)
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 28 || ctx.mustBe('at most 28 characters'))
        .describe(
          'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
        ),
    })['~standard'],
  },
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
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
      'MaxResults?': type('number.integer <= 100').describe(
        ' Set this value to limit the number of results returned. ',
      ),
      'NextToken?': type('string').describe(
        ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
      ),
    })['~standard'],
  },
  response: { '~standard': DescribeDomainAutoTunesResponseSchema['~standard'] },
})

export const get20150101EsDomainDomainNameProgressHandler = defineHandler({
  param: {
    '~standard': type({
      DomainName: type('string')
        .and(/[a-z][a-z0-9\-]+/)
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 28 || ctx.mustBe('at most 28 characters'))
        .describe(
          'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'changeid?': type('string').and(
        /\p{XDigit}{8}-\p{XDigit}{4}-\p{XDigit}{4}-\p{XDigit}{4}-\p{XDigit}{12}/u,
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
  response: { '~standard': DescribeDomainChangeProgressResponseSchema['~standard'] },
})

export const get20150101EsDomainDomainNameConfigHandler = defineHandler({
  param: {
    '~standard': type({
      DomainName: type('string')
        .and(/[a-z][a-z0-9\-]+/)
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 28 || ctx.mustBe('at most 28 characters'))
        .describe(
          'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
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
  response: { '~standard': DescribeElasticsearchDomainConfigResponseSchema['~standard'] },
})

export const post20150101EsDomainDomainNameConfigHandler = defineHandler({
  param: {
    '~standard': type({
      DomainName: type('string')
        .and(/[a-z][a-z0-9\-]+/)
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 28 || ctx.mustBe('at most 28 characters'))
        .describe(
          'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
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
  json: {
    '~standard': type({
      'ElasticsearchClusterConfig?': type({
        'InstanceType?': type(ESPartitionInstanceTypeSchema).and(
          type('unknown').describe(
            'The instance type for an Elasticsearch cluster. UltraWarm instance types are not supported for data instances.',
          ),
        ),
        'InstanceCount?': type(IntegerClassSchema).and(
          type('unknown').describe('The number of instances in the specified domain cluster.'),
        ),
        'DedicatedMasterEnabled?': type(BooleanSchema).and(
          type('unknown').describe(
            'A boolean value to indicate whether a dedicated master node is enabled. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-managedomains.html#es-managedomains-dedicatedmasternodes" target="_blank">About Dedicated Master Nodes</a> for more information.',
          ),
        ),
        'ZoneAwarenessEnabled?': type(BooleanSchema).and(
          type('unknown').describe(
            'A boolean value to indicate whether zone awareness is enabled. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-managedomains.html#es-managedomains-zoneawareness" target="_blank">About Zone Awareness</a> for more information.',
          ),
        ),
        'ZoneAwarenessConfig?': type(ZoneAwarenessConfigSchema).and(
          type('unknown').describe(
            'Specifies the zone awareness configuration for a domain when zone awareness is enabled.',
          ),
        ),
        'DedicatedMasterType?': type(ESPartitionInstanceTypeSchema).and(
          type('unknown').describe('The instance type for a dedicated master node.'),
        ),
        'DedicatedMasterCount?': type(IntegerClassSchema).and(
          type('unknown').describe(
            'Total number of dedicated master nodes, active and on standby, for the cluster.',
          ),
        ),
        'WarmEnabled?': type(BooleanSchema).and(
          type('unknown').describe('True to enable warm storage.'),
        ),
        'WarmType?': type(ESWarmPartitionInstanceTypeSchema).and(
          type('unknown').describe("The instance type for the Elasticsearch cluster's warm nodes."),
        ),
        'WarmCount?': type(IntegerClassSchema).and(
          type('unknown').describe('The number of warm nodes in the cluster.'),
        ),
        'ColdStorageOptions?': type(ColdStorageOptionsSchema).and(
          type('unknown').describe(
            'Specifies the <code>ColdStorageOptions</code> config for Elasticsearch Domain',
          ),
        ),
      }).describe(
        'Specifies the configuration for the domain cluster, such as the type and number of instances.',
      ),
      'EBSOptions?': type({
        'EBSEnabled?': type(BooleanSchema).and(
          type('unknown').describe('Specifies whether EBS-based storage is enabled.'),
        ),
        'VolumeType?': type(VolumeTypeSchema).and(
          type('unknown').describe(' Specifies the volume type for EBS-based storage.'),
        ),
        'VolumeSize?': type(IntegerClassSchema).and(
          type('unknown').describe(' Integer to specify the size of an EBS volume.'),
        ),
        'Iops?': type(IntegerClassSchema).and(
          type('unknown').describe(
            'Specifies the IOPS for Provisioned IOPS And GP3 EBS volume (SSD).',
          ),
        ),
        'Throughput?': type(IntegerClassSchema).and(
          type('unknown').describe('Specifies the Throughput for GP3 EBS volume (SSD).'),
        ),
      }).describe(
        'Options to enable, disable, and specify the properties of EBS storage volumes. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-ebs" target="_blank"> Configuring EBS-based Storage</a>.',
      ),
      'SnapshotOptions?': type({
        'AutomatedSnapshotStartHour?': type(IntegerClassSchema).and(
          type('unknown').describe(
            'Specifies the time, in UTC format, when the service takes a daily automated snapshot of the specified Elasticsearch domain. Default value is <code>0</code> hours.',
          ),
        ),
      }).describe(
        'Specifies the time, in UTC format, when the service takes a daily automated snapshot of the specified Elasticsearch domain. Default value is <code>0</code> hours.',
      ),
      'VPCOptions?': type({
        'SubnetIds?': type(StringListSchema).and(
          type('unknown').describe('Specifies the subnets for VPC endpoint.'),
        ),
        'SecurityGroupIds?': type(StringListSchema).and(
          type('unknown').describe('Specifies the security groups for VPC endpoint.'),
        ),
      }).describe(
        'Options to specify the subnets and security groups for VPC endpoint. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-vpc.html" target="_blank"> VPC Endpoints for Amazon Elasticsearch Service Domains</a>.',
      ),
      'CognitoOptions?': type({
        'Enabled?': type(BooleanSchema).and(
          type('unknown').describe(
            'Specifies the option to enable Cognito for Kibana authentication.',
          ),
        ),
        'UserPoolId?': type(UserPoolIdSchema).and(
          type('unknown').describe('Specifies the Cognito user pool ID for Kibana authentication.'),
        ),
        'IdentityPoolId?': type(IdentityPoolIdSchema).and(
          type('unknown').describe(
            'Specifies the Cognito identity pool ID for Kibana authentication.',
          ),
        ),
        'RoleArn?': type(RoleArnSchema).and(
          type('unknown').describe(
            'Specifies the role ARN that provides Elasticsearch permissions for accessing Cognito resources.',
          ),
        ),
      }).describe(
        'Options to specify the Cognito user and identity pools for Kibana authentication. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-cognito-auth.html" target="_blank">Amazon Cognito Authentication for Kibana</a>.',
      ),
      'AdvancedOptions?': type({ '[string]': StringSchema }).describe(
        '<p> Exposes select native Elasticsearch configuration values from <code>elasticsearch.yml</code>. Currently, the following advanced options are available:</p> <ul> <li>Option to allow references to indices in an HTTP request body. Must be <code>false</code> when configuring access to individual sub-resources. By default, the value is <code>true</code>. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-advanced-options" target="_blank">Configuration Advanced Options</a> for more information.</li> <li>Option to specify the percentage of heap space that is allocated to field data. By default, this setting is unbounded.</li> </ul> <p>For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-advanced-options">Configuring Advanced Options</a>.</p>',
      ),
      'AccessPolicies?': type('string').describe(
        'Access policy rules for an Elasticsearch domain service endpoints. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-access-policies" target="_blank">Configuring Access Policies</a> in the <i>Amazon Elasticsearch Service Developer Guide</i>. The maximum size of a policy document is 100 KB.',
      ),
      'LogPublishingOptions?': type({ '[string]': LogPublishingOptionSchema }).describe(
        'Map of <code>LogType</code> and <code>LogPublishingOption</code>, each containing options to publish a given type of Elasticsearch log.',
      ),
      'DomainEndpointOptions?': type({
        'EnforceHTTPS?': type(BooleanSchema).and(
          type('unknown').describe(
            'Specify if only HTTPS endpoint should be enabled for the Elasticsearch domain.',
          ),
        ),
        'TLSSecurityPolicy?': type(TLSSecurityPolicySchema).and(
          type('unknown').describe(
            'Specify the TLS security policy that needs to be applied to the HTTPS endpoint of Elasticsearch domain. <br/> It can be one of the following values: <ul> <li><b>Policy-Min-TLS-1-0-2019-07: </b> TLS security policy which supports TLSv1.0 and higher.</li> <li><b>Policy-Min-TLS-1-2-2019-07: </b> TLS security policy which supports only TLSv1.2</li> </ul> ',
          ),
        ),
        'CustomEndpointEnabled?': type(BooleanSchema).and(
          type('unknown').describe(
            'Specify if custom endpoint should be enabled for the Elasticsearch domain.',
          ),
        ),
        'CustomEndpoint?': type(DomainNameFqdnSchema).and(
          type('unknown').describe('Specify the fully qualified domain for your custom endpoint.'),
        ),
        'CustomEndpointCertificateArn?': type(ARNSchema).and(
          type('unknown').describe('Specify ACM certificate ARN for your custom endpoint.'),
        ),
      }).describe('Options to configure endpoint for the Elasticsearch domain.'),
      'AdvancedSecurityOptions?': type({
        'Enabled?': type(BooleanSchema).and(
          type('unknown').describe('True if advanced security is enabled.'),
        ),
        'InternalUserDatabaseEnabled?': type(BooleanSchema).and(
          type('unknown').describe('True if the internal user database is enabled.'),
        ),
        'MasterUserOptions?': type(MasterUserOptionsSchema).and(
          type('unknown').describe(
            'Credentials for the master user: username and password, ARN, or both.',
          ),
        ),
        'SAMLOptions?': type(SAMLOptionsInputSchema).and(
          type('unknown').describe('Specifies the SAML application configuration for the domain.'),
        ),
        'AnonymousAuthEnabled?': type(BooleanSchema).and(
          type('unknown').describe(
            'True if Anonymous auth is enabled. Anonymous auth can be enabled only when AdvancedSecurity is enabled on existing domains.',
          ),
        ),
      }).describe(
        'Specifies the advanced security configuration: whether advanced security is enabled, whether the internal database option is enabled, master username and password (if internal database is enabled), and master user ARN (if IAM is enabled).',
      ),
      'NodeToNodeEncryptionOptions?': type({
        'Enabled?': type(BooleanSchema).and(
          type('unknown').describe('Specify true to enable node-to-node encryption.'),
        ),
      }).describe('Specifies the node-to-node encryption options.'),
      'EncryptionAtRestOptions?': type({
        'Enabled?': type(BooleanSchema).and(
          type('unknown').describe('Specifies the option to enable Encryption At Rest.'),
        ),
        'KmsKeyId?': type(KmsKeyIdSchema).and(
          type('unknown').describe(' Specifies the KMS Key ID for Encryption At Rest options.'),
        ),
      }).describe('Specifies the Encryption At Rest Options.'),
      'AutoTuneOptions?': type({
        'DesiredState?': type(AutoTuneDesiredStateSchema).and(
          type('unknown').describe(
            'Specifies the Auto-Tune desired state. Valid values are ENABLED, DISABLED. ',
          ),
        ),
        'RollbackOnDisable?': type(RollbackOnDisableSchema).and(
          type('unknown').describe(
            'Specifies the rollback state while disabling Auto-Tune for the domain. Valid values are NO_ROLLBACK, DEFAULT_ROLLBACK. ',
          ),
        ),
        'MaintenanceSchedules?': type(AutoTuneMaintenanceScheduleListSchema).and(
          type('unknown').describe(
            'Specifies list of maitenance schedules. See the <a href="https://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/auto-tune.html" target="_blank">Developer Guide</a> for more information.',
          ),
        ),
      }).describe(
        'Specifies the Auto-Tune options: the Auto-Tune desired state for the domain, rollback state when disabling Auto-Tune options and list of maintenance schedules.',
      ),
      'DryRun?': type('boolean').describe(
        ' This flag, when set to True, specifies whether the <code>UpdateElasticsearchDomain</code> request should return the results of validation checks without actually applying the change. This flag, when set to True, specifies the deployment mechanism through which the update shall be applied on the domain. This will not actually perform the Update. ',
      ),
    })['~standard'],
  },
  response: { '~standard': UpdateElasticsearchDomainConfigResponseSchema['~standard'] },
})

export const post20150101EsDomainInfoHandler = defineHandler({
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
      DomainNames: type(DomainNameSchema).array().describe('A list of Elasticsearch domain names.'),
    })['~standard'],
  },
  response: { '~standard': DescribeElasticsearchDomainsResponseSchema['~standard'] },
})

export const get20150101EsInstanceTypeLimitsElasticsearchVersionInstanceTypeHandler = defineHandler(
  {
    param: {
      '~standard': type({
        InstanceType: type.enumerated(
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
        ),
        ElasticsearchVersion: type('string').and(
          /^[0-9]{1}\.[0-9]{1,2}$|^OpenSearch_[0-9]{1,2}\.[0-9]{1,2}$/,
        ),
      })['~standard'],
    },
    query: {
      '~standard': type({
        'domainName?': type('string')
          .and(/[a-z][a-z0-9\-]+/)
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 28 || ctx.mustBe('at most 28 characters'))
          .describe(
            'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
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
    response: { '~standard': DescribeElasticsearchInstanceTypeLimitsResponseSchema['~standard'] },
  },
)

export const post20150101EsCcsInboundConnectionSearchHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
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
      'Filters?': type(FilterSchema)
        .array()
        .describe(
          ' A list of filters used to match properties for inbound cross-cluster search connection. Available <code><a>Filter</a></code> names for this operation are: <ul> <li>cross-cluster-search-connection-id</li> <li>source-domain-info.domain-name</li> <li>source-domain-info.owner-id</li> <li>source-domain-info.region</li> <li>destination-domain-info.domain-name</li> </ul> ',
        ),
      'MaxResults?': type('number.integer <= 100').describe(
        ' Set this value to limit the number of results returned. ',
      ),
      'NextToken?': type('string').describe(
        ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
      ),
    })['~standard'],
  },
  response: {
    '~standard': DescribeInboundCrossClusterSearchConnectionsResponseSchema['~standard'],
  },
})

export const post20150101EsCcsOutboundConnectionSearchHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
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
      'Filters?': type(FilterSchema)
        .array()
        .describe(
          ' A list of filters used to match properties for outbound cross-cluster search connection. Available <code><a>Filter</a></code> names for this operation are: <ul> <li>cross-cluster-search-connection-id</li> <li>destination-domain-info.domain-name</li> <li>destination-domain-info.owner-id</li> <li>destination-domain-info.region</li> <li>source-domain-info.domain-name</li> </ul> ',
        ),
      'MaxResults?': type('number.integer <= 100').describe(
        ' Set this value to limit the number of results returned. ',
      ),
      'NextToken?': type('string').describe(
        ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
      ),
    })['~standard'],
  },
  response: {
    '~standard': DescribeOutboundCrossClusterSearchConnectionsResponseSchema['~standard'],
  },
})

export const post20150101PackagesDescribeHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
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
      'Filters?': type(DescribePackagesFilterSchema)
        .array()
        .describe(
          'A list of <code>DescribePackagesFilter</code> to filter the packages included in a <code>DescribePackages</code> response.',
        ),
      'MaxResults?': type('number.integer <= 100').describe(
        ' Set this value to limit the number of results returned. ',
      ),
      'NextToken?': type('string').describe(
        ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
      ),
    })['~standard'],
  },
  response: { '~standard': DescribePackagesResponseSchema['~standard'] },
})

export const get20150101EsReservedInstanceOfferingsHandler = defineHandler({
  query: {
    '~standard': type({
      'offeringId?': type('string').and(
        /\p{XDigit}{8}-\p{XDigit}{4}-\p{XDigit}{4}-\p{XDigit}{4}-\p{XDigit}{12}/u,
      ),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 100')
        .describe(' Set this value to limit the number of results returned. '),
      'nextToken?': type('string').describe(
        ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
      ),
      'MaxResults?': 'string',
      'NextToken?': 'string',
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
  response: {
    '~standard': DescribeReservedElasticsearchInstanceOfferingsResponseSchema['~standard'],
  },
})

export const get20150101EsReservedInstancesHandler = defineHandler({
  query: {
    '~standard': type({
      'reservationId?': type('string').and(
        /\p{XDigit}{8}-\p{XDigit}{4}-\p{XDigit}{4}-\p{XDigit}{4}-\p{XDigit}{12}/u,
      ),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 100')
        .describe(' Set this value to limit the number of results returned. '),
      'nextToken?': type('string').describe(
        ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
      ),
      'MaxResults?': 'string',
      'NextToken?': 'string',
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
  response: { '~standard': DescribeReservedElasticsearchInstancesResponseSchema['~standard'] },
})

export const post20150101EsVpcEndpointsDescribeHandler = defineHandler({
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
      VpcEndpointIds: type(VpcEndpointIdSchema)
        .array()
        .describe('The unique identifiers of the endpoints to get information about.'),
    })['~standard'],
  },
  response: { '~standard': DescribeVpcEndpointsResponseSchema['~standard'] },
})

export const post20150101PackagesDissociatePackageIDDomainNameHandler = defineHandler({
  param: {
    '~standard': type({
      PackageID: 'string',
      DomainName: type('string')
        .and(/[a-z][a-z0-9\-]+/)
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 28 || ctx.mustBe('at most 28 characters'))
        .describe(
          'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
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
  response: { '~standard': DissociatePackageResponseSchema['~standard'] },
})

export const get20150101EsCompatibleVersionsHandler = defineHandler({
  query: {
    '~standard': type({
      'domainName?': type('string')
        .and(/[a-z][a-z0-9\-]+/)
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 28 || ctx.mustBe('at most 28 characters'))
        .describe(
          'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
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
  response: { '~standard': GetCompatibleElasticsearchVersionsResponseSchema['~standard'] },
})

export const get20150101PackagesPackageIDHistoryHandler = defineHandler({
  param: { '~standard': type({ PackageID: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 100')
        .describe(' Set this value to limit the number of results returned. '),
      'nextToken?': type('string').describe(
        ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
      ),
      'MaxResults?': 'string',
      'NextToken?': 'string',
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
  response: { '~standard': GetPackageVersionHistoryResponseSchema['~standard'] },
})

export const get20150101EsUpgradeDomainDomainNameHistoryHandler = defineHandler({
  param: {
    '~standard': type({
      DomainName: type('string')
        .and(/[a-z][a-z0-9\-]+/)
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 28 || ctx.mustBe('at most 28 characters'))
        .describe(
          'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 100')
        .describe(' Set this value to limit the number of results returned. '),
      'nextToken?': type('string').describe(
        ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
      ),
      'MaxResults?': 'string',
      'NextToken?': 'string',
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
  response: { '~standard': GetUpgradeHistoryResponseSchema['~standard'] },
})

export const get20150101EsUpgradeDomainDomainNameStatusHandler = defineHandler({
  param: {
    '~standard': type({
      DomainName: type('string')
        .and(/[a-z][a-z0-9\-]+/)
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 28 || ctx.mustBe('at most 28 characters'))
        .describe(
          'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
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
  response: { '~standard': GetUpgradeStatusResponseSchema['~standard'] },
})

export const get20150101DomainHandler = defineHandler({
  query: { '~standard': type({ 'engineType?': "'OpenSearch' | 'Elasticsearch'" })['~standard'] },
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
  response: { '~standard': ListDomainNamesResponseSchema['~standard'] },
})

export const get20150101PackagesPackageIDDomainsHandler = defineHandler({
  param: { '~standard': type({ PackageID: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 100')
        .describe(' Set this value to limit the number of results returned. '),
      'nextToken?': type('string').describe(
        ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
      ),
      'MaxResults?': 'string',
      'NextToken?': 'string',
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
  response: { '~standard': ListDomainsForPackageResponseSchema['~standard'] },
})

export const get20150101EsInstanceTypesElasticsearchVersionHandler = defineHandler({
  param: {
    '~standard': type({
      ElasticsearchVersion: type('string').and(
        /^[0-9]{1}\.[0-9]{1,2}$|^OpenSearch_[0-9]{1,2}\.[0-9]{1,2}$/,
      ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'domainName?': type('string')
        .and(/[a-z][a-z0-9\-]+/)
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 28 || ctx.mustBe('at most 28 characters'))
        .describe(
          'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
        ),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 100')
        .describe(' Set this value to limit the number of results returned. '),
      'nextToken?': type('string').describe(
        ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
      ),
      'MaxResults?': 'string',
      'NextToken?': 'string',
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
  response: { '~standard': ListElasticsearchInstanceTypesResponseSchema['~standard'] },
})

export const get20150101EsVersionsHandler = defineHandler({
  query: {
    '~standard': type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 100')
        .describe(' Set this value to limit the number of results returned. '),
      'nextToken?': type('string').describe(
        ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
      ),
      'MaxResults?': 'string',
      'NextToken?': 'string',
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
  response: { '~standard': ListElasticsearchVersionsResponseSchema['~standard'] },
})

export const get20150101DomainDomainNamePackagesHandler = defineHandler({
  param: {
    '~standard': type({
      DomainName: type('string')
        .and(/[a-z][a-z0-9\-]+/)
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 28 || ctx.mustBe('at most 28 characters'))
        .describe(
          'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 100')
        .describe(' Set this value to limit the number of results returned. '),
      'nextToken?': type('string').describe(
        ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
      ),
      'MaxResults?': 'string',
      'NextToken?': 'string',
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
  response: { '~standard': ListPackagesForDomainResponseSchema['~standard'] },
})

export const get20150101TagsArnHandler = defineHandler({
  query: {
    '~standard': type({
      arn: type('string').describe(
        'The Amazon Resource Name (ARN) of the Elasticsearch domain. See <a href="http://docs.aws.amazon.com/IAM/latest/UserGuide/index.html?Using_Identifiers.html" target="_blank">Identifiers for IAM Entities</a> in <i>Using AWS Identity and Access Management</i> for more information.',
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
  response: { '~standard': ListTagsResponseSchema['~standard'] },
})

export const get20150101EsDomainDomainNameListVpcEndpointAccessHandler = defineHandler({
  param: {
    '~standard': type({
      DomainName: type('string')
        .and(/[a-z][a-z0-9\-]+/)
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 28 || ctx.mustBe('at most 28 characters'))
        .describe(
          'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'nextToken?': type('string').describe(
        ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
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
  response: { '~standard': ListVpcEndpointAccessResponseSchema['~standard'] },
})

export const get20150101EsDomainDomainNameVpcEndpointsHandler = defineHandler({
  param: {
    '~standard': type({
      DomainName: type('string')
        .and(/[a-z][a-z0-9\-]+/)
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 28 || ctx.mustBe('at most 28 characters'))
        .describe(
          'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'nextToken?': type('string').describe(
        ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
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
  response: { '~standard': ListVpcEndpointsForDomainResponseSchema['~standard'] },
})

export const post20150101EsPurchaseReservedInstanceOfferingHandler = defineHandler({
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
      ReservedElasticsearchInstanceOfferingId: type('string')
        .and(/\p{XDigit}{8}-\p{XDigit}{4}-\p{XDigit}{4}-\p{XDigit}{4}-\p{XDigit}{12}/u)
        .describe('The ID of the reserved Elasticsearch instance offering to purchase.'),
      ReservationName: type('string')
        .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('A customer-specified identifier to track this reservation.'),
      'InstanceCount?': type('number.integer >= 1').describe(
        'Specifies the number of EC2 instances in the Elasticsearch domain.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': PurchaseReservedElasticsearchInstanceOfferingResponseSchema['~standard'],
  },
})

export const put20150101EsCcsInboundConnectionConnectionIdRejectHandler = defineHandler({
  param: { '~standard': type({ ConnectionId: 'string' })['~standard'] },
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
  response: { '~standard': RejectInboundCrossClusterSearchConnectionResponseSchema['~standard'] },
})

export const post20150101TagsRemovalHandler = defineHandler({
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
      ARN: type('string').describe(
        'The Amazon Resource Name (ARN) of the Elasticsearch domain. See <a href="http://docs.aws.amazon.com/IAM/latest/UserGuide/index.html?Using_Identifiers.html" target="_blank">Identifiers for IAM Entities</a> in <i>Using AWS Identity and Access Management</i> for more information.',
      ),
      TagKeys: type(StringSchema)
        .array()
        .describe(
          'Specifies the <code>TagKey</code> list which you want to remove from the Elasticsearch domain.',
        ),
    })['~standard'],
  },
})

export const post20150101EsDomainDomainNameRevokeVpcEndpointAccessHandler = defineHandler({
  param: {
    '~standard': type({
      DomainName: type('string')
        .and(/[a-z][a-z0-9\-]+/)
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 28 || ctx.mustBe('at most 28 characters'))
        .describe(
          'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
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
  json: {
    '~standard': type({
      Account: type('string')
        .and(/^[0-9]+$/)
        .describe('The account ID to revoke access from.'),
    })['~standard'],
  },
  response: { '~standard': RevokeVpcEndpointAccessResponseSchema['~standard'] },
})

export const post20150101EsServiceSoftwareUpdateStartHandler = defineHandler({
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
      DomainName: type('string')
        .and(/[a-z][a-z0-9\-]+/)
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 28 || ctx.mustBe('at most 28 characters'))
        .describe(
          'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
        ),
    })['~standard'],
  },
  response: { '~standard': StartElasticsearchServiceSoftwareUpdateResponseSchema['~standard'] },
})

export const post20150101PackagesUpdateHandler = defineHandler({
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
      PackageID: type('string').describe('Unique identifier for the package.'),
      PackageSource: type({
        'S3BucketName?': type(S3BucketNameSchema).and(
          type('unknown').describe('Name of the bucket containing the package.'),
        ),
        'S3Key?': type(S3KeySchema).and(
          type('unknown').describe('Key (file name) of the package.'),
        ),
      }).describe(
        'The S3 location for importing the package specified as <code>S3BucketName</code> and <code>S3Key</code>',
      ),
      'PackageDescription?': type('string')
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('New description of the package.'),
      'CommitMessage?': type('string')
        .narrow((data, ctx) => [...data].length <= 160 || ctx.mustBe('at most 160 characters'))
        .describe(
          'An info message for the new version which will be shown as part of <code>GetPackageVersionHistoryResponse</code>.',
        ),
    })['~standard'],
  },
  response: { '~standard': UpdatePackageResponseSchema['~standard'] },
})

export const post20150101EsVpcEndpointsUpdateHandler = defineHandler({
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
      VpcEndpointId: type('string')
        .and(/^aos-[a-zA-Z0-9]*$/)
        .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('Unique identifier of the VPC endpoint to be updated.'),
      VpcOptions: type({
        'SubnetIds?': type(StringListSchema).and(
          type('unknown').describe('Specifies the subnets for VPC endpoint.'),
        ),
        'SecurityGroupIds?': type(StringListSchema).and(
          type('unknown').describe('Specifies the security groups for VPC endpoint.'),
        ),
      }).describe(
        'Options to specify the subnets and security groups for VPC endpoint. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-vpc.html" target="_blank"> VPC Endpoints for Amazon Elasticsearch Service Domains</a>.',
      ),
    })['~standard'],
  },
  response: { '~standard': UpdateVpcEndpointResponseSchema['~standard'] },
})

export const post20150101EsUpgradeDomainHandler = defineHandler({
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
      DomainName: type('string')
        .and(/[a-z][a-z0-9\-]+/)
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 28 || ctx.mustBe('at most 28 characters'))
        .describe(
          'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
        ),
      TargetVersion: type('string')
        .and(/^[0-9]{1}\.[0-9]{1,2}$|^OpenSearch_[0-9]{1,2}\.[0-9]{1,2}$/)
        .describe('The version of Elasticsearch that you intend to upgrade the domain to.'),
      'PerformCheckOnly?': type('boolean').describe(
        ' This flag, when set to True, indicates that an Upgrade Eligibility Check needs to be performed. This will not actually perform the Upgrade. ',
      ),
    })['~standard'],
  },
  response: { '~standard': UpgradeElasticsearchDomainResponseSchema['~standard'] },
})
