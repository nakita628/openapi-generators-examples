import { Hono } from 'hono'
import { post20140605EventsXAmzClientContextHandler } from '../routes'

export const _20140605Handler = new Hono().post(
  '/2014-06-05/events#x-amz-Client-Context',
  post20140605EventsXAmzClientContextHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
