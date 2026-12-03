import { defineHandler } from 'hono/factory'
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
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['username'].includes(key))))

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
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['username'].includes(key))))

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['await', 'password', 'username'].includes(key)),
  ),
)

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['password', 'username'].includes(key)),
  ),
)

export type UserLogin = Schema.Schema.Type<typeof UserLoginSchema>

export const BearerSecurityScheme = {
  description: 'JWT Authorization header using the bearer scheme',
  in: 'header',
  name: 'Authorization',
  type: 'apiKey',
}

export const postDisableUserHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DisableUserSchema),
})

export const postEnableUserHandler = defineHandler({
  json: Schema.toStandardSchemaV1(EnableUserSchema),
})

export const postLoginHandler = defineHandler({ json: Schema.toStandardSchemaV1(UserLoginSchema) })

export const postRegisterHandler = defineHandler({
  json: Schema.toStandardSchemaV1(RegisterSchema),
})

export const getServerSummariesHandler = defineHandler({})

export const getServersHandler = defineHandler({})

export const postUsernameAvailableHandler = defineHandler({
  json: Schema.toStandardSchemaV1(EnableUserSchema),
})
