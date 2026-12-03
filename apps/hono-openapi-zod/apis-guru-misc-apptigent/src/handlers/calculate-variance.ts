import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { InputCalculateSeriesSchema, OutputNumberSchema, OutputStringSchema } from '../components'

export const calculateVarianceHandler = new Hono().post(
  '/CalculateVariance',
  describeRoute({
    description: 'Calculate the statistical variance of two or more numbers',
    operationId: 'CalculateVariance',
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
    summary: 'Math - Calculate variance',
    tags: ['Math'],
  }),
  validator('json', InputCalculateSeriesSchema),
  (c) => { throw new Error('Not implemented') },
)
