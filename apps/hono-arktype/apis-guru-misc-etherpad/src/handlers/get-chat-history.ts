import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const getChatHistoryHandler = new Hono()
  .get(
    '/getChatHistory',
    sValidator('query', type({ 'padID?': 'string', 'start?': 'string', 'end?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/getChatHistory',
    sValidator('query', type({ 'padID?': 'string', 'start?': 'string', 'end?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
