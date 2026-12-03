import { Elysia, t } from 'elysia'
import { CreateChannelModel } from './model'

export const createChannel = new Elysia().post('/create_channel', ({ body }) => { throw new Error('Not implemented') }, {
  body: CreateChannelModel.postCreate_channelBody,
  response: { 400: t.Void() },
  detail: { tags: [], summary: 'creates a channel', operationId: 'postCreate_channel' },
})
