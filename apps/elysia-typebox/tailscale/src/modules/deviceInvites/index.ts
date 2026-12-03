import { Elysia, t } from 'elysia'
import { DeviceInviteSchema, ErrorSchema } from '../../components/schemas'
import { DeviceInvitesModel } from './model'

export const deviceInvites = new Elysia()
  .model({ DeviceInvite: DeviceInviteSchema, Error: ErrorSchema })
  .get('/device-invites/:deviceInviteId', ({ params }) => { throw new Error('Not implemented') }, {
    params: DeviceInvitesModel.getDeviceInviteParams,
    response: { 200: 'DeviceInvite', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['DeviceInvites'],
      summary: 'Get a device invite',
      description: 'Retrieve a specific device invite.\n\nOAuth Scope: `device_invites:read`.\n',
      operationId: 'getDeviceInvite',
    },
  })
  .delete('/device-invites/:deviceInviteId', ({ params }) => { throw new Error('Not implemented') }, {
    params: DeviceInvitesModel.deleteDeviceInviteParams,
    response: { 200: t.Void(), 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['DeviceInvites'],
      summary: 'Delete a device invite',
      description: 'Delete a specific device invite.\n\nOAuth Scope: `device_invites`.\n',
      operationId: 'deleteDeviceInvite',
    },
  })
  .post('/device-invites/:deviceInviteId/resend', ({ params }) => { throw new Error('Not implemented') }, {
    params: DeviceInvitesModel.resendDeviceInviteParams,
    response: { 200: t.Void(), 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['DeviceInvites'],
      summary: 'Resend a device invite',
      description:
        'Resend a device invite by email. You can only use this if the specified invite\nwas originally created with an email specified.\nRefer to [creating device invites for a device](#tag/deviceinvites/post/device/{deviceId}/device-invites).\n\nNote: Invite resends are rate limited to one per minute.\n\nNote that device invites cannot be resent using an API access token generated from an OAuth client as the shared device is scoped to a user.\n',
      operationId: 'resendDeviceInvite',
    },
  })
  .post('/device-invites/-/accept', ({ body }) => { throw new Error('Not implemented') }, {
    body: DeviceInvitesModel.acceptDeviceInviteBody,
    response: { 200: DeviceInvitesModel.acceptDeviceInviteResponse200, 400: 'Error', 500: 'Error' },
    detail: {
      tags: ['DeviceInvites'],
      summary: 'Accept a device invite',
      description:
        "Accepts the invitation to share a device into the requesting user's tailnet.\n\nNote that device invites cannot be accepted using an API access token generated from an OAuth client as the shared device is scoped to a user.\n",
      operationId: 'acceptDeviceInvite',
    },
  })
