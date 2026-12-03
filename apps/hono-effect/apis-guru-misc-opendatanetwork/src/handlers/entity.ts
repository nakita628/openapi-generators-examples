import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const entityHandler = new Hono()
  .get(
    '/entity/v1',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entity_id: Schema.optionalKey(Schema.String),
          entity_name: Schema.optionalKey(Schema.String),
          entity_type: Schema.optionalKey(Schema.String),
          app_token: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-app-token': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/entity/v1/:relation',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ relation: Schema.Literals(['parent', 'child', 'sibling', 'peer']) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entity_id: Schema.String,
          variable_id: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          app_token: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-app-token': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
