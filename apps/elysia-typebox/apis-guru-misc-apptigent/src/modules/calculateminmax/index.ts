import { Elysia } from 'elysia'
import {
  InputCalculateMinMaxSchema,
  OutputNumberSchema,
  OutputStringSchema,
} from '../../components/schemas'
import { CalculateminmaxModel } from './model'

export const calculateminmax = new Elysia()
  .model({
    InputCalculateMinMax: InputCalculateMinMaxSchema,
    OutputNumber: OutputNumberSchema,
    OutputString: OutputStringSchema,
  })
  .post('/CalculateMinMax', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InputCalculateMinMax',
    response: { 200: 'OutputNumber', 400: 'OutputString' },
    detail: {
      tags: ['Math'],
      summary: 'Math - Calculate minimum or maximum',
      description: 'Calculate the minimum or maximum value in a sequence of numbers',
      operationId: 'CalculateMinMax',
    },
  })
