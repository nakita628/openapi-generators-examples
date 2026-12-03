import { Elysia, t } from 'elysia'
import { ActionExecutepolicyModel } from './model'

export const actionExecutepolicy = new Elysia()
  .get('/#Action=ExecutePolicy', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionExecutepolicyModel.GET_ExecutePolicyQuery,
    headers: ActionExecutepolicyModel.GET_ExecutePolicyHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        'Executes the specified policy. This can be useful for testing the design of your scaling policy.',
      operationId: 'GET_ExecutePolicy',
    },
  })
  .post('/#Action=ExecutePolicy', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionExecutepolicyModel.POST_ExecutePolicyQuery,
    headers: ActionExecutepolicyModel.POST_ExecutePolicyHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        'Executes the specified policy. This can be useful for testing the design of your scaling policy.',
      operationId: 'POST_ExecutePolicy',
    },
  })
