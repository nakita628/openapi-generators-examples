import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const convertHandler = new Hono()
  .get(
    '/convert',
    describeRoute({
      description: '',
      operationId: 'convertUrl',
      responses: {
        '200': {
          content: { 'application/json': { schema: {} }, 'application/x-yaml': { schema: {} } },
          description: 'default',
        },
      },
      summary: 'Convert a Swagger 2.0 definition to OpenAPI 3.0.x from a URL',
      tags: ['conversion'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/convert',
    describeRoute({
      description: '',
      operationId: 'convert',
      responses: {
        '200': {
          content: { 'application/json': { schema: {} }, 'application/x-yaml': { schema: {} } },
          description: 'default',
        },
        '400': {
          content: { 'application/json': { schema: {} }, 'application/x-yaml': { schema: {} } },
          description: 'Invalid request',
        },
      },
      summary: 'Convert a Swagger 2.0 definition passed in the body to OpenAPI 3.0.x ',
      tags: ['conversion'],
    }),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filename: Schema.optionalKey(
            Schema.String.annotate({ description: 'The file to upload and convert' }),
          ),
          source: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The text of a Swagger 2.0 definition to convert',
            }),
          ),
          validate: Schema.optionalKey(Schema.Literal('on')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
