import { Hono } from 'hono'
import { postUserMembershipsUpdateHandler } from '../routes'

export const userMembershipsUpdateHandler = new Hono().post(
  '/userMemberships.update',
  postUserMembershipsUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
