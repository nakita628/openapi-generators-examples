import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidReplicationGroupStateFaultSchema,
  ReplicationGroupNotFoundFaultSchema,
  InvalidParameterValueExceptionSchema,
  InvalidParameterCombinationExceptionSchema,
  StringSchema,
  InsufficientCacheClusterCapacityFaultSchema,
  NodeQuotaForCustomerExceededFaultSchema,
  InvalidVPCNetworkStateFaultSchema,
  InvalidCacheClusterStateFaultSchema,
  NodeGroupsPerReplicationGroupQuotaExceededFaultSchema,
  InvalidKMSKeyFaultSchema,
  ModifyReplicationGroupShardConfigurationResultSchema,
  AllowedNodeGroupIdSchema,
} from '../components'

export const actionModifyReplicationGroupShardConfigurationHandler = new Hono()
  .get(
    '/#Action=ModifyReplicationGroupShardConfiguration',
    describeRoute({
      operationId: 'GET_ModifyReplicationGroupShardConfiguration',
      description:
        "Modifies a replication group's shards (node groups) by allowing you to add shards, remove shards, or rebalance the keyspaces among existing shards.",
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(ModifyReplicationGroupShardConfigurationResultSchema) },
          },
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
          description: 'NodeGroupsPerReplicationGroupQuotaExceededFault',
          content: {
            'text/xml': { schema: resolver(NodeGroupsPerReplicationGroupQuotaExceededFaultSchema) },
          },
        },
        '486': {
          description: 'NodeQuotaForCustomerExceededFault',
          content: { 'text/xml': { schema: resolver(NodeQuotaForCustomerExceededFaultSchema) } },
        },
        '487': {
          description: 'InvalidKMSKeyFault',
          content: { 'text/xml': { schema: resolver(InvalidKMSKeyFaultSchema) } },
        },
        '488': {
          description: 'InvalidParameterValueException',
          content: { 'text/xml': { schema: resolver(InvalidParameterValueExceptionSchema) } },
        },
        '489': {
          description: 'InvalidParameterCombinationException',
          content: { 'text/xml': { schema: resolver(InvalidParameterCombinationExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        ReplicationGroupId: v.string(),
        NodeGroupCount: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        ApplyImmediately: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        ReshardingConfiguration: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.intersect([
                v.pipe(
                  v.partial(
                    v.object({
                      NodeGroupId: v.intersect([
                        AllowedNodeGroupIdSchema,
                        v.pipe(
                          v.any(),
                          v.description(
                            'Either the ElastiCache for Redis supplied 4-digit id or a user supplied id for the node group these configuration values apply to.',
                          ),
                        ),
                      ]),
                      PreferredAvailabilityZones: v.intersect([
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.intersect([StringSchema, v.any()])),
                        ),
                        v.pipe(
                          v.any(),
                          v.description(
                            'A list of preferred availability zones for the nodes in this cluster.',
                          ),
                        ),
                      ]),
                    }),
                  ),
                  v.description(
                    'A list of <code>PreferredAvailabilityZones</code> objects that specifies the configuration of a node group in the resharded cluster.',
                  ),
                ),
                v.any(),
              ]),
            ),
          ),
        ),
        NodeGroupsToRemove: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([AllowedNodeGroupIdSchema, v.any()])),
          ),
        ),
        NodeGroupsToRetain: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([AllowedNodeGroupIdSchema, v.any()])),
          ),
        ),
        Action: v.literal('ModifyReplicationGroupShardConfiguration'),
        Version: v.literal('2015-02-02'),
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
    '/#Action=ModifyReplicationGroupShardConfiguration',
    describeRoute({
      operationId: 'POST_ModifyReplicationGroupShardConfiguration',
      description:
        "Modifies a replication group's shards (node groups) by allowing you to add shards, remove shards, or rebalance the keyspaces among existing shards.",
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(ModifyReplicationGroupShardConfigurationResultSchema) },
          },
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
          description: 'NodeGroupsPerReplicationGroupQuotaExceededFault',
          content: {
            'text/xml': { schema: resolver(NodeGroupsPerReplicationGroupQuotaExceededFaultSchema) },
          },
        },
        '486': {
          description: 'NodeQuotaForCustomerExceededFault',
          content: { 'text/xml': { schema: resolver(NodeQuotaForCustomerExceededFaultSchema) } },
        },
        '487': {
          description: 'InvalidKMSKeyFault',
          content: { 'text/xml': { schema: resolver(InvalidKMSKeyFaultSchema) } },
        },
        '488': {
          description: 'InvalidParameterValueException',
          content: { 'text/xml': { schema: resolver(InvalidParameterValueExceptionSchema) } },
        },
        '489': {
          description: 'InvalidParameterCombinationException',
          content: { 'text/xml': { schema: resolver(InvalidParameterCombinationExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        Action: v.literal('ModifyReplicationGroupShardConfiguration'),
        Version: v.literal('2015-02-02'),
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
