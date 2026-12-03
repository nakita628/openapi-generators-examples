import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  IdSchema,
  UserEmailSchema,
  UserIsAdminSchema,
  UserNameSchema,
  UserTitleSchema,
} from '../components'

export const usersHandler = new Hono()
  .get(
    '/users/',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'length?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ordering?': 'string',
        'search?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/',
    sValidator(
      'json',
      type({
        email: UserEmailSchema,
        'is_admin?': UserIsAdminSchema,
        name: UserNameSchema,
        'title?': UserTitleSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/users/:id/', sValidator('param', type({ id: IdSchema })), (c) => { throw new Error('Not implemented') })
  .put(
    '/users/:id/',
    sValidator('param', type({ id: IdSchema })),
    sValidator(
      'json',
      type({
        email: UserEmailSchema,
        'is_admin?': UserIsAdminSchema,
        name: UserNameSchema,
        'title?': UserTitleSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/users/:id/', sValidator('param', type({ id: IdSchema })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/users/:id/',
    sValidator('param', type({ id: IdSchema })),
    sValidator(
      'json',
      type({
        email: UserEmailSchema,
        'is_admin?': UserIsAdminSchema,
        name: UserNameSchema,
        'title?': UserTitleSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
