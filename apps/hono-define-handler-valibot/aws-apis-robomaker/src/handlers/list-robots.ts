import { Hono } from 'hono'
import { postListRobotsHandler } from '../routes'

export const listRobotsHandler = new Hono().post(
  '/listRobots',
  postListRobotsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
