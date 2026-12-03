import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const OwnerIdSchema = v.pipe(
  v.pipe(v.string(), v.codePoints(12)),
  v.metadata({ ref: 'OwnerId' }),
)

export type OwnerId = v.InferOutput<typeof OwnerIdSchema>

export const DomainNameSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/[a-z][a-z0-9\-]+/), v.minCodePoints(3), v.maxCodePoints(28)),
    v.description(
      'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
    ),
  ),
  v.metadata({ ref: 'DomainName' }),
)

export type DomainName = v.InferOutput<typeof DomainNameSchema>

export const RegionSchema = v.pipe(v.string(), v.metadata({ ref: 'Region' }))

export type Region = v.InferOutput<typeof RegionSchema>

export const DomainInformationSchema = v.pipe(
  v.object({
    OwnerId: v.optional(OwnerIdSchema),
    DomainName: DomainNameSchema,
    Region: v.optional(RegionSchema),
  }),
  v.metadata({ ref: 'DomainInformation' }),
)

export type DomainInformation = v.InferOutput<typeof DomainInformationSchema>

export const CrossClusterSearchConnectionIdSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'CrossClusterSearchConnectionId' }),
)

export type CrossClusterSearchConnectionId = v.InferOutput<
  typeof CrossClusterSearchConnectionIdSchema
>

export const InboundCrossClusterSearchConnectionStatusCodeSchema = v.pipe(
  v.picklist(['PENDING_ACCEPTANCE', 'APPROVED', 'REJECTING', 'REJECTED', 'DELETING', 'DELETED']),
  v.metadata({ ref: 'InboundCrossClusterSearchConnectionStatusCode' }),
)

export type InboundCrossClusterSearchConnectionStatusCode = v.InferOutput<
  typeof InboundCrossClusterSearchConnectionStatusCodeSchema
>

export const CrossClusterSearchConnectionStatusMessageSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'CrossClusterSearchConnectionStatusMessage' }),
)

export type CrossClusterSearchConnectionStatusMessage = v.InferOutput<
  typeof CrossClusterSearchConnectionStatusMessageSchema
>

export const InboundCrossClusterSearchConnectionStatusSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'InboundCrossClusterSearchConnectionStatus' }),
)

export type InboundCrossClusterSearchConnectionStatus = v.InferOutput<
  typeof InboundCrossClusterSearchConnectionStatusSchema
>

export const InboundCrossClusterSearchConnectionSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'InboundCrossClusterSearchConnection' }),
)

export type InboundCrossClusterSearchConnection = v.InferOutput<
  typeof InboundCrossClusterSearchConnectionSchema
>

export const AcceptInboundCrossClusterSearchConnectionResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'AcceptInboundCrossClusterSearchConnectionResponse' }),
)

export type AcceptInboundCrossClusterSearchConnectionResponse = v.InferOutput<
  typeof AcceptInboundCrossClusterSearchConnectionResponseSchema
>

export const ResourceNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceNotFoundException' }),
)

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const LimitExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'LimitExceededException' }),
)

export type LimitExceededException = v.InferOutput<typeof LimitExceededExceptionSchema>

export const DisabledOperationExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'DisabledOperationException' }),
)

export type DisabledOperationException = v.InferOutput<typeof DisabledOperationExceptionSchema>

export const TagKeySchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
    v.description(
      'A string of length from 1 to 128 characters that specifies the key for a Tag. Tag keys must be unique for the Elasticsearch domain to which they are attached.',
    ),
  ),
  v.metadata({ ref: 'TagKey' }),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256)),
    v.description(
      'A string of length from 0 to 256 characters that specifies the value for a Tag. Tag values can be null and do not have to be unique in a tag set.',
    ),
  ),
  v.metadata({ ref: 'TagValue' }),
)

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Tag' }),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const BaseExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'BaseException' }))

export type BaseException = v.InferOutput<typeof BaseExceptionSchema>

export const ValidationExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ValidationException' }))

export type ValidationException = v.InferOutput<typeof ValidationExceptionSchema>

export const InternalExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'InternalException' }))

export type InternalException = v.InferOutput<typeof InternalExceptionSchema>

export const PackageIDSchema = v.pipe(v.string(), v.metadata({ ref: 'PackageID' }))

export type PackageID = v.InferOutput<typeof PackageIDSchema>

export const PackageNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-z][a-z0-9\-]+/), v.minCodePoints(3), v.maxCodePoints(28)),
  v.metadata({ ref: 'PackageName' }),
)

export type PackageName = v.InferOutput<typeof PackageNameSchema>

export const PackageTypeSchema = v.pipe(
  v.literal('TXT-DICTIONARY'),
  v.metadata({ ref: 'PackageType' }),
)

export type PackageType = v.InferOutput<typeof PackageTypeSchema>

export const LastUpdatedSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'LastUpdated' }),
)

export type LastUpdated = v.InferOutput<typeof LastUpdatedSchema>

export const DomainPackageStatusSchema = v.pipe(
  v.picklist([
    'ASSOCIATING',
    'ASSOCIATION_FAILED',
    'ACTIVE',
    'DISSOCIATING',
    'DISSOCIATION_FAILED',
  ]),
  v.metadata({ ref: 'DomainPackageStatus' }),
)

export type DomainPackageStatus = v.InferOutput<typeof DomainPackageStatusSchema>

export const PackageVersionSchema = v.pipe(v.string(), v.metadata({ ref: 'PackageVersion' }))

export type PackageVersion = v.InferOutput<typeof PackageVersionSchema>

export const ReferencePathSchema = v.pipe(v.string(), v.metadata({ ref: 'ReferencePath' }))

export type ReferencePath = v.InferOutput<typeof ReferencePathSchema>

export const ErrorTypeSchema = v.pipe(v.string(), v.metadata({ ref: 'ErrorType' }))

export type ErrorType = v.InferOutput<typeof ErrorTypeSchema>

export const ErrorMessageSchema = v.pipe(v.string(), v.metadata({ ref: 'ErrorMessage' }))

export type ErrorMessage = v.InferOutput<typeof ErrorMessageSchema>

export const ErrorDetailsSchema = v.pipe(
  v.partial(v.object({ ErrorType: ErrorTypeSchema, ErrorMessage: ErrorMessageSchema })),
  v.metadata({ ref: 'ErrorDetails' }),
)

export type ErrorDetails = v.InferOutput<typeof ErrorDetailsSchema>

export const DomainPackageDetailsSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'DomainPackageDetails' }),
)

export type DomainPackageDetails = v.InferOutput<typeof DomainPackageDetailsSchema>

export const AssociatePackageResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'AssociatePackageResponse' }),
)

export type AssociatePackageResponse = v.InferOutput<typeof AssociatePackageResponseSchema>

export const AccessDeniedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'AccessDeniedException' }),
)

export type AccessDeniedException = v.InferOutput<typeof AccessDeniedExceptionSchema>

export const ConflictExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ConflictException' }))

export type ConflictException = v.InferOutput<typeof ConflictExceptionSchema>

export const PrincipalTypeSchema = v.pipe(
  v.pipe(
    v.picklist(['AWS_ACCOUNT', 'AWS_SERVICE']),
    v.description(
      'Specifies the type of AWS account permitted to manage VPC endpoints.: <ul> <li>AWS_ACCOUNT: Indicates that the account is owned by an AWS user.</li> <li>AWS_SERVICE: Indicates the the account is owned by an AWS service.</li> </ul> ',
    ),
  ),
  v.metadata({ ref: 'PrincipalType' }),
)

export type PrincipalType = v.InferOutput<typeof PrincipalTypeSchema>

export const StringSchema = v.pipe(v.string(), v.metadata({ ref: 'String' }))

export type String = v.InferOutput<typeof StringSchema>

export const AuthorizedPrincipalSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'AuthorizedPrincipal' }),
)

export type AuthorizedPrincipal = v.InferOutput<typeof AuthorizedPrincipalSchema>

export const AuthorizeVpcEndpointAccessResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'AuthorizeVpcEndpointAccessResponse' }),
)

export type AuthorizeVpcEndpointAccessResponse = v.InferOutput<
  typeof AuthorizeVpcEndpointAccessResponseSchema
>

export const BooleanSchema = v.pipe(v.boolean(), v.metadata({ ref: 'Boolean' }))

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const DeploymentStatusSchema = v.pipe(
  v.picklist(['PENDING_UPDATE', 'IN_PROGRESS', 'COMPLETED', 'NOT_ELIGIBLE', 'ELIGIBLE']),
  v.metadata({ ref: 'DeploymentStatus' }),
)

export type DeploymentStatus = v.InferOutput<typeof DeploymentStatusSchema>

export const DeploymentCloseDateTimeStampSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'DeploymentCloseDateTimeStamp' }),
)

export type DeploymentCloseDateTimeStamp = v.InferOutput<typeof DeploymentCloseDateTimeStampSchema>

export const ServiceSoftwareOptionsSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ServiceSoftwareOptions' }),
)

export type ServiceSoftwareOptions = v.InferOutput<typeof ServiceSoftwareOptionsSchema>

export const CancelElasticsearchServiceSoftwareUpdateResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'CancelElasticsearchServiceSoftwareUpdateResponse' }),
)

export type CancelElasticsearchServiceSoftwareUpdateResponse = v.InferOutput<
  typeof CancelElasticsearchServiceSoftwareUpdateResponseSchema
>

export const DomainIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
    v.description('Unique identifier for an Elasticsearch domain.'),
  ),
  v.metadata({ ref: 'DomainId' }),
)

export type DomainId = v.InferOutput<typeof DomainIdSchema>

export const ARNSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'The Amazon Resource Name (ARN) of the Elasticsearch domain. See <a href="http://docs.aws.amazon.com/IAM/latest/UserGuide/index.html?Using_Identifiers.html" target="_blank">Identifiers for IAM Entities</a> in <i>Using AWS Identity and Access Management</i> for more information.',
    ),
  ),
  v.metadata({ ref: 'ARN' }),
)

export type ARN = v.InferOutput<typeof ARNSchema>

export const ServiceUrlSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'The endpoint to which service requests are submitted. For example, <code>search-imdb-movies-oopcnjfn6ugofer3zx5iadxxca.eu-west-1.es.amazonaws.com</code> or <code>doc-imdb-movies-oopcnjfn6ugofer3zx5iadxxca.eu-west-1.es.amazonaws.com</code>.',
    ),
  ),
  v.metadata({ ref: 'ServiceUrl' }),
)

export type ServiceUrl = v.InferOutput<typeof ServiceUrlSchema>

export const EndpointsMapSchema = v.pipe(
  v.record(v.string(), ServiceUrlSchema),
  v.metadata({ ref: 'EndpointsMap' }),
)

export type EndpointsMap = v.InferOutput<typeof EndpointsMapSchema>

export const ElasticsearchVersionStringSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[0-9]{1}\.[0-9]{1,2}$|^OpenSearch_[0-9]{1,2}\.[0-9]{1,2}$/)),
  v.metadata({ ref: 'ElasticsearchVersionString' }),
)

export type ElasticsearchVersionString = v.InferOutput<typeof ElasticsearchVersionStringSchema>

export const ESPartitionInstanceTypeSchema = v.pipe(
  v.picklist([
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
  v.metadata({ ref: 'ESPartitionInstanceType' }),
)

export type ESPartitionInstanceType = v.InferOutput<typeof ESPartitionInstanceTypeSchema>

export const IntegerClassSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'IntegerClass' }),
)

export type IntegerClass = v.InferOutput<typeof IntegerClassSchema>

export const ZoneAwarenessConfigSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ZoneAwarenessConfig' }),
)

export type ZoneAwarenessConfig = v.InferOutput<typeof ZoneAwarenessConfigSchema>

export const ESWarmPartitionInstanceTypeSchema = v.pipe(
  v.picklist(['ultrawarm1.medium.elasticsearch', 'ultrawarm1.large.elasticsearch']),
  v.metadata({ ref: 'ESWarmPartitionInstanceType' }),
)

export type ESWarmPartitionInstanceType = v.InferOutput<typeof ESWarmPartitionInstanceTypeSchema>

export const ColdStorageOptionsSchema = v.pipe(
  v.pipe(
    v.object({
      Enabled: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Enable cold storage option. Accepted values true or false')),
      ]),
    }),
    v.description('Specifies the configuration for cold storage options such as enabled'),
  ),
  v.metadata({ ref: 'ColdStorageOptions' }),
)

export type ColdStorageOptions = v.InferOutput<typeof ColdStorageOptionsSchema>

export const ElasticsearchClusterConfigSchema = v.pipe(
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
  v.metadata({ ref: 'ElasticsearchClusterConfig' }),
)

export type ElasticsearchClusterConfig = v.InferOutput<typeof ElasticsearchClusterConfigSchema>

export const VolumeTypeSchema = v.pipe(
  v.pipe(
    v.picklist(['standard', 'gp2', 'io1', 'gp3']),
    v.description(
      ' The type of EBS volume, standard, gp2, gp3 or io1. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-ebs" target="_blank">Configuring EBS-based Storage</a>for more information.',
    ),
  ),
  v.metadata({ ref: 'VolumeType' }),
)

export type VolumeType = v.InferOutput<typeof VolumeTypeSchema>

export const EBSOptionsSchema = v.pipe(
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
  v.metadata({ ref: 'EBSOptions' }),
)

export type EBSOptions = v.InferOutput<typeof EBSOptionsSchema>

export const PolicyDocumentSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'Access policy rules for an Elasticsearch domain service endpoints. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-access-policies" target="_blank">Configuring Access Policies</a> in the <i>Amazon Elasticsearch Service Developer Guide</i>. The maximum size of a policy document is 100 KB.',
    ),
  ),
  v.metadata({ ref: 'PolicyDocument' }),
)

export type PolicyDocument = v.InferOutput<typeof PolicyDocumentSchema>

export const SnapshotOptionsSchema = v.pipe(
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
  v.metadata({ ref: 'SnapshotOptions' }),
)

export type SnapshotOptions = v.InferOutput<typeof SnapshotOptionsSchema>

export const StringListSchema = v.pipe(v.array(StringSchema), v.metadata({ ref: 'StringList' }))

export type StringList = v.InferOutput<typeof StringListSchema>

export const VPCDerivedInfoSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'VPCDerivedInfo' }),
)

export type VPCDerivedInfo = v.InferOutput<typeof VPCDerivedInfoSchema>

export const UserPoolIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\w-]+_[0-9a-zA-Z]+/), v.minCodePoints(1), v.maxCodePoints(55)),
  v.metadata({ ref: 'UserPoolId' }),
)

export type UserPoolId = v.InferOutput<typeof UserPoolIdSchema>

export const IdentityPoolIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\w-]+:[0-9a-f-]+/), v.minCodePoints(1), v.maxCodePoints(55)),
  v.metadata({ ref: 'IdentityPoolId' }),
)

export type IdentityPoolId = v.InferOutput<typeof IdentityPoolIdSchema>

export const RoleArnSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
  v.metadata({ ref: 'RoleArn' }),
)

export type RoleArn = v.InferOutput<typeof RoleArnSchema>

export const CognitoOptionsSchema = v.pipe(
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
  v.metadata({ ref: 'CognitoOptions' }),
)

export type CognitoOptions = v.InferOutput<typeof CognitoOptionsSchema>

export const KmsKeyIdSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
  v.metadata({ ref: 'KmsKeyId' }),
)

export type KmsKeyId = v.InferOutput<typeof KmsKeyIdSchema>

export const EncryptionAtRestOptionsSchema = v.pipe(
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
  v.metadata({ ref: 'EncryptionAtRestOptions' }),
)

export type EncryptionAtRestOptions = v.InferOutput<typeof EncryptionAtRestOptionsSchema>

export const NodeToNodeEncryptionOptionsSchema = v.pipe(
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
  v.metadata({ ref: 'NodeToNodeEncryptionOptions' }),
)

export type NodeToNodeEncryptionOptions = v.InferOutput<typeof NodeToNodeEncryptionOptionsSchema>

export const AdvancedOptionsSchema = v.pipe(
  v.pipe(
    v.record(v.string(), StringSchema),
    v.description(
      '<p> Exposes select native Elasticsearch configuration values from <code>elasticsearch.yml</code>. Currently, the following advanced options are available:</p> <ul> <li>Option to allow references to indices in an HTTP request body. Must be <code>false</code> when configuring access to individual sub-resources. By default, the value is <code>true</code>. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-advanced-options" target="_blank">Configuration Advanced Options</a> for more information.</li> <li>Option to specify the percentage of heap space that is allocated to field data. By default, this setting is unbounded.</li> </ul> <p>For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-advanced-options">Configuring Advanced Options</a>.</p>',
    ),
  ),
  v.metadata({ ref: 'AdvancedOptions' }),
)

export type AdvancedOptions = v.InferOutput<typeof AdvancedOptionsSchema>

export const CloudWatchLogsLogGroupArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('ARN of the Cloudwatch log group to which log needs to be published.'),
  ),
  v.metadata({ ref: 'CloudWatchLogsLogGroupArn' }),
)

export type CloudWatchLogsLogGroupArn = v.InferOutput<typeof CloudWatchLogsLogGroupArnSchema>

export const LogPublishingOptionSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'LogPublishingOption' }),
)

export type LogPublishingOption = v.InferOutput<typeof LogPublishingOptionSchema>

export const LogPublishingOptionsSchema = v.pipe(
  v.record(v.string(), LogPublishingOptionSchema),
  v.metadata({ ref: 'LogPublishingOptions' }),
)

export type LogPublishingOptions = v.InferOutput<typeof LogPublishingOptionsSchema>

export const TLSSecurityPolicySchema = v.pipe(
  v.picklist(['Policy-Min-TLS-1-0-2019-07', 'Policy-Min-TLS-1-2-2019-07']),
  v.metadata({ ref: 'TLSSecurityPolicy' }),
)

export type TLSSecurityPolicy = v.InferOutput<typeof TLSSecurityPolicySchema>

export const DomainNameFqdnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^(((?!-)[A-Za-z0-9-]{0,62}[A-Za-z0-9])\.)+((?!-)[A-Za-z0-9-]{1,62}[A-Za-z0-9])$/),
    v.minCodePoints(1),
    v.maxCodePoints(255),
  ),
  v.metadata({ ref: 'DomainNameFqdn' }),
)

export type DomainNameFqdn = v.InferOutput<typeof DomainNameFqdnSchema>

export const DomainEndpointOptionsSchema = v.pipe(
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
          v.pipe(v.any(), v.description('Specify ACM certificate ARN for your custom endpoint.')),
        ]),
      }),
    ),
    v.description('Options to configure endpoint for the Elasticsearch domain.'),
  ),
  v.metadata({ ref: 'DomainEndpointOptions' }),
)

export type DomainEndpointOptions = v.InferOutput<typeof DomainEndpointOptionsSchema>

export const SAMLMetadataSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1048576)),
  v.metadata({ ref: 'SAMLMetadata' }),
)

export type SAMLMetadata = v.InferOutput<typeof SAMLMetadataSchema>

export const SAMLEntityIdSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(8), v.maxCodePoints(512)),
  v.metadata({ ref: 'SAMLEntityId' }),
)

export type SAMLEntityId = v.InferOutput<typeof SAMLEntityIdSchema>

export const SAMLIdpSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'SAMLIdp' }),
)

export type SAMLIdp = v.InferOutput<typeof SAMLIdpSchema>

export const SAMLOptionsOutputSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'SAMLOptionsOutput' }),
)

export type SAMLOptionsOutput = v.InferOutput<typeof SAMLOptionsOutputSchema>

export const DisableTimestampSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'DisableTimestamp' }),
)

export type DisableTimestamp = v.InferOutput<typeof DisableTimestampSchema>

export const AdvancedSecurityOptionsSchema = v.pipe(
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
  ),
  v.metadata({ ref: 'AdvancedSecurityOptions' }),
)

export type AdvancedSecurityOptions = v.InferOutput<typeof AdvancedSecurityOptionsSchema>

export const AutoTuneStateSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'AutoTuneState' }),
)

export type AutoTuneState = v.InferOutput<typeof AutoTuneStateSchema>

export const AutoTuneOptionsOutputSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'AutoTuneOptionsOutput' }),
)

export type AutoTuneOptionsOutput = v.InferOutput<typeof AutoTuneOptionsOutputSchema>

export const GUIDSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/\p{XDigit}{8}-\p{XDigit}{4}-\p{XDigit}{4}-\p{XDigit}{4}-\p{XDigit}{12}/u),
  ),
  v.metadata({ ref: 'GUID' }),
)

export type GUID = v.InferOutput<typeof GUIDSchema>

export const MessageSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1024)),
  v.metadata({ ref: 'Message' }),
)

export type Message = v.InferOutput<typeof MessageSchema>

export const ChangeProgressDetailsSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ChangeProgressDetails' }),
)

export type ChangeProgressDetails = v.InferOutput<typeof ChangeProgressDetailsSchema>

export const ElasticsearchDomainStatusSchema = v.pipe(
  v.pipe(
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
          v.pipe(
            v.any(),
            v.description('Specifies the status of the <code>SnapshotOptions</code>'),
          ),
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
          v.pipe(
            v.any(),
            v.description('Specifies the status of the <code>AdvancedOptions</code>'),
          ),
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
  ),
  v.metadata({ ref: 'ElasticsearchDomainStatus' }),
)

export type ElasticsearchDomainStatus = v.InferOutput<typeof ElasticsearchDomainStatusSchema>

export const CreateElasticsearchDomainResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'CreateElasticsearchDomainResponse' }),
)

export type CreateElasticsearchDomainResponse = v.InferOutput<
  typeof CreateElasticsearchDomainResponseSchema
>

export const UsernameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1)),
  v.metadata({ ref: 'Username' }),
)

export type Username = v.InferOutput<typeof UsernameSchema>

export const PasswordSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(8)),
  v.metadata({ ref: 'Password' }),
)

export type Password = v.InferOutput<typeof PasswordSchema>

export const MasterUserOptionsSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'MasterUserOptions' }),
)

export type MasterUserOptions = v.InferOutput<typeof MasterUserOptionsSchema>

export const BackendRoleSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'BackendRole' }),
)

export type BackendRole = v.InferOutput<typeof BackendRoleSchema>

export const SAMLOptionsInputSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'SAMLOptionsInput' }),
)

export type SAMLOptionsInput = v.InferOutput<typeof SAMLOptionsInputSchema>

export const AutoTuneDesiredStateSchema = v.pipe(
  v.pipe(
    v.picklist(['ENABLED', 'DISABLED']),
    v.description('Specifies the Auto-Tune desired state. Valid values are ENABLED, DISABLED.'),
  ),
  v.metadata({ ref: 'AutoTuneDesiredState' }),
)

export type AutoTuneDesiredState = v.InferOutput<typeof AutoTuneDesiredStateSchema>

export const StartAtSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'StartAt' }),
)

export type StartAt = v.InferOutput<typeof StartAtSchema>

export const DurationValueSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(24)),
    v.description(
      ' Integer to specify the value of a maintenance schedule duration. See the <a href="https://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/auto-tune.html" target="_blank">Developer Guide</a> for more information.',
    ),
  ),
  v.metadata({ ref: 'DurationValue' }),
)

export type DurationValue = v.InferOutput<typeof DurationValueSchema>

export const TimeUnitSchema = v.pipe(
  v.pipe(
    v.literal('HOURS'),
    v.description(
      'Specifies the unit of a maintenance schedule duration. Valid value is HOUR. See the <a href="https://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/auto-tune.html" target="_blank">Developer Guide</a> for more information.',
    ),
  ),
  v.metadata({ ref: 'TimeUnit' }),
)

export type TimeUnit = v.InferOutput<typeof TimeUnitSchema>

export const DurationSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Duration' }),
)

export type Duration = v.InferOutput<typeof DurationSchema>

export const AutoTuneMaintenanceScheduleSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'AutoTuneMaintenanceSchedule' }),
)

export type AutoTuneMaintenanceSchedule = v.InferOutput<typeof AutoTuneMaintenanceScheduleSchema>

export const AutoTuneMaintenanceScheduleListSchema = v.pipe(
  v.pipe(v.array(AutoTuneMaintenanceScheduleSchema), v.maxLength(100)),
  v.metadata({ ref: 'AutoTuneMaintenanceScheduleList' }),
)

export type AutoTuneMaintenanceScheduleList = v.InferOutput<
  typeof AutoTuneMaintenanceScheduleListSchema
>

export const InvalidTypeExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidTypeException' }),
)

export type InvalidTypeException = v.InferOutput<typeof InvalidTypeExceptionSchema>

export const ResourceAlreadyExistsExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceAlreadyExistsException' }),
)

export type ResourceAlreadyExistsException = v.InferOutput<
  typeof ResourceAlreadyExistsExceptionSchema
>

export const ConnectionAliasSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(20)),
  v.metadata({ ref: 'ConnectionAlias' }),
)

export type ConnectionAlias = v.InferOutput<typeof ConnectionAliasSchema>

export const OutboundCrossClusterSearchConnectionStatusCodeSchema = v.pipe(
  v.picklist([
    'PENDING_ACCEPTANCE',
    'VALIDATING',
    'VALIDATION_FAILED',
    'PROVISIONING',
    'ACTIVE',
    'REJECTED',
    'DELETING',
    'DELETED',
  ]),
  v.metadata({ ref: 'OutboundCrossClusterSearchConnectionStatusCode' }),
)

export type OutboundCrossClusterSearchConnectionStatusCode = v.InferOutput<
  typeof OutboundCrossClusterSearchConnectionStatusCodeSchema
>

export const OutboundCrossClusterSearchConnectionStatusSchema = v.pipe(
  v.pipe(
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
    v.description(
      'Specifies the connection status of an outbound cross-cluster search connection.',
    ),
  ),
  v.metadata({ ref: 'OutboundCrossClusterSearchConnectionStatus' }),
)

export type OutboundCrossClusterSearchConnectionStatus = v.InferOutput<
  typeof OutboundCrossClusterSearchConnectionStatusSchema
>

export const CreateOutboundCrossClusterSearchConnectionResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'CreateOutboundCrossClusterSearchConnectionResponse' }),
)

export type CreateOutboundCrossClusterSearchConnectionResponse = v.InferOutput<
  typeof CreateOutboundCrossClusterSearchConnectionResponseSchema
>

export const PackageDescriptionSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(1024)),
  v.metadata({ ref: 'PackageDescription' }),
)

export type PackageDescription = v.InferOutput<typeof PackageDescriptionSchema>

export const PackageStatusSchema = v.pipe(
  v.picklist([
    'COPYING',
    'COPY_FAILED',
    'VALIDATING',
    'VALIDATION_FAILED',
    'AVAILABLE',
    'DELETING',
    'DELETED',
    'DELETE_FAILED',
  ]),
  v.metadata({ ref: 'PackageStatus' }),
)

export type PackageStatus = v.InferOutput<typeof PackageStatusSchema>

export const CreatedAtSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'CreatedAt' }),
)

export type CreatedAt = v.InferOutput<typeof CreatedAtSchema>

export const PackageDetailsSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'PackageDetails' }),
)

export type PackageDetails = v.InferOutput<typeof PackageDetailsSchema>

export const CreatePackageResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'CreatePackageResponse' }),
)

export type CreatePackageResponse = v.InferOutput<typeof CreatePackageResponseSchema>

export const S3BucketNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(63)),
  v.metadata({ ref: 'S3BucketName' }),
)

export type S3BucketName = v.InferOutput<typeof S3BucketNameSchema>

export const S3KeySchema = v.pipe(v.string(), v.metadata({ ref: 'S3Key' }))

export type S3Key = v.InferOutput<typeof S3KeySchema>

export const VpcEndpointIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^aos-[a-zA-Z0-9]*$/), v.minCodePoints(5), v.maxCodePoints(256)),
  v.metadata({ ref: 'VpcEndpointId' }),
)

export type VpcEndpointId = v.InferOutput<typeof VpcEndpointIdSchema>

export const AWSAccountSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[0-9]+$/)),
  v.metadata({ ref: 'AWSAccount' }),
)

export type AWSAccount = v.InferOutput<typeof AWSAccountSchema>

export const DomainArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/arn:aws[a-z\-]*:[a-z]+:[a-z0-9\-]+:[0-9]+:domain\/[a-z0-9\-]+/),
    v.minCodePoints(1),
    v.maxCodePoints(512),
  ),
  v.metadata({ ref: 'DomainArn' }),
)

export type DomainArn = v.InferOutput<typeof DomainArnSchema>

export const VpcEndpointStatusSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'VpcEndpointStatus' }),
)

export type VpcEndpointStatus = v.InferOutput<typeof VpcEndpointStatusSchema>

export const EndpointSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[A-Za-z0-9\-\.]+$/)),
  v.metadata({ ref: 'Endpoint' }),
)

export type Endpoint = v.InferOutput<typeof EndpointSchema>

export const VpcEndpointSchema = v.pipe(
  v.pipe(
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
          v.pipe(
            v.any(),
            v.description('The connection endpoint ID for connecting to the domain.'),
          ),
        ]),
      }),
    ),
    v.description(
      'The connection endpoint for connecting to an Amazon OpenSearch Service domain through a proxy.',
    ),
  ),
  v.metadata({ ref: 'VpcEndpoint' }),
)

export type VpcEndpoint = v.InferOutput<typeof VpcEndpointSchema>

export const CreateVpcEndpointResponseSchema = v.pipe(
  v.pipe(
    v.object({
      VpcEndpoint: v.intersect([
        VpcEndpointSchema,
        v.pipe(v.any(), v.description('Information about the newly created VPC endpoint.')),
      ]),
    }),
    v.description(
      'Container for response parameters to the <code><a>CreateVpcEndpoint</a></code> operation. Contains the configuration and status of the VPC Endpoint being created.',
    ),
  ),
  v.metadata({ ref: 'CreateVpcEndpointResponse' }),
)

export type CreateVpcEndpointResponse = v.InferOutput<typeof CreateVpcEndpointResponseSchema>

export const DeleteElasticsearchDomainResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'DeleteElasticsearchDomainResponse' }),
)

export type DeleteElasticsearchDomainResponse = v.InferOutput<
  typeof DeleteElasticsearchDomainResponseSchema
>

export const DeleteInboundCrossClusterSearchConnectionResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'DeleteInboundCrossClusterSearchConnectionResponse' }),
)

export type DeleteInboundCrossClusterSearchConnectionResponse = v.InferOutput<
  typeof DeleteInboundCrossClusterSearchConnectionResponseSchema
>

export const OutboundCrossClusterSearchConnectionSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'OutboundCrossClusterSearchConnection' }),
)

export type OutboundCrossClusterSearchConnection = v.InferOutput<
  typeof OutboundCrossClusterSearchConnectionSchema
>

export const DeleteOutboundCrossClusterSearchConnectionResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'DeleteOutboundCrossClusterSearchConnectionResponse' }),
)

export type DeleteOutboundCrossClusterSearchConnectionResponse = v.InferOutput<
  typeof DeleteOutboundCrossClusterSearchConnectionResponseSchema
>

export const DeletePackageResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'DeletePackageResponse' }),
)

export type DeletePackageResponse = v.InferOutput<typeof DeletePackageResponseSchema>

export const VpcEndpointSummarySchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'VpcEndpointSummary' }),
)

export type VpcEndpointSummary = v.InferOutput<typeof VpcEndpointSummarySchema>

export const DeleteVpcEndpointResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'DeleteVpcEndpointResponse' }),
)

export type DeleteVpcEndpointResponse = v.InferOutput<typeof DeleteVpcEndpointResponseSchema>

export const AutoTuneTypeSchema = v.pipe(
  v.pipe(
    v.literal('SCHEDULED_ACTION'),
    v.description('Specifies Auto-Tune type. Valid value is SCHEDULED_ACTION. '),
  ),
  v.metadata({ ref: 'AutoTuneType' }),
)

export type AutoTuneType = v.InferOutput<typeof AutoTuneTypeSchema>

export const AutoTuneDateSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Specifies timestamp for the Auto-Tune action scheduled for the domain. '),
  ),
  v.metadata({ ref: 'AutoTuneDate' }),
)

export type AutoTuneDate = v.InferOutput<typeof AutoTuneDateSchema>

export const ScheduledAutoTuneActionTypeSchema = v.pipe(
  v.pipe(
    v.picklist(['JVM_HEAP_SIZE_TUNING', 'JVM_YOUNG_GEN_TUNING']),
    v.description(
      'Specifies Auto-Tune action type. Valid values are JVM_HEAP_SIZE_TUNING and JVM_YOUNG_GEN_TUNING. ',
    ),
  ),
  v.metadata({ ref: 'ScheduledAutoTuneActionType' }),
)

export type ScheduledAutoTuneActionType = v.InferOutput<typeof ScheduledAutoTuneActionTypeSchema>

export const ScheduledAutoTuneDescriptionSchema = v.pipe(
  v.pipe(v.string(), v.description('Specifies Auto-Tune action description. ')),
  v.metadata({ ref: 'ScheduledAutoTuneDescription' }),
)

export type ScheduledAutoTuneDescription = v.InferOutput<typeof ScheduledAutoTuneDescriptionSchema>

export const ScheduledAutoTuneSeverityTypeSchema = v.pipe(
  v.pipe(
    v.picklist(['LOW', 'MEDIUM', 'HIGH']),
    v.description('Specifies Auto-Tune action severity. Valid values are LOW, MEDIUM and HIGH. '),
  ),
  v.metadata({ ref: 'ScheduledAutoTuneSeverityType' }),
)

export type ScheduledAutoTuneSeverityType = v.InferOutput<
  typeof ScheduledAutoTuneSeverityTypeSchema
>

export const ScheduledAutoTuneDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Date: v.intersect([
          AutoTuneDateSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies timestamp for the Auto-Tune action scheduled for the domain. ',
            ),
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
  ),
  v.metadata({ ref: 'ScheduledAutoTuneDetails' }),
)

export type ScheduledAutoTuneDetails = v.InferOutput<typeof ScheduledAutoTuneDetailsSchema>

export const AutoTuneDetailsSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ ScheduledAutoTuneDetails: ScheduledAutoTuneDetailsSchema })),
    v.description(
      'Specifies details of the Auto-Tune action. See the <a href="https://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/auto-tune.html" target="_blank">Developer Guide</a> for more information. ',
    ),
  ),
  v.metadata({ ref: 'AutoTuneDetails' }),
)

export type AutoTuneDetails = v.InferOutput<typeof AutoTuneDetailsSchema>

export const AutoTuneSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'AutoTune' }),
)

export type AutoTune = v.InferOutput<typeof AutoTuneSchema>

export const AutoTuneListSchema = v.pipe(
  v.array(AutoTuneSchema),
  v.metadata({ ref: 'AutoTuneList' }),
)

export type AutoTuneList = v.InferOutput<typeof AutoTuneListSchema>

export const NextTokenSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
    ),
  ),
  v.metadata({ ref: 'NextToken' }),
)

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const DescribeDomainAutoTunesResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'DescribeDomainAutoTunesResponse' }),
)

export type DescribeDomainAutoTunesResponse = v.InferOutput<
  typeof DescribeDomainAutoTunesResponseSchema
>

export const UpdateTimestampSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'UpdateTimestamp' }),
)

export type UpdateTimestamp = v.InferOutput<typeof UpdateTimestampSchema>

export const OverallChangeStatusSchema = v.pipe(
  v.pipe(
    v.picklist(['PENDING', 'PROCESSING', 'COMPLETED', 'FAILED']),
    v.description('The overall status value of the domain configuration change.'),
  ),
  v.metadata({ ref: 'OverallChangeStatus' }),
)

export type OverallChangeStatus = v.InferOutput<typeof OverallChangeStatusSchema>

export const TotalNumberOfStagesSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'TotalNumberOfStages' }),
)

export type TotalNumberOfStages = v.InferOutput<typeof TotalNumberOfStagesSchema>

export const ChangeProgressStageNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  v.metadata({ ref: 'ChangeProgressStageName' }),
)

export type ChangeProgressStageName = v.InferOutput<typeof ChangeProgressStageNameSchema>

export const ChangeProgressStageStatusSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'ChangeProgressStageStatus' }),
)

export type ChangeProgressStageStatus = v.InferOutput<typeof ChangeProgressStageStatusSchema>

export const DescriptionSchema = v.pipe(v.string(), v.metadata({ ref: 'Description' }))

export type Description = v.InferOutput<typeof DescriptionSchema>

export const ChangeProgressStageSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ChangeProgressStage' }),
)

export type ChangeProgressStage = v.InferOutput<typeof ChangeProgressStageSchema>

export const ChangeProgressStageListSchema = v.pipe(
  v.pipe(
    v.array(ChangeProgressStageSchema),
    v.description('The list of progress stages of a specific domain configuration change.'),
  ),
  v.metadata({ ref: 'ChangeProgressStageList' }),
)

export type ChangeProgressStageList = v.InferOutput<typeof ChangeProgressStageListSchema>

export const ChangeProgressStatusDetailsSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ChangeProgressStatusDetails' }),
)

export type ChangeProgressStatusDetails = v.InferOutput<typeof ChangeProgressStatusDetailsSchema>

export const DescribeDomainChangeProgressResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'DescribeDomainChangeProgressResponse' }),
)

export type DescribeDomainChangeProgressResponse = v.InferOutput<
  typeof DescribeDomainChangeProgressResponseSchema
>

export const DescribeElasticsearchDomainResponseSchema = v.pipe(
  v.pipe(
    v.object({
      DomainStatus: v.intersect([
        ElasticsearchDomainStatusSchema,
        v.pipe(v.any(), v.description('The current status of the Elasticsearch domain.')),
      ]),
    }),
    v.description(
      'The result of a <code>DescribeElasticsearchDomain</code> request. Contains the status of the domain specified in the request.',
    ),
  ),
  v.metadata({ ref: 'DescribeElasticsearchDomainResponse' }),
)

export type DescribeElasticsearchDomainResponse = v.InferOutput<
  typeof DescribeElasticsearchDomainResponseSchema
>

export const UIntValueSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0)),
  v.metadata({ ref: 'UIntValue' }),
)

export type UIntValue = v.InferOutput<typeof UIntValueSchema>

export const OptionStateSchema = v.pipe(
  v.pipe(
    v.picklist(['RequiresIndexDocuments', 'Processing', 'Active']),
    v.description(
      '<p>The state of a requested change. One of the following:</p> <ul> <li>Processing: The request change is still in-process.</li> <li>Active: The request change is processed and deployed to the Elasticsearch domain.</li> </ul>',
    ),
  ),
  v.metadata({ ref: 'OptionState' }),
)

export type OptionState = v.InferOutput<typeof OptionStateSchema>

export const OptionStatusSchema = v.pipe(
  v.pipe(
    v.object({
      CreationDate: v.intersect([
        UpdateTimestampSchema,
        v.pipe(v.any(), v.description('Timestamp which tells the creation date for the entity.')),
      ]),
      UpdateDate: v.intersect([
        UpdateTimestampSchema,
        v.pipe(
          v.any(),
          v.description('Timestamp which tells the last updated time for the entity.'),
        ),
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
  ),
  v.metadata({ ref: 'OptionStatus' }),
)

export type OptionStatus = v.InferOutput<typeof OptionStatusSchema>

export const ElasticsearchVersionStatusSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ElasticsearchVersionStatus' }),
)

export type ElasticsearchVersionStatus = v.InferOutput<typeof ElasticsearchVersionStatusSchema>

export const ElasticsearchClusterConfigStatusSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ElasticsearchClusterConfigStatus' }),
)

export type ElasticsearchClusterConfigStatus = v.InferOutput<
  typeof ElasticsearchClusterConfigStatusSchema
>

export const EBSOptionsStatusSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'EBSOptionsStatus' }),
)

export type EBSOptionsStatus = v.InferOutput<typeof EBSOptionsStatusSchema>

export const AccessPoliciesStatusSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'AccessPoliciesStatus' }),
)

export type AccessPoliciesStatus = v.InferOutput<typeof AccessPoliciesStatusSchema>

export const SnapshotOptionsStatusSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'SnapshotOptionsStatus' }),
)

export type SnapshotOptionsStatus = v.InferOutput<typeof SnapshotOptionsStatusSchema>

export const VPCDerivedInfoStatusSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'VPCDerivedInfoStatus' }),
)

export type VPCDerivedInfoStatus = v.InferOutput<typeof VPCDerivedInfoStatusSchema>

export const CognitoOptionsStatusSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'CognitoOptionsStatus' }),
)

export type CognitoOptionsStatus = v.InferOutput<typeof CognitoOptionsStatusSchema>

export const EncryptionAtRestOptionsStatusSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'EncryptionAtRestOptionsStatus' }),
)

export type EncryptionAtRestOptionsStatus = v.InferOutput<
  typeof EncryptionAtRestOptionsStatusSchema
>

export const NodeToNodeEncryptionOptionsStatusSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'NodeToNodeEncryptionOptionsStatus' }),
)

export type NodeToNodeEncryptionOptionsStatus = v.InferOutput<
  typeof NodeToNodeEncryptionOptionsStatusSchema
>

export const AdvancedOptionsStatusSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'AdvancedOptionsStatus' }),
)

export type AdvancedOptionsStatus = v.InferOutput<typeof AdvancedOptionsStatusSchema>

export const LogPublishingOptionsStatusSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'LogPublishingOptionsStatus' }),
)

export type LogPublishingOptionsStatus = v.InferOutput<typeof LogPublishingOptionsStatusSchema>

export const DomainEndpointOptionsStatusSchema = v.pipe(
  v.pipe(
    v.object({
      Options: v.intersect([
        DomainEndpointOptionsSchema,
        v.pipe(
          v.any(),
          v.description('Options to configure endpoint for the Elasticsearch domain.'),
        ),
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
  ),
  v.metadata({ ref: 'DomainEndpointOptionsStatus' }),
)

export type DomainEndpointOptionsStatus = v.InferOutput<typeof DomainEndpointOptionsStatusSchema>

export const AdvancedSecurityOptionsStatusSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'AdvancedSecurityOptionsStatus' }),
)

export type AdvancedSecurityOptionsStatus = v.InferOutput<
  typeof AdvancedSecurityOptionsStatusSchema
>

export const RollbackOnDisableSchema = v.pipe(
  v.pipe(
    v.picklist(['NO_ROLLBACK', 'DEFAULT_ROLLBACK']),
    v.description(
      'Specifies the rollback state while disabling Auto-Tune for the domain. Valid values are NO_ROLLBACK, DEFAULT_ROLLBACK.',
    ),
  ),
  v.metadata({ ref: 'RollbackOnDisable' }),
)

export type RollbackOnDisable = v.InferOutput<typeof RollbackOnDisableSchema>

export const AutoTuneOptionsSchema = v.pipe(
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
  v.metadata({ ref: 'AutoTuneOptions' }),
)

export type AutoTuneOptions = v.InferOutput<typeof AutoTuneOptionsSchema>

export const AutoTuneStatusSchema = v.pipe(
  v.pipe(
    v.object({
      CreationDate: v.intersect([
        UpdateTimestampSchema,
        v.pipe(v.any(), v.description('Timestamp which tells Auto-Tune options creation date .')),
      ]),
      UpdateDate: v.intersect([
        UpdateTimestampSchema,
        v.pipe(
          v.any(),
          v.description('Timestamp which tells Auto-Tune options last updated time.'),
        ),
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
  ),
  v.metadata({ ref: 'AutoTuneStatus' }),
)

export type AutoTuneStatus = v.InferOutput<typeof AutoTuneStatusSchema>

export const AutoTuneOptionsStatusSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'AutoTuneOptionsStatus' }),
)

export type AutoTuneOptionsStatus = v.InferOutput<typeof AutoTuneOptionsStatusSchema>

export const ElasticsearchDomainConfigSchema = v.pipe(
  v.pipe(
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
            v.description(
              'Specifies the <code>SnapshotOptions</code> for the Elasticsearch domain.',
            ),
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
  ),
  v.metadata({ ref: 'ElasticsearchDomainConfig' }),
)

export type ElasticsearchDomainConfig = v.InferOutput<typeof ElasticsearchDomainConfigSchema>

export const DescribeElasticsearchDomainConfigResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'DescribeElasticsearchDomainConfigResponse' }),
)

export type DescribeElasticsearchDomainConfigResponse = v.InferOutput<
  typeof DescribeElasticsearchDomainConfigResponseSchema
>

export const ElasticsearchDomainStatusListSchema = v.pipe(
  v.pipe(
    v.array(ElasticsearchDomainStatusSchema),
    v.description('A list that contains the status of each requested Elasticsearch domain.'),
  ),
  v.metadata({ ref: 'ElasticsearchDomainStatusList' }),
)

export type ElasticsearchDomainStatusList = v.InferOutput<
  typeof ElasticsearchDomainStatusListSchema
>

export const DescribeElasticsearchDomainsResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'DescribeElasticsearchDomainsResponse' }),
)

export type DescribeElasticsearchDomainsResponse = v.InferOutput<
  typeof DescribeElasticsearchDomainsResponseSchema
>

export const StorageTypeNameSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      ' Type of the storage. List of available storage options: <ol> <li>instance</li> Inbuilt storage available for the given Instance <li>ebs</li> Elastic block storage that would be attached to the given Instance </ol> ',
    ),
  ),
  v.metadata({ ref: 'StorageTypeName' }),
)

export type StorageTypeName = v.InferOutput<typeof StorageTypeNameSchema>

export const StorageSubTypeNameSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      ' SubType of the given storage type. List of available sub-storage options: For "instance" storageType we wont have any storageSubType, in case of "ebs" storageType we will have following valid storageSubTypes <ol> <li>standard</li> <li>gp2</li> <li>gp3</li> <li>io1</li> </ol> Refer <code><a>VolumeType</a></code> for more information regarding above EBS storage options. ',
    ),
  ),
  v.metadata({ ref: 'StorageSubTypeName' }),
)

export type StorageSubTypeName = v.InferOutput<typeof StorageSubTypeNameSchema>

export const LimitNameSchema = v.pipe(v.string(), v.metadata({ ref: 'LimitName' }))

export type LimitName = v.InferOutput<typeof LimitNameSchema>

export const LimitValueSchema = v.pipe(v.string(), v.metadata({ ref: 'LimitValue' }))

export type LimitValue = v.InferOutput<typeof LimitValueSchema>

export const LimitValueListSchema = v.pipe(
  v.array(LimitValueSchema),
  v.metadata({ ref: 'LimitValueList' }),
)

export type LimitValueList = v.InferOutput<typeof LimitValueListSchema>

export const StorageTypeLimitSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'StorageTypeLimit' }),
)

export type StorageTypeLimit = v.InferOutput<typeof StorageTypeLimitSchema>

export const StorageTypeLimitListSchema = v.pipe(
  v.array(StorageTypeLimitSchema),
  v.metadata({ ref: 'StorageTypeLimitList' }),
)

export type StorageTypeLimitList = v.InferOutput<typeof StorageTypeLimitListSchema>

export const StorageTypeSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'StorageType' }),
)

export type StorageType = v.InferOutput<typeof StorageTypeSchema>

export const StorageTypeListSchema = v.pipe(
  v.array(StorageTypeSchema),
  v.metadata({ ref: 'StorageTypeList' }),
)

export type StorageTypeList = v.InferOutput<typeof StorageTypeListSchema>

export const MinimumInstanceCountSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(' Minimum number of Instances that can be instantiated for given InstanceType. '),
  ),
  v.metadata({ ref: 'MinimumInstanceCount' }),
)

export type MinimumInstanceCount = v.InferOutput<typeof MinimumInstanceCountSchema>

export const MaximumInstanceCountSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(' Maximum number of Instances that can be instantiated for given InstanceType. '),
  ),
  v.metadata({ ref: 'MaximumInstanceCount' }),
)

export type MaximumInstanceCount = v.InferOutput<typeof MaximumInstanceCountSchema>

export const InstanceCountLimitsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        MinimumInstanceCount: MinimumInstanceCountSchema,
        MaximumInstanceCount: MaximumInstanceCountSchema,
      }),
    ),
    v.description(
      ' InstanceCountLimits represents the limits on number of instances that be created in Amazon Elasticsearch for given InstanceType. ',
    ),
  ),
  v.metadata({ ref: 'InstanceCountLimits' }),
)

export type InstanceCountLimits = v.InferOutput<typeof InstanceCountLimitsSchema>

export const InstanceLimitsSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ InstanceCountLimits: InstanceCountLimitsSchema })),
    v.description(
      'InstanceLimits represents the list of instance related attributes that are available for given InstanceType. ',
    ),
  ),
  v.metadata({ ref: 'InstanceLimits' }),
)

export type InstanceLimits = v.InferOutput<typeof InstanceLimitsSchema>

export const AdditionalLimitSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'AdditionalLimit' }),
)

export type AdditionalLimit = v.InferOutput<typeof AdditionalLimitSchema>

export const AdditionalLimitListSchema = v.pipe(
  v.array(AdditionalLimitSchema),
  v.metadata({ ref: 'AdditionalLimitList' }),
)

export type AdditionalLimitList = v.InferOutput<typeof AdditionalLimitListSchema>

export const LimitsSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Limits' }),
)

export type Limits = v.InferOutput<typeof LimitsSchema>

export const LimitsByRoleSchema = v.pipe(
  v.pipe(
    v.record(v.string(), LimitsSchema),
    v.description(
      ' Map of Role of the Instance and Limits that are applicable. Role performed by given Instance in Elasticsearch can be one of the following: <ul> <li>data: If the given InstanceType is used as data node</li> <li>master: If the given InstanceType is used as master node</li> <li>ultra_warm: If the given InstanceType is used as warm node</li> </ul> ',
    ),
  ),
  v.metadata({ ref: 'LimitsByRole' }),
)

export type LimitsByRole = v.InferOutput<typeof LimitsByRoleSchema>

export const DescribeElasticsearchInstanceTypeLimitsResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ LimitsByRole: LimitsByRoleSchema })),
    v.description(
      ' Container for the parameters received from <code> <a>DescribeElasticsearchInstanceTypeLimits</a> </code> operation. ',
    ),
  ),
  v.metadata({ ref: 'DescribeElasticsearchInstanceTypeLimitsResponse' }),
)

export type DescribeElasticsearchInstanceTypeLimitsResponse = v.InferOutput<
  typeof DescribeElasticsearchInstanceTypeLimitsResponseSchema
>

export const InboundCrossClusterSearchConnectionsSchema = v.pipe(
  v.array(InboundCrossClusterSearchConnectionSchema),
  v.metadata({ ref: 'InboundCrossClusterSearchConnections' }),
)

export type InboundCrossClusterSearchConnections = v.InferOutput<
  typeof InboundCrossClusterSearchConnectionsSchema
>

export const DescribeInboundCrossClusterSearchConnectionsResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'DescribeInboundCrossClusterSearchConnectionsResponse' }),
)

export type DescribeInboundCrossClusterSearchConnectionsResponse = v.InferOutput<
  typeof DescribeInboundCrossClusterSearchConnectionsResponseSchema
>

export const NonEmptyStringSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1)),
  v.metadata({ ref: 'NonEmptyString' }),
)

export type NonEmptyString = v.InferOutput<typeof NonEmptyStringSchema>

export const ValueStringListSchema = v.pipe(
  v.pipe(v.array(NonEmptyStringSchema), v.minLength(1)),
  v.metadata({ ref: 'ValueStringList' }),
)

export type ValueStringList = v.InferOutput<typeof ValueStringListSchema>

export const FilterSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Filter' }),
)

export type Filter = v.InferOutput<typeof FilterSchema>

export const InvalidPaginationTokenExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidPaginationTokenException' }),
)

export type InvalidPaginationTokenException = v.InferOutput<
  typeof InvalidPaginationTokenExceptionSchema
>

export const OutboundCrossClusterSearchConnectionsSchema = v.pipe(
  v.array(OutboundCrossClusterSearchConnectionSchema),
  v.metadata({ ref: 'OutboundCrossClusterSearchConnections' }),
)

export type OutboundCrossClusterSearchConnections = v.InferOutput<
  typeof OutboundCrossClusterSearchConnectionsSchema
>

export const DescribeOutboundCrossClusterSearchConnectionsResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'DescribeOutboundCrossClusterSearchConnectionsResponse' }),
)

export type DescribeOutboundCrossClusterSearchConnectionsResponse = v.InferOutput<
  typeof DescribeOutboundCrossClusterSearchConnectionsResponseSchema
>

export const PackageDetailsListSchema = v.pipe(
  v.array(PackageDetailsSchema),
  v.metadata({ ref: 'PackageDetailsList' }),
)

export type PackageDetailsList = v.InferOutput<typeof PackageDetailsListSchema>

export const DescribePackagesResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'DescribePackagesResponse' }),
)

export type DescribePackagesResponse = v.InferOutput<typeof DescribePackagesResponseSchema>

export const DescribePackagesFilterNameSchema = v.pipe(
  v.picklist(['PackageID', 'PackageName', 'PackageStatus']),
  v.metadata({ ref: 'DescribePackagesFilterName' }),
)

export type DescribePackagesFilterName = v.InferOutput<typeof DescribePackagesFilterNameSchema>

export const DescribePackagesFilterValueSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[0-9a-zA-Z\*\.\\/\?-]*$/)),
  v.metadata({ ref: 'DescribePackagesFilterValue' }),
)

export type DescribePackagesFilterValue = v.InferOutput<typeof DescribePackagesFilterValueSchema>

export const DescribePackagesFilterValuesSchema = v.pipe(
  v.array(DescribePackagesFilterValueSchema),
  v.metadata({ ref: 'DescribePackagesFilterValues' }),
)

export type DescribePackagesFilterValues = v.InferOutput<typeof DescribePackagesFilterValuesSchema>

export const DescribePackagesFilterSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'DescribePackagesFilter' }),
)

export type DescribePackagesFilter = v.InferOutput<typeof DescribePackagesFilterSchema>

export const IntegerSchema = v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ ref: 'Integer' }))

export type Integer = v.InferOutput<typeof IntegerSchema>

export const DoubleSchema = v.pipe(v.number(), v.metadata({ ref: 'Double' }))

export type Double = v.InferOutput<typeof DoubleSchema>

export const ReservedElasticsearchInstancePaymentOptionSchema = v.pipe(
  v.picklist(['ALL_UPFRONT', 'PARTIAL_UPFRONT', 'NO_UPFRONT']),
  v.metadata({ ref: 'ReservedElasticsearchInstancePaymentOption' }),
)

export type ReservedElasticsearchInstancePaymentOption = v.InferOutput<
  typeof ReservedElasticsearchInstancePaymentOptionSchema
>

export const RecurringChargeSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'RecurringCharge' }),
)

export type RecurringCharge = v.InferOutput<typeof RecurringChargeSchema>

export const RecurringChargeListSchema = v.pipe(
  v.array(RecurringChargeSchema),
  v.metadata({ ref: 'RecurringChargeList' }),
)

export type RecurringChargeList = v.InferOutput<typeof RecurringChargeListSchema>

export const ReservedElasticsearchInstanceOfferingSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ReservedElasticsearchInstanceOfferingId: v.intersect([
          GUIDSchema,
          v.pipe(
            v.any(),
            v.description('The Elasticsearch reserved instance offering identifier.'),
          ),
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
  ),
  v.metadata({ ref: 'ReservedElasticsearchInstanceOffering' }),
)

export type ReservedElasticsearchInstanceOffering = v.InferOutput<
  typeof ReservedElasticsearchInstanceOfferingSchema
>

export const ReservedElasticsearchInstanceOfferingListSchema = v.pipe(
  v.array(ReservedElasticsearchInstanceOfferingSchema),
  v.metadata({ ref: 'ReservedElasticsearchInstanceOfferingList' }),
)

export type ReservedElasticsearchInstanceOfferingList = v.InferOutput<
  typeof ReservedElasticsearchInstanceOfferingListSchema
>

export const DescribeReservedElasticsearchInstanceOfferingsResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'DescribeReservedElasticsearchInstanceOfferingsResponse' }),
)

export type DescribeReservedElasticsearchInstanceOfferingsResponse = v.InferOutput<
  typeof DescribeReservedElasticsearchInstanceOfferingsResponseSchema
>

export const ReservationTokenSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(5), v.maxCodePoints(64)),
  v.metadata({ ref: 'ReservationToken' }),
)

export type ReservationToken = v.InferOutput<typeof ReservationTokenSchema>

export const ReservedElasticsearchInstanceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ReservedElasticsearchInstance' }),
)

export type ReservedElasticsearchInstance = v.InferOutput<
  typeof ReservedElasticsearchInstanceSchema
>

export const ReservedElasticsearchInstanceListSchema = v.pipe(
  v.array(ReservedElasticsearchInstanceSchema),
  v.metadata({ ref: 'ReservedElasticsearchInstanceList' }),
)

export type ReservedElasticsearchInstanceList = v.InferOutput<
  typeof ReservedElasticsearchInstanceListSchema
>

export const DescribeReservedElasticsearchInstancesResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'DescribeReservedElasticsearchInstancesResponse' }),
)

export type DescribeReservedElasticsearchInstancesResponse = v.InferOutput<
  typeof DescribeReservedElasticsearchInstancesResponseSchema
>

export const VpcEndpointsSchema = v.pipe(
  v.array(VpcEndpointSchema),
  v.metadata({ ref: 'VpcEndpoints' }),
)

export type VpcEndpoints = v.InferOutput<typeof VpcEndpointsSchema>

export const VpcEndpointErrorCodeSchema = v.pipe(
  v.pipe(
    v.picklist(['ENDPOINT_NOT_FOUND', 'SERVER_ERROR']),
    v.description(
      'Specifies the error code of the failure encountered while describing the VPC endpoint: <ul> <li>ENDPOINT_NOT_FOUND: Indicates that the requested VPC endpoint does not exist.</li> <li>SERVER_ERROR: Indicates the describe endpoint operation failed due to an internal server error.</li> </ul> ',
    ),
  ),
  v.metadata({ ref: 'VpcEndpointErrorCode' }),
)

export type VpcEndpointErrorCode = v.InferOutput<typeof VpcEndpointErrorCodeSchema>

export const VpcEndpointErrorSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'VpcEndpointError' }),
)

export type VpcEndpointError = v.InferOutput<typeof VpcEndpointErrorSchema>

export const VpcEndpointErrorListSchema = v.pipe(
  v.array(VpcEndpointErrorSchema),
  v.metadata({ ref: 'VpcEndpointErrorList' }),
)

export type VpcEndpointErrorList = v.InferOutput<typeof VpcEndpointErrorListSchema>

export const DescribeVpcEndpointsResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'DescribeVpcEndpointsResponse' }),
)

export type DescribeVpcEndpointsResponse = v.InferOutput<typeof DescribeVpcEndpointsResponseSchema>

export const DissociatePackageResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'DissociatePackageResponse' }),
)

export type DissociatePackageResponse = v.InferOutput<typeof DissociatePackageResponseSchema>

export const ElasticsearchVersionListSchema = v.pipe(
  v.pipe(
    v.array(ElasticsearchVersionStringSchema),
    v.description('List of supported elastic search versions. '),
  ),
  v.metadata({ ref: 'ElasticsearchVersionList' }),
)

export type ElasticsearchVersionList = v.InferOutput<typeof ElasticsearchVersionListSchema>

export const CompatibleVersionsMapSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'CompatibleVersionsMap' }),
)

export type CompatibleVersionsMap = v.InferOutput<typeof CompatibleVersionsMapSchema>

export const CompatibleElasticsearchVersionsListSchema = v.pipe(
  v.array(CompatibleVersionsMapSchema),
  v.metadata({ ref: 'CompatibleElasticsearchVersionsList' }),
)

export type CompatibleElasticsearchVersionsList = v.InferOutput<
  typeof CompatibleElasticsearchVersionsListSchema
>

export const GetCompatibleElasticsearchVersionsResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'GetCompatibleElasticsearchVersionsResponse' }),
)

export type GetCompatibleElasticsearchVersionsResponse = v.InferOutput<
  typeof GetCompatibleElasticsearchVersionsResponseSchema
>

export const CommitMessageSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(160)),
  v.metadata({ ref: 'CommitMessage' }),
)

export type CommitMessage = v.InferOutput<typeof CommitMessageSchema>

export const PackageVersionHistorySchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'PackageVersionHistory' }),
)

export type PackageVersionHistory = v.InferOutput<typeof PackageVersionHistorySchema>

export const PackageVersionHistoryListSchema = v.pipe(
  v.array(PackageVersionHistorySchema),
  v.metadata({ ref: 'PackageVersionHistoryList' }),
)

export type PackageVersionHistoryList = v.InferOutput<typeof PackageVersionHistoryListSchema>

export const GetPackageVersionHistoryResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'GetPackageVersionHistoryResponse' }),
)

export type GetPackageVersionHistoryResponse = v.InferOutput<
  typeof GetPackageVersionHistoryResponseSchema
>

export const UpgradeNameSchema = v.pipe(v.string(), v.metadata({ ref: 'UpgradeName' }))

export type UpgradeName = v.InferOutput<typeof UpgradeNameSchema>

export const StartTimestampSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'StartTimestamp' }),
)

export type StartTimestamp = v.InferOutput<typeof StartTimestampSchema>

export const UpgradeStatusSchema = v.pipe(
  v.picklist(['IN_PROGRESS', 'SUCCEEDED', 'SUCCEEDED_WITH_ISSUES', 'FAILED']),
  v.metadata({ ref: 'UpgradeStatus' }),
)

export type UpgradeStatus = v.InferOutput<typeof UpgradeStatusSchema>

export const UpgradeStepSchema = v.pipe(
  v.picklist(['PRE_UPGRADE_CHECK', 'SNAPSHOT', 'UPGRADE']),
  v.metadata({ ref: 'UpgradeStep' }),
)

export type UpgradeStep = v.InferOutput<typeof UpgradeStepSchema>

export const IssueSchema = v.pipe(v.string(), v.metadata({ ref: 'Issue' }))

export type Issue = v.InferOutput<typeof IssueSchema>

export const IssuesSchema = v.pipe(v.array(IssueSchema), v.metadata({ ref: 'Issues' }))

export type Issues = v.InferOutput<typeof IssuesSchema>

export const UpgradeStepItemSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'UpgradeStepItem' }),
)

export type UpgradeStepItem = v.InferOutput<typeof UpgradeStepItemSchema>

export const UpgradeStepsListSchema = v.pipe(
  v.array(UpgradeStepItemSchema),
  v.metadata({ ref: 'UpgradeStepsList' }),
)

export type UpgradeStepsList = v.InferOutput<typeof UpgradeStepsListSchema>

export const UpgradeHistorySchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'UpgradeHistory' }),
)

export type UpgradeHistory = v.InferOutput<typeof UpgradeHistorySchema>

export const UpgradeHistoryListSchema = v.pipe(
  v.array(UpgradeHistorySchema),
  v.metadata({ ref: 'UpgradeHistoryList' }),
)

export type UpgradeHistoryList = v.InferOutput<typeof UpgradeHistoryListSchema>

export const GetUpgradeHistoryResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'GetUpgradeHistoryResponse' }),
)

export type GetUpgradeHistoryResponse = v.InferOutput<typeof GetUpgradeHistoryResponseSchema>

export const GetUpgradeStatusResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'GetUpgradeStatusResponse' }),
)

export type GetUpgradeStatusResponse = v.InferOutput<typeof GetUpgradeStatusResponseSchema>

export const EngineTypeSchema = v.pipe(
  v.picklist(['OpenSearch', 'Elasticsearch']),
  v.metadata({ ref: 'EngineType' }),
)

export type EngineType = v.InferOutput<typeof EngineTypeSchema>

export const DomainInfoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DomainInfo' }),
)

export type DomainInfo = v.InferOutput<typeof DomainInfoSchema>

export const DomainInfoListSchema = v.pipe(
  v.pipe(
    v.array(DomainInfoSchema),
    v.description(' Contains the list of Elasticsearch domain information.'),
  ),
  v.metadata({ ref: 'DomainInfoList' }),
)

export type DomainInfoList = v.InferOutput<typeof DomainInfoListSchema>

export const ListDomainNamesResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ListDomainNamesResponse' }),
)

export type ListDomainNamesResponse = v.InferOutput<typeof ListDomainNamesResponseSchema>

export const DomainPackageDetailsListSchema = v.pipe(
  v.array(DomainPackageDetailsSchema),
  v.metadata({ ref: 'DomainPackageDetailsList' }),
)

export type DomainPackageDetailsList = v.InferOutput<typeof DomainPackageDetailsListSchema>

export const ListDomainsForPackageResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ListDomainsForPackageResponse' }),
)

export type ListDomainsForPackageResponse = v.InferOutput<
  typeof ListDomainsForPackageResponseSchema
>

export const ElasticsearchInstanceTypeListSchema = v.pipe(
  v.pipe(
    v.array(ESPartitionInstanceTypeSchema),
    v.description(' List of instance types supported by Amazon Elasticsearch service. '),
  ),
  v.metadata({ ref: 'ElasticsearchInstanceTypeList' }),
)

export type ElasticsearchInstanceTypeList = v.InferOutput<
  typeof ElasticsearchInstanceTypeListSchema
>

export const ListElasticsearchInstanceTypesResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ListElasticsearchInstanceTypesResponse' }),
)

export type ListElasticsearchInstanceTypesResponse = v.InferOutput<
  typeof ListElasticsearchInstanceTypesResponseSchema
>

export const ListElasticsearchVersionsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ElasticsearchVersions: ElasticsearchVersionListSchema,
        NextToken: NextTokenSchema,
      }),
    ),
    v.description(
      ' Container for the parameters for response received from <code> <a>ListElasticsearchVersions</a> </code> operation. ',
    ),
  ),
  v.metadata({ ref: 'ListElasticsearchVersionsResponse' }),
)

export type ListElasticsearchVersionsResponse = v.InferOutput<
  typeof ListElasticsearchVersionsResponseSchema
>

export const ListPackagesForDomainResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ListPackagesForDomainResponse' }),
)

export type ListPackagesForDomainResponse = v.InferOutput<
  typeof ListPackagesForDomainResponseSchema
>

export const TagListSchema = v.pipe(
  v.pipe(v.array(TagSchema), v.description('A list of <code>Tag</code> ')),
  v.metadata({ ref: 'TagList' }),
)

export type TagList = v.InferOutput<typeof TagListSchema>

export const ListTagsResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ListTagsResponse' }),
)

export type ListTagsResponse = v.InferOutput<typeof ListTagsResponseSchema>

export const AuthorizedPrincipalListSchema = v.pipe(
  v.array(AuthorizedPrincipalSchema),
  v.metadata({ ref: 'AuthorizedPrincipalList' }),
)

export type AuthorizedPrincipalList = v.InferOutput<typeof AuthorizedPrincipalListSchema>

export const ListVpcEndpointAccessResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ListVpcEndpointAccessResponse' }),
)

export type ListVpcEndpointAccessResponse = v.InferOutput<
  typeof ListVpcEndpointAccessResponseSchema
>

export const VpcEndpointSummaryListSchema = v.pipe(
  v.array(VpcEndpointSummarySchema),
  v.metadata({ ref: 'VpcEndpointSummaryList' }),
)

export type VpcEndpointSummaryList = v.InferOutput<typeof VpcEndpointSummaryListSchema>

export const ListVpcEndpointsResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ListVpcEndpointsResponse' }),
)

export type ListVpcEndpointsResponse = v.InferOutput<typeof ListVpcEndpointsResponseSchema>

export const ListVpcEndpointsForDomainResponseSchema = v.pipe(
  v.pipe(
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
        v.pipe(
          v.any(),
          v.description('Information about each endpoint associated with the domain.'),
        ),
      ]),
    }),
    v.description(
      'Container for response parameters to the <code><a>ListVpcEndpointsForDomain</a></code> operation. Returns a list containing summarized details of the VPC endpoints.',
    ),
  ),
  v.metadata({ ref: 'ListVpcEndpointsForDomainResponse' }),
)

export type ListVpcEndpointsForDomainResponse = v.InferOutput<
  typeof ListVpcEndpointsForDomainResponseSchema
>

export const PurchaseReservedElasticsearchInstanceOfferingResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'PurchaseReservedElasticsearchInstanceOfferingResponse' }),
)

export type PurchaseReservedElasticsearchInstanceOfferingResponse = v.InferOutput<
  typeof PurchaseReservedElasticsearchInstanceOfferingResponseSchema
>

export const RejectInboundCrossClusterSearchConnectionResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'RejectInboundCrossClusterSearchConnectionResponse' }),
)

export type RejectInboundCrossClusterSearchConnectionResponse = v.InferOutput<
  typeof RejectInboundCrossClusterSearchConnectionResponseSchema
>

export const RevokeVpcEndpointAccessResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      'Container for response parameters to the <code><a>RevokeVpcEndpointAccess</a></code> operation. The response body for this operation is empty.',
    ),
  ),
  v.metadata({ ref: 'RevokeVpcEndpointAccessResponse' }),
)

export type RevokeVpcEndpointAccessResponse = v.InferOutput<
  typeof RevokeVpcEndpointAccessResponseSchema
>

export const StartElasticsearchServiceSoftwareUpdateResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'StartElasticsearchServiceSoftwareUpdateResponse' }),
)

export type StartElasticsearchServiceSoftwareUpdateResponse = v.InferOutput<
  typeof StartElasticsearchServiceSoftwareUpdateResponseSchema
>

export const DeploymentTypeSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(128)),
  v.metadata({ ref: 'DeploymentType' }),
)

export type DeploymentType = v.InferOutput<typeof DeploymentTypeSchema>

export const DryRunResultsSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DryRunResults' }),
)

export type DryRunResults = v.InferOutput<typeof DryRunResultsSchema>

export const UpdateElasticsearchDomainConfigResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'UpdateElasticsearchDomainConfigResponse' }),
)

export type UpdateElasticsearchDomainConfigResponse = v.InferOutput<
  typeof UpdateElasticsearchDomainConfigResponseSchema
>

export const UpdatePackageResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'UpdatePackageResponse' }),
)

export type UpdatePackageResponse = v.InferOutput<typeof UpdatePackageResponseSchema>

export const UpdateVpcEndpointResponseSchema = v.pipe(
  v.pipe(
    v.object({
      VpcEndpoint: v.intersect([
        VpcEndpointSchema,
        v.pipe(v.any(), v.description('The endpoint to be updated.')),
      ]),
    }),
    v.description('Contains the configuration and status of the VPC endpoint being updated.'),
  ),
  v.metadata({ ref: 'UpdateVpcEndpointResponse' }),
)

export type UpdateVpcEndpointResponse = v.InferOutput<typeof UpdateVpcEndpointResponseSchema>

export const UpgradeElasticsearchDomainResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'UpgradeElasticsearchDomainResponse' }),
)

export type UpgradeElasticsearchDomainResponse = v.InferOutput<
  typeof UpgradeElasticsearchDomainResponseSchema
>

export const AcceptInboundCrossClusterSearchConnectionRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      'Container for the parameters to the <code><a>AcceptInboundCrossClusterSearchConnection</a></code> operation.',
    ),
  ),
  v.metadata({ ref: 'AcceptInboundCrossClusterSearchConnectionRequest' }),
)

export type AcceptInboundCrossClusterSearchConnectionRequest = v.InferOutput<
  typeof AcceptInboundCrossClusterSearchConnectionRequestSchema
>

export const AddTagsRequestSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'AddTagsRequest' }),
)

export type AddTagsRequest = v.InferOutput<typeof AddTagsRequestSchema>

export const AdvancedSecurityOptionsInputSchema = v.pipe(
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
  ),
  v.metadata({ ref: 'AdvancedSecurityOptionsInput' }),
)

export type AdvancedSecurityOptionsInput = v.InferOutput<typeof AdvancedSecurityOptionsInputSchema>

export const AssociatePackageRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      ' Container for request parameters to <code> <a>AssociatePackage</a> </code> operation. ',
    ),
  ),
  v.metadata({ ref: 'AssociatePackageRequest' }),
)

export type AssociatePackageRequest = v.InferOutput<typeof AssociatePackageRequestSchema>

export const AuthorizeVpcEndpointAccessRequestSchema = v.pipe(
  v.pipe(
    v.object({
      Account: v.intersect([
        AWSAccountSchema,
        v.pipe(v.any(), v.description('The account ID to grant access to.')),
      ]),
    }),
    v.description(
      'Container for request parameters to the <code><a>AuthorizeVpcEndpointAccess</a></code> operation. Specifies the account to be permitted to manage VPC endpoints against the domain.',
    ),
  ),
  v.metadata({ ref: 'AuthorizeVpcEndpointAccessRequest' }),
)

export type AuthorizeVpcEndpointAccessRequest = v.InferOutput<
  typeof AuthorizeVpcEndpointAccessRequestSchema
>

export const AutoTuneOptionsInputSchema = v.pipe(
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
  v.metadata({ ref: 'AutoTuneOptionsInput' }),
)

export type AutoTuneOptionsInput = v.InferOutput<typeof AutoTuneOptionsInputSchema>

export const CancelElasticsearchServiceSoftwareUpdateRequestSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'CancelElasticsearchServiceSoftwareUpdateRequest' }),
)

export type CancelElasticsearchServiceSoftwareUpdateRequest = v.InferOutput<
  typeof CancelElasticsearchServiceSoftwareUpdateRequestSchema
>

export const ClientTokenSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  v.metadata({ ref: 'ClientToken' }),
)

export type ClientToken = v.InferOutput<typeof ClientTokenSchema>

export const VPCOptionsSchema = v.pipe(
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
  v.metadata({ ref: 'VPCOptions' }),
)

export type VPCOptions = v.InferOutput<typeof VPCOptionsSchema>

export const CreateElasticsearchDomainRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'CreateElasticsearchDomainRequest' }),
)

export type CreateElasticsearchDomainRequest = v.InferOutput<
  typeof CreateElasticsearchDomainRequestSchema
>

export const CreateOutboundCrossClusterSearchConnectionRequestSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'CreateOutboundCrossClusterSearchConnectionRequest' }),
)

export type CreateOutboundCrossClusterSearchConnectionRequest = v.InferOutput<
  typeof CreateOutboundCrossClusterSearchConnectionRequestSchema
>

export const PackageSourceSchema = v.pipe(
  v.pipe(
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
  v.metadata({ ref: 'PackageSource' }),
)

export type PackageSource = v.InferOutput<typeof PackageSourceSchema>

export const CreatePackageRequestSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'CreatePackageRequest' }),
)

export type CreatePackageRequest = v.InferOutput<typeof CreatePackageRequestSchema>

export const CreateVpcEndpointRequestSchema = v.pipe(
  v.pipe(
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
            v.description(
              'Unique, case-sensitive identifier to ensure idempotency of the request.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'Container for the parameters to the <code><a>CreateVpcEndpointRequest</a></code> operation.',
    ),
  ),
  v.metadata({ ref: 'CreateVpcEndpointRequest' }),
)

export type CreateVpcEndpointRequest = v.InferOutput<typeof CreateVpcEndpointRequestSchema>

export const DeleteElasticsearchDomainRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      'Container for the parameters to the <code><a>DeleteElasticsearchDomain</a></code> operation. Specifies the name of the Elasticsearch domain that you want to delete.',
    ),
  ),
  v.metadata({ ref: 'DeleteElasticsearchDomainRequest' }),
)

export type DeleteElasticsearchDomainRequest = v.InferOutput<
  typeof DeleteElasticsearchDomainRequestSchema
>

export const DeleteInboundCrossClusterSearchConnectionRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      'Container for the parameters to the <code><a>DeleteInboundCrossClusterSearchConnection</a></code> operation.',
    ),
  ),
  v.metadata({ ref: 'DeleteInboundCrossClusterSearchConnectionRequest' }),
)

export type DeleteInboundCrossClusterSearchConnectionRequest = v.InferOutput<
  typeof DeleteInboundCrossClusterSearchConnectionRequestSchema
>

export const DeleteOutboundCrossClusterSearchConnectionRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      'Container for the parameters to the <code><a>DeleteOutboundCrossClusterSearchConnection</a></code> operation.',
    ),
  ),
  v.metadata({ ref: 'DeleteOutboundCrossClusterSearchConnectionRequest' }),
)

export type DeleteOutboundCrossClusterSearchConnectionRequest = v.InferOutput<
  typeof DeleteOutboundCrossClusterSearchConnectionRequestSchema
>

export const DeletePackageRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      ' Container for request parameters to <code> <a>DeletePackage</a> </code> operation. ',
    ),
  ),
  v.metadata({ ref: 'DeletePackageRequest' }),
)

export type DeletePackageRequest = v.InferOutput<typeof DeletePackageRequestSchema>

export const DeleteVpcEndpointRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('Deletes an Amazon OpenSearch Service-managed interface VPC endpoint.'),
  ),
  v.metadata({ ref: 'DeleteVpcEndpointRequest' }),
)

export type DeleteVpcEndpointRequest = v.InferOutput<typeof DeleteVpcEndpointRequestSchema>

export const MaxResultsSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer(), v.maxValue(100)),
    v.description(' Set this value to limit the number of results returned. '),
  ),
  v.metadata({ ref: 'MaxResults' }),
)

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const DescribeDomainAutoTunesRequestSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'DescribeDomainAutoTunesRequest' }),
)

export type DescribeDomainAutoTunesRequest = v.InferOutput<
  typeof DescribeDomainAutoTunesRequestSchema
>

export const DescribeDomainChangeProgressRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      'Container for the parameters to the <code>DescribeDomainChangeProgress</code> operation. Specifies the domain name and optional change specific identity for which you want progress information. ',
    ),
  ),
  v.metadata({ ref: 'DescribeDomainChangeProgressRequest' }),
)

export type DescribeDomainChangeProgressRequest = v.InferOutput<
  typeof DescribeDomainChangeProgressRequestSchema
>

export const DescribeElasticsearchDomainConfigRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      ' Container for the parameters to the <code>DescribeElasticsearchDomainConfig</code> operation. Specifies the domain name for which you want configuration information.',
    ),
  ),
  v.metadata({ ref: 'DescribeElasticsearchDomainConfigRequest' }),
)

export type DescribeElasticsearchDomainConfigRequest = v.InferOutput<
  typeof DescribeElasticsearchDomainConfigRequestSchema
>

export const DescribeElasticsearchDomainRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      'Container for the parameters to the <code><a>DescribeElasticsearchDomain</a></code> operation.',
    ),
  ),
  v.metadata({ ref: 'DescribeElasticsearchDomainRequest' }),
)

export type DescribeElasticsearchDomainRequest = v.InferOutput<
  typeof DescribeElasticsearchDomainRequestSchema
>

export const DomainNameListSchema = v.pipe(
  v.pipe(v.array(DomainNameSchema), v.description('A list of Elasticsearch domain names.')),
  v.metadata({ ref: 'DomainNameList' }),
)

export type DomainNameList = v.InferOutput<typeof DomainNameListSchema>

export const DescribeElasticsearchDomainsRequestSchema = v.pipe(
  v.pipe(
    v.object({
      DomainNames: v.intersect([
        DomainNameListSchema,
        v.pipe(v.any(), v.description('The Elasticsearch domains for which you want information.')),
      ]),
    }),
    v.description(
      'Container for the parameters to the <code><a>DescribeElasticsearchDomains</a></code> operation. By default, the API returns the status of all Elasticsearch domains.',
    ),
  ),
  v.metadata({ ref: 'DescribeElasticsearchDomainsRequest' }),
)

export type DescribeElasticsearchDomainsRequest = v.InferOutput<
  typeof DescribeElasticsearchDomainsRequestSchema
>

export const DescribeElasticsearchInstanceTypeLimitsRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      ' Container for the parameters to <code> <a>DescribeElasticsearchInstanceTypeLimits</a> </code> operation. ',
    ),
  ),
  v.metadata({ ref: 'DescribeElasticsearchInstanceTypeLimitsRequest' }),
)

export type DescribeElasticsearchInstanceTypeLimitsRequest = v.InferOutput<
  typeof DescribeElasticsearchInstanceTypeLimitsRequestSchema
>

export const FilterListSchema = v.pipe(v.array(FilterSchema), v.metadata({ ref: 'FilterList' }))

export type FilterList = v.InferOutput<typeof FilterListSchema>

export const DescribeInboundCrossClusterSearchConnectionsRequestSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'DescribeInboundCrossClusterSearchConnectionsRequest' }),
)

export type DescribeInboundCrossClusterSearchConnectionsRequest = v.InferOutput<
  typeof DescribeInboundCrossClusterSearchConnectionsRequestSchema
>

export const DescribeOutboundCrossClusterSearchConnectionsRequestSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'DescribeOutboundCrossClusterSearchConnectionsRequest' }),
)

export type DescribeOutboundCrossClusterSearchConnectionsRequest = v.InferOutput<
  typeof DescribeOutboundCrossClusterSearchConnectionsRequestSchema
>

export const DescribePackagesFilterListSchema = v.pipe(
  v.pipe(
    v.array(DescribePackagesFilterSchema),
    v.description(
      'A list of <code>DescribePackagesFilter</code> to filter the packages included in a <code>DescribePackages</code> response.',
    ),
  ),
  v.metadata({ ref: 'DescribePackagesFilterList' }),
)

export type DescribePackagesFilterList = v.InferOutput<typeof DescribePackagesFilterListSchema>

export const DescribePackagesRequestSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'DescribePackagesRequest' }),
)

export type DescribePackagesRequest = v.InferOutput<typeof DescribePackagesRequestSchema>

export const DescribeReservedElasticsearchInstanceOfferingsRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      'Container for parameters to <code>DescribeReservedElasticsearchInstanceOfferings</code>',
    ),
  ),
  v.metadata({ ref: 'DescribeReservedElasticsearchInstanceOfferingsRequest' }),
)

export type DescribeReservedElasticsearchInstanceOfferingsRequest = v.InferOutput<
  typeof DescribeReservedElasticsearchInstanceOfferingsRequestSchema
>

export const DescribeReservedElasticsearchInstancesRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      'Container for parameters to <code>DescribeReservedElasticsearchInstances</code>',
    ),
  ),
  v.metadata({ ref: 'DescribeReservedElasticsearchInstancesRequest' }),
)

export type DescribeReservedElasticsearchInstancesRequest = v.InferOutput<
  typeof DescribeReservedElasticsearchInstancesRequestSchema
>

export const VpcEndpointIdListSchema = v.pipe(
  v.array(VpcEndpointIdSchema),
  v.metadata({ ref: 'VpcEndpointIdList' }),
)

export type VpcEndpointIdList = v.InferOutput<typeof VpcEndpointIdListSchema>

export const DescribeVpcEndpointsRequestSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'DescribeVpcEndpointsRequest' }),
)

export type DescribeVpcEndpointsRequest = v.InferOutput<typeof DescribeVpcEndpointsRequestSchema>

export const DissociatePackageRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      ' Container for request parameters to <code> <a>DissociatePackage</a> </code> operation. ',
    ),
  ),
  v.metadata({ ref: 'DissociatePackageRequest' }),
)

export type DissociatePackageRequest = v.InferOutput<typeof DissociatePackageRequestSchema>

export const DryRunSchema = v.pipe(v.boolean(), v.metadata({ ref: 'DryRun' }))

export type DryRun = v.InferOutput<typeof DryRunSchema>

export const GetCompatibleElasticsearchVersionsRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      ' Container for request parameters to <code> <a>GetCompatibleElasticsearchVersions</a> </code> operation. ',
    ),
  ),
  v.metadata({ ref: 'GetCompatibleElasticsearchVersionsRequest' }),
)

export type GetCompatibleElasticsearchVersionsRequest = v.InferOutput<
  typeof GetCompatibleElasticsearchVersionsRequestSchema
>

export const GetPackageVersionHistoryRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      ' Container for request parameters to <code> <a>GetPackageVersionHistory</a> </code> operation. ',
    ),
  ),
  v.metadata({ ref: 'GetPackageVersionHistoryRequest' }),
)

export type GetPackageVersionHistoryRequest = v.InferOutput<
  typeof GetPackageVersionHistoryRequestSchema
>

export const GetUpgradeHistoryRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      ' Container for request parameters to <code> <a>GetUpgradeHistory</a> </code> operation. ',
    ),
  ),
  v.metadata({ ref: 'GetUpgradeHistoryRequest' }),
)

export type GetUpgradeHistoryRequest = v.InferOutput<typeof GetUpgradeHistoryRequestSchema>

export const GetUpgradeStatusRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      ' Container for request parameters to <code> <a>GetUpgradeStatus</a> </code> operation. ',
    ),
  ),
  v.metadata({ ref: 'GetUpgradeStatusRequest' }),
)

export type GetUpgradeStatusRequest = v.InferOutput<typeof GetUpgradeStatusRequestSchema>

export const InstanceCountSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(1)),
    v.description('Specifies the number of EC2 instances in the Elasticsearch domain.'),
  ),
  v.metadata({ ref: 'InstanceCount' }),
)

export type InstanceCount = v.InferOutput<typeof InstanceCountSchema>

export const InstanceRoleSchema = v.pipe(v.string(), v.metadata({ ref: 'InstanceRole' }))

export type InstanceRole = v.InferOutput<typeof InstanceRoleSchema>

export const ListDomainNamesRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      ' Container for the parameters to the <code><a>ListDomainNames</a></code> operation.',
    ),
  ),
  v.metadata({ ref: 'ListDomainNamesRequest' }),
)

export type ListDomainNamesRequest = v.InferOutput<typeof ListDomainNamesRequestSchema>

export const ListDomainsForPackageRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      ' Container for request parameters to <code> <a>ListDomainsForPackage</a> </code> operation. ',
    ),
  ),
  v.metadata({ ref: 'ListDomainsForPackageRequest' }),
)

export type ListDomainsForPackageRequest = v.InferOutput<typeof ListDomainsForPackageRequestSchema>

export const ListElasticsearchInstanceTypesRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      ' Container for the parameters to the <code> <a>ListElasticsearchInstanceTypes</a> </code> operation. ',
    ),
  ),
  v.metadata({ ref: 'ListElasticsearchInstanceTypesRequest' }),
)

export type ListElasticsearchInstanceTypesRequest = v.InferOutput<
  typeof ListElasticsearchInstanceTypesRequestSchema
>

export const ListElasticsearchVersionsRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      '<p> Container for the parameters to the <code> <a>ListElasticsearchVersions</a> </code> operation. <p> Use <code> <a>MaxResults</a> </code> to control the maximum number of results to retrieve in a single call. </p> <p> Use <code> <a>NextToken</a> </code> in response to retrieve more results. If the received response does not contain a NextToken, then there are no more results to retrieve. </p> </p>',
    ),
  ),
  v.metadata({ ref: 'ListElasticsearchVersionsRequest' }),
)

export type ListElasticsearchVersionsRequest = v.InferOutput<
  typeof ListElasticsearchVersionsRequestSchema
>

export const ListPackagesForDomainRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      ' Container for request parameters to <code> <a>ListPackagesForDomain</a> </code> operation. ',
    ),
  ),
  v.metadata({ ref: 'ListPackagesForDomainRequest' }),
)

export type ListPackagesForDomainRequest = v.InferOutput<typeof ListPackagesForDomainRequestSchema>

export const ListTagsRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      'Container for the parameters to the <code><a>ListTags</a></code> operation. Specify the <code>ARN</code> for the Elasticsearch domain to which the tags are attached that you want to view are attached.',
    ),
  ),
  v.metadata({ ref: 'ListTagsRequest' }),
)

export type ListTagsRequest = v.InferOutput<typeof ListTagsRequestSchema>

export const ListVpcEndpointAccessRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      'Retrieves information about each principal that is allowed to access a given Amazon OpenSearch Service domain through the use of an interface VPC endpoint',
    ),
  ),
  v.metadata({ ref: 'ListVpcEndpointAccessRequest' }),
)

export type ListVpcEndpointAccessRequest = v.InferOutput<typeof ListVpcEndpointAccessRequestSchema>

export const ListVpcEndpointsForDomainRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      'Container for request parameters to the <code><a>ListVpcEndpointsForDomain</a></code> operation. Specifies the domain whose VPC endpoints will be listed.',
    ),
  ),
  v.metadata({ ref: 'ListVpcEndpointsForDomainRequest' }),
)

export type ListVpcEndpointsForDomainRequest = v.InferOutput<
  typeof ListVpcEndpointsForDomainRequestSchema
>

export const ListVpcEndpointsRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      'Container for request parameters to the <code><a>ListVpcEndpoints</a></code> operation.',
    ),
  ),
  v.metadata({ ref: 'ListVpcEndpointsRequest' }),
)

export type ListVpcEndpointsRequest = v.InferOutput<typeof ListVpcEndpointsRequestSchema>

export const LogTypeSchema = v.pipe(
  v.pipe(
    v.picklist(['INDEX_SLOW_LOGS', 'SEARCH_SLOW_LOGS', 'ES_APPLICATION_LOGS', 'AUDIT_LOGS']),
    v.description(
      'Type of Log File, it can be one of the following: <ul> <li>INDEX_SLOW_LOGS: Index slow logs contain insert requests that took more time than configured index query log threshold to execute.</li> <li>SEARCH_SLOW_LOGS: Search slow logs contain search queries that took more time than configured search query log threshold to execute.</li> <li>ES_APPLICATION_LOGS: Elasticsearch application logs contain information about errors and warnings raised during the operation of the service and can be useful for troubleshooting.</li> <li>AUDIT_LOGS: Audit logs contain records of user requests for access from the domain.</li> </ul> ',
    ),
  ),
  v.metadata({ ref: 'LogType' }),
)

export type LogType = v.InferOutput<typeof LogTypeSchema>

export const PurchaseReservedElasticsearchInstanceOfferingRequestSchema = v.pipe(
  v.pipe(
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
        v.pipe(
          v.any(),
          v.description('A customer-specified identifier to track this reservation.'),
        ),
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
  ),
  v.metadata({ ref: 'PurchaseReservedElasticsearchInstanceOfferingRequest' }),
)

export type PurchaseReservedElasticsearchInstanceOfferingRequest = v.InferOutput<
  typeof PurchaseReservedElasticsearchInstanceOfferingRequestSchema
>

export const RejectInboundCrossClusterSearchConnectionRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      'Container for the parameters to the <code><a>RejectInboundCrossClusterSearchConnection</a></code> operation.',
    ),
  ),
  v.metadata({ ref: 'RejectInboundCrossClusterSearchConnectionRequest' }),
)

export type RejectInboundCrossClusterSearchConnectionRequest = v.InferOutput<
  typeof RejectInboundCrossClusterSearchConnectionRequestSchema
>

export const RemoveTagsRequestSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'RemoveTagsRequest' }),
)

export type RemoveTagsRequest = v.InferOutput<typeof RemoveTagsRequestSchema>

export const RevokeVpcEndpointAccessRequestSchema = v.pipe(
  v.pipe(
    v.object({
      Account: v.intersect([
        AWSAccountSchema,
        v.pipe(v.any(), v.description('The account ID to revoke access from.')),
      ]),
    }),
    v.description(
      'Revokes access to an Amazon OpenSearch Service domain that was provided through an interface VPC endpoint.',
    ),
  ),
  v.metadata({ ref: 'RevokeVpcEndpointAccessRequest' }),
)

export type RevokeVpcEndpointAccessRequest = v.InferOutput<
  typeof RevokeVpcEndpointAccessRequestSchema
>

export const StartElasticsearchServiceSoftwareUpdateRequestSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'StartElasticsearchServiceSoftwareUpdateRequest' }),
)

export type StartElasticsearchServiceSoftwareUpdateRequest = v.InferOutput<
  typeof StartElasticsearchServiceSoftwareUpdateRequestSchema
>

export const UpdateElasticsearchDomainConfigRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ElasticsearchClusterConfig: v.intersect([
          ElasticsearchClusterConfigSchema,
          v.pipe(
            v.any(),
            v.description(
              'The type and number of instances to instantiate for the domain cluster.',
            ),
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
  ),
  v.metadata({ ref: 'UpdateElasticsearchDomainConfigRequest' }),
)

export type UpdateElasticsearchDomainConfigRequest = v.InferOutput<
  typeof UpdateElasticsearchDomainConfigRequestSchema
>

export const UpdatePackageRequestSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'UpdatePackageRequest' }),
)

export type UpdatePackageRequest = v.InferOutput<typeof UpdatePackageRequestSchema>

export const UpdateVpcEndpointRequestSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'UpdateVpcEndpointRequest' }),
)

export type UpdateVpcEndpointRequest = v.InferOutput<typeof UpdateVpcEndpointRequestSchema>

export const UpgradeElasticsearchDomainRequestSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'UpgradeElasticsearchDomainRequest' }),
)

export type UpgradeElasticsearchDomainRequest = v.InferOutput<
  typeof UpgradeElasticsearchDomainRequestSchema
>

export const XAmzContentSha256ParamsSchema = resolver(v.string())
export const XAmzDateParamsSchema = resolver(v.string())
export const XAmzAlgorithmParamsSchema = resolver(v.string())
export const XAmzCredentialParamsSchema = resolver(v.string())
export const XAmzSecurityTokenParamsSchema = resolver(v.string())
export const XAmzSignatureParamsSchema = resolver(v.string())
export const XAmzSignedHeadersParamsSchema = resolver(v.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
