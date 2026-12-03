import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { PricebycontextRequestSchema, SavepriceRequestSchema } from '../components'

export const priceSheetHandler = new Hono()
  .post(
    '/price-sheet',
    sValidator('query', z.object({ an: z.string().meta({ examples: ['{{accountName}}'] }) })),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    sValidator('json', z.array(SavepriceRequestSchema).meta({ description: '' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/price-sheet/all/:page/:pageSize',
    sValidator('param', z.object({ page: z.string(), pageSize: z.string() })),
    sValidator('query', z.object({ an: z.string().meta({ examples: ['{{accountName}}'] }) })),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/price-sheet/context',
    sValidator('query', z.object({ an: z.string().meta({ examples: ['{{accountName}}'] }) })),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    sValidator('json', PricebycontextRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/price-sheet/:skuId',
    sValidator('param', z.object({ skuId: z.string() })),
    sValidator('query', z.object({ an: z.string().meta({ examples: ['{{accountName}}'] }) })),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/price-sheet/:skuId',
    sValidator('param', z.object({ skuId: z.string() })),
    sValidator('query', z.object({ an: z.string().meta({ examples: ['{{accountName}}'] }) })),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/price-sheet/:skuId/:tradePolicy',
    sValidator('param', z.object({ skuId: z.string(), tradePolicy: z.string() })),
    sValidator('query', z.object({ an: z.string().meta({ examples: ['{{accountName}}'] }) })),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
