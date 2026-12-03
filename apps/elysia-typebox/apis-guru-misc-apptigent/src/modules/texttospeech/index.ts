import { Elysia, t } from 'elysia'
import { InputTextToSpeechSchema } from '../../components/schemas'
import { TexttospeechModel } from './model'

export const texttospeech = new Elysia()
  .model({ InputTextToSpeech: InputTextToSpeechSchema })
  .post('/TextToSpeech', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InputTextToSpeech',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Text'],
      summary: 'Text - Text to Speech',
      description: 'Convert text to an audio file using AI-driven speech synthesis.',
      operationId: 'TextToSpeech',
    },
  })
