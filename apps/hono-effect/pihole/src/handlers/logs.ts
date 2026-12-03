import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const logsHandler = new Hono()
  .get('/logs/dnsmasq', (c) => { throw new Error('Not implemented') })
  .get(
    '/logs/ftl',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nextID: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/logs/webserver', (c) => { throw new Error('Not implemented') })
