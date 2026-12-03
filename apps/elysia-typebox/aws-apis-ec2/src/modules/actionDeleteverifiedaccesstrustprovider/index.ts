import { Elysia, t } from 'elysia'
import { ActionDeleteverifiedaccesstrustproviderModel } from './model'

export const actionDeleteverifiedaccesstrustprovider = new Elysia()
  .get('/#Action=DeleteVerifiedAccessTrustProvider', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteverifiedaccesstrustproviderModel.GET_DeleteVerifiedAccessTrustProviderQuery,
    headers:
      ActionDeleteverifiedaccesstrustproviderModel.GET_DeleteVerifiedAccessTrustProviderHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Delete an Amazon Web Services Verified Access trust provider.',
      operationId: 'GET_DeleteVerifiedAccessTrustProvider',
    },
  })
  .post('/#Action=DeleteVerifiedAccessTrustProvider', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteverifiedaccesstrustproviderModel.POST_DeleteVerifiedAccessTrustProviderQuery,
    headers:
      ActionDeleteverifiedaccesstrustproviderModel.POST_DeleteVerifiedAccessTrustProviderHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Delete an Amazon Web Services Verified Access trust provider.',
      operationId: 'POST_DeleteVerifiedAccessTrustProvider',
    },
  })
