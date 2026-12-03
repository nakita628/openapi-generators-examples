import { Elysia, t } from 'elysia'
import { ActionGetdataprotectionpolicyModel } from './model'

export const actionGetdataprotectionpolicy = new Elysia()
  .get('/#Action=GetDataProtectionPolicy', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetdataprotectionpolicyModel.GET_GetDataProtectionPolicyQuery,
    headers: ActionGetdataprotectionpolicyModel.GET_GetDataProtectionPolicyHeaders,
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
        'Retrieves the specified inline <code>DataProtectionPolicy</code> document that is stored in the specified Amazon SNS topic. ',
      operationId: 'GET_GetDataProtectionPolicy',
    },
  })
  .post('/#Action=GetDataProtectionPolicy', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetdataprotectionpolicyModel.POST_GetDataProtectionPolicyQuery,
    headers: ActionGetdataprotectionpolicyModel.POST_GetDataProtectionPolicyHeaders,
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
        'Retrieves the specified inline <code>DataProtectionPolicy</code> document that is stored in the specified Amazon SNS topic. ',
      operationId: 'POST_GetDataProtectionPolicy',
    },
  })
