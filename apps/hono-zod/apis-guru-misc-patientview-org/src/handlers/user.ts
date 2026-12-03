import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const userHandler = new Hono()
  .get(
    '/user/:userId/availableobservationheadings',
    sValidator('param', z.object({ userId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userId/observations',
    sValidator('param', z.object({ userId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'query',
      z.object({
        code: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        limit: z.coerce.bigint().pipe(z.int64()),
        offset: z.coerce.bigint().pipe(z.int64()),
        orderDirection: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userId/observations/:code',
    sValidator('param', z.object({ userId: z.coerce.bigint().pipe(z.int64()), code: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userId/observations/:code/patiententered',
    sValidator('param', z.object({ userId: z.coerce.bigint().pipe(z.int64()), code: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userId/patiententeredobservationheadings',
    sValidator('param', z.object({ userId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
