import { Hono } from 'hono'
import { getWorkspaceMembershipsWorkspaceMembershipGidHandler } from '../routes'

export const workspaceMembershipsHandler = new Hono().get(
  '/workspace_memberships/:workspace_membership_gid',
  getWorkspaceMembershipsWorkspaceMembershipGidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
)
