import { Elysia } from 'elysia'
import { InputGenerateHashSchema, OutputStringSchema } from '../../components/schemas'
import { GeneratehashModel } from './model'

export const generatehash = new Elysia()
  .model({ InputGenerateHash: InputGenerateHashSchema, OutputString: OutputStringSchema })
  .post('/GenerateHash', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InputGenerateHash',
    response: { 200: 'OutputString', 400: 'OutputString' },
    detail: {
      tags: ['Text'],
      summary: 'Text - Generate hash',
      description: 'Generate a hash value from a string',
      operationId: 'GenerateHash',
    },
  })
