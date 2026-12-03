import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { InputReplaceStringSchema, OutputStringSchema } from '../components'

export const replaceStringHandler = new Hono().post(
  '/ReplaceString',
  describeRoute({
    description: 'Replace one value with another in a string',
    operationId: 'ReplaceString',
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
    summary: 'Text - Replace string',
    tags: ['Text'],
  }),
  validator('json', InputReplaceStringSchema),
  (c) => { throw new Error('Not implemented') },
)
