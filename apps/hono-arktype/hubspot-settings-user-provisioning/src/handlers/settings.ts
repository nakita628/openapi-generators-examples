import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PublicUserUpdateSchema, UserProvisionRequestSchema } from '../components'

export const settingsHandler = new Hono()
  .get(
    '/settings/users/2026-09',
    sValidator(
      'query',
      type({
        'after?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/settings/users/2026-09', sValidator('json', UserProvisionRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/settings/users/2026-09/roles', (c) => { throw new Error('Not implemented') })
  .get('/settings/users/2026-09/seats', (c) => { throw new Error('Not implemented') })
  .get('/settings/users/2026-09/teams', (c) => { throw new Error('Not implemented') })
  .get(
    '/settings/users/2026-09/:userId',
    sValidator('param', type({ userId: 'string' })),
    sValidator('query', type({ 'idProperty?': "'EMAIL' | 'USER_ID'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/settings/users/2026-09/:userId',
    sValidator('param', type({ userId: 'string' })),
    sValidator('query', type({ 'idProperty?': "'EMAIL' | 'USER_ID'" })),
    sValidator('json', PublicUserUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/settings/users/2026-09/:userId',
    sValidator('param', type({ userId: 'string' })),
    sValidator('query', type({ 'idProperty?': "'EMAIL' | 'USER_ID'" })),
    (c) => { throw new Error('Not implemented') },
  )
