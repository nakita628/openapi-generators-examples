import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  StringItemsWrapperSchema,
  UpdatePasswordInfoSchema,
  UserProfileSchema,
} from '../components'

export const usersHandler = new Hono()
  .get('/users', (c) => { throw new Error('Not implemented') })
  .get('/users/:userId', sValidator('param', type({ userId: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/users/:userId/changePassword',
    sValidator('param', type({ userId: 'string' })),
    sValidator('json', UpdatePasswordInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:userId/checkPermissions',
    sValidator('param', type({ userId: 'string' })),
    sValidator('query', type({ 'teamId?': 'string' })),
    sValidator('json', StringItemsWrapperSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/users/:userId/dutyStatus', sValidator('param', type({ userId: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/users/:userId/image',
    sValidator('param', type({ userId: 'string' })),
    sValidator(
      'query',
      type({
        'height?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'width?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/users/:userId/image', sValidator('param', type({ userId: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/users/:userId/profile',
    sValidator('param', type({ userId: 'string' })),
    sValidator('json', UserProfileSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/users/:userId/punchIn', sValidator('param', type({ userId: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/users/:userId/punchInAsManager',
    sValidator('param', type({ userId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/users/:userId/punchOut', sValidator('param', type({ userId: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/users/:userId/setupProgress', sValidator('param', type({ userId: 'string' })), (c) => { throw new Error('Not implemented') })
