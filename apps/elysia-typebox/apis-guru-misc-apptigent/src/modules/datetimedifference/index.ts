import { Elysia } from 'elysia'
import {
  InputDateTimeDifferenceSchema,
  OutputDateDifferenceSchema,
  OutputStringSchema,
} from '../../components/schemas'
import { DatetimedifferenceModel } from './model'

export const datetimedifference = new Elysia()
  .model({
    InputDateTimeDifference: InputDateTimeDifferenceSchema,
    OutputDateDifference: OutputDateDifferenceSchema,
    OutputString: OutputStringSchema,
  })
  .post('/DateTimeDifference', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InputDateTimeDifference',
    response: { 200: 'OutputDateDifference', 400: 'OutputString' },
    detail: {
      tags: ['DateTime'],
      summary: 'DateTime - DateTime difference',
      description: 'Calculate the difference between two dates',
      operationId: 'DateTimeDifference',
    },
  })
