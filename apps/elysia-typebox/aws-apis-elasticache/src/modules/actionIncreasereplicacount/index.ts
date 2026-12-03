import { Elysia, t } from 'elysia'
import {
  AllowedNodeGroupIdSchema,
  ConfigureShardSchema,
  IntegerSchema,
  PreferredAvailabilityZoneListSchema,
  PreferredOutpostArnListSchema,
  StringSchema,
} from '../../components/schemas'
import { ActionIncreasereplicacountModel } from './model'

export const actionIncreasereplicacount = new Elysia()
  .model({
    AllowedNodeGroupId: AllowedNodeGroupIdSchema,
    ConfigureShard: ConfigureShardSchema,
    Integer: IntegerSchema,
    PreferredAvailabilityZoneList: PreferredAvailabilityZoneListSchema,
    PreferredOutpostArnList: PreferredOutpostArnListSchema,
    String: StringSchema,
  })
  .get('/#Action=IncreaseReplicaCount', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionIncreasereplicacountModel.GET_IncreaseReplicaCountQuery,
    headers: ActionIncreasereplicacountModel.GET_IncreaseReplicaCountHeaders,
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
        'Dynamically increases the number of replicas in a Redis (cluster mode disabled) replication group or the number of replica nodes in one or more node groups (shards) of a Redis (cluster mode enabled) replication group. This operation is performed with no cluster down time.',
      operationId: 'GET_IncreaseReplicaCount',
    },
  })
  .post('/#Action=IncreaseReplicaCount', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionIncreasereplicacountModel.POST_IncreaseReplicaCountQuery,
    headers: ActionIncreasereplicacountModel.POST_IncreaseReplicaCountHeaders,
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
        'Dynamically increases the number of replicas in a Redis (cluster mode disabled) replication group or the number of replica nodes in one or more node groups (shards) of a Redis (cluster mode enabled) replication group. This operation is performed with no cluster down time.',
      operationId: 'POST_IncreaseReplicaCount',
    },
  })
