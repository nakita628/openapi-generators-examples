import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { EmptySchema, PatchAppClientIdSchema, PostAppClientsSchema } from '../components'

export const appClientsHandler = new Hono()
  .get(
    '/appClients',
    sValidator(
      'query',
      z.object({ nextToken: z.string().exactOptional(), maxResults: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appClients',
    sValidator('header', z.object({ 'content-type': z.string() })),
    sValidator('json', PostAppClientsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/appClients', sValidator('json', EmptySchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/appClients/:appClientId',
    sValidator('param', z.object({ appClientId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/appClients/:appClientId',
    sValidator('param', z.object({ appClientId: z.string() })),
    sValidator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/appClients/:appClientId',
    sValidator('param', z.object({ appClientId: z.string() })),
    sValidator('header', z.object({ 'content-type': z.string() })),
    sValidator('json', PatchAppClientIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
