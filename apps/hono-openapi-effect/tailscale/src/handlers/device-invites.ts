import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DeviceInviteSchema)) },
          },
        },
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ deviceInviteId: Schema.String }))),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ deviceInviteId: Schema.String }))),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ deviceInviteId: Schema.String }))),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    device: Schema.optionalKey(
                      Schema.Struct({
                        id: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The `nodeId` for the device.\n',
                            jsonSchemaExamples: ['12346'],
                          }),
                        ),
                        os: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The operating system that the device is running.\n',
                            jsonSchemaExamples: ['iOS'],
                          }),
                        ),
                        name: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The name of the device.\n',
                            jsonSchemaExamples: ['my-phone'],
                          }),
                        ),
                        fqdn: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The MagicDNS name of the device.\nLearn more about MagicDNS at https://tailscale.com/docs/features/magicdns.\n',
                            jsonSchemaExamples: ['my-phone.something.ts.net'],
                          }),
                        ),
                        ipv4: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The IPv4 address of the device.\n',
                            jsonSchemaExamples: ['100.x.y.z'],
                          }),
                        ),
                        ipv6: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The IPv6 address of the device.\n',
                            jsonSchemaExamples: ['fd7a:115c:x::y:z'],
                          }),
                        ),
                        includeExitNode: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Specifies whether the invited user is able to use the\ndevice as an exit node when the device is advertising as one.\n',
                            jsonSchemaExamples: [false],
                          }),
                        ),
                      }).annotate({ description: 'Information about the device being shared.\n' }),
                    ),
                    sharer: Schema.optionalKey(
                      Schema.Struct({
                        id: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The ID of the user who created the share invite.\n',
                            jsonSchemaExamples: ['22012'],
                          }),
                        ),
                        displayName: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The display name of the user who created the share invite.\n',
                            jsonSchemaExamples: ['Some User'],
                          }),
                        ),
                        loginName: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The email address of the user who created the share invite.\n',
                            jsonSchemaExamples: ['someuser@example.com'],
                          }),
                        ),
                        profilePicURL: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The profile pic URL for the user who created the share invite.\n',
                            jsonSchemaExamples: [''],
                          }),
                        ),
                      }).annotate({
                        description: 'The user who create the device share invite.\n',
                      }),
                    ),
                    acceptedBy: Schema.optionalKey(
                      Schema.Struct({
                        id: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The ID of the user who accepted the share invite.\n',
                            jsonSchemaExamples: ['33233'],
                          }),
                        ),
                        displayName: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The display name of the user who accepted the share invite.\n',
                            jsonSchemaExamples: ['Another User'],
                          }),
                        ),
                        loginName: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The email address of the user who accepted the share invite.\n',
                            jsonSchemaExamples: ['anotheruser@example2.com'],
                          }),
                        ),
                        profilePicURL: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The profile pic URL for the user who accepted the share invite.\n',
                            jsonSchemaExamples: [''],
                          }),
                        ),
                      }).annotate({ description: 'The user accepting the device share invite.\n' }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invite: Schema.String.annotate({
            description:
              'The URL of the invite (in the form `https://login.tailscale.com/admin/invite/{code}`) or the `{code}` component of the URL.\n',
            jsonSchemaExamples: ['https://login.tailscale.com/admin/invite/xxxxxx'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
