import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const classificationInclusionsHandler = new Hono()
  .get(
    '/classification_inclusions',
    sValidator(
      'query',
      type({
        'ids[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string.uuid[]').narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        ),
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'classification_id?': 'string.uuid',
        'classification_type?':
          "'AlternateFeedType' | 'Genre' | 'Industry' | 'Language' | 'MediaRating'",
        'classified_id?': 'string.uuid',
        'classified_type?': "'Series' | 'Season' | 'Episode'",
        'q?': 'string',
        'sort?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'classification_value' | 'created_at' | 'position'").array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classification_inclusions/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
