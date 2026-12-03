import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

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
  validator('json', v.object({})),
  (c) => { throw new Error('Not implemented') },
)
