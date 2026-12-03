import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import { CartSchema, ConfigurationSchema, NotificationSchema } from '../components'

export const paymentsHandler = new Hono()
  .post(
    '/payments/requests',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cart: CartSchema,
          configuration: Schema.optionalKey(ConfigurationSchema),
          contactId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({
              description: 'Brevo ID of the contact requested to pay.\n',
              jsonSchemaExamples: [43],
            }),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Description of payment request.\n',
              jsonSchemaExamples: ['Shipping Cost for sending bottles to NYC'],
            }),
          ),
          notification: Schema.optionalKey(NotificationSchema),
          reference: Schema.String.annotate({
            description: 'Reference of the payment request, it will appear on the payment page.\n',
            jsonSchemaExamples: ['Invoice #INV0001'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/payments/requests/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/payments/requests/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
