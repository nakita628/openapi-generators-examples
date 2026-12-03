import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const addonHandler = new Hono()
  .put('/addon', (c) => { throw new Error('Not implemented') })
  .delete('/addon', (c) => { throw new Error('Not implemented') })
  .get('/addon/linkers', (c) => { throw new Error('Not implemented') })
  .get(
    '/addon/linkers/:linker_key',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ linker_key: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/addon/linkers/:linker_key/values',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ linker_key: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/addon/linkers/:linker_key/values',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ linker_key: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/addon/linkers/:linker_key/values',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ linker_key: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/addon/linkers/:linker_key/values',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ linker_key: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/addon/linkers/:linker_key/values/:value_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          linker_key: Schema.String,
          value_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  .delete(
    '/addon/linkers/:linker_key/values/:value_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          linker_key: Schema.String,
          value_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
