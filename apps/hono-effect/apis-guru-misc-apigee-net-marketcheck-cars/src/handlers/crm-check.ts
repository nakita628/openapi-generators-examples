import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const crmCheckHandler = new Hono().get(
  '/crm_check/car/:vin',
  sValidator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        vin: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 10, {
            expected: 'a string of at least 10 characters',
          }),
        ),
      }),
    ),
  ),
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        api_key: Schema.optionalKey(Schema.String),
        sale_date: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 8, {
            expected: 'a string of at least 8 characters',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
