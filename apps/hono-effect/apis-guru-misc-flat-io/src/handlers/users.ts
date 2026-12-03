import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const usersHandler = new Hono()
  .get(
    '/users/:user',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ user: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user/likes',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ user: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user/scores',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ user: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
