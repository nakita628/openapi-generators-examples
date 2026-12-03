import { Hono } from 'hono'
import { getOrganizationMembershipsHandler } from '../routes'

export const organizationMembershipsHandler = new Hono().get(
  '/organization_memberships',
  getOrganizationMembershipsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
