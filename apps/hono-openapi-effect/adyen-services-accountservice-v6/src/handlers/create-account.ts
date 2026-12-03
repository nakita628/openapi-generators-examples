import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  CreateAccountRequestSchema,
  CreateAccountResponseSchema,
  ServiceErrorSchema,
} from '../components'

export const createAccountHandler = new Hono().post(
  '/createAccount',
  describeRoute({
    tags: ['Accounts'],
    summary: 'Create an account',
    description:
      'Creates an account under an account holder. An account holder can have [multiple accounts](https://docs.adyen.com/classic-platforms/account-holders-and-accounts#create-additional-accounts).',
    operationId: 'post-createAccount',
    security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CreateAccountResponseSchema)),
          },
        },
        description: 'OK - the request has succeeded.',
      },
      '202': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CreateAccountResponseSchema)),
          },
        },
        description:
          'Accepted - the request has been accepted for processing, but the processing has not been completed.',
      },
      '400': {
        content: {
          'application/json': {
            examples: { generic: { $ref: '#/components/examples/generic-400' } },
            schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)),
          },
        },
        description: 'Bad Request - a problem reading or understanding the request.',
      },
      '401': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
        },
        description: 'Unauthorized - authentication required.',
      },
      '403': {
        content: {
          'application/json': {
            examples: { generic: { $ref: '#/components/examples/generic-403' } },
            schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)),
          },
        },
        description: 'Forbidden - insufficient permissions to process the request.',
      },
      '422': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
        },
        description: 'Unprocessable Entity - a request validation error.',
      },
      '500': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
        },
        description: 'Internal Server Error - the server could not process the request.',
      },
    },
  }),
  validator('json', Schema.toStandardSchemaV1(CreateAccountRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
