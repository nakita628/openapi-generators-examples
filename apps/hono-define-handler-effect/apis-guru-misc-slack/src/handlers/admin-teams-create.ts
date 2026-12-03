import { Hono } from 'hono'
import { postAdminTeamsCreateHandler } from '../routes'

export const adminTeamsCreateHandler = new Hono().post(
  '/admin.teams.create',
  postAdminTeamsCreateHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
)
