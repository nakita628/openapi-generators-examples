import { Elysia, t } from 'elysia'
import { GetChannelsModel } from './model'

export const getChannels = new Elysia().get('/get_channels', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: { tags: [], summary: 'get all channels', operationId: 'getGet_channels' },
})
