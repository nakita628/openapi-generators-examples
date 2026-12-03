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

export const uploadHandler = new Hono().post(
  '/upload',
  describeRoute({
    description: 'Uploads a new photo to Flickr',
    operationId: 'uploadPhoto',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) } },
        description: 'OK',
      },
    },
    tags: ['Public'],
  }),
  validator(
    'form',
    toStandardSchemaV1(
      Type.Object({
        api_key: Type.String(),
        content_type: Type.Optional(
          Type.Union([Type.Literal('1'), Type.Literal('2'), Type.Literal('3')]),
        ),
        description: Type.Optional(Type.String()),
        hidden: Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        is_family: Type.Optional(Type.Union([Type.Literal('0'), Type.Literal('1')])),
        is_friend: Type.Optional(Type.Union([Type.Literal('0'), Type.Literal('1')])),
        is_public: Type.Optional(Type.Union([Type.Literal('0'), Type.Literal('1')])),
        photo: Type.String(),
        safety_level: Type.Optional(
          Type.Union([Type.Literal('1'), Type.Literal('2'), Type.Literal('3')]),
        ),
        tags: Type.Optional(Type.String()),
        title: Type.Optional(Type.String()),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
