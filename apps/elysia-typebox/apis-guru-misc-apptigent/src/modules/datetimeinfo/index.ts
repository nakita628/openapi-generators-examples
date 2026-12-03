import { Elysia } from 'elysia'
import {
  InputDateTimeInfoSchema,
  OutputDateInfoSchema,
  OutputStringSchema,
} from '../../components/schemas'
import { DatetimeinfoModel } from './model'

export const datetimeinfo = new Elysia()
  .model({
    InputDateTimeInfo: InputDateTimeInfoSchema,
    OutputDateInfo: OutputDateInfoSchema,
    OutputString: OutputStringSchema,
  })
  .post('/DateTimeInfo', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InputDateTimeInfo',
    response: { 200: 'OutputDateInfo', 400: 'OutputString' },
    detail: {
      tags: ['DateTime'],
      summary: 'DateTime - Get date and time information',
      description:
        'Retrieve useful date and time information, such as day of year, total seconds and ticks',
      operationId: 'DateTimeInfo',
    },
  })
