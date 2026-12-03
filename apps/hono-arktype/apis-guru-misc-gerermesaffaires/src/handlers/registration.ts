import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const registrationHandler = new Hono()
  .get('/registration', sValidator('query', type({ Code: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/registration',
    sValidator('json', type({ 'Code?': 'string', 'Secret?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
