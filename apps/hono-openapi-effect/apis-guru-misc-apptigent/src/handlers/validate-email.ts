import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { OutputStringSchema } from '../components'

export const validateEmailHandler = new Hono().post(
  '/ValidateEmail',
  describeRoute({
    description: 'Determine if an email address is valid',
    operationId: 'ValidateEmail',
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
    summary: 'Text - Validate email',
    tags: ['Text'],
  }),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        source: Schema.String.annotate({ description: 'String variable or text value' }),
      }).annotate({ jsonSchemaExamples: [{ source: 'some user @ bademail-com' }] }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
