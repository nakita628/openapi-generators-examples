import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { InputCalculateNumberSchema, OutputNumberSchema, OutputStringSchema } from '../components'

export const calculateSquareRootHandler = new Hono().post(
  '/CalculateSquareRoot',
  describeRoute({
    description: 'Calculate the square root of a number',
    operationId: 'CalculateSquareRoot',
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
    summary: 'Math - Calculate Square Root',
    tags: ['Math'],
  }),
  validator('json', InputCalculateNumberSchema),
  (c) => { throw new Error('Not implemented') },
)
