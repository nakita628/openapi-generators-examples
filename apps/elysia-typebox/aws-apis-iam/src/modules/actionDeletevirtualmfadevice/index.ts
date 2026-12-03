import { Elysia, t } from 'elysia'
import { ActionDeletevirtualmfadeviceModel } from './model'

export const actionDeletevirtualmfadevice = new Elysia()
  .get('/#Action=DeleteVirtualMFADevice', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletevirtualmfadeviceModel.GET_DeleteVirtualMFADeviceQuery,
    headers: ActionDeletevirtualmfadeviceModel.GET_DeleteVirtualMFADeviceHeaders,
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
        "<p>Deletes a virtual MFA device.</p> <note> <p> You must deactivate a user's virtual MFA device before you can delete it. For information about deactivating MFA devices, see <a>DeactivateMFADevice</a>. </p> </note>",
      operationId: 'GET_DeleteVirtualMFADevice',
    },
  })
  .post('/#Action=DeleteVirtualMFADevice', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletevirtualmfadeviceModel.POST_DeleteVirtualMFADeviceQuery,
    headers: ActionDeletevirtualmfadeviceModel.POST_DeleteVirtualMFADeviceHeaders,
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
        "<p>Deletes a virtual MFA device.</p> <note> <p> You must deactivate a user's virtual MFA device before you can delete it. For information about deactivating MFA devices, see <a>DeactivateMFADevice</a>. </p> </note>",
      operationId: 'POST_DeleteVirtualMFADevice',
    },
  })
