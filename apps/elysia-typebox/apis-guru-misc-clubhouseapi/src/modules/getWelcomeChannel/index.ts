import { Elysia, t } from 'elysia'
import { GetWelcomeChannelModel } from './model'

export const getWelcomeChannel = new Elysia().get('/get_welcome_channel', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: { tags: [], summary: 'called during signup', operationId: 'getGet_welcome_channel' },
})
