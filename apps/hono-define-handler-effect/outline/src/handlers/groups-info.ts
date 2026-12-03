import { Hono } from 'hono'
import { postGroupsInfoHandler } from '../routes'

export const groupsInfoHandler = new Hono().post(
  '/groups.info',
  postGroupsInfoHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
