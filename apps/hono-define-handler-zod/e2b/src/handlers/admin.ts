import { Hono } from 'hono'
import {
  postAdminTeamsTeamIDSandboxesKillHandler,
  getAdminSandboxesRunningCountsHandler,
  getAdminSandboxesSandboxIDHandler,
  postAdminTeamsTeamIDBuildsCancelHandler,
  getAdminTeamsTeamIDApiKeysHandler,
  postAdminTeamsTeamIDApiKeysHandler,
  deleteAdminTeamsTeamIDApiKeysApiKeyIDHandler,
} from '../routes'

export const adminHandler = new Hono()
  .post(
    '/admin/teams/:teamID/sandboxes/kill',
    postAdminTeamsTeamIDSandboxesKillHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/sandboxes/running-counts',
    getAdminSandboxesRunningCountsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/sandboxes/:sandboxID',
    getAdminSandboxesSandboxIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/teams/:teamID/builds/cancel',
    postAdminTeamsTeamIDBuildsCancelHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/teams/:teamID/api-keys',
    getAdminTeamsTeamIDApiKeysHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/teams/:teamID/api-keys',
    postAdminTeamsTeamIDApiKeysHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/teams/:teamID/api-keys/:apiKeyID',
    deleteAdminTeamsTeamIDApiKeysApiKeyIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
