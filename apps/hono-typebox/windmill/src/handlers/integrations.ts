import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const integrationsHandler = new Hono()
  .get(
    '/integrations/hub/list',
    tbValidator('query', Type.Object({ kind: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/integrations/hub/:app/meta',
    tbValidator('param', Type.Object({ app: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
