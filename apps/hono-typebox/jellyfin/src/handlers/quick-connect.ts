import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const quickConnectHandler = new Hono()
  .post(
    '/QuickConnect/Authorize',
    tbValidator(
      'query',
      Type.Object({ code: Type.String(), userId: Type.Optional(Type.String({ format: 'uuid' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/QuickConnect/Connect',
    tbValidator('query', Type.Object({ secret: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/QuickConnect/Enabled', (c) => { throw new Error('Not implemented') })
  .post('/QuickConnect/Initiate', (c) => { throw new Error('Not implemented') })
