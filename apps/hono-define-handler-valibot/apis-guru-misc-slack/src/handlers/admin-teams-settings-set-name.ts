import { Hono } from 'hono'
import { postAdminTeamsSettingsSetNameHandler } from '../routes'

export const adminTeamsSettingsSetNameHandler = new Hono().post(
  '/admin.teams.settings.setName',
  postAdminTeamsSettingsSetNameHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
)
