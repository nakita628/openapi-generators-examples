import { Elysia, t } from 'elysia'
import { ActionStopstacksetoperationModel } from './model'

export const actionStopstacksetoperation = new Elysia()
  .get('/#Action=StopStackSetOperation', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionStopstacksetoperationModel.GET_StopStackSetOperationQuery,
    headers: ActionStopstacksetoperationModel.GET_StopStackSetOperationHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        'Stops an in-progress operation on a stack set and its associated stack instances. StackSets will cancel all the unstarted stack instance deployments and wait for those are in-progress to complete.',
      operationId: 'GET_StopStackSetOperation',
    },
  })
  .post('/#Action=StopStackSetOperation', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionStopstacksetoperationModel.POST_StopStackSetOperationQuery,
    headers: ActionStopstacksetoperationModel.POST_StopStackSetOperationHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        'Stops an in-progress operation on a stack set and its associated stack instances. StackSets will cancel all the unstarted stack instance deployments and wait for those are in-progress to complete.',
      operationId: 'POST_StopStackSetOperation',
    },
  })
