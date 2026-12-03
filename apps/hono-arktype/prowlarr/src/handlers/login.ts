import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const loginHandler = new Hono()
  .get('/login', (c) => { throw new Error('Not implemented') })
  .post(
    '/login',
    sValidator('query', type({ 'returnUrl?': 'string' })),
    sValidator(
      'form',
      type({ 'username?': 'string', 'password?': 'string', 'rememberMe?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
