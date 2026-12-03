import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'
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
              v.partial(
                v.object({
                  message: v.string(),
                  errors: v.array(
                    v.partial(
                      v.object({
                        message: v.string(),
                        error_code: v.pipe(
                          v.literal('request_forbidden'),
                          v.description('request_forbidden: Not authorized to view the request'),
                        ),
                      }),
                    ),
                  ),
                }),
              ),
            ),
          },
        },
      },
    },
    security: [{ tokenAuth: [], oauth2: ['accounts:read'] }],
  }),
  (c) => { throw new Error('Not implemented') },
)
