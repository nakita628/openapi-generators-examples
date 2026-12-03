import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { VehicleRequestSchema } from '../components'

export const v1Handler = new Hono().post(
  '/v1/vehicles',
  sValidator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-api-key': Schema.String,
        'x-correlation-id': Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(VehicleRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
