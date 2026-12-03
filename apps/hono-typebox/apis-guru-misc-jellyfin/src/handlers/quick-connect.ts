import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { QuickConnectStateSchema } from '../components'

export const quickConnectHandler = new Hono()
  .post('/QuickConnect/Activate', (c) => { throw new Error('Not implemented') })
  .post(
    '/QuickConnect/Authorize',
    tbValidator(
      'query',
      Type.Object({ code: Type.String({ description: 'Quick connect code to authorize.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/QuickConnect/Available',
    tbValidator('query', Type.Object({ status: Type.Optional(QuickConnectStateSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/QuickConnect/Connect',
    tbValidator(
      'query',
      Type.Object({
        secret: Type.String({
          description: 'Secret previously returned from the Initiate endpoint.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/QuickConnect/Deauthorize', (c) => { throw new Error('Not implemented') })
  .get('/QuickConnect/Initiate', (c) => { throw new Error('Not implemented') })
  .get('/QuickConnect/Status', (c) => { throw new Error('Not implemented') })
