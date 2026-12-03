import { Elysia } from 'elysia'
import { OutputStringSchema } from '../../components/schemas'
import { SpeechtotextModel } from './model'

export const speechtotext = new Elysia()
  .model({ OutputString: OutputStringSchema })
  .post('/SpeechToText', ({ body }) => { throw new Error('Not implemented') }, {
    body: SpeechtotextModel.SpeechToTextBody,
    response: { 200: 'OutputString', 400: 'OutputString' },
    detail: {
      tags: ['Text'],
      summary: 'Text - Speech to Text',
      description: 'Convert audio file to text (10MB limit)',
      operationId: 'SpeechToText',
    },
  })
