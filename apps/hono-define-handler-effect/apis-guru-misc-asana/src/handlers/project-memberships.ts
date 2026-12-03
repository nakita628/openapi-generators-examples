import { Hono } from 'hono'
import { getProjectMembershipsProjectMembershipGidHandler } from '../routes'

export const projectMembershipsHandler = new Hono().get(
  '/project_memberships/:project_membership_gid',
  getProjectMembershipsProjectMembershipGidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
)
