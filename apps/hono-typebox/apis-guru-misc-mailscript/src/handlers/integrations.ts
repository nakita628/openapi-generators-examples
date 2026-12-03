import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const integrationsHandler = new Hono()
  .get('/integrations', (c) => { throw new Error('Not implemented') })
  .delete(
    '/integrations/:integration',
    tbValidator('param', Type.Object({ integration: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
