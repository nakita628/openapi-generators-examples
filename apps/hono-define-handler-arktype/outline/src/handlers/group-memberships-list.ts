import { Hono } from 'hono'
import { postGroupMembershipsListHandler } from '../routes'

export const groupMembershipsListHandler = new Hono().post(
  '/groupMemberships.list',
  postGroupMembershipsListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
