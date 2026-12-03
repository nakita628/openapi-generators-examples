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

export const relatedTagsHandler = new Hono().get(
  '/related_tags/:tag',
  describeRoute({
    description: 'Returns a list of `related_tags` for the given `tag`.\n',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  given_tag: Type.Optional(Type.String({ examples: ['blockchain'] })),
                  related_tags: Type.Optional(
                    Type.Array(Type.String({ examples: ['cryptocurrency'] })),
                  ),
                }),
              ),
            ),
          },
        },
        description: 'OK',
      },
    },
    summary: 'Get Related Tags',
    tags: ['Misc'],
  }),
  validator(
    'param',
    toStandardSchemaV1(Type.Object({ tag: Type.String({ examples: ['blockchain'] }) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
