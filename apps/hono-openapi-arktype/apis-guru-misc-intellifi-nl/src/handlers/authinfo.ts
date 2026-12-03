import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'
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
              type({
                'api_key_id?': type('string').describe(
                  'Reference to the static API key (/api/keys) used to authenticate this request (when auth_method=static_api_key)',
                ),
                'auth_method?': type("'user_session' | 'internal' | 'static_api_key'").describe(
                  'What kind of authentication was used',
                ),
                'authenticated?': type('boolean').describe('Whether or not you are authenticated'),
                'permissions?': type({
                  'mutate?': type('boolean').describe(
                    'Whether or not this session can mutate resources',
                  ),
                }),
                'url?': UrlSchema,
                'user_id?': type('string').describe(
                  'Reference to the user account (/api/users) used to authenticate this request (when auth_method=user_session)',
                ),
              }),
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
