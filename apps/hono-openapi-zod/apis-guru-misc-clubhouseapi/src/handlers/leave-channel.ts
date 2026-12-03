import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const leaveChannelHandler = new Hono().post(
  '/leave_channel',
  describeRoute({
    responses: {
      '200': {
        content: { 'application/json': { examples: { channel: { value: { success: true } } } } },
        description: 'left the channel',
      },
    },
    summary: 'leave a channel.',
  }),
  validator('json', z.object({})),
  (c) => { throw new Error('Not implemented') },
)
