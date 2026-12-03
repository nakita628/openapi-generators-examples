import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const DisableUserSchema = v.strictObject({
  username: v.pipe(v.string(), v.minCodePoints(1)),
})

export type DisableUser = v.InferOutput<typeof DisableUserSchema>

export const EnableUserSchema = v.strictObject({ username: v.pipe(v.string(), v.minCodePoints(1)) })

export type EnableUser = v.InferOutput<typeof EnableUserSchema>

export const RegisterSchema = v.strictObject({
  await: v.optional(v.boolean()),
  password: v.pipe(v.string(), v.minCodePoints(1)),
  username: v.pipe(v.string(), v.minCodePoints(1)),
})

export type Register = v.InferOutput<typeof RegisterSchema>

export const UserLoginSchema = v.strictObject({
  password: v.pipe(v.string(), v.minCodePoints(1)),
  username: v.pipe(v.string(), v.minCodePoints(1)),
})

export type UserLogin = v.InferOutput<typeof UserLoginSchema>

export const BearerSecurityScheme = {
  description: 'JWT Authorization header using the bearer scheme',
  in: 'header',
  name: 'Authorization',
  type: 'apiKey',
}

export const postDisableUserHandler = defineHandler({ json: DisableUserSchema })

export const postEnableUserHandler = defineHandler({ json: EnableUserSchema })

export const postLoginHandler = defineHandler({ json: UserLoginSchema })

export const postRegisterHandler = defineHandler({ json: RegisterSchema })

export const getServerSummariesHandler = defineHandler({})

export const getServersHandler = defineHandler({})

export const postUsernameAvailableHandler = defineHandler({ json: EnableUserSchema })
