import { Hono } from 'hono'
import { getUserGroupsHandler } from '../routes'

export const userGroupsHandler = new Hono().get(
  '/user-groups',
  getUserGroupsHandler(async (c) => { throw new Error('Not implemented') }),
)
