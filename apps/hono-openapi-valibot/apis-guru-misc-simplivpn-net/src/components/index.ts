import * as v from 'valibot'

export const DisableUserSchema = v.pipe(
  v.strictObject({ username: v.pipe(v.string(), v.minCodePoints(1)) }),
  v.metadata({ ref: 'DisableUser' }),
)

export type DisableUser = v.InferOutput<typeof DisableUserSchema>

export const EnableUserSchema = v.pipe(
  v.strictObject({ username: v.pipe(v.string(), v.minCodePoints(1)) }),
  v.metadata({ ref: 'EnableUser' }),
)

export type EnableUser = v.InferOutput<typeof EnableUserSchema>

export const RegisterSchema = v.pipe(
  v.strictObject({
    await: v.optional(v.boolean()),
    password: v.pipe(v.string(), v.minCodePoints(1)),
    username: v.pipe(v.string(), v.minCodePoints(1)),
  }),
  v.metadata({ ref: 'Register' }),
)

export type Register = v.InferOutput<typeof RegisterSchema>

export const UserLoginSchema = v.pipe(
  v.strictObject({
    password: v.pipe(v.string(), v.minCodePoints(1)),
    username: v.pipe(v.string(), v.minCodePoints(1)),
  }),
  v.metadata({ ref: 'UserLogin' }),
)

export type UserLogin = v.InferOutput<typeof UserLoginSchema>

export const BearerSecurityScheme = {
  description: 'JWT Authorization header using the bearer scheme',
  in: 'header',
  name: 'Authorization',
  type: 'apiKey',
}
