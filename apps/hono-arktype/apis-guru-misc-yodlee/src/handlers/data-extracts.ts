import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const dataExtractsHandler = new Hono()
  .get(
    '/dataExtracts/events',
    sValidator('query', type({ eventName: 'string', fromDate: 'string', toDate: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dataExtracts/userData',
    sValidator('query', type({ fromDate: 'string', loginName: 'string', toDate: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
