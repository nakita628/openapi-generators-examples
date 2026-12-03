import { Elysia, t } from 'elysia'
import { ActionUpdatesigningcertificateModel } from './model'

export const actionUpdatesigningcertificate = new Elysia()
  .get('/#Action=UpdateSigningCertificate', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionUpdatesigningcertificateModel.GET_UpdateSigningCertificateQuery,
    headers: ActionUpdatesigningcertificateModel.GET_UpdateSigningCertificateHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>Changes the status of the specified user signing certificate from active to disabled, or vice versa. This operation can be used to disable an IAM user's signing certificate as part of a certificate rotation work flow.</p> <p>If the <code>UserName</code> field is not specified, the user name is determined implicitly based on the Amazon Web Services access key ID used to sign the request. This operation works for access keys under the Amazon Web Services account. Consequently, you can use this operation to manage Amazon Web Services account root user credentials even if the Amazon Web Services account has no associated users.</p>",
      operationId: 'GET_UpdateSigningCertificate',
    },
  })
  .post('/#Action=UpdateSigningCertificate', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionUpdatesigningcertificateModel.POST_UpdateSigningCertificateQuery,
    headers: ActionUpdatesigningcertificateModel.POST_UpdateSigningCertificateHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>Changes the status of the specified user signing certificate from active to disabled, or vice versa. This operation can be used to disable an IAM user's signing certificate as part of a certificate rotation work flow.</p> <p>If the <code>UserName</code> field is not specified, the user name is determined implicitly based on the Amazon Web Services access key ID used to sign the request. This operation works for access keys under the Amazon Web Services account. Consequently, you can use this operation to manage Amazon Web Services account root user credentials even if the Amazon Web Services account has no associated users.</p>",
      operationId: 'POST_UpdateSigningCertificate',
    },
  })
