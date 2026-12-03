import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const channelsHandler = new Hono()
  .get(
    '/channels',
    sValidator(
      'query',
      z.object({
        region: z.string().exactOptional(),
        lang: z.enum(['en', 'cy', 'ga', 'gd', 'pi']),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels/:channel/broadcasts',
    sValidator('param', z.object({ channel: z.string() })),
    sValidator(
      'query',
      z.object({
        lang: z.enum(['en', 'cy', 'ga', 'gd', 'pi']),
        rights: z.enum(['mobile', 'tv', 'web']).default('web'),
        availability: z.enum(['all', 'available']).default('available'),
        mixin: z.union([z.literal('live'), z.literal('promotions')]).exactOptional(),
        per_page: z.coerce.bigint().pipe(z.int64()),
        from: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels/:channel/highlights',
    sValidator('param', z.object({ channel: z.string() })),
    sValidator(
      'query',
      z.object({
        lang: z.enum(['en', 'cy', 'ga', 'gd', 'pi']),
        rights: z.enum(['mobile', 'tv', 'web']).default('web'),
        availability: z.enum(['all', 'available']).default('available'),
        live: z.stringbool().exactOptional(),
        mixin: z.union([z.literal('live'), z.literal('promotions')]).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels/:channel/programmes',
    sValidator('param', z.object({ channel: z.string() })),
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
  .get(
    '/channels/:channel/schedule/:date',
    sValidator('param', z.object({ channel: z.string(), date: z.string() })),
    sValidator(
      'query',
      z.object({
        lang: z.enum(['en', 'cy', 'ga', 'gd', 'pi']),
        rights: z.enum(['mobile', 'tv', 'web']).default('web'),
        availability: z.enum(['all', 'available']).default('available'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
