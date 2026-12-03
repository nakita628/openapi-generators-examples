import { Hono } from 'hono'
import { getAdminTeamsOwnersListHandler } from '../routes'

export const adminTeamsOwnersListHandler = new Hono().get(
  '/admin.teams.owners.list',
  getAdminTeamsOwnersListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
