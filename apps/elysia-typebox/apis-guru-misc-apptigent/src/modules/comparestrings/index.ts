import { Elysia } from 'elysia'
import { InputStringComparisonSchema, OutputStringSchema } from '../../components/schemas'
import { ComparestringsModel } from './model'

export const comparestrings = new Elysia()
  .model({ InputStringComparison: InputStringComparisonSchema, OutputString: OutputStringSchema })
  .post('/CompareStrings', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InputStringComparison',
    response: { 200: 'OutputString', 400: 'OutputString' },
    detail: {
      tags: ['Text'],
      summary: 'Text - Compare strings',
      description: 'Perform a comparison of two strings',
      operationId: 'CompareStrings',
    },
  })
