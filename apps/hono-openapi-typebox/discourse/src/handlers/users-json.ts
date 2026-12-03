import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const usersJsonHandler = new Hono().post(
  '/users.json',
  describeRoute({
    summary: 'Creates a user',
    tags: ['Users'],
    operationId: 'createUser',
    responses: {
      '200': {
        description: 'user created',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  {
                    success: Type.Boolean(),
                    active: Type.Boolean(),
                    message: Type.String(),
                    user_id: Type.Optional(Type.Integer()),
                  },
                  { additionalProperties: false },
                ),
              ),
            ),
          },
        },
      },
    },
  }),
  validator(
    'header',
    toStandardSchemaV1(Type.Object({ 'api-key': Type.String(), 'api-username': Type.String() })),
  ),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object(
        {
          name: Type.String(),
          email: Type.String(),
          password: Type.String(),
          username: Type.String(),
          active: Type.Optional(
            Type.Boolean({
              description:
                'This param requires an admin api key in the request\nheader or it will be ignored',
            }),
          ),
          approved: Type.Optional(Type.Boolean()),
          user_fields: Type.Optional(Type.Object({ '1': Type.Optional(Type.Boolean()) })),
          external_ids: Type.Optional(Type.Object({})),
        },
        { additionalProperties: false },
      ),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
