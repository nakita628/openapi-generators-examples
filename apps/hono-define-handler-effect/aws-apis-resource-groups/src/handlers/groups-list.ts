import { Hono } from 'hono'
import { postGroupsListHandler } from '../routes'

export const groupsListHandler = new Hono().post(
  '/groups-list',
  postGroupsListHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
