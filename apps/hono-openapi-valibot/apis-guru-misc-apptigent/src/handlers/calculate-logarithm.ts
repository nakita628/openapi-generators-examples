import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { InputCalculateNumberSchema, OutputNumberSchema, OutputStringSchema } from '../components'

export const calculateLogarithmHandler = new Hono().post(
  '/CalculateLogarithm',
  describeRoute({
    description: 'Calculate the logarithm of a number',
    operationId: 'CalculateLogarithm',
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
    summary: 'Math - Calculate Logarithm',
    tags: ['Math'],
  }),
  validator('json', InputCalculateNumberSchema),
  (c) => { throw new Error('Not implemented') },
)
