import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { EmptySchema, PatchAppClientIdSchema, PostAppClientsSchema } from '../components'

export const appClientsHandler = new Hono()
  .get(
    '/appClients',
    sValidator('query', type({ 'nextToken?': 'string', 'maxResults?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appClients',
    sValidator('header', type({ 'content-type': 'string' })),
    sValidator('json', PostAppClientsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/appClients', sValidator('json', EmptySchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/appClients/:appClientId',
    sValidator('param', type({ appClientId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/appClients/:appClientId',
    sValidator('param', type({ appClientId: 'string' })),
    sValidator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/appClients/:appClientId',
    sValidator('param', type({ appClientId: 'string' })),
    sValidator('header', type({ 'content-type': 'string' })),
    sValidator('json', PatchAppClientIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
