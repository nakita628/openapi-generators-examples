import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const deviceHandler = new Hono()
  .get(
    '/device/:deviceId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ deviceId: Schema.String }))),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ deviceId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/device/:deviceId/expire',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ deviceId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/device/:deviceId/routes',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ deviceId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/device/:deviceId/routes',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ deviceId: Schema.String }))),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ deviceId: Schema.String }))),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ deviceId: Schema.String }))),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ deviceId: Schema.String }))),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ deviceId: Schema.String }))),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ deviceId: Schema.String }))),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ deviceId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/device/:deviceId/attributes/:attributeKey',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ deviceId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/device/:deviceId/device-invites',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ deviceId: Schema.String }))),
    sValidator(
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
