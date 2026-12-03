import { Hono } from 'hono'
import { postGroupsDeleteHandler } from '../routes'

export const groupsDeleteHandler = new Hono().post(
  '/groups.delete',
  postGroupsDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
