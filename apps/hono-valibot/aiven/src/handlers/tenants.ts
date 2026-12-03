import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const tenantsHandler = new Hono()
  .get(
    '/tenants/:tenant/privatelink-availability',
    sValidator('param', v.object({ tenant: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tenants/:tenant/static-ip-availability',
    sValidator('param', v.object({ tenant: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tenants/:tenant/os-available-plugins',
    sValidator('param', v.object({ tenant: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tenants/:tenant/pg-available-extensions',
    sValidator('param', v.object({ tenant: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
