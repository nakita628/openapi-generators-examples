import { Elysia, t } from 'elysia'
import { ActionModifyglobalreplicationgroupModel } from './model'

export const actionModifyglobalreplicationgroup = new Elysia()
  .get('/#Action=ModifyGlobalReplicationGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyglobalreplicationgroupModel.GET_ModifyGlobalReplicationGroupQuery,
    headers: ActionModifyglobalreplicationgroupModel.GET_ModifyGlobalReplicationGroupHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description: 'Modifies the settings for a Global datastore.',
      operationId: 'GET_ModifyGlobalReplicationGroup',
    },
  })
  .post('/#Action=ModifyGlobalReplicationGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyglobalreplicationgroupModel.POST_ModifyGlobalReplicationGroupQuery,
    headers: ActionModifyglobalreplicationgroupModel.POST_ModifyGlobalReplicationGroupHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description: 'Modifies the settings for a Global datastore.',
      operationId: 'POST_ModifyGlobalReplicationGroup',
    },
  })
