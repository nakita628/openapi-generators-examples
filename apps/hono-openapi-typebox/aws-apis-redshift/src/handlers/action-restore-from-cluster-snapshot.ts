import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ReservedNodeNotFoundFaultSchema,
  InvalidReservedNodeStateFaultSchema,
  ReservedNodeAlreadyMigratedFaultSchema,
  ReservedNodeOfferingNotFoundFaultSchema,
  UnsupportedOperationFaultSchema,
  DependentServiceUnavailableFaultSchema,
  ReservedNodeAlreadyExistsFaultSchema,
  ClusterSecurityGroupNotFoundFaultSchema,
  StringSchema,
  ClusterSnapshotNotFoundFaultSchema,
  DependentServiceRequestThrottlingFaultSchema,
  InvalidClusterSnapshotStateFaultSchema,
  LimitExceededFaultSchema,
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
  AccessToSnapshotDeniedFaultSchema,
  RestoreFromClusterSnapshotResultSchema,
  InvalidRestoreFaultSchema,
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

export const actionRestoreFromClusterSnapshotHandler = new Hono()
  .get(
    '/#Action=RestoreFromClusterSnapshot',
    describeRoute({
      operationId: 'GET_RestoreFromClusterSnapshot',
      description:
        '<p>Creates a new cluster from a snapshot. By default, Amazon Redshift creates the resulting cluster with the same configuration as the original cluster from which the snapshot was created, except that the new cluster is created with the default cluster security and parameter groups. After Amazon Redshift creates the cluster, you can use the <a>ModifyCluster</a> API to associate a different security group and different parameter group with the restored cluster. If you are using a DS node type, you can also choose to change to another DS node type of the same size during restore.</p> <p>If you restore a cluster into a VPC, you must provide a cluster subnet group where you want the cluster restored.</p> <p> For more information about working with snapshots, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-snapshots.html">Amazon Redshift Snapshots</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(RestoreFromClusterSnapshotResultSchema)),
            },
          },
        },
        '480': {
          description: 'AccessToSnapshotDeniedFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(AccessToSnapshotDeniedFaultSchema)) },
          },
        },
        '481': {
          description: 'ClusterAlreadyExistsFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(ClusterAlreadyExistsFaultSchema)) },
          },
        },
        '482': {
          description: 'ClusterSnapshotNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ClusterSnapshotNotFoundFaultSchema)),
            },
          },
        },
        '483': {
          description: 'ClusterQuotaExceededFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(ClusterQuotaExceededFaultSchema)) },
          },
        },
        '484': {
          description: 'InsufficientClusterCapacityFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InsufficientClusterCapacityFaultSchema)),
            },
          },
        },
        '485': {
          description: 'InvalidClusterSnapshotStateFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidClusterSnapshotStateFaultSchema)),
            },
          },
        },
        '486': {
          description: 'InvalidRestoreFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidRestoreFaultSchema)) },
          },
        },
        '487': {
          description: 'NumberOfNodesQuotaExceededFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(NumberOfNodesQuotaExceededFaultSchema)),
            },
          },
        },
        '488': {
          description: 'NumberOfNodesPerClusterLimitExceededFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(NumberOfNodesPerClusterLimitExceededFaultSchema)),
            },
          },
        },
        '489': {
          description: 'InvalidVPCNetworkStateFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidVPCNetworkStateFaultSchema)) },
          },
        },
        '490': {
          description: 'InvalidClusterSubnetGroupStateFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidClusterSubnetGroupStateFaultSchema)),
            },
          },
        },
        '491': {
          description: 'InvalidSubnet',
          content: { 'text/xml': { schema: resolver(toStandardSchemaV1(InvalidSubnetSchema)) } },
        },
        '492': {
          description: 'ClusterSubnetGroupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ClusterSubnetGroupNotFoundFaultSchema)),
            },
          },
        },
        '493': {
          description: 'UnauthorizedOperation',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(UnauthorizedOperationSchema)) },
          },
        },
        '494': {
          description: 'HsmClientCertificateNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(HsmClientCertificateNotFoundFaultSchema)),
            },
          },
        },
        '495': {
          description: 'HsmConfigurationNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(HsmConfigurationNotFoundFaultSchema)),
            },
          },
        },
        '496': {
          description: 'InvalidElasticIpFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidElasticIpFaultSchema)) },
          },
        },
        '497': {
          description: 'ClusterParameterGroupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ClusterParameterGroupNotFoundFaultSchema)),
            },
          },
        },
        '498': {
          description: 'ClusterSecurityGroupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ClusterSecurityGroupNotFoundFaultSchema)),
            },
          },
        },
        '499': {
          description: 'LimitExceededFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(LimitExceededFaultSchema)) },
          },
        },
        '500': {
          description: 'DependentServiceRequestThrottlingFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(DependentServiceRequestThrottlingFaultSchema)),
            },
          },
        },
        '501': {
          description: 'InvalidClusterTrackFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidClusterTrackFaultSchema)) },
          },
        },
        '502': {
          description: 'SnapshotScheduleNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(SnapshotScheduleNotFoundFaultSchema)),
            },
          },
        },
        '503': {
          description: 'TagLimitExceededFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(TagLimitExceededFaultSchema)) },
          },
        },
        '504': {
          description: 'InvalidTagFault',
          content: { 'text/xml': { schema: resolver(toStandardSchemaV1(InvalidTagFaultSchema)) } },
        },
        '505': {
          description: 'ReservedNodeNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(ReservedNodeNotFoundFaultSchema)) },
          },
        },
        '506': {
          description: 'InvalidReservedNodeStateFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidReservedNodeStateFaultSchema)),
            },
          },
        },
        '507': {
          description: 'ReservedNodeAlreadyMigratedFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ReservedNodeAlreadyMigratedFaultSchema)),
            },
          },
        },
        '508': {
          description: 'ReservedNodeOfferingNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ReservedNodeOfferingNotFoundFaultSchema)),
            },
          },
        },
        '509': {
          description: 'DependentServiceUnavailableFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(DependentServiceUnavailableFaultSchema)),
            },
          },
        },
        '510': {
          description: 'ReservedNodeAlreadyExistsFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ReservedNodeAlreadyExistsFaultSchema)),
            },
          },
        },
        '511': {
          description: 'UnsupportedOperationFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(UnsupportedOperationFaultSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ClusterIdentifier: Type.String({ maxLength: 2147483647 }),
          SnapshotIdentifier: Type.Optional(Type.String({ maxLength: 2147483647 })),
          SnapshotArn: Type.Optional(Type.String({ maxLength: 2147483647 })),
          SnapshotClusterIdentifier: Type.Optional(Type.String({ maxLength: 2147483647 })),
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
          AvailabilityZone: Type.Optional(Type.String({ maxLength: 2147483647 })),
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
          ClusterSubnetGroupName: Type.Optional(Type.String({ maxLength: 2147483647 })),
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
          OwnerAccount: Type.Optional(Type.String({ maxLength: 2147483647 })),
          HsmClientCertificateIdentifier: Type.Optional(Type.String({ maxLength: 2147483647 })),
          HsmConfigurationIdentifier: Type.Optional(Type.String({ maxLength: 2147483647 })),
          ElasticIp: Type.Optional(Type.String({ maxLength: 2147483647 })),
          ClusterParameterGroupName: Type.Optional(Type.String({ maxLength: 2147483647 })),
          ClusterSecurityGroups: Type.Optional(
            Type.Array(Type.Intersect([StringSchema, Type.Any()])),
          ),
          VpcSecurityGroupIds: Type.Optional(
            Type.Array(Type.Intersect([StringSchema, Type.Any()])),
          ),
          PreferredMaintenanceWindow: Type.Optional(Type.String({ maxLength: 2147483647 })),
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
          KmsKeyId: Type.Optional(Type.String({ maxLength: 2147483647 })),
          NodeType: Type.Optional(Type.String({ maxLength: 2147483647 })),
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
          ReservedNodeId: Type.Optional(Type.String({ maxLength: 2147483647 })),
          TargetReservedNodeOfferingId: Type.Optional(Type.String({ maxLength: 2147483647 })),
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
          Action: Type.Literal('RestoreFromClusterSnapshot'),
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
    '/#Action=RestoreFromClusterSnapshot',
    describeRoute({
      operationId: 'POST_RestoreFromClusterSnapshot',
      description:
        '<p>Creates a new cluster from a snapshot. By default, Amazon Redshift creates the resulting cluster with the same configuration as the original cluster from which the snapshot was created, except that the new cluster is created with the default cluster security and parameter groups. After Amazon Redshift creates the cluster, you can use the <a>ModifyCluster</a> API to associate a different security group and different parameter group with the restored cluster. If you are using a DS node type, you can also choose to change to another DS node type of the same size during restore.</p> <p>If you restore a cluster into a VPC, you must provide a cluster subnet group where you want the cluster restored.</p> <p> For more information about working with snapshots, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-snapshots.html">Amazon Redshift Snapshots</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(RestoreFromClusterSnapshotResultSchema)),
            },
          },
        },
        '480': {
          description: 'AccessToSnapshotDeniedFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(AccessToSnapshotDeniedFaultSchema)) },
          },
        },
        '481': {
          description: 'ClusterAlreadyExistsFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(ClusterAlreadyExistsFaultSchema)) },
          },
        },
        '482': {
          description: 'ClusterSnapshotNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ClusterSnapshotNotFoundFaultSchema)),
            },
          },
        },
        '483': {
          description: 'ClusterQuotaExceededFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(ClusterQuotaExceededFaultSchema)) },
          },
        },
        '484': {
          description: 'InsufficientClusterCapacityFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InsufficientClusterCapacityFaultSchema)),
            },
          },
        },
        '485': {
          description: 'InvalidClusterSnapshotStateFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidClusterSnapshotStateFaultSchema)),
            },
          },
        },
        '486': {
          description: 'InvalidRestoreFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidRestoreFaultSchema)) },
          },
        },
        '487': {
          description: 'NumberOfNodesQuotaExceededFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(NumberOfNodesQuotaExceededFaultSchema)),
            },
          },
        },
        '488': {
          description: 'NumberOfNodesPerClusterLimitExceededFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(NumberOfNodesPerClusterLimitExceededFaultSchema)),
            },
          },
        },
        '489': {
          description: 'InvalidVPCNetworkStateFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidVPCNetworkStateFaultSchema)) },
          },
        },
        '490': {
          description: 'InvalidClusterSubnetGroupStateFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidClusterSubnetGroupStateFaultSchema)),
            },
          },
        },
        '491': {
          description: 'InvalidSubnet',
          content: { 'text/xml': { schema: resolver(toStandardSchemaV1(InvalidSubnetSchema)) } },
        },
        '492': {
          description: 'ClusterSubnetGroupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ClusterSubnetGroupNotFoundFaultSchema)),
            },
          },
        },
        '493': {
          description: 'UnauthorizedOperation',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(UnauthorizedOperationSchema)) },
          },
        },
        '494': {
          description: 'HsmClientCertificateNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(HsmClientCertificateNotFoundFaultSchema)),
            },
          },
        },
        '495': {
          description: 'HsmConfigurationNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(HsmConfigurationNotFoundFaultSchema)),
            },
          },
        },
        '496': {
          description: 'InvalidElasticIpFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidElasticIpFaultSchema)) },
          },
        },
        '497': {
          description: 'ClusterParameterGroupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ClusterParameterGroupNotFoundFaultSchema)),
            },
          },
        },
        '498': {
          description: 'ClusterSecurityGroupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ClusterSecurityGroupNotFoundFaultSchema)),
            },
          },
        },
        '499': {
          description: 'LimitExceededFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(LimitExceededFaultSchema)) },
          },
        },
        '500': {
          description: 'DependentServiceRequestThrottlingFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(DependentServiceRequestThrottlingFaultSchema)),
            },
          },
        },
        '501': {
          description: 'InvalidClusterTrackFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidClusterTrackFaultSchema)) },
          },
        },
        '502': {
          description: 'SnapshotScheduleNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(SnapshotScheduleNotFoundFaultSchema)),
            },
          },
        },
        '503': {
          description: 'TagLimitExceededFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(TagLimitExceededFaultSchema)) },
          },
        },
        '504': {
          description: 'InvalidTagFault',
          content: { 'text/xml': { schema: resolver(toStandardSchemaV1(InvalidTagFaultSchema)) } },
        },
        '505': {
          description: 'ReservedNodeNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(ReservedNodeNotFoundFaultSchema)) },
          },
        },
        '506': {
          description: 'InvalidReservedNodeStateFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidReservedNodeStateFaultSchema)),
            },
          },
        },
        '507': {
          description: 'ReservedNodeAlreadyMigratedFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ReservedNodeAlreadyMigratedFaultSchema)),
            },
          },
        },
        '508': {
          description: 'ReservedNodeOfferingNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ReservedNodeOfferingNotFoundFaultSchema)),
            },
          },
        },
        '509': {
          description: 'DependentServiceUnavailableFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(DependentServiceUnavailableFaultSchema)),
            },
          },
        },
        '510': {
          description: 'ReservedNodeAlreadyExistsFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ReservedNodeAlreadyExistsFaultSchema)),
            },
          },
        },
        '511': {
          description: 'UnsupportedOperationFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(UnsupportedOperationFaultSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('RestoreFromClusterSnapshot'),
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
