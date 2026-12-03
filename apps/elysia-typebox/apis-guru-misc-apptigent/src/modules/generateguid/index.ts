import { Elysia } from 'elysia'
import { InputGenerateUniqueIDSchema, OutputStringSchema } from '../../components/schemas'
import { GenerateguidModel } from './model'

export const generateguid = new Elysia()
  .model({ InputGenerateUniqueID: InputGenerateUniqueIDSchema, OutputString: OutputStringSchema })
  .post('/GenerateGuid', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InputGenerateUniqueID',
    response: { 200: 'OutputString', 400: 'OutputString' },
    detail: {
      tags: ['Text'],
      summary: 'Text - Generate GUID',
      description: 'Generate a globally unique identifier',
      operationId: 'GenerateGuid',
    },
  })
