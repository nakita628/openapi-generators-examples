import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { OutputStringSchema } from '../components'

export const shortenLinkHandler = new Hono().post(
  '/ShortenLink',
  describeRoute({
    description: 'Generate a simple, short URL from a complex URL',
    operationId: 'ShortenLink',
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
    summary: 'Text - Shorten hyperlink',
    tags: ['Text'],
  }),
  validator(
    'json',
    z
      .object({ source: z.string().meta({ description: 'String variable or text value' }) })
      .meta({
        examples: [{ source: 'http://www.somewebsite.com/path1/path2?query1=value&query2=value' }],
      }),
  ),
  (c) => { throw new Error('Not implemented') },
)
