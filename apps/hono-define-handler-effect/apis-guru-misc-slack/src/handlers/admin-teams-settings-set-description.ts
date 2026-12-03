import { Hono } from 'hono'
import { postAdminTeamsSettingsSetDescriptionHandler } from '../routes'

export const adminTeamsSettingsSetDescriptionHandler = new Hono().post(
  '/admin.teams.settings.setDescription',
  postAdminTeamsSettingsSetDescriptionHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
)
