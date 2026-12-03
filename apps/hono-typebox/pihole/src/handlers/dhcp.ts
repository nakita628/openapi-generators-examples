import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const dhcpHandler = new Hono()
  .get('/dhcp/leases', (c) => { throw new Error('Not implemented') })
  .delete('/dhcp/leases/:ip', tbValidator('param', Type.Object({ ip: Type.String() })), (c) => { throw new Error('Not implemented') })
