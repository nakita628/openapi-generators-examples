import { t, type UnwrapSchema } from 'elysia'

export const UsersJsonModel = {
  createUserHeaders: t.Object({ 'api-key': t.String(), 'api-username': t.String() }),
  createUserBody: t.Object(
    {
      name: t.String(),
      email: t.String(),
      password: t.String(),
      username: t.String(),
      active: t.Optional(
        t.Boolean({
          description:
            'This param requires an admin api key in the request\nheader or it will be ignored',
        }),
      ),
      approved: t.Optional(t.Boolean()),
      user_fields: t.Optional(t.Object({ '1': t.Optional(t.Boolean()) })),
      external_ids: t.Optional(t.Object({})),
    },
    { additionalProperties: false },
  ),
  createUserResponse200: t.Object(
    {
      success: t.Boolean(),
      active: t.Boolean(),
      message: t.String(),
      user_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    },
    { additionalProperties: false },
  ),
} as const

export type UsersJsonModel = {
  [k in keyof typeof UsersJsonModel]: UnwrapSchema<(typeof UsersJsonModel)[k]>
}
