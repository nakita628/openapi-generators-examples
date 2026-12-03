import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { InputCalculatePowerSchema, OutputNumberSchema, OutputStringSchema } from '../components'

export const calculatePowerHandler = new Hono().post(
  '/CalculatePower',
  describeRoute({
    description: 'Raise number to a specified power',
    operationId: 'CalculatePower',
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
    summary: 'Math - Calculate power',
    tags: ['Math'],
  }),
  validator('json', InputCalculatePowerSchema),
  (c) => { throw new Error('Not implemented') },
)
