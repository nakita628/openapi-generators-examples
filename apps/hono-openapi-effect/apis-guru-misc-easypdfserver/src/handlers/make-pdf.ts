import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const makePdfHandler = new Hono().post(
  '/make-pdf',
  describeRoute({
    responses: {
      '200': {
        content: {
          'application/pdf': {
            schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
          },
        },
        description: 'Your PDF file',
      },
    },
    summary: 'Generate a PDF from HTML or URL.',
  }),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        html: Schema.optionalKey(Schema.String),
        key: Schema.String,
        url: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
