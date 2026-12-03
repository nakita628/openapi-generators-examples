import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const crmHandler = new Hono()
  .get('/crm/object-library/2026-09/enablement', (c) => { throw new Error('Not implemented') })
  .get(
    '/crm/object-library/2026-09/enablement/:objectTypeId',
    sValidator('param', z.object({ objectTypeId: z.string().meta({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
