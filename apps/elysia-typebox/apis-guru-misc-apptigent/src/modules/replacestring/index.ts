import { Elysia } from 'elysia'
import { InputReplaceStringSchema, OutputStringSchema } from '../../components/schemas'
import { ReplacestringModel } from './model'

export const replacestring = new Elysia()
  .model({ InputReplaceString: InputReplaceStringSchema, OutputString: OutputStringSchema })
  .post('/ReplaceString', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InputReplaceString',
    response: { 200: 'OutputString', 400: 'OutputString' },
    detail: {
      tags: ['Text'],
      summary: 'Text - Replace string',
      description: 'Replace one value with another in a string',
      operationId: 'ReplaceString',
    },
  })
