import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { TopXSchema } from '../components'

export const taxonomyHandler = new Hono()
  .post(
    '/taxonomy/attractions',
    sValidator('header', z.object({ 'accept-language': z.string().meta({ examples: ['en-US'] }) })),
    sValidator(
      'json',
      z.object({
        destId: z
          .int()
          .meta({
            description:
              '**unique numeric identifier** of the destination in which to search for attractions',
          })
          .exactOptional(),
        sortOrder: z
          .enum([
            'SEO_PUBLISHED_DATE_D',
            'SEO_PUBLISHED_DATE_A',
            'SEO_REVIEW_AVG_RATING_D',
            'SEO_REVIEW_AVG_RATING_A',
            'SEO_ALPHABETICAL',
          ])
          .meta({
            description:
              '**sort order** in which to return the results that is *one of*:\n  * `"SEO_PUBLISHED_DATE_D"`: publish date (descending)\n  * `"SEO_PUBLISHED_DATE_A"`: publish date (ascending)\n  * `"SEO_REVIEW_AVG_RATING_D"`: traveler rating (high→low)\n  * `"SEO_REVIEW_AVG_RATING_A"`: traveler rating (low→high)\n  * `"SEO_ALPHABETICAL"`: alphabetical (A→Z)\n',
          })
          .exactOptional(),
        topX: TopXSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/taxonomy/categories',
    sValidator(
      'query',
      z.object({
        destId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'accept-language': z.string().meta({ examples: ['en-US'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/taxonomy/destinations',
    sValidator('header', z.object({ 'accept-language': z.string().meta({ examples: ['en-US'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
