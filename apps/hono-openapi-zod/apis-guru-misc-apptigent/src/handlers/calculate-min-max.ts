import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { InputCalculateMinMaxSchema, OutputNumberSchema, OutputStringSchema } from '../components'

export const calculateMinMaxHandler = new Hono().post(
  '/CalculateMinMax',
  describeRoute({
    description: 'Calculate the minimum or maximum value in a sequence of numbers',
    operationId: 'CalculateMinMax',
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
    summary: 'Math - Calculate minimum or maximum',
    tags: ['Math'],
  }),
  validator('json', InputCalculateMinMaxSchema),
  (c) => { throw new Error('Not implemented') },
)
