import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ErrorSchema, PaymentMethodSchema, PaymentMethodUpdateInputSchema } from '../components'

export const paymentMethodsHandler = new Hono()
  .get(
    '/payment-methods/:id',
    describeRoute({
      description: 'Returns a payment method',
      operationId: 'findPaymentMethodById',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PaymentMethodSchema) } },
          description: 'ok',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'not found',
        },
      },
      summary: 'Retrieve a payment method',
      tags: ['PaymentMethods'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator(
      'query',
      z.object({
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/payment-methods/:id',
    describeRoute({
      description: 'Updates the payment method.',
      operationId: 'updatePaymentMethod',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PaymentMethodSchema) } },
          description: 'ok',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'not found',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unprocessable entity',
        },
      },
      summary: 'Update the payment method',
      tags: ['PaymentMethods'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator(
      'query',
      z.object({
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    validator('json', PaymentMethodUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/payment-methods/:id',
    describeRoute({
      description: 'Deletes the payment method.',
      operationId: 'deletePaymentMethod',
      responses: {
        '204': { description: 'no content' },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'not found',
        },
      },
      summary: 'Delete the payment method',
      tags: ['PaymentMethods'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
