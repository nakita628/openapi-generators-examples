import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const groupsHandler = new Hono()
  .get(
    '/groups',
    sValidator(
      'query',
      type({
        'name?': 'string',
        'latitude?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'longitude?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'distance?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 0 & number <= 150'),
        'country?': 'string',
        'region?': 'string',
        'postal_code?': 'string',
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/groups/multiple', sValidator('query', type({ group_ids: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/groups/subscribe',
    sValidator(
      'form',
      type({
        group_ids: type('string').describe(
          'A comma separated list of the IDs of the groups to join.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/groups/:group_id', sValidator('param', type({ group_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/groups/:group_id/answers',
    sValidator('param', type({ group_id: 'string' })),
    sValidator('json', type({ '[string]': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/groups/:group_id/contact',
    sValidator('param', type({ group_id: 'string' })),
    sValidator(
      'form',
      type({
        message: type('string').describe('The body of the message.'),
        subject: type('string').describe('The subject of the message.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/groups/:group_id/unsubscribe',
    sValidator('param', type({ group_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
