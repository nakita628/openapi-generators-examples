import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ErrorSchema } from '../components'

export const signinHandler = new Hono().post(
  '/signin',
  describeRoute({
    operationId: 'PostSignin',
    responses: {
      '204': { description: 'Successfully authenticated' },
      '401': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
        },
        description: 'Unauthorized access',
      },
      '403': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
        },
        description: 'user account is disabled',
      },
      default: {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
        },
        description: 'Unsuccessful authentication',
      },
    },
    security: [{ BasicAuth: [] }],
    summary: 'Exchange basic auth credentials for session',
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
