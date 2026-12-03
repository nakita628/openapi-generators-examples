import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { InputStringSchema, OutputStringSchema } from '../components'

export const urlEncodeHandler = new Hono().post(
  '/URLEncode',
  describeRoute({
    description: 'Generate an encoded string from a complex hyperlink',
    operationId: 'UrlEncode',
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
    summary: 'Text - Encode URL',
    tags: ['Text'],
  }),
  validator('json', InputStringSchema),
  (c) => { throw new Error('Not implemented') },
)
