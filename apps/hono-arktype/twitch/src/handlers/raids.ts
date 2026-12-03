import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const raidsHandler = new Hono()
  .post(
    '/raids',
    sValidator('query', type({ 'from_broadcaster_id?': 'string', 'to_broadcaster_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/raids', sValidator('query', type({ broadcaster_id: 'string' })), (c) => { throw new Error('Not implemented') })
