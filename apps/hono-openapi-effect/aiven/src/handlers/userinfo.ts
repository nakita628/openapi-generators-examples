import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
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
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UserInfoGetResponseSchema)),
          },
        },
      },
      '403': {
        description: 'Operation not allowed',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  message: Schema.optionalKey(Schema.String),
                  errors: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        message: Schema.optionalKey(Schema.String),
                        error_code: Schema.optionalKey(
                          Schema.Literal('request_forbidden').annotate({
                            description: 'request_forbidden: Not authorized to view the request',
                          }),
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
