import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import { MappingSchemaSchema } from '../components'

export const mappingsHandler = new Hono()
  .get(
    '/mappings',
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
  .post('/mappings', sValidator('json', Schema.toStandardSchemaV1(MappingSchemaSchema)), (c) => { throw new Error('Not implemented') })
  .get(
    '/mappings/:mappingId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ mappingId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mappings/:mappingId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ mappingId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(MappingSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mappings/:mappingId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ mappingId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mappings/fields',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          hepid: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          profile: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
