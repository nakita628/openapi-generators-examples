import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const tenantsHandler = new Hono()
  .get(
    '/tenants/:tenant/privatelink-availability',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ tenant: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tenants/:tenant/static-ip-availability',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ tenant: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tenants/:tenant/os-available-plugins',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ tenant: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tenants/:tenant/pg-available-extensions',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ tenant: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
