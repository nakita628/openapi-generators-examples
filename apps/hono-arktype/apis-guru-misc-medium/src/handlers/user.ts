import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const userHandler = new Hono()
  .get('/user/id_for/:username', sValidator('param', type({ username: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/user/:user_id', sValidator('param', type({ user_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/user/:user_id/articles', sValidator('param', type({ user_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/user/:user_id/followers',
    sValidator('param', type({ user_id: 'string' })),
    sValidator(
      'query',
      type({
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:user_id/following',
    sValidator('param', type({ user_id: 'string' })),
    sValidator(
      'query',
      type({
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/user/:user_id/interests', sValidator('param', type({ user_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/user/:user_id/lists', sValidator('param', type({ user_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/user/:user_id/publications', sValidator('param', type({ user_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/user/:user_id/top_articles', sValidator('param', type({ user_id: 'string' })), (c) => { throw new Error('Not implemented') })
