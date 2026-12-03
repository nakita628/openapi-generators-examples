import { Elysia, t } from 'elysia'
import { ActionGetebsdefaultkmskeyidModel } from './model'

export const actionGetebsdefaultkmskeyid = new Elysia()
  .get('/#Action=GetEbsDefaultKmsKeyId', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetebsdefaultkmskeyidModel.GET_GetEbsDefaultKmsKeyIdQuery,
    headers: ActionGetebsdefaultkmskeyidModel.GET_GetEbsDefaultKmsKeyIdHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Describes the default KMS key for EBS encryption by default for your account in this Region. You can change the default KMS key for encryption by default using <a>ModifyEbsDefaultKmsKeyId</a> or <a>ResetEbsDefaultKmsKeyId</a>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSEncryption.html">Amazon EBS encryption</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p>',
      operationId: 'GET_GetEbsDefaultKmsKeyId',
    },
  })
  .post('/#Action=GetEbsDefaultKmsKeyId', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetebsdefaultkmskeyidModel.POST_GetEbsDefaultKmsKeyIdQuery,
    headers: ActionGetebsdefaultkmskeyidModel.POST_GetEbsDefaultKmsKeyIdHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Describes the default KMS key for EBS encryption by default for your account in this Region. You can change the default KMS key for encryption by default using <a>ModifyEbsDefaultKmsKeyId</a> or <a>ResetEbsDefaultKmsKeyId</a>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSEncryption.html">Amazon EBS encryption</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p>',
      operationId: 'POST_GetEbsDefaultKmsKeyId',
    },
  })
