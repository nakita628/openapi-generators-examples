import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const channelsHandler = new Hono()
  .get(
    '/channels',
    sValidator(
      'query',
      v.object({
        region: v.optional(v.string()),
        lang: v.picklist(['en', 'cy', 'ga', 'gd', 'pi']),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels/:channel/broadcasts',
    sValidator('param', v.object({ channel: v.string() })),
    sValidator(
      'query',
      v.object({
        lang: v.picklist(['en', 'cy', 'ga', 'gd', 'pi']),
        rights: v.optional(v.picklist(['mobile', 'tv', 'web']), 'web'),
        availability: v.optional(v.picklist(['all', 'available']), 'available'),
        mixin: v.optional(v.union([v.literal('live'), v.literal('promotions')])),
        per_page: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        from: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels/:channel/highlights',
    sValidator('param', v.object({ channel: v.string() })),
    sValidator(
      'query',
      v.object({
        lang: v.picklist(['en', 'cy', 'ga', 'gd', 'pi']),
        rights: v.optional(v.picklist(['mobile', 'tv', 'web']), 'web'),
        availability: v.optional(v.picklist(['all', 'available']), 'available'),
        live: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        mixin: v.optional(v.union([v.literal('live'), v.literal('promotions')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels/:channel/programmes',
    sValidator('param', v.object({ channel: v.string() })),
    sValidator(
      'query',
      v.object({
        lang: v.picklist(['en', 'cy', 'ga', 'gd', 'pi']),
        rights: v.optional(v.picklist(['mobile', 'tv', 'web']), 'web'),
        availability: v.optional(v.picklist(['all', 'available']), 'available'),
        page: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        per_page: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels/:channel/schedule/:date',
    sValidator('param', v.object({ channel: v.string(), date: v.string() })),
    sValidator(
      'query',
      v.object({
        lang: v.picklist(['en', 'cy', 'ga', 'gd', 'pi']),
        rights: v.optional(v.picklist(['mobile', 'tv', 'web']), 'web'),
        availability: v.optional(v.picklist(['all', 'available']), 'available'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
