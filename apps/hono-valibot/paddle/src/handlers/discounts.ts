import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  DiscountCreateSchema,
  DiscountIncludeEnumSchema,
  DiscountStatusQueryEnumSchema,
  DiscountModeQueryEnumSchema,
  DiscountUpdateSchema,
} from '../components'

export const discountsHandler = new Hono()
  .get(
    '/discounts',
    sValidator(
      'query',
      v.object({
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        after: v.optional(v.string()),
        per_page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(200),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(DiscountIncludeEnumSchema),
          ),
        ),
        code: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        order_by: v.optional(v.string(), 'id[DESC]'),
        status: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(DiscountStatusQueryEnumSchema),
          ),
          ['active'],
        ),
        mode: v.optional(DiscountModeQueryEnumSchema),
        discount_group_id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'skip-count': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/discounts', sValidator('json', DiscountCreateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/discounts/:discount_id',
    sValidator(
      'param',
      v.object({ discount_id: v.pipe(v.string(), v.regex(/^dsc_[a-z\d]{26}$/)) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          include: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(DiscountIncludeEnumSchema),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/discounts/:discount_id',
    sValidator(
      'param',
      v.object({ discount_id: v.pipe(v.string(), v.regex(/^dsc_[a-z\d]{26}$/)) }),
    ),
    sValidator('json', DiscountUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
