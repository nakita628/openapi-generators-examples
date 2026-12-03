import { Elysia, t } from 'elysia'
import { StringSchema } from '../../components/schemas'
import { ActionModifyverifiedaccesstrustproviderModel } from './model'

export const actionModifyverifiedaccesstrustprovider = new Elysia()
  .model({ String: StringSchema })
  .get('/#Action=ModifyVerifiedAccessTrustProvider', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyverifiedaccesstrustproviderModel.GET_ModifyVerifiedAccessTrustProviderQuery,
    headers:
      ActionModifyverifiedaccesstrustproviderModel.GET_ModifyVerifiedAccessTrustProviderHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Modifies the configuration of the specified Amazon Web Services Verified Access trust provider.',
      operationId: 'GET_ModifyVerifiedAccessTrustProvider',
    },
  })
  .post('/#Action=ModifyVerifiedAccessTrustProvider', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyverifiedaccesstrustproviderModel.POST_ModifyVerifiedAccessTrustProviderQuery,
    headers:
      ActionModifyverifiedaccesstrustproviderModel.POST_ModifyVerifiedAccessTrustProviderHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Modifies the configuration of the specified Amazon Web Services Verified Access trust provider.',
      operationId: 'POST_ModifyVerifiedAccessTrustProvider',
    },
  })
