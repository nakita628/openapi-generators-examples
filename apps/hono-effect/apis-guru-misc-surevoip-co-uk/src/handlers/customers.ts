import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const customersHandler = new Hono()
  .get('/customers', (c) => { throw new Error('Not implemented') })
  .get(
    '/customers/:account',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:account/announcements',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:account/announcements/:announcement_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ announcement_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/customers/:account/announcements/:announcement_id', (c) => { throw new Error('Not implemented') })
