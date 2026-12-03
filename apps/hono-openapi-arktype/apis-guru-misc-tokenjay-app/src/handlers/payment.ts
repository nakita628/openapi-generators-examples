import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AddRequestResponseSchema,
  CreatePaymentRequestSchema,
  PaymentRequestStateResponseSchema,
} from '../components'

export const paymentHandler = new Hono()
  .post(
    '/payment/addrequest',
    describeRoute({
      operationId: 'addPaymentRequest',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(AddRequestResponseSchema) } },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(type('string')) } },
          description: 'Bad Request',
        },
        '401': {
          content: { '*/*': { schema: resolver(type('string')) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { '*/*': { schema: resolver(type('string')) } },
          description: 'Not Found',
        },
        '409': {
          content: { '*/*': { schema: resolver(type('string')) } },
          description: 'Conflict',
        },
      },
      summary:
        'Creates a new payment request. Will return request id to check for transaction state and ergopay url to show the user as QR code',
      tags: ['paymentPortal'],
    }),
    validator('json', CreatePaymentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/payment/state/:requestId',
    describeRoute({
      operationId: 'getPaymentState',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(PaymentRequestStateResponseSchema) } },
          description: 'OK',
        },
        '400': {
          content: { '*/*': { schema: resolver(type('string')) } },
          description: 'Bad Request',
        },
        '401': {
          content: { '*/*': { schema: resolver(type('string')) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { '*/*': { schema: resolver(type('string')) } },
          description: 'Not Found',
        },
        '409': {
          content: { '*/*': { schema: resolver(type('string')) } },
          description: 'Conflict',
        },
      },
      summary:
        'Returns the state of a payment request. Please note that payment requests are purged after some time, so persist the state at your side when needed',
      tags: ['paymentPortal'],
    }),
    validator('param', type({ requestId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
