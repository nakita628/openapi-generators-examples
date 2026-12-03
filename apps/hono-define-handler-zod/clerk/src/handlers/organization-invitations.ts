import { Hono } from 'hono'
import { getOrganizationInvitationsHandler } from '../routes'

export const organizationInvitationsHandler = new Hono().get(
  '/organization_invitations',
  getOrganizationInvitationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
