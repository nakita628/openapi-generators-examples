import { Hono } from 'hono'
import { postDateTimeInfoHandler } from '../routes'

export const dateTimeInfoHandler = new Hono().post(
  '/DateTimeInfo',
  postDateTimeInfoHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
