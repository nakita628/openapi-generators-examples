import { Elysia } from 'elysia'
import {
  InputCalculateNumberSchema,
  OutputNumberSchema,
  OutputStringSchema,
} from '../../components/schemas'
import { CalculateabsoluteModel } from './model'

export const calculateabsolute = new Elysia()
  .model({
    InputCalculateNumber: InputCalculateNumberSchema,
    OutputNumber: OutputNumberSchema,
    OutputString: OutputStringSchema,
  })
  .post('/CalculateAbsolute', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InputCalculateNumber',
    response: { 200: 'OutputNumber', 400: 'OutputString' },
    detail: {
      tags: ['Math'],
      summary: 'Math - Calculate Absolute',
      description: 'Calculate the absolute value of a number',
      operationId: 'CalculateAbsolute',
    },
  })
