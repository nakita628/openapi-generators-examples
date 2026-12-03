import { Elysia, t } from 'elysia'
import { ActionListservercertificatesModel } from './model'

export const actionListservercertificates = new Elysia()
  .get('/#Action=ListServerCertificates', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListservercertificatesModel.GET_ListServerCertificatesQuery,
    headers: ActionListservercertificatesModel.GET_ListServerCertificatesHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Lists the server certificates stored in IAM that have the specified path prefix. If none exist, the operation returns an empty list.</p> <p> You can paginate the results using the <code>MaxItems</code> and <code>Marker</code> parameters.</p> <p>For more information about working with server certificates, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_server-certs.html">Working with server certificates</a> in the <i>IAM User Guide</i>. This topic also includes a list of Amazon Web Services services that can use the server certificates that you manage with IAM.</p> <note> <p>IAM resource-listing operations return a subset of the available attributes for the resource. For example, this operation does not return tags, even though they are an attribute of the returned object. To view all of the information for a servercertificate, see <a>GetServerCertificate</a>.</p> </note>',
      operationId: 'GET_ListServerCertificates',
    },
  })
  .post('/#Action=ListServerCertificates', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListservercertificatesModel.POST_ListServerCertificatesQuery,
    headers: ActionListservercertificatesModel.POST_ListServerCertificatesHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Lists the server certificates stored in IAM that have the specified path prefix. If none exist, the operation returns an empty list.</p> <p> You can paginate the results using the <code>MaxItems</code> and <code>Marker</code> parameters.</p> <p>For more information about working with server certificates, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_server-certs.html">Working with server certificates</a> in the <i>IAM User Guide</i>. This topic also includes a list of Amazon Web Services services that can use the server certificates that you manage with IAM.</p> <note> <p>IAM resource-listing operations return a subset of the available attributes for the resource. For example, this operation does not return tags, even though they are an attribute of the returned object. To view all of the information for a servercertificate, see <a>GetServerCertificate</a>.</p> </note>',
      operationId: 'POST_ListServerCertificates',
    },
  })
