import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const tenantsHandler = new Hono()
  .get(
    '/tenants/:tenant/privatelink-availability',
    sValidator('param', z.object({ tenant: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tenants/:tenant/static-ip-availability',
    sValidator('param', z.object({ tenant: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tenants/:tenant/os-available-plugins',
    sValidator('param', z.object({ tenant: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tenants/:tenant/pg-available-extensions',
    sValidator('param', z.object({ tenant: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
