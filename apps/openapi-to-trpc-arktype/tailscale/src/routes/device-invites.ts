import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DeviceInviteSchema } from '../components'

const t = initTRPC.create()

export const deviceInvitesRouter = t.router({
  getDeviceInvitesDeviceInviteId: t.procedure
    .input(type({ deviceInviteId: 'string' }))
    .output(DeviceInviteSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceInvitesDeviceInviteId: t.procedure
    .input(type({ deviceInviteId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceInvitesDeviceInviteIdResend: t.procedure
    .input(type({ deviceInviteId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceInvitesAccept: t.procedure
    .input(
      type({
        invite: type('string').describe(
          'The URL of the invite (in the form `https://login.tailscale.com/admin/invite/{code}`) or the `{code}` component of the URL.\n',
        ),
      }),
    )
    .output(
      type({
        'device?': type({
          'id?': type('string').describe('The `nodeId` for the device.\n'),
          'os?': type('string').describe('The operating system that the device is running.\n'),
          'name?': type('string').describe('The name of the device.\n'),
          'fqdn?': type('string').describe(
            'The MagicDNS name of the device.\nLearn more about MagicDNS at https://tailscale.com/docs/features/magicdns.\n',
          ),
          'ipv4?': type('string').describe('The IPv4 address of the device.\n'),
          'ipv6?': type('string').describe('The IPv6 address of the device.\n'),
          'includeExitNode?': type('boolean').describe(
            'Specifies whether the invited user is able to use the\ndevice as an exit node when the device is advertising as one.\n',
          ),
        }).describe('Information about the device being shared.\n'),
        'sharer?': type({
          'id?': type('string').describe('The ID of the user who created the share invite.\n'),
          'displayName?': type('string').describe(
            'The display name of the user who created the share invite.\n',
          ),
          'loginName?': type('string').describe(
            'The email address of the user who created the share invite.\n',
          ),
          'profilePicURL?': type('string').describe(
            'The profile pic URL for the user who created the share invite.\n',
          ),
        }).describe('The user who create the device share invite.\n'),
        'acceptedBy?': type({
          'id?': type('string').describe('The ID of the user who accepted the share invite.\n'),
          'displayName?': type('string').describe(
            'The display name of the user who accepted the share invite.\n',
          ),
          'loginName?': type('string').describe(
            'The email address of the user who accepted the share invite.\n',
          ),
          'profilePicURL?': type('string').describe(
            'The profile pic URL for the user who accepted the share invite.\n',
          ),
        }).describe('The user accepting the device share invite.\n'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
