import { Hono } from 'hono'
import { postAdminTeamsSettingsSetIconHandler } from '../routes'

export const adminTeamsSettingsSetIconHandler = new Hono().post(
  '/admin.teams.settings.setIcon',
  postAdminTeamsSettingsSetIconHandler(async (c, { form }) => { throw new Error('Not implemented') }),
)
