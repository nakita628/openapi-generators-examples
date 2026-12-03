import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AddRequestResponseSchema,
  CreatePaymentRequestSchema,
  PaymentRequestStateResponseSchema,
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

export const paymentHandler = new Hono()
  .post(
    '/payment/addrequest',
    describeRoute({
      operationId: 'addPaymentRequest',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(AddRequestResponseSchema)) } },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Bad Request',
        },
        '401': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Not Found',
        },
        '409': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Conflict',
        },
      },
      summary:
        'Creates a new payment request. Will return request id to check for transaction state and ergopay url to show the user as QR code',
      tags: ['paymentPortal'],
    }),
    validator('json', toStandardSchemaV1(CreatePaymentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/payment/state/:requestId',
    describeRoute({
      operationId: 'getPaymentState',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(toStandardSchemaV1(PaymentRequestStateResponseSchema)) },
          },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Bad Request',
        },
        '401': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Not Found',
        },
        '409': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Conflict',
        },
      },
      summary:
        'Returns the state of a payment request. Please note that payment requests are purged after some time, so persist the state at your side when needed',
      tags: ['paymentPortal'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ requestId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
