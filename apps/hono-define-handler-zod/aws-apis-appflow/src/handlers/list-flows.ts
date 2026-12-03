import { Hono } from 'hono'
import { postListFlowsHandler } from '../routes'

export const listFlowsHandler = new Hono().post(
  '/list-flows',
  postListFlowsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
