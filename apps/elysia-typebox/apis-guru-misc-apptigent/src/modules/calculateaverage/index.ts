import { Elysia } from 'elysia'
import {
  InputCalculateSeriesSchema,
  OutputNumberSchema,
  OutputStringSchema,
} from '../../components/schemas'
import { CalculateaverageModel } from './model'

export const calculateaverage = new Elysia()
  .model({
    InputCalculateSeries: InputCalculateSeriesSchema,
    OutputNumber: OutputNumberSchema,
    OutputString: OutputStringSchema,
  })
  .post('/CalculateAverage', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InputCalculateSeries',
    response: { 200: 'OutputNumber', 400: 'OutputString' },
    detail: {
      tags: ['Math'],
      summary: 'Math - Calculate average',
      description: 'Calculate the average of two or more numbers',
      operationId: 'CalculateAverage',
    },
  })
