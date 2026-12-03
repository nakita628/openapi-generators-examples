import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { QuickConnectStateSchema } from '../components'

export const quickConnectHandler = new Hono()
  .post('/QuickConnect/Activate', (c) => { throw new Error('Not implemented') })
  .post(
    '/QuickConnect/Authorize',
    sValidator(
      'query',
      v.object({ code: v.pipe(v.string(), v.description('Quick connect code to authorize.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/QuickConnect/Available',
    sValidator('query', v.partial(v.object({ status: QuickConnectStateSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/QuickConnect/Connect',
    sValidator(
      'query',
      v.object({
        secret: v.pipe(
          v.string(),
          v.description('Secret previously returned from the Initiate endpoint.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/QuickConnect/Deauthorize', (c) => { throw new Error('Not implemented') })
  .get('/QuickConnect/Initiate', (c) => { throw new Error('Not implemented') })
  .get('/QuickConnect/Status', (c) => { throw new Error('Not implemented') })
