import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { SubscriptionUpdateSchema } from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/subscriptions',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          productGroupKeys: Schema.optionalKey(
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
          includes: Schema.optionalKey(
            Schema.Union([Schema.Literal('addons'), Schema.Literal('relations')]),
          ),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
          sort: Schema.Literals(['expiresAt', '-expiresAt']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('-expiresAt')),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-shopper-id': Schema.optionalKey(Schema.String),
          'x-market-id': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('en-US')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/subscriptions/productGroups',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-shopper-id': Schema.optionalKey(Schema.String),
          'x-market-id': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('en-US')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/subscriptions/:subscriptionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ subscriptionId: Schema.String })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-shopper-id': Schema.optionalKey(Schema.String),
          'x-market-id': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('en-US')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/subscriptions/:subscriptionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ subscriptionId: Schema.String })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-shopper-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/subscriptions/:subscriptionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ subscriptionId: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SubscriptionUpdateSchema)),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          paymentProfileId: Schema.optionalKey(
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
              .check(Schema.isInt())
              .annotate({
                description:
                  'Unique identifier of the payment profile you want to be used for automatic renewal',
              }),
          ),
          renewAuto: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description: 'Whether or not you want the Subscription renew automatically',
              }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
