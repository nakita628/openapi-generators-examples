import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ScriptInstanceCustomUserDataSchema, ScriptInstanceDetailsSchema } from '../components'

export const scriptsHandler = new Hono()
  .get(
    '/scripts/instances',
    tbValidator('query', Type.Object({ teamId: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/scripts/instances', tbValidator('json', ScriptInstanceDetailsSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/scripts/instances/:instanceId',
    tbValidator('param', Type.Object({ instanceId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/scripts/instances/:instanceId',
    tbValidator('param', Type.Object({ instanceId: Type.String() })),
    tbValidator('json', ScriptInstanceDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/scripts/instances/:instanceId',
    tbValidator('param', Type.Object({ instanceId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/scripts/instances/:instanceId/data',
    tbValidator('param', Type.Object({ instanceId: Type.String() })),
    tbValidator('json', ScriptInstanceCustomUserDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scripts/instances/:instanceId/disable',
    tbValidator('param', Type.Object({ instanceId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scripts/instances/:instanceId/enable',
    tbValidator('param', Type.Object({ instanceId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/scripts/inventory', (c) => { throw new Error('Not implemented') })
  .get(
    '/scripts/inventory/parsed',
    tbValidator('query', Type.Object({ language: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scripts/inventory/parsed/:scriptId',
    tbValidator('param', Type.Object({ scriptId: Type.String() })),
    tbValidator('query', Type.Object({ language: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
