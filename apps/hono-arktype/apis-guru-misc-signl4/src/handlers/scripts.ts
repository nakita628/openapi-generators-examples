import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ScriptInstanceCustomUserDataSchema, ScriptInstanceDetailsSchema } from '../components'

export const scriptsHandler = new Hono()
  .get('/scripts/instances', sValidator('query', type({ 'teamId?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/scripts/instances', sValidator('json', ScriptInstanceDetailsSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/scripts/instances/:instanceId',
    sValidator('param', type({ instanceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/scripts/instances/:instanceId',
    sValidator('param', type({ instanceId: 'string' })),
    sValidator('json', ScriptInstanceDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/scripts/instances/:instanceId',
    sValidator('param', type({ instanceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/scripts/instances/:instanceId/data',
    sValidator('param', type({ instanceId: 'string' })),
    sValidator('json', ScriptInstanceCustomUserDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scripts/instances/:instanceId/disable',
    sValidator('param', type({ instanceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scripts/instances/:instanceId/enable',
    sValidator('param', type({ instanceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/scripts/inventory', (c) => { throw new Error('Not implemented') })
  .get('/scripts/inventory/parsed', sValidator('query', type({ 'language?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/scripts/inventory/parsed/:scriptId',
    sValidator('param', type({ scriptId: 'string' })),
    sValidator('query', type({ 'language?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
