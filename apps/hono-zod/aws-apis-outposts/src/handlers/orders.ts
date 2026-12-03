import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { LineItemRequestSchema } from '../components'

export const ordersHandler = new Hono()
  .post(
    '/orders/:OrderId/cancel',
    sValidator(
      'param',
      z.object({
        OrderId: z
          .string()
          .regex(/oo-[a-f0-9]{17}$/)
          .min(1)
          .max(20),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        OutpostIdentifier: z
          .string()
          .regex(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:outpost\/)?op-[a-f0-9]{17}$/)
          .min(1)
          .max(180)
          .meta({ description: ' The ID or the Amazon Resource Name (ARN) of the Outpost. ' }),
        LineItems: z
          .array(LineItemRequestSchema)
          .min(1)
          .max(20)
          .meta({ description: 'The line items that make up the order.' }),
        PaymentOption: z
          .enum(['ALL_UPFRONT', 'NO_UPFRONT', 'PARTIAL_UPFRONT'])
          .meta({ description: 'The payment option.' }),
        PaymentTerm: z
          .enum(['THREE_YEARS', 'ONE_YEAR'])
          .meta({ description: 'The payment terms.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orders/:OrderId',
    sValidator(
      'param',
      z.object({
        OrderId: z
          .string()
          .regex(/oo-[a-f0-9]{17}$/)
          .min(1)
          .max(20),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
