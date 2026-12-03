import { Hono } from 'hono'
import { getLicenseAllocationsHandler } from '../routes'

export const licenseAllocationsHandler = new Hono().get(
  '/license_allocations',
  getLicenseAllocationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
