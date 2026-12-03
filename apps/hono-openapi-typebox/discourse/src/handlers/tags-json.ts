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

export const tagsJsonHandler = new Hono().get(
  '/tags.json',
  describeRoute({
    summary: 'Get a list of tags',
    tags: ['Tags'],
    operationId: 'listTags',
    responses: {
      '200': {
        description: 'notifications',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  tags: Type.Optional(
                    Type.Array(
                      Type.Object({
                        id: Type.Optional(Type.Integer()),
                        text: Type.Optional(Type.String()),
                        name: Type.Optional(Type.String()),
                        count: Type.Optional(Type.Integer()),
                        pm_count: Type.Optional(Type.Integer()),
                        target_tag: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      }),
                    ),
                  ),
                  extras: Type.Optional(
                    Type.Object({ categories: Type.Optional(Type.Array(Type.Any())) }),
                  ),
                }),
              ),
            ),
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
