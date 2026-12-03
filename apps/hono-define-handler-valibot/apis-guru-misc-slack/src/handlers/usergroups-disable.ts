import { Hono } from 'hono'
import { postUsergroupsDisableHandler } from '../routes'

export const usergroupsDisableHandler = new Hono().post(
  '/usergroups.disable',
  postUsergroupsDisableHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
)
