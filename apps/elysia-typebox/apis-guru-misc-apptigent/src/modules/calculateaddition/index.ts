import { Elysia } from 'elysia'
import {
  InputCalculateNumbersSchema,
  OutputNumberSchema,
  OutputStringSchema,
} from '../../components/schemas'
import { CalculateadditionModel } from './model'

export const calculateaddition = new Elysia()
  .model({
    InputCalculateNumbers: InputCalculateNumbersSchema,
    OutputNumber: OutputNumberSchema,
    OutputString: OutputStringSchema,
  })
  .post('/CalculateAddition', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InputCalculateNumbers',
    response: { 200: 'OutputNumber', 400: 'OutputString' },
    detail: {
      tags: ['Math'],
      summary: 'Math - Calculate Addition',
      description: 'Calculate the sum of two numbers',
      operationId: 'CalculateAddition',
    },
  })
