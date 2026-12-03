import { Elysia, t } from 'elysia'
import { ActionGetsamlproviderModel } from './model'

export const actionGetsamlprovider = new Elysia()
  .get('/#Action=GetSAMLProvider', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetsamlproviderModel.GET_GetSAMLProviderQuery,
    headers: ActionGetsamlproviderModel.GET_GetSAMLProviderHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns the SAML provider metadocument that was uploaded when the IAM SAML provider resource object was created or updated.</p> <note> <p>This operation requires <a href="https://docs.aws.amazon.com/general/latest/gr/signature-version-4.html">Signature Version 4</a>.</p> </note>',
      operationId: 'GET_GetSAMLProvider',
    },
  })
  .post('/#Action=GetSAMLProvider', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetsamlproviderModel.POST_GetSAMLProviderQuery,
    headers: ActionGetsamlproviderModel.POST_GetSAMLProviderHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns the SAML provider metadocument that was uploaded when the IAM SAML provider resource object was created or updated.</p> <note> <p>This operation requires <a href="https://docs.aws.amazon.com/general/latest/gr/signature-version-4.html">Signature Version 4</a>.</p> </note>',
      operationId: 'POST_GetSAMLProvider',
    },
  })
