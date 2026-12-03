import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const crmHandler = new Hono()
  .get('/crm/object-library/2026-09/enablement', (c) => { throw new Error('Not implemented') })
  .get(
    '/crm/object-library/2026-09/enablement/:objectTypeId',
    tbValidator('param', Type.Object({ objectTypeId: Type.String({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
