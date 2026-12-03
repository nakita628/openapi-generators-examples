import { Elysia } from 'elysia'
import { InputStringSchema, OutputStringSchema } from '../../components/schemas'
import { UrlencodeModel } from './model'

export const urlencode = new Elysia()
  .model({ InputString: InputStringSchema, OutputString: OutputStringSchema })
  .post('/URLEncode', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InputString',
    response: { 200: 'OutputString', 400: 'OutputString' },
    detail: {
      tags: ['Text'],
      summary: 'Text - Encode URL',
      description: 'Generate an encoded string from a complex hyperlink',
      operationId: 'UrlEncode',
    },
  })
