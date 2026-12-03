import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
                type({
                  id: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .describe('ID of the object created'),
                  'url?': type('string').describe('URL of the payment request created'),
                }),
              ),
            },
          },
          description: 'Payment request created.',
        },
        '400': ErrorModelResponse,
        '401': ErrorModelResponse,
        '403': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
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
      type({
        cart: CartSchema,
        'configuration?': ConfigurationSchema,
        contactId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Brevo ID of the contact requested to pay.\n'),
        'description?': type('string').describe('Description of payment request.\n'),
        'notification?': NotificationSchema,
        reference: type('string').describe(
          'Reference of the payment request, it will appear on the payment page.\n',
        ),
      }),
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
                type({
                  cart: CartSchema,
                  'configuration?': ConfigurationSchema,
                  'contactId?': type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .describe('Brevo ID of the contact requested to pay.\n'),
                  notification: NotificationSchema,
                  'numberOfRemindersSent?': type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .describe('number of reminders sent.\n'),
                  reference: type('string').describe(
                    'Reference of the payment request, it will appear on the payment page.\n',
                  ),
                  status: type("'created' | 'sent' | 'reminderSent' | 'paid'").describe(
                    'Status of the payment request.',
                  ),
                }),
              ),
            },
          },
          description: 'Payment request details',
        },
        '400': ErrorModelResponse,
        '401': ErrorModelResponse,
        '403': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description:
            "Permission denied. Either you don't have access to Brevo Payments or your Brevo Payments account is not validated.",
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Payment request not found.',
        },
      },
      summary: 'Get payment request details',
      description:
        'Retrieve the details of a specific payment request by its ID. The response includes the reference, status (created, sent, reminderSent, or paid), cart details, notification configuration, contact ID, and the number of reminders sent. Returns a `404` error if no payment request matches the provided ID.',
      tags: ['Payments'],
    }),
    validator('param', type({ id: 'string' })),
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
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description:
            "Permission denied. Either you don't have access to Brevo Payments or your Brevo Payments account is not validated.",
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Payment request not found.',
        },
      },
      summary: 'Delete a payment request.',
      description:
        'Delete a payment request by its UUID. Once deleted, the payment request can no longer be accessed or paid. Returns a `404` error if no payment request matches the provided ID, and a `403` error if Brevo Payments is not activated or the account is not validated.',
      tags: ['Payments'],
    }),
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
