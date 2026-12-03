import { Elysia } from 'elysia'
import {
  InputConvertSpeedSchema,
  OutputNumberSchema,
  OutputStringSchema,
} from '../../components/schemas'
import { ConvertspeedModel } from './model'

export const convertspeed = new Elysia()
  .model({
    InputConvertSpeed: InputConvertSpeedSchema,
    OutputNumber: OutputNumberSchema,
    OutputString: OutputStringSchema,
  })
  .post('/ConvertSpeed', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InputConvertSpeed',
    response: { 200: 'OutputNumber', 400: 'OutputString' },
    detail: {
      tags: ['Math'],
      summary: 'Math - Convert speed',
      description: 'Convert value from one speed measurement to another',
      operationId: 'ConvertSpeed',
    },
  })
