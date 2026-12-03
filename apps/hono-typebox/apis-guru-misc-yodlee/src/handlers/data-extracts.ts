import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const dataExtractsHandler = new Hono()
  .get(
    '/dataExtracts/events',
    tbValidator(
      'query',
      Type.Object({ eventName: Type.String(), fromDate: Type.String(), toDate: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dataExtracts/userData',
    tbValidator(
      'query',
      Type.Object({ fromDate: Type.String(), loginName: Type.String(), toDate: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
