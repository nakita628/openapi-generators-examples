import { t, type UnwrapSchema } from 'elysia'

export const UsersJsonModel = {
  createUserHeaders: t.Object({ 'api-key': t.String(), 'api-username': t.String() }),
  createUserBody: t.Object(
    {
      active: t.Optional(
        t.Boolean({
          description:
            'This param requires an api key in the request header\nor it will be ignored',
        }),
      ),
      approved: t.Optional(t.Boolean()),
      email: t.String(),
      external_ids: t.Optional(t.Object({})),
      name: t.String(),
      password: t.String(),
      'user_fields[1]': t.Optional(t.Boolean()),
      username: t.String(),
    },
    { additionalProperties: false },
  ),
  createUserResponse200: t.Object(
    {
      active: t.Boolean(),
      message: t.String(),
      success: t.Boolean(),
      user_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    },
    { additionalProperties: false },
  ),
} as const

export type UsersJsonModel = {
  [k in keyof typeof UsersJsonModel]: UnwrapSchema<(typeof UsersJsonModel)[k]>
}
