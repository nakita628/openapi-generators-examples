import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ClusterSecurityGroupNotFoundFaultSchema,
  StringSchema,
  DependentServiceRequestThrottlingFaultSchema,
  LimitExceededFaultSchema,
  InvalidRetentionPeriodFaultSchema,
  CreateClusterResultSchema,
  TagSchema,
  ClusterAlreadyExistsFaultSchema,
  InsufficientClusterCapacityFaultSchema,
  ClusterParameterGroupNotFoundFaultSchema,
  ClusterQuotaExceededFaultSchema,
  NumberOfNodesQuotaExceededFaultSchema,
  NumberOfNodesPerClusterLimitExceededFaultSchema,
  ClusterSubnetGroupNotFoundFaultSchema,
  InvalidVPCNetworkStateFaultSchema,
  InvalidClusterSubnetGroupStateFaultSchema,
  InvalidSubnetSchema,
  UnauthorizedOperationSchema,
  HsmClientCertificateNotFoundFaultSchema,
  HsmConfigurationNotFoundFaultSchema,
  InvalidElasticIpFaultSchema,
  TagLimitExceededFaultSchema,
  InvalidTagFaultSchema,
  InvalidClusterTrackFaultSchema,
  SnapshotScheduleNotFoundFaultSchema,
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

export const actionCreateClusterHandler = new Hono()
  .get(
    '/#Action=CreateCluster',
    describeRoute({
      operationId: 'GET_CreateCluster',
      description:
        '<p>Creates a new cluster with the specified parameters.</p> <p>To create a cluster in Virtual Private Cloud (VPC), you must provide a cluster subnet group name. The cluster subnet group identifies the subnets of your VPC that Amazon Redshift uses when creating the cluster. For more information about managing clusters, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-clusters.html">Amazon Redshift Clusters</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(CreateClusterResultSchema)) },
          },
        },
        '480': {
          description: 'ClusterAlreadyExistsFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(ClusterAlreadyExistsFaultSchema)) },
          },
        },
        '481': {
          description: 'InsufficientClusterCapacityFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InsufficientClusterCapacityFaultSchema)),
            },
          },
        },
        '482': {
          description: 'ClusterParameterGroupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ClusterParameterGroupNotFoundFaultSchema)),
            },
          },
        },
        '483': {
          description: 'ClusterSecurityGroupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ClusterSecurityGroupNotFoundFaultSchema)),
            },
          },
        },
        '484': {
          description: 'ClusterQuotaExceededFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(ClusterQuotaExceededFaultSchema)) },
          },
        },
        '485': {
          description: 'NumberOfNodesQuotaExceededFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(NumberOfNodesQuotaExceededFaultSchema)),
            },
          },
        },
        '486': {
          description: 'NumberOfNodesPerClusterLimitExceededFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(NumberOfNodesPerClusterLimitExceededFaultSchema)),
            },
          },
        },
        '487': {
          description: 'ClusterSubnetGroupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ClusterSubnetGroupNotFoundFaultSchema)),
            },
          },
        },
        '488': {
          description: 'InvalidVPCNetworkStateFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidVPCNetworkStateFaultSchema)) },
          },
        },
        '489': {
          description: 'InvalidClusterSubnetGroupStateFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidClusterSubnetGroupStateFaultSchema)),
            },
          },
        },
        '490': {
          description: 'InvalidSubnet',
          content: { 'text/xml': { schema: resolver(toStandardSchemaV1(InvalidSubnetSchema)) } },
        },
        '491': {
          description: 'UnauthorizedOperation',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(UnauthorizedOperationSchema)) },
          },
        },
        '492': {
          description: 'HsmClientCertificateNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(HsmClientCertificateNotFoundFaultSchema)),
            },
          },
        },
        '493': {
          description: 'HsmConfigurationNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(HsmConfigurationNotFoundFaultSchema)),
            },
          },
        },
        '494': {
          description: 'InvalidElasticIpFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidElasticIpFaultSchema)) },
          },
        },
        '495': {
          description: 'TagLimitExceededFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(TagLimitExceededFaultSchema)) },
          },
        },
        '496': {
          description: 'InvalidTagFault',
          content: { 'text/xml': { schema: resolver(toStandardSchemaV1(InvalidTagFaultSchema)) } },
        },
        '497': {
          description: 'LimitExceededFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(LimitExceededFaultSchema)) },
          },
        },
        '498': {
          description: 'DependentServiceRequestThrottlingFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(DependentServiceRequestThrottlingFaultSchema)),
            },
          },
        },
        '499': {
          description: 'InvalidClusterTrackFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidClusterTrackFaultSchema)) },
          },
        },
        '500': {
          description: 'SnapshotScheduleNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(SnapshotScheduleNotFoundFaultSchema)),
            },
          },
        },
        '501': {
          description: 'InvalidRetentionPeriodFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidRetentionPeriodFaultSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          DBName: Type.Optional(Type.String({ maxLength: 2147483647 })),
          ClusterIdentifier: Type.String({ maxLength: 2147483647 }),
          ClusterType: Type.Optional(Type.String({ maxLength: 2147483647 })),
          NodeType: Type.String({ maxLength: 2147483647 }),
          MasterUsername: Type.String({ maxLength: 2147483647 }),
          MasterUserPassword: Type.String({ maxLength: 2147483647 }),
          ClusterSecurityGroups: Type.Optional(
            Type.Array(Type.Intersect([StringSchema, Type.Any()])),
          ),
          VpcSecurityGroupIds: Type.Optional(
            Type.Array(Type.Intersect([StringSchema, Type.Any()])),
          ),
          ClusterSubnetGroupName: Type.Optional(Type.String({ maxLength: 2147483647 })),
          AvailabilityZone: Type.Optional(Type.String({ maxLength: 2147483647 })),
          PreferredMaintenanceWindow: Type.Optional(Type.String({ maxLength: 2147483647 })),
          ClusterParameterGroupName: Type.Optional(Type.String({ maxLength: 2147483647 })),
          AutomatedSnapshotRetentionPeriod: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          ManualSnapshotRetentionPeriod: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          Port: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          ClusterVersion: Type.Optional(Type.String({ maxLength: 2147483647 })),
          AllowVersionUpgrade: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          NumberOfNodes: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          PubliclyAccessible: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          Encrypted: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          HsmClientCertificateIdentifier: Type.Optional(Type.String({ maxLength: 2147483647 })),
          HsmConfigurationIdentifier: Type.Optional(Type.String({ maxLength: 2147483647 })),
          ElasticIp: Type.Optional(Type.String({ maxLength: 2147483647 })),
          Tags: Type.Optional(Type.Array(Type.Intersect([TagSchema, Type.Any()]))),
          KmsKeyId: Type.Optional(Type.String({ maxLength: 2147483647 })),
          EnhancedVpcRouting: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          AdditionalInfo: Type.Optional(Type.String({ maxLength: 2147483647 })),
          IamRoles: Type.Optional(Type.Array(Type.Intersect([StringSchema, Type.Any()]))),
          MaintenanceTrackName: Type.Optional(Type.String({ maxLength: 2147483647 })),
          SnapshotScheduleIdentifier: Type.Optional(Type.String({ maxLength: 2147483647 })),
          AvailabilityZoneRelocation: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          AquaConfigurationStatus: Type.Optional(
            Type.Union([Type.Literal('enabled'), Type.Literal('disabled'), Type.Literal('auto')]),
          ),
          DefaultIamRoleArn: Type.Optional(Type.String({ maxLength: 2147483647 })),
          LoadSampleData: Type.Optional(Type.String({ maxLength: 2147483647 })),
          Action: Type.Literal('CreateCluster'),
          Version: Type.Literal('2012-12-01'),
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
    '/#Action=CreateCluster',
    describeRoute({
      operationId: 'POST_CreateCluster',
      description:
        '<p>Creates a new cluster with the specified parameters.</p> <p>To create a cluster in Virtual Private Cloud (VPC), you must provide a cluster subnet group name. The cluster subnet group identifies the subnets of your VPC that Amazon Redshift uses when creating the cluster. For more information about managing clusters, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-clusters.html">Amazon Redshift Clusters</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(CreateClusterResultSchema)) },
          },
        },
        '480': {
          description: 'ClusterAlreadyExistsFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(ClusterAlreadyExistsFaultSchema)) },
          },
        },
        '481': {
          description: 'InsufficientClusterCapacityFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InsufficientClusterCapacityFaultSchema)),
            },
          },
        },
        '482': {
          description: 'ClusterParameterGroupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ClusterParameterGroupNotFoundFaultSchema)),
            },
          },
        },
        '483': {
          description: 'ClusterSecurityGroupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ClusterSecurityGroupNotFoundFaultSchema)),
            },
          },
        },
        '484': {
          description: 'ClusterQuotaExceededFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(ClusterQuotaExceededFaultSchema)) },
          },
        },
        '485': {
          description: 'NumberOfNodesQuotaExceededFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(NumberOfNodesQuotaExceededFaultSchema)),
            },
          },
        },
        '486': {
          description: 'NumberOfNodesPerClusterLimitExceededFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(NumberOfNodesPerClusterLimitExceededFaultSchema)),
            },
          },
        },
        '487': {
          description: 'ClusterSubnetGroupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ClusterSubnetGroupNotFoundFaultSchema)),
            },
          },
        },
        '488': {
          description: 'InvalidVPCNetworkStateFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidVPCNetworkStateFaultSchema)) },
          },
        },
        '489': {
          description: 'InvalidClusterSubnetGroupStateFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidClusterSubnetGroupStateFaultSchema)),
            },
          },
        },
        '490': {
          description: 'InvalidSubnet',
          content: { 'text/xml': { schema: resolver(toStandardSchemaV1(InvalidSubnetSchema)) } },
        },
        '491': {
          description: 'UnauthorizedOperation',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(UnauthorizedOperationSchema)) },
          },
        },
        '492': {
          description: 'HsmClientCertificateNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(HsmClientCertificateNotFoundFaultSchema)),
            },
          },
        },
        '493': {
          description: 'HsmConfigurationNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(HsmConfigurationNotFoundFaultSchema)),
            },
          },
        },
        '494': {
          description: 'InvalidElasticIpFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidElasticIpFaultSchema)) },
          },
        },
        '495': {
          description: 'TagLimitExceededFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(TagLimitExceededFaultSchema)) },
          },
        },
        '496': {
          description: 'InvalidTagFault',
          content: { 'text/xml': { schema: resolver(toStandardSchemaV1(InvalidTagFaultSchema)) } },
        },
        '497': {
          description: 'LimitExceededFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(LimitExceededFaultSchema)) },
          },
        },
        '498': {
          description: 'DependentServiceRequestThrottlingFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(DependentServiceRequestThrottlingFaultSchema)),
            },
          },
        },
        '499': {
          description: 'InvalidClusterTrackFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidClusterTrackFaultSchema)) },
          },
        },
        '500': {
          description: 'SnapshotScheduleNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(SnapshotScheduleNotFoundFaultSchema)),
            },
          },
        },
        '501': {
          description: 'InvalidRetentionPeriodFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidRetentionPeriodFaultSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ Action: Type.Literal('CreateCluster'), Version: Type.Literal('2012-12-01') }),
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
