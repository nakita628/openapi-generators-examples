import { Elysia, t } from 'elysia'
import { ActionGetstackpolicyModel } from './model'

export const actionGetstackpolicy = new Elysia()
  .get('/#Action=GetStackPolicy', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetstackpolicyModel.GET_GetStackPolicyQuery,
    headers: ActionGetstackpolicyModel.GET_GetStackPolicyHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        "Returns the stack policy for a specified stack. If a stack doesn't have a policy, a null value is returned.",
      operationId: 'GET_GetStackPolicy',
    },
  })
  .post('/#Action=GetStackPolicy', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetstackpolicyModel.POST_GetStackPolicyQuery,
    headers: ActionGetstackpolicyModel.POST_GetStackPolicyHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        "Returns the stack policy for a specified stack. If a stack doesn't have a policy, a null value is returned.",
      operationId: 'POST_GetStackPolicy',
    },
  })
