import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import { HepsubSchemaSchema } from '../components'

export const hepsubsHandler = new Hono()
  .get(
    '/hepsubs',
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
          'filter[profile]': Schema.optionalKey(Schema.String),
          'filter[hepid]': Schema.optionalKey(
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
          'filter[hep_alias]': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/hepsubs', sValidator('json', Schema.toStandardSchemaV1(HepsubSchemaSchema)), (c) => { throw new Error('Not implemented') })
  .get(
    '/hepsubs/:hepsubId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ hepsubId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/hepsubs/:hepsubId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ hepsubId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(HepsubSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/hepsubs/:hepsubId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ hepsubId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
