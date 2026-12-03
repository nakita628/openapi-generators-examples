import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const createPadHandler = new Hono()
  .get(
    '/createPad',
    sValidator('query', type({ 'padID?': 'string', 'text?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/createPad',
    sValidator('query', type({ 'padID?': 'string', 'text?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
