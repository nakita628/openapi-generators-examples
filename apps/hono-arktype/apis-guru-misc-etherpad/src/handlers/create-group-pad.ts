import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const createGroupPadHandler = new Hono()
  .get(
    '/createGroupPad',
    sValidator('query', type({ 'groupID?': 'string', 'padName?': 'string', 'text?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/createGroupPad',
    sValidator('query', type({ 'groupID?': 'string', 'padName?': 'string', 'text?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
