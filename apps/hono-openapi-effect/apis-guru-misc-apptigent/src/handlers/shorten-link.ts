import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { OutputStringSchema } from '../components'

export const shortenLinkHandler = new Hono().post(
  '/ShortenLink',
  describeRoute({
    description: 'Generate a simple, short URL from a complex URL',
    operationId: 'ShortenLink',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(OutputStringSchema)) },
        },
        description: 'OK',
      },
      '400': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(OutputStringSchema)) },
        },
        description: 'ERROR',
      },
    },
    summary: 'Text - Shorten hyperlink',
    tags: ['Text'],
  }),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        source: Schema.String.annotate({ description: 'String variable or text value' }),
      }).annotate({
        jsonSchemaExamples: [
          { source: 'http://www.somewebsite.com/path1/path2?query1=value&query2=value' },
        ],
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
