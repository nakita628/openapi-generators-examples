import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { DeviceInviteSchema, _400Response, _404Response, _500Response } from '../components'

export const deviceInvitesHandler = new Hono()
  .get(
    '/device-invites/:deviceInviteId',
    describeRoute({
      summary: 'Get a device invite',
      description: 'Retrieve a specific device invite.\n\nOAuth Scope: `device_invites:read`.\n',
      operationId: 'getDeviceInvite',
      tags: ['DeviceInvites'],
      responses: {
        '200': {
          description: 'Successful operation.',
          content: { 'application/json': { schema: resolver(DeviceInviteSchema) } },
        },
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator('param', z.object({ deviceInviteId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/device-invites/:deviceInviteId',
    describeRoute({
      summary: 'Delete a device invite',
      description: 'Delete a specific device invite.\n\nOAuth Scope: `device_invites`.\n',
      operationId: 'deleteDeviceInvite',
      tags: ['DeviceInvites'],
      responses: {
        '200': { description: 'Successful operation.' },
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator('param', z.object({ deviceInviteId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/device-invites/:deviceInviteId/resend',
    describeRoute({
      summary: 'Resend a device invite',
      description:
        'Resend a device invite by email. You can only use this if the specified invite\nwas originally created with an email specified.\nRefer to [creating device invites for a device](#tag/deviceinvites/post/device/{deviceId}/device-invites).\n\nNote: Invite resends are rate limited to one per minute.\n\nNote that device invites cannot be resent using an API access token generated from an OAuth client as the shared device is scoped to a user.\n',
      operationId: 'resendDeviceInvite',
      tags: ['DeviceInvites'],
      responses: {
        '200': { description: 'Successful operation.' },
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator('param', z.object({ deviceInviteId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/device-invites/-/accept',
    describeRoute({
      summary: 'Accept a device invite',
      description:
        "Accepts the invitation to share a device into the requesting user's tailnet.\n\nNote that device invites cannot be accepted using an API access token generated from an OAuth client as the shared device is scoped to a user.\n",
      operationId: 'acceptDeviceInvite',
      tags: ['DeviceInvites'],
      responses: {
        '200': {
          description: 'Successful operation.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  device: z
                    .object({
                      id: z
                        .string()
                        .meta({
                          description: 'The `nodeId` for the device.\n',
                          examples: ['12346'],
                        })
                        .exactOptional(),
                      os: z
                        .string()
                        .meta({
                          description: 'The operating system that the device is running.\n',
                          examples: ['iOS'],
                        })
                        .exactOptional(),
                      name: z
                        .string()
                        .meta({ description: 'The name of the device.\n', examples: ['my-phone'] })
                        .exactOptional(),
                      fqdn: z
                        .string()
                        .meta({
                          description:
                            'The MagicDNS name of the device.\nLearn more about MagicDNS at https://tailscale.com/docs/features/magicdns.\n',
                          examples: ['my-phone.something.ts.net'],
                        })
                        .exactOptional(),
                      ipv4: z
                        .string()
                        .meta({
                          description: 'The IPv4 address of the device.\n',
                          examples: ['100.x.y.z'],
                        })
                        .exactOptional(),
                      ipv6: z
                        .string()
                        .meta({
                          description: 'The IPv6 address of the device.\n',
                          examples: ['fd7a:115c:x::y:z'],
                        })
                        .exactOptional(),
                      includeExitNode: z
                        .boolean()
                        .meta({
                          description:
                            'Specifies whether the invited user is able to use the\ndevice as an exit node when the device is advertising as one.\n',
                          examples: [false],
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'Information about the device being shared.\n' })
                    .exactOptional(),
                  sharer: z
                    .object({
                      id: z
                        .string()
                        .meta({
                          description: 'The ID of the user who created the share invite.\n',
                          examples: ['22012'],
                        })
                        .exactOptional(),
                      displayName: z
                        .string()
                        .meta({
                          description:
                            'The display name of the user who created the share invite.\n',
                          examples: ['Some User'],
                        })
                        .exactOptional(),
                      loginName: z
                        .string()
                        .meta({
                          description:
                            'The email address of the user who created the share invite.\n',
                          examples: ['someuser@example.com'],
                        })
                        .exactOptional(),
                      profilePicURL: z
                        .string()
                        .meta({
                          description:
                            'The profile pic URL for the user who created the share invite.\n',
                          examples: [''],
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'The user who create the device share invite.\n' })
                    .exactOptional(),
                  acceptedBy: z
                    .object({
                      id: z
                        .string()
                        .meta({
                          description: 'The ID of the user who accepted the share invite.\n',
                          examples: ['33233'],
                        })
                        .exactOptional(),
                      displayName: z
                        .string()
                        .meta({
                          description:
                            'The display name of the user who accepted the share invite.\n',
                          examples: ['Another User'],
                        })
                        .exactOptional(),
                      loginName: z
                        .string()
                        .meta({
                          description:
                            'The email address of the user who accepted the share invite.\n',
                          examples: ['anotheruser@example2.com'],
                        })
                        .exactOptional(),
                      profilePicURL: z
                        .string()
                        .meta({
                          description:
                            'The profile pic URL for the user who accepted the share invite.\n',
                          examples: [''],
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'The user accepting the device share invite.\n' })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '400': _400Response,
        '500': _500Response,
      },
    }),
    validator(
      'json',
      z.object({
        invite: z
          .string()
          .meta({
            description:
              'The URL of the invite (in the form `https://login.tailscale.com/admin/invite/{code}`) or the `{code}` component of the URL.\n',
            examples: ['https://login.tailscale.com/admin/invite/xxxxxx'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
