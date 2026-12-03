import { Hono } from 'hono'
import { postGroupsListHandler } from '../routes'

export const groupsListHandler = new Hono().post(
  '/groups.list',
  postGroupsListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
