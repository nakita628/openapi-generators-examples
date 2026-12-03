import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { UrlSchema } from '../components'

export const authinfoHandler = new Hono().get(
  '/authinfo',
  describeRoute({
    operationId: 'getAuthinfo',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  api_key_id: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Reference to the static API key (/api/keys) used to authenticate this request (when auth_method=static_api_key)',
                      jsonSchemaExamples: ['5b7d6cbd7503c445552a1664'],
                    }),
                  ),
                  auth_method: Schema.optionalKey(
                    Schema.Literals(['user_session', 'internal', 'static_api_key']).annotate({
                      description: 'What kind of authentication was used',
                    }),
                  ),
                  authenticated: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'Whether or not you are authenticated',
                    }),
                  ),
                  permissions: Schema.optionalKey(
                    Schema.Struct({
                      mutate: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description: 'Whether or not this session can mutate resources',
                        }),
                      ),
                    }),
                  ),
                  url: Schema.optionalKey(UrlSchema),
                  user_id: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Reference to the user account (/api/users) used to authenticate this request (when auth_method=user_session)',
                      jsonSchemaExamples: ['5b7d6cbd7503c445552a1664'],
                    }),
                  ),
                }),
              ),
            ),
          },
        },
        description: 'A JSON object containing the authentication information',
      },
    },
    summary: 'Authentication information',
    tags: ['authinfo'],
  }),
  (c) => { throw new Error('Not implemented') },
)
