import { Hono } from 'hono'
import { getAdminTeamsAdminsListHandler } from '../routes'

export const adminTeamsAdminsListHandler = new Hono().get(
  '/admin.teams.admins.list',
  getAdminTeamsAdminsListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
