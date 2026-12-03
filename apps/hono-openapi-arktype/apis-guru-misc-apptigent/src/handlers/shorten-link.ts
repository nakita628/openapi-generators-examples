import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
  validator('json', type({ source: type('string').describe('String variable or text value') })),
  (c) => { throw new Error('Not implemented') },
)
