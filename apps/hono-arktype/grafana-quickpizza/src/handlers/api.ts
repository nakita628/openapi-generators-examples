import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { RatingSchema, RestrictionsSchema } from '../components'

export const apiHandler = new Hono()
  .post('/api/pizza', sValidator('json', RestrictionsSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/pizza/:id',
    sValidator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ingredients/:type',
    sValidator('param', type({ type: "'olive_oil' | 'tomato' | 'mozzarella' | 'topping'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/doughs', (c) => { throw new Error('Not implemented') })
  .get('/api/tools', (c) => { throw new Error('Not implemented') })
  .get('/api/ratings', (c) => { throw new Error('Not implemented') })
  .post('/api/ratings', sValidator('json', RatingSchema), (c) => { throw new Error('Not implemented') })
  .delete('/api/ratings', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/ratings/:id',
    sValidator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/ratings/:id',
    sValidator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('json', RatingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/ratings/:id',
    sValidator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/ratings/:id',
    sValidator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('json', RatingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/users',
    sValidator(
      'json',
      type({
        username: type('string').narrow(
          (data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'),
        ),
        password: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/users/token/login',
    sValidator(
      'query',
      type({
        'set_cookie?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', type({ username: 'string', password: 'string', 'csrf?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/users/token/logout', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/admin/login',
    sValidator('query', type({ user: 'string', password: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/csrf-token', (c) => { throw new Error('Not implemented') })
  .get('/api/quotes', (c) => { throw new Error('Not implemented') })
  .get('/api/names', (c) => { throw new Error('Not implemented') })
  .get('/api/adjectives', (c) => { throw new Error('Not implemented') })
  .get('/api/config', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/status/:status',
    sValidator(
      'param',
      type({
        status: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 100 & number.integer <= 599'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/bytes/:n',
    sValidator(
      'param',
      type({
        n: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/delay/:delay', sValidator('param', type({ delay: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/api/get', (c) => { throw new Error('Not implemented') })
  .delete('/api/delete', (c) => { throw new Error('Not implemented') })
  .post('/api/post', (c) => { throw new Error('Not implemented') })
  .put('/api/put', (c) => { throw new Error('Not implemented') })
  .patch('/api/patch', (c) => { throw new Error('Not implemented') })
  .get('/api/cookies', (c) => { throw new Error('Not implemented') })
  .post('/api/cookies', sValidator('query', type({ 'cookieName?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/api/headers', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/basic-auth/:username/:password',
    sValidator('param', type({ username: 'string', password: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/json', sValidator('query', type({ 'param?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/api/xml', sValidator('query', type({ 'param?': 'string' })), (c) => { throw new Error('Not implemented') })
