import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'
import { UserInfoGetResponseSchema } from '../components'

export const userinfoHandler = new Hono().get(
  '/userinfo',
  describeRoute({
    summary: 'Return the identity of the authenticated user (OIDC UserInfo)',
    tags: ['OAuth2'],
    operationId: 'UserInfoGet',
    responses: {
      '200': {
        description: 'Response',
        content: { 'application/json': { schema: resolver(UserInfoGetResponseSchema) } },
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
                    'error_code?': type("'request_forbidden'").describe(
                      'request_forbidden: Not authorized to view the request',
                    ),
                  }),
                ).array(),
              }),
            ),
          },
        },
      },
    },
    security: [{ tokenAuth: [], oauth2: ['accounts:read'] }],
  }),
  (c) => { throw new Error('Not implemented') },
)
