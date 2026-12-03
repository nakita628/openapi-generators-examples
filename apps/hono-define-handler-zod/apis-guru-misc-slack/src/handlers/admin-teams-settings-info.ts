import { Hono } from 'hono'
import { getAdminTeamsSettingsInfoHandler } from '../routes'

export const adminTeamsSettingsInfoHandler = new Hono().get(
  '/admin.teams.settings.info',
  getAdminTeamsSettingsInfoHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
