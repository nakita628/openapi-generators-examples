import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidReplicationGroupStateFaultSchema,
  ReplicationGroupNotFoundFaultSchema,
  InvalidParameterValueExceptionSchema,
  InvalidParameterCombinationExceptionSchema,
  StringSchema,
  InsufficientCacheClusterCapacityFaultSchema,
  ClusterQuotaForCustomerExceededFaultSchema,
  NodeQuotaForCustomerExceededFaultSchema,
  InvalidVPCNetworkStateFaultSchema,
  ServiceLinkedRoleNotFoundFaultSchema,
  InvalidCacheClusterStateFaultSchema,
  NodeGroupsPerReplicationGroupQuotaExceededFaultSchema,
  DecreaseReplicaCountResultSchema,
  NoOperationFaultSchema,
  AllowedNodeGroupIdSchema,
} from '../components'

export const actionDecreaseReplicaCountHandler = new Hono()
  .get(
    '/#Action=DecreaseReplicaCount',
    describeRoute({
      operationId: 'GET_DecreaseReplicaCount',
      description:
        'Dynamically decreases the number of replicas in a Redis (cluster mode disabled) replication group or the number of replica nodes in one or more node groups (shards) of a Redis (cluster mode enabled) replication group. This operation is performed with no cluster down time.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DecreaseReplicaCountResultSchema) } },
        },
        '480': {
          description: 'ReplicationGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(ReplicationGroupNotFoundFaultSchema) } },
        },
        '481': {
          description: 'InvalidReplicationGroupStateFault',
          content: { 'text/xml': { schema: resolver(InvalidReplicationGroupStateFaultSchema) } },
        },
        '482': {
          description: 'InvalidCacheClusterStateFault',
          content: { 'text/xml': { schema: resolver(InvalidCacheClusterStateFaultSchema) } },
        },
        '483': {
          description: 'InvalidVPCNetworkStateFault',
          content: { 'text/xml': { schema: resolver(InvalidVPCNetworkStateFaultSchema) } },
        },
        '484': {
          description: 'InsufficientCacheClusterCapacityFault',
          content: {
            'text/xml': { schema: resolver(InsufficientCacheClusterCapacityFaultSchema) },
          },
        },
        '485': {
          description: 'ClusterQuotaForCustomerExceededFault',
          content: { 'text/xml': { schema: resolver(ClusterQuotaForCustomerExceededFaultSchema) } },
        },
        '486': {
          description: 'NodeGroupsPerReplicationGroupQuotaExceededFault',
          content: {
            'text/xml': { schema: resolver(NodeGroupsPerReplicationGroupQuotaExceededFaultSchema) },
          },
        },
        '487': {
          description: 'NodeQuotaForCustomerExceededFault',
          content: { 'text/xml': { schema: resolver(NodeQuotaForCustomerExceededFaultSchema) } },
        },
        '488': {
          description: 'ServiceLinkedRoleNotFoundFault',
          content: { 'text/xml': { schema: resolver(ServiceLinkedRoleNotFoundFaultSchema) } },
        },
        '489': {
          description: 'NoOperationFault',
          content: { 'text/xml': { schema: resolver(NoOperationFaultSchema) } },
        },
        '490': {
          description: 'InvalidParameterValueException',
          content: { 'text/xml': { schema: resolver(InvalidParameterValueExceptionSchema) } },
        },
        '491': {
          description: 'InvalidParameterCombinationException',
          content: { 'text/xml': { schema: resolver(InvalidParameterCombinationExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        ReplicationGroupId: z.string(),
        NewReplicaCount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        ReplicaConfiguration: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.intersection(
                z
                  .object({
                    NodeGroupId: z.intersection(
                      AllowedNodeGroupIdSchema,
                      z
                        .any()
                        .meta({
                          description:
                            "The 4-digit id for the node group you are configuring. For Redis (cluster mode disabled) replication groups, the node group id is always 0001. To find a Redis (cluster mode enabled)'s node group's (shard's) id, see <a href=\"https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/shard-find-id.html\">Finding a Shard's Id</a>.",
                        }),
                    ),
                    NewReplicaCount: z.intersection(
                      z.preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int(),
                      ),
                      z
                        .any()
                        .meta({
                          description:
                            '<p>The number of replicas you want in this node group at the end of this operation. The maximum value for <code>NewReplicaCount</code> is 5. The minimum value depends upon the type of Redis replication group you are working with.</p> <p>The minimum number of replicas in a shard or replication group is:</p> <ul> <li> <p>Redis (cluster mode disabled)</p> <ul> <li> <p>If Multi-AZ: 1</p> </li> <li> <p>If Multi-AZ: 0</p> </li> </ul> </li> <li> <p>Redis (cluster mode enabled): 0 (though you will not be able to failover to a replica if your primary node fails)</p> </li> </ul>',
                        }),
                    ),
                    PreferredAvailabilityZones: z
                      .intersection(
                        z.preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(z.intersection(StringSchema, z.any())),
                        ),
                        z
                          .any()
                          .meta({
                            description:
                              "A list of <code>PreferredAvailabilityZone</code> strings that specify which availability zones the replication group's nodes are to be in. The nummber of <code>PreferredAvailabilityZone</code> values must equal the value of <code>NewReplicaCount</code> plus 1 to account for the primary node. If this member of <code>ReplicaConfiguration</code> is omitted, ElastiCache for Redis selects the availability zone for each of the replicas.",
                          }),
                      )
                      .exactOptional(),
                    PreferredOutpostArns: z
                      .intersection(
                        z.preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(z.intersection(StringSchema, z.any())),
                        ),
                        z
                          .any()
                          .meta({
                            description: 'The outpost ARNs in which the cache cluster is created.',
                          }),
                      )
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      'Node group (shard) configuration options when adding or removing replicas. Each node group (shard) configuration has the following members: NodeGroupId, NewReplicaCount, and PreferredAvailabilityZones. ',
                  }),
                z.any(),
              ),
            ),
          )
          .exactOptional(),
        ReplicasToRemove: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(StringSchema),
          )
          .exactOptional(),
        ApplyImmediately: z.stringbool(),
        Action: z.literal('DecreaseReplicaCount'),
        Version: z.literal('2015-02-02'),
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
    '/#Action=DecreaseReplicaCount',
    describeRoute({
      operationId: 'POST_DecreaseReplicaCount',
      description:
        'Dynamically decreases the number of replicas in a Redis (cluster mode disabled) replication group or the number of replica nodes in one or more node groups (shards) of a Redis (cluster mode enabled) replication group. This operation is performed with no cluster down time.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DecreaseReplicaCountResultSchema) } },
        },
        '480': {
          description: 'ReplicationGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(ReplicationGroupNotFoundFaultSchema) } },
        },
        '481': {
          description: 'InvalidReplicationGroupStateFault',
          content: { 'text/xml': { schema: resolver(InvalidReplicationGroupStateFaultSchema) } },
        },
        '482': {
          description: 'InvalidCacheClusterStateFault',
          content: { 'text/xml': { schema: resolver(InvalidCacheClusterStateFaultSchema) } },
        },
        '483': {
          description: 'InvalidVPCNetworkStateFault',
          content: { 'text/xml': { schema: resolver(InvalidVPCNetworkStateFaultSchema) } },
        },
        '484': {
          description: 'InsufficientCacheClusterCapacityFault',
          content: {
            'text/xml': { schema: resolver(InsufficientCacheClusterCapacityFaultSchema) },
          },
        },
        '485': {
          description: 'ClusterQuotaForCustomerExceededFault',
          content: { 'text/xml': { schema: resolver(ClusterQuotaForCustomerExceededFaultSchema) } },
        },
        '486': {
          description: 'NodeGroupsPerReplicationGroupQuotaExceededFault',
          content: {
            'text/xml': { schema: resolver(NodeGroupsPerReplicationGroupQuotaExceededFaultSchema) },
          },
        },
        '487': {
          description: 'NodeQuotaForCustomerExceededFault',
          content: { 'text/xml': { schema: resolver(NodeQuotaForCustomerExceededFaultSchema) } },
        },
        '488': {
          description: 'ServiceLinkedRoleNotFoundFault',
          content: { 'text/xml': { schema: resolver(ServiceLinkedRoleNotFoundFaultSchema) } },
        },
        '489': {
          description: 'NoOperationFault',
          content: { 'text/xml': { schema: resolver(NoOperationFaultSchema) } },
        },
        '490': {
          description: 'InvalidParameterValueException',
          content: { 'text/xml': { schema: resolver(InvalidParameterValueExceptionSchema) } },
        },
        '491': {
          description: 'InvalidParameterCombinationException',
          content: { 'text/xml': { schema: resolver(InvalidParameterCombinationExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('DecreaseReplicaCount'), Version: z.literal('2015-02-02') }),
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
