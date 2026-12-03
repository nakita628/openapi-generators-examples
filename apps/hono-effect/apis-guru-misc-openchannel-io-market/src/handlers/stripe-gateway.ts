import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const stripeGatewayHandler = new Hono()
  .get(
    '/stripe-gateway/developer/:developerId/accounts',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ developerId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stripe-gateway/developer/:developerId/accounts',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ developerId: Schema.String }))),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ redirectUrl: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stripe-gateway/developer/:developerId/accounts/:stripeId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ developerId: Schema.String, stripeId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stripe-gateway/user/:userId/cards',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stripe-gateway/user/:userId/cards',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.String,
          isDefault: Schema.optionalKey(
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
  .post(
    '/stripe-gateway/user/:userId/cards/:cardId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String, cardId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          isDefault: Schema.optionalKey(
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
          address_city: Schema.optionalKey(Schema.String),
          address_country: Schema.optionalKey(Schema.String),
          address_line1: Schema.optionalKey(Schema.String),
          address_line2: Schema.optionalKey(Schema.String),
          address_state: Schema.optionalKey(Schema.String),
          address_zip: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stripe-gateway/user/:userId/cards/:cardId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String, cardId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
