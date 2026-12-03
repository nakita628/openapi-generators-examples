import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as z from 'zod'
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
              z.object({
                message: z.string().exactOptional(),
                errors: z
                  .array(
                    z.object({
                      message: z.string().exactOptional(),
                      error_code: z
                        .literal('request_forbidden')
                        .meta({
                          description: 'request_forbidden: Not authorized to view the request',
                        })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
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
