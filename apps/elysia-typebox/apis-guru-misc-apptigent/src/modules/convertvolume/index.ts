import { Elysia } from 'elysia'
import {
  InputConvertVolumeSchema,
  OutputNumberSchema,
  OutputStringSchema,
} from '../../components/schemas'
import { ConvertvolumeModel } from './model'

export const convertvolume = new Elysia()
  .model({
    InputConvertVolume: InputConvertVolumeSchema,
    OutputNumber: OutputNumberSchema,
    OutputString: OutputStringSchema,
  })
  .post('/ConvertVolume', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'InputConvertVolume',
    response: { 200: 'OutputNumber', 400: 'OutputString' },
    detail: {
      tags: ['Math'],
      summary: 'Math - Convert volume',
      description: 'Convert value from one volume measurement to another',
      operationId: 'ConvertVolume',
    },
  })
