import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const apiKeysHandler = new Hono()
  .get(
    '/api_keys',
    sValidator(
      'query',
      v.object({
        type: v.optional(v.pipe(v.string(), v.minCodePoints(3)), 'api_key'),
        subject: v.pipe(v.string(), v.regex(/^(user|org|mch|scim)_\w{27}$/)),
        include_invalid: v.optional(v.picklist(['true', 'false']), 'false'),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  v.metadata({ type: 'number', minimum: 0 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.finite(),
                  v.minValue(0),
                ),
              ),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        query: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api_keys',
    sValidator(
      'json',
      v.strictObject({
        type: v.optional(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(25)), 'api_key'),
        name: v.pipe(v.string(), v.regex(/^(\S(.*\S)?)?$/), v.minCodePoints(3)),
        description: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(255)))),
        subject: v.pipe(v.string(), v.regex(/^(user|org|mch|scim)_\w{27}$/)),
        claims: v.optional(v.nullable(v.any())),
        scopes: v.optional(v.array(v.string()), []),
        created_by: v.optional(v.nullable(v.pipe(v.string(), v.regex(/^user_\w{27}$/)))),
        seconds_until_expiration: v.optional(
          v.nullable(v.pipe(v.number(), v.gtValue(0), v.maxValue(2147483647))),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api_keys/:apiKeyID',
    sValidator(
      'param',
      v.object({ apiKeyID: v.pipe(v.string(), v.regex(/^(ak|api_key)_[0-9A-Fa-f]{32}$/)) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api_keys/:apiKeyID',
    sValidator(
      'param',
      v.object({ apiKeyID: v.pipe(v.string(), v.regex(/^(ak|api_key)_[0-9A-Fa-f]{32}$/)) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api_keys/:apiKeyID',
    sValidator(
      'param',
      v.object({ apiKeyID: v.pipe(v.string(), v.regex(/^(ak|api_key)_[0-9A-Fa-f]{32}$/)) }),
    ),
    sValidator(
      'json',
      v.partial(
        v.strictObject({
          claims: v.nullable(v.any()),
          scopes: v.array(v.string()),
          description: v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          subject: v.pipe(v.string(), v.regex(/^(user|org|mch|scim)_\w{27}$/)),
          seconds_until_expiration: v.nullable(
            v.pipe(v.number(), v.gtValue(0), v.maxValue(2147483647)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api_keys/:apiKeyID/secret',
    sValidator(
      'param',
      v.object({ apiKeyID: v.pipe(v.string(), v.regex(/^(ak|api_key)_[0-9A-Fa-f]{32}$/)) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api_keys/:apiKeyID/revoke',
    sValidator(
      'param',
      v.object({ apiKeyID: v.pipe(v.string(), v.regex(/^(ak|api_key)_[0-9A-Fa-f]{32}$/)) }),
    ),
    sValidator('json', v.partial(v.strictObject({ revocation_reason: v.nullable(v.string()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api_keys/verify', sValidator('json', v.strictObject({ secret: v.string() })), (c) => { throw new Error('Not implemented') })
