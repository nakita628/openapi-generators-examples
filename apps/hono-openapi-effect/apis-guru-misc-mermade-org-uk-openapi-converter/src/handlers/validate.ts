import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ValidationResultSchema } from '../components'

export const validateHandler = new Hono()
  .get(
    '/validate',
    describeRoute({
      description: '',
      operationId: 'validateUrl',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ValidationResultSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(ValidationResultSchema)),
            },
          },
          description: 'default',
        },
      },
      summary: 'Validate an OpenAPI 3.0.x definition',
      tags: ['validation'],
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
    '/validate',
    describeRoute({
      description: '',
      operationId: 'validate',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ValidationResultSchema)),
            },
            'application/x-yaml': {
              schema: resolver(Schema.toStandardSchemaV1(ValidationResultSchema)),
            },
          },
          description: 'default',
        },
        '400': {
          content: { 'application/json': { schema: {} }, 'application/x-yaml': { schema: {} } },
          description: 'Invalid request',
        },
      },
      summary: 'Validate an OpenAPI 3.0.x definition supplied in the body of the request',
      tags: ['validation'],
    }),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filename: Schema.optionalKey(
            Schema.String.annotate({ description: 'The file to upload and validate' }),
          ),
          source: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The text of an OpenAPI 3.0.x definition to validate',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
