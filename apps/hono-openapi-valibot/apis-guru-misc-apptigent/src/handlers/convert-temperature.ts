import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import {
  InputConvertTemperatureSchema,
  OutputNumberSchema,
  OutputStringSchema,
} from '../components'

export const convertTemperatureHandler = new Hono().post(
  '/ConvertTemperature',
  describeRoute({
    description: 'Convert value from one temperature measurement to another',
    operationId: 'ConvertTemperature',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(OutputNumberSchema) } },
        description: 'OK',
      },
      '400': {
        content: { 'application/json': { schema: resolver(OutputStringSchema) } },
        description: 'ERROR',
      },
    },
    summary: 'Math - Convert temperature',
    tags: ['Math'],
  }),
  validator('json', InputConvertTemperatureSchema),
  (c) => { throw new Error('Not implemented') },
)
