import { Elysia } from 'elysia'
import { InputTrimStringSchema, OutputStringSchema } from '../../components/schemas'
import { TrimstringModel } from './model'

export const trimstring = new Elysia()
  .model({ InputTrimString: InputTrimStringSchema, OutputString: OutputStringSchema })
  .post('/TrimString', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InputTrimString',
    response: { 200: 'OutputString', 400: 'OutputString' },
    detail: {
      tags: ['Text'],
      summary: 'Text - Trim string',
      description: 'Trim leading or trailing whitespace from a string',
      operationId: 'TrimString',
    },
  })
