import { Elysia } from 'elysia'
import {
  InputConvertAreaSchema,
  OutputNumberSchema,
  OutputStringSchema,
} from '../../components/schemas'
import { ConvertareaModel } from './model'

export const convertarea = new Elysia()
  .model({
    InputConvertArea: InputConvertAreaSchema,
    OutputNumber: OutputNumberSchema,
    OutputString: OutputStringSchema,
  })
  .post('/ConvertArea', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InputConvertArea',
    response: { 200: 'OutputNumber', 400: 'OutputString' },
    detail: {
      tags: ['Math'],
      summary: 'Math - Convert area',
      description: 'Convert value from one area measurement to another',
      operationId: 'ConvertArea',
    },
  })
