import { t, type UnwrapSchema } from 'elysia'
import { DeviceInviteSchema } from '../../components/schemas'

export const DeviceModel = {
  getDeviceParams: t.Object({ deviceId: t.String() }),
  getDeviceQuery: t.Object({
    fields: t.Optional(t.UnionEnum(['all', 'default'], { example: 'all', default: undefined })),
  }),
  deleteDeviceParams: t.Object({ deviceId: t.String() }),
  expireDeviceKeyParams: t.Object({ deviceId: t.String() }),
  listDeviceRoutesParams: t.Object({ deviceId: t.String() }),
  setDeviceRoutesParams: t.Object({ deviceId: t.String() }),
  setDeviceRoutesBody: t.Object({
    routes: t.Optional(
      t.Array(t.String(), {
        example: ['10.0.0.0/16', '192.168.1.0/24'],
        description: 'The new list of enabled subnet routes.\n',
      }),
    ),
  }),
  authorizeDeviceParams: t.Object({ deviceId: t.String() }),
  authorizeDeviceBody: t.Object({
    authorized: t.Boolean({
      description:
        '- If `true`, authorize a new device or re-authorize a previously deauthorized device.\n- If `false`, deauthorize an authorized device.\n',
    }),
  }),
  setDeviceNameParams: t.Object({ deviceId: t.String() }),
  setDeviceNameBody: t.Object({
    name: t.String({
      example: 'dev-server',
      description:
        'The new name for the device.\n\nThis can be provided as either the fully qualified domain name for the device (e.g. "nodename.your-domain.ts.net")\nor just the base name (e.g. "nodename").\n\nIf `name` is unset or provided empty, the device\'s name is reset to be\ngenerated from its OS hostname.\n',
    }),
  }),
  setDeviceTagsParams: t.Object({ deviceId: t.String() }),
  setDeviceTagsBody: t.Object({
    tags: t.Optional(
      t.Array(t.String(), {
        example: ['tag:foo', 'tag:bar'],
        description: 'The new list of tags for the device.\n',
      }),
    ),
  }),
  updateDeviceKeyParams: t.Object({ deviceId: t.String() }),
  updateDeviceKeyBody: t.Object({
    keyExpiryDisabled: t.Boolean({
      example: true,
      description:
        "- If `true`, disable the device's key expiry. The original key expiry time is still maintained. Upon re-enabling, the key will expire at that original time.\n- If `false`, enable the device's key expiry. Sets the key to expire at the original expiry time prior to disabling. The key may already have expired. In that case, the device must be re-authenticated.\n",
    }),
  }),
  setDeviceIpParams: t.Object({ deviceId: t.String() }),
  setDeviceIpBody: t.Object({
    ipv4: t.String({
      example: '100.80.0.1',
      description: 'The new IPv4 address for the device.\n',
    }),
  }),
  getDevicePostureAttributesParams: t.Object({ deviceId: t.String() }),
  setCustomDevicePostureAttributesParams: t.Object({
    deviceId: t.String(),
    attributeKey: t.String({ maxLength: 128 }),
  }),
  setCustomDevicePostureAttributesBody: t.Object({
    value: t.Optional(
      t.Union([t.String(), t.Number(), t.Boolean()], {
        example: 'my_value',
        description:
          'A value can be either a string, number or boolean.\n\nA string value can have a maximum length of 50 characters,\nand can only contain letters, numbers, underscores, and periods.\n\nA number value is an integer and must be a JSON safe number (up to 2^53 - 1).\n',
      }),
    ),
    expiry: t.Optional(
      t.Date({
        example: '2022-12-01T05:23:30Z',
        description:
          'An optional expiry time for a given posture attribute. If set, Tailscale\nwill automatically remove the attribute within a few minutes after the specified\ntime.\n',
      }),
    ),
    comment: t.Optional(
      t.String({
        maxLength: 200,
        description:
          'An optional comment indicating a reason why an attribute is set,\nwhich will be added to the audit log.\n',
      }),
    ),
  }),
  deleteCustomDevicePostureAttributesParams: t.Object({
    deviceId: t.String(),
    attributeKey: t.String({ maxLength: 128 }),
  }),
  listDeviceInvitesParams: t.Object({ deviceId: t.String() }),
  listDeviceInvitesResponse200: t.Array(DeviceInviteSchema, {
    example: [
      {
        id: '12345',
        created: '2024-05-08T20:19:51.777861756Z',
        tailnetId: 59954,
        deviceId: 11055,
        sharerId: 22011,
        allowExitNode: true,
        email: 'user@example.com',
        lastEmailSentAt: '2024-05-08T20:19:51.777861756Z',
        inviteUrl: 'https://login.tailscale.com/admin/invite/<code>',
        accepted: false,
      },
      {
        id: '12346',
        created: '2024-04-03T21:38:49.333829261Z',
        tailnetId: 59954,
        deviceId: 11055,
        sharerId: 22012,
        inviteUrl: 'https://login.tailscale.com/admin/invite/<code>',
        accepted: true,
        acceptedBy: { id: 33223, loginName: 'someone@example.com', profilePicUrl: '' },
      },
    ],
  }),
  createDeviceInvitesParams: t.Object({ deviceId: t.String() }),
  createDeviceInvitesBody: t.Array(
    t.Object({
      multiUse: t.Optional(
        t.Boolean({
          example: false,
          description:
            'Whether the invite can be accepted more than once.\nWhen set to `true`, it results in an invite that can be accepted up to 1,000 times.\n',
        }),
      ),
      allowExitNode: t.Optional(
        t.Boolean({
          example: false,
          description:
            'Whether the invited user can use the device as an exit node when it advertises as one.\n',
        }),
      ),
      email: t.Optional(
        t.String({
          example: 'user@example.com',
          description:
            "The email to send the created invite to.\nIf not set, the endpoint generates and returns an invite URL (but doesn't send it out).\n",
        }),
      ),
    }),
  ),
  createDeviceInvitesResponse200: t.Array(DeviceInviteSchema, {
    example: [
      {
        id: '12345',
        created: '2024-05-08T20:19:51.777861756Z',
        tailnetId: 59954,
        deviceId: 11055,
        sharerId: 22011,
        allowExitNode: true,
        email: 'user@example.com',
        lastEmailSentAt: '2024-05-08T20:19:51.777861756Z',
        inviteUrl: 'https://login.tailscale.com/admin/invite/<code>',
        accepted: false,
      },
      {
        id: '12346',
        created: '2024-04-03T21:38:49.333829261Z',
        tailnetId: 59954,
        deviceId: 11055,
        sharerId: 22012,
        inviteUrl: 'https://login.tailscale.com/admin/invite/<code>',
        accepted: false,
      },
    ],
  }),
} as const

export type DeviceModel = { [k in keyof typeof DeviceModel]: UnwrapSchema<(typeof DeviceModel)[k]> }
