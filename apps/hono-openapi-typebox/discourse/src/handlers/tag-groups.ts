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

export const tagGroupsHandler = new Hono()
  .get(
    '/tag_groups/:id.json',
    describeRoute({
      summary: 'Get a single tag group',
      tags: ['Tags'],
      operationId: 'getTagGroup',
      responses: {
        '200': {
          description: 'notifications',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    tag_group: Type.Optional(
                      Type.Object({
                        id: Type.Optional(Type.Integer()),
                        name: Type.Optional(Type.String()),
                        tag_names: Type.Optional(Type.Array(Type.Any())),
                        parent_tag_name: Type.Optional(Type.Array(Type.Any())),
                        one_per_topic: Type.Optional(Type.Boolean()),
                        permissions: Type.Optional(
                          Type.Object({ everyone: Type.Optional(Type.Integer()) }),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tag_groups/:id.json',
    describeRoute({
      summary: 'Update tag group',
      tags: ['Tags'],
      operationId: 'updateTagGroup',
      responses: {
        '200': {
          description: 'Tag group updated',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.String()),
                    tag_group: Type.Optional(
                      Type.Object({
                        id: Type.Optional(Type.Integer()),
                        name: Type.Optional(Type.String()),
                        tag_names: Type.Optional(Type.Array(Type.Any())),
                        parent_tag_name: Type.Optional(Type.Array(Type.Any())),
                        one_per_topic: Type.Optional(Type.Boolean()),
                        permissions: Type.Optional(
                          Type.Object({ everyone: Type.Optional(Type.Integer()) }),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(Type.Object({ name: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
