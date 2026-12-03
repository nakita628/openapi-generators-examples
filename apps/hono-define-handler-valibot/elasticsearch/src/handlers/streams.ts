import { Hono } from 'hono'
import {
  postStreamsNameDisableHandler,
  postStreamsNameEnableHandler,
  getStreamsStatusHandler,
} from '../routes'

export const streamsHandler = new Hono()
  .post(
    '/_streams/:name/_disable',
    postStreamsNameDisableHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_streams/:name/_enable',
    postStreamsNameEnableHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_streams/status',
    getStreamsStatusHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
