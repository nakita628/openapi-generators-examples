import { Elysia, t } from 'elysia'
import { ActionGetebsencryptionbydefaultModel } from './model'

export const actionGetebsencryptionbydefault = new Elysia()
  .get('/#Action=GetEbsEncryptionByDefault', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetebsencryptionbydefaultModel.GET_GetEbsEncryptionByDefaultQuery,
    headers: ActionGetebsencryptionbydefaultModel.GET_GetEbsEncryptionByDefaultHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Describes whether EBS encryption by default is enabled for your account in the current Region.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSEncryption.html">Amazon EBS encryption</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p>',
      operationId: 'GET_GetEbsEncryptionByDefault',
    },
  })
  .post('/#Action=GetEbsEncryptionByDefault', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetebsencryptionbydefaultModel.POST_GetEbsEncryptionByDefaultQuery,
    headers: ActionGetebsencryptionbydefaultModel.POST_GetEbsEncryptionByDefaultHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Describes whether EBS encryption by default is enabled for your account in the current Region.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSEncryption.html">Amazon EBS encryption</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p>',
      operationId: 'POST_GetEbsEncryptionByDefault',
    },
  })
