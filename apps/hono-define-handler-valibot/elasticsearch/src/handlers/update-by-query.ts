import { Hono } from 'hono'
import { postUpdateByQueryTaskIdRethrottleHandler } from '../routes'

export const updateByQueryHandler = new Hono().post(
  '/_update_by_query/:task_id/_rethrottle',
  postUpdateByQueryTaskIdRethrottleHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
)
