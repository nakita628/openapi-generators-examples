import { Hono } from 'hono'
import { postAdminTeamsSettingsSetDefaultChannelsHandler } from '../routes'

export const adminTeamsSettingsSetDefaultChannelsHandler = new Hono().post(
  '/admin.teams.settings.setDefaultChannels',
  postAdminTeamsSettingsSetDefaultChannelsHandler(async (c, { form }) => { throw new Error('Not implemented') }),
)
