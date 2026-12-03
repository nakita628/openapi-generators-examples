import { Hono } from 'hono'
import {
  putTeamsHandler,
  postTeamsHandler,
  getTeamsTeamGidHandler,
  postTeamsTeamGidAddUserHandler,
  getTeamsTeamGidProjectTemplatesHandler,
  getTeamsTeamGidProjectsHandler,
  postTeamsTeamGidProjectsHandler,
  postTeamsTeamGidRemoveUserHandler,
  getTeamsTeamGidTeamMembershipsHandler,
  getTeamsTeamGidUsersHandler,
} from '../routes'

export const teamsHandler = new Hono()
  .put(
    '/teams',
    putTeamsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/teams',
    postTeamsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/teams/:team_gid',
    getTeamsTeamGidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/teams/:team_gid/addUser',
    postTeamsTeamGidAddUserHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/teams/:team_gid/project_templates',
    getTeamsTeamGidProjectTemplatesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/teams/:team_gid/projects',
    getTeamsTeamGidProjectsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/teams/:team_gid/projects',
    postTeamsTeamGidProjectsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/teams/:team_gid/removeUser',
    postTeamsTeamGidRemoveUserHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/teams/:team_gid/team_memberships',
    getTeamsTeamGidTeamMembershipsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/teams/:team_gid/users',
    getTeamsTeamGidUsersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
