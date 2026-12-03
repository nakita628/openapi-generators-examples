import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import { LogRestApiPostSchema } from '../components'

export const logHandler = new Hono()
  .get('/log/', (c) => { throw new Error('Not implemented') })
  .post('/log/', sValidator('json', Schema.toStandardSchemaV1(LogRestApiPostSchema)), (c) => { throw new Error('Not implemented') })
  .get(
    '/log/:pk',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
