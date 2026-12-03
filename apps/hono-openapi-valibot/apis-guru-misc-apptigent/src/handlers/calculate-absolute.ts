import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { InputCalculateNumberSchema, OutputNumberSchema, OutputStringSchema } from '../components'

export const calculateAbsoluteHandler = new Hono().post(
  '/CalculateAbsolute',
  describeRoute({
    description: 'Calculate the absolute value of a number',
    operationId: 'CalculateAbsolute',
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
    summary: 'Math - Calculate Absolute',
    tags: ['Math'],
  }),
  validator('json', InputCalculateNumberSchema),
  (c) => { throw new Error('Not implemented') },
)
