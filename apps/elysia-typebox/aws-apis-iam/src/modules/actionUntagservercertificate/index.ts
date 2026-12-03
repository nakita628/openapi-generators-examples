import { Elysia, t } from 'elysia'
import { ActionUntagservercertificateModel } from './model'

export const actionUntagservercertificate = new Elysia()
  .get('/#Action=UntagServerCertificate', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionUntagservercertificateModel.GET_UntagServerCertificateQuery,
    headers: ActionUntagservercertificateModel.GET_UntagServerCertificateHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Removes the specified tags from the IAM server certificate. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.</p> <note> <p>For certificates in a Region supported by Certificate Manager (ACM), we recommend that you don\'t use IAM server certificates. Instead, use ACM to provision, manage, and deploy your server certificates. For more information about IAM server certificates, <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_server-certs.html">Working with server certificates</a> in the <i>IAM User Guide</i>.</p> </note>',
      operationId: 'GET_UntagServerCertificate',
    },
  })
  .post('/#Action=UntagServerCertificate', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionUntagservercertificateModel.POST_UntagServerCertificateQuery,
    headers: ActionUntagservercertificateModel.POST_UntagServerCertificateHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Removes the specified tags from the IAM server certificate. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.</p> <note> <p>For certificates in a Region supported by Certificate Manager (ACM), we recommend that you don\'t use IAM server certificates. Instead, use ACM to provision, manage, and deploy your server certificates. For more information about IAM server certificates, <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_server-certs.html">Working with server certificates</a> in the <i>IAM User Guide</i>.</p> </note>',
      operationId: 'POST_UntagServerCertificate',
    },
  })
