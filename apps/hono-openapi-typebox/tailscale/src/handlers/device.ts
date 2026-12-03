import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(DeviceSchema)) } },
        },
        '400': _400Response,
        '404': _404Response,
        '500': _500Response,
        '504': _504Response,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ deviceId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(
            Type.Union([Type.Literal('all'), Type.Literal('default')], { examples: ['all'] }),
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
    validator('param', toStandardSchemaV1(Type.Object({ deviceId: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ deviceId: Type.String() }))),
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
            'application/json': { schema: resolver(toStandardSchemaV1(DeviceRoutesSchema)) },
          },
        },
        '404': _404Response,
        '500': _500Response,
        '504': _504Response,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ deviceId: Type.String() }))),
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
            'application/json': { schema: resolver(toStandardSchemaV1(DeviceRoutesSchema)) },
          },
        },
        '404': _404Response,
        '500': _500Response,
        '504': _504Response,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ deviceId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          routes: Type.Optional(
            Type.Array(Type.String(), {
              description: 'The new list of enabled subnet routes.\n',
              examples: [['10.0.0.0/16', '192.168.1.0/24']],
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
    validator('param', toStandardSchemaV1(Type.Object({ deviceId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          authorized: Type.Boolean({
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
    validator('param', toStandardSchemaV1(Type.Object({ deviceId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          name: Type.String({
            description:
              'The new name for the device.\n\nThis can be provided as either the fully qualified domain name for the device (e.g. "nodename.your-domain.ts.net")\nor just the base name (e.g. "nodename").\n\nIf `name` is unset or provided empty, the device\'s name is reset to be\ngenerated from its OS hostname.\n',
            examples: ['dev-server'],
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
    validator('param', toStandardSchemaV1(Type.Object({ deviceId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          tags: Type.Optional(
            Type.Array(Type.String(), {
              description: 'The new list of tags for the device.\n',
              examples: [['tag:foo', 'tag:bar']],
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
    validator('param', toStandardSchemaV1(Type.Object({ deviceId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          keyExpiryDisabled: Type.Boolean({
            description:
              "- If `true`, disable the device's key expiry. The original key expiry time is still maintained. Upon re-enabling, the key will expire at that original time.\n- If `false`, enable the device's key expiry. Sets the key to expire at the original expiry time prior to disabling. The key may already have expired. In that case, the device must be re-authenticated.\n",
            examples: [true],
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
    validator('param', toStandardSchemaV1(Type.Object({ deviceId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          ipv4: Type.String({
            description: 'The new IPv4 address for the device.\n',
            examples: ['100.80.0.1'],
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
              schema: resolver(toStandardSchemaV1(DevicePostureAttributesSchema)),
            },
          },
        },
        '404': _404Response,
        '500': _500Response,
        '504': _504Response,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ deviceId: Type.String() }))),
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
              schema: resolver(toStandardSchemaV1(DevicePostureAttributesSchema)),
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
      toStandardSchemaV1(
        Type.Object({ deviceId: Type.String(), attributeKey: Type.String({ maxLength: 128 }) }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          value: Type.Optional(
            Type.Union([Type.String(), Type.Number(), Type.Boolean()], {
              description:
                'A value can be either a string, number or boolean.\n\nA string value can have a maximum length of 50 characters,\nand can only contain letters, numbers, underscores, and periods.\n\nA number value is an integer and must be a JSON safe number (up to 2^53 - 1).\n',
              examples: ['my_value'],
            }),
          ),
          expiry: Type.Optional(
            Type.String({
              format: 'date-time',
              description:
                'An optional expiry time for a given posture attribute. If set, Tailscale\nwill automatically remove the attribute within a few minutes after the specified\ntime.\n',
              examples: ['2022-12-01T05:23:30Z'],
            }),
          ),
          comment: Type.Optional(
            Type.String({
              maxLength: 200,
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
      toStandardSchemaV1(
        Type.Object({ deviceId: Type.String(), attributeKey: Type.String({ maxLength: 128 }) }),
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
                toStandardSchemaV1(
                  Type.Array(DeviceInviteSchema, {
                    examples: [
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
    validator('param', toStandardSchemaV1(Type.Object({ deviceId: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Array(DeviceInviteSchema, {
                    examples: [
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
    validator('param', toStandardSchemaV1(Type.Object({ deviceId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Array(
          Type.Object({
            multiUse: Type.Optional(
              Type.Boolean({
                description:
                  'Whether the invite can be accepted more than once.\nWhen set to `true`, it results in an invite that can be accepted up to 1,000 times.\n',
                examples: [false],
              }),
            ),
            allowExitNode: Type.Optional(
              Type.Boolean({
                description:
                  'Whether the invited user can use the device as an exit node when it advertises as one.\n',
                examples: [false],
              }),
            ),
            email: Type.Optional(
              Type.String({
                description:
                  "The email to send the created invite to.\nIf not set, the endpoint generates and returns an invite URL (but doesn't send it out).\n",
                examples: ['user@example.com'],
              }),
            ),
          }),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
