import { Elysia } from 'elysia'
import { InputStringContainsSchema, OutputStringSchema } from '../../components/schemas'
import { ContainsstringModel } from './model'

export const containsstring = new Elysia()
  .model({ InputStringContains: InputStringContainsSchema, OutputString: OutputStringSchema })
  .post('/ContainsString', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InputStringContains',
    response: { 200: 'OutputString', 400: 'OutputString' },
    detail: {
      tags: ['Text'],
      summary: 'Text - Contains string',
      description: 'Determine if a string contains another string',
      operationId: 'ContainsString',
    },
  })
