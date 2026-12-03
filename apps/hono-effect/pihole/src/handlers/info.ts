import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const infoHandler = new Hono()
  .get('/info/client', (c) => { throw new Error('Not implemented') })
  .get('/info/system', (c) => { throw new Error('Not implemented') })
  .get('/info/database', (c) => { throw new Error('Not implemented') })
  .get('/info/ftl', (c) => { throw new Error('Not implemented') })
  .get('/info/host', (c) => { throw new Error('Not implemented') })
  .get('/info/sensors', (c) => { throw new Error('Not implemented') })
  .get('/info/version', (c) => { throw new Error('Not implemented') })
  .get('/info/messages', (c) => { throw new Error('Not implemented') })
  .delete(
    '/info/messages/:message_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  .get('/info/messages/count', (c) => { throw new Error('Not implemented') })
  .get('/info/metrics', (c) => { throw new Error('Not implemented') })
  .get('/info/login', (c) => { throw new Error('Not implemented') })
