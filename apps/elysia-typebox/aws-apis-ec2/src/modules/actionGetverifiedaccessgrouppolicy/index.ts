import { Elysia, t } from 'elysia'
import { ActionGetverifiedaccessgrouppolicyModel } from './model'

export const actionGetverifiedaccessgrouppolicy = new Elysia()
  .get('/#Action=GetVerifiedAccessGroupPolicy', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetverifiedaccessgrouppolicyModel.GET_GetVerifiedAccessGroupPolicyQuery,
    headers: ActionGetverifiedaccessgrouppolicyModel.GET_GetVerifiedAccessGroupPolicyHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Shows the contents of the Verified Access policy associated with the group.',
      operationId: 'GET_GetVerifiedAccessGroupPolicy',
    },
  })
  .post('/#Action=GetVerifiedAccessGroupPolicy', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetverifiedaccessgrouppolicyModel.POST_GetVerifiedAccessGroupPolicyQuery,
    headers: ActionGetverifiedaccessgrouppolicyModel.POST_GetVerifiedAccessGroupPolicyHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Shows the contents of the Verified Access policy associated with the group.',
      operationId: 'POST_GetVerifiedAccessGroupPolicy',
    },
  })
