import { Hono } from 'hono'
import {
  getTeamsHandler,
  postTeamsHandler,
  getTeamsTeamIdHandler,
  putTeamsTeamIdHandler,
  deleteTeamsTeamIdHandler,
  getTeamsTeamIdMembershipsHandler,
  postTeamsTeamIdMembershipsHandler,
  getTeamsTeamIdMembershipsMembershipIdHandler,
  deleteTeamsTeamIdMembershipsMembershipIdHandler,
  patchTeamsTeamIdMembershipsMembershipIdHandler,
  patchTeamsTeamIdMembershipsMembershipIdStatusHandler,
  getTeamsTeamIdPrefsHandler,
  putTeamsTeamIdPrefsHandler,
} from '../routes'

export const teamsHandler = new Hono()
  .get(
    '/teams',
    getTeamsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/teams',
    postTeamsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/teams/:teamId',
    getTeamsTeamIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/teams/:teamId',
    putTeamsTeamIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/teams/:teamId',
    deleteTeamsTeamIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/teams/:teamId/memberships',
    getTeamsTeamIdMembershipsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/teams/:teamId/memberships',
    postTeamsTeamIdMembershipsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/teams/:teamId/memberships/:membershipId',
    getTeamsTeamIdMembershipsMembershipIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/teams/:teamId/memberships/:membershipId',
    deleteTeamsTeamIdMembershipsMembershipIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/teams/:teamId/memberships/:membershipId',
    patchTeamsTeamIdMembershipsMembershipIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/teams/:teamId/memberships/:membershipId/status',
    patchTeamsTeamIdMembershipsMembershipIdStatusHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/teams/:teamId/prefs',
    getTeamsTeamIdPrefsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/teams/:teamId/prefs',
    putTeamsTeamIdPrefsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
