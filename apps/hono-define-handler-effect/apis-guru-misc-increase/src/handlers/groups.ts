import { Hono } from 'hono'
import { getGroupsCurrentHandler } from '../routes'

export const groupsHandler = new Hono().get(
  '/groups/current',
  getGroupsCurrentHandler(async (c) => { throw new Error('Not implemented') }),
)
