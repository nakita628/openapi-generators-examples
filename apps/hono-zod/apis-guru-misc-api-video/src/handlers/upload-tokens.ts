import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { TokenCreatePayloadSchema } from '../components'

export const uploadTokensHandler = new Hono()
  .get(
    '/upload-tokens',
    sValidator(
      'query',
      z.object({
        sortBy: z.enum(['createdAt', 'ttl']).exactOptional(),
        sortOrder: z.enum(['asc', 'desc']).exactOptional(),
        currentPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(25)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/upload-tokens', sValidator('json', TokenCreatePayloadSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/upload-tokens/:uploadToken',
    sValidator('param', z.object({ uploadToken: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/upload-tokens/:uploadToken',
    sValidator('param', z.object({ uploadToken: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
