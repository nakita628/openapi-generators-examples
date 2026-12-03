import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { TopXSchema } from '../components'

export const taxonomyHandler = new Hono()
  .post(
    '/taxonomy/attractions',
    sValidator('header', type({ 'accept-language': 'string' })),
    sValidator(
      'json',
      type({
        'destId?': type('number.integer').describe(
          '**unique numeric identifier** of the destination in which to search for attractions',
        ),
        'sortOrder?': type(
          "'SEO_PUBLISHED_DATE_D' | 'SEO_PUBLISHED_DATE_A' | 'SEO_REVIEW_AVG_RATING_D' | 'SEO_REVIEW_AVG_RATING_A' | 'SEO_ALPHABETICAL'",
        ).describe(
          '**sort order** in which to return the results that is *one of*:\n  * `"SEO_PUBLISHED_DATE_D"`: publish date (descending)\n  * `"SEO_PUBLISHED_DATE_A"`: publish date (ascending)\n  * `"SEO_REVIEW_AVG_RATING_D"`: traveler rating (high→low)\n  * `"SEO_REVIEW_AVG_RATING_A"`: traveler rating (low→high)\n  * `"SEO_ALPHABETICAL"`: alphabetical (A→Z)\n',
        ),
        'topX?': TopXSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/taxonomy/categories',
    sValidator(
      'query',
      type({
        'destId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'accept-language': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/taxonomy/destinations',
    sValidator('header', type({ 'accept-language': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
