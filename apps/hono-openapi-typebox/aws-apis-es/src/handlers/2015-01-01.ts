import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AcceptInboundCrossClusterSearchConnectionResponseSchema,
  ResourceNotFoundExceptionSchema,
  LimitExceededExceptionSchema,
  DisabledOperationExceptionSchema,
  TagSchema,
  BaseExceptionSchema,
  ValidationExceptionSchema,
  InternalExceptionSchema,
  AssociatePackageResponseSchema,
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  AuthorizeVpcEndpointAccessResponseSchema,
  CancelElasticsearchServiceSoftwareUpdateResponseSchema,
  CreateElasticsearchDomainResponseSchema,
  ESPartitionInstanceTypeSchema,
  IntegerClassSchema,
  BooleanSchema,
  ZoneAwarenessConfigSchema,
  ESWarmPartitionInstanceTypeSchema,
  ColdStorageOptionsSchema,
  VolumeTypeSchema,
  StringListSchema,
  UserPoolIdSchema,
  IdentityPoolIdSchema,
  RoleArnSchema,
  KmsKeyIdSchema,
  StringSchema,
  LogPublishingOptionSchema,
  TLSSecurityPolicySchema,
  DomainNameFqdnSchema,
  ARNSchema,
  MasterUserOptionsSchema,
  SAMLOptionsInputSchema,
  AutoTuneDesiredStateSchema,
  AutoTuneMaintenanceScheduleListSchema,
  InvalidTypeExceptionSchema,
  ResourceAlreadyExistsExceptionSchema,
  CreateOutboundCrossClusterSearchConnectionResponseSchema,
  OwnerIdSchema,
  DomainNameSchema,
  RegionSchema,
  CreatePackageResponseSchema,
  S3BucketNameSchema,
  S3KeySchema,
  CreateVpcEndpointResponseSchema,
  DeleteElasticsearchDomainResponseSchema,
  DeleteInboundCrossClusterSearchConnectionResponseSchema,
  DeleteOutboundCrossClusterSearchConnectionResponseSchema,
  DeletePackageResponseSchema,
  DeleteVpcEndpointResponseSchema,
  DescribeDomainAutoTunesResponseSchema,
  DescribeDomainChangeProgressResponseSchema,
  DescribeElasticsearchDomainResponseSchema,
  DescribeElasticsearchDomainConfigResponseSchema,
  DescribeElasticsearchDomainsResponseSchema,
  DescribeElasticsearchInstanceTypeLimitsResponseSchema,
  DescribeInboundCrossClusterSearchConnectionsResponseSchema,
  FilterSchema,
  InvalidPaginationTokenExceptionSchema,
  DescribeOutboundCrossClusterSearchConnectionsResponseSchema,
  DescribePackagesResponseSchema,
  DescribePackagesFilterSchema,
  DescribeReservedElasticsearchInstanceOfferingsResponseSchema,
  DescribeReservedElasticsearchInstancesResponseSchema,
  DescribeVpcEndpointsResponseSchema,
  VpcEndpointIdSchema,
  DissociatePackageResponseSchema,
  GetCompatibleElasticsearchVersionsResponseSchema,
  GetPackageVersionHistoryResponseSchema,
  GetUpgradeHistoryResponseSchema,
  GetUpgradeStatusResponseSchema,
  ListDomainNamesResponseSchema,
  ListDomainsForPackageResponseSchema,
  ListElasticsearchInstanceTypesResponseSchema,
  ListElasticsearchVersionsResponseSchema,
  ListPackagesForDomainResponseSchema,
  ListTagsResponseSchema,
  ListVpcEndpointAccessResponseSchema,
  ListVpcEndpointsResponseSchema,
  ListVpcEndpointsForDomainResponseSchema,
  PurchaseReservedElasticsearchInstanceOfferingResponseSchema,
  RejectInboundCrossClusterSearchConnectionResponseSchema,
  RevokeVpcEndpointAccessResponseSchema,
  StartElasticsearchServiceSoftwareUpdateResponseSchema,
  UpdateElasticsearchDomainConfigResponseSchema,
  RollbackOnDisableSchema,
  UpdatePackageResponseSchema,
  UpdateVpcEndpointResponseSchema,
  UpgradeElasticsearchDomainResponseSchema,
} from '../components'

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

export const _20150101Handler = new Hono()
  .put(
    '/2015-01-01/es/ccs/inboundConnection/:ConnectionId/accept',
    describeRoute({
      operationId: 'AcceptInboundCrossClusterSearchConnection',
      description:
        'Allows the destination domain owner to accept an inbound cross-cluster search connection request.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(AcceptInboundCrossClusterSearchConnectionResponseSchema),
              ),
            },
          },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'DisabledOperationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DisabledOperationExceptionSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ ConnectionId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-01-01/tags',
    describeRoute({
      operationId: 'AddTags',
      description:
        'Attaches tags to an existing Elasticsearch domain. Tags are a set of case-sensitive key value pairs. An Elasticsearch domain may have up to 10 tags. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-managedomains.html#es-managedomains-awsresorcetagging" target="_blank"> Tagging Amazon Elasticsearch Service Domains for more information.</a>',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'BaseException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BaseExceptionSchema)) },
          },
        },
        '481': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '483': {
          description: 'InternalException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InternalExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          ARN: Type.String({
            description:
              'The Amazon Resource Name (ARN) of the Elasticsearch domain. See <a href="http://docs.aws.amazon.com/IAM/latest/UserGuide/index.html?Using_Identifiers.html" target="_blank">Identifiers for IAM Entities</a> in <i>Using AWS Identity and Access Management</i> for more information.',
          }),
          TagList: Type.Array(TagSchema, { description: 'A list of <code>Tag</code> ' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-01-01/packages/associate/:PackageID/:DomainName',
    describeRoute({
      operationId: 'AssociatePackage',
      description: 'Associates a package with an Amazon ES domain.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AssociatePackageResponseSchema)),
            },
          },
        },
        '480': {
          description: 'BaseException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BaseExceptionSchema)) },
          },
        },
        '481': {
          description: 'InternalException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InternalExceptionSchema)) },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '485': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          PackageID: Type.String(),
          DomainName: Type.String({
            pattern: '[a-z][a-z0-9\\-]+',
            minLength: 3,
            maxLength: 28,
            description:
              'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-01-01/es/domain/:DomainName/authorizeVpcEndpointAccess',
    describeRoute({
      operationId: 'AuthorizeVpcEndpointAccess',
      description:
        'Provides access to an Amazon OpenSearch Service domain through the use of an interface VPC endpoint.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AuthorizeVpcEndpointAccessResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'DisabledOperationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DisabledOperationExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '484': {
          description: 'InternalException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InternalExceptionSchema)) },
          },
        },
        '485': {
          description: 'BaseException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BaseExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          DomainName: Type.String({
            pattern: '[a-z][a-z0-9\\-]+',
            minLength: 3,
            maxLength: 28,
            description:
              'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          Account: Type.String({
            pattern: '^[0-9]+$',
            description: 'The account ID to grant access to.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-01-01/es/serviceSoftwareUpdate/cancel',
    describeRoute({
      operationId: 'CancelElasticsearchServiceSoftwareUpdate',
      description:
        'Cancels a scheduled service software update for an Amazon ES domain. You can only perform this operation before the <code>AutomatedUpdateDate</code> and when the <code>UpdateStatus</code> is in the <code>PENDING_UPDATE</code> state.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(CancelElasticsearchServiceSoftwareUpdateResponseSchema),
              ),
            },
          },
        },
        '480': {
          description: 'BaseException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BaseExceptionSchema)) },
          },
        },
        '481': {
          description: 'InternalException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InternalExceptionSchema)) },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          DomainName: Type.String({
            pattern: '[a-z][a-z0-9\\-]+',
            minLength: 3,
            maxLength: 28,
            description:
              'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-01-01/es/domain',
    describeRoute({
      operationId: 'CreateElasticsearchDomain',
      description:
        'Creates a new Elasticsearch domain. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomains" target="_blank">Creating Elasticsearch Domains</a> in the <i>Amazon Elasticsearch Service Developer Guide</i>.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateElasticsearchDomainResponseSchema)),
            },
          },
        },
        '480': {
          description: 'BaseException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BaseExceptionSchema)) },
          },
        },
        '481': {
          description: 'DisabledOperationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DisabledOperationExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InternalException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InternalExceptionSchema)) },
          },
        },
        '483': {
          description: 'InvalidTypeException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidTypeExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ResourceAlreadyExistsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceAlreadyExistsExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          DomainName: Type.String({
            pattern: '[a-z][a-z0-9\\-]+',
            minLength: 3,
            maxLength: 28,
            description:
              'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          }),
          ElasticsearchVersion: Type.Optional(
            Type.String({
              pattern: '^[0-9]{1}\\.[0-9]{1,2}$|^OpenSearch_[0-9]{1,2}\\.[0-9]{1,2}$',
              description:
                'String of format X.Y to specify version for the Elasticsearch domain eg. "1.5" or "2.3". For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomains" target="_blank">Creating Elasticsearch Domains</a> in the <i>Amazon Elasticsearch Service Developer Guide</i>.',
            }),
          ),
          ElasticsearchClusterConfig: Type.Optional(
            Type.Object(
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
                    Type.Any({
                      description: 'The number of instances in the specified domain cluster.',
                    }),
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
                  Type.Intersect([
                    BooleanSchema,
                    Type.Any({ description: 'True to enable warm storage.' }),
                  ]),
                ),
                WarmType: Type.Optional(
                  Type.Intersect([
                    ESWarmPartitionInstanceTypeSchema,
                    Type.Any({
                      description: "The instance type for the Elasticsearch cluster's warm nodes.",
                    }),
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
                description:
                  'Specifies the configuration for the domain cluster, such as the type and number of instances.',
              },
            ),
          ),
          EBSOptions: Type.Optional(
            Type.Object(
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
                      description:
                        'Specifies the IOPS for Provisioned IOPS And GP3 EBS volume (SSD).',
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
                description:
                  'Options to enable, disable, and specify the properties of EBS storage volumes. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-ebs" target="_blank"> Configuring EBS-based Storage</a>.',
              },
            ),
          ),
          AccessPolicies: Type.Optional(
            Type.String({
              description:
                'Access policy rules for an Elasticsearch domain service endpoints. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-access-policies" target="_blank">Configuring Access Policies</a> in the <i>Amazon Elasticsearch Service Developer Guide</i>. The maximum size of a policy document is 100 KB.',
            }),
          ),
          SnapshotOptions: Type.Optional(
            Type.Object(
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
                description:
                  'Specifies the time, in UTC format, when the service takes a daily automated snapshot of the specified Elasticsearch domain. Default value is <code>0</code> hours.',
              },
            ),
          ),
          VPCOptions: Type.Optional(
            Type.Object(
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
                description:
                  'Options to specify the subnets and security groups for VPC endpoint. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-vpc.html" target="_blank"> VPC Endpoints for Amazon Elasticsearch Service Domains</a>.',
              },
            ),
          ),
          CognitoOptions: Type.Optional(
            Type.Object(
              {
                Enabled: Type.Optional(
                  Type.Intersect([
                    BooleanSchema,
                    Type.Any({
                      description:
                        'Specifies the option to enable Cognito for Kibana authentication.',
                    }),
                  ]),
                ),
                UserPoolId: Type.Optional(
                  Type.Intersect([
                    UserPoolIdSchema,
                    Type.Any({
                      description: 'Specifies the Cognito user pool ID for Kibana authentication.',
                    }),
                  ]),
                ),
                IdentityPoolId: Type.Optional(
                  Type.Intersect([
                    IdentityPoolIdSchema,
                    Type.Any({
                      description:
                        'Specifies the Cognito identity pool ID for Kibana authentication.',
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
                description:
                  'Options to specify the Cognito user and identity pools for Kibana authentication. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-cognito-auth.html" target="_blank">Amazon Cognito Authentication for Kibana</a>.',
              },
            ),
          ),
          EncryptionAtRestOptions: Type.Optional(
            Type.Object(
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
                    Type.Any({
                      description: ' Specifies the KMS Key ID for Encryption At Rest options.',
                    }),
                  ]),
                ),
              },
              { description: 'Specifies the Encryption At Rest Options.' },
            ),
          ),
          NodeToNodeEncryptionOptions: Type.Optional(
            Type.Object(
              {
                Enabled: Type.Optional(
                  Type.Intersect([
                    BooleanSchema,
                    Type.Any({ description: 'Specify true to enable node-to-node encryption.' }),
                  ]),
                ),
              },
              { description: 'Specifies the node-to-node encryption options.' },
            ),
          ),
          AdvancedOptions: Type.Optional(
            Type.Record(Type.String(), StringSchema, {
              description:
                '<p> Exposes select native Elasticsearch configuration values from <code>elasticsearch.yml</code>. Currently, the following advanced options are available:</p> <ul> <li>Option to allow references to indices in an HTTP request body. Must be <code>false</code> when configuring access to individual sub-resources. By default, the value is <code>true</code>. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-advanced-options" target="_blank">Configuration Advanced Options</a> for more information.</li> <li>Option to specify the percentage of heap space that is allocated to field data. By default, this setting is unbounded.</li> </ul> <p>For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-advanced-options">Configuring Advanced Options</a>.</p>',
            }),
          ),
          LogPublishingOptions: Type.Optional(
            Type.Record(Type.String(), LogPublishingOptionSchema, {
              description:
                'Map of <code>LogType</code> and <code>LogPublishingOption</code>, each containing options to publish a given type of Elasticsearch log.',
            }),
          ),
          DomainEndpointOptions: Type.Optional(
            Type.Object(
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
                      description:
                        'Specify if custom endpoint should be enabled for the Elasticsearch domain.',
                    }),
                  ]),
                ),
                CustomEndpoint: Type.Optional(
                  Type.Intersect([
                    DomainNameFqdnSchema,
                    Type.Any({
                      description: 'Specify the fully qualified domain for your custom endpoint.',
                    }),
                  ]),
                ),
                CustomEndpointCertificateArn: Type.Optional(
                  Type.Intersect([
                    ARNSchema,
                    Type.Any({
                      description: 'Specify ACM certificate ARN for your custom endpoint.',
                    }),
                  ]),
                ),
              },
              { description: 'Options to configure endpoint for the Elasticsearch domain.' },
            ),
          ),
          AdvancedSecurityOptions: Type.Optional(
            Type.Object(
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
                      description:
                        'Credentials for the master user: username and password, ARN, or both.',
                    }),
                  ]),
                ),
                SAMLOptions: Type.Optional(
                  Type.Intersect([
                    SAMLOptionsInputSchema,
                    Type.Any({
                      description: 'Specifies the SAML application configuration for the domain.',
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
                description:
                  'Specifies the advanced security configuration: whether advanced security is enabled, whether the internal database option is enabled, master username and password (if internal database is enabled), and master user ARN (if IAM is enabled).',
              },
            ),
          ),
          AutoTuneOptions: Type.Optional(
            Type.Object(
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
                description:
                  'Specifies the Auto-Tune options: the Auto-Tune desired state for the domain and list of maintenance schedules.',
              },
            ),
          ),
          TagList: Type.Optional(
            Type.Array(TagSchema, { description: 'A list of <code>Tag</code> ' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-01-01/es/ccs/outboundConnection',
    describeRoute({
      operationId: 'CreateOutboundCrossClusterSearchConnection',
      description:
        'Creates a new cross-cluster search connection from a source domain to a destination domain.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(CreateOutboundCrossClusterSearchConnectionResponseSchema),
              ),
            },
          },
        },
        '480': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InternalException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InternalExceptionSchema)) },
          },
        },
        '482': {
          description: 'ResourceAlreadyExistsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceAlreadyExistsExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'DisabledOperationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DisabledOperationExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          SourceDomainInfo: Type.Object(
            {
              OwnerId: Type.Optional(OwnerIdSchema),
              DomainName: Type.Optional(DomainNameSchema),
              Region: Type.Optional(RegionSchema),
            },
            {
              description:
                'Specifies the <code><a>DomainInformation</a></code> for the source Elasticsearch domain.',
            },
          ),
          DestinationDomainInfo: Type.Object(
            {
              OwnerId: Type.Optional(OwnerIdSchema),
              DomainName: Type.Optional(DomainNameSchema),
              Region: Type.Optional(RegionSchema),
            },
            {
              description:
                'Specifies the <code><a>DomainInformation</a></code> for the destination Elasticsearch domain.',
            },
          ),
          ConnectionAlias: Type.String({
            maxLength: 20,
            description:
              'Specifies the connection alias that will be used by the customer for this connection.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-01-01/packages',
    describeRoute({
      operationId: 'CreatePackage',
      description: 'Create a package for use with Amazon ES domains.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreatePackageResponseSchema)),
            },
          },
        },
        '480': {
          description: 'BaseException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BaseExceptionSchema)) },
          },
        },
        '481': {
          description: 'InternalException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InternalExceptionSchema)) },
          },
        },
        '482': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'InvalidTypeException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidTypeExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ResourceAlreadyExistsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceAlreadyExistsExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          PackageName: Type.String({
            pattern: '[a-z][a-z0-9\\-]+',
            minLength: 3,
            maxLength: 28,
            description: 'Unique identifier for the package.',
          }),
          PackageType: Type.Literal('TXT-DICTIONARY', {
            description: 'Type of package. Currently supports only TXT-DICTIONARY.',
          }),
          PackageDescription: Type.Optional(
            Type.String({ maxLength: 1024, description: 'Description of the package.' }),
          ),
          PackageSource: Type.Object(
            {
              S3BucketName: Type.Optional(
                Type.Intersect([
                  S3BucketNameSchema,
                  Type.Any({ description: 'Name of the bucket containing the package.' }),
                ]),
              ),
              S3Key: Type.Optional(
                Type.Intersect([
                  S3KeySchema,
                  Type.Any({ description: 'Key (file name) of the package.' }),
                ]),
              ),
            },
            {
              description:
                'The S3 location for importing the package specified as <code>S3BucketName</code> and <code>S3Key</code>',
            },
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-01-01/es/vpcEndpoints',
    describeRoute({
      operationId: 'ListVpcEndpoints',
      description:
        'Retrieves all Amazon OpenSearch Service-managed VPC endpoints in the current account and Region.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListVpcEndpointsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InternalException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InternalExceptionSchema)) },
          },
        },
        '481': {
          description: 'DisabledOperationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DisabledOperationExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'BaseException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BaseExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          nextToken: Type.Optional(
            Type.String({
              description:
                ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-01-01/es/vpcEndpoints',
    describeRoute({
      operationId: 'CreateVpcEndpoint',
      description: 'Creates an Amazon OpenSearch Service-managed VPC endpoint.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateVpcEndpointResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '481': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '482': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'InternalException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InternalExceptionSchema)) },
          },
        },
        '484': {
          description: 'DisabledOperationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DisabledOperationExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'BaseException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BaseExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          DomainArn: Type.String({
            pattern: 'arn:aws[a-z\\-]*:[a-z]+:[a-z0-9\\-]+:[0-9]+:domain\\/[a-z0-9\\-]+',
            minLength: 1,
            maxLength: 512,
            description: 'The Amazon Resource Name (ARN) of the domain to grant access to.',
          }),
          VpcOptions: Type.Object(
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
              description:
                'Options to specify the subnets and security groups for VPC endpoint. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-vpc.html" target="_blank"> VPC Endpoints for Amazon Elasticsearch Service Domains</a>.',
            },
          ),
          ClientToken: Type.Optional(
            Type.String({
              minLength: 1,
              maxLength: 64,
              description:
                'Unique, case-sensitive identifier to ensure idempotency of the request.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-01-01/es/domain/:DomainName',
    describeRoute({
      operationId: 'DescribeElasticsearchDomain',
      description:
        'Returns domain configuration information about the specified Elasticsearch domain, including the domain ID, domain endpoint, and domain ARN.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DescribeElasticsearchDomainResponseSchema)),
            },
          },
        },
        '480': {
          description: 'BaseException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BaseExceptionSchema)) },
          },
        },
        '481': {
          description: 'InternalException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InternalExceptionSchema)) },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          DomainName: Type.String({
            pattern: '[a-z][a-z0-9\\-]+',
            minLength: 3,
            maxLength: 28,
            description:
              'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2015-01-01/es/domain/:DomainName',
    describeRoute({
      operationId: 'DeleteElasticsearchDomain',
      description:
        'Permanently deletes the specified Elasticsearch domain and all of its data. Once a domain is deleted, it cannot be recovered.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteElasticsearchDomainResponseSchema)),
            },
          },
        },
        '480': {
          description: 'BaseException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BaseExceptionSchema)) },
          },
        },
        '481': {
          description: 'InternalException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InternalExceptionSchema)) },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          DomainName: Type.String({
            pattern: '[a-z][a-z0-9\\-]+',
            minLength: 3,
            maxLength: 28,
            description:
              'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2015-01-01/es/role',
    describeRoute({
      operationId: 'DeleteElasticsearchServiceRole',
      description:
        'Deletes the service-linked role that Elasticsearch Service uses to manage and maintain VPC domains. Role deletion will fail if any existing VPC domains use the role. You must delete any such Elasticsearch domains before deleting the role. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-vpc.html#es-enabling-slr" target="_blank">Deleting Elasticsearch Service Role</a> in <i>VPC Endpoints for Amazon Elasticsearch Service Domains</i>.',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'BaseException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BaseExceptionSchema)) },
          },
        },
        '481': {
          description: 'InternalException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InternalExceptionSchema)) },
          },
        },
        '482': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2015-01-01/es/ccs/inboundConnection/:ConnectionId',
    describeRoute({
      operationId: 'DeleteInboundCrossClusterSearchConnection',
      description:
        'Allows the destination domain owner to delete an existing inbound cross-cluster search connection.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(DeleteInboundCrossClusterSearchConnectionResponseSchema),
              ),
            },
          },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'DisabledOperationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DisabledOperationExceptionSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ ConnectionId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2015-01-01/es/ccs/outboundConnection/:ConnectionId',
    describeRoute({
      operationId: 'DeleteOutboundCrossClusterSearchConnection',
      description:
        'Allows the source domain owner to delete an existing outbound cross-cluster search connection.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(DeleteOutboundCrossClusterSearchConnectionResponseSchema),
              ),
            },
          },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'DisabledOperationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DisabledOperationExceptionSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ ConnectionId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2015-01-01/packages/:PackageID',
    describeRoute({
      operationId: 'DeletePackage',
      description: 'Delete the package.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeletePackageResponseSchema)),
            },
          },
        },
        '480': {
          description: 'BaseException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BaseExceptionSchema)) },
          },
        },
        '481': {
          description: 'InternalException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InternalExceptionSchema)) },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '485': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ PackageID: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2015-01-01/es/vpcEndpoints/:VpcEndpointId',
    describeRoute({
      operationId: 'DeleteVpcEndpoint',
      description: 'Deletes an Amazon OpenSearch Service-managed interface VPC endpoint.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteVpcEndpointResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'DisabledOperationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DisabledOperationExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InternalException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InternalExceptionSchema)) },
          },
        },
        '483': {
          description: 'BaseException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BaseExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          VpcEndpointId: Type.String({
            pattern: '^aos-[a-zA-Z0-9]*$',
            minLength: 5,
            maxLength: 256,
          }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-01-01/es/domain/:DomainName/autoTunes',
    describeRoute({
      operationId: 'DescribeDomainAutoTunes',
      description:
        'Provides scheduled Auto-Tune action details for the Elasticsearch domain, such as Auto-Tune action type, description, severity, and scheduled date.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DescribeDomainAutoTunesResponseSchema)),
            },
          },
        },
        '480': {
          description: 'BaseException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BaseExceptionSchema)) },
          },
        },
        '481': {
          description: 'InternalException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InternalExceptionSchema)) },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          DomainName: Type.String({
            pattern: '[a-z][a-z0-9\\-]+',
            minLength: 3,
            maxLength: 28,
            description:
              'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          MaxResults: Type.Optional(Type.String()),
          NextToken: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          MaxResults: Type.Optional(
            Type.Integer({
              maximum: 100,
              description: ' Set this value to limit the number of results returned. ',
            }),
          ),
          NextToken: Type.Optional(
            Type.String({
              description:
                ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-01-01/es/domain/:DomainName/progress',
    describeRoute({
      operationId: 'DescribeDomainChangeProgress',
      description:
        'Returns information about the current blue/green deployment happening on a domain, including a change ID, status, and progress stages.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DescribeDomainChangeProgressResponseSchema)),
            },
          },
        },
        '480': {
          description: 'BaseException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BaseExceptionSchema)) },
          },
        },
        '481': {
          description: 'InternalException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InternalExceptionSchema)) },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          DomainName: Type.String({
            pattern: '[a-z][a-z0-9\\-]+',
            minLength: 3,
            maxLength: 28,
            description:
              'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          changeid: Type.Optional(
            Type.String({
              pattern:
                '\\p{XDigit}{8}-\\p{XDigit}{4}-\\p{XDigit}{4}-\\p{XDigit}{4}-\\p{XDigit}{12}',
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-01-01/es/domain/:DomainName/config',
    describeRoute({
      operationId: 'DescribeElasticsearchDomainConfig',
      description:
        'Provides cluster configuration information about the specified Elasticsearch domain, such as the state, creation date, update version, and update date for cluster options.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DescribeElasticsearchDomainConfigResponseSchema)),
            },
          },
        },
        '480': {
          description: 'BaseException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BaseExceptionSchema)) },
          },
        },
        '481': {
          description: 'InternalException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InternalExceptionSchema)) },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          DomainName: Type.String({
            pattern: '[a-z][a-z0-9\\-]+',
            minLength: 3,
            maxLength: 28,
            description:
              'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-01-01/es/domain/:DomainName/config',
    describeRoute({
      operationId: 'UpdateElasticsearchDomainConfig',
      description:
        'Modifies the cluster configuration of the specified Elasticsearch domain, setting as setting the instance type and the number of instances. ',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateElasticsearchDomainConfigResponseSchema)),
            },
          },
        },
        '480': {
          description: 'BaseException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BaseExceptionSchema)) },
          },
        },
        '481': {
          description: 'InternalException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InternalExceptionSchema)) },
          },
        },
        '482': {
          description: 'InvalidTypeException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidTypeExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          DomainName: Type.String({
            pattern: '[a-z][a-z0-9\\-]+',
            minLength: 3,
            maxLength: 28,
            description:
              'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          ElasticsearchClusterConfig: Type.Optional(
            Type.Object(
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
                    Type.Any({
                      description: 'The number of instances in the specified domain cluster.',
                    }),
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
                  Type.Intersect([
                    BooleanSchema,
                    Type.Any({ description: 'True to enable warm storage.' }),
                  ]),
                ),
                WarmType: Type.Optional(
                  Type.Intersect([
                    ESWarmPartitionInstanceTypeSchema,
                    Type.Any({
                      description: "The instance type for the Elasticsearch cluster's warm nodes.",
                    }),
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
                description:
                  'Specifies the configuration for the domain cluster, such as the type and number of instances.',
              },
            ),
          ),
          EBSOptions: Type.Optional(
            Type.Object(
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
                      description:
                        'Specifies the IOPS for Provisioned IOPS And GP3 EBS volume (SSD).',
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
                description:
                  'Options to enable, disable, and specify the properties of EBS storage volumes. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-ebs" target="_blank"> Configuring EBS-based Storage</a>.',
              },
            ),
          ),
          SnapshotOptions: Type.Optional(
            Type.Object(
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
                description:
                  'Specifies the time, in UTC format, when the service takes a daily automated snapshot of the specified Elasticsearch domain. Default value is <code>0</code> hours.',
              },
            ),
          ),
          VPCOptions: Type.Optional(
            Type.Object(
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
                description:
                  'Options to specify the subnets and security groups for VPC endpoint. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-vpc.html" target="_blank"> VPC Endpoints for Amazon Elasticsearch Service Domains</a>.',
              },
            ),
          ),
          CognitoOptions: Type.Optional(
            Type.Object(
              {
                Enabled: Type.Optional(
                  Type.Intersect([
                    BooleanSchema,
                    Type.Any({
                      description:
                        'Specifies the option to enable Cognito for Kibana authentication.',
                    }),
                  ]),
                ),
                UserPoolId: Type.Optional(
                  Type.Intersect([
                    UserPoolIdSchema,
                    Type.Any({
                      description: 'Specifies the Cognito user pool ID for Kibana authentication.',
                    }),
                  ]),
                ),
                IdentityPoolId: Type.Optional(
                  Type.Intersect([
                    IdentityPoolIdSchema,
                    Type.Any({
                      description:
                        'Specifies the Cognito identity pool ID for Kibana authentication.',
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
                description:
                  'Options to specify the Cognito user and identity pools for Kibana authentication. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-cognito-auth.html" target="_blank">Amazon Cognito Authentication for Kibana</a>.',
              },
            ),
          ),
          AdvancedOptions: Type.Optional(
            Type.Record(Type.String(), StringSchema, {
              description:
                '<p> Exposes select native Elasticsearch configuration values from <code>elasticsearch.yml</code>. Currently, the following advanced options are available:</p> <ul> <li>Option to allow references to indices in an HTTP request body. Must be <code>false</code> when configuring access to individual sub-resources. By default, the value is <code>true</code>. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-advanced-options" target="_blank">Configuration Advanced Options</a> for more information.</li> <li>Option to specify the percentage of heap space that is allocated to field data. By default, this setting is unbounded.</li> </ul> <p>For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-advanced-options">Configuring Advanced Options</a>.</p>',
            }),
          ),
          AccessPolicies: Type.Optional(
            Type.String({
              description:
                'Access policy rules for an Elasticsearch domain service endpoints. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-access-policies" target="_blank">Configuring Access Policies</a> in the <i>Amazon Elasticsearch Service Developer Guide</i>. The maximum size of a policy document is 100 KB.',
            }),
          ),
          LogPublishingOptions: Type.Optional(
            Type.Record(Type.String(), LogPublishingOptionSchema, {
              description:
                'Map of <code>LogType</code> and <code>LogPublishingOption</code>, each containing options to publish a given type of Elasticsearch log.',
            }),
          ),
          DomainEndpointOptions: Type.Optional(
            Type.Object(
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
                      description:
                        'Specify if custom endpoint should be enabled for the Elasticsearch domain.',
                    }),
                  ]),
                ),
                CustomEndpoint: Type.Optional(
                  Type.Intersect([
                    DomainNameFqdnSchema,
                    Type.Any({
                      description: 'Specify the fully qualified domain for your custom endpoint.',
                    }),
                  ]),
                ),
                CustomEndpointCertificateArn: Type.Optional(
                  Type.Intersect([
                    ARNSchema,
                    Type.Any({
                      description: 'Specify ACM certificate ARN for your custom endpoint.',
                    }),
                  ]),
                ),
              },
              { description: 'Options to configure endpoint for the Elasticsearch domain.' },
            ),
          ),
          AdvancedSecurityOptions: Type.Optional(
            Type.Object(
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
                      description:
                        'Credentials for the master user: username and password, ARN, or both.',
                    }),
                  ]),
                ),
                SAMLOptions: Type.Optional(
                  Type.Intersect([
                    SAMLOptionsInputSchema,
                    Type.Any({
                      description: 'Specifies the SAML application configuration for the domain.',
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
                description:
                  'Specifies the advanced security configuration: whether advanced security is enabled, whether the internal database option is enabled, master username and password (if internal database is enabled), and master user ARN (if IAM is enabled).',
              },
            ),
          ),
          NodeToNodeEncryptionOptions: Type.Optional(
            Type.Object(
              {
                Enabled: Type.Optional(
                  Type.Intersect([
                    BooleanSchema,
                    Type.Any({ description: 'Specify true to enable node-to-node encryption.' }),
                  ]),
                ),
              },
              { description: 'Specifies the node-to-node encryption options.' },
            ),
          ),
          EncryptionAtRestOptions: Type.Optional(
            Type.Object(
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
                    Type.Any({
                      description: ' Specifies the KMS Key ID for Encryption At Rest options.',
                    }),
                  ]),
                ),
              },
              { description: 'Specifies the Encryption At Rest Options.' },
            ),
          ),
          AutoTuneOptions: Type.Optional(
            Type.Object(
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
                description:
                  'Specifies the Auto-Tune options: the Auto-Tune desired state for the domain, rollback state when disabling Auto-Tune options and list of maintenance schedules.',
              },
            ),
          ),
          DryRun: Type.Optional(
            Type.Boolean({
              description:
                ' This flag, when set to True, specifies whether the <code>UpdateElasticsearchDomain</code> request should return the results of validation checks without actually applying the change. This flag, when set to True, specifies the deployment mechanism through which the update shall be applied on the domain. This will not actually perform the Update. ',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-01-01/es/domain-info',
    describeRoute({
      operationId: 'DescribeElasticsearchDomains',
      description:
        'Returns domain configuration information about the specified Elasticsearch domains, including the domain ID, domain endpoint, and domain ARN.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DescribeElasticsearchDomainsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'BaseException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BaseExceptionSchema)) },
          },
        },
        '481': {
          description: 'InternalException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InternalExceptionSchema)) },
          },
        },
        '482': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          DomainNames: Type.Array(DomainNameSchema, {
            description: 'A list of Elasticsearch domain names.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-01-01/es/instanceTypeLimits/:ElasticsearchVersion/:InstanceType',
    describeRoute({
      operationId: 'DescribeElasticsearchInstanceTypeLimits',
      description:
        ' Describe Elasticsearch Limits for a given InstanceType and ElasticsearchVersion. When modifying existing Domain, specify the <code> <a>DomainName</a> </code> to know what Limits are supported for modifying. ',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(DescribeElasticsearchInstanceTypeLimitsResponseSchema),
              ),
            },
          },
        },
        '480': {
          description: 'BaseException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BaseExceptionSchema)) },
          },
        },
        '481': {
          description: 'InternalException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InternalExceptionSchema)) },
          },
        },
        '482': {
          description: 'InvalidTypeException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidTypeExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          InstanceType: Type.Union([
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
          ]),
          ElasticsearchVersion: Type.String({
            pattern: '^[0-9]{1}\\.[0-9]{1,2}$|^OpenSearch_[0-9]{1,2}\\.[0-9]{1,2}$',
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          domainName: Type.Optional(
            Type.String({
              pattern: '[a-z][a-z0-9\\-]+',
              minLength: 3,
              maxLength: 28,
              description:
                'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-01-01/es/ccs/inboundConnection/search',
    describeRoute({
      operationId: 'DescribeInboundCrossClusterSearchConnections',
      description:
        'Lists all the inbound cross-cluster search connections for a destination domain.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(DescribeInboundCrossClusterSearchConnectionsResponseSchema),
              ),
            },
          },
        },
        '480': {
          description: 'InvalidPaginationTokenException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidPaginationTokenExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'DisabledOperationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DisabledOperationExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          MaxResults: Type.Optional(Type.String()),
          NextToken: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          Filters: Type.Optional(
            Type.Array(FilterSchema, {
              description:
                ' A list of filters used to match properties for inbound cross-cluster search connection. Available <code><a>Filter</a></code> names for this operation are: <ul> <li>cross-cluster-search-connection-id</li> <li>source-domain-info.domain-name</li> <li>source-domain-info.owner-id</li> <li>source-domain-info.region</li> <li>destination-domain-info.domain-name</li> </ul> ',
            }),
          ),
          MaxResults: Type.Optional(
            Type.Integer({
              maximum: 100,
              description: ' Set this value to limit the number of results returned. ',
            }),
          ),
          NextToken: Type.Optional(
            Type.String({
              description:
                ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-01-01/es/ccs/outboundConnection/search',
    describeRoute({
      operationId: 'DescribeOutboundCrossClusterSearchConnections',
      description: 'Lists all the outbound cross-cluster search connections for a source domain.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(DescribeOutboundCrossClusterSearchConnectionsResponseSchema),
              ),
            },
          },
        },
        '480': {
          description: 'InvalidPaginationTokenException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidPaginationTokenExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'DisabledOperationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DisabledOperationExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          MaxResults: Type.Optional(Type.String()),
          NextToken: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          Filters: Type.Optional(
            Type.Array(FilterSchema, {
              description:
                ' A list of filters used to match properties for outbound cross-cluster search connection. Available <code><a>Filter</a></code> names for this operation are: <ul> <li>cross-cluster-search-connection-id</li> <li>destination-domain-info.domain-name</li> <li>destination-domain-info.owner-id</li> <li>destination-domain-info.region</li> <li>source-domain-info.domain-name</li> </ul> ',
            }),
          ),
          MaxResults: Type.Optional(
            Type.Integer({
              maximum: 100,
              description: ' Set this value to limit the number of results returned. ',
            }),
          ),
          NextToken: Type.Optional(
            Type.String({
              description:
                ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-01-01/packages/describe',
    describeRoute({
      operationId: 'DescribePackages',
      description:
        'Describes all packages available to Amazon ES. Includes options for filtering, limiting the number of results, and pagination.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DescribePackagesResponseSchema)),
            },
          },
        },
        '480': {
          description: 'BaseException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BaseExceptionSchema)) },
          },
        },
        '481': {
          description: 'InternalException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InternalExceptionSchema)) },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          MaxResults: Type.Optional(Type.String()),
          NextToken: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          Filters: Type.Optional(
            Type.Array(DescribePackagesFilterSchema, {
              description:
                'A list of <code>DescribePackagesFilter</code> to filter the packages included in a <code>DescribePackages</code> response.',
            }),
          ),
          MaxResults: Type.Optional(
            Type.Integer({
              maximum: 100,
              description: ' Set this value to limit the number of results returned. ',
            }),
          ),
          NextToken: Type.Optional(
            Type.String({
              description:
                ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-01-01/es/reservedInstanceOfferings',
    describeRoute({
      operationId: 'DescribeReservedElasticsearchInstanceOfferings',
      description: 'Lists available reserved Elasticsearch instance offerings.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(DescribeReservedElasticsearchInstanceOfferingsResponseSchema),
              ),
            },
          },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '482': {
          description: 'DisabledOperationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DisabledOperationExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'InternalException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InternalExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          offeringId: Type.Optional(
            Type.String({
              pattern:
                '\\p{XDigit}{8}-\\p{XDigit}{4}-\\p{XDigit}{4}-\\p{XDigit}{4}-\\p{XDigit}{12}',
            }),
          ),
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          nextToken: Type.Optional(
            Type.String({
              description:
                ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
            }),
          ),
          MaxResults: Type.Optional(Type.String()),
          NextToken: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-01-01/es/reservedInstances',
    describeRoute({
      operationId: 'DescribeReservedElasticsearchInstances',
      description: 'Returns information about reserved Elasticsearch instances for this account.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(DescribeReservedElasticsearchInstancesResponseSchema),
              ),
            },
          },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InternalException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InternalExceptionSchema)) },
          },
        },
        '482': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '483': {
          description: 'DisabledOperationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DisabledOperationExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          reservationId: Type.Optional(
            Type.String({
              pattern:
                '\\p{XDigit}{8}-\\p{XDigit}{4}-\\p{XDigit}{4}-\\p{XDigit}{4}-\\p{XDigit}{12}',
            }),
          ),
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          nextToken: Type.Optional(
            Type.String({
              description:
                ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
            }),
          ),
          MaxResults: Type.Optional(Type.String()),
          NextToken: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-01-01/es/vpcEndpoints/describe',
    describeRoute({
      operationId: 'DescribeVpcEndpoints',
      description: 'Describes one or more Amazon OpenSearch Service-managed VPC endpoints.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DescribeVpcEndpointsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '481': {
          description: 'InternalException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InternalExceptionSchema)) },
          },
        },
        '482': {
          description: 'DisabledOperationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DisabledOperationExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'BaseException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BaseExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          VpcEndpointIds: Type.Array(VpcEndpointIdSchema, {
            description: 'The unique identifiers of the endpoints to get information about.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-01-01/packages/dissociate/:PackageID/:DomainName',
    describeRoute({
      operationId: 'DissociatePackage',
      description: 'Dissociates a package from the Amazon ES domain.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DissociatePackageResponseSchema)),
            },
          },
        },
        '480': {
          description: 'BaseException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BaseExceptionSchema)) },
          },
        },
        '481': {
          description: 'InternalException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InternalExceptionSchema)) },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '485': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          PackageID: Type.String(),
          DomainName: Type.String({
            pattern: '[a-z][a-z0-9\\-]+',
            minLength: 3,
            maxLength: 28,
            description:
              'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-01-01/es/compatibleVersions',
    describeRoute({
      operationId: 'GetCompatibleElasticsearchVersions',
      description:
        ' Returns a list of upgrade compatible Elastisearch versions. You can optionally pass a <code> <a>DomainName</a> </code> to get all upgrade compatible Elasticsearch versions for that specific domain. ',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(GetCompatibleElasticsearchVersionsResponseSchema),
              ),
            },
          },
        },
        '480': {
          description: 'BaseException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BaseExceptionSchema)) },
          },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'DisabledOperationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DisabledOperationExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '484': {
          description: 'InternalException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InternalExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          domainName: Type.Optional(
            Type.String({
              pattern: '[a-z][a-z0-9\\-]+',
              minLength: 3,
              maxLength: 28,
              description:
                'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-01-01/packages/:PackageID/history',
    describeRoute({
      operationId: 'GetPackageVersionHistory',
      description:
        'Returns a list of versions of the package, along with their creation time and commit message.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetPackageVersionHistoryResponseSchema)),
            },
          },
        },
        '480': {
          description: 'BaseException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BaseExceptionSchema)) },
          },
        },
        '481': {
          description: 'InternalException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InternalExceptionSchema)) },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ PackageID: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          nextToken: Type.Optional(
            Type.String({
              description:
                ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
            }),
          ),
          MaxResults: Type.Optional(Type.String()),
          NextToken: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-01-01/es/upgradeDomain/:DomainName/history',
    describeRoute({
      operationId: 'GetUpgradeHistory',
      description:
        'Retrieves the complete history of the last 10 upgrades that were performed on the domain.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetUpgradeHistoryResponseSchema)),
            },
          },
        },
        '480': {
          description: 'BaseException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BaseExceptionSchema)) },
          },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'DisabledOperationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DisabledOperationExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '484': {
          description: 'InternalException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InternalExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          DomainName: Type.String({
            pattern: '[a-z][a-z0-9\\-]+',
            minLength: 3,
            maxLength: 28,
            description:
              'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          nextToken: Type.Optional(
            Type.String({
              description:
                ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
            }),
          ),
          MaxResults: Type.Optional(Type.String()),
          NextToken: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-01-01/es/upgradeDomain/:DomainName/status',
    describeRoute({
      operationId: 'GetUpgradeStatus',
      description:
        'Retrieves the latest status of the last upgrade or upgrade eligibility check that was performed on the domain.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetUpgradeStatusResponseSchema)),
            },
          },
        },
        '480': {
          description: 'BaseException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BaseExceptionSchema)) },
          },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'DisabledOperationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DisabledOperationExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '484': {
          description: 'InternalException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InternalExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          DomainName: Type.String({
            pattern: '[a-z][a-z0-9\\-]+',
            minLength: 3,
            maxLength: 28,
            description:
              'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-01-01/domain',
    describeRoute({
      operationId: 'ListDomainNames',
      description:
        "Returns the name of all Elasticsearch domains owned by the current user's account. ",
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListDomainNamesResponseSchema)),
            },
          },
        },
        '480': {
          description: 'BaseException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BaseExceptionSchema)) },
          },
        },
        '481': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          engineType: Type.Optional(
            Type.Union([Type.Literal('OpenSearch'), Type.Literal('Elasticsearch')]),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-01-01/packages/:PackageID/domains',
    describeRoute({
      operationId: 'ListDomainsForPackage',
      description: 'Lists all Amazon ES domains associated with the package.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListDomainsForPackageResponseSchema)),
            },
          },
        },
        '480': {
          description: 'BaseException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BaseExceptionSchema)) },
          },
        },
        '481': {
          description: 'InternalException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InternalExceptionSchema)) },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ PackageID: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          nextToken: Type.Optional(
            Type.String({
              description:
                ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
            }),
          ),
          MaxResults: Type.Optional(Type.String()),
          NextToken: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-01-01/es/instanceTypes/:ElasticsearchVersion',
    describeRoute({
      operationId: 'ListElasticsearchInstanceTypes',
      description:
        'List all Elasticsearch instance types that are supported for given ElasticsearchVersion',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListElasticsearchInstanceTypesResponseSchema)),
            },
          },
        },
        '480': {
          description: 'BaseException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BaseExceptionSchema)) },
          },
        },
        '481': {
          description: 'InternalException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InternalExceptionSchema)) },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          ElasticsearchVersion: Type.String({
            pattern: '^[0-9]{1}\\.[0-9]{1,2}$|^OpenSearch_[0-9]{1,2}\\.[0-9]{1,2}$',
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          domainName: Type.Optional(
            Type.String({
              pattern: '[a-z][a-z0-9\\-]+',
              minLength: 3,
              maxLength: 28,
              description:
                'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
            }),
          ),
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          nextToken: Type.Optional(
            Type.String({
              description:
                ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
            }),
          ),
          MaxResults: Type.Optional(Type.String()),
          NextToken: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-01-01/es/versions',
    describeRoute({
      operationId: 'ListElasticsearchVersions',
      description: 'List all supported Elasticsearch versions',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListElasticsearchVersionsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'BaseException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BaseExceptionSchema)) },
          },
        },
        '481': {
          description: 'InternalException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InternalExceptionSchema)) },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          nextToken: Type.Optional(
            Type.String({
              description:
                ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
            }),
          ),
          MaxResults: Type.Optional(Type.String()),
          NextToken: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-01-01/domain/:DomainName/packages',
    describeRoute({
      operationId: 'ListPackagesForDomain',
      description: 'Lists all packages associated with the Amazon ES domain.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListPackagesForDomainResponseSchema)),
            },
          },
        },
        '480': {
          description: 'BaseException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BaseExceptionSchema)) },
          },
        },
        '481': {
          description: 'InternalException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InternalExceptionSchema)) },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          DomainName: Type.String({
            pattern: '[a-z][a-z0-9\\-]+',
            minLength: 3,
            maxLength: 28,
            description:
              'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          nextToken: Type.Optional(
            Type.String({
              description:
                ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
            }),
          ),
          MaxResults: Type.Optional(Type.String()),
          NextToken: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-01-01/tags/#arn',
    describeRoute({
      operationId: 'ListTags',
      description: 'Returns all tags for the given Elasticsearch domain.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ListTagsResponseSchema)) },
          },
        },
        '480': {
          description: 'BaseException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BaseExceptionSchema)) },
          },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '483': {
          description: 'InternalException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InternalExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          arn: Type.String({
            description:
              'The Amazon Resource Name (ARN) of the Elasticsearch domain. See <a href="http://docs.aws.amazon.com/IAM/latest/UserGuide/index.html?Using_Identifiers.html" target="_blank">Identifiers for IAM Entities</a> in <i>Using AWS Identity and Access Management</i> for more information.',
          }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-01-01/es/domain/:DomainName/listVpcEndpointAccess',
    describeRoute({
      operationId: 'ListVpcEndpointAccess',
      description:
        'Retrieves information about each principal that is allowed to access a given Amazon OpenSearch Service domain through the use of an interface VPC endpoint.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListVpcEndpointAccessResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'DisabledOperationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DisabledOperationExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InternalException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InternalExceptionSchema)) },
          },
        },
        '483': {
          description: 'BaseException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BaseExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          DomainName: Type.String({
            pattern: '[a-z][a-z0-9\\-]+',
            minLength: 3,
            maxLength: 28,
            description:
              'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          nextToken: Type.Optional(
            Type.String({
              description:
                ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2015-01-01/es/domain/:DomainName/vpcEndpoints',
    describeRoute({
      operationId: 'ListVpcEndpointsForDomain',
      description:
        'Retrieves all Amazon OpenSearch Service-managed VPC endpoints associated with a particular domain.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListVpcEndpointsForDomainResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InternalException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InternalExceptionSchema)) },
          },
        },
        '481': {
          description: 'DisabledOperationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DisabledOperationExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'BaseException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BaseExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          DomainName: Type.String({
            pattern: '[a-z][a-z0-9\\-]+',
            minLength: 3,
            maxLength: 28,
            description:
              'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          nextToken: Type.Optional(
            Type.String({
              description:
                ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-01-01/es/purchaseReservedInstanceOffering',
    describeRoute({
      operationId: 'PurchaseReservedElasticsearchInstanceOffering',
      description: 'Allows you to purchase reserved Elasticsearch instances.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(PurchaseReservedElasticsearchInstanceOfferingResponseSchema),
              ),
            },
          },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ResourceAlreadyExistsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceAlreadyExistsExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'DisabledOperationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DisabledOperationExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '485': {
          description: 'InternalException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InternalExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          ReservedElasticsearchInstanceOfferingId: Type.String({
            pattern: '\\p{XDigit}{8}-\\p{XDigit}{4}-\\p{XDigit}{4}-\\p{XDigit}{4}-\\p{XDigit}{12}',
            description: 'The ID of the reserved Elasticsearch instance offering to purchase.',
          }),
          ReservationName: Type.String({
            minLength: 5,
            maxLength: 64,
            description: 'A customer-specified identifier to track this reservation.',
          }),
          InstanceCount: Type.Optional(
            Type.Integer({
              minimum: 1,
              description: 'Specifies the number of EC2 instances in the Elasticsearch domain.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2015-01-01/es/ccs/inboundConnection/:ConnectionId/reject',
    describeRoute({
      operationId: 'RejectInboundCrossClusterSearchConnection',
      description:
        'Allows the destination domain owner to reject an inbound cross-cluster search connection request.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(RejectInboundCrossClusterSearchConnectionResponseSchema),
              ),
            },
          },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'DisabledOperationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DisabledOperationExceptionSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ ConnectionId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-01-01/tags-removal',
    describeRoute({
      operationId: 'RemoveTags',
      description: 'Removes the specified set of tags from the specified Elasticsearch domain.',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'BaseException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BaseExceptionSchema)) },
          },
        },
        '481': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '482': {
          description: 'InternalException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InternalExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          ARN: Type.String({
            description:
              'The Amazon Resource Name (ARN) of the Elasticsearch domain. See <a href="http://docs.aws.amazon.com/IAM/latest/UserGuide/index.html?Using_Identifiers.html" target="_blank">Identifiers for IAM Entities</a> in <i>Using AWS Identity and Access Management</i> for more information.',
          }),
          TagKeys: Type.Array(StringSchema, {
            description:
              'Specifies the <code>TagKey</code> list which you want to remove from the Elasticsearch domain.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-01-01/es/domain/:DomainName/revokeVpcEndpointAccess',
    describeRoute({
      operationId: 'RevokeVpcEndpointAccess',
      description:
        'Revokes access to an Amazon OpenSearch Service domain that was provided through an interface VPC endpoint.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RevokeVpcEndpointAccessResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '482': {
          description: 'DisabledOperationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DisabledOperationExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'InternalException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InternalExceptionSchema)) },
          },
        },
        '484': {
          description: 'BaseException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BaseExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          DomainName: Type.String({
            pattern: '[a-z][a-z0-9\\-]+',
            minLength: 3,
            maxLength: 28,
            description:
              'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          Account: Type.String({
            pattern: '^[0-9]+$',
            description: 'The account ID to revoke access from.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-01-01/es/serviceSoftwareUpdate/start',
    describeRoute({
      operationId: 'StartElasticsearchServiceSoftwareUpdate',
      description: 'Schedules a service software update for an Amazon ES domain.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(StartElasticsearchServiceSoftwareUpdateResponseSchema),
              ),
            },
          },
        },
        '480': {
          description: 'BaseException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BaseExceptionSchema)) },
          },
        },
        '481': {
          description: 'InternalException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InternalExceptionSchema)) },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          DomainName: Type.String({
            pattern: '[a-z][a-z0-9\\-]+',
            minLength: 3,
            maxLength: 28,
            description:
              'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-01-01/packages/update',
    describeRoute({
      operationId: 'UpdatePackage',
      description: 'Updates a package for use with Amazon ES domains.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdatePackageResponseSchema)),
            },
          },
        },
        '480': {
          description: 'BaseException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BaseExceptionSchema)) },
          },
        },
        '481': {
          description: 'InternalException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InternalExceptionSchema)) },
          },
        },
        '482': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          PackageID: Type.String({ description: 'Unique identifier for the package.' }),
          PackageSource: Type.Object(
            {
              S3BucketName: Type.Optional(
                Type.Intersect([
                  S3BucketNameSchema,
                  Type.Any({ description: 'Name of the bucket containing the package.' }),
                ]),
              ),
              S3Key: Type.Optional(
                Type.Intersect([
                  S3KeySchema,
                  Type.Any({ description: 'Key (file name) of the package.' }),
                ]),
              ),
            },
            {
              description:
                'The S3 location for importing the package specified as <code>S3BucketName</code> and <code>S3Key</code>',
            },
          ),
          PackageDescription: Type.Optional(
            Type.String({ maxLength: 1024, description: 'New description of the package.' }),
          ),
          CommitMessage: Type.Optional(
            Type.String({
              maxLength: 160,
              description:
                'An info message for the new version which will be shown as part of <code>GetPackageVersionHistoryResponse</code>.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-01-01/es/vpcEndpoints/update',
    describeRoute({
      operationId: 'UpdateVpcEndpoint',
      description: 'Modifies an Amazon OpenSearch Service-managed interface VPC endpoint.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateVpcEndpointResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'DisabledOperationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DisabledOperationExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InternalException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InternalExceptionSchema)) },
          },
        },
        '483': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '484': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '485': {
          description: 'BaseException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BaseExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          VpcEndpointId: Type.String({
            pattern: '^aos-[a-zA-Z0-9]*$',
            minLength: 5,
            maxLength: 256,
            description: 'Unique identifier of the VPC endpoint to be updated.',
          }),
          VpcOptions: Type.Object(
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
              description:
                'Options to specify the subnets and security groups for VPC endpoint. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-vpc.html" target="_blank"> VPC Endpoints for Amazon Elasticsearch Service Domains</a>.',
            },
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2015-01-01/es/upgradeDomain',
    describeRoute({
      operationId: 'UpgradeElasticsearchDomain',
      description:
        'Allows you to either upgrade your domain or perform an Upgrade eligibility check to a compatible Elasticsearch version.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpgradeElasticsearchDomainResponseSchema)),
            },
          },
        },
        '480': {
          description: 'BaseException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BaseExceptionSchema)) },
          },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceAlreadyExistsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceAlreadyExistsExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'DisabledOperationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DisabledOperationExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '485': {
          description: 'InternalException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InternalExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          DomainName: Type.String({
            pattern: '[a-z][a-z0-9\\-]+',
            minLength: 3,
            maxLength: 28,
            description:
              'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          }),
          TargetVersion: Type.String({
            pattern: '^[0-9]{1}\\.[0-9]{1,2}$|^OpenSearch_[0-9]{1,2}\\.[0-9]{1,2}$',
            description: 'The version of Elasticsearch that you intend to upgrade the domain to.',
          }),
          PerformCheckOnly: Type.Optional(
            Type.Boolean({
              description:
                ' This flag, when set to True, indicates that an Upgrade Eligibility Check needs to be performed. This will not actually perform the Upgrade. ',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
