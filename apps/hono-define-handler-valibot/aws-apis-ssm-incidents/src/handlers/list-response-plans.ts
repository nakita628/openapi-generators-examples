import { Hono } from 'hono'
import { postListResponsePlansHandler } from '../routes'

export const listResponsePlansHandler = new Hono().post(
  '/listResponsePlans',
  postListResponsePlansHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
