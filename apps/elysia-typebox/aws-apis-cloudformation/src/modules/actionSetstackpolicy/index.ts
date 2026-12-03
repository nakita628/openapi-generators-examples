import { Elysia, t } from 'elysia'
import { ActionSetstackpolicyModel } from './model'

export const actionSetstackpolicy = new Elysia()
  .get('/#Action=SetStackPolicy', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionSetstackpolicyModel.GET_SetStackPolicyQuery,
    headers: ActionSetstackpolicyModel.GET_SetStackPolicyHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Sets a stack policy for a specified stack.',
      operationId: 'GET_SetStackPolicy',
    },
  })
  .post('/#Action=SetStackPolicy', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionSetstackpolicyModel.POST_SetStackPolicyQuery,
    headers: ActionSetstackpolicyModel.POST_SetStackPolicyHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Sets a stack policy for a specified stack.',
      operationId: 'POST_SetStackPolicy',
    },
  })
