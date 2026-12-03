import { Hono } from 'hono'
import { postUserMembershipsListHandler } from '../routes'

export const userMembershipsListHandler = new Hono().post(
  '/userMemberships.list',
  postUserMembershipsListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
