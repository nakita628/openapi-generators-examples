import { Hono } from 'hono'
import {
  getSettingsTeams202609Handler,
  postSettingsTeams202609Handler,
  getSettingsTeams202609TeamIdHandler,
  deleteSettingsTeams202609TeamIdHandler,
  patchSettingsTeams202609TeamIdHandler,
  getSettingsTeams202609TeamIdMembersHandler,
  postSettingsTeams202609TeamIdMembersHandler,
  postSettingsTeams202609TeamIdMembersBatchHandler,
  deleteSettingsTeams202609TeamIdMembersUserIdHandler,
} from '../routes'

export const settingsHandler = new Hono()
  .get(
    '/settings/teams/2026-09',
    getSettingsTeams202609Handler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/settings/teams/2026-09',
    postSettingsTeams202609Handler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/settings/teams/2026-09/:teamId',
    getSettingsTeams202609TeamIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/settings/teams/2026-09/:teamId',
    deleteSettingsTeams202609TeamIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/settings/teams/2026-09/:teamId',
    patchSettingsTeams202609TeamIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/settings/teams/2026-09/:teamId/members',
    getSettingsTeams202609TeamIdMembersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/settings/teams/2026-09/:teamId/members',
    postSettingsTeams202609TeamIdMembersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/settings/teams/2026-09/:teamId/members/batch',
    postSettingsTeams202609TeamIdMembersBatchHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/settings/teams/2026-09/:teamId/members/:userId',
    deleteSettingsTeams202609TeamIdMembersUserIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
