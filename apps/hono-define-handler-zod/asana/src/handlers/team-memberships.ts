import { Hono } from 'hono'
import { getTeamMembershipsTeamMembershipGidHandler, getTeamMembershipsHandler } from '../routes'

export const teamMembershipsHandler = new Hono()
  .get(
    '/team_memberships/:team_membership_gid',
    getTeamMembershipsTeamMembershipGidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/team_memberships',
    getTeamMembershipsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
