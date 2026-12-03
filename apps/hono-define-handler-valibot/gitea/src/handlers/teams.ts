import { Hono } from 'hono'
import {
  getTeamsIdHandler,
  deleteTeamsIdHandler,
  patchTeamsIdHandler,
  getTeamsIdActivitiesFeedsHandler,
  getTeamsIdMembersHandler,
  getTeamsIdMembersUsernameHandler,
  putTeamsIdMembersUsernameHandler,
  deleteTeamsIdMembersUsernameHandler,
  getTeamsIdReposHandler,
  getTeamsIdReposOrgRepoHandler,
  putTeamsIdReposOrgRepoHandler,
  deleteTeamsIdReposOrgRepoHandler,
} from '../routes'

export const teamsHandler = new Hono()
  .get(
    '/teams/:id',
    getTeamsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/teams/:id',
    deleteTeamsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/teams/:id',
    patchTeamsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/teams/:id/activities/feeds',
    getTeamsIdActivitiesFeedsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/teams/:id/members',
    getTeamsIdMembersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/teams/:id/members/:username',
    getTeamsIdMembersUsernameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/teams/:id/members/:username',
    putTeamsIdMembersUsernameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/teams/:id/members/:username',
    deleteTeamsIdMembersUsernameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/teams/:id/repos',
    getTeamsIdReposHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/teams/:id/repos/:org/:repo',
    getTeamsIdReposOrgRepoHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/teams/:id/repos/:org/:repo',
    putTeamsIdReposOrgRepoHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/teams/:id/repos/:org/:repo',
    deleteTeamsIdReposOrgRepoHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
