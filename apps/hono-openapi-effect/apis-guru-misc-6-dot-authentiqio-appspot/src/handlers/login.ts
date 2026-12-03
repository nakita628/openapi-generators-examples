import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ErrorSchema, ErrorResponseResponse } from '../components'

export const loginHandler = new Hono().post(
  '/login',
  describeRoute({
    description:
      'push sign-in request\nSee: https://github.com/skion/authentiq/wiki/JWT-Examples\n',
    operationId: 'push_login_request',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  status: Schema.optionalKey(Schema.String.annotate({ description: 'sent' })),
                }),
              ),
            ),
          },
        },
        description: 'Successful response',
      },
      '401': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
        },
        description:
          'Unauthorized for this callback audience `aud-error` or JWT should be self-signed `auth-error`',
      },
      default: ErrorResponseResponse,
    },
    tags: ['login', 'post'],
  }),
  validator('query', Schema.toStandardSchemaV1(Schema.Struct({ callback: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
