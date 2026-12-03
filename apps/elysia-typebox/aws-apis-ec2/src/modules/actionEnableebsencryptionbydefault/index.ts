import { Elysia, t } from 'elysia'
import { ActionEnableebsencryptionbydefaultModel } from './model'

export const actionEnableebsencryptionbydefault = new Elysia()
  .get('/#Action=EnableEbsEncryptionByDefault', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionEnableebsencryptionbydefaultModel.GET_EnableEbsEncryptionByDefaultQuery,
    headers: ActionEnableebsencryptionbydefaultModel.GET_EnableEbsEncryptionByDefaultHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Enables EBS encryption by default for your account in the current Region.</p> <p>After you enable encryption by default, the EBS volumes that you create are always encrypted, either using the default KMS key or the KMS key that you specified when you created each volume. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSEncryption.html">Amazon EBS encryption</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> <p>You can specify the default KMS key for encryption by default using <a>ModifyEbsDefaultKmsKeyId</a> or <a>ResetEbsDefaultKmsKeyId</a>.</p> <p>Enabling encryption by default has no effect on the encryption status of your existing volumes.</p> <p>After you enable encryption by default, you can no longer launch instances using instance types that do not support encryption. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSEncryption.html#EBSEncryption_supported_instances">Supported instance types</a>.</p>',
      operationId: 'GET_EnableEbsEncryptionByDefault',
    },
  })
  .post('/#Action=EnableEbsEncryptionByDefault', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionEnableebsencryptionbydefaultModel.POST_EnableEbsEncryptionByDefaultQuery,
    headers: ActionEnableebsencryptionbydefaultModel.POST_EnableEbsEncryptionByDefaultHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Enables EBS encryption by default for your account in the current Region.</p> <p>After you enable encryption by default, the EBS volumes that you create are always encrypted, either using the default KMS key or the KMS key that you specified when you created each volume. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSEncryption.html">Amazon EBS encryption</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p> <p>You can specify the default KMS key for encryption by default using <a>ModifyEbsDefaultKmsKeyId</a> or <a>ResetEbsDefaultKmsKeyId</a>.</p> <p>Enabling encryption by default has no effect on the encryption status of your existing volumes.</p> <p>After you enable encryption by default, you can no longer launch instances using instance types that do not support encryption. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EBSEncryption.html#EBSEncryption_supported_instances">Supported instance types</a>.</p>',
      operationId: 'POST_EnableEbsEncryptionByDefault',
    },
  })
