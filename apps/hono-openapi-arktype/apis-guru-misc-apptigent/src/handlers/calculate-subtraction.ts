import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { InputCalculateNumbersSchema, OutputNumberSchema, OutputStringSchema } from '../components'

export const calculateSubtractionHandler = new Hono().post(
  '/CalculateSubtraction',
  describeRoute({
    description: 'Calculate the difference between two numbers',
    operationId: 'CalculateSubtraction',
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
    summary: 'Math - Calculate Subtraction',
    tags: ['Math'],
  }),
  validator('json', InputCalculateNumbersSchema),
  (c) => { throw new Error('Not implemented') },
)
