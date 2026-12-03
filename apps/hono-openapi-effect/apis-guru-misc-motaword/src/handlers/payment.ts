import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  CreditCardSchema,
  ErrorSchema,
  OperationStatusSchema,
  PaymentInfoSchema,
  UpdatePaymentInfoSchema,
} from '../components'

export const paymentHandler = new Hono()
  .get(
    '/payment',
    describeRoute({
      description:
        'Returns billing and saved credit card information for user, and their corporate account if present & allowed.',
      operationId: 'getPaymentInfo',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PaymentInfoSchema)) },
          },
          description:
            'Returns billing and saved card information for user, and their corporate if present.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'UserNotFound UnauthorizedUser',
        },
      },
      summary: 'View your payment and billing info',
      tags: ['User'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment',
    describeRoute({
      description: 'Update your billing and saved credit card information',
      operationId: 'updatePaymentInfo',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PaymentInfoSchema)) },
          },
          description: 'Successful operation',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'UserNotFound',
        },
      },
      summary: 'Update payment info',
      tags: ['User'],
    }),
    validator('json', Schema.toStandardSchemaV1(UpdatePaymentInfoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment/reset-corporate-payment-code',
    describeRoute({
      description:
        "Reset your corporate account's payment code to bypass credit card payment. This will invalidate your current payment code and your users should be aware of this change while ordering translations.",
      operationId: 'resetCorporatePaymentCode',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(CreditCardSchema)) },
          },
          description: 'Credit card content',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'UserNotFound UnauthorizedUser MissingCorporateAccount',
        },
      },
      summary: 'Reset payment code',
      tags: ['Payment'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment/toggle-corporate-auto-charge',
    describeRoute({
      description: 'Toggle (enable/disable) automatic charges on the credit card on file.',
      operationId: 'toggleCorporateAutoCharge',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OperationStatusSchema)),
            },
          },
          description: 'Successful operation',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'UserNotFound UnauthorizedUser MissingCorporateAccount',
        },
      },
      summary: 'Manage automatic charges on your credit card',
      tags: ['Payment'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/payment/:cardId',
    describeRoute({
      operationId: 'getCreditCard',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(CreditCardSchema)) },
          },
          description: 'Credit card content',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'MissingCreditCard',
        },
      },
      summary: 'View saved credit card',
      tags: ['Payment'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cardId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/payment/:cardId/delete',
    describeRoute({
      operationId: 'deleteCreditCard',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OperationStatusSchema)),
            },
          },
          description: 'Successful operation',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description:
            'UserNotFound MissingCorporateAccount MissingParameter MissingCreditCard UnauthorizedUser',
        },
      },
      summary: 'Delete credit card',
      tags: ['Payment'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cardId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment/:cardId/reset-payment-code',
    describeRoute({
      description:
        'Reset the payment code used to bypass credit card payment. This will invalidate your current payment code and your users should be aware of this change while ordering translations.',
      operationId: 'resetCardPaymentCode',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(CreditCardSchema)) },
          },
          description: 'Credit card content',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description:
            'UserNotFound MissingCorporateAccount MissingParameter MissingCreditCard UnauthorizedUser',
        },
      },
      summary: 'Reset credit card payment code',
      tags: ['Payment'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cardId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
