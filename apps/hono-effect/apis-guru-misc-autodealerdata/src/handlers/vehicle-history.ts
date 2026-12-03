import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const vehicleHistoryHandler = new Hono().get(
  '/vehicleHistory',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ jwt: Schema.String, vin: Schema.String })),
  ),
  (c) => { throw new Error('Not implemented') },
)
