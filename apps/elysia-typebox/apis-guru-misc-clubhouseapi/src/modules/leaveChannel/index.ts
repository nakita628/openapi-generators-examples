import { Elysia, t } from 'elysia'
import { LeaveChannelModel } from './model'

export const leaveChannel = new Elysia().post('/leave_channel', ({ body }) => { throw new Error('Not implemented') }, {
  body: LeaveChannelModel.postLeave_channelBody,
  response: { 200: t.Void() },
  detail: { tags: [], summary: 'leave a channel.', operationId: 'postLeave_channel' },
})
