import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const dataExtractsHandler = new Hono()
  .get(
    '/dataExtracts/events',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ eventName: Schema.String, fromDate: Schema.String, toDate: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dataExtracts/userData',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ fromDate: Schema.String, loginName: Schema.String, toDate: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
