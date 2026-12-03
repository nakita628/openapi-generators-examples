import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import { HepScriptUpsertSchema } from '../components'

export const scriptsHandler = new Hono()
  .get(
    '/scripts',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'page[limit]': Schema.optionalKey(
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
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(1000),
              ),
          ),
          'filter[profile]': Schema.optionalKey(Schema.String),
          'filter[type]': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/scripts', sValidator('json', Schema.toStandardSchemaV1(HepScriptUpsertSchema)), (c) => { throw new Error('Not implemented') })
  .get(
    '/scripts/:scriptId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ scriptId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/scripts/:scriptId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ scriptId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(HepScriptUpsertSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/scripts/:scriptId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ scriptId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
