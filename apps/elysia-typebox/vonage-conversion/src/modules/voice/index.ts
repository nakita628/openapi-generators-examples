import { Elysia, t } from 'elysia'
import { VoiceModel } from './model'

export const voice = new Elysia().post('/voice', ({ query }) => { throw new Error('Not implemented') }, {
  query: VoiceModel.voiceConversionQuery,
  response: { 200: t.Void(), 401: t.Void(), 402: t.Void(), 420: t.Void(), 423: t.Void() },
  detail: {
    tags: ['Voice Conversion'],
    summary: 'Tell Nexmo if your voice call was successful',
    description:
      'Send a Conversion API request with information about the Call or Text-To-Speech identified by `message-id`. Nexmo uses your conversion data and internal information about `message-id` to help improve our routing of messages in the future.',
    operationId: 'voiceConversion',
  },
})
