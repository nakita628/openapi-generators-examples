import { t } from 'elysia'

export const DisableUserSchema = t.Object(
  { username: t.String({ minLength: 1 }) },
  { additionalProperties: false },
)

export const EnableUserSchema = t.Object(
  { username: t.String({ minLength: 1 }) },
  { additionalProperties: false },
)

export const RegisterSchema = t.Object(
  {
    await: t.Optional(t.Boolean()),
    password: t.String({ minLength: 1 }),
    username: t.String({ minLength: 1 }),
  },
  { additionalProperties: false },
)

export const UserLoginSchema = t.Object(
  { password: t.String({ minLength: 1 }), username: t.String({ minLength: 1 }) },
  { additionalProperties: false },
)
