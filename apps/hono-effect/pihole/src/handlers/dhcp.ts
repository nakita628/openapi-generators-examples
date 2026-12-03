import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const dhcpHandler = new Hono()
  .get('/dhcp/leases', (c) => { throw new Error('Not implemented') })
  .delete(
    '/dhcp/leases/:ip',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ ip: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
