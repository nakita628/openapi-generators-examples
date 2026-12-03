import { Hono } from 'hono'
import { postAdminUsergroupsAddTeamsHandler } from '../routes'

export const adminUsergroupsAddTeamsHandler = new Hono().post(
  '/admin.usergroups.addTeams',
  postAdminUsergroupsAddTeamsHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
)
