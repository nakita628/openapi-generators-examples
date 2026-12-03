import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { InputVerifyHashSchema, OutputBooleanSchema, OutputStringSchema } from '../components'

export const verifyHashHandler = new Hono().post(
  '/VerifyHash',
  describeRoute({
    description: 'Verify a hashed value against the original source string',
    operationId: 'VerifyHash',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(OutputBooleanSchema) } },
        description: 'OK',
      },
      '400': {
        content: { 'application/json': { schema: resolver(OutputStringSchema) } },
        description: 'ERROR',
      },
    },
    summary: 'Text - Verify hash',
    tags: ['Text'],
  }),
  validator('json', InputVerifyHashSchema),
  (c) => { throw new Error('Not implemented') },
)
