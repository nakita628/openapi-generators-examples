import { Elysia } from 'elysia'
import { InputCaseConversionSchema, OutputStringSchema } from '../../components/schemas'
import { ConvertcaseModel } from './model'

export const convertcase = new Elysia()
  .model({ InputCaseConversion: InputCaseConversionSchema, OutputString: OutputStringSchema })
  .post('/ConvertCase', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InputCaseConversion',
    response: { 200: 'OutputString', 400: 'OutputString' },
    detail: {
      tags: ['Text'],
      summary: 'Text - Convert case',
      description: 'Convert string to upper, lower or title case',
      operationId: 'ConvertCase',
    },
  })
