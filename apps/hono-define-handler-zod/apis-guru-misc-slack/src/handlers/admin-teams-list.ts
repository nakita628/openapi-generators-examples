import { Hono } from 'hono'
import { getAdminTeamsListHandler } from '../routes'

export const adminTeamsListHandler = new Hono().get(
  '/admin.teams.list',
  getAdminTeamsListHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
