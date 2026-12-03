import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const OwnerIdSchema = z.string().length(12)

export type OwnerId = z.infer<typeof OwnerIdSchema>

export const DomainNameSchema = z
  .string()
  .regex(/[a-z][a-z0-9\-]+/)
  .min(3)
  .max(28)
  .meta({
    description:
      'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
  })

export type DomainName = z.infer<typeof DomainNameSchema>

export const RegionSchema = z.string()

export type Region = z.infer<typeof RegionSchema>

export const DomainInformationSchema = z.object({
  OwnerId: OwnerIdSchema.exactOptional(),
  DomainName: DomainNameSchema,
  Region: RegionSchema.exactOptional(),
})

export type DomainInformation = z.infer<typeof DomainInformationSchema>

export const CrossClusterSearchConnectionIdSchema = z.string()

export type CrossClusterSearchConnectionId = z.infer<typeof CrossClusterSearchConnectionIdSchema>

export const InboundCrossClusterSearchConnectionStatusCodeSchema = z.enum([
  'PENDING_ACCEPTANCE',
  'APPROVED',
  'REJECTING',
  'REJECTED',
  'DELETING',
  'DELETED',
])

export type InboundCrossClusterSearchConnectionStatusCode = z.infer<
  typeof InboundCrossClusterSearchConnectionStatusCodeSchema
>

export const CrossClusterSearchConnectionStatusMessageSchema = z.string()

export type CrossClusterSearchConnectionStatusMessage = z.infer<
  typeof CrossClusterSearchConnectionStatusMessageSchema
>

export const InboundCrossClusterSearchConnectionStatusSchema = z
  .object({
    StatusCode: z
      .intersection(
        InboundCrossClusterSearchConnectionStatusCodeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The state code for inbound connection. This can be one of the following:</p> <ul> <li>PENDING_ACCEPTANCE: Inbound connection is not yet accepted by destination domain owner.</li> <li>APPROVED: Inbound connection is pending acceptance by destination domain owner.</li> <li>REJECTING: Inbound connection rejection is in process.</li> <li>REJECTED: Inbound connection is rejected.</li> <li>DELETING: Inbound connection deletion is in progress.</li> <li>DELETED: Inbound connection is deleted and cannot be used further.</li> </ul>',
          }),
      )
      .exactOptional(),
    Message: z
      .intersection(
        CrossClusterSearchConnectionStatusMessageSchema,
        z
          .any()
          .meta({
            description: 'Specifies verbose information for the inbound connection status.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Specifies the coonection status of an inbound cross-cluster search connection.',
  })

export type InboundCrossClusterSearchConnectionStatus = z.infer<
  typeof InboundCrossClusterSearchConnectionStatusSchema
>

export const InboundCrossClusterSearchConnectionSchema = z
  .object({
    SourceDomainInfo: z
      .intersection(
        DomainInformationSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the <code><a>DomainInformation</a></code> for the source Elasticsearch domain.',
          }),
      )
      .exactOptional(),
    DestinationDomainInfo: z
      .intersection(
        DomainInformationSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the <code><a>DomainInformation</a></code> for the destination Elasticsearch domain.',
          }),
      )
      .exactOptional(),
    CrossClusterSearchConnectionId: z
      .intersection(
        CrossClusterSearchConnectionIdSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the connection id for the inbound cross-cluster search connection.',
          }),
      )
      .exactOptional(),
    ConnectionStatus: z
      .intersection(
        InboundCrossClusterSearchConnectionStatusSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the <code><a>InboundCrossClusterSearchConnectionStatus</a></code> for the outbound connection.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies details of an inbound connection.' })

export type InboundCrossClusterSearchConnection = z.infer<
  typeof InboundCrossClusterSearchConnectionSchema
>

export const AcceptInboundCrossClusterSearchConnectionResponseSchema = z
  .object({
    CrossClusterSearchConnection: z
      .intersection(
        InboundCrossClusterSearchConnectionSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the <code><a>InboundCrossClusterSearchConnection</a></code> of accepted inbound connection. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The result of a <code><a>AcceptInboundCrossClusterSearchConnection</a></code> operation. Contains details of accepted inbound connection.',
  })

export type AcceptInboundCrossClusterSearchConnectionResponse = z.infer<
  typeof AcceptInboundCrossClusterSearchConnectionResponseSchema
>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const LimitExceededExceptionSchema = z.any()

export type LimitExceededException = z.infer<typeof LimitExceededExceptionSchema>

export const DisabledOperationExceptionSchema = z.any()

export type DisabledOperationException = z.infer<typeof DisabledOperationExceptionSchema>

export const TagKeySchema = z
  .string()
  .min(1)
  .max(128)
  .meta({
    description:
      'A string of length from 1 to 128 characters that specifies the key for a Tag. Tag keys must be unique for the Elasticsearch domain to which they are attached.',
  })

export type TagKey = z.infer<typeof TagKeySchema>

export const TagValueSchema = z
  .string()
  .min(0)
  .max(256)
  .meta({
    description:
      'A string of length from 0 to 256 characters that specifies the value for a Tag. Tag values can be null and do not have to be unique in a tag set.',
  })

export type TagValue = z.infer<typeof TagValueSchema>

export const TagSchema = z
  .object({
    Key: z.intersection(
      TagKeySchema,
      z
        .any()
        .meta({
          description:
            'Specifies the <code>TagKey</code>, the name of the tag. Tag keys must be unique for the Elasticsearch domain to which they are attached.',
        }),
    ),
    Value: z.intersection(
      TagValueSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the <code>TagValue</code>, the value assigned to the corresponding tag key. Tag values can be null and do not have to be unique in a tag set. For example, you can have a key value pair in a tag set of <code>project : Trinity</code> and <code>cost-center : Trinity</code>',
        }),
    ),
  })
  .meta({ description: 'Specifies a key value pair for a resource tag.' })

export type Tag = z.infer<typeof TagSchema>

export const BaseExceptionSchema = z.any()

export type BaseException = z.infer<typeof BaseExceptionSchema>

export const ValidationExceptionSchema = z.any()

export type ValidationException = z.infer<typeof ValidationExceptionSchema>

export const InternalExceptionSchema = z.any()

export type InternalException = z.infer<typeof InternalExceptionSchema>

export const PackageIDSchema = z.string()

export type PackageID = z.infer<typeof PackageIDSchema>

export const PackageNameSchema = z
  .string()
  .regex(/[a-z][a-z0-9\-]+/)
  .min(3)
  .max(28)

export type PackageName = z.infer<typeof PackageNameSchema>

export const PackageTypeSchema = z.literal('TXT-DICTIONARY')

export type PackageType = z.infer<typeof PackageTypeSchema>

export const LastUpdatedSchema = z.iso.datetime({ offset: true })

export type LastUpdated = z.infer<typeof LastUpdatedSchema>

export const DomainPackageStatusSchema = z.enum([
  'ASSOCIATING',
  'ASSOCIATION_FAILED',
  'ACTIVE',
  'DISSOCIATING',
  'DISSOCIATION_FAILED',
])

export type DomainPackageStatus = z.infer<typeof DomainPackageStatusSchema>

export const PackageVersionSchema = z.string()

export type PackageVersion = z.infer<typeof PackageVersionSchema>

export const ReferencePathSchema = z.string()

export type ReferencePath = z.infer<typeof ReferencePathSchema>

export const ErrorTypeSchema = z.string()

export type ErrorType = z.infer<typeof ErrorTypeSchema>

export const ErrorMessageSchema = z.string()

export type ErrorMessage = z.infer<typeof ErrorMessageSchema>

export const ErrorDetailsSchema = z.object({
  ErrorType: ErrorTypeSchema.exactOptional(),
  ErrorMessage: ErrorMessageSchema.exactOptional(),
})

export type ErrorDetails = z.infer<typeof ErrorDetailsSchema>

export const DomainPackageDetailsSchema = z
  .object({
    PackageID: z
      .intersection(PackageIDSchema, z.any().meta({ description: 'Internal ID of the package.' }))
      .exactOptional(),
    PackageName: z
      .intersection(
        PackageNameSchema,
        z.any().meta({ description: 'User specified name of the package.' }),
      )
      .exactOptional(),
    PackageType: z
      .intersection(
        PackageTypeSchema,
        z.any().meta({ description: 'Currently supports only TXT-DICTIONARY.' }),
      )
      .exactOptional(),
    LastUpdated: z
      .intersection(
        LastUpdatedSchema,
        z
          .any()
          .meta({ description: 'Timestamp of the most-recent update to the association status.' }),
      )
      .exactOptional(),
    DomainName: z
      .intersection(
        DomainNameSchema,
        z.any().meta({ description: "Name of the domain you've associated a package with." }),
      )
      .exactOptional(),
    DomainPackageStatus: z
      .intersection(
        DomainPackageStatusSchema,
        z
          .any()
          .meta({
            description:
              'State of the association. Values are ASSOCIATING/ASSOCIATION_FAILED/ACTIVE/DISSOCIATING/DISSOCIATION_FAILED.',
          }),
      )
      .exactOptional(),
    PackageVersion: PackageVersionSchema.exactOptional(),
    ReferencePath: z
      .intersection(
        ReferencePathSchema,
        z
          .any()
          .meta({
            description:
              'The relative path on Amazon ES nodes, which can be used as synonym_path when the package is synonym file.',
          }),
      )
      .exactOptional(),
    ErrorDetails: z
      .intersection(
        ErrorDetailsSchema,
        z
          .any()
          .meta({
            description:
              'Additional information if the package is in an error state. Null otherwise.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information on a package that is associated with a domain.' })

export type DomainPackageDetails = z.infer<typeof DomainPackageDetailsSchema>

export const AssociatePackageResponseSchema = z
  .object({
    DomainPackageDetails: z
      .intersection(
        DomainPackageDetailsSchema,
        z.any().meta({ description: '<code>DomainPackageDetails</code>' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Container for response returned by <code> <a>AssociatePackage</a> </code> operation. ',
  })

export type AssociatePackageResponse = z.infer<typeof AssociatePackageResponseSchema>

export const AccessDeniedExceptionSchema = z.any()

export type AccessDeniedException = z.infer<typeof AccessDeniedExceptionSchema>

export const ConflictExceptionSchema = z.any()

export type ConflictException = z.infer<typeof ConflictExceptionSchema>

export const PrincipalTypeSchema = z
  .enum(['AWS_ACCOUNT', 'AWS_SERVICE'])
  .meta({
    description:
      'Specifies the type of AWS account permitted to manage VPC endpoints.: <ul> <li>AWS_ACCOUNT: Indicates that the account is owned by an AWS user.</li> <li>AWS_SERVICE: Indicates the the account is owned by an AWS service.</li> </ul> ',
  })

export type PrincipalType = z.infer<typeof PrincipalTypeSchema>

export const StringSchema = z.string()

export type String = z.infer<typeof StringSchema>

export const AuthorizedPrincipalSchema = z
  .object({
    PrincipalType: z
      .intersection(PrincipalTypeSchema, z.any().meta({ description: 'The type of principal.' }))
      .exactOptional(),
    Principal: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The IAM principal that is allowed access to the domain.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about an account or service that has access to an Amazon OpenSearch Service domain through the use of an interface VPC endpoint.',
  })

export type AuthorizedPrincipal = z.infer<typeof AuthorizedPrincipalSchema>

export const AuthorizeVpcEndpointAccessResponseSchema = z
  .object({
    AuthorizedPrincipal: z.intersection(
      AuthorizedPrincipalSchema,
      z
        .any()
        .meta({
          description:
            'Information about the account or service that was provided access to the domain.',
        }),
    ),
  })
  .meta({
    description:
      'Container for response parameters to the <code><a>AuthorizeVpcEndpointAccess</a></code> operation. Contains the account ID and the type of the account being authorized to access the VPC endpoint.',
  })

export type AuthorizeVpcEndpointAccessResponse = z.infer<
  typeof AuthorizeVpcEndpointAccessResponseSchema
>

export const BooleanSchema = z.boolean()

export type Boolean = z.infer<typeof BooleanSchema>

export const DeploymentStatusSchema = z.enum([
  'PENDING_UPDATE',
  'IN_PROGRESS',
  'COMPLETED',
  'NOT_ELIGIBLE',
  'ELIGIBLE',
])

export type DeploymentStatus = z.infer<typeof DeploymentStatusSchema>

export const DeploymentCloseDateTimeStampSchema = z.iso.datetime({ offset: true })

export type DeploymentCloseDateTimeStamp = z.infer<typeof DeploymentCloseDateTimeStampSchema>

export const ServiceSoftwareOptionsSchema = z
  .object({
    CurrentVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The current service software version that is present on the domain.',
          }),
      )
      .exactOptional(),
    NewVersion: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The new service software version if one is available.' }),
      )
      .exactOptional(),
    UpdateAvailable: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              '<code>True</code> if you are able to update you service software version. <code>False</code> if you are not able to update your service software version. ',
          }),
      )
      .exactOptional(),
    Cancellable: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              '<code>True</code> if you are able to cancel your service software version update. <code>False</code> if you are not able to cancel your service software version. ',
          }),
      )
      .exactOptional(),
    UpdateStatus: z
      .intersection(
        DeploymentStatusSchema,
        z
          .any()
          .meta({
            description:
              'The status of your service software update. This field can take the following values: <code>ELIGIBLE</code>, <code>PENDING_UPDATE</code>, <code>IN_PROGRESS</code>, <code>COMPLETED</code>, and <code>NOT_ELIGIBLE</code>.',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The description of the <code>UpdateStatus</code>.' }),
      )
      .exactOptional(),
    AutomatedUpdateDate: z
      .intersection(
        DeploymentCloseDateTimeStampSchema,
        z
          .any()
          .meta({
            description:
              'Timestamp, in Epoch time, until which you can manually request a service software update. After this date, we automatically update your service software.',
          }),
      )
      .exactOptional(),
    OptionalDeployment: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              '<code>True</code> if a service software is never automatically updated. <code>False</code> if a service software is automatically updated after <code>AutomatedUpdateDate</code>. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The current options of an Elasticsearch domain service software options.' })

export type ServiceSoftwareOptions = z.infer<typeof ServiceSoftwareOptionsSchema>

export const CancelElasticsearchServiceSoftwareUpdateResponseSchema = z
  .object({
    ServiceSoftwareOptions: z
      .intersection(
        ServiceSoftwareOptionsSchema,
        z
          .any()
          .meta({
            description: 'The current status of the Elasticsearch service software update.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The result of a <code>CancelElasticsearchServiceSoftwareUpdate</code> operation. Contains the status of the update.',
  })

export type CancelElasticsearchServiceSoftwareUpdateResponse = z.infer<
  typeof CancelElasticsearchServiceSoftwareUpdateResponseSchema
>

export const DomainIdSchema = z
  .string()
  .min(1)
  .max(64)
  .meta({ description: 'Unique identifier for an Elasticsearch domain.' })

export type DomainId = z.infer<typeof DomainIdSchema>

export const ARNSchema = z
  .string()
  .meta({
    description:
      'The Amazon Resource Name (ARN) of the Elasticsearch domain. See <a href="http://docs.aws.amazon.com/IAM/latest/UserGuide/index.html?Using_Identifiers.html" target="_blank">Identifiers for IAM Entities</a> in <i>Using AWS Identity and Access Management</i> for more information.',
  })

export type ARN = z.infer<typeof ARNSchema>

export const ServiceUrlSchema = z
  .string()
  .meta({
    description:
      'The endpoint to which service requests are submitted. For example, <code>search-imdb-movies-oopcnjfn6ugofer3zx5iadxxca.eu-west-1.es.amazonaws.com</code> or <code>doc-imdb-movies-oopcnjfn6ugofer3zx5iadxxca.eu-west-1.es.amazonaws.com</code>.',
  })

export type ServiceUrl = z.infer<typeof ServiceUrlSchema>

export const EndpointsMapSchema = z.record(z.string(), ServiceUrlSchema)

export type EndpointsMap = z.infer<typeof EndpointsMapSchema>

export const ElasticsearchVersionStringSchema = z
  .string()
  .regex(/^[0-9]{1}\.[0-9]{1,2}$|^OpenSearch_[0-9]{1,2}\.[0-9]{1,2}$/)

export type ElasticsearchVersionString = z.infer<typeof ElasticsearchVersionStringSchema>

export const ESPartitionInstanceTypeSchema = z.enum([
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

export type ESPartitionInstanceType = z.infer<typeof ESPartitionInstanceTypeSchema>

export const IntegerClassSchema = z.int()

export type IntegerClass = z.infer<typeof IntegerClassSchema>

export const ZoneAwarenessConfigSchema = z
  .object({
    AvailabilityZoneCount: z
      .intersection(
        IntegerClassSchema,
        z
          .any()
          .meta({
            description:
              'An integer value to indicate the number of availability zones for a domain when zone awareness is enabled. This should be equal to number of subnets if VPC endpoints is enabled',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the zone awareness configuration for the domain cluster, such as the number of availability zones.',
  })

export type ZoneAwarenessConfig = z.infer<typeof ZoneAwarenessConfigSchema>

export const ESWarmPartitionInstanceTypeSchema = z.enum([
  'ultrawarm1.medium.elasticsearch',
  'ultrawarm1.large.elasticsearch',
])

export type ESWarmPartitionInstanceType = z.infer<typeof ESWarmPartitionInstanceTypeSchema>

export const ColdStorageOptionsSchema = z
  .object({
    Enabled: z.intersection(
      BooleanSchema,
      z.any().meta({ description: 'Enable cold storage option. Accepted values true or false' }),
    ),
  })
  .meta({ description: 'Specifies the configuration for cold storage options such as enabled' })

export type ColdStorageOptions = z.infer<typeof ColdStorageOptionsSchema>

export const ElasticsearchClusterConfigSchema = z
  .object({
    InstanceType: z
      .intersection(
        ESPartitionInstanceTypeSchema,
        z
          .any()
          .meta({
            description:
              'The instance type for an Elasticsearch cluster. UltraWarm instance types are not supported for data instances.',
          }),
      )
      .exactOptional(),
    InstanceCount: z
      .intersection(
        IntegerClassSchema,
        z.any().meta({ description: 'The number of instances in the specified domain cluster.' }),
      )
      .exactOptional(),
    DedicatedMasterEnabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'A boolean value to indicate whether a dedicated master node is enabled. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-managedomains.html#es-managedomains-dedicatedmasternodes" target="_blank">About Dedicated Master Nodes</a> for more information.',
          }),
      )
      .exactOptional(),
    ZoneAwarenessEnabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'A boolean value to indicate whether zone awareness is enabled. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-managedomains.html#es-managedomains-zoneawareness" target="_blank">About Zone Awareness</a> for more information.',
          }),
      )
      .exactOptional(),
    ZoneAwarenessConfig: z
      .intersection(
        ZoneAwarenessConfigSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the zone awareness configuration for a domain when zone awareness is enabled.',
          }),
      )
      .exactOptional(),
    DedicatedMasterType: z
      .intersection(
        ESPartitionInstanceTypeSchema,
        z.any().meta({ description: 'The instance type for a dedicated master node.' }),
      )
      .exactOptional(),
    DedicatedMasterCount: z
      .intersection(
        IntegerClassSchema,
        z
          .any()
          .meta({
            description:
              'Total number of dedicated master nodes, active and on standby, for the cluster.',
          }),
      )
      .exactOptional(),
    WarmEnabled: z
      .intersection(BooleanSchema, z.any().meta({ description: 'True to enable warm storage.' }))
      .exactOptional(),
    WarmType: z
      .intersection(
        ESWarmPartitionInstanceTypeSchema,
        z
          .any()
          .meta({ description: "The instance type for the Elasticsearch cluster's warm nodes." }),
      )
      .exactOptional(),
    WarmCount: z
      .intersection(
        IntegerClassSchema,
        z.any().meta({ description: 'The number of warm nodes in the cluster.' }),
      )
      .exactOptional(),
    ColdStorageOptions: z
      .intersection(
        ColdStorageOptionsSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the <code>ColdStorageOptions</code> config for Elasticsearch Domain',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the configuration for the domain cluster, such as the type and number of instances.',
  })

export type ElasticsearchClusterConfig = z.infer<typeof ElasticsearchClusterConfigSchema>

export const VolumeTypeSchema = z
  .enum(['standard', 'gp2', 'io1', 'gp3'])
  .meta({
    description:
      ' The type of EBS volume, standard, gp2, gp3 or io1. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-ebs" target="_blank">Configuring EBS-based Storage</a>for more information.',
  })

export type VolumeType = z.infer<typeof VolumeTypeSchema>

export const EBSOptionsSchema = z
  .object({
    EBSEnabled: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Specifies whether EBS-based storage is enabled.' }),
      )
      .exactOptional(),
    VolumeType: z
      .intersection(
        VolumeTypeSchema,
        z.any().meta({ description: ' Specifies the volume type for EBS-based storage.' }),
      )
      .exactOptional(),
    VolumeSize: z
      .intersection(
        IntegerClassSchema,
        z.any().meta({ description: ' Integer to specify the size of an EBS volume.' }),
      )
      .exactOptional(),
    Iops: z
      .intersection(
        IntegerClassSchema,
        z
          .any()
          .meta({
            description: 'Specifies the IOPS for Provisioned IOPS And GP3 EBS volume (SSD).',
          }),
      )
      .exactOptional(),
    Throughput: z
      .intersection(
        IntegerClassSchema,
        z.any().meta({ description: 'Specifies the Throughput for GP3 EBS volume (SSD).' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Options to enable, disable, and specify the properties of EBS storage volumes. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-ebs" target="_blank"> Configuring EBS-based Storage</a>.',
  })

export type EBSOptions = z.infer<typeof EBSOptionsSchema>

export const PolicyDocumentSchema = z
  .string()
  .meta({
    description:
      'Access policy rules for an Elasticsearch domain service endpoints. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-access-policies" target="_blank">Configuring Access Policies</a> in the <i>Amazon Elasticsearch Service Developer Guide</i>. The maximum size of a policy document is 100 KB.',
  })

export type PolicyDocument = z.infer<typeof PolicyDocumentSchema>

export const SnapshotOptionsSchema = z
  .object({
    AutomatedSnapshotStartHour: z
      .intersection(
        IntegerClassSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the time, in UTC format, when the service takes a daily automated snapshot of the specified Elasticsearch domain. Default value is <code>0</code> hours.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the time, in UTC format, when the service takes a daily automated snapshot of the specified Elasticsearch domain. Default value is <code>0</code> hours.',
  })

export type SnapshotOptions = z.infer<typeof SnapshotOptionsSchema>

export const StringListSchema = z.array(StringSchema)

export type StringList = z.infer<typeof StringListSchema>

export const VPCDerivedInfoSchema = z
  .object({
    VPCId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The VPC Id for the Elasticsearch domain. Exists only if the domain was created with VPCOptions.',
          }),
      )
      .exactOptional(),
    SubnetIds: z
      .intersection(
        StringListSchema,
        z.any().meta({ description: 'Specifies the subnets for VPC endpoint.' }),
      )
      .exactOptional(),
    AvailabilityZones: z
      .intersection(
        StringListSchema,
        z
          .any()
          .meta({
            description:
              'The availability zones for the Elasticsearch domain. Exists only if the domain was created with VPCOptions.',
          }),
      )
      .exactOptional(),
    SecurityGroupIds: z
      .intersection(
        StringListSchema,
        z.any().meta({ description: 'Specifies the security groups for VPC endpoint.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Options to specify the subnets and security groups for VPC endpoint. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-vpc.html" target="_blank"> VPC Endpoints for Amazon Elasticsearch Service Domains</a>.',
  })

export type VPCDerivedInfo = z.infer<typeof VPCDerivedInfoSchema>

export const UserPoolIdSchema = z
  .string()
  .regex(/[\w-]+_[0-9a-zA-Z]+/)
  .min(1)
  .max(55)

export type UserPoolId = z.infer<typeof UserPoolIdSchema>

export const IdentityPoolIdSchema = z
  .string()
  .regex(/[\w-]+:[0-9a-f-]+/)
  .min(1)
  .max(55)

export type IdentityPoolId = z.infer<typeof IdentityPoolIdSchema>

export const RoleArnSchema = z.string().min(20).max(2048)

export type RoleArn = z.infer<typeof RoleArnSchema>

export const CognitoOptionsSchema = z
  .object({
    Enabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'Specifies the option to enable Cognito for Kibana authentication.',
          }),
      )
      .exactOptional(),
    UserPoolId: z
      .intersection(
        UserPoolIdSchema,
        z
          .any()
          .meta({ description: 'Specifies the Cognito user pool ID for Kibana authentication.' }),
      )
      .exactOptional(),
    IdentityPoolId: z
      .intersection(
        IdentityPoolIdSchema,
        z
          .any()
          .meta({
            description: 'Specifies the Cognito identity pool ID for Kibana authentication.',
          }),
      )
      .exactOptional(),
    RoleArn: z
      .intersection(
        RoleArnSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the role ARN that provides Elasticsearch permissions for accessing Cognito resources.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Options to specify the Cognito user and identity pools for Kibana authentication. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-cognito-auth.html" target="_blank">Amazon Cognito Authentication for Kibana</a>.',
  })

export type CognitoOptions = z.infer<typeof CognitoOptionsSchema>

export const KmsKeyIdSchema = z.string().min(1).max(500)

export type KmsKeyId = z.infer<typeof KmsKeyIdSchema>

export const EncryptionAtRestOptionsSchema = z
  .object({
    Enabled: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Specifies the option to enable Encryption At Rest.' }),
      )
      .exactOptional(),
    KmsKeyId: z
      .intersection(
        KmsKeyIdSchema,
        z.any().meta({ description: ' Specifies the KMS Key ID for Encryption At Rest options.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies the Encryption At Rest Options.' })

export type EncryptionAtRestOptions = z.infer<typeof EncryptionAtRestOptionsSchema>

export const NodeToNodeEncryptionOptionsSchema = z
  .object({
    Enabled: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Specify true to enable node-to-node encryption.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies the node-to-node encryption options.' })

export type NodeToNodeEncryptionOptions = z.infer<typeof NodeToNodeEncryptionOptionsSchema>

export const AdvancedOptionsSchema = z
  .record(z.string(), StringSchema)
  .meta({
    description:
      '<p> Exposes select native Elasticsearch configuration values from <code>elasticsearch.yml</code>. Currently, the following advanced options are available:</p> <ul> <li>Option to allow references to indices in an HTTP request body. Must be <code>false</code> when configuring access to individual sub-resources. By default, the value is <code>true</code>. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-advanced-options" target="_blank">Configuration Advanced Options</a> for more information.</li> <li>Option to specify the percentage of heap space that is allocated to field data. By default, this setting is unbounded.</li> </ul> <p>For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-advanced-options">Configuring Advanced Options</a>.</p>',
  })

export type AdvancedOptions = z.infer<typeof AdvancedOptionsSchema>

export const CloudWatchLogsLogGroupArnSchema = z
  .string()
  .meta({ description: 'ARN of the Cloudwatch log group to which log needs to be published.' })

export type CloudWatchLogsLogGroupArn = z.infer<typeof CloudWatchLogsLogGroupArnSchema>

export const LogPublishingOptionSchema = z
  .object({
    CloudWatchLogsLogGroupArn: CloudWatchLogsLogGroupArnSchema.exactOptional(),
    Enabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: ' Specifies whether given log publishing option is enabled or not.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Log Publishing option that is set for given domain. <br/>Attributes and their details: <ul> <li>CloudWatchLogsLogGroupArn: ARN of the Cloudwatch log group to which log needs to be published.</li> <li>Enabled: Whether the log publishing for given log type is enabled or not</li> </ul> ',
  })

export type LogPublishingOption = z.infer<typeof LogPublishingOptionSchema>

export const LogPublishingOptionsSchema = z.record(z.string(), LogPublishingOptionSchema)

export type LogPublishingOptions = z.infer<typeof LogPublishingOptionsSchema>

export const TLSSecurityPolicySchema = z.enum([
  'Policy-Min-TLS-1-0-2019-07',
  'Policy-Min-TLS-1-2-2019-07',
])

export type TLSSecurityPolicy = z.infer<typeof TLSSecurityPolicySchema>

export const DomainNameFqdnSchema = z
  .string()
  .regex(/^(((?!-)[A-Za-z0-9-]{0,62}[A-Za-z0-9])\.)+((?!-)[A-Za-z0-9-]{1,62}[A-Za-z0-9])$/)
  .min(1)
  .max(255)

export type DomainNameFqdn = z.infer<typeof DomainNameFqdnSchema>

export const DomainEndpointOptionsSchema = z
  .object({
    EnforceHTTPS: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specify if only HTTPS endpoint should be enabled for the Elasticsearch domain.',
          }),
      )
      .exactOptional(),
    TLSSecurityPolicy: z
      .intersection(
        TLSSecurityPolicySchema,
        z
          .any()
          .meta({
            description:
              'Specify the TLS security policy that needs to be applied to the HTTPS endpoint of Elasticsearch domain. <br/> It can be one of the following values: <ul> <li><b>Policy-Min-TLS-1-0-2019-07: </b> TLS security policy which supports TLSv1.0 and higher.</li> <li><b>Policy-Min-TLS-1-2-2019-07: </b> TLS security policy which supports only TLSv1.2</li> </ul> ',
          }),
      )
      .exactOptional(),
    CustomEndpointEnabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specify if custom endpoint should be enabled for the Elasticsearch domain.',
          }),
      )
      .exactOptional(),
    CustomEndpoint: z
      .intersection(
        DomainNameFqdnSchema,
        z
          .any()
          .meta({ description: 'Specify the fully qualified domain for your custom endpoint.' }),
      )
      .exactOptional(),
    CustomEndpointCertificateArn: z
      .intersection(
        ARNSchema,
        z.any().meta({ description: 'Specify ACM certificate ARN for your custom endpoint.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Options to configure endpoint for the Elasticsearch domain.' })

export type DomainEndpointOptions = z.infer<typeof DomainEndpointOptionsSchema>

export const SAMLMetadataSchema = z.string().min(1).max(1048576)

export type SAMLMetadata = z.infer<typeof SAMLMetadataSchema>

export const SAMLEntityIdSchema = z.string().min(8).max(512)

export type SAMLEntityId = z.infer<typeof SAMLEntityIdSchema>

export const SAMLIdpSchema = z
  .object({
    MetadataContent: z.intersection(
      SAMLMetadataSchema,
      z.any().meta({ description: 'The Metadata of the SAML application in xml format.' }),
    ),
    EntityId: z.intersection(
      SAMLEntityIdSchema,
      z
        .any()
        .meta({
          description: 'The unique Entity ID of the application in SAML Identity Provider.',
        }),
    ),
  })
  .meta({ description: "Specifies the SAML Identity Provider's information." })

export type SAMLIdp = z.infer<typeof SAMLIdpSchema>

export const SAMLOptionsOutputSchema = z
  .object({
    Enabled: z
      .intersection(BooleanSchema, z.any().meta({ description: 'True if SAML is enabled.' }))
      .exactOptional(),
    Idp: z
      .intersection(
        SAMLIdpSchema,
        z.any().meta({ description: "Describes the SAML Identity Provider's information." }),
      )
      .exactOptional(),
    SubjectKey: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The key used for matching the SAML Subject attribute.' }),
      )
      .exactOptional(),
    RolesKey: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The key used for matching the SAML Roles attribute.' }),
      )
      .exactOptional(),
    SessionTimeoutMinutes: z
      .intersection(
        IntegerClassSchema,
        z
          .any()
          .meta({
            description: 'The duration, in minutes, after which a user session becomes inactive.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the SAML application configured for the domain.' })

export type SAMLOptionsOutput = z.infer<typeof SAMLOptionsOutputSchema>

export const DisableTimestampSchema = z.iso.datetime({ offset: true })

export type DisableTimestamp = z.infer<typeof DisableTimestampSchema>

export const AdvancedSecurityOptionsSchema = z
  .object({
    Enabled: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'True if advanced security is enabled.' }),
      )
      .exactOptional(),
    InternalUserDatabaseEnabled: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'True if the internal user database is enabled.' }),
      )
      .exactOptional(),
    SAMLOptions: z
      .intersection(
        SAMLOptionsOutputSchema,
        z.any().meta({ description: 'Describes the SAML application configured for a domain.' }),
      )
      .exactOptional(),
    AnonymousAuthDisableDate: z
      .intersection(
        DisableTimestampSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the Anonymous Auth Disable Date when Anonymous Auth is enabled.',
          }),
      )
      .exactOptional(),
    AnonymousAuthEnabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'True if Anonymous auth is enabled. Anonymous auth can be enabled only when AdvancedSecurity is enabled on existing domains.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the advanced security configuration: whether advanced security is enabled, whether the internal database option is enabled.',
  })

export type AdvancedSecurityOptions = z.infer<typeof AdvancedSecurityOptionsSchema>

export const AutoTuneStateSchema = z
  .enum([
    'ENABLED',
    'DISABLED',
    'ENABLE_IN_PROGRESS',
    'DISABLE_IN_PROGRESS',
    'DISABLED_AND_ROLLBACK_SCHEDULED',
    'DISABLED_AND_ROLLBACK_IN_PROGRESS',
    'DISABLED_AND_ROLLBACK_COMPLETE',
    'DISABLED_AND_ROLLBACK_ERROR',
    'ERROR',
  ])
  .meta({
    description:
      'Specifies the Auto-Tune state for the Elasticsearch domain. For valid states see the <a href="https://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/auto-tune.html" target="_blank">Developer Guide</a>.',
  })

export type AutoTuneState = z.infer<typeof AutoTuneStateSchema>

export const AutoTuneOptionsOutputSchema = z
  .object({
    State: z
      .intersection(
        AutoTuneStateSchema,
        z
          .any()
          .meta({
            description: 'Specifies the <code>AutoTuneState</code> for the Elasticsearch domain.',
          }),
      )
      .exactOptional(),
    ErrorMessage: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'Specifies the error message while enabling or disabling the Auto-Tune.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the Auto-Tune options: the Auto-Tune desired state for the domain and list of maintenance schedules.',
  })

export type AutoTuneOptionsOutput = z.infer<typeof AutoTuneOptionsOutputSchema>

export const GUIDSchema = z
  .string()
  .regex(/\p{XDigit}{8}-\p{XDigit}{4}-\p{XDigit}{4}-\p{XDigit}{4}-\p{XDigit}{12}/u)

export type GUID = z.infer<typeof GUIDSchema>

export const MessageSchema = z.string().min(0).max(1024)

export type Message = z.infer<typeof MessageSchema>

export const ChangeProgressDetailsSchema = z
  .object({
    ChangeId: z
      .intersection(
        GUIDSchema,
        z
          .any()
          .meta({
            description:
              'The unique change identifier associated with a specific domain configuration change.',
          }),
      )
      .exactOptional(),
    Message: z
      .intersection(
        MessageSchema,
        z
          .any()
          .meta({
            description:
              'Contains an optional message associated with the domain configuration change.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies change details of the domain configuration change.' })

export type ChangeProgressDetails = z.infer<typeof ChangeProgressDetailsSchema>

export const ElasticsearchDomainStatusSchema = z
  .object({
    DomainId: z.intersection(
      DomainIdSchema,
      z
        .any()
        .meta({ description: 'The unique identifier for the specified Elasticsearch domain.' }),
    ),
    DomainName: z.intersection(
      DomainNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
        }),
    ),
    ARN: z.intersection(
      ARNSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon resource name (ARN) of an Elasticsearch domain. See <a href="http://docs.aws.amazon.com/IAM/latest/UserGuide/index.html?Using_Identifiers.html" target="_blank">Identifiers for IAM Entities</a> in <i>Using AWS Identity and Access Management</i> for more information.',
        }),
    ),
    Created: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'The domain creation status. <code>True</code> if the creation of an Elasticsearch domain is complete. <code>False</code> if domain creation is still in progress.',
          }),
      )
      .exactOptional(),
    Deleted: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'The domain deletion status. <code>True</code> if a delete request has been received for the domain but resource cleanup is still in progress. <code>False</code> if the domain has not been deleted. Once domain deletion is complete, the status of the domain is no longer returned.',
          }),
      )
      .exactOptional(),
    Endpoint: z
      .intersection(
        ServiceUrlSchema,
        z
          .any()
          .meta({
            description:
              'The Elasticsearch domain endpoint that you use to submit index and search requests.',
          }),
      )
      .exactOptional(),
    Endpoints: z
      .intersection(
        EndpointsMapSchema,
        z
          .any()
          .meta({
            description:
              "Map containing the Elasticsearch domain endpoints used to submit index and search requests. Example <code>key, value</code>: <code>'vpc','vpc-endpoint-h2dsd34efgyghrtguk5gt6j2foh4.us-east-1.es.amazonaws.com'</code>.",
          }),
      )
      .exactOptional(),
    Processing: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'The status of the Elasticsearch domain configuration. <code>True</code> if Amazon Elasticsearch Service is processing configuration changes. <code>False</code> if the configuration is active.',
          }),
      )
      .exactOptional(),
    UpgradeProcessing: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'The status of an Elasticsearch domain version upgrade. <code>True</code> if Amazon Elasticsearch Service is undergoing a version upgrade. <code>False</code> if the configuration is active.',
          }),
      )
      .exactOptional(),
    ElasticsearchVersion: ElasticsearchVersionStringSchema.exactOptional(),
    ElasticsearchClusterConfig: z.intersection(
      ElasticsearchClusterConfigSchema,
      z.any().meta({ description: 'The type and number of instances in the domain cluster.' }),
    ),
    EBSOptions: z
      .intersection(
        EBSOptionsSchema,
        z
          .any()
          .meta({
            description:
              'The <code>EBSOptions</code> for the specified domain. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-ebs" target="_blank">Configuring EBS-based Storage</a> for more information.',
          }),
      )
      .exactOptional(),
    AccessPolicies: z
      .intersection(
        PolicyDocumentSchema,
        z.any().meta({ description: ' IAM access policy as a JSON-formatted string.' }),
      )
      .exactOptional(),
    SnapshotOptions: z
      .intersection(
        SnapshotOptionsSchema,
        z.any().meta({ description: 'Specifies the status of the <code>SnapshotOptions</code>' }),
      )
      .exactOptional(),
    VPCOptions: z
      .intersection(
        VPCDerivedInfoSchema,
        z
          .any()
          .meta({
            description:
              'The <code>VPCOptions</code> for the specified domain. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-vpc.html" target="_blank">VPC Endpoints for Amazon Elasticsearch Service Domains</a>.',
          }),
      )
      .exactOptional(),
    CognitoOptions: z
      .intersection(
        CognitoOptionsSchema,
        z
          .any()
          .meta({
            description:
              'The <code>CognitoOptions</code> for the specified domain. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-cognito-auth.html" target="_blank">Amazon Cognito Authentication for Kibana</a>.',
          }),
      )
      .exactOptional(),
    EncryptionAtRestOptions: z
      .intersection(
        EncryptionAtRestOptionsSchema,
        z
          .any()
          .meta({
            description: ' Specifies the status of the <code>EncryptionAtRestOptions</code>.',
          }),
      )
      .exactOptional(),
    NodeToNodeEncryptionOptions: z
      .intersection(
        NodeToNodeEncryptionOptionsSchema,
        z
          .any()
          .meta({
            description: 'Specifies the status of the <code>NodeToNodeEncryptionOptions</code>.',
          }),
      )
      .exactOptional(),
    AdvancedOptions: z
      .intersection(
        AdvancedOptionsSchema,
        z.any().meta({ description: 'Specifies the status of the <code>AdvancedOptions</code>' }),
      )
      .exactOptional(),
    LogPublishingOptions: z
      .intersection(
        LogPublishingOptionsSchema,
        z.any().meta({ description: 'Log publishing options for the given domain.' }),
      )
      .exactOptional(),
    ServiceSoftwareOptions: z
      .intersection(
        ServiceSoftwareOptionsSchema,
        z
          .any()
          .meta({
            description: "The current status of the Elasticsearch domain's service software.",
          }),
      )
      .exactOptional(),
    DomainEndpointOptions: z
      .intersection(
        DomainEndpointOptionsSchema,
        z
          .any()
          .meta({
            description: "The current status of the Elasticsearch domain's endpoint options.",
          }),
      )
      .exactOptional(),
    AdvancedSecurityOptions: z
      .intersection(
        AdvancedSecurityOptionsSchema,
        z
          .any()
          .meta({
            description:
              "The current status of the Elasticsearch domain's advanced security options.",
          }),
      )
      .exactOptional(),
    AutoTuneOptions: z
      .intersection(
        AutoTuneOptionsOutputSchema,
        z
          .any()
          .meta({
            description: "The current status of the Elasticsearch domain's Auto-Tune options.",
          }),
      )
      .exactOptional(),
    ChangeProgressDetails: z
      .intersection(
        ChangeProgressDetailsSchema,
        z
          .any()
          .meta({ description: 'Specifies change details of the domain configuration change.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The current status of an Elasticsearch domain.' })

export type ElasticsearchDomainStatus = z.infer<typeof ElasticsearchDomainStatusSchema>

export const CreateElasticsearchDomainResponseSchema = z
  .object({
    DomainStatus: z
      .intersection(
        ElasticsearchDomainStatusSchema,
        z.any().meta({ description: 'The status of the newly created Elasticsearch domain. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The result of a <code>CreateElasticsearchDomain</code> operation. Contains the status of the newly created Elasticsearch domain.',
  })

export type CreateElasticsearchDomainResponse = z.infer<
  typeof CreateElasticsearchDomainResponseSchema
>

export const UsernameSchema = z.string().min(1)

export type Username = z.infer<typeof UsernameSchema>

export const PasswordSchema = z.string().min(8)

export type Password = z.infer<typeof PasswordSchema>

export const MasterUserOptionsSchema = z
  .object({
    MasterUserARN: z
      .intersection(
        ARNSchema,
        z.any().meta({ description: 'ARN for the master user (if IAM is enabled).' }),
      )
      .exactOptional(),
    MasterUserName: z
      .intersection(
        UsernameSchema,
        z
          .any()
          .meta({
            description:
              "The master user's username, which is stored in the Amazon Elasticsearch Service domain's internal database.",
          }),
      )
      .exactOptional(),
    MasterUserPassword: z
      .intersection(
        PasswordSchema,
        z
          .any()
          .meta({
            description:
              "The master user's password, which is stored in the Amazon Elasticsearch Service domain's internal database.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Credentials for the master user: username and password, ARN, or both.' })

export type MasterUserOptions = z.infer<typeof MasterUserOptionsSchema>

export const BackendRoleSchema = z.string().min(1).max(256)

export type BackendRole = z.infer<typeof BackendRoleSchema>

export const SAMLOptionsInputSchema = z
  .object({
    Enabled: z
      .intersection(BooleanSchema, z.any().meta({ description: 'True if SAML is enabled.' }))
      .exactOptional(),
    Idp: z
      .intersection(
        SAMLIdpSchema,
        z.any().meta({ description: "Specifies the SAML Identity Provider's information." }),
      )
      .exactOptional(),
    MasterUserName: z
      .intersection(
        UsernameSchema,
        z
          .any()
          .meta({
            description:
              "The SAML master username, which is stored in the Amazon Elasticsearch Service domain's internal database.",
          }),
      )
      .exactOptional(),
    MasterBackendRole: z
      .intersection(
        BackendRoleSchema,
        z
          .any()
          .meta({ description: 'The backend role to which the SAML master user is mapped to.' }),
      )
      .exactOptional(),
    SubjectKey: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The key to use for matching the SAML Subject attribute.' }),
      )
      .exactOptional(),
    RolesKey: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The key to use for matching the SAML Roles attribute.' }),
      )
      .exactOptional(),
    SessionTimeoutMinutes: z
      .intersection(
        IntegerClassSchema,
        z
          .any()
          .meta({
            description:
              'The duration, in minutes, after which a user session becomes inactive. Acceptable values are between 1 and 1440, and the default value is 60.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies the SAML application configuration for the domain.' })

export type SAMLOptionsInput = z.infer<typeof SAMLOptionsInputSchema>

export const AutoTuneDesiredStateSchema = z
  .enum(['ENABLED', 'DISABLED'])
  .meta({
    description: 'Specifies the Auto-Tune desired state. Valid values are ENABLED, DISABLED.',
  })

export type AutoTuneDesiredState = z.infer<typeof AutoTuneDesiredStateSchema>

export const StartAtSchema = z.iso.datetime({ offset: true })

export type StartAt = z.infer<typeof StartAtSchema>

export const DurationValueSchema = z
  .int()
  .min(1)
  .max(24)
  .meta({
    description:
      ' Integer to specify the value of a maintenance schedule duration. See the <a href="https://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/auto-tune.html" target="_blank">Developer Guide</a> for more information.',
  })

export type DurationValue = z.infer<typeof DurationValueSchema>

export const TimeUnitSchema = z
  .literal('HOURS')
  .meta({
    description:
      'Specifies the unit of a maintenance schedule duration. Valid value is HOUR. See the <a href="https://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/auto-tune.html" target="_blank">Developer Guide</a> for more information.',
  })

export type TimeUnit = z.infer<typeof TimeUnitSchema>

export const DurationSchema = z
  .object({
    Value: z
      .intersection(
        DurationValueSchema,
        z
          .any()
          .meta({
            description:
              ' Integer to specify the value of a maintenance schedule duration. See the <a href="https://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/auto-tune.html" target="_blank">Developer Guide</a> for more information.',
          }),
      )
      .exactOptional(),
    Unit: z
      .intersection(
        TimeUnitSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the unit of a maintenance schedule duration. Valid value is HOURS. See the <a href="https://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/auto-tune.html" target="_blank">Developer Guide</a> for more information.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies maintenance schedule duration: duration value and duration unit. See the <a href="https://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/auto-tune.html" target="_blank">Developer Guide</a> for more information.',
  })

export type Duration = z.infer<typeof DurationSchema>

export const AutoTuneMaintenanceScheduleSchema = z
  .object({
    StartAt: z
      .intersection(
        StartAtSchema,
        z
          .any()
          .meta({
            description: 'Specifies timestamp at which Auto-Tune maintenance schedule start. ',
          }),
      )
      .exactOptional(),
    Duration: z
      .intersection(
        DurationSchema,
        z
          .any()
          .meta({
            description:
              'Specifies maintenance schedule duration: duration value and duration unit. See the <a href="https://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/auto-tune.html" target="_blank">Developer Guide</a> for more information.',
          }),
      )
      .exactOptional(),
    CronExpressionForRecurrence: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Specifies cron expression for a recurring maintenance schedule. See the <a href="https://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/auto-tune.html" target="_blank">Developer Guide</a> for more information.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies Auto-Tune maitenance schedule. See the <a href="https://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/auto-tune.html" target="_blank">Developer Guide</a> for more information.',
  })

export type AutoTuneMaintenanceSchedule = z.infer<typeof AutoTuneMaintenanceScheduleSchema>

export const AutoTuneMaintenanceScheduleListSchema = z
  .array(AutoTuneMaintenanceScheduleSchema)
  .max(100)

export type AutoTuneMaintenanceScheduleList = z.infer<typeof AutoTuneMaintenanceScheduleListSchema>

export const InvalidTypeExceptionSchema = z.any()

export type InvalidTypeException = z.infer<typeof InvalidTypeExceptionSchema>

export const ResourceAlreadyExistsExceptionSchema = z.any()

export type ResourceAlreadyExistsException = z.infer<typeof ResourceAlreadyExistsExceptionSchema>

export const ConnectionAliasSchema = z.string().max(20)

export type ConnectionAlias = z.infer<typeof ConnectionAliasSchema>

export const OutboundCrossClusterSearchConnectionStatusCodeSchema = z.enum([
  'PENDING_ACCEPTANCE',
  'VALIDATING',
  'VALIDATION_FAILED',
  'PROVISIONING',
  'ACTIVE',
  'REJECTED',
  'DELETING',
  'DELETED',
])

export type OutboundCrossClusterSearchConnectionStatusCode = z.infer<
  typeof OutboundCrossClusterSearchConnectionStatusCodeSchema
>

export const OutboundCrossClusterSearchConnectionStatusSchema = z
  .object({
    StatusCode: z
      .intersection(
        OutboundCrossClusterSearchConnectionStatusCodeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The state code for outbound connection. This can be one of the following:</p> <ul> <li>VALIDATING: The outbound connection request is being validated.</li> <li>VALIDATION_FAILED: Validation failed for the connection request.</li> <li>PENDING_ACCEPTANCE: Outbound connection request is validated and is not yet accepted by destination domain owner.</li> <li>PROVISIONING: Outbound connection request is in process.</li> <li>ACTIVE: Outbound connection is active and ready to use.</li> <li>REJECTED: Outbound connection request is rejected by destination domain owner.</li> <li>DELETING: Outbound connection deletion is in progress.</li> <li>DELETED: Outbound connection is deleted and cannot be used further.</li> </ul>',
          }),
      )
      .exactOptional(),
    Message: z
      .intersection(
        CrossClusterSearchConnectionStatusMessageSchema,
        z
          .any()
          .meta({
            description: 'Specifies verbose information for the outbound connection status.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Specifies the connection status of an outbound cross-cluster search connection.',
  })

export type OutboundCrossClusterSearchConnectionStatus = z.infer<
  typeof OutboundCrossClusterSearchConnectionStatusSchema
>

export const CreateOutboundCrossClusterSearchConnectionResponseSchema = z
  .object({
    SourceDomainInfo: z
      .intersection(
        DomainInformationSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the <code><a>DomainInformation</a></code> for the source Elasticsearch domain.',
          }),
      )
      .exactOptional(),
    DestinationDomainInfo: z
      .intersection(
        DomainInformationSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the <code><a>DomainInformation</a></code> for the destination Elasticsearch domain.',
          }),
      )
      .exactOptional(),
    ConnectionAlias: z
      .intersection(
        ConnectionAliasSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the connection alias provided during the create connection request.',
          }),
      )
      .exactOptional(),
    ConnectionStatus: z
      .intersection(
        OutboundCrossClusterSearchConnectionStatusSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the <code><a>OutboundCrossClusterSearchConnectionStatus</a></code> for the newly created connection.',
          }),
      )
      .exactOptional(),
    CrossClusterSearchConnectionId: z
      .intersection(
        CrossClusterSearchConnectionIdSchema,
        z
          .any()
          .meta({
            description:
              'Unique id for the created outbound connection, which is used for subsequent operations on connection.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The result of a <code><a>CreateOutboundCrossClusterSearchConnection</a></code> request. Contains the details of the newly created cross-cluster search connection.',
  })

export type CreateOutboundCrossClusterSearchConnectionResponse = z.infer<
  typeof CreateOutboundCrossClusterSearchConnectionResponseSchema
>

export const PackageDescriptionSchema = z.string().max(1024)

export type PackageDescription = z.infer<typeof PackageDescriptionSchema>

export const PackageStatusSchema = z.enum([
  'COPYING',
  'COPY_FAILED',
  'VALIDATING',
  'VALIDATION_FAILED',
  'AVAILABLE',
  'DELETING',
  'DELETED',
  'DELETE_FAILED',
])

export type PackageStatus = z.infer<typeof PackageStatusSchema>

export const CreatedAtSchema = z.iso.datetime({ offset: true })

export type CreatedAt = z.infer<typeof CreatedAtSchema>

export const PackageDetailsSchema = z
  .object({
    PackageID: z
      .intersection(PackageIDSchema, z.any().meta({ description: 'Internal ID of the package.' }))
      .exactOptional(),
    PackageName: z
      .intersection(
        PackageNameSchema,
        z.any().meta({ description: 'User specified name of the package.' }),
      )
      .exactOptional(),
    PackageType: z
      .intersection(
        PackageTypeSchema,
        z.any().meta({ description: 'Currently supports only TXT-DICTIONARY.' }),
      )
      .exactOptional(),
    PackageDescription: z
      .intersection(
        PackageDescriptionSchema,
        z.any().meta({ description: 'User-specified description of the package.' }),
      )
      .exactOptional(),
    PackageStatus: z
      .intersection(
        PackageStatusSchema,
        z
          .any()
          .meta({
            description:
              'Current state of the package. Values are COPYING/COPY_FAILED/AVAILABLE/DELETING/DELETE_FAILED',
          }),
      )
      .exactOptional(),
    CreatedAt: z
      .intersection(
        CreatedAtSchema,
        z.any().meta({ description: 'Timestamp which tells creation date of the package.' }),
      )
      .exactOptional(),
    LastUpdatedAt: LastUpdatedSchema.exactOptional(),
    AvailablePackageVersion: PackageVersionSchema.exactOptional(),
    ErrorDetails: z
      .intersection(
        ErrorDetailsSchema,
        z
          .any()
          .meta({
            description:
              'Additional information if the package is in an error state. Null otherwise.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Basic information about a package.' })

export type PackageDetails = z.infer<typeof PackageDetailsSchema>

export const CreatePackageResponseSchema = z
  .object({
    PackageDetails: z
      .intersection(
        PackageDetailsSchema,
        z.any().meta({ description: 'Information about the package <code>PackageDetails</code>.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Container for response returned by <code> <a>CreatePackage</a> </code> operation. ',
  })

export type CreatePackageResponse = z.infer<typeof CreatePackageResponseSchema>

export const S3BucketNameSchema = z.string().min(3).max(63)

export type S3BucketName = z.infer<typeof S3BucketNameSchema>

export const S3KeySchema = z.string()

export type S3Key = z.infer<typeof S3KeySchema>

export const VpcEndpointIdSchema = z
  .string()
  .regex(/^aos-[a-zA-Z0-9]*$/)
  .min(5)
  .max(256)

export type VpcEndpointId = z.infer<typeof VpcEndpointIdSchema>

export const AWSAccountSchema = z.string().regex(/^[0-9]+$/)

export type AWSAccount = z.infer<typeof AWSAccountSchema>

export const DomainArnSchema = z
  .string()
  .regex(/arn:aws[a-z\-]*:[a-z]+:[a-z0-9\-]+:[0-9]+:domain\/[a-z0-9\-]+/)
  .min(1)
  .max(512)

export type DomainArn = z.infer<typeof DomainArnSchema>

export const VpcEndpointStatusSchema = z
  .enum([
    'CREATING',
    'CREATE_FAILED',
    'ACTIVE',
    'UPDATING',
    'UPDATE_FAILED',
    'DELETING',
    'DELETE_FAILED',
  ])
  .meta({
    description:
      'Specifies the current status of the VPC endpoint: <ul> <li>CREATING: Indicates that the VPC endpoint is currently being created.</li> <li>CREATE_FAILED: Indicates that the VPC endpoint creation failed.</li> <li>ACTIVE: Indicates that the VPC endpoint is currently active.</li> <li>UPDATING: Indicates that the VPC endpoint is currently being updated.</li> <li>UPDATE_FAILED: Indicates that the VPC endpoint update failed.</li> <li>DELETING: Indicates that the VPC endpoint is currently being deleted.</li> <li>DELETE_FAILED: Indicates that the VPC endpoint deletion failed.</li> </ul> ',
  })

export type VpcEndpointStatus = z.infer<typeof VpcEndpointStatusSchema>

export const EndpointSchema = z.string().regex(/^[A-Za-z0-9\-\.]+$/)

export type Endpoint = z.infer<typeof EndpointSchema>

export const VpcEndpointSchema = z
  .object({
    VpcEndpointId: z
      .intersection(
        VpcEndpointIdSchema,
        z.any().meta({ description: 'The unique identifier of the endpoint.' }),
      )
      .exactOptional(),
    VpcEndpointOwner: z
      .intersection(AWSAccountSchema, z.any().meta({ description: 'The creator of the endpoint.' }))
      .exactOptional(),
    DomainArn: z
      .intersection(
        DomainArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the domain associated with the endpoint.',
          }),
      )
      .exactOptional(),
    VpcOptions: z
      .intersection(
        VPCDerivedInfoSchema,
        z
          .any()
          .meta({
            description:
              'Options to specify the subnets and security groups for an Amazon OpenSearch Service VPC endpoint.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        VpcEndpointStatusSchema,
        z.any().meta({ description: 'The current status of the endpoint.' }),
      )
      .exactOptional(),
    Endpoint: z
      .intersection(
        EndpointSchema,
        z.any().meta({ description: 'The connection endpoint ID for connecting to the domain.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The connection endpoint for connecting to an Amazon OpenSearch Service domain through a proxy.',
  })

export type VpcEndpoint = z.infer<typeof VpcEndpointSchema>

export const CreateVpcEndpointResponseSchema = z
  .object({
    VpcEndpoint: z.intersection(
      VpcEndpointSchema,
      z.any().meta({ description: 'Information about the newly created VPC endpoint.' }),
    ),
  })
  .meta({
    description:
      'Container for response parameters to the <code><a>CreateVpcEndpoint</a></code> operation. Contains the configuration and status of the VPC Endpoint being created.',
  })

export type CreateVpcEndpointResponse = z.infer<typeof CreateVpcEndpointResponseSchema>

export const DeleteElasticsearchDomainResponseSchema = z
  .object({
    DomainStatus: z
      .intersection(
        ElasticsearchDomainStatusSchema,
        z.any().meta({ description: 'The status of the Elasticsearch domain being deleted.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The result of a <code>DeleteElasticsearchDomain</code> request. Contains the status of the pending deletion, or no status if the domain and all of its resources have been deleted.',
  })

export type DeleteElasticsearchDomainResponse = z.infer<
  typeof DeleteElasticsearchDomainResponseSchema
>

export const DeleteInboundCrossClusterSearchConnectionResponseSchema = z
  .object({
    CrossClusterSearchConnection: z
      .intersection(
        InboundCrossClusterSearchConnectionSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the <code><a>InboundCrossClusterSearchConnection</a></code> of deleted inbound connection. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The result of a <code><a>DeleteInboundCrossClusterSearchConnection</a></code> operation. Contains details of deleted inbound connection.',
  })

export type DeleteInboundCrossClusterSearchConnectionResponse = z.infer<
  typeof DeleteInboundCrossClusterSearchConnectionResponseSchema
>

export const OutboundCrossClusterSearchConnectionSchema = z
  .object({
    SourceDomainInfo: z
      .intersection(
        DomainInformationSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the <code><a>DomainInformation</a></code> for the source Elasticsearch domain.',
          }),
      )
      .exactOptional(),
    DestinationDomainInfo: z
      .intersection(
        DomainInformationSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the <code><a>DomainInformation</a></code> for the destination Elasticsearch domain.',
          }),
      )
      .exactOptional(),
    CrossClusterSearchConnectionId: z
      .intersection(
        CrossClusterSearchConnectionIdSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the connection id for the outbound cross-cluster search connection.',
          }),
      )
      .exactOptional(),
    ConnectionAlias: z
      .intersection(
        ConnectionAliasSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the connection alias for the outbound cross-cluster search connection.',
          }),
      )
      .exactOptional(),
    ConnectionStatus: z
      .intersection(
        OutboundCrossClusterSearchConnectionStatusSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the <code><a>OutboundCrossClusterSearchConnectionStatus</a></code> for the outbound connection.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies details of an outbound connection.' })

export type OutboundCrossClusterSearchConnection = z.infer<
  typeof OutboundCrossClusterSearchConnectionSchema
>

export const DeleteOutboundCrossClusterSearchConnectionResponseSchema = z
  .object({
    CrossClusterSearchConnection: z
      .intersection(
        OutboundCrossClusterSearchConnectionSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the <code><a>OutboundCrossClusterSearchConnection</a></code> of deleted outbound connection. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The result of a <code><a>DeleteOutboundCrossClusterSearchConnection</a></code> operation. Contains details of deleted outbound connection.',
  })

export type DeleteOutboundCrossClusterSearchConnectionResponse = z.infer<
  typeof DeleteOutboundCrossClusterSearchConnectionResponseSchema
>

export const DeletePackageResponseSchema = z
  .object({
    PackageDetails: z
      .intersection(
        PackageDetailsSchema,
        z.any().meta({ description: '<code>PackageDetails</code>' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Container for response parameters to <code> <a>DeletePackage</a> </code> operation. ',
  })

export type DeletePackageResponse = z.infer<typeof DeletePackageResponseSchema>

export const VpcEndpointSummarySchema = z
  .object({
    VpcEndpointId: z
      .intersection(
        VpcEndpointIdSchema,
        z.any().meta({ description: 'The unique identifier of the endpoint.' }),
      )
      .exactOptional(),
    VpcEndpointOwner: z
      .intersection(StringSchema, z.any().meta({ description: 'The creator of the endpoint.' }))
      .exactOptional(),
    DomainArn: z
      .intersection(
        DomainArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the domain associated with the endpoint.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        VpcEndpointStatusSchema,
        z.any().meta({ description: 'The current status of the endpoint.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Summary information for an Amazon OpenSearch Service-managed VPC endpoint.',
  })

export type VpcEndpointSummary = z.infer<typeof VpcEndpointSummarySchema>

export const DeleteVpcEndpointResponseSchema = z
  .object({
    VpcEndpointSummary: z.intersection(
      VpcEndpointSummarySchema,
      z
        .any()
        .meta({
          description:
            'Information about the deleted endpoint, including its current status (<code>DELETING</code> or <code>DELETE_FAILED</code>).',
        }),
    ),
  })
  .meta({
    description:
      'Container for response parameters to the <code><a>DeleteVpcEndpoint</a></code> operation. Contains the summarized detail of the VPC Endpoint being deleted.',
  })

export type DeleteVpcEndpointResponse = z.infer<typeof DeleteVpcEndpointResponseSchema>

export const AutoTuneTypeSchema = z
  .literal('SCHEDULED_ACTION')
  .meta({ description: 'Specifies Auto-Tune type. Valid value is SCHEDULED_ACTION. ' })

export type AutoTuneType = z.infer<typeof AutoTuneTypeSchema>

export const AutoTuneDateSchema = z.iso
  .datetime({ offset: true })
  .meta({ description: 'Specifies timestamp for the Auto-Tune action scheduled for the domain. ' })

export type AutoTuneDate = z.infer<typeof AutoTuneDateSchema>

export const ScheduledAutoTuneActionTypeSchema = z
  .enum(['JVM_HEAP_SIZE_TUNING', 'JVM_YOUNG_GEN_TUNING'])
  .meta({
    description:
      'Specifies Auto-Tune action type. Valid values are JVM_HEAP_SIZE_TUNING and JVM_YOUNG_GEN_TUNING. ',
  })

export type ScheduledAutoTuneActionType = z.infer<typeof ScheduledAutoTuneActionTypeSchema>

export const ScheduledAutoTuneDescriptionSchema = z
  .string()
  .meta({ description: 'Specifies Auto-Tune action description. ' })

export type ScheduledAutoTuneDescription = z.infer<typeof ScheduledAutoTuneDescriptionSchema>

export const ScheduledAutoTuneSeverityTypeSchema = z
  .enum(['LOW', 'MEDIUM', 'HIGH'])
  .meta({
    description: 'Specifies Auto-Tune action severity. Valid values are LOW, MEDIUM and HIGH. ',
  })

export type ScheduledAutoTuneSeverityType = z.infer<typeof ScheduledAutoTuneSeverityTypeSchema>

export const ScheduledAutoTuneDetailsSchema = z
  .object({
    Date: z
      .intersection(
        AutoTuneDateSchema,
        z
          .any()
          .meta({
            description: 'Specifies timestamp for the Auto-Tune action scheduled for the domain. ',
          }),
      )
      .exactOptional(),
    ActionType: z
      .intersection(
        ScheduledAutoTuneActionTypeSchema,
        z
          .any()
          .meta({
            description:
              'Specifies Auto-Tune action type. Valid values are JVM_HEAP_SIZE_TUNING and JVM_YOUNG_GEN_TUNING. ',
          }),
      )
      .exactOptional(),
    Action: z
      .intersection(
        ScheduledAutoTuneDescriptionSchema,
        z.any().meta({ description: 'Specifies Auto-Tune action description. ' }),
      )
      .exactOptional(),
    Severity: z
      .intersection(
        ScheduledAutoTuneSeverityTypeSchema,
        z
          .any()
          .meta({
            description:
              'Specifies Auto-Tune action severity. Valid values are LOW, MEDIUM and HIGH. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies details of the scheduled Auto-Tune action. See the <a href="https://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/auto-tune.html" target="_blank">Developer Guide</a> for more information. ',
  })

export type ScheduledAutoTuneDetails = z.infer<typeof ScheduledAutoTuneDetailsSchema>

export const AutoTuneDetailsSchema = z
  .object({ ScheduledAutoTuneDetails: ScheduledAutoTuneDetailsSchema.exactOptional() })
  .meta({
    description:
      'Specifies details of the Auto-Tune action. See the <a href="https://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/auto-tune.html" target="_blank">Developer Guide</a> for more information. ',
  })

export type AutoTuneDetails = z.infer<typeof AutoTuneDetailsSchema>

export const AutoTuneSchema = z
  .object({
    AutoTuneType: z
      .intersection(
        AutoTuneTypeSchema,
        z
          .any()
          .meta({ description: 'Specifies Auto-Tune type. Valid value is SCHEDULED_ACTION. ' }),
      )
      .exactOptional(),
    AutoTuneDetails: z
      .intersection(
        AutoTuneDetailsSchema,
        z
          .any()
          .meta({
            description:
              'Specifies details of the Auto-Tune action. See the <a href="https://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/auto-tune.html" target="_blank">Developer Guide</a> for more information. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies Auto-Tune type and Auto-Tune action details. ' })

export type AutoTune = z.infer<typeof AutoTuneSchema>

export const AutoTuneListSchema = z.array(AutoTuneSchema)

export type AutoTuneList = z.infer<typeof AutoTuneListSchema>

export const NextTokenSchema = z
  .string()
  .meta({
    description:
      ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
  })

export type NextToken = z.infer<typeof NextTokenSchema>

export const DescribeDomainAutoTunesResponseSchema = z
  .object({
    AutoTunes: z
      .intersection(
        AutoTuneListSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the list of setting adjustments that Auto-Tune has made to the domain. See the <a href="https://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/auto-tune.html" target="_blank">Developer Guide</a> for more information.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description: 'Specifies an identifier to allow retrieval of paginated results.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The result of <code>DescribeDomainAutoTunes</code> request. See the <a href="https://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/auto-tune.html" target="_blank">Developer Guide</a> for more information. ',
  })

export type DescribeDomainAutoTunesResponse = z.infer<typeof DescribeDomainAutoTunesResponseSchema>

export const UpdateTimestampSchema = z.iso.datetime({ offset: true })

export type UpdateTimestamp = z.infer<typeof UpdateTimestampSchema>

export const OverallChangeStatusSchema = z
  .enum(['PENDING', 'PROCESSING', 'COMPLETED', 'FAILED'])
  .meta({ description: 'The overall status value of the domain configuration change.' })

export type OverallChangeStatus = z.infer<typeof OverallChangeStatusSchema>

export const TotalNumberOfStagesSchema = z.int()

export type TotalNumberOfStages = z.infer<typeof TotalNumberOfStagesSchema>

export const ChangeProgressStageNameSchema = z.string().min(1).max(64)

export type ChangeProgressStageName = z.infer<typeof ChangeProgressStageNameSchema>

export const ChangeProgressStageStatusSchema = z.string().min(1).max(256)

export type ChangeProgressStageStatus = z.infer<typeof ChangeProgressStageStatusSchema>

export const DescriptionSchema = z.string()

export type Description = z.infer<typeof DescriptionSchema>

export const ChangeProgressStageSchema = z
  .object({
    Name: z
      .intersection(
        ChangeProgressStageNameSchema,
        z.any().meta({ description: 'The name of the specific progress stage.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        ChangeProgressStageStatusSchema,
        z.any().meta({ description: 'The overall status of a specific progress stage.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'The description of the progress stage.' }),
      )
      .exactOptional(),
    LastUpdated: z
      .intersection(
        LastUpdatedSchema,
        z.any().meta({ description: 'The last updated timestamp of the progress stage.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A progress stage details of a specific domain configuration change.' })

export type ChangeProgressStage = z.infer<typeof ChangeProgressStageSchema>

export const ChangeProgressStageListSchema = z
  .array(ChangeProgressStageSchema)
  .meta({ description: 'The list of progress stages of a specific domain configuration change.' })

export type ChangeProgressStageList = z.infer<typeof ChangeProgressStageListSchema>

export const ChangeProgressStatusDetailsSchema = z
  .object({
    ChangeId: z
      .intersection(
        GUIDSchema,
        z
          .any()
          .meta({
            description:
              'The unique change identifier associated with a specific domain configuration change.',
          }),
      )
      .exactOptional(),
    StartTime: z
      .intersection(
        UpdateTimestampSchema,
        z
          .any()
          .meta({
            description: 'The time at which the configuration change is made on the domain.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        OverallChangeStatusSchema,
        z
          .any()
          .meta({
            description:
              'The overall status of the domain configuration change. This field can take the following values: <code>PENDING</code>, <code>PROCESSING</code>, <code>COMPLETED</code> and <code>FAILED</code>',
          }),
      )
      .exactOptional(),
    PendingProperties: z
      .intersection(
        StringListSchema,
        z
          .any()
          .meta({
            description:
              'The list of properties involved in the domain configuration change that are still in pending.',
          }),
      )
      .exactOptional(),
    CompletedProperties: z
      .intersection(
        StringListSchema,
        z
          .any()
          .meta({
            description:
              'The list of properties involved in the domain configuration change that are completed.',
          }),
      )
      .exactOptional(),
    TotalNumberOfStages: z
      .intersection(
        TotalNumberOfStagesSchema,
        z
          .any()
          .meta({
            description: 'The total number of stages required for the configuration change.',
          }),
      )
      .exactOptional(),
    ChangeProgressStages: z
      .intersection(
        ChangeProgressStageListSchema,
        z
          .any()
          .meta({
            description:
              'The specific stages that the domain is going through to perform the configuration change.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The progress details of a specific domain configuration change.' })

export type ChangeProgressStatusDetails = z.infer<typeof ChangeProgressStatusDetailsSchema>

export const DescribeDomainChangeProgressResponseSchema = z
  .object({
    ChangeProgressStatus: z
      .intersection(
        ChangeProgressStatusDetailsSchema,
        z
          .any()
          .meta({
            description:
              'Progress information for the configuration change that is requested in the <code>DescribeDomainChangeProgress</code> request. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The result of a <code>DescribeDomainChangeProgress</code> request. Contains the progress information of the requested domain change. ',
  })

export type DescribeDomainChangeProgressResponse = z.infer<
  typeof DescribeDomainChangeProgressResponseSchema
>

export const DescribeElasticsearchDomainResponseSchema = z
  .object({
    DomainStatus: z.intersection(
      ElasticsearchDomainStatusSchema,
      z.any().meta({ description: 'The current status of the Elasticsearch domain.' }),
    ),
  })
  .meta({
    description:
      'The result of a <code>DescribeElasticsearchDomain</code> request. Contains the status of the domain specified in the request.',
  })

export type DescribeElasticsearchDomainResponse = z.infer<
  typeof DescribeElasticsearchDomainResponseSchema
>

export const UIntValueSchema = z.int().min(0)

export type UIntValue = z.infer<typeof UIntValueSchema>

export const OptionStateSchema = z
  .enum(['RequiresIndexDocuments', 'Processing', 'Active'])
  .meta({
    description:
      '<p>The state of a requested change. One of the following:</p> <ul> <li>Processing: The request change is still in-process.</li> <li>Active: The request change is processed and deployed to the Elasticsearch domain.</li> </ul>',
  })

export type OptionState = z.infer<typeof OptionStateSchema>

export const OptionStatusSchema = z
  .object({
    CreationDate: z.intersection(
      UpdateTimestampSchema,
      z.any().meta({ description: 'Timestamp which tells the creation date for the entity.' }),
    ),
    UpdateDate: z.intersection(
      UpdateTimestampSchema,
      z.any().meta({ description: 'Timestamp which tells the last updated time for the entity.' }),
    ),
    UpdateVersion: z
      .intersection(
        UIntValueSchema,
        z.any().meta({ description: 'Specifies the latest version for the entity.' }),
      )
      .exactOptional(),
    State: z.intersection(
      OptionStateSchema,
      z
        .any()
        .meta({
          description: 'Provides the <code>OptionState</code> for the Elasticsearch domain.',
        }),
    ),
    PendingDeletion: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({ description: 'Indicates whether the Elasticsearch domain is being deleted.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides the current status of the entity.' })

export type OptionStatus = z.infer<typeof OptionStatusSchema>

export const ElasticsearchVersionStatusSchema = z
  .object({
    Options: z.intersection(
      ElasticsearchVersionStringSchema,
      z
        .any()
        .meta({
          description:
            ' Specifies the Elasticsearch version for the specified Elasticsearch domain.',
        }),
    ),
    Status: z.intersection(
      OptionStatusSchema,
      z
        .any()
        .meta({
          description:
            ' Specifies the status of the Elasticsearch version options for the specified Elasticsearch domain.',
        }),
    ),
  })
  .meta({
    description:
      ' Status of the Elasticsearch version options for the specified Elasticsearch domain.',
  })

export type ElasticsearchVersionStatus = z.infer<typeof ElasticsearchVersionStatusSchema>

export const ElasticsearchClusterConfigStatusSchema = z
  .object({
    Options: z.intersection(
      ElasticsearchClusterConfigSchema,
      z
        .any()
        .meta({
          description:
            ' Specifies the cluster configuration for the specified Elasticsearch domain.',
        }),
    ),
    Status: z.intersection(
      OptionStatusSchema,
      z
        .any()
        .meta({
          description:
            ' Specifies the status of the configuration for the specified Elasticsearch domain.',
        }),
    ),
  })
  .meta({
    description: ' Specifies the configuration status for the specified Elasticsearch domain.',
  })

export type ElasticsearchClusterConfigStatus = z.infer<
  typeof ElasticsearchClusterConfigStatusSchema
>

export const EBSOptionsStatusSchema = z
  .object({
    Options: z.intersection(
      EBSOptionsSchema,
      z
        .any()
        .meta({
          description: ' Specifies the EBS options for the specified Elasticsearch domain.',
        }),
    ),
    Status: z.intersection(
      OptionStatusSchema,
      z
        .any()
        .meta({
          description:
            ' Specifies the status of the EBS options for the specified Elasticsearch domain.',
        }),
    ),
  })
  .meta({ description: ' Status of the EBS options for the specified Elasticsearch domain.' })

export type EBSOptionsStatus = z.infer<typeof EBSOptionsStatusSchema>

export const AccessPoliciesStatusSchema = z
  .object({
    Options: z.intersection(
      PolicyDocumentSchema,
      z
        .any()
        .meta({
          description:
            'The access policy configured for the Elasticsearch domain. Access policies may be resource-based, IP-based, or IAM-based. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-access-policies" target="_blank"> Configuring Access Policies</a>for more information.',
        }),
    ),
    Status: z.intersection(
      OptionStatusSchema,
      z
        .any()
        .meta({
          description:
            "The status of the access policy for the Elasticsearch domain. See <code>OptionStatus</code> for the status information that's included. ",
        }),
    ),
  })
  .meta({
    description:
      "The configured access rules for the domain's document and search endpoints, and the current status of those rules.",
  })

export type AccessPoliciesStatus = z.infer<typeof AccessPoliciesStatusSchema>

export const SnapshotOptionsStatusSchema = z
  .object({
    Options: z.intersection(
      SnapshotOptionsSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the daily snapshot options specified for the Elasticsearch domain.',
        }),
    ),
    Status: z.intersection(
      OptionStatusSchema,
      z.any().meta({ description: 'Specifies the status of a daily automated snapshot.' }),
    ),
  })
  .meta({ description: 'Status of a daily automated snapshot.' })

export type SnapshotOptionsStatus = z.infer<typeof SnapshotOptionsStatusSchema>

export const VPCDerivedInfoStatusSchema = z
  .object({
    Options: z.intersection(
      VPCDerivedInfoSchema,
      z
        .any()
        .meta({
          description: ' Specifies the VPC options for the specified Elasticsearch domain.',
        }),
    ),
    Status: z.intersection(
      OptionStatusSchema,
      z
        .any()
        .meta({
          description:
            ' Specifies the status of the VPC options for the specified Elasticsearch domain.',
        }),
    ),
  })
  .meta({ description: ' Status of the VPC options for the specified Elasticsearch domain.' })

export type VPCDerivedInfoStatus = z.infer<typeof VPCDerivedInfoStatusSchema>

export const CognitoOptionsStatusSchema = z
  .object({
    Options: z.intersection(
      CognitoOptionsSchema,
      z
        .any()
        .meta({
          description: 'Specifies the Cognito options for the specified Elasticsearch domain.',
        }),
    ),
    Status: z.intersection(
      OptionStatusSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the status of the Cognito options for the specified Elasticsearch domain.',
        }),
    ),
  })
  .meta({ description: 'Status of the Cognito options for the specified Elasticsearch domain.' })

export type CognitoOptionsStatus = z.infer<typeof CognitoOptionsStatusSchema>

export const EncryptionAtRestOptionsStatusSchema = z
  .object({
    Options: z.intersection(
      EncryptionAtRestOptionsSchema,
      z
        .any()
        .meta({
          description:
            ' Specifies the Encryption At Rest options for the specified Elasticsearch domain.',
        }),
    ),
    Status: z.intersection(
      OptionStatusSchema,
      z
        .any()
        .meta({
          description:
            ' Specifies the status of the Encryption At Rest options for the specified Elasticsearch domain.',
        }),
    ),
  })
  .meta({
    description:
      ' Status of the Encryption At Rest options for the specified Elasticsearch domain.',
  })

export type EncryptionAtRestOptionsStatus = z.infer<typeof EncryptionAtRestOptionsStatusSchema>

export const NodeToNodeEncryptionOptionsStatusSchema = z
  .object({
    Options: z.intersection(
      NodeToNodeEncryptionOptionsSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the node-to-node encryption options for the specified Elasticsearch domain.',
        }),
    ),
    Status: z.intersection(
      OptionStatusSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the status of the node-to-node encryption options for the specified Elasticsearch domain.',
        }),
    ),
  })
  .meta({
    description:
      'Status of the node-to-node encryption options for the specified Elasticsearch domain.',
  })

export type NodeToNodeEncryptionOptionsStatus = z.infer<
  typeof NodeToNodeEncryptionOptionsStatusSchema
>

export const AdvancedOptionsStatusSchema = z
  .object({
    Options: z.intersection(
      AdvancedOptionsSchema,
      z
        .any()
        .meta({
          description:
            ' Specifies the status of advanced options for the specified Elasticsearch domain.',
        }),
    ),
    Status: z.intersection(
      OptionStatusSchema,
      z
        .any()
        .meta({
          description:
            ' Specifies the status of <code>OptionStatus</code> for advanced options for the specified Elasticsearch domain.',
        }),
    ),
  })
  .meta({
    description:
      '<p> Status of the advanced options for the specified Elasticsearch domain. Currently, the following advanced options are available:</p> <ul> <li>Option to allow references to indices in an HTTP request body. Must be <code>false</code> when configuring access to individual sub-resources. By default, the value is <code>true</code>. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-advanced-options" target="_blank">Configuration Advanced Options</a> for more information.</li> <li>Option to specify the percentage of heap space that is allocated to field data. By default, this setting is unbounded.</li> </ul> <p>For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-advanced-options">Configuring Advanced Options</a>.</p>',
  })

export type AdvancedOptionsStatus = z.infer<typeof AdvancedOptionsStatusSchema>

export const LogPublishingOptionsStatusSchema = z
  .object({
    Options: z
      .intersection(
        LogPublishingOptionsSchema,
        z
          .any()
          .meta({
            description: 'The log publishing options configured for the Elasticsearch domain.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        OptionStatusSchema,
        z
          .any()
          .meta({
            description:
              "The status of the log publishing options for the Elasticsearch domain. See <code>OptionStatus</code> for the status information that's included. ",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'The configured log publishing options for the domain and their current status.',
  })

export type LogPublishingOptionsStatus = z.infer<typeof LogPublishingOptionsStatusSchema>

export const DomainEndpointOptionsStatusSchema = z
  .object({
    Options: z.intersection(
      DomainEndpointOptionsSchema,
      z.any().meta({ description: 'Options to configure endpoint for the Elasticsearch domain.' }),
    ),
    Status: z.intersection(
      OptionStatusSchema,
      z
        .any()
        .meta({
          description:
            "The status of the endpoint options for the Elasticsearch domain. See <code>OptionStatus</code> for the status information that's included. ",
        }),
    ),
  })
  .meta({ description: 'The configured endpoint options for the domain and their current status.' })

export type DomainEndpointOptionsStatus = z.infer<typeof DomainEndpointOptionsStatusSchema>

export const AdvancedSecurityOptionsStatusSchema = z
  .object({
    Options: z.intersection(
      AdvancedSecurityOptionsSchema,
      z
        .any()
        .meta({
          description:
            ' Specifies advanced security options for the specified Elasticsearch domain.',
        }),
    ),
    Status: z.intersection(
      OptionStatusSchema,
      z
        .any()
        .meta({
          description:
            ' Status of the advanced security options for the specified Elasticsearch domain.',
        }),
    ),
  })
  .meta({
    description:
      ' Specifies the status of advanced security options for the specified Elasticsearch domain.',
  })

export type AdvancedSecurityOptionsStatus = z.infer<typeof AdvancedSecurityOptionsStatusSchema>

export const RollbackOnDisableSchema = z
  .enum(['NO_ROLLBACK', 'DEFAULT_ROLLBACK'])
  .meta({
    description:
      'Specifies the rollback state while disabling Auto-Tune for the domain. Valid values are NO_ROLLBACK, DEFAULT_ROLLBACK.',
  })

export type RollbackOnDisable = z.infer<typeof RollbackOnDisableSchema>

export const AutoTuneOptionsSchema = z
  .object({
    DesiredState: z
      .intersection(
        AutoTuneDesiredStateSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the Auto-Tune desired state. Valid values are ENABLED, DISABLED. ',
          }),
      )
      .exactOptional(),
    RollbackOnDisable: z
      .intersection(
        RollbackOnDisableSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the rollback state while disabling Auto-Tune for the domain. Valid values are NO_ROLLBACK, DEFAULT_ROLLBACK. ',
          }),
      )
      .exactOptional(),
    MaintenanceSchedules: z
      .intersection(
        AutoTuneMaintenanceScheduleListSchema,
        z
          .any()
          .meta({
            description:
              'Specifies list of maitenance schedules. See the <a href="https://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/auto-tune.html" target="_blank">Developer Guide</a> for more information.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the Auto-Tune options: the Auto-Tune desired state for the domain, rollback state when disabling Auto-Tune options and list of maintenance schedules.',
  })

export type AutoTuneOptions = z.infer<typeof AutoTuneOptionsSchema>

export const AutoTuneStatusSchema = z
  .object({
    CreationDate: z.intersection(
      UpdateTimestampSchema,
      z.any().meta({ description: 'Timestamp which tells Auto-Tune options creation date .' }),
    ),
    UpdateDate: z.intersection(
      UpdateTimestampSchema,
      z.any().meta({ description: 'Timestamp which tells Auto-Tune options last updated time.' }),
    ),
    UpdateVersion: z
      .intersection(
        UIntValueSchema,
        z.any().meta({ description: 'Specifies the Auto-Tune options latest version.' }),
      )
      .exactOptional(),
    State: z.intersection(
      AutoTuneStateSchema,
      z
        .any()
        .meta({
          description: 'Specifies the <code>AutoTuneState</code> for the Elasticsearch domain.',
        }),
    ),
    ErrorMessage: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the error message while enabling or disabling the Auto-Tune options.',
          }),
      )
      .exactOptional(),
    PendingDeletion: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({ description: 'Indicates whether the Elasticsearch domain is being deleted.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides the current status of the Auto-Tune options. ' })

export type AutoTuneStatus = z.infer<typeof AutoTuneStatusSchema>

export const AutoTuneOptionsStatusSchema = z
  .object({
    Options: z
      .intersection(
        AutoTuneOptionsSchema,
        z
          .any()
          .meta({
            description: ' Specifies Auto-Tune options for the specified Elasticsearch domain.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        AutoTuneStatusSchema,
        z
          .any()
          .meta({
            description:
              ' Specifies Status of the Auto-Tune options for the specified Elasticsearch domain.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Specifies the status of Auto-Tune options for the specified Elasticsearch domain.',
  })

export type AutoTuneOptionsStatus = z.infer<typeof AutoTuneOptionsStatusSchema>

export const ElasticsearchDomainConfigSchema = z
  .object({
    ElasticsearchVersion: z
      .intersection(
        ElasticsearchVersionStatusSchema,
        z
          .any()
          .meta({
            description: 'String of format X.Y to specify version for the Elasticsearch domain.',
          }),
      )
      .exactOptional(),
    ElasticsearchClusterConfig: z
      .intersection(
        ElasticsearchClusterConfigStatusSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the <code>ElasticsearchClusterConfig</code> for the Elasticsearch domain.',
          }),
      )
      .exactOptional(),
    EBSOptions: z
      .intersection(
        EBSOptionsStatusSchema,
        z
          .any()
          .meta({
            description: 'Specifies the <code>EBSOptions</code> for the Elasticsearch domain.',
          }),
      )
      .exactOptional(),
    AccessPolicies: z
      .intersection(
        AccessPoliciesStatusSchema,
        z.any().meta({ description: 'IAM access policy as a JSON-formatted string.' }),
      )
      .exactOptional(),
    SnapshotOptions: z
      .intersection(
        SnapshotOptionsStatusSchema,
        z
          .any()
          .meta({
            description: 'Specifies the <code>SnapshotOptions</code> for the Elasticsearch domain.',
          }),
      )
      .exactOptional(),
    VPCOptions: z
      .intersection(
        VPCDerivedInfoStatusSchema,
        z
          .any()
          .meta({
            description:
              'The <code>VPCOptions</code> for the specified domain. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-vpc.html" target="_blank">VPC Endpoints for Amazon Elasticsearch Service Domains</a>.',
          }),
      )
      .exactOptional(),
    CognitoOptions: z
      .intersection(
        CognitoOptionsStatusSchema,
        z
          .any()
          .meta({
            description:
              'The <code>CognitoOptions</code> for the specified domain. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-cognito-auth.html" target="_blank">Amazon Cognito Authentication for Kibana</a>.',
          }),
      )
      .exactOptional(),
    EncryptionAtRestOptions: z
      .intersection(
        EncryptionAtRestOptionsStatusSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the <code>EncryptionAtRestOptions</code> for the Elasticsearch domain.',
          }),
      )
      .exactOptional(),
    NodeToNodeEncryptionOptions: z
      .intersection(
        NodeToNodeEncryptionOptionsStatusSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the <code>NodeToNodeEncryptionOptions</code> for the Elasticsearch domain.',
          }),
      )
      .exactOptional(),
    AdvancedOptions: z
      .intersection(
        AdvancedOptionsStatusSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the <code>AdvancedOptions</code> for the domain. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-advanced-options" target="_blank">Configuring Advanced Options</a> for more information.',
          }),
      )
      .exactOptional(),
    LogPublishingOptions: z
      .intersection(
        LogPublishingOptionsStatusSchema,
        z.any().meta({ description: 'Log publishing options for the given domain.' }),
      )
      .exactOptional(),
    DomainEndpointOptions: z
      .intersection(
        DomainEndpointOptionsStatusSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the <code>DomainEndpointOptions</code> for the Elasticsearch domain.',
          }),
      )
      .exactOptional(),
    AdvancedSecurityOptions: z
      .intersection(
        AdvancedSecurityOptionsStatusSchema,
        z
          .any()
          .meta({ description: 'Specifies <code>AdvancedSecurityOptions</code> for the domain. ' }),
      )
      .exactOptional(),
    AutoTuneOptions: z
      .intersection(
        AutoTuneOptionsStatusSchema,
        z.any().meta({ description: 'Specifies <code>AutoTuneOptions</code> for the domain. ' }),
      )
      .exactOptional(),
    ChangeProgressDetails: z
      .intersection(
        ChangeProgressDetailsSchema,
        z
          .any()
          .meta({ description: 'Specifies change details of the domain configuration change.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The configuration of an Elasticsearch domain.' })

export type ElasticsearchDomainConfig = z.infer<typeof ElasticsearchDomainConfigSchema>

export const DescribeElasticsearchDomainConfigResponseSchema = z
  .object({
    DomainConfig: z.intersection(
      ElasticsearchDomainConfigSchema,
      z
        .any()
        .meta({
          description:
            'The configuration information of the domain requested in the <code>DescribeElasticsearchDomainConfig</code> request.',
        }),
    ),
  })
  .meta({
    description:
      'The result of a <code>DescribeElasticsearchDomainConfig</code> request. Contains the configuration information of the requested domain.',
  })

export type DescribeElasticsearchDomainConfigResponse = z.infer<
  typeof DescribeElasticsearchDomainConfigResponseSchema
>

export const ElasticsearchDomainStatusListSchema = z
  .array(ElasticsearchDomainStatusSchema)
  .meta({ description: 'A list that contains the status of each requested Elasticsearch domain.' })

export type ElasticsearchDomainStatusList = z.infer<typeof ElasticsearchDomainStatusListSchema>

export const DescribeElasticsearchDomainsResponseSchema = z
  .object({
    DomainStatusList: z.intersection(
      ElasticsearchDomainStatusListSchema,
      z
        .any()
        .meta({
          description:
            'The status of the domains requested in the <code>DescribeElasticsearchDomains</code> request.',
        }),
    ),
  })
  .meta({
    description:
      'The result of a <code>DescribeElasticsearchDomains</code> request. Contains the status of the specified domains or all domains owned by the account.',
  })

export type DescribeElasticsearchDomainsResponse = z.infer<
  typeof DescribeElasticsearchDomainsResponseSchema
>

export const StorageTypeNameSchema = z
  .string()
  .meta({
    description:
      ' Type of the storage. List of available storage options: <ol> <li>instance</li> Inbuilt storage available for the given Instance <li>ebs</li> Elastic block storage that would be attached to the given Instance </ol> ',
  })

export type StorageTypeName = z.infer<typeof StorageTypeNameSchema>

export const StorageSubTypeNameSchema = z
  .string()
  .meta({
    description:
      ' SubType of the given storage type. List of available sub-storage options: For "instance" storageType we wont have any storageSubType, in case of "ebs" storageType we will have following valid storageSubTypes <ol> <li>standard</li> <li>gp2</li> <li>gp3</li> <li>io1</li> </ol> Refer <code><a>VolumeType</a></code> for more information regarding above EBS storage options. ',
  })

export type StorageSubTypeName = z.infer<typeof StorageSubTypeNameSchema>

export const LimitNameSchema = z.string()

export type LimitName = z.infer<typeof LimitNameSchema>

export const LimitValueSchema = z.string()

export type LimitValue = z.infer<typeof LimitValueSchema>

export const LimitValueListSchema = z.array(LimitValueSchema)

export type LimitValueList = z.infer<typeof LimitValueListSchema>

export const StorageTypeLimitSchema = z
  .object({
    LimitName: z
      .intersection(
        LimitNameSchema,
        z
          .any()
          .meta({
            description:
              ' Name of storage limits that are applicable for given storage type. If <code> <a>StorageType</a> </code> is ebs, following storage options are applicable <ol> <li>MinimumVolumeSize</li> Minimum amount of volume size that is applicable for given storage type.It can be empty if it is not applicable. <li>MaximumVolumeSize</li> Maximum amount of volume size that is applicable for given storage type.It can be empty if it is not applicable. <li>MaximumIops</li> Maximum amount of Iops that is applicable for given storage type.It can be empty if it is not applicable. <li>MinimumIops</li> Minimum amount of Iops that is applicable for given storage type.It can be empty if it is not applicable. <li>MaximumThroughput</li> Maximum amount of Throughput that is applicable for given storage type.It can be empty if it is not applicable. <li>MinimumThroughput</li> Minimum amount of Throughput that is applicable for given storage type.It can be empty if it is not applicable. </ol> ',
          }),
      )
      .exactOptional(),
    LimitValues: z
      .intersection(
        LimitValueListSchema,
        z
          .any()
          .meta({
            description: ' Values for the <code> <a>StorageTypeLimit$LimitName</a> </code> . ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Limits that are applicable for given storage type. ' })

export type StorageTypeLimit = z.infer<typeof StorageTypeLimitSchema>

export const StorageTypeLimitListSchema = z.array(StorageTypeLimitSchema)

export type StorageTypeLimitList = z.infer<typeof StorageTypeLimitListSchema>

export const StorageTypeSchema = z
  .object({
    StorageTypeName: StorageTypeNameSchema.exactOptional(),
    StorageSubTypeName: StorageSubTypeNameSchema.exactOptional(),
    StorageTypeLimits: z
      .intersection(
        StorageTypeLimitListSchema,
        z
          .any()
          .meta({ description: 'List of limits that are applicable for given storage type. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'StorageTypes represents the list of storage related types and their attributes that are available for given InstanceType. ',
  })

export type StorageType = z.infer<typeof StorageTypeSchema>

export const StorageTypeListSchema = z.array(StorageTypeSchema)

export type StorageTypeList = z.infer<typeof StorageTypeListSchema>

export const MinimumInstanceCountSchema = z
  .int()
  .meta({
    description: ' Minimum number of Instances that can be instantiated for given InstanceType. ',
  })

export type MinimumInstanceCount = z.infer<typeof MinimumInstanceCountSchema>

export const MaximumInstanceCountSchema = z
  .int()
  .meta({
    description: ' Maximum number of Instances that can be instantiated for given InstanceType. ',
  })

export type MaximumInstanceCount = z.infer<typeof MaximumInstanceCountSchema>

export const InstanceCountLimitsSchema = z
  .object({
    MinimumInstanceCount: MinimumInstanceCountSchema.exactOptional(),
    MaximumInstanceCount: MaximumInstanceCountSchema.exactOptional(),
  })
  .meta({
    description:
      ' InstanceCountLimits represents the limits on number of instances that be created in Amazon Elasticsearch for given InstanceType. ',
  })

export type InstanceCountLimits = z.infer<typeof InstanceCountLimitsSchema>

export const InstanceLimitsSchema = z
  .object({ InstanceCountLimits: InstanceCountLimitsSchema.exactOptional() })
  .meta({
    description:
      'InstanceLimits represents the list of instance related attributes that are available for given InstanceType. ',
  })

export type InstanceLimits = z.infer<typeof InstanceLimitsSchema>

export const AdditionalLimitSchema = z
  .object({
    LimitName: z
      .intersection(
        LimitNameSchema,
        z
          .any()
          .meta({
            description:
              " Name of Additional Limit is specific to a given InstanceType and for each of it's <code> <a>InstanceRole</a> </code> etc. <br/> Attributes and their details: <br/> <ul> <li>MaximumNumberOfDataNodesSupported</li> This attribute will be present in Master node only to specify how much data nodes upto which given <code> <a>ESPartitionInstanceType</a> </code> can support as master node. <li>MaximumNumberOfDataNodesWithoutMasterNode</li> This attribute will be present in Data node only to specify how much data nodes of given <code> <a>ESPartitionInstanceType</a> </code> upto which you don't need any master nodes to govern them. </ul> ",
          }),
      )
      .exactOptional(),
    LimitValues: z
      .intersection(
        LimitValueListSchema,
        z
          .any()
          .meta({
            description: ' Value for given <code> <a>AdditionalLimit$LimitName</a> </code> . ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      " List of limits that are specific to a given InstanceType and for each of it's <code> <a>InstanceRole</a> </code> . ",
  })

export type AdditionalLimit = z.infer<typeof AdditionalLimitSchema>

export const AdditionalLimitListSchema = z.array(AdditionalLimitSchema)

export type AdditionalLimitList = z.infer<typeof AdditionalLimitListSchema>

export const LimitsSchema = z
  .object({
    StorageTypes: z
      .intersection(
        StorageTypeListSchema,
        z
          .any()
          .meta({
            description:
              'StorageType represents the list of storage related types and attributes that are available for given InstanceType. ',
          }),
      )
      .exactOptional(),
    InstanceLimits: InstanceLimitsSchema.exactOptional(),
    AdditionalLimits: z
      .intersection(
        AdditionalLimitListSchema,
        z
          .any()
          .meta({
            description:
              " List of additional limits that are specific to a given InstanceType and for each of it's <code> <a>InstanceRole</a> </code> . ",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      " Limits for given InstanceType and for each of it's role. <br/> Limits contains following <code> <a>StorageTypes,</a> </code> <code> <a>InstanceLimits</a> </code> and <code> <a>AdditionalLimits</a> </code> ",
  })

export type Limits = z.infer<typeof LimitsSchema>

export const LimitsByRoleSchema = z
  .record(z.string(), LimitsSchema)
  .meta({
    description:
      ' Map of Role of the Instance and Limits that are applicable. Role performed by given Instance in Elasticsearch can be one of the following: <ul> <li>data: If the given InstanceType is used as data node</li> <li>master: If the given InstanceType is used as master node</li> <li>ultra_warm: If the given InstanceType is used as warm node</li> </ul> ',
  })

export type LimitsByRole = z.infer<typeof LimitsByRoleSchema>

export const DescribeElasticsearchInstanceTypeLimitsResponseSchema = z
  .object({ LimitsByRole: LimitsByRoleSchema.exactOptional() })
  .meta({
    description:
      ' Container for the parameters received from <code> <a>DescribeElasticsearchInstanceTypeLimits</a> </code> operation. ',
  })

export type DescribeElasticsearchInstanceTypeLimitsResponse = z.infer<
  typeof DescribeElasticsearchInstanceTypeLimitsResponseSchema
>

export const InboundCrossClusterSearchConnectionsSchema = z.array(
  InboundCrossClusterSearchConnectionSchema,
)

export type InboundCrossClusterSearchConnections = z.infer<
  typeof InboundCrossClusterSearchConnectionsSchema
>

export const DescribeInboundCrossClusterSearchConnectionsResponseSchema = z
  .object({
    CrossClusterSearchConnections: z
      .intersection(
        InboundCrossClusterSearchConnectionsSchema,
        z
          .any()
          .meta({
            description:
              'Consists of list of <code><a>InboundCrossClusterSearchConnection</a></code> matching the specified filter criteria.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'If more results are available and NextToken is present, make the next request to the same API with the received NextToken to paginate the remaining results. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The result of a <code><a>DescribeInboundCrossClusterSearchConnections</a></code> request. Contains the list of connections matching the filter criteria.',
  })

export type DescribeInboundCrossClusterSearchConnectionsResponse = z.infer<
  typeof DescribeInboundCrossClusterSearchConnectionsResponseSchema
>

export const NonEmptyStringSchema = z.string().min(1)

export type NonEmptyString = z.infer<typeof NonEmptyStringSchema>

export const ValueStringListSchema = z.array(NonEmptyStringSchema).min(1)

export type ValueStringList = z.infer<typeof ValueStringListSchema>

export const FilterSchema = z
  .object({
    Name: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: ' Specifies the name of the filter. ' }),
      )
      .exactOptional(),
    Values: z
      .intersection(
        ValueStringListSchema,
        z.any().meta({ description: ' Contains one or more values for the filter. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' A filter used to limit results when describing inbound or outbound cross-cluster search connections. Multiple values can be specified per filter. A cross-cluster search connection must match at least one of the specified values for it to be returned from an operation. ',
  })

export type Filter = z.infer<typeof FilterSchema>

export const InvalidPaginationTokenExceptionSchema = z.any()

export type InvalidPaginationTokenException = z.infer<typeof InvalidPaginationTokenExceptionSchema>

export const OutboundCrossClusterSearchConnectionsSchema = z.array(
  OutboundCrossClusterSearchConnectionSchema,
)

export type OutboundCrossClusterSearchConnections = z.infer<
  typeof OutboundCrossClusterSearchConnectionsSchema
>

export const DescribeOutboundCrossClusterSearchConnectionsResponseSchema = z
  .object({
    CrossClusterSearchConnections: z
      .intersection(
        OutboundCrossClusterSearchConnectionsSchema,
        z
          .any()
          .meta({
            description:
              'Consists of list of <code><a>OutboundCrossClusterSearchConnection</a></code> matching the specified filter criteria.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'If more results are available and NextToken is present, make the next request to the same API with the received NextToken to paginate the remaining results. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The result of a <code><a>DescribeOutboundCrossClusterSearchConnections</a></code> request. Contains the list of connections matching the filter criteria.',
  })

export type DescribeOutboundCrossClusterSearchConnectionsResponse = z.infer<
  typeof DescribeOutboundCrossClusterSearchConnectionsResponseSchema
>

export const PackageDetailsListSchema = z.array(PackageDetailsSchema)

export type PackageDetailsList = z.infer<typeof PackageDetailsListSchema>

export const DescribePackagesResponseSchema = z
  .object({
    PackageDetailsList: z
      .intersection(
        PackageDetailsListSchema,
        z.any().meta({ description: 'List of <code>PackageDetails</code> objects.' }),
      )
      .exactOptional(),
    NextToken: StringSchema.exactOptional(),
  })
  .meta({
    description:
      ' Container for response returned by <code> <a>DescribePackages</a> </code> operation. ',
  })

export type DescribePackagesResponse = z.infer<typeof DescribePackagesResponseSchema>

export const DescribePackagesFilterNameSchema = z.enum([
  'PackageID',
  'PackageName',
  'PackageStatus',
])

export type DescribePackagesFilterName = z.infer<typeof DescribePackagesFilterNameSchema>

export const DescribePackagesFilterValueSchema = z.string().regex(/^[0-9a-zA-Z\*\.\\/\?-]*$/)

export type DescribePackagesFilterValue = z.infer<typeof DescribePackagesFilterValueSchema>

export const DescribePackagesFilterValuesSchema = z.array(DescribePackagesFilterValueSchema)

export type DescribePackagesFilterValues = z.infer<typeof DescribePackagesFilterValuesSchema>

export const DescribePackagesFilterSchema = z
  .object({
    Name: z
      .intersection(
        DescribePackagesFilterNameSchema,
        z.any().meta({ description: 'Any field from <code>PackageDetails</code>.' }),
      )
      .exactOptional(),
    Value: z
      .intersection(
        DescribePackagesFilterValuesSchema,
        z.any().meta({ description: 'A list of values for the specified field.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Filter to apply in <code>DescribePackage</code> response.' })

export type DescribePackagesFilter = z.infer<typeof DescribePackagesFilterSchema>

export const IntegerSchema = z.int()

export type Integer = z.infer<typeof IntegerSchema>

export const DoubleSchema = z.number()

export type Double = z.infer<typeof DoubleSchema>

export const ReservedElasticsearchInstancePaymentOptionSchema = z.enum([
  'ALL_UPFRONT',
  'PARTIAL_UPFRONT',
  'NO_UPFRONT',
])

export type ReservedElasticsearchInstancePaymentOption = z.infer<
  typeof ReservedElasticsearchInstancePaymentOptionSchema
>

export const RecurringChargeSchema = z
  .object({
    RecurringChargeAmount: z
      .intersection(
        DoubleSchema,
        z.any().meta({ description: 'The monetary amount of the recurring charge.' }),
      )
      .exactOptional(),
    RecurringChargeFrequency: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The frequency of the recurring charge.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains the specific price and frequency of a recurring charges for a reserved Elasticsearch instance, or for a reserved Elasticsearch instance offering.',
  })

export type RecurringCharge = z.infer<typeof RecurringChargeSchema>

export const RecurringChargeListSchema = z.array(RecurringChargeSchema)

export type RecurringChargeList = z.infer<typeof RecurringChargeListSchema>

export const ReservedElasticsearchInstanceOfferingSchema = z
  .object({
    ReservedElasticsearchInstanceOfferingId: z
      .intersection(
        GUIDSchema,
        z.any().meta({ description: 'The Elasticsearch reserved instance offering identifier.' }),
      )
      .exactOptional(),
    ElasticsearchInstanceType: z
      .intersection(
        ESPartitionInstanceTypeSchema,
        z
          .any()
          .meta({
            description:
              'The Elasticsearch instance type offered by the reserved instance offering.',
          }),
      )
      .exactOptional(),
    Duration: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The duration, in seconds, for which the offering will reserve the Elasticsearch instance.',
          }),
      )
      .exactOptional(),
    FixedPrice: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({
            description:
              'The upfront fixed charge you will pay to purchase the specific reserved Elasticsearch instance offering. ',
          }),
      )
      .exactOptional(),
    UsagePrice: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({
            description:
              'The rate you are charged for each hour the domain that is using the offering is running.',
          }),
      )
      .exactOptional(),
    CurrencyCode: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The currency code for the reserved Elasticsearch instance offering.',
          }),
      )
      .exactOptional(),
    PaymentOption: z
      .intersection(
        ReservedElasticsearchInstancePaymentOptionSchema,
        z
          .any()
          .meta({ description: 'Payment option for the reserved Elasticsearch instance offering' }),
      )
      .exactOptional(),
    RecurringCharges: z
      .intersection(
        RecurringChargeListSchema,
        z
          .any()
          .meta({
            description:
              'The charge to your account regardless of whether you are creating any domains using the instance offering.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Details of a reserved Elasticsearch instance offering.' })

export type ReservedElasticsearchInstanceOffering = z.infer<
  typeof ReservedElasticsearchInstanceOfferingSchema
>

export const ReservedElasticsearchInstanceOfferingListSchema = z.array(
  ReservedElasticsearchInstanceOfferingSchema,
)

export type ReservedElasticsearchInstanceOfferingList = z.infer<
  typeof ReservedElasticsearchInstanceOfferingListSchema
>

export const DescribeReservedElasticsearchInstanceOfferingsResponseSchema = z
  .object({
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({ description: 'Provides an identifier to allow retrieval of paginated results.' }),
      )
      .exactOptional(),
    ReservedElasticsearchInstanceOfferings: z
      .intersection(
        ReservedElasticsearchInstanceOfferingListSchema,
        z.any().meta({ description: 'List of reserved Elasticsearch instance offerings' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Container for results from <code>DescribeReservedElasticsearchInstanceOfferings</code>',
  })

export type DescribeReservedElasticsearchInstanceOfferingsResponse = z.infer<
  typeof DescribeReservedElasticsearchInstanceOfferingsResponseSchema
>

export const ReservationTokenSchema = z.string().min(5).max(64)

export type ReservationToken = z.infer<typeof ReservationTokenSchema>

export const ReservedElasticsearchInstanceSchema = z
  .object({
    ReservationName: z
      .intersection(
        ReservationTokenSchema,
        z
          .any()
          .meta({ description: 'The customer-specified identifier to track this reservation.' }),
      )
      .exactOptional(),
    ReservedElasticsearchInstanceId: z
      .intersection(
        GUIDSchema,
        z.any().meta({ description: 'The unique identifier for the reservation.' }),
      )
      .exactOptional(),
    ReservedElasticsearchInstanceOfferingId: z
      .intersection(StringSchema, z.any().meta({ description: 'The offering identifier.' }))
      .exactOptional(),
    ElasticsearchInstanceType: z
      .intersection(
        ESPartitionInstanceTypeSchema,
        z
          .any()
          .meta({
            description:
              'The Elasticsearch instance type offered by the reserved instance offering.',
          }),
      )
      .exactOptional(),
    StartTime: z
      .intersection(
        UpdateTimestampSchema,
        z.any().meta({ description: 'The time the reservation started.' }),
      )
      .exactOptional(),
    Duration: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The duration, in seconds, for which the Elasticsearch instance is reserved.',
          }),
      )
      .exactOptional(),
    FixedPrice: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({
            description:
              'The upfront fixed charge you will paid to purchase the specific reserved Elasticsearch instance offering. ',
          }),
      )
      .exactOptional(),
    UsagePrice: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({
            description:
              'The rate you are charged for each hour for the domain that is using this reserved instance.',
          }),
      )
      .exactOptional(),
    CurrencyCode: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The currency code for the reserved Elasticsearch instance offering.',
          }),
      )
      .exactOptional(),
    ElasticsearchInstanceCount: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({ description: 'The number of Elasticsearch instances that have been reserved.' }),
      )
      .exactOptional(),
    State: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The state of the reserved Elasticsearch instance.' }),
      )
      .exactOptional(),
    PaymentOption: z
      .intersection(
        ReservedElasticsearchInstancePaymentOptionSchema,
        z
          .any()
          .meta({
            description:
              'The payment option as defined in the reserved Elasticsearch instance offering.',
          }),
      )
      .exactOptional(),
    RecurringCharges: z
      .intersection(
        RecurringChargeListSchema,
        z
          .any()
          .meta({
            description:
              'The charge to your account regardless of whether you are creating any domains using the instance offering.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Details of a reserved Elasticsearch instance.' })

export type ReservedElasticsearchInstance = z.infer<typeof ReservedElasticsearchInstanceSchema>

export const ReservedElasticsearchInstanceListSchema = z.array(ReservedElasticsearchInstanceSchema)

export type ReservedElasticsearchInstanceList = z.infer<
  typeof ReservedElasticsearchInstanceListSchema
>

export const DescribeReservedElasticsearchInstancesResponseSchema = z
  .object({
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'Provides an identifier to allow retrieval of paginated results.' }),
      )
      .exactOptional(),
    ReservedElasticsearchInstances: z
      .intersection(
        ReservedElasticsearchInstanceListSchema,
        z.any().meta({ description: 'List of reserved Elasticsearch instances.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Container for results from <code>DescribeReservedElasticsearchInstances</code>',
  })

export type DescribeReservedElasticsearchInstancesResponse = z.infer<
  typeof DescribeReservedElasticsearchInstancesResponseSchema
>

export const VpcEndpointsSchema = z.array(VpcEndpointSchema)

export type VpcEndpoints = z.infer<typeof VpcEndpointsSchema>

export const VpcEndpointErrorCodeSchema = z
  .enum(['ENDPOINT_NOT_FOUND', 'SERVER_ERROR'])
  .meta({
    description:
      'Specifies the error code of the failure encountered while describing the VPC endpoint: <ul> <li>ENDPOINT_NOT_FOUND: Indicates that the requested VPC endpoint does not exist.</li> <li>SERVER_ERROR: Indicates the describe endpoint operation failed due to an internal server error.</li> </ul> ',
  })

export type VpcEndpointErrorCode = z.infer<typeof VpcEndpointErrorCodeSchema>

export const VpcEndpointErrorSchema = z
  .object({
    VpcEndpointId: z
      .intersection(
        VpcEndpointIdSchema,
        z.any().meta({ description: 'The unique identifier of the endpoint. ' }),
      )
      .exactOptional(),
    ErrorCode: z
      .intersection(
        VpcEndpointErrorCodeSchema,
        z.any().meta({ description: 'The code associated with the error.' }),
      )
      .exactOptional(),
    ErrorMessage: z
      .intersection(StringSchema, z.any().meta({ description: 'A message describing the error.' }))
      .exactOptional(),
  })
  .meta({
    description:
      'Error information when attempting to describe an Amazon OpenSearch Service-managed VPC endpoint.',
  })

export type VpcEndpointError = z.infer<typeof VpcEndpointErrorSchema>

export const VpcEndpointErrorListSchema = z.array(VpcEndpointErrorSchema)

export type VpcEndpointErrorList = z.infer<typeof VpcEndpointErrorListSchema>

export const DescribeVpcEndpointsResponseSchema = z
  .object({
    VpcEndpoints: z.intersection(
      VpcEndpointsSchema,
      z.any().meta({ description: 'Information about each requested VPC endpoint.' }),
    ),
    VpcEndpointErrors: z.intersection(
      VpcEndpointErrorListSchema,
      z.any().meta({ description: 'Any errors associated with the request.' }),
    ),
  })
  .meta({
    description:
      'Container for response parameters to the <code><a>DescribeVpcEndpoints</a></code> operation. Returns a list containing configuration details and status of the VPC Endpoints as well as a list containing error responses of the endpoints that could not be described',
  })

export type DescribeVpcEndpointsResponse = z.infer<typeof DescribeVpcEndpointsResponseSchema>

export const DissociatePackageResponseSchema = z
  .object({
    DomainPackageDetails: z
      .intersection(
        DomainPackageDetailsSchema,
        z.any().meta({ description: '<code>DomainPackageDetails</code>' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Container for response returned by <code> <a>DissociatePackage</a> </code> operation. ',
  })

export type DissociatePackageResponse = z.infer<typeof DissociatePackageResponseSchema>

export const ElasticsearchVersionListSchema = z
  .array(ElasticsearchVersionStringSchema)
  .meta({ description: 'List of supported elastic search versions. ' })

export type ElasticsearchVersionList = z.infer<typeof ElasticsearchVersionListSchema>

export const CompatibleVersionsMapSchema = z
  .object({
    SourceVersion: z
      .intersection(
        ElasticsearchVersionStringSchema,
        z.any().meta({ description: 'The current version of Elasticsearch on which a domain is.' }),
      )
      .exactOptional(),
    TargetVersions: ElasticsearchVersionListSchema.exactOptional(),
  })
  .meta({
    description:
      ' A map from an <code> <a>ElasticsearchVersion</a> </code> to a list of compatible <code> <a>ElasticsearchVersion</a> </code> s to which the domain can be upgraded. ',
  })

export type CompatibleVersionsMap = z.infer<typeof CompatibleVersionsMapSchema>

export const CompatibleElasticsearchVersionsListSchema = z.array(CompatibleVersionsMapSchema)

export type CompatibleElasticsearchVersionsList = z.infer<
  typeof CompatibleElasticsearchVersionsListSchema
>

export const GetCompatibleElasticsearchVersionsResponseSchema = z
  .object({
    CompatibleElasticsearchVersions: z
      .intersection(
        CompatibleElasticsearchVersionsListSchema,
        z
          .any()
          .meta({
            description:
              ' A map of compatible Elasticsearch versions returned as part of the <code> <a>GetCompatibleElasticsearchVersions</a> </code> operation. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Container for response returned by <code> <a>GetCompatibleElasticsearchVersions</a> </code> operation. ',
  })

export type GetCompatibleElasticsearchVersionsResponse = z.infer<
  typeof GetCompatibleElasticsearchVersionsResponseSchema
>

export const CommitMessageSchema = z.string().max(160)

export type CommitMessage = z.infer<typeof CommitMessageSchema>

export const PackageVersionHistorySchema = z
  .object({
    PackageVersion: z
      .intersection(PackageVersionSchema, z.any().meta({ description: 'Version of the package.' }))
      .exactOptional(),
    CommitMessage: z
      .intersection(
        CommitMessageSchema,
        z.any().meta({ description: 'A message associated with the version.' }),
      )
      .exactOptional(),
    CreatedAt: z
      .intersection(
        CreatedAtSchema,
        z
          .any()
          .meta({ description: 'Timestamp which tells creation time of the package version.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Details of a package version.' })

export type PackageVersionHistory = z.infer<typeof PackageVersionHistorySchema>

export const PackageVersionHistoryListSchema = z.array(PackageVersionHistorySchema)

export type PackageVersionHistoryList = z.infer<typeof PackageVersionHistoryListSchema>

export const GetPackageVersionHistoryResponseSchema = z
  .object({
    PackageID: PackageIDSchema.exactOptional(),
    PackageVersionHistoryList: z
      .intersection(
        PackageVersionHistoryListSchema,
        z.any().meta({ description: 'List of <code>PackageVersionHistory</code> objects.' }),
      )
      .exactOptional(),
    NextToken: StringSchema.exactOptional(),
  })
  .meta({
    description:
      ' Container for response returned by <code> <a>GetPackageVersionHistory</a> </code> operation. ',
  })

export type GetPackageVersionHistoryResponse = z.infer<
  typeof GetPackageVersionHistoryResponseSchema
>

export const UpgradeNameSchema = z.string()

export type UpgradeName = z.infer<typeof UpgradeNameSchema>

export const StartTimestampSchema = z.iso.datetime({ offset: true })

export type StartTimestamp = z.infer<typeof StartTimestampSchema>

export const UpgradeStatusSchema = z.enum([
  'IN_PROGRESS',
  'SUCCEEDED',
  'SUCCEEDED_WITH_ISSUES',
  'FAILED',
])

export type UpgradeStatus = z.infer<typeof UpgradeStatusSchema>

export const UpgradeStepSchema = z.enum(['PRE_UPGRADE_CHECK', 'SNAPSHOT', 'UPGRADE'])

export type UpgradeStep = z.infer<typeof UpgradeStepSchema>

export const IssueSchema = z.string()

export type Issue = z.infer<typeof IssueSchema>

export const IssuesSchema = z.array(IssueSchema)

export type Issues = z.infer<typeof IssuesSchema>

export const UpgradeStepItemSchema = z
  .object({
    UpgradeStep: z
      .intersection(
        UpgradeStepSchema,
        z
          .any()
          .meta({
            description:
              ' Represents one of 3 steps that an Upgrade or Upgrade Eligibility Check does through: <ul> <li>PreUpgradeCheck</li> <li>Snapshot</li> <li>Upgrade</li> </ul> ',
          }),
      )
      .exactOptional(),
    UpgradeStepStatus: z
      .intersection(
        UpgradeStatusSchema,
        z
          .any()
          .meta({
            description:
              ' The status of a particular step during an upgrade. The status can take one of the following values: <ul> <li>In Progress</li> <li>Succeeded</li> <li>Succeeded with Issues</li> <li>Failed</li> </ul> ',
          }),
      )
      .exactOptional(),
    Issues: z
      .intersection(
        IssuesSchema,
        z
          .any()
          .meta({
            description:
              'A list of strings containing detailed information about the errors encountered in a particular step.',
          }),
      )
      .exactOptional(),
    ProgressPercent: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({
            description:
              'The Floating point value representing progress percentage of a particular step.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Represents a single step of the Upgrade or Upgrade Eligibility Check workflow.',
  })

export type UpgradeStepItem = z.infer<typeof UpgradeStepItemSchema>

export const UpgradeStepsListSchema = z.array(UpgradeStepItemSchema)

export type UpgradeStepsList = z.infer<typeof UpgradeStepsListSchema>

export const UpgradeHistorySchema = z
  .object({
    UpgradeName: z
      .intersection(
        UpgradeNameSchema,
        z.any().meta({ description: 'A string that describes the update briefly' }),
      )
      .exactOptional(),
    StartTimestamp: z
      .intersection(
        StartTimestampSchema,
        z
          .any()
          .meta({
            description:
              'UTC Timestamp at which the Upgrade API call was made in "yyyy-MM-ddTHH:mm:ssZ" format.',
          }),
      )
      .exactOptional(),
    UpgradeStatus: z
      .intersection(
        UpgradeStatusSchema,
        z
          .any()
          .meta({
            description:
              ' The overall status of the update. The status can take one of the following values: <ul> <li>In Progress</li> <li>Succeeded</li> <li>Succeeded with Issues</li> <li>Failed</li> </ul> ',
          }),
      )
      .exactOptional(),
    StepsList: z
      .intersection(
        UpgradeStepsListSchema,
        z
          .any()
          .meta({
            description:
              ' A list of <code> <a>UpgradeStepItem</a> </code> s representing information about each step performed as pard of a specific Upgrade or Upgrade Eligibility Check. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'History of the last 10 Upgrades and Upgrade Eligibility Checks.' })

export type UpgradeHistory = z.infer<typeof UpgradeHistorySchema>

export const UpgradeHistoryListSchema = z.array(UpgradeHistorySchema)

export type UpgradeHistoryList = z.infer<typeof UpgradeHistoryListSchema>

export const GetUpgradeHistoryResponseSchema = z
  .object({
    UpgradeHistories: z
      .intersection(
        UpgradeHistoryListSchema,
        z
          .any()
          .meta({
            description:
              ' A list of <code> <a>UpgradeHistory</a> </code> objects corresponding to each Upgrade or Upgrade Eligibility Check performed on a domain returned as part of <code> <a>GetUpgradeHistoryResponse</a> </code> object. ',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Pagination token that needs to be supplied to the next call to get the next page of results',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Container for response returned by <code> <a>GetUpgradeHistory</a> </code> operation. ',
  })

export type GetUpgradeHistoryResponse = z.infer<typeof GetUpgradeHistoryResponseSchema>

export const GetUpgradeStatusResponseSchema = z
  .object({
    UpgradeStep: z
      .intersection(
        UpgradeStepSchema,
        z
          .any()
          .meta({
            description:
              ' Represents one of 3 steps that an Upgrade or Upgrade Eligibility Check does through: <ul> <li>PreUpgradeCheck</li> <li>Snapshot</li> <li>Upgrade</li> </ul> ',
          }),
      )
      .exactOptional(),
    StepStatus: z
      .intersection(
        UpgradeStatusSchema,
        z
          .any()
          .meta({
            description:
              ' One of 4 statuses that a step can go through returned as part of the <code> <a>GetUpgradeStatusResponse</a> </code> object. The status can take one of the following values: <ul> <li>In Progress</li> <li>Succeeded</li> <li>Succeeded with Issues</li> <li>Failed</li> </ul> ',
          }),
      )
      .exactOptional(),
    UpgradeName: z
      .intersection(
        UpgradeNameSchema,
        z.any().meta({ description: 'A string that describes the update briefly' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Container for response returned by <code> <a>GetUpgradeStatus</a> </code> operation. ',
  })

export type GetUpgradeStatusResponse = z.infer<typeof GetUpgradeStatusResponseSchema>

export const EngineTypeSchema = z.enum(['OpenSearch', 'Elasticsearch'])

export type EngineType = z.infer<typeof EngineTypeSchema>

export const DomainInfoSchema = z.object({
  DomainName: z
    .intersection(
      DomainNameSchema,
      z.any().meta({ description: ' Specifies the <code>DomainName</code>.' }),
    )
    .exactOptional(),
  EngineType: z
    .intersection(
      EngineTypeSchema,
      z.any().meta({ description: ' Specifies the <code>EngineType</code> of the domain.' }),
    )
    .exactOptional(),
})

export type DomainInfo = z.infer<typeof DomainInfoSchema>

export const DomainInfoListSchema = z
  .array(DomainInfoSchema)
  .meta({ description: ' Contains the list of Elasticsearch domain information.' })

export type DomainInfoList = z.infer<typeof DomainInfoListSchema>

export const ListDomainNamesResponseSchema = z
  .object({
    DomainNames: z
      .intersection(
        DomainInfoListSchema,
        z.any().meta({ description: 'List of domain names and respective engine types.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The result of a <code>ListDomainNames</code> operation. Contains the names of all domains owned by this account and their respective engine types.',
  })

export type ListDomainNamesResponse = z.infer<typeof ListDomainNamesResponseSchema>

export const DomainPackageDetailsListSchema = z.array(DomainPackageDetailsSchema)

export type DomainPackageDetailsList = z.infer<typeof DomainPackageDetailsListSchema>

export const ListDomainsForPackageResponseSchema = z
  .object({
    DomainPackageDetailsList: z
      .intersection(
        DomainPackageDetailsListSchema,
        z.any().meta({ description: 'List of <code>DomainPackageDetails</code> objects.' }),
      )
      .exactOptional(),
    NextToken: StringSchema.exactOptional(),
  })
  .meta({
    description:
      ' Container for response parameters to <code> <a>ListDomainsForPackage</a> </code> operation. ',
  })

export type ListDomainsForPackageResponse = z.infer<typeof ListDomainsForPackageResponseSchema>

export const ElasticsearchInstanceTypeListSchema = z
  .array(ESPartitionInstanceTypeSchema)
  .meta({ description: ' List of instance types supported by Amazon Elasticsearch service. ' })

export type ElasticsearchInstanceTypeList = z.infer<typeof ElasticsearchInstanceTypeListSchema>

export const ListElasticsearchInstanceTypesResponseSchema = z
  .object({
    ElasticsearchInstanceTypes: z
      .intersection(
        ElasticsearchInstanceTypeListSchema,
        z
          .any()
          .meta({
            description:
              ' List of instance types supported by Amazon Elasticsearch service for given <code> <a>ElasticsearchVersion</a> </code> ',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'In case if there are more results available NextToken would be present, make further request to the same API with received NextToken to paginate remaining results. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Container for the parameters returned by <code> <a>ListElasticsearchInstanceTypes</a> </code> operation. ',
  })

export type ListElasticsearchInstanceTypesResponse = z.infer<
  typeof ListElasticsearchInstanceTypesResponseSchema
>

export const ListElasticsearchVersionsResponseSchema = z
  .object({
    ElasticsearchVersions: ElasticsearchVersionListSchema.exactOptional(),
    NextToken: NextTokenSchema.exactOptional(),
  })
  .meta({
    description:
      ' Container for the parameters for response received from <code> <a>ListElasticsearchVersions</a> </code> operation. ',
  })

export type ListElasticsearchVersionsResponse = z.infer<
  typeof ListElasticsearchVersionsResponseSchema
>

export const ListPackagesForDomainResponseSchema = z
  .object({
    DomainPackageDetailsList: z
      .intersection(
        DomainPackageDetailsListSchema,
        z.any().meta({ description: 'List of <code>DomainPackageDetails</code> objects.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Pagination token that needs to be supplied to the next call to get the next page of results.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Container for response parameters to <code> <a>ListPackagesForDomain</a> </code> operation. ',
  })

export type ListPackagesForDomainResponse = z.infer<typeof ListPackagesForDomainResponseSchema>

export const TagListSchema = z.array(TagSchema).meta({ description: 'A list of <code>Tag</code> ' })

export type TagList = z.infer<typeof TagListSchema>

export const ListTagsResponseSchema = z
  .object({
    TagList: z
      .intersection(
        TagListSchema,
        z
          .any()
          .meta({
            description: ' List of <code>Tag</code> for the requested Elasticsearch domain.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The result of a <code>ListTags</code> operation. Contains tags for all requested Elasticsearch domains.',
  })

export type ListTagsResponse = z.infer<typeof ListTagsResponseSchema>

export const AuthorizedPrincipalListSchema = z.array(AuthorizedPrincipalSchema)

export type AuthorizedPrincipalList = z.infer<typeof AuthorizedPrincipalListSchema>

export const ListVpcEndpointAccessResponseSchema = z
  .object({
    AuthorizedPrincipalList: z.intersection(
      AuthorizedPrincipalListSchema,
      z
        .any()
        .meta({
          description:
            'List of <code>AuthorizedPrincipal</code> describing the details of the permissions to manage VPC endpoints against the specified domain.',
        }),
    ),
    NextToken: z.intersection(
      NextTokenSchema,
      z
        .any()
        .meta({ description: 'Provides an identifier to allow retrieval of paginated results.' }),
    ),
  })
  .meta({
    description:
      'Container for response parameters to the <code><a>ListVpcEndpointAccess</a></code> operation. Returns a list of accounts id and account type authorized to manage VPC endpoints.',
  })

export type ListVpcEndpointAccessResponse = z.infer<typeof ListVpcEndpointAccessResponseSchema>

export const VpcEndpointSummaryListSchema = z.array(VpcEndpointSummarySchema)

export type VpcEndpointSummaryList = z.infer<typeof VpcEndpointSummaryListSchema>

export const ListVpcEndpointsResponseSchema = z
  .object({
    VpcEndpointSummaryList: z.intersection(
      VpcEndpointSummaryListSchema,
      z.any().meta({ description: 'Information about each endpoint.' }),
    ),
    NextToken: z.intersection(
      NextTokenSchema,
      z
        .any()
        .meta({ description: 'Provides an identifier to allow retrieval of paginated results.' }),
    ),
  })
  .meta({
    description:
      'Container for response parameters to the <code><a>ListVpcEndpoints</a></code> operation. Returns a list containing summarized details of the VPC endpoints.',
  })

export type ListVpcEndpointsResponse = z.infer<typeof ListVpcEndpointsResponseSchema>

export const ListVpcEndpointsForDomainResponseSchema = z
  .object({
    VpcEndpointSummaryList: z.intersection(
      VpcEndpointSummaryListSchema,
      z
        .any()
        .meta({
          description:
            'Provides list of <code>VpcEndpointSummary</code> summarizing details of the VPC endpoints.',
        }),
    ),
    NextToken: z.intersection(
      NextTokenSchema,
      z.any().meta({ description: 'Information about each endpoint associated with the domain.' }),
    ),
  })
  .meta({
    description:
      'Container for response parameters to the <code><a>ListVpcEndpointsForDomain</a></code> operation. Returns a list containing summarized details of the VPC endpoints.',
  })

export type ListVpcEndpointsForDomainResponse = z.infer<
  typeof ListVpcEndpointsForDomainResponseSchema
>

export const PurchaseReservedElasticsearchInstanceOfferingResponseSchema = z
  .object({
    ReservedElasticsearchInstanceId: z
      .intersection(
        GUIDSchema,
        z
          .any()
          .meta({
            description: 'Details of the reserved Elasticsearch instance which was purchased.',
          }),
      )
      .exactOptional(),
    ReservationName: z
      .intersection(
        ReservationTokenSchema,
        z
          .any()
          .meta({
            description: 'The customer-specified identifier used to track this reservation.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the output of a <code>PurchaseReservedElasticsearchInstanceOffering</code> operation.',
  })

export type PurchaseReservedElasticsearchInstanceOfferingResponse = z.infer<
  typeof PurchaseReservedElasticsearchInstanceOfferingResponseSchema
>

export const RejectInboundCrossClusterSearchConnectionResponseSchema = z
  .object({
    CrossClusterSearchConnection: z
      .intersection(
        InboundCrossClusterSearchConnectionSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the <code><a>InboundCrossClusterSearchConnection</a></code> of rejected inbound connection. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The result of a <code><a>RejectInboundCrossClusterSearchConnection</a></code> operation. Contains details of rejected inbound connection.',
  })

export type RejectInboundCrossClusterSearchConnectionResponse = z.infer<
  typeof RejectInboundCrossClusterSearchConnectionResponseSchema
>

export const RevokeVpcEndpointAccessResponseSchema = z
  .object({})
  .meta({
    description:
      'Container for response parameters to the <code><a>RevokeVpcEndpointAccess</a></code> operation. The response body for this operation is empty.',
  })

export type RevokeVpcEndpointAccessResponse = z.infer<typeof RevokeVpcEndpointAccessResponseSchema>

export const StartElasticsearchServiceSoftwareUpdateResponseSchema = z
  .object({
    ServiceSoftwareOptions: z
      .intersection(
        ServiceSoftwareOptionsSchema,
        z
          .any()
          .meta({
            description: 'The current status of the Elasticsearch service software update.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The result of a <code>StartElasticsearchServiceSoftwareUpdate</code> operation. Contains the status of the update.',
  })

export type StartElasticsearchServiceSoftwareUpdateResponse = z.infer<
  typeof StartElasticsearchServiceSoftwareUpdateResponseSchema
>

export const DeploymentTypeSchema = z.string().min(2).max(128)

export type DeploymentType = z.infer<typeof DeploymentTypeSchema>

export const DryRunResultsSchema = z.object({
  DeploymentType: z
    .intersection(
      DeploymentTypeSchema,
      z
        .any()
        .meta({
          description:
            ' Specifies the deployment mechanism through which the update shall be applied on the domain. Possible responses are <code>Blue/Green</code> (The update will require a blue/green deployment.) <code>DynamicUpdate</code> (The update can be applied in-place without a Blue/Green deployment required.) <code>Undetermined</code> (The domain is undergoing an update which needs to complete before the deployment type can be predicted.) <code>None</code> (The configuration change matches the current configuration and will not result in any update.) ',
        }),
    )
    .exactOptional(),
  Message: z
    .intersection(
      MessageSchema,
      z
        .any()
        .meta({ description: 'Contains an optional message associated with the DryRunResults.' }),
    )
    .exactOptional(),
})

export type DryRunResults = z.infer<typeof DryRunResultsSchema>

export const UpdateElasticsearchDomainConfigResponseSchema = z
  .object({
    DomainConfig: z.intersection(
      ElasticsearchDomainConfigSchema,
      z.any().meta({ description: 'The status of the updated Elasticsearch domain. ' }),
    ),
    DryRunResults: z
      .intersection(
        DryRunResultsSchema,
        z.any().meta({ description: 'Contains result of DryRun. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The result of an <code>UpdateElasticsearchDomain</code> request. Contains the status of the Elasticsearch domain being updated.',
  })

export type UpdateElasticsearchDomainConfigResponse = z.infer<
  typeof UpdateElasticsearchDomainConfigResponseSchema
>

export const UpdatePackageResponseSchema = z
  .object({
    PackageDetails: z
      .intersection(
        PackageDetailsSchema,
        z.any().meta({ description: 'Information about the package <code>PackageDetails</code>.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Container for response returned by <code> <a>UpdatePackage</a> </code> operation. ',
  })

export type UpdatePackageResponse = z.infer<typeof UpdatePackageResponseSchema>

export const UpdateVpcEndpointResponseSchema = z
  .object({
    VpcEndpoint: z.intersection(
      VpcEndpointSchema,
      z.any().meta({ description: 'The endpoint to be updated.' }),
    ),
  })
  .meta({ description: 'Contains the configuration and status of the VPC endpoint being updated.' })

export type UpdateVpcEndpointResponse = z.infer<typeof UpdateVpcEndpointResponseSchema>

export const UpgradeElasticsearchDomainResponseSchema = z
  .object({
    DomainName: DomainNameSchema.exactOptional(),
    TargetVersion: z
      .intersection(
        ElasticsearchVersionStringSchema,
        z
          .any()
          .meta({
            description: 'The version of Elasticsearch that you intend to upgrade the domain to.',
          }),
      )
      .exactOptional(),
    PerformCheckOnly: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              ' This flag, when set to True, indicates that an Upgrade Eligibility Check needs to be performed. This will not actually perform the Upgrade. ',
          }),
      )
      .exactOptional(),
    ChangeProgressDetails: ChangeProgressDetailsSchema.exactOptional(),
  })
  .meta({
    description:
      ' Container for response returned by <code> <a>UpgradeElasticsearchDomain</a> </code> operation. ',
  })

export type UpgradeElasticsearchDomainResponse = z.infer<
  typeof UpgradeElasticsearchDomainResponseSchema
>

export const AcceptInboundCrossClusterSearchConnectionRequestSchema = z
  .object({})
  .meta({
    description:
      'Container for the parameters to the <code><a>AcceptInboundCrossClusterSearchConnection</a></code> operation.',
  })

export type AcceptInboundCrossClusterSearchConnectionRequest = z.infer<
  typeof AcceptInboundCrossClusterSearchConnectionRequestSchema
>

export const AddTagsRequestSchema = z
  .object({
    ARN: z.intersection(
      ARNSchema,
      z
        .any()
        .meta({ description: ' Specify the <code>ARN</code> for which you want to add the tags.' }),
    ),
    TagList: z.intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            ' List of <code>Tag</code> that need to be added for the Elasticsearch domain. ',
        }),
    ),
  })
  .meta({
    description:
      'Container for the parameters to the <code><a>AddTags</a></code> operation. Specify the tags that you want to attach to the Elasticsearch domain.',
  })

export type AddTagsRequest = z.infer<typeof AddTagsRequestSchema>

export const AdvancedSecurityOptionsInputSchema = z
  .object({
    Enabled: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'True if advanced security is enabled.' }),
      )
      .exactOptional(),
    InternalUserDatabaseEnabled: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'True if the internal user database is enabled.' }),
      )
      .exactOptional(),
    MasterUserOptions: z
      .intersection(
        MasterUserOptionsSchema,
        z
          .any()
          .meta({
            description: 'Credentials for the master user: username and password, ARN, or both.',
          }),
      )
      .exactOptional(),
    SAMLOptions: z
      .intersection(
        SAMLOptionsInputSchema,
        z
          .any()
          .meta({ description: 'Specifies the SAML application configuration for the domain.' }),
      )
      .exactOptional(),
    AnonymousAuthEnabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'True if Anonymous auth is enabled. Anonymous auth can be enabled only when AdvancedSecurity is enabled on existing domains.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the advanced security configuration: whether advanced security is enabled, whether the internal database option is enabled, master username and password (if internal database is enabled), and master user ARN (if IAM is enabled).',
  })

export type AdvancedSecurityOptionsInput = z.infer<typeof AdvancedSecurityOptionsInputSchema>

export const AssociatePackageRequestSchema = z
  .object({})
  .meta({
    description:
      ' Container for request parameters to <code> <a>AssociatePackage</a> </code> operation. ',
  })

export type AssociatePackageRequest = z.infer<typeof AssociatePackageRequestSchema>

export const AuthorizeVpcEndpointAccessRequestSchema = z
  .object({
    Account: z.intersection(
      AWSAccountSchema,
      z.any().meta({ description: 'The account ID to grant access to.' }),
    ),
  })
  .meta({
    description:
      'Container for request parameters to the <code><a>AuthorizeVpcEndpointAccess</a></code> operation. Specifies the account to be permitted to manage VPC endpoints against the domain.',
  })

export type AuthorizeVpcEndpointAccessRequest = z.infer<
  typeof AuthorizeVpcEndpointAccessRequestSchema
>

export const AutoTuneOptionsInputSchema = z
  .object({
    DesiredState: z
      .intersection(
        AutoTuneDesiredStateSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the Auto-Tune desired state. Valid values are ENABLED, DISABLED. ',
          }),
      )
      .exactOptional(),
    MaintenanceSchedules: z
      .intersection(
        AutoTuneMaintenanceScheduleListSchema,
        z
          .any()
          .meta({
            description:
              'Specifies list of maitenance schedules. See the <a href="https://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/auto-tune.html" target="_blank">Developer Guide</a> for more information.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the Auto-Tune options: the Auto-Tune desired state for the domain and list of maintenance schedules.',
  })

export type AutoTuneOptionsInput = z.infer<typeof AutoTuneOptionsInputSchema>

export const CancelElasticsearchServiceSoftwareUpdateRequestSchema = z
  .object({
    DomainName: z.intersection(
      DomainNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the domain that you want to stop the latest service software update on.',
        }),
    ),
  })
  .meta({
    description:
      'Container for the parameters to the <code><a>CancelElasticsearchServiceSoftwareUpdate</a></code> operation. Specifies the name of the Elasticsearch domain that you wish to cancel a service software update on.',
  })

export type CancelElasticsearchServiceSoftwareUpdateRequest = z.infer<
  typeof CancelElasticsearchServiceSoftwareUpdateRequestSchema
>

export const ClientTokenSchema = z.string().min(1).max(64)

export type ClientToken = z.infer<typeof ClientTokenSchema>

export const VPCOptionsSchema = z
  .object({
    SubnetIds: z
      .intersection(
        StringListSchema,
        z.any().meta({ description: 'Specifies the subnets for VPC endpoint.' }),
      )
      .exactOptional(),
    SecurityGroupIds: z
      .intersection(
        StringListSchema,
        z.any().meta({ description: 'Specifies the security groups for VPC endpoint.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Options to specify the subnets and security groups for VPC endpoint. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-vpc.html" target="_blank"> VPC Endpoints for Amazon Elasticsearch Service Domains</a>.',
  })

export type VPCOptions = z.infer<typeof VPCOptionsSchema>

export const CreateElasticsearchDomainRequestSchema = z.object({
  DomainName: z.intersection(
    DomainNameSchema,
    z
      .any()
      .meta({
        description:
          'The name of the Elasticsearch domain that you are creating. Domain names are unique across the domains owned by an account within an AWS region. Domain names must start with a lowercase letter and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
      }),
  ),
  ElasticsearchVersion: z
    .intersection(
      ElasticsearchVersionStringSchema,
      z
        .any()
        .meta({
          description:
            'String of format X.Y to specify version for the Elasticsearch domain eg. "1.5" or "2.3". For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomains" target="_blank">Creating Elasticsearch Domains</a> in the <i>Amazon Elasticsearch Service Developer Guide</i>.',
        }),
    )
    .exactOptional(),
  ElasticsearchClusterConfig: z
    .intersection(
      ElasticsearchClusterConfigSchema,
      z
        .any()
        .meta({
          description:
            'Configuration options for an Elasticsearch domain. Specifies the instance type and number of instances in the domain cluster. ',
        }),
    )
    .exactOptional(),
  EBSOptions: z
    .intersection(
      EBSOptionsSchema,
      z
        .any()
        .meta({
          description:
            'Options to enable, disable and specify the type and size of EBS storage volumes. ',
        }),
    )
    .exactOptional(),
  AccessPolicies: z
    .intersection(
      PolicyDocumentSchema,
      z.any().meta({ description: ' IAM access policy as a JSON-formatted string.' }),
    )
    .exactOptional(),
  SnapshotOptions: z
    .intersection(
      SnapshotOptionsSchema,
      z
        .any()
        .meta({
          description:
            'Option to set time, in UTC format, of the daily automated snapshot. Default value is 0 hours. ',
        }),
    )
    .exactOptional(),
  VPCOptions: z
    .intersection(
      VPCOptionsSchema,
      z
        .any()
        .meta({
          description:
            'Options to specify the subnets and security groups for VPC endpoint. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-vpc.html#es-creating-vpc" target="_blank">Creating a VPC</a> in <i>VPC Endpoints for Amazon Elasticsearch Service Domains</i>',
        }),
    )
    .exactOptional(),
  CognitoOptions: z
    .intersection(
      CognitoOptionsSchema,
      z
        .any()
        .meta({
          description:
            'Options to specify the Cognito user and identity pools for Kibana authentication. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-cognito-auth.html" target="_blank">Amazon Cognito Authentication for Kibana</a>.',
        }),
    )
    .exactOptional(),
  EncryptionAtRestOptions: z
    .intersection(
      EncryptionAtRestOptionsSchema,
      z.any().meta({ description: 'Specifies the Encryption At Rest Options.' }),
    )
    .exactOptional(),
  NodeToNodeEncryptionOptions: z
    .intersection(
      NodeToNodeEncryptionOptionsSchema,
      z.any().meta({ description: 'Specifies the NodeToNodeEncryptionOptions.' }),
    )
    .exactOptional(),
  AdvancedOptions: z
    .intersection(
      AdvancedOptionsSchema,
      z
        .any()
        .meta({
          description:
            ' Option to allow references to indices in an HTTP request body. Must be <code>false</code> when configuring access to individual sub-resources. By default, the value is <code>true</code>. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-advanced-options" target="_blank">Configuration Advanced Options</a> for more information.',
        }),
    )
    .exactOptional(),
  LogPublishingOptions: z
    .intersection(
      LogPublishingOptionsSchema,
      z
        .any()
        .meta({
          description:
            'Map of <code>LogType</code> and <code>LogPublishingOption</code>, each containing options to publish a given type of Elasticsearch log.',
        }),
    )
    .exactOptional(),
  DomainEndpointOptions: z
    .intersection(
      DomainEndpointOptionsSchema,
      z
        .any()
        .meta({
          description:
            'Options to specify configuration that will be applied to the domain endpoint.',
        }),
    )
    .exactOptional(),
  AdvancedSecurityOptions: z
    .intersection(
      AdvancedSecurityOptionsInputSchema,
      z.any().meta({ description: 'Specifies advanced security options.' }),
    )
    .exactOptional(),
  AutoTuneOptions: z
    .intersection(
      AutoTuneOptionsInputSchema,
      z.any().meta({ description: 'Specifies Auto-Tune options.' }),
    )
    .exactOptional(),
  TagList: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'A list of <code>Tag</code> added during domain creation.' }),
    )
    .exactOptional(),
})

export type CreateElasticsearchDomainRequest = z.infer<
  typeof CreateElasticsearchDomainRequestSchema
>

export const CreateOutboundCrossClusterSearchConnectionRequestSchema = z
  .object({
    SourceDomainInfo: z.intersection(
      DomainInformationSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the <code><a>DomainInformation</a></code> for the source Elasticsearch domain.',
        }),
    ),
    DestinationDomainInfo: z.intersection(
      DomainInformationSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the <code><a>DomainInformation</a></code> for the destination Elasticsearch domain.',
        }),
    ),
    ConnectionAlias: z.intersection(
      ConnectionAliasSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the connection alias that will be used by the customer for this connection.',
        }),
    ),
  })
  .meta({
    description:
      'Container for the parameters to the <code><a>CreateOutboundCrossClusterSearchConnection</a></code> operation.',
  })

export type CreateOutboundCrossClusterSearchConnectionRequest = z.infer<
  typeof CreateOutboundCrossClusterSearchConnectionRequestSchema
>

export const PackageSourceSchema = z
  .object({
    S3BucketName: z
      .intersection(
        S3BucketNameSchema,
        z.any().meta({ description: 'Name of the bucket containing the package.' }),
      )
      .exactOptional(),
    S3Key: z
      .intersection(S3KeySchema, z.any().meta({ description: 'Key (file name) of the package.' }))
      .exactOptional(),
  })
  .meta({
    description:
      'The S3 location for importing the package specified as <code>S3BucketName</code> and <code>S3Key</code>',
  })

export type PackageSource = z.infer<typeof PackageSourceSchema>

export const CreatePackageRequestSchema = z
  .object({
    PackageName: z.intersection(
      PackageNameSchema,
      z.any().meta({ description: 'Unique identifier for the package.' }),
    ),
    PackageType: z.intersection(
      PackageTypeSchema,
      z.any().meta({ description: 'Type of package. Currently supports only TXT-DICTIONARY.' }),
    ),
    PackageDescription: z
      .intersection(
        PackageDescriptionSchema,
        z.any().meta({ description: 'Description of the package.' }),
      )
      .exactOptional(),
    PackageSource: z.intersection(
      PackageSourceSchema,
      z
        .any()
        .meta({
          description:
            'The customer S3 location <code>PackageSource</code> for importing the package.',
        }),
    ),
  })
  .meta({
    description:
      ' Container for request parameters to <code> <a>CreatePackage</a> </code> operation. ',
  })

export type CreatePackageRequest = z.infer<typeof CreatePackageRequestSchema>

export const CreateVpcEndpointRequestSchema = z
  .object({
    DomainArn: z.intersection(
      DomainArnSchema,
      z
        .any()
        .meta({ description: 'The Amazon Resource Name (ARN) of the domain to grant access to.' }),
    ),
    VpcOptions: z.intersection(
      VPCOptionsSchema,
      z
        .any()
        .meta({
          description: 'Options to specify the subnets and security groups for the endpoint.',
        }),
    ),
    ClientToken: z
      .intersection(
        ClientTokenSchema,
        z
          .any()
          .meta({
            description: 'Unique, case-sensitive identifier to ensure idempotency of the request.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Container for the parameters to the <code><a>CreateVpcEndpointRequest</a></code> operation.',
  })

export type CreateVpcEndpointRequest = z.infer<typeof CreateVpcEndpointRequestSchema>

export const DeleteElasticsearchDomainRequestSchema = z
  .object({})
  .meta({
    description:
      'Container for the parameters to the <code><a>DeleteElasticsearchDomain</a></code> operation. Specifies the name of the Elasticsearch domain that you want to delete.',
  })

export type DeleteElasticsearchDomainRequest = z.infer<
  typeof DeleteElasticsearchDomainRequestSchema
>

export const DeleteInboundCrossClusterSearchConnectionRequestSchema = z
  .object({})
  .meta({
    description:
      'Container for the parameters to the <code><a>DeleteInboundCrossClusterSearchConnection</a></code> operation.',
  })

export type DeleteInboundCrossClusterSearchConnectionRequest = z.infer<
  typeof DeleteInboundCrossClusterSearchConnectionRequestSchema
>

export const DeleteOutboundCrossClusterSearchConnectionRequestSchema = z
  .object({})
  .meta({
    description:
      'Container for the parameters to the <code><a>DeleteOutboundCrossClusterSearchConnection</a></code> operation.',
  })

export type DeleteOutboundCrossClusterSearchConnectionRequest = z.infer<
  typeof DeleteOutboundCrossClusterSearchConnectionRequestSchema
>

export const DeletePackageRequestSchema = z
  .object({})
  .meta({
    description:
      ' Container for request parameters to <code> <a>DeletePackage</a> </code> operation. ',
  })

export type DeletePackageRequest = z.infer<typeof DeletePackageRequestSchema>

export const DeleteVpcEndpointRequestSchema = z
  .object({})
  .meta({ description: 'Deletes an Amazon OpenSearch Service-managed interface VPC endpoint.' })

export type DeleteVpcEndpointRequest = z.infer<typeof DeleteVpcEndpointRequestSchema>

export const MaxResultsSchema = z
  .int()
  .max(100)
  .meta({ description: ' Set this value to limit the number of results returned. ' })

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const DescribeDomainAutoTunesRequestSchema = z
  .object({
    MaxResults: z
      .intersection(
        MaxResultsSchema,
        z
          .any()
          .meta({
            description:
              'Set this value to limit the number of results returned. If not specified, defaults to 100.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'NextToken is sent in case the earlier API call results contain the NextToken. It is used for pagination.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Container for the parameters to the <code>DescribeDomainAutoTunes</code> operation.',
  })

export type DescribeDomainAutoTunesRequest = z.infer<typeof DescribeDomainAutoTunesRequestSchema>

export const DescribeDomainChangeProgressRequestSchema = z
  .object({})
  .meta({
    description:
      'Container for the parameters to the <code>DescribeDomainChangeProgress</code> operation. Specifies the domain name and optional change specific identity for which you want progress information. ',
  })

export type DescribeDomainChangeProgressRequest = z.infer<
  typeof DescribeDomainChangeProgressRequestSchema
>

export const DescribeElasticsearchDomainConfigRequestSchema = z
  .object({})
  .meta({
    description:
      ' Container for the parameters to the <code>DescribeElasticsearchDomainConfig</code> operation. Specifies the domain name for which you want configuration information.',
  })

export type DescribeElasticsearchDomainConfigRequest = z.infer<
  typeof DescribeElasticsearchDomainConfigRequestSchema
>

export const DescribeElasticsearchDomainRequestSchema = z
  .object({})
  .meta({
    description:
      'Container for the parameters to the <code><a>DescribeElasticsearchDomain</a></code> operation.',
  })

export type DescribeElasticsearchDomainRequest = z.infer<
  typeof DescribeElasticsearchDomainRequestSchema
>

export const DomainNameListSchema = z
  .array(DomainNameSchema)
  .meta({ description: 'A list of Elasticsearch domain names.' })

export type DomainNameList = z.infer<typeof DomainNameListSchema>

export const DescribeElasticsearchDomainsRequestSchema = z
  .object({
    DomainNames: z.intersection(
      DomainNameListSchema,
      z.any().meta({ description: 'The Elasticsearch domains for which you want information.' }),
    ),
  })
  .meta({
    description:
      'Container for the parameters to the <code><a>DescribeElasticsearchDomains</a></code> operation. By default, the API returns the status of all Elasticsearch domains.',
  })

export type DescribeElasticsearchDomainsRequest = z.infer<
  typeof DescribeElasticsearchDomainsRequestSchema
>

export const DescribeElasticsearchInstanceTypeLimitsRequestSchema = z
  .object({})
  .meta({
    description:
      ' Container for the parameters to <code> <a>DescribeElasticsearchInstanceTypeLimits</a> </code> operation. ',
  })

export type DescribeElasticsearchInstanceTypeLimitsRequest = z.infer<
  typeof DescribeElasticsearchInstanceTypeLimitsRequestSchema
>

export const FilterListSchema = z.array(FilterSchema)

export type FilterList = z.infer<typeof FilterListSchema>

export const DescribeInboundCrossClusterSearchConnectionsRequestSchema = z
  .object({
    Filters: z
      .intersection(
        FilterListSchema,
        z
          .any()
          .meta({
            description:
              ' A list of filters used to match properties for inbound cross-cluster search connection. Available <code><a>Filter</a></code> names for this operation are: <ul> <li>cross-cluster-search-connection-id</li> <li>source-domain-info.domain-name</li> <li>source-domain-info.owner-id</li> <li>source-domain-info.region</li> <li>destination-domain-info.domain-name</li> </ul> ',
          }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        MaxResultsSchema,
        z
          .any()
          .meta({
            description:
              'Set this value to limit the number of results returned. If not specified, defaults to 100.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              ' NextToken is sent in case the earlier API call results contain the NextToken. It is used for pagination.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Container for the parameters to the <code><a>DescribeInboundCrossClusterSearchConnections</a></code> operation.',
  })

export type DescribeInboundCrossClusterSearchConnectionsRequest = z.infer<
  typeof DescribeInboundCrossClusterSearchConnectionsRequestSchema
>

export const DescribeOutboundCrossClusterSearchConnectionsRequestSchema = z
  .object({
    Filters: z
      .intersection(
        FilterListSchema,
        z
          .any()
          .meta({
            description:
              ' A list of filters used to match properties for outbound cross-cluster search connection. Available <code><a>Filter</a></code> names for this operation are: <ul> <li>cross-cluster-search-connection-id</li> <li>destination-domain-info.domain-name</li> <li>destination-domain-info.owner-id</li> <li>destination-domain-info.region</li> <li>source-domain-info.domain-name</li> </ul> ',
          }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        MaxResultsSchema,
        z
          .any()
          .meta({
            description:
              'Set this value to limit the number of results returned. If not specified, defaults to 100.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              ' NextToken is sent in case the earlier API call results contain the NextToken. It is used for pagination.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Container for the parameters to the <code><a>DescribeOutboundCrossClusterSearchConnections</a></code> operation.',
  })

export type DescribeOutboundCrossClusterSearchConnectionsRequest = z.infer<
  typeof DescribeOutboundCrossClusterSearchConnectionsRequestSchema
>

export const DescribePackagesFilterListSchema = z
  .array(DescribePackagesFilterSchema)
  .meta({
    description:
      'A list of <code>DescribePackagesFilter</code> to filter the packages included in a <code>DescribePackages</code> response.',
  })

export type DescribePackagesFilterList = z.infer<typeof DescribePackagesFilterListSchema>

export const DescribePackagesRequestSchema = z
  .object({
    Filters: z
      .intersection(
        DescribePackagesFilterListSchema,
        z
          .any()
          .meta({
            description:
              'Only returns packages that match the <code>DescribePackagesFilterList</code> values.',
          }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        MaxResultsSchema,
        z.any().meta({ description: 'Limits results to a maximum number of packages.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'Used for pagination. Only necessary if a previous API call includes a non-null NextToken value. If provided, returns results for the next page.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Container for request parameters to <code> <a>DescribePackage</a> </code> operation. ',
  })

export type DescribePackagesRequest = z.infer<typeof DescribePackagesRequestSchema>

export const DescribeReservedElasticsearchInstanceOfferingsRequestSchema = z
  .object({})
  .meta({
    description:
      'Container for parameters to <code>DescribeReservedElasticsearchInstanceOfferings</code>',
  })

export type DescribeReservedElasticsearchInstanceOfferingsRequest = z.infer<
  typeof DescribeReservedElasticsearchInstanceOfferingsRequestSchema
>

export const DescribeReservedElasticsearchInstancesRequestSchema = z
  .object({})
  .meta({
    description: 'Container for parameters to <code>DescribeReservedElasticsearchInstances</code>',
  })

export type DescribeReservedElasticsearchInstancesRequest = z.infer<
  typeof DescribeReservedElasticsearchInstancesRequestSchema
>

export const VpcEndpointIdListSchema = z.array(VpcEndpointIdSchema)

export type VpcEndpointIdList = z.infer<typeof VpcEndpointIdListSchema>

export const DescribeVpcEndpointsRequestSchema = z
  .object({
    VpcEndpointIds: z.intersection(
      VpcEndpointIdListSchema,
      z
        .any()
        .meta({ description: 'The unique identifiers of the endpoints to get information about.' }),
    ),
  })
  .meta({
    description:
      'Container for request parameters to the <code><a>DescribeVpcEndpoints</a></code> operation. Specifies the list of VPC endpoints to be described.',
  })

export type DescribeVpcEndpointsRequest = z.infer<typeof DescribeVpcEndpointsRequestSchema>

export const DissociatePackageRequestSchema = z
  .object({})
  .meta({
    description:
      ' Container for request parameters to <code> <a>DissociatePackage</a> </code> operation. ',
  })

export type DissociatePackageRequest = z.infer<typeof DissociatePackageRequestSchema>

export const DryRunSchema = z.boolean()

export type DryRun = z.infer<typeof DryRunSchema>

export const GetCompatibleElasticsearchVersionsRequestSchema = z
  .object({})
  .meta({
    description:
      ' Container for request parameters to <code> <a>GetCompatibleElasticsearchVersions</a> </code> operation. ',
  })

export type GetCompatibleElasticsearchVersionsRequest = z.infer<
  typeof GetCompatibleElasticsearchVersionsRequestSchema
>

export const GetPackageVersionHistoryRequestSchema = z
  .object({})
  .meta({
    description:
      ' Container for request parameters to <code> <a>GetPackageVersionHistory</a> </code> operation. ',
  })

export type GetPackageVersionHistoryRequest = z.infer<typeof GetPackageVersionHistoryRequestSchema>

export const GetUpgradeHistoryRequestSchema = z
  .object({})
  .meta({
    description:
      ' Container for request parameters to <code> <a>GetUpgradeHistory</a> </code> operation. ',
  })

export type GetUpgradeHistoryRequest = z.infer<typeof GetUpgradeHistoryRequestSchema>

export const GetUpgradeStatusRequestSchema = z
  .object({})
  .meta({
    description:
      ' Container for request parameters to <code> <a>GetUpgradeStatus</a> </code> operation. ',
  })

export type GetUpgradeStatusRequest = z.infer<typeof GetUpgradeStatusRequestSchema>

export const InstanceCountSchema = z
  .int()
  .min(1)
  .meta({ description: 'Specifies the number of EC2 instances in the Elasticsearch domain.' })

export type InstanceCount = z.infer<typeof InstanceCountSchema>

export const InstanceRoleSchema = z.string()

export type InstanceRole = z.infer<typeof InstanceRoleSchema>

export const ListDomainNamesRequestSchema = z
  .object({})
  .meta({
    description:
      ' Container for the parameters to the <code><a>ListDomainNames</a></code> operation.',
  })

export type ListDomainNamesRequest = z.infer<typeof ListDomainNamesRequestSchema>

export const ListDomainsForPackageRequestSchema = z
  .object({})
  .meta({
    description:
      ' Container for request parameters to <code> <a>ListDomainsForPackage</a> </code> operation. ',
  })

export type ListDomainsForPackageRequest = z.infer<typeof ListDomainsForPackageRequestSchema>

export const ListElasticsearchInstanceTypesRequestSchema = z
  .object({})
  .meta({
    description:
      ' Container for the parameters to the <code> <a>ListElasticsearchInstanceTypes</a> </code> operation. ',
  })

export type ListElasticsearchInstanceTypesRequest = z.infer<
  typeof ListElasticsearchInstanceTypesRequestSchema
>

export const ListElasticsearchVersionsRequestSchema = z
  .object({})
  .meta({
    description:
      '<p> Container for the parameters to the <code> <a>ListElasticsearchVersions</a> </code> operation. <p> Use <code> <a>MaxResults</a> </code> to control the maximum number of results to retrieve in a single call. </p> <p> Use <code> <a>NextToken</a> </code> in response to retrieve more results. If the received response does not contain a NextToken, then there are no more results to retrieve. </p> </p>',
  })

export type ListElasticsearchVersionsRequest = z.infer<
  typeof ListElasticsearchVersionsRequestSchema
>

export const ListPackagesForDomainRequestSchema = z
  .object({})
  .meta({
    description:
      ' Container for request parameters to <code> <a>ListPackagesForDomain</a> </code> operation. ',
  })

export type ListPackagesForDomainRequest = z.infer<typeof ListPackagesForDomainRequestSchema>

export const ListTagsRequestSchema = z
  .object({})
  .meta({
    description:
      'Container for the parameters to the <code><a>ListTags</a></code> operation. Specify the <code>ARN</code> for the Elasticsearch domain to which the tags are attached that you want to view are attached.',
  })

export type ListTagsRequest = z.infer<typeof ListTagsRequestSchema>

export const ListVpcEndpointAccessRequestSchema = z
  .object({})
  .meta({
    description:
      'Retrieves information about each principal that is allowed to access a given Amazon OpenSearch Service domain through the use of an interface VPC endpoint',
  })

export type ListVpcEndpointAccessRequest = z.infer<typeof ListVpcEndpointAccessRequestSchema>

export const ListVpcEndpointsForDomainRequestSchema = z
  .object({})
  .meta({
    description:
      'Container for request parameters to the <code><a>ListVpcEndpointsForDomain</a></code> operation. Specifies the domain whose VPC endpoints will be listed.',
  })

export type ListVpcEndpointsForDomainRequest = z.infer<
  typeof ListVpcEndpointsForDomainRequestSchema
>

export const ListVpcEndpointsRequestSchema = z
  .object({})
  .meta({
    description:
      'Container for request parameters to the <code><a>ListVpcEndpoints</a></code> operation.',
  })

export type ListVpcEndpointsRequest = z.infer<typeof ListVpcEndpointsRequestSchema>

export const LogTypeSchema = z
  .enum(['INDEX_SLOW_LOGS', 'SEARCH_SLOW_LOGS', 'ES_APPLICATION_LOGS', 'AUDIT_LOGS'])
  .meta({
    description:
      'Type of Log File, it can be one of the following: <ul> <li>INDEX_SLOW_LOGS: Index slow logs contain insert requests that took more time than configured index query log threshold to execute.</li> <li>SEARCH_SLOW_LOGS: Search slow logs contain search queries that took more time than configured search query log threshold to execute.</li> <li>ES_APPLICATION_LOGS: Elasticsearch application logs contain information about errors and warnings raised during the operation of the service and can be useful for troubleshooting.</li> <li>AUDIT_LOGS: Audit logs contain records of user requests for access from the domain.</li> </ul> ',
  })

export type LogType = z.infer<typeof LogTypeSchema>

export const PurchaseReservedElasticsearchInstanceOfferingRequestSchema = z
  .object({
    ReservedElasticsearchInstanceOfferingId: z.intersection(
      GUIDSchema,
      z
        .any()
        .meta({
          description: 'The ID of the reserved Elasticsearch instance offering to purchase.',
        }),
    ),
    ReservationName: z.intersection(
      ReservationTokenSchema,
      z.any().meta({ description: 'A customer-specified identifier to track this reservation.' }),
    ),
    InstanceCount: z
      .intersection(
        InstanceCountSchema,
        z.any().meta({ description: 'The number of Elasticsearch instances to reserve.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Container for parameters to <code>PurchaseReservedElasticsearchInstanceOffering</code>',
  })

export type PurchaseReservedElasticsearchInstanceOfferingRequest = z.infer<
  typeof PurchaseReservedElasticsearchInstanceOfferingRequestSchema
>

export const RejectInboundCrossClusterSearchConnectionRequestSchema = z
  .object({})
  .meta({
    description:
      'Container for the parameters to the <code><a>RejectInboundCrossClusterSearchConnection</a></code> operation.',
  })

export type RejectInboundCrossClusterSearchConnectionRequest = z.infer<
  typeof RejectInboundCrossClusterSearchConnectionRequestSchema
>

export const RemoveTagsRequestSchema = z
  .object({
    ARN: z.intersection(
      ARNSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the <code>ARN</code> for the Elasticsearch domain from which you want to delete the specified tags.',
        }),
    ),
    TagKeys: z.intersection(
      StringListSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the <code>TagKey</code> list which you want to remove from the Elasticsearch domain.',
        }),
    ),
  })
  .meta({
    description:
      'Container for the parameters to the <code><a>RemoveTags</a></code> operation. Specify the <code>ARN</code> for the Elasticsearch domain from which you want to remove the specified <code>TagKey</code>.',
  })

export type RemoveTagsRequest = z.infer<typeof RemoveTagsRequestSchema>

export const RevokeVpcEndpointAccessRequestSchema = z
  .object({
    Account: z.intersection(
      AWSAccountSchema,
      z.any().meta({ description: 'The account ID to revoke access from.' }),
    ),
  })
  .meta({
    description:
      'Revokes access to an Amazon OpenSearch Service domain that was provided through an interface VPC endpoint.',
  })

export type RevokeVpcEndpointAccessRequest = z.infer<typeof RevokeVpcEndpointAccessRequestSchema>

export const StartElasticsearchServiceSoftwareUpdateRequestSchema = z
  .object({
    DomainName: z.intersection(
      DomainNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the domain that you want to update to the latest service software.',
        }),
    ),
  })
  .meta({
    description:
      'Container for the parameters to the <code><a>StartElasticsearchServiceSoftwareUpdate</a></code> operation. Specifies the name of the Elasticsearch domain that you wish to schedule a service software update on.',
  })

export type StartElasticsearchServiceSoftwareUpdateRequest = z.infer<
  typeof StartElasticsearchServiceSoftwareUpdateRequestSchema
>

export const UpdateElasticsearchDomainConfigRequestSchema = z
  .object({
    ElasticsearchClusterConfig: z
      .intersection(
        ElasticsearchClusterConfigSchema,
        z
          .any()
          .meta({
            description: 'The type and number of instances to instantiate for the domain cluster.',
          }),
      )
      .exactOptional(),
    EBSOptions: z
      .intersection(
        EBSOptionsSchema,
        z
          .any()
          .meta({
            description: 'Specify the type and size of the EBS volume that you want to use. ',
          }),
      )
      .exactOptional(),
    SnapshotOptions: z
      .intersection(
        SnapshotOptionsSchema,
        z
          .any()
          .meta({
            description:
              'Option to set the time, in UTC format, for the daily automated snapshot. Default value is <code>0</code> hours. ',
          }),
      )
      .exactOptional(),
    VPCOptions: z
      .intersection(
        VPCOptionsSchema,
        z
          .any()
          .meta({
            description:
              'Options to specify the subnets and security groups for VPC endpoint. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-vpc.html#es-creating-vpc" target="_blank">Creating a VPC</a> in <i>VPC Endpoints for Amazon Elasticsearch Service Domains</i>',
          }),
      )
      .exactOptional(),
    CognitoOptions: z
      .intersection(
        CognitoOptionsSchema,
        z
          .any()
          .meta({
            description:
              'Options to specify the Cognito user and identity pools for Kibana authentication. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-cognito-auth.html" target="_blank">Amazon Cognito Authentication for Kibana</a>.',
          }),
      )
      .exactOptional(),
    AdvancedOptions: z
      .intersection(
        AdvancedOptionsSchema,
        z
          .any()
          .meta({
            description:
              'Modifies the advanced option to allow references to indices in an HTTP request body. Must be <code>false</code> when configuring access to individual sub-resources. By default, the value is <code>true</code>. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-advanced-options" target="_blank">Configuration Advanced Options</a> for more information.',
          }),
      )
      .exactOptional(),
    AccessPolicies: z
      .intersection(
        PolicyDocumentSchema,
        z.any().meta({ description: 'IAM access policy as a JSON-formatted string.' }),
      )
      .exactOptional(),
    LogPublishingOptions: z
      .intersection(
        LogPublishingOptionsSchema,
        z
          .any()
          .meta({
            description:
              'Map of <code>LogType</code> and <code>LogPublishingOption</code>, each containing options to publish a given type of Elasticsearch log.',
          }),
      )
      .exactOptional(),
    DomainEndpointOptions: z
      .intersection(
        DomainEndpointOptionsSchema,
        z
          .any()
          .meta({
            description:
              'Options to specify configuration that will be applied to the domain endpoint.',
          }),
      )
      .exactOptional(),
    AdvancedSecurityOptions: z
      .intersection(
        AdvancedSecurityOptionsInputSchema,
        z.any().meta({ description: 'Specifies advanced security options.' }),
      )
      .exactOptional(),
    NodeToNodeEncryptionOptions: z
      .intersection(
        NodeToNodeEncryptionOptionsSchema,
        z.any().meta({ description: 'Specifies the NodeToNodeEncryptionOptions.' }),
      )
      .exactOptional(),
    EncryptionAtRestOptions: z
      .intersection(
        EncryptionAtRestOptionsSchema,
        z.any().meta({ description: 'Specifies the Encryption At Rest Options.' }),
      )
      .exactOptional(),
    AutoTuneOptions: z
      .intersection(
        AutoTuneOptionsSchema,
        z.any().meta({ description: 'Specifies Auto-Tune options.' }),
      )
      .exactOptional(),
    DryRun: z
      .intersection(
        DryRunSchema,
        z
          .any()
          .meta({
            description:
              ' This flag, when set to True, specifies whether the <code>UpdateElasticsearchDomain</code> request should return the results of validation checks without actually applying the change. This flag, when set to True, specifies the deployment mechanism through which the update shall be applied on the domain. This will not actually perform the Update. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Container for the parameters to the <code><a>UpdateElasticsearchDomain</a></code> operation. Specifies the type and number of instances in the domain cluster.',
  })

export type UpdateElasticsearchDomainConfigRequest = z.infer<
  typeof UpdateElasticsearchDomainConfigRequestSchema
>

export const UpdatePackageRequestSchema = z
  .object({
    PackageID: z.intersection(
      PackageIDSchema,
      z.any().meta({ description: 'Unique identifier for the package.' }),
    ),
    PackageSource: PackageSourceSchema,
    PackageDescription: z
      .intersection(
        PackageDescriptionSchema,
        z.any().meta({ description: 'New description of the package.' }),
      )
      .exactOptional(),
    CommitMessage: z
      .intersection(
        CommitMessageSchema,
        z
          .any()
          .meta({
            description:
              'An info message for the new version which will be shown as part of <code>GetPackageVersionHistoryResponse</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Container for request parameters to <code> <a>UpdatePackage</a> </code> operation. ',
  })

export type UpdatePackageRequest = z.infer<typeof UpdatePackageRequestSchema>

export const UpdateVpcEndpointRequestSchema = z
  .object({
    VpcEndpointId: z.intersection(
      VpcEndpointIdSchema,
      z.any().meta({ description: 'Unique identifier of the VPC endpoint to be updated.' }),
    ),
    VpcOptions: z.intersection(
      VPCOptionsSchema,
      z
        .any()
        .meta({ description: 'The security groups and/or subnets to add, remove, or modify.' }),
    ),
  })
  .meta({ description: 'Modifies an Amazon OpenSearch Service-managed interface VPC endpoint.' })

export type UpdateVpcEndpointRequest = z.infer<typeof UpdateVpcEndpointRequestSchema>

export const UpgradeElasticsearchDomainRequestSchema = z
  .object({
    DomainName: DomainNameSchema,
    TargetVersion: z.intersection(
      ElasticsearchVersionStringSchema,
      z
        .any()
        .meta({
          description: 'The version of Elasticsearch that you intend to upgrade the domain to.',
        }),
    ),
    PerformCheckOnly: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              ' This flag, when set to True, indicates that an Upgrade Eligibility Check needs to be performed. This will not actually perform the Upgrade. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Container for request parameters to <code> <a>UpgradeElasticsearchDomain</a> </code> operation. ',
  })

export type UpgradeElasticsearchDomainRequest = z.infer<
  typeof UpgradeElasticsearchDomainRequestSchema
>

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

export const put20150101EsCcsInboundConnectionConnectionIdAcceptHandler = defineHandler({
  param: z.object({ ConnectionId: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: AcceptInboundCrossClusterSearchConnectionResponseSchema,
})

export const post20150101TagsHandler = defineHandler({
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
    ARN: z
      .string()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the Elasticsearch domain. See <a href="http://docs.aws.amazon.com/IAM/latest/UserGuide/index.html?Using_Identifiers.html" target="_blank">Identifiers for IAM Entities</a> in <i>Using AWS Identity and Access Management</i> for more information.',
      }),
    TagList: z.array(TagSchema).meta({ description: 'A list of <code>Tag</code> ' }),
  }),
})

export const post20150101PackagesAssociatePackageIDDomainNameHandler = defineHandler({
  param: z.object({
    PackageID: z.string(),
    DomainName: z
      .string()
      .regex(/[a-z][a-z0-9\-]+/)
      .min(3)
      .max(28)
      .meta({
        description:
          'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
      }),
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
  response: AssociatePackageResponseSchema,
})

export const post20150101EsDomainDomainNameAuthorizeVpcEndpointAccessHandler = defineHandler({
  param: z.object({
    DomainName: z
      .string()
      .regex(/[a-z][a-z0-9\-]+/)
      .min(3)
      .max(28)
      .meta({
        description:
          'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
      }),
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
    Account: z
      .string()
      .regex(/^[0-9]+$/)
      .meta({ description: 'The account ID to grant access to.' }),
  }),
  response: AuthorizeVpcEndpointAccessResponseSchema,
})

export const post20150101EsServiceSoftwareUpdateCancelHandler = defineHandler({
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
    DomainName: z
      .string()
      .regex(/[a-z][a-z0-9\-]+/)
      .min(3)
      .max(28)
      .meta({
        description:
          'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
      }),
  }),
  response: CancelElasticsearchServiceSoftwareUpdateResponseSchema,
})

export const post20150101EsDomainHandler = defineHandler({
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
    DomainName: z
      .string()
      .regex(/[a-z][a-z0-9\-]+/)
      .min(3)
      .max(28)
      .meta({
        description:
          'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
      }),
    ElasticsearchVersion: z
      .string()
      .regex(/^[0-9]{1}\.[0-9]{1,2}$|^OpenSearch_[0-9]{1,2}\.[0-9]{1,2}$/)
      .meta({
        description:
          'String of format X.Y to specify version for the Elasticsearch domain eg. "1.5" or "2.3". For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomains" target="_blank">Creating Elasticsearch Domains</a> in the <i>Amazon Elasticsearch Service Developer Guide</i>.',
      })
      .exactOptional(),
    ElasticsearchClusterConfig: z
      .object({
        InstanceType: z
          .intersection(
            ESPartitionInstanceTypeSchema,
            z
              .any()
              .meta({
                description:
                  'The instance type for an Elasticsearch cluster. UltraWarm instance types are not supported for data instances.',
              }),
          )
          .exactOptional(),
        InstanceCount: z
          .intersection(
            IntegerClassSchema,
            z
              .any()
              .meta({ description: 'The number of instances in the specified domain cluster.' }),
          )
          .exactOptional(),
        DedicatedMasterEnabled: z
          .intersection(
            BooleanSchema,
            z
              .any()
              .meta({
                description:
                  'A boolean value to indicate whether a dedicated master node is enabled. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-managedomains.html#es-managedomains-dedicatedmasternodes" target="_blank">About Dedicated Master Nodes</a> for more information.',
              }),
          )
          .exactOptional(),
        ZoneAwarenessEnabled: z
          .intersection(
            BooleanSchema,
            z
              .any()
              .meta({
                description:
                  'A boolean value to indicate whether zone awareness is enabled. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-managedomains.html#es-managedomains-zoneawareness" target="_blank">About Zone Awareness</a> for more information.',
              }),
          )
          .exactOptional(),
        ZoneAwarenessConfig: z
          .intersection(
            ZoneAwarenessConfigSchema,
            z
              .any()
              .meta({
                description:
                  'Specifies the zone awareness configuration for a domain when zone awareness is enabled.',
              }),
          )
          .exactOptional(),
        DedicatedMasterType: z
          .intersection(
            ESPartitionInstanceTypeSchema,
            z.any().meta({ description: 'The instance type for a dedicated master node.' }),
          )
          .exactOptional(),
        DedicatedMasterCount: z
          .intersection(
            IntegerClassSchema,
            z
              .any()
              .meta({
                description:
                  'Total number of dedicated master nodes, active and on standby, for the cluster.',
              }),
          )
          .exactOptional(),
        WarmEnabled: z
          .intersection(
            BooleanSchema,
            z.any().meta({ description: 'True to enable warm storage.' }),
          )
          .exactOptional(),
        WarmType: z
          .intersection(
            ESWarmPartitionInstanceTypeSchema,
            z
              .any()
              .meta({
                description: "The instance type for the Elasticsearch cluster's warm nodes.",
              }),
          )
          .exactOptional(),
        WarmCount: z
          .intersection(
            IntegerClassSchema,
            z.any().meta({ description: 'The number of warm nodes in the cluster.' }),
          )
          .exactOptional(),
        ColdStorageOptions: z
          .intersection(
            ColdStorageOptionsSchema,
            z
              .any()
              .meta({
                description:
                  'Specifies the <code>ColdStorageOptions</code> config for Elasticsearch Domain',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Specifies the configuration for the domain cluster, such as the type and number of instances.',
      })
      .exactOptional(),
    EBSOptions: z
      .object({
        EBSEnabled: z
          .intersection(
            BooleanSchema,
            z.any().meta({ description: 'Specifies whether EBS-based storage is enabled.' }),
          )
          .exactOptional(),
        VolumeType: z
          .intersection(
            VolumeTypeSchema,
            z.any().meta({ description: ' Specifies the volume type for EBS-based storage.' }),
          )
          .exactOptional(),
        VolumeSize: z
          .intersection(
            IntegerClassSchema,
            z.any().meta({ description: ' Integer to specify the size of an EBS volume.' }),
          )
          .exactOptional(),
        Iops: z
          .intersection(
            IntegerClassSchema,
            z
              .any()
              .meta({
                description: 'Specifies the IOPS for Provisioned IOPS And GP3 EBS volume (SSD).',
              }),
          )
          .exactOptional(),
        Throughput: z
          .intersection(
            IntegerClassSchema,
            z.any().meta({ description: 'Specifies the Throughput for GP3 EBS volume (SSD).' }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Options to enable, disable, and specify the properties of EBS storage volumes. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-ebs" target="_blank"> Configuring EBS-based Storage</a>.',
      })
      .exactOptional(),
    AccessPolicies: z
      .string()
      .meta({
        description:
          'Access policy rules for an Elasticsearch domain service endpoints. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-access-policies" target="_blank">Configuring Access Policies</a> in the <i>Amazon Elasticsearch Service Developer Guide</i>. The maximum size of a policy document is 100 KB.',
      })
      .exactOptional(),
    SnapshotOptions: z
      .object({
        AutomatedSnapshotStartHour: z
          .intersection(
            IntegerClassSchema,
            z
              .any()
              .meta({
                description:
                  'Specifies the time, in UTC format, when the service takes a daily automated snapshot of the specified Elasticsearch domain. Default value is <code>0</code> hours.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Specifies the time, in UTC format, when the service takes a daily automated snapshot of the specified Elasticsearch domain. Default value is <code>0</code> hours.',
      })
      .exactOptional(),
    VPCOptions: z
      .object({
        SubnetIds: z
          .intersection(
            StringListSchema,
            z.any().meta({ description: 'Specifies the subnets for VPC endpoint.' }),
          )
          .exactOptional(),
        SecurityGroupIds: z
          .intersection(
            StringListSchema,
            z.any().meta({ description: 'Specifies the security groups for VPC endpoint.' }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Options to specify the subnets and security groups for VPC endpoint. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-vpc.html" target="_blank"> VPC Endpoints for Amazon Elasticsearch Service Domains</a>.',
      })
      .exactOptional(),
    CognitoOptions: z
      .object({
        Enabled: z
          .intersection(
            BooleanSchema,
            z
              .any()
              .meta({
                description: 'Specifies the option to enable Cognito for Kibana authentication.',
              }),
          )
          .exactOptional(),
        UserPoolId: z
          .intersection(
            UserPoolIdSchema,
            z
              .any()
              .meta({
                description: 'Specifies the Cognito user pool ID for Kibana authentication.',
              }),
          )
          .exactOptional(),
        IdentityPoolId: z
          .intersection(
            IdentityPoolIdSchema,
            z
              .any()
              .meta({
                description: 'Specifies the Cognito identity pool ID for Kibana authentication.',
              }),
          )
          .exactOptional(),
        RoleArn: z
          .intersection(
            RoleArnSchema,
            z
              .any()
              .meta({
                description:
                  'Specifies the role ARN that provides Elasticsearch permissions for accessing Cognito resources.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Options to specify the Cognito user and identity pools for Kibana authentication. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-cognito-auth.html" target="_blank">Amazon Cognito Authentication for Kibana</a>.',
      })
      .exactOptional(),
    EncryptionAtRestOptions: z
      .object({
        Enabled: z
          .intersection(
            BooleanSchema,
            z.any().meta({ description: 'Specifies the option to enable Encryption At Rest.' }),
          )
          .exactOptional(),
        KmsKeyId: z
          .intersection(
            KmsKeyIdSchema,
            z
              .any()
              .meta({ description: ' Specifies the KMS Key ID for Encryption At Rest options.' }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Specifies the Encryption At Rest Options.' })
      .exactOptional(),
    NodeToNodeEncryptionOptions: z
      .object({
        Enabled: z
          .intersection(
            BooleanSchema,
            z.any().meta({ description: 'Specify true to enable node-to-node encryption.' }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Specifies the node-to-node encryption options.' })
      .exactOptional(),
    AdvancedOptions: z
      .record(z.string(), StringSchema)
      .meta({
        description:
          '<p> Exposes select native Elasticsearch configuration values from <code>elasticsearch.yml</code>. Currently, the following advanced options are available:</p> <ul> <li>Option to allow references to indices in an HTTP request body. Must be <code>false</code> when configuring access to individual sub-resources. By default, the value is <code>true</code>. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-advanced-options" target="_blank">Configuration Advanced Options</a> for more information.</li> <li>Option to specify the percentage of heap space that is allocated to field data. By default, this setting is unbounded.</li> </ul> <p>For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-advanced-options">Configuring Advanced Options</a>.</p>',
      })
      .exactOptional(),
    LogPublishingOptions: z
      .record(z.string(), LogPublishingOptionSchema)
      .meta({
        description:
          'Map of <code>LogType</code> and <code>LogPublishingOption</code>, each containing options to publish a given type of Elasticsearch log.',
      })
      .exactOptional(),
    DomainEndpointOptions: z
      .object({
        EnforceHTTPS: z
          .intersection(
            BooleanSchema,
            z
              .any()
              .meta({
                description:
                  'Specify if only HTTPS endpoint should be enabled for the Elasticsearch domain.',
              }),
          )
          .exactOptional(),
        TLSSecurityPolicy: z
          .intersection(
            TLSSecurityPolicySchema,
            z
              .any()
              .meta({
                description:
                  'Specify the TLS security policy that needs to be applied to the HTTPS endpoint of Elasticsearch domain. <br/> It can be one of the following values: <ul> <li><b>Policy-Min-TLS-1-0-2019-07: </b> TLS security policy which supports TLSv1.0 and higher.</li> <li><b>Policy-Min-TLS-1-2-2019-07: </b> TLS security policy which supports only TLSv1.2</li> </ul> ',
              }),
          )
          .exactOptional(),
        CustomEndpointEnabled: z
          .intersection(
            BooleanSchema,
            z
              .any()
              .meta({
                description:
                  'Specify if custom endpoint should be enabled for the Elasticsearch domain.',
              }),
          )
          .exactOptional(),
        CustomEndpoint: z
          .intersection(
            DomainNameFqdnSchema,
            z
              .any()
              .meta({
                description: 'Specify the fully qualified domain for your custom endpoint.',
              }),
          )
          .exactOptional(),
        CustomEndpointCertificateArn: z
          .intersection(
            ARNSchema,
            z.any().meta({ description: 'Specify ACM certificate ARN for your custom endpoint.' }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Options to configure endpoint for the Elasticsearch domain.' })
      .exactOptional(),
    AdvancedSecurityOptions: z
      .object({
        Enabled: z
          .intersection(
            BooleanSchema,
            z.any().meta({ description: 'True if advanced security is enabled.' }),
          )
          .exactOptional(),
        InternalUserDatabaseEnabled: z
          .intersection(
            BooleanSchema,
            z.any().meta({ description: 'True if the internal user database is enabled.' }),
          )
          .exactOptional(),
        MasterUserOptions: z
          .intersection(
            MasterUserOptionsSchema,
            z
              .any()
              .meta({
                description:
                  'Credentials for the master user: username and password, ARN, or both.',
              }),
          )
          .exactOptional(),
        SAMLOptions: z
          .intersection(
            SAMLOptionsInputSchema,
            z
              .any()
              .meta({
                description: 'Specifies the SAML application configuration for the domain.',
              }),
          )
          .exactOptional(),
        AnonymousAuthEnabled: z
          .intersection(
            BooleanSchema,
            z
              .any()
              .meta({
                description:
                  'True if Anonymous auth is enabled. Anonymous auth can be enabled only when AdvancedSecurity is enabled on existing domains.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Specifies the advanced security configuration: whether advanced security is enabled, whether the internal database option is enabled, master username and password (if internal database is enabled), and master user ARN (if IAM is enabled).',
      })
      .exactOptional(),
    AutoTuneOptions: z
      .object({
        DesiredState: z
          .intersection(
            AutoTuneDesiredStateSchema,
            z
              .any()
              .meta({
                description:
                  'Specifies the Auto-Tune desired state. Valid values are ENABLED, DISABLED. ',
              }),
          )
          .exactOptional(),
        MaintenanceSchedules: z
          .intersection(
            AutoTuneMaintenanceScheduleListSchema,
            z
              .any()
              .meta({
                description:
                  'Specifies list of maitenance schedules. See the <a href="https://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/auto-tune.html" target="_blank">Developer Guide</a> for more information.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Specifies the Auto-Tune options: the Auto-Tune desired state for the domain and list of maintenance schedules.',
      })
      .exactOptional(),
    TagList: z
      .array(TagSchema)
      .meta({ description: 'A list of <code>Tag</code> ' })
      .exactOptional(),
  }),
  response: CreateElasticsearchDomainResponseSchema,
})

export const post20150101EsCcsOutboundConnectionHandler = defineHandler({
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
    SourceDomainInfo: z
      .object({
        OwnerId: OwnerIdSchema.exactOptional(),
        DomainName: DomainNameSchema.exactOptional(),
        Region: RegionSchema.exactOptional(),
      })
      .meta({
        description:
          'Specifies the <code><a>DomainInformation</a></code> for the source Elasticsearch domain.',
      }),
    DestinationDomainInfo: z
      .object({
        OwnerId: OwnerIdSchema.exactOptional(),
        DomainName: DomainNameSchema.exactOptional(),
        Region: RegionSchema.exactOptional(),
      })
      .meta({
        description:
          'Specifies the <code><a>DomainInformation</a></code> for the destination Elasticsearch domain.',
      }),
    ConnectionAlias: z
      .string()
      .max(20)
      .meta({
        description:
          'Specifies the connection alias that will be used by the customer for this connection.',
      }),
  }),
  response: CreateOutboundCrossClusterSearchConnectionResponseSchema,
})

export const post20150101PackagesHandler = defineHandler({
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
    PackageName: z
      .string()
      .regex(/[a-z][a-z0-9\-]+/)
      .min(3)
      .max(28)
      .meta({ description: 'Unique identifier for the package.' }),
    PackageType: z
      .literal('TXT-DICTIONARY')
      .meta({ description: 'Type of package. Currently supports only TXT-DICTIONARY.' }),
    PackageDescription: z
      .string()
      .max(1024)
      .meta({ description: 'Description of the package.' })
      .exactOptional(),
    PackageSource: z
      .object({
        S3BucketName: z
          .intersection(
            S3BucketNameSchema,
            z.any().meta({ description: 'Name of the bucket containing the package.' }),
          )
          .exactOptional(),
        S3Key: z
          .intersection(
            S3KeySchema,
            z.any().meta({ description: 'Key (file name) of the package.' }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'The S3 location for importing the package specified as <code>S3BucketName</code> and <code>S3Key</code>',
      }),
  }),
  response: CreatePackageResponseSchema,
})

export const get20150101EsVpcEndpointsHandler = defineHandler({
  query: z.object({
    nextToken: z
      .string()
      .meta({
        description:
          ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
      })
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
  response: ListVpcEndpointsResponseSchema,
})

export const post20150101EsVpcEndpointsHandler = defineHandler({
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
    DomainArn: z
      .string()
      .regex(/arn:aws[a-z\-]*:[a-z]+:[a-z0-9\-]+:[0-9]+:domain\/[a-z0-9\-]+/)
      .min(1)
      .max(512)
      .meta({ description: 'The Amazon Resource Name (ARN) of the domain to grant access to.' }),
    VpcOptions: z
      .object({
        SubnetIds: z
          .intersection(
            StringListSchema,
            z.any().meta({ description: 'Specifies the subnets for VPC endpoint.' }),
          )
          .exactOptional(),
        SecurityGroupIds: z
          .intersection(
            StringListSchema,
            z.any().meta({ description: 'Specifies the security groups for VPC endpoint.' }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Options to specify the subnets and security groups for VPC endpoint. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-vpc.html" target="_blank"> VPC Endpoints for Amazon Elasticsearch Service Domains</a>.',
      }),
    ClientToken: z
      .string()
      .min(1)
      .max(64)
      .meta({
        description: 'Unique, case-sensitive identifier to ensure idempotency of the request.',
      })
      .exactOptional(),
  }),
  response: CreateVpcEndpointResponseSchema,
})

export const get20150101EsDomainDomainNameHandler = defineHandler({
  param: z.object({
    DomainName: z
      .string()
      .regex(/[a-z][a-z0-9\-]+/)
      .min(3)
      .max(28)
      .meta({
        description:
          'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
      }),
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
  response: DescribeElasticsearchDomainResponseSchema,
})

export const delete20150101EsDomainDomainNameHandler = defineHandler({
  param: z.object({
    DomainName: z
      .string()
      .regex(/[a-z][a-z0-9\-]+/)
      .min(3)
      .max(28)
      .meta({
        description:
          'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
      }),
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
  response: DeleteElasticsearchDomainResponseSchema,
})

export const delete20150101EsRoleHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const delete20150101EsCcsInboundConnectionConnectionIdHandler = defineHandler({
  param: z.object({ ConnectionId: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteInboundCrossClusterSearchConnectionResponseSchema,
})

export const delete20150101EsCcsOutboundConnectionConnectionIdHandler = defineHandler({
  param: z.object({ ConnectionId: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteOutboundCrossClusterSearchConnectionResponseSchema,
})

export const delete20150101PackagesPackageIDHandler = defineHandler({
  param: z.object({ PackageID: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeletePackageResponseSchema,
})

export const delete20150101EsVpcEndpointsVpcEndpointIdHandler = defineHandler({
  param: z.object({
    VpcEndpointId: z
      .string()
      .regex(/^aos-[a-zA-Z0-9]*$/)
      .min(5)
      .max(256),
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
  response: DeleteVpcEndpointResponseSchema,
})

export const get20150101EsDomainDomainNameAutoTunesHandler = defineHandler({
  param: z.object({
    DomainName: z
      .string()
      .regex(/[a-z][a-z0-9\-]+/)
      .min(3)
      .max(28)
      .meta({
        description:
          'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
      }),
  }),
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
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
    MaxResults: z
      .int()
      .max(100)
      .meta({ description: ' Set this value to limit the number of results returned. ' })
      .exactOptional(),
    NextToken: z
      .string()
      .meta({
        description:
          ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
      })
      .exactOptional(),
  }),
  response: DescribeDomainAutoTunesResponseSchema,
})

export const get20150101EsDomainDomainNameProgressHandler = defineHandler({
  param: z.object({
    DomainName: z
      .string()
      .regex(/[a-z][a-z0-9\-]+/)
      .min(3)
      .max(28)
      .meta({
        description:
          'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
      }),
  }),
  query: z.object({
    changeid: z
      .string()
      .regex(/\p{XDigit}{8}-\p{XDigit}{4}-\p{XDigit}{4}-\p{XDigit}{4}-\p{XDigit}{12}/u)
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
  response: DescribeDomainChangeProgressResponseSchema,
})

export const get20150101EsDomainDomainNameConfigHandler = defineHandler({
  param: z.object({
    DomainName: z
      .string()
      .regex(/[a-z][a-z0-9\-]+/)
      .min(3)
      .max(28)
      .meta({
        description:
          'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
      }),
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
  response: DescribeElasticsearchDomainConfigResponseSchema,
})

export const post20150101EsDomainDomainNameConfigHandler = defineHandler({
  param: z.object({
    DomainName: z
      .string()
      .regex(/[a-z][a-z0-9\-]+/)
      .min(3)
      .max(28)
      .meta({
        description:
          'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
      }),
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
    ElasticsearchClusterConfig: z
      .object({
        InstanceType: z
          .intersection(
            ESPartitionInstanceTypeSchema,
            z
              .any()
              .meta({
                description:
                  'The instance type for an Elasticsearch cluster. UltraWarm instance types are not supported for data instances.',
              }),
          )
          .exactOptional(),
        InstanceCount: z
          .intersection(
            IntegerClassSchema,
            z
              .any()
              .meta({ description: 'The number of instances in the specified domain cluster.' }),
          )
          .exactOptional(),
        DedicatedMasterEnabled: z
          .intersection(
            BooleanSchema,
            z
              .any()
              .meta({
                description:
                  'A boolean value to indicate whether a dedicated master node is enabled. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-managedomains.html#es-managedomains-dedicatedmasternodes" target="_blank">About Dedicated Master Nodes</a> for more information.',
              }),
          )
          .exactOptional(),
        ZoneAwarenessEnabled: z
          .intersection(
            BooleanSchema,
            z
              .any()
              .meta({
                description:
                  'A boolean value to indicate whether zone awareness is enabled. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-managedomains.html#es-managedomains-zoneawareness" target="_blank">About Zone Awareness</a> for more information.',
              }),
          )
          .exactOptional(),
        ZoneAwarenessConfig: z
          .intersection(
            ZoneAwarenessConfigSchema,
            z
              .any()
              .meta({
                description:
                  'Specifies the zone awareness configuration for a domain when zone awareness is enabled.',
              }),
          )
          .exactOptional(),
        DedicatedMasterType: z
          .intersection(
            ESPartitionInstanceTypeSchema,
            z.any().meta({ description: 'The instance type for a dedicated master node.' }),
          )
          .exactOptional(),
        DedicatedMasterCount: z
          .intersection(
            IntegerClassSchema,
            z
              .any()
              .meta({
                description:
                  'Total number of dedicated master nodes, active and on standby, for the cluster.',
              }),
          )
          .exactOptional(),
        WarmEnabled: z
          .intersection(
            BooleanSchema,
            z.any().meta({ description: 'True to enable warm storage.' }),
          )
          .exactOptional(),
        WarmType: z
          .intersection(
            ESWarmPartitionInstanceTypeSchema,
            z
              .any()
              .meta({
                description: "The instance type for the Elasticsearch cluster's warm nodes.",
              }),
          )
          .exactOptional(),
        WarmCount: z
          .intersection(
            IntegerClassSchema,
            z.any().meta({ description: 'The number of warm nodes in the cluster.' }),
          )
          .exactOptional(),
        ColdStorageOptions: z
          .intersection(
            ColdStorageOptionsSchema,
            z
              .any()
              .meta({
                description:
                  'Specifies the <code>ColdStorageOptions</code> config for Elasticsearch Domain',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Specifies the configuration for the domain cluster, such as the type and number of instances.',
      })
      .exactOptional(),
    EBSOptions: z
      .object({
        EBSEnabled: z
          .intersection(
            BooleanSchema,
            z.any().meta({ description: 'Specifies whether EBS-based storage is enabled.' }),
          )
          .exactOptional(),
        VolumeType: z
          .intersection(
            VolumeTypeSchema,
            z.any().meta({ description: ' Specifies the volume type for EBS-based storage.' }),
          )
          .exactOptional(),
        VolumeSize: z
          .intersection(
            IntegerClassSchema,
            z.any().meta({ description: ' Integer to specify the size of an EBS volume.' }),
          )
          .exactOptional(),
        Iops: z
          .intersection(
            IntegerClassSchema,
            z
              .any()
              .meta({
                description: 'Specifies the IOPS for Provisioned IOPS And GP3 EBS volume (SSD).',
              }),
          )
          .exactOptional(),
        Throughput: z
          .intersection(
            IntegerClassSchema,
            z.any().meta({ description: 'Specifies the Throughput for GP3 EBS volume (SSD).' }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Options to enable, disable, and specify the properties of EBS storage volumes. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-ebs" target="_blank"> Configuring EBS-based Storage</a>.',
      })
      .exactOptional(),
    SnapshotOptions: z
      .object({
        AutomatedSnapshotStartHour: z
          .intersection(
            IntegerClassSchema,
            z
              .any()
              .meta({
                description:
                  'Specifies the time, in UTC format, when the service takes a daily automated snapshot of the specified Elasticsearch domain. Default value is <code>0</code> hours.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Specifies the time, in UTC format, when the service takes a daily automated snapshot of the specified Elasticsearch domain. Default value is <code>0</code> hours.',
      })
      .exactOptional(),
    VPCOptions: z
      .object({
        SubnetIds: z
          .intersection(
            StringListSchema,
            z.any().meta({ description: 'Specifies the subnets for VPC endpoint.' }),
          )
          .exactOptional(),
        SecurityGroupIds: z
          .intersection(
            StringListSchema,
            z.any().meta({ description: 'Specifies the security groups for VPC endpoint.' }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Options to specify the subnets and security groups for VPC endpoint. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-vpc.html" target="_blank"> VPC Endpoints for Amazon Elasticsearch Service Domains</a>.',
      })
      .exactOptional(),
    CognitoOptions: z
      .object({
        Enabled: z
          .intersection(
            BooleanSchema,
            z
              .any()
              .meta({
                description: 'Specifies the option to enable Cognito for Kibana authentication.',
              }),
          )
          .exactOptional(),
        UserPoolId: z
          .intersection(
            UserPoolIdSchema,
            z
              .any()
              .meta({
                description: 'Specifies the Cognito user pool ID for Kibana authentication.',
              }),
          )
          .exactOptional(),
        IdentityPoolId: z
          .intersection(
            IdentityPoolIdSchema,
            z
              .any()
              .meta({
                description: 'Specifies the Cognito identity pool ID for Kibana authentication.',
              }),
          )
          .exactOptional(),
        RoleArn: z
          .intersection(
            RoleArnSchema,
            z
              .any()
              .meta({
                description:
                  'Specifies the role ARN that provides Elasticsearch permissions for accessing Cognito resources.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Options to specify the Cognito user and identity pools for Kibana authentication. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-cognito-auth.html" target="_blank">Amazon Cognito Authentication for Kibana</a>.',
      })
      .exactOptional(),
    AdvancedOptions: z
      .record(z.string(), StringSchema)
      .meta({
        description:
          '<p> Exposes select native Elasticsearch configuration values from <code>elasticsearch.yml</code>. Currently, the following advanced options are available:</p> <ul> <li>Option to allow references to indices in an HTTP request body. Must be <code>false</code> when configuring access to individual sub-resources. By default, the value is <code>true</code>. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-advanced-options" target="_blank">Configuration Advanced Options</a> for more information.</li> <li>Option to specify the percentage of heap space that is allocated to field data. By default, this setting is unbounded.</li> </ul> <p>For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-advanced-options">Configuring Advanced Options</a>.</p>',
      })
      .exactOptional(),
    AccessPolicies: z
      .string()
      .meta({
        description:
          'Access policy rules for an Elasticsearch domain service endpoints. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-access-policies" target="_blank">Configuring Access Policies</a> in the <i>Amazon Elasticsearch Service Developer Guide</i>. The maximum size of a policy document is 100 KB.',
      })
      .exactOptional(),
    LogPublishingOptions: z
      .record(z.string(), LogPublishingOptionSchema)
      .meta({
        description:
          'Map of <code>LogType</code> and <code>LogPublishingOption</code>, each containing options to publish a given type of Elasticsearch log.',
      })
      .exactOptional(),
    DomainEndpointOptions: z
      .object({
        EnforceHTTPS: z
          .intersection(
            BooleanSchema,
            z
              .any()
              .meta({
                description:
                  'Specify if only HTTPS endpoint should be enabled for the Elasticsearch domain.',
              }),
          )
          .exactOptional(),
        TLSSecurityPolicy: z
          .intersection(
            TLSSecurityPolicySchema,
            z
              .any()
              .meta({
                description:
                  'Specify the TLS security policy that needs to be applied to the HTTPS endpoint of Elasticsearch domain. <br/> It can be one of the following values: <ul> <li><b>Policy-Min-TLS-1-0-2019-07: </b> TLS security policy which supports TLSv1.0 and higher.</li> <li><b>Policy-Min-TLS-1-2-2019-07: </b> TLS security policy which supports only TLSv1.2</li> </ul> ',
              }),
          )
          .exactOptional(),
        CustomEndpointEnabled: z
          .intersection(
            BooleanSchema,
            z
              .any()
              .meta({
                description:
                  'Specify if custom endpoint should be enabled for the Elasticsearch domain.',
              }),
          )
          .exactOptional(),
        CustomEndpoint: z
          .intersection(
            DomainNameFqdnSchema,
            z
              .any()
              .meta({
                description: 'Specify the fully qualified domain for your custom endpoint.',
              }),
          )
          .exactOptional(),
        CustomEndpointCertificateArn: z
          .intersection(
            ARNSchema,
            z.any().meta({ description: 'Specify ACM certificate ARN for your custom endpoint.' }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Options to configure endpoint for the Elasticsearch domain.' })
      .exactOptional(),
    AdvancedSecurityOptions: z
      .object({
        Enabled: z
          .intersection(
            BooleanSchema,
            z.any().meta({ description: 'True if advanced security is enabled.' }),
          )
          .exactOptional(),
        InternalUserDatabaseEnabled: z
          .intersection(
            BooleanSchema,
            z.any().meta({ description: 'True if the internal user database is enabled.' }),
          )
          .exactOptional(),
        MasterUserOptions: z
          .intersection(
            MasterUserOptionsSchema,
            z
              .any()
              .meta({
                description:
                  'Credentials for the master user: username and password, ARN, or both.',
              }),
          )
          .exactOptional(),
        SAMLOptions: z
          .intersection(
            SAMLOptionsInputSchema,
            z
              .any()
              .meta({
                description: 'Specifies the SAML application configuration for the domain.',
              }),
          )
          .exactOptional(),
        AnonymousAuthEnabled: z
          .intersection(
            BooleanSchema,
            z
              .any()
              .meta({
                description:
                  'True if Anonymous auth is enabled. Anonymous auth can be enabled only when AdvancedSecurity is enabled on existing domains.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Specifies the advanced security configuration: whether advanced security is enabled, whether the internal database option is enabled, master username and password (if internal database is enabled), and master user ARN (if IAM is enabled).',
      })
      .exactOptional(),
    NodeToNodeEncryptionOptions: z
      .object({
        Enabled: z
          .intersection(
            BooleanSchema,
            z.any().meta({ description: 'Specify true to enable node-to-node encryption.' }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Specifies the node-to-node encryption options.' })
      .exactOptional(),
    EncryptionAtRestOptions: z
      .object({
        Enabled: z
          .intersection(
            BooleanSchema,
            z.any().meta({ description: 'Specifies the option to enable Encryption At Rest.' }),
          )
          .exactOptional(),
        KmsKeyId: z
          .intersection(
            KmsKeyIdSchema,
            z
              .any()
              .meta({ description: ' Specifies the KMS Key ID for Encryption At Rest options.' }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Specifies the Encryption At Rest Options.' })
      .exactOptional(),
    AutoTuneOptions: z
      .object({
        DesiredState: z
          .intersection(
            AutoTuneDesiredStateSchema,
            z
              .any()
              .meta({
                description:
                  'Specifies the Auto-Tune desired state. Valid values are ENABLED, DISABLED. ',
              }),
          )
          .exactOptional(),
        RollbackOnDisable: z
          .intersection(
            RollbackOnDisableSchema,
            z
              .any()
              .meta({
                description:
                  'Specifies the rollback state while disabling Auto-Tune for the domain. Valid values are NO_ROLLBACK, DEFAULT_ROLLBACK. ',
              }),
          )
          .exactOptional(),
        MaintenanceSchedules: z
          .intersection(
            AutoTuneMaintenanceScheduleListSchema,
            z
              .any()
              .meta({
                description:
                  'Specifies list of maitenance schedules. See the <a href="https://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/auto-tune.html" target="_blank">Developer Guide</a> for more information.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Specifies the Auto-Tune options: the Auto-Tune desired state for the domain, rollback state when disabling Auto-Tune options and list of maintenance schedules.',
      })
      .exactOptional(),
    DryRun: z
      .boolean()
      .meta({
        description:
          ' This flag, when set to True, specifies whether the <code>UpdateElasticsearchDomain</code> request should return the results of validation checks without actually applying the change. This flag, when set to True, specifies the deployment mechanism through which the update shall be applied on the domain. This will not actually perform the Update. ',
      })
      .exactOptional(),
  }),
  response: UpdateElasticsearchDomainConfigResponseSchema,
})

export const post20150101EsDomainInfoHandler = defineHandler({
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
    DomainNames: z
      .array(DomainNameSchema)
      .meta({ description: 'A list of Elasticsearch domain names.' }),
  }),
  response: DescribeElasticsearchDomainsResponseSchema,
})

export const get20150101EsInstanceTypeLimitsElasticsearchVersionInstanceTypeHandler = defineHandler(
  {
    param: z.object({
      InstanceType: z.enum([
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
      ElasticsearchVersion: z
        .string()
        .regex(/^[0-9]{1}\.[0-9]{1,2}$|^OpenSearch_[0-9]{1,2}\.[0-9]{1,2}$/),
    }),
    query: z.object({
      domainName: z
        .string()
        .regex(/[a-z][a-z0-9\-]+/)
        .min(3)
        .max(28)
        .meta({
          description:
            'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
        })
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
    response: DescribeElasticsearchInstanceTypeLimitsResponseSchema,
  },
)

export const post20150101EsCcsInboundConnectionSearchHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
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
    Filters: z
      .array(FilterSchema)
      .meta({
        description:
          ' A list of filters used to match properties for inbound cross-cluster search connection. Available <code><a>Filter</a></code> names for this operation are: <ul> <li>cross-cluster-search-connection-id</li> <li>source-domain-info.domain-name</li> <li>source-domain-info.owner-id</li> <li>source-domain-info.region</li> <li>destination-domain-info.domain-name</li> </ul> ',
      })
      .exactOptional(),
    MaxResults: z
      .int()
      .max(100)
      .meta({ description: ' Set this value to limit the number of results returned. ' })
      .exactOptional(),
    NextToken: z
      .string()
      .meta({
        description:
          ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
      })
      .exactOptional(),
  }),
  response: DescribeInboundCrossClusterSearchConnectionsResponseSchema,
})

export const post20150101EsCcsOutboundConnectionSearchHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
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
    Filters: z
      .array(FilterSchema)
      .meta({
        description:
          ' A list of filters used to match properties for outbound cross-cluster search connection. Available <code><a>Filter</a></code> names for this operation are: <ul> <li>cross-cluster-search-connection-id</li> <li>destination-domain-info.domain-name</li> <li>destination-domain-info.owner-id</li> <li>destination-domain-info.region</li> <li>source-domain-info.domain-name</li> </ul> ',
      })
      .exactOptional(),
    MaxResults: z
      .int()
      .max(100)
      .meta({ description: ' Set this value to limit the number of results returned. ' })
      .exactOptional(),
    NextToken: z
      .string()
      .meta({
        description:
          ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
      })
      .exactOptional(),
  }),
  response: DescribeOutboundCrossClusterSearchConnectionsResponseSchema,
})

export const post20150101PackagesDescribeHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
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
    Filters: z
      .array(DescribePackagesFilterSchema)
      .meta({
        description:
          'A list of <code>DescribePackagesFilter</code> to filter the packages included in a <code>DescribePackages</code> response.',
      })
      .exactOptional(),
    MaxResults: z
      .int()
      .max(100)
      .meta({ description: ' Set this value to limit the number of results returned. ' })
      .exactOptional(),
    NextToken: z
      .string()
      .meta({
        description:
          ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
      })
      .exactOptional(),
  }),
  response: DescribePackagesResponseSchema,
})

export const get20150101EsReservedInstanceOfferingsHandler = defineHandler({
  query: z.object({
    offeringId: z
      .string()
      .regex(/\p{XDigit}{8}-\p{XDigit}{4}-\p{XDigit}{4}-\p{XDigit}{4}-\p{XDigit}{12}/u)
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(100),
      )
      .meta({ description: ' Set this value to limit the number of results returned. ' })
      .exactOptional(),
    nextToken: z
      .string()
      .meta({
        description:
          ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
      })
      .exactOptional(),
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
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
  response: DescribeReservedElasticsearchInstanceOfferingsResponseSchema,
})

export const get20150101EsReservedInstancesHandler = defineHandler({
  query: z.object({
    reservationId: z
      .string()
      .regex(/\p{XDigit}{8}-\p{XDigit}{4}-\p{XDigit}{4}-\p{XDigit}{4}-\p{XDigit}{12}/u)
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(100),
      )
      .meta({ description: ' Set this value to limit the number of results returned. ' })
      .exactOptional(),
    nextToken: z
      .string()
      .meta({
        description:
          ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
      })
      .exactOptional(),
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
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
  response: DescribeReservedElasticsearchInstancesResponseSchema,
})

export const post20150101EsVpcEndpointsDescribeHandler = defineHandler({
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
    VpcEndpointIds: z
      .array(VpcEndpointIdSchema)
      .meta({ description: 'The unique identifiers of the endpoints to get information about.' }),
  }),
  response: DescribeVpcEndpointsResponseSchema,
})

export const post20150101PackagesDissociatePackageIDDomainNameHandler = defineHandler({
  param: z.object({
    PackageID: z.string(),
    DomainName: z
      .string()
      .regex(/[a-z][a-z0-9\-]+/)
      .min(3)
      .max(28)
      .meta({
        description:
          'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
      }),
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
  response: DissociatePackageResponseSchema,
})

export const get20150101EsCompatibleVersionsHandler = defineHandler({
  query: z.object({
    domainName: z
      .string()
      .regex(/[a-z][a-z0-9\-]+/)
      .min(3)
      .max(28)
      .meta({
        description:
          'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
      })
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
  response: GetCompatibleElasticsearchVersionsResponseSchema,
})

export const get20150101PackagesPackageIDHistoryHandler = defineHandler({
  param: z.object({ PackageID: z.string() }),
  query: z.object({
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(100),
      )
      .meta({ description: ' Set this value to limit the number of results returned. ' })
      .exactOptional(),
    nextToken: z
      .string()
      .meta({
        description:
          ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
      })
      .exactOptional(),
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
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
  response: GetPackageVersionHistoryResponseSchema,
})

export const get20150101EsUpgradeDomainDomainNameHistoryHandler = defineHandler({
  param: z.object({
    DomainName: z
      .string()
      .regex(/[a-z][a-z0-9\-]+/)
      .min(3)
      .max(28)
      .meta({
        description:
          'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
      }),
  }),
  query: z.object({
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(100),
      )
      .meta({ description: ' Set this value to limit the number of results returned. ' })
      .exactOptional(),
    nextToken: z
      .string()
      .meta({
        description:
          ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
      })
      .exactOptional(),
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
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
  response: GetUpgradeHistoryResponseSchema,
})

export const get20150101EsUpgradeDomainDomainNameStatusHandler = defineHandler({
  param: z.object({
    DomainName: z
      .string()
      .regex(/[a-z][a-z0-9\-]+/)
      .min(3)
      .max(28)
      .meta({
        description:
          'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
      }),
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
  response: GetUpgradeStatusResponseSchema,
})

export const get20150101DomainHandler = defineHandler({
  query: z.object({ engineType: z.enum(['OpenSearch', 'Elasticsearch']).exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListDomainNamesResponseSchema,
})

export const get20150101PackagesPackageIDDomainsHandler = defineHandler({
  param: z.object({ PackageID: z.string() }),
  query: z.object({
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(100),
      )
      .meta({ description: ' Set this value to limit the number of results returned. ' })
      .exactOptional(),
    nextToken: z
      .string()
      .meta({
        description:
          ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
      })
      .exactOptional(),
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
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
  response: ListDomainsForPackageResponseSchema,
})

export const get20150101EsInstanceTypesElasticsearchVersionHandler = defineHandler({
  param: z.object({
    ElasticsearchVersion: z
      .string()
      .regex(/^[0-9]{1}\.[0-9]{1,2}$|^OpenSearch_[0-9]{1,2}\.[0-9]{1,2}$/),
  }),
  query: z.object({
    domainName: z
      .string()
      .regex(/[a-z][a-z0-9\-]+/)
      .min(3)
      .max(28)
      .meta({
        description:
          'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
      })
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(100),
      )
      .meta({ description: ' Set this value to limit the number of results returned. ' })
      .exactOptional(),
    nextToken: z
      .string()
      .meta({
        description:
          ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
      })
      .exactOptional(),
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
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
  response: ListElasticsearchInstanceTypesResponseSchema,
})

export const get20150101EsVersionsHandler = defineHandler({
  query: z.object({
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(100),
      )
      .meta({ description: ' Set this value to limit the number of results returned. ' })
      .exactOptional(),
    nextToken: z
      .string()
      .meta({
        description:
          ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
      })
      .exactOptional(),
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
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
  response: ListElasticsearchVersionsResponseSchema,
})

export const get20150101DomainDomainNamePackagesHandler = defineHandler({
  param: z.object({
    DomainName: z
      .string()
      .regex(/[a-z][a-z0-9\-]+/)
      .min(3)
      .max(28)
      .meta({
        description:
          'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
      }),
  }),
  query: z.object({
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(100),
      )
      .meta({ description: ' Set this value to limit the number of results returned. ' })
      .exactOptional(),
    nextToken: z
      .string()
      .meta({
        description:
          ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
      })
      .exactOptional(),
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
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
  response: ListPackagesForDomainResponseSchema,
})

export const get20150101TagsArnHandler = defineHandler({
  query: z.object({
    arn: z
      .string()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the Elasticsearch domain. See <a href="http://docs.aws.amazon.com/IAM/latest/UserGuide/index.html?Using_Identifiers.html" target="_blank">Identifiers for IAM Entities</a> in <i>Using AWS Identity and Access Management</i> for more information.',
      }),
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
  response: ListTagsResponseSchema,
})

export const get20150101EsDomainDomainNameListVpcEndpointAccessHandler = defineHandler({
  param: z.object({
    DomainName: z
      .string()
      .regex(/[a-z][a-z0-9\-]+/)
      .min(3)
      .max(28)
      .meta({
        description:
          'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
      }),
  }),
  query: z.object({
    nextToken: z
      .string()
      .meta({
        description:
          ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
      })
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
  response: ListVpcEndpointAccessResponseSchema,
})

export const get20150101EsDomainDomainNameVpcEndpointsHandler = defineHandler({
  param: z.object({
    DomainName: z
      .string()
      .regex(/[a-z][a-z0-9\-]+/)
      .min(3)
      .max(28)
      .meta({
        description:
          'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
      }),
  }),
  query: z.object({
    nextToken: z
      .string()
      .meta({
        description:
          ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
      })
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
  response: ListVpcEndpointsForDomainResponseSchema,
})

export const post20150101EsPurchaseReservedInstanceOfferingHandler = defineHandler({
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
    ReservedElasticsearchInstanceOfferingId: z
      .string()
      .regex(/\p{XDigit}{8}-\p{XDigit}{4}-\p{XDigit}{4}-\p{XDigit}{4}-\p{XDigit}{12}/u)
      .meta({ description: 'The ID of the reserved Elasticsearch instance offering to purchase.' }),
    ReservationName: z
      .string()
      .min(5)
      .max(64)
      .meta({ description: 'A customer-specified identifier to track this reservation.' }),
    InstanceCount: z
      .int()
      .min(1)
      .meta({ description: 'Specifies the number of EC2 instances in the Elasticsearch domain.' })
      .exactOptional(),
  }),
  response: PurchaseReservedElasticsearchInstanceOfferingResponseSchema,
})

export const put20150101EsCcsInboundConnectionConnectionIdRejectHandler = defineHandler({
  param: z.object({ ConnectionId: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: RejectInboundCrossClusterSearchConnectionResponseSchema,
})

export const post20150101TagsRemovalHandler = defineHandler({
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
    ARN: z
      .string()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the Elasticsearch domain. See <a href="http://docs.aws.amazon.com/IAM/latest/UserGuide/index.html?Using_Identifiers.html" target="_blank">Identifiers for IAM Entities</a> in <i>Using AWS Identity and Access Management</i> for more information.',
      }),
    TagKeys: z
      .array(StringSchema)
      .meta({
        description:
          'Specifies the <code>TagKey</code> list which you want to remove from the Elasticsearch domain.',
      }),
  }),
})

export const post20150101EsDomainDomainNameRevokeVpcEndpointAccessHandler = defineHandler({
  param: z.object({
    DomainName: z
      .string()
      .regex(/[a-z][a-z0-9\-]+/)
      .min(3)
      .max(28)
      .meta({
        description:
          'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
      }),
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
    Account: z
      .string()
      .regex(/^[0-9]+$/)
      .meta({ description: 'The account ID to revoke access from.' }),
  }),
  response: RevokeVpcEndpointAccessResponseSchema,
})

export const post20150101EsServiceSoftwareUpdateStartHandler = defineHandler({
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
    DomainName: z
      .string()
      .regex(/[a-z][a-z0-9\-]+/)
      .min(3)
      .max(28)
      .meta({
        description:
          'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
      }),
  }),
  response: StartElasticsearchServiceSoftwareUpdateResponseSchema,
})

export const post20150101PackagesUpdateHandler = defineHandler({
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
    PackageID: z.string().meta({ description: 'Unique identifier for the package.' }),
    PackageSource: z
      .object({
        S3BucketName: z
          .intersection(
            S3BucketNameSchema,
            z.any().meta({ description: 'Name of the bucket containing the package.' }),
          )
          .exactOptional(),
        S3Key: z
          .intersection(
            S3KeySchema,
            z.any().meta({ description: 'Key (file name) of the package.' }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'The S3 location for importing the package specified as <code>S3BucketName</code> and <code>S3Key</code>',
      }),
    PackageDescription: z
      .string()
      .max(1024)
      .meta({ description: 'New description of the package.' })
      .exactOptional(),
    CommitMessage: z
      .string()
      .max(160)
      .meta({
        description:
          'An info message for the new version which will be shown as part of <code>GetPackageVersionHistoryResponse</code>.',
      })
      .exactOptional(),
  }),
  response: UpdatePackageResponseSchema,
})

export const post20150101EsVpcEndpointsUpdateHandler = defineHandler({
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
    VpcEndpointId: z
      .string()
      .regex(/^aos-[a-zA-Z0-9]*$/)
      .min(5)
      .max(256)
      .meta({ description: 'Unique identifier of the VPC endpoint to be updated.' }),
    VpcOptions: z
      .object({
        SubnetIds: z
          .intersection(
            StringListSchema,
            z.any().meta({ description: 'Specifies the subnets for VPC endpoint.' }),
          )
          .exactOptional(),
        SecurityGroupIds: z
          .intersection(
            StringListSchema,
            z.any().meta({ description: 'Specifies the security groups for VPC endpoint.' }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Options to specify the subnets and security groups for VPC endpoint. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-vpc.html" target="_blank"> VPC Endpoints for Amazon Elasticsearch Service Domains</a>.',
      }),
  }),
  response: UpdateVpcEndpointResponseSchema,
})

export const post20150101EsUpgradeDomainHandler = defineHandler({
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
    DomainName: z
      .string()
      .regex(/[a-z][a-z0-9\-]+/)
      .min(3)
      .max(28)
      .meta({
        description:
          'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
      }),
    TargetVersion: z
      .string()
      .regex(/^[0-9]{1}\.[0-9]{1,2}$|^OpenSearch_[0-9]{1,2}\.[0-9]{1,2}$/)
      .meta({
        description: 'The version of Elasticsearch that you intend to upgrade the domain to.',
      }),
    PerformCheckOnly: z
      .boolean()
      .meta({
        description:
          ' This flag, when set to True, indicates that an Upgrade Eligibility Check needs to be performed. This will not actually perform the Upgrade. ',
      })
      .exactOptional(),
  }),
  response: UpgradeElasticsearchDomainResponseSchema,
})
