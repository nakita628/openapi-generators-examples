import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
          content: { 'text/xml': { schema: resolver(CreateClusterResultSchema) } },
        },
        '480': {
          description: 'ClusterAlreadyExistsFault',
          content: { 'text/xml': { schema: resolver(ClusterAlreadyExistsFaultSchema) } },
        },
        '481': {
          description: 'InsufficientClusterCapacityFault',
          content: { 'text/xml': { schema: resolver(InsufficientClusterCapacityFaultSchema) } },
        },
        '482': {
          description: 'ClusterParameterGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(ClusterParameterGroupNotFoundFaultSchema) } },
        },
        '483': {
          description: 'ClusterSecurityGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(ClusterSecurityGroupNotFoundFaultSchema) } },
        },
        '484': {
          description: 'ClusterQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(ClusterQuotaExceededFaultSchema) } },
        },
        '485': {
          description: 'NumberOfNodesQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(NumberOfNodesQuotaExceededFaultSchema) } },
        },
        '486': {
          description: 'NumberOfNodesPerClusterLimitExceededFault',
          content: {
            'text/xml': { schema: resolver(NumberOfNodesPerClusterLimitExceededFaultSchema) },
          },
        },
        '487': {
          description: 'ClusterSubnetGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(ClusterSubnetGroupNotFoundFaultSchema) } },
        },
        '488': {
          description: 'InvalidVPCNetworkStateFault',
          content: { 'text/xml': { schema: resolver(InvalidVPCNetworkStateFaultSchema) } },
        },
        '489': {
          description: 'InvalidClusterSubnetGroupStateFault',
          content: { 'text/xml': { schema: resolver(InvalidClusterSubnetGroupStateFaultSchema) } },
        },
        '490': {
          description: 'InvalidSubnet',
          content: { 'text/xml': { schema: resolver(InvalidSubnetSchema) } },
        },
        '491': {
          description: 'UnauthorizedOperation',
          content: { 'text/xml': { schema: resolver(UnauthorizedOperationSchema) } },
        },
        '492': {
          description: 'HsmClientCertificateNotFoundFault',
          content: { 'text/xml': { schema: resolver(HsmClientCertificateNotFoundFaultSchema) } },
        },
        '493': {
          description: 'HsmConfigurationNotFoundFault',
          content: { 'text/xml': { schema: resolver(HsmConfigurationNotFoundFaultSchema) } },
        },
        '494': {
          description: 'InvalidElasticIpFault',
          content: { 'text/xml': { schema: resolver(InvalidElasticIpFaultSchema) } },
        },
        '495': {
          description: 'TagLimitExceededFault',
          content: { 'text/xml': { schema: resolver(TagLimitExceededFaultSchema) } },
        },
        '496': {
          description: 'InvalidTagFault',
          content: { 'text/xml': { schema: resolver(InvalidTagFaultSchema) } },
        },
        '497': {
          description: 'LimitExceededFault',
          content: { 'text/xml': { schema: resolver(LimitExceededFaultSchema) } },
        },
        '498': {
          description: 'DependentServiceRequestThrottlingFault',
          content: {
            'text/xml': { schema: resolver(DependentServiceRequestThrottlingFaultSchema) },
          },
        },
        '499': {
          description: 'InvalidClusterTrackFault',
          content: { 'text/xml': { schema: resolver(InvalidClusterTrackFaultSchema) } },
        },
        '500': {
          description: 'SnapshotScheduleNotFoundFault',
          content: { 'text/xml': { schema: resolver(SnapshotScheduleNotFoundFaultSchema) } },
        },
        '501': {
          description: 'InvalidRetentionPeriodFault',
          content: { 'text/xml': { schema: resolver(InvalidRetentionPeriodFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        DBName: z.string().max(2147483647).exactOptional(),
        ClusterIdentifier: z.string().max(2147483647),
        ClusterType: z.string().max(2147483647).exactOptional(),
        NodeType: z.string().max(2147483647),
        MasterUsername: z.string().max(2147483647),
        MasterUserPassword: z.string().max(2147483647),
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
        ClusterSubnetGroupName: z.string().max(2147483647).exactOptional(),
        AvailabilityZone: z.string().max(2147483647).exactOptional(),
        PreferredMaintenanceWindow: z.string().max(2147483647).exactOptional(),
        ClusterParameterGroupName: z.string().max(2147483647).exactOptional(),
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
        Port: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        ClusterVersion: z.string().max(2147483647).exactOptional(),
        AllowVersionUpgrade: z.stringbool().exactOptional(),
        NumberOfNodes: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        PubliclyAccessible: z.stringbool().exactOptional(),
        Encrypted: z.stringbool().exactOptional(),
        HsmClientCertificateIdentifier: z.string().max(2147483647).exactOptional(),
        HsmConfigurationIdentifier: z.string().max(2147483647).exactOptional(),
        ElasticIp: z.string().max(2147483647).exactOptional(),
        Tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(TagSchema, z.any())),
          )
          .exactOptional(),
        KmsKeyId: z.string().max(2147483647).exactOptional(),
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
        AvailabilityZoneRelocation: z.stringbool().exactOptional(),
        AquaConfigurationStatus: z.enum(['enabled', 'disabled', 'auto']).exactOptional(),
        DefaultIamRoleArn: z.string().max(2147483647).exactOptional(),
        LoadSampleData: z.string().max(2147483647).exactOptional(),
        Action: z.literal('CreateCluster'),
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
    '/#Action=CreateCluster',
    describeRoute({
      operationId: 'POST_CreateCluster',
      description:
        '<p>Creates a new cluster with the specified parameters.</p> <p>To create a cluster in Virtual Private Cloud (VPC), you must provide a cluster subnet group name. The cluster subnet group identifies the subnets of your VPC that Amazon Redshift uses when creating the cluster. For more information about managing clusters, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-clusters.html">Amazon Redshift Clusters</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateClusterResultSchema) } },
        },
        '480': {
          description: 'ClusterAlreadyExistsFault',
          content: { 'text/xml': { schema: resolver(ClusterAlreadyExistsFaultSchema) } },
        },
        '481': {
          description: 'InsufficientClusterCapacityFault',
          content: { 'text/xml': { schema: resolver(InsufficientClusterCapacityFaultSchema) } },
        },
        '482': {
          description: 'ClusterParameterGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(ClusterParameterGroupNotFoundFaultSchema) } },
        },
        '483': {
          description: 'ClusterSecurityGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(ClusterSecurityGroupNotFoundFaultSchema) } },
        },
        '484': {
          description: 'ClusterQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(ClusterQuotaExceededFaultSchema) } },
        },
        '485': {
          description: 'NumberOfNodesQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(NumberOfNodesQuotaExceededFaultSchema) } },
        },
        '486': {
          description: 'NumberOfNodesPerClusterLimitExceededFault',
          content: {
            'text/xml': { schema: resolver(NumberOfNodesPerClusterLimitExceededFaultSchema) },
          },
        },
        '487': {
          description: 'ClusterSubnetGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(ClusterSubnetGroupNotFoundFaultSchema) } },
        },
        '488': {
          description: 'InvalidVPCNetworkStateFault',
          content: { 'text/xml': { schema: resolver(InvalidVPCNetworkStateFaultSchema) } },
        },
        '489': {
          description: 'InvalidClusterSubnetGroupStateFault',
          content: { 'text/xml': { schema: resolver(InvalidClusterSubnetGroupStateFaultSchema) } },
        },
        '490': {
          description: 'InvalidSubnet',
          content: { 'text/xml': { schema: resolver(InvalidSubnetSchema) } },
        },
        '491': {
          description: 'UnauthorizedOperation',
          content: { 'text/xml': { schema: resolver(UnauthorizedOperationSchema) } },
        },
        '492': {
          description: 'HsmClientCertificateNotFoundFault',
          content: { 'text/xml': { schema: resolver(HsmClientCertificateNotFoundFaultSchema) } },
        },
        '493': {
          description: 'HsmConfigurationNotFoundFault',
          content: { 'text/xml': { schema: resolver(HsmConfigurationNotFoundFaultSchema) } },
        },
        '494': {
          description: 'InvalidElasticIpFault',
          content: { 'text/xml': { schema: resolver(InvalidElasticIpFaultSchema) } },
        },
        '495': {
          description: 'TagLimitExceededFault',
          content: { 'text/xml': { schema: resolver(TagLimitExceededFaultSchema) } },
        },
        '496': {
          description: 'InvalidTagFault',
          content: { 'text/xml': { schema: resolver(InvalidTagFaultSchema) } },
        },
        '497': {
          description: 'LimitExceededFault',
          content: { 'text/xml': { schema: resolver(LimitExceededFaultSchema) } },
        },
        '498': {
          description: 'DependentServiceRequestThrottlingFault',
          content: {
            'text/xml': { schema: resolver(DependentServiceRequestThrottlingFaultSchema) },
          },
        },
        '499': {
          description: 'InvalidClusterTrackFault',
          content: { 'text/xml': { schema: resolver(InvalidClusterTrackFaultSchema) } },
        },
        '500': {
          description: 'SnapshotScheduleNotFoundFault',
          content: { 'text/xml': { schema: resolver(SnapshotScheduleNotFoundFaultSchema) } },
        },
        '501': {
          description: 'InvalidRetentionPeriodFault',
          content: { 'text/xml': { schema: resolver(InvalidRetentionPeriodFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('CreateCluster'), Version: z.literal('2012-12-01') }),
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
