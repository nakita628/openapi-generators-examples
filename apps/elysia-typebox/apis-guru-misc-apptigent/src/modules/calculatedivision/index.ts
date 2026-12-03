import { Elysia } from 'elysia'
import {
  InputCalculateNumbersSchema,
  OutputNumberSchema,
  OutputStringSchema,
} from '../../components/schemas'
import { CalculatedivisionModel } from './model'

export const calculatedivision = new Elysia()
  .model({
    InputCalculateNumbers: InputCalculateNumbersSchema,
    OutputNumber: OutputNumberSchema,
    OutputString: OutputStringSchema,
  })
  .post('/CalculateDivision', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InputCalculateNumbers',
    response: { 200: 'OutputNumber', 400: 'OutputString' },
    detail: {
      tags: ['Math'],
      summary: 'Math - Calculate Division',
      description: 'Calculate the quotient of two numbers',
      operationId: 'CalculateDivision',
    },
  })
