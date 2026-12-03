import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const quickConnectHandler = new Hono()
  .post(
    '/QuickConnect/Authorize',
    sValidator('query', type({ code: 'string', 'userId?': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/QuickConnect/Connect', sValidator('query', type({ secret: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/QuickConnect/Enabled', (c) => { throw new Error('Not implemented') })
  .post('/QuickConnect/Initiate', (c) => { throw new Error('Not implemented') })
