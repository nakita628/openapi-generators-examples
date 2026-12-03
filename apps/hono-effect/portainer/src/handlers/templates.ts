import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const templatesHandler = new Hono()
  .get('/templates', (c) => { throw new Error('Not implemented') })
  .post(
    '/templates/:id/file',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  .get(
    '/templates/helm',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repo: Schema.String,
          chart: Schema.optionalKey(Schema.String),
          useCache: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/helm/:command',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ command: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repo: Schema.optionalKey(Schema.String),
          chart: Schema.String,
          version: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
