import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ApiKeyParamSchema, BadRequestResponseSchema, EmailResponseSchema } from '../components'

export const emailsHandler = new Hono().get(
  '/emails',
  describeRoute({
    description: 'Query for and validate email addresses.\n',
    operationId: 'EmailValidation',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(EmailResponseSchema)) },
        },
        description: 'Success',
      },
      '400': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(BadRequestResponseSchema)),
          },
        },
        description: 'Bad Request',
      },
    },
    summary: 'Email Validation',
    tags: ['Emails'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ api_key: ApiKeyParamSchema, query: Schema.String })),
  ),
  (c) => { throw new Error('Not implemented') },
)
