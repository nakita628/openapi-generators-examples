import { Elysia } from 'elysia'
import {
  InputCalculateNumbersSchema,
  OutputNumberSchema,
  OutputStringSchema,
} from '../../components/schemas'
import { CalculatesubtractionModel } from './model'

export const calculatesubtraction = new Elysia()
  .model({
    InputCalculateNumbers: InputCalculateNumbersSchema,
    OutputNumber: OutputNumberSchema,
    OutputString: OutputStringSchema,
  })
  .post('/CalculateSubtraction', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InputCalculateNumbers',
    response: { 200: 'OutputNumber', 400: 'OutputString' },
    detail: {
      tags: ['Math'],
      summary: 'Math - Calculate Subtraction',
      description: 'Calculate the difference between two numbers',
      operationId: 'CalculateSubtraction',
    },
  })
