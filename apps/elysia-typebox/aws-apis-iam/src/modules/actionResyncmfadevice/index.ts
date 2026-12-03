import { Elysia, t } from 'elysia'
import { ActionResyncmfadeviceModel } from './model'

export const actionResyncmfadevice = new Elysia()
  .get('/#Action=ResyncMFADevice', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionResyncmfadeviceModel.GET_ResyncMFADeviceQuery,
    headers: ActionResyncmfadeviceModel.GET_ResyncMFADeviceHeaders,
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
        '<p>Synchronizes the specified MFA device with its IAM resource object on the Amazon Web Services servers.</p> <p>For more information about creating and working with virtual MFA devices, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_VirtualMFA.html">Using a virtual MFA device</a> in the <i>IAM User Guide</i>.</p>',
      operationId: 'GET_ResyncMFADevice',
    },
  })
  .post('/#Action=ResyncMFADevice', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionResyncmfadeviceModel.POST_ResyncMFADeviceQuery,
    headers: ActionResyncmfadeviceModel.POST_ResyncMFADeviceHeaders,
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
        '<p>Synchronizes the specified MFA device with its IAM resource object on the Amazon Web Services servers.</p> <p>For more information about creating and working with virtual MFA devices, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_VirtualMFA.html">Using a virtual MFA device</a> in the <i>IAM User Guide</i>.</p>',
      operationId: 'POST_ResyncMFADevice',
    },
  })
