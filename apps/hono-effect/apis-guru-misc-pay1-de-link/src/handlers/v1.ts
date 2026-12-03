import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { LinkCreateRequestSchema } from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/payment-links',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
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
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
          merchantId: Schema.String.check(Schema.isPattern(/[0-9]+/)),
          accountId: Schema.String.check(Schema.isPattern(/[0-9]+/)),
          portalId: Schema.String.check(Schema.isPattern(/[0-9]+/)),
          mode: Schema.String.check(Schema.isPattern(/live|test/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/payment-links',
    sValidator('json', Schema.toStandardSchemaV1(LinkCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payment-links/:linkId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          linkId: Schema.String.check(Schema.isPattern(/[0N1RWU4X6F8Z9ALBQC3EG5HJKM2PS7TVDY]{32}/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/payment-links/:linkId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          linkId: Schema.String.check(Schema.isPattern(/[0N1RWU4X6F8Z9ALBQC3EG5HJKM2PS7TVDY]{32}/)),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(LinkCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
