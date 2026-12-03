import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { PricebycontextRequestSchema, SavepriceRequestSchema } from '../components'

export const priceSheetHandler = new Hono()
  .post(
    '/price-sheet',
    sValidator(
      'query',
      v.object({ an: v.pipe(v.string(), v.metadata({ examples: ['{{accountName}}'] })) }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator('json', v.pipe(v.array(SavepriceRequestSchema), v.description(''))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/price-sheet/all/:page/:pageSize',
    sValidator('param', v.object({ page: v.string(), pageSize: v.string() })),
    sValidator(
      'query',
      v.object({ an: v.pipe(v.string(), v.metadata({ examples: ['{{accountName}}'] })) }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/price-sheet/context',
    sValidator(
      'query',
      v.object({ an: v.pipe(v.string(), v.metadata({ examples: ['{{accountName}}'] })) }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator('json', PricebycontextRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/price-sheet/:skuId',
    sValidator('param', v.object({ skuId: v.string() })),
    sValidator(
      'query',
      v.object({ an: v.pipe(v.string(), v.metadata({ examples: ['{{accountName}}'] })) }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/price-sheet/:skuId',
    sValidator('param', v.object({ skuId: v.string() })),
    sValidator(
      'query',
      v.object({ an: v.pipe(v.string(), v.metadata({ examples: ['{{accountName}}'] })) }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/price-sheet/:skuId/:tradePolicy',
    sValidator('param', v.object({ skuId: v.string(), tradePolicy: v.string() })),
    sValidator(
      'query',
      v.object({ an: v.pipe(v.string(), v.metadata({ examples: ['{{accountName}}'] })) }),
    ),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
