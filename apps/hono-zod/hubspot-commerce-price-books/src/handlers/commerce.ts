import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  BatchInputPriceBookAddProductRequestSchema,
  BatchInputPriceBookItemBatchUpdateInputSchema,
  BatchInputSimplePublicObjectIdSchema,
  PriceBookAddProductRequestSchema,
  PriceBookCreateRequestSchema,
  PriceBookItemUpdateRequestSchema,
  PriceBookUpdateRequestSchema,
} from '../components'

export const commerceHandler = new Hono()
  .get(
    '/commerce/price-books/2026-09/price-books',
    sValidator(
      'query',
      z.object({
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        archived: z
          .stringbool()
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/commerce/price-books/2026-09/price-books',
    sValidator('json', PriceBookCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/commerce/price-books/2026-09/price-books/:priceBookId',
    sValidator(
      'param',
      z.object({
        priceBookId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        archived: z
          .stringbool()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/commerce/price-books/2026-09/price-books/:priceBookId',
    sValidator(
      'param',
      z.object({
        priceBookId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/commerce/price-books/2026-09/price-books/:priceBookId',
    sValidator(
      'param',
      z.object({
        priceBookId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] }),
      }),
    ),
    sValidator('json', PriceBookUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/commerce/price-books/2026-09/price-books/:priceBookId/activate',
    sValidator(
      'param',
      z.object({
        priceBookId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/commerce/price-books/2026-09/price-books/:priceBookId/deactivate',
    sValidator(
      'param',
      z.object({
        priceBookId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/commerce/price-books/2026-09/price-books/:priceBookId/items',
    sValidator(
      'param',
      z.object({
        priceBookId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        properties: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().meta({ examples: [null] })),
          )
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/commerce/price-books/2026-09/price-books/:priceBookId/items',
    sValidator(
      'param',
      z.object({
        priceBookId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] }),
      }),
    ),
    sValidator('json', PriceBookAddProductRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/commerce/price-books/2026-09/price-books/:priceBookId/items/batch/archive',
    sValidator(
      'param',
      z.object({
        priceBookId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] }),
      }),
    ),
    sValidator('json', BatchInputSimplePublicObjectIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/commerce/price-books/2026-09/price-books/:priceBookId/items/batch/create',
    sValidator(
      'param',
      z.object({
        priceBookId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] }),
      }),
    ),
    sValidator('json', BatchInputPriceBookAddProductRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/commerce/price-books/2026-09/price-books/:priceBookId/items/batch/update',
    sValidator(
      'param',
      z.object({
        priceBookId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] }),
      }),
    ),
    sValidator('json', BatchInputPriceBookItemBatchUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/commerce/price-books/2026-09/price-books/:priceBookId/items/:priceBookItemId',
    sValidator(
      'param',
      z.object({
        priceBookId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] }),
        priceBookItemId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        archived: z
          .stringbool()
          .meta({ examples: [null] })
          .exactOptional(),
        properties: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().meta({ examples: [null] })),
          )
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/commerce/price-books/2026-09/price-books/:priceBookId/items/:priceBookItemId',
    sValidator(
      'param',
      z.object({
        priceBookId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] }),
        priceBookItemId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/commerce/price-books/2026-09/price-books/:priceBookId/items/:priceBookItemId',
    sValidator(
      'param',
      z.object({
        priceBookId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] }),
        priceBookItemId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        archived: z
          .stringbool()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    sValidator('json', PriceBookItemUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/commerce/price-books/2026-09/price-books/:priceBookId/validate',
    sValidator(
      'param',
      z.object({
        priceBookId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
