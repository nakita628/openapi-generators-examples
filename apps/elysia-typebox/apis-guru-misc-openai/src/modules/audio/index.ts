import { Elysia } from 'elysia'
import {
  CreateTranscriptionResponseSchema,
  CreateTranslationResponseSchema,
} from '../../components/schemas'
import { AudioModel } from './model'

export const audio = new Elysia()
  .model({
    CreateTranscriptionResponse: CreateTranscriptionResponseSchema,
    CreateTranslationResponse: CreateTranslationResponseSchema,
  })
  .post('/audio/transcriptions', ({ body }) => { throw new Error('Not implemented') }, {
    body: AudioModel.createTranscriptionBody,
    response: { 200: 'CreateTranscriptionResponse' },
    detail: {
      tags: ['OpenAI'],
      summary: 'Transcribes audio into the input language.',
      operationId: 'createTranscription',
    },
  })
  .post('/audio/translations', ({ body }) => { throw new Error('Not implemented') }, {
    body: AudioModel.createTranslationBody,
    response: { 200: 'CreateTranslationResponse' },
    detail: {
      tags: ['OpenAI'],
      summary: 'Translates audio into into English.',
      operationId: 'createTranslation',
    },
  })
