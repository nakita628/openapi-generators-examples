import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const apiHandler = new Hono()
  .get(
    '/api/catalog_system/pub/facets/category/:categoryId',
    sValidator(
      'param',
      v.object({ categoryId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          _from: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
          _to: v.pipe(v.string(), v.metadata({ examples: ['50'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pub/facets/search/:term',
    sValidator('param', v.object({ term: v.pipe(v.string(), v.metadata({ examples: ['2'] })) })),
    sValidator(
      'query',
      v.object({
        map: v.pipe(v.string(), v.metadata({ examples: ['c'] })),
        _from: v.optional(v.pipe(v.string(), v.metadata({ examples: ['1'] }))),
        _to: v.optional(v.pipe(v.string(), v.metadata({ examples: ['50'] }))),
      }),
    ),
    sValidator(
      'header',
      v.object({
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pub/products/crossselling/accessories/:productId',
    sValidator(
      'param',
      v.object({
        productId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pub/products/crossselling/showtogether/:productId',
    sValidator(
      'param',
      v.object({
        productId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pub/products/crossselling/similars/:productId',
    sValidator(
      'param',
      v.object({
        productId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pub/products/crossselling/suggestions/:productId',
    sValidator(
      'param',
      v.object({
        productId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pub/products/crossselling/whoboughtalsobought/:productId',
    sValidator(
      'param',
      v.object({ productId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) }),
    ),
    sValidator(
      'header',
      v.object({
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pub/products/crossselling/whosawalsobought/:productId',
    sValidator(
      'param',
      v.object({ productId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) }),
    ),
    sValidator(
      'header',
      v.object({
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pub/products/crossselling/whosawalsosaw/:productId',
    sValidator(
      'param',
      v.object({
        productId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pub/products/offers/:productId',
    sValidator(
      'param',
      v.object({ productId: v.pipe(v.string(), v.metadata({ examples: ['3'] })) }),
    ),
    sValidator(
      'header',
      v.object({
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pub/products/offers/:productId/sku/:skuId',
    sValidator(
      'param',
      v.object({
        productId: v.pipe(v.string(), v.metadata({ examples: ['3'] })),
        skuId: v.pipe(v.string(), v.metadata({ examples: ['5'] })),
      }),
    ),
    sValidator(
      'header',
      v.object({
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pub/products/search',
    sValidator(
      'query',
      v.partial(
        v.object({
          _from: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
          _to: v.pipe(v.string(), v.metadata({ examples: ['50'] })),
          ft: v.pipe(v.string(), v.metadata({ examples: ['television'] })),
          fq: v.pipe(v.string(), v.metadata({ examples: ['C:/1000041/1000049/'] })),
          O: v.pipe(v.string(), v.metadata({ examples: ['OrderByNameASC'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pub/products/search/:product-text-link/p',
    sValidator(
      'param',
      v.object({
        'product-text-link': v.pipe(v.string(), v.metadata({ examples: ['blue-shirt'] })),
      }),
    ),
    sValidator(
      'header',
      v.object({
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pub/products/search/:search',
    sValidator(
      'param',
      v.object({ search: v.pipe(v.string(), v.metadata({ examples: ['jacket'] })) }),
    ),
    sValidator(
      'header',
      v.object({
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
