import { Elysia, t } from 'elysia'
import {
  AllowedNodeGroupIdSchema,
  ConfigureShardSchema,
  IntegerSchema,
  PreferredAvailabilityZoneListSchema,
  PreferredOutpostArnListSchema,
  StringSchema,
} from '../../components/schemas'
import { ActionDecreasereplicacountModel } from './model'

export const actionDecreasereplicacount = new Elysia()
  .model({
    AllowedNodeGroupId: AllowedNodeGroupIdSchema,
    ConfigureShard: ConfigureShardSchema,
    Integer: IntegerSchema,
    PreferredAvailabilityZoneList: PreferredAvailabilityZoneListSchema,
    PreferredOutpostArnList: PreferredOutpostArnListSchema,
    String: StringSchema,
  })
  .get('/#Action=DecreaseReplicaCount', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDecreasereplicacountModel.GET_DecreaseReplicaCountQuery,
    headers: ActionDecreasereplicacountModel.GET_DecreaseReplicaCountHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
      486: t.Void(),
      487: t.Void(),
      488: t.Void(),
      489: t.Void(),
      490: t.Void(),
      491: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Dynamically decreases the number of replicas in a Redis (cluster mode disabled) replication group or the number of replica nodes in one or more node groups (shards) of a Redis (cluster mode enabled) replication group. This operation is performed with no cluster down time.',
      operationId: 'GET_DecreaseReplicaCount',
    },
  })
  .post('/#Action=DecreaseReplicaCount', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDecreasereplicacountModel.POST_DecreaseReplicaCountQuery,
    headers: ActionDecreasereplicacountModel.POST_DecreaseReplicaCountHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
      486: t.Void(),
      487: t.Void(),
      488: t.Void(),
      489: t.Void(),
      490: t.Void(),
      491: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Dynamically decreases the number of replicas in a Redis (cluster mode disabled) replication group or the number of replica nodes in one or more node groups (shards) of a Redis (cluster mode enabled) replication group. This operation is performed with no cluster down time.',
      operationId: 'POST_DecreaseReplicaCount',
    },
  })
