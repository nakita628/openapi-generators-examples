import { Elysia } from 'elysia'
import { InputStringToFileSchema, OutputStringSchema } from '../../components/schemas'
import { StringtofileModel } from './model'

export const stringtofile = new Elysia()
  .model({ InputStringToFile: InputStringToFileSchema, OutputString: OutputStringSchema })
  .post('/StringToFile', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InputStringToFile',
    response: { 200: StringtofileModel.StringToFileResponse200, 400: 'OutputString' },
    detail: {
      tags: ['Text'],
      summary: 'Text - String to File',
      description: 'Convert text string to file',
      operationId: 'StringToFile',
    },
  })
