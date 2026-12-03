import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const v3Handler = new Hono()
  .get('/v3/logs/:appId', tbValidator('param', Type.Object({ appId: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v3/logs/:appId/drains',
    tbValidator('param', Type.Object({ appId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/logs/:appId/drains',
    tbValidator('param', Type.Object({ appId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/logs/:appId/drains/:idOrUrl',
    tbValidator('param', Type.Object({ appId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/logs/:appId/drains/:idOrUrl',
    tbValidator('param', Type.Object({ appId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/logs/:appId/logs-chunked',
    tbValidator('param', Type.Object({ appId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/logs/:appId/logs-socket',
    tbValidator('param', Type.Object({ appId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
