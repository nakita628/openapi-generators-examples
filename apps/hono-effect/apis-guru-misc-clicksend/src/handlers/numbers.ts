import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const numbersHandler = new Hono()
  .get('/numbers', (c) => { throw new Error('Not implemented') })
  .post(
    '/numbers/buy/:dedicated_number',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ dedicated_number: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/numbers/search/:country?:search=1&:search_type=2',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          country: Schema.String,
          search: Schema.String,
          search_type: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
