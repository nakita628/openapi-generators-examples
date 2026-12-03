import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { TopXSchema } from '../components'

export const taxonomyHandler = new Hono()
  .post(
    '/taxonomy/attractions',
    sValidator(
      'header',
      v.object({ 'accept-language': v.pipe(v.string(), v.metadata({ examples: ['en-US'] })) }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          destId: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              '**unique numeric identifier** of the destination in which to search for attractions',
            ),
          ),
          sortOrder: v.pipe(
            v.picklist([
              'SEO_PUBLISHED_DATE_D',
              'SEO_PUBLISHED_DATE_A',
              'SEO_REVIEW_AVG_RATING_D',
              'SEO_REVIEW_AVG_RATING_A',
              'SEO_ALPHABETICAL',
            ]),
            v.description(
              '**sort order** in which to return the results that is *one of*:\n  * `"SEO_PUBLISHED_DATE_D"`: publish date (descending)\n  * `"SEO_PUBLISHED_DATE_A"`: publish date (ascending)\n  * `"SEO_REVIEW_AVG_RATING_D"`: traveler rating (high→low)\n  * `"SEO_REVIEW_AVG_RATING_A"`: traveler rating (low→high)\n  * `"SEO_ALPHABETICAL"`: alphabetical (A→Z)\n',
            ),
          ),
          topX: TopXSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/taxonomy/categories',
    sValidator(
      'query',
      v.partial(
        v.object({
          destId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({ 'accept-language': v.pipe(v.string(), v.metadata({ examples: ['en-US'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/taxonomy/destinations',
    sValidator(
      'header',
      v.object({ 'accept-language': v.pipe(v.string(), v.metadata({ examples: ['en-US'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
