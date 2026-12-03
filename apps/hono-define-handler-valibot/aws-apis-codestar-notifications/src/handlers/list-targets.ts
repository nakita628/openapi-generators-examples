import { Hono } from 'hono'
import { postListTargetsHandler } from '../routes'

export const listTargetsHandler = new Hono().post(
  '/listTargets',
  postListTargetsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
