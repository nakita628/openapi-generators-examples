import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const deviceHandler = new Hono()
  .get(
    '/device/:deviceId',
    sValidator('param', v.object({ deviceId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(v.picklist(['all', 'default']), v.metadata({ examples: ['all'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/device/:deviceId', sValidator('param', v.object({ deviceId: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/device/:deviceId/expire',
    sValidator('param', v.object({ deviceId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/device/:deviceId/routes',
    sValidator('param', v.object({ deviceId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/device/:deviceId/routes',
    sValidator('param', v.object({ deviceId: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          routes: v.pipe(
            v.array(v.string()),
            v.description('The new list of enabled subnet routes.\n'),
            v.metadata({ examples: [['10.0.0.0/16', '192.168.1.0/24']] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/device/:deviceId/authorized',
    sValidator('param', v.object({ deviceId: v.string() })),
    sValidator(
      'json',
      v.object({
        authorized: v.pipe(
          v.boolean(),
          v.description(
            '- If `true`, authorize a new device or re-authorize a previously deauthorized device.\n- If `false`, deauthorize an authorized device.\n',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/device/:deviceId/name',
    sValidator('param', v.object({ deviceId: v.string() })),
    sValidator(
      'json',
      v.object({
        name: v.pipe(
          v.string(),
          v.description(
            'The new name for the device.\n\nThis can be provided as either the fully qualified domain name for the device (e.g. "nodename.your-domain.ts.net")\nor just the base name (e.g. "nodename").\n\nIf `name` is unset or provided empty, the device\'s name is reset to be\ngenerated from its OS hostname.\n',
          ),
          v.metadata({ examples: ['dev-server'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/device/:deviceId/tags',
    sValidator('param', v.object({ deviceId: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          tags: v.pipe(
            v.array(v.string()),
            v.description('The new list of tags for the device.\n'),
            v.metadata({ examples: [['tag:foo', 'tag:bar']] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/device/:deviceId/key',
    sValidator('param', v.object({ deviceId: v.string() })),
    sValidator(
      'json',
      v.object({
        keyExpiryDisabled: v.pipe(
          v.boolean(),
          v.description(
            "- If `true`, disable the device's key expiry. The original key expiry time is still maintained. Upon re-enabling, the key will expire at that original time.\n- If `false`, enable the device's key expiry. Sets the key to expire at the original expiry time prior to disabling. The key may already have expired. In that case, the device must be re-authenticated.\n",
          ),
          v.metadata({ examples: [true] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/device/:deviceId/ip',
    sValidator('param', v.object({ deviceId: v.string() })),
    sValidator(
      'json',
      v.object({
        ipv4: v.pipe(
          v.string(),
          v.description('The new IPv4 address for the device.\n'),
          v.metadata({ examples: ['100.80.0.1'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/device/:deviceId/attributes',
    sValidator('param', v.object({ deviceId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/device/:deviceId/attributes/:attributeKey',
    sValidator(
      'param',
      v.object({ deviceId: v.string(), attributeKey: v.pipe(v.string(), v.maxCodePoints(128)) }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          value: v.pipe(
            v.union([v.string(), v.number(), v.boolean()]),
            v.description(
              'A value can be either a string, number or boolean.\n\nA string value can have a maximum length of 50 characters,\nand can only contain letters, numbers, underscores, and periods.\n\nA number value is an integer and must be a JSON safe number (up to 2^53 - 1).\n',
            ),
            v.metadata({ examples: ['my_value'] }),
          ),
          expiry: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'An optional expiry time for a given posture attribute. If set, Tailscale\nwill automatically remove the attribute within a few minutes after the specified\ntime.\n',
            ),
            v.metadata({ examples: ['2022-12-01T05:23:30Z'] }),
          ),
          comment: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(200)),
            v.description(
              'An optional comment indicating a reason why an attribute is set,\nwhich will be added to the audit log.\n',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/device/:deviceId/attributes/:attributeKey',
    sValidator(
      'param',
      v.object({ deviceId: v.string(), attributeKey: v.pipe(v.string(), v.maxCodePoints(128)) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/device/:deviceId/device-invites',
    sValidator('param', v.object({ deviceId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/device/:deviceId/device-invites',
    sValidator('param', v.object({ deviceId: v.string() })),
    sValidator(
      'json',
      v.array(
        v.partial(
          v.object({
            multiUse: v.pipe(
              v.boolean(),
              v.description(
                'Whether the invite can be accepted more than once.\nWhen set to `true`, it results in an invite that can be accepted up to 1,000 times.\n',
              ),
              v.metadata({ examples: [false] }),
            ),
            allowExitNode: v.pipe(
              v.boolean(),
              v.description(
                'Whether the invited user can use the device as an exit node when it advertises as one.\n',
              ),
              v.metadata({ examples: [false] }),
            ),
            email: v.pipe(
              v.string(),
              v.description(
                "The email to send the created invite to.\nIf not set, the endpoint generates and returns an invite URL (but doesn't send it out).\n",
              ),
              v.metadata({ examples: ['user@example.com'] }),
            ),
          }),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
