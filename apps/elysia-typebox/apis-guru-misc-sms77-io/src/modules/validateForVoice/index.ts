import { Elysia } from 'elysia'
import { ValidateForVoiceModel } from './model'

export const validateForVoice = new Elysia().post('/validate_for_voice', ({ query }) => { throw new Error('Not implemented') }, {
  query: ValidateForVoiceModel.ValidateForVoiceQuery,
  response: { 200: ValidateForVoiceModel.ValidateForVoiceResponse200 },
  detail: { tags: ['validate_for_voice'], operationId: 'ValidateForVoice' },
})
