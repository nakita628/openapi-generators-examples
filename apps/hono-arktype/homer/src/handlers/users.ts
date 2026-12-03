import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UserCreateSchema, UserPatchSchema } from '../components'

export const usersHandler = new Hono()
  .get(
    '/users',
    sValidator(
      'query',
      type({
        'page[limit]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'page[cursor]?': 'string',
        'sort?': 'string',
        'search?': 'string',
        'filter[username]?': 'string',
        'filter[email]?': 'string',
        'filter[user_group]?': 'string',
        'filter[enabled]?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/users', sValidator('json', UserCreateSchema), (c) => { throw new Error('Not implemented') })
  .get('/users/:userId', sValidator('param', type({ userId: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .delete('/users/:userId', sValidator('param', type({ userId: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/users/:userId',
    sValidator('param', type({ userId: 'string.uuid' })),
    sValidator('json', UserPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
