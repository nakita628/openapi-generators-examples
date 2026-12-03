import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const productHandler = new Hono()
  .get(
    '/product',
    sValidator(
      'query',
      v.partial(
        v.object({
          currencyCode: v.string(),
          sortOrder: v.picklist([
            'REVIEW_RATING_A',
            'REVIEW_RATING_D',
            'REVIEW_RATING_SUBMISSION_DATE_D',
          ]),
          voucherOption: v.picklist(['VOUCHER_PAPER_ONLY', 'VOUCHER_E']),
          code: v.string(),
          showUnavailable: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          excludeTourGradeAvailability: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({ 'accept-language': v.pipe(v.string(), v.metadata({ examples: ['en-US'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/product/photos',
    sValidator(
      'query',
      v.partial(
        v.object({
          topX: v.string(),
          code: v.string(),
          showUnavailable: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({ 'accept-language': v.pipe(v.string(), v.metadata({ examples: ['en-US'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/product/reviews',
    sValidator(
      'query',
      v.partial(
        v.object({
          sortOrder: v.picklist([
            'REVIEW_RATING_A',
            'REVIEW_RATING_D',
            'REVIEW_RATING_SUBMISSION_DATE_D',
          ]),
          topX: v.string(),
          code: v.string(),
          showUnavailable: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({ 'accept-language': v.pipe(v.string(), v.metadata({ examples: ['en-US'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
