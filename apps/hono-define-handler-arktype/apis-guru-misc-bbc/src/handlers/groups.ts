import { Hono } from 'hono'
import { getGroupsHandler } from '../routes'

export const groupsHandler = new Hono().get(
  '/groups',
  getGroupsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
