import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const DisableUserSchema = type({
  username: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  '+': 'reject',
}).configure({ ref: 'DisableUser' })

export type DisableUser = typeof DisableUserSchema.infer

export const EnableUserSchema = type({
  username: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  '+': 'reject',
}).configure({ ref: 'EnableUser' })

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
}).configure({ ref: 'Register' })

export type Register = typeof RegisterSchema.infer

export const UserLoginSchema = type({
  password: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  username: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  '+': 'reject',
}).configure({ ref: 'UserLogin' })

export type UserLogin = typeof UserLoginSchema.infer

export const BearerSecurityScheme = {
  description: 'JWT Authorization header using the bearer scheme',
  in: 'header',
  name: 'Authorization',
  type: 'apiKey',
}
