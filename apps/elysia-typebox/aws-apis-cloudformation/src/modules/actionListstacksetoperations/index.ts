import { Elysia, t } from 'elysia'
import { ActionListstacksetoperationsModel } from './model'

export const actionListstacksetoperations = new Elysia()
  .get('/#Action=ListStackSetOperations', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListstacksetoperationsModel.GET_ListStackSetOperationsQuery,
    headers: ActionListstacksetoperationsModel.GET_ListStackSetOperationsHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description: 'Returns summary information about operations performed on a stack set.',
      operationId: 'GET_ListStackSetOperations',
    },
  })
  .post('/#Action=ListStackSetOperations', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListstacksetoperationsModel.POST_ListStackSetOperationsQuery,
    headers: ActionListstacksetoperationsModel.POST_ListStackSetOperationsHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description: 'Returns summary information about operations performed on a stack set.',
      operationId: 'POST_ListStackSetOperations',
    },
  })
