import { Elysia, t } from 'elysia'
import { ActionDeletequeuedreservedinstancesModel } from './model'

export const actionDeletequeuedreservedinstances = new Elysia()
  .get('/#Action=DeleteQueuedReservedInstances', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletequeuedreservedinstancesModel.GET_DeleteQueuedReservedInstancesQuery,
    headers: ActionDeletequeuedreservedinstancesModel.GET_DeleteQueuedReservedInstancesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Deletes the queued purchases for the specified Reserved Instances.',
      operationId: 'GET_DeleteQueuedReservedInstances',
    },
  })
  .post('/#Action=DeleteQueuedReservedInstances', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletequeuedreservedinstancesModel.POST_DeleteQueuedReservedInstancesQuery,
    headers: ActionDeletequeuedreservedinstancesModel.POST_DeleteQueuedReservedInstancesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Deletes the queued purchases for the specified Reserved Instances.',
      operationId: 'POST_DeleteQueuedReservedInstances',
    },
  })
