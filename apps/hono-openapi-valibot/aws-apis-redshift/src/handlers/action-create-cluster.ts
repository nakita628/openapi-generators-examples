import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        DBName: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        ClusterIdentifier: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        ClusterType: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        NodeType: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        MasterUsername: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        MasterUserPassword: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        ClusterSecurityGroups: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([StringSchema, v.any()])),
          ),
        ),
        VpcSecurityGroupIds: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([StringSchema, v.any()])),
          ),
        ),
        ClusterSubnetGroupName: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        AvailabilityZone: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        PreferredMaintenanceWindow: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        ClusterParameterGroupName: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        AutomatedSnapshotRetentionPeriod: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        ManualSnapshotRetentionPeriod: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        Port: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        ClusterVersion: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        AllowVersionUpgrade: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        NumberOfNodes: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        PubliclyAccessible: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        Encrypted: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        HsmClientCertificateIdentifier: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        HsmConfigurationIdentifier: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        ElasticIp: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        Tags: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([TagSchema, v.any()])),
          ),
        ),
        KmsKeyId: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        EnhancedVpcRouting: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        AdditionalInfo: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        IamRoles: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([StringSchema, v.any()])),
          ),
        ),
        MaintenanceTrackName: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        SnapshotScheduleIdentifier: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        AvailabilityZoneRelocation: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        AquaConfigurationStatus: v.optional(v.picklist(['enabled', 'disabled', 'auto'])),
        DefaultIamRoleArn: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        LoadSampleData: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        Action: v.literal('CreateCluster'),
        Version: v.literal('2012-12-01'),
      }),
    ),
    validator(
      'header',
      v.partial(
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
      v.object({ Action: v.literal('CreateCluster'), Version: v.literal('2012-12-01') }),
    ),
    validator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
