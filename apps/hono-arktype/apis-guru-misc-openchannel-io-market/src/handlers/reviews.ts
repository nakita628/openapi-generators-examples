import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const reviewsHandler = new Hono()
  .get(
    '/reviews',
    sValidator(
      'query',
      type({
        'query?': 'string',
        'sort?': 'string',
        'pageNumber?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/reviews',
    sValidator(
      'query',
      type({
        appId: 'string',
        userId: 'string',
        'userAccountId?': 'string',
        headline: 'string',
        rating: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 500'),
        description: 'string',
        'type?': 'string',
        'mustOwnApp?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'autoApprove?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'customData?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/reviews/:reviewId', sValidator('param', type({ reviewId: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/reviews/:reviewId',
    sValidator('param', type({ reviewId: 'string' })),
    sValidator(
      'query',
      type({
        userId: 'string',
        userAccountId: 'string',
        headline: 'string',
        rating: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 500'),
        description: 'string',
        'customData?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/reviews/:reviewId',
    sValidator('param', type({ reviewId: 'string' })),
    sValidator('query', type({ userId: 'string', 'userAccountId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/reviews/:reviewId',
    sValidator('param', type({ reviewId: 'string' })),
    sValidator(
      'query',
      type({
        userId: 'string',
        'userAccountId?': 'string',
        'headline?': 'string',
        'rating?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 500'),
        'description?': 'string',
        'customData?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
