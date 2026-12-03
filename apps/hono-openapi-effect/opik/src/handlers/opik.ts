import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ValidatedTokenSchema } from '../components'

export const opikHandler = new Hono().post(
  '/opik/auth-oauth',
  describeRoute({
    tags: ['MCP OAuth'],
    summary: 'Validate OAuth Access Token',
    description: 'Introspects a bearer access token and returns the identity it resolves to',
    operationId: 'validateOAuthToken',
    responses: {
      '200': {
        description: 'Validated token identity',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ValidatedTokenSchema)) },
        },
      },
      '401': { description: 'Missing, malformed, or unknown access token' },
    },
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.optionalKey(Schema.String) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
