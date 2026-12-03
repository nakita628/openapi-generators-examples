import { Hono } from 'hono'
import { postReindexHandler, postReindexTaskIdRethrottleHandler } from '../routes'

export const reindexHandler = new Hono()
  .post(
    '/_reindex',
    postReindexHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_reindex/:task_id/_rethrottle',
    postReindexTaskIdRethrottleHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
