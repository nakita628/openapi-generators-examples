import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z
      .object({ source: z.string().meta({ description: 'Encoded string variable or text value' }) })
      .meta({ examples: [{ source: 'The%20brown%20cow' }] }),
  ),
  (c) => { throw new Error('Not implemented') },
)
