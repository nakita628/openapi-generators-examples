import { Elysia } from 'elysia'
import {
  InputConvertDistanceSchema,
  OutputNumberSchema,
  OutputStringSchema,
} from '../../components/schemas'
import { ConvertdistanceModel } from './model'

export const convertdistance = new Elysia()
  .model({
    InputConvertDistance: InputConvertDistanceSchema,
    OutputNumber: OutputNumberSchema,
    OutputString: OutputStringSchema,
  })
  .post('/ConvertDistance', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InputConvertDistance',
    response: { 200: 'OutputNumber', 400: 'OutputString' },
    detail: {
      tags: ['Math'],
      summary: 'Math - Convert distance',
      description: 'Convert value from one distance measurement to another',
      operationId: 'ConvertDistance',
    },
  })
