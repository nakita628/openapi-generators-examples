import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { InputCalculateNumbersSchema, OutputNumberSchema, OutputStringSchema } from '../components'

export const calculateNthRootHandler = new Hono().post(
  '/CalculateNthRoot',
  describeRoute({
    description: 'Calculate the n-th root of a number',
    operationId: 'CalculateNthRoot',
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
    summary: 'Math - Calculate Nth Root',
    tags: ['Math'],
  }),
  validator('json', InputCalculateNumbersSchema),
  (c) => { throw new Error('Not implemented') },
)
