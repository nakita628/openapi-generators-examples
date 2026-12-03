import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
              z.object({ status: z.string().meta({ description: 'sent' }).exactOptional() }),
            ),
          },
        },
        description: 'Successful response',
      },
      '401': {
        content: { 'application/json': { schema: resolver(ErrorSchema) } },
        description:
          'Unauthorized for this callback audience `aud-error` or JWT should be self-signed `auth-error`',
      },
      default: ErrorResponseResponse,
    },
    tags: ['login', 'post'],
  }),
  validator('query', z.object({ callback: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
