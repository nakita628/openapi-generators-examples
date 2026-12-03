import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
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

export const searchUsersHandler = new Hono().post(
  '/search_users',
  describeRoute({
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              successful: {
                value: {
                  count: 1,
                  next: null,
                  previous: null,
                  success: true,
                  users: [
                    {
                      bio: 'Bio!',
                      name: 'John Smith',
                      photo_url:
                        'https://clubhouseprod.s3.amazonaws.com:443/<user_id>_<uuid>_thumbnail_250x250',
                      user_id: '1234',
                      username: 'johnsmith',
                    },
                  ],
                },
              },
            },
          },
        },
        description: 'Returns a list of users.',
      },
    },
    summary: 'search for users',
  }),
  validator('json', toStandardSchemaV1(Type.Object({}))),
  (c) => { throw new Error('Not implemented') },
)
