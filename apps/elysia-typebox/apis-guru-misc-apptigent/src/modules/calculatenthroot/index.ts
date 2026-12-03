import { Elysia } from 'elysia'
import {
  InputCalculateNumbersSchema,
  OutputNumberSchema,
  OutputStringSchema,
} from '../../components/schemas'
import { CalculatenthrootModel } from './model'

export const calculatenthroot = new Elysia()
  .model({
    InputCalculateNumbers: InputCalculateNumbersSchema,
    OutputNumber: OutputNumberSchema,
    OutputString: OutputStringSchema,
  })
  .post('/CalculateNthRoot', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InputCalculateNumbers',
    response: { 200: 'OutputNumber', 400: 'OutputString' },
    detail: {
      tags: ['Math'],
      summary: 'Math - Calculate Nth Root',
      description: 'Calculate the n-th root of a number',
      operationId: 'CalculateNthRoot',
    },
  })
