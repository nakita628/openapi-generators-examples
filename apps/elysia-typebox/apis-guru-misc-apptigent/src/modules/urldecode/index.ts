import { Elysia } from 'elysia'
import { OutputStringSchema } from '../../components/schemas'
import { UrldecodeModel } from './model'

export const urldecode = new Elysia()
  .model({ OutputString: OutputStringSchema })
  .post('/URLDecode', ({ body }) => { throw new Error('Not implemented') }, {
    body: UrldecodeModel.UrlDecodeBody,
    response: { 200: 'OutputString', 400: 'OutputString' },
    detail: {
      tags: ['Text'],
      summary: 'Text - Decode URL',
      description: 'Decode an encoded URL',
      operationId: 'UrlDecode',
    },
  })
