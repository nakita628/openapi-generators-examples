import { Elysia } from 'elysia'
import {
  InputCalculateSeriesSchema,
  OutputNumberSchema,
  OutputStringSchema,
} from '../../components/schemas'
import { CalculatesumModel } from './model'

export const calculatesum = new Elysia()
  .model({
    InputCalculateSeries: InputCalculateSeriesSchema,
    OutputNumber: OutputNumberSchema,
    OutputString: OutputStringSchema,
  })
  .post('/CalculateSum', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InputCalculateSeries',
    response: { 200: 'OutputNumber', 400: 'OutputString' },
    detail: {
      tags: ['Math'],
      summary: 'Math - Calculate sum',
      description: 'Calculate the sum of two or more numbers',
      operationId: 'CalculateSum',
    },
  })
