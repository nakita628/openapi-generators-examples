import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const DisableUserSchema = type({
  username: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  '+': 'reject',
})

export type DisableUser = typeof DisableUserSchema.infer

export const EnableUserSchema = type({
  username: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  '+': 'reject',
})

export type EnableUser = typeof EnableUserSchema.infer

export const RegisterSchema = type({
  'await?': 'boolean',
  password: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  username: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  '+': 'reject',
})

export type Register = typeof RegisterSchema.infer

export const UserLoginSchema = type({
  password: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  username: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  '+': 'reject',
})

export type UserLogin = typeof UserLoginSchema.infer

export const BearerSecurityScheme = {
  description: 'JWT Authorization header using the bearer scheme',
  in: 'header',
  name: 'Authorization',
  type: 'apiKey',
}

export const postDisableUserHandler = defineHandler({
  json: { '~standard': DisableUserSchema['~standard'] },
})

export const postEnableUserHandler = defineHandler({
  json: { '~standard': EnableUserSchema['~standard'] },
})

export const postLoginHandler = defineHandler({
  json: { '~standard': UserLoginSchema['~standard'] },
})

export const postRegisterHandler = defineHandler({
  json: { '~standard': RegisterSchema['~standard'] },
})

export const getServerSummariesHandler = defineHandler({})

export const getServersHandler = defineHandler({})

export const postUsernameAvailableHandler = defineHandler({
  json: { '~standard': EnableUserSchema['~standard'] },
})
