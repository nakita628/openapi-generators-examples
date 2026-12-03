import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const dhcpHandler = new Hono()
  .get('/dhcp/leases', (c) => { throw new Error('Not implemented') })
  .delete('/dhcp/leases/:ip', sValidator('param', z.object({ ip: z.string() })), (c) => { throw new Error('Not implemented') })
