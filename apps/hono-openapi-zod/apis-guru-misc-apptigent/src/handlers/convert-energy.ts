import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { InputConvertEnergySchema, OutputNumberSchema, OutputStringSchema } from '../components'

export const convertEnergyHandler = new Hono().post(
  '/ConvertEnergy',
  describeRoute({
    description: 'Convert value from one energy measurement to another',
    operationId: 'ConvertEnergy',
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
    summary: 'Math - Convert energy',
    tags: ['Math'],
  }),
  validator('json', InputConvertEnergySchema),
  (c) => { throw new Error('Not implemented') },
)
