import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { AccountCredentialsSchema, ApiErrorSchema } from '../components'

export const loginHandler = new Hono().post(
  '/login',
  describeRoute({
    description: 'ID4i API Login',
    operationId: 'login',
    responses: {
      '200': { description: 'OK' },
      '401': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiErrorSchema)) },
          'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ApiErrorSchema)) },
        },
        description: 'Unauthorized',
      },
    },
    tags: ['Accounts'],
  }),
  validator('json', Schema.toStandardSchemaV1(AccountCredentialsSchema)),
  (c) => { throw new Error('Not implemented') },
)
