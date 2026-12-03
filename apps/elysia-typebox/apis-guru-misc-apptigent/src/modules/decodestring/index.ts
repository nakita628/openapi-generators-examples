import { Elysia } from 'elysia'
import { OutputStringSchema } from '../../components/schemas'
import { DecodestringModel } from './model'

export const decodestring = new Elysia()
  .model({ OutputString: OutputStringSchema })
  .post('/DecodeString', ({ body }) => { throw new Error('Not implemented') }, {
    body: DecodestringModel.DecodeStringBody,
    response: { 200: 'OutputString', 400: 'OutputString' },
    detail: {
      tags: ['Text'],
      summary: 'Text - Decode string',
      description: 'Decode a string encoded with Base64 encoding',
      operationId: 'DecodeString',
    },
  })
