import { Elysia } from 'elysia'
import { InputRedactStringSchema, OutputStringSchema } from '../../components/schemas'
import { RedactstringModel } from './model'

export const redactstring = new Elysia()
  .model({ InputRedactString: InputRedactStringSchema, OutputString: OutputStringSchema })
  .post('/RedactString', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InputRedactString',
    response: { 200: 'OutputString', 400: 'OutputString' },
    detail: {
      tags: ['Text'],
      summary: 'Text - Redact string',
      description: 'Redact a strng containing sensitive content',
      operationId: 'RedactString',
    },
  })
