import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { QuickConnectStateSchema } from '../components'

export const quickConnectHandler = new Hono()
  .post('/QuickConnect/Activate', (c) => { throw new Error('Not implemented') })
  .post(
    '/QuickConnect/Authorize',
    sValidator(
      'query',
      type({ code: type('string').describe('Quick connect code to authorize.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/QuickConnect/Available',
    sValidator('query', type({ 'status?': QuickConnectStateSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/QuickConnect/Connect',
    sValidator(
      'query',
      type({
        secret: type('string').describe('Secret previously returned from the Initiate endpoint.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/QuickConnect/Deauthorize', (c) => { throw new Error('Not implemented') })
  .get('/QuickConnect/Initiate', (c) => { throw new Error('Not implemented') })
  .get('/QuickConnect/Status', (c) => { throw new Error('Not implemented') })
