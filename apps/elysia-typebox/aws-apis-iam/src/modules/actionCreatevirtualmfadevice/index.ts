import { Elysia, t } from 'elysia'
import { TagSchema, TagKeyTypeSchema, TagValueTypeSchema } from '../../components/schemas'
import { ActionCreatevirtualmfadeviceModel } from './model'

export const actionCreatevirtualmfadevice = new Elysia()
  .model({ Tag: TagSchema, TagKeyType: TagKeyTypeSchema, TagValueType: TagValueTypeSchema })
  .get('/#Action=CreateVirtualMFADevice', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatevirtualmfadeviceModel.GET_CreateVirtualMFADeviceQuery,
    headers: ActionCreatevirtualmfadeviceModel.GET_CreateVirtualMFADeviceHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a new virtual MFA device for the Amazon Web Services account. After creating the virtual MFA, use <a>EnableMFADevice</a> to attach the MFA device to an IAM user. For more information about creating and working with virtual MFA devices, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_VirtualMFA.html">Using a virtual MFA device</a> in the <i>IAM User Guide</i>.</p> <p>For information about the maximum number of MFA devices you can create, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_iam-quotas.html">IAM and STS quotas</a> in the <i>IAM User Guide</i>.</p> <important> <p>The seed information contained in the QR code and the Base32 string should be treated like any other secret access information. In other words, protect the seed information as you would your Amazon Web Services access keys or your passwords. After you provision your virtual device, you should ensure that the information is destroyed following secure procedures.</p> </important>',
      operationId: 'GET_CreateVirtualMFADevice',
    },
  })
  .post('/#Action=CreateVirtualMFADevice', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatevirtualmfadeviceModel.POST_CreateVirtualMFADeviceQuery,
    headers: ActionCreatevirtualmfadeviceModel.POST_CreateVirtualMFADeviceHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a new virtual MFA device for the Amazon Web Services account. After creating the virtual MFA, use <a>EnableMFADevice</a> to attach the MFA device to an IAM user. For more information about creating and working with virtual MFA devices, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_VirtualMFA.html">Using a virtual MFA device</a> in the <i>IAM User Guide</i>.</p> <p>For information about the maximum number of MFA devices you can create, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_iam-quotas.html">IAM and STS quotas</a> in the <i>IAM User Guide</i>.</p> <important> <p>The seed information contained in the QR code and the Base32 string should be treated like any other secret access information. In other words, protect the seed information as you would your Amazon Web Services access keys or your passwords. After you provision your virtual device, you should ensure that the information is destroyed following secure procedures.</p> </important>',
      operationId: 'POST_CreateVirtualMFADevice',
    },
  })
