import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { CapitalGrantAccountSchema, RestServiceErrorSchema } from '../components'

export const grantAccountsHandler = new Hono().get(
  '/grantAccounts/:id',
  describeRoute({
    tags: ['Grant accounts'],
    summary: 'Get a grant account',
    description:
      'Returns the details of the [grant account](https://docs.adyen.com/platforms/capital#grant-account).',
    operationId: 'get-grantAccounts-id',
    responses: {
      '200': {
        description: 'OK - the request has succeeded.',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CapitalGrantAccountSchema)),
          },
        },
      },
      '400': {
        description: 'Bad Request - a problem reading or understanding the request.',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            examples: { generic: { $ref: '#/components/examples/generic-400' } },
          },
        },
      },
      '401': {
        description: 'Unauthorized - authentication required.',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            examples: { generic: { $ref: '#/components/examples/generic-401' } },
          },
        },
      },
      '403': {
        description: 'Forbidden - insufficient permissions to process the request.',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            examples: { generic: { $ref: '#/components/examples/generic-403' } },
          },
        },
      },
      '422': {
        description: 'Unprocessable Entity - a request validation error.',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            examples: { generic: { $ref: '#/components/examples/generic-422' } },
          },
        },
      },
      '500': {
        description: 'Internal Server Error - the server could not process the request.',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
            examples: { generic: { $ref: '#/components/examples/generic-500' } },
          },
        },
      },
    },
    deprecated: true,
    security: [{ clientKey: [] }, { BasicAuth: [] }, { ApiKeyAuth: [] }],
  }),
  validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
