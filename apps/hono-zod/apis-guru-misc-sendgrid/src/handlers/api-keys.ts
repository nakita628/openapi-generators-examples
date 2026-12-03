import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const apiKeysHandler = new Hono()
  .get(
    '/api_keys',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api_keys',
    sValidator(
      'header',
      z.object({
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z
        .object({
          name: z.string().meta({ description: 'The name you will use to describe this API Key.' }),
          scopes: z
            .array(z.string())
            .meta({
              description: 'The individual permissions that you are giving to this API Key.',
            })
            .exactOptional(),
        })
        .meta({
          examples: [{ name: 'My API Key', scopes: ['mail.send', 'alerts.create', 'alerts.read'] }],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api_keys/:api_key_id',
    sValidator('param', z.object({ api_key_id: z.string() })),
    sValidator(
      'header',
      z.object({
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api_keys/:api_key_id',
    sValidator('param', z.object({ api_key_id: z.string() })),
    sValidator(
      'header',
      z.object({
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z
        .object({ name: z.string(), scopes: z.array(z.string()).exactOptional() })
        .meta({
          examples: [
            { name: 'Profiles key', scopes: ['user.profile.read', 'user.profile.update'] },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api_keys/:api_key_id',
    sValidator('param', z.object({ api_key_id: z.string() })),
    sValidator(
      'header',
      z.object({
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api_keys/:api_key_id',
    sValidator('param', z.object({ api_key_id: z.string() })),
    sValidator(
      'header',
      z.object({
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z
        .object({ name: z.string().meta({ description: 'The new name of the API Key.' }) })
        .meta({ examples: [{ name: 'A New Hope' }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
