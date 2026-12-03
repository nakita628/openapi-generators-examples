import { Hono } from 'hono'
import { postMinuteUsageHandler } from '../routes'

export const minuteUsageHandler = new Hono().post(
  '/minute-usage',
  postMinuteUsageHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
