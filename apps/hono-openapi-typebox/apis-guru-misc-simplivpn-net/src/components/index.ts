import { Type, type Static } from 'typebox'

export const DisableUserSchema = Type.Object(
  { username: Type.String({ minLength: 1 }) },
  { ref: 'DisableUser', additionalProperties: false },
)

export type DisableUser = Static<typeof DisableUserSchema>

export const EnableUserSchema = Type.Object(
  { username: Type.String({ minLength: 1 }) },
  { ref: 'EnableUser', additionalProperties: false },
)

export type EnableUser = Static<typeof EnableUserSchema>

export const RegisterSchema = Type.Object(
  {
    await: Type.Optional(Type.Boolean()),
    password: Type.String({ minLength: 1 }),
    username: Type.String({ minLength: 1 }),
  },
  { ref: 'Register', additionalProperties: false },
)

export type Register = Static<typeof RegisterSchema>

export const UserLoginSchema = Type.Object(
  { password: Type.String({ minLength: 1 }), username: Type.String({ minLength: 1 }) },
  { ref: 'UserLogin', additionalProperties: false },
)

export type UserLogin = Static<typeof UserLoginSchema>

export const BearerSecurityScheme = {
  description: 'JWT Authorization header using the bearer scheme',
  in: 'header',
  name: 'Authorization',
  type: 'apiKey',
}
