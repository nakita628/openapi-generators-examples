import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import { CssTemplateRestApiPostSchema, CssTemplateRestApiPutSchema } from '../components'

export const cssTemplateHandler = new Hono()
  .get('/css_template/', (c) => { throw new Error('Not implemented') })
  .post(
    '/css_template/',
    sValidator('json', Schema.toStandardSchemaV1(CssTemplateRestApiPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/css_template/', (c) => { throw new Error('Not implemented') })
  .get('/css_template/_info', (c) => { throw new Error('Not implemented') })
  .get(
    '/css_template/related/:column_name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ column_name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/css_template/:pk',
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
  .put(
    '/css_template/:pk',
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
    sValidator('json', Schema.toStandardSchemaV1(CssTemplateRestApiPutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/css_template/:pk',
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
