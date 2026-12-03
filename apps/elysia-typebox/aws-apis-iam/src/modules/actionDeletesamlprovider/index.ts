import { Elysia, t } from 'elysia'
import { ActionDeletesamlproviderModel } from './model'

export const actionDeletesamlprovider = new Elysia()
  .get('/#Action=DeleteSAMLProvider', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletesamlproviderModel.GET_DeleteSAMLProviderQuery,
    headers: ActionDeletesamlproviderModel.GET_DeleteSAMLProviderHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes a SAML provider resource in IAM.</p> <p>Deleting the provider resource from IAM does not update any roles that reference the SAML provider resource\'s ARN as a principal in their trust policies. Any attempt to assume a role that references a non-existent provider resource ARN fails.</p> <note> <p> This operation requires <a href="https://docs.aws.amazon.com/general/latest/gr/signature-version-4.html">Signature Version 4</a>.</p> </note>',
      operationId: 'GET_DeleteSAMLProvider',
    },
  })
  .post('/#Action=DeleteSAMLProvider', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletesamlproviderModel.POST_DeleteSAMLProviderQuery,
    headers: ActionDeletesamlproviderModel.POST_DeleteSAMLProviderHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes a SAML provider resource in IAM.</p> <p>Deleting the provider resource from IAM does not update any roles that reference the SAML provider resource\'s ARN as a principal in their trust policies. Any attempt to assume a role that references a non-existent provider resource ARN fails.</p> <note> <p> This operation requires <a href="https://docs.aws.amazon.com/general/latest/gr/signature-version-4.html">Signature Version 4</a>.</p> </note>',
      operationId: 'POST_DeleteSAMLProvider',
    },
  })
