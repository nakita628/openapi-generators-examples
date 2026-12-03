import { Hono } from 'hono'
import {
  putTeamAddMemberHandler,
  postTeamCreateHandler,
  deleteTeamDestroyHandler,
  getTeamHandler,
  putTeamHandler,
  getTeamInfoHandler,
  getTeamInvitesHandler,
  getTeamMembersTeamIdHandler,
  postTeamRemoveMemberHandler,
  getTeamSettingsHandler,
  postTeamSettingsHandler,
  getTeamSubTeamsTeamIdHandler,
} from '../routes'

export const teamHandler = new Hono()
  .put(
    '/team/add_member',
    putTeamAddMemberHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/team/create',
    postTeamCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/team/destroy',
    deleteTeamDestroyHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/team',
    getTeamHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/team',
    putTeamHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/team/info',
    getTeamInfoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/team/invites',
    getTeamInvitesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/team/members/:team_id',
    getTeamMembersTeamIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/team/remove_member',
    postTeamRemoveMemberHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/team/settings',
    getTeamSettingsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/team/settings',
    postTeamSettingsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/team/sub_teams/:team_id',
    getTeamSubTeamsTeamIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
