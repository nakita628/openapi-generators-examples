import { Elysia, t } from 'elysia'
import { ActionDeletesigningcertificateModel } from './model'

export const actionDeletesigningcertificate = new Elysia()
  .get('/#Action=DeleteSigningCertificate', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletesigningcertificateModel.GET_DeleteSigningCertificateQuery,
    headers: ActionDeletesigningcertificateModel.GET_DeleteSigningCertificateHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes a signing certificate associated with the specified IAM user.</p> <p>If you do not specify a user name, IAM determines the user name implicitly based on the Amazon Web Services access key ID signing the request. This operation works for access keys under the Amazon Web Services account. Consequently, you can use this operation to manage Amazon Web Services account root user credentials even if the Amazon Web Services account has no associated IAM users.</p>',
      operationId: 'GET_DeleteSigningCertificate',
    },
  })
  .post('/#Action=DeleteSigningCertificate', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletesigningcertificateModel.POST_DeleteSigningCertificateQuery,
    headers: ActionDeletesigningcertificateModel.POST_DeleteSigningCertificateHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes a signing certificate associated with the specified IAM user.</p> <p>If you do not specify a user name, IAM determines the user name implicitly based on the Amazon Web Services access key ID signing the request. This operation works for access keys under the Amazon Web Services account. Consequently, you can use this operation to manage Amazon Web Services account root user credentials even if the Amazon Web Services account has no associated IAM users.</p>',
      operationId: 'POST_DeleteSigningCertificate',
    },
  })
