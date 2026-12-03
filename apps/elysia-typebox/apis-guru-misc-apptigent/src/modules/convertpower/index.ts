import { Elysia } from 'elysia'
import {
  InputConvertPowerSchema,
  OutputNumberSchema,
  OutputStringSchema,
} from '../../components/schemas'
import { ConvertpowerModel } from './model'

export const convertpower = new Elysia()
  .model({
    InputConvertPower: InputConvertPowerSchema,
    OutputNumber: OutputNumberSchema,
    OutputString: OutputStringSchema,
  })
  .post('/ConvertPower', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InputConvertPower',
    response: { 200: 'OutputNumber', 400: 'OutputString' },
    detail: {
      tags: ['Math'],
      summary: 'Math - Convert power',
      description: 'Convert value from one power measurement to another',
      operationId: 'ConvertPower',
    },
  })
