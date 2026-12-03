import { Hono } from 'hono'
import { postGroupsMembershipsHandler } from '../routes'

export const groupsMembershipsHandler = new Hono().post(
  '/groups.memberships',
  postGroupsMembershipsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
