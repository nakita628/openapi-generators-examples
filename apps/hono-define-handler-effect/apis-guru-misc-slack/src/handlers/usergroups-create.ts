import { Hono } from 'hono'
import { postUsergroupsCreateHandler } from '../routes'

export const usergroupsCreateHandler = new Hono().post(
  '/usergroups.create',
  postUsergroupsCreateHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
)
