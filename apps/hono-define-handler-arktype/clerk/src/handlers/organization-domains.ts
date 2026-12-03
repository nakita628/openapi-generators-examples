import { Hono } from 'hono'
import { getOrganizationDomainsHandler } from '../routes'

export const organizationDomainsHandler = new Hono().get(
  '/organization_domains',
  getOrganizationDomainsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
