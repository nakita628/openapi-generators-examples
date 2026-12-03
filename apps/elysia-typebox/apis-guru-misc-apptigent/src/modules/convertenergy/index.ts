import { Elysia } from 'elysia'
import {
  InputConvertEnergySchema,
  OutputNumberSchema,
  OutputStringSchema,
} from '../../components/schemas'
import { ConvertenergyModel } from './model'

export const convertenergy = new Elysia()
  .model({
    InputConvertEnergy: InputConvertEnergySchema,
    OutputNumber: OutputNumberSchema,
    OutputString: OutputStringSchema,
  })
  .post('/ConvertEnergy', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InputConvertEnergy',
    response: { 200: 'OutputNumber', 400: 'OutputString' },
    detail: {
      tags: ['Math'],
      summary: 'Math - Convert energy',
      description: 'Convert value from one energy measurement to another',
      operationId: 'ConvertEnergy',
    },
  })
