import { Elysia } from 'elysia'
import {
  InputCalculateNumbersSchema,
  OutputNumberSchema,
  OutputStringSchema,
} from '../../components/schemas'
import { CalculatemoduloModel } from './model'

export const calculatemodulo = new Elysia()
  .model({
    InputCalculateNumbers: InputCalculateNumbersSchema,
    OutputNumber: OutputNumberSchema,
    OutputString: OutputStringSchema,
  })
  .post('/CalculateModulo', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InputCalculateNumbers',
    response: { 200: 'OutputNumber', 400: 'OutputString' },
    detail: {
      tags: ['Math'],
      summary: 'Math - Calculate Modulo',
      description: 'Calculate the remainder of dividing two numbers',
      operationId: 'CalculateModulo',
    },
  })
