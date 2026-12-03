import { Elysia, t } from 'elysia'
import { ActionListservercertificatetagsModel } from './model'

export const actionListservercertificatetags = new Elysia()
  .get('/#Action=ListServerCertificateTags', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListservercertificatetagsModel.GET_ListServerCertificateTagsQuery,
    headers: ActionListservercertificatetagsModel.GET_ListServerCertificateTagsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Lists the tags that are attached to the specified IAM server certificate. The returned list of tags is sorted by tag key. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.</p> <note> <p>For certificates in a Region supported by Certificate Manager (ACM), we recommend that you don\'t use IAM server certificates. Instead, use ACM to provision, manage, and deploy your server certificates. For more information about IAM server certificates, <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_server-certs.html">Working with server certificates</a> in the <i>IAM User Guide</i>.</p> </note>',
      operationId: 'GET_ListServerCertificateTags',
    },
  })
  .post('/#Action=ListServerCertificateTags', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListservercertificatetagsModel.POST_ListServerCertificateTagsQuery,
    headers: ActionListservercertificatetagsModel.POST_ListServerCertificateTagsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Lists the tags that are attached to the specified IAM server certificate. The returned list of tags is sorted by tag key. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.</p> <note> <p>For certificates in a Region supported by Certificate Manager (ACM), we recommend that you don\'t use IAM server certificates. Instead, use ACM to provision, manage, and deploy your server certificates. For more information about IAM server certificates, <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_server-certs.html">Working with server certificates</a> in the <i>IAM User Guide</i>.</p> </note>',
      operationId: 'POST_ListServerCertificateTags',
    },
  })
