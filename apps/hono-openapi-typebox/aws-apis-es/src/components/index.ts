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

export const OwnerIdSchema = Type.String({ ref: 'OwnerId', minLength: 12, maxLength: 12 })

export type OwnerId = Static<typeof OwnerIdSchema>

export const DomainNameSchema = Type.String({
  ref: 'DomainName',
  pattern: '[a-z][a-z0-9\\-]+',
  minLength: 3,
  maxLength: 28,
  description:
    'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
})

export type DomainName = Static<typeof DomainNameSchema>

export const RegionSchema = Type.String({ ref: 'Region' })

export type Region = Static<typeof RegionSchema>

export const DomainInformationSchema = Type.Object(
  {
    OwnerId: Type.Optional(OwnerIdSchema),
    DomainName: DomainNameSchema,
    Region: Type.Optional(RegionSchema),
  },
  { ref: 'DomainInformation' },
)

export type DomainInformation = Static<typeof DomainInformationSchema>

export const CrossClusterSearchConnectionIdSchema = Type.String({
  ref: 'CrossClusterSearchConnectionId',
})

export type CrossClusterSearchConnectionId = Static<typeof CrossClusterSearchConnectionIdSchema>

export const InboundCrossClusterSearchConnectionStatusCodeSchema = Type.Union(
  [
    Type.Literal('PENDING_ACCEPTANCE'),
    Type.Literal('APPROVED'),
    Type.Literal('REJECTING'),
    Type.Literal('REJECTED'),
    Type.Literal('DELETING'),
    Type.Literal('DELETED'),
  ],
  { ref: 'InboundCrossClusterSearchConnectionStatusCode' },
)

export type InboundCrossClusterSearchConnectionStatusCode = Static<
  typeof InboundCrossClusterSearchConnectionStatusCodeSchema
>

export const CrossClusterSearchConnectionStatusMessageSchema = Type.String({
  ref: 'CrossClusterSearchConnectionStatusMessage',
})

export type CrossClusterSearchConnectionStatusMessage = Static<
  typeof CrossClusterSearchConnectionStatusMessageSchema
>

export const InboundCrossClusterSearchConnectionStatusSchema = Type.Object(
  {
    StatusCode: Type.Optional(
      Type.Intersect([
        InboundCrossClusterSearchConnectionStatusCodeSchema,
        Type.Any({
          description:
            '<p>The state code for inbound connection. This can be one of the following:</p> <ul> <li>PENDING_ACCEPTANCE: Inbound connection is not yet accepted by destination domain owner.</li> <li>APPROVED: Inbound connection is pending acceptance by destination domain owner.</li> <li>REJECTING: Inbound connection rejection is in process.</li> <li>REJECTED: Inbound connection is rejected.</li> <li>DELETING: Inbound connection deletion is in progress.</li> <li>DELETED: Inbound connection is deleted and cannot be used further.</li> </ul>',
        }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([
        CrossClusterSearchConnectionStatusMessageSchema,
        Type.Any({
          description: 'Specifies verbose information for the inbound connection status.',
        }),
      ]),
    ),
  },
  {
    ref: 'InboundCrossClusterSearchConnectionStatus',
    description: 'Specifies the coonection status of an inbound cross-cluster search connection.',
  },
)

export type InboundCrossClusterSearchConnectionStatus = Static<
  typeof InboundCrossClusterSearchConnectionStatusSchema
>

export const InboundCrossClusterSearchConnectionSchema = Type.Object(
  {
    SourceDomainInfo: Type.Optional(
      Type.Intersect([
        DomainInformationSchema,
        Type.Any({
          description:
            'Specifies the <code><a>DomainInformation</a></code> for the source Elasticsearch domain.',
        }),
      ]),
    ),
    DestinationDomainInfo: Type.Optional(
      Type.Intersect([
        DomainInformationSchema,
        Type.Any({
          description:
            'Specifies the <code><a>DomainInformation</a></code> for the destination Elasticsearch domain.',
        }),
      ]),
    ),
    CrossClusterSearchConnectionId: Type.Optional(
      Type.Intersect([
        CrossClusterSearchConnectionIdSchema,
        Type.Any({
          description:
            'Specifies the connection id for the inbound cross-cluster search connection.',
        }),
      ]),
    ),
    ConnectionStatus: Type.Optional(
      Type.Intersect([
        InboundCrossClusterSearchConnectionStatusSchema,
        Type.Any({
          description:
            'Specifies the <code><a>InboundCrossClusterSearchConnectionStatus</a></code> for the outbound connection.',
        }),
      ]),
    ),
  },
  {
    ref: 'InboundCrossClusterSearchConnection',
    description: 'Specifies details of an inbound connection.',
  },
)

export type InboundCrossClusterSearchConnection = Static<
  typeof InboundCrossClusterSearchConnectionSchema
>

export const AcceptInboundCrossClusterSearchConnectionResponseSchema = Type.Object(
  {
    CrossClusterSearchConnection: Type.Optional(
      Type.Intersect([
        InboundCrossClusterSearchConnectionSchema,
        Type.Any({
          description:
            'Specifies the <code><a>InboundCrossClusterSearchConnection</a></code> of accepted inbound connection. ',
        }),
      ]),
    ),
  },
  {
    ref: 'AcceptInboundCrossClusterSearchConnectionResponse',
    description:
      'The result of a <code><a>AcceptInboundCrossClusterSearchConnection</a></code> operation. Contains details of accepted inbound connection.',
  },
)

export type AcceptInboundCrossClusterSearchConnectionResponse = Static<
  typeof AcceptInboundCrossClusterSearchConnectionResponseSchema
>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const LimitExceededExceptionSchema = Type.Any({ ref: 'LimitExceededException' })

export type LimitExceededException = Static<typeof LimitExceededExceptionSchema>

export const DisabledOperationExceptionSchema = Type.Any({ ref: 'DisabledOperationException' })

export type DisabledOperationException = Static<typeof DisabledOperationExceptionSchema>

export const TagKeySchema = Type.String({
  ref: 'TagKey',
  minLength: 1,
  maxLength: 128,
  description:
    'A string of length from 1 to 128 characters that specifies the key for a Tag. Tag keys must be unique for the Elasticsearch domain to which they are attached.',
})

export type TagKey = Static<typeof TagKeySchema>

export const TagValueSchema = Type.String({
  ref: 'TagValue',
  minLength: 0,
  maxLength: 256,
  description:
    'A string of length from 0 to 256 characters that specifies the value for a Tag. Tag values can be null and do not have to be unique in a tag set.',
})

export type TagValue = Static<typeof TagValueSchema>

export const TagSchema = Type.Object(
  {
    Key: Type.Intersect([
      TagKeySchema,
      Type.Any({
        description:
          'Specifies the <code>TagKey</code>, the name of the tag. Tag keys must be unique for the Elasticsearch domain to which they are attached.',
      }),
    ]),
    Value: Type.Intersect([
      TagValueSchema,
      Type.Any({
        description:
          'Specifies the <code>TagValue</code>, the value assigned to the corresponding tag key. Tag values can be null and do not have to be unique in a tag set. For example, you can have a key value pair in a tag set of <code>project : Trinity</code> and <code>cost-center : Trinity</code>',
      }),
    ]),
  },
  { ref: 'Tag', description: 'Specifies a key value pair for a resource tag.' },
)

export type Tag = Static<typeof TagSchema>

export const BaseExceptionSchema = Type.Any({ ref: 'BaseException' })

export type BaseException = Static<typeof BaseExceptionSchema>

export const ValidationExceptionSchema = Type.Any({ ref: 'ValidationException' })

export type ValidationException = Static<typeof ValidationExceptionSchema>

export const InternalExceptionSchema = Type.Any({ ref: 'InternalException' })

export type InternalException = Static<typeof InternalExceptionSchema>

export const PackageIDSchema = Type.String({ ref: 'PackageID' })

export type PackageID = Static<typeof PackageIDSchema>

export const PackageNameSchema = Type.String({
  ref: 'PackageName',
  pattern: '[a-z][a-z0-9\\-]+',
  minLength: 3,
  maxLength: 28,
})

export type PackageName = Static<typeof PackageNameSchema>

export const PackageTypeSchema = Type.Literal('TXT-DICTIONARY', { ref: 'PackageType' })

export type PackageType = Static<typeof PackageTypeSchema>

export const LastUpdatedSchema = Type.String({ ref: 'LastUpdated', format: 'date-time' })

export type LastUpdated = Static<typeof LastUpdatedSchema>

export const DomainPackageStatusSchema = Type.Union(
  [
    Type.Literal('ASSOCIATING'),
    Type.Literal('ASSOCIATION_FAILED'),
    Type.Literal('ACTIVE'),
    Type.Literal('DISSOCIATING'),
    Type.Literal('DISSOCIATION_FAILED'),
  ],
  { ref: 'DomainPackageStatus' },
)

export type DomainPackageStatus = Static<typeof DomainPackageStatusSchema>

export const PackageVersionSchema = Type.String({ ref: 'PackageVersion' })

export type PackageVersion = Static<typeof PackageVersionSchema>

export const ReferencePathSchema = Type.String({ ref: 'ReferencePath' })

export type ReferencePath = Static<typeof ReferencePathSchema>

export const ErrorTypeSchema = Type.String({ ref: 'ErrorType' })

export type ErrorType = Static<typeof ErrorTypeSchema>

export const ErrorMessageSchema = Type.String({ ref: 'ErrorMessage' })

export type ErrorMessage = Static<typeof ErrorMessageSchema>

export const ErrorDetailsSchema = Type.Object(
  { ErrorType: Type.Optional(ErrorTypeSchema), ErrorMessage: Type.Optional(ErrorMessageSchema) },
  { ref: 'ErrorDetails' },
)

export type ErrorDetails = Static<typeof ErrorDetailsSchema>

export const DomainPackageDetailsSchema = Type.Object(
  {
    PackageID: Type.Optional(
      Type.Intersect([PackageIDSchema, Type.Any({ description: 'Internal ID of the package.' })]),
    ),
    PackageName: Type.Optional(
      Type.Intersect([
        PackageNameSchema,
        Type.Any({ description: 'User specified name of the package.' }),
      ]),
    ),
    PackageType: Type.Optional(
      Type.Intersect([
        PackageTypeSchema,
        Type.Any({ description: 'Currently supports only TXT-DICTIONARY.' }),
      ]),
    ),
    LastUpdated: Type.Optional(
      Type.Intersect([
        LastUpdatedSchema,
        Type.Any({ description: 'Timestamp of the most-recent update to the association status.' }),
      ]),
    ),
    DomainName: Type.Optional(
      Type.Intersect([
        DomainNameSchema,
        Type.Any({ description: "Name of the domain you've associated a package with." }),
      ]),
    ),
    DomainPackageStatus: Type.Optional(
      Type.Intersect([
        DomainPackageStatusSchema,
        Type.Any({
          description:
            'State of the association. Values are ASSOCIATING/ASSOCIATION_FAILED/ACTIVE/DISSOCIATING/DISSOCIATION_FAILED.',
        }),
      ]),
    ),
    PackageVersion: Type.Optional(PackageVersionSchema),
    ReferencePath: Type.Optional(
      Type.Intersect([
        ReferencePathSchema,
        Type.Any({
          description:
            'The relative path on Amazon ES nodes, which can be used as synonym_path when the package is synonym file.',
        }),
      ]),
    ),
    ErrorDetails: Type.Optional(
      Type.Intersect([
        ErrorDetailsSchema,
        Type.Any({
          description:
            'Additional information if the package is in an error state. Null otherwise.',
        }),
      ]),
    ),
  },
  {
    ref: 'DomainPackageDetails',
    description: 'Information on a package that is associated with a domain.',
  },
)

export type DomainPackageDetails = Static<typeof DomainPackageDetailsSchema>

export const AssociatePackageResponseSchema = Type.Object(
  {
    DomainPackageDetails: Type.Optional(
      Type.Intersect([
        DomainPackageDetailsSchema,
        Type.Any({ description: '<code>DomainPackageDetails</code>' }),
      ]),
    ),
  },
  {
    ref: 'AssociatePackageResponse',
    description:
      ' Container for response returned by <code> <a>AssociatePackage</a> </code> operation. ',
  },
)

export type AssociatePackageResponse = Static<typeof AssociatePackageResponseSchema>

export const AccessDeniedExceptionSchema = Type.Any({ ref: 'AccessDeniedException' })

export type AccessDeniedException = Static<typeof AccessDeniedExceptionSchema>

export const ConflictExceptionSchema = Type.Any({ ref: 'ConflictException' })

export type ConflictException = Static<typeof ConflictExceptionSchema>

export const PrincipalTypeSchema = Type.Union(
  [Type.Literal('AWS_ACCOUNT'), Type.Literal('AWS_SERVICE')],
  {
    ref: 'PrincipalType',
    description:
      'Specifies the type of AWS account permitted to manage VPC endpoints.: <ul> <li>AWS_ACCOUNT: Indicates that the account is owned by an AWS user.</li> <li>AWS_SERVICE: Indicates the the account is owned by an AWS service.</li> </ul> ',
  },
)

export type PrincipalType = Static<typeof PrincipalTypeSchema>

export const StringSchema = Type.String({ ref: 'String' })

export type String = Static<typeof StringSchema>

export const AuthorizedPrincipalSchema = Type.Object(
  {
    PrincipalType: Type.Optional(
      Type.Intersect([PrincipalTypeSchema, Type.Any({ description: 'The type of principal.' })]),
    ),
    Principal: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The IAM principal that is allowed access to the domain.' }),
      ]),
    ),
  },
  {
    ref: 'AuthorizedPrincipal',
    description:
      'Information about an account or service that has access to an Amazon OpenSearch Service domain through the use of an interface VPC endpoint.',
  },
)

export type AuthorizedPrincipal = Static<typeof AuthorizedPrincipalSchema>

export const AuthorizeVpcEndpointAccessResponseSchema = Type.Object(
  {
    AuthorizedPrincipal: Type.Intersect([
      AuthorizedPrincipalSchema,
      Type.Any({
        description:
          'Information about the account or service that was provided access to the domain.',
      }),
    ]),
  },
  {
    ref: 'AuthorizeVpcEndpointAccessResponse',
    description:
      'Container for response parameters to the <code><a>AuthorizeVpcEndpointAccess</a></code> operation. Contains the account ID and the type of the account being authorized to access the VPC endpoint.',
  },
)

export type AuthorizeVpcEndpointAccessResponse = Static<
  typeof AuthorizeVpcEndpointAccessResponseSchema
>

export const BooleanSchema = Type.Boolean({ ref: 'Boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const DeploymentStatusSchema = Type.Union(
  [
    Type.Literal('PENDING_UPDATE'),
    Type.Literal('IN_PROGRESS'),
    Type.Literal('COMPLETED'),
    Type.Literal('NOT_ELIGIBLE'),
    Type.Literal('ELIGIBLE'),
  ],
  { ref: 'DeploymentStatus' },
)

export type DeploymentStatus = Static<typeof DeploymentStatusSchema>

export const DeploymentCloseDateTimeStampSchema = Type.String({
  ref: 'DeploymentCloseDateTimeStamp',
  format: 'date-time',
})

export type DeploymentCloseDateTimeStamp = Static<typeof DeploymentCloseDateTimeStampSchema>

export const ServiceSoftwareOptionsSchema = Type.Object(
  {
    CurrentVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The current service software version that is present on the domain.',
        }),
      ]),
    ),
    NewVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The new service software version if one is available.' }),
      ]),
    ),
    UpdateAvailable: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<code>True</code> if you are able to update you service software version. <code>False</code> if you are not able to update your service software version. ',
        }),
      ]),
    ),
    Cancellable: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<code>True</code> if you are able to cancel your service software version update. <code>False</code> if you are not able to cancel your service software version. ',
        }),
      ]),
    ),
    UpdateStatus: Type.Optional(
      Type.Intersect([
        DeploymentStatusSchema,
        Type.Any({
          description:
            'The status of your service software update. This field can take the following values: <code>ELIGIBLE</code>, <code>PENDING_UPDATE</code>, <code>IN_PROGRESS</code>, <code>COMPLETED</code>, and <code>NOT_ELIGIBLE</code>.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The description of the <code>UpdateStatus</code>.' }),
      ]),
    ),
    AutomatedUpdateDate: Type.Optional(
      Type.Intersect([
        DeploymentCloseDateTimeStampSchema,
        Type.Any({
          description:
            'Timestamp, in Epoch time, until which you can manually request a service software update. After this date, we automatically update your service software.',
        }),
      ]),
    ),
    OptionalDeployment: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<code>True</code> if a service software is never automatically updated. <code>False</code> if a service software is automatically updated after <code>AutomatedUpdateDate</code>. ',
        }),
      ]),
    ),
  },
  {
    ref: 'ServiceSoftwareOptions',
    description: 'The current options of an Elasticsearch domain service software options.',
  },
)

export type ServiceSoftwareOptions = Static<typeof ServiceSoftwareOptionsSchema>

export const CancelElasticsearchServiceSoftwareUpdateResponseSchema = Type.Object(
  {
    ServiceSoftwareOptions: Type.Optional(
      Type.Intersect([
        ServiceSoftwareOptionsSchema,
        Type.Any({
          description: 'The current status of the Elasticsearch service software update.',
        }),
      ]),
    ),
  },
  {
    ref: 'CancelElasticsearchServiceSoftwareUpdateResponse',
    description:
      'The result of a <code>CancelElasticsearchServiceSoftwareUpdate</code> operation. Contains the status of the update.',
  },
)

export type CancelElasticsearchServiceSoftwareUpdateResponse = Static<
  typeof CancelElasticsearchServiceSoftwareUpdateResponseSchema
>

export const DomainIdSchema = Type.String({
  ref: 'DomainId',
  minLength: 1,
  maxLength: 64,
  description: 'Unique identifier for an Elasticsearch domain.',
})

export type DomainId = Static<typeof DomainIdSchema>

export const ARNSchema = Type.String({
  ref: 'ARN',
  description:
    'The Amazon Resource Name (ARN) of the Elasticsearch domain. See <a href="http://docs.aws.amazon.com/IAM/latest/UserGuide/index.html?Using_Identifiers.html" target="_blank">Identifiers for IAM Entities</a> in <i>Using AWS Identity and Access Management</i> for more information.',
})

export type ARN = Static<typeof ARNSchema>

export const ServiceUrlSchema = Type.String({
  ref: 'ServiceUrl',
  description:
    'The endpoint to which service requests are submitted. For example, <code>search-imdb-movies-oopcnjfn6ugofer3zx5iadxxca.eu-west-1.es.amazonaws.com</code> or <code>doc-imdb-movies-oopcnjfn6ugofer3zx5iadxxca.eu-west-1.es.amazonaws.com</code>.',
})

export type ServiceUrl = Static<typeof ServiceUrlSchema>

export const EndpointsMapSchema = Type.Record(Type.String(), ServiceUrlSchema, {
  ref: 'EndpointsMap',
})

export type EndpointsMap = Static<typeof EndpointsMapSchema>

export const ElasticsearchVersionStringSchema = Type.String({
  ref: 'ElasticsearchVersionString',
  pattern: '^[0-9]{1}\\.[0-9]{1,2}$|^OpenSearch_[0-9]{1,2}\\.[0-9]{1,2}$',
})

export type ElasticsearchVersionString = Static<typeof ElasticsearchVersionStringSchema>

export const ESPartitionInstanceTypeSchema = Type.Union(
  [
    Type.Literal('m3.medium.elasticsearch'),
    Type.Literal('m3.large.elasticsearch'),
    Type.Literal('m3.xlarge.elasticsearch'),
    Type.Literal('m3.2xlarge.elasticsearch'),
    Type.Literal('m4.large.elasticsearch'),
    Type.Literal('m4.xlarge.elasticsearch'),
    Type.Literal('m4.2xlarge.elasticsearch'),
    Type.Literal('m4.4xlarge.elasticsearch'),
    Type.Literal('m4.10xlarge.elasticsearch'),
    Type.Literal('m5.large.elasticsearch'),
    Type.Literal('m5.xlarge.elasticsearch'),
    Type.Literal('m5.2xlarge.elasticsearch'),
    Type.Literal('m5.4xlarge.elasticsearch'),
    Type.Literal('m5.12xlarge.elasticsearch'),
    Type.Literal('r5.large.elasticsearch'),
    Type.Literal('r5.xlarge.elasticsearch'),
    Type.Literal('r5.2xlarge.elasticsearch'),
    Type.Literal('r5.4xlarge.elasticsearch'),
    Type.Literal('r5.12xlarge.elasticsearch'),
    Type.Literal('c5.large.elasticsearch'),
    Type.Literal('c5.xlarge.elasticsearch'),
    Type.Literal('c5.2xlarge.elasticsearch'),
    Type.Literal('c5.4xlarge.elasticsearch'),
    Type.Literal('c5.9xlarge.elasticsearch'),
    Type.Literal('c5.18xlarge.elasticsearch'),
    Type.Literal('ultrawarm1.medium.elasticsearch'),
    Type.Literal('ultrawarm1.large.elasticsearch'),
    Type.Literal('t2.micro.elasticsearch'),
    Type.Literal('t2.small.elasticsearch'),
    Type.Literal('t2.medium.elasticsearch'),
    Type.Literal('r3.large.elasticsearch'),
    Type.Literal('r3.xlarge.elasticsearch'),
    Type.Literal('r3.2xlarge.elasticsearch'),
    Type.Literal('r3.4xlarge.elasticsearch'),
    Type.Literal('r3.8xlarge.elasticsearch'),
    Type.Literal('i2.xlarge.elasticsearch'),
    Type.Literal('i2.2xlarge.elasticsearch'),
    Type.Literal('d2.xlarge.elasticsearch'),
    Type.Literal('d2.2xlarge.elasticsearch'),
    Type.Literal('d2.4xlarge.elasticsearch'),
    Type.Literal('d2.8xlarge.elasticsearch'),
    Type.Literal('c4.large.elasticsearch'),
    Type.Literal('c4.xlarge.elasticsearch'),
    Type.Literal('c4.2xlarge.elasticsearch'),
    Type.Literal('c4.4xlarge.elasticsearch'),
    Type.Literal('c4.8xlarge.elasticsearch'),
    Type.Literal('r4.large.elasticsearch'),
    Type.Literal('r4.xlarge.elasticsearch'),
    Type.Literal('r4.2xlarge.elasticsearch'),
    Type.Literal('r4.4xlarge.elasticsearch'),
    Type.Literal('r4.8xlarge.elasticsearch'),
    Type.Literal('r4.16xlarge.elasticsearch'),
    Type.Literal('i3.large.elasticsearch'),
    Type.Literal('i3.xlarge.elasticsearch'),
    Type.Literal('i3.2xlarge.elasticsearch'),
    Type.Literal('i3.4xlarge.elasticsearch'),
    Type.Literal('i3.8xlarge.elasticsearch'),
    Type.Literal('i3.16xlarge.elasticsearch'),
  ],
  { ref: 'ESPartitionInstanceType' },
)

export type ESPartitionInstanceType = Static<typeof ESPartitionInstanceTypeSchema>

export const IntegerClassSchema = Type.Integer({ ref: 'IntegerClass' })

export type IntegerClass = Static<typeof IntegerClassSchema>

export const ZoneAwarenessConfigSchema = Type.Object(
  {
    AvailabilityZoneCount: Type.Optional(
      Type.Intersect([
        IntegerClassSchema,
        Type.Any({
          description:
            'An integer value to indicate the number of availability zones for a domain when zone awareness is enabled. This should be equal to number of subnets if VPC endpoints is enabled',
        }),
      ]),
    ),
  },
  {
    ref: 'ZoneAwarenessConfig',
    description:
      'Specifies the zone awareness configuration for the domain cluster, such as the number of availability zones.',
  },
)

export type ZoneAwarenessConfig = Static<typeof ZoneAwarenessConfigSchema>

export const ESWarmPartitionInstanceTypeSchema = Type.Union(
  [Type.Literal('ultrawarm1.medium.elasticsearch'), Type.Literal('ultrawarm1.large.elasticsearch')],
  { ref: 'ESWarmPartitionInstanceType' },
)

export type ESWarmPartitionInstanceType = Static<typeof ESWarmPartitionInstanceTypeSchema>

export const ColdStorageOptionsSchema = Type.Object(
  {
    Enabled: Type.Intersect([
      BooleanSchema,
      Type.Any({ description: 'Enable cold storage option. Accepted values true or false' }),
    ]),
  },
  {
    ref: 'ColdStorageOptions',
    description: 'Specifies the configuration for cold storage options such as enabled',
  },
)

export type ColdStorageOptions = Static<typeof ColdStorageOptionsSchema>

export const ElasticsearchClusterConfigSchema = Type.Object(
  {
    InstanceType: Type.Optional(
      Type.Intersect([
        ESPartitionInstanceTypeSchema,
        Type.Any({
          description:
            'The instance type for an Elasticsearch cluster. UltraWarm instance types are not supported for data instances.',
        }),
      ]),
    ),
    InstanceCount: Type.Optional(
      Type.Intersect([
        IntegerClassSchema,
        Type.Any({ description: 'The number of instances in the specified domain cluster.' }),
      ]),
    ),
    DedicatedMasterEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'A boolean value to indicate whether a dedicated master node is enabled. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-managedomains.html#es-managedomains-dedicatedmasternodes" target="_blank">About Dedicated Master Nodes</a> for more information.',
        }),
      ]),
    ),
    ZoneAwarenessEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'A boolean value to indicate whether zone awareness is enabled. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-managedomains.html#es-managedomains-zoneawareness" target="_blank">About Zone Awareness</a> for more information.',
        }),
      ]),
    ),
    ZoneAwarenessConfig: Type.Optional(
      Type.Intersect([
        ZoneAwarenessConfigSchema,
        Type.Any({
          description:
            'Specifies the zone awareness configuration for a domain when zone awareness is enabled.',
        }),
      ]),
    ),
    DedicatedMasterType: Type.Optional(
      Type.Intersect([
        ESPartitionInstanceTypeSchema,
        Type.Any({ description: 'The instance type for a dedicated master node.' }),
      ]),
    ),
    DedicatedMasterCount: Type.Optional(
      Type.Intersect([
        IntegerClassSchema,
        Type.Any({
          description:
            'Total number of dedicated master nodes, active and on standby, for the cluster.',
        }),
      ]),
    ),
    WarmEnabled: Type.Optional(
      Type.Intersect([BooleanSchema, Type.Any({ description: 'True to enable warm storage.' })]),
    ),
    WarmType: Type.Optional(
      Type.Intersect([
        ESWarmPartitionInstanceTypeSchema,
        Type.Any({ description: "The instance type for the Elasticsearch cluster's warm nodes." }),
      ]),
    ),
    WarmCount: Type.Optional(
      Type.Intersect([
        IntegerClassSchema,
        Type.Any({ description: 'The number of warm nodes in the cluster.' }),
      ]),
    ),
    ColdStorageOptions: Type.Optional(
      Type.Intersect([
        ColdStorageOptionsSchema,
        Type.Any({
          description:
            'Specifies the <code>ColdStorageOptions</code> config for Elasticsearch Domain',
        }),
      ]),
    ),
  },
  {
    ref: 'ElasticsearchClusterConfig',
    description:
      'Specifies the configuration for the domain cluster, such as the type and number of instances.',
  },
)

export type ElasticsearchClusterConfig = Static<typeof ElasticsearchClusterConfigSchema>

export const VolumeTypeSchema = Type.Union(
  [Type.Literal('standard'), Type.Literal('gp2'), Type.Literal('io1'), Type.Literal('gp3')],
  {
    ref: 'VolumeType',
    description:
      ' The type of EBS volume, standard, gp2, gp3 or io1. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-ebs" target="_blank">Configuring EBS-based Storage</a>for more information.',
  },
)

export type VolumeType = Static<typeof VolumeTypeSchema>

export const EBSOptionsSchema = Type.Object(
  {
    EBSEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Specifies whether EBS-based storage is enabled.' }),
      ]),
    ),
    VolumeType: Type.Optional(
      Type.Intersect([
        VolumeTypeSchema,
        Type.Any({ description: ' Specifies the volume type for EBS-based storage.' }),
      ]),
    ),
    VolumeSize: Type.Optional(
      Type.Intersect([
        IntegerClassSchema,
        Type.Any({ description: ' Integer to specify the size of an EBS volume.' }),
      ]),
    ),
    Iops: Type.Optional(
      Type.Intersect([
        IntegerClassSchema,
        Type.Any({
          description: 'Specifies the IOPS for Provisioned IOPS And GP3 EBS volume (SSD).',
        }),
      ]),
    ),
    Throughput: Type.Optional(
      Type.Intersect([
        IntegerClassSchema,
        Type.Any({ description: 'Specifies the Throughput for GP3 EBS volume (SSD).' }),
      ]),
    ),
  },
  {
    ref: 'EBSOptions',
    description:
      'Options to enable, disable, and specify the properties of EBS storage volumes. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-ebs" target="_blank"> Configuring EBS-based Storage</a>.',
  },
)

export type EBSOptions = Static<typeof EBSOptionsSchema>

export const PolicyDocumentSchema = Type.String({
  ref: 'PolicyDocument',
  description:
    'Access policy rules for an Elasticsearch domain service endpoints. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-access-policies" target="_blank">Configuring Access Policies</a> in the <i>Amazon Elasticsearch Service Developer Guide</i>. The maximum size of a policy document is 100 KB.',
})

export type PolicyDocument = Static<typeof PolicyDocumentSchema>

export const SnapshotOptionsSchema = Type.Object(
  {
    AutomatedSnapshotStartHour: Type.Optional(
      Type.Intersect([
        IntegerClassSchema,
        Type.Any({
          description:
            'Specifies the time, in UTC format, when the service takes a daily automated snapshot of the specified Elasticsearch domain. Default value is <code>0</code> hours.',
        }),
      ]),
    ),
  },
  {
    ref: 'SnapshotOptions',
    description:
      'Specifies the time, in UTC format, when the service takes a daily automated snapshot of the specified Elasticsearch domain. Default value is <code>0</code> hours.',
  },
)

export type SnapshotOptions = Static<typeof SnapshotOptionsSchema>

export const StringListSchema = Type.Array(StringSchema, { ref: 'StringList' })

export type StringList = Static<typeof StringListSchema>

export const VPCDerivedInfoSchema = Type.Object(
  {
    VPCId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The VPC Id for the Elasticsearch domain. Exists only if the domain was created with VPCOptions.',
        }),
      ]),
    ),
    SubnetIds: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({ description: 'Specifies the subnets for VPC endpoint.' }),
      ]),
    ),
    AvailabilityZones: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            'The availability zones for the Elasticsearch domain. Exists only if the domain was created with VPCOptions.',
        }),
      ]),
    ),
    SecurityGroupIds: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({ description: 'Specifies the security groups for VPC endpoint.' }),
      ]),
    ),
  },
  {
    ref: 'VPCDerivedInfo',
    description:
      'Options to specify the subnets and security groups for VPC endpoint. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-vpc.html" target="_blank"> VPC Endpoints for Amazon Elasticsearch Service Domains</a>.',
  },
)

export type VPCDerivedInfo = Static<typeof VPCDerivedInfoSchema>

export const UserPoolIdSchema = Type.String({
  ref: 'UserPoolId',
  pattern: '[\\w-]+_[0-9a-zA-Z]+',
  minLength: 1,
  maxLength: 55,
})

export type UserPoolId = Static<typeof UserPoolIdSchema>

export const IdentityPoolIdSchema = Type.String({
  ref: 'IdentityPoolId',
  pattern: '[\\w-]+:[0-9a-f-]+',
  minLength: 1,
  maxLength: 55,
})

export type IdentityPoolId = Static<typeof IdentityPoolIdSchema>

export const RoleArnSchema = Type.String({ ref: 'RoleArn', minLength: 20, maxLength: 2048 })

export type RoleArn = Static<typeof RoleArnSchema>

export const CognitoOptionsSchema = Type.Object(
  {
    Enabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Specifies the option to enable Cognito for Kibana authentication.',
        }),
      ]),
    ),
    UserPoolId: Type.Optional(
      Type.Intersect([
        UserPoolIdSchema,
        Type.Any({ description: 'Specifies the Cognito user pool ID for Kibana authentication.' }),
      ]),
    ),
    IdentityPoolId: Type.Optional(
      Type.Intersect([
        IdentityPoolIdSchema,
        Type.Any({
          description: 'Specifies the Cognito identity pool ID for Kibana authentication.',
        }),
      ]),
    ),
    RoleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description:
            'Specifies the role ARN that provides Elasticsearch permissions for accessing Cognito resources.',
        }),
      ]),
    ),
  },
  {
    ref: 'CognitoOptions',
    description:
      'Options to specify the Cognito user and identity pools for Kibana authentication. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-cognito-auth.html" target="_blank">Amazon Cognito Authentication for Kibana</a>.',
  },
)

export type CognitoOptions = Static<typeof CognitoOptionsSchema>

export const KmsKeyIdSchema = Type.String({ ref: 'KmsKeyId', minLength: 1, maxLength: 500 })

export type KmsKeyId = Static<typeof KmsKeyIdSchema>

export const EncryptionAtRestOptionsSchema = Type.Object(
  {
    Enabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Specifies the option to enable Encryption At Rest.' }),
      ]),
    ),
    KmsKeyId: Type.Optional(
      Type.Intersect([
        KmsKeyIdSchema,
        Type.Any({ description: ' Specifies the KMS Key ID for Encryption At Rest options.' }),
      ]),
    ),
  },
  { ref: 'EncryptionAtRestOptions', description: 'Specifies the Encryption At Rest Options.' },
)

export type EncryptionAtRestOptions = Static<typeof EncryptionAtRestOptionsSchema>

export const NodeToNodeEncryptionOptionsSchema = Type.Object(
  {
    Enabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Specify true to enable node-to-node encryption.' }),
      ]),
    ),
  },
  {
    ref: 'NodeToNodeEncryptionOptions',
    description: 'Specifies the node-to-node encryption options.',
  },
)

export type NodeToNodeEncryptionOptions = Static<typeof NodeToNodeEncryptionOptionsSchema>

export const AdvancedOptionsSchema = Type.Record(Type.String(), StringSchema, {
  ref: 'AdvancedOptions',
  description:
    '<p> Exposes select native Elasticsearch configuration values from <code>elasticsearch.yml</code>. Currently, the following advanced options are available:</p> <ul> <li>Option to allow references to indices in an HTTP request body. Must be <code>false</code> when configuring access to individual sub-resources. By default, the value is <code>true</code>. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-advanced-options" target="_blank">Configuration Advanced Options</a> for more information.</li> <li>Option to specify the percentage of heap space that is allocated to field data. By default, this setting is unbounded.</li> </ul> <p>For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-advanced-options">Configuring Advanced Options</a>.</p>',
})

export type AdvancedOptions = Static<typeof AdvancedOptionsSchema>

export const CloudWatchLogsLogGroupArnSchema = Type.String({
  ref: 'CloudWatchLogsLogGroupArn',
  description: 'ARN of the Cloudwatch log group to which log needs to be published.',
})

export type CloudWatchLogsLogGroupArn = Static<typeof CloudWatchLogsLogGroupArnSchema>

export const LogPublishingOptionSchema = Type.Object(
  {
    CloudWatchLogsLogGroupArn: Type.Optional(CloudWatchLogsLogGroupArnSchema),
    Enabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: ' Specifies whether given log publishing option is enabled or not.',
        }),
      ]),
    ),
  },
  {
    ref: 'LogPublishingOption',
    description:
      'Log Publishing option that is set for given domain. <br/>Attributes and their details: <ul> <li>CloudWatchLogsLogGroupArn: ARN of the Cloudwatch log group to which log needs to be published.</li> <li>Enabled: Whether the log publishing for given log type is enabled or not</li> </ul> ',
  },
)

export type LogPublishingOption = Static<typeof LogPublishingOptionSchema>

export const LogPublishingOptionsSchema = Type.Record(Type.String(), LogPublishingOptionSchema, {
  ref: 'LogPublishingOptions',
})

export type LogPublishingOptions = Static<typeof LogPublishingOptionsSchema>

export const TLSSecurityPolicySchema = Type.Union(
  [Type.Literal('Policy-Min-TLS-1-0-2019-07'), Type.Literal('Policy-Min-TLS-1-2-2019-07')],
  { ref: 'TLSSecurityPolicy' },
)

export type TLSSecurityPolicy = Static<typeof TLSSecurityPolicySchema>

export const DomainNameFqdnSchema = Type.String({
  ref: 'DomainNameFqdn',
  pattern: '^(((?!-)[A-Za-z0-9-]{0,62}[A-Za-z0-9])\\.)+((?!-)[A-Za-z0-9-]{1,62}[A-Za-z0-9])$',
  minLength: 1,
  maxLength: 255,
})

export type DomainNameFqdn = Static<typeof DomainNameFqdnSchema>

export const DomainEndpointOptionsSchema = Type.Object(
  {
    EnforceHTTPS: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specify if only HTTPS endpoint should be enabled for the Elasticsearch domain.',
        }),
      ]),
    ),
    TLSSecurityPolicy: Type.Optional(
      Type.Intersect([
        TLSSecurityPolicySchema,
        Type.Any({
          description:
            'Specify the TLS security policy that needs to be applied to the HTTPS endpoint of Elasticsearch domain. <br/> It can be one of the following values: <ul> <li><b>Policy-Min-TLS-1-0-2019-07: </b> TLS security policy which supports TLSv1.0 and higher.</li> <li><b>Policy-Min-TLS-1-2-2019-07: </b> TLS security policy which supports only TLSv1.2</li> </ul> ',
        }),
      ]),
    ),
    CustomEndpointEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Specify if custom endpoint should be enabled for the Elasticsearch domain.',
        }),
      ]),
    ),
    CustomEndpoint: Type.Optional(
      Type.Intersect([
        DomainNameFqdnSchema,
        Type.Any({ description: 'Specify the fully qualified domain for your custom endpoint.' }),
      ]),
    ),
    CustomEndpointCertificateArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({ description: 'Specify ACM certificate ARN for your custom endpoint.' }),
      ]),
    ),
  },
  {
    ref: 'DomainEndpointOptions',
    description: 'Options to configure endpoint for the Elasticsearch domain.',
  },
)

export type DomainEndpointOptions = Static<typeof DomainEndpointOptionsSchema>

export const SAMLMetadataSchema = Type.String({
  ref: 'SAMLMetadata',
  minLength: 1,
  maxLength: 1048576,
})

export type SAMLMetadata = Static<typeof SAMLMetadataSchema>

export const SAMLEntityIdSchema = Type.String({ ref: 'SAMLEntityId', minLength: 8, maxLength: 512 })

export type SAMLEntityId = Static<typeof SAMLEntityIdSchema>

export const SAMLIdpSchema = Type.Object(
  {
    MetadataContent: Type.Intersect([
      SAMLMetadataSchema,
      Type.Any({ description: 'The Metadata of the SAML application in xml format.' }),
    ]),
    EntityId: Type.Intersect([
      SAMLEntityIdSchema,
      Type.Any({
        description: 'The unique Entity ID of the application in SAML Identity Provider.',
      }),
    ]),
  },
  { ref: 'SAMLIdp', description: "Specifies the SAML Identity Provider's information." },
)

export type SAMLIdp = Static<typeof SAMLIdpSchema>

export const SAMLOptionsOutputSchema = Type.Object(
  {
    Enabled: Type.Optional(
      Type.Intersect([BooleanSchema, Type.Any({ description: 'True if SAML is enabled.' })]),
    ),
    Idp: Type.Optional(
      Type.Intersect([
        SAMLIdpSchema,
        Type.Any({ description: "Describes the SAML Identity Provider's information." }),
      ]),
    ),
    SubjectKey: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The key used for matching the SAML Subject attribute.' }),
      ]),
    ),
    RolesKey: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The key used for matching the SAML Roles attribute.' }),
      ]),
    ),
    SessionTimeoutMinutes: Type.Optional(
      Type.Intersect([
        IntegerClassSchema,
        Type.Any({
          description: 'The duration, in minutes, after which a user session becomes inactive.',
        }),
      ]),
    ),
  },
  {
    ref: 'SAMLOptionsOutput',
    description: 'Describes the SAML application configured for the domain.',
  },
)

export type SAMLOptionsOutput = Static<typeof SAMLOptionsOutputSchema>

export const DisableTimestampSchema = Type.String({ ref: 'DisableTimestamp', format: 'date-time' })

export type DisableTimestamp = Static<typeof DisableTimestampSchema>

export const AdvancedSecurityOptionsSchema = Type.Object(
  {
    Enabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'True if advanced security is enabled.' }),
      ]),
    ),
    InternalUserDatabaseEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'True if the internal user database is enabled.' }),
      ]),
    ),
    SAMLOptions: Type.Optional(
      Type.Intersect([
        SAMLOptionsOutputSchema,
        Type.Any({ description: 'Describes the SAML application configured for a domain.' }),
      ]),
    ),
    AnonymousAuthDisableDate: Type.Optional(
      Type.Intersect([
        DisableTimestampSchema,
        Type.Any({
          description: 'Specifies the Anonymous Auth Disable Date when Anonymous Auth is enabled.',
        }),
      ]),
    ),
    AnonymousAuthEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'True if Anonymous auth is enabled. Anonymous auth can be enabled only when AdvancedSecurity is enabled on existing domains.',
        }),
      ]),
    ),
  },
  {
    ref: 'AdvancedSecurityOptions',
    description:
      'Specifies the advanced security configuration: whether advanced security is enabled, whether the internal database option is enabled.',
  },
)

export type AdvancedSecurityOptions = Static<typeof AdvancedSecurityOptionsSchema>

export const AutoTuneStateSchema = Type.Union(
  [
    Type.Literal('ENABLED'),
    Type.Literal('DISABLED'),
    Type.Literal('ENABLE_IN_PROGRESS'),
    Type.Literal('DISABLE_IN_PROGRESS'),
    Type.Literal('DISABLED_AND_ROLLBACK_SCHEDULED'),
    Type.Literal('DISABLED_AND_ROLLBACK_IN_PROGRESS'),
    Type.Literal('DISABLED_AND_ROLLBACK_COMPLETE'),
    Type.Literal('DISABLED_AND_ROLLBACK_ERROR'),
    Type.Literal('ERROR'),
  ],
  {
    ref: 'AutoTuneState',
    description:
      'Specifies the Auto-Tune state for the Elasticsearch domain. For valid states see the <a href="https://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/auto-tune.html" target="_blank">Developer Guide</a>.',
  },
)

export type AutoTuneState = Static<typeof AutoTuneStateSchema>

export const AutoTuneOptionsOutputSchema = Type.Object(
  {
    State: Type.Optional(
      Type.Intersect([
        AutoTuneStateSchema,
        Type.Any({
          description: 'Specifies the <code>AutoTuneState</code> for the Elasticsearch domain.',
        }),
      ]),
    ),
    ErrorMessage: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'Specifies the error message while enabling or disabling the Auto-Tune.',
        }),
      ]),
    ),
  },
  {
    ref: 'AutoTuneOptionsOutput',
    description:
      'Specifies the Auto-Tune options: the Auto-Tune desired state for the domain and list of maintenance schedules.',
  },
)

export type AutoTuneOptionsOutput = Static<typeof AutoTuneOptionsOutputSchema>

export const GUIDSchema = Type.String({
  ref: 'GUID',
  pattern: '\\p{XDigit}{8}-\\p{XDigit}{4}-\\p{XDigit}{4}-\\p{XDigit}{4}-\\p{XDigit}{12}',
})

export type GUID = Static<typeof GUIDSchema>

export const MessageSchema = Type.String({ ref: 'Message', minLength: 0, maxLength: 1024 })

export type Message = Static<typeof MessageSchema>

export const ChangeProgressDetailsSchema = Type.Object(
  {
    ChangeId: Type.Optional(
      Type.Intersect([
        GUIDSchema,
        Type.Any({
          description:
            'The unique change identifier associated with a specific domain configuration change.',
        }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([
        MessageSchema,
        Type.Any({
          description:
            'Contains an optional message associated with the domain configuration change.',
        }),
      ]),
    ),
  },
  {
    ref: 'ChangeProgressDetails',
    description: 'Specifies change details of the domain configuration change.',
  },
)

export type ChangeProgressDetails = Static<typeof ChangeProgressDetailsSchema>

export const ElasticsearchDomainStatusSchema = Type.Object(
  {
    DomainId: Type.Intersect([
      DomainIdSchema,
      Type.Any({ description: 'The unique identifier for the specified Elasticsearch domain.' }),
    ]),
    DomainName: Type.Intersect([
      DomainNameSchema,
      Type.Any({
        description:
          'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
      }),
    ]),
    ARN: Type.Intersect([
      ARNSchema,
      Type.Any({
        description:
          'The Amazon resource name (ARN) of an Elasticsearch domain. See <a href="http://docs.aws.amazon.com/IAM/latest/UserGuide/index.html?Using_Identifiers.html" target="_blank">Identifiers for IAM Entities</a> in <i>Using AWS Identity and Access Management</i> for more information.',
      }),
    ]),
    Created: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'The domain creation status. <code>True</code> if the creation of an Elasticsearch domain is complete. <code>False</code> if domain creation is still in progress.',
        }),
      ]),
    ),
    Deleted: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'The domain deletion status. <code>True</code> if a delete request has been received for the domain but resource cleanup is still in progress. <code>False</code> if the domain has not been deleted. Once domain deletion is complete, the status of the domain is no longer returned.',
        }),
      ]),
    ),
    Endpoint: Type.Optional(
      Type.Intersect([
        ServiceUrlSchema,
        Type.Any({
          description:
            'The Elasticsearch domain endpoint that you use to submit index and search requests.',
        }),
      ]),
    ),
    Endpoints: Type.Optional(
      Type.Intersect([
        EndpointsMapSchema,
        Type.Any({
          description:
            "Map containing the Elasticsearch domain endpoints used to submit index and search requests. Example <code>key, value</code>: <code>'vpc','vpc-endpoint-h2dsd34efgyghrtguk5gt6j2foh4.us-east-1.es.amazonaws.com'</code>.",
        }),
      ]),
    ),
    Processing: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'The status of the Elasticsearch domain configuration. <code>True</code> if Amazon Elasticsearch Service is processing configuration changes. <code>False</code> if the configuration is active.',
        }),
      ]),
    ),
    UpgradeProcessing: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'The status of an Elasticsearch domain version upgrade. <code>True</code> if Amazon Elasticsearch Service is undergoing a version upgrade. <code>False</code> if the configuration is active.',
        }),
      ]),
    ),
    ElasticsearchVersion: Type.Optional(ElasticsearchVersionStringSchema),
    ElasticsearchClusterConfig: Type.Intersect([
      ElasticsearchClusterConfigSchema,
      Type.Any({ description: 'The type and number of instances in the domain cluster.' }),
    ]),
    EBSOptions: Type.Optional(
      Type.Intersect([
        EBSOptionsSchema,
        Type.Any({
          description:
            'The <code>EBSOptions</code> for the specified domain. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-ebs" target="_blank">Configuring EBS-based Storage</a> for more information.',
        }),
      ]),
    ),
    AccessPolicies: Type.Optional(
      Type.Intersect([
        PolicyDocumentSchema,
        Type.Any({ description: ' IAM access policy as a JSON-formatted string.' }),
      ]),
    ),
    SnapshotOptions: Type.Optional(
      Type.Intersect([
        SnapshotOptionsSchema,
        Type.Any({ description: 'Specifies the status of the <code>SnapshotOptions</code>' }),
      ]),
    ),
    VPCOptions: Type.Optional(
      Type.Intersect([
        VPCDerivedInfoSchema,
        Type.Any({
          description:
            'The <code>VPCOptions</code> for the specified domain. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-vpc.html" target="_blank">VPC Endpoints for Amazon Elasticsearch Service Domains</a>.',
        }),
      ]),
    ),
    CognitoOptions: Type.Optional(
      Type.Intersect([
        CognitoOptionsSchema,
        Type.Any({
          description:
            'The <code>CognitoOptions</code> for the specified domain. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-cognito-auth.html" target="_blank">Amazon Cognito Authentication for Kibana</a>.',
        }),
      ]),
    ),
    EncryptionAtRestOptions: Type.Optional(
      Type.Intersect([
        EncryptionAtRestOptionsSchema,
        Type.Any({
          description: ' Specifies the status of the <code>EncryptionAtRestOptions</code>.',
        }),
      ]),
    ),
    NodeToNodeEncryptionOptions: Type.Optional(
      Type.Intersect([
        NodeToNodeEncryptionOptionsSchema,
        Type.Any({
          description: 'Specifies the status of the <code>NodeToNodeEncryptionOptions</code>.',
        }),
      ]),
    ),
    AdvancedOptions: Type.Optional(
      Type.Intersect([
        AdvancedOptionsSchema,
        Type.Any({ description: 'Specifies the status of the <code>AdvancedOptions</code>' }),
      ]),
    ),
    LogPublishingOptions: Type.Optional(
      Type.Intersect([
        LogPublishingOptionsSchema,
        Type.Any({ description: 'Log publishing options for the given domain.' }),
      ]),
    ),
    ServiceSoftwareOptions: Type.Optional(
      Type.Intersect([
        ServiceSoftwareOptionsSchema,
        Type.Any({
          description: "The current status of the Elasticsearch domain's service software.",
        }),
      ]),
    ),
    DomainEndpointOptions: Type.Optional(
      Type.Intersect([
        DomainEndpointOptionsSchema,
        Type.Any({
          description: "The current status of the Elasticsearch domain's endpoint options.",
        }),
      ]),
    ),
    AdvancedSecurityOptions: Type.Optional(
      Type.Intersect([
        AdvancedSecurityOptionsSchema,
        Type.Any({
          description:
            "The current status of the Elasticsearch domain's advanced security options.",
        }),
      ]),
    ),
    AutoTuneOptions: Type.Optional(
      Type.Intersect([
        AutoTuneOptionsOutputSchema,
        Type.Any({
          description: "The current status of the Elasticsearch domain's Auto-Tune options.",
        }),
      ]),
    ),
    ChangeProgressDetails: Type.Optional(
      Type.Intersect([
        ChangeProgressDetailsSchema,
        Type.Any({ description: 'Specifies change details of the domain configuration change.' }),
      ]),
    ),
  },
  {
    ref: 'ElasticsearchDomainStatus',
    description: 'The current status of an Elasticsearch domain.',
  },
)

export type ElasticsearchDomainStatus = Static<typeof ElasticsearchDomainStatusSchema>

export const CreateElasticsearchDomainResponseSchema = Type.Object(
  {
    DomainStatus: Type.Optional(
      Type.Intersect([
        ElasticsearchDomainStatusSchema,
        Type.Any({ description: 'The status of the newly created Elasticsearch domain. ' }),
      ]),
    ),
  },
  {
    ref: 'CreateElasticsearchDomainResponse',
    description:
      'The result of a <code>CreateElasticsearchDomain</code> operation. Contains the status of the newly created Elasticsearch domain.',
  },
)

export type CreateElasticsearchDomainResponse = Static<
  typeof CreateElasticsearchDomainResponseSchema
>

export const UsernameSchema = Type.String({ ref: 'Username', minLength: 1 })

export type Username = Static<typeof UsernameSchema>

export const PasswordSchema = Type.String({ ref: 'Password', minLength: 8 })

export type Password = Static<typeof PasswordSchema>

export const MasterUserOptionsSchema = Type.Object(
  {
    MasterUserARN: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({ description: 'ARN for the master user (if IAM is enabled).' }),
      ]),
    ),
    MasterUserName: Type.Optional(
      Type.Intersect([
        UsernameSchema,
        Type.Any({
          description:
            "The master user's username, which is stored in the Amazon Elasticsearch Service domain's internal database.",
        }),
      ]),
    ),
    MasterUserPassword: Type.Optional(
      Type.Intersect([
        PasswordSchema,
        Type.Any({
          description:
            "The master user's password, which is stored in the Amazon Elasticsearch Service domain's internal database.",
        }),
      ]),
    ),
  },
  {
    ref: 'MasterUserOptions',
    description: 'Credentials for the master user: username and password, ARN, or both.',
  },
)

export type MasterUserOptions = Static<typeof MasterUserOptionsSchema>

export const BackendRoleSchema = Type.String({ ref: 'BackendRole', minLength: 1, maxLength: 256 })

export type BackendRole = Static<typeof BackendRoleSchema>

export const SAMLOptionsInputSchema = Type.Object(
  {
    Enabled: Type.Optional(
      Type.Intersect([BooleanSchema, Type.Any({ description: 'True if SAML is enabled.' })]),
    ),
    Idp: Type.Optional(
      Type.Intersect([
        SAMLIdpSchema,
        Type.Any({ description: "Specifies the SAML Identity Provider's information." }),
      ]),
    ),
    MasterUserName: Type.Optional(
      Type.Intersect([
        UsernameSchema,
        Type.Any({
          description:
            "The SAML master username, which is stored in the Amazon Elasticsearch Service domain's internal database.",
        }),
      ]),
    ),
    MasterBackendRole: Type.Optional(
      Type.Intersect([
        BackendRoleSchema,
        Type.Any({ description: 'The backend role to which the SAML master user is mapped to.' }),
      ]),
    ),
    SubjectKey: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The key to use for matching the SAML Subject attribute.' }),
      ]),
    ),
    RolesKey: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The key to use for matching the SAML Roles attribute.' }),
      ]),
    ),
    SessionTimeoutMinutes: Type.Optional(
      Type.Intersect([
        IntegerClassSchema,
        Type.Any({
          description:
            'The duration, in minutes, after which a user session becomes inactive. Acceptable values are between 1 and 1440, and the default value is 60.',
        }),
      ]),
    ),
  },
  {
    ref: 'SAMLOptionsInput',
    description: 'Specifies the SAML application configuration for the domain.',
  },
)

export type SAMLOptionsInput = Static<typeof SAMLOptionsInputSchema>

export const AutoTuneDesiredStateSchema = Type.Union(
  [Type.Literal('ENABLED'), Type.Literal('DISABLED')],
  {
    ref: 'AutoTuneDesiredState',
    description: 'Specifies the Auto-Tune desired state. Valid values are ENABLED, DISABLED.',
  },
)

export type AutoTuneDesiredState = Static<typeof AutoTuneDesiredStateSchema>

export const StartAtSchema = Type.String({ ref: 'StartAt', format: 'date-time' })

export type StartAt = Static<typeof StartAtSchema>

export const DurationValueSchema = Type.Integer({
  ref: 'DurationValue',
  minimum: 1,
  maximum: 24,
  description:
    ' Integer to specify the value of a maintenance schedule duration. See the <a href="https://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/auto-tune.html" target="_blank">Developer Guide</a> for more information.',
})

export type DurationValue = Static<typeof DurationValueSchema>

export const TimeUnitSchema = Type.Literal('HOURS', {
  ref: 'TimeUnit',
  description:
    'Specifies the unit of a maintenance schedule duration. Valid value is HOUR. See the <a href="https://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/auto-tune.html" target="_blank">Developer Guide</a> for more information.',
})

export type TimeUnit = Static<typeof TimeUnitSchema>

export const DurationSchema = Type.Object(
  {
    Value: Type.Optional(
      Type.Intersect([
        DurationValueSchema,
        Type.Any({
          description:
            ' Integer to specify the value of a maintenance schedule duration. See the <a href="https://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/auto-tune.html" target="_blank">Developer Guide</a> for more information.',
        }),
      ]),
    ),
    Unit: Type.Optional(
      Type.Intersect([
        TimeUnitSchema,
        Type.Any({
          description:
            'Specifies the unit of a maintenance schedule duration. Valid value is HOURS. See the <a href="https://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/auto-tune.html" target="_blank">Developer Guide</a> for more information.',
        }),
      ]),
    ),
  },
  {
    ref: 'Duration',
    description:
      'Specifies maintenance schedule duration: duration value and duration unit. See the <a href="https://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/auto-tune.html" target="_blank">Developer Guide</a> for more information.',
  },
)

export type Duration = Static<typeof DurationSchema>

export const AutoTuneMaintenanceScheduleSchema = Type.Object(
  {
    StartAt: Type.Optional(
      Type.Intersect([
        StartAtSchema,
        Type.Any({
          description: 'Specifies timestamp at which Auto-Tune maintenance schedule start. ',
        }),
      ]),
    ),
    Duration: Type.Optional(
      Type.Intersect([
        DurationSchema,
        Type.Any({
          description:
            'Specifies maintenance schedule duration: duration value and duration unit. See the <a href="https://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/auto-tune.html" target="_blank">Developer Guide</a> for more information.',
        }),
      ]),
    ),
    CronExpressionForRecurrence: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Specifies cron expression for a recurring maintenance schedule. See the <a href="https://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/auto-tune.html" target="_blank">Developer Guide</a> for more information.',
        }),
      ]),
    ),
  },
  {
    ref: 'AutoTuneMaintenanceSchedule',
    description:
      'Specifies Auto-Tune maitenance schedule. See the <a href="https://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/auto-tune.html" target="_blank">Developer Guide</a> for more information.',
  },
)

export type AutoTuneMaintenanceSchedule = Static<typeof AutoTuneMaintenanceScheduleSchema>

export const AutoTuneMaintenanceScheduleListSchema = Type.Array(AutoTuneMaintenanceScheduleSchema, {
  ref: 'AutoTuneMaintenanceScheduleList',
  maxItems: 100,
})

export type AutoTuneMaintenanceScheduleList = Static<typeof AutoTuneMaintenanceScheduleListSchema>

export const InvalidTypeExceptionSchema = Type.Any({ ref: 'InvalidTypeException' })

export type InvalidTypeException = Static<typeof InvalidTypeExceptionSchema>

export const ResourceAlreadyExistsExceptionSchema = Type.Any({
  ref: 'ResourceAlreadyExistsException',
})

export type ResourceAlreadyExistsException = Static<typeof ResourceAlreadyExistsExceptionSchema>

export const ConnectionAliasSchema = Type.String({ ref: 'ConnectionAlias', maxLength: 20 })

export type ConnectionAlias = Static<typeof ConnectionAliasSchema>

export const OutboundCrossClusterSearchConnectionStatusCodeSchema = Type.Union(
  [
    Type.Literal('PENDING_ACCEPTANCE'),
    Type.Literal('VALIDATING'),
    Type.Literal('VALIDATION_FAILED'),
    Type.Literal('PROVISIONING'),
    Type.Literal('ACTIVE'),
    Type.Literal('REJECTED'),
    Type.Literal('DELETING'),
    Type.Literal('DELETED'),
  ],
  { ref: 'OutboundCrossClusterSearchConnectionStatusCode' },
)

export type OutboundCrossClusterSearchConnectionStatusCode = Static<
  typeof OutboundCrossClusterSearchConnectionStatusCodeSchema
>

export const OutboundCrossClusterSearchConnectionStatusSchema = Type.Object(
  {
    StatusCode: Type.Optional(
      Type.Intersect([
        OutboundCrossClusterSearchConnectionStatusCodeSchema,
        Type.Any({
          description:
            '<p>The state code for outbound connection. This can be one of the following:</p> <ul> <li>VALIDATING: The outbound connection request is being validated.</li> <li>VALIDATION_FAILED: Validation failed for the connection request.</li> <li>PENDING_ACCEPTANCE: Outbound connection request is validated and is not yet accepted by destination domain owner.</li> <li>PROVISIONING: Outbound connection request is in process.</li> <li>ACTIVE: Outbound connection is active and ready to use.</li> <li>REJECTED: Outbound connection request is rejected by destination domain owner.</li> <li>DELETING: Outbound connection deletion is in progress.</li> <li>DELETED: Outbound connection is deleted and cannot be used further.</li> </ul>',
        }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([
        CrossClusterSearchConnectionStatusMessageSchema,
        Type.Any({
          description: 'Specifies verbose information for the outbound connection status.',
        }),
      ]),
    ),
  },
  {
    ref: 'OutboundCrossClusterSearchConnectionStatus',
    description: 'Specifies the connection status of an outbound cross-cluster search connection.',
  },
)

export type OutboundCrossClusterSearchConnectionStatus = Static<
  typeof OutboundCrossClusterSearchConnectionStatusSchema
>

export const CreateOutboundCrossClusterSearchConnectionResponseSchema = Type.Object(
  {
    SourceDomainInfo: Type.Optional(
      Type.Intersect([
        DomainInformationSchema,
        Type.Any({
          description:
            'Specifies the <code><a>DomainInformation</a></code> for the source Elasticsearch domain.',
        }),
      ]),
    ),
    DestinationDomainInfo: Type.Optional(
      Type.Intersect([
        DomainInformationSchema,
        Type.Any({
          description:
            'Specifies the <code><a>DomainInformation</a></code> for the destination Elasticsearch domain.',
        }),
      ]),
    ),
    ConnectionAlias: Type.Optional(
      Type.Intersect([
        ConnectionAliasSchema,
        Type.Any({
          description:
            'Specifies the connection alias provided during the create connection request.',
        }),
      ]),
    ),
    ConnectionStatus: Type.Optional(
      Type.Intersect([
        OutboundCrossClusterSearchConnectionStatusSchema,
        Type.Any({
          description:
            'Specifies the <code><a>OutboundCrossClusterSearchConnectionStatus</a></code> for the newly created connection.',
        }),
      ]),
    ),
    CrossClusterSearchConnectionId: Type.Optional(
      Type.Intersect([
        CrossClusterSearchConnectionIdSchema,
        Type.Any({
          description:
            'Unique id for the created outbound connection, which is used for subsequent operations on connection.',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateOutboundCrossClusterSearchConnectionResponse',
    description:
      'The result of a <code><a>CreateOutboundCrossClusterSearchConnection</a></code> request. Contains the details of the newly created cross-cluster search connection.',
  },
)

export type CreateOutboundCrossClusterSearchConnectionResponse = Static<
  typeof CreateOutboundCrossClusterSearchConnectionResponseSchema
>

export const PackageDescriptionSchema = Type.String({ ref: 'PackageDescription', maxLength: 1024 })

export type PackageDescription = Static<typeof PackageDescriptionSchema>

export const PackageStatusSchema = Type.Union(
  [
    Type.Literal('COPYING'),
    Type.Literal('COPY_FAILED'),
    Type.Literal('VALIDATING'),
    Type.Literal('VALIDATION_FAILED'),
    Type.Literal('AVAILABLE'),
    Type.Literal('DELETING'),
    Type.Literal('DELETED'),
    Type.Literal('DELETE_FAILED'),
  ],
  { ref: 'PackageStatus' },
)

export type PackageStatus = Static<typeof PackageStatusSchema>

export const CreatedAtSchema = Type.String({ ref: 'CreatedAt', format: 'date-time' })

export type CreatedAt = Static<typeof CreatedAtSchema>

export const PackageDetailsSchema = Type.Object(
  {
    PackageID: Type.Optional(
      Type.Intersect([PackageIDSchema, Type.Any({ description: 'Internal ID of the package.' })]),
    ),
    PackageName: Type.Optional(
      Type.Intersect([
        PackageNameSchema,
        Type.Any({ description: 'User specified name of the package.' }),
      ]),
    ),
    PackageType: Type.Optional(
      Type.Intersect([
        PackageTypeSchema,
        Type.Any({ description: 'Currently supports only TXT-DICTIONARY.' }),
      ]),
    ),
    PackageDescription: Type.Optional(
      Type.Intersect([
        PackageDescriptionSchema,
        Type.Any({ description: 'User-specified description of the package.' }),
      ]),
    ),
    PackageStatus: Type.Optional(
      Type.Intersect([
        PackageStatusSchema,
        Type.Any({
          description:
            'Current state of the package. Values are COPYING/COPY_FAILED/AVAILABLE/DELETING/DELETE_FAILED',
        }),
      ]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        CreatedAtSchema,
        Type.Any({ description: 'Timestamp which tells creation date of the package.' }),
      ]),
    ),
    LastUpdatedAt: Type.Optional(LastUpdatedSchema),
    AvailablePackageVersion: Type.Optional(PackageVersionSchema),
    ErrorDetails: Type.Optional(
      Type.Intersect([
        ErrorDetailsSchema,
        Type.Any({
          description:
            'Additional information if the package is in an error state. Null otherwise.',
        }),
      ]),
    ),
  },
  { ref: 'PackageDetails', description: 'Basic information about a package.' },
)

export type PackageDetails = Static<typeof PackageDetailsSchema>

export const CreatePackageResponseSchema = Type.Object(
  {
    PackageDetails: Type.Optional(
      Type.Intersect([
        PackageDetailsSchema,
        Type.Any({ description: 'Information about the package <code>PackageDetails</code>.' }),
      ]),
    ),
  },
  {
    ref: 'CreatePackageResponse',
    description:
      ' Container for response returned by <code> <a>CreatePackage</a> </code> operation. ',
  },
)

export type CreatePackageResponse = Static<typeof CreatePackageResponseSchema>

export const S3BucketNameSchema = Type.String({ ref: 'S3BucketName', minLength: 3, maxLength: 63 })

export type S3BucketName = Static<typeof S3BucketNameSchema>

export const S3KeySchema = Type.String({ ref: 'S3Key' })

export type S3Key = Static<typeof S3KeySchema>

export const VpcEndpointIdSchema = Type.String({
  ref: 'VpcEndpointId',
  pattern: '^aos-[a-zA-Z0-9]*$',
  minLength: 5,
  maxLength: 256,
})

export type VpcEndpointId = Static<typeof VpcEndpointIdSchema>

export const AWSAccountSchema = Type.String({ ref: 'AWSAccount', pattern: '^[0-9]+$' })

export type AWSAccount = Static<typeof AWSAccountSchema>

export const DomainArnSchema = Type.String({
  ref: 'DomainArn',
  pattern: 'arn:aws[a-z\\-]*:[a-z]+:[a-z0-9\\-]+:[0-9]+:domain\\/[a-z0-9\\-]+',
  minLength: 1,
  maxLength: 512,
})

export type DomainArn = Static<typeof DomainArnSchema>

export const VpcEndpointStatusSchema = Type.Union(
  [
    Type.Literal('CREATING'),
    Type.Literal('CREATE_FAILED'),
    Type.Literal('ACTIVE'),
    Type.Literal('UPDATING'),
    Type.Literal('UPDATE_FAILED'),
    Type.Literal('DELETING'),
    Type.Literal('DELETE_FAILED'),
  ],
  {
    ref: 'VpcEndpointStatus',
    description:
      'Specifies the current status of the VPC endpoint: <ul> <li>CREATING: Indicates that the VPC endpoint is currently being created.</li> <li>CREATE_FAILED: Indicates that the VPC endpoint creation failed.</li> <li>ACTIVE: Indicates that the VPC endpoint is currently active.</li> <li>UPDATING: Indicates that the VPC endpoint is currently being updated.</li> <li>UPDATE_FAILED: Indicates that the VPC endpoint update failed.</li> <li>DELETING: Indicates that the VPC endpoint is currently being deleted.</li> <li>DELETE_FAILED: Indicates that the VPC endpoint deletion failed.</li> </ul> ',
  },
)

export type VpcEndpointStatus = Static<typeof VpcEndpointStatusSchema>

export const EndpointSchema = Type.String({ ref: 'Endpoint', pattern: '^[A-Za-z0-9\\-\\.]+$' })

export type Endpoint = Static<typeof EndpointSchema>

export const VpcEndpointSchema = Type.Object(
  {
    VpcEndpointId: Type.Optional(
      Type.Intersect([
        VpcEndpointIdSchema,
        Type.Any({ description: 'The unique identifier of the endpoint.' }),
      ]),
    ),
    VpcEndpointOwner: Type.Optional(
      Type.Intersect([AWSAccountSchema, Type.Any({ description: 'The creator of the endpoint.' })]),
    ),
    DomainArn: Type.Optional(
      Type.Intersect([
        DomainArnSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the domain associated with the endpoint.',
        }),
      ]),
    ),
    VpcOptions: Type.Optional(
      Type.Intersect([
        VPCDerivedInfoSchema,
        Type.Any({
          description:
            'Options to specify the subnets and security groups for an Amazon OpenSearch Service VPC endpoint.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        VpcEndpointStatusSchema,
        Type.Any({ description: 'The current status of the endpoint.' }),
      ]),
    ),
    Endpoint: Type.Optional(
      Type.Intersect([
        EndpointSchema,
        Type.Any({ description: 'The connection endpoint ID for connecting to the domain.' }),
      ]),
    ),
  },
  {
    ref: 'VpcEndpoint',
    description:
      'The connection endpoint for connecting to an Amazon OpenSearch Service domain through a proxy.',
  },
)

export type VpcEndpoint = Static<typeof VpcEndpointSchema>

export const CreateVpcEndpointResponseSchema = Type.Object(
  {
    VpcEndpoint: Type.Intersect([
      VpcEndpointSchema,
      Type.Any({ description: 'Information about the newly created VPC endpoint.' }),
    ]),
  },
  {
    ref: 'CreateVpcEndpointResponse',
    description:
      'Container for response parameters to the <code><a>CreateVpcEndpoint</a></code> operation. Contains the configuration and status of the VPC Endpoint being created.',
  },
)

export type CreateVpcEndpointResponse = Static<typeof CreateVpcEndpointResponseSchema>

export const DeleteElasticsearchDomainResponseSchema = Type.Object(
  {
    DomainStatus: Type.Optional(
      Type.Intersect([
        ElasticsearchDomainStatusSchema,
        Type.Any({ description: 'The status of the Elasticsearch domain being deleted.' }),
      ]),
    ),
  },
  {
    ref: 'DeleteElasticsearchDomainResponse',
    description:
      'The result of a <code>DeleteElasticsearchDomain</code> request. Contains the status of the pending deletion, or no status if the domain and all of its resources have been deleted.',
  },
)

export type DeleteElasticsearchDomainResponse = Static<
  typeof DeleteElasticsearchDomainResponseSchema
>

export const DeleteInboundCrossClusterSearchConnectionResponseSchema = Type.Object(
  {
    CrossClusterSearchConnection: Type.Optional(
      Type.Intersect([
        InboundCrossClusterSearchConnectionSchema,
        Type.Any({
          description:
            'Specifies the <code><a>InboundCrossClusterSearchConnection</a></code> of deleted inbound connection. ',
        }),
      ]),
    ),
  },
  {
    ref: 'DeleteInboundCrossClusterSearchConnectionResponse',
    description:
      'The result of a <code><a>DeleteInboundCrossClusterSearchConnection</a></code> operation. Contains details of deleted inbound connection.',
  },
)

export type DeleteInboundCrossClusterSearchConnectionResponse = Static<
  typeof DeleteInboundCrossClusterSearchConnectionResponseSchema
>

export const OutboundCrossClusterSearchConnectionSchema = Type.Object(
  {
    SourceDomainInfo: Type.Optional(
      Type.Intersect([
        DomainInformationSchema,
        Type.Any({
          description:
            'Specifies the <code><a>DomainInformation</a></code> for the source Elasticsearch domain.',
        }),
      ]),
    ),
    DestinationDomainInfo: Type.Optional(
      Type.Intersect([
        DomainInformationSchema,
        Type.Any({
          description:
            'Specifies the <code><a>DomainInformation</a></code> for the destination Elasticsearch domain.',
        }),
      ]),
    ),
    CrossClusterSearchConnectionId: Type.Optional(
      Type.Intersect([
        CrossClusterSearchConnectionIdSchema,
        Type.Any({
          description:
            'Specifies the connection id for the outbound cross-cluster search connection.',
        }),
      ]),
    ),
    ConnectionAlias: Type.Optional(
      Type.Intersect([
        ConnectionAliasSchema,
        Type.Any({
          description:
            'Specifies the connection alias for the outbound cross-cluster search connection.',
        }),
      ]),
    ),
    ConnectionStatus: Type.Optional(
      Type.Intersect([
        OutboundCrossClusterSearchConnectionStatusSchema,
        Type.Any({
          description:
            'Specifies the <code><a>OutboundCrossClusterSearchConnectionStatus</a></code> for the outbound connection.',
        }),
      ]),
    ),
  },
  {
    ref: 'OutboundCrossClusterSearchConnection',
    description: 'Specifies details of an outbound connection.',
  },
)

export type OutboundCrossClusterSearchConnection = Static<
  typeof OutboundCrossClusterSearchConnectionSchema
>

export const DeleteOutboundCrossClusterSearchConnectionResponseSchema = Type.Object(
  {
    CrossClusterSearchConnection: Type.Optional(
      Type.Intersect([
        OutboundCrossClusterSearchConnectionSchema,
        Type.Any({
          description:
            'Specifies the <code><a>OutboundCrossClusterSearchConnection</a></code> of deleted outbound connection. ',
        }),
      ]),
    ),
  },
  {
    ref: 'DeleteOutboundCrossClusterSearchConnectionResponse',
    description:
      'The result of a <code><a>DeleteOutboundCrossClusterSearchConnection</a></code> operation. Contains details of deleted outbound connection.',
  },
)

export type DeleteOutboundCrossClusterSearchConnectionResponse = Static<
  typeof DeleteOutboundCrossClusterSearchConnectionResponseSchema
>

export const DeletePackageResponseSchema = Type.Object(
  {
    PackageDetails: Type.Optional(
      Type.Intersect([
        PackageDetailsSchema,
        Type.Any({ description: '<code>PackageDetails</code>' }),
      ]),
    ),
  },
  {
    ref: 'DeletePackageResponse',
    description:
      ' Container for response parameters to <code> <a>DeletePackage</a> </code> operation. ',
  },
)

export type DeletePackageResponse = Static<typeof DeletePackageResponseSchema>

export const VpcEndpointSummarySchema = Type.Object(
  {
    VpcEndpointId: Type.Optional(
      Type.Intersect([
        VpcEndpointIdSchema,
        Type.Any({ description: 'The unique identifier of the endpoint.' }),
      ]),
    ),
    VpcEndpointOwner: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The creator of the endpoint.' })]),
    ),
    DomainArn: Type.Optional(
      Type.Intersect([
        DomainArnSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the domain associated with the endpoint.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        VpcEndpointStatusSchema,
        Type.Any({ description: 'The current status of the endpoint.' }),
      ]),
    ),
  },
  {
    ref: 'VpcEndpointSummary',
    description: 'Summary information for an Amazon OpenSearch Service-managed VPC endpoint.',
  },
)

export type VpcEndpointSummary = Static<typeof VpcEndpointSummarySchema>

export const DeleteVpcEndpointResponseSchema = Type.Object(
  {
    VpcEndpointSummary: Type.Intersect([
      VpcEndpointSummarySchema,
      Type.Any({
        description:
          'Information about the deleted endpoint, including its current status (<code>DELETING</code> or <code>DELETE_FAILED</code>).',
      }),
    ]),
  },
  {
    ref: 'DeleteVpcEndpointResponse',
    description:
      'Container for response parameters to the <code><a>DeleteVpcEndpoint</a></code> operation. Contains the summarized detail of the VPC Endpoint being deleted.',
  },
)

export type DeleteVpcEndpointResponse = Static<typeof DeleteVpcEndpointResponseSchema>

export const AutoTuneTypeSchema = Type.Literal('SCHEDULED_ACTION', {
  ref: 'AutoTuneType',
  description: 'Specifies Auto-Tune type. Valid value is SCHEDULED_ACTION. ',
})

export type AutoTuneType = Static<typeof AutoTuneTypeSchema>

export const AutoTuneDateSchema = Type.String({
  ref: 'AutoTuneDate',
  format: 'date-time',
  description: 'Specifies timestamp for the Auto-Tune action scheduled for the domain. ',
})

export type AutoTuneDate = Static<typeof AutoTuneDateSchema>

export const ScheduledAutoTuneActionTypeSchema = Type.Union(
  [Type.Literal('JVM_HEAP_SIZE_TUNING'), Type.Literal('JVM_YOUNG_GEN_TUNING')],
  {
    ref: 'ScheduledAutoTuneActionType',
    description:
      'Specifies Auto-Tune action type. Valid values are JVM_HEAP_SIZE_TUNING and JVM_YOUNG_GEN_TUNING. ',
  },
)

export type ScheduledAutoTuneActionType = Static<typeof ScheduledAutoTuneActionTypeSchema>

export const ScheduledAutoTuneDescriptionSchema = Type.String({
  ref: 'ScheduledAutoTuneDescription',
  description: 'Specifies Auto-Tune action description. ',
})

export type ScheduledAutoTuneDescription = Static<typeof ScheduledAutoTuneDescriptionSchema>

export const ScheduledAutoTuneSeverityTypeSchema = Type.Union(
  [Type.Literal('LOW'), Type.Literal('MEDIUM'), Type.Literal('HIGH')],
  {
    ref: 'ScheduledAutoTuneSeverityType',
    description: 'Specifies Auto-Tune action severity. Valid values are LOW, MEDIUM and HIGH. ',
  },
)

export type ScheduledAutoTuneSeverityType = Static<typeof ScheduledAutoTuneSeverityTypeSchema>

export const ScheduledAutoTuneDetailsSchema = Type.Object(
  {
    Date: Type.Optional(
      Type.Intersect([
        AutoTuneDateSchema,
        Type.Any({
          description: 'Specifies timestamp for the Auto-Tune action scheduled for the domain. ',
        }),
      ]),
    ),
    ActionType: Type.Optional(
      Type.Intersect([
        ScheduledAutoTuneActionTypeSchema,
        Type.Any({
          description:
            'Specifies Auto-Tune action type. Valid values are JVM_HEAP_SIZE_TUNING and JVM_YOUNG_GEN_TUNING. ',
        }),
      ]),
    ),
    Action: Type.Optional(
      Type.Intersect([
        ScheduledAutoTuneDescriptionSchema,
        Type.Any({ description: 'Specifies Auto-Tune action description. ' }),
      ]),
    ),
    Severity: Type.Optional(
      Type.Intersect([
        ScheduledAutoTuneSeverityTypeSchema,
        Type.Any({
          description:
            'Specifies Auto-Tune action severity. Valid values are LOW, MEDIUM and HIGH. ',
        }),
      ]),
    ),
  },
  {
    ref: 'ScheduledAutoTuneDetails',
    description:
      'Specifies details of the scheduled Auto-Tune action. See the <a href="https://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/auto-tune.html" target="_blank">Developer Guide</a> for more information. ',
  },
)

export type ScheduledAutoTuneDetails = Static<typeof ScheduledAutoTuneDetailsSchema>

export const AutoTuneDetailsSchema = Type.Object(
  { ScheduledAutoTuneDetails: Type.Optional(ScheduledAutoTuneDetailsSchema) },
  {
    ref: 'AutoTuneDetails',
    description:
      'Specifies details of the Auto-Tune action. See the <a href="https://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/auto-tune.html" target="_blank">Developer Guide</a> for more information. ',
  },
)

export type AutoTuneDetails = Static<typeof AutoTuneDetailsSchema>

export const AutoTuneSchema = Type.Object(
  {
    AutoTuneType: Type.Optional(
      Type.Intersect([
        AutoTuneTypeSchema,
        Type.Any({ description: 'Specifies Auto-Tune type. Valid value is SCHEDULED_ACTION. ' }),
      ]),
    ),
    AutoTuneDetails: Type.Optional(
      Type.Intersect([
        AutoTuneDetailsSchema,
        Type.Any({
          description:
            'Specifies details of the Auto-Tune action. See the <a href="https://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/auto-tune.html" target="_blank">Developer Guide</a> for more information. ',
        }),
      ]),
    ),
  },
  { ref: 'AutoTune', description: 'Specifies Auto-Tune type and Auto-Tune action details. ' },
)

export type AutoTune = Static<typeof AutoTuneSchema>

export const AutoTuneListSchema = Type.Array(AutoTuneSchema, { ref: 'AutoTuneList' })

export type AutoTuneList = Static<typeof AutoTuneListSchema>

export const NextTokenSchema = Type.String({
  ref: 'NextToken',
  description:
    ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
})

export type NextToken = Static<typeof NextTokenSchema>

export const DescribeDomainAutoTunesResponseSchema = Type.Object(
  {
    AutoTunes: Type.Optional(
      Type.Intersect([
        AutoTuneListSchema,
        Type.Any({
          description:
            'Specifies the list of setting adjustments that Auto-Tune has made to the domain. See the <a href="https://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/auto-tune.html" target="_blank">Developer Guide</a> for more information.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description: 'Specifies an identifier to allow retrieval of paginated results.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeDomainAutoTunesResponse',
    description:
      'The result of <code>DescribeDomainAutoTunes</code> request. See the <a href="https://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/auto-tune.html" target="_blank">Developer Guide</a> for more information. ',
  },
)

export type DescribeDomainAutoTunesResponse = Static<typeof DescribeDomainAutoTunesResponseSchema>

export const UpdateTimestampSchema = Type.String({ ref: 'UpdateTimestamp', format: 'date-time' })

export type UpdateTimestamp = Static<typeof UpdateTimestampSchema>

export const OverallChangeStatusSchema = Type.Union(
  [
    Type.Literal('PENDING'),
    Type.Literal('PROCESSING'),
    Type.Literal('COMPLETED'),
    Type.Literal('FAILED'),
  ],
  {
    ref: 'OverallChangeStatus',
    description: 'The overall status value of the domain configuration change.',
  },
)

export type OverallChangeStatus = Static<typeof OverallChangeStatusSchema>

export const TotalNumberOfStagesSchema = Type.Integer({ ref: 'TotalNumberOfStages' })

export type TotalNumberOfStages = Static<typeof TotalNumberOfStagesSchema>

export const ChangeProgressStageNameSchema = Type.String({
  ref: 'ChangeProgressStageName',
  minLength: 1,
  maxLength: 64,
})

export type ChangeProgressStageName = Static<typeof ChangeProgressStageNameSchema>

export const ChangeProgressStageStatusSchema = Type.String({
  ref: 'ChangeProgressStageStatus',
  minLength: 1,
  maxLength: 256,
})

export type ChangeProgressStageStatus = Static<typeof ChangeProgressStageStatusSchema>

export const DescriptionSchema = Type.String({ ref: 'Description' })

export type Description = Static<typeof DescriptionSchema>

export const ChangeProgressStageSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        ChangeProgressStageNameSchema,
        Type.Any({ description: 'The name of the specific progress stage.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        ChangeProgressStageStatusSchema,
        Type.Any({ description: 'The overall status of a specific progress stage.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The description of the progress stage.' }),
      ]),
    ),
    LastUpdated: Type.Optional(
      Type.Intersect([
        LastUpdatedSchema,
        Type.Any({ description: 'The last updated timestamp of the progress stage.' }),
      ]),
    ),
  },
  {
    ref: 'ChangeProgressStage',
    description: 'A progress stage details of a specific domain configuration change.',
  },
)

export type ChangeProgressStage = Static<typeof ChangeProgressStageSchema>

export const ChangeProgressStageListSchema = Type.Array(ChangeProgressStageSchema, {
  ref: 'ChangeProgressStageList',
  description: 'The list of progress stages of a specific domain configuration change.',
})

export type ChangeProgressStageList = Static<typeof ChangeProgressStageListSchema>

export const ChangeProgressStatusDetailsSchema = Type.Object(
  {
    ChangeId: Type.Optional(
      Type.Intersect([
        GUIDSchema,
        Type.Any({
          description:
            'The unique change identifier associated with a specific domain configuration change.',
        }),
      ]),
    ),
    StartTime: Type.Optional(
      Type.Intersect([
        UpdateTimestampSchema,
        Type.Any({
          description: 'The time at which the configuration change is made on the domain.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        OverallChangeStatusSchema,
        Type.Any({
          description:
            'The overall status of the domain configuration change. This field can take the following values: <code>PENDING</code>, <code>PROCESSING</code>, <code>COMPLETED</code> and <code>FAILED</code>',
        }),
      ]),
    ),
    PendingProperties: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            'The list of properties involved in the domain configuration change that are still in pending.',
        }),
      ]),
    ),
    CompletedProperties: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            'The list of properties involved in the domain configuration change that are completed.',
        }),
      ]),
    ),
    TotalNumberOfStages: Type.Optional(
      Type.Intersect([
        TotalNumberOfStagesSchema,
        Type.Any({
          description: 'The total number of stages required for the configuration change.',
        }),
      ]),
    ),
    ChangeProgressStages: Type.Optional(
      Type.Intersect([
        ChangeProgressStageListSchema,
        Type.Any({
          description:
            'The specific stages that the domain is going through to perform the configuration change.',
        }),
      ]),
    ),
  },
  {
    ref: 'ChangeProgressStatusDetails',
    description: 'The progress details of a specific domain configuration change.',
  },
)

export type ChangeProgressStatusDetails = Static<typeof ChangeProgressStatusDetailsSchema>

export const DescribeDomainChangeProgressResponseSchema = Type.Object(
  {
    ChangeProgressStatus: Type.Optional(
      Type.Intersect([
        ChangeProgressStatusDetailsSchema,
        Type.Any({
          description:
            'Progress information for the configuration change that is requested in the <code>DescribeDomainChangeProgress</code> request. ',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeDomainChangeProgressResponse',
    description:
      'The result of a <code>DescribeDomainChangeProgress</code> request. Contains the progress information of the requested domain change. ',
  },
)

export type DescribeDomainChangeProgressResponse = Static<
  typeof DescribeDomainChangeProgressResponseSchema
>

export const DescribeElasticsearchDomainResponseSchema = Type.Object(
  {
    DomainStatus: Type.Intersect([
      ElasticsearchDomainStatusSchema,
      Type.Any({ description: 'The current status of the Elasticsearch domain.' }),
    ]),
  },
  {
    ref: 'DescribeElasticsearchDomainResponse',
    description:
      'The result of a <code>DescribeElasticsearchDomain</code> request. Contains the status of the domain specified in the request.',
  },
)

export type DescribeElasticsearchDomainResponse = Static<
  typeof DescribeElasticsearchDomainResponseSchema
>

export const UIntValueSchema = Type.Integer({ ref: 'UIntValue', minimum: 0 })

export type UIntValue = Static<typeof UIntValueSchema>

export const OptionStateSchema = Type.Union(
  [Type.Literal('RequiresIndexDocuments'), Type.Literal('Processing'), Type.Literal('Active')],
  {
    ref: 'OptionState',
    description:
      '<p>The state of a requested change. One of the following:</p> <ul> <li>Processing: The request change is still in-process.</li> <li>Active: The request change is processed and deployed to the Elasticsearch domain.</li> </ul>',
  },
)

export type OptionState = Static<typeof OptionStateSchema>

export const OptionStatusSchema = Type.Object(
  {
    CreationDate: Type.Intersect([
      UpdateTimestampSchema,
      Type.Any({ description: 'Timestamp which tells the creation date for the entity.' }),
    ]),
    UpdateDate: Type.Intersect([
      UpdateTimestampSchema,
      Type.Any({ description: 'Timestamp which tells the last updated time for the entity.' }),
    ]),
    UpdateVersion: Type.Optional(
      Type.Intersect([
        UIntValueSchema,
        Type.Any({ description: 'Specifies the latest version for the entity.' }),
      ]),
    ),
    State: Type.Intersect([
      OptionStateSchema,
      Type.Any({
        description: 'Provides the <code>OptionState</code> for the Elasticsearch domain.',
      }),
    ]),
    PendingDeletion: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Indicates whether the Elasticsearch domain is being deleted.' }),
      ]),
    ),
  },
  { ref: 'OptionStatus', description: 'Provides the current status of the entity.' },
)

export type OptionStatus = Static<typeof OptionStatusSchema>

export const ElasticsearchVersionStatusSchema = Type.Object(
  {
    Options: Type.Intersect([
      ElasticsearchVersionStringSchema,
      Type.Any({
        description: ' Specifies the Elasticsearch version for the specified Elasticsearch domain.',
      }),
    ]),
    Status: Type.Intersect([
      OptionStatusSchema,
      Type.Any({
        description:
          ' Specifies the status of the Elasticsearch version options for the specified Elasticsearch domain.',
      }),
    ]),
  },
  {
    ref: 'ElasticsearchVersionStatus',
    description:
      ' Status of the Elasticsearch version options for the specified Elasticsearch domain.',
  },
)

export type ElasticsearchVersionStatus = Static<typeof ElasticsearchVersionStatusSchema>

export const ElasticsearchClusterConfigStatusSchema = Type.Object(
  {
    Options: Type.Intersect([
      ElasticsearchClusterConfigSchema,
      Type.Any({
        description: ' Specifies the cluster configuration for the specified Elasticsearch domain.',
      }),
    ]),
    Status: Type.Intersect([
      OptionStatusSchema,
      Type.Any({
        description:
          ' Specifies the status of the configuration for the specified Elasticsearch domain.',
      }),
    ]),
  },
  {
    ref: 'ElasticsearchClusterConfigStatus',
    description: ' Specifies the configuration status for the specified Elasticsearch domain.',
  },
)

export type ElasticsearchClusterConfigStatus = Static<typeof ElasticsearchClusterConfigStatusSchema>

export const EBSOptionsStatusSchema = Type.Object(
  {
    Options: Type.Intersect([
      EBSOptionsSchema,
      Type.Any({
        description: ' Specifies the EBS options for the specified Elasticsearch domain.',
      }),
    ]),
    Status: Type.Intersect([
      OptionStatusSchema,
      Type.Any({
        description:
          ' Specifies the status of the EBS options for the specified Elasticsearch domain.',
      }),
    ]),
  },
  {
    ref: 'EBSOptionsStatus',
    description: ' Status of the EBS options for the specified Elasticsearch domain.',
  },
)

export type EBSOptionsStatus = Static<typeof EBSOptionsStatusSchema>

export const AccessPoliciesStatusSchema = Type.Object(
  {
    Options: Type.Intersect([
      PolicyDocumentSchema,
      Type.Any({
        description:
          'The access policy configured for the Elasticsearch domain. Access policies may be resource-based, IP-based, or IAM-based. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-access-policies" target="_blank"> Configuring Access Policies</a>for more information.',
      }),
    ]),
    Status: Type.Intersect([
      OptionStatusSchema,
      Type.Any({
        description:
          "The status of the access policy for the Elasticsearch domain. See <code>OptionStatus</code> for the status information that's included. ",
      }),
    ]),
  },
  {
    ref: 'AccessPoliciesStatus',
    description:
      "The configured access rules for the domain's document and search endpoints, and the current status of those rules.",
  },
)

export type AccessPoliciesStatus = Static<typeof AccessPoliciesStatusSchema>

export const SnapshotOptionsStatusSchema = Type.Object(
  {
    Options: Type.Intersect([
      SnapshotOptionsSchema,
      Type.Any({
        description: 'Specifies the daily snapshot options specified for the Elasticsearch domain.',
      }),
    ]),
    Status: Type.Intersect([
      OptionStatusSchema,
      Type.Any({ description: 'Specifies the status of a daily automated snapshot.' }),
    ]),
  },
  { ref: 'SnapshotOptionsStatus', description: 'Status of a daily automated snapshot.' },
)

export type SnapshotOptionsStatus = Static<typeof SnapshotOptionsStatusSchema>

export const VPCDerivedInfoStatusSchema = Type.Object(
  {
    Options: Type.Intersect([
      VPCDerivedInfoSchema,
      Type.Any({
        description: ' Specifies the VPC options for the specified Elasticsearch domain.',
      }),
    ]),
    Status: Type.Intersect([
      OptionStatusSchema,
      Type.Any({
        description:
          ' Specifies the status of the VPC options for the specified Elasticsearch domain.',
      }),
    ]),
  },
  {
    ref: 'VPCDerivedInfoStatus',
    description: ' Status of the VPC options for the specified Elasticsearch domain.',
  },
)

export type VPCDerivedInfoStatus = Static<typeof VPCDerivedInfoStatusSchema>

export const CognitoOptionsStatusSchema = Type.Object(
  {
    Options: Type.Intersect([
      CognitoOptionsSchema,
      Type.Any({
        description: 'Specifies the Cognito options for the specified Elasticsearch domain.',
      }),
    ]),
    Status: Type.Intersect([
      OptionStatusSchema,
      Type.Any({
        description:
          'Specifies the status of the Cognito options for the specified Elasticsearch domain.',
      }),
    ]),
  },
  {
    ref: 'CognitoOptionsStatus',
    description: 'Status of the Cognito options for the specified Elasticsearch domain.',
  },
)

export type CognitoOptionsStatus = Static<typeof CognitoOptionsStatusSchema>

export const EncryptionAtRestOptionsStatusSchema = Type.Object(
  {
    Options: Type.Intersect([
      EncryptionAtRestOptionsSchema,
      Type.Any({
        description:
          ' Specifies the Encryption At Rest options for the specified Elasticsearch domain.',
      }),
    ]),
    Status: Type.Intersect([
      OptionStatusSchema,
      Type.Any({
        description:
          ' Specifies the status of the Encryption At Rest options for the specified Elasticsearch domain.',
      }),
    ]),
  },
  {
    ref: 'EncryptionAtRestOptionsStatus',
    description:
      ' Status of the Encryption At Rest options for the specified Elasticsearch domain.',
  },
)

export type EncryptionAtRestOptionsStatus = Static<typeof EncryptionAtRestOptionsStatusSchema>

export const NodeToNodeEncryptionOptionsStatusSchema = Type.Object(
  {
    Options: Type.Intersect([
      NodeToNodeEncryptionOptionsSchema,
      Type.Any({
        description:
          'Specifies the node-to-node encryption options for the specified Elasticsearch domain.',
      }),
    ]),
    Status: Type.Intersect([
      OptionStatusSchema,
      Type.Any({
        description:
          'Specifies the status of the node-to-node encryption options for the specified Elasticsearch domain.',
      }),
    ]),
  },
  {
    ref: 'NodeToNodeEncryptionOptionsStatus',
    description:
      'Status of the node-to-node encryption options for the specified Elasticsearch domain.',
  },
)

export type NodeToNodeEncryptionOptionsStatus = Static<
  typeof NodeToNodeEncryptionOptionsStatusSchema
>

export const AdvancedOptionsStatusSchema = Type.Object(
  {
    Options: Type.Intersect([
      AdvancedOptionsSchema,
      Type.Any({
        description:
          ' Specifies the status of advanced options for the specified Elasticsearch domain.',
      }),
    ]),
    Status: Type.Intersect([
      OptionStatusSchema,
      Type.Any({
        description:
          ' Specifies the status of <code>OptionStatus</code> for advanced options for the specified Elasticsearch domain.',
      }),
    ]),
  },
  {
    ref: 'AdvancedOptionsStatus',
    description:
      '<p> Status of the advanced options for the specified Elasticsearch domain. Currently, the following advanced options are available:</p> <ul> <li>Option to allow references to indices in an HTTP request body. Must be <code>false</code> when configuring access to individual sub-resources. By default, the value is <code>true</code>. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-advanced-options" target="_blank">Configuration Advanced Options</a> for more information.</li> <li>Option to specify the percentage of heap space that is allocated to field data. By default, this setting is unbounded.</li> </ul> <p>For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-advanced-options">Configuring Advanced Options</a>.</p>',
  },
)

export type AdvancedOptionsStatus = Static<typeof AdvancedOptionsStatusSchema>

export const LogPublishingOptionsStatusSchema = Type.Object(
  {
    Options: Type.Optional(
      Type.Intersect([
        LogPublishingOptionsSchema,
        Type.Any({
          description: 'The log publishing options configured for the Elasticsearch domain.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        OptionStatusSchema,
        Type.Any({
          description:
            "The status of the log publishing options for the Elasticsearch domain. See <code>OptionStatus</code> for the status information that's included. ",
        }),
      ]),
    ),
  },
  {
    ref: 'LogPublishingOptionsStatus',
    description: 'The configured log publishing options for the domain and their current status.',
  },
)

export type LogPublishingOptionsStatus = Static<typeof LogPublishingOptionsStatusSchema>

export const DomainEndpointOptionsStatusSchema = Type.Object(
  {
    Options: Type.Intersect([
      DomainEndpointOptionsSchema,
      Type.Any({ description: 'Options to configure endpoint for the Elasticsearch domain.' }),
    ]),
    Status: Type.Intersect([
      OptionStatusSchema,
      Type.Any({
        description:
          "The status of the endpoint options for the Elasticsearch domain. See <code>OptionStatus</code> for the status information that's included. ",
      }),
    ]),
  },
  {
    ref: 'DomainEndpointOptionsStatus',
    description: 'The configured endpoint options for the domain and their current status.',
  },
)

export type DomainEndpointOptionsStatus = Static<typeof DomainEndpointOptionsStatusSchema>

export const AdvancedSecurityOptionsStatusSchema = Type.Object(
  {
    Options: Type.Intersect([
      AdvancedSecurityOptionsSchema,
      Type.Any({
        description: ' Specifies advanced security options for the specified Elasticsearch domain.',
      }),
    ]),
    Status: Type.Intersect([
      OptionStatusSchema,
      Type.Any({
        description:
          ' Status of the advanced security options for the specified Elasticsearch domain.',
      }),
    ]),
  },
  {
    ref: 'AdvancedSecurityOptionsStatus',
    description:
      ' Specifies the status of advanced security options for the specified Elasticsearch domain.',
  },
)

export type AdvancedSecurityOptionsStatus = Static<typeof AdvancedSecurityOptionsStatusSchema>

export const RollbackOnDisableSchema = Type.Union(
  [Type.Literal('NO_ROLLBACK'), Type.Literal('DEFAULT_ROLLBACK')],
  {
    ref: 'RollbackOnDisable',
    description:
      'Specifies the rollback state while disabling Auto-Tune for the domain. Valid values are NO_ROLLBACK, DEFAULT_ROLLBACK.',
  },
)

export type RollbackOnDisable = Static<typeof RollbackOnDisableSchema>

export const AutoTuneOptionsSchema = Type.Object(
  {
    DesiredState: Type.Optional(
      Type.Intersect([
        AutoTuneDesiredStateSchema,
        Type.Any({
          description:
            'Specifies the Auto-Tune desired state. Valid values are ENABLED, DISABLED. ',
        }),
      ]),
    ),
    RollbackOnDisable: Type.Optional(
      Type.Intersect([
        RollbackOnDisableSchema,
        Type.Any({
          description:
            'Specifies the rollback state while disabling Auto-Tune for the domain. Valid values are NO_ROLLBACK, DEFAULT_ROLLBACK. ',
        }),
      ]),
    ),
    MaintenanceSchedules: Type.Optional(
      Type.Intersect([
        AutoTuneMaintenanceScheduleListSchema,
        Type.Any({
          description:
            'Specifies list of maitenance schedules. See the <a href="https://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/auto-tune.html" target="_blank">Developer Guide</a> for more information.',
        }),
      ]),
    ),
  },
  {
    ref: 'AutoTuneOptions',
    description:
      'Specifies the Auto-Tune options: the Auto-Tune desired state for the domain, rollback state when disabling Auto-Tune options and list of maintenance schedules.',
  },
)

export type AutoTuneOptions = Static<typeof AutoTuneOptionsSchema>

export const AutoTuneStatusSchema = Type.Object(
  {
    CreationDate: Type.Intersect([
      UpdateTimestampSchema,
      Type.Any({ description: 'Timestamp which tells Auto-Tune options creation date .' }),
    ]),
    UpdateDate: Type.Intersect([
      UpdateTimestampSchema,
      Type.Any({ description: 'Timestamp which tells Auto-Tune options last updated time.' }),
    ]),
    UpdateVersion: Type.Optional(
      Type.Intersect([
        UIntValueSchema,
        Type.Any({ description: 'Specifies the Auto-Tune options latest version.' }),
      ]),
    ),
    State: Type.Intersect([
      AutoTuneStateSchema,
      Type.Any({
        description: 'Specifies the <code>AutoTuneState</code> for the Elasticsearch domain.',
      }),
    ]),
    ErrorMessage: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Specifies the error message while enabling or disabling the Auto-Tune options.',
        }),
      ]),
    ),
    PendingDeletion: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Indicates whether the Elasticsearch domain is being deleted.' }),
      ]),
    ),
  },
  { ref: 'AutoTuneStatus', description: 'Provides the current status of the Auto-Tune options. ' },
)

export type AutoTuneStatus = Static<typeof AutoTuneStatusSchema>

export const AutoTuneOptionsStatusSchema = Type.Object(
  {
    Options: Type.Optional(
      Type.Intersect([
        AutoTuneOptionsSchema,
        Type.Any({
          description: ' Specifies Auto-Tune options for the specified Elasticsearch domain.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        AutoTuneStatusSchema,
        Type.Any({
          description:
            ' Specifies Status of the Auto-Tune options for the specified Elasticsearch domain.',
        }),
      ]),
    ),
  },
  {
    ref: 'AutoTuneOptionsStatus',
    description:
      ' Specifies the status of Auto-Tune options for the specified Elasticsearch domain.',
  },
)

export type AutoTuneOptionsStatus = Static<typeof AutoTuneOptionsStatusSchema>

export const ElasticsearchDomainConfigSchema = Type.Object(
  {
    ElasticsearchVersion: Type.Optional(
      Type.Intersect([
        ElasticsearchVersionStatusSchema,
        Type.Any({
          description: 'String of format X.Y to specify version for the Elasticsearch domain.',
        }),
      ]),
    ),
    ElasticsearchClusterConfig: Type.Optional(
      Type.Intersect([
        ElasticsearchClusterConfigStatusSchema,
        Type.Any({
          description:
            'Specifies the <code>ElasticsearchClusterConfig</code> for the Elasticsearch domain.',
        }),
      ]),
    ),
    EBSOptions: Type.Optional(
      Type.Intersect([
        EBSOptionsStatusSchema,
        Type.Any({
          description: 'Specifies the <code>EBSOptions</code> for the Elasticsearch domain.',
        }),
      ]),
    ),
    AccessPolicies: Type.Optional(
      Type.Intersect([
        AccessPoliciesStatusSchema,
        Type.Any({ description: 'IAM access policy as a JSON-formatted string.' }),
      ]),
    ),
    SnapshotOptions: Type.Optional(
      Type.Intersect([
        SnapshotOptionsStatusSchema,
        Type.Any({
          description: 'Specifies the <code>SnapshotOptions</code> for the Elasticsearch domain.',
        }),
      ]),
    ),
    VPCOptions: Type.Optional(
      Type.Intersect([
        VPCDerivedInfoStatusSchema,
        Type.Any({
          description:
            'The <code>VPCOptions</code> for the specified domain. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-vpc.html" target="_blank">VPC Endpoints for Amazon Elasticsearch Service Domains</a>.',
        }),
      ]),
    ),
    CognitoOptions: Type.Optional(
      Type.Intersect([
        CognitoOptionsStatusSchema,
        Type.Any({
          description:
            'The <code>CognitoOptions</code> for the specified domain. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-cognito-auth.html" target="_blank">Amazon Cognito Authentication for Kibana</a>.',
        }),
      ]),
    ),
    EncryptionAtRestOptions: Type.Optional(
      Type.Intersect([
        EncryptionAtRestOptionsStatusSchema,
        Type.Any({
          description:
            'Specifies the <code>EncryptionAtRestOptions</code> for the Elasticsearch domain.',
        }),
      ]),
    ),
    NodeToNodeEncryptionOptions: Type.Optional(
      Type.Intersect([
        NodeToNodeEncryptionOptionsStatusSchema,
        Type.Any({
          description:
            'Specifies the <code>NodeToNodeEncryptionOptions</code> for the Elasticsearch domain.',
        }),
      ]),
    ),
    AdvancedOptions: Type.Optional(
      Type.Intersect([
        AdvancedOptionsStatusSchema,
        Type.Any({
          description:
            'Specifies the <code>AdvancedOptions</code> for the domain. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-advanced-options" target="_blank">Configuring Advanced Options</a> for more information.',
        }),
      ]),
    ),
    LogPublishingOptions: Type.Optional(
      Type.Intersect([
        LogPublishingOptionsStatusSchema,
        Type.Any({ description: 'Log publishing options for the given domain.' }),
      ]),
    ),
    DomainEndpointOptions: Type.Optional(
      Type.Intersect([
        DomainEndpointOptionsStatusSchema,
        Type.Any({
          description:
            'Specifies the <code>DomainEndpointOptions</code> for the Elasticsearch domain.',
        }),
      ]),
    ),
    AdvancedSecurityOptions: Type.Optional(
      Type.Intersect([
        AdvancedSecurityOptionsStatusSchema,
        Type.Any({
          description: 'Specifies <code>AdvancedSecurityOptions</code> for the domain. ',
        }),
      ]),
    ),
    AutoTuneOptions: Type.Optional(
      Type.Intersect([
        AutoTuneOptionsStatusSchema,
        Type.Any({ description: 'Specifies <code>AutoTuneOptions</code> for the domain. ' }),
      ]),
    ),
    ChangeProgressDetails: Type.Optional(
      Type.Intersect([
        ChangeProgressDetailsSchema,
        Type.Any({ description: 'Specifies change details of the domain configuration change.' }),
      ]),
    ),
  },
  {
    ref: 'ElasticsearchDomainConfig',
    description: 'The configuration of an Elasticsearch domain.',
  },
)

export type ElasticsearchDomainConfig = Static<typeof ElasticsearchDomainConfigSchema>

export const DescribeElasticsearchDomainConfigResponseSchema = Type.Object(
  {
    DomainConfig: Type.Intersect([
      ElasticsearchDomainConfigSchema,
      Type.Any({
        description:
          'The configuration information of the domain requested in the <code>DescribeElasticsearchDomainConfig</code> request.',
      }),
    ]),
  },
  {
    ref: 'DescribeElasticsearchDomainConfigResponse',
    description:
      'The result of a <code>DescribeElasticsearchDomainConfig</code> request. Contains the configuration information of the requested domain.',
  },
)

export type DescribeElasticsearchDomainConfigResponse = Static<
  typeof DescribeElasticsearchDomainConfigResponseSchema
>

export const ElasticsearchDomainStatusListSchema = Type.Array(ElasticsearchDomainStatusSchema, {
  ref: 'ElasticsearchDomainStatusList',
  description: 'A list that contains the status of each requested Elasticsearch domain.',
})

export type ElasticsearchDomainStatusList = Static<typeof ElasticsearchDomainStatusListSchema>

export const DescribeElasticsearchDomainsResponseSchema = Type.Object(
  {
    DomainStatusList: Type.Intersect([
      ElasticsearchDomainStatusListSchema,
      Type.Any({
        description:
          'The status of the domains requested in the <code>DescribeElasticsearchDomains</code> request.',
      }),
    ]),
  },
  {
    ref: 'DescribeElasticsearchDomainsResponse',
    description:
      'The result of a <code>DescribeElasticsearchDomains</code> request. Contains the status of the specified domains or all domains owned by the account.',
  },
)

export type DescribeElasticsearchDomainsResponse = Static<
  typeof DescribeElasticsearchDomainsResponseSchema
>

export const StorageTypeNameSchema = Type.String({
  ref: 'StorageTypeName',
  description:
    ' Type of the storage. List of available storage options: <ol> <li>instance</li> Inbuilt storage available for the given Instance <li>ebs</li> Elastic block storage that would be attached to the given Instance </ol> ',
})

export type StorageTypeName = Static<typeof StorageTypeNameSchema>

export const StorageSubTypeNameSchema = Type.String({
  ref: 'StorageSubTypeName',
  description:
    ' SubType of the given storage type. List of available sub-storage options: For "instance" storageType we wont have any storageSubType, in case of "ebs" storageType we will have following valid storageSubTypes <ol> <li>standard</li> <li>gp2</li> <li>gp3</li> <li>io1</li> </ol> Refer <code><a>VolumeType</a></code> for more information regarding above EBS storage options. ',
})

export type StorageSubTypeName = Static<typeof StorageSubTypeNameSchema>

export const LimitNameSchema = Type.String({ ref: 'LimitName' })

export type LimitName = Static<typeof LimitNameSchema>

export const LimitValueSchema = Type.String({ ref: 'LimitValue' })

export type LimitValue = Static<typeof LimitValueSchema>

export const LimitValueListSchema = Type.Array(LimitValueSchema, { ref: 'LimitValueList' })

export type LimitValueList = Static<typeof LimitValueListSchema>

export const StorageTypeLimitSchema = Type.Object(
  {
    LimitName: Type.Optional(
      Type.Intersect([
        LimitNameSchema,
        Type.Any({
          description:
            ' Name of storage limits that are applicable for given storage type. If <code> <a>StorageType</a> </code> is ebs, following storage options are applicable <ol> <li>MinimumVolumeSize</li> Minimum amount of volume size that is applicable for given storage type.It can be empty if it is not applicable. <li>MaximumVolumeSize</li> Maximum amount of volume size that is applicable for given storage type.It can be empty if it is not applicable. <li>MaximumIops</li> Maximum amount of Iops that is applicable for given storage type.It can be empty if it is not applicable. <li>MinimumIops</li> Minimum amount of Iops that is applicable for given storage type.It can be empty if it is not applicable. <li>MaximumThroughput</li> Maximum amount of Throughput that is applicable for given storage type.It can be empty if it is not applicable. <li>MinimumThroughput</li> Minimum amount of Throughput that is applicable for given storage type.It can be empty if it is not applicable. </ol> ',
        }),
      ]),
    ),
    LimitValues: Type.Optional(
      Type.Intersect([
        LimitValueListSchema,
        Type.Any({
          description: ' Values for the <code> <a>StorageTypeLimit$LimitName</a> </code> . ',
        }),
      ]),
    ),
  },
  { ref: 'StorageTypeLimit', description: 'Limits that are applicable for given storage type. ' },
)

export type StorageTypeLimit = Static<typeof StorageTypeLimitSchema>

export const StorageTypeLimitListSchema = Type.Array(StorageTypeLimitSchema, {
  ref: 'StorageTypeLimitList',
})

export type StorageTypeLimitList = Static<typeof StorageTypeLimitListSchema>

export const StorageTypeSchema = Type.Object(
  {
    StorageTypeName: Type.Optional(StorageTypeNameSchema),
    StorageSubTypeName: Type.Optional(StorageSubTypeNameSchema),
    StorageTypeLimits: Type.Optional(
      Type.Intersect([
        StorageTypeLimitListSchema,
        Type.Any({ description: 'List of limits that are applicable for given storage type. ' }),
      ]),
    ),
  },
  {
    ref: 'StorageType',
    description:
      'StorageTypes represents the list of storage related types and their attributes that are available for given InstanceType. ',
  },
)

export type StorageType = Static<typeof StorageTypeSchema>

export const StorageTypeListSchema = Type.Array(StorageTypeSchema, { ref: 'StorageTypeList' })

export type StorageTypeList = Static<typeof StorageTypeListSchema>

export const MinimumInstanceCountSchema = Type.Integer({
  ref: 'MinimumInstanceCount',
  description: ' Minimum number of Instances that can be instantiated for given InstanceType. ',
})

export type MinimumInstanceCount = Static<typeof MinimumInstanceCountSchema>

export const MaximumInstanceCountSchema = Type.Integer({
  ref: 'MaximumInstanceCount',
  description: ' Maximum number of Instances that can be instantiated for given InstanceType. ',
})

export type MaximumInstanceCount = Static<typeof MaximumInstanceCountSchema>

export const InstanceCountLimitsSchema = Type.Object(
  {
    MinimumInstanceCount: Type.Optional(MinimumInstanceCountSchema),
    MaximumInstanceCount: Type.Optional(MaximumInstanceCountSchema),
  },
  {
    ref: 'InstanceCountLimits',
    description:
      ' InstanceCountLimits represents the limits on number of instances that be created in Amazon Elasticsearch for given InstanceType. ',
  },
)

export type InstanceCountLimits = Static<typeof InstanceCountLimitsSchema>

export const InstanceLimitsSchema = Type.Object(
  { InstanceCountLimits: Type.Optional(InstanceCountLimitsSchema) },
  {
    ref: 'InstanceLimits',
    description:
      'InstanceLimits represents the list of instance related attributes that are available for given InstanceType. ',
  },
)

export type InstanceLimits = Static<typeof InstanceLimitsSchema>

export const AdditionalLimitSchema = Type.Object(
  {
    LimitName: Type.Optional(
      Type.Intersect([
        LimitNameSchema,
        Type.Any({
          description:
            " Name of Additional Limit is specific to a given InstanceType and for each of it's <code> <a>InstanceRole</a> </code> etc. <br/> Attributes and their details: <br/> <ul> <li>MaximumNumberOfDataNodesSupported</li> This attribute will be present in Master node only to specify how much data nodes upto which given <code> <a>ESPartitionInstanceType</a> </code> can support as master node. <li>MaximumNumberOfDataNodesWithoutMasterNode</li> This attribute will be present in Data node only to specify how much data nodes of given <code> <a>ESPartitionInstanceType</a> </code> upto which you don't need any master nodes to govern them. </ul> ",
        }),
      ]),
    ),
    LimitValues: Type.Optional(
      Type.Intersect([
        LimitValueListSchema,
        Type.Any({
          description: ' Value for given <code> <a>AdditionalLimit$LimitName</a> </code> . ',
        }),
      ]),
    ),
  },
  {
    ref: 'AdditionalLimit',
    description:
      " List of limits that are specific to a given InstanceType and for each of it's <code> <a>InstanceRole</a> </code> . ",
  },
)

export type AdditionalLimit = Static<typeof AdditionalLimitSchema>

export const AdditionalLimitListSchema = Type.Array(AdditionalLimitSchema, {
  ref: 'AdditionalLimitList',
})

export type AdditionalLimitList = Static<typeof AdditionalLimitListSchema>

export const LimitsSchema = Type.Object(
  {
    StorageTypes: Type.Optional(
      Type.Intersect([
        StorageTypeListSchema,
        Type.Any({
          description:
            'StorageType represents the list of storage related types and attributes that are available for given InstanceType. ',
        }),
      ]),
    ),
    InstanceLimits: Type.Optional(InstanceLimitsSchema),
    AdditionalLimits: Type.Optional(
      Type.Intersect([
        AdditionalLimitListSchema,
        Type.Any({
          description:
            " List of additional limits that are specific to a given InstanceType and for each of it's <code> <a>InstanceRole</a> </code> . ",
        }),
      ]),
    ),
  },
  {
    ref: 'Limits',
    description:
      " Limits for given InstanceType and for each of it's role. <br/> Limits contains following <code> <a>StorageTypes,</a> </code> <code> <a>InstanceLimits</a> </code> and <code> <a>AdditionalLimits</a> </code> ",
  },
)

export type Limits = Static<typeof LimitsSchema>

export const LimitsByRoleSchema = Type.Record(Type.String(), LimitsSchema, {
  ref: 'LimitsByRole',
  description:
    ' Map of Role of the Instance and Limits that are applicable. Role performed by given Instance in Elasticsearch can be one of the following: <ul> <li>data: If the given InstanceType is used as data node</li> <li>master: If the given InstanceType is used as master node</li> <li>ultra_warm: If the given InstanceType is used as warm node</li> </ul> ',
})

export type LimitsByRole = Static<typeof LimitsByRoleSchema>

export const DescribeElasticsearchInstanceTypeLimitsResponseSchema = Type.Object(
  { LimitsByRole: Type.Optional(LimitsByRoleSchema) },
  {
    ref: 'DescribeElasticsearchInstanceTypeLimitsResponse',
    description:
      ' Container for the parameters received from <code> <a>DescribeElasticsearchInstanceTypeLimits</a> </code> operation. ',
  },
)

export type DescribeElasticsearchInstanceTypeLimitsResponse = Static<
  typeof DescribeElasticsearchInstanceTypeLimitsResponseSchema
>

export const InboundCrossClusterSearchConnectionsSchema = Type.Array(
  InboundCrossClusterSearchConnectionSchema,
  { ref: 'InboundCrossClusterSearchConnections' },
)

export type InboundCrossClusterSearchConnections = Static<
  typeof InboundCrossClusterSearchConnectionsSchema
>

export const DescribeInboundCrossClusterSearchConnectionsResponseSchema = Type.Object(
  {
    CrossClusterSearchConnections: Type.Optional(
      Type.Intersect([
        InboundCrossClusterSearchConnectionsSchema,
        Type.Any({
          description:
            'Consists of list of <code><a>InboundCrossClusterSearchConnection</a></code> matching the specified filter criteria.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If more results are available and NextToken is present, make the next request to the same API with the received NextToken to paginate the remaining results. ',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeInboundCrossClusterSearchConnectionsResponse',
    description:
      'The result of a <code><a>DescribeInboundCrossClusterSearchConnections</a></code> request. Contains the list of connections matching the filter criteria.',
  },
)

export type DescribeInboundCrossClusterSearchConnectionsResponse = Static<
  typeof DescribeInboundCrossClusterSearchConnectionsResponseSchema
>

export const NonEmptyStringSchema = Type.String({ ref: 'NonEmptyString', minLength: 1 })

export type NonEmptyString = Static<typeof NonEmptyStringSchema>

export const ValueStringListSchema = Type.Array(NonEmptyStringSchema, {
  ref: 'ValueStringList',
  minItems: 1,
})

export type ValueStringList = Static<typeof ValueStringListSchema>

export const FilterSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: ' Specifies the name of the filter. ' }),
      ]),
    ),
    Values: Type.Optional(
      Type.Intersect([
        ValueStringListSchema,
        Type.Any({ description: ' Contains one or more values for the filter. ' }),
      ]),
    ),
  },
  {
    ref: 'Filter',
    description:
      ' A filter used to limit results when describing inbound or outbound cross-cluster search connections. Multiple values can be specified per filter. A cross-cluster search connection must match at least one of the specified values for it to be returned from an operation. ',
  },
)

export type Filter = Static<typeof FilterSchema>

export const InvalidPaginationTokenExceptionSchema = Type.Any({
  ref: 'InvalidPaginationTokenException',
})

export type InvalidPaginationTokenException = Static<typeof InvalidPaginationTokenExceptionSchema>

export const OutboundCrossClusterSearchConnectionsSchema = Type.Array(
  OutboundCrossClusterSearchConnectionSchema,
  { ref: 'OutboundCrossClusterSearchConnections' },
)

export type OutboundCrossClusterSearchConnections = Static<
  typeof OutboundCrossClusterSearchConnectionsSchema
>

export const DescribeOutboundCrossClusterSearchConnectionsResponseSchema = Type.Object(
  {
    CrossClusterSearchConnections: Type.Optional(
      Type.Intersect([
        OutboundCrossClusterSearchConnectionsSchema,
        Type.Any({
          description:
            'Consists of list of <code><a>OutboundCrossClusterSearchConnection</a></code> matching the specified filter criteria.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If more results are available and NextToken is present, make the next request to the same API with the received NextToken to paginate the remaining results. ',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeOutboundCrossClusterSearchConnectionsResponse',
    description:
      'The result of a <code><a>DescribeOutboundCrossClusterSearchConnections</a></code> request. Contains the list of connections matching the filter criteria.',
  },
)

export type DescribeOutboundCrossClusterSearchConnectionsResponse = Static<
  typeof DescribeOutboundCrossClusterSearchConnectionsResponseSchema
>

export const PackageDetailsListSchema = Type.Array(PackageDetailsSchema, {
  ref: 'PackageDetailsList',
})

export type PackageDetailsList = Static<typeof PackageDetailsListSchema>

export const DescribePackagesResponseSchema = Type.Object(
  {
    PackageDetailsList: Type.Optional(
      Type.Intersect([
        PackageDetailsListSchema,
        Type.Any({ description: 'List of <code>PackageDetails</code> objects.' }),
      ]),
    ),
    NextToken: Type.Optional(StringSchema),
  },
  {
    ref: 'DescribePackagesResponse',
    description:
      ' Container for response returned by <code> <a>DescribePackages</a> </code> operation. ',
  },
)

export type DescribePackagesResponse = Static<typeof DescribePackagesResponseSchema>

export const DescribePackagesFilterNameSchema = Type.Union(
  [Type.Literal('PackageID'), Type.Literal('PackageName'), Type.Literal('PackageStatus')],
  { ref: 'DescribePackagesFilterName' },
)

export type DescribePackagesFilterName = Static<typeof DescribePackagesFilterNameSchema>

export const DescribePackagesFilterValueSchema = Type.String({
  ref: 'DescribePackagesFilterValue',
  pattern: '^[0-9a-zA-Z\\*\\.\\\\/\\?-]*$',
})

export type DescribePackagesFilterValue = Static<typeof DescribePackagesFilterValueSchema>

export const DescribePackagesFilterValuesSchema = Type.Array(DescribePackagesFilterValueSchema, {
  ref: 'DescribePackagesFilterValues',
})

export type DescribePackagesFilterValues = Static<typeof DescribePackagesFilterValuesSchema>

export const DescribePackagesFilterSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        DescribePackagesFilterNameSchema,
        Type.Any({ description: 'Any field from <code>PackageDetails</code>.' }),
      ]),
    ),
    Value: Type.Optional(
      Type.Intersect([
        DescribePackagesFilterValuesSchema,
        Type.Any({ description: 'A list of values for the specified field.' }),
      ]),
    ),
  },
  {
    ref: 'DescribePackagesFilter',
    description: 'Filter to apply in <code>DescribePackage</code> response.',
  },
)

export type DescribePackagesFilter = Static<typeof DescribePackagesFilterSchema>

export const IntegerSchema = Type.Integer({ ref: 'Integer' })

export type Integer = Static<typeof IntegerSchema>

export const DoubleSchema = Type.Number({ ref: 'Double' })

export type Double = Static<typeof DoubleSchema>

export const ReservedElasticsearchInstancePaymentOptionSchema = Type.Union(
  [Type.Literal('ALL_UPFRONT'), Type.Literal('PARTIAL_UPFRONT'), Type.Literal('NO_UPFRONT')],
  { ref: 'ReservedElasticsearchInstancePaymentOption' },
)

export type ReservedElasticsearchInstancePaymentOption = Static<
  typeof ReservedElasticsearchInstancePaymentOptionSchema
>

export const RecurringChargeSchema = Type.Object(
  {
    RecurringChargeAmount: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({ description: 'The monetary amount of the recurring charge.' }),
      ]),
    ),
    RecurringChargeFrequency: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The frequency of the recurring charge.' }),
      ]),
    ),
  },
  {
    ref: 'RecurringCharge',
    description:
      'Contains the specific price and frequency of a recurring charges for a reserved Elasticsearch instance, or for a reserved Elasticsearch instance offering.',
  },
)

export type RecurringCharge = Static<typeof RecurringChargeSchema>

export const RecurringChargeListSchema = Type.Array(RecurringChargeSchema, {
  ref: 'RecurringChargeList',
})

export type RecurringChargeList = Static<typeof RecurringChargeListSchema>

export const ReservedElasticsearchInstanceOfferingSchema = Type.Object(
  {
    ReservedElasticsearchInstanceOfferingId: Type.Optional(
      Type.Intersect([
        GUIDSchema,
        Type.Any({ description: 'The Elasticsearch reserved instance offering identifier.' }),
      ]),
    ),
    ElasticsearchInstanceType: Type.Optional(
      Type.Intersect([
        ESPartitionInstanceTypeSchema,
        Type.Any({
          description: 'The Elasticsearch instance type offered by the reserved instance offering.',
        }),
      ]),
    ),
    Duration: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The duration, in seconds, for which the offering will reserve the Elasticsearch instance.',
        }),
      ]),
    ),
    FixedPrice: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({
          description:
            'The upfront fixed charge you will pay to purchase the specific reserved Elasticsearch instance offering. ',
        }),
      ]),
    ),
    UsagePrice: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({
          description:
            'The rate you are charged for each hour the domain that is using the offering is running.',
        }),
      ]),
    ),
    CurrencyCode: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The currency code for the reserved Elasticsearch instance offering.',
        }),
      ]),
    ),
    PaymentOption: Type.Optional(
      Type.Intersect([
        ReservedElasticsearchInstancePaymentOptionSchema,
        Type.Any({
          description: 'Payment option for the reserved Elasticsearch instance offering',
        }),
      ]),
    ),
    RecurringCharges: Type.Optional(
      Type.Intersect([
        RecurringChargeListSchema,
        Type.Any({
          description:
            'The charge to your account regardless of whether you are creating any domains using the instance offering.',
        }),
      ]),
    ),
  },
  {
    ref: 'ReservedElasticsearchInstanceOffering',
    description: 'Details of a reserved Elasticsearch instance offering.',
  },
)

export type ReservedElasticsearchInstanceOffering = Static<
  typeof ReservedElasticsearchInstanceOfferingSchema
>

export const ReservedElasticsearchInstanceOfferingListSchema = Type.Array(
  ReservedElasticsearchInstanceOfferingSchema,
  { ref: 'ReservedElasticsearchInstanceOfferingList' },
)

export type ReservedElasticsearchInstanceOfferingList = Static<
  typeof ReservedElasticsearchInstanceOfferingListSchema
>

export const DescribeReservedElasticsearchInstanceOfferingsResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description: 'Provides an identifier to allow retrieval of paginated results.',
        }),
      ]),
    ),
    ReservedElasticsearchInstanceOfferings: Type.Optional(
      Type.Intersect([
        ReservedElasticsearchInstanceOfferingListSchema,
        Type.Any({ description: 'List of reserved Elasticsearch instance offerings' }),
      ]),
    ),
  },
  {
    ref: 'DescribeReservedElasticsearchInstanceOfferingsResponse',
    description:
      'Container for results from <code>DescribeReservedElasticsearchInstanceOfferings</code>',
  },
)

export type DescribeReservedElasticsearchInstanceOfferingsResponse = Static<
  typeof DescribeReservedElasticsearchInstanceOfferingsResponseSchema
>

export const ReservationTokenSchema = Type.String({
  ref: 'ReservationToken',
  minLength: 5,
  maxLength: 64,
})

export type ReservationToken = Static<typeof ReservationTokenSchema>

export const ReservedElasticsearchInstanceSchema = Type.Object(
  {
    ReservationName: Type.Optional(
      Type.Intersect([
        ReservationTokenSchema,
        Type.Any({ description: 'The customer-specified identifier to track this reservation.' }),
      ]),
    ),
    ReservedElasticsearchInstanceId: Type.Optional(
      Type.Intersect([
        GUIDSchema,
        Type.Any({ description: 'The unique identifier for the reservation.' }),
      ]),
    ),
    ReservedElasticsearchInstanceOfferingId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The offering identifier.' })]),
    ),
    ElasticsearchInstanceType: Type.Optional(
      Type.Intersect([
        ESPartitionInstanceTypeSchema,
        Type.Any({
          description: 'The Elasticsearch instance type offered by the reserved instance offering.',
        }),
      ]),
    ),
    StartTime: Type.Optional(
      Type.Intersect([
        UpdateTimestampSchema,
        Type.Any({ description: 'The time the reservation started.' }),
      ]),
    ),
    Duration: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The duration, in seconds, for which the Elasticsearch instance is reserved.',
        }),
      ]),
    ),
    FixedPrice: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({
          description:
            'The upfront fixed charge you will paid to purchase the specific reserved Elasticsearch instance offering. ',
        }),
      ]),
    ),
    UsagePrice: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({
          description:
            'The rate you are charged for each hour for the domain that is using this reserved instance.',
        }),
      ]),
    ),
    CurrencyCode: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The currency code for the reserved Elasticsearch instance offering.',
        }),
      ]),
    ),
    ElasticsearchInstanceCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The number of Elasticsearch instances that have been reserved.' }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The state of the reserved Elasticsearch instance.' }),
      ]),
    ),
    PaymentOption: Type.Optional(
      Type.Intersect([
        ReservedElasticsearchInstancePaymentOptionSchema,
        Type.Any({
          description:
            'The payment option as defined in the reserved Elasticsearch instance offering.',
        }),
      ]),
    ),
    RecurringCharges: Type.Optional(
      Type.Intersect([
        RecurringChargeListSchema,
        Type.Any({
          description:
            'The charge to your account regardless of whether you are creating any domains using the instance offering.',
        }),
      ]),
    ),
  },
  {
    ref: 'ReservedElasticsearchInstance',
    description: 'Details of a reserved Elasticsearch instance.',
  },
)

export type ReservedElasticsearchInstance = Static<typeof ReservedElasticsearchInstanceSchema>

export const ReservedElasticsearchInstanceListSchema = Type.Array(
  ReservedElasticsearchInstanceSchema,
  { ref: 'ReservedElasticsearchInstanceList' },
)

export type ReservedElasticsearchInstanceList = Static<
  typeof ReservedElasticsearchInstanceListSchema
>

export const DescribeReservedElasticsearchInstancesResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'Provides an identifier to allow retrieval of paginated results.',
        }),
      ]),
    ),
    ReservedElasticsearchInstances: Type.Optional(
      Type.Intersect([
        ReservedElasticsearchInstanceListSchema,
        Type.Any({ description: 'List of reserved Elasticsearch instances.' }),
      ]),
    ),
  },
  {
    ref: 'DescribeReservedElasticsearchInstancesResponse',
    description: 'Container for results from <code>DescribeReservedElasticsearchInstances</code>',
  },
)

export type DescribeReservedElasticsearchInstancesResponse = Static<
  typeof DescribeReservedElasticsearchInstancesResponseSchema
>

export const VpcEndpointsSchema = Type.Array(VpcEndpointSchema, { ref: 'VpcEndpoints' })

export type VpcEndpoints = Static<typeof VpcEndpointsSchema>

export const VpcEndpointErrorCodeSchema = Type.Union(
  [Type.Literal('ENDPOINT_NOT_FOUND'), Type.Literal('SERVER_ERROR')],
  {
    ref: 'VpcEndpointErrorCode',
    description:
      'Specifies the error code of the failure encountered while describing the VPC endpoint: <ul> <li>ENDPOINT_NOT_FOUND: Indicates that the requested VPC endpoint does not exist.</li> <li>SERVER_ERROR: Indicates the describe endpoint operation failed due to an internal server error.</li> </ul> ',
  },
)

export type VpcEndpointErrorCode = Static<typeof VpcEndpointErrorCodeSchema>

export const VpcEndpointErrorSchema = Type.Object(
  {
    VpcEndpointId: Type.Optional(
      Type.Intersect([
        VpcEndpointIdSchema,
        Type.Any({ description: 'The unique identifier of the endpoint. ' }),
      ]),
    ),
    ErrorCode: Type.Optional(
      Type.Intersect([
        VpcEndpointErrorCodeSchema,
        Type.Any({ description: 'The code associated with the error.' }),
      ]),
    ),
    ErrorMessage: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'A message describing the error.' })]),
    ),
  },
  {
    ref: 'VpcEndpointError',
    description:
      'Error information when attempting to describe an Amazon OpenSearch Service-managed VPC endpoint.',
  },
)

export type VpcEndpointError = Static<typeof VpcEndpointErrorSchema>

export const VpcEndpointErrorListSchema = Type.Array(VpcEndpointErrorSchema, {
  ref: 'VpcEndpointErrorList',
})

export type VpcEndpointErrorList = Static<typeof VpcEndpointErrorListSchema>

export const DescribeVpcEndpointsResponseSchema = Type.Object(
  {
    VpcEndpoints: Type.Intersect([
      VpcEndpointsSchema,
      Type.Any({ description: 'Information about each requested VPC endpoint.' }),
    ]),
    VpcEndpointErrors: Type.Intersect([
      VpcEndpointErrorListSchema,
      Type.Any({ description: 'Any errors associated with the request.' }),
    ]),
  },
  {
    ref: 'DescribeVpcEndpointsResponse',
    description:
      'Container for response parameters to the <code><a>DescribeVpcEndpoints</a></code> operation. Returns a list containing configuration details and status of the VPC Endpoints as well as a list containing error responses of the endpoints that could not be described',
  },
)

export type DescribeVpcEndpointsResponse = Static<typeof DescribeVpcEndpointsResponseSchema>

export const DissociatePackageResponseSchema = Type.Object(
  {
    DomainPackageDetails: Type.Optional(
      Type.Intersect([
        DomainPackageDetailsSchema,
        Type.Any({ description: '<code>DomainPackageDetails</code>' }),
      ]),
    ),
  },
  {
    ref: 'DissociatePackageResponse',
    description:
      ' Container for response returned by <code> <a>DissociatePackage</a> </code> operation. ',
  },
)

export type DissociatePackageResponse = Static<typeof DissociatePackageResponseSchema>

export const ElasticsearchVersionListSchema = Type.Array(ElasticsearchVersionStringSchema, {
  ref: 'ElasticsearchVersionList',
  description: 'List of supported elastic search versions. ',
})

export type ElasticsearchVersionList = Static<typeof ElasticsearchVersionListSchema>

export const CompatibleVersionsMapSchema = Type.Object(
  {
    SourceVersion: Type.Optional(
      Type.Intersect([
        ElasticsearchVersionStringSchema,
        Type.Any({ description: 'The current version of Elasticsearch on which a domain is.' }),
      ]),
    ),
    TargetVersions: Type.Optional(ElasticsearchVersionListSchema),
  },
  {
    ref: 'CompatibleVersionsMap',
    description:
      ' A map from an <code> <a>ElasticsearchVersion</a> </code> to a list of compatible <code> <a>ElasticsearchVersion</a> </code> s to which the domain can be upgraded. ',
  },
)

export type CompatibleVersionsMap = Static<typeof CompatibleVersionsMapSchema>

export const CompatibleElasticsearchVersionsListSchema = Type.Array(CompatibleVersionsMapSchema, {
  ref: 'CompatibleElasticsearchVersionsList',
})

export type CompatibleElasticsearchVersionsList = Static<
  typeof CompatibleElasticsearchVersionsListSchema
>

export const GetCompatibleElasticsearchVersionsResponseSchema = Type.Object(
  {
    CompatibleElasticsearchVersions: Type.Optional(
      Type.Intersect([
        CompatibleElasticsearchVersionsListSchema,
        Type.Any({
          description:
            ' A map of compatible Elasticsearch versions returned as part of the <code> <a>GetCompatibleElasticsearchVersions</a> </code> operation. ',
        }),
      ]),
    ),
  },
  {
    ref: 'GetCompatibleElasticsearchVersionsResponse',
    description:
      ' Container for response returned by <code> <a>GetCompatibleElasticsearchVersions</a> </code> operation. ',
  },
)

export type GetCompatibleElasticsearchVersionsResponse = Static<
  typeof GetCompatibleElasticsearchVersionsResponseSchema
>

export const CommitMessageSchema = Type.String({ ref: 'CommitMessage', maxLength: 160 })

export type CommitMessage = Static<typeof CommitMessageSchema>

export const PackageVersionHistorySchema = Type.Object(
  {
    PackageVersion: Type.Optional(
      Type.Intersect([PackageVersionSchema, Type.Any({ description: 'Version of the package.' })]),
    ),
    CommitMessage: Type.Optional(
      Type.Intersect([
        CommitMessageSchema,
        Type.Any({ description: 'A message associated with the version.' }),
      ]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        CreatedAtSchema,
        Type.Any({ description: 'Timestamp which tells creation time of the package version.' }),
      ]),
    ),
  },
  { ref: 'PackageVersionHistory', description: 'Details of a package version.' },
)

export type PackageVersionHistory = Static<typeof PackageVersionHistorySchema>

export const PackageVersionHistoryListSchema = Type.Array(PackageVersionHistorySchema, {
  ref: 'PackageVersionHistoryList',
})

export type PackageVersionHistoryList = Static<typeof PackageVersionHistoryListSchema>

export const GetPackageVersionHistoryResponseSchema = Type.Object(
  {
    PackageID: Type.Optional(PackageIDSchema),
    PackageVersionHistoryList: Type.Optional(
      Type.Intersect([
        PackageVersionHistoryListSchema,
        Type.Any({ description: 'List of <code>PackageVersionHistory</code> objects.' }),
      ]),
    ),
    NextToken: Type.Optional(StringSchema),
  },
  {
    ref: 'GetPackageVersionHistoryResponse',
    description:
      ' Container for response returned by <code> <a>GetPackageVersionHistory</a> </code> operation. ',
  },
)

export type GetPackageVersionHistoryResponse = Static<typeof GetPackageVersionHistoryResponseSchema>

export const UpgradeNameSchema = Type.String({ ref: 'UpgradeName' })

export type UpgradeName = Static<typeof UpgradeNameSchema>

export const StartTimestampSchema = Type.String({ ref: 'StartTimestamp', format: 'date-time' })

export type StartTimestamp = Static<typeof StartTimestampSchema>

export const UpgradeStatusSchema = Type.Union(
  [
    Type.Literal('IN_PROGRESS'),
    Type.Literal('SUCCEEDED'),
    Type.Literal('SUCCEEDED_WITH_ISSUES'),
    Type.Literal('FAILED'),
  ],
  { ref: 'UpgradeStatus' },
)

export type UpgradeStatus = Static<typeof UpgradeStatusSchema>

export const UpgradeStepSchema = Type.Union(
  [Type.Literal('PRE_UPGRADE_CHECK'), Type.Literal('SNAPSHOT'), Type.Literal('UPGRADE')],
  { ref: 'UpgradeStep' },
)

export type UpgradeStep = Static<typeof UpgradeStepSchema>

export const IssueSchema = Type.String({ ref: 'Issue' })

export type Issue = Static<typeof IssueSchema>

export const IssuesSchema = Type.Array(IssueSchema, { ref: 'Issues' })

export type Issues = Static<typeof IssuesSchema>

export const UpgradeStepItemSchema = Type.Object(
  {
    UpgradeStep: Type.Optional(
      Type.Intersect([
        UpgradeStepSchema,
        Type.Any({
          description:
            ' Represents one of 3 steps that an Upgrade or Upgrade Eligibility Check does through: <ul> <li>PreUpgradeCheck</li> <li>Snapshot</li> <li>Upgrade</li> </ul> ',
        }),
      ]),
    ),
    UpgradeStepStatus: Type.Optional(
      Type.Intersect([
        UpgradeStatusSchema,
        Type.Any({
          description:
            ' The status of a particular step during an upgrade. The status can take one of the following values: <ul> <li>In Progress</li> <li>Succeeded</li> <li>Succeeded with Issues</li> <li>Failed</li> </ul> ',
        }),
      ]),
    ),
    Issues: Type.Optional(
      Type.Intersect([
        IssuesSchema,
        Type.Any({
          description:
            'A list of strings containing detailed information about the errors encountered in a particular step.',
        }),
      ]),
    ),
    ProgressPercent: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({
          description:
            'The Floating point value representing progress percentage of a particular step.',
        }),
      ]),
    ),
  },
  {
    ref: 'UpgradeStepItem',
    description: 'Represents a single step of the Upgrade or Upgrade Eligibility Check workflow.',
  },
)

export type UpgradeStepItem = Static<typeof UpgradeStepItemSchema>

export const UpgradeStepsListSchema = Type.Array(UpgradeStepItemSchema, { ref: 'UpgradeStepsList' })

export type UpgradeStepsList = Static<typeof UpgradeStepsListSchema>

export const UpgradeHistorySchema = Type.Object(
  {
    UpgradeName: Type.Optional(
      Type.Intersect([
        UpgradeNameSchema,
        Type.Any({ description: 'A string that describes the update briefly' }),
      ]),
    ),
    StartTimestamp: Type.Optional(
      Type.Intersect([
        StartTimestampSchema,
        Type.Any({
          description:
            'UTC Timestamp at which the Upgrade API call was made in "yyyy-MM-ddTHH:mm:ssZ" format.',
        }),
      ]),
    ),
    UpgradeStatus: Type.Optional(
      Type.Intersect([
        UpgradeStatusSchema,
        Type.Any({
          description:
            ' The overall status of the update. The status can take one of the following values: <ul> <li>In Progress</li> <li>Succeeded</li> <li>Succeeded with Issues</li> <li>Failed</li> </ul> ',
        }),
      ]),
    ),
    StepsList: Type.Optional(
      Type.Intersect([
        UpgradeStepsListSchema,
        Type.Any({
          description:
            ' A list of <code> <a>UpgradeStepItem</a> </code> s representing information about each step performed as pard of a specific Upgrade or Upgrade Eligibility Check. ',
        }),
      ]),
    ),
  },
  {
    ref: 'UpgradeHistory',
    description: 'History of the last 10 Upgrades and Upgrade Eligibility Checks.',
  },
)

export type UpgradeHistory = Static<typeof UpgradeHistorySchema>

export const UpgradeHistoryListSchema = Type.Array(UpgradeHistorySchema, {
  ref: 'UpgradeHistoryList',
})

export type UpgradeHistoryList = Static<typeof UpgradeHistoryListSchema>

export const GetUpgradeHistoryResponseSchema = Type.Object(
  {
    UpgradeHistories: Type.Optional(
      Type.Intersect([
        UpgradeHistoryListSchema,
        Type.Any({
          description:
            ' A list of <code> <a>UpgradeHistory</a> </code> objects corresponding to each Upgrade or Upgrade Eligibility Check performed on a domain returned as part of <code> <a>GetUpgradeHistoryResponse</a> </code> object. ',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Pagination token that needs to be supplied to the next call to get the next page of results',
        }),
      ]),
    ),
  },
  {
    ref: 'GetUpgradeHistoryResponse',
    description:
      ' Container for response returned by <code> <a>GetUpgradeHistory</a> </code> operation. ',
  },
)

export type GetUpgradeHistoryResponse = Static<typeof GetUpgradeHistoryResponseSchema>

export const GetUpgradeStatusResponseSchema = Type.Object(
  {
    UpgradeStep: Type.Optional(
      Type.Intersect([
        UpgradeStepSchema,
        Type.Any({
          description:
            ' Represents one of 3 steps that an Upgrade or Upgrade Eligibility Check does through: <ul> <li>PreUpgradeCheck</li> <li>Snapshot</li> <li>Upgrade</li> </ul> ',
        }),
      ]),
    ),
    StepStatus: Type.Optional(
      Type.Intersect([
        UpgradeStatusSchema,
        Type.Any({
          description:
            ' One of 4 statuses that a step can go through returned as part of the <code> <a>GetUpgradeStatusResponse</a> </code> object. The status can take one of the following values: <ul> <li>In Progress</li> <li>Succeeded</li> <li>Succeeded with Issues</li> <li>Failed</li> </ul> ',
        }),
      ]),
    ),
    UpgradeName: Type.Optional(
      Type.Intersect([
        UpgradeNameSchema,
        Type.Any({ description: 'A string that describes the update briefly' }),
      ]),
    ),
  },
  {
    ref: 'GetUpgradeStatusResponse',
    description:
      ' Container for response returned by <code> <a>GetUpgradeStatus</a> </code> operation. ',
  },
)

export type GetUpgradeStatusResponse = Static<typeof GetUpgradeStatusResponseSchema>

export const EngineTypeSchema = Type.Union(
  [Type.Literal('OpenSearch'), Type.Literal('Elasticsearch')],
  { ref: 'EngineType' },
)

export type EngineType = Static<typeof EngineTypeSchema>

export const DomainInfoSchema = Type.Object(
  {
    DomainName: Type.Optional(
      Type.Intersect([
        DomainNameSchema,
        Type.Any({ description: ' Specifies the <code>DomainName</code>.' }),
      ]),
    ),
    EngineType: Type.Optional(
      Type.Intersect([
        EngineTypeSchema,
        Type.Any({ description: ' Specifies the <code>EngineType</code> of the domain.' }),
      ]),
    ),
  },
  { ref: 'DomainInfo' },
)

export type DomainInfo = Static<typeof DomainInfoSchema>

export const DomainInfoListSchema = Type.Array(DomainInfoSchema, {
  ref: 'DomainInfoList',
  description: ' Contains the list of Elasticsearch domain information.',
})

export type DomainInfoList = Static<typeof DomainInfoListSchema>

export const ListDomainNamesResponseSchema = Type.Object(
  {
    DomainNames: Type.Optional(
      Type.Intersect([
        DomainInfoListSchema,
        Type.Any({ description: 'List of domain names and respective engine types.' }),
      ]),
    ),
  },
  {
    ref: 'ListDomainNamesResponse',
    description:
      'The result of a <code>ListDomainNames</code> operation. Contains the names of all domains owned by this account and their respective engine types.',
  },
)

export type ListDomainNamesResponse = Static<typeof ListDomainNamesResponseSchema>

export const DomainPackageDetailsListSchema = Type.Array(DomainPackageDetailsSchema, {
  ref: 'DomainPackageDetailsList',
})

export type DomainPackageDetailsList = Static<typeof DomainPackageDetailsListSchema>

export const ListDomainsForPackageResponseSchema = Type.Object(
  {
    DomainPackageDetailsList: Type.Optional(
      Type.Intersect([
        DomainPackageDetailsListSchema,
        Type.Any({ description: 'List of <code>DomainPackageDetails</code> objects.' }),
      ]),
    ),
    NextToken: Type.Optional(StringSchema),
  },
  {
    ref: 'ListDomainsForPackageResponse',
    description:
      ' Container for response parameters to <code> <a>ListDomainsForPackage</a> </code> operation. ',
  },
)

export type ListDomainsForPackageResponse = Static<typeof ListDomainsForPackageResponseSchema>

export const ElasticsearchInstanceTypeListSchema = Type.Array(ESPartitionInstanceTypeSchema, {
  ref: 'ElasticsearchInstanceTypeList',
  description: ' List of instance types supported by Amazon Elasticsearch service. ',
})

export type ElasticsearchInstanceTypeList = Static<typeof ElasticsearchInstanceTypeListSchema>

export const ListElasticsearchInstanceTypesResponseSchema = Type.Object(
  {
    ElasticsearchInstanceTypes: Type.Optional(
      Type.Intersect([
        ElasticsearchInstanceTypeListSchema,
        Type.Any({
          description:
            ' List of instance types supported by Amazon Elasticsearch service for given <code> <a>ElasticsearchVersion</a> </code> ',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'In case if there are more results available NextToken would be present, make further request to the same API with received NextToken to paginate remaining results. ',
        }),
      ]),
    ),
  },
  {
    ref: 'ListElasticsearchInstanceTypesResponse',
    description:
      ' Container for the parameters returned by <code> <a>ListElasticsearchInstanceTypes</a> </code> operation. ',
  },
)

export type ListElasticsearchInstanceTypesResponse = Static<
  typeof ListElasticsearchInstanceTypesResponseSchema
>

export const ListElasticsearchVersionsResponseSchema = Type.Object(
  {
    ElasticsearchVersions: Type.Optional(ElasticsearchVersionListSchema),
    NextToken: Type.Optional(NextTokenSchema),
  },
  {
    ref: 'ListElasticsearchVersionsResponse',
    description:
      ' Container for the parameters for response received from <code> <a>ListElasticsearchVersions</a> </code> operation. ',
  },
)

export type ListElasticsearchVersionsResponse = Static<
  typeof ListElasticsearchVersionsResponseSchema
>

export const ListPackagesForDomainResponseSchema = Type.Object(
  {
    DomainPackageDetailsList: Type.Optional(
      Type.Intersect([
        DomainPackageDetailsListSchema,
        Type.Any({ description: 'List of <code>DomainPackageDetails</code> objects.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Pagination token that needs to be supplied to the next call to get the next page of results.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListPackagesForDomainResponse',
    description:
      ' Container for response parameters to <code> <a>ListPackagesForDomain</a> </code> operation. ',
  },
)

export type ListPackagesForDomainResponse = Static<typeof ListPackagesForDomainResponseSchema>

export const TagListSchema = Type.Array(TagSchema, {
  ref: 'TagList',
  description: 'A list of <code>Tag</code> ',
})

export type TagList = Static<typeof TagListSchema>

export const ListTagsResponseSchema = Type.Object(
  {
    TagList: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description: ' List of <code>Tag</code> for the requested Elasticsearch domain.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListTagsResponse',
    description:
      'The result of a <code>ListTags</code> operation. Contains tags for all requested Elasticsearch domains.',
  },
)

export type ListTagsResponse = Static<typeof ListTagsResponseSchema>

export const AuthorizedPrincipalListSchema = Type.Array(AuthorizedPrincipalSchema, {
  ref: 'AuthorizedPrincipalList',
})

export type AuthorizedPrincipalList = Static<typeof AuthorizedPrincipalListSchema>

export const ListVpcEndpointAccessResponseSchema = Type.Object(
  {
    AuthorizedPrincipalList: Type.Intersect([
      AuthorizedPrincipalListSchema,
      Type.Any({
        description:
          'List of <code>AuthorizedPrincipal</code> describing the details of the permissions to manage VPC endpoints against the specified domain.',
      }),
    ]),
    NextToken: Type.Intersect([
      NextTokenSchema,
      Type.Any({ description: 'Provides an identifier to allow retrieval of paginated results.' }),
    ]),
  },
  {
    ref: 'ListVpcEndpointAccessResponse',
    description:
      'Container for response parameters to the <code><a>ListVpcEndpointAccess</a></code> operation. Returns a list of accounts id and account type authorized to manage VPC endpoints.',
  },
)

export type ListVpcEndpointAccessResponse = Static<typeof ListVpcEndpointAccessResponseSchema>

export const VpcEndpointSummaryListSchema = Type.Array(VpcEndpointSummarySchema, {
  ref: 'VpcEndpointSummaryList',
})

export type VpcEndpointSummaryList = Static<typeof VpcEndpointSummaryListSchema>

export const ListVpcEndpointsResponseSchema = Type.Object(
  {
    VpcEndpointSummaryList: Type.Intersect([
      VpcEndpointSummaryListSchema,
      Type.Any({ description: 'Information about each endpoint.' }),
    ]),
    NextToken: Type.Intersect([
      NextTokenSchema,
      Type.Any({ description: 'Provides an identifier to allow retrieval of paginated results.' }),
    ]),
  },
  {
    ref: 'ListVpcEndpointsResponse',
    description:
      'Container for response parameters to the <code><a>ListVpcEndpoints</a></code> operation. Returns a list containing summarized details of the VPC endpoints.',
  },
)

export type ListVpcEndpointsResponse = Static<typeof ListVpcEndpointsResponseSchema>

export const ListVpcEndpointsForDomainResponseSchema = Type.Object(
  {
    VpcEndpointSummaryList: Type.Intersect([
      VpcEndpointSummaryListSchema,
      Type.Any({
        description:
          'Provides list of <code>VpcEndpointSummary</code> summarizing details of the VPC endpoints.',
      }),
    ]),
    NextToken: Type.Intersect([
      NextTokenSchema,
      Type.Any({ description: 'Information about each endpoint associated with the domain.' }),
    ]),
  },
  {
    ref: 'ListVpcEndpointsForDomainResponse',
    description:
      'Container for response parameters to the <code><a>ListVpcEndpointsForDomain</a></code> operation. Returns a list containing summarized details of the VPC endpoints.',
  },
)

export type ListVpcEndpointsForDomainResponse = Static<
  typeof ListVpcEndpointsForDomainResponseSchema
>

export const PurchaseReservedElasticsearchInstanceOfferingResponseSchema = Type.Object(
  {
    ReservedElasticsearchInstanceId: Type.Optional(
      Type.Intersect([
        GUIDSchema,
        Type.Any({
          description: 'Details of the reserved Elasticsearch instance which was purchased.',
        }),
      ]),
    ),
    ReservationName: Type.Optional(
      Type.Intersect([
        ReservationTokenSchema,
        Type.Any({
          description: 'The customer-specified identifier used to track this reservation.',
        }),
      ]),
    ),
  },
  {
    ref: 'PurchaseReservedElasticsearchInstanceOfferingResponse',
    description:
      'Represents the output of a <code>PurchaseReservedElasticsearchInstanceOffering</code> operation.',
  },
)

export type PurchaseReservedElasticsearchInstanceOfferingResponse = Static<
  typeof PurchaseReservedElasticsearchInstanceOfferingResponseSchema
>

export const RejectInboundCrossClusterSearchConnectionResponseSchema = Type.Object(
  {
    CrossClusterSearchConnection: Type.Optional(
      Type.Intersect([
        InboundCrossClusterSearchConnectionSchema,
        Type.Any({
          description:
            'Specifies the <code><a>InboundCrossClusterSearchConnection</a></code> of rejected inbound connection. ',
        }),
      ]),
    ),
  },
  {
    ref: 'RejectInboundCrossClusterSearchConnectionResponse',
    description:
      'The result of a <code><a>RejectInboundCrossClusterSearchConnection</a></code> operation. Contains details of rejected inbound connection.',
  },
)

export type RejectInboundCrossClusterSearchConnectionResponse = Static<
  typeof RejectInboundCrossClusterSearchConnectionResponseSchema
>

export const RevokeVpcEndpointAccessResponseSchema = Type.Object(
  {},
  {
    ref: 'RevokeVpcEndpointAccessResponse',
    description:
      'Container for response parameters to the <code><a>RevokeVpcEndpointAccess</a></code> operation. The response body for this operation is empty.',
  },
)

export type RevokeVpcEndpointAccessResponse = Static<typeof RevokeVpcEndpointAccessResponseSchema>

export const StartElasticsearchServiceSoftwareUpdateResponseSchema = Type.Object(
  {
    ServiceSoftwareOptions: Type.Optional(
      Type.Intersect([
        ServiceSoftwareOptionsSchema,
        Type.Any({
          description: 'The current status of the Elasticsearch service software update.',
        }),
      ]),
    ),
  },
  {
    ref: 'StartElasticsearchServiceSoftwareUpdateResponse',
    description:
      'The result of a <code>StartElasticsearchServiceSoftwareUpdate</code> operation. Contains the status of the update.',
  },
)

export type StartElasticsearchServiceSoftwareUpdateResponse = Static<
  typeof StartElasticsearchServiceSoftwareUpdateResponseSchema
>

export const DeploymentTypeSchema = Type.String({
  ref: 'DeploymentType',
  minLength: 2,
  maxLength: 128,
})

export type DeploymentType = Static<typeof DeploymentTypeSchema>

export const DryRunResultsSchema = Type.Object(
  {
    DeploymentType: Type.Optional(
      Type.Intersect([
        DeploymentTypeSchema,
        Type.Any({
          description:
            ' Specifies the deployment mechanism through which the update shall be applied on the domain. Possible responses are <code>Blue/Green</code> (The update will require a blue/green deployment.) <code>DynamicUpdate</code> (The update can be applied in-place without a Blue/Green deployment required.) <code>Undetermined</code> (The domain is undergoing an update which needs to complete before the deployment type can be predicted.) <code>None</code> (The configuration change matches the current configuration and will not result in any update.) ',
        }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([
        MessageSchema,
        Type.Any({
          description: 'Contains an optional message associated with the DryRunResults.',
        }),
      ]),
    ),
  },
  { ref: 'DryRunResults' },
)

export type DryRunResults = Static<typeof DryRunResultsSchema>

export const UpdateElasticsearchDomainConfigResponseSchema = Type.Object(
  {
    DomainConfig: Type.Intersect([
      ElasticsearchDomainConfigSchema,
      Type.Any({ description: 'The status of the updated Elasticsearch domain. ' }),
    ]),
    DryRunResults: Type.Optional(
      Type.Intersect([
        DryRunResultsSchema,
        Type.Any({ description: 'Contains result of DryRun. ' }),
      ]),
    ),
  },
  {
    ref: 'UpdateElasticsearchDomainConfigResponse',
    description:
      'The result of an <code>UpdateElasticsearchDomain</code> request. Contains the status of the Elasticsearch domain being updated.',
  },
)

export type UpdateElasticsearchDomainConfigResponse = Static<
  typeof UpdateElasticsearchDomainConfigResponseSchema
>

export const UpdatePackageResponseSchema = Type.Object(
  {
    PackageDetails: Type.Optional(
      Type.Intersect([
        PackageDetailsSchema,
        Type.Any({ description: 'Information about the package <code>PackageDetails</code>.' }),
      ]),
    ),
  },
  {
    ref: 'UpdatePackageResponse',
    description:
      ' Container for response returned by <code> <a>UpdatePackage</a> </code> operation. ',
  },
)

export type UpdatePackageResponse = Static<typeof UpdatePackageResponseSchema>

export const UpdateVpcEndpointResponseSchema = Type.Object(
  {
    VpcEndpoint: Type.Intersect([
      VpcEndpointSchema,
      Type.Any({ description: 'The endpoint to be updated.' }),
    ]),
  },
  {
    ref: 'UpdateVpcEndpointResponse',
    description: 'Contains the configuration and status of the VPC endpoint being updated.',
  },
)

export type UpdateVpcEndpointResponse = Static<typeof UpdateVpcEndpointResponseSchema>

export const UpgradeElasticsearchDomainResponseSchema = Type.Object(
  {
    DomainName: Type.Optional(DomainNameSchema),
    TargetVersion: Type.Optional(
      Type.Intersect([
        ElasticsearchVersionStringSchema,
        Type.Any({
          description: 'The version of Elasticsearch that you intend to upgrade the domain to.',
        }),
      ]),
    ),
    PerformCheckOnly: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            ' This flag, when set to True, indicates that an Upgrade Eligibility Check needs to be performed. This will not actually perform the Upgrade. ',
        }),
      ]),
    ),
    ChangeProgressDetails: Type.Optional(ChangeProgressDetailsSchema),
  },
  {
    ref: 'UpgradeElasticsearchDomainResponse',
    description:
      ' Container for response returned by <code> <a>UpgradeElasticsearchDomain</a> </code> operation. ',
  },
)

export type UpgradeElasticsearchDomainResponse = Static<
  typeof UpgradeElasticsearchDomainResponseSchema
>

export const AcceptInboundCrossClusterSearchConnectionRequestSchema = Type.Object(
  {},
  {
    ref: 'AcceptInboundCrossClusterSearchConnectionRequest',
    description:
      'Container for the parameters to the <code><a>AcceptInboundCrossClusterSearchConnection</a></code> operation.',
  },
)

export type AcceptInboundCrossClusterSearchConnectionRequest = Static<
  typeof AcceptInboundCrossClusterSearchConnectionRequestSchema
>

export const AddTagsRequestSchema = Type.Object(
  {
    ARN: Type.Intersect([
      ARNSchema,
      Type.Any({
        description: ' Specify the <code>ARN</code> for which you want to add the tags.',
      }),
    ]),
    TagList: Type.Intersect([
      TagListSchema,
      Type.Any({
        description:
          ' List of <code>Tag</code> that need to be added for the Elasticsearch domain. ',
      }),
    ]),
  },
  {
    ref: 'AddTagsRequest',
    description:
      'Container for the parameters to the <code><a>AddTags</a></code> operation. Specify the tags that you want to attach to the Elasticsearch domain.',
  },
)

export type AddTagsRequest = Static<typeof AddTagsRequestSchema>

export const AdvancedSecurityOptionsInputSchema = Type.Object(
  {
    Enabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'True if advanced security is enabled.' }),
      ]),
    ),
    InternalUserDatabaseEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'True if the internal user database is enabled.' }),
      ]),
    ),
    MasterUserOptions: Type.Optional(
      Type.Intersect([
        MasterUserOptionsSchema,
        Type.Any({
          description: 'Credentials for the master user: username and password, ARN, or both.',
        }),
      ]),
    ),
    SAMLOptions: Type.Optional(
      Type.Intersect([
        SAMLOptionsInputSchema,
        Type.Any({ description: 'Specifies the SAML application configuration for the domain.' }),
      ]),
    ),
    AnonymousAuthEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'True if Anonymous auth is enabled. Anonymous auth can be enabled only when AdvancedSecurity is enabled on existing domains.',
        }),
      ]),
    ),
  },
  {
    ref: 'AdvancedSecurityOptionsInput',
    description:
      'Specifies the advanced security configuration: whether advanced security is enabled, whether the internal database option is enabled, master username and password (if internal database is enabled), and master user ARN (if IAM is enabled).',
  },
)

export type AdvancedSecurityOptionsInput = Static<typeof AdvancedSecurityOptionsInputSchema>

export const AssociatePackageRequestSchema = Type.Object(
  {},
  {
    ref: 'AssociatePackageRequest',
    description:
      ' Container for request parameters to <code> <a>AssociatePackage</a> </code> operation. ',
  },
)

export type AssociatePackageRequest = Static<typeof AssociatePackageRequestSchema>

export const AuthorizeVpcEndpointAccessRequestSchema = Type.Object(
  {
    Account: Type.Intersect([
      AWSAccountSchema,
      Type.Any({ description: 'The account ID to grant access to.' }),
    ]),
  },
  {
    ref: 'AuthorizeVpcEndpointAccessRequest',
    description:
      'Container for request parameters to the <code><a>AuthorizeVpcEndpointAccess</a></code> operation. Specifies the account to be permitted to manage VPC endpoints against the domain.',
  },
)

export type AuthorizeVpcEndpointAccessRequest = Static<
  typeof AuthorizeVpcEndpointAccessRequestSchema
>

export const AutoTuneOptionsInputSchema = Type.Object(
  {
    DesiredState: Type.Optional(
      Type.Intersect([
        AutoTuneDesiredStateSchema,
        Type.Any({
          description:
            'Specifies the Auto-Tune desired state. Valid values are ENABLED, DISABLED. ',
        }),
      ]),
    ),
    MaintenanceSchedules: Type.Optional(
      Type.Intersect([
        AutoTuneMaintenanceScheduleListSchema,
        Type.Any({
          description:
            'Specifies list of maitenance schedules. See the <a href="https://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/auto-tune.html" target="_blank">Developer Guide</a> for more information.',
        }),
      ]),
    ),
  },
  {
    ref: 'AutoTuneOptionsInput',
    description:
      'Specifies the Auto-Tune options: the Auto-Tune desired state for the domain and list of maintenance schedules.',
  },
)

export type AutoTuneOptionsInput = Static<typeof AutoTuneOptionsInputSchema>

export const CancelElasticsearchServiceSoftwareUpdateRequestSchema = Type.Object(
  {
    DomainName: Type.Intersect([
      DomainNameSchema,
      Type.Any({
        description:
          'The name of the domain that you want to stop the latest service software update on.',
      }),
    ]),
  },
  {
    ref: 'CancelElasticsearchServiceSoftwareUpdateRequest',
    description:
      'Container for the parameters to the <code><a>CancelElasticsearchServiceSoftwareUpdate</a></code> operation. Specifies the name of the Elasticsearch domain that you wish to cancel a service software update on.',
  },
)

export type CancelElasticsearchServiceSoftwareUpdateRequest = Static<
  typeof CancelElasticsearchServiceSoftwareUpdateRequestSchema
>

export const ClientTokenSchema = Type.String({ ref: 'ClientToken', minLength: 1, maxLength: 64 })

export type ClientToken = Static<typeof ClientTokenSchema>

export const VPCOptionsSchema = Type.Object(
  {
    SubnetIds: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({ description: 'Specifies the subnets for VPC endpoint.' }),
      ]),
    ),
    SecurityGroupIds: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({ description: 'Specifies the security groups for VPC endpoint.' }),
      ]),
    ),
  },
  {
    ref: 'VPCOptions',
    description:
      'Options to specify the subnets and security groups for VPC endpoint. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-vpc.html" target="_blank"> VPC Endpoints for Amazon Elasticsearch Service Domains</a>.',
  },
)

export type VPCOptions = Static<typeof VPCOptionsSchema>

export const CreateElasticsearchDomainRequestSchema = Type.Object(
  {
    DomainName: Type.Intersect([
      DomainNameSchema,
      Type.Any({
        description:
          'The name of the Elasticsearch domain that you are creating. Domain names are unique across the domains owned by an account within an AWS region. Domain names must start with a lowercase letter and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
      }),
    ]),
    ElasticsearchVersion: Type.Optional(
      Type.Intersect([
        ElasticsearchVersionStringSchema,
        Type.Any({
          description:
            'String of format X.Y to specify version for the Elasticsearch domain eg. "1.5" or "2.3". For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomains" target="_blank">Creating Elasticsearch Domains</a> in the <i>Amazon Elasticsearch Service Developer Guide</i>.',
        }),
      ]),
    ),
    ElasticsearchClusterConfig: Type.Optional(
      Type.Intersect([
        ElasticsearchClusterConfigSchema,
        Type.Any({
          description:
            'Configuration options for an Elasticsearch domain. Specifies the instance type and number of instances in the domain cluster. ',
        }),
      ]),
    ),
    EBSOptions: Type.Optional(
      Type.Intersect([
        EBSOptionsSchema,
        Type.Any({
          description:
            'Options to enable, disable and specify the type and size of EBS storage volumes. ',
        }),
      ]),
    ),
    AccessPolicies: Type.Optional(
      Type.Intersect([
        PolicyDocumentSchema,
        Type.Any({ description: ' IAM access policy as a JSON-formatted string.' }),
      ]),
    ),
    SnapshotOptions: Type.Optional(
      Type.Intersect([
        SnapshotOptionsSchema,
        Type.Any({
          description:
            'Option to set time, in UTC format, of the daily automated snapshot. Default value is 0 hours. ',
        }),
      ]),
    ),
    VPCOptions: Type.Optional(
      Type.Intersect([
        VPCOptionsSchema,
        Type.Any({
          description:
            'Options to specify the subnets and security groups for VPC endpoint. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-vpc.html#es-creating-vpc" target="_blank">Creating a VPC</a> in <i>VPC Endpoints for Amazon Elasticsearch Service Domains</i>',
        }),
      ]),
    ),
    CognitoOptions: Type.Optional(
      Type.Intersect([
        CognitoOptionsSchema,
        Type.Any({
          description:
            'Options to specify the Cognito user and identity pools for Kibana authentication. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-cognito-auth.html" target="_blank">Amazon Cognito Authentication for Kibana</a>.',
        }),
      ]),
    ),
    EncryptionAtRestOptions: Type.Optional(
      Type.Intersect([
        EncryptionAtRestOptionsSchema,
        Type.Any({ description: 'Specifies the Encryption At Rest Options.' }),
      ]),
    ),
    NodeToNodeEncryptionOptions: Type.Optional(
      Type.Intersect([
        NodeToNodeEncryptionOptionsSchema,
        Type.Any({ description: 'Specifies the NodeToNodeEncryptionOptions.' }),
      ]),
    ),
    AdvancedOptions: Type.Optional(
      Type.Intersect([
        AdvancedOptionsSchema,
        Type.Any({
          description:
            ' Option to allow references to indices in an HTTP request body. Must be <code>false</code> when configuring access to individual sub-resources. By default, the value is <code>true</code>. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-advanced-options" target="_blank">Configuration Advanced Options</a> for more information.',
        }),
      ]),
    ),
    LogPublishingOptions: Type.Optional(
      Type.Intersect([
        LogPublishingOptionsSchema,
        Type.Any({
          description:
            'Map of <code>LogType</code> and <code>LogPublishingOption</code>, each containing options to publish a given type of Elasticsearch log.',
        }),
      ]),
    ),
    DomainEndpointOptions: Type.Optional(
      Type.Intersect([
        DomainEndpointOptionsSchema,
        Type.Any({
          description:
            'Options to specify configuration that will be applied to the domain endpoint.',
        }),
      ]),
    ),
    AdvancedSecurityOptions: Type.Optional(
      Type.Intersect([
        AdvancedSecurityOptionsInputSchema,
        Type.Any({ description: 'Specifies advanced security options.' }),
      ]),
    ),
    AutoTuneOptions: Type.Optional(
      Type.Intersect([
        AutoTuneOptionsInputSchema,
        Type.Any({ description: 'Specifies Auto-Tune options.' }),
      ]),
    ),
    TagList: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'A list of <code>Tag</code> added during domain creation.' }),
      ]),
    ),
  },
  { ref: 'CreateElasticsearchDomainRequest' },
)

export type CreateElasticsearchDomainRequest = Static<typeof CreateElasticsearchDomainRequestSchema>

export const CreateOutboundCrossClusterSearchConnectionRequestSchema = Type.Object(
  {
    SourceDomainInfo: Type.Intersect([
      DomainInformationSchema,
      Type.Any({
        description:
          'Specifies the <code><a>DomainInformation</a></code> for the source Elasticsearch domain.',
      }),
    ]),
    DestinationDomainInfo: Type.Intersect([
      DomainInformationSchema,
      Type.Any({
        description:
          'Specifies the <code><a>DomainInformation</a></code> for the destination Elasticsearch domain.',
      }),
    ]),
    ConnectionAlias: Type.Intersect([
      ConnectionAliasSchema,
      Type.Any({
        description:
          'Specifies the connection alias that will be used by the customer for this connection.',
      }),
    ]),
  },
  {
    ref: 'CreateOutboundCrossClusterSearchConnectionRequest',
    description:
      'Container for the parameters to the <code><a>CreateOutboundCrossClusterSearchConnection</a></code> operation.',
  },
)

export type CreateOutboundCrossClusterSearchConnectionRequest = Static<
  typeof CreateOutboundCrossClusterSearchConnectionRequestSchema
>

export const PackageSourceSchema = Type.Object(
  {
    S3BucketName: Type.Optional(
      Type.Intersect([
        S3BucketNameSchema,
        Type.Any({ description: 'Name of the bucket containing the package.' }),
      ]),
    ),
    S3Key: Type.Optional(
      Type.Intersect([S3KeySchema, Type.Any({ description: 'Key (file name) of the package.' })]),
    ),
  },
  {
    ref: 'PackageSource',
    description:
      'The S3 location for importing the package specified as <code>S3BucketName</code> and <code>S3Key</code>',
  },
)

export type PackageSource = Static<typeof PackageSourceSchema>

export const CreatePackageRequestSchema = Type.Object(
  {
    PackageName: Type.Intersect([
      PackageNameSchema,
      Type.Any({ description: 'Unique identifier for the package.' }),
    ]),
    PackageType: Type.Intersect([
      PackageTypeSchema,
      Type.Any({ description: 'Type of package. Currently supports only TXT-DICTIONARY.' }),
    ]),
    PackageDescription: Type.Optional(
      Type.Intersect([
        PackageDescriptionSchema,
        Type.Any({ description: 'Description of the package.' }),
      ]),
    ),
    PackageSource: Type.Intersect([
      PackageSourceSchema,
      Type.Any({
        description:
          'The customer S3 location <code>PackageSource</code> for importing the package.',
      }),
    ]),
  },
  {
    ref: 'CreatePackageRequest',
    description:
      ' Container for request parameters to <code> <a>CreatePackage</a> </code> operation. ',
  },
)

export type CreatePackageRequest = Static<typeof CreatePackageRequestSchema>

export const CreateVpcEndpointRequestSchema = Type.Object(
  {
    DomainArn: Type.Intersect([
      DomainArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the domain to grant access to.' }),
    ]),
    VpcOptions: Type.Intersect([
      VPCOptionsSchema,
      Type.Any({
        description: 'Options to specify the subnets and security groups for the endpoint.',
      }),
    ]),
    ClientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({
          description: 'Unique, case-sensitive identifier to ensure idempotency of the request.',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateVpcEndpointRequest',
    description:
      'Container for the parameters to the <code><a>CreateVpcEndpointRequest</a></code> operation.',
  },
)

export type CreateVpcEndpointRequest = Static<typeof CreateVpcEndpointRequestSchema>

export const DeleteElasticsearchDomainRequestSchema = Type.Object(
  {},
  {
    ref: 'DeleteElasticsearchDomainRequest',
    description:
      'Container for the parameters to the <code><a>DeleteElasticsearchDomain</a></code> operation. Specifies the name of the Elasticsearch domain that you want to delete.',
  },
)

export type DeleteElasticsearchDomainRequest = Static<typeof DeleteElasticsearchDomainRequestSchema>

export const DeleteInboundCrossClusterSearchConnectionRequestSchema = Type.Object(
  {},
  {
    ref: 'DeleteInboundCrossClusterSearchConnectionRequest',
    description:
      'Container for the parameters to the <code><a>DeleteInboundCrossClusterSearchConnection</a></code> operation.',
  },
)

export type DeleteInboundCrossClusterSearchConnectionRequest = Static<
  typeof DeleteInboundCrossClusterSearchConnectionRequestSchema
>

export const DeleteOutboundCrossClusterSearchConnectionRequestSchema = Type.Object(
  {},
  {
    ref: 'DeleteOutboundCrossClusterSearchConnectionRequest',
    description:
      'Container for the parameters to the <code><a>DeleteOutboundCrossClusterSearchConnection</a></code> operation.',
  },
)

export type DeleteOutboundCrossClusterSearchConnectionRequest = Static<
  typeof DeleteOutboundCrossClusterSearchConnectionRequestSchema
>

export const DeletePackageRequestSchema = Type.Object(
  {},
  {
    ref: 'DeletePackageRequest',
    description:
      ' Container for request parameters to <code> <a>DeletePackage</a> </code> operation. ',
  },
)

export type DeletePackageRequest = Static<typeof DeletePackageRequestSchema>

export const DeleteVpcEndpointRequestSchema = Type.Object(
  {},
  {
    ref: 'DeleteVpcEndpointRequest',
    description: 'Deletes an Amazon OpenSearch Service-managed interface VPC endpoint.',
  },
)

export type DeleteVpcEndpointRequest = Static<typeof DeleteVpcEndpointRequestSchema>

export const MaxResultsSchema = Type.Integer({
  ref: 'MaxResults',
  maximum: 100,
  description: ' Set this value to limit the number of results returned. ',
})

export type MaxResults = Static<typeof MaxResultsSchema>

export const DescribeDomainAutoTunesRequestSchema = Type.Object(
  {
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'Set this value to limit the number of results returned. If not specified, defaults to 100.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'NextToken is sent in case the earlier API call results contain the NextToken. It is used for pagination.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeDomainAutoTunesRequest',
    description:
      'Container for the parameters to the <code>DescribeDomainAutoTunes</code> operation.',
  },
)

export type DescribeDomainAutoTunesRequest = Static<typeof DescribeDomainAutoTunesRequestSchema>

export const DescribeDomainChangeProgressRequestSchema = Type.Object(
  {},
  {
    ref: 'DescribeDomainChangeProgressRequest',
    description:
      'Container for the parameters to the <code>DescribeDomainChangeProgress</code> operation. Specifies the domain name and optional change specific identity for which you want progress information. ',
  },
)

export type DescribeDomainChangeProgressRequest = Static<
  typeof DescribeDomainChangeProgressRequestSchema
>

export const DescribeElasticsearchDomainConfigRequestSchema = Type.Object(
  {},
  {
    ref: 'DescribeElasticsearchDomainConfigRequest',
    description:
      ' Container for the parameters to the <code>DescribeElasticsearchDomainConfig</code> operation. Specifies the domain name for which you want configuration information.',
  },
)

export type DescribeElasticsearchDomainConfigRequest = Static<
  typeof DescribeElasticsearchDomainConfigRequestSchema
>

export const DescribeElasticsearchDomainRequestSchema = Type.Object(
  {},
  {
    ref: 'DescribeElasticsearchDomainRequest',
    description:
      'Container for the parameters to the <code><a>DescribeElasticsearchDomain</a></code> operation.',
  },
)

export type DescribeElasticsearchDomainRequest = Static<
  typeof DescribeElasticsearchDomainRequestSchema
>

export const DomainNameListSchema = Type.Array(DomainNameSchema, {
  ref: 'DomainNameList',
  description: 'A list of Elasticsearch domain names.',
})

export type DomainNameList = Static<typeof DomainNameListSchema>

export const DescribeElasticsearchDomainsRequestSchema = Type.Object(
  {
    DomainNames: Type.Intersect([
      DomainNameListSchema,
      Type.Any({ description: 'The Elasticsearch domains for which you want information.' }),
    ]),
  },
  {
    ref: 'DescribeElasticsearchDomainsRequest',
    description:
      'Container for the parameters to the <code><a>DescribeElasticsearchDomains</a></code> operation. By default, the API returns the status of all Elasticsearch domains.',
  },
)

export type DescribeElasticsearchDomainsRequest = Static<
  typeof DescribeElasticsearchDomainsRequestSchema
>

export const DescribeElasticsearchInstanceTypeLimitsRequestSchema = Type.Object(
  {},
  {
    ref: 'DescribeElasticsearchInstanceTypeLimitsRequest',
    description:
      ' Container for the parameters to <code> <a>DescribeElasticsearchInstanceTypeLimits</a> </code> operation. ',
  },
)

export type DescribeElasticsearchInstanceTypeLimitsRequest = Static<
  typeof DescribeElasticsearchInstanceTypeLimitsRequestSchema
>

export const FilterListSchema = Type.Array(FilterSchema, { ref: 'FilterList' })

export type FilterList = Static<typeof FilterListSchema>

export const DescribeInboundCrossClusterSearchConnectionsRequestSchema = Type.Object(
  {
    Filters: Type.Optional(
      Type.Intersect([
        FilterListSchema,
        Type.Any({
          description:
            ' A list of filters used to match properties for inbound cross-cluster search connection. Available <code><a>Filter</a></code> names for this operation are: <ul> <li>cross-cluster-search-connection-id</li> <li>source-domain-info.domain-name</li> <li>source-domain-info.owner-id</li> <li>source-domain-info.region</li> <li>destination-domain-info.domain-name</li> </ul> ',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'Set this value to limit the number of results returned. If not specified, defaults to 100.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            ' NextToken is sent in case the earlier API call results contain the NextToken. It is used for pagination.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeInboundCrossClusterSearchConnectionsRequest',
    description:
      'Container for the parameters to the <code><a>DescribeInboundCrossClusterSearchConnections</a></code> operation.',
  },
)

export type DescribeInboundCrossClusterSearchConnectionsRequest = Static<
  typeof DescribeInboundCrossClusterSearchConnectionsRequestSchema
>

export const DescribeOutboundCrossClusterSearchConnectionsRequestSchema = Type.Object(
  {
    Filters: Type.Optional(
      Type.Intersect([
        FilterListSchema,
        Type.Any({
          description:
            ' A list of filters used to match properties for outbound cross-cluster search connection. Available <code><a>Filter</a></code> names for this operation are: <ul> <li>cross-cluster-search-connection-id</li> <li>destination-domain-info.domain-name</li> <li>destination-domain-info.owner-id</li> <li>destination-domain-info.region</li> <li>source-domain-info.domain-name</li> </ul> ',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'Set this value to limit the number of results returned. If not specified, defaults to 100.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            ' NextToken is sent in case the earlier API call results contain the NextToken. It is used for pagination.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeOutboundCrossClusterSearchConnectionsRequest',
    description:
      'Container for the parameters to the <code><a>DescribeOutboundCrossClusterSearchConnections</a></code> operation.',
  },
)

export type DescribeOutboundCrossClusterSearchConnectionsRequest = Static<
  typeof DescribeOutboundCrossClusterSearchConnectionsRequestSchema
>

export const DescribePackagesFilterListSchema = Type.Array(DescribePackagesFilterSchema, {
  ref: 'DescribePackagesFilterList',
  description:
    'A list of <code>DescribePackagesFilter</code> to filter the packages included in a <code>DescribePackages</code> response.',
})

export type DescribePackagesFilterList = Static<typeof DescribePackagesFilterListSchema>

export const DescribePackagesRequestSchema = Type.Object(
  {
    Filters: Type.Optional(
      Type.Intersect([
        DescribePackagesFilterListSchema,
        Type.Any({
          description:
            'Only returns packages that match the <code>DescribePackagesFilterList</code> values.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: 'Limits results to a maximum number of packages.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'Used for pagination. Only necessary if a previous API call includes a non-null NextToken value. If provided, returns results for the next page.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribePackagesRequest',
    description:
      ' Container for request parameters to <code> <a>DescribePackage</a> </code> operation. ',
  },
)

export type DescribePackagesRequest = Static<typeof DescribePackagesRequestSchema>

export const DescribeReservedElasticsearchInstanceOfferingsRequestSchema = Type.Object(
  {},
  {
    ref: 'DescribeReservedElasticsearchInstanceOfferingsRequest',
    description:
      'Container for parameters to <code>DescribeReservedElasticsearchInstanceOfferings</code>',
  },
)

export type DescribeReservedElasticsearchInstanceOfferingsRequest = Static<
  typeof DescribeReservedElasticsearchInstanceOfferingsRequestSchema
>

export const DescribeReservedElasticsearchInstancesRequestSchema = Type.Object(
  {},
  {
    ref: 'DescribeReservedElasticsearchInstancesRequest',
    description: 'Container for parameters to <code>DescribeReservedElasticsearchInstances</code>',
  },
)

export type DescribeReservedElasticsearchInstancesRequest = Static<
  typeof DescribeReservedElasticsearchInstancesRequestSchema
>

export const VpcEndpointIdListSchema = Type.Array(VpcEndpointIdSchema, { ref: 'VpcEndpointIdList' })

export type VpcEndpointIdList = Static<typeof VpcEndpointIdListSchema>

export const DescribeVpcEndpointsRequestSchema = Type.Object(
  {
    VpcEndpointIds: Type.Intersect([
      VpcEndpointIdListSchema,
      Type.Any({
        description: 'The unique identifiers of the endpoints to get information about.',
      }),
    ]),
  },
  {
    ref: 'DescribeVpcEndpointsRequest',
    description:
      'Container for request parameters to the <code><a>DescribeVpcEndpoints</a></code> operation. Specifies the list of VPC endpoints to be described.',
  },
)

export type DescribeVpcEndpointsRequest = Static<typeof DescribeVpcEndpointsRequestSchema>

export const DissociatePackageRequestSchema = Type.Object(
  {},
  {
    ref: 'DissociatePackageRequest',
    description:
      ' Container for request parameters to <code> <a>DissociatePackage</a> </code> operation. ',
  },
)

export type DissociatePackageRequest = Static<typeof DissociatePackageRequestSchema>

export const DryRunSchema = Type.Boolean({ ref: 'DryRun' })

export type DryRun = Static<typeof DryRunSchema>

export const GetCompatibleElasticsearchVersionsRequestSchema = Type.Object(
  {},
  {
    ref: 'GetCompatibleElasticsearchVersionsRequest',
    description:
      ' Container for request parameters to <code> <a>GetCompatibleElasticsearchVersions</a> </code> operation. ',
  },
)

export type GetCompatibleElasticsearchVersionsRequest = Static<
  typeof GetCompatibleElasticsearchVersionsRequestSchema
>

export const GetPackageVersionHistoryRequestSchema = Type.Object(
  {},
  {
    ref: 'GetPackageVersionHistoryRequest',
    description:
      ' Container for request parameters to <code> <a>GetPackageVersionHistory</a> </code> operation. ',
  },
)

export type GetPackageVersionHistoryRequest = Static<typeof GetPackageVersionHistoryRequestSchema>

export const GetUpgradeHistoryRequestSchema = Type.Object(
  {},
  {
    ref: 'GetUpgradeHistoryRequest',
    description:
      ' Container for request parameters to <code> <a>GetUpgradeHistory</a> </code> operation. ',
  },
)

export type GetUpgradeHistoryRequest = Static<typeof GetUpgradeHistoryRequestSchema>

export const GetUpgradeStatusRequestSchema = Type.Object(
  {},
  {
    ref: 'GetUpgradeStatusRequest',
    description:
      ' Container for request parameters to <code> <a>GetUpgradeStatus</a> </code> operation. ',
  },
)

export type GetUpgradeStatusRequest = Static<typeof GetUpgradeStatusRequestSchema>

export const InstanceCountSchema = Type.Integer({
  ref: 'InstanceCount',
  minimum: 1,
  description: 'Specifies the number of EC2 instances in the Elasticsearch domain.',
})

export type InstanceCount = Static<typeof InstanceCountSchema>

export const InstanceRoleSchema = Type.String({ ref: 'InstanceRole' })

export type InstanceRole = Static<typeof InstanceRoleSchema>

export const ListDomainNamesRequestSchema = Type.Object(
  {},
  {
    ref: 'ListDomainNamesRequest',
    description:
      ' Container for the parameters to the <code><a>ListDomainNames</a></code> operation.',
  },
)

export type ListDomainNamesRequest = Static<typeof ListDomainNamesRequestSchema>

export const ListDomainsForPackageRequestSchema = Type.Object(
  {},
  {
    ref: 'ListDomainsForPackageRequest',
    description:
      ' Container for request parameters to <code> <a>ListDomainsForPackage</a> </code> operation. ',
  },
)

export type ListDomainsForPackageRequest = Static<typeof ListDomainsForPackageRequestSchema>

export const ListElasticsearchInstanceTypesRequestSchema = Type.Object(
  {},
  {
    ref: 'ListElasticsearchInstanceTypesRequest',
    description:
      ' Container for the parameters to the <code> <a>ListElasticsearchInstanceTypes</a> </code> operation. ',
  },
)

export type ListElasticsearchInstanceTypesRequest = Static<
  typeof ListElasticsearchInstanceTypesRequestSchema
>

export const ListElasticsearchVersionsRequestSchema = Type.Object(
  {},
  {
    ref: 'ListElasticsearchVersionsRequest',
    description:
      '<p> Container for the parameters to the <code> <a>ListElasticsearchVersions</a> </code> operation. <p> Use <code> <a>MaxResults</a> </code> to control the maximum number of results to retrieve in a single call. </p> <p> Use <code> <a>NextToken</a> </code> in response to retrieve more results. If the received response does not contain a NextToken, then there are no more results to retrieve. </p> </p>',
  },
)

export type ListElasticsearchVersionsRequest = Static<typeof ListElasticsearchVersionsRequestSchema>

export const ListPackagesForDomainRequestSchema = Type.Object(
  {},
  {
    ref: 'ListPackagesForDomainRequest',
    description:
      ' Container for request parameters to <code> <a>ListPackagesForDomain</a> </code> operation. ',
  },
)

export type ListPackagesForDomainRequest = Static<typeof ListPackagesForDomainRequestSchema>

export const ListTagsRequestSchema = Type.Object(
  {},
  {
    ref: 'ListTagsRequest',
    description:
      'Container for the parameters to the <code><a>ListTags</a></code> operation. Specify the <code>ARN</code> for the Elasticsearch domain to which the tags are attached that you want to view are attached.',
  },
)

export type ListTagsRequest = Static<typeof ListTagsRequestSchema>

export const ListVpcEndpointAccessRequestSchema = Type.Object(
  {},
  {
    ref: 'ListVpcEndpointAccessRequest',
    description:
      'Retrieves information about each principal that is allowed to access a given Amazon OpenSearch Service domain through the use of an interface VPC endpoint',
  },
)

export type ListVpcEndpointAccessRequest = Static<typeof ListVpcEndpointAccessRequestSchema>

export const ListVpcEndpointsForDomainRequestSchema = Type.Object(
  {},
  {
    ref: 'ListVpcEndpointsForDomainRequest',
    description:
      'Container for request parameters to the <code><a>ListVpcEndpointsForDomain</a></code> operation. Specifies the domain whose VPC endpoints will be listed.',
  },
)

export type ListVpcEndpointsForDomainRequest = Static<typeof ListVpcEndpointsForDomainRequestSchema>

export const ListVpcEndpointsRequestSchema = Type.Object(
  {},
  {
    ref: 'ListVpcEndpointsRequest',
    description:
      'Container for request parameters to the <code><a>ListVpcEndpoints</a></code> operation.',
  },
)

export type ListVpcEndpointsRequest = Static<typeof ListVpcEndpointsRequestSchema>

export const LogTypeSchema = Type.Union(
  [
    Type.Literal('INDEX_SLOW_LOGS'),
    Type.Literal('SEARCH_SLOW_LOGS'),
    Type.Literal('ES_APPLICATION_LOGS'),
    Type.Literal('AUDIT_LOGS'),
  ],
  {
    ref: 'LogType',
    description:
      'Type of Log File, it can be one of the following: <ul> <li>INDEX_SLOW_LOGS: Index slow logs contain insert requests that took more time than configured index query log threshold to execute.</li> <li>SEARCH_SLOW_LOGS: Search slow logs contain search queries that took more time than configured search query log threshold to execute.</li> <li>ES_APPLICATION_LOGS: Elasticsearch application logs contain information about errors and warnings raised during the operation of the service and can be useful for troubleshooting.</li> <li>AUDIT_LOGS: Audit logs contain records of user requests for access from the domain.</li> </ul> ',
  },
)

export type LogType = Static<typeof LogTypeSchema>

export const PurchaseReservedElasticsearchInstanceOfferingRequestSchema = Type.Object(
  {
    ReservedElasticsearchInstanceOfferingId: Type.Intersect([
      GUIDSchema,
      Type.Any({
        description: 'The ID of the reserved Elasticsearch instance offering to purchase.',
      }),
    ]),
    ReservationName: Type.Intersect([
      ReservationTokenSchema,
      Type.Any({ description: 'A customer-specified identifier to track this reservation.' }),
    ]),
    InstanceCount: Type.Optional(
      Type.Intersect([
        InstanceCountSchema,
        Type.Any({ description: 'The number of Elasticsearch instances to reserve.' }),
      ]),
    ),
  },
  {
    ref: 'PurchaseReservedElasticsearchInstanceOfferingRequest',
    description:
      'Container for parameters to <code>PurchaseReservedElasticsearchInstanceOffering</code>',
  },
)

export type PurchaseReservedElasticsearchInstanceOfferingRequest = Static<
  typeof PurchaseReservedElasticsearchInstanceOfferingRequestSchema
>

export const RejectInboundCrossClusterSearchConnectionRequestSchema = Type.Object(
  {},
  {
    ref: 'RejectInboundCrossClusterSearchConnectionRequest',
    description:
      'Container for the parameters to the <code><a>RejectInboundCrossClusterSearchConnection</a></code> operation.',
  },
)

export type RejectInboundCrossClusterSearchConnectionRequest = Static<
  typeof RejectInboundCrossClusterSearchConnectionRequestSchema
>

export const RemoveTagsRequestSchema = Type.Object(
  {
    ARN: Type.Intersect([
      ARNSchema,
      Type.Any({
        description:
          'Specifies the <code>ARN</code> for the Elasticsearch domain from which you want to delete the specified tags.',
      }),
    ]),
    TagKeys: Type.Intersect([
      StringListSchema,
      Type.Any({
        description:
          'Specifies the <code>TagKey</code> list which you want to remove from the Elasticsearch domain.',
      }),
    ]),
  },
  {
    ref: 'RemoveTagsRequest',
    description:
      'Container for the parameters to the <code><a>RemoveTags</a></code> operation. Specify the <code>ARN</code> for the Elasticsearch domain from which you want to remove the specified <code>TagKey</code>.',
  },
)

export type RemoveTagsRequest = Static<typeof RemoveTagsRequestSchema>

export const RevokeVpcEndpointAccessRequestSchema = Type.Object(
  {
    Account: Type.Intersect([
      AWSAccountSchema,
      Type.Any({ description: 'The account ID to revoke access from.' }),
    ]),
  },
  {
    ref: 'RevokeVpcEndpointAccessRequest',
    description:
      'Revokes access to an Amazon OpenSearch Service domain that was provided through an interface VPC endpoint.',
  },
)

export type RevokeVpcEndpointAccessRequest = Static<typeof RevokeVpcEndpointAccessRequestSchema>

export const StartElasticsearchServiceSoftwareUpdateRequestSchema = Type.Object(
  {
    DomainName: Type.Intersect([
      DomainNameSchema,
      Type.Any({
        description:
          'The name of the domain that you want to update to the latest service software.',
      }),
    ]),
  },
  {
    ref: 'StartElasticsearchServiceSoftwareUpdateRequest',
    description:
      'Container for the parameters to the <code><a>StartElasticsearchServiceSoftwareUpdate</a></code> operation. Specifies the name of the Elasticsearch domain that you wish to schedule a service software update on.',
  },
)

export type StartElasticsearchServiceSoftwareUpdateRequest = Static<
  typeof StartElasticsearchServiceSoftwareUpdateRequestSchema
>

export const UpdateElasticsearchDomainConfigRequestSchema = Type.Object(
  {
    ElasticsearchClusterConfig: Type.Optional(
      Type.Intersect([
        ElasticsearchClusterConfigSchema,
        Type.Any({
          description: 'The type and number of instances to instantiate for the domain cluster.',
        }),
      ]),
    ),
    EBSOptions: Type.Optional(
      Type.Intersect([
        EBSOptionsSchema,
        Type.Any({
          description: 'Specify the type and size of the EBS volume that you want to use. ',
        }),
      ]),
    ),
    SnapshotOptions: Type.Optional(
      Type.Intersect([
        SnapshotOptionsSchema,
        Type.Any({
          description:
            'Option to set the time, in UTC format, for the daily automated snapshot. Default value is <code>0</code> hours. ',
        }),
      ]),
    ),
    VPCOptions: Type.Optional(
      Type.Intersect([
        VPCOptionsSchema,
        Type.Any({
          description:
            'Options to specify the subnets and security groups for VPC endpoint. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-vpc.html#es-creating-vpc" target="_blank">Creating a VPC</a> in <i>VPC Endpoints for Amazon Elasticsearch Service Domains</i>',
        }),
      ]),
    ),
    CognitoOptions: Type.Optional(
      Type.Intersect([
        CognitoOptionsSchema,
        Type.Any({
          description:
            'Options to specify the Cognito user and identity pools for Kibana authentication. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-cognito-auth.html" target="_blank">Amazon Cognito Authentication for Kibana</a>.',
        }),
      ]),
    ),
    AdvancedOptions: Type.Optional(
      Type.Intersect([
        AdvancedOptionsSchema,
        Type.Any({
          description:
            'Modifies the advanced option to allow references to indices in an HTTP request body. Must be <code>false</code> when configuring access to individual sub-resources. By default, the value is <code>true</code>. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-advanced-options" target="_blank">Configuration Advanced Options</a> for more information.',
        }),
      ]),
    ),
    AccessPolicies: Type.Optional(
      Type.Intersect([
        PolicyDocumentSchema,
        Type.Any({ description: 'IAM access policy as a JSON-formatted string.' }),
      ]),
    ),
    LogPublishingOptions: Type.Optional(
      Type.Intersect([
        LogPublishingOptionsSchema,
        Type.Any({
          description:
            'Map of <code>LogType</code> and <code>LogPublishingOption</code>, each containing options to publish a given type of Elasticsearch log.',
        }),
      ]),
    ),
    DomainEndpointOptions: Type.Optional(
      Type.Intersect([
        DomainEndpointOptionsSchema,
        Type.Any({
          description:
            'Options to specify configuration that will be applied to the domain endpoint.',
        }),
      ]),
    ),
    AdvancedSecurityOptions: Type.Optional(
      Type.Intersect([
        AdvancedSecurityOptionsInputSchema,
        Type.Any({ description: 'Specifies advanced security options.' }),
      ]),
    ),
    NodeToNodeEncryptionOptions: Type.Optional(
      Type.Intersect([
        NodeToNodeEncryptionOptionsSchema,
        Type.Any({ description: 'Specifies the NodeToNodeEncryptionOptions.' }),
      ]),
    ),
    EncryptionAtRestOptions: Type.Optional(
      Type.Intersect([
        EncryptionAtRestOptionsSchema,
        Type.Any({ description: 'Specifies the Encryption At Rest Options.' }),
      ]),
    ),
    AutoTuneOptions: Type.Optional(
      Type.Intersect([
        AutoTuneOptionsSchema,
        Type.Any({ description: 'Specifies Auto-Tune options.' }),
      ]),
    ),
    DryRun: Type.Optional(
      Type.Intersect([
        DryRunSchema,
        Type.Any({
          description:
            ' This flag, when set to True, specifies whether the <code>UpdateElasticsearchDomain</code> request should return the results of validation checks without actually applying the change. This flag, when set to True, specifies the deployment mechanism through which the update shall be applied on the domain. This will not actually perform the Update. ',
        }),
      ]),
    ),
  },
  {
    ref: 'UpdateElasticsearchDomainConfigRequest',
    description:
      'Container for the parameters to the <code><a>UpdateElasticsearchDomain</a></code> operation. Specifies the type and number of instances in the domain cluster.',
  },
)

export type UpdateElasticsearchDomainConfigRequest = Static<
  typeof UpdateElasticsearchDomainConfigRequestSchema
>

export const UpdatePackageRequestSchema = Type.Object(
  {
    PackageID: Type.Intersect([
      PackageIDSchema,
      Type.Any({ description: 'Unique identifier for the package.' }),
    ]),
    PackageSource: PackageSourceSchema,
    PackageDescription: Type.Optional(
      Type.Intersect([
        PackageDescriptionSchema,
        Type.Any({ description: 'New description of the package.' }),
      ]),
    ),
    CommitMessage: Type.Optional(
      Type.Intersect([
        CommitMessageSchema,
        Type.Any({
          description:
            'An info message for the new version which will be shown as part of <code>GetPackageVersionHistoryResponse</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'UpdatePackageRequest',
    description:
      ' Container for request parameters to <code> <a>UpdatePackage</a> </code> operation. ',
  },
)

export type UpdatePackageRequest = Static<typeof UpdatePackageRequestSchema>

export const UpdateVpcEndpointRequestSchema = Type.Object(
  {
    VpcEndpointId: Type.Intersect([
      VpcEndpointIdSchema,
      Type.Any({ description: 'Unique identifier of the VPC endpoint to be updated.' }),
    ]),
    VpcOptions: Type.Intersect([
      VPCOptionsSchema,
      Type.Any({ description: 'The security groups and/or subnets to add, remove, or modify.' }),
    ]),
  },
  {
    ref: 'UpdateVpcEndpointRequest',
    description: 'Modifies an Amazon OpenSearch Service-managed interface VPC endpoint.',
  },
)

export type UpdateVpcEndpointRequest = Static<typeof UpdateVpcEndpointRequestSchema>

export const UpgradeElasticsearchDomainRequestSchema = Type.Object(
  {
    DomainName: DomainNameSchema,
    TargetVersion: Type.Intersect([
      ElasticsearchVersionStringSchema,
      Type.Any({
        description: 'The version of Elasticsearch that you intend to upgrade the domain to.',
      }),
    ]),
    PerformCheckOnly: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            ' This flag, when set to True, indicates that an Upgrade Eligibility Check needs to be performed. This will not actually perform the Upgrade. ',
        }),
      ]),
    ),
  },
  {
    ref: 'UpgradeElasticsearchDomainRequest',
    description:
      ' Container for request parameters to <code> <a>UpgradeElasticsearchDomain</a> </code> operation. ',
  },
)

export type UpgradeElasticsearchDomainRequest = Static<
  typeof UpgradeElasticsearchDomainRequestSchema
>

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
