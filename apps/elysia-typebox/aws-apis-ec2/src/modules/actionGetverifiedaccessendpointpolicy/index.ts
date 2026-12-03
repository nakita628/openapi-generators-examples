import { Elysia, t } from 'elysia'
import { ActionGetverifiedaccessendpointpolicyModel } from './model'

export const actionGetverifiedaccessendpointpolicy = new Elysia()
  .get('/#Action=GetVerifiedAccessEndpointPolicy', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetverifiedaccessendpointpolicyModel.GET_GetVerifiedAccessEndpointPolicyQuery,
    headers: ActionGetverifiedaccessendpointpolicyModel.GET_GetVerifiedAccessEndpointPolicyHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Get the Verified Access policy associated with the endpoint.',
      operationId: 'GET_GetVerifiedAccessEndpointPolicy',
    },
  })
  .post('/#Action=GetVerifiedAccessEndpointPolicy', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetverifiedaccessendpointpolicyModel.POST_GetVerifiedAccessEndpointPolicyQuery,
    headers: ActionGetverifiedaccessendpointpolicyModel.POST_GetVerifiedAccessEndpointPolicyHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Get the Verified Access policy associated with the endpoint.',
      operationId: 'POST_GetVerifiedAccessEndpointPolicy',
    },
  })
