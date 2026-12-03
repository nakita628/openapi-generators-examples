import { t, type UnwrapSchema } from 'elysia'
import { JsonSuccessBaseSchema } from '../../components/schemas'

export const DevListUsersModel = {
  devListUsersResponse200: t.Intersect([
    JsonSuccessBaseSchema,
    t.Object(
      {
        result: t.Optional(t.Unknown()),
        msg: t.Optional(t.Unknown()),
        ignored_parameters_unsupported: t.Optional(t.Unknown()),
        direct_admins: t.Optional(
          t.Array(
            t.Object(
              {
                email: t.Optional(t.String({ description: 'The email of the dev admin user.\n' })),
                realm_url: t.Optional(
                  t.String({ description: "The URL of the dev admin user's organization.\n" }),
                ),
              },
              { additionalProperties: false },
            ),
            { description: 'A list of administrators in the development server.\n' },
          ),
        ),
        direct_users: t.Optional(
          t.Array(
            t.Object(
              {
                email: t.Optional(t.String({ description: 'The email of the dev user.\n' })),
                realm_url: t.Optional(
                  t.String({ description: "The URL of the dev user's organization.\n" }),
                ),
              },
              { additionalProperties: false },
            ),
            { description: 'A list of non-admin users in the development server.\n' },
          ),
        ),
      },
      {
        additionalProperties: false,
        example: {
          msg: '',
          result: 'success',
          direct_admins: [{ email: 'iago@zulip.com', realm_url: 'http://localhost:9991' }],
          direct_users: [{ email: 'hamlet@zulip.com', realm_url: 'http://localhost:9991' }],
        },
      },
    ),
  ]),
} as const

export type DevListUsersModel = {
  [k in keyof typeof DevListUsersModel]: UnwrapSchema<(typeof DevListUsersModel)[k]>
}
