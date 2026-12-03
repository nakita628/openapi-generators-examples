import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const dataExtractsHandler = new Hono()
  .get(
    '/dataExtracts/events',
    sValidator(
      'query',
      z.object({ eventName: z.string(), fromDate: z.string(), toDate: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dataExtracts/userData',
    sValidator(
      'query',
      z.object({ fromDate: z.string(), loginName: z.string(), toDate: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
