import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { InputCalculateSeriesSchema, OutputNumberSchema, OutputStringSchema } from '../components'

export const standardDeviationHandler = new Hono().post(
  '/StandardDeviation',
  describeRoute({
    description: 'Calculate the standard deviation of two or more numbers',
    operationId: 'StandardDeviation',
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
    summary: 'Math - Calculate standard deviation',
    tags: ['Math'],
  }),
  validator('json', InputCalculateSeriesSchema),
  (c) => { throw new Error('Not implemented') },
)
