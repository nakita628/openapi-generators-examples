import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import { UpdateDropsEntitlementsBodySchema } from '../components'

export const entitlementsHandler = new Hono()
  .get(
    '/entitlements/drops',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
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
          user_id: Schema.optionalKey(Schema.String),
          game_id: Schema.optionalKey(Schema.String),
          fulfillment_status: Schema.optionalKey(Schema.Literals(['CLAIMED', 'FULFILLED'])),
          after: Schema.optionalKey(Schema.String),
          first: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/entitlements/drops',
    sValidator('json', Schema.toStandardSchemaV1(UpdateDropsEntitlementsBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
