import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const dhcpHandler = new Hono()
  .get('/dhcp/leases', (c) => { throw new Error('Not implemented') })
  .delete('/dhcp/leases/:ip', sValidator('param', v.object({ ip: v.string() })), (c) => { throw new Error('Not implemented') })
