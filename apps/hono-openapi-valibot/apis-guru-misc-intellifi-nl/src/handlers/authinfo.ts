import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'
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
              v.partial(
                v.object({
                  api_key_id: v.pipe(
                    v.string(),
                    v.description(
                      'Reference to the static API key (/api/keys) used to authenticate this request (when auth_method=static_api_key)',
                    ),
                    v.metadata({ examples: ['5b7d6cbd7503c445552a1664'] }),
                  ),
                  auth_method: v.pipe(
                    v.picklist(['user_session', 'internal', 'static_api_key']),
                    v.description('What kind of authentication was used'),
                  ),
                  authenticated: v.pipe(
                    v.boolean(),
                    v.description('Whether or not you are authenticated'),
                  ),
                  permissions: v.partial(
                    v.object({
                      mutate: v.pipe(
                        v.boolean(),
                        v.description('Whether or not this session can mutate resources'),
                      ),
                    }),
                  ),
                  url: UrlSchema,
                  user_id: v.pipe(
                    v.string(),
                    v.description(
                      'Reference to the user account (/api/users) used to authenticate this request (when auth_method=user_session)',
                    ),
                    v.metadata({ examples: ['5b7d6cbd7503c445552a1664'] }),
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
