import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const usersHandler = new Hono().put(
  '/users/password-reset/:token.json',
  describeRoute({
    summary: 'Change password',
    tags: ['Users'],
    operationId: 'changePassword',
    responses: { '200': { description: 'success response' } },
  }),
  validator('param', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.StructWithRest(Schema.Struct({ username: Schema.String, password: Schema.String }), [
        Schema.Record(Schema.String, Schema.Unknown),
      ]).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['username', 'password'].includes(key)),
        ),
      ),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
