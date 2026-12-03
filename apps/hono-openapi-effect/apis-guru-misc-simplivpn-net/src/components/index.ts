import { Schema } from 'effect'

export const DisableUserSchema = Schema.StructWithRest(
  Schema.Struct({
    username: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['username'].includes(key))),
  )
  .annotate({ identifier: 'DisableUser' })

export type DisableUser = Schema.Schema.Type<typeof DisableUserSchema>

export const EnableUserSchema = Schema.StructWithRest(
  Schema.Struct({
    username: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['username'].includes(key))),
  )
  .annotate({ identifier: 'EnableUser' })

export type EnableUser = Schema.Schema.Type<typeof EnableUserSchema>

export const RegisterSchema = Schema.StructWithRest(
  Schema.Struct({
    await: Schema.optionalKey(Schema.Boolean),
    password: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
    username: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['await', 'password', 'username'].includes(key)),
    ),
  )
  .annotate({ identifier: 'Register' })

export type Register = Schema.Schema.Type<typeof RegisterSchema>

export const UserLoginSchema = Schema.StructWithRest(
  Schema.Struct({
    password: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
    username: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['password', 'username'].includes(key)),
    ),
  )
  .annotate({ identifier: 'UserLogin' })

export type UserLogin = Schema.Schema.Type<typeof UserLoginSchema>

export const BearerSecurityScheme = {
  description: 'JWT Authorization header using the bearer scheme',
  in: 'header',
  name: 'Authorization',
  type: 'apiKey',
}
