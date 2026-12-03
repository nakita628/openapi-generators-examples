import { Elysia, t } from 'elysia'
import { ActionPutdataprotectionpolicyModel } from './model'

export const actionPutdataprotectionpolicy = new Elysia()
  .get('/#Action=PutDataProtectionPolicy', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionPutdataprotectionpolicyModel.GET_PutDataProtectionPolicyQuery,
    headers: ActionPutdataprotectionpolicyModel.GET_PutDataProtectionPolicyHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Adds or updates an inline policy document that is stored in the specified Amazon SNS topic.',
      operationId: 'GET_PutDataProtectionPolicy',
    },
  })
  .post('/#Action=PutDataProtectionPolicy', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionPutdataprotectionpolicyModel.POST_PutDataProtectionPolicyQuery,
    headers: ActionPutdataprotectionpolicyModel.POST_PutDataProtectionPolicyHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Adds or updates an inline policy document that is stored in the specified Amazon SNS topic.',
      operationId: 'POST_PutDataProtectionPolicy',
    },
  })
