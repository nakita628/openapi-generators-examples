import { Elysia, t } from 'elysia'
import { JoinChannelModel } from './model'

export const joinChannel = new Elysia().post('/join_channel', ({ body }) => { throw new Error('Not implemented') }, {
  body: JoinChannelModel.postJoin_channelBody,
  response: { 200: t.Void(), 400: t.Void() },
  detail: { tags: [], summary: 'join a channel.', operationId: 'postJoin_channel' },
})
