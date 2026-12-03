import { Elysia, t } from 'elysia'
import { ActionGetservercertificateModel } from './model'

export const actionGetservercertificate = new Elysia()
  .get('/#Action=GetServerCertificate', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetservercertificateModel.GET_GetServerCertificateQuery,
    headers: ActionGetservercertificateModel.GET_GetServerCertificateHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Retrieves information about the specified server certificate stored in IAM.</p> <p>For more information about working with server certificates, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_server-certs.html">Working with server certificates</a> in the <i>IAM User Guide</i>. This topic includes a list of Amazon Web Services services that can use the server certificates that you manage with IAM.</p>',
      operationId: 'GET_GetServerCertificate',
    },
  })
  .post('/#Action=GetServerCertificate', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetservercertificateModel.POST_GetServerCertificateQuery,
    headers: ActionGetservercertificateModel.POST_GetServerCertificateHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Retrieves information about the specified server certificate stored in IAM.</p> <p>For more information about working with server certificates, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_server-certs.html">Working with server certificates</a> in the <i>IAM User Guide</i>. This topic includes a list of Amazon Web Services services that can use the server certificates that you manage with IAM.</p>',
      operationId: 'POST_GetServerCertificate',
    },
  })
