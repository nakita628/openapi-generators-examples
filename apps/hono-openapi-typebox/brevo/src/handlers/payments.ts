import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ErrorModelSchema,
  CartSchema,
  ConfigurationSchema,
  NotificationSchema,
  ErrorModelResponse,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.Integer({ description: 'ID of the object created', examples: [122] }),
                    url: Type.Optional(
                      Type.String({
                        description: 'URL of the payment request created',
                        examples: ['https://pay.brevo.com/payment/6d4ec0b2b48ef803df4103ve'],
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
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          cart: CartSchema,
          configuration: Type.Optional(ConfigurationSchema),
          contactId: Type.Integer({
            description: 'Brevo ID of the contact requested to pay.\n',
            examples: [43],
          }),
          description: Type.Optional(
            Type.String({
              description: 'Description of payment request.\n',
              examples: ['Shipping Cost for sending bottles to NYC'],
            }),
          ),
          notification: Type.Optional(NotificationSchema),
          reference: Type.String({
            description: 'Reference of the payment request, it will appear on the payment page.\n',
            examples: ['Invoice #INV0001'],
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
                toStandardSchemaV1(
                  Type.Object({
                    cart: CartSchema,
                    configuration: Type.Optional(ConfigurationSchema),
                    contactId: Type.Optional(
                      Type.Integer({
                        description: 'Brevo ID of the contact requested to pay.\n',
                        examples: [43],
                      }),
                    ),
                    notification: NotificationSchema,
                    numberOfRemindersSent: Type.Optional(
                      Type.Integer({ description: 'number of reminders sent.\n', examples: [5] }),
                    ),
                    reference: Type.String({
                      description:
                        'Reference of the payment request, it will appear on the payment page.\n',
                      examples: ['Invoice #INV0001\n'],
                    }),
                    status: Type.Union(
                      [
                        Type.Literal('created'),
                        Type.Literal('sent'),
                        Type.Literal('reminderSent'),
                        Type.Literal('paid'),
                      ],
                      { description: 'Status of the payment request.', examples: ['paid'] },
                    ),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description:
            "Permission denied. Either you don't have access to Brevo Payments or your Brevo Payments account is not validated.",
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Payment request not found.',
        },
      },
      summary: 'Get payment request details',
      description:
        'Retrieve the details of a specific payment request by its ID. The response includes the reference, status (created, sent, reminderSent, or paid), cart details, notification configuration, contact ID, and the number of reminders sent. Returns a `404` error if no payment request matches the provided ID.',
      tags: ['Payments'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description:
            "Permission denied. Either you don't have access to Brevo Payments or your Brevo Payments account is not validated.",
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Payment request not found.',
        },
      },
      summary: 'Delete a payment request.',
      description:
        'Delete a payment request by its UUID. Once deleted, the payment request can no longer be accessed or paid. Returns a `404` error if no payment request matches the provided ID, and a `403` error if Brevo Payments is not activated or the account is not validated.',
      tags: ['Payments'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
