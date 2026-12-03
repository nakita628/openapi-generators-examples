import { Elysia } from 'elysia'
import { InputStringSchema, OutputStringSchema } from '../../components/schemas'
import { EncodestringModel } from './model'

export const encodestring = new Elysia()
  .model({ InputString: InputStringSchema, OutputString: OutputStringSchema })
  .post('/EncodeString', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InputString',
    response: { 200: 'OutputString', 400: 'OutputString' },
    detail: {
      tags: ['Text'],
      summary: 'Text - Encode string',
      description: 'Encode a string using Base64 encoding',
      operationId: 'EncodeString',
    },
  })
