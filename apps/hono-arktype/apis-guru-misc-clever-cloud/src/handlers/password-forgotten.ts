import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const passwordForgottenHandler = new Hono()
  .get('/password_forgotten', (c) => { throw new Error('Not implemented') })
  .post(
    '/password_forgotten',
    sValidator('query', type({ 'login?': 'string', 'drop_tokens?': 'string' })),
    sValidator('header', type({ 'testerpass?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/password_forgotten/:key', sValidator('param', type({ key: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/password_forgotten/:key',
    sValidator('param', type({ key: 'string' })),
    sValidator('query', type({ 'pass?': 'string', 'pass2?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
