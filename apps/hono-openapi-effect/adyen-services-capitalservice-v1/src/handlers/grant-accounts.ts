import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { DefaultErrorResponseEntitySchema, GrantAccountSchema } from '../components'

export const grantAccountsHandler = new Hono().get(
  '/grantAccounts/:id',
  describeRoute({
    tags: ['Grant accounts'],
    summary: 'Get the information of your grant account',
    description:
      'Returns the details of the specified grant account. This account tracks existing grants in your marketplace or platform.',
    operationId: 'get-grantAccounts-id',
    responses: {
      '200': {
        description: 'OK - The request has succeeded.',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(GrantAccountSchema)) },
        },
      },
      '404': {
        description: 'Not Found - The entity was not found.',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
          },
        },
      },
      '422': {
        description: 'Unprocessable Entity - A request validation error.',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
          },
        },
      },
    },
  }),
  validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
