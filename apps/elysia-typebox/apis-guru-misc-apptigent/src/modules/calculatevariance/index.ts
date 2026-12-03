import { Elysia } from 'elysia'
import {
  InputCalculateSeriesSchema,
  OutputNumberSchema,
  OutputStringSchema,
} from '../../components/schemas'
import { CalculatevarianceModel } from './model'

export const calculatevariance = new Elysia()
  .model({
    InputCalculateSeries: InputCalculateSeriesSchema,
    OutputNumber: OutputNumberSchema,
    OutputString: OutputStringSchema,
  })
  .post('/CalculateVariance', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InputCalculateSeries',
    response: { 200: 'OutputNumber', 400: 'OutputString' },
    detail: {
      tags: ['Math'],
      summary: 'Math - Calculate variance',
      description: 'Calculate the statistical variance of two or more numbers',
      operationId: 'CalculateVariance',
    },
  })
