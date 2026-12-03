import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { RoleSchema } from '../components'

export const rolesHandler = new Hono()
  .get(
    '/roles',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          offset: Schema.optionalKey(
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
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          order_by: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/roles', sValidator('json', Schema.toStandardSchemaV1(RoleSchema)), (c) => { throw new Error('Not implemented') })
  .get(
    '/roles/:role_name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ role_name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/roles/:role_name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ role_name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/roles/:role_name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ role_name: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          update_mask: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RoleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
