import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { FeatureCreateInputSchema, FeatureUpdateInputSchema } from '../components'

export const featuresHandler = new Hono()
  .get(
    '/features',
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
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
          per_page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
          search_term: v.pipe(v.string(), v.metadata({ examples: ['seats'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/features', sValidator('json', FeatureCreateInputSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/features/:code',
    sValidator(
      'param',
      v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['seats'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/features/:code',
    sValidator(
      'param',
      v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['seats'] })) }),
    ),
    sValidator('json', FeatureUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/features/:code',
    sValidator(
      'param',
      v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['seats'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/features/:code/privileges/:privilege_code',
    sValidator(
      'param',
      v.object({
        code: v.pipe(v.string(), v.metadata({ examples: ['seats'] })),
        privilege_code: v.pipe(v.string(), v.metadata({ examples: ['max_admins'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
