import { Hono } from 'hono'
import { postGroupsHandler } from '../routes'

export const groupsHandler = new Hono().post(
  '/Groups',
  postGroupsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
