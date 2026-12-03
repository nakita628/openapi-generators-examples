import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const tenantsHandler = new Hono()
  .get(
    '/tenants/:tenant/privatelink-availability',
    tbValidator('param', Type.Object({ tenant: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tenants/:tenant/static-ip-availability',
    tbValidator('param', Type.Object({ tenant: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tenants/:tenant/os-available-plugins',
    tbValidator('param', Type.Object({ tenant: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tenants/:tenant/pg-available-extensions',
    tbValidator('param', Type.Object({ tenant: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
