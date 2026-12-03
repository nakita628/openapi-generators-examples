import { Elysia, t } from 'elysia'
import { ActionGetmfadeviceModel } from './model'

export const actionGetmfadevice = new Elysia()
  .get('/#Action=GetMFADevice', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetmfadeviceModel.GET_GetMFADeviceQuery,
    headers: ActionGetmfadeviceModel.GET_GetMFADeviceHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description: 'Retrieves information about an MFA device for a specified user.',
      operationId: 'GET_GetMFADevice',
    },
  })
  .post('/#Action=GetMFADevice', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetmfadeviceModel.POST_GetMFADeviceQuery,
    headers: ActionGetmfadeviceModel.POST_GetMFADeviceHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description: 'Retrieves information about an MFA device for a specified user.',
      operationId: 'POST_GetMFADevice',
    },
  })
