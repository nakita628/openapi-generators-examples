import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const apiHandler = new Hono()
  .get(
    '/api/catalog_system/pub/facets/category/:categoryId',
    sValidator('param', z.object({ categoryId: z.string().meta({ examples: ['1'] }) })),
    sValidator(
      'query',
      z.object({
        _from: z
          .string()
          .meta({ examples: ['1'] })
          .exactOptional(),
        _to: z
          .string()
          .meta({ examples: ['50'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z.string().meta({ examples: ['application/json'] }),
        'content-type': z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pub/facets/search/:term',
    sValidator('param', z.object({ term: z.string().meta({ examples: ['2'] }) })),
    sValidator(
      'query',
      z.object({
        map: z.string().meta({ examples: ['c'] }),
        _from: z
          .string()
          .meta({ examples: ['1'] })
          .exactOptional(),
        _to: z
          .string()
          .meta({ examples: ['50'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z.string().meta({ examples: ['application/json'] }),
        'content-type': z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pub/products/crossselling/accessories/:productId',
    sValidator(
      'param',
      z.object({
        productId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z.string().meta({ examples: ['application/json'] }),
        'content-type': z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pub/products/crossselling/showtogether/:productId',
    sValidator(
      'param',
      z.object({
        productId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z.string().meta({ examples: ['application/json'] }),
        'content-type': z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pub/products/crossselling/similars/:productId',
    sValidator(
      'param',
      z.object({
        productId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z.string().meta({ examples: ['application/json'] }),
        'content-type': z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pub/products/crossselling/suggestions/:productId',
    sValidator(
      'param',
      z.object({
        productId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z.string().meta({ examples: ['application/json'] }),
        'content-type': z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pub/products/crossselling/whoboughtalsobought/:productId',
    sValidator('param', z.object({ productId: z.string().meta({ examples: ['1'] }) })),
    sValidator(
      'header',
      z.object({
        accept: z.string().meta({ examples: ['application/json'] }),
        'content-type': z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pub/products/crossselling/whosawalsobought/:productId',
    sValidator('param', z.object({ productId: z.string().meta({ examples: ['1'] }) })),
    sValidator(
      'header',
      z.object({
        accept: z.string().meta({ examples: ['application/json'] }),
        'content-type': z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pub/products/crossselling/whosawalsosaw/:productId',
    sValidator(
      'param',
      z.object({
        productId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z.string().meta({ examples: ['application/json'] }),
        'content-type': z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pub/products/offers/:productId',
    sValidator('param', z.object({ productId: z.string().meta({ examples: ['3'] }) })),
    sValidator(
      'header',
      z.object({
        accept: z.string().meta({ examples: ['application/json'] }),
        'content-type': z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pub/products/offers/:productId/sku/:skuId',
    sValidator(
      'param',
      z.object({
        productId: z.string().meta({ examples: ['3'] }),
        skuId: z.string().meta({ examples: ['5'] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z.string().meta({ examples: ['application/json'] }),
        'content-type': z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pub/products/search',
    sValidator(
      'query',
      z.object({
        _from: z
          .string()
          .meta({ examples: ['1'] })
          .exactOptional(),
        _to: z
          .string()
          .meta({ examples: ['50'] })
          .exactOptional(),
        ft: z
          .string()
          .meta({ examples: ['television'] })
          .exactOptional(),
        fq: z
          .string()
          .meta({ examples: ['C:/1000041/1000049/'] })
          .exactOptional(),
        O: z
          .string()
          .meta({ examples: ['OrderByNameASC'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z.string().meta({ examples: ['application/json'] }),
        'content-type': z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pub/products/search/:product-text-link/p',
    sValidator(
      'param',
      z.object({ 'product-text-link': z.string().meta({ examples: ['blue-shirt'] }) }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z.string().meta({ examples: ['application/json'] }),
        'content-type': z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pub/products/search/:search',
    sValidator('param', z.object({ search: z.string().meta({ examples: ['jacket'] }) })),
    sValidator(
      'header',
      z.object({
        accept: z.string().meta({ examples: ['application/json'] }),
        'content-type': z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
