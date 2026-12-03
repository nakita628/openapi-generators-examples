import { Elysia } from 'elysia'
import {
  InputCalculateSeriesSchema,
  OutputNumberSchema,
  OutputStringSchema,
} from '../../components/schemas'
import { CalculatemedianModel } from './model'

export const calculatemedian = new Elysia()
  .model({
    InputCalculateSeries: InputCalculateSeriesSchema,
    OutputNumber: OutputNumberSchema,
    OutputString: OutputStringSchema,
  })
  .post('/CalculateMedian', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InputCalculateSeries',
    response: { 200: 'OutputNumber', 400: 'OutputString' },
    detail: {
      tags: ['Math'],
      summary: 'Math - Calculate median',
      description: 'Calculate the median of two or more numbers',
      operationId: 'CalculateMedian',
    },
  })
