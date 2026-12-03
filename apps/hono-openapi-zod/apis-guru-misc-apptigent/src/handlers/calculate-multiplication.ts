import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { InputCalculateNumbersSchema, OutputNumberSchema, OutputStringSchema } from '../components'

export const calculateMultiplicationHandler = new Hono().post(
  '/CalculateMultiplication',
  describeRoute({
    description: 'Calculate the product of two numbers',
    operationId: 'CalculateMultiplication',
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
    summary: 'Math - Calculate Multiplication',
    tags: ['Math'],
  }),
  validator('json', InputCalculateNumbersSchema),
  (c) => { throw new Error('Not implemented') },
)
