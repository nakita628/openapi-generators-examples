import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { InputStringSchema, OutputStringSchema } from '../components'

export const urlEncodeHandler = new Hono().post(
  '/URLEncode',
  describeRoute({
    description: 'Generate an encoded string from a complex hyperlink',
    operationId: 'UrlEncode',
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
    summary: 'Text - Encode URL',
    tags: ['Text'],
  }),
  validator('json', Schema.toStandardSchemaV1(InputStringSchema)),
  (c) => { throw new Error('Not implemented') },
)
