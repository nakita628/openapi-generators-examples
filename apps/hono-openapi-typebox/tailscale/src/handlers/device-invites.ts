import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { DeviceInviteSchema, _400Response, _404Response, _500Response } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DeviceInviteSchema)) },
          },
        },
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ deviceInviteId: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ deviceInviteId: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ deviceInviteId: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    device: Type.Optional(
                      Type.Object(
                        {
                          id: Type.Optional(
                            Type.String({
                              description: 'The `nodeId` for the device.\n',
                              examples: ['12346'],
                            }),
                          ),
                          os: Type.Optional(
                            Type.String({
                              description: 'The operating system that the device is running.\n',
                              examples: ['iOS'],
                            }),
                          ),
                          name: Type.Optional(
                            Type.String({
                              description: 'The name of the device.\n',
                              examples: ['my-phone'],
                            }),
                          ),
                          fqdn: Type.Optional(
                            Type.String({
                              description:
                                'The MagicDNS name of the device.\nLearn more about MagicDNS at https://tailscale.com/docs/features/magicdns.\n',
                              examples: ['my-phone.something.ts.net'],
                            }),
                          ),
                          ipv4: Type.Optional(
                            Type.String({
                              description: 'The IPv4 address of the device.\n',
                              examples: ['100.x.y.z'],
                            }),
                          ),
                          ipv6: Type.Optional(
                            Type.String({
                              description: 'The IPv6 address of the device.\n',
                              examples: ['fd7a:115c:x::y:z'],
                            }),
                          ),
                          includeExitNode: Type.Optional(
                            Type.Boolean({
                              description:
                                'Specifies whether the invited user is able to use the\ndevice as an exit node when the device is advertising as one.\n',
                              examples: [false],
                            }),
                          ),
                        },
                        { description: 'Information about the device being shared.\n' },
                      ),
                    ),
                    sharer: Type.Optional(
                      Type.Object(
                        {
                          id: Type.Optional(
                            Type.String({
                              description: 'The ID of the user who created the share invite.\n',
                              examples: ['22012'],
                            }),
                          ),
                          displayName: Type.Optional(
                            Type.String({
                              description:
                                'The display name of the user who created the share invite.\n',
                              examples: ['Some User'],
                            }),
                          ),
                          loginName: Type.Optional(
                            Type.String({
                              description:
                                'The email address of the user who created the share invite.\n',
                              examples: ['someuser@example.com'],
                            }),
                          ),
                          profilePicURL: Type.Optional(
                            Type.String({
                              description:
                                'The profile pic URL for the user who created the share invite.\n',
                              examples: [''],
                            }),
                          ),
                        },
                        { description: 'The user who create the device share invite.\n' },
                      ),
                    ),
                    acceptedBy: Type.Optional(
                      Type.Object(
                        {
                          id: Type.Optional(
                            Type.String({
                              description: 'The ID of the user who accepted the share invite.\n',
                              examples: ['33233'],
                            }),
                          ),
                          displayName: Type.Optional(
                            Type.String({
                              description:
                                'The display name of the user who accepted the share invite.\n',
                              examples: ['Another User'],
                            }),
                          ),
                          loginName: Type.Optional(
                            Type.String({
                              description:
                                'The email address of the user who accepted the share invite.\n',
                              examples: ['anotheruser@example2.com'],
                            }),
                          ),
                          profilePicURL: Type.Optional(
                            Type.String({
                              description:
                                'The profile pic URL for the user who accepted the share invite.\n',
                              examples: [''],
                            }),
                          ),
                        },
                        { description: 'The user accepting the device share invite.\n' },
                      ),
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
      toStandardSchemaV1(
        Type.Object({
          invite: Type.String({
            description:
              'The URL of the invite (in the form `https://login.tailscale.com/admin/invite/{code}`) or the `{code}` component of the URL.\n',
            examples: ['https://login.tailscale.com/admin/invite/xxxxxx'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
