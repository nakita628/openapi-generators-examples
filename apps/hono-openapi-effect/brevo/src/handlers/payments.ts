import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  ErrorModelSchema,
  CartSchema,
  ConfigurationSchema,
  NotificationSchema,
  ErrorModelResponse,
} from '../components'

export const paymentsHandler = new Hono()
  .post(
    '/payments/requests',
    describeRoute({
      operationId: 'createPaymentRequest',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    id: '6d4ec0b2b48ef803df4103ve',
                    url: 'https://pay.brevo.com/payment/6d4ec0b2b48ef803df4103ve',
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.Union([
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
                        description: 'ID of the object created',
                        jsonSchemaExamples: [122],
                      }),
                    url: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'URL of the payment request created',
                        jsonSchemaExamples: [
                          'https://pay.brevo.com/payment/6d4ec0b2b48ef803df4103ve',
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Payment request created.',
        },
        '400': ErrorModelResponse,
        '401': ErrorModelResponse,
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description:
            "Permission denied. Either you don't have access to Brevo Payments or your Brevo Payments account is not validated.",
        },
      },
      summary: 'Create a payment request',
      description:
        'Create a new payment request for a Brevo contact. The request requires a reference (displayed on the payment page), a contact ID, and a cart with currency and amount in cents. You can optionally configure a custom success redirect URL and enable email notifications with reminders. Returns the payment request ID and its public payment URL. A `403` error is returned if Brevo Payments is not activated or the account is not validated.',
      tags: ['Payments'],
    }),
    validator(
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
    describeRoute({
      operationId: 'getPaymentRequest',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                cart: { currency: 'EUR', specificAmount: 1200 },
                configuration: { customSuccessUrl: 'https://my-company.com/payment-success' },
                contactId: 43,
                notification: { channel: 'email', text: 'Please pay for your yoga class.' },
                numberOfRemindersSent: 5,
                reference: 'Invoice #INV0001\n',
                status: 'paid',
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    cart: CartSchema,
                    configuration: Schema.optionalKey(ConfigurationSchema),
                    contactId: Schema.optionalKey(
                      Schema.Union([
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
                    ),
                    notification: NotificationSchema,
                    numberOfRemindersSent: Schema.optionalKey(
                      Schema.Union([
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
                          description: 'number of reminders sent.\n',
                          jsonSchemaExamples: [5],
                        }),
                    ),
                    reference: Schema.String.annotate({
                      description:
                        'Reference of the payment request, it will appear on the payment page.\n',
                      jsonSchemaExamples: ['Invoice #INV0001\n'],
                    }),
                    status: Schema.Literals(['created', 'sent', 'reminderSent', 'paid']).annotate({
                      description: 'Status of the payment request.',
                      jsonSchemaExamples: ['paid'],
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'Payment request details',
        },
        '400': ErrorModelResponse,
        '401': ErrorModelResponse,
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description:
            "Permission denied. Either you don't have access to Brevo Payments or your Brevo Payments account is not validated.",
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Payment request not found.',
        },
      },
      summary: 'Get payment request details',
      description:
        'Retrieve the details of a specific payment request by its ID. The response includes the reference, status (created, sent, reminderSent, or paid), cart details, notification configuration, contact ID, and the number of reminders sent. Returns a `404` error if no payment request matches the provided ID.',
      tags: ['Payments'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/payments/requests/:id',
    describeRoute({
      operationId: 'deletePaymentRequest',
      responses: {
        '204': { description: 'Payment request deleted successfully.' },
        '401': ErrorModelResponse,
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description:
            "Permission denied. Either you don't have access to Brevo Payments or your Brevo Payments account is not validated.",
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Payment request not found.',
        },
      },
      summary: 'Delete a payment request.',
      description:
        'Delete a payment request by its UUID. Once deleted, the payment request can no longer be accessed or paid. Returns a `404` error if no payment request matches the provided ID, and a `403` error if Brevo Payments is not activated or the account is not validated.',
      tags: ['Payments'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
