import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { LoginResponseSchema, UnauthorizedResponse } from '../components'

export const loginHandler = new Hono().post(
  '/login',
  describeRoute({
    description: 'Submit your email and password to get an API token',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(LoginResponseSchema)) },
        },
        description: 'Success',
      },
      '401': UnauthorizedResponse,
    },
    security: [],
    summary: 'Log in to get an API token',
    tags: ['Authentication'],
  }),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        email: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['aijaz@example.org'] }),
        ),
        password: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['hunter2'] })),
        source: Schema.optionalKey(Schema.Literals(['iOS', 'android', 'web'])),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
