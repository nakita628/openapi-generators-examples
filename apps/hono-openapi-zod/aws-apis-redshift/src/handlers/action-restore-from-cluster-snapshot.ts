import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
          content: { 'text/xml': { schema: resolver(RestoreFromClusterSnapshotResultSchema) } },
        },
        '480': {
          description: 'AccessToSnapshotDeniedFault',
          content: { 'text/xml': { schema: resolver(AccessToSnapshotDeniedFaultSchema) } },
        },
        '481': {
          description: 'ClusterAlreadyExistsFault',
          content: { 'text/xml': { schema: resolver(ClusterAlreadyExistsFaultSchema) } },
        },
        '482': {
          description: 'ClusterSnapshotNotFoundFault',
          content: { 'text/xml': { schema: resolver(ClusterSnapshotNotFoundFaultSchema) } },
        },
        '483': {
          description: 'ClusterQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(ClusterQuotaExceededFaultSchema) } },
        },
        '484': {
          description: 'InsufficientClusterCapacityFault',
          content: { 'text/xml': { schema: resolver(InsufficientClusterCapacityFaultSchema) } },
        },
        '485': {
          description: 'InvalidClusterSnapshotStateFault',
          content: { 'text/xml': { schema: resolver(InvalidClusterSnapshotStateFaultSchema) } },
        },
        '486': {
          description: 'InvalidRestoreFault',
          content: { 'text/xml': { schema: resolver(InvalidRestoreFaultSchema) } },
        },
        '487': {
          description: 'NumberOfNodesQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(NumberOfNodesQuotaExceededFaultSchema) } },
        },
        '488': {
          description: 'NumberOfNodesPerClusterLimitExceededFault',
          content: {
            'text/xml': { schema: resolver(NumberOfNodesPerClusterLimitExceededFaultSchema) },
          },
        },
        '489': {
          description: 'InvalidVPCNetworkStateFault',
          content: { 'text/xml': { schema: resolver(InvalidVPCNetworkStateFaultSchema) } },
        },
        '490': {
          description: 'InvalidClusterSubnetGroupStateFault',
          content: { 'text/xml': { schema: resolver(InvalidClusterSubnetGroupStateFaultSchema) } },
        },
        '491': {
          description: 'InvalidSubnet',
          content: { 'text/xml': { schema: resolver(InvalidSubnetSchema) } },
        },
        '492': {
          description: 'ClusterSubnetGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(ClusterSubnetGroupNotFoundFaultSchema) } },
        },
        '493': {
          description: 'UnauthorizedOperation',
          content: { 'text/xml': { schema: resolver(UnauthorizedOperationSchema) } },
        },
        '494': {
          description: 'HsmClientCertificateNotFoundFault',
          content: { 'text/xml': { schema: resolver(HsmClientCertificateNotFoundFaultSchema) } },
        },
        '495': {
          description: 'HsmConfigurationNotFoundFault',
          content: { 'text/xml': { schema: resolver(HsmConfigurationNotFoundFaultSchema) } },
        },
        '496': {
          description: 'InvalidElasticIpFault',
          content: { 'text/xml': { schema: resolver(InvalidElasticIpFaultSchema) } },
        },
        '497': {
          description: 'ClusterParameterGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(ClusterParameterGroupNotFoundFaultSchema) } },
        },
        '498': {
          description: 'ClusterSecurityGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(ClusterSecurityGroupNotFoundFaultSchema) } },
        },
        '499': {
          description: 'LimitExceededFault',
          content: { 'text/xml': { schema: resolver(LimitExceededFaultSchema) } },
        },
        '500': {
          description: 'DependentServiceRequestThrottlingFault',
          content: {
            'text/xml': { schema: resolver(DependentServiceRequestThrottlingFaultSchema) },
          },
        },
        '501': {
          description: 'InvalidClusterTrackFault',
          content: { 'text/xml': { schema: resolver(InvalidClusterTrackFaultSchema) } },
        },
        '502': {
          description: 'SnapshotScheduleNotFoundFault',
          content: { 'text/xml': { schema: resolver(SnapshotScheduleNotFoundFaultSchema) } },
        },
        '503': {
          description: 'TagLimitExceededFault',
          content: { 'text/xml': { schema: resolver(TagLimitExceededFaultSchema) } },
        },
        '504': {
          description: 'InvalidTagFault',
          content: { 'text/xml': { schema: resolver(InvalidTagFaultSchema) } },
        },
        '505': {
          description: 'ReservedNodeNotFoundFault',
          content: { 'text/xml': { schema: resolver(ReservedNodeNotFoundFaultSchema) } },
        },
        '506': {
          description: 'InvalidReservedNodeStateFault',
          content: { 'text/xml': { schema: resolver(InvalidReservedNodeStateFaultSchema) } },
        },
        '507': {
          description: 'ReservedNodeAlreadyMigratedFault',
          content: { 'text/xml': { schema: resolver(ReservedNodeAlreadyMigratedFaultSchema) } },
        },
        '508': {
          description: 'ReservedNodeOfferingNotFoundFault',
          content: { 'text/xml': { schema: resolver(ReservedNodeOfferingNotFoundFaultSchema) } },
        },
        '509': {
          description: 'DependentServiceUnavailableFault',
          content: { 'text/xml': { schema: resolver(DependentServiceUnavailableFaultSchema) } },
        },
        '510': {
          description: 'ReservedNodeAlreadyExistsFault',
          content: { 'text/xml': { schema: resolver(ReservedNodeAlreadyExistsFaultSchema) } },
        },
        '511': {
          description: 'UnsupportedOperationFault',
          content: { 'text/xml': { schema: resolver(UnsupportedOperationFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        ClusterIdentifier: z.string().max(2147483647),
        SnapshotIdentifier: z.string().max(2147483647).exactOptional(),
        SnapshotArn: z.string().max(2147483647).exactOptional(),
        SnapshotClusterIdentifier: z.string().max(2147483647).exactOptional(),
        Port: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        AvailabilityZone: z.string().max(2147483647).exactOptional(),
        AllowVersionUpgrade: z.stringbool().exactOptional(),
        ClusterSubnetGroupName: z.string().max(2147483647).exactOptional(),
        PubliclyAccessible: z.stringbool().exactOptional(),
        OwnerAccount: z.string().max(2147483647).exactOptional(),
        HsmClientCertificateIdentifier: z.string().max(2147483647).exactOptional(),
        HsmConfigurationIdentifier: z.string().max(2147483647).exactOptional(),
        ElasticIp: z.string().max(2147483647).exactOptional(),
        ClusterParameterGroupName: z.string().max(2147483647).exactOptional(),
        ClusterSecurityGroups: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        VpcSecurityGroupIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        PreferredMaintenanceWindow: z.string().max(2147483647).exactOptional(),
        AutomatedSnapshotRetentionPeriod: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        ManualSnapshotRetentionPeriod: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        KmsKeyId: z.string().max(2147483647).exactOptional(),
        NodeType: z.string().max(2147483647).exactOptional(),
        EnhancedVpcRouting: z.stringbool().exactOptional(),
        AdditionalInfo: z.string().max(2147483647).exactOptional(),
        IamRoles: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        MaintenanceTrackName: z.string().max(2147483647).exactOptional(),
        SnapshotScheduleIdentifier: z.string().max(2147483647).exactOptional(),
        NumberOfNodes: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        AvailabilityZoneRelocation: z.stringbool().exactOptional(),
        AquaConfigurationStatus: z.enum(['enabled', 'disabled', 'auto']).exactOptional(),
        DefaultIamRoleArn: z.string().max(2147483647).exactOptional(),
        ReservedNodeId: z.string().max(2147483647).exactOptional(),
        TargetReservedNodeOfferingId: z.string().max(2147483647).exactOptional(),
        Encrypted: z.stringbool().exactOptional(),
        Action: z.literal('RestoreFromClusterSnapshot'),
        Version: z.literal('2012-12-01'),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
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
          content: { 'text/xml': { schema: resolver(RestoreFromClusterSnapshotResultSchema) } },
        },
        '480': {
          description: 'AccessToSnapshotDeniedFault',
          content: { 'text/xml': { schema: resolver(AccessToSnapshotDeniedFaultSchema) } },
        },
        '481': {
          description: 'ClusterAlreadyExistsFault',
          content: { 'text/xml': { schema: resolver(ClusterAlreadyExistsFaultSchema) } },
        },
        '482': {
          description: 'ClusterSnapshotNotFoundFault',
          content: { 'text/xml': { schema: resolver(ClusterSnapshotNotFoundFaultSchema) } },
        },
        '483': {
          description: 'ClusterQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(ClusterQuotaExceededFaultSchema) } },
        },
        '484': {
          description: 'InsufficientClusterCapacityFault',
          content: { 'text/xml': { schema: resolver(InsufficientClusterCapacityFaultSchema) } },
        },
        '485': {
          description: 'InvalidClusterSnapshotStateFault',
          content: { 'text/xml': { schema: resolver(InvalidClusterSnapshotStateFaultSchema) } },
        },
        '486': {
          description: 'InvalidRestoreFault',
          content: { 'text/xml': { schema: resolver(InvalidRestoreFaultSchema) } },
        },
        '487': {
          description: 'NumberOfNodesQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(NumberOfNodesQuotaExceededFaultSchema) } },
        },
        '488': {
          description: 'NumberOfNodesPerClusterLimitExceededFault',
          content: {
            'text/xml': { schema: resolver(NumberOfNodesPerClusterLimitExceededFaultSchema) },
          },
        },
        '489': {
          description: 'InvalidVPCNetworkStateFault',
          content: { 'text/xml': { schema: resolver(InvalidVPCNetworkStateFaultSchema) } },
        },
        '490': {
          description: 'InvalidClusterSubnetGroupStateFault',
          content: { 'text/xml': { schema: resolver(InvalidClusterSubnetGroupStateFaultSchema) } },
        },
        '491': {
          description: 'InvalidSubnet',
          content: { 'text/xml': { schema: resolver(InvalidSubnetSchema) } },
        },
        '492': {
          description: 'ClusterSubnetGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(ClusterSubnetGroupNotFoundFaultSchema) } },
        },
        '493': {
          description: 'UnauthorizedOperation',
          content: { 'text/xml': { schema: resolver(UnauthorizedOperationSchema) } },
        },
        '494': {
          description: 'HsmClientCertificateNotFoundFault',
          content: { 'text/xml': { schema: resolver(HsmClientCertificateNotFoundFaultSchema) } },
        },
        '495': {
          description: 'HsmConfigurationNotFoundFault',
          content: { 'text/xml': { schema: resolver(HsmConfigurationNotFoundFaultSchema) } },
        },
        '496': {
          description: 'InvalidElasticIpFault',
          content: { 'text/xml': { schema: resolver(InvalidElasticIpFaultSchema) } },
        },
        '497': {
          description: 'ClusterParameterGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(ClusterParameterGroupNotFoundFaultSchema) } },
        },
        '498': {
          description: 'ClusterSecurityGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(ClusterSecurityGroupNotFoundFaultSchema) } },
        },
        '499': {
          description: 'LimitExceededFault',
          content: { 'text/xml': { schema: resolver(LimitExceededFaultSchema) } },
        },
        '500': {
          description: 'DependentServiceRequestThrottlingFault',
          content: {
            'text/xml': { schema: resolver(DependentServiceRequestThrottlingFaultSchema) },
          },
        },
        '501': {
          description: 'InvalidClusterTrackFault',
          content: { 'text/xml': { schema: resolver(InvalidClusterTrackFaultSchema) } },
        },
        '502': {
          description: 'SnapshotScheduleNotFoundFault',
          content: { 'text/xml': { schema: resolver(SnapshotScheduleNotFoundFaultSchema) } },
        },
        '503': {
          description: 'TagLimitExceededFault',
          content: { 'text/xml': { schema: resolver(TagLimitExceededFaultSchema) } },
        },
        '504': {
          description: 'InvalidTagFault',
          content: { 'text/xml': { schema: resolver(InvalidTagFaultSchema) } },
        },
        '505': {
          description: 'ReservedNodeNotFoundFault',
          content: { 'text/xml': { schema: resolver(ReservedNodeNotFoundFaultSchema) } },
        },
        '506': {
          description: 'InvalidReservedNodeStateFault',
          content: { 'text/xml': { schema: resolver(InvalidReservedNodeStateFaultSchema) } },
        },
        '507': {
          description: 'ReservedNodeAlreadyMigratedFault',
          content: { 'text/xml': { schema: resolver(ReservedNodeAlreadyMigratedFaultSchema) } },
        },
        '508': {
          description: 'ReservedNodeOfferingNotFoundFault',
          content: { 'text/xml': { schema: resolver(ReservedNodeOfferingNotFoundFaultSchema) } },
        },
        '509': {
          description: 'DependentServiceUnavailableFault',
          content: { 'text/xml': { schema: resolver(DependentServiceUnavailableFaultSchema) } },
        },
        '510': {
          description: 'ReservedNodeAlreadyExistsFault',
          content: { 'text/xml': { schema: resolver(ReservedNodeAlreadyExistsFaultSchema) } },
        },
        '511': {
          description: 'UnsupportedOperationFault',
          content: { 'text/xml': { schema: resolver(UnsupportedOperationFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Action: z.literal('RestoreFromClusterSnapshot'),
        Version: z.literal('2012-12-01'),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
