import { Elysia, t } from 'elysia'
import { ActionApplypendingmaintenanceactionModel } from './model'

export const actionApplypendingmaintenanceaction = new Elysia()
  .get('/#Action=ApplyPendingMaintenanceAction', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionApplypendingmaintenanceactionModel.GET_ApplyPendingMaintenanceActionQuery,
    headers: ActionApplypendingmaintenanceactionModel.GET_ApplyPendingMaintenanceActionHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        'Applies a pending maintenance action to a resource (for example, to an Amazon DocumentDB instance).',
      operationId: 'GET_ApplyPendingMaintenanceAction',
    },
  })
  .post('/#Action=ApplyPendingMaintenanceAction', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionApplypendingmaintenanceactionModel.POST_ApplyPendingMaintenanceActionQuery,
    headers: ActionApplypendingmaintenanceactionModel.POST_ApplyPendingMaintenanceActionHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        'Applies a pending maintenance action to a resource (for example, to an Amazon DocumentDB instance).',
      operationId: 'POST_ApplyPendingMaintenanceAction',
    },
  })
