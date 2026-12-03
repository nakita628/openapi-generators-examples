import { Elysia } from 'elysia'
import {
  InputConvertDurationSchema,
  OutputNumberSchema,
  OutputStringSchema,
} from '../../components/schemas'
import { ConvertdurationModel } from './model'

export const convertduration = new Elysia()
  .model({
    InputConvertDuration: InputConvertDurationSchema,
    OutputNumber: OutputNumberSchema,
    OutputString: OutputStringSchema,
  })
  .post('/ConvertDuration', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InputConvertDuration',
    response: { 200: 'OutputNumber', 400: 'OutputString' },
    detail: {
      tags: ['Math'],
      summary: 'Math - Convert duration',
      description: 'Convert value from one duration measurement to another',
      operationId: 'ConvertDuration',
    },
  })
