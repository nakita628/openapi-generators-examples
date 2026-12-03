import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { InputGenerateUniqueIDSchema, OutputStringSchema } from '../components'

export const generateGuidHandler = new Hono().post(
  '/GenerateGuid',
  describeRoute({
    description: 'Generate a globally unique identifier',
    operationId: 'GenerateGuid',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(OutputStringSchema) } },
        description: 'OK',
      },
      '400': {
        content: { 'application/json': { schema: resolver(OutputStringSchema) } },
        description: 'ERROR',
      },
    },
    summary: 'Text - Generate GUID',
    tags: ['Text'],
  }),
  validator('json', InputGenerateUniqueIDSchema),
  (c) => { throw new Error('Not implemented') },
)
