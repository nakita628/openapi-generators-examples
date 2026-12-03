import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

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
  validator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
  (c) => { throw new Error('Not implemented') },
)
