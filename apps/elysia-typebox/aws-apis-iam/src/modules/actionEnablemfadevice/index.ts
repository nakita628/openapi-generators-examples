import { Elysia, t } from 'elysia'
import { ActionEnablemfadeviceModel } from './model'

export const actionEnablemfadevice = new Elysia()
  .get('/#Action=EnableMFADevice', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionEnablemfadeviceModel.GET_EnableMFADeviceQuery,
    headers: ActionEnablemfadeviceModel.GET_EnableMFADeviceHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
      486: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Enables the specified MFA device and associates it with the specified IAM user. When enabled, the MFA device is required for every subsequent login by the IAM user associated with the device.',
      operationId: 'GET_EnableMFADevice',
    },
  })
  .post('/#Action=EnableMFADevice', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionEnablemfadeviceModel.POST_EnableMFADeviceQuery,
    headers: ActionEnablemfadeviceModel.POST_EnableMFADeviceHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
      486: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Enables the specified MFA device and associates it with the specified IAM user. When enabled, the MFA device is required for every subsequent login by the IAM user associated with the device.',
      operationId: 'POST_EnableMFADevice',
    },
  })
