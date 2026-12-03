import { Elysia, t } from 'elysia'
import { ActionModifyverifiedaccessgrouppolicyModel } from './model'

export const actionModifyverifiedaccessgrouppolicy = new Elysia()
  .get('/#Action=ModifyVerifiedAccessGroupPolicy', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyverifiedaccessgrouppolicyModel.GET_ModifyVerifiedAccessGroupPolicyQuery,
    headers: ActionModifyverifiedaccessgrouppolicyModel.GET_ModifyVerifiedAccessGroupPolicyHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Modifies the specified Verified Access group policy.',
      operationId: 'GET_ModifyVerifiedAccessGroupPolicy',
    },
  })
  .post('/#Action=ModifyVerifiedAccessGroupPolicy', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyverifiedaccessgrouppolicyModel.POST_ModifyVerifiedAccessGroupPolicyQuery,
    headers: ActionModifyverifiedaccessgrouppolicyModel.POST_ModifyVerifiedAccessGroupPolicyHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Modifies the specified Verified Access group policy.',
      operationId: 'POST_ModifyVerifiedAccessGroupPolicy',
    },
  })
