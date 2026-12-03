import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
  PreferredAvailabilityZoneListSchema,
  PreferredOutpostArnListSchema,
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
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DecreaseReplicaCountResultSchema)) },
          },
        },
        '480': {
          description: 'ReplicationGroupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ReplicationGroupNotFoundFaultSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidReplicationGroupStateFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidReplicationGroupStateFaultSchema)),
            },
          },
        },
        '482': {
          description: 'InvalidCacheClusterStateFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidCacheClusterStateFaultSchema)),
            },
          },
        },
        '483': {
          description: 'InvalidVPCNetworkStateFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidVPCNetworkStateFaultSchema)) },
          },
        },
        '484': {
          description: 'InsufficientCacheClusterCapacityFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InsufficientCacheClusterCapacityFaultSchema)),
            },
          },
        },
        '485': {
          description: 'ClusterQuotaForCustomerExceededFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ClusterQuotaForCustomerExceededFaultSchema)),
            },
          },
        },
        '486': {
          description: 'NodeGroupsPerReplicationGroupQuotaExceededFault',
          content: {
            'text/xml': {
              schema: resolver(
                toStandardSchemaV1(NodeGroupsPerReplicationGroupQuotaExceededFaultSchema),
              ),
            },
          },
        },
        '487': {
          description: 'NodeQuotaForCustomerExceededFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(NodeQuotaForCustomerExceededFaultSchema)),
            },
          },
        },
        '488': {
          description: 'ServiceLinkedRoleNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ServiceLinkedRoleNotFoundFaultSchema)),
            },
          },
        },
        '489': {
          description: 'NoOperationFault',
          content: { 'text/xml': { schema: resolver(toStandardSchemaV1(NoOperationFaultSchema)) } },
        },
        '490': {
          description: 'InvalidParameterValueException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '491': {
          description: 'InvalidParameterCombinationException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidParameterCombinationExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ReplicationGroupId: Type.String(),
          NewReplicaCount: Type.Optional(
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
          ReplicaConfiguration: Type.Optional(
            Type.Array(
              Type.Intersect([
                Type.Object(
                  {
                    NodeGroupId: Type.Intersect([
                      AllowedNodeGroupIdSchema,
                      Type.Any({
                        description:
                          "The 4-digit id for the node group you are configuring. For Redis (cluster mode disabled) replication groups, the node group id is always 0001. To find a Redis (cluster mode enabled)'s node group's (shard's) id, see <a href=\"https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/shard-find-id.html\">Finding a Shard's Id</a>.",
                      }),
                    ]),
                    NewReplicaCount: Type.Intersect([
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                      Type.Any({
                        description:
                          '<p>The number of replicas you want in this node group at the end of this operation. The maximum value for <code>NewReplicaCount</code> is 5. The minimum value depends upon the type of Redis replication group you are working with.</p> <p>The minimum number of replicas in a shard or replication group is:</p> <ul> <li> <p>Redis (cluster mode disabled)</p> <ul> <li> <p>If Multi-AZ: 1</p> </li> <li> <p>If Multi-AZ: 0</p> </li> </ul> </li> <li> <p>Redis (cluster mode enabled): 0 (though you will not be able to failover to a replica if your primary node fails)</p> </li> </ul>',
                      }),
                    ]),
                    PreferredAvailabilityZones: Type.Optional(
                      Type.Intersect([
                        PreferredAvailabilityZoneListSchema,
                        Type.Any({
                          description:
                            "A list of <code>PreferredAvailabilityZone</code> strings that specify which availability zones the replication group's nodes are to be in. The nummber of <code>PreferredAvailabilityZone</code> values must equal the value of <code>NewReplicaCount</code> plus 1 to account for the primary node. If this member of <code>ReplicaConfiguration</code> is omitted, ElastiCache for Redis selects the availability zone for each of the replicas.",
                        }),
                      ]),
                    ),
                    PreferredOutpostArns: Type.Optional(
                      Type.Intersect([
                        PreferredOutpostArnListSchema,
                        Type.Any({
                          description: 'The outpost ARNs in which the cache cluster is created.',
                        }),
                      ]),
                    ),
                  },
                  {
                    description:
                      'Node group (shard) configuration options when adding or removing replicas. Each node group (shard) configuration has the following members: NodeGroupId, NewReplicaCount, and PreferredAvailabilityZones. ',
                  },
                ),
                Type.Any(),
              ]),
            ),
          ),
          ReplicasToRemove: Type.Optional(Type.Array(StringSchema)),
          ApplyImmediately: Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
          Action: Type.Literal('DecreaseReplicaCount'),
          Version: Type.Literal('2015-02-02'),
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
    '/#Action=DecreaseReplicaCount',
    describeRoute({
      operationId: 'POST_DecreaseReplicaCount',
      description:
        'Dynamically decreases the number of replicas in a Redis (cluster mode disabled) replication group or the number of replica nodes in one or more node groups (shards) of a Redis (cluster mode enabled) replication group. This operation is performed with no cluster down time.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DecreaseReplicaCountResultSchema)) },
          },
        },
        '480': {
          description: 'ReplicationGroupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ReplicationGroupNotFoundFaultSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidReplicationGroupStateFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidReplicationGroupStateFaultSchema)),
            },
          },
        },
        '482': {
          description: 'InvalidCacheClusterStateFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidCacheClusterStateFaultSchema)),
            },
          },
        },
        '483': {
          description: 'InvalidVPCNetworkStateFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidVPCNetworkStateFaultSchema)) },
          },
        },
        '484': {
          description: 'InsufficientCacheClusterCapacityFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InsufficientCacheClusterCapacityFaultSchema)),
            },
          },
        },
        '485': {
          description: 'ClusterQuotaForCustomerExceededFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ClusterQuotaForCustomerExceededFaultSchema)),
            },
          },
        },
        '486': {
          description: 'NodeGroupsPerReplicationGroupQuotaExceededFault',
          content: {
            'text/xml': {
              schema: resolver(
                toStandardSchemaV1(NodeGroupsPerReplicationGroupQuotaExceededFaultSchema),
              ),
            },
          },
        },
        '487': {
          description: 'NodeQuotaForCustomerExceededFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(NodeQuotaForCustomerExceededFaultSchema)),
            },
          },
        },
        '488': {
          description: 'ServiceLinkedRoleNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ServiceLinkedRoleNotFoundFaultSchema)),
            },
          },
        },
        '489': {
          description: 'NoOperationFault',
          content: { 'text/xml': { schema: resolver(toStandardSchemaV1(NoOperationFaultSchema)) } },
        },
        '490': {
          description: 'InvalidParameterValueException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
        '491': {
          description: 'InvalidParameterCombinationException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidParameterCombinationExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('DecreaseReplicaCount'),
          Version: Type.Literal('2015-02-02'),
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
