import { Elysia } from 'elysia'
import {
  InputCalculateNumberSchema,
  OutputNumberSchema,
  OutputStringSchema,
} from '../../components/schemas'
import { CalculatesineModel } from './model'

export const calculatesine = new Elysia()
  .model({
    InputCalculateNumber: InputCalculateNumberSchema,
    OutputNumber: OutputNumberSchema,
    OutputString: OutputStringSchema,
  })
  .post('/CalculateSine', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InputCalculateNumber',
    response: { 200: 'OutputNumber', 400: 'OutputString' },
    detail: {
      tags: ['Math'],
      summary: 'Math - Calculate Sine',
      description: 'Calculate the sine value of an angle',
      operationId: 'CalculateSine',
    },
  })
