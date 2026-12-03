import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const crmHandler = new Hono()
  .get('/crm/object-library/2026-09/enablement', (c) => { throw new Error('Not implemented') })
  .get(
    '/crm/object-library/2026-09/enablement/:objectTypeId',
    sValidator('param', type({ objectTypeId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
