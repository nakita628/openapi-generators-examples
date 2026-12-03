import { Elysia } from 'elysia'
import {
  InputCalculateNumberSchema,
  OutputNumberSchema,
  OutputStringSchema,
} from '../../components/schemas'
import { CalculatecosineModel } from './model'

export const calculatecosine = new Elysia()
  .model({
    InputCalculateNumber: InputCalculateNumberSchema,
    OutputNumber: OutputNumberSchema,
    OutputString: OutputStringSchema,
  })
  .post('/CalculateCosine', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InputCalculateNumber',
    response: { 200: 'OutputNumber', 400: 'OutputString' },
    detail: {
      tags: ['Math'],
      summary: 'Math - Calculate Cosine',
      description: 'Calculate the cosine value of an angle',
      operationId: 'CalculateCosine',
    },
  })
