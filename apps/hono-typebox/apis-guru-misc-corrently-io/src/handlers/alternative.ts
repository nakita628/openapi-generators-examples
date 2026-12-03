import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const alternativeHandler = new Hono()
  .get(
    '/alternative/easee/lastSessions',
    tbValidator(
      'query',
      Type.Object({
        username: Type.Optional(Type.String()),
        password: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/alternative/ocpp/lastSessions', (c) => { throw new Error('Not implemented') })
  .get('/alternative/openmeter/activities', (c) => { throw new Error('Not implemented') })
  .get('/alternative/openmeter/meters', (c) => { throw new Error('Not implemented') })
  .get('/alternative/openmeter/readings', (c) => { throw new Error('Not implemented') })
