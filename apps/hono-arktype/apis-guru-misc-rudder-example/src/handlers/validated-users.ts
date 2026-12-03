import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const validatedUsersHandler = new Hono()
  .post(
    '/validatedUsers',
    sValidator(
      'json',
      type({ validatedUsers: type('string[]').describe('list of user to put in validated list') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/validatedUsers/:username', sValidator('param', type({ username: 'string' })), (c) => { throw new Error('Not implemented') })
