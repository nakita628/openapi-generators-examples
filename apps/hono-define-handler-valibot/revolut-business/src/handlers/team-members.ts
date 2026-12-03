import { Hono } from 'hono'
import {
  getTeamMembersHandler,
  postTeamMembersHandler,
  getTeamMembersTeamMemberIdHandler,
  deleteTeamMembersTeamMemberIdHandler,
  putTeamMembersTeamMemberIdDepartmentHandler,
  deleteTeamMembersTeamMemberIdDepartmentHandler,
  putTeamMembersTeamMemberIdManagerHandler,
  deleteTeamMembersTeamMemberIdManagerHandler,
  putTeamMembersTeamMemberIdRoleHandler,
  postTeamMembersTeamMemberIdSuspendHandler,
  postTeamMembersTeamMemberIdUnsuspendHandler,
} from '../routes'

export const teamMembersHandler = new Hono()
  .get(
    '/team-members',
    getTeamMembersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/team-members',
    postTeamMembersHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/team-members/:team_member_id',
    getTeamMembersTeamMemberIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/team-members/:team_member_id',
    deleteTeamMembersTeamMemberIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/team-members/:team_member_id/department',
    putTeamMembersTeamMemberIdDepartmentHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/team-members/:team_member_id/department',
    deleteTeamMembersTeamMemberIdDepartmentHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/team-members/:team_member_id/manager',
    putTeamMembersTeamMemberIdManagerHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/team-members/:team_member_id/manager',
    deleteTeamMembersTeamMemberIdManagerHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/team-members/:team_member_id/role',
    putTeamMembersTeamMemberIdRoleHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/team-members/:team_member_id/suspend',
    postTeamMembersTeamMemberIdSuspendHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/team-members/:team_member_id/unsuspend',
    postTeamMembersTeamMemberIdUnsuspendHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
