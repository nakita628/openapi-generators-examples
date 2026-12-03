import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ScriptInstanceCustomUserDataSchema, ScriptInstanceDetailsSchema } from '../components'

export const scriptsHandler = new Hono()
  .get(
    '/scripts/instances',
    sValidator('query', z.object({ teamId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/scripts/instances', sValidator('json', ScriptInstanceDetailsSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/scripts/instances/:instanceId',
    sValidator('param', z.object({ instanceId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/scripts/instances/:instanceId',
    sValidator('param', z.object({ instanceId: z.string() })),
    sValidator('json', ScriptInstanceDetailsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/scripts/instances/:instanceId',
    sValidator('param', z.object({ instanceId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/scripts/instances/:instanceId/data',
    sValidator('param', z.object({ instanceId: z.string() })),
    sValidator('json', ScriptInstanceCustomUserDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scripts/instances/:instanceId/disable',
    sValidator('param', z.object({ instanceId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scripts/instances/:instanceId/enable',
    sValidator('param', z.object({ instanceId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/scripts/inventory', (c) => { throw new Error('Not implemented') })
  .get(
    '/scripts/inventory/parsed',
    sValidator('query', z.object({ language: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scripts/inventory/parsed/:scriptId',
    sValidator('param', z.object({ scriptId: z.string() })),
    sValidator('query', z.object({ language: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
