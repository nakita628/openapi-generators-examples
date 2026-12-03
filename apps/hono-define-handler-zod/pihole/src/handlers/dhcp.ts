import { Hono } from 'hono'
import { getDhcpLeasesHandler, deleteDhcpLeasesIpHandler } from '../routes'

export const dhcpHandler = new Hono()
  .get(
    '/dhcp/leases',
    getDhcpLeasesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dhcp/leases/:ip',
    deleteDhcpLeasesIpHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
