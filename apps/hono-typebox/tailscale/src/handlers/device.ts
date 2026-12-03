import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const deviceHandler = new Hono()
  .get(
    '/device/:deviceId',
    tbValidator('param', Type.Object({ deviceId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        fields: Type.Optional(
          Type.Union([Type.Literal('all'), Type.Literal('default')], { examples: ['all'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/device/:deviceId',
    tbValidator('param', Type.Object({ deviceId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/device/:deviceId/expire',
    tbValidator('param', Type.Object({ deviceId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/device/:deviceId/routes',
    tbValidator('param', Type.Object({ deviceId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/device/:deviceId/routes',
    tbValidator('param', Type.Object({ deviceId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        routes: Type.Optional(
          Type.Array(Type.String(), {
            description: 'The new list of enabled subnet routes.\n',
            examples: [['10.0.0.0/16', '192.168.1.0/24']],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/device/:deviceId/authorized',
    tbValidator('param', Type.Object({ deviceId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        authorized: Type.Boolean({
          description:
            '- If `true`, authorize a new device or re-authorize a previously deauthorized device.\n- If `false`, deauthorize an authorized device.\n',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/device/:deviceId/name',
    tbValidator('param', Type.Object({ deviceId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        name: Type.String({
          description:
            'The new name for the device.\n\nThis can be provided as either the fully qualified domain name for the device (e.g. "nodename.your-domain.ts.net")\nor just the base name (e.g. "nodename").\n\nIf `name` is unset or provided empty, the device\'s name is reset to be\ngenerated from its OS hostname.\n',
          examples: ['dev-server'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/device/:deviceId/tags',
    tbValidator('param', Type.Object({ deviceId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        tags: Type.Optional(
          Type.Array(Type.String(), {
            description: 'The new list of tags for the device.\n',
            examples: [['tag:foo', 'tag:bar']],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/device/:deviceId/key',
    tbValidator('param', Type.Object({ deviceId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        keyExpiryDisabled: Type.Boolean({
          description:
            "- If `true`, disable the device's key expiry. The original key expiry time is still maintained. Upon re-enabling, the key will expire at that original time.\n- If `false`, enable the device's key expiry. Sets the key to expire at the original expiry time prior to disabling. The key may already have expired. In that case, the device must be re-authenticated.\n",
          examples: [true],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/device/:deviceId/ip',
    tbValidator('param', Type.Object({ deviceId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        ipv4: Type.String({
          description: 'The new IPv4 address for the device.\n',
          examples: ['100.80.0.1'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/device/:deviceId/attributes',
    tbValidator('param', Type.Object({ deviceId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/device/:deviceId/attributes/:attributeKey',
    tbValidator(
      'param',
      Type.Object({ deviceId: Type.String(), attributeKey: Type.String({ maxLength: 128 }) }),
    ),
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/device/:deviceId/attributes/:attributeKey',
    tbValidator(
      'param',
      Type.Object({ deviceId: Type.String(), attributeKey: Type.String({ maxLength: 128 }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/device/:deviceId/device-invites',
    tbValidator('param', Type.Object({ deviceId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/device/:deviceId/device-invites',
    tbValidator('param', Type.Object({ deviceId: Type.String() })),
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
