import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const categoriesHandler = new Hono()
  .get(
    '/categories',
    sValidator('query', z.object({ lang: z.enum(['en', 'cy', 'ga', 'gd', 'pi']) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/:category',
    sValidator('param', z.object({ category: z.string() })),
    sValidator('query', z.object({ lang: z.enum(['en', 'cy', 'ga', 'gd', 'pi']) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/:category/episodes',
    sValidator('param', z.object({ category: z.string() })),
    sValidator(
      'query',
      z.object({
        lang: z.enum(['en', 'cy', 'ga', 'gd', 'pi']),
        rights: z.enum(['mobile', 'tv', 'web']).default('web'),
        availability: z.enum(['all', 'available']).default('available'),
        page: z.coerce.bigint().pipe(z.int64()),
        per_page: z.coerce.bigint().pipe(z.int64()),
        sort: z.enum(['recent', 'popular']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/:category/highlights',
    sValidator('param', z.object({ category: z.string() })),
    sValidator(
      'query',
      z.object({
        lang: z.enum(['en', 'cy', 'ga', 'gd', 'pi']),
        rights: z.enum(['mobile', 'tv', 'web']).default('web'),
        availability: z.enum(['all', 'available']).default('available'),
        mixin: z.union([z.literal('live'), z.literal('promotions')]).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/:category/programmes',
    sValidator('param', z.object({ category: z.string() })),
    sValidator(
      'query',
      z.object({
        lang: z.enum(['en', 'cy', 'ga', 'gd', 'pi']),
        rights: z.enum(['mobile', 'tv', 'web']).default('web'),
        availability: z.enum(['all', 'available']).default('available'),
        page: z.coerce.bigint().pipe(z.int64()),
        per_page: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
