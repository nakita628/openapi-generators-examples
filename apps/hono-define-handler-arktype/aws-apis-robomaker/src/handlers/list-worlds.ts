import { Hono } from 'hono'
import { postListWorldsHandler } from '../routes'

export const listWorldsHandler = new Hono().post(
  '/listWorlds',
  postListWorldsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
