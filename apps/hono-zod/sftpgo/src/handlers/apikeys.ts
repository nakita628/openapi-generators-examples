import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { APIKeySchema } from '../components'

export const apikeysHandler = new Hono()
  .get(
    '/apikeys',
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        order: z
          .enum(['ASC', 'DESC'])
          .meta({ examples: ['ASC'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/apikeys', sValidator('json', APIKeySchema), (c) => { throw new Error('Not implemented') })
  .get('/apikeys/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/apikeys/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', APIKeySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/apikeys/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
