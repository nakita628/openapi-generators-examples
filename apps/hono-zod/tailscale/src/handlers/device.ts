import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const deviceHandler = new Hono()
  .get(
    '/device/:deviceId',
    sValidator('param', z.object({ deviceId: z.string() })),
    sValidator(
      'query',
      z.object({
        fields: z
          .enum(['all', 'default'])
          .meta({ examples: ['all'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/device/:deviceId', sValidator('param', z.object({ deviceId: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/device/:deviceId/expire',
    sValidator('param', z.object({ deviceId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/device/:deviceId/routes',
    sValidator('param', z.object({ deviceId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/device/:deviceId/routes',
    sValidator('param', z.object({ deviceId: z.string() })),
    sValidator(
      'json',
      z.object({
        routes: z
          .array(z.string())
          .meta({
            description: 'The new list of enabled subnet routes.\n',
            examples: [['10.0.0.0/16', '192.168.1.0/24']],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/device/:deviceId/authorized',
    sValidator('param', z.object({ deviceId: z.string() })),
    sValidator(
      'json',
      z.object({
        authorized: z
          .boolean()
          .meta({
            description:
              '- If `true`, authorize a new device or re-authorize a previously deauthorized device.\n- If `false`, deauthorize an authorized device.\n',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/device/:deviceId/name',
    sValidator('param', z.object({ deviceId: z.string() })),
    sValidator(
      'json',
      z.object({
        name: z
          .string()
          .meta({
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
    sValidator('param', z.object({ deviceId: z.string() })),
    sValidator(
      'json',
      z.object({
        tags: z
          .array(z.string())
          .meta({
            description: 'The new list of tags for the device.\n',
            examples: [['tag:foo', 'tag:bar']],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/device/:deviceId/key',
    sValidator('param', z.object({ deviceId: z.string() })),
    sValidator(
      'json',
      z.object({
        keyExpiryDisabled: z
          .boolean()
          .meta({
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
    sValidator('param', z.object({ deviceId: z.string() })),
    sValidator(
      'json',
      z.object({
        ipv4: z
          .string()
          .meta({
            description: 'The new IPv4 address for the device.\n',
            examples: ['100.80.0.1'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/device/:deviceId/attributes',
    sValidator('param', z.object({ deviceId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/device/:deviceId/attributes/:attributeKey',
    sValidator('param', z.object({ deviceId: z.string(), attributeKey: z.string().max(128) })),
    sValidator(
      'json',
      z.object({
        value: z
          .union([z.string(), z.number(), z.boolean()])
          .meta({
            description:
              'A value can be either a string, number or boolean.\n\nA string value can have a maximum length of 50 characters,\nand can only contain letters, numbers, underscores, and periods.\n\nA number value is an integer and must be a JSON safe number (up to 2^53 - 1).\n',
            examples: ['my_value'],
          })
          .exactOptional(),
        expiry: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'An optional expiry time for a given posture attribute. If set, Tailscale\nwill automatically remove the attribute within a few minutes after the specified\ntime.\n',
            examples: ['2022-12-01T05:23:30Z'],
          })
          .exactOptional(),
        comment: z
          .string()
          .max(200)
          .meta({
            description:
              'An optional comment indicating a reason why an attribute is set,\nwhich will be added to the audit log.\n',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/device/:deviceId/attributes/:attributeKey',
    sValidator('param', z.object({ deviceId: z.string(), attributeKey: z.string().max(128) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/device/:deviceId/device-invites',
    sValidator('param', z.object({ deviceId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/device/:deviceId/device-invites',
    sValidator('param', z.object({ deviceId: z.string() })),
    sValidator(
      'json',
      z.array(
        z.object({
          multiUse: z
            .boolean()
            .meta({
              description:
                'Whether the invite can be accepted more than once.\nWhen set to `true`, it results in an invite that can be accepted up to 1,000 times.\n',
              examples: [false],
            })
            .exactOptional(),
          allowExitNode: z
            .boolean()
            .meta({
              description:
                'Whether the invited user can use the device as an exit node when it advertises as one.\n',
              examples: [false],
            })
            .exactOptional(),
          email: z
            .string()
            .meta({
              description:
                "The email to send the created invite to.\nIf not set, the endpoint generates and returns an invite URL (but doesn't send it out).\n",
              examples: ['user@example.com'],
            })
            .exactOptional(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
