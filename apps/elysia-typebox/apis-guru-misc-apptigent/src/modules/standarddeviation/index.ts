import { Elysia } from 'elysia'
import {
  InputCalculateSeriesSchema,
  OutputNumberSchema,
  OutputStringSchema,
} from '../../components/schemas'
import { StandarddeviationModel } from './model'

export const standarddeviation = new Elysia()
  .model({
    InputCalculateSeries: InputCalculateSeriesSchema,
    OutputNumber: OutputNumberSchema,
    OutputString: OutputStringSchema,
  })
  .post('/StandardDeviation', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InputCalculateSeries',
    response: { 200: 'OutputNumber', 400: 'OutputString' },
    detail: {
      tags: ['Math'],
      summary: 'Math - Calculate standard deviation',
      description: 'Calculate the standard deviation of two or more numbers',
      operationId: 'StandardDeviation',
    },
  })
