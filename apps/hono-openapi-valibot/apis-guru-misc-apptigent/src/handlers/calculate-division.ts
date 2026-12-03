import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { InputCalculateNumbersSchema, OutputNumberSchema, OutputStringSchema } from '../components'

export const calculateDivisionHandler = new Hono().post(
  '/CalculateDivision',
  describeRoute({
    description: 'Calculate the quotient of two numbers',
    operationId: 'CalculateDivision',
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
    summary: 'Math - Calculate Division',
    tags: ['Math'],
  }),
  validator('json', InputCalculateNumbersSchema),
  (c) => { throw new Error('Not implemented') },
)
