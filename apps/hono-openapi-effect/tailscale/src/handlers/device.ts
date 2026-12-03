import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  DeviceSchema,
  DeviceRoutesSchema,
  DevicePostureAttributesSchema,
  DeviceInviteSchema,
  _400Response,
  _402Response,
  _404Response,
  _429Response,
  _500Response,
  _501Response,
  _504Response,
} from '../components'

export const deviceHandler = new Hono()
  .get(
    '/device/:deviceId',
    describeRoute({
      summary: 'Get a device',
      description:
        'Retrieve the details for the specified device.\n\nOAuth Scope: `devices:core:read`.\n',
      operationId: 'getDevice',
      tags: ['Devices'],
      responses: {
        '200': {
          description: 'Successful operation.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DeviceSchema)) },
          },
        },
        '400': _400Response,
        '404': _404Response,
        '500': _500Response,
        '504': _504Response,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ deviceId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.Literals(['all', 'default']).annotate({ jsonSchemaExamples: ['all'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/device/:deviceId',
    describeRoute({
      summary: 'Delete a device',
      description:
        "Deletes the device from its tailnet.\nThe device must belong to the requesting user's tailnet.\nDeleting devices shared with the tailnet is not supported.\n\nOAuth Scope: `devices:core`.\n",
      operationId: 'deleteDevice',
      tags: ['Devices'],
      responses: {
        '200': { description: 'Successful operation.' },
        '400': _400Response,
        '500': _500Response,
        '501': _501Response,
        '504': _504Response,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ deviceId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/device/:deviceId/expire',
    describeRoute({
      summary: "Expire a device's key",
      description:
        "Mark a device's node key as expired.\nThis will require the device to re-authenticate in order to connect to the tailnet.\nThe device must belong to the requesting user's tailnet.\n\nOAuth Scope: `devices:core`.\n",
      operationId: 'expireDeviceKey',
      tags: ['Devices'],
      responses: {
        '200': { description: 'Successful operation.' },
        '404': _404Response,
        '500': _500Response,
        '504': _504Response,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ deviceId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/device/:deviceId/routes',
    describeRoute({
      summary: 'List device routes',
      description:
        'Retrieve the list of subnet routes that a device is advertising,\nas well as those that are enabled for it.\n\nRoutes must be both advertised and enabled for a device to act as a subnet router or exit node.\nIf a device has advertised routes, they are not exposed to traffic until they are enabled.\nConversely, if routes are enabled before they are advertised, they are not available for routing until the device in question has advertised them.\n\nLearn more about [subnet routers](/docs/features/subnet-routers) and [exit nodes](/docs/features/exit-nodes).\n\nOAuth Scope: `devices:routes:read`.\n',
      operationId: 'listDeviceRoutes',
      tags: ['Devices'],
      responses: {
        '200': {
          description: 'Successful operation.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DeviceRoutesSchema)) },
          },
        },
        '404': _404Response,
        '500': _500Response,
        '504': _504Response,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ deviceId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/device/:deviceId/routes',
    describeRoute({
      summary: 'Set device routes',
      description:
        "Set a device's enabled subnet routes by replacing the existing list of subnet routes with the supplied parameters.\n[Advertised routes](/docs/features/subnet-routers#advertise-subnet-routes) cannot be set through the API, since they must be set directly on the device.\n\nRoutes must be both advertised and enabled for a device to act as a subnet router or exit node.\nIf a device has advertised routes, they are not exposed to traffic until they are enabled.\nConversely, if routes are enabled before they are advertised, they are not available for routing until the device in question has advertised them.\n\nLearn more about [subnet routers](/docs/features/subnet-routers) and [exit nodes](/docs/features/exit-nodes).\n\nOAuth Scope: `devices:routes`.\n",
      operationId: 'setDeviceRoutes',
      tags: ['Devices'],
      responses: {
        '200': {
          description: 'Successful operation.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DeviceRoutesSchema)) },
          },
        },
        '404': _404Response,
        '500': _500Response,
        '504': _504Response,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ deviceId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          routes: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The new list of enabled subnet routes.\n',
              jsonSchemaExamples: [['10.0.0.0/16', '192.168.1.0/24']],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/device/:deviceId/authorized',
    describeRoute({
      summary: 'Authorize device',
      description:
        'This call marks a device as authorized or revokes its authorization for tailnets where device authorization is required,\naccording to the authorized field in the payload.\n\nOAuth Scope: `devices:core`.\n',
      operationId: 'authorizeDevice',
      tags: ['Devices'],
      responses: {
        '200': { description: 'Successful operation.' },
        '400': _400Response,
        '402': _402Response,
        '404': _404Response,
        '500': _500Response,
        '504': _504Response,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ deviceId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorized: Schema.Boolean.annotate({
            description:
              '- If `true`, authorize a new device or re-authorize a previously deauthorized device.\n- If `false`, deauthorize an authorized device.\n',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/device/:deviceId/name',
    describeRoute({
      summary: 'Set device name',
      description:
        'When a device is added to a tailnet, its Tailscale [device name](https://tailscale.com/docs/concepts/machine-names) (also sometimes referred to as machine name) is generated from its OS hostname.\nThe device name is the canonical name for the device on your tailnet.\n\nDevice name changes immediately get propogated through your tailnet, so be aware that any existing [Magic DNS](https://tailscale.com/docs/features/magicdns) URLs using the old name will no longer work.\n\nOAuth Scope: `devices:core`.\n',
      operationId: 'setDeviceName',
      tags: ['Devices'],
      responses: {
        '200': { description: 'Successful operation.' },
        '404': _404Response,
        '500': _500Response,
        '504': _504Response,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ deviceId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({
            description:
              'The new name for the device.\n\nThis can be provided as either the fully qualified domain name for the device (e.g. "nodename.your-domain.ts.net")\nor just the base name (e.g. "nodename").\n\nIf `name` is unset or provided empty, the device\'s name is reset to be\ngenerated from its OS hostname.\n',
            jsonSchemaExamples: ['dev-server'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/device/:deviceId/tags',
    describeRoute({
      summary: 'Set device tags',
      description:
        'Tags let you assign an identity to a device that is separate from human users, and use that identity as part of an ACL to restrict access.\nTags are similar to role accounts, but more flexible.\n\nTags are created in the tailnet policy file by defining the tag and an owner of the tag.\nOnce a device is tagged, the tag is the owner of that device.\nA single node can have multiple tags assigned.\n\nConsult the policy file for your tailnet in the [admin console](https://login.tailscale.com/admin/acls) for the list of tags that have been created for your tailnet.\nLearn more about [tags](https://tailscale.com/docs/features/tags).\n\nOAuth Scope: `devices:core`.\n',
      operationId: 'setDeviceTags',
      tags: ['Devices'],
      responses: {
        '200': { description: 'Successful operation.' },
        '400': _400Response,
        '500': _500Response,
        '504': _504Response,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ deviceId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tags: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The new list of tags for the device.\n',
              jsonSchemaExamples: [['tag:foo', 'tag:bar']],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/device/:deviceId/key',
    describeRoute({
      summary: 'Update device key',
      description:
        "When a device is added to a tailnet, its key expiry is set according to the tailnet's key expiry setting.\nIf the key is not refreshed and expires, the device can no longer communicate with other devices in the tailnet.\n\nOAuth Scope: `devices:core`.\n",
      operationId: 'updateDeviceKey',
      tags: ['Devices'],
      responses: {
        '200': { description: 'Successful operation.' },
        '404': _404Response,
        '500': _500Response,
        '504': _504Response,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ deviceId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          keyExpiryDisabled: Schema.Boolean.annotate({
            description:
              "- If `true`, disable the device's key expiry. The original key expiry time is still maintained. Upon re-enabling, the key will expire at that original time.\n- If `false`, enable the device's key expiry. Sets the key to expire at the original expiry time prior to disabling. The key may already have expired. In that case, the device must be re-authenticated.\n",
            jsonSchemaExamples: [true],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/device/:deviceId/ip',
    describeRoute({
      summary: 'Set device IPv4 address',
      description:
        'When a device is added to a tailnet, its Tailscale IPv4 address is set at random either from the CGNAT range,\nor a subset of the CGNAT range specified by an [ip pool](https://tailscale.com/docs/reference/ip-pool).\nThis endpoint can be used to replace the existing IPv4 address with a specific value.\n\nThis action will break any existing connections to this machine.\nYou will need to reconnect to this machine using the new IP address.\nYou may also need to flush your DNS cache.\n\nOAuth Scope: `devices:core`.\n',
      operationId: 'setDeviceIp',
      tags: ['Devices'],
      responses: {
        '200': { description: 'Successful operation.' },
        '400': _400Response,
        '404': _404Response,
        '500': _500Response,
        '504': _504Response,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ deviceId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ipv4: Schema.String.annotate({
            description: 'The new IPv4 address for the device.\n',
            jsonSchemaExamples: ['100.80.0.1'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/device/:deviceId/attributes',
    describeRoute({
      summary: 'Get device posture attributes',
      description:
        'Retrieve all posture attributes for the specified device.\nThis returns a JSON object of all the key-value pairs of posture attributes for the device.\n\nOAuth Scope: `devices:posture_attributes:read`.\n',
      operationId: 'getDevicePostureAttributes',
      tags: ['Devices'],
      responses: {
        '200': {
          description: 'Successful operation.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DevicePostureAttributesSchema)),
            },
          },
        },
        '404': _404Response,
        '500': _500Response,
        '504': _504Response,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ deviceId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/device/:deviceId/attributes/:attributeKey',
    describeRoute({
      summary: 'Set custom device posture attributes',
      description:
        'Create or update a custom posture attribute on the specified device.\nUser-managed attributes must be in the custom namespace,\nwhich is indicated by prefixing the attribute key with `custom:`.\n\nOAuth Scope: `devices:posture_attributes`.\n',
      operationId: 'setCustomDevicePostureAttributes',
      tags: ['Devices'],
      responses: {
        '200': {
          description: 'Successful operation.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DevicePostureAttributesSchema)),
            },
          },
        },
        '404': _404Response,
        '429': _429Response,
        '500': _500Response,
        '504': _504Response,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          deviceId: Schema.String,
          attributeKey: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          value: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Number, Schema.Boolean]).annotate({
              description:
                'A value can be either a string, number or boolean.\n\nA string value can have a maximum length of 50 characters,\nand can only contain letters, numbers, underscores, and periods.\n\nA number value is an integer and must be a JSON safe number (up to 2^53 - 1).\n',
              jsonSchemaExamples: ['my_value'],
            }),
          ),
          expiry: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'An optional expiry time for a given posture attribute. If set, Tailscale\nwill automatically remove the attribute within a few minutes after the specified\ntime.\n',
              jsonSchemaExamples: ['2022-12-01T05:23:30Z'],
            }),
          ),
          comment: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ).annotate({
              description:
                'An optional comment indicating a reason why an attribute is set,\nwhich will be added to the audit log.\n',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/device/:deviceId/attributes/:attributeKey',
    describeRoute({
      summary: 'Delete custom device posture attributes',
      description:
        'Delete a posture attribute from the specified device.\nThis is only applicable to user-managed posture attributes in the custom namespace,\nwhich is indicated by prefixing the attribute key with `custom:`.\n\nOAuth Scope: `devices:posture_attributes`.\n',
      operationId: 'deleteCustomDevicePostureAttributes',
      tags: ['Devices'],
      responses: {
        '200': { description: 'Successful operation.' },
        '404': _404Response,
        '429': _429Response,
        '500': _500Response,
        '504': _504Response,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          deviceId: Schema.String,
          attributeKey: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/device/:deviceId/device-invites',
    describeRoute({
      summary: 'List device invites',
      description: 'List all share invites for a device.\n\nOAuth Scope: `device_invites:read`.\n',
      operationId: 'listDeviceInvites',
      tags: ['DeviceInvites'],
      responses: {
        '200': {
          description: 'Successful operation.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(DeviceInviteSchema).annotate({
                    jsonSchemaExamples: [
                      [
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
                          acceptedBy: {
                            id: 33223,
                            loginName: 'someone@example.com',
                            profilePicUrl: '',
                          },
                        },
                      ],
                    ],
                  }),
                ),
              ),
            },
          },
        },
        '404': _404Response,
        '500': _500Response,
        '504': _504Response,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ deviceId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/device/:deviceId/device-invites',
    describeRoute({
      summary: 'Create device invites',
      description:
        'Create new share invites for a device.\n\nNote that device invites cannot be created using an API access token generated from an OAuth client as the shared device is scoped to a user.\n',
      operationId: 'createDeviceInvites',
      tags: ['DeviceInvites'],
      responses: {
        '200': {
          description: 'Successful operation.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(DeviceInviteSchema).annotate({
                    jsonSchemaExamples: [
                      [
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
                    ],
                  }),
                ),
              ),
            },
          },
        },
        '404': _404Response,
        '500': _500Response,
        '504': _504Response,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ deviceId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            multiUse: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Whether the invite can be accepted more than once.\nWhen set to `true`, it results in an invite that can be accepted up to 1,000 times.\n',
                jsonSchemaExamples: [false],
              }),
            ),
            allowExitNode: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Whether the invited user can use the device as an exit node when it advertises as one.\n',
                jsonSchemaExamples: [false],
              }),
            ),
            email: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "The email to send the created invite to.\nIf not set, the endpoint generates and returns an invite URL (but doesn't send it out).\n",
                jsonSchemaExamples: ['user@example.com'],
              }),
            ),
          }),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
