import { t, type UnwrapSchema } from 'elysia'
import { JsonSuccessBaseSchema, UserBaseSchema } from '../../components/schemas'

export const JwtModel = {
  jwtFetchApiKeyBody: t.Object({
    token: t.String({
      example:
        'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJlbWFpbCI6ImhhbWxldEB6dWxpcC5jb20ifQ.EsHxSVt54zPR-ywgPH54TB1FYmrGKsfq7hsQEhp_9w0',
      description:
        'A JSON Web Token for the target user.\n\nThe token payload must contain a custom `email` claim with the target\nuser\'s email address, e.g., `{"email": "<target user email>"}`.\n',
    }),
    include_profile: t.Optional(
      t.BooleanString({
        example: false,
        description:
          "Whether to include a `user` object containing the target\nuser's profile details in the response.\n",
        default: false,
      }),
    ),
  }),
  jwtFetchApiKeyResponse200: t.Intersect([
    JsonSuccessBaseSchema,
    t.Object(
      {
        result: t.Optional(t.Unknown()),
        msg: t.Optional(t.Unknown()),
        ignored_parameters_unsupported: t.Optional(t.Unknown()),
        api_key: t.String({
          description: 'The API key that can be used to authenticate as the requested user.\n',
        }),
        email: t.String({ description: 'The email address of the user who owns the API key.\n' }),
        user: t.Optional(
          t.Intersect(
            [
              UserBaseSchema,
              t.Object(
                {
                  user_id: t.Optional(t.Unknown()),
                  delivery_email: t.Optional(t.Unknown()),
                  email: t.Optional(t.Unknown()),
                  full_name: t.Optional(t.Unknown()),
                  date_joined: t.Optional(t.Unknown()),
                  is_active: t.Optional(t.Unknown()),
                  is_owner: t.Optional(t.Unknown()),
                  is_admin: t.Optional(t.Unknown()),
                  is_guest: t.Optional(t.Unknown()),
                  is_bot: t.Optional(t.Unknown()),
                  bot_type: t.Optional(t.Unknown()),
                  bot_owner_id: t.Optional(t.Unknown()),
                  role: t.Optional(t.Unknown()),
                  timezone: t.Optional(t.Unknown()),
                  avatar_url: t.Optional(t.Unknown()),
                  avatar_version: t.Optional(t.Unknown()),
                  is_imported_stub: t.Optional(t.Unknown()),
                },
                { additionalProperties: false },
              ),
            ],
            {
              description:
                'Only present if `include_profile` parameter was set to `true`.\n\nA dictionary with data on the target user.\n',
            },
          ),
        ),
      },
      {
        additionalProperties: false,
        example: {
          api_key: 'gjA04ZYcqXKalvYMA8OeXSfzUOLrtbZv',
          email: 'hamlet@zulip.com',
          msg: '',
          result: 'success',
        },
      },
    ),
  ]),
} as const

export type JwtModel = { [k in keyof typeof JwtModel]: UnwrapSchema<(typeof JwtModel)[k]> }
