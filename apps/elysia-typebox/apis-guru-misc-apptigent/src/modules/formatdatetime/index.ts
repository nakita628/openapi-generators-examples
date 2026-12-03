import { Elysia } from 'elysia'
import { InputDateTimeFormatSchema, OutputStringSchema } from '../../components/schemas'
import { FormatdatetimeModel } from './model'

export const formatdatetime = new Elysia()
  .model({ InputDateTimeFormat: InputDateTimeFormatSchema, OutputString: OutputStringSchema })
  .post('/FormatDateTime', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InputDateTimeFormat',
    response: { 200: 'OutputString', 400: 'OutputString' },
    detail: {
      tags: ['DateTime'],
      summary: 'DateTime - Format date and time',
      description: 'Create a date/time string in a specific format',
      operationId: 'FormatDateTime',
    },
  })
