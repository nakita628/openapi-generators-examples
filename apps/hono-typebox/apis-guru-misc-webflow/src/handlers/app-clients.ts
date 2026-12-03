import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { EmptySchema, PatchAppClientIdSchema, PostAppClientsSchema } from '../components'

export const appClientsHandler = new Hono()
  .get(
    '/appClients',
    tbValidator(
      'query',
      Type.Object({
        nextToken: Type.Optional(Type.String()),
        maxResults: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appClients',
    tbValidator('header', Type.Object({ 'content-type': Type.String() })),
    tbValidator('json', PostAppClientsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/appClients', tbValidator('json', EmptySchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/appClients/:appClientId',
    tbValidator('param', Type.Object({ appClientId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/appClients/:appClientId',
    tbValidator('param', Type.Object({ appClientId: Type.String() })),
    tbValidator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/appClients/:appClientId',
    tbValidator('param', Type.Object({ appClientId: Type.String() })),
    tbValidator('header', Type.Object({ 'content-type': Type.String() })),
    tbValidator('json', PatchAppClientIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
