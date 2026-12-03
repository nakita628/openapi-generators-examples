import { Elysia } from 'elysia'
import {
  InputConvertTemperatureSchema,
  OutputNumberSchema,
  OutputStringSchema,
} from '../../components/schemas'
import { ConverttemperatureModel } from './model'

export const converttemperature = new Elysia()
  .model({
    InputConvertTemperature: InputConvertTemperatureSchema,
    OutputNumber: OutputNumberSchema,
    OutputString: OutputStringSchema,
  })
  .post('/ConvertTemperature', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InputConvertTemperature',
    response: { 200: 'OutputNumber', 400: 'OutputString' },
    detail: {
      tags: ['Math'],
      summary: 'Math - Convert temperature',
      description: 'Convert value from one temperature measurement to another',
      operationId: 'ConvertTemperature',
    },
  })
