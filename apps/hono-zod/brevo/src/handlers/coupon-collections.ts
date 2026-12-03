import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const couponCollectionsHandler = new Hono()
  .get(
    '/couponCollections',
    sValidator(
      'query',
      z.object({
        limit: z.coerce.bigint().pipe(z.int64().min(0n).max(100n)).default(50n).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64().min(0n)).default(0n).exactOptional(),
        sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        sortBy: z
          .enum(['createdAt', 'remainingCoupons', 'expirationDate'])
          .default('createdAt')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/couponCollections',
    sValidator(
      'json',
      z.object({
        defaultCoupon: z
          .string()
          .meta({ description: 'Default coupons collection name', examples: ['Winter'] }),
        expirationDate: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Specify an expiration date for the coupon collection in RFC3339 format. Use null to remove the expiration date.',
            examples: ['2022-01-02T00:00:00Z'],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Name of the coupons collection', examples: ['10%OFF'] }),
        remainingCouponsAlert: z
          .int()
          .meta({
            description:
              'Send a notification alert (email) when the remaining coupons count is equal or fall bellow this number. Use null to disable alerts.',
            examples: [5],
          })
          .exactOptional(),
        remainingDaysAlert: z
          .int()
          .meta({
            description:
              'Send a notification alert (email) when the remaining days until the expiration date are equal or fall bellow this number. Use null to disable alerts.',
            examples: [5],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/couponCollections/:id', sValidator('param', z.object({ id: z.uuidv4() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/couponCollections/:id',
    sValidator('param', z.object({ id: z.uuidv4() })),
    sValidator(
      'json',
      z.object({
        defaultCoupon: z
          .string()
          .meta({
            description: 'A default coupon to be used in case there are no coupons left',
            examples: ['10 OFF'],
          })
          .exactOptional(),
        expirationDate: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Specify an expiration date for the coupon collection in RFC3339 format. Use null to remove the expiration date.',
            examples: ['2024-01-01T00:00:00Z'],
          })
          .exactOptional(),
        remainingCouponsAlert: z
          .int()
          .meta({
            description:
              'Send a notification alert (email) when the remaining coupons count is equal or fall bellow this number. Use null to disable alerts.',
            examples: [5],
          })
          .exactOptional(),
        remainingDaysAlert: z
          .int()
          .meta({
            description:
              'Send a notification alert (email) when the remaining days until the expiration date are equal or fall bellow this number. Use null to disable alerts.',
            examples: [5],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
