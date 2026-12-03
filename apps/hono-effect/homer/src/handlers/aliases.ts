import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import { AliasStructSchema } from '../components'

export const aliasesHandler = new Hono()
  .get(
    '/aliases',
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
          'page[cursor]': Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          'filter[alias]': Schema.optionalKey(Schema.String),
          'filter[ip]': Schema.optionalKey(Schema.String),
          'filter[capture_id]': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/aliases', sValidator('json', Schema.toStandardSchemaV1(AliasStructSchema)), (c) => { throw new Error('Not implemented') })
  .put(
    '/aliases/:aliasId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ aliasId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(AliasStructSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/aliases/:aliasId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ aliasId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
