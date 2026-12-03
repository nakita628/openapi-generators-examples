import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { UserBaseSchema, JsonSuccessBaseSchema } from '../components'

export const jwtHandler = new Hono().post(
  '/jwt/fetch_api_key',
  describeRoute({
    operationId: 'jwt-fetch-api-key',
    summary: 'Fetch an API key (JWT)',
    tags: ['authentication'],
    description:
      'This API endpoint is used by clients to implement JSON Web Token\n(JWT) authentication. Given a JWT identifying a Zulip user, it\nreturns a Zulip API key that the client can use to make requests\nas the user.\n\n!!! warn ""\n\n    **Note:** This endpoint is only useful for Zulip servers/organizations\n    with [JSON web token authentication][prod-jwt-auth] enabled.\n\nSee the [API keys](/api/api-keys) documentation for more details\non how to manage API keys manually.\n\n**Changes**: New in Zulip 7.0 (feature level 160).\n\n[prod-jwt-auth]: https://zulip.readthedocs.io/en/latest/production/authentication-methods.html#json-web-tokens-jwt\n',
    security: [],
    responses: {
      '200': {
        description: 'Success.',
        content: {
          'application/json': {
            schema: resolver(
              v.intersect([
                JsonSuccessBaseSchema,
                v.pipe(
                  v.strictObject({
                    result: v.optional(v.any()),
                    msg: v.optional(v.any()),
                    ignored_parameters_unsupported: v.optional(v.any()),
                    api_key: v.pipe(
                      v.string(),
                      v.description(
                        'The API key that can be used to authenticate as the requested user.\n',
                      ),
                    ),
                    email: v.pipe(
                      v.string(),
                      v.description('The email address of the user who owns the API key.\n'),
                    ),
                    user: v.optional(
                      v.pipe(
                        v.intersect([
                          UserBaseSchema,
                          v.partial(
                            v.strictObject({
                              user_id: v.any(),
                              delivery_email: v.nullable(v.any()),
                              email: v.any(),
                              full_name: v.any(),
                              date_joined: v.any(),
                              is_active: v.any(),
                              is_owner: v.any(),
                              is_admin: v.any(),
                              is_guest: v.any(),
                              is_bot: v.any(),
                              bot_type: v.nullable(v.any()),
                              bot_owner_id: v.nullable(v.any()),
                              role: v.any(),
                              timezone: v.any(),
                              avatar_url: v.nullable(v.any()),
                              avatar_version: v.any(),
                              is_imported_stub: v.any(),
                            }),
                          ),
                        ]),
                        v.description(
                          'Only present if `include_profile` parameter was set to `true`.\n\nA dictionary with data on the target user.\n',
                        ),
                      ),
                    ),
                  }),
                  v.metadata({
                    examples: [
                      {
                        api_key: 'gjA04ZYcqXKalvYMA8OeXSfzUOLrtbZv',
                        email: 'hamlet@zulip.com',
                        msg: '',
                        result: 'success',
                      },
                    ],
                  }),
                ),
              ]),
            ),
          },
        },
      },
    },
  }),
  validator(
    'form',
    v.object({
      token: v.pipe(
        v.string(),
        v.description(
          'A JSON Web Token for the target user.\n\nThe token payload must contain a custom `email` claim with the target\nuser\'s email address, e.g., `{"email": "<target user email>"}`.\n',
        ),
        v.metadata({
          examples: [
            'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJlbWFpbCI6ImhhbWxldEB6dWxpcC5jb20ifQ.EsHxSVt54zPR-ywgPH54TB1FYmrGKsfq7hsQEhp_9w0',
          ],
        }),
      ),
      include_profile: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        v.description(
          "Whether to include a `user` object containing the target\nuser's profile details in the response.\n",
        ),
        v.metadata({ examples: [false] }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
