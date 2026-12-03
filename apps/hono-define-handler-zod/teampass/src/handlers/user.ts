import { Hono } from 'hono'
import { getUserListHandler } from '../routes'

export const userHandler = new Hono().get(
  '/user/list',
  getUserListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
