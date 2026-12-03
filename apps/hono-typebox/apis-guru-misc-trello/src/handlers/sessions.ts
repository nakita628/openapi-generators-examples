import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { SessionsSchema, SessionsStatusSchema } from '../components'

export const sessionsHandler = new Hono()
  .post(
    '/sessions',
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', SessionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sessions/socket',
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sessions/:idSession',
    tbValidator('param', Type.Object({ idSession: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', SessionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sessions/:idSession/status',
    tbValidator('param', Type.Object({ idSession: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', SessionsStatusSchema),
    (c) => { throw new Error('Not implemented') },
  )
