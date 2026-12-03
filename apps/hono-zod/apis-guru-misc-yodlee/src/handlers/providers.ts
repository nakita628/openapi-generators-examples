import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const providersHandler = new Hono()
  .get(
    '/providers',
    sValidator(
      'query',
      z.object({
        capability: z.string().exactOptional(),
        dataset$filter: z.string().exactOptional(),
        fullAccountNumberFields: z.string().exactOptional(),
        institutionId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        name: z.string().exactOptional(),
        priority: z.string().exactOptional(),
        providerId: z.string().exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        top: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/count',
    sValidator(
      'query',
      z.object({
        capability: z.string().exactOptional(),
        dataset$filter: z.string().exactOptional(),
        fullAccountNumberFields: z.string().exactOptional(),
        name: z.string().exactOptional(),
        priority: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/:providerId',
    sValidator('param', z.object({ providerId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
