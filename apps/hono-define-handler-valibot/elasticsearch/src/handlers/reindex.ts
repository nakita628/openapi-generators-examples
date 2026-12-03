import { Hono } from 'hono'
import {
  postReindexTaskIdCancelHandler,
  getReindexTaskIdHandler,
  getReindexHandler,
  postReindexHandler,
  postReindexTaskIdRethrottleHandler,
} from '../routes'

export const reindexHandler = new Hono()
  .post(
    '/_reindex/:task_id/_cancel',
    postReindexTaskIdCancelHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_reindex/:task_id',
    getReindexTaskIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_reindex',
    getReindexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_reindex',
    postReindexHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_reindex/:task_id/_rethrottle',
    postReindexTaskIdRethrottleHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
