import { Elysia } from 'elysia'
import { InputTranslateStringSchema, OutputStringSchema } from '../../components/schemas'
import { TranslatestringModel } from './model'

export const translatestring = new Elysia()
  .model({ InputTranslateString: InputTranslateStringSchema, OutputString: OutputStringSchema })
  .post('/TranslateString', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InputTranslateString',
    response: { 200: 'OutputString', 400: 'OutputString' },
    detail: {
      tags: ['Text'],
      summary: 'Text - Translate string',
      description: 'Translate a string into a different language',
      operationId: 'TranslateString',
    },
  })
