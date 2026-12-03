import { Elysia, t } from 'elysia'
import { ActionFailoverglobalreplicationgroupModel } from './model'

export const actionFailoverglobalreplicationgroup = new Elysia()
  .get('/#Action=FailoverGlobalReplicationGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionFailoverglobalreplicationgroupModel.GET_FailoverGlobalReplicationGroupQuery,
    headers: ActionFailoverglobalreplicationgroupModel.GET_FailoverGlobalReplicationGroupHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        'Used to failover the primary region to a secondary region. The secondary region will become primary, and all other clusters will become secondary.',
      operationId: 'GET_FailoverGlobalReplicationGroup',
    },
  })
  .post('/#Action=FailoverGlobalReplicationGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionFailoverglobalreplicationgroupModel.POST_FailoverGlobalReplicationGroupQuery,
    headers: ActionFailoverglobalreplicationgroupModel.POST_FailoverGlobalReplicationGroupHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        'Used to failover the primary region to a secondary region. The secondary region will become primary, and all other clusters will become secondary.',
      operationId: 'POST_FailoverGlobalReplicationGroup',
    },
  })
