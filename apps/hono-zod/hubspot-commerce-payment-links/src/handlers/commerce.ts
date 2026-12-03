import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { PaymentLinkCreateRequestSchema, PaymentLinkUpdateRequestSchema } from '../components'

export const commerceHandler = new Hono()
  .get(
    '/commerce/payment-links/2026-09/payment-links',
    sValidator(
      'query',
      z.object({
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        archived: z
          .stringbool()
          .default(false)
          .meta({ examples: [null] })
          .exactOptional(),
        createdAfter: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] })
          .exactOptional(),
        createdAt: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] })
          .exactOptional(),
        createdBefore: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(20)
          .meta({ examples: [null] })
          .exactOptional(),
        sort: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        updatedAfter: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] })
          .exactOptional(),
        updatedAt: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] })
          .exactOptional(),
        updatedBefore: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/commerce/payment-links/2026-09/payment-links',
    sValidator('json', PaymentLinkCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/commerce/payment-links/2026-09/payment-links/:paymentLinkId',
    sValidator('param', z.object({ paymentLinkId: z.string().meta({ examples: [null] }) })),
    sValidator(
      'query',
      z.object({
        archived: z
          .stringbool()
          .default(false)
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/commerce/payment-links/2026-09/payment-links/:paymentLinkId',
    sValidator('param', z.object({ paymentLinkId: z.string().meta({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/commerce/payment-links/2026-09/payment-links/:paymentLinkId',
    sValidator('param', z.object({ paymentLinkId: z.string().meta({ examples: [null] }) })),
    sValidator('json', PaymentLinkUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
