import { Elysia, t } from 'elysia'
import { ActionModifyebsdefaultkmskeyidModel } from './model'

export const actionModifyebsdefaultkmskeyid = new Elysia()
  .get('/#Action=ModifyEbsDefaultKmsKeyId', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyebsdefaultkmskeyidModel.GET_ModifyEbsDefaultKmsKeyIdQuery,
    headers: ActionModifyebsdefaultkmskeyidModel.GET_ModifyEbsDefaultKmsKeyIdHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Changes the default KMS key for EBS encryption by default for your account in this Region.</p> <p>Amazon Web Services creates a unique Amazon Web Services managed KMS key in each Region for use with encryption by default. If you change the default KMS key to a symmetric customer managed KMS key, it is used instead of the Amazon Web Services managed KMS key. To reset the default KMS key to the Amazon Web Services managed KMS key for EBS, use <a>ResetEbsDefaultKmsKeyId</a>. Amazon EBS does not support asymmetric KMS keys.</p> <p>If you delete or disable the customer managed KMS key that you specified for use with encryption by default, your instances will fail to launch.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSEncryption.html">Amazon EBS encryption</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p>',
      operationId: 'GET_ModifyEbsDefaultKmsKeyId',
    },
  })
  .post('/#Action=ModifyEbsDefaultKmsKeyId', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyebsdefaultkmskeyidModel.POST_ModifyEbsDefaultKmsKeyIdQuery,
    headers: ActionModifyebsdefaultkmskeyidModel.POST_ModifyEbsDefaultKmsKeyIdHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Changes the default KMS key for EBS encryption by default for your account in this Region.</p> <p>Amazon Web Services creates a unique Amazon Web Services managed KMS key in each Region for use with encryption by default. If you change the default KMS key to a symmetric customer managed KMS key, it is used instead of the Amazon Web Services managed KMS key. To reset the default KMS key to the Amazon Web Services managed KMS key for EBS, use <a>ResetEbsDefaultKmsKeyId</a>. Amazon EBS does not support asymmetric KMS keys.</p> <p>If you delete or disable the customer managed KMS key that you specified for use with encryption by default, your instances will fail to launch.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSEncryption.html">Amazon EBS encryption</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p>',
      operationId: 'POST_ModifyEbsDefaultKmsKeyId',
    },
  })
