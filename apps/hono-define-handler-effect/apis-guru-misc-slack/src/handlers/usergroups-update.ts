import { Hono } from 'hono'
import { postUsergroupsUpdateHandler } from '../routes'

export const usergroupsUpdateHandler = new Hono().post(
  '/usergroups.update',
  postUsergroupsUpdateHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
)
