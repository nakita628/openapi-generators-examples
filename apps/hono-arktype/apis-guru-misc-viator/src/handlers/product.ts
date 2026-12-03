import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const productHandler = new Hono()
  .get(
    '/product',
    sValidator(
      'query',
      type({
        'currencyCode?': 'string',
        'sortOrder?': "'REVIEW_RATING_A' | 'REVIEW_RATING_D' | 'REVIEW_RATING_SUBMISSION_DATE_D'",
        'voucherOption?': "'VOUCHER_PAPER_ONLY' | 'VOUCHER_E'",
        'code?': 'string',
        'showUnavailable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'excludeTourGradeAvailability?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    sValidator('header', type({ 'accept-language': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/product/photos',
    sValidator(
      'query',
      type({
        'topX?': 'string',
        'code?': 'string',
        'showUnavailable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('header', type({ 'accept-language': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/product/reviews',
    sValidator(
      'query',
      type({
        'sortOrder?': "'REVIEW_RATING_A' | 'REVIEW_RATING_D' | 'REVIEW_RATING_SUBMISSION_DATE_D'",
        'topX?': 'string',
        'code?': 'string',
        'showUnavailable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('header', type({ 'accept-language': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
