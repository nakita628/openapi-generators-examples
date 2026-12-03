import { Elysia, t } from 'elysia'
import { ActionUpdatesamlproviderModel } from './model'

export const actionUpdatesamlprovider = new Elysia()
  .get('/#Action=UpdateSAMLProvider', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionUpdatesamlproviderModel.GET_UpdateSAMLProviderQuery,
    headers: ActionUpdatesamlproviderModel.GET_UpdateSAMLProviderHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Updates the metadata document for an existing SAML provider resource object.</p> <note> <p>This operation requires <a href="https://docs.aws.amazon.com/general/latest/gr/signature-version-4.html">Signature Version 4</a>.</p> </note>',
      operationId: 'GET_UpdateSAMLProvider',
    },
  })
  .post('/#Action=UpdateSAMLProvider', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionUpdatesamlproviderModel.POST_UpdateSAMLProviderQuery,
    headers: ActionUpdatesamlproviderModel.POST_UpdateSAMLProviderHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Updates the metadata document for an existing SAML provider resource object.</p> <note> <p>This operation requires <a href="https://docs.aws.amazon.com/general/latest/gr/signature-version-4.html">Signature Version 4</a>.</p> </note>',
      operationId: 'POST_UpdateSAMLProvider',
    },
  })
