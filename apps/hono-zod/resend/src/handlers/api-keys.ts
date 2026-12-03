import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CreateApiKeyRequestSchema, UpdateApiKeyRequestSchema } from '../components'

export const apiKeysHandler = new Hono()
  .get(
    '/api-keys',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api-keys', sValidator('json', CreateApiKeyRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/api-keys/:api_key_id',
    sValidator('param', z.object({ api_key_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api-keys/:api_key_id',
    sValidator('param', z.object({ api_key_id: z.string() })),
    sValidator('json', UpdateApiKeyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
