import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { LineItemRequestSchema } from '../components'

export const ordersHandler = new Hono()
  .post(
    '/orders/:OrderId/cancel',
    tbValidator(
      'param',
      Type.Object({
        OrderId: Type.String({ pattern: 'oo-[a-f0-9]{17}$', minLength: 1, maxLength: 20 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        OutpostIdentifier: Type.String({
          pattern: '^(arn:aws([a-z-]+)?:outposts:[a-z\\d-]+:\\d{12}:outpost/)?op-[a-f0-9]{17}$',
          minLength: 1,
          maxLength: 180,
          description: ' The ID or the Amazon Resource Name (ARN) of the Outpost. ',
        }),
        LineItems: Type.Array(LineItemRequestSchema, {
          minItems: 1,
          maxItems: 20,
          description: 'The line items that make up the order.',
        }),
        PaymentOption: Type.Union(
          [
            Type.Literal('ALL_UPFRONT'),
            Type.Literal('NO_UPFRONT'),
            Type.Literal('PARTIAL_UPFRONT'),
          ],
          { description: 'The payment option.' },
        ),
        PaymentTerm: Type.Optional(
          Type.Union([Type.Literal('THREE_YEARS'), Type.Literal('ONE_YEAR')], {
            description: 'The payment terms.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orders/:OrderId',
    tbValidator(
      'param',
      Type.Object({
        OrderId: Type.String({ pattern: 'oo-[a-f0-9]{17}$', minLength: 1, maxLength: 20 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
