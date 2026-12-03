import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const apiKeysHandler = new Hono()
  .get(
    '/api_keys',
    sValidator(
      'query',
      z.object({
        type: z.string().min(3).default('api_key').exactOptional(),
        subject: z.string().regex(/^(user|org|mch|scim)_\w{27}$/),
        include_invalid: z.enum(['true', 'false']).default('false').exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1).max(100),
          )
          .default(10)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number().min(0),
              )
              .nullable()
              .default(0),
          )
          .exactOptional(),
        query: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api_keys',
    sValidator(
      'json',
      z.strictObject({
        type: z.string().min(3).max(25).default('api_key').exactOptional(),
        name: z
          .string()
          .regex(/^(\S(.*\S)?)?$/)
          .min(3),
        description: z.string().max(255).nullable().exactOptional(),
        subject: z.string().regex(/^(user|org|mch|scim)_\w{27}$/),
        claims: z.any().nullable().exactOptional(),
        scopes: z.array(z.string()).default([]).exactOptional(),
        created_by: z
          .string()
          .regex(/^user_\w{27}$/)
          .nullable()
          .exactOptional(),
        seconds_until_expiration: z.number().positive().max(2147483647).nullable().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api_keys/:apiKeyID',
    sValidator('param', z.object({ apiKeyID: z.string().regex(/^(ak|api_key)_[0-9A-Fa-f]{32}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api_keys/:apiKeyID',
    sValidator('param', z.object({ apiKeyID: z.string().regex(/^(ak|api_key)_[0-9A-Fa-f]{32}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api_keys/:apiKeyID',
    sValidator('param', z.object({ apiKeyID: z.string().regex(/^(ak|api_key)_[0-9A-Fa-f]{32}$/) })),
    sValidator(
      'json',
      z.strictObject({
        claims: z.any().nullable().exactOptional(),
        scopes: z.array(z.string()).exactOptional(),
        description: z.string().max(255).nullable().exactOptional(),
        subject: z
          .string()
          .regex(/^(user|org|mch|scim)_\w{27}$/)
          .exactOptional(),
        seconds_until_expiration: z.number().positive().max(2147483647).nullable().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api_keys/:apiKeyID/secret',
    sValidator('param', z.object({ apiKeyID: z.string().regex(/^(ak|api_key)_[0-9A-Fa-f]{32}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api_keys/:apiKeyID/revoke',
    sValidator('param', z.object({ apiKeyID: z.string().regex(/^(ak|api_key)_[0-9A-Fa-f]{32}$/) })),
    sValidator(
      'json',
      z.strictObject({ revocation_reason: z.string().nullable().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api_keys/verify', sValidator('json', z.strictObject({ secret: z.string() })), (c) => { throw new Error('Not implemented') })
