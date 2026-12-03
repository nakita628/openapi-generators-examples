import { Hono } from 'hono'
import { getUsergroupsListHandler } from '../routes'

export const usergroupsListHandler = new Hono().get(
  '/usergroups.list',
  getUsergroupsListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
