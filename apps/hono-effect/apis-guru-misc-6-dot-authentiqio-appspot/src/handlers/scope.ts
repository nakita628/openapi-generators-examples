import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const scopeHandler = new Hono()
  .post(
    '/scope',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          test: Schema.optionalKey(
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
  .get(
    '/scope/:job',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ job: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/scope/:job',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ job: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scope/:job',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ job: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/scope/:job',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ job: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/scope/:job',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ job: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
