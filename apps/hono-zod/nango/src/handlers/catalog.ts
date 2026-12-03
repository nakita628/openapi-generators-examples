import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const catalogHandler = new Hono()
  .get(
    '/catalog/providers',
    sValidator(
      'query',
      z.object({
        search: z.string().min(1).max(255).exactOptional(),
        page: z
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
            z.number().int().min(1).max(100),
          )
          .default(20)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalog/providers/:provider',
    sValidator('param', z.object({ provider: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalog/providers/:provider/functions',
    sValidator('param', z.object({ provider: z.string() })),
    sValidator(
      'query',
      z.object({
        type: z.enum(['sync', 'tool']).exactOptional(),
        search: z.string().min(1).max(255).exactOptional(),
        page: z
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
            z.number().int().min(1).max(100),
          )
          .default(20)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalog/providers/:provider/functions/:name',
    sValidator('param', z.object({ provider: z.string(), name: z.string() })),
    sValidator('query', z.object({ type: z.enum(['sync', 'tool']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
