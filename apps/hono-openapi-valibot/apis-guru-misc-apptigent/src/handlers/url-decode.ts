import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.pipe(
      v.object({
        source: v.pipe(v.string(), v.description('Encoded string variable or text value')),
      }),
      v.metadata({ examples: [{ source: 'The%20brown%20cow' }] }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
