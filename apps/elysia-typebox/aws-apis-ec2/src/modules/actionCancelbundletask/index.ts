import { Elysia, t } from 'elysia'
import { ActionCancelbundletaskModel } from './model'

export const actionCancelbundletask = new Elysia()
  .get('/#Action=CancelBundleTask', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCancelbundletaskModel.GET_CancelBundleTaskQuery,
    headers: ActionCancelbundletaskModel.GET_CancelBundleTaskHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Cancels a bundling operation for an instance store-backed Windows instance.',
      operationId: 'GET_CancelBundleTask',
    },
  })
  .post('/#Action=CancelBundleTask', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCancelbundletaskModel.POST_CancelBundleTaskQuery,
    headers: ActionCancelbundletaskModel.POST_CancelBundleTaskHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Cancels a bundling operation for an instance store-backed Windows instance.',
      operationId: 'POST_CancelBundleTask',
    },
  })
