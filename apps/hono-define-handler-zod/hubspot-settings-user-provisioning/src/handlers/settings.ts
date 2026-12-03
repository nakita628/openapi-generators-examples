import { Hono } from 'hono'
import {
  getSettingsUsers202609Handler,
  postSettingsUsers202609Handler,
  getSettingsUsers202609RolesHandler,
  getSettingsUsers202609SeatsHandler,
  getSettingsUsers202609TeamsHandler,
  getSettingsUsers202609UserIdHandler,
  putSettingsUsers202609UserIdHandler,
  deleteSettingsUsers202609UserIdHandler,
} from '../routes'

export const settingsHandler = new Hono()
  .get(
    '/settings/users/2026-09',
    getSettingsUsers202609Handler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/settings/users/2026-09',
    postSettingsUsers202609Handler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/settings/users/2026-09/roles',
    getSettingsUsers202609RolesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/settings/users/2026-09/seats',
    getSettingsUsers202609SeatsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/settings/users/2026-09/teams',
    getSettingsUsers202609TeamsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/settings/users/2026-09/:userId',
    getSettingsUsers202609UserIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/settings/users/2026-09/:userId',
    putSettingsUsers202609UserIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/settings/users/2026-09/:userId',
    deleteSettingsUsers202609UserIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
