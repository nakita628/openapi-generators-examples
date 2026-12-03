import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
                z.object({
                  id: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ description: 'ID of the object created', examples: [122] }),
                  url: z
                    .string()
                    .meta({
                      description: 'URL of the payment request created',
                      examples: ['https://pay.brevo.com/payment/6d4ec0b2b48ef803df4103ve'],
                    })
                    .exactOptional(),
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
      z.object({
        cart: CartSchema,
        configuration: ConfigurationSchema.exactOptional(),
        contactId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Brevo ID of the contact requested to pay.\n', examples: [43] }),
        description: z
          .string()
          .meta({
            description: 'Description of payment request.\n',
            examples: ['Shipping Cost for sending bottles to NYC'],
          })
          .exactOptional(),
        notification: NotificationSchema.exactOptional(),
        reference: z
          .string()
          .meta({
            description: 'Reference of the payment request, it will appear on the payment page.\n',
            examples: ['Invoice #INV0001'],
          }),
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
                z.object({
                  cart: CartSchema,
                  configuration: ConfigurationSchema.exactOptional(),
                  contactId: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({
                      description: 'Brevo ID of the contact requested to pay.\n',
                      examples: [43],
                    })
                    .exactOptional(),
                  notification: NotificationSchema,
                  numberOfRemindersSent: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ description: 'number of reminders sent.\n', examples: [5] })
                    .exactOptional(),
                  reference: z
                    .string()
                    .meta({
                      description:
                        'Reference of the payment request, it will appear on the payment page.\n',
                      examples: ['Invoice #INV0001\n'],
                    }),
                  status: z
                    .enum(['created', 'sent', 'reminderSent', 'paid'])
                    .meta({ description: 'Status of the payment request.', examples: ['paid'] }),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
