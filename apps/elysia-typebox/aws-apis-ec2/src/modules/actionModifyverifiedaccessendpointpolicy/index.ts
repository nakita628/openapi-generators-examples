import { Elysia, t } from 'elysia'
import { ActionModifyverifiedaccessendpointpolicyModel } from './model'

export const actionModifyverifiedaccessendpointpolicy = new Elysia()
  .get('/#Action=ModifyVerifiedAccessEndpointPolicy', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionModifyverifiedaccessendpointpolicyModel.GET_ModifyVerifiedAccessEndpointPolicyQuery,
    headers:
      ActionModifyverifiedaccessendpointpolicyModel.GET_ModifyVerifiedAccessEndpointPolicyHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Modifies the specified Verified Access endpoint policy.',
      operationId: 'GET_ModifyVerifiedAccessEndpointPolicy',
    },
  })
  .post('/#Action=ModifyVerifiedAccessEndpointPolicy', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionModifyverifiedaccessendpointpolicyModel.POST_ModifyVerifiedAccessEndpointPolicyQuery,
    headers:
      ActionModifyverifiedaccessendpointpolicyModel.POST_ModifyVerifiedAccessEndpointPolicyHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Modifies the specified Verified Access endpoint policy.',
      operationId: 'POST_ModifyVerifiedAccessEndpointPolicy',
    },
  })
