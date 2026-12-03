import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  UserAuthRequestBodySchema,
  UserAuthResponseSchema,
  UserAuthLoginOptionsRequestBodySchema,
  UserAuthLoginOptionsResponseSchema,
} from '../components'

export const userauthHandler = new Hono()
  .post(
    '/userauth',
    describeRoute({
      summary: 'Authenticate user',
      tags: ['Users'],
      operationId: 'UserAuth',
      description: '<p>Authenticate user and return token for following authorizations</p>',
      responses: {
        '200': {
          description: 'Response',
          content: { 'application/json': { schema: resolver(UserAuthResponseSchema) } },
        },
        '403': {
          description: 'Operation not allowed',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'message?': 'string',
                  'errors?': type(
                    type({
                      'message?': 'string',
                      'error_code?': type("'user_deactivated'").describe(
                        'user_deactivated: Your account has been temporary suspended. Please contact your organization admin.',
                      ),
                    }),
                  ).array(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('json', UserAuthRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/userauth/login_options',
    describeRoute({
      summary: 'Get available login options',
      tags: ['Users'],
      operationId: 'UserAuthLoginOptions',
      description: '<p>Get available user login options</p>',
      responses: {
        '200': {
          description: 'Response',
          content: { 'application/json': { schema: resolver(UserAuthLoginOptionsResponseSchema) } },
        },
      },
    }),
    validator('json', UserAuthLoginOptionsRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
