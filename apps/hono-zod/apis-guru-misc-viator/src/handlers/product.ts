import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const productHandler = new Hono()
  .get(
    '/product',
    sValidator(
      'query',
      z.object({
        currencyCode: z.string().exactOptional(),
        sortOrder: z
          .enum(['REVIEW_RATING_A', 'REVIEW_RATING_D', 'REVIEW_RATING_SUBMISSION_DATE_D'])
          .exactOptional(),
        voucherOption: z.enum(['VOUCHER_PAPER_ONLY', 'VOUCHER_E']).exactOptional(),
        code: z.string().exactOptional(),
        showUnavailable: z.stringbool().exactOptional(),
        excludeTourGradeAvailability: z.stringbool().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'accept-language': z.string().meta({ examples: ['en-US'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/product/photos',
    sValidator(
      'query',
      z.object({
        topX: z.string().exactOptional(),
        code: z.string().exactOptional(),
        showUnavailable: z.stringbool().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'accept-language': z.string().meta({ examples: ['en-US'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/product/reviews',
    sValidator(
      'query',
      z.object({
        sortOrder: z
          .enum(['REVIEW_RATING_A', 'REVIEW_RATING_D', 'REVIEW_RATING_SUBMISSION_DATE_D'])
          .exactOptional(),
        topX: z.string().exactOptional(),
        code: z.string().exactOptional(),
        showUnavailable: z.stringbool().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'accept-language': z.string().meta({ examples: ['en-US'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
