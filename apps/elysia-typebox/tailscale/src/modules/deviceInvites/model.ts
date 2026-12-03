import { t, type UnwrapSchema } from 'elysia'

export const DeviceInvitesModel = {
  getDeviceInviteParams: t.Object({ deviceInviteId: t.String() }),
  deleteDeviceInviteParams: t.Object({ deviceInviteId: t.String() }),
  resendDeviceInviteParams: t.Object({ deviceInviteId: t.String() }),
  acceptDeviceInviteBody: t.Object({
    invite: t.String({
      example: 'https://login.tailscale.com/admin/invite/xxxxxx',
      description:
        'The URL of the invite (in the form `https://login.tailscale.com/admin/invite/{code}`) or the `{code}` component of the URL.\n',
    }),
  }),
  acceptDeviceInviteResponse200: t.Object({
    device: t.Optional(
      t.Object(
        {
          id: t.Optional(
            t.String({ example: '12346', description: 'The `nodeId` for the device.\n' }),
          ),
          os: t.Optional(
            t.String({
              example: 'iOS',
              description: 'The operating system that the device is running.\n',
            }),
          ),
          name: t.Optional(
            t.String({ example: 'my-phone', description: 'The name of the device.\n' }),
          ),
          fqdn: t.Optional(
            t.String({
              example: 'my-phone.something.ts.net',
              description:
                'The MagicDNS name of the device.\nLearn more about MagicDNS at https://tailscale.com/docs/features/magicdns.\n',
            }),
          ),
          ipv4: t.Optional(
            t.String({ example: '100.x.y.z', description: 'The IPv4 address of the device.\n' }),
          ),
          ipv6: t.Optional(
            t.String({
              example: 'fd7a:115c:x::y:z',
              description: 'The IPv6 address of the device.\n',
            }),
          ),
          includeExitNode: t.Optional(
            t.Boolean({
              example: false,
              description:
                'Specifies whether the invited user is able to use the\ndevice as an exit node when the device is advertising as one.\n',
            }),
          ),
        },
        { description: 'Information about the device being shared.\n' },
      ),
    ),
    sharer: t.Optional(
      t.Object(
        {
          id: t.Optional(
            t.String({
              example: '22012',
              description: 'The ID of the user who created the share invite.\n',
            }),
          ),
          displayName: t.Optional(
            t.String({
              example: 'Some User',
              description: 'The display name of the user who created the share invite.\n',
            }),
          ),
          loginName: t.Optional(
            t.String({
              example: 'someuser@example.com',
              description: 'The email address of the user who created the share invite.\n',
            }),
          ),
          profilePicURL: t.Optional(
            t.String({
              example: '',
              description: 'The profile pic URL for the user who created the share invite.\n',
            }),
          ),
        },
        { description: 'The user who create the device share invite.\n' },
      ),
    ),
    acceptedBy: t.Optional(
      t.Object(
        {
          id: t.Optional(
            t.String({
              example: '33233',
              description: 'The ID of the user who accepted the share invite.\n',
            }),
          ),
          displayName: t.Optional(
            t.String({
              example: 'Another User',
              description: 'The display name of the user who accepted the share invite.\n',
            }),
          ),
          loginName: t.Optional(
            t.String({
              example: 'anotheruser@example2.com',
              description: 'The email address of the user who accepted the share invite.\n',
            }),
          ),
          profilePicURL: t.Optional(
            t.String({
              example: '',
              description: 'The profile pic URL for the user who accepted the share invite.\n',
            }),
          ),
        },
        { description: 'The user accepting the device share invite.\n' },
      ),
    ),
  }),
} as const

export type DeviceInvitesModel = {
  [k in keyof typeof DeviceInvitesModel]: UnwrapSchema<(typeof DeviceInvitesModel)[k]>
}
