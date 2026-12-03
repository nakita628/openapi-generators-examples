import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    validator('param', v.object({ deviceInviteId: v.string() })),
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
    validator('param', v.object({ deviceInviteId: v.string() })),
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
    validator('param', v.object({ deviceInviteId: v.string() })),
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
                v.partial(
                  v.object({
                    device: v.pipe(
                      v.partial(
                        v.object({
                          id: v.pipe(
                            v.string(),
                            v.description('The `nodeId` for the device.\n'),
                            v.metadata({ examples: ['12346'] }),
                          ),
                          os: v.pipe(
                            v.string(),
                            v.description('The operating system that the device is running.\n'),
                            v.metadata({ examples: ['iOS'] }),
                          ),
                          name: v.pipe(
                            v.string(),
                            v.description('The name of the device.\n'),
                            v.metadata({ examples: ['my-phone'] }),
                          ),
                          fqdn: v.pipe(
                            v.string(),
                            v.description(
                              'The MagicDNS name of the device.\nLearn more about MagicDNS at https://tailscale.com/docs/features/magicdns.\n',
                            ),
                            v.metadata({ examples: ['my-phone.something.ts.net'] }),
                          ),
                          ipv4: v.pipe(
                            v.string(),
                            v.description('The IPv4 address of the device.\n'),
                            v.metadata({ examples: ['100.x.y.z'] }),
                          ),
                          ipv6: v.pipe(
                            v.string(),
                            v.description('The IPv6 address of the device.\n'),
                            v.metadata({ examples: ['fd7a:115c:x::y:z'] }),
                          ),
                          includeExitNode: v.pipe(
                            v.boolean(),
                            v.description(
                              'Specifies whether the invited user is able to use the\ndevice as an exit node when the device is advertising as one.\n',
                            ),
                            v.metadata({ examples: [false] }),
                          ),
                        }),
                      ),
                      v.description('Information about the device being shared.\n'),
                    ),
                    sharer: v.pipe(
                      v.partial(
                        v.object({
                          id: v.pipe(
                            v.string(),
                            v.description('The ID of the user who created the share invite.\n'),
                            v.metadata({ examples: ['22012'] }),
                          ),
                          displayName: v.pipe(
                            v.string(),
                            v.description(
                              'The display name of the user who created the share invite.\n',
                            ),
                            v.metadata({ examples: ['Some User'] }),
                          ),
                          loginName: v.pipe(
                            v.string(),
                            v.description(
                              'The email address of the user who created the share invite.\n',
                            ),
                            v.metadata({ examples: ['someuser@example.com'] }),
                          ),
                          profilePicURL: v.pipe(
                            v.string(),
                            v.description(
                              'The profile pic URL for the user who created the share invite.\n',
                            ),
                            v.metadata({ examples: [''] }),
                          ),
                        }),
                      ),
                      v.description('The user who create the device share invite.\n'),
                    ),
                    acceptedBy: v.pipe(
                      v.partial(
                        v.object({
                          id: v.pipe(
                            v.string(),
                            v.description('The ID of the user who accepted the share invite.\n'),
                            v.metadata({ examples: ['33233'] }),
                          ),
                          displayName: v.pipe(
                            v.string(),
                            v.description(
                              'The display name of the user who accepted the share invite.\n',
                            ),
                            v.metadata({ examples: ['Another User'] }),
                          ),
                          loginName: v.pipe(
                            v.string(),
                            v.description(
                              'The email address of the user who accepted the share invite.\n',
                            ),
                            v.metadata({ examples: ['anotheruser@example2.com'] }),
                          ),
                          profilePicURL: v.pipe(
                            v.string(),
                            v.description(
                              'The profile pic URL for the user who accepted the share invite.\n',
                            ),
                            v.metadata({ examples: [''] }),
                          ),
                        }),
                      ),
                      v.description('The user accepting the device share invite.\n'),
                    ),
                  }),
                ),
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
      v.object({
        invite: v.pipe(
          v.string(),
          v.description(
            'The URL of the invite (in the form `https://login.tailscale.com/admin/invite/{code}`) or the `{code}` component of the URL.\n',
          ),
          v.metadata({ examples: ['https://login.tailscale.com/admin/invite/xxxxxx'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
