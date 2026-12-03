import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { FeatureCreateInputSchema, FeatureUpdateInputSchema } from '../components'

export const featuresHandler = new Hono()
  .get(
    '/features',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
        search_term: z
          .string()
          .meta({ examples: ['seats'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/features', sValidator('json', FeatureCreateInputSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/features/:code',
    sValidator('param', z.object({ code: z.string().meta({ examples: ['seats'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/features/:code',
    sValidator('param', z.object({ code: z.string().meta({ examples: ['seats'] }) })),
    sValidator('json', FeatureUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/features/:code',
    sValidator('param', z.object({ code: z.string().meta({ examples: ['seats'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/features/:code/privileges/:privilege_code',
    sValidator(
      'param',
      z.object({
        code: z.string().meta({ examples: ['seats'] }),
        privilege_code: z.string().meta({ examples: ['max_admins'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
