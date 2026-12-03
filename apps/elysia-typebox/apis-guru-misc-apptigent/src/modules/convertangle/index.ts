import { Elysia } from 'elysia'
import {
  InputConvertAngleSchema,
  OutputNumberSchema,
  OutputStringSchema,
} from '../../components/schemas'
import { ConvertangleModel } from './model'

export const convertangle = new Elysia()
  .model({
    InputConvertAngle: InputConvertAngleSchema,
    OutputNumber: OutputNumberSchema,
    OutputString: OutputStringSchema,
  })
  .post('/ConvertAngle', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InputConvertAngle',
    response: { 200: 'OutputNumber', 400: 'OutputString' },
    detail: {
      tags: ['Math'],
      summary: 'Math - Convert angle',
      description: 'Convert value from one angle measurement to another',
      operationId: 'ConvertAngle',
    },
  })
