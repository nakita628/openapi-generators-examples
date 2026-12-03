import { Hono } from 'hono'
import { getGroupsJsonHandler } from '../routes'

export const groupsJsonHandler = new Hono().get(
  '/groups.json',
  getGroupsJsonHandler(async (c) => { throw new Error('Not implemented') }),
)
