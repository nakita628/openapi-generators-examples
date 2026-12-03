import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { SessionsSchema, SessionsStatusSchema } from '../components'

export const sessionsHandler = new Hono()
  .post(
    '/sessions',
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', SessionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/sessions/socket', sValidator('query', type({ key: 'string', token: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/sessions/:idSession',
    sValidator('param', type({ idSession: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', SessionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sessions/:idSession/status',
    sValidator('param', type({ idSession: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', SessionsStatusSchema),
    (c) => { throw new Error('Not implemented') },
  )
