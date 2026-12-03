import { Elysia, t } from 'elysia'
import { VoiceModel } from './model'

export const voice = new Elysia().post('/voice', ({ query }) => { throw new Error('Not implemented') }, {
  query: VoiceModel.VoiceQuery,
  response: { 200: t.Void() },
  detail: { tags: ['voice'], operationId: 'Voice' },
})
