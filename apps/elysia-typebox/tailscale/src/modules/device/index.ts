import { Elysia, t } from 'elysia'
import {
  DeviceSchema,
  DeviceInviteSchema,
  DevicePostureAttributesSchema,
  DeviceRoutesSchema,
  ErrorSchema,
} from '../../components/schemas'
import { DeviceModel } from './model'

export const device = new Elysia()
  .model({
    Device: DeviceSchema,
    DeviceInvite: DeviceInviteSchema,
    DevicePostureAttributes: DevicePostureAttributesSchema,
    DeviceRoutes: DeviceRoutesSchema,
    Error: ErrorSchema,
  })
  .get('/device/:deviceId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DeviceModel.getDeviceParams,
    query: DeviceModel.getDeviceQuery,
    response: { 200: 'Device', 400: 'Error', 404: 'Error', 500: 'Error', 504: 'Error' },
    detail: {
      tags: ['Devices'],
      summary: 'Get a device',
      description:
        'Retrieve the details for the specified device.\n\nOAuth Scope: `devices:core:read`.\n',
      operationId: 'getDevice',
    },
  })
  .delete('/device/:deviceId', ({ params }) => { throw new Error('Not implemented') }, {
    params: DeviceModel.deleteDeviceParams,
    response: { 200: t.Void(), 400: 'Error', 500: 'Error', 501: 'Error', 504: 'Error' },
    detail: {
      tags: ['Devices'],
      summary: 'Delete a device',
      description:
        "Deletes the device from its tailnet.\nThe device must belong to the requesting user's tailnet.\nDeleting devices shared with the tailnet is not supported.\n\nOAuth Scope: `devices:core`.\n",
      operationId: 'deleteDevice',
    },
  })
  .post('/device/:deviceId/expire', ({ params }) => { throw new Error('Not implemented') }, {
    params: DeviceModel.expireDeviceKeyParams,
    response: { 200: t.Void(), 404: 'Error', 500: 'Error', 504: 'Error' },
    detail: {
      tags: ['Devices'],
      summary: "Expire a device's key",
      description:
        "Mark a device's node key as expired.\nThis will require the device to re-authenticate in order to connect to the tailnet.\nThe device must belong to the requesting user's tailnet.\n\nOAuth Scope: `devices:core`.\n",
      operationId: 'expireDeviceKey',
    },
  })
  .get('/device/:deviceId/routes', ({ params }) => { throw new Error('Not implemented') }, {
    params: DeviceModel.listDeviceRoutesParams,
    response: { 200: 'DeviceRoutes', 404: 'Error', 500: 'Error', 504: 'Error' },
    detail: {
      tags: ['Devices'],
      summary: 'List device routes',
      description:
        'Retrieve the list of subnet routes that a device is advertising,\nas well as those that are enabled for it.\n\nRoutes must be both advertised and enabled for a device to act as a subnet router or exit node.\nIf a device has advertised routes, they are not exposed to traffic until they are enabled.\nConversely, if routes are enabled before they are advertised, they are not available for routing until the device in question has advertised them.\n\nLearn more about [subnet routers](/docs/features/subnet-routers) and [exit nodes](/docs/features/exit-nodes).\n\nOAuth Scope: `devices:routes:read`.\n',
      operationId: 'listDeviceRoutes',
    },
  })
  .post('/device/:deviceId/routes', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DeviceModel.setDeviceRoutesParams,
    body: DeviceModel.setDeviceRoutesBody,
    response: { 200: 'DeviceRoutes', 404: 'Error', 500: 'Error', 504: 'Error' },
    detail: {
      tags: ['Devices'],
      summary: 'Set device routes',
      description:
        "Set a device's enabled subnet routes by replacing the existing list of subnet routes with the supplied parameters.\n[Advertised routes](/docs/features/subnet-routers#advertise-subnet-routes) cannot be set through the API, since they must be set directly on the device.\n\nRoutes must be both advertised and enabled for a device to act as a subnet router or exit node.\nIf a device has advertised routes, they are not exposed to traffic until they are enabled.\nConversely, if routes are enabled before they are advertised, they are not available for routing until the device in question has advertised them.\n\nLearn more about [subnet routers](/docs/features/subnet-routers) and [exit nodes](/docs/features/exit-nodes).\n\nOAuth Scope: `devices:routes`.\n",
      operationId: 'setDeviceRoutes',
    },
  })
  .post('/device/:deviceId/authorized', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DeviceModel.authorizeDeviceParams,
    body: DeviceModel.authorizeDeviceBody,
    response: {
      200: t.Void(),
      400: 'Error',
      402: 'Error',
      404: 'Error',
      500: 'Error',
      504: 'Error',
    },
    detail: {
      tags: ['Devices'],
      summary: 'Authorize device',
      description:
        'This call marks a device as authorized or revokes its authorization for tailnets where device authorization is required,\naccording to the authorized field in the payload.\n\nOAuth Scope: `devices:core`.\n',
      operationId: 'authorizeDevice',
    },
  })
  .post('/device/:deviceId/name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DeviceModel.setDeviceNameParams,
    body: DeviceModel.setDeviceNameBody,
    response: { 200: t.Void(), 404: 'Error', 500: 'Error', 504: 'Error' },
    detail: {
      tags: ['Devices'],
      summary: 'Set device name',
      description:
        'When a device is added to a tailnet, its Tailscale [device name](https://tailscale.com/docs/concepts/machine-names) (also sometimes referred to as machine name) is generated from its OS hostname.\nThe device name is the canonical name for the device on your tailnet.\n\nDevice name changes immediately get propogated through your tailnet, so be aware that any existing [Magic DNS](https://tailscale.com/docs/features/magicdns) URLs using the old name will no longer work.\n\nOAuth Scope: `devices:core`.\n',
      operationId: 'setDeviceName',
    },
  })
  .post('/device/:deviceId/tags', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DeviceModel.setDeviceTagsParams,
    body: DeviceModel.setDeviceTagsBody,
    response: { 200: t.Void(), 400: 'Error', 500: 'Error', 504: 'Error' },
    detail: {
      tags: ['Devices'],
      summary: 'Set device tags',
      description:
        'Tags let you assign an identity to a device that is separate from human users, and use that identity as part of an ACL to restrict access.\nTags are similar to role accounts, but more flexible.\n\nTags are created in the tailnet policy file by defining the tag and an owner of the tag.\nOnce a device is tagged, the tag is the owner of that device.\nA single node can have multiple tags assigned.\n\nConsult the policy file for your tailnet in the [admin console](https://login.tailscale.com/admin/acls) for the list of tags that have been created for your tailnet.\nLearn more about [tags](https://tailscale.com/docs/features/tags).\n\nOAuth Scope: `devices:core`.\n',
      operationId: 'setDeviceTags',
    },
  })
  .post('/device/:deviceId/key', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DeviceModel.updateDeviceKeyParams,
    body: DeviceModel.updateDeviceKeyBody,
    response: { 200: t.Void(), 404: 'Error', 500: 'Error', 504: 'Error' },
    detail: {
      tags: ['Devices'],
      summary: 'Update device key',
      description:
        "When a device is added to a tailnet, its key expiry is set according to the tailnet's key expiry setting.\nIf the key is not refreshed and expires, the device can no longer communicate with other devices in the tailnet.\n\nOAuth Scope: `devices:core`.\n",
      operationId: 'updateDeviceKey',
    },
  })
  .post('/device/:deviceId/ip', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DeviceModel.setDeviceIpParams,
    body: DeviceModel.setDeviceIpBody,
    response: { 200: t.Void(), 400: 'Error', 404: 'Error', 500: 'Error', 504: 'Error' },
    detail: {
      tags: ['Devices'],
      summary: 'Set device IPv4 address',
      description:
        'When a device is added to a tailnet, its Tailscale IPv4 address is set at random either from the CGNAT range,\nor a subset of the CGNAT range specified by an [ip pool](https://tailscale.com/docs/reference/ip-pool).\nThis endpoint can be used to replace the existing IPv4 address with a specific value.\n\nThis action will break any existing connections to this machine.\nYou will need to reconnect to this machine using the new IP address.\nYou may also need to flush your DNS cache.\n\nOAuth Scope: `devices:core`.\n',
      operationId: 'setDeviceIp',
    },
  })
  .get('/device/:deviceId/attributes', ({ params }) => { throw new Error('Not implemented') }, {
    params: DeviceModel.getDevicePostureAttributesParams,
    response: { 200: 'DevicePostureAttributes', 404: 'Error', 500: 'Error', 504: 'Error' },
    detail: {
      tags: ['Devices'],
      summary: 'Get device posture attributes',
      description:
        'Retrieve all posture attributes for the specified device.\nThis returns a JSON object of all the key-value pairs of posture attributes for the device.\n\nOAuth Scope: `devices:posture_attributes:read`.\n',
      operationId: 'getDevicePostureAttributes',
    },
  })
  .post('/device/:deviceId/attributes/:attributeKey', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DeviceModel.setCustomDevicePostureAttributesParams,
    body: DeviceModel.setCustomDevicePostureAttributesBody,
    response: {
      200: 'DevicePostureAttributes',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      504: 'Error',
    },
    detail: {
      tags: ['Devices'],
      summary: 'Set custom device posture attributes',
      description:
        'Create or update a custom posture attribute on the specified device.\nUser-managed attributes must be in the custom namespace,\nwhich is indicated by prefixing the attribute key with `custom:`.\n\nOAuth Scope: `devices:posture_attributes`.\n',
      operationId: 'setCustomDevicePostureAttributes',
    },
  })
  .delete('/device/:deviceId/attributes/:attributeKey', ({ params }) => { throw new Error('Not implemented') }, {
    params: DeviceModel.deleteCustomDevicePostureAttributesParams,
    response: { 200: t.Void(), 404: 'Error', 429: 'Error', 500: 'Error', 504: 'Error' },
    detail: {
      tags: ['Devices'],
      summary: 'Delete custom device posture attributes',
      description:
        'Delete a posture attribute from the specified device.\nThis is only applicable to user-managed posture attributes in the custom namespace,\nwhich is indicated by prefixing the attribute key with `custom:`.\n\nOAuth Scope: `devices:posture_attributes`.\n',
      operationId: 'deleteCustomDevicePostureAttributes',
    },
  })
  .get('/device/:deviceId/device-invites', ({ params }) => { throw new Error('Not implemented') }, {
    params: DeviceModel.listDeviceInvitesParams,
    response: {
      200: DeviceModel.listDeviceInvitesResponse200,
      404: 'Error',
      500: 'Error',
      504: 'Error',
    },
    detail: {
      tags: ['DeviceInvites'],
      summary: 'List device invites',
      description: 'List all share invites for a device.\n\nOAuth Scope: `device_invites:read`.\n',
      operationId: 'listDeviceInvites',
    },
  })
  .post('/device/:deviceId/device-invites', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DeviceModel.createDeviceInvitesParams,
    body: DeviceModel.createDeviceInvitesBody,
    response: {
      200: DeviceModel.createDeviceInvitesResponse200,
      404: 'Error',
      500: 'Error',
      504: 'Error',
    },
    detail: {
      tags: ['DeviceInvites'],
      summary: 'Create device invites',
      description:
        'Create new share invites for a device.\n\nNote that device invites cannot be created using an API access token generated from an OAuth client as the shared device is scoped to a user.\n',
      operationId: 'createDeviceInvites',
    },
  })
