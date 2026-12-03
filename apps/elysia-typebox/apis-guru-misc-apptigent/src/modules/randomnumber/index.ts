import { Elysia } from 'elysia'
import {
  InputNumberRangeSchema,
  OutputNumberSchema,
  OutputStringSchema,
} from '../../components/schemas'
import { RandomnumberModel } from './model'

export const randomnumber = new Elysia()
  .model({
    InputNumberRange: InputNumberRangeSchema,
    OutputNumber: OutputNumberSchema,
    OutputString: OutputStringSchema,
  })
  .post('/RandomNumber', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InputNumberRange',
    response: { 200: 'OutputNumber', 400: 'OutputString' },
    detail: {
      tags: ['Math'],
      summary: 'Math - Random number',
      description: 'Generate a random number within a specified range',
      operationId: 'RandomNumber',
    },
  })
