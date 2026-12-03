import { Elysia } from 'elysia'
import {
  InputConvertWeightSchema,
  OutputNumberSchema,
  OutputStringSchema,
} from '../../components/schemas'
import { ConvertweightModel } from './model'

export const convertweight = new Elysia()
  .model({
    InputConvertWeight: InputConvertWeightSchema,
    OutputNumber: OutputNumberSchema,
    OutputString: OutputStringSchema,
  })
  .post('/ConvertWeight', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InputConvertWeight',
    response: { 200: 'OutputNumber', 400: 'OutputString' },
    detail: {
      tags: ['Math'],
      summary: 'Math - Convert weight',
      description: 'Convert value from one weight measurement to another',
      operationId: 'ConvertWeight',
    },
  })
