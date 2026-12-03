import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { LineItemRequestSchema } from '../components'

export const ordersHandler = new Hono()
  .post(
    '/orders/:OrderId/cancel',
    sValidator(
      'param',
      v.object({
        OrderId: v.pipe(
          v.string(),
          v.regex(/oo-[a-f0-9]{17}$/),
          v.minCodePoints(1),
          v.maxCodePoints(20),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        OutpostIdentifier: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:outpost\/)?op-[a-f0-9]{17}$/),
            v.minCodePoints(1),
            v.maxCodePoints(180),
          ),
          v.description(' The ID or the Amazon Resource Name (ARN) of the Outpost. '),
        ),
        LineItems: v.pipe(
          v.pipe(v.array(LineItemRequestSchema), v.minLength(1), v.maxLength(20)),
          v.description('The line items that make up the order.'),
        ),
        PaymentOption: v.pipe(
          v.picklist(['ALL_UPFRONT', 'NO_UPFRONT', 'PARTIAL_UPFRONT']),
          v.description('The payment option.'),
        ),
        PaymentTerm: v.optional(
          v.pipe(v.picklist(['THREE_YEARS', 'ONE_YEAR']), v.description('The payment terms.')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orders/:OrderId',
    sValidator(
      'param',
      v.object({
        OrderId: v.pipe(
          v.string(),
          v.regex(/oo-[a-f0-9]{17}$/),
          v.minCodePoints(1),
          v.maxCodePoints(20),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
