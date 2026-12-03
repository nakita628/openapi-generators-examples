import { Elysia } from 'elysia'
import { OutputStringSchema } from '../../components/schemas'
import { FiletostringModel } from './model'

export const filetostring = new Elysia()
  .model({ OutputString: OutputStringSchema })
  .post('/FileToString', ({ body }) => { throw new Error('Not implemented') }, {
    body: FiletostringModel.FileToStringBody,
    response: { 200: 'OutputString', 400: 'OutputString' },
    detail: {
      tags: ['Files'],
      summary: 'Files - File to string',
      description: 'Convert a file to a Base64 string',
      operationId: 'FileToString',
    },
  })
