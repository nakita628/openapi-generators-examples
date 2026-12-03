import { Hono } from 'hono'
import { postLeaveChannelHandler } from '../routes'

export const leaveChannelHandler = new Hono().post(
  '/leave_channel',
  postLeaveChannelHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
