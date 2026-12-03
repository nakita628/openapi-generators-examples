import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { OutputStringSchema } from '../components'

export const urlDecodeHandler = new Hono().post(
  '/URLDecode',
  describeRoute({
    description: 'Decode an encoded URL',
    operationId: 'UrlDecode',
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
    summary: 'Text - Decode URL',
    tags: ['Text'],
  }),
  validator(
    'json',
    type({ source: type('string').describe('Encoded string variable or text value') }),
  ),
  (c) => { throw new Error('Not implemented') },
)
