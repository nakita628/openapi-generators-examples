import { Elysia } from 'elysia'
import {
  InputCalculateNumberSchema,
  OutputNumberSchema,
  OutputStringSchema,
} from '../../components/schemas'
import { RoundnumberModel } from './model'

export const roundnumber = new Elysia()
  .model({
    InputCalculateNumber: InputCalculateNumberSchema,
    OutputNumber: OutputNumberSchema,
    OutputString: OutputStringSchema,
  })
  .post('/RoundNumber', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InputCalculateNumber',
    response: { 200: 'OutputNumber', 400: 'OutputString' },
    detail: {
      tags: ['Math'],
      summary: 'Math - Round number',
      description: 'Round a numeric value up or down',
      operationId: 'RoundNumber',
    },
  })
