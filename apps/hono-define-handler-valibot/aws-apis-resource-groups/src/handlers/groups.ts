import { Hono } from 'hono'
import { postGroupsHandler } from '../routes'

export const groupsHandler = new Hono().post(
  '/groups',
  postGroupsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
