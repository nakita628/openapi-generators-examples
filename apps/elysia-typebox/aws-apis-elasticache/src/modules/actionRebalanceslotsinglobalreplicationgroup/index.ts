import { Elysia, t } from 'elysia'
import { ActionRebalanceslotsinglobalreplicationgroupModel } from './model'

export const actionRebalanceslotsinglobalreplicationgroup = new Elysia()
  .get('/#Action=RebalanceSlotsInGlobalReplicationGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionRebalanceslotsinglobalreplicationgroupModel.GET_RebalanceSlotsInGlobalReplicationGroupQuery,
    headers:
      ActionRebalanceslotsinglobalreplicationgroupModel.GET_RebalanceSlotsInGlobalReplicationGroupHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        'Redistribute slots to ensure uniform distribution across existing shards in the cluster.',
      operationId: 'GET_RebalanceSlotsInGlobalReplicationGroup',
    },
  })
  .post('/#Action=RebalanceSlotsInGlobalReplicationGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionRebalanceslotsinglobalreplicationgroupModel.POST_RebalanceSlotsInGlobalReplicationGroupQuery,
    headers:
      ActionRebalanceslotsinglobalreplicationgroupModel.POST_RebalanceSlotsInGlobalReplicationGroupHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        'Redistribute slots to ensure uniform distribution across existing shards in the cluster.',
      operationId: 'POST_RebalanceSlotsInGlobalReplicationGroup',
    },
  })
