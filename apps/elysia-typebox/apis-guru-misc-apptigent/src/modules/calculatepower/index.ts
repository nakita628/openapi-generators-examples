import { Elysia } from 'elysia'
import {
  InputCalculatePowerSchema,
  OutputNumberSchema,
  OutputStringSchema,
} from '../../components/schemas'
import { CalculatepowerModel } from './model'

export const calculatepower = new Elysia()
  .model({
    InputCalculatePower: InputCalculatePowerSchema,
    OutputNumber: OutputNumberSchema,
    OutputString: OutputStringSchema,
  })
  .post('/CalculatePower', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InputCalculatePower',
    response: { 200: 'OutputNumber', 400: 'OutputString' },
    detail: {
      tags: ['Math'],
      summary: 'Math - Calculate power',
      description: 'Raise number to a specified power',
      operationId: 'CalculatePower',
    },
  })
