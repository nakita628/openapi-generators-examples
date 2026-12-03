import { Hono } from 'hono'
import { postUsergroupsEnableHandler } from '../routes'

export const usergroupsEnableHandler = new Hono().post(
  '/usergroups.enable',
  postUsergroupsEnableHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
)
