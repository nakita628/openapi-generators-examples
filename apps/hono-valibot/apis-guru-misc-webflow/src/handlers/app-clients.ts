import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { EmptySchema, PatchAppClientIdSchema, PostAppClientsSchema } from '../components'

export const appClientsHandler = new Hono()
  .get(
    '/appClients',
    sValidator('query', v.partial(v.object({ nextToken: v.string(), maxResults: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appClients',
    sValidator('header', v.object({ 'content-type': v.string() })),
    sValidator('json', PostAppClientsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/appClients', sValidator('json', EmptySchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/appClients/:appClientId',
    sValidator('param', v.object({ appClientId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/appClients/:appClientId',
    sValidator('param', v.object({ appClientId: v.string() })),
    sValidator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/appClients/:appClientId',
    sValidator('param', v.object({ appClientId: v.string() })),
    sValidator('header', v.object({ 'content-type': v.string() })),
    sValidator('json', PatchAppClientIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
