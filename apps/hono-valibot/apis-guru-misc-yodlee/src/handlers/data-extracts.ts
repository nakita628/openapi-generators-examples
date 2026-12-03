import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const dataExtractsHandler = new Hono()
  .get(
    '/dataExtracts/events',
    sValidator(
      'query',
      v.object({ eventName: v.string(), fromDate: v.string(), toDate: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dataExtracts/userData',
    sValidator(
      'query',
      v.object({ fromDate: v.string(), loginName: v.string(), toDate: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
