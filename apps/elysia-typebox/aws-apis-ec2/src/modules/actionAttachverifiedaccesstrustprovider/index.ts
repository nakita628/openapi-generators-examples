import { Elysia, t } from 'elysia'
import { ActionAttachverifiedaccesstrustproviderModel } from './model'

export const actionAttachverifiedaccesstrustprovider = new Elysia()
  .get('/#Action=AttachVerifiedAccessTrustProvider', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionAttachverifiedaccesstrustproviderModel.GET_AttachVerifiedAccessTrustProviderQuery,
    headers:
      ActionAttachverifiedaccesstrustproviderModel.GET_AttachVerifiedAccessTrustProviderHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'A trust provider is a third-party entity that creates, maintains, and manages identity information for users and devices. One or more trust providers can be attached to an Amazon Web Services Verified Access instance.',
      operationId: 'GET_AttachVerifiedAccessTrustProvider',
    },
  })
  .post('/#Action=AttachVerifiedAccessTrustProvider', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionAttachverifiedaccesstrustproviderModel.POST_AttachVerifiedAccessTrustProviderQuery,
    headers:
      ActionAttachverifiedaccesstrustproviderModel.POST_AttachVerifiedAccessTrustProviderHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'A trust provider is a third-party entity that creates, maintains, and manages identity information for users and devices. One or more trust providers can be attached to an Amazon Web Services Verified Access instance.',
      operationId: 'POST_AttachVerifiedAccessTrustProvider',
    },
  })
