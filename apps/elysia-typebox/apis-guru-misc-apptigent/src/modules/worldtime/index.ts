import { Elysia } from 'elysia'
import { InputDateTimeConversionSchema, OutputStringSchema } from '../../components/schemas'
import { WorldtimeModel } from './model'

export const worldtime = new Elysia()
  .model({
    InputDateTimeConversion: InputDateTimeConversionSchema,
    OutputString: OutputStringSchema,
  })
  .post('/WorldTime', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InputDateTimeConversion',
    response: { 200: 'OutputString', 400: 'OutputString' },
    detail: {
      tags: ['DateTime'],
      summary: 'DateTime - Get world time',
      description: 'Convert date and time from one time zone to another',
      operationId: 'WorldTime',
    },
  })
