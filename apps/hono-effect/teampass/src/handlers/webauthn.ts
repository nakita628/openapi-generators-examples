import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import { WebauthnCreateBodySchema, WebauthnAssertBodySchema } from '../components'

export const webauthnHandler = new Hono()
  .post(
    '/webauthn/create',
    sValidator('json', Schema.toStandardSchemaV1(WebauthnCreateBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webauthn/list',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rp_id: Schema.optionalKey(Schema.String),
          item_id: Schema.optionalKey(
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
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webauthn/assert',
    sValidator('json', Schema.toStandardSchemaV1(WebauthnAssertBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webauthn/delete',
    sValidator(
      'query',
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
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
