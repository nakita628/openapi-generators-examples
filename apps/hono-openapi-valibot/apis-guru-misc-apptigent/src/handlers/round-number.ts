import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { InputCalculateNumberSchema, OutputNumberSchema, OutputStringSchema } from '../components'

export const roundNumberHandler = new Hono().post(
  '/RoundNumber',
  describeRoute({
    description: 'Round a numeric value up or down',
    operationId: 'RoundNumber',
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
    summary: 'Math - Round number',
    tags: ['Math'],
  }),
  validator('json', InputCalculateNumberSchema),
  (c) => { throw new Error('Not implemented') },
)
