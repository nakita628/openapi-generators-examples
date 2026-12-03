import { Hono } from 'hono'
import { postAdminTeamsSettingsSetDiscoverabilityHandler } from '../routes'

export const adminTeamsSettingsSetDiscoverabilityHandler = new Hono().post(
  '/admin.teams.settings.setDiscoverability',
  postAdminTeamsSettingsSetDiscoverabilityHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
)
