import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ScriptInstanceCustomUserDataSchema, ScriptInstanceDetailsSchema } from '../components'

export const scriptsHandler = new Hono()
  .get(
    '/scripts/instances',
    sValidator('query', v.partial(v.object({ teamId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/scripts/instances', sValidator('json', ScriptInstanceDetailsSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/scripts/instances/:instanceId',
    sValidator('param', v.object({ instanceId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/scripts/instances/:instanceId',
    sValidator('param', v.object({ instanceId: v.string() })),
    sValidator('json', ScriptInstanceDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/scripts/instances/:instanceId',
    sValidator('param', v.object({ instanceId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/scripts/instances/:instanceId/data',
    sValidator('param', v.object({ instanceId: v.string() })),
    sValidator('json', ScriptInstanceCustomUserDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scripts/instances/:instanceId/disable',
    sValidator('param', v.object({ instanceId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scripts/instances/:instanceId/enable',
    sValidator('param', v.object({ instanceId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/scripts/inventory', (c) => { throw new Error('Not implemented') })
  .get(
    '/scripts/inventory/parsed',
    sValidator('query', v.partial(v.object({ language: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scripts/inventory/parsed/:scriptId',
    sValidator('param', v.object({ scriptId: v.string() })),
    sValidator('query', v.partial(v.object({ language: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
