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
    operationId: 'createUser',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  {
                    active: Type.Boolean(),
                    message: Type.String(),
                    success: Type.Boolean(),
                    user_id: Type.Optional(Type.Integer()),
                  },
                  { additionalProperties: false },
                ),
              ),
            ),
          },
        },
        description: 'user created',
      },
    },
    summary: 'Creates a user',
    tags: ['Users'],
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
          active: Type.Optional(
            Type.Boolean({
              description:
                'This param requires an api key in the request header\nor it will be ignored',
            }),
          ),
          approved: Type.Optional(Type.Boolean()),
          email: Type.String(),
          external_ids: Type.Optional(Type.Object({})),
          name: Type.String(),
          password: Type.String(),
          'user_fields[1]': Type.Optional(Type.Boolean()),
          username: Type.String(),
        },
        { additionalProperties: false },
      ),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
