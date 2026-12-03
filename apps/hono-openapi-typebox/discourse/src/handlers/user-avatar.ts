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

export const userAvatarHandler = new Hono().post(
  '/user_avatar/:username/refresh_gravatar.json',
  describeRoute({
    summary: 'Refresh gravatar',
    tags: ['Users', 'Admin'],
    operationId: 'refreshGravatar',
    responses: {
      '200': {
        description: 'response',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  {
                    gravatar_upload_id: Type.Union([Type.Integer(), Type.Null()]),
                    gravatar_avatar_template: Type.Union([Type.String(), Type.Null()]),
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
  validator('param', toStandardSchemaV1(Type.Object({ username: Type.String() }))),
  (c) => { throw new Error('Not implemented') },
)
