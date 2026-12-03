import { Elysia, t } from 'elysia'
import { ActionModifyclustermaintenanceModel } from './model'

export const actionModifyclustermaintenance = new Elysia()
  .get('/#Action=ModifyClusterMaintenance', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyclustermaintenanceModel.GET_ModifyClusterMaintenanceQuery,
    headers: ActionModifyclustermaintenanceModel.GET_ModifyClusterMaintenanceHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description: 'Modifies the maintenance settings of a cluster.',
      operationId: 'GET_ModifyClusterMaintenance',
    },
  })
  .post('/#Action=ModifyClusterMaintenance', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyclustermaintenanceModel.POST_ModifyClusterMaintenanceQuery,
    headers: ActionModifyclustermaintenanceModel.POST_ModifyClusterMaintenanceHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description: 'Modifies the maintenance settings of a cluster.',
      operationId: 'POST_ModifyClusterMaintenance',
    },
  })
