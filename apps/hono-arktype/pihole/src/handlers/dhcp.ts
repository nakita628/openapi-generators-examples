import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const dhcpHandler = new Hono()
  .get('/dhcp/leases', (c) => { throw new Error('Not implemented') })
  .delete('/dhcp/leases/:ip', sValidator('param', type({ ip: 'string' })), (c) => { throw new Error('Not implemented') })
