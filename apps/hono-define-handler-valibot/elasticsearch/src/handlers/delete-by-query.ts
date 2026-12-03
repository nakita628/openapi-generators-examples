import { Hono } from 'hono'
import { postDeleteByQueryTaskIdRethrottleHandler } from '../routes'

export const deleteByQueryHandler = new Hono().post(
  '/_delete_by_query/:task_id/_rethrottle',
  postDeleteByQueryTaskIdRethrottleHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
)
