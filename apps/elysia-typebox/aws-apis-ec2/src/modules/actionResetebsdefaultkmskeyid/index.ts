import { Elysia, t } from 'elysia'
import { ActionResetebsdefaultkmskeyidModel } from './model'

export const actionResetebsdefaultkmskeyid = new Elysia()
  .get('/#Action=ResetEbsDefaultKmsKeyId', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionResetebsdefaultkmskeyidModel.GET_ResetEbsDefaultKmsKeyIdQuery,
    headers: ActionResetebsdefaultkmskeyidModel.GET_ResetEbsDefaultKmsKeyIdHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Resets the default KMS key for EBS encryption for your account in this Region to the Amazon Web Services managed KMS key for EBS.</p> <p>After resetting the default KMS key to the Amazon Web Services managed KMS key, you can continue to encrypt by a customer managed KMS key by specifying it when you create the volume. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSEncryption.html">Amazon EBS encryption</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p>',
      operationId: 'GET_ResetEbsDefaultKmsKeyId',
    },
  })
  .post('/#Action=ResetEbsDefaultKmsKeyId', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionResetebsdefaultkmskeyidModel.POST_ResetEbsDefaultKmsKeyIdQuery,
    headers: ActionResetebsdefaultkmskeyidModel.POST_ResetEbsDefaultKmsKeyIdHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Resets the default KMS key for EBS encryption for your account in this Region to the Amazon Web Services managed KMS key for EBS.</p> <p>After resetting the default KMS key to the Amazon Web Services managed KMS key, you can continue to encrypt by a customer managed KMS key by specifying it when you create the volume. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSEncryption.html">Amazon EBS encryption</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p>',
      operationId: 'POST_ResetEbsDefaultKmsKeyId',
    },
  })
