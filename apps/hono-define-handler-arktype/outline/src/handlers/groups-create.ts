import { Hono } from 'hono'
import { postGroupsCreateHandler } from '../routes'

export const groupsCreateHandler = new Hono().post(
  '/groups.create',
  postGroupsCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
