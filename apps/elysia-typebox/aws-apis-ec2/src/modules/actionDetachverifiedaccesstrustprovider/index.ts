import { Elysia, t } from 'elysia'
import { ActionDetachverifiedaccesstrustproviderModel } from './model'

export const actionDetachverifiedaccesstrustprovider = new Elysia()
  .get('/#Action=DetachVerifiedAccessTrustProvider', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDetachverifiedaccesstrustproviderModel.GET_DetachVerifiedAccessTrustProviderQuery,
    headers:
      ActionDetachverifiedaccesstrustproviderModel.GET_DetachVerifiedAccessTrustProviderHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Detach a trust provider from an Amazon Web Services Verified Access instance.',
      operationId: 'GET_DetachVerifiedAccessTrustProvider',
    },
  })
  .post('/#Action=DetachVerifiedAccessTrustProvider', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDetachverifiedaccesstrustproviderModel.POST_DetachVerifiedAccessTrustProviderQuery,
    headers:
      ActionDetachverifiedaccesstrustproviderModel.POST_DetachVerifiedAccessTrustProviderHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Detach a trust provider from an Amazon Web Services Verified Access instance.',
      operationId: 'POST_DetachVerifiedAccessTrustProvider',
    },
  })
