import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CreateLocateRequestSchema, LocateStatusSchema } from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/locates',
    sValidator(
      'query',
      z.object({
        page_token: z
          .string()
          .meta({ examples: ['eyJpZCI6IjU1MGU4NDAwLWUyOWItNDFkNC1hNzE2LTQ0NjY1NTQ0MDAwMCJ9Cg'] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(10000),
          )
          .default(1000)
          .exactOptional(),
        status: LocateStatusSchema.exactOptional(),
        symbol: z.string().exactOptional(),
        start: z.iso.date().exactOptional(),
        end: z.iso.date().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/locates',
    sValidator('header', z.object({ 'idempotency-key': z.string().max(128).exactOptional() })),
    sValidator('json', CreateLocateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/locates/:locate_id', sValidator('param', z.object({ locate_id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .get('/v1/locates/quotes', sValidator('query', z.object({ symbols: z.string() })), (c) => { throw new Error('Not implemented') })
