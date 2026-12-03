import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const appendTextHandler = new Hono()
  .get(
    '/appendText',
    sValidator('query', type({ 'padID?': 'string', 'text?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appendText',
    sValidator('query', type({ 'padID?': 'string', 'text?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
