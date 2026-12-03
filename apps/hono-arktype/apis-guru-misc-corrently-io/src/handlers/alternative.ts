import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const alternativeHandler = new Hono()
  .get(
    '/alternative/easee/lastSessions',
    sValidator('query', type({ 'username?': 'string', 'password?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/alternative/ocpp/lastSessions', (c) => { throw new Error('Not implemented') })
  .get('/alternative/openmeter/activities', (c) => { throw new Error('Not implemented') })
  .get('/alternative/openmeter/meters', (c) => { throw new Error('Not implemented') })
  .get('/alternative/openmeter/readings', (c) => { throw new Error('Not implemented') })
