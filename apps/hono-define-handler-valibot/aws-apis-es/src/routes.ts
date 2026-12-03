import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const OwnerIdSchema = v.pipe(v.string(), v.codePoints(12))

export type OwnerId = v.InferOutput<typeof OwnerIdSchema>

export const DomainNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-z][a-z0-9\-]+/), v.minCodePoints(3), v.maxCodePoints(28)),
  v.description(
    'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
  ),
)

export type DomainName = v.InferOutput<typeof DomainNameSchema>

export const RegionSchema = v.string()

export type Region = v.InferOutput<typeof RegionSchema>

export const DomainInformationSchema = v.object({
  OwnerId: v.optional(OwnerIdSchema),
  DomainName: DomainNameSchema,
  Region: v.optional(RegionSchema),
})

export type DomainInformation = v.InferOutput<typeof DomainInformationSchema>

export const CrossClusterSearchConnectionIdSchema = v.string()

export type CrossClusterSearchConnectionId = v.InferOutput<
  typeof CrossClusterSearchConnectionIdSchema
>

export const InboundCrossClusterSearchConnectionStatusCodeSchema = v.picklist([
  'PENDING_ACCEPTANCE',
  'APPROVED',
  'REJECTING',
  'REJECTED',
  'DELETING',
  'DELETED',
])

export type InboundCrossClusterSearchConnectionStatusCode = v.InferOutput<
  typeof InboundCrossClusterSearchConnectionStatusCodeSchema
>

export const CrossClusterSearchConnectionStatusMessageSchema = v.string()

export type CrossClusterSearchConnectionStatusMessage = v.InferOutput<
  typeof CrossClusterSearchConnectionStatusMessageSchema
>

export const InboundCrossClusterSearchConnectionStatusSchema = v.pipe(
  v.partial(
    v.object({
      StatusCode: v.intersect([
        InboundCrossClusterSearchConnectionStatusCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The state code for inbound connection. This can be one of the following:</p> <ul> <li>PENDING_ACCEPTANCE: Inbound connection is not yet accepted by destination domain owner.</li> <li>APPROVED: Inbound connection is pending acceptance by destination domain owner.</li> <li>REJECTING: Inbound connection rejection is in process.</li> <li>REJECTED: Inbound connection is rejected.</li> <li>DELETING: Inbound connection deletion is in progress.</li> <li>DELETED: Inbound connection is deleted and cannot be used further.</li> </ul>',
          ),
        ),
      ]),
      Message: v.intersect([
        CrossClusterSearchConnectionStatusMessageSchema,
        v.pipe(
          v.any(),
          v.description('Specifies verbose information for the inbound connection status.'),
        ),
      ]),
    }),
  ),
  v.description('Specifies the coonection status of an inbound cross-cluster search connection.'),
)

export type InboundCrossClusterSearchConnectionStatus = v.InferOutput<
  typeof InboundCrossClusterSearchConnectionStatusSchema
>

export const InboundCrossClusterSearchConnectionSchema = v.pipe(
  v.partial(
    v.object({
      SourceDomainInfo: v.intersect([
        DomainInformationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the <code><a>DomainInformation</a></code> for the source Elasticsearch domain.',
          ),
        ),
      ]),
      DestinationDomainInfo: v.intersect([
        DomainInformationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the <code><a>DomainInformation</a></code> for the destination Elasticsearch domain.',
          ),
        ),
      ]),
      CrossClusterSearchConnectionId: v.intersect([
        CrossClusterSearchConnectionIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the connection id for the inbound cross-cluster search connection.',
          ),
        ),
      ]),
      ConnectionStatus: v.intersect([
        InboundCrossClusterSearchConnectionStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the <code><a>InboundCrossClusterSearchConnectionStatus</a></code> for the outbound connection.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Specifies details of an inbound connection.'),
)

export type InboundCrossClusterSearchConnection = v.InferOutput<
  typeof InboundCrossClusterSearchConnectionSchema
>

export const AcceptInboundCrossClusterSearchConnectionResponseSchema = v.pipe(
  v.partial(
    v.object({
      CrossClusterSearchConnection: v.intersect([
        InboundCrossClusterSearchConnectionSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the <code><a>InboundCrossClusterSearchConnection</a></code> of accepted inbound connection. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The result of a <code><a>AcceptInboundCrossClusterSearchConnection</a></code> operation. Contains details of accepted inbound connection.',
  ),
)

export type AcceptInboundCrossClusterSearchConnectionResponse = v.InferOutput<
  typeof AcceptInboundCrossClusterSearchConnectionResponseSchema
>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const LimitExceededExceptionSchema = v.any()

export type LimitExceededException = v.InferOutput<typeof LimitExceededExceptionSchema>

export const DisabledOperationExceptionSchema = v.any()

export type DisabledOperationException = v.InferOutput<typeof DisabledOperationExceptionSchema>

export const TagKeySchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
  v.description(
    'A string of length from 1 to 128 characters that specifies the key for a Tag. Tag keys must be unique for the Elasticsearch domain to which they are attached.',
  ),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256)),
  v.description(
    'A string of length from 0 to 256 characters that specifies the value for a Tag. Tag values can be null and do not have to be unique in a tag set.',
  ),
)

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.object({
    Key: v.intersect([
      TagKeySchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the <code>TagKey</code>, the name of the tag. Tag keys must be unique for the Elasticsearch domain to which they are attached.',
        ),
      ),
    ]),
    Value: v.intersect([
      TagValueSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the <code>TagValue</code>, the value assigned to the corresponding tag key. Tag values can be null and do not have to be unique in a tag set. For example, you can have a key value pair in a tag set of <code>project : Trinity</code> and <code>cost-center : Trinity</code>',
        ),
      ),
    ]),
  }),
  v.description('Specifies a key value pair for a resource tag.'),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const BaseExceptionSchema = v.any()

export type BaseException = v.InferOutput<typeof BaseExceptionSchema>

export const ValidationExceptionSchema = v.any()

export type ValidationException = v.InferOutput<typeof ValidationExceptionSchema>

export const InternalExceptionSchema = v.any()

export type InternalException = v.InferOutput<typeof InternalExceptionSchema>

export const PackageIDSchema = v.string()

export type PackageID = v.InferOutput<typeof PackageIDSchema>

export const PackageNameSchema = v.pipe(
  v.string(),
  v.regex(/[a-z][a-z0-9\-]+/),
  v.minCodePoints(3),
  v.maxCodePoints(28),
)

export type PackageName = v.InferOutput<typeof PackageNameSchema>

export const PackageTypeSchema = v.literal('TXT-DICTIONARY')

export type PackageType = v.InferOutput<typeof PackageTypeSchema>

export const LastUpdatedSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type LastUpdated = v.InferOutput<typeof LastUpdatedSchema>

export const DomainPackageStatusSchema = v.picklist([
  'ASSOCIATING',
  'ASSOCIATION_FAILED',
  'ACTIVE',
  'DISSOCIATING',
  'DISSOCIATION_FAILED',
])

export type DomainPackageStatus = v.InferOutput<typeof DomainPackageStatusSchema>

export const PackageVersionSchema = v.string()

export type PackageVersion = v.InferOutput<typeof PackageVersionSchema>

export const ReferencePathSchema = v.string()

export type ReferencePath = v.InferOutput<typeof ReferencePathSchema>

export const ErrorTypeSchema = v.string()

export type ErrorType = v.InferOutput<typeof ErrorTypeSchema>

export const ErrorMessageSchema = v.string()

export type ErrorMessage = v.InferOutput<typeof ErrorMessageSchema>

export const ErrorDetailsSchema = v.partial(
  v.object({ ErrorType: ErrorTypeSchema, ErrorMessage: ErrorMessageSchema }),
)

export type ErrorDetails = v.InferOutput<typeof ErrorDetailsSchema>

export const DomainPackageDetailsSchema = v.pipe(
  v.partial(
    v.object({
      PackageID: v.intersect([
        PackageIDSchema,
        v.pipe(v.any(), v.description('Internal ID of the package.')),
      ]),
      PackageName: v.intersect([
        PackageNameSchema,
        v.pipe(v.any(), v.description('User specified name of the package.')),
      ]),
      PackageType: v.intersect([
        PackageTypeSchema,
        v.pipe(v.any(), v.description('Currently supports only TXT-DICTIONARY.')),
      ]),
      LastUpdated: v.intersect([
        LastUpdatedSchema,
        v.pipe(
          v.any(),
          v.description('Timestamp of the most-recent update to the association status.'),
        ),
      ]),
      DomainName: v.intersect([
        DomainNameSchema,
        v.pipe(v.any(), v.description("Name of the domain you've associated a package with.")),
      ]),
      DomainPackageStatus: v.intersect([
        DomainPackageStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'State of the association. Values are ASSOCIATING/ASSOCIATION_FAILED/ACTIVE/DISSOCIATING/DISSOCIATION_FAILED.',
          ),
        ),
      ]),
      PackageVersion: PackageVersionSchema,
      ReferencePath: v.intersect([
        ReferencePathSchema,
        v.pipe(
          v.any(),
          v.description(
            'The relative path on Amazon ES nodes, which can be used as synonym_path when the package is synonym file.',
          ),
        ),
      ]),
      ErrorDetails: v.intersect([
        ErrorDetailsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Additional information if the package is in an error state. Null otherwise.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Information on a package that is associated with a domain.'),
)

export type DomainPackageDetails = v.InferOutput<typeof DomainPackageDetailsSchema>

export const AssociatePackageResponseSchema = v.pipe(
  v.partial(
    v.object({
      DomainPackageDetails: v.intersect([
        DomainPackageDetailsSchema,
        v.pipe(v.any(), v.description('<code>DomainPackageDetails</code>')),
      ]),
    }),
  ),
  v.description(
    ' Container for response returned by <code> <a>AssociatePackage</a> </code> operation. ',
  ),
)

export type AssociatePackageResponse = v.InferOutput<typeof AssociatePackageResponseSchema>

export const AccessDeniedExceptionSchema = v.any()

export type AccessDeniedException = v.InferOutput<typeof AccessDeniedExceptionSchema>

export const ConflictExceptionSchema = v.any()

export type ConflictException = v.InferOutput<typeof ConflictExceptionSchema>

export const PrincipalTypeSchema = v.pipe(
  v.picklist(['AWS_ACCOUNT', 'AWS_SERVICE']),
  v.description(
    'Specifies the type of AWS account permitted to manage VPC endpoints.: <ul> <li>AWS_ACCOUNT: Indicates that the account is owned by an AWS user.</li> <li>AWS_SERVICE: Indicates the the account is owned by an AWS service.</li> </ul> ',
  ),
)

export type PrincipalType = v.InferOutput<typeof PrincipalTypeSchema>

export const StringSchema = v.string()

export type String = v.InferOutput<typeof StringSchema>

export const AuthorizedPrincipalSchema = v.pipe(
  v.partial(
    v.object({
      PrincipalType: v.intersect([
        PrincipalTypeSchema,
        v.pipe(v.any(), v.description('The type of principal.')),
      ]),
      Principal: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The IAM principal that is allowed access to the domain.')),
      ]),
    }),
  ),
  v.description(
    'Information about an account or service that has access to an Amazon OpenSearch Service domain through the use of an interface VPC endpoint.',
  ),
)

export type AuthorizedPrincipal = v.InferOutput<typeof AuthorizedPrincipalSchema>

export const AuthorizeVpcEndpointAccessResponseSchema = v.pipe(
  v.object({
    AuthorizedPrincipal: v.intersect([
      AuthorizedPrincipalSchema,
      v.pipe(
        v.any(),
        v.description(
          'Information about the account or service that was provided access to the domain.',
        ),
      ),
    ]),
  }),
  v.description(
    'Container for response parameters to the <code><a>AuthorizeVpcEndpointAccess</a></code> operation. Contains the account ID and the type of the account being authorized to access the VPC endpoint.',
  ),
)

export type AuthorizeVpcEndpointAccessResponse = v.InferOutput<
  typeof AuthorizeVpcEndpointAccessResponseSchema
>

export const BooleanSchema = v.boolean()

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const DeploymentStatusSchema = v.picklist([
  'PENDING_UPDATE',
  'IN_PROGRESS',
  'COMPLETED',
  'NOT_ELIGIBLE',
  'ELIGIBLE',
])

export type DeploymentStatus = v.InferOutput<typeof DeploymentStatusSchema>

export const DeploymentCloseDateTimeStampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type DeploymentCloseDateTimeStamp = v.InferOutput<typeof DeploymentCloseDateTimeStampSchema>

export const ServiceSoftwareOptionsSchema = v.pipe(
  v.partial(
    v.object({
      CurrentVersion: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The current service software version that is present on the domain.'),
        ),
      ]),
      NewVersion: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The new service software version if one is available.')),
      ]),
      UpdateAvailable: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<code>True</code> if you are able to update you service software version. <code>False</code> if you are not able to update your service software version. ',
          ),
        ),
      ]),
      Cancellable: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<code>True</code> if you are able to cancel your service software version update. <code>False</code> if you are not able to cancel your service software version. ',
          ),
        ),
      ]),
      UpdateStatus: v.intersect([
        DeploymentStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The status of your service software update. This field can take the following values: <code>ELIGIBLE</code>, <code>PENDING_UPDATE</code>, <code>IN_PROGRESS</code>, <code>COMPLETED</code>, and <code>NOT_ELIGIBLE</code>.',
          ),
        ),
      ]),
      Description: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The description of the <code>UpdateStatus</code>.')),
      ]),
      AutomatedUpdateDate: v.intersect([
        DeploymentCloseDateTimeStampSchema,
        v.pipe(
          v.any(),
          v.description(
            'Timestamp, in Epoch time, until which you can manually request a service software update. After this date, we automatically update your service software.',
          ),
        ),
      ]),
      OptionalDeployment: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<code>True</code> if a service software is never automatically updated. <code>False</code> if a service software is automatically updated after <code>AutomatedUpdateDate</code>. ',
          ),
        ),
      ]),
    }),
  ),
  v.description('The current options of an Elasticsearch domain service software options.'),
)

export type ServiceSoftwareOptions = v.InferOutput<typeof ServiceSoftwareOptionsSchema>

export const CancelElasticsearchServiceSoftwareUpdateResponseSchema = v.pipe(
  v.partial(
    v.object({
      ServiceSoftwareOptions: v.intersect([
        ServiceSoftwareOptionsSchema,
        v.pipe(
          v.any(),
          v.description('The current status of the Elasticsearch service software update.'),
        ),
      ]),
    }),
  ),
  v.description(
    'The result of a <code>CancelElasticsearchServiceSoftwareUpdate</code> operation. Contains the status of the update.',
  ),
)

export type CancelElasticsearchServiceSoftwareUpdateResponse = v.InferOutput<
  typeof CancelElasticsearchServiceSoftwareUpdateResponseSchema
>

export const DomainIdSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  v.description('Unique identifier for an Elasticsearch domain.'),
)

export type DomainId = v.InferOutput<typeof DomainIdSchema>

export const ARNSchema = v.pipe(
  v.string(),
  v.description(
    'The Amazon Resource Name (ARN) of the Elasticsearch domain. See <a href="http://docs.aws.amazon.com/IAM/latest/UserGuide/index.html?Using_Identifiers.html" target="_blank">Identifiers for IAM Entities</a> in <i>Using AWS Identity and Access Management</i> for more information.',
  ),
)

export type ARN = v.InferOutput<typeof ARNSchema>

export const ServiceUrlSchema = v.pipe(
  v.string(),
  v.description(
    'The endpoint to which service requests are submitted. For example, <code>search-imdb-movies-oopcnjfn6ugofer3zx5iadxxca.eu-west-1.es.amazonaws.com</code> or <code>doc-imdb-movies-oopcnjfn6ugofer3zx5iadxxca.eu-west-1.es.amazonaws.com</code>.',
  ),
)

export type ServiceUrl = v.InferOutput<typeof ServiceUrlSchema>

export const EndpointsMapSchema = v.record(v.string(), ServiceUrlSchema)

export type EndpointsMap = v.InferOutput<typeof EndpointsMapSchema>

export const ElasticsearchVersionStringSchema = v.pipe(
  v.string(),
  v.regex(/^[0-9]{1}\.[0-9]{1,2}$|^OpenSearch_[0-9]{1,2}\.[0-9]{1,2}$/),
)

export type ElasticsearchVersionString = v.InferOutput<typeof ElasticsearchVersionStringSchema>

export const ESPartitionInstanceTypeSchema = v.picklist([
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
])

export type ESPartitionInstanceType = v.InferOutput<typeof ESPartitionInstanceTypeSchema>

export const IntegerClassSchema = v.pipe(v.number(), v.integer())

export type IntegerClass = v.InferOutput<typeof IntegerClassSchema>

export const ZoneAwarenessConfigSchema = v.pipe(
  v.partial(
    v.object({
      AvailabilityZoneCount: v.intersect([
        IntegerClassSchema,
        v.pipe(
          v.any(),
          v.description(
            'An integer value to indicate the number of availability zones for a domain when zone awareness is enabled. This should be equal to number of subnets if VPC endpoints is enabled',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies the zone awareness configuration for the domain cluster, such as the number of availability zones.',
  ),
)

export type ZoneAwarenessConfig = v.InferOutput<typeof ZoneAwarenessConfigSchema>

export const ESWarmPartitionInstanceTypeSchema = v.picklist([
  'ultrawarm1.medium.elasticsearch',
  'ultrawarm1.large.elasticsearch',
])

export type ESWarmPartitionInstanceType = v.InferOutput<typeof ESWarmPartitionInstanceTypeSchema>

export const ColdStorageOptionsSchema = v.pipe(
  v.object({
    Enabled: v.intersect([
      BooleanSchema,
      v.pipe(v.any(), v.description('Enable cold storage option. Accepted values true or false')),
    ]),
  }),
  v.description('Specifies the configuration for cold storage options such as enabled'),
)

export type ColdStorageOptions = v.InferOutput<typeof ColdStorageOptionsSchema>

export const ElasticsearchClusterConfigSchema = v.pipe(
  v.partial(
    v.object({
      InstanceType: v.intersect([
        ESPartitionInstanceTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The instance type for an Elasticsearch cluster. UltraWarm instance types are not supported for data instances.',
          ),
        ),
      ]),
      InstanceCount: v.intersect([
        IntegerClassSchema,
        v.pipe(v.any(), v.description('The number of instances in the specified domain cluster.')),
      ]),
      DedicatedMasterEnabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'A boolean value to indicate whether a dedicated master node is enabled. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-managedomains.html#es-managedomains-dedicatedmasternodes" target="_blank">About Dedicated Master Nodes</a> for more information.',
          ),
        ),
      ]),
      ZoneAwarenessEnabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'A boolean value to indicate whether zone awareness is enabled. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-managedomains.html#es-managedomains-zoneawareness" target="_blank">About Zone Awareness</a> for more information.',
          ),
        ),
      ]),
      ZoneAwarenessConfig: v.intersect([
        ZoneAwarenessConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the zone awareness configuration for a domain when zone awareness is enabled.',
          ),
        ),
      ]),
      DedicatedMasterType: v.intersect([
        ESPartitionInstanceTypeSchema,
        v.pipe(v.any(), v.description('The instance type for a dedicated master node.')),
      ]),
      DedicatedMasterCount: v.intersect([
        IntegerClassSchema,
        v.pipe(
          v.any(),
          v.description(
            'Total number of dedicated master nodes, active and on standby, for the cluster.',
          ),
        ),
      ]),
      WarmEnabled: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('True to enable warm storage.')),
      ]),
      WarmType: v.intersect([
        ESWarmPartitionInstanceTypeSchema,
        v.pipe(
          v.any(),
          v.description("The instance type for the Elasticsearch cluster's warm nodes."),
        ),
      ]),
      WarmCount: v.intersect([
        IntegerClassSchema,
        v.pipe(v.any(), v.description('The number of warm nodes in the cluster.')),
      ]),
      ColdStorageOptions: v.intersect([
        ColdStorageOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the <code>ColdStorageOptions</code> config for Elasticsearch Domain',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies the configuration for the domain cluster, such as the type and number of instances.',
  ),
)

export type ElasticsearchClusterConfig = v.InferOutput<typeof ElasticsearchClusterConfigSchema>

export const VolumeTypeSchema = v.pipe(
  v.picklist(['standard', 'gp2', 'io1', 'gp3']),
  v.description(
    ' The type of EBS volume, standard, gp2, gp3 or io1. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-ebs" target="_blank">Configuring EBS-based Storage</a>for more information.',
  ),
)

export type VolumeType = v.InferOutput<typeof VolumeTypeSchema>

export const EBSOptionsSchema = v.pipe(
  v.partial(
    v.object({
      EBSEnabled: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Specifies whether EBS-based storage is enabled.')),
      ]),
      VolumeType: v.intersect([
        VolumeTypeSchema,
        v.pipe(v.any(), v.description(' Specifies the volume type for EBS-based storage.')),
      ]),
      VolumeSize: v.intersect([
        IntegerClassSchema,
        v.pipe(v.any(), v.description(' Integer to specify the size of an EBS volume.')),
      ]),
      Iops: v.intersect([
        IntegerClassSchema,
        v.pipe(
          v.any(),
          v.description('Specifies the IOPS for Provisioned IOPS And GP3 EBS volume (SSD).'),
        ),
      ]),
      Throughput: v.intersect([
        IntegerClassSchema,
        v.pipe(v.any(), v.description('Specifies the Throughput for GP3 EBS volume (SSD).')),
      ]),
    }),
  ),
  v.description(
    'Options to enable, disable, and specify the properties of EBS storage volumes. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-ebs" target="_blank"> Configuring EBS-based Storage</a>.',
  ),
)

export type EBSOptions = v.InferOutput<typeof EBSOptionsSchema>

export const PolicyDocumentSchema = v.pipe(
  v.string(),
  v.description(
    'Access policy rules for an Elasticsearch domain service endpoints. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-access-policies" target="_blank">Configuring Access Policies</a> in the <i>Amazon Elasticsearch Service Developer Guide</i>. The maximum size of a policy document is 100 KB.',
  ),
)

export type PolicyDocument = v.InferOutput<typeof PolicyDocumentSchema>

export const SnapshotOptionsSchema = v.pipe(
  v.partial(
    v.object({
      AutomatedSnapshotStartHour: v.intersect([
        IntegerClassSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the time, in UTC format, when the service takes a daily automated snapshot of the specified Elasticsearch domain. Default value is <code>0</code> hours.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies the time, in UTC format, when the service takes a daily automated snapshot of the specified Elasticsearch domain. Default value is <code>0</code> hours.',
  ),
)

export type SnapshotOptions = v.InferOutput<typeof SnapshotOptionsSchema>

export const StringListSchema = v.array(StringSchema)

export type StringList = v.InferOutput<typeof StringListSchema>

export const VPCDerivedInfoSchema = v.pipe(
  v.partial(
    v.object({
      VPCId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The VPC Id for the Elasticsearch domain. Exists only if the domain was created with VPCOptions.',
          ),
        ),
      ]),
      SubnetIds: v.intersect([
        StringListSchema,
        v.pipe(v.any(), v.description('Specifies the subnets for VPC endpoint.')),
      ]),
      AvailabilityZones: v.intersect([
        StringListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The availability zones for the Elasticsearch domain. Exists only if the domain was created with VPCOptions.',
          ),
        ),
      ]),
      SecurityGroupIds: v.intersect([
        StringListSchema,
        v.pipe(v.any(), v.description('Specifies the security groups for VPC endpoint.')),
      ]),
    }),
  ),
  v.description(
    'Options to specify the subnets and security groups for VPC endpoint. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-vpc.html" target="_blank"> VPC Endpoints for Amazon Elasticsearch Service Domains</a>.',
  ),
)

export type VPCDerivedInfo = v.InferOutput<typeof VPCDerivedInfoSchema>

export const UserPoolIdSchema = v.pipe(
  v.string(),
  v.regex(/[\w-]+_[0-9a-zA-Z]+/),
  v.minCodePoints(1),
  v.maxCodePoints(55),
)

export type UserPoolId = v.InferOutput<typeof UserPoolIdSchema>

export const IdentityPoolIdSchema = v.pipe(
  v.string(),
  v.regex(/[\w-]+:[0-9a-f-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(55),
)

export type IdentityPoolId = v.InferOutput<typeof IdentityPoolIdSchema>

export const RoleArnSchema = v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048))

export type RoleArn = v.InferOutput<typeof RoleArnSchema>

export const CognitoOptionsSchema = v.pipe(
  v.partial(
    v.object({
      Enabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Specifies the option to enable Cognito for Kibana authentication.'),
        ),
      ]),
      UserPoolId: v.intersect([
        UserPoolIdSchema,
        v.pipe(
          v.any(),
          v.description('Specifies the Cognito user pool ID for Kibana authentication.'),
        ),
      ]),
      IdentityPoolId: v.intersect([
        IdentityPoolIdSchema,
        v.pipe(
          v.any(),
          v.description('Specifies the Cognito identity pool ID for Kibana authentication.'),
        ),
      ]),
      RoleArn: v.intersect([
        RoleArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the role ARN that provides Elasticsearch permissions for accessing Cognito resources.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Options to specify the Cognito user and identity pools for Kibana authentication. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-cognito-auth.html" target="_blank">Amazon Cognito Authentication for Kibana</a>.',
  ),
)

export type CognitoOptions = v.InferOutput<typeof CognitoOptionsSchema>

export const KmsKeyIdSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500))

export type KmsKeyId = v.InferOutput<typeof KmsKeyIdSchema>

export const EncryptionAtRestOptionsSchema = v.pipe(
  v.partial(
    v.object({
      Enabled: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Specifies the option to enable Encryption At Rest.')),
      ]),
      KmsKeyId: v.intersect([
        KmsKeyIdSchema,
        v.pipe(v.any(), v.description(' Specifies the KMS Key ID for Encryption At Rest options.')),
      ]),
    }),
  ),
  v.description('Specifies the Encryption At Rest Options.'),
)

export type EncryptionAtRestOptions = v.InferOutput<typeof EncryptionAtRestOptionsSchema>

export const NodeToNodeEncryptionOptionsSchema = v.pipe(
  v.partial(
    v.object({
      Enabled: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Specify true to enable node-to-node encryption.')),
      ]),
    }),
  ),
  v.description('Specifies the node-to-node encryption options.'),
)

export type NodeToNodeEncryptionOptions = v.InferOutput<typeof NodeToNodeEncryptionOptionsSchema>

export const AdvancedOptionsSchema = v.pipe(
  v.record(v.string(), StringSchema),
  v.description(
    '<p> Exposes select native Elasticsearch configuration values from <code>elasticsearch.yml</code>. Currently, the following advanced options are available:</p> <ul> <li>Option to allow references to indices in an HTTP request body. Must be <code>false</code> when configuring access to individual sub-resources. By default, the value is <code>true</code>. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-advanced-options" target="_blank">Configuration Advanced Options</a> for more information.</li> <li>Option to specify the percentage of heap space that is allocated to field data. By default, this setting is unbounded.</li> </ul> <p>For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-advanced-options">Configuring Advanced Options</a>.</p>',
  ),
)

export type AdvancedOptions = v.InferOutput<typeof AdvancedOptionsSchema>

export const CloudWatchLogsLogGroupArnSchema = v.pipe(
  v.string(),
  v.description('ARN of the Cloudwatch log group to which log needs to be published.'),
)

export type CloudWatchLogsLogGroupArn = v.InferOutput<typeof CloudWatchLogsLogGroupArnSchema>

export const LogPublishingOptionSchema = v.pipe(
  v.partial(
    v.object({
      CloudWatchLogsLogGroupArn: CloudWatchLogsLogGroupArnSchema,
      Enabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(' Specifies whether given log publishing option is enabled or not.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Log Publishing option that is set for given domain. <br/>Attributes and their details: <ul> <li>CloudWatchLogsLogGroupArn: ARN of the Cloudwatch log group to which log needs to be published.</li> <li>Enabled: Whether the log publishing for given log type is enabled or not</li> </ul> ',
  ),
)

export type LogPublishingOption = v.InferOutput<typeof LogPublishingOptionSchema>

export const LogPublishingOptionsSchema = v.record(v.string(), LogPublishingOptionSchema)

export type LogPublishingOptions = v.InferOutput<typeof LogPublishingOptionsSchema>

export const TLSSecurityPolicySchema = v.picklist([
  'Policy-Min-TLS-1-0-2019-07',
  'Policy-Min-TLS-1-2-2019-07',
])

export type TLSSecurityPolicy = v.InferOutput<typeof TLSSecurityPolicySchema>

export const DomainNameFqdnSchema = v.pipe(
  v.string(),
  v.regex(/^(((?!-)[A-Za-z0-9-]{0,62}[A-Za-z0-9])\.)+((?!-)[A-Za-z0-9-]{1,62}[A-Za-z0-9])$/),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export type DomainNameFqdn = v.InferOutput<typeof DomainNameFqdnSchema>

export const DomainEndpointOptionsSchema = v.pipe(
  v.partial(
    v.object({
      EnforceHTTPS: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specify if only HTTPS endpoint should be enabled for the Elasticsearch domain.',
          ),
        ),
      ]),
      TLSSecurityPolicy: v.intersect([
        TLSSecurityPolicySchema,
        v.pipe(
          v.any(),
          v.description(
            'Specify the TLS security policy that needs to be applied to the HTTPS endpoint of Elasticsearch domain. <br/> It can be one of the following values: <ul> <li><b>Policy-Min-TLS-1-0-2019-07: </b> TLS security policy which supports TLSv1.0 and higher.</li> <li><b>Policy-Min-TLS-1-2-2019-07: </b> TLS security policy which supports only TLSv1.2</li> </ul> ',
          ),
        ),
      ]),
      CustomEndpointEnabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specify if custom endpoint should be enabled for the Elasticsearch domain.',
          ),
        ),
      ]),
      CustomEndpoint: v.intersect([
        DomainNameFqdnSchema,
        v.pipe(
          v.any(),
          v.description('Specify the fully qualified domain for your custom endpoint.'),
        ),
      ]),
      CustomEndpointCertificateArn: v.intersect([
        ARNSchema,
        v.pipe(v.any(), v.description('Specify ACM certificate ARN for your custom endpoint.')),
      ]),
    }),
  ),
  v.description('Options to configure endpoint for the Elasticsearch domain.'),
)

export type DomainEndpointOptions = v.InferOutput<typeof DomainEndpointOptionsSchema>

export const SAMLMetadataSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1048576))

export type SAMLMetadata = v.InferOutput<typeof SAMLMetadataSchema>

export const SAMLEntityIdSchema = v.pipe(v.string(), v.minCodePoints(8), v.maxCodePoints(512))

export type SAMLEntityId = v.InferOutput<typeof SAMLEntityIdSchema>

export const SAMLIdpSchema = v.pipe(
  v.object({
    MetadataContent: v.intersect([
      SAMLMetadataSchema,
      v.pipe(v.any(), v.description('The Metadata of the SAML application in xml format.')),
    ]),
    EntityId: v.intersect([
      SAMLEntityIdSchema,
      v.pipe(
        v.any(),
        v.description('The unique Entity ID of the application in SAML Identity Provider.'),
      ),
    ]),
  }),
  v.description("Specifies the SAML Identity Provider's information."),
)

export type SAMLIdp = v.InferOutput<typeof SAMLIdpSchema>

export const SAMLOptionsOutputSchema = v.pipe(
  v.partial(
    v.object({
      Enabled: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('True if SAML is enabled.')),
      ]),
      Idp: v.intersect([
        SAMLIdpSchema,
        v.pipe(v.any(), v.description("Describes the SAML Identity Provider's information.")),
      ]),
      SubjectKey: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The key used for matching the SAML Subject attribute.')),
      ]),
      RolesKey: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The key used for matching the SAML Roles attribute.')),
      ]),
      SessionTimeoutMinutes: v.intersect([
        IntegerClassSchema,
        v.pipe(
          v.any(),
          v.description('The duration, in minutes, after which a user session becomes inactive.'),
        ),
      ]),
    }),
  ),
  v.description('Describes the SAML application configured for the domain.'),
)

export type SAMLOptionsOutput = v.InferOutput<typeof SAMLOptionsOutputSchema>

export const DisableTimestampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type DisableTimestamp = v.InferOutput<typeof DisableTimestampSchema>

export const AdvancedSecurityOptionsSchema = v.pipe(
  v.partial(
    v.object({
      Enabled: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('True if advanced security is enabled.')),
      ]),
      InternalUserDatabaseEnabled: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('True if the internal user database is enabled.')),
      ]),
      SAMLOptions: v.intersect([
        SAMLOptionsOutputSchema,
        v.pipe(v.any(), v.description('Describes the SAML application configured for a domain.')),
      ]),
      AnonymousAuthDisableDate: v.intersect([
        DisableTimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the Anonymous Auth Disable Date when Anonymous Auth is enabled.',
          ),
        ),
      ]),
      AnonymousAuthEnabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'True if Anonymous auth is enabled. Anonymous auth can be enabled only when AdvancedSecurity is enabled on existing domains.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies the advanced security configuration: whether advanced security is enabled, whether the internal database option is enabled.',
  ),
)

export type AdvancedSecurityOptions = v.InferOutput<typeof AdvancedSecurityOptionsSchema>

export const AutoTuneStateSchema = v.pipe(
  v.picklist([
    'ENABLED',
    'DISABLED',
    'ENABLE_IN_PROGRESS',
    'DISABLE_IN_PROGRESS',
    'DISABLED_AND_ROLLBACK_SCHEDULED',
    'DISABLED_AND_ROLLBACK_IN_PROGRESS',
    'DISABLED_AND_ROLLBACK_COMPLETE',
    'DISABLED_AND_ROLLBACK_ERROR',
    'ERROR',
  ]),
  v.description(
    'Specifies the Auto-Tune state for the Elasticsearch domain. For valid states see the <a href="https://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/auto-tune.html" target="_blank">Developer Guide</a>.',
  ),
)

export type AutoTuneState = v.InferOutput<typeof AutoTuneStateSchema>

export const AutoTuneOptionsOutputSchema = v.pipe(
  v.partial(
    v.object({
      State: v.intersect([
        AutoTuneStateSchema,
        v.pipe(
          v.any(),
          v.description('Specifies the <code>AutoTuneState</code> for the Elasticsearch domain.'),
        ),
      ]),
      ErrorMessage: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('Specifies the error message while enabling or disabling the Auto-Tune.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies the Auto-Tune options: the Auto-Tune desired state for the domain and list of maintenance schedules.',
  ),
)

export type AutoTuneOptionsOutput = v.InferOutput<typeof AutoTuneOptionsOutputSchema>

export const GUIDSchema = v.pipe(
  v.string(),
  v.regex(/\p{XDigit}{8}-\p{XDigit}{4}-\p{XDigit}{4}-\p{XDigit}{4}-\p{XDigit}{12}/u),
)

export type GUID = v.InferOutput<typeof GUIDSchema>

export const MessageSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1024))

export type Message = v.InferOutput<typeof MessageSchema>

export const ChangeProgressDetailsSchema = v.pipe(
  v.partial(
    v.object({
      ChangeId: v.intersect([
        GUIDSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique change identifier associated with a specific domain configuration change.',
          ),
        ),
      ]),
      Message: v.intersect([
        MessageSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains an optional message associated with the domain configuration change.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Specifies change details of the domain configuration change.'),
)

export type ChangeProgressDetails = v.InferOutput<typeof ChangeProgressDetailsSchema>

export const ElasticsearchDomainStatusSchema = v.pipe(
  v.object({
    DomainId: v.intersect([
      DomainIdSchema,
      v.pipe(
        v.any(),
        v.description('The unique identifier for the specified Elasticsearch domain.'),
      ),
    ]),
    DomainName: v.intersect([
      DomainNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
        ),
      ),
    ]),
    ARN: v.intersect([
      ARNSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon resource name (ARN) of an Elasticsearch domain. See <a href="http://docs.aws.amazon.com/IAM/latest/UserGuide/index.html?Using_Identifiers.html" target="_blank">Identifiers for IAM Entities</a> in <i>Using AWS Identity and Access Management</i> for more information.',
        ),
      ),
    ]),
    Created: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'The domain creation status. <code>True</code> if the creation of an Elasticsearch domain is complete. <code>False</code> if domain creation is still in progress.',
          ),
        ),
      ]),
    ),
    Deleted: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'The domain deletion status. <code>True</code> if a delete request has been received for the domain but resource cleanup is still in progress. <code>False</code> if the domain has not been deleted. Once domain deletion is complete, the status of the domain is no longer returned.',
          ),
        ),
      ]),
    ),
    Endpoint: v.optional(
      v.intersect([
        ServiceUrlSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Elasticsearch domain endpoint that you use to submit index and search requests.',
          ),
        ),
      ]),
    ),
    Endpoints: v.optional(
      v.intersect([
        EndpointsMapSchema,
        v.pipe(
          v.any(),
          v.description(
            "Map containing the Elasticsearch domain endpoints used to submit index and search requests. Example <code>key, value</code>: <code>'vpc','vpc-endpoint-h2dsd34efgyghrtguk5gt6j2foh4.us-east-1.es.amazonaws.com'</code>.",
          ),
        ),
      ]),
    ),
    Processing: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'The status of the Elasticsearch domain configuration. <code>True</code> if Amazon Elasticsearch Service is processing configuration changes. <code>False</code> if the configuration is active.',
          ),
        ),
      ]),
    ),
    UpgradeProcessing: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'The status of an Elasticsearch domain version upgrade. <code>True</code> if Amazon Elasticsearch Service is undergoing a version upgrade. <code>False</code> if the configuration is active.',
          ),
        ),
      ]),
    ),
    ElasticsearchVersion: v.optional(ElasticsearchVersionStringSchema),
    ElasticsearchClusterConfig: v.intersect([
      ElasticsearchClusterConfigSchema,
      v.pipe(v.any(), v.description('The type and number of instances in the domain cluster.')),
    ]),
    EBSOptions: v.optional(
      v.intersect([
        EBSOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>EBSOptions</code> for the specified domain. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-ebs" target="_blank">Configuring EBS-based Storage</a> for more information.',
          ),
        ),
      ]),
    ),
    AccessPolicies: v.optional(
      v.intersect([
        PolicyDocumentSchema,
        v.pipe(v.any(), v.description(' IAM access policy as a JSON-formatted string.')),
      ]),
    ),
    SnapshotOptions: v.optional(
      v.intersect([
        SnapshotOptionsSchema,
        v.pipe(v.any(), v.description('Specifies the status of the <code>SnapshotOptions</code>')),
      ]),
    ),
    VPCOptions: v.optional(
      v.intersect([
        VPCDerivedInfoSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>VPCOptions</code> for the specified domain. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-vpc.html" target="_blank">VPC Endpoints for Amazon Elasticsearch Service Domains</a>.',
          ),
        ),
      ]),
    ),
    CognitoOptions: v.optional(
      v.intersect([
        CognitoOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>CognitoOptions</code> for the specified domain. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-cognito-auth.html" target="_blank">Amazon Cognito Authentication for Kibana</a>.',
          ),
        ),
      ]),
    ),
    EncryptionAtRestOptions: v.optional(
      v.intersect([
        EncryptionAtRestOptionsSchema,
        v.pipe(
          v.any(),
          v.description(' Specifies the status of the <code>EncryptionAtRestOptions</code>.'),
        ),
      ]),
    ),
    NodeToNodeEncryptionOptions: v.optional(
      v.intersect([
        NodeToNodeEncryptionOptionsSchema,
        v.pipe(
          v.any(),
          v.description('Specifies the status of the <code>NodeToNodeEncryptionOptions</code>.'),
        ),
      ]),
    ),
    AdvancedOptions: v.optional(
      v.intersect([
        AdvancedOptionsSchema,
        v.pipe(v.any(), v.description('Specifies the status of the <code>AdvancedOptions</code>')),
      ]),
    ),
    LogPublishingOptions: v.optional(
      v.intersect([
        LogPublishingOptionsSchema,
        v.pipe(v.any(), v.description('Log publishing options for the given domain.')),
      ]),
    ),
    ServiceSoftwareOptions: v.optional(
      v.intersect([
        ServiceSoftwareOptionsSchema,
        v.pipe(
          v.any(),
          v.description("The current status of the Elasticsearch domain's service software."),
        ),
      ]),
    ),
    DomainEndpointOptions: v.optional(
      v.intersect([
        DomainEndpointOptionsSchema,
        v.pipe(
          v.any(),
          v.description("The current status of the Elasticsearch domain's endpoint options."),
        ),
      ]),
    ),
    AdvancedSecurityOptions: v.optional(
      v.intersect([
        AdvancedSecurityOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            "The current status of the Elasticsearch domain's advanced security options.",
          ),
        ),
      ]),
    ),
    AutoTuneOptions: v.optional(
      v.intersect([
        AutoTuneOptionsOutputSchema,
        v.pipe(
          v.any(),
          v.description("The current status of the Elasticsearch domain's Auto-Tune options."),
        ),
      ]),
    ),
    ChangeProgressDetails: v.optional(
      v.intersect([
        ChangeProgressDetailsSchema,
        v.pipe(
          v.any(),
          v.description('Specifies change details of the domain configuration change.'),
        ),
      ]),
    ),
  }),
  v.description('The current status of an Elasticsearch domain.'),
)

export type ElasticsearchDomainStatus = v.InferOutput<typeof ElasticsearchDomainStatusSchema>

export const CreateElasticsearchDomainResponseSchema = v.pipe(
  v.partial(
    v.object({
      DomainStatus: v.intersect([
        ElasticsearchDomainStatusSchema,
        v.pipe(v.any(), v.description('The status of the newly created Elasticsearch domain. ')),
      ]),
    }),
  ),
  v.description(
    'The result of a <code>CreateElasticsearchDomain</code> operation. Contains the status of the newly created Elasticsearch domain.',
  ),
)

export type CreateElasticsearchDomainResponse = v.InferOutput<
  typeof CreateElasticsearchDomainResponseSchema
>

export const UsernameSchema = v.pipe(v.string(), v.minCodePoints(1))

export type Username = v.InferOutput<typeof UsernameSchema>

export const PasswordSchema = v.pipe(v.string(), v.minCodePoints(8))

export type Password = v.InferOutput<typeof PasswordSchema>

export const MasterUserOptionsSchema = v.pipe(
  v.partial(
    v.object({
      MasterUserARN: v.intersect([
        ARNSchema,
        v.pipe(v.any(), v.description('ARN for the master user (if IAM is enabled).')),
      ]),
      MasterUserName: v.intersect([
        UsernameSchema,
        v.pipe(
          v.any(),
          v.description(
            "The master user's username, which is stored in the Amazon Elasticsearch Service domain's internal database.",
          ),
        ),
      ]),
      MasterUserPassword: v.intersect([
        PasswordSchema,
        v.pipe(
          v.any(),
          v.description(
            "The master user's password, which is stored in the Amazon Elasticsearch Service domain's internal database.",
          ),
        ),
      ]),
    }),
  ),
  v.description('Credentials for the master user: username and password, ARN, or both.'),
)

export type MasterUserOptions = v.InferOutput<typeof MasterUserOptionsSchema>

export const BackendRoleSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256))

export type BackendRole = v.InferOutput<typeof BackendRoleSchema>

export const SAMLOptionsInputSchema = v.pipe(
  v.partial(
    v.object({
      Enabled: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('True if SAML is enabled.')),
      ]),
      Idp: v.intersect([
        SAMLIdpSchema,
        v.pipe(v.any(), v.description("Specifies the SAML Identity Provider's information.")),
      ]),
      MasterUserName: v.intersect([
        UsernameSchema,
        v.pipe(
          v.any(),
          v.description(
            "The SAML master username, which is stored in the Amazon Elasticsearch Service domain's internal database.",
          ),
        ),
      ]),
      MasterBackendRole: v.intersect([
        BackendRoleSchema,
        v.pipe(
          v.any(),
          v.description('The backend role to which the SAML master user is mapped to.'),
        ),
      ]),
      SubjectKey: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The key to use for matching the SAML Subject attribute.')),
      ]),
      RolesKey: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The key to use for matching the SAML Roles attribute.')),
      ]),
      SessionTimeoutMinutes: v.intersect([
        IntegerClassSchema,
        v.pipe(
          v.any(),
          v.description(
            'The duration, in minutes, after which a user session becomes inactive. Acceptable values are between 1 and 1440, and the default value is 60.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Specifies the SAML application configuration for the domain.'),
)

export type SAMLOptionsInput = v.InferOutput<typeof SAMLOptionsInputSchema>

export const AutoTuneDesiredStateSchema = v.pipe(
  v.picklist(['ENABLED', 'DISABLED']),
  v.description('Specifies the Auto-Tune desired state. Valid values are ENABLED, DISABLED.'),
)

export type AutoTuneDesiredState = v.InferOutput<typeof AutoTuneDesiredStateSchema>

export const StartAtSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type StartAt = v.InferOutput<typeof StartAtSchema>

export const DurationValueSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(24)),
  v.description(
    ' Integer to specify the value of a maintenance schedule duration. See the <a href="https://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/auto-tune.html" target="_blank">Developer Guide</a> for more information.',
  ),
)

export type DurationValue = v.InferOutput<typeof DurationValueSchema>

export const TimeUnitSchema = v.pipe(
  v.literal('HOURS'),
  v.description(
    'Specifies the unit of a maintenance schedule duration. Valid value is HOUR. See the <a href="https://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/auto-tune.html" target="_blank">Developer Guide</a> for more information.',
  ),
)

export type TimeUnit = v.InferOutput<typeof TimeUnitSchema>

export const DurationSchema = v.pipe(
  v.partial(
    v.object({
      Value: v.intersect([
        DurationValueSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Integer to specify the value of a maintenance schedule duration. See the <a href="https://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/auto-tune.html" target="_blank">Developer Guide</a> for more information.',
          ),
        ),
      ]),
      Unit: v.intersect([
        TimeUnitSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the unit of a maintenance schedule duration. Valid value is HOURS. See the <a href="https://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/auto-tune.html" target="_blank">Developer Guide</a> for more information.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies maintenance schedule duration: duration value and duration unit. See the <a href="https://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/auto-tune.html" target="_blank">Developer Guide</a> for more information.',
  ),
)

export type Duration = v.InferOutput<typeof DurationSchema>

export const AutoTuneMaintenanceScheduleSchema = v.pipe(
  v.partial(
    v.object({
      StartAt: v.intersect([
        StartAtSchema,
        v.pipe(
          v.any(),
          v.description('Specifies timestamp at which Auto-Tune maintenance schedule start. '),
        ),
      ]),
      Duration: v.intersect([
        DurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies maintenance schedule duration: duration value and duration unit. See the <a href="https://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/auto-tune.html" target="_blank">Developer Guide</a> for more information.',
          ),
        ),
      ]),
      CronExpressionForRecurrence: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies cron expression for a recurring maintenance schedule. See the <a href="https://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/auto-tune.html" target="_blank">Developer Guide</a> for more information.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies Auto-Tune maitenance schedule. See the <a href="https://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/auto-tune.html" target="_blank">Developer Guide</a> for more information.',
  ),
)

export type AutoTuneMaintenanceSchedule = v.InferOutput<typeof AutoTuneMaintenanceScheduleSchema>

export const AutoTuneMaintenanceScheduleListSchema = v.pipe(
  v.array(AutoTuneMaintenanceScheduleSchema),
  v.maxLength(100),
)

export type AutoTuneMaintenanceScheduleList = v.InferOutput<
  typeof AutoTuneMaintenanceScheduleListSchema
>

export const InvalidTypeExceptionSchema = v.any()

export type InvalidTypeException = v.InferOutput<typeof InvalidTypeExceptionSchema>

export const ResourceAlreadyExistsExceptionSchema = v.any()

export type ResourceAlreadyExistsException = v.InferOutput<
  typeof ResourceAlreadyExistsExceptionSchema
>

export const ConnectionAliasSchema = v.pipe(v.string(), v.maxCodePoints(20))

export type ConnectionAlias = v.InferOutput<typeof ConnectionAliasSchema>

export const OutboundCrossClusterSearchConnectionStatusCodeSchema = v.picklist([
  'PENDING_ACCEPTANCE',
  'VALIDATING',
  'VALIDATION_FAILED',
  'PROVISIONING',
  'ACTIVE',
  'REJECTED',
  'DELETING',
  'DELETED',
])

export type OutboundCrossClusterSearchConnectionStatusCode = v.InferOutput<
  typeof OutboundCrossClusterSearchConnectionStatusCodeSchema
>

export const OutboundCrossClusterSearchConnectionStatusSchema = v.pipe(
  v.partial(
    v.object({
      StatusCode: v.intersect([
        OutboundCrossClusterSearchConnectionStatusCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The state code for outbound connection. This can be one of the following:</p> <ul> <li>VALIDATING: The outbound connection request is being validated.</li> <li>VALIDATION_FAILED: Validation failed for the connection request.</li> <li>PENDING_ACCEPTANCE: Outbound connection request is validated and is not yet accepted by destination domain owner.</li> <li>PROVISIONING: Outbound connection request is in process.</li> <li>ACTIVE: Outbound connection is active and ready to use.</li> <li>REJECTED: Outbound connection request is rejected by destination domain owner.</li> <li>DELETING: Outbound connection deletion is in progress.</li> <li>DELETED: Outbound connection is deleted and cannot be used further.</li> </ul>',
          ),
        ),
      ]),
      Message: v.intersect([
        CrossClusterSearchConnectionStatusMessageSchema,
        v.pipe(
          v.any(),
          v.description('Specifies verbose information for the outbound connection status.'),
        ),
      ]),
    }),
  ),
  v.description('Specifies the connection status of an outbound cross-cluster search connection.'),
)

export type OutboundCrossClusterSearchConnectionStatus = v.InferOutput<
  typeof OutboundCrossClusterSearchConnectionStatusSchema
>

export const CreateOutboundCrossClusterSearchConnectionResponseSchema = v.pipe(
  v.partial(
    v.object({
      SourceDomainInfo: v.intersect([
        DomainInformationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the <code><a>DomainInformation</a></code> for the source Elasticsearch domain.',
          ),
        ),
      ]),
      DestinationDomainInfo: v.intersect([
        DomainInformationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the <code><a>DomainInformation</a></code> for the destination Elasticsearch domain.',
          ),
        ),
      ]),
      ConnectionAlias: v.intersect([
        ConnectionAliasSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the connection alias provided during the create connection request.',
          ),
        ),
      ]),
      ConnectionStatus: v.intersect([
        OutboundCrossClusterSearchConnectionStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the <code><a>OutboundCrossClusterSearchConnectionStatus</a></code> for the newly created connection.',
          ),
        ),
      ]),
      CrossClusterSearchConnectionId: v.intersect([
        CrossClusterSearchConnectionIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'Unique id for the created outbound connection, which is used for subsequent operations on connection.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The result of a <code><a>CreateOutboundCrossClusterSearchConnection</a></code> request. Contains the details of the newly created cross-cluster search connection.',
  ),
)

export type CreateOutboundCrossClusterSearchConnectionResponse = v.InferOutput<
  typeof CreateOutboundCrossClusterSearchConnectionResponseSchema
>

export const PackageDescriptionSchema = v.pipe(v.string(), v.maxCodePoints(1024))

export type PackageDescription = v.InferOutput<typeof PackageDescriptionSchema>

export const PackageStatusSchema = v.picklist([
  'COPYING',
  'COPY_FAILED',
  'VALIDATING',
  'VALIDATION_FAILED',
  'AVAILABLE',
  'DELETING',
  'DELETED',
  'DELETE_FAILED',
])

export type PackageStatus = v.InferOutput<typeof PackageStatusSchema>

export const CreatedAtSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type CreatedAt = v.InferOutput<typeof CreatedAtSchema>

export const PackageDetailsSchema = v.pipe(
  v.partial(
    v.object({
      PackageID: v.intersect([
        PackageIDSchema,
        v.pipe(v.any(), v.description('Internal ID of the package.')),
      ]),
      PackageName: v.intersect([
        PackageNameSchema,
        v.pipe(v.any(), v.description('User specified name of the package.')),
      ]),
      PackageType: v.intersect([
        PackageTypeSchema,
        v.pipe(v.any(), v.description('Currently supports only TXT-DICTIONARY.')),
      ]),
      PackageDescription: v.intersect([
        PackageDescriptionSchema,
        v.pipe(v.any(), v.description('User-specified description of the package.')),
      ]),
      PackageStatus: v.intersect([
        PackageStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'Current state of the package. Values are COPYING/COPY_FAILED/AVAILABLE/DELETING/DELETE_FAILED',
          ),
        ),
      ]),
      CreatedAt: v.intersect([
        CreatedAtSchema,
        v.pipe(v.any(), v.description('Timestamp which tells creation date of the package.')),
      ]),
      LastUpdatedAt: LastUpdatedSchema,
      AvailablePackageVersion: PackageVersionSchema,
      ErrorDetails: v.intersect([
        ErrorDetailsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Additional information if the package is in an error state. Null otherwise.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Basic information about a package.'),
)

export type PackageDetails = v.InferOutput<typeof PackageDetailsSchema>

export const CreatePackageResponseSchema = v.pipe(
  v.partial(
    v.object({
      PackageDetails: v.intersect([
        PackageDetailsSchema,
        v.pipe(
          v.any(),
          v.description('Information about the package <code>PackageDetails</code>.'),
        ),
      ]),
    }),
  ),
  v.description(
    ' Container for response returned by <code> <a>CreatePackage</a> </code> operation. ',
  ),
)

export type CreatePackageResponse = v.InferOutput<typeof CreatePackageResponseSchema>

export const S3BucketNameSchema = v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(63))

export type S3BucketName = v.InferOutput<typeof S3BucketNameSchema>

export const S3KeySchema = v.string()

export type S3Key = v.InferOutput<typeof S3KeySchema>

export const VpcEndpointIdSchema = v.pipe(
  v.string(),
  v.regex(/^aos-[a-zA-Z0-9]*$/),
  v.minCodePoints(5),
  v.maxCodePoints(256),
)

export type VpcEndpointId = v.InferOutput<typeof VpcEndpointIdSchema>

export const AWSAccountSchema = v.pipe(v.string(), v.regex(/^[0-9]+$/))

export type AWSAccount = v.InferOutput<typeof AWSAccountSchema>

export const DomainArnSchema = v.pipe(
  v.string(),
  v.regex(/arn:aws[a-z\-]*:[a-z]+:[a-z0-9\-]+:[0-9]+:domain\/[a-z0-9\-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(512),
)

export type DomainArn = v.InferOutput<typeof DomainArnSchema>

export const VpcEndpointStatusSchema = v.pipe(
  v.picklist([
    'CREATING',
    'CREATE_FAILED',
    'ACTIVE',
    'UPDATING',
    'UPDATE_FAILED',
    'DELETING',
    'DELETE_FAILED',
  ]),
  v.description(
    'Specifies the current status of the VPC endpoint: <ul> <li>CREATING: Indicates that the VPC endpoint is currently being created.</li> <li>CREATE_FAILED: Indicates that the VPC endpoint creation failed.</li> <li>ACTIVE: Indicates that the VPC endpoint is currently active.</li> <li>UPDATING: Indicates that the VPC endpoint is currently being updated.</li> <li>UPDATE_FAILED: Indicates that the VPC endpoint update failed.</li> <li>DELETING: Indicates that the VPC endpoint is currently being deleted.</li> <li>DELETE_FAILED: Indicates that the VPC endpoint deletion failed.</li> </ul> ',
  ),
)

export type VpcEndpointStatus = v.InferOutput<typeof VpcEndpointStatusSchema>

export const EndpointSchema = v.pipe(v.string(), v.regex(/^[A-Za-z0-9\-\.]+$/))

export type Endpoint = v.InferOutput<typeof EndpointSchema>

export const VpcEndpointSchema = v.pipe(
  v.partial(
    v.object({
      VpcEndpointId: v.intersect([
        VpcEndpointIdSchema,
        v.pipe(v.any(), v.description('The unique identifier of the endpoint.')),
      ]),
      VpcEndpointOwner: v.intersect([
        AWSAccountSchema,
        v.pipe(v.any(), v.description('The creator of the endpoint.')),
      ]),
      DomainArn: v.intersect([
        DomainArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the domain associated with the endpoint.',
          ),
        ),
      ]),
      VpcOptions: v.intersect([
        VPCDerivedInfoSchema,
        v.pipe(
          v.any(),
          v.description(
            'Options to specify the subnets and security groups for an Amazon OpenSearch Service VPC endpoint.',
          ),
        ),
      ]),
      Status: v.intersect([
        VpcEndpointStatusSchema,
        v.pipe(v.any(), v.description('The current status of the endpoint.')),
      ]),
      Endpoint: v.intersect([
        EndpointSchema,
        v.pipe(v.any(), v.description('The connection endpoint ID for connecting to the domain.')),
      ]),
    }),
  ),
  v.description(
    'The connection endpoint for connecting to an Amazon OpenSearch Service domain through a proxy.',
  ),
)

export type VpcEndpoint = v.InferOutput<typeof VpcEndpointSchema>

export const CreateVpcEndpointResponseSchema = v.pipe(
  v.object({
    VpcEndpoint: v.intersect([
      VpcEndpointSchema,
      v.pipe(v.any(), v.description('Information about the newly created VPC endpoint.')),
    ]),
  }),
  v.description(
    'Container for response parameters to the <code><a>CreateVpcEndpoint</a></code> operation. Contains the configuration and status of the VPC Endpoint being created.',
  ),
)

export type CreateVpcEndpointResponse = v.InferOutput<typeof CreateVpcEndpointResponseSchema>

export const DeleteElasticsearchDomainResponseSchema = v.pipe(
  v.partial(
    v.object({
      DomainStatus: v.intersect([
        ElasticsearchDomainStatusSchema,
        v.pipe(v.any(), v.description('The status of the Elasticsearch domain being deleted.')),
      ]),
    }),
  ),
  v.description(
    'The result of a <code>DeleteElasticsearchDomain</code> request. Contains the status of the pending deletion, or no status if the domain and all of its resources have been deleted.',
  ),
)

export type DeleteElasticsearchDomainResponse = v.InferOutput<
  typeof DeleteElasticsearchDomainResponseSchema
>

export const DeleteInboundCrossClusterSearchConnectionResponseSchema = v.pipe(
  v.partial(
    v.object({
      CrossClusterSearchConnection: v.intersect([
        InboundCrossClusterSearchConnectionSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the <code><a>InboundCrossClusterSearchConnection</a></code> of deleted inbound connection. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The result of a <code><a>DeleteInboundCrossClusterSearchConnection</a></code> operation. Contains details of deleted inbound connection.',
  ),
)

export type DeleteInboundCrossClusterSearchConnectionResponse = v.InferOutput<
  typeof DeleteInboundCrossClusterSearchConnectionResponseSchema
>

export const OutboundCrossClusterSearchConnectionSchema = v.pipe(
  v.partial(
    v.object({
      SourceDomainInfo: v.intersect([
        DomainInformationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the <code><a>DomainInformation</a></code> for the source Elasticsearch domain.',
          ),
        ),
      ]),
      DestinationDomainInfo: v.intersect([
        DomainInformationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the <code><a>DomainInformation</a></code> for the destination Elasticsearch domain.',
          ),
        ),
      ]),
      CrossClusterSearchConnectionId: v.intersect([
        CrossClusterSearchConnectionIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the connection id for the outbound cross-cluster search connection.',
          ),
        ),
      ]),
      ConnectionAlias: v.intersect([
        ConnectionAliasSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the connection alias for the outbound cross-cluster search connection.',
          ),
        ),
      ]),
      ConnectionStatus: v.intersect([
        OutboundCrossClusterSearchConnectionStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the <code><a>OutboundCrossClusterSearchConnectionStatus</a></code> for the outbound connection.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Specifies details of an outbound connection.'),
)

export type OutboundCrossClusterSearchConnection = v.InferOutput<
  typeof OutboundCrossClusterSearchConnectionSchema
>

export const DeleteOutboundCrossClusterSearchConnectionResponseSchema = v.pipe(
  v.partial(
    v.object({
      CrossClusterSearchConnection: v.intersect([
        OutboundCrossClusterSearchConnectionSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the <code><a>OutboundCrossClusterSearchConnection</a></code> of deleted outbound connection. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The result of a <code><a>DeleteOutboundCrossClusterSearchConnection</a></code> operation. Contains details of deleted outbound connection.',
  ),
)

export type DeleteOutboundCrossClusterSearchConnectionResponse = v.InferOutput<
  typeof DeleteOutboundCrossClusterSearchConnectionResponseSchema
>

export const DeletePackageResponseSchema = v.pipe(
  v.partial(
    v.object({
      PackageDetails: v.intersect([
        PackageDetailsSchema,
        v.pipe(v.any(), v.description('<code>PackageDetails</code>')),
      ]),
    }),
  ),
  v.description(
    ' Container for response parameters to <code> <a>DeletePackage</a> </code> operation. ',
  ),
)

export type DeletePackageResponse = v.InferOutput<typeof DeletePackageResponseSchema>

export const VpcEndpointSummarySchema = v.pipe(
  v.partial(
    v.object({
      VpcEndpointId: v.intersect([
        VpcEndpointIdSchema,
        v.pipe(v.any(), v.description('The unique identifier of the endpoint.')),
      ]),
      VpcEndpointOwner: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The creator of the endpoint.')),
      ]),
      DomainArn: v.intersect([
        DomainArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the domain associated with the endpoint.',
          ),
        ),
      ]),
      Status: v.intersect([
        VpcEndpointStatusSchema,
        v.pipe(v.any(), v.description('The current status of the endpoint.')),
      ]),
    }),
  ),
  v.description('Summary information for an Amazon OpenSearch Service-managed VPC endpoint.'),
)

export type VpcEndpointSummary = v.InferOutput<typeof VpcEndpointSummarySchema>

export const DeleteVpcEndpointResponseSchema = v.pipe(
  v.object({
    VpcEndpointSummary: v.intersect([
      VpcEndpointSummarySchema,
      v.pipe(
        v.any(),
        v.description(
          'Information about the deleted endpoint, including its current status (<code>DELETING</code> or <code>DELETE_FAILED</code>).',
        ),
      ),
    ]),
  }),
  v.description(
    'Container for response parameters to the <code><a>DeleteVpcEndpoint</a></code> operation. Contains the summarized detail of the VPC Endpoint being deleted.',
  ),
)

export type DeleteVpcEndpointResponse = v.InferOutput<typeof DeleteVpcEndpointResponseSchema>

export const AutoTuneTypeSchema = v.pipe(
  v.literal('SCHEDULED_ACTION'),
  v.description('Specifies Auto-Tune type. Valid value is SCHEDULED_ACTION. '),
)

export type AutoTuneType = v.InferOutput<typeof AutoTuneTypeSchema>

export const AutoTuneDateSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.description('Specifies timestamp for the Auto-Tune action scheduled for the domain. '),
)

export type AutoTuneDate = v.InferOutput<typeof AutoTuneDateSchema>

export const ScheduledAutoTuneActionTypeSchema = v.pipe(
  v.picklist(['JVM_HEAP_SIZE_TUNING', 'JVM_YOUNG_GEN_TUNING']),
  v.description(
    'Specifies Auto-Tune action type. Valid values are JVM_HEAP_SIZE_TUNING and JVM_YOUNG_GEN_TUNING. ',
  ),
)

export type ScheduledAutoTuneActionType = v.InferOutput<typeof ScheduledAutoTuneActionTypeSchema>

export const ScheduledAutoTuneDescriptionSchema = v.pipe(
  v.string(),
  v.description('Specifies Auto-Tune action description. '),
)

export type ScheduledAutoTuneDescription = v.InferOutput<typeof ScheduledAutoTuneDescriptionSchema>

export const ScheduledAutoTuneSeverityTypeSchema = v.pipe(
  v.picklist(['LOW', 'MEDIUM', 'HIGH']),
  v.description('Specifies Auto-Tune action severity. Valid values are LOW, MEDIUM and HIGH. '),
)

export type ScheduledAutoTuneSeverityType = v.InferOutput<
  typeof ScheduledAutoTuneSeverityTypeSchema
>

export const ScheduledAutoTuneDetailsSchema = v.pipe(
  v.partial(
    v.object({
      Date: v.intersect([
        AutoTuneDateSchema,
        v.pipe(
          v.any(),
          v.description('Specifies timestamp for the Auto-Tune action scheduled for the domain. '),
        ),
      ]),
      ActionType: v.intersect([
        ScheduledAutoTuneActionTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies Auto-Tune action type. Valid values are JVM_HEAP_SIZE_TUNING and JVM_YOUNG_GEN_TUNING. ',
          ),
        ),
      ]),
      Action: v.intersect([
        ScheduledAutoTuneDescriptionSchema,
        v.pipe(v.any(), v.description('Specifies Auto-Tune action description. ')),
      ]),
      Severity: v.intersect([
        ScheduledAutoTuneSeverityTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies Auto-Tune action severity. Valid values are LOW, MEDIUM and HIGH. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies details of the scheduled Auto-Tune action. See the <a href="https://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/auto-tune.html" target="_blank">Developer Guide</a> for more information. ',
  ),
)

export type ScheduledAutoTuneDetails = v.InferOutput<typeof ScheduledAutoTuneDetailsSchema>

export const AutoTuneDetailsSchema = v.pipe(
  v.partial(v.object({ ScheduledAutoTuneDetails: ScheduledAutoTuneDetailsSchema })),
  v.description(
    'Specifies details of the Auto-Tune action. See the <a href="https://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/auto-tune.html" target="_blank">Developer Guide</a> for more information. ',
  ),
)

export type AutoTuneDetails = v.InferOutput<typeof AutoTuneDetailsSchema>

export const AutoTuneSchema = v.pipe(
  v.partial(
    v.object({
      AutoTuneType: v.intersect([
        AutoTuneTypeSchema,
        v.pipe(
          v.any(),
          v.description('Specifies Auto-Tune type. Valid value is SCHEDULED_ACTION. '),
        ),
      ]),
      AutoTuneDetails: v.intersect([
        AutoTuneDetailsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies details of the Auto-Tune action. See the <a href="https://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/auto-tune.html" target="_blank">Developer Guide</a> for more information. ',
          ),
        ),
      ]),
    }),
  ),
  v.description('Specifies Auto-Tune type and Auto-Tune action details. '),
)

export type AutoTune = v.InferOutput<typeof AutoTuneSchema>

export const AutoTuneListSchema = v.array(AutoTuneSchema)

export type AutoTuneList = v.InferOutput<typeof AutoTuneListSchema>

export const NextTokenSchema = v.pipe(
  v.string(),
  v.description(
    ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
  ),
)

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const DescribeDomainAutoTunesResponseSchema = v.pipe(
  v.partial(
    v.object({
      AutoTunes: v.intersect([
        AutoTuneListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the list of setting adjustments that Auto-Tune has made to the domain. See the <a href="https://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/auto-tune.html" target="_blank">Developer Guide</a> for more information.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description('Specifies an identifier to allow retrieval of paginated results.'),
        ),
      ]),
    }),
  ),
  v.description(
    'The result of <code>DescribeDomainAutoTunes</code> request. See the <a href="https://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/auto-tune.html" target="_blank">Developer Guide</a> for more information. ',
  ),
)

export type DescribeDomainAutoTunesResponse = v.InferOutput<
  typeof DescribeDomainAutoTunesResponseSchema
>

export const UpdateTimestampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type UpdateTimestamp = v.InferOutput<typeof UpdateTimestampSchema>

export const OverallChangeStatusSchema = v.pipe(
  v.picklist(['PENDING', 'PROCESSING', 'COMPLETED', 'FAILED']),
  v.description('The overall status value of the domain configuration change.'),
)

export type OverallChangeStatus = v.InferOutput<typeof OverallChangeStatusSchema>

export const TotalNumberOfStagesSchema = v.pipe(v.number(), v.integer())

export type TotalNumberOfStages = v.InferOutput<typeof TotalNumberOfStagesSchema>

export const ChangeProgressStageNameSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type ChangeProgressStageName = v.InferOutput<typeof ChangeProgressStageNameSchema>

export const ChangeProgressStageStatusSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type ChangeProgressStageStatus = v.InferOutput<typeof ChangeProgressStageStatusSchema>

export const DescriptionSchema = v.string()

export type Description = v.InferOutput<typeof DescriptionSchema>

export const ChangeProgressStageSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        ChangeProgressStageNameSchema,
        v.pipe(v.any(), v.description('The name of the specific progress stage.')),
      ]),
      Status: v.intersect([
        ChangeProgressStageStatusSchema,
        v.pipe(v.any(), v.description('The overall status of a specific progress stage.')),
      ]),
      Description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('The description of the progress stage.')),
      ]),
      LastUpdated: v.intersect([
        LastUpdatedSchema,
        v.pipe(v.any(), v.description('The last updated timestamp of the progress stage.')),
      ]),
    }),
  ),
  v.description('A progress stage details of a specific domain configuration change.'),
)

export type ChangeProgressStage = v.InferOutput<typeof ChangeProgressStageSchema>

export const ChangeProgressStageListSchema = v.pipe(
  v.array(ChangeProgressStageSchema),
  v.description('The list of progress stages of a specific domain configuration change.'),
)

export type ChangeProgressStageList = v.InferOutput<typeof ChangeProgressStageListSchema>

export const ChangeProgressStatusDetailsSchema = v.pipe(
  v.partial(
    v.object({
      ChangeId: v.intersect([
        GUIDSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique change identifier associated with a specific domain configuration change.',
          ),
        ),
      ]),
      StartTime: v.intersect([
        UpdateTimestampSchema,
        v.pipe(
          v.any(),
          v.description('The time at which the configuration change is made on the domain.'),
        ),
      ]),
      Status: v.intersect([
        OverallChangeStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The overall status of the domain configuration change. This field can take the following values: <code>PENDING</code>, <code>PROCESSING</code>, <code>COMPLETED</code> and <code>FAILED</code>',
          ),
        ),
      ]),
      PendingProperties: v.intersect([
        StringListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The list of properties involved in the domain configuration change that are still in pending.',
          ),
        ),
      ]),
      CompletedProperties: v.intersect([
        StringListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The list of properties involved in the domain configuration change that are completed.',
          ),
        ),
      ]),
      TotalNumberOfStages: v.intersect([
        TotalNumberOfStagesSchema,
        v.pipe(
          v.any(),
          v.description('The total number of stages required for the configuration change.'),
        ),
      ]),
      ChangeProgressStages: v.intersect([
        ChangeProgressStageListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The specific stages that the domain is going through to perform the configuration change.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The progress details of a specific domain configuration change.'),
)

export type ChangeProgressStatusDetails = v.InferOutput<typeof ChangeProgressStatusDetailsSchema>

export const DescribeDomainChangeProgressResponseSchema = v.pipe(
  v.partial(
    v.object({
      ChangeProgressStatus: v.intersect([
        ChangeProgressStatusDetailsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Progress information for the configuration change that is requested in the <code>DescribeDomainChangeProgress</code> request. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The result of a <code>DescribeDomainChangeProgress</code> request. Contains the progress information of the requested domain change. ',
  ),
)

export type DescribeDomainChangeProgressResponse = v.InferOutput<
  typeof DescribeDomainChangeProgressResponseSchema
>

export const DescribeElasticsearchDomainResponseSchema = v.pipe(
  v.object({
    DomainStatus: v.intersect([
      ElasticsearchDomainStatusSchema,
      v.pipe(v.any(), v.description('The current status of the Elasticsearch domain.')),
    ]),
  }),
  v.description(
    'The result of a <code>DescribeElasticsearchDomain</code> request. Contains the status of the domain specified in the request.',
  ),
)

export type DescribeElasticsearchDomainResponse = v.InferOutput<
  typeof DescribeElasticsearchDomainResponseSchema
>

export const UIntValueSchema = v.pipe(v.number(), v.integer(), v.minValue(0))

export type UIntValue = v.InferOutput<typeof UIntValueSchema>

export const OptionStateSchema = v.pipe(
  v.picklist(['RequiresIndexDocuments', 'Processing', 'Active']),
  v.description(
    '<p>The state of a requested change. One of the following:</p> <ul> <li>Processing: The request change is still in-process.</li> <li>Active: The request change is processed and deployed to the Elasticsearch domain.</li> </ul>',
  ),
)

export type OptionState = v.InferOutput<typeof OptionStateSchema>

export const OptionStatusSchema = v.pipe(
  v.object({
    CreationDate: v.intersect([
      UpdateTimestampSchema,
      v.pipe(v.any(), v.description('Timestamp which tells the creation date for the entity.')),
    ]),
    UpdateDate: v.intersect([
      UpdateTimestampSchema,
      v.pipe(v.any(), v.description('Timestamp which tells the last updated time for the entity.')),
    ]),
    UpdateVersion: v.optional(
      v.intersect([
        UIntValueSchema,
        v.pipe(v.any(), v.description('Specifies the latest version for the entity.')),
      ]),
    ),
    State: v.intersect([
      OptionStateSchema,
      v.pipe(
        v.any(),
        v.description('Provides the <code>OptionState</code> for the Elasticsearch domain.'),
      ),
    ]),
    PendingDeletion: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Indicates whether the Elasticsearch domain is being deleted.'),
        ),
      ]),
    ),
  }),
  v.description('Provides the current status of the entity.'),
)

export type OptionStatus = v.InferOutput<typeof OptionStatusSchema>

export const ElasticsearchVersionStatusSchema = v.pipe(
  v.object({
    Options: v.intersect([
      ElasticsearchVersionStringSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Specifies the Elasticsearch version for the specified Elasticsearch domain.',
        ),
      ),
    ]),
    Status: v.intersect([
      OptionStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Specifies the status of the Elasticsearch version options for the specified Elasticsearch domain.',
        ),
      ),
    ]),
  }),
  v.description(
    ' Status of the Elasticsearch version options for the specified Elasticsearch domain.',
  ),
)

export type ElasticsearchVersionStatus = v.InferOutput<typeof ElasticsearchVersionStatusSchema>

export const ElasticsearchClusterConfigStatusSchema = v.pipe(
  v.object({
    Options: v.intersect([
      ElasticsearchClusterConfigSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Specifies the cluster configuration for the specified Elasticsearch domain.',
        ),
      ),
    ]),
    Status: v.intersect([
      OptionStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Specifies the status of the configuration for the specified Elasticsearch domain.',
        ),
      ),
    ]),
  }),
  v.description(' Specifies the configuration status for the specified Elasticsearch domain.'),
)

export type ElasticsearchClusterConfigStatus = v.InferOutput<
  typeof ElasticsearchClusterConfigStatusSchema
>

export const EBSOptionsStatusSchema = v.pipe(
  v.object({
    Options: v.intersect([
      EBSOptionsSchema,
      v.pipe(
        v.any(),
        v.description(' Specifies the EBS options for the specified Elasticsearch domain.'),
      ),
    ]),
    Status: v.intersect([
      OptionStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Specifies the status of the EBS options for the specified Elasticsearch domain.',
        ),
      ),
    ]),
  }),
  v.description(' Status of the EBS options for the specified Elasticsearch domain.'),
)

export type EBSOptionsStatus = v.InferOutput<typeof EBSOptionsStatusSchema>

export const AccessPoliciesStatusSchema = v.pipe(
  v.object({
    Options: v.intersect([
      PolicyDocumentSchema,
      v.pipe(
        v.any(),
        v.description(
          'The access policy configured for the Elasticsearch domain. Access policies may be resource-based, IP-based, or IAM-based. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-access-policies" target="_blank"> Configuring Access Policies</a>for more information.',
        ),
      ),
    ]),
    Status: v.intersect([
      OptionStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          "The status of the access policy for the Elasticsearch domain. See <code>OptionStatus</code> for the status information that's included. ",
        ),
      ),
    ]),
  }),
  v.description(
    "The configured access rules for the domain's document and search endpoints, and the current status of those rules.",
  ),
)

export type AccessPoliciesStatus = v.InferOutput<typeof AccessPoliciesStatusSchema>

export const SnapshotOptionsStatusSchema = v.pipe(
  v.object({
    Options: v.intersect([
      SnapshotOptionsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the daily snapshot options specified for the Elasticsearch domain.',
        ),
      ),
    ]),
    Status: v.intersect([
      OptionStatusSchema,
      v.pipe(v.any(), v.description('Specifies the status of a daily automated snapshot.')),
    ]),
  }),
  v.description('Status of a daily automated snapshot.'),
)

export type SnapshotOptionsStatus = v.InferOutput<typeof SnapshotOptionsStatusSchema>

export const VPCDerivedInfoStatusSchema = v.pipe(
  v.object({
    Options: v.intersect([
      VPCDerivedInfoSchema,
      v.pipe(
        v.any(),
        v.description(' Specifies the VPC options for the specified Elasticsearch domain.'),
      ),
    ]),
    Status: v.intersect([
      OptionStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Specifies the status of the VPC options for the specified Elasticsearch domain.',
        ),
      ),
    ]),
  }),
  v.description(' Status of the VPC options for the specified Elasticsearch domain.'),
)

export type VPCDerivedInfoStatus = v.InferOutput<typeof VPCDerivedInfoStatusSchema>

export const CognitoOptionsStatusSchema = v.pipe(
  v.object({
    Options: v.intersect([
      CognitoOptionsSchema,
      v.pipe(
        v.any(),
        v.description('Specifies the Cognito options for the specified Elasticsearch domain.'),
      ),
    ]),
    Status: v.intersect([
      OptionStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the status of the Cognito options for the specified Elasticsearch domain.',
        ),
      ),
    ]),
  }),
  v.description('Status of the Cognito options for the specified Elasticsearch domain.'),
)

export type CognitoOptionsStatus = v.InferOutput<typeof CognitoOptionsStatusSchema>

export const EncryptionAtRestOptionsStatusSchema = v.pipe(
  v.object({
    Options: v.intersect([
      EncryptionAtRestOptionsSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Specifies the Encryption At Rest options for the specified Elasticsearch domain.',
        ),
      ),
    ]),
    Status: v.intersect([
      OptionStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Specifies the status of the Encryption At Rest options for the specified Elasticsearch domain.',
        ),
      ),
    ]),
  }),
  v.description(
    ' Status of the Encryption At Rest options for the specified Elasticsearch domain.',
  ),
)

export type EncryptionAtRestOptionsStatus = v.InferOutput<
  typeof EncryptionAtRestOptionsStatusSchema
>

export const NodeToNodeEncryptionOptionsStatusSchema = v.pipe(
  v.object({
    Options: v.intersect([
      NodeToNodeEncryptionOptionsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the node-to-node encryption options for the specified Elasticsearch domain.',
        ),
      ),
    ]),
    Status: v.intersect([
      OptionStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the status of the node-to-node encryption options for the specified Elasticsearch domain.',
        ),
      ),
    ]),
  }),
  v.description(
    'Status of the node-to-node encryption options for the specified Elasticsearch domain.',
  ),
)

export type NodeToNodeEncryptionOptionsStatus = v.InferOutput<
  typeof NodeToNodeEncryptionOptionsStatusSchema
>

export const AdvancedOptionsStatusSchema = v.pipe(
  v.object({
    Options: v.intersect([
      AdvancedOptionsSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Specifies the status of advanced options for the specified Elasticsearch domain.',
        ),
      ),
    ]),
    Status: v.intersect([
      OptionStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Specifies the status of <code>OptionStatus</code> for advanced options for the specified Elasticsearch domain.',
        ),
      ),
    ]),
  }),
  v.description(
    '<p> Status of the advanced options for the specified Elasticsearch domain. Currently, the following advanced options are available:</p> <ul> <li>Option to allow references to indices in an HTTP request body. Must be <code>false</code> when configuring access to individual sub-resources. By default, the value is <code>true</code>. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-advanced-options" target="_blank">Configuration Advanced Options</a> for more information.</li> <li>Option to specify the percentage of heap space that is allocated to field data. By default, this setting is unbounded.</li> </ul> <p>For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-advanced-options">Configuring Advanced Options</a>.</p>',
  ),
)

export type AdvancedOptionsStatus = v.InferOutput<typeof AdvancedOptionsStatusSchema>

export const LogPublishingOptionsStatusSchema = v.pipe(
  v.partial(
    v.object({
      Options: v.intersect([
        LogPublishingOptionsSchema,
        v.pipe(
          v.any(),
          v.description('The log publishing options configured for the Elasticsearch domain.'),
        ),
      ]),
      Status: v.intersect([
        OptionStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            "The status of the log publishing options for the Elasticsearch domain. See <code>OptionStatus</code> for the status information that's included. ",
          ),
        ),
      ]),
    }),
  ),
  v.description('The configured log publishing options for the domain and their current status.'),
)

export type LogPublishingOptionsStatus = v.InferOutput<typeof LogPublishingOptionsStatusSchema>

export const DomainEndpointOptionsStatusSchema = v.pipe(
  v.object({
    Options: v.intersect([
      DomainEndpointOptionsSchema,
      v.pipe(v.any(), v.description('Options to configure endpoint for the Elasticsearch domain.')),
    ]),
    Status: v.intersect([
      OptionStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          "The status of the endpoint options for the Elasticsearch domain. See <code>OptionStatus</code> for the status information that's included. ",
        ),
      ),
    ]),
  }),
  v.description('The configured endpoint options for the domain and their current status.'),
)

export type DomainEndpointOptionsStatus = v.InferOutput<typeof DomainEndpointOptionsStatusSchema>

export const AdvancedSecurityOptionsStatusSchema = v.pipe(
  v.object({
    Options: v.intersect([
      AdvancedSecurityOptionsSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Specifies advanced security options for the specified Elasticsearch domain.',
        ),
      ),
    ]),
    Status: v.intersect([
      OptionStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Status of the advanced security options for the specified Elasticsearch domain.',
        ),
      ),
    ]),
  }),
  v.description(
    ' Specifies the status of advanced security options for the specified Elasticsearch domain.',
  ),
)

export type AdvancedSecurityOptionsStatus = v.InferOutput<
  typeof AdvancedSecurityOptionsStatusSchema
>

export const RollbackOnDisableSchema = v.pipe(
  v.picklist(['NO_ROLLBACK', 'DEFAULT_ROLLBACK']),
  v.description(
    'Specifies the rollback state while disabling Auto-Tune for the domain. Valid values are NO_ROLLBACK, DEFAULT_ROLLBACK.',
  ),
)

export type RollbackOnDisable = v.InferOutput<typeof RollbackOnDisableSchema>

export const AutoTuneOptionsSchema = v.pipe(
  v.partial(
    v.object({
      DesiredState: v.intersect([
        AutoTuneDesiredStateSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the Auto-Tune desired state. Valid values are ENABLED, DISABLED. ',
          ),
        ),
      ]),
      RollbackOnDisable: v.intersect([
        RollbackOnDisableSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the rollback state while disabling Auto-Tune for the domain. Valid values are NO_ROLLBACK, DEFAULT_ROLLBACK. ',
          ),
        ),
      ]),
      MaintenanceSchedules: v.intersect([
        AutoTuneMaintenanceScheduleListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies list of maitenance schedules. See the <a href="https://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/auto-tune.html" target="_blank">Developer Guide</a> for more information.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies the Auto-Tune options: the Auto-Tune desired state for the domain, rollback state when disabling Auto-Tune options and list of maintenance schedules.',
  ),
)

export type AutoTuneOptions = v.InferOutput<typeof AutoTuneOptionsSchema>

export const AutoTuneStatusSchema = v.pipe(
  v.object({
    CreationDate: v.intersect([
      UpdateTimestampSchema,
      v.pipe(v.any(), v.description('Timestamp which tells Auto-Tune options creation date .')),
    ]),
    UpdateDate: v.intersect([
      UpdateTimestampSchema,
      v.pipe(v.any(), v.description('Timestamp which tells Auto-Tune options last updated time.')),
    ]),
    UpdateVersion: v.optional(
      v.intersect([
        UIntValueSchema,
        v.pipe(v.any(), v.description('Specifies the Auto-Tune options latest version.')),
      ]),
    ),
    State: v.intersect([
      AutoTuneStateSchema,
      v.pipe(
        v.any(),
        v.description('Specifies the <code>AutoTuneState</code> for the Elasticsearch domain.'),
      ),
    ]),
    ErrorMessage: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the error message while enabling or disabling the Auto-Tune options.',
          ),
        ),
      ]),
    ),
    PendingDeletion: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Indicates whether the Elasticsearch domain is being deleted.'),
        ),
      ]),
    ),
  }),
  v.description('Provides the current status of the Auto-Tune options. '),
)

export type AutoTuneStatus = v.InferOutput<typeof AutoTuneStatusSchema>

export const AutoTuneOptionsStatusSchema = v.pipe(
  v.partial(
    v.object({
      Options: v.intersect([
        AutoTuneOptionsSchema,
        v.pipe(
          v.any(),
          v.description(' Specifies Auto-Tune options for the specified Elasticsearch domain.'),
        ),
      ]),
      Status: v.intersect([
        AutoTuneStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Specifies Status of the Auto-Tune options for the specified Elasticsearch domain.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    ' Specifies the status of Auto-Tune options for the specified Elasticsearch domain.',
  ),
)

export type AutoTuneOptionsStatus = v.InferOutput<typeof AutoTuneOptionsStatusSchema>

export const ElasticsearchDomainConfigSchema = v.pipe(
  v.partial(
    v.object({
      ElasticsearchVersion: v.intersect([
        ElasticsearchVersionStatusSchema,
        v.pipe(
          v.any(),
          v.description('String of format X.Y to specify version for the Elasticsearch domain.'),
        ),
      ]),
      ElasticsearchClusterConfig: v.intersect([
        ElasticsearchClusterConfigStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the <code>ElasticsearchClusterConfig</code> for the Elasticsearch domain.',
          ),
        ),
      ]),
      EBSOptions: v.intersect([
        EBSOptionsStatusSchema,
        v.pipe(
          v.any(),
          v.description('Specifies the <code>EBSOptions</code> for the Elasticsearch domain.'),
        ),
      ]),
      AccessPolicies: v.intersect([
        AccessPoliciesStatusSchema,
        v.pipe(v.any(), v.description('IAM access policy as a JSON-formatted string.')),
      ]),
      SnapshotOptions: v.intersect([
        SnapshotOptionsStatusSchema,
        v.pipe(
          v.any(),
          v.description('Specifies the <code>SnapshotOptions</code> for the Elasticsearch domain.'),
        ),
      ]),
      VPCOptions: v.intersect([
        VPCDerivedInfoStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>VPCOptions</code> for the specified domain. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-vpc.html" target="_blank">VPC Endpoints for Amazon Elasticsearch Service Domains</a>.',
          ),
        ),
      ]),
      CognitoOptions: v.intersect([
        CognitoOptionsStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>CognitoOptions</code> for the specified domain. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-cognito-auth.html" target="_blank">Amazon Cognito Authentication for Kibana</a>.',
          ),
        ),
      ]),
      EncryptionAtRestOptions: v.intersect([
        EncryptionAtRestOptionsStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the <code>EncryptionAtRestOptions</code> for the Elasticsearch domain.',
          ),
        ),
      ]),
      NodeToNodeEncryptionOptions: v.intersect([
        NodeToNodeEncryptionOptionsStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the <code>NodeToNodeEncryptionOptions</code> for the Elasticsearch domain.',
          ),
        ),
      ]),
      AdvancedOptions: v.intersect([
        AdvancedOptionsStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the <code>AdvancedOptions</code> for the domain. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-advanced-options" target="_blank">Configuring Advanced Options</a> for more information.',
          ),
        ),
      ]),
      LogPublishingOptions: v.intersect([
        LogPublishingOptionsStatusSchema,
        v.pipe(v.any(), v.description('Log publishing options for the given domain.')),
      ]),
      DomainEndpointOptions: v.intersect([
        DomainEndpointOptionsStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the <code>DomainEndpointOptions</code> for the Elasticsearch domain.',
          ),
        ),
      ]),
      AdvancedSecurityOptions: v.intersect([
        AdvancedSecurityOptionsStatusSchema,
        v.pipe(
          v.any(),
          v.description('Specifies <code>AdvancedSecurityOptions</code> for the domain. '),
        ),
      ]),
      AutoTuneOptions: v.intersect([
        AutoTuneOptionsStatusSchema,
        v.pipe(v.any(), v.description('Specifies <code>AutoTuneOptions</code> for the domain. ')),
      ]),
      ChangeProgressDetails: v.intersect([
        ChangeProgressDetailsSchema,
        v.pipe(
          v.any(),
          v.description('Specifies change details of the domain configuration change.'),
        ),
      ]),
    }),
  ),
  v.description('The configuration of an Elasticsearch domain.'),
)

export type ElasticsearchDomainConfig = v.InferOutput<typeof ElasticsearchDomainConfigSchema>

export const DescribeElasticsearchDomainConfigResponseSchema = v.pipe(
  v.object({
    DomainConfig: v.intersect([
      ElasticsearchDomainConfigSchema,
      v.pipe(
        v.any(),
        v.description(
          'The configuration information of the domain requested in the <code>DescribeElasticsearchDomainConfig</code> request.',
        ),
      ),
    ]),
  }),
  v.description(
    'The result of a <code>DescribeElasticsearchDomainConfig</code> request. Contains the configuration information of the requested domain.',
  ),
)

export type DescribeElasticsearchDomainConfigResponse = v.InferOutput<
  typeof DescribeElasticsearchDomainConfigResponseSchema
>

export const ElasticsearchDomainStatusListSchema = v.pipe(
  v.array(ElasticsearchDomainStatusSchema),
  v.description('A list that contains the status of each requested Elasticsearch domain.'),
)

export type ElasticsearchDomainStatusList = v.InferOutput<
  typeof ElasticsearchDomainStatusListSchema
>

export const DescribeElasticsearchDomainsResponseSchema = v.pipe(
  v.object({
    DomainStatusList: v.intersect([
      ElasticsearchDomainStatusListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The status of the domains requested in the <code>DescribeElasticsearchDomains</code> request.',
        ),
      ),
    ]),
  }),
  v.description(
    'The result of a <code>DescribeElasticsearchDomains</code> request. Contains the status of the specified domains or all domains owned by the account.',
  ),
)

export type DescribeElasticsearchDomainsResponse = v.InferOutput<
  typeof DescribeElasticsearchDomainsResponseSchema
>

export const StorageTypeNameSchema = v.pipe(
  v.string(),
  v.description(
    ' Type of the storage. List of available storage options: <ol> <li>instance</li> Inbuilt storage available for the given Instance <li>ebs</li> Elastic block storage that would be attached to the given Instance </ol> ',
  ),
)

export type StorageTypeName = v.InferOutput<typeof StorageTypeNameSchema>

export const StorageSubTypeNameSchema = v.pipe(
  v.string(),
  v.description(
    ' SubType of the given storage type. List of available sub-storage options: For "instance" storageType we wont have any storageSubType, in case of "ebs" storageType we will have following valid storageSubTypes <ol> <li>standard</li> <li>gp2</li> <li>gp3</li> <li>io1</li> </ol> Refer <code><a>VolumeType</a></code> for more information regarding above EBS storage options. ',
  ),
)

export type StorageSubTypeName = v.InferOutput<typeof StorageSubTypeNameSchema>

export const LimitNameSchema = v.string()

export type LimitName = v.InferOutput<typeof LimitNameSchema>

export const LimitValueSchema = v.string()

export type LimitValue = v.InferOutput<typeof LimitValueSchema>

export const LimitValueListSchema = v.array(LimitValueSchema)

export type LimitValueList = v.InferOutput<typeof LimitValueListSchema>

export const StorageTypeLimitSchema = v.pipe(
  v.partial(
    v.object({
      LimitName: v.intersect([
        LimitNameSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Name of storage limits that are applicable for given storage type. If <code> <a>StorageType</a> </code> is ebs, following storage options are applicable <ol> <li>MinimumVolumeSize</li> Minimum amount of volume size that is applicable for given storage type.It can be empty if it is not applicable. <li>MaximumVolumeSize</li> Maximum amount of volume size that is applicable for given storage type.It can be empty if it is not applicable. <li>MaximumIops</li> Maximum amount of Iops that is applicable for given storage type.It can be empty if it is not applicable. <li>MinimumIops</li> Minimum amount of Iops that is applicable for given storage type.It can be empty if it is not applicable. <li>MaximumThroughput</li> Maximum amount of Throughput that is applicable for given storage type.It can be empty if it is not applicable. <li>MinimumThroughput</li> Minimum amount of Throughput that is applicable for given storage type.It can be empty if it is not applicable. </ol> ',
          ),
        ),
      ]),
      LimitValues: v.intersect([
        LimitValueListSchema,
        v.pipe(
          v.any(),
          v.description(' Values for the <code> <a>StorageTypeLimit$LimitName</a> </code> . '),
        ),
      ]),
    }),
  ),
  v.description('Limits that are applicable for given storage type. '),
)

export type StorageTypeLimit = v.InferOutput<typeof StorageTypeLimitSchema>

export const StorageTypeLimitListSchema = v.array(StorageTypeLimitSchema)

export type StorageTypeLimitList = v.InferOutput<typeof StorageTypeLimitListSchema>

export const StorageTypeSchema = v.pipe(
  v.partial(
    v.object({
      StorageTypeName: StorageTypeNameSchema,
      StorageSubTypeName: StorageSubTypeNameSchema,
      StorageTypeLimits: v.intersect([
        StorageTypeLimitListSchema,
        v.pipe(
          v.any(),
          v.description('List of limits that are applicable for given storage type. '),
        ),
      ]),
    }),
  ),
  v.description(
    'StorageTypes represents the list of storage related types and their attributes that are available for given InstanceType. ',
  ),
)

export type StorageType = v.InferOutput<typeof StorageTypeSchema>

export const StorageTypeListSchema = v.array(StorageTypeSchema)

export type StorageTypeList = v.InferOutput<typeof StorageTypeListSchema>

export const MinimumInstanceCountSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.description(' Minimum number of Instances that can be instantiated for given InstanceType. '),
)

export type MinimumInstanceCount = v.InferOutput<typeof MinimumInstanceCountSchema>

export const MaximumInstanceCountSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.description(' Maximum number of Instances that can be instantiated for given InstanceType. '),
)

export type MaximumInstanceCount = v.InferOutput<typeof MaximumInstanceCountSchema>

export const InstanceCountLimitsSchema = v.pipe(
  v.partial(
    v.object({
      MinimumInstanceCount: MinimumInstanceCountSchema,
      MaximumInstanceCount: MaximumInstanceCountSchema,
    }),
  ),
  v.description(
    ' InstanceCountLimits represents the limits on number of instances that be created in Amazon Elasticsearch for given InstanceType. ',
  ),
)

export type InstanceCountLimits = v.InferOutput<typeof InstanceCountLimitsSchema>

export const InstanceLimitsSchema = v.pipe(
  v.partial(v.object({ InstanceCountLimits: InstanceCountLimitsSchema })),
  v.description(
    'InstanceLimits represents the list of instance related attributes that are available for given InstanceType. ',
  ),
)

export type InstanceLimits = v.InferOutput<typeof InstanceLimitsSchema>

export const AdditionalLimitSchema = v.pipe(
  v.partial(
    v.object({
      LimitName: v.intersect([
        LimitNameSchema,
        v.pipe(
          v.any(),
          v.description(
            " Name of Additional Limit is specific to a given InstanceType and for each of it's <code> <a>InstanceRole</a> </code> etc. <br/> Attributes and their details: <br/> <ul> <li>MaximumNumberOfDataNodesSupported</li> This attribute will be present in Master node only to specify how much data nodes upto which given <code> <a>ESPartitionInstanceType</a> </code> can support as master node. <li>MaximumNumberOfDataNodesWithoutMasterNode</li> This attribute will be present in Data node only to specify how much data nodes of given <code> <a>ESPartitionInstanceType</a> </code> upto which you don't need any master nodes to govern them. </ul> ",
          ),
        ),
      ]),
      LimitValues: v.intersect([
        LimitValueListSchema,
        v.pipe(
          v.any(),
          v.description(' Value for given <code> <a>AdditionalLimit$LimitName</a> </code> . '),
        ),
      ]),
    }),
  ),
  v.description(
    " List of limits that are specific to a given InstanceType and for each of it's <code> <a>InstanceRole</a> </code> . ",
  ),
)

export type AdditionalLimit = v.InferOutput<typeof AdditionalLimitSchema>

export const AdditionalLimitListSchema = v.array(AdditionalLimitSchema)

export type AdditionalLimitList = v.InferOutput<typeof AdditionalLimitListSchema>

export const LimitsSchema = v.pipe(
  v.partial(
    v.object({
      StorageTypes: v.intersect([
        StorageTypeListSchema,
        v.pipe(
          v.any(),
          v.description(
            'StorageType represents the list of storage related types and attributes that are available for given InstanceType. ',
          ),
        ),
      ]),
      InstanceLimits: InstanceLimitsSchema,
      AdditionalLimits: v.intersect([
        AdditionalLimitListSchema,
        v.pipe(
          v.any(),
          v.description(
            " List of additional limits that are specific to a given InstanceType and for each of it's <code> <a>InstanceRole</a> </code> . ",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    " Limits for given InstanceType and for each of it's role. <br/> Limits contains following <code> <a>StorageTypes,</a> </code> <code> <a>InstanceLimits</a> </code> and <code> <a>AdditionalLimits</a> </code> ",
  ),
)

export type Limits = v.InferOutput<typeof LimitsSchema>

export const LimitsByRoleSchema = v.pipe(
  v.record(v.string(), LimitsSchema),
  v.description(
    ' Map of Role of the Instance and Limits that are applicable. Role performed by given Instance in Elasticsearch can be one of the following: <ul> <li>data: If the given InstanceType is used as data node</li> <li>master: If the given InstanceType is used as master node</li> <li>ultra_warm: If the given InstanceType is used as warm node</li> </ul> ',
  ),
)

export type LimitsByRole = v.InferOutput<typeof LimitsByRoleSchema>

export const DescribeElasticsearchInstanceTypeLimitsResponseSchema = v.pipe(
  v.partial(v.object({ LimitsByRole: LimitsByRoleSchema })),
  v.description(
    ' Container for the parameters received from <code> <a>DescribeElasticsearchInstanceTypeLimits</a> </code> operation. ',
  ),
)

export type DescribeElasticsearchInstanceTypeLimitsResponse = v.InferOutput<
  typeof DescribeElasticsearchInstanceTypeLimitsResponseSchema
>

export const InboundCrossClusterSearchConnectionsSchema = v.array(
  InboundCrossClusterSearchConnectionSchema,
)

export type InboundCrossClusterSearchConnections = v.InferOutput<
  typeof InboundCrossClusterSearchConnectionsSchema
>

export const DescribeInboundCrossClusterSearchConnectionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      CrossClusterSearchConnections: v.intersect([
        InboundCrossClusterSearchConnectionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Consists of list of <code><a>InboundCrossClusterSearchConnection</a></code> matching the specified filter criteria.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If more results are available and NextToken is present, make the next request to the same API with the received NextToken to paginate the remaining results. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The result of a <code><a>DescribeInboundCrossClusterSearchConnections</a></code> request. Contains the list of connections matching the filter criteria.',
  ),
)

export type DescribeInboundCrossClusterSearchConnectionsResponse = v.InferOutput<
  typeof DescribeInboundCrossClusterSearchConnectionsResponseSchema
>

export const NonEmptyStringSchema = v.pipe(v.string(), v.minCodePoints(1))

export type NonEmptyString = v.InferOutput<typeof NonEmptyStringSchema>

export const ValueStringListSchema = v.pipe(v.array(NonEmptyStringSchema), v.minLength(1))

export type ValueStringList = v.InferOutput<typeof ValueStringListSchema>

export const FilterSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description(' Specifies the name of the filter. ')),
      ]),
      Values: v.intersect([
        ValueStringListSchema,
        v.pipe(v.any(), v.description(' Contains one or more values for the filter. ')),
      ]),
    }),
  ),
  v.description(
    ' A filter used to limit results when describing inbound or outbound cross-cluster search connections. Multiple values can be specified per filter. A cross-cluster search connection must match at least one of the specified values for it to be returned from an operation. ',
  ),
)

export type Filter = v.InferOutput<typeof FilterSchema>

export const InvalidPaginationTokenExceptionSchema = v.any()

export type InvalidPaginationTokenException = v.InferOutput<
  typeof InvalidPaginationTokenExceptionSchema
>

export const OutboundCrossClusterSearchConnectionsSchema = v.array(
  OutboundCrossClusterSearchConnectionSchema,
)

export type OutboundCrossClusterSearchConnections = v.InferOutput<
  typeof OutboundCrossClusterSearchConnectionsSchema
>

export const DescribeOutboundCrossClusterSearchConnectionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      CrossClusterSearchConnections: v.intersect([
        OutboundCrossClusterSearchConnectionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Consists of list of <code><a>OutboundCrossClusterSearchConnection</a></code> matching the specified filter criteria.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If more results are available and NextToken is present, make the next request to the same API with the received NextToken to paginate the remaining results. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The result of a <code><a>DescribeOutboundCrossClusterSearchConnections</a></code> request. Contains the list of connections matching the filter criteria.',
  ),
)

export type DescribeOutboundCrossClusterSearchConnectionsResponse = v.InferOutput<
  typeof DescribeOutboundCrossClusterSearchConnectionsResponseSchema
>

export const PackageDetailsListSchema = v.array(PackageDetailsSchema)

export type PackageDetailsList = v.InferOutput<typeof PackageDetailsListSchema>

export const DescribePackagesResponseSchema = v.pipe(
  v.partial(
    v.object({
      PackageDetailsList: v.intersect([
        PackageDetailsListSchema,
        v.pipe(v.any(), v.description('List of <code>PackageDetails</code> objects.')),
      ]),
      NextToken: StringSchema,
    }),
  ),
  v.description(
    ' Container for response returned by <code> <a>DescribePackages</a> </code> operation. ',
  ),
)

export type DescribePackagesResponse = v.InferOutput<typeof DescribePackagesResponseSchema>

export const DescribePackagesFilterNameSchema = v.picklist([
  'PackageID',
  'PackageName',
  'PackageStatus',
])

export type DescribePackagesFilterName = v.InferOutput<typeof DescribePackagesFilterNameSchema>

export const DescribePackagesFilterValueSchema = v.pipe(
  v.string(),
  v.regex(/^[0-9a-zA-Z\*\.\\/\?-]*$/),
)

export type DescribePackagesFilterValue = v.InferOutput<typeof DescribePackagesFilterValueSchema>

export const DescribePackagesFilterValuesSchema = v.array(DescribePackagesFilterValueSchema)

export type DescribePackagesFilterValues = v.InferOutput<typeof DescribePackagesFilterValuesSchema>

export const DescribePackagesFilterSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        DescribePackagesFilterNameSchema,
        v.pipe(v.any(), v.description('Any field from <code>PackageDetails</code>.')),
      ]),
      Value: v.intersect([
        DescribePackagesFilterValuesSchema,
        v.pipe(v.any(), v.description('A list of values for the specified field.')),
      ]),
    }),
  ),
  v.description('Filter to apply in <code>DescribePackage</code> response.'),
)

export type DescribePackagesFilter = v.InferOutput<typeof DescribePackagesFilterSchema>

export const IntegerSchema = v.pipe(v.number(), v.integer())

export type Integer = v.InferOutput<typeof IntegerSchema>

export const DoubleSchema = v.number()

export type Double = v.InferOutput<typeof DoubleSchema>

export const ReservedElasticsearchInstancePaymentOptionSchema = v.picklist([
  'ALL_UPFRONT',
  'PARTIAL_UPFRONT',
  'NO_UPFRONT',
])

export type ReservedElasticsearchInstancePaymentOption = v.InferOutput<
  typeof ReservedElasticsearchInstancePaymentOptionSchema
>

export const RecurringChargeSchema = v.pipe(
  v.partial(
    v.object({
      RecurringChargeAmount: v.intersect([
        DoubleSchema,
        v.pipe(v.any(), v.description('The monetary amount of the recurring charge.')),
      ]),
      RecurringChargeFrequency: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The frequency of the recurring charge.')),
      ]),
    }),
  ),
  v.description(
    'Contains the specific price and frequency of a recurring charges for a reserved Elasticsearch instance, or for a reserved Elasticsearch instance offering.',
  ),
)

export type RecurringCharge = v.InferOutput<typeof RecurringChargeSchema>

export const RecurringChargeListSchema = v.array(RecurringChargeSchema)

export type RecurringChargeList = v.InferOutput<typeof RecurringChargeListSchema>

export const ReservedElasticsearchInstanceOfferingSchema = v.pipe(
  v.partial(
    v.object({
      ReservedElasticsearchInstanceOfferingId: v.intersect([
        GUIDSchema,
        v.pipe(v.any(), v.description('The Elasticsearch reserved instance offering identifier.')),
      ]),
      ElasticsearchInstanceType: v.intersect([
        ESPartitionInstanceTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Elasticsearch instance type offered by the reserved instance offering.',
          ),
        ),
      ]),
      Duration: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The duration, in seconds, for which the offering will reserve the Elasticsearch instance.',
          ),
        ),
      ]),
      FixedPrice: v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            'The upfront fixed charge you will pay to purchase the specific reserved Elasticsearch instance offering. ',
          ),
        ),
      ]),
      UsagePrice: v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            'The rate you are charged for each hour the domain that is using the offering is running.',
          ),
        ),
      ]),
      CurrencyCode: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The currency code for the reserved Elasticsearch instance offering.'),
        ),
      ]),
      PaymentOption: v.intersect([
        ReservedElasticsearchInstancePaymentOptionSchema,
        v.pipe(
          v.any(),
          v.description('Payment option for the reserved Elasticsearch instance offering'),
        ),
      ]),
      RecurringCharges: v.intersect([
        RecurringChargeListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The charge to your account regardless of whether you are creating any domains using the instance offering.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Details of a reserved Elasticsearch instance offering.'),
)

export type ReservedElasticsearchInstanceOffering = v.InferOutput<
  typeof ReservedElasticsearchInstanceOfferingSchema
>

export const ReservedElasticsearchInstanceOfferingListSchema = v.array(
  ReservedElasticsearchInstanceOfferingSchema,
)

export type ReservedElasticsearchInstanceOfferingList = v.InferOutput<
  typeof ReservedElasticsearchInstanceOfferingListSchema
>

export const DescribeReservedElasticsearchInstanceOfferingsResponseSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description('Provides an identifier to allow retrieval of paginated results.'),
        ),
      ]),
      ReservedElasticsearchInstanceOfferings: v.intersect([
        ReservedElasticsearchInstanceOfferingListSchema,
        v.pipe(v.any(), v.description('List of reserved Elasticsearch instance offerings')),
      ]),
    }),
  ),
  v.description(
    'Container for results from <code>DescribeReservedElasticsearchInstanceOfferings</code>',
  ),
)

export type DescribeReservedElasticsearchInstanceOfferingsResponse = v.InferOutput<
  typeof DescribeReservedElasticsearchInstanceOfferingsResponseSchema
>

export const ReservationTokenSchema = v.pipe(v.string(), v.minCodePoints(5), v.maxCodePoints(64))

export type ReservationToken = v.InferOutput<typeof ReservationTokenSchema>

export const ReservedElasticsearchInstanceSchema = v.pipe(
  v.partial(
    v.object({
      ReservationName: v.intersect([
        ReservationTokenSchema,
        v.pipe(
          v.any(),
          v.description('The customer-specified identifier to track this reservation.'),
        ),
      ]),
      ReservedElasticsearchInstanceId: v.intersect([
        GUIDSchema,
        v.pipe(v.any(), v.description('The unique identifier for the reservation.')),
      ]),
      ReservedElasticsearchInstanceOfferingId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The offering identifier.')),
      ]),
      ElasticsearchInstanceType: v.intersect([
        ESPartitionInstanceTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Elasticsearch instance type offered by the reserved instance offering.',
          ),
        ),
      ]),
      StartTime: v.intersect([
        UpdateTimestampSchema,
        v.pipe(v.any(), v.description('The time the reservation started.')),
      ]),
      Duration: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The duration, in seconds, for which the Elasticsearch instance is reserved.',
          ),
        ),
      ]),
      FixedPrice: v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            'The upfront fixed charge you will paid to purchase the specific reserved Elasticsearch instance offering. ',
          ),
        ),
      ]),
      UsagePrice: v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            'The rate you are charged for each hour for the domain that is using this reserved instance.',
          ),
        ),
      ]),
      CurrencyCode: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The currency code for the reserved Elasticsearch instance offering.'),
        ),
      ]),
      ElasticsearchInstanceCount: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description('The number of Elasticsearch instances that have been reserved.'),
        ),
      ]),
      State: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The state of the reserved Elasticsearch instance.')),
      ]),
      PaymentOption: v.intersect([
        ReservedElasticsearchInstancePaymentOptionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The payment option as defined in the reserved Elasticsearch instance offering.',
          ),
        ),
      ]),
      RecurringCharges: v.intersect([
        RecurringChargeListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The charge to your account regardless of whether you are creating any domains using the instance offering.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Details of a reserved Elasticsearch instance.'),
)

export type ReservedElasticsearchInstance = v.InferOutput<
  typeof ReservedElasticsearchInstanceSchema
>

export const ReservedElasticsearchInstanceListSchema = v.array(ReservedElasticsearchInstanceSchema)

export type ReservedElasticsearchInstanceList = v.InferOutput<
  typeof ReservedElasticsearchInstanceListSchema
>

export const DescribeReservedElasticsearchInstancesResponseSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('Provides an identifier to allow retrieval of paginated results.'),
        ),
      ]),
      ReservedElasticsearchInstances: v.intersect([
        ReservedElasticsearchInstanceListSchema,
        v.pipe(v.any(), v.description('List of reserved Elasticsearch instances.')),
      ]),
    }),
  ),
  v.description('Container for results from <code>DescribeReservedElasticsearchInstances</code>'),
)

export type DescribeReservedElasticsearchInstancesResponse = v.InferOutput<
  typeof DescribeReservedElasticsearchInstancesResponseSchema
>

export const VpcEndpointsSchema = v.array(VpcEndpointSchema)

export type VpcEndpoints = v.InferOutput<typeof VpcEndpointsSchema>

export const VpcEndpointErrorCodeSchema = v.pipe(
  v.picklist(['ENDPOINT_NOT_FOUND', 'SERVER_ERROR']),
  v.description(
    'Specifies the error code of the failure encountered while describing the VPC endpoint: <ul> <li>ENDPOINT_NOT_FOUND: Indicates that the requested VPC endpoint does not exist.</li> <li>SERVER_ERROR: Indicates the describe endpoint operation failed due to an internal server error.</li> </ul> ',
  ),
)

export type VpcEndpointErrorCode = v.InferOutput<typeof VpcEndpointErrorCodeSchema>

export const VpcEndpointErrorSchema = v.pipe(
  v.partial(
    v.object({
      VpcEndpointId: v.intersect([
        VpcEndpointIdSchema,
        v.pipe(v.any(), v.description('The unique identifier of the endpoint. ')),
      ]),
      ErrorCode: v.intersect([
        VpcEndpointErrorCodeSchema,
        v.pipe(v.any(), v.description('The code associated with the error.')),
      ]),
      ErrorMessage: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A message describing the error.')),
      ]),
    }),
  ),
  v.description(
    'Error information when attempting to describe an Amazon OpenSearch Service-managed VPC endpoint.',
  ),
)

export type VpcEndpointError = v.InferOutput<typeof VpcEndpointErrorSchema>

export const VpcEndpointErrorListSchema = v.array(VpcEndpointErrorSchema)

export type VpcEndpointErrorList = v.InferOutput<typeof VpcEndpointErrorListSchema>

export const DescribeVpcEndpointsResponseSchema = v.pipe(
  v.object({
    VpcEndpoints: v.intersect([
      VpcEndpointsSchema,
      v.pipe(v.any(), v.description('Information about each requested VPC endpoint.')),
    ]),
    VpcEndpointErrors: v.intersect([
      VpcEndpointErrorListSchema,
      v.pipe(v.any(), v.description('Any errors associated with the request.')),
    ]),
  }),
  v.description(
    'Container for response parameters to the <code><a>DescribeVpcEndpoints</a></code> operation. Returns a list containing configuration details and status of the VPC Endpoints as well as a list containing error responses of the endpoints that could not be described',
  ),
)

export type DescribeVpcEndpointsResponse = v.InferOutput<typeof DescribeVpcEndpointsResponseSchema>

export const DissociatePackageResponseSchema = v.pipe(
  v.partial(
    v.object({
      DomainPackageDetails: v.intersect([
        DomainPackageDetailsSchema,
        v.pipe(v.any(), v.description('<code>DomainPackageDetails</code>')),
      ]),
    }),
  ),
  v.description(
    ' Container for response returned by <code> <a>DissociatePackage</a> </code> operation. ',
  ),
)

export type DissociatePackageResponse = v.InferOutput<typeof DissociatePackageResponseSchema>

export const ElasticsearchVersionListSchema = v.pipe(
  v.array(ElasticsearchVersionStringSchema),
  v.description('List of supported elastic search versions. '),
)

export type ElasticsearchVersionList = v.InferOutput<typeof ElasticsearchVersionListSchema>

export const CompatibleVersionsMapSchema = v.pipe(
  v.partial(
    v.object({
      SourceVersion: v.intersect([
        ElasticsearchVersionStringSchema,
        v.pipe(
          v.any(),
          v.description('The current version of Elasticsearch on which a domain is.'),
        ),
      ]),
      TargetVersions: ElasticsearchVersionListSchema,
    }),
  ),
  v.description(
    ' A map from an <code> <a>ElasticsearchVersion</a> </code> to a list of compatible <code> <a>ElasticsearchVersion</a> </code> s to which the domain can be upgraded. ',
  ),
)

export type CompatibleVersionsMap = v.InferOutput<typeof CompatibleVersionsMapSchema>

export const CompatibleElasticsearchVersionsListSchema = v.array(CompatibleVersionsMapSchema)

export type CompatibleElasticsearchVersionsList = v.InferOutput<
  typeof CompatibleElasticsearchVersionsListSchema
>

export const GetCompatibleElasticsearchVersionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      CompatibleElasticsearchVersions: v.intersect([
        CompatibleElasticsearchVersionsListSchema,
        v.pipe(
          v.any(),
          v.description(
            ' A map of compatible Elasticsearch versions returned as part of the <code> <a>GetCompatibleElasticsearchVersions</a> </code> operation. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    ' Container for response returned by <code> <a>GetCompatibleElasticsearchVersions</a> </code> operation. ',
  ),
)

export type GetCompatibleElasticsearchVersionsResponse = v.InferOutput<
  typeof GetCompatibleElasticsearchVersionsResponseSchema
>

export const CommitMessageSchema = v.pipe(v.string(), v.maxCodePoints(160))

export type CommitMessage = v.InferOutput<typeof CommitMessageSchema>

export const PackageVersionHistorySchema = v.pipe(
  v.partial(
    v.object({
      PackageVersion: v.intersect([
        PackageVersionSchema,
        v.pipe(v.any(), v.description('Version of the package.')),
      ]),
      CommitMessage: v.intersect([
        CommitMessageSchema,
        v.pipe(v.any(), v.description('A message associated with the version.')),
      ]),
      CreatedAt: v.intersect([
        CreatedAtSchema,
        v.pipe(
          v.any(),
          v.description('Timestamp which tells creation time of the package version.'),
        ),
      ]),
    }),
  ),
  v.description('Details of a package version.'),
)

export type PackageVersionHistory = v.InferOutput<typeof PackageVersionHistorySchema>

export const PackageVersionHistoryListSchema = v.array(PackageVersionHistorySchema)

export type PackageVersionHistoryList = v.InferOutput<typeof PackageVersionHistoryListSchema>

export const GetPackageVersionHistoryResponseSchema = v.pipe(
  v.partial(
    v.object({
      PackageID: PackageIDSchema,
      PackageVersionHistoryList: v.intersect([
        PackageVersionHistoryListSchema,
        v.pipe(v.any(), v.description('List of <code>PackageVersionHistory</code> objects.')),
      ]),
      NextToken: StringSchema,
    }),
  ),
  v.description(
    ' Container for response returned by <code> <a>GetPackageVersionHistory</a> </code> operation. ',
  ),
)

export type GetPackageVersionHistoryResponse = v.InferOutput<
  typeof GetPackageVersionHistoryResponseSchema
>

export const UpgradeNameSchema = v.string()

export type UpgradeName = v.InferOutput<typeof UpgradeNameSchema>

export const StartTimestampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type StartTimestamp = v.InferOutput<typeof StartTimestampSchema>

export const UpgradeStatusSchema = v.picklist([
  'IN_PROGRESS',
  'SUCCEEDED',
  'SUCCEEDED_WITH_ISSUES',
  'FAILED',
])

export type UpgradeStatus = v.InferOutput<typeof UpgradeStatusSchema>

export const UpgradeStepSchema = v.picklist(['PRE_UPGRADE_CHECK', 'SNAPSHOT', 'UPGRADE'])

export type UpgradeStep = v.InferOutput<typeof UpgradeStepSchema>

export const IssueSchema = v.string()

export type Issue = v.InferOutput<typeof IssueSchema>

export const IssuesSchema = v.array(IssueSchema)

export type Issues = v.InferOutput<typeof IssuesSchema>

export const UpgradeStepItemSchema = v.pipe(
  v.partial(
    v.object({
      UpgradeStep: v.intersect([
        UpgradeStepSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Represents one of 3 steps that an Upgrade or Upgrade Eligibility Check does through: <ul> <li>PreUpgradeCheck</li> <li>Snapshot</li> <li>Upgrade</li> </ul> ',
          ),
        ),
      ]),
      UpgradeStepStatus: v.intersect([
        UpgradeStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The status of a particular step during an upgrade. The status can take one of the following values: <ul> <li>In Progress</li> <li>Succeeded</li> <li>Succeeded with Issues</li> <li>Failed</li> </ul> ',
          ),
        ),
      ]),
      Issues: v.intersect([
        IssuesSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of strings containing detailed information about the errors encountered in a particular step.',
          ),
        ),
      ]),
      ProgressPercent: v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Floating point value representing progress percentage of a particular step.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Represents a single step of the Upgrade or Upgrade Eligibility Check workflow.'),
)

export type UpgradeStepItem = v.InferOutput<typeof UpgradeStepItemSchema>

export const UpgradeStepsListSchema = v.array(UpgradeStepItemSchema)

export type UpgradeStepsList = v.InferOutput<typeof UpgradeStepsListSchema>

export const UpgradeHistorySchema = v.pipe(
  v.partial(
    v.object({
      UpgradeName: v.intersect([
        UpgradeNameSchema,
        v.pipe(v.any(), v.description('A string that describes the update briefly')),
      ]),
      StartTimestamp: v.intersect([
        StartTimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'UTC Timestamp at which the Upgrade API call was made in "yyyy-MM-ddTHH:mm:ssZ" format.',
          ),
        ),
      ]),
      UpgradeStatus: v.intersect([
        UpgradeStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The overall status of the update. The status can take one of the following values: <ul> <li>In Progress</li> <li>Succeeded</li> <li>Succeeded with Issues</li> <li>Failed</li> </ul> ',
          ),
        ),
      ]),
      StepsList: v.intersect([
        UpgradeStepsListSchema,
        v.pipe(
          v.any(),
          v.description(
            ' A list of <code> <a>UpgradeStepItem</a> </code> s representing information about each step performed as pard of a specific Upgrade or Upgrade Eligibility Check. ',
          ),
        ),
      ]),
    }),
  ),
  v.description('History of the last 10 Upgrades and Upgrade Eligibility Checks.'),
)

export type UpgradeHistory = v.InferOutput<typeof UpgradeHistorySchema>

export const UpgradeHistoryListSchema = v.array(UpgradeHistorySchema)

export type UpgradeHistoryList = v.InferOutput<typeof UpgradeHistoryListSchema>

export const GetUpgradeHistoryResponseSchema = v.pipe(
  v.partial(
    v.object({
      UpgradeHistories: v.intersect([
        UpgradeHistoryListSchema,
        v.pipe(
          v.any(),
          v.description(
            ' A list of <code> <a>UpgradeHistory</a> </code> objects corresponding to each Upgrade or Upgrade Eligibility Check performed on a domain returned as part of <code> <a>GetUpgradeHistoryResponse</a> </code> object. ',
          ),
        ),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Pagination token that needs to be supplied to the next call to get the next page of results',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    ' Container for response returned by <code> <a>GetUpgradeHistory</a> </code> operation. ',
  ),
)

export type GetUpgradeHistoryResponse = v.InferOutput<typeof GetUpgradeHistoryResponseSchema>

export const GetUpgradeStatusResponseSchema = v.pipe(
  v.partial(
    v.object({
      UpgradeStep: v.intersect([
        UpgradeStepSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Represents one of 3 steps that an Upgrade or Upgrade Eligibility Check does through: <ul> <li>PreUpgradeCheck</li> <li>Snapshot</li> <li>Upgrade</li> </ul> ',
          ),
        ),
      ]),
      StepStatus: v.intersect([
        UpgradeStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            ' One of 4 statuses that a step can go through returned as part of the <code> <a>GetUpgradeStatusResponse</a> </code> object. The status can take one of the following values: <ul> <li>In Progress</li> <li>Succeeded</li> <li>Succeeded with Issues</li> <li>Failed</li> </ul> ',
          ),
        ),
      ]),
      UpgradeName: v.intersect([
        UpgradeNameSchema,
        v.pipe(v.any(), v.description('A string that describes the update briefly')),
      ]),
    }),
  ),
  v.description(
    ' Container for response returned by <code> <a>GetUpgradeStatus</a> </code> operation. ',
  ),
)

export type GetUpgradeStatusResponse = v.InferOutput<typeof GetUpgradeStatusResponseSchema>

export const EngineTypeSchema = v.picklist(['OpenSearch', 'Elasticsearch'])

export type EngineType = v.InferOutput<typeof EngineTypeSchema>

export const DomainInfoSchema = v.partial(
  v.object({
    DomainName: v.intersect([
      DomainNameSchema,
      v.pipe(v.any(), v.description(' Specifies the <code>DomainName</code>.')),
    ]),
    EngineType: v.intersect([
      EngineTypeSchema,
      v.pipe(v.any(), v.description(' Specifies the <code>EngineType</code> of the domain.')),
    ]),
  }),
)

export type DomainInfo = v.InferOutput<typeof DomainInfoSchema>

export const DomainInfoListSchema = v.pipe(
  v.array(DomainInfoSchema),
  v.description(' Contains the list of Elasticsearch domain information.'),
)

export type DomainInfoList = v.InferOutput<typeof DomainInfoListSchema>

export const ListDomainNamesResponseSchema = v.pipe(
  v.partial(
    v.object({
      DomainNames: v.intersect([
        DomainInfoListSchema,
        v.pipe(v.any(), v.description('List of domain names and respective engine types.')),
      ]),
    }),
  ),
  v.description(
    'The result of a <code>ListDomainNames</code> operation. Contains the names of all domains owned by this account and their respective engine types.',
  ),
)

export type ListDomainNamesResponse = v.InferOutput<typeof ListDomainNamesResponseSchema>

export const DomainPackageDetailsListSchema = v.array(DomainPackageDetailsSchema)

export type DomainPackageDetailsList = v.InferOutput<typeof DomainPackageDetailsListSchema>

export const ListDomainsForPackageResponseSchema = v.pipe(
  v.partial(
    v.object({
      DomainPackageDetailsList: v.intersect([
        DomainPackageDetailsListSchema,
        v.pipe(v.any(), v.description('List of <code>DomainPackageDetails</code> objects.')),
      ]),
      NextToken: StringSchema,
    }),
  ),
  v.description(
    ' Container for response parameters to <code> <a>ListDomainsForPackage</a> </code> operation. ',
  ),
)

export type ListDomainsForPackageResponse = v.InferOutput<
  typeof ListDomainsForPackageResponseSchema
>

export const ElasticsearchInstanceTypeListSchema = v.pipe(
  v.array(ESPartitionInstanceTypeSchema),
  v.description(' List of instance types supported by Amazon Elasticsearch service. '),
)

export type ElasticsearchInstanceTypeList = v.InferOutput<
  typeof ElasticsearchInstanceTypeListSchema
>

export const ListElasticsearchInstanceTypesResponseSchema = v.pipe(
  v.partial(
    v.object({
      ElasticsearchInstanceTypes: v.intersect([
        ElasticsearchInstanceTypeListSchema,
        v.pipe(
          v.any(),
          v.description(
            ' List of instance types supported by Amazon Elasticsearch service for given <code> <a>ElasticsearchVersion</a> </code> ',
          ),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'In case if there are more results available NextToken would be present, make further request to the same API with received NextToken to paginate remaining results. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    ' Container for the parameters returned by <code> <a>ListElasticsearchInstanceTypes</a> </code> operation. ',
  ),
)

export type ListElasticsearchInstanceTypesResponse = v.InferOutput<
  typeof ListElasticsearchInstanceTypesResponseSchema
>

export const ListElasticsearchVersionsResponseSchema = v.pipe(
  v.partial(
    v.object({ ElasticsearchVersions: ElasticsearchVersionListSchema, NextToken: NextTokenSchema }),
  ),
  v.description(
    ' Container for the parameters for response received from <code> <a>ListElasticsearchVersions</a> </code> operation. ',
  ),
)

export type ListElasticsearchVersionsResponse = v.InferOutput<
  typeof ListElasticsearchVersionsResponseSchema
>

export const ListPackagesForDomainResponseSchema = v.pipe(
  v.partial(
    v.object({
      DomainPackageDetailsList: v.intersect([
        DomainPackageDetailsListSchema,
        v.pipe(v.any(), v.description('List of <code>DomainPackageDetails</code> objects.')),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Pagination token that needs to be supplied to the next call to get the next page of results.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    ' Container for response parameters to <code> <a>ListPackagesForDomain</a> </code> operation. ',
  ),
)

export type ListPackagesForDomainResponse = v.InferOutput<
  typeof ListPackagesForDomainResponseSchema
>

export const TagListSchema = v.pipe(
  v.array(TagSchema),
  v.description('A list of <code>Tag</code> '),
)

export type TagList = v.InferOutput<typeof TagListSchema>

export const ListTagsResponseSchema = v.pipe(
  v.partial(
    v.object({
      TagList: v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description(' List of <code>Tag</code> for the requested Elasticsearch domain.'),
        ),
      ]),
    }),
  ),
  v.description(
    'The result of a <code>ListTags</code> operation. Contains tags for all requested Elasticsearch domains.',
  ),
)

export type ListTagsResponse = v.InferOutput<typeof ListTagsResponseSchema>

export const AuthorizedPrincipalListSchema = v.array(AuthorizedPrincipalSchema)

export type AuthorizedPrincipalList = v.InferOutput<typeof AuthorizedPrincipalListSchema>

export const ListVpcEndpointAccessResponseSchema = v.pipe(
  v.object({
    AuthorizedPrincipalList: v.intersect([
      AuthorizedPrincipalListSchema,
      v.pipe(
        v.any(),
        v.description(
          'List of <code>AuthorizedPrincipal</code> describing the details of the permissions to manage VPC endpoints against the specified domain.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description('Provides an identifier to allow retrieval of paginated results.'),
      ),
    ]),
  }),
  v.description(
    'Container for response parameters to the <code><a>ListVpcEndpointAccess</a></code> operation. Returns a list of accounts id and account type authorized to manage VPC endpoints.',
  ),
)

export type ListVpcEndpointAccessResponse = v.InferOutput<
  typeof ListVpcEndpointAccessResponseSchema
>

export const VpcEndpointSummaryListSchema = v.array(VpcEndpointSummarySchema)

export type VpcEndpointSummaryList = v.InferOutput<typeof VpcEndpointSummaryListSchema>

export const ListVpcEndpointsResponseSchema = v.pipe(
  v.object({
    VpcEndpointSummaryList: v.intersect([
      VpcEndpointSummaryListSchema,
      v.pipe(v.any(), v.description('Information about each endpoint.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description('Provides an identifier to allow retrieval of paginated results.'),
      ),
    ]),
  }),
  v.description(
    'Container for response parameters to the <code><a>ListVpcEndpoints</a></code> operation. Returns a list containing summarized details of the VPC endpoints.',
  ),
)

export type ListVpcEndpointsResponse = v.InferOutput<typeof ListVpcEndpointsResponseSchema>

export const ListVpcEndpointsForDomainResponseSchema = v.pipe(
  v.object({
    VpcEndpointSummaryList: v.intersect([
      VpcEndpointSummaryListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Provides list of <code>VpcEndpointSummary</code> summarizing details of the VPC endpoints.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description('Information about each endpoint associated with the domain.')),
    ]),
  }),
  v.description(
    'Container for response parameters to the <code><a>ListVpcEndpointsForDomain</a></code> operation. Returns a list containing summarized details of the VPC endpoints.',
  ),
)

export type ListVpcEndpointsForDomainResponse = v.InferOutput<
  typeof ListVpcEndpointsForDomainResponseSchema
>

export const PurchaseReservedElasticsearchInstanceOfferingResponseSchema = v.pipe(
  v.partial(
    v.object({
      ReservedElasticsearchInstanceId: v.intersect([
        GUIDSchema,
        v.pipe(
          v.any(),
          v.description('Details of the reserved Elasticsearch instance which was purchased.'),
        ),
      ]),
      ReservationName: v.intersect([
        ReservationTokenSchema,
        v.pipe(
          v.any(),
          v.description('The customer-specified identifier used to track this reservation.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Represents the output of a <code>PurchaseReservedElasticsearchInstanceOffering</code> operation.',
  ),
)

export type PurchaseReservedElasticsearchInstanceOfferingResponse = v.InferOutput<
  typeof PurchaseReservedElasticsearchInstanceOfferingResponseSchema
>

export const RejectInboundCrossClusterSearchConnectionResponseSchema = v.pipe(
  v.partial(
    v.object({
      CrossClusterSearchConnection: v.intersect([
        InboundCrossClusterSearchConnectionSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the <code><a>InboundCrossClusterSearchConnection</a></code> of rejected inbound connection. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The result of a <code><a>RejectInboundCrossClusterSearchConnection</a></code> operation. Contains details of rejected inbound connection.',
  ),
)

export type RejectInboundCrossClusterSearchConnectionResponse = v.InferOutput<
  typeof RejectInboundCrossClusterSearchConnectionResponseSchema
>

export const RevokeVpcEndpointAccessResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Container for response parameters to the <code><a>RevokeVpcEndpointAccess</a></code> operation. The response body for this operation is empty.',
  ),
)

export type RevokeVpcEndpointAccessResponse = v.InferOutput<
  typeof RevokeVpcEndpointAccessResponseSchema
>

export const StartElasticsearchServiceSoftwareUpdateResponseSchema = v.pipe(
  v.partial(
    v.object({
      ServiceSoftwareOptions: v.intersect([
        ServiceSoftwareOptionsSchema,
        v.pipe(
          v.any(),
          v.description('The current status of the Elasticsearch service software update.'),
        ),
      ]),
    }),
  ),
  v.description(
    'The result of a <code>StartElasticsearchServiceSoftwareUpdate</code> operation. Contains the status of the update.',
  ),
)

export type StartElasticsearchServiceSoftwareUpdateResponse = v.InferOutput<
  typeof StartElasticsearchServiceSoftwareUpdateResponseSchema
>

export const DeploymentTypeSchema = v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(128))

export type DeploymentType = v.InferOutput<typeof DeploymentTypeSchema>

export const DryRunResultsSchema = v.partial(
  v.object({
    DeploymentType: v.intersect([
      DeploymentTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Specifies the deployment mechanism through which the update shall be applied on the domain. Possible responses are <code>Blue/Green</code> (The update will require a blue/green deployment.) <code>DynamicUpdate</code> (The update can be applied in-place without a Blue/Green deployment required.) <code>Undetermined</code> (The domain is undergoing an update which needs to complete before the deployment type can be predicted.) <code>None</code> (The configuration change matches the current configuration and will not result in any update.) ',
        ),
      ),
    ]),
    Message: v.intersect([
      MessageSchema,
      v.pipe(
        v.any(),
        v.description('Contains an optional message associated with the DryRunResults.'),
      ),
    ]),
  }),
)

export type DryRunResults = v.InferOutput<typeof DryRunResultsSchema>

export const UpdateElasticsearchDomainConfigResponseSchema = v.pipe(
  v.object({
    DomainConfig: v.intersect([
      ElasticsearchDomainConfigSchema,
      v.pipe(v.any(), v.description('The status of the updated Elasticsearch domain. ')),
    ]),
    DryRunResults: v.optional(
      v.intersect([
        DryRunResultsSchema,
        v.pipe(v.any(), v.description('Contains result of DryRun. ')),
      ]),
    ),
  }),
  v.description(
    'The result of an <code>UpdateElasticsearchDomain</code> request. Contains the status of the Elasticsearch domain being updated.',
  ),
)

export type UpdateElasticsearchDomainConfigResponse = v.InferOutput<
  typeof UpdateElasticsearchDomainConfigResponseSchema
>

export const UpdatePackageResponseSchema = v.pipe(
  v.partial(
    v.object({
      PackageDetails: v.intersect([
        PackageDetailsSchema,
        v.pipe(
          v.any(),
          v.description('Information about the package <code>PackageDetails</code>.'),
        ),
      ]),
    }),
  ),
  v.description(
    ' Container for response returned by <code> <a>UpdatePackage</a> </code> operation. ',
  ),
)

export type UpdatePackageResponse = v.InferOutput<typeof UpdatePackageResponseSchema>

export const UpdateVpcEndpointResponseSchema = v.pipe(
  v.object({
    VpcEndpoint: v.intersect([
      VpcEndpointSchema,
      v.pipe(v.any(), v.description('The endpoint to be updated.')),
    ]),
  }),
  v.description('Contains the configuration and status of the VPC endpoint being updated.'),
)

export type UpdateVpcEndpointResponse = v.InferOutput<typeof UpdateVpcEndpointResponseSchema>

export const UpgradeElasticsearchDomainResponseSchema = v.pipe(
  v.partial(
    v.object({
      DomainName: DomainNameSchema,
      TargetVersion: v.intersect([
        ElasticsearchVersionStringSchema,
        v.pipe(
          v.any(),
          v.description('The version of Elasticsearch that you intend to upgrade the domain to.'),
        ),
      ]),
      PerformCheckOnly: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            ' This flag, when set to True, indicates that an Upgrade Eligibility Check needs to be performed. This will not actually perform the Upgrade. ',
          ),
        ),
      ]),
      ChangeProgressDetails: ChangeProgressDetailsSchema,
    }),
  ),
  v.description(
    ' Container for response returned by <code> <a>UpgradeElasticsearchDomain</a> </code> operation. ',
  ),
)

export type UpgradeElasticsearchDomainResponse = v.InferOutput<
  typeof UpgradeElasticsearchDomainResponseSchema
>

export const AcceptInboundCrossClusterSearchConnectionRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Container for the parameters to the <code><a>AcceptInboundCrossClusterSearchConnection</a></code> operation.',
  ),
)

export type AcceptInboundCrossClusterSearchConnectionRequest = v.InferOutput<
  typeof AcceptInboundCrossClusterSearchConnectionRequestSchema
>

export const AddTagsRequestSchema = v.pipe(
  v.object({
    ARN: v.intersect([
      ARNSchema,
      v.pipe(
        v.any(),
        v.description(' Specify the <code>ARN</code> for which you want to add the tags.'),
      ),
    ]),
    TagList: v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          ' List of <code>Tag</code> that need to be added for the Elasticsearch domain. ',
        ),
      ),
    ]),
  }),
  v.description(
    'Container for the parameters to the <code><a>AddTags</a></code> operation. Specify the tags that you want to attach to the Elasticsearch domain.',
  ),
)

export type AddTagsRequest = v.InferOutput<typeof AddTagsRequestSchema>

export const AdvancedSecurityOptionsInputSchema = v.pipe(
  v.partial(
    v.object({
      Enabled: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('True if advanced security is enabled.')),
      ]),
      InternalUserDatabaseEnabled: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('True if the internal user database is enabled.')),
      ]),
      MasterUserOptions: v.intersect([
        MasterUserOptionsSchema,
        v.pipe(
          v.any(),
          v.description('Credentials for the master user: username and password, ARN, or both.'),
        ),
      ]),
      SAMLOptions: v.intersect([
        SAMLOptionsInputSchema,
        v.pipe(
          v.any(),
          v.description('Specifies the SAML application configuration for the domain.'),
        ),
      ]),
      AnonymousAuthEnabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'True if Anonymous auth is enabled. Anonymous auth can be enabled only when AdvancedSecurity is enabled on existing domains.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies the advanced security configuration: whether advanced security is enabled, whether the internal database option is enabled, master username and password (if internal database is enabled), and master user ARN (if IAM is enabled).',
  ),
)

export type AdvancedSecurityOptionsInput = v.InferOutput<typeof AdvancedSecurityOptionsInputSchema>

export const AssociatePackageRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    ' Container for request parameters to <code> <a>AssociatePackage</a> </code> operation. ',
  ),
)

export type AssociatePackageRequest = v.InferOutput<typeof AssociatePackageRequestSchema>

export const AuthorizeVpcEndpointAccessRequestSchema = v.pipe(
  v.object({
    Account: v.intersect([
      AWSAccountSchema,
      v.pipe(v.any(), v.description('The account ID to grant access to.')),
    ]),
  }),
  v.description(
    'Container for request parameters to the <code><a>AuthorizeVpcEndpointAccess</a></code> operation. Specifies the account to be permitted to manage VPC endpoints against the domain.',
  ),
)

export type AuthorizeVpcEndpointAccessRequest = v.InferOutput<
  typeof AuthorizeVpcEndpointAccessRequestSchema
>

export const AutoTuneOptionsInputSchema = v.pipe(
  v.partial(
    v.object({
      DesiredState: v.intersect([
        AutoTuneDesiredStateSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the Auto-Tune desired state. Valid values are ENABLED, DISABLED. ',
          ),
        ),
      ]),
      MaintenanceSchedules: v.intersect([
        AutoTuneMaintenanceScheduleListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies list of maitenance schedules. See the <a href="https://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/auto-tune.html" target="_blank">Developer Guide</a> for more information.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies the Auto-Tune options: the Auto-Tune desired state for the domain and list of maintenance schedules.',
  ),
)

export type AutoTuneOptionsInput = v.InferOutput<typeof AutoTuneOptionsInputSchema>

export const CancelElasticsearchServiceSoftwareUpdateRequestSchema = v.pipe(
  v.object({
    DomainName: v.intersect([
      DomainNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the domain that you want to stop the latest service software update on.',
        ),
      ),
    ]),
  }),
  v.description(
    'Container for the parameters to the <code><a>CancelElasticsearchServiceSoftwareUpdate</a></code> operation. Specifies the name of the Elasticsearch domain that you wish to cancel a service software update on.',
  ),
)

export type CancelElasticsearchServiceSoftwareUpdateRequest = v.InferOutput<
  typeof CancelElasticsearchServiceSoftwareUpdateRequestSchema
>

export const ClientTokenSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64))

export type ClientToken = v.InferOutput<typeof ClientTokenSchema>

export const VPCOptionsSchema = v.pipe(
  v.partial(
    v.object({
      SubnetIds: v.intersect([
        StringListSchema,
        v.pipe(v.any(), v.description('Specifies the subnets for VPC endpoint.')),
      ]),
      SecurityGroupIds: v.intersect([
        StringListSchema,
        v.pipe(v.any(), v.description('Specifies the security groups for VPC endpoint.')),
      ]),
    }),
  ),
  v.description(
    'Options to specify the subnets and security groups for VPC endpoint. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-vpc.html" target="_blank"> VPC Endpoints for Amazon Elasticsearch Service Domains</a>.',
  ),
)

export type VPCOptions = v.InferOutput<typeof VPCOptionsSchema>

export const CreateElasticsearchDomainRequestSchema = v.object({
  DomainName: v.intersect([
    DomainNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of the Elasticsearch domain that you are creating. Domain names are unique across the domains owned by an account within an AWS region. Domain names must start with a lowercase letter and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
      ),
    ),
  ]),
  ElasticsearchVersion: v.optional(
    v.intersect([
      ElasticsearchVersionStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'String of format X.Y to specify version for the Elasticsearch domain eg. "1.5" or "2.3". For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomains" target="_blank">Creating Elasticsearch Domains</a> in the <i>Amazon Elasticsearch Service Developer Guide</i>.',
        ),
      ),
    ]),
  ),
  ElasticsearchClusterConfig: v.optional(
    v.intersect([
      ElasticsearchClusterConfigSchema,
      v.pipe(
        v.any(),
        v.description(
          'Configuration options for an Elasticsearch domain. Specifies the instance type and number of instances in the domain cluster. ',
        ),
      ),
    ]),
  ),
  EBSOptions: v.optional(
    v.intersect([
      EBSOptionsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Options to enable, disable and specify the type and size of EBS storage volumes. ',
        ),
      ),
    ]),
  ),
  AccessPolicies: v.optional(
    v.intersect([
      PolicyDocumentSchema,
      v.pipe(v.any(), v.description(' IAM access policy as a JSON-formatted string.')),
    ]),
  ),
  SnapshotOptions: v.optional(
    v.intersect([
      SnapshotOptionsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Option to set time, in UTC format, of the daily automated snapshot. Default value is 0 hours. ',
        ),
      ),
    ]),
  ),
  VPCOptions: v.optional(
    v.intersect([
      VPCOptionsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Options to specify the subnets and security groups for VPC endpoint. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-vpc.html#es-creating-vpc" target="_blank">Creating a VPC</a> in <i>VPC Endpoints for Amazon Elasticsearch Service Domains</i>',
        ),
      ),
    ]),
  ),
  CognitoOptions: v.optional(
    v.intersect([
      CognitoOptionsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Options to specify the Cognito user and identity pools for Kibana authentication. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-cognito-auth.html" target="_blank">Amazon Cognito Authentication for Kibana</a>.',
        ),
      ),
    ]),
  ),
  EncryptionAtRestOptions: v.optional(
    v.intersect([
      EncryptionAtRestOptionsSchema,
      v.pipe(v.any(), v.description('Specifies the Encryption At Rest Options.')),
    ]),
  ),
  NodeToNodeEncryptionOptions: v.optional(
    v.intersect([
      NodeToNodeEncryptionOptionsSchema,
      v.pipe(v.any(), v.description('Specifies the NodeToNodeEncryptionOptions.')),
    ]),
  ),
  AdvancedOptions: v.optional(
    v.intersect([
      AdvancedOptionsSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Option to allow references to indices in an HTTP request body. Must be <code>false</code> when configuring access to individual sub-resources. By default, the value is <code>true</code>. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-advanced-options" target="_blank">Configuration Advanced Options</a> for more information.',
        ),
      ),
    ]),
  ),
  LogPublishingOptions: v.optional(
    v.intersect([
      LogPublishingOptionsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Map of <code>LogType</code> and <code>LogPublishingOption</code>, each containing options to publish a given type of Elasticsearch log.',
        ),
      ),
    ]),
  ),
  DomainEndpointOptions: v.optional(
    v.intersect([
      DomainEndpointOptionsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Options to specify configuration that will be applied to the domain endpoint.',
        ),
      ),
    ]),
  ),
  AdvancedSecurityOptions: v.optional(
    v.intersect([
      AdvancedSecurityOptionsInputSchema,
      v.pipe(v.any(), v.description('Specifies advanced security options.')),
    ]),
  ),
  AutoTuneOptions: v.optional(
    v.intersect([
      AutoTuneOptionsInputSchema,
      v.pipe(v.any(), v.description('Specifies Auto-Tune options.')),
    ]),
  ),
  TagList: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('A list of <code>Tag</code> added during domain creation.')),
    ]),
  ),
})

export type CreateElasticsearchDomainRequest = v.InferOutput<
  typeof CreateElasticsearchDomainRequestSchema
>

export const CreateOutboundCrossClusterSearchConnectionRequestSchema = v.pipe(
  v.object({
    SourceDomainInfo: v.intersect([
      DomainInformationSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the <code><a>DomainInformation</a></code> for the source Elasticsearch domain.',
        ),
      ),
    ]),
    DestinationDomainInfo: v.intersect([
      DomainInformationSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the <code><a>DomainInformation</a></code> for the destination Elasticsearch domain.',
        ),
      ),
    ]),
    ConnectionAlias: v.intersect([
      ConnectionAliasSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the connection alias that will be used by the customer for this connection.',
        ),
      ),
    ]),
  }),
  v.description(
    'Container for the parameters to the <code><a>CreateOutboundCrossClusterSearchConnection</a></code> operation.',
  ),
)

export type CreateOutboundCrossClusterSearchConnectionRequest = v.InferOutput<
  typeof CreateOutboundCrossClusterSearchConnectionRequestSchema
>

export const PackageSourceSchema = v.pipe(
  v.partial(
    v.object({
      S3BucketName: v.intersect([
        S3BucketNameSchema,
        v.pipe(v.any(), v.description('Name of the bucket containing the package.')),
      ]),
      S3Key: v.intersect([
        S3KeySchema,
        v.pipe(v.any(), v.description('Key (file name) of the package.')),
      ]),
    }),
  ),
  v.description(
    'The S3 location for importing the package specified as <code>S3BucketName</code> and <code>S3Key</code>',
  ),
)

export type PackageSource = v.InferOutput<typeof PackageSourceSchema>

export const CreatePackageRequestSchema = v.pipe(
  v.object({
    PackageName: v.intersect([
      PackageNameSchema,
      v.pipe(v.any(), v.description('Unique identifier for the package.')),
    ]),
    PackageType: v.intersect([
      PackageTypeSchema,
      v.pipe(v.any(), v.description('Type of package. Currently supports only TXT-DICTIONARY.')),
    ]),
    PackageDescription: v.optional(
      v.intersect([
        PackageDescriptionSchema,
        v.pipe(v.any(), v.description('Description of the package.')),
      ]),
    ),
    PackageSource: v.intersect([
      PackageSourceSchema,
      v.pipe(
        v.any(),
        v.description(
          'The customer S3 location <code>PackageSource</code> for importing the package.',
        ),
      ),
    ]),
  }),
  v.description(
    ' Container for request parameters to <code> <a>CreatePackage</a> </code> operation. ',
  ),
)

export type CreatePackageRequest = v.InferOutput<typeof CreatePackageRequestSchema>

export const CreateVpcEndpointRequestSchema = v.pipe(
  v.object({
    DomainArn: v.intersect([
      DomainArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the domain to grant access to.'),
      ),
    ]),
    VpcOptions: v.intersect([
      VPCOptionsSchema,
      v.pipe(
        v.any(),
        v.description('Options to specify the subnets and security groups for the endpoint.'),
      ),
    ]),
    ClientToken: v.optional(
      v.intersect([
        ClientTokenSchema,
        v.pipe(
          v.any(),
          v.description('Unique, case-sensitive identifier to ensure idempotency of the request.'),
        ),
      ]),
    ),
  }),
  v.description(
    'Container for the parameters to the <code><a>CreateVpcEndpointRequest</a></code> operation.',
  ),
)

export type CreateVpcEndpointRequest = v.InferOutput<typeof CreateVpcEndpointRequestSchema>

export const DeleteElasticsearchDomainRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Container for the parameters to the <code><a>DeleteElasticsearchDomain</a></code> operation. Specifies the name of the Elasticsearch domain that you want to delete.',
  ),
)

export type DeleteElasticsearchDomainRequest = v.InferOutput<
  typeof DeleteElasticsearchDomainRequestSchema
>

export const DeleteInboundCrossClusterSearchConnectionRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Container for the parameters to the <code><a>DeleteInboundCrossClusterSearchConnection</a></code> operation.',
  ),
)

export type DeleteInboundCrossClusterSearchConnectionRequest = v.InferOutput<
  typeof DeleteInboundCrossClusterSearchConnectionRequestSchema
>

export const DeleteOutboundCrossClusterSearchConnectionRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Container for the parameters to the <code><a>DeleteOutboundCrossClusterSearchConnection</a></code> operation.',
  ),
)

export type DeleteOutboundCrossClusterSearchConnectionRequest = v.InferOutput<
  typeof DeleteOutboundCrossClusterSearchConnectionRequestSchema
>

export const DeletePackageRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    ' Container for request parameters to <code> <a>DeletePackage</a> </code> operation. ',
  ),
)

export type DeletePackageRequest = v.InferOutput<typeof DeletePackageRequestSchema>

export const DeleteVpcEndpointRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Deletes an Amazon OpenSearch Service-managed interface VPC endpoint.'),
)

export type DeleteVpcEndpointRequest = v.InferOutput<typeof DeleteVpcEndpointRequestSchema>

export const MaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.maxValue(100)),
  v.description(' Set this value to limit the number of results returned. '),
)

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const DescribeDomainAutoTunesRequestSchema = v.pipe(
  v.partial(
    v.object({
      MaxResults: v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Set this value to limit the number of results returned. If not specified, defaults to 100.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'NextToken is sent in case the earlier API call results contain the NextToken. It is used for pagination.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Container for the parameters to the <code>DescribeDomainAutoTunes</code> operation.',
  ),
)

export type DescribeDomainAutoTunesRequest = v.InferOutput<
  typeof DescribeDomainAutoTunesRequestSchema
>

export const DescribeDomainChangeProgressRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Container for the parameters to the <code>DescribeDomainChangeProgress</code> operation. Specifies the domain name and optional change specific identity for which you want progress information. ',
  ),
)

export type DescribeDomainChangeProgressRequest = v.InferOutput<
  typeof DescribeDomainChangeProgressRequestSchema
>

export const DescribeElasticsearchDomainConfigRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    ' Container for the parameters to the <code>DescribeElasticsearchDomainConfig</code> operation. Specifies the domain name for which you want configuration information.',
  ),
)

export type DescribeElasticsearchDomainConfigRequest = v.InferOutput<
  typeof DescribeElasticsearchDomainConfigRequestSchema
>

export const DescribeElasticsearchDomainRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Container for the parameters to the <code><a>DescribeElasticsearchDomain</a></code> operation.',
  ),
)

export type DescribeElasticsearchDomainRequest = v.InferOutput<
  typeof DescribeElasticsearchDomainRequestSchema
>

export const DomainNameListSchema = v.pipe(
  v.array(DomainNameSchema),
  v.description('A list of Elasticsearch domain names.'),
)

export type DomainNameList = v.InferOutput<typeof DomainNameListSchema>

export const DescribeElasticsearchDomainsRequestSchema = v.pipe(
  v.object({
    DomainNames: v.intersect([
      DomainNameListSchema,
      v.pipe(v.any(), v.description('The Elasticsearch domains for which you want information.')),
    ]),
  }),
  v.description(
    'Container for the parameters to the <code><a>DescribeElasticsearchDomains</a></code> operation. By default, the API returns the status of all Elasticsearch domains.',
  ),
)

export type DescribeElasticsearchDomainsRequest = v.InferOutput<
  typeof DescribeElasticsearchDomainsRequestSchema
>

export const DescribeElasticsearchInstanceTypeLimitsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    ' Container for the parameters to <code> <a>DescribeElasticsearchInstanceTypeLimits</a> </code> operation. ',
  ),
)

export type DescribeElasticsearchInstanceTypeLimitsRequest = v.InferOutput<
  typeof DescribeElasticsearchInstanceTypeLimitsRequestSchema
>

export const FilterListSchema = v.array(FilterSchema)

export type FilterList = v.InferOutput<typeof FilterListSchema>

export const DescribeInboundCrossClusterSearchConnectionsRequestSchema = v.pipe(
  v.partial(
    v.object({
      Filters: v.intersect([
        FilterListSchema,
        v.pipe(
          v.any(),
          v.description(
            ' A list of filters used to match properties for inbound cross-cluster search connection. Available <code><a>Filter</a></code> names for this operation are: <ul> <li>cross-cluster-search-connection-id</li> <li>source-domain-info.domain-name</li> <li>source-domain-info.owner-id</li> <li>source-domain-info.region</li> <li>destination-domain-info.domain-name</li> </ul> ',
          ),
        ),
      ]),
      MaxResults: v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Set this value to limit the number of results returned. If not specified, defaults to 100.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            ' NextToken is sent in case the earlier API call results contain the NextToken. It is used for pagination.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Container for the parameters to the <code><a>DescribeInboundCrossClusterSearchConnections</a></code> operation.',
  ),
)

export type DescribeInboundCrossClusterSearchConnectionsRequest = v.InferOutput<
  typeof DescribeInboundCrossClusterSearchConnectionsRequestSchema
>

export const DescribeOutboundCrossClusterSearchConnectionsRequestSchema = v.pipe(
  v.partial(
    v.object({
      Filters: v.intersect([
        FilterListSchema,
        v.pipe(
          v.any(),
          v.description(
            ' A list of filters used to match properties for outbound cross-cluster search connection. Available <code><a>Filter</a></code> names for this operation are: <ul> <li>cross-cluster-search-connection-id</li> <li>destination-domain-info.domain-name</li> <li>destination-domain-info.owner-id</li> <li>destination-domain-info.region</li> <li>source-domain-info.domain-name</li> </ul> ',
          ),
        ),
      ]),
      MaxResults: v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Set this value to limit the number of results returned. If not specified, defaults to 100.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            ' NextToken is sent in case the earlier API call results contain the NextToken. It is used for pagination.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Container for the parameters to the <code><a>DescribeOutboundCrossClusterSearchConnections</a></code> operation.',
  ),
)

export type DescribeOutboundCrossClusterSearchConnectionsRequest = v.InferOutput<
  typeof DescribeOutboundCrossClusterSearchConnectionsRequestSchema
>

export const DescribePackagesFilterListSchema = v.pipe(
  v.array(DescribePackagesFilterSchema),
  v.description(
    'A list of <code>DescribePackagesFilter</code> to filter the packages included in a <code>DescribePackages</code> response.',
  ),
)

export type DescribePackagesFilterList = v.InferOutput<typeof DescribePackagesFilterListSchema>

export const DescribePackagesRequestSchema = v.pipe(
  v.partial(
    v.object({
      Filters: v.intersect([
        DescribePackagesFilterListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Only returns packages that match the <code>DescribePackagesFilterList</code> values.',
          ),
        ),
      ]),
      MaxResults: v.intersect([
        MaxResultsSchema,
        v.pipe(v.any(), v.description('Limits results to a maximum number of packages.')),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'Used for pagination. Only necessary if a previous API call includes a non-null NextToken value. If provided, returns results for the next page.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    ' Container for request parameters to <code> <a>DescribePackage</a> </code> operation. ',
  ),
)

export type DescribePackagesRequest = v.InferOutput<typeof DescribePackagesRequestSchema>

export const DescribeReservedElasticsearchInstanceOfferingsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Container for parameters to <code>DescribeReservedElasticsearchInstanceOfferings</code>',
  ),
)

export type DescribeReservedElasticsearchInstanceOfferingsRequest = v.InferOutput<
  typeof DescribeReservedElasticsearchInstanceOfferingsRequestSchema
>

export const DescribeReservedElasticsearchInstancesRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Container for parameters to <code>DescribeReservedElasticsearchInstances</code>'),
)

export type DescribeReservedElasticsearchInstancesRequest = v.InferOutput<
  typeof DescribeReservedElasticsearchInstancesRequestSchema
>

export const VpcEndpointIdListSchema = v.array(VpcEndpointIdSchema)

export type VpcEndpointIdList = v.InferOutput<typeof VpcEndpointIdListSchema>

export const DescribeVpcEndpointsRequestSchema = v.pipe(
  v.object({
    VpcEndpointIds: v.intersect([
      VpcEndpointIdListSchema,
      v.pipe(
        v.any(),
        v.description('The unique identifiers of the endpoints to get information about.'),
      ),
    ]),
  }),
  v.description(
    'Container for request parameters to the <code><a>DescribeVpcEndpoints</a></code> operation. Specifies the list of VPC endpoints to be described.',
  ),
)

export type DescribeVpcEndpointsRequest = v.InferOutput<typeof DescribeVpcEndpointsRequestSchema>

export const DissociatePackageRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    ' Container for request parameters to <code> <a>DissociatePackage</a> </code> operation. ',
  ),
)

export type DissociatePackageRequest = v.InferOutput<typeof DissociatePackageRequestSchema>

export const DryRunSchema = v.boolean()

export type DryRun = v.InferOutput<typeof DryRunSchema>

export const GetCompatibleElasticsearchVersionsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    ' Container for request parameters to <code> <a>GetCompatibleElasticsearchVersions</a> </code> operation. ',
  ),
)

export type GetCompatibleElasticsearchVersionsRequest = v.InferOutput<
  typeof GetCompatibleElasticsearchVersionsRequestSchema
>

export const GetPackageVersionHistoryRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    ' Container for request parameters to <code> <a>GetPackageVersionHistory</a> </code> operation. ',
  ),
)

export type GetPackageVersionHistoryRequest = v.InferOutput<
  typeof GetPackageVersionHistoryRequestSchema
>

export const GetUpgradeHistoryRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    ' Container for request parameters to <code> <a>GetUpgradeHistory</a> </code> operation. ',
  ),
)

export type GetUpgradeHistoryRequest = v.InferOutput<typeof GetUpgradeHistoryRequestSchema>

export const GetUpgradeStatusRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    ' Container for request parameters to <code> <a>GetUpgradeStatus</a> </code> operation. ',
  ),
)

export type GetUpgradeStatusRequest = v.InferOutput<typeof GetUpgradeStatusRequestSchema>

export const InstanceCountSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1)),
  v.description('Specifies the number of EC2 instances in the Elasticsearch domain.'),
)

export type InstanceCount = v.InferOutput<typeof InstanceCountSchema>

export const InstanceRoleSchema = v.string()

export type InstanceRole = v.InferOutput<typeof InstanceRoleSchema>

export const ListDomainNamesRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    ' Container for the parameters to the <code><a>ListDomainNames</a></code> operation.',
  ),
)

export type ListDomainNamesRequest = v.InferOutput<typeof ListDomainNamesRequestSchema>

export const ListDomainsForPackageRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    ' Container for request parameters to <code> <a>ListDomainsForPackage</a> </code> operation. ',
  ),
)

export type ListDomainsForPackageRequest = v.InferOutput<typeof ListDomainsForPackageRequestSchema>

export const ListElasticsearchInstanceTypesRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    ' Container for the parameters to the <code> <a>ListElasticsearchInstanceTypes</a> </code> operation. ',
  ),
)

export type ListElasticsearchInstanceTypesRequest = v.InferOutput<
  typeof ListElasticsearchInstanceTypesRequestSchema
>

export const ListElasticsearchVersionsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    '<p> Container for the parameters to the <code> <a>ListElasticsearchVersions</a> </code> operation. <p> Use <code> <a>MaxResults</a> </code> to control the maximum number of results to retrieve in a single call. </p> <p> Use <code> <a>NextToken</a> </code> in response to retrieve more results. If the received response does not contain a NextToken, then there are no more results to retrieve. </p> </p>',
  ),
)

export type ListElasticsearchVersionsRequest = v.InferOutput<
  typeof ListElasticsearchVersionsRequestSchema
>

export const ListPackagesForDomainRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    ' Container for request parameters to <code> <a>ListPackagesForDomain</a> </code> operation. ',
  ),
)

export type ListPackagesForDomainRequest = v.InferOutput<typeof ListPackagesForDomainRequestSchema>

export const ListTagsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Container for the parameters to the <code><a>ListTags</a></code> operation. Specify the <code>ARN</code> for the Elasticsearch domain to which the tags are attached that you want to view are attached.',
  ),
)

export type ListTagsRequest = v.InferOutput<typeof ListTagsRequestSchema>

export const ListVpcEndpointAccessRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Retrieves information about each principal that is allowed to access a given Amazon OpenSearch Service domain through the use of an interface VPC endpoint',
  ),
)

export type ListVpcEndpointAccessRequest = v.InferOutput<typeof ListVpcEndpointAccessRequestSchema>

export const ListVpcEndpointsForDomainRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Container for request parameters to the <code><a>ListVpcEndpointsForDomain</a></code> operation. Specifies the domain whose VPC endpoints will be listed.',
  ),
)

export type ListVpcEndpointsForDomainRequest = v.InferOutput<
  typeof ListVpcEndpointsForDomainRequestSchema
>

export const ListVpcEndpointsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Container for request parameters to the <code><a>ListVpcEndpoints</a></code> operation.',
  ),
)

export type ListVpcEndpointsRequest = v.InferOutput<typeof ListVpcEndpointsRequestSchema>

export const LogTypeSchema = v.pipe(
  v.picklist(['INDEX_SLOW_LOGS', 'SEARCH_SLOW_LOGS', 'ES_APPLICATION_LOGS', 'AUDIT_LOGS']),
  v.description(
    'Type of Log File, it can be one of the following: <ul> <li>INDEX_SLOW_LOGS: Index slow logs contain insert requests that took more time than configured index query log threshold to execute.</li> <li>SEARCH_SLOW_LOGS: Search slow logs contain search queries that took more time than configured search query log threshold to execute.</li> <li>ES_APPLICATION_LOGS: Elasticsearch application logs contain information about errors and warnings raised during the operation of the service and can be useful for troubleshooting.</li> <li>AUDIT_LOGS: Audit logs contain records of user requests for access from the domain.</li> </ul> ',
  ),
)

export type LogType = v.InferOutput<typeof LogTypeSchema>

export const PurchaseReservedElasticsearchInstanceOfferingRequestSchema = v.pipe(
  v.object({
    ReservedElasticsearchInstanceOfferingId: v.intersect([
      GUIDSchema,
      v.pipe(
        v.any(),
        v.description('The ID of the reserved Elasticsearch instance offering to purchase.'),
      ),
    ]),
    ReservationName: v.intersect([
      ReservationTokenSchema,
      v.pipe(v.any(), v.description('A customer-specified identifier to track this reservation.')),
    ]),
    InstanceCount: v.optional(
      v.intersect([
        InstanceCountSchema,
        v.pipe(v.any(), v.description('The number of Elasticsearch instances to reserve.')),
      ]),
    ),
  }),
  v.description(
    'Container for parameters to <code>PurchaseReservedElasticsearchInstanceOffering</code>',
  ),
)

export type PurchaseReservedElasticsearchInstanceOfferingRequest = v.InferOutput<
  typeof PurchaseReservedElasticsearchInstanceOfferingRequestSchema
>

export const RejectInboundCrossClusterSearchConnectionRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Container for the parameters to the <code><a>RejectInboundCrossClusterSearchConnection</a></code> operation.',
  ),
)

export type RejectInboundCrossClusterSearchConnectionRequest = v.InferOutput<
  typeof RejectInboundCrossClusterSearchConnectionRequestSchema
>

export const RemoveTagsRequestSchema = v.pipe(
  v.object({
    ARN: v.intersect([
      ARNSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the <code>ARN</code> for the Elasticsearch domain from which you want to delete the specified tags.',
        ),
      ),
    ]),
    TagKeys: v.intersect([
      StringListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the <code>TagKey</code> list which you want to remove from the Elasticsearch domain.',
        ),
      ),
    ]),
  }),
  v.description(
    'Container for the parameters to the <code><a>RemoveTags</a></code> operation. Specify the <code>ARN</code> for the Elasticsearch domain from which you want to remove the specified <code>TagKey</code>.',
  ),
)

export type RemoveTagsRequest = v.InferOutput<typeof RemoveTagsRequestSchema>

export const RevokeVpcEndpointAccessRequestSchema = v.pipe(
  v.object({
    Account: v.intersect([
      AWSAccountSchema,
      v.pipe(v.any(), v.description('The account ID to revoke access from.')),
    ]),
  }),
  v.description(
    'Revokes access to an Amazon OpenSearch Service domain that was provided through an interface VPC endpoint.',
  ),
)

export type RevokeVpcEndpointAccessRequest = v.InferOutput<
  typeof RevokeVpcEndpointAccessRequestSchema
>

export const StartElasticsearchServiceSoftwareUpdateRequestSchema = v.pipe(
  v.object({
    DomainName: v.intersect([
      DomainNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the domain that you want to update to the latest service software.',
        ),
      ),
    ]),
  }),
  v.description(
    'Container for the parameters to the <code><a>StartElasticsearchServiceSoftwareUpdate</a></code> operation. Specifies the name of the Elasticsearch domain that you wish to schedule a service software update on.',
  ),
)

export type StartElasticsearchServiceSoftwareUpdateRequest = v.InferOutput<
  typeof StartElasticsearchServiceSoftwareUpdateRequestSchema
>

export const UpdateElasticsearchDomainConfigRequestSchema = v.pipe(
  v.partial(
    v.object({
      ElasticsearchClusterConfig: v.intersect([
        ElasticsearchClusterConfigSchema,
        v.pipe(
          v.any(),
          v.description('The type and number of instances to instantiate for the domain cluster.'),
        ),
      ]),
      EBSOptions: v.intersect([
        EBSOptionsSchema,
        v.pipe(
          v.any(),
          v.description('Specify the type and size of the EBS volume that you want to use. '),
        ),
      ]),
      SnapshotOptions: v.intersect([
        SnapshotOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Option to set the time, in UTC format, for the daily automated snapshot. Default value is <code>0</code> hours. ',
          ),
        ),
      ]),
      VPCOptions: v.intersect([
        VPCOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Options to specify the subnets and security groups for VPC endpoint. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-vpc.html#es-creating-vpc" target="_blank">Creating a VPC</a> in <i>VPC Endpoints for Amazon Elasticsearch Service Domains</i>',
          ),
        ),
      ]),
      CognitoOptions: v.intersect([
        CognitoOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Options to specify the Cognito user and identity pools for Kibana authentication. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-cognito-auth.html" target="_blank">Amazon Cognito Authentication for Kibana</a>.',
          ),
        ),
      ]),
      AdvancedOptions: v.intersect([
        AdvancedOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Modifies the advanced option to allow references to indices in an HTTP request body. Must be <code>false</code> when configuring access to individual sub-resources. By default, the value is <code>true</code>. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-advanced-options" target="_blank">Configuration Advanced Options</a> for more information.',
          ),
        ),
      ]),
      AccessPolicies: v.intersect([
        PolicyDocumentSchema,
        v.pipe(v.any(), v.description('IAM access policy as a JSON-formatted string.')),
      ]),
      LogPublishingOptions: v.intersect([
        LogPublishingOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Map of <code>LogType</code> and <code>LogPublishingOption</code>, each containing options to publish a given type of Elasticsearch log.',
          ),
        ),
      ]),
      DomainEndpointOptions: v.intersect([
        DomainEndpointOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Options to specify configuration that will be applied to the domain endpoint.',
          ),
        ),
      ]),
      AdvancedSecurityOptions: v.intersect([
        AdvancedSecurityOptionsInputSchema,
        v.pipe(v.any(), v.description('Specifies advanced security options.')),
      ]),
      NodeToNodeEncryptionOptions: v.intersect([
        NodeToNodeEncryptionOptionsSchema,
        v.pipe(v.any(), v.description('Specifies the NodeToNodeEncryptionOptions.')),
      ]),
      EncryptionAtRestOptions: v.intersect([
        EncryptionAtRestOptionsSchema,
        v.pipe(v.any(), v.description('Specifies the Encryption At Rest Options.')),
      ]),
      AutoTuneOptions: v.intersect([
        AutoTuneOptionsSchema,
        v.pipe(v.any(), v.description('Specifies Auto-Tune options.')),
      ]),
      DryRun: v.intersect([
        DryRunSchema,
        v.pipe(
          v.any(),
          v.description(
            ' This flag, when set to True, specifies whether the <code>UpdateElasticsearchDomain</code> request should return the results of validation checks without actually applying the change. This flag, when set to True, specifies the deployment mechanism through which the update shall be applied on the domain. This will not actually perform the Update. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Container for the parameters to the <code><a>UpdateElasticsearchDomain</a></code> operation. Specifies the type and number of instances in the domain cluster.',
  ),
)

export type UpdateElasticsearchDomainConfigRequest = v.InferOutput<
  typeof UpdateElasticsearchDomainConfigRequestSchema
>

export const UpdatePackageRequestSchema = v.pipe(
  v.object({
    PackageID: v.intersect([
      PackageIDSchema,
      v.pipe(v.any(), v.description('Unique identifier for the package.')),
    ]),
    PackageSource: PackageSourceSchema,
    PackageDescription: v.optional(
      v.intersect([
        PackageDescriptionSchema,
        v.pipe(v.any(), v.description('New description of the package.')),
      ]),
    ),
    CommitMessage: v.optional(
      v.intersect([
        CommitMessageSchema,
        v.pipe(
          v.any(),
          v.description(
            'An info message for the new version which will be shown as part of <code>GetPackageVersionHistoryResponse</code>.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    ' Container for request parameters to <code> <a>UpdatePackage</a> </code> operation. ',
  ),
)

export type UpdatePackageRequest = v.InferOutput<typeof UpdatePackageRequestSchema>

export const UpdateVpcEndpointRequestSchema = v.pipe(
  v.object({
    VpcEndpointId: v.intersect([
      VpcEndpointIdSchema,
      v.pipe(v.any(), v.description('Unique identifier of the VPC endpoint to be updated.')),
    ]),
    VpcOptions: v.intersect([
      VPCOptionsSchema,
      v.pipe(
        v.any(),
        v.description('The security groups and/or subnets to add, remove, or modify.'),
      ),
    ]),
  }),
  v.description('Modifies an Amazon OpenSearch Service-managed interface VPC endpoint.'),
)

export type UpdateVpcEndpointRequest = v.InferOutput<typeof UpdateVpcEndpointRequestSchema>

export const UpgradeElasticsearchDomainRequestSchema = v.pipe(
  v.object({
    DomainName: DomainNameSchema,
    TargetVersion: v.intersect([
      ElasticsearchVersionStringSchema,
      v.pipe(
        v.any(),
        v.description('The version of Elasticsearch that you intend to upgrade the domain to.'),
      ),
    ]),
    PerformCheckOnly: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            ' This flag, when set to True, indicates that an Upgrade Eligibility Check needs to be performed. This will not actually perform the Upgrade. ',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    ' Container for request parameters to <code> <a>UpgradeElasticsearchDomain</a> </code> operation. ',
  ),
)

export type UpgradeElasticsearchDomainRequest = v.InferOutput<
  typeof UpgradeElasticsearchDomainRequestSchema
>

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

export const put20150101EsCcsInboundConnectionConnectionIdAcceptHandler = defineHandler({
  param: v.object({ ConnectionId: v.string() }),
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
  response: AcceptInboundCrossClusterSearchConnectionResponseSchema,
})

export const post20150101TagsHandler = defineHandler({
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
    ARN: v.pipe(
      v.string(),
      v.description(
        'The Amazon Resource Name (ARN) of the Elasticsearch domain. See <a href="http://docs.aws.amazon.com/IAM/latest/UserGuide/index.html?Using_Identifiers.html" target="_blank">Identifiers for IAM Entities</a> in <i>Using AWS Identity and Access Management</i> for more information.',
      ),
    ),
    TagList: v.pipe(v.array(TagSchema), v.description('A list of <code>Tag</code> ')),
  }),
})

export const post20150101PackagesAssociatePackageIDDomainNameHandler = defineHandler({
  param: v.object({
    PackageID: v.string(),
    DomainName: v.pipe(
      v.pipe(v.string(), v.regex(/[a-z][a-z0-9\-]+/), v.minCodePoints(3), v.maxCodePoints(28)),
      v.description(
        'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
      ),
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
  response: AssociatePackageResponseSchema,
})

export const post20150101EsDomainDomainNameAuthorizeVpcEndpointAccessHandler = defineHandler({
  param: v.object({
    DomainName: v.pipe(
      v.pipe(v.string(), v.regex(/[a-z][a-z0-9\-]+/), v.minCodePoints(3), v.maxCodePoints(28)),
      v.description(
        'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
      ),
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
    Account: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      v.description('The account ID to grant access to.'),
    ),
  }),
  response: AuthorizeVpcEndpointAccessResponseSchema,
})

export const post20150101EsServiceSoftwareUpdateCancelHandler = defineHandler({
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
    DomainName: v.pipe(
      v.pipe(v.string(), v.regex(/[a-z][a-z0-9\-]+/), v.minCodePoints(3), v.maxCodePoints(28)),
      v.description(
        'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
      ),
    ),
  }),
  response: CancelElasticsearchServiceSoftwareUpdateResponseSchema,
})

export const post20150101EsDomainHandler = defineHandler({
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
    DomainName: v.pipe(
      v.pipe(v.string(), v.regex(/[a-z][a-z0-9\-]+/), v.minCodePoints(3), v.maxCodePoints(28)),
      v.description(
        'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
      ),
    ),
    ElasticsearchVersion: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[0-9]{1}\.[0-9]{1,2}$|^OpenSearch_[0-9]{1,2}\.[0-9]{1,2}$/)),
        v.description(
          'String of format X.Y to specify version for the Elasticsearch domain eg. "1.5" or "2.3". For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomains" target="_blank">Creating Elasticsearch Domains</a> in the <i>Amazon Elasticsearch Service Developer Guide</i>.',
        ),
      ),
    ),
    ElasticsearchClusterConfig: v.optional(
      v.pipe(
        v.partial(
          v.object({
            InstanceType: v.intersect([
              ESPartitionInstanceTypeSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The instance type for an Elasticsearch cluster. UltraWarm instance types are not supported for data instances.',
                ),
              ),
            ]),
            InstanceCount: v.intersect([
              IntegerClassSchema,
              v.pipe(
                v.any(),
                v.description('The number of instances in the specified domain cluster.'),
              ),
            ]),
            DedicatedMasterEnabled: v.intersect([
              BooleanSchema,
              v.pipe(
                v.any(),
                v.description(
                  'A boolean value to indicate whether a dedicated master node is enabled. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-managedomains.html#es-managedomains-dedicatedmasternodes" target="_blank">About Dedicated Master Nodes</a> for more information.',
                ),
              ),
            ]),
            ZoneAwarenessEnabled: v.intersect([
              BooleanSchema,
              v.pipe(
                v.any(),
                v.description(
                  'A boolean value to indicate whether zone awareness is enabled. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-managedomains.html#es-managedomains-zoneawareness" target="_blank">About Zone Awareness</a> for more information.',
                ),
              ),
            ]),
            ZoneAwarenessConfig: v.intersect([
              ZoneAwarenessConfigSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Specifies the zone awareness configuration for a domain when zone awareness is enabled.',
                ),
              ),
            ]),
            DedicatedMasterType: v.intersect([
              ESPartitionInstanceTypeSchema,
              v.pipe(v.any(), v.description('The instance type for a dedicated master node.')),
            ]),
            DedicatedMasterCount: v.intersect([
              IntegerClassSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Total number of dedicated master nodes, active and on standby, for the cluster.',
                ),
              ),
            ]),
            WarmEnabled: v.intersect([
              BooleanSchema,
              v.pipe(v.any(), v.description('True to enable warm storage.')),
            ]),
            WarmType: v.intersect([
              ESWarmPartitionInstanceTypeSchema,
              v.pipe(
                v.any(),
                v.description("The instance type for the Elasticsearch cluster's warm nodes."),
              ),
            ]),
            WarmCount: v.intersect([
              IntegerClassSchema,
              v.pipe(v.any(), v.description('The number of warm nodes in the cluster.')),
            ]),
            ColdStorageOptions: v.intersect([
              ColdStorageOptionsSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Specifies the <code>ColdStorageOptions</code> config for Elasticsearch Domain',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Specifies the configuration for the domain cluster, such as the type and number of instances.',
        ),
      ),
    ),
    EBSOptions: v.optional(
      v.pipe(
        v.partial(
          v.object({
            EBSEnabled: v.intersect([
              BooleanSchema,
              v.pipe(v.any(), v.description('Specifies whether EBS-based storage is enabled.')),
            ]),
            VolumeType: v.intersect([
              VolumeTypeSchema,
              v.pipe(v.any(), v.description(' Specifies the volume type for EBS-based storage.')),
            ]),
            VolumeSize: v.intersect([
              IntegerClassSchema,
              v.pipe(v.any(), v.description(' Integer to specify the size of an EBS volume.')),
            ]),
            Iops: v.intersect([
              IntegerClassSchema,
              v.pipe(
                v.any(),
                v.description('Specifies the IOPS for Provisioned IOPS And GP3 EBS volume (SSD).'),
              ),
            ]),
            Throughput: v.intersect([
              IntegerClassSchema,
              v.pipe(v.any(), v.description('Specifies the Throughput for GP3 EBS volume (SSD).')),
            ]),
          }),
        ),
        v.description(
          'Options to enable, disable, and specify the properties of EBS storage volumes. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-ebs" target="_blank"> Configuring EBS-based Storage</a>.',
        ),
      ),
    ),
    AccessPolicies: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Access policy rules for an Elasticsearch domain service endpoints. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-access-policies" target="_blank">Configuring Access Policies</a> in the <i>Amazon Elasticsearch Service Developer Guide</i>. The maximum size of a policy document is 100 KB.',
        ),
      ),
    ),
    SnapshotOptions: v.optional(
      v.pipe(
        v.partial(
          v.object({
            AutomatedSnapshotStartHour: v.intersect([
              IntegerClassSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Specifies the time, in UTC format, when the service takes a daily automated snapshot of the specified Elasticsearch domain. Default value is <code>0</code> hours.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Specifies the time, in UTC format, when the service takes a daily automated snapshot of the specified Elasticsearch domain. Default value is <code>0</code> hours.',
        ),
      ),
    ),
    VPCOptions: v.optional(
      v.pipe(
        v.partial(
          v.object({
            SubnetIds: v.intersect([
              StringListSchema,
              v.pipe(v.any(), v.description('Specifies the subnets for VPC endpoint.')),
            ]),
            SecurityGroupIds: v.intersect([
              StringListSchema,
              v.pipe(v.any(), v.description('Specifies the security groups for VPC endpoint.')),
            ]),
          }),
        ),
        v.description(
          'Options to specify the subnets and security groups for VPC endpoint. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-vpc.html" target="_blank"> VPC Endpoints for Amazon Elasticsearch Service Domains</a>.',
        ),
      ),
    ),
    CognitoOptions: v.optional(
      v.pipe(
        v.partial(
          v.object({
            Enabled: v.intersect([
              BooleanSchema,
              v.pipe(
                v.any(),
                v.description('Specifies the option to enable Cognito for Kibana authentication.'),
              ),
            ]),
            UserPoolId: v.intersect([
              UserPoolIdSchema,
              v.pipe(
                v.any(),
                v.description('Specifies the Cognito user pool ID for Kibana authentication.'),
              ),
            ]),
            IdentityPoolId: v.intersect([
              IdentityPoolIdSchema,
              v.pipe(
                v.any(),
                v.description('Specifies the Cognito identity pool ID for Kibana authentication.'),
              ),
            ]),
            RoleArn: v.intersect([
              RoleArnSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Specifies the role ARN that provides Elasticsearch permissions for accessing Cognito resources.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Options to specify the Cognito user and identity pools for Kibana authentication. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-cognito-auth.html" target="_blank">Amazon Cognito Authentication for Kibana</a>.',
        ),
      ),
    ),
    EncryptionAtRestOptions: v.optional(
      v.pipe(
        v.partial(
          v.object({
            Enabled: v.intersect([
              BooleanSchema,
              v.pipe(v.any(), v.description('Specifies the option to enable Encryption At Rest.')),
            ]),
            KmsKeyId: v.intersect([
              KmsKeyIdSchema,
              v.pipe(
                v.any(),
                v.description(' Specifies the KMS Key ID for Encryption At Rest options.'),
              ),
            ]),
          }),
        ),
        v.description('Specifies the Encryption At Rest Options.'),
      ),
    ),
    NodeToNodeEncryptionOptions: v.optional(
      v.pipe(
        v.partial(
          v.object({
            Enabled: v.intersect([
              BooleanSchema,
              v.pipe(v.any(), v.description('Specify true to enable node-to-node encryption.')),
            ]),
          }),
        ),
        v.description('Specifies the node-to-node encryption options.'),
      ),
    ),
    AdvancedOptions: v.optional(
      v.pipe(
        v.record(v.string(), StringSchema),
        v.description(
          '<p> Exposes select native Elasticsearch configuration values from <code>elasticsearch.yml</code>. Currently, the following advanced options are available:</p> <ul> <li>Option to allow references to indices in an HTTP request body. Must be <code>false</code> when configuring access to individual sub-resources. By default, the value is <code>true</code>. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-advanced-options" target="_blank">Configuration Advanced Options</a> for more information.</li> <li>Option to specify the percentage of heap space that is allocated to field data. By default, this setting is unbounded.</li> </ul> <p>For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-advanced-options">Configuring Advanced Options</a>.</p>',
        ),
      ),
    ),
    LogPublishingOptions: v.optional(
      v.pipe(
        v.record(v.string(), LogPublishingOptionSchema),
        v.description(
          'Map of <code>LogType</code> and <code>LogPublishingOption</code>, each containing options to publish a given type of Elasticsearch log.',
        ),
      ),
    ),
    DomainEndpointOptions: v.optional(
      v.pipe(
        v.partial(
          v.object({
            EnforceHTTPS: v.intersect([
              BooleanSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Specify if only HTTPS endpoint should be enabled for the Elasticsearch domain.',
                ),
              ),
            ]),
            TLSSecurityPolicy: v.intersect([
              TLSSecurityPolicySchema,
              v.pipe(
                v.any(),
                v.description(
                  'Specify the TLS security policy that needs to be applied to the HTTPS endpoint of Elasticsearch domain. <br/> It can be one of the following values: <ul> <li><b>Policy-Min-TLS-1-0-2019-07: </b> TLS security policy which supports TLSv1.0 and higher.</li> <li><b>Policy-Min-TLS-1-2-2019-07: </b> TLS security policy which supports only TLSv1.2</li> </ul> ',
                ),
              ),
            ]),
            CustomEndpointEnabled: v.intersect([
              BooleanSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Specify if custom endpoint should be enabled for the Elasticsearch domain.',
                ),
              ),
            ]),
            CustomEndpoint: v.intersect([
              DomainNameFqdnSchema,
              v.pipe(
                v.any(),
                v.description('Specify the fully qualified domain for your custom endpoint.'),
              ),
            ]),
            CustomEndpointCertificateArn: v.intersect([
              ARNSchema,
              v.pipe(
                v.any(),
                v.description('Specify ACM certificate ARN for your custom endpoint.'),
              ),
            ]),
          }),
        ),
        v.description('Options to configure endpoint for the Elasticsearch domain.'),
      ),
    ),
    AdvancedSecurityOptions: v.optional(
      v.pipe(
        v.partial(
          v.object({
            Enabled: v.intersect([
              BooleanSchema,
              v.pipe(v.any(), v.description('True if advanced security is enabled.')),
            ]),
            InternalUserDatabaseEnabled: v.intersect([
              BooleanSchema,
              v.pipe(v.any(), v.description('True if the internal user database is enabled.')),
            ]),
            MasterUserOptions: v.intersect([
              MasterUserOptionsSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Credentials for the master user: username and password, ARN, or both.',
                ),
              ),
            ]),
            SAMLOptions: v.intersect([
              SAMLOptionsInputSchema,
              v.pipe(
                v.any(),
                v.description('Specifies the SAML application configuration for the domain.'),
              ),
            ]),
            AnonymousAuthEnabled: v.intersect([
              BooleanSchema,
              v.pipe(
                v.any(),
                v.description(
                  'True if Anonymous auth is enabled. Anonymous auth can be enabled only when AdvancedSecurity is enabled on existing domains.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Specifies the advanced security configuration: whether advanced security is enabled, whether the internal database option is enabled, master username and password (if internal database is enabled), and master user ARN (if IAM is enabled).',
        ),
      ),
    ),
    AutoTuneOptions: v.optional(
      v.pipe(
        v.partial(
          v.object({
            DesiredState: v.intersect([
              AutoTuneDesiredStateSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Specifies the Auto-Tune desired state. Valid values are ENABLED, DISABLED. ',
                ),
              ),
            ]),
            MaintenanceSchedules: v.intersect([
              AutoTuneMaintenanceScheduleListSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Specifies list of maitenance schedules. See the <a href="https://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/auto-tune.html" target="_blank">Developer Guide</a> for more information.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Specifies the Auto-Tune options: the Auto-Tune desired state for the domain and list of maintenance schedules.',
        ),
      ),
    ),
    TagList: v.optional(v.pipe(v.array(TagSchema), v.description('A list of <code>Tag</code> '))),
  }),
  response: CreateElasticsearchDomainResponseSchema,
})

export const post20150101EsCcsOutboundConnectionHandler = defineHandler({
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
    SourceDomainInfo: v.pipe(
      v.partial(
        v.object({ OwnerId: OwnerIdSchema, DomainName: DomainNameSchema, Region: RegionSchema }),
      ),
      v.description(
        'Specifies the <code><a>DomainInformation</a></code> for the source Elasticsearch domain.',
      ),
    ),
    DestinationDomainInfo: v.pipe(
      v.partial(
        v.object({ OwnerId: OwnerIdSchema, DomainName: DomainNameSchema, Region: RegionSchema }),
      ),
      v.description(
        'Specifies the <code><a>DomainInformation</a></code> for the destination Elasticsearch domain.',
      ),
    ),
    ConnectionAlias: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(20)),
      v.description(
        'Specifies the connection alias that will be used by the customer for this connection.',
      ),
    ),
  }),
  response: CreateOutboundCrossClusterSearchConnectionResponseSchema,
})

export const post20150101PackagesHandler = defineHandler({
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
    PackageName: v.pipe(
      v.pipe(v.string(), v.regex(/[a-z][a-z0-9\-]+/), v.minCodePoints(3), v.maxCodePoints(28)),
      v.description('Unique identifier for the package.'),
    ),
    PackageType: v.pipe(
      v.literal('TXT-DICTIONARY'),
      v.description('Type of package. Currently supports only TXT-DICTIONARY.'),
    ),
    PackageDescription: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(1024)),
        v.description('Description of the package.'),
      ),
    ),
    PackageSource: v.pipe(
      v.partial(
        v.object({
          S3BucketName: v.intersect([
            S3BucketNameSchema,
            v.pipe(v.any(), v.description('Name of the bucket containing the package.')),
          ]),
          S3Key: v.intersect([
            S3KeySchema,
            v.pipe(v.any(), v.description('Key (file name) of the package.')),
          ]),
        }),
      ),
      v.description(
        'The S3 location for importing the package specified as <code>S3BucketName</code> and <code>S3Key</code>',
      ),
    ),
  }),
  response: CreatePackageResponseSchema,
})

export const get20150101EsVpcEndpointsHandler = defineHandler({
  query: v.partial(
    v.object({
      nextToken: v.pipe(
        v.string(),
        v.description(
          ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
        ),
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
  response: ListVpcEndpointsResponseSchema,
})

export const post20150101EsVpcEndpointsHandler = defineHandler({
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
    DomainArn: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/arn:aws[a-z\-]*:[a-z]+:[a-z0-9\-]+:[0-9]+:domain\/[a-z0-9\-]+/),
        v.minCodePoints(1),
        v.maxCodePoints(512),
      ),
      v.description('The Amazon Resource Name (ARN) of the domain to grant access to.'),
    ),
    VpcOptions: v.pipe(
      v.partial(
        v.object({
          SubnetIds: v.intersect([
            StringListSchema,
            v.pipe(v.any(), v.description('Specifies the subnets for VPC endpoint.')),
          ]),
          SecurityGroupIds: v.intersect([
            StringListSchema,
            v.pipe(v.any(), v.description('Specifies the security groups for VPC endpoint.')),
          ]),
        }),
      ),
      v.description(
        'Options to specify the subnets and security groups for VPC endpoint. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-vpc.html" target="_blank"> VPC Endpoints for Amazon Elasticsearch Service Domains</a>.',
      ),
    ),
    ClientToken: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        v.description('Unique, case-sensitive identifier to ensure idempotency of the request.'),
      ),
    ),
  }),
  response: CreateVpcEndpointResponseSchema,
})

export const get20150101EsDomainDomainNameHandler = defineHandler({
  param: v.object({
    DomainName: v.pipe(
      v.pipe(v.string(), v.regex(/[a-z][a-z0-9\-]+/), v.minCodePoints(3), v.maxCodePoints(28)),
      v.description(
        'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
      ),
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
  response: DescribeElasticsearchDomainResponseSchema,
})

export const delete20150101EsDomainDomainNameHandler = defineHandler({
  param: v.object({
    DomainName: v.pipe(
      v.pipe(v.string(), v.regex(/[a-z][a-z0-9\-]+/), v.minCodePoints(3), v.maxCodePoints(28)),
      v.description(
        'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
      ),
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
  response: DeleteElasticsearchDomainResponseSchema,
})

export const delete20150101EsRoleHandler = defineHandler({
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
})

export const delete20150101EsCcsInboundConnectionConnectionIdHandler = defineHandler({
  param: v.object({ ConnectionId: v.string() }),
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
  response: DeleteInboundCrossClusterSearchConnectionResponseSchema,
})

export const delete20150101EsCcsOutboundConnectionConnectionIdHandler = defineHandler({
  param: v.object({ ConnectionId: v.string() }),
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
  response: DeleteOutboundCrossClusterSearchConnectionResponseSchema,
})

export const delete20150101PackagesPackageIDHandler = defineHandler({
  param: v.object({ PackageID: v.string() }),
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
  response: DeletePackageResponseSchema,
})

export const delete20150101EsVpcEndpointsVpcEndpointIdHandler = defineHandler({
  param: v.object({
    VpcEndpointId: v.pipe(
      v.string(),
      v.regex(/^aos-[a-zA-Z0-9]*$/),
      v.minCodePoints(5),
      v.maxCodePoints(256),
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
  response: DeleteVpcEndpointResponseSchema,
})

export const get20150101EsDomainDomainNameAutoTunesHandler = defineHandler({
  param: v.object({
    DomainName: v.pipe(
      v.pipe(v.string(), v.regex(/[a-z][a-z0-9\-]+/), v.minCodePoints(3), v.maxCodePoints(28)),
      v.description(
        'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
      ),
    ),
  }),
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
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
      MaxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.maxValue(100)),
        v.description(' Set this value to limit the number of results returned. '),
      ),
      NextToken: v.pipe(
        v.string(),
        v.description(
          ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
        ),
      ),
    }),
  ),
  response: DescribeDomainAutoTunesResponseSchema,
})

export const get20150101EsDomainDomainNameProgressHandler = defineHandler({
  param: v.object({
    DomainName: v.pipe(
      v.pipe(v.string(), v.regex(/[a-z][a-z0-9\-]+/), v.minCodePoints(3), v.maxCodePoints(28)),
      v.description(
        'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
      ),
    ),
  }),
  query: v.partial(
    v.object({
      changeid: v.pipe(
        v.string(),
        v.regex(/\p{XDigit}{8}-\p{XDigit}{4}-\p{XDigit}{4}-\p{XDigit}{4}-\p{XDigit}{12}/u),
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
  response: DescribeDomainChangeProgressResponseSchema,
})

export const get20150101EsDomainDomainNameConfigHandler = defineHandler({
  param: v.object({
    DomainName: v.pipe(
      v.pipe(v.string(), v.regex(/[a-z][a-z0-9\-]+/), v.minCodePoints(3), v.maxCodePoints(28)),
      v.description(
        'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
      ),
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
  response: DescribeElasticsearchDomainConfigResponseSchema,
})

export const post20150101EsDomainDomainNameConfigHandler = defineHandler({
  param: v.object({
    DomainName: v.pipe(
      v.pipe(v.string(), v.regex(/[a-z][a-z0-9\-]+/), v.minCodePoints(3), v.maxCodePoints(28)),
      v.description(
        'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
      ),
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
  json: v.partial(
    v.object({
      ElasticsearchClusterConfig: v.pipe(
        v.partial(
          v.object({
            InstanceType: v.intersect([
              ESPartitionInstanceTypeSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The instance type for an Elasticsearch cluster. UltraWarm instance types are not supported for data instances.',
                ),
              ),
            ]),
            InstanceCount: v.intersect([
              IntegerClassSchema,
              v.pipe(
                v.any(),
                v.description('The number of instances in the specified domain cluster.'),
              ),
            ]),
            DedicatedMasterEnabled: v.intersect([
              BooleanSchema,
              v.pipe(
                v.any(),
                v.description(
                  'A boolean value to indicate whether a dedicated master node is enabled. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-managedomains.html#es-managedomains-dedicatedmasternodes" target="_blank">About Dedicated Master Nodes</a> for more information.',
                ),
              ),
            ]),
            ZoneAwarenessEnabled: v.intersect([
              BooleanSchema,
              v.pipe(
                v.any(),
                v.description(
                  'A boolean value to indicate whether zone awareness is enabled. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-managedomains.html#es-managedomains-zoneawareness" target="_blank">About Zone Awareness</a> for more information.',
                ),
              ),
            ]),
            ZoneAwarenessConfig: v.intersect([
              ZoneAwarenessConfigSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Specifies the zone awareness configuration for a domain when zone awareness is enabled.',
                ),
              ),
            ]),
            DedicatedMasterType: v.intersect([
              ESPartitionInstanceTypeSchema,
              v.pipe(v.any(), v.description('The instance type for a dedicated master node.')),
            ]),
            DedicatedMasterCount: v.intersect([
              IntegerClassSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Total number of dedicated master nodes, active and on standby, for the cluster.',
                ),
              ),
            ]),
            WarmEnabled: v.intersect([
              BooleanSchema,
              v.pipe(v.any(), v.description('True to enable warm storage.')),
            ]),
            WarmType: v.intersect([
              ESWarmPartitionInstanceTypeSchema,
              v.pipe(
                v.any(),
                v.description("The instance type for the Elasticsearch cluster's warm nodes."),
              ),
            ]),
            WarmCount: v.intersect([
              IntegerClassSchema,
              v.pipe(v.any(), v.description('The number of warm nodes in the cluster.')),
            ]),
            ColdStorageOptions: v.intersect([
              ColdStorageOptionsSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Specifies the <code>ColdStorageOptions</code> config for Elasticsearch Domain',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Specifies the configuration for the domain cluster, such as the type and number of instances.',
        ),
      ),
      EBSOptions: v.pipe(
        v.partial(
          v.object({
            EBSEnabled: v.intersect([
              BooleanSchema,
              v.pipe(v.any(), v.description('Specifies whether EBS-based storage is enabled.')),
            ]),
            VolumeType: v.intersect([
              VolumeTypeSchema,
              v.pipe(v.any(), v.description(' Specifies the volume type for EBS-based storage.')),
            ]),
            VolumeSize: v.intersect([
              IntegerClassSchema,
              v.pipe(v.any(), v.description(' Integer to specify the size of an EBS volume.')),
            ]),
            Iops: v.intersect([
              IntegerClassSchema,
              v.pipe(
                v.any(),
                v.description('Specifies the IOPS for Provisioned IOPS And GP3 EBS volume (SSD).'),
              ),
            ]),
            Throughput: v.intersect([
              IntegerClassSchema,
              v.pipe(v.any(), v.description('Specifies the Throughput for GP3 EBS volume (SSD).')),
            ]),
          }),
        ),
        v.description(
          'Options to enable, disable, and specify the properties of EBS storage volumes. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-ebs" target="_blank"> Configuring EBS-based Storage</a>.',
        ),
      ),
      SnapshotOptions: v.pipe(
        v.partial(
          v.object({
            AutomatedSnapshotStartHour: v.intersect([
              IntegerClassSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Specifies the time, in UTC format, when the service takes a daily automated snapshot of the specified Elasticsearch domain. Default value is <code>0</code> hours.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Specifies the time, in UTC format, when the service takes a daily automated snapshot of the specified Elasticsearch domain. Default value is <code>0</code> hours.',
        ),
      ),
      VPCOptions: v.pipe(
        v.partial(
          v.object({
            SubnetIds: v.intersect([
              StringListSchema,
              v.pipe(v.any(), v.description('Specifies the subnets for VPC endpoint.')),
            ]),
            SecurityGroupIds: v.intersect([
              StringListSchema,
              v.pipe(v.any(), v.description('Specifies the security groups for VPC endpoint.')),
            ]),
          }),
        ),
        v.description(
          'Options to specify the subnets and security groups for VPC endpoint. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-vpc.html" target="_blank"> VPC Endpoints for Amazon Elasticsearch Service Domains</a>.',
        ),
      ),
      CognitoOptions: v.pipe(
        v.partial(
          v.object({
            Enabled: v.intersect([
              BooleanSchema,
              v.pipe(
                v.any(),
                v.description('Specifies the option to enable Cognito for Kibana authentication.'),
              ),
            ]),
            UserPoolId: v.intersect([
              UserPoolIdSchema,
              v.pipe(
                v.any(),
                v.description('Specifies the Cognito user pool ID for Kibana authentication.'),
              ),
            ]),
            IdentityPoolId: v.intersect([
              IdentityPoolIdSchema,
              v.pipe(
                v.any(),
                v.description('Specifies the Cognito identity pool ID for Kibana authentication.'),
              ),
            ]),
            RoleArn: v.intersect([
              RoleArnSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Specifies the role ARN that provides Elasticsearch permissions for accessing Cognito resources.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Options to specify the Cognito user and identity pools for Kibana authentication. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-cognito-auth.html" target="_blank">Amazon Cognito Authentication for Kibana</a>.',
        ),
      ),
      AdvancedOptions: v.pipe(
        v.record(v.string(), StringSchema),
        v.description(
          '<p> Exposes select native Elasticsearch configuration values from <code>elasticsearch.yml</code>. Currently, the following advanced options are available:</p> <ul> <li>Option to allow references to indices in an HTTP request body. Must be <code>false</code> when configuring access to individual sub-resources. By default, the value is <code>true</code>. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-advanced-options" target="_blank">Configuration Advanced Options</a> for more information.</li> <li>Option to specify the percentage of heap space that is allocated to field data. By default, this setting is unbounded.</li> </ul> <p>For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-advanced-options">Configuring Advanced Options</a>.</p>',
        ),
      ),
      AccessPolicies: v.pipe(
        v.string(),
        v.description(
          'Access policy rules for an Elasticsearch domain service endpoints. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-access-policies" target="_blank">Configuring Access Policies</a> in the <i>Amazon Elasticsearch Service Developer Guide</i>. The maximum size of a policy document is 100 KB.',
        ),
      ),
      LogPublishingOptions: v.pipe(
        v.record(v.string(), LogPublishingOptionSchema),
        v.description(
          'Map of <code>LogType</code> and <code>LogPublishingOption</code>, each containing options to publish a given type of Elasticsearch log.',
        ),
      ),
      DomainEndpointOptions: v.pipe(
        v.partial(
          v.object({
            EnforceHTTPS: v.intersect([
              BooleanSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Specify if only HTTPS endpoint should be enabled for the Elasticsearch domain.',
                ),
              ),
            ]),
            TLSSecurityPolicy: v.intersect([
              TLSSecurityPolicySchema,
              v.pipe(
                v.any(),
                v.description(
                  'Specify the TLS security policy that needs to be applied to the HTTPS endpoint of Elasticsearch domain. <br/> It can be one of the following values: <ul> <li><b>Policy-Min-TLS-1-0-2019-07: </b> TLS security policy which supports TLSv1.0 and higher.</li> <li><b>Policy-Min-TLS-1-2-2019-07: </b> TLS security policy which supports only TLSv1.2</li> </ul> ',
                ),
              ),
            ]),
            CustomEndpointEnabled: v.intersect([
              BooleanSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Specify if custom endpoint should be enabled for the Elasticsearch domain.',
                ),
              ),
            ]),
            CustomEndpoint: v.intersect([
              DomainNameFqdnSchema,
              v.pipe(
                v.any(),
                v.description('Specify the fully qualified domain for your custom endpoint.'),
              ),
            ]),
            CustomEndpointCertificateArn: v.intersect([
              ARNSchema,
              v.pipe(
                v.any(),
                v.description('Specify ACM certificate ARN for your custom endpoint.'),
              ),
            ]),
          }),
        ),
        v.description('Options to configure endpoint for the Elasticsearch domain.'),
      ),
      AdvancedSecurityOptions: v.pipe(
        v.partial(
          v.object({
            Enabled: v.intersect([
              BooleanSchema,
              v.pipe(v.any(), v.description('True if advanced security is enabled.')),
            ]),
            InternalUserDatabaseEnabled: v.intersect([
              BooleanSchema,
              v.pipe(v.any(), v.description('True if the internal user database is enabled.')),
            ]),
            MasterUserOptions: v.intersect([
              MasterUserOptionsSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Credentials for the master user: username and password, ARN, or both.',
                ),
              ),
            ]),
            SAMLOptions: v.intersect([
              SAMLOptionsInputSchema,
              v.pipe(
                v.any(),
                v.description('Specifies the SAML application configuration for the domain.'),
              ),
            ]),
            AnonymousAuthEnabled: v.intersect([
              BooleanSchema,
              v.pipe(
                v.any(),
                v.description(
                  'True if Anonymous auth is enabled. Anonymous auth can be enabled only when AdvancedSecurity is enabled on existing domains.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Specifies the advanced security configuration: whether advanced security is enabled, whether the internal database option is enabled, master username and password (if internal database is enabled), and master user ARN (if IAM is enabled).',
        ),
      ),
      NodeToNodeEncryptionOptions: v.pipe(
        v.partial(
          v.object({
            Enabled: v.intersect([
              BooleanSchema,
              v.pipe(v.any(), v.description('Specify true to enable node-to-node encryption.')),
            ]),
          }),
        ),
        v.description('Specifies the node-to-node encryption options.'),
      ),
      EncryptionAtRestOptions: v.pipe(
        v.partial(
          v.object({
            Enabled: v.intersect([
              BooleanSchema,
              v.pipe(v.any(), v.description('Specifies the option to enable Encryption At Rest.')),
            ]),
            KmsKeyId: v.intersect([
              KmsKeyIdSchema,
              v.pipe(
                v.any(),
                v.description(' Specifies the KMS Key ID for Encryption At Rest options.'),
              ),
            ]),
          }),
        ),
        v.description('Specifies the Encryption At Rest Options.'),
      ),
      AutoTuneOptions: v.pipe(
        v.partial(
          v.object({
            DesiredState: v.intersect([
              AutoTuneDesiredStateSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Specifies the Auto-Tune desired state. Valid values are ENABLED, DISABLED. ',
                ),
              ),
            ]),
            RollbackOnDisable: v.intersect([
              RollbackOnDisableSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Specifies the rollback state while disabling Auto-Tune for the domain. Valid values are NO_ROLLBACK, DEFAULT_ROLLBACK. ',
                ),
              ),
            ]),
            MaintenanceSchedules: v.intersect([
              AutoTuneMaintenanceScheduleListSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Specifies list of maitenance schedules. See the <a href="https://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/auto-tune.html" target="_blank">Developer Guide</a> for more information.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Specifies the Auto-Tune options: the Auto-Tune desired state for the domain, rollback state when disabling Auto-Tune options and list of maintenance schedules.',
        ),
      ),
      DryRun: v.pipe(
        v.boolean(),
        v.description(
          ' This flag, when set to True, specifies whether the <code>UpdateElasticsearchDomain</code> request should return the results of validation checks without actually applying the change. This flag, when set to True, specifies the deployment mechanism through which the update shall be applied on the domain. This will not actually perform the Update. ',
        ),
      ),
    }),
  ),
  response: UpdateElasticsearchDomainConfigResponseSchema,
})

export const post20150101EsDomainInfoHandler = defineHandler({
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
    DomainNames: v.pipe(
      v.array(DomainNameSchema),
      v.description('A list of Elasticsearch domain names.'),
    ),
  }),
  response: DescribeElasticsearchDomainsResponseSchema,
})

export const get20150101EsInstanceTypeLimitsElasticsearchVersionInstanceTypeHandler = defineHandler(
  {
    param: v.object({
      InstanceType: v.picklist([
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
      ]),
      ElasticsearchVersion: v.pipe(
        v.string(),
        v.regex(/^[0-9]{1}\.[0-9]{1,2}$|^OpenSearch_[0-9]{1,2}\.[0-9]{1,2}$/),
      ),
    }),
    query: v.partial(
      v.object({
        domainName: v.pipe(
          v.pipe(v.string(), v.regex(/[a-z][a-z0-9\-]+/), v.minCodePoints(3), v.maxCodePoints(28)),
          v.description(
            'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          ),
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
    response: DescribeElasticsearchInstanceTypeLimitsResponseSchema,
  },
)

export const post20150101EsCcsInboundConnectionSearchHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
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
      Filters: v.pipe(
        v.array(FilterSchema),
        v.description(
          ' A list of filters used to match properties for inbound cross-cluster search connection. Available <code><a>Filter</a></code> names for this operation are: <ul> <li>cross-cluster-search-connection-id</li> <li>source-domain-info.domain-name</li> <li>source-domain-info.owner-id</li> <li>source-domain-info.region</li> <li>destination-domain-info.domain-name</li> </ul> ',
        ),
      ),
      MaxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.maxValue(100)),
        v.description(' Set this value to limit the number of results returned. '),
      ),
      NextToken: v.pipe(
        v.string(),
        v.description(
          ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
        ),
      ),
    }),
  ),
  response: DescribeInboundCrossClusterSearchConnectionsResponseSchema,
})

export const post20150101EsCcsOutboundConnectionSearchHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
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
      Filters: v.pipe(
        v.array(FilterSchema),
        v.description(
          ' A list of filters used to match properties for outbound cross-cluster search connection. Available <code><a>Filter</a></code> names for this operation are: <ul> <li>cross-cluster-search-connection-id</li> <li>destination-domain-info.domain-name</li> <li>destination-domain-info.owner-id</li> <li>destination-domain-info.region</li> <li>source-domain-info.domain-name</li> </ul> ',
        ),
      ),
      MaxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.maxValue(100)),
        v.description(' Set this value to limit the number of results returned. '),
      ),
      NextToken: v.pipe(
        v.string(),
        v.description(
          ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
        ),
      ),
    }),
  ),
  response: DescribeOutboundCrossClusterSearchConnectionsResponseSchema,
})

export const post20150101PackagesDescribeHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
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
      Filters: v.pipe(
        v.array(DescribePackagesFilterSchema),
        v.description(
          'A list of <code>DescribePackagesFilter</code> to filter the packages included in a <code>DescribePackages</code> response.',
        ),
      ),
      MaxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.maxValue(100)),
        v.description(' Set this value to limit the number of results returned. '),
      ),
      NextToken: v.pipe(
        v.string(),
        v.description(
          ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
        ),
      ),
    }),
  ),
  response: DescribePackagesResponseSchema,
})

export const get20150101EsReservedInstanceOfferingsHandler = defineHandler({
  query: v.partial(
    v.object({
      offeringId: v.pipe(
        v.string(),
        v.regex(/\p{XDigit}{8}-\p{XDigit}{4}-\p{XDigit}{4}-\p{XDigit}{4}-\p{XDigit}{12}/u),
      ),
      maxResults: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.maxValue(100),
        ),
        v.description(' Set this value to limit the number of results returned. '),
      ),
      nextToken: v.pipe(
        v.string(),
        v.description(
          ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
        ),
      ),
      MaxResults: v.string(),
      NextToken: v.string(),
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
  response: DescribeReservedElasticsearchInstanceOfferingsResponseSchema,
})

export const get20150101EsReservedInstancesHandler = defineHandler({
  query: v.partial(
    v.object({
      reservationId: v.pipe(
        v.string(),
        v.regex(/\p{XDigit}{8}-\p{XDigit}{4}-\p{XDigit}{4}-\p{XDigit}{4}-\p{XDigit}{12}/u),
      ),
      maxResults: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.maxValue(100),
        ),
        v.description(' Set this value to limit the number of results returned. '),
      ),
      nextToken: v.pipe(
        v.string(),
        v.description(
          ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
        ),
      ),
      MaxResults: v.string(),
      NextToken: v.string(),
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
  response: DescribeReservedElasticsearchInstancesResponseSchema,
})

export const post20150101EsVpcEndpointsDescribeHandler = defineHandler({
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
    VpcEndpointIds: v.pipe(
      v.array(VpcEndpointIdSchema),
      v.description('The unique identifiers of the endpoints to get information about.'),
    ),
  }),
  response: DescribeVpcEndpointsResponseSchema,
})

export const post20150101PackagesDissociatePackageIDDomainNameHandler = defineHandler({
  param: v.object({
    PackageID: v.string(),
    DomainName: v.pipe(
      v.pipe(v.string(), v.regex(/[a-z][a-z0-9\-]+/), v.minCodePoints(3), v.maxCodePoints(28)),
      v.description(
        'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
      ),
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
  response: DissociatePackageResponseSchema,
})

export const get20150101EsCompatibleVersionsHandler = defineHandler({
  query: v.partial(
    v.object({
      domainName: v.pipe(
        v.pipe(v.string(), v.regex(/[a-z][a-z0-9\-]+/), v.minCodePoints(3), v.maxCodePoints(28)),
        v.description(
          'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
        ),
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
  response: GetCompatibleElasticsearchVersionsResponseSchema,
})

export const get20150101PackagesPackageIDHistoryHandler = defineHandler({
  param: v.object({ PackageID: v.string() }),
  query: v.partial(
    v.object({
      maxResults: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.maxValue(100),
        ),
        v.description(' Set this value to limit the number of results returned. '),
      ),
      nextToken: v.pipe(
        v.string(),
        v.description(
          ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
        ),
      ),
      MaxResults: v.string(),
      NextToken: v.string(),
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
  response: GetPackageVersionHistoryResponseSchema,
})

export const get20150101EsUpgradeDomainDomainNameHistoryHandler = defineHandler({
  param: v.object({
    DomainName: v.pipe(
      v.pipe(v.string(), v.regex(/[a-z][a-z0-9\-]+/), v.minCodePoints(3), v.maxCodePoints(28)),
      v.description(
        'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
      ),
    ),
  }),
  query: v.partial(
    v.object({
      maxResults: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.maxValue(100),
        ),
        v.description(' Set this value to limit the number of results returned. '),
      ),
      nextToken: v.pipe(
        v.string(),
        v.description(
          ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
        ),
      ),
      MaxResults: v.string(),
      NextToken: v.string(),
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
  response: GetUpgradeHistoryResponseSchema,
})

export const get20150101EsUpgradeDomainDomainNameStatusHandler = defineHandler({
  param: v.object({
    DomainName: v.pipe(
      v.pipe(v.string(), v.regex(/[a-z][a-z0-9\-]+/), v.minCodePoints(3), v.maxCodePoints(28)),
      v.description(
        'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
      ),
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
  response: GetUpgradeStatusResponseSchema,
})

export const get20150101DomainHandler = defineHandler({
  query: v.partial(v.object({ engineType: v.picklist(['OpenSearch', 'Elasticsearch']) })),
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
  response: ListDomainNamesResponseSchema,
})

export const get20150101PackagesPackageIDDomainsHandler = defineHandler({
  param: v.object({ PackageID: v.string() }),
  query: v.partial(
    v.object({
      maxResults: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.maxValue(100),
        ),
        v.description(' Set this value to limit the number of results returned. '),
      ),
      nextToken: v.pipe(
        v.string(),
        v.description(
          ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
        ),
      ),
      MaxResults: v.string(),
      NextToken: v.string(),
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
  response: ListDomainsForPackageResponseSchema,
})

export const get20150101EsInstanceTypesElasticsearchVersionHandler = defineHandler({
  param: v.object({
    ElasticsearchVersion: v.pipe(
      v.string(),
      v.regex(/^[0-9]{1}\.[0-9]{1,2}$|^OpenSearch_[0-9]{1,2}\.[0-9]{1,2}$/),
    ),
  }),
  query: v.partial(
    v.object({
      domainName: v.pipe(
        v.pipe(v.string(), v.regex(/[a-z][a-z0-9\-]+/), v.minCodePoints(3), v.maxCodePoints(28)),
        v.description(
          'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
        ),
      ),
      maxResults: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.maxValue(100),
        ),
        v.description(' Set this value to limit the number of results returned. '),
      ),
      nextToken: v.pipe(
        v.string(),
        v.description(
          ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
        ),
      ),
      MaxResults: v.string(),
      NextToken: v.string(),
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
  response: ListElasticsearchInstanceTypesResponseSchema,
})

export const get20150101EsVersionsHandler = defineHandler({
  query: v.partial(
    v.object({
      maxResults: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.maxValue(100),
        ),
        v.description(' Set this value to limit the number of results returned. '),
      ),
      nextToken: v.pipe(
        v.string(),
        v.description(
          ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
        ),
      ),
      MaxResults: v.string(),
      NextToken: v.string(),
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
  response: ListElasticsearchVersionsResponseSchema,
})

export const get20150101DomainDomainNamePackagesHandler = defineHandler({
  param: v.object({
    DomainName: v.pipe(
      v.pipe(v.string(), v.regex(/[a-z][a-z0-9\-]+/), v.minCodePoints(3), v.maxCodePoints(28)),
      v.description(
        'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
      ),
    ),
  }),
  query: v.partial(
    v.object({
      maxResults: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.maxValue(100),
        ),
        v.description(' Set this value to limit the number of results returned. '),
      ),
      nextToken: v.pipe(
        v.string(),
        v.description(
          ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
        ),
      ),
      MaxResults: v.string(),
      NextToken: v.string(),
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
  response: ListPackagesForDomainResponseSchema,
})

export const get20150101TagsArnHandler = defineHandler({
  query: v.object({
    arn: v.pipe(
      v.string(),
      v.description(
        'The Amazon Resource Name (ARN) of the Elasticsearch domain. See <a href="http://docs.aws.amazon.com/IAM/latest/UserGuide/index.html?Using_Identifiers.html" target="_blank">Identifiers for IAM Entities</a> in <i>Using AWS Identity and Access Management</i> for more information.',
      ),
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
  response: ListTagsResponseSchema,
})

export const get20150101EsDomainDomainNameListVpcEndpointAccessHandler = defineHandler({
  param: v.object({
    DomainName: v.pipe(
      v.pipe(v.string(), v.regex(/[a-z][a-z0-9\-]+/), v.minCodePoints(3), v.maxCodePoints(28)),
      v.description(
        'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
      ),
    ),
  }),
  query: v.partial(
    v.object({
      nextToken: v.pipe(
        v.string(),
        v.description(
          ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
        ),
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
  response: ListVpcEndpointAccessResponseSchema,
})

export const get20150101EsDomainDomainNameVpcEndpointsHandler = defineHandler({
  param: v.object({
    DomainName: v.pipe(
      v.pipe(v.string(), v.regex(/[a-z][a-z0-9\-]+/), v.minCodePoints(3), v.maxCodePoints(28)),
      v.description(
        'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
      ),
    ),
  }),
  query: v.partial(
    v.object({
      nextToken: v.pipe(
        v.string(),
        v.description(
          ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
        ),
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
  response: ListVpcEndpointsForDomainResponseSchema,
})

export const post20150101EsPurchaseReservedInstanceOfferingHandler = defineHandler({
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
    ReservedElasticsearchInstanceOfferingId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/\p{XDigit}{8}-\p{XDigit}{4}-\p{XDigit}{4}-\p{XDigit}{4}-\p{XDigit}{12}/u),
      ),
      v.description('The ID of the reserved Elasticsearch instance offering to purchase.'),
    ),
    ReservationName: v.pipe(
      v.pipe(v.string(), v.minCodePoints(5), v.maxCodePoints(64)),
      v.description('A customer-specified identifier to track this reservation.'),
    ),
    InstanceCount: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description('Specifies the number of EC2 instances in the Elasticsearch domain.'),
      ),
    ),
  }),
  response: PurchaseReservedElasticsearchInstanceOfferingResponseSchema,
})

export const put20150101EsCcsInboundConnectionConnectionIdRejectHandler = defineHandler({
  param: v.object({ ConnectionId: v.string() }),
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
  response: RejectInboundCrossClusterSearchConnectionResponseSchema,
})

export const post20150101TagsRemovalHandler = defineHandler({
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
    ARN: v.pipe(
      v.string(),
      v.description(
        'The Amazon Resource Name (ARN) of the Elasticsearch domain. See <a href="http://docs.aws.amazon.com/IAM/latest/UserGuide/index.html?Using_Identifiers.html" target="_blank">Identifiers for IAM Entities</a> in <i>Using AWS Identity and Access Management</i> for more information.',
      ),
    ),
    TagKeys: v.pipe(
      v.array(StringSchema),
      v.description(
        'Specifies the <code>TagKey</code> list which you want to remove from the Elasticsearch domain.',
      ),
    ),
  }),
})

export const post20150101EsDomainDomainNameRevokeVpcEndpointAccessHandler = defineHandler({
  param: v.object({
    DomainName: v.pipe(
      v.pipe(v.string(), v.regex(/[a-z][a-z0-9\-]+/), v.minCodePoints(3), v.maxCodePoints(28)),
      v.description(
        'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
      ),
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
    Account: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      v.description('The account ID to revoke access from.'),
    ),
  }),
  response: RevokeVpcEndpointAccessResponseSchema,
})

export const post20150101EsServiceSoftwareUpdateStartHandler = defineHandler({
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
    DomainName: v.pipe(
      v.pipe(v.string(), v.regex(/[a-z][a-z0-9\-]+/), v.minCodePoints(3), v.maxCodePoints(28)),
      v.description(
        'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
      ),
    ),
  }),
  response: StartElasticsearchServiceSoftwareUpdateResponseSchema,
})

export const post20150101PackagesUpdateHandler = defineHandler({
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
    PackageID: v.pipe(v.string(), v.description('Unique identifier for the package.')),
    PackageSource: v.pipe(
      v.partial(
        v.object({
          S3BucketName: v.intersect([
            S3BucketNameSchema,
            v.pipe(v.any(), v.description('Name of the bucket containing the package.')),
          ]),
          S3Key: v.intersect([
            S3KeySchema,
            v.pipe(v.any(), v.description('Key (file name) of the package.')),
          ]),
        }),
      ),
      v.description(
        'The S3 location for importing the package specified as <code>S3BucketName</code> and <code>S3Key</code>',
      ),
    ),
    PackageDescription: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(1024)),
        v.description('New description of the package.'),
      ),
    ),
    CommitMessage: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(160)),
        v.description(
          'An info message for the new version which will be shown as part of <code>GetPackageVersionHistoryResponse</code>.',
        ),
      ),
    ),
  }),
  response: UpdatePackageResponseSchema,
})

export const post20150101EsVpcEndpointsUpdateHandler = defineHandler({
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
    VpcEndpointId: v.pipe(
      v.pipe(v.string(), v.regex(/^aos-[a-zA-Z0-9]*$/), v.minCodePoints(5), v.maxCodePoints(256)),
      v.description('Unique identifier of the VPC endpoint to be updated.'),
    ),
    VpcOptions: v.pipe(
      v.partial(
        v.object({
          SubnetIds: v.intersect([
            StringListSchema,
            v.pipe(v.any(), v.description('Specifies the subnets for VPC endpoint.')),
          ]),
          SecurityGroupIds: v.intersect([
            StringListSchema,
            v.pipe(v.any(), v.description('Specifies the security groups for VPC endpoint.')),
          ]),
        }),
      ),
      v.description(
        'Options to specify the subnets and security groups for VPC endpoint. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-vpc.html" target="_blank"> VPC Endpoints for Amazon Elasticsearch Service Domains</a>.',
      ),
    ),
  }),
  response: UpdateVpcEndpointResponseSchema,
})

export const post20150101EsUpgradeDomainHandler = defineHandler({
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
    DomainName: v.pipe(
      v.pipe(v.string(), v.regex(/[a-z][a-z0-9\-]+/), v.minCodePoints(3), v.maxCodePoints(28)),
      v.description(
        'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
      ),
    ),
    TargetVersion: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]{1}\.[0-9]{1,2}$|^OpenSearch_[0-9]{1,2}\.[0-9]{1,2}$/)),
      v.description('The version of Elasticsearch that you intend to upgrade the domain to.'),
    ),
    PerformCheckOnly: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          ' This flag, when set to True, indicates that an Upgrade Eligibility Check needs to be performed. This will not actually perform the Upgrade. ',
        ),
      ),
    ),
  }),
  response: UpgradeElasticsearchDomainResponseSchema,
})
