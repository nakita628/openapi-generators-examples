import { Elysia } from 'elysia'
import {
  InputCalculateNumberSchema,
  OutputNumberSchema,
  OutputStringSchema,
} from '../../components/schemas'
import { CalculatelogarithmModel } from './model'

export const calculatelogarithm = new Elysia()
  .model({
    InputCalculateNumber: InputCalculateNumberSchema,
    OutputNumber: OutputNumberSchema,
    OutputString: OutputStringSchema,
  })
  .post('/CalculateLogarithm', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InputCalculateNumber',
    response: { 200: 'OutputNumber', 400: 'OutputString' },
    detail: {
      tags: ['Math'],
      summary: 'Math - Calculate Logarithm',
      description: 'Calculate the logarithm of a number',
      operationId: 'CalculateLogarithm',
    },
  })
