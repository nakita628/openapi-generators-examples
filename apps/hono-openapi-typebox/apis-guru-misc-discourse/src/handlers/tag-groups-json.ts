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

export const tagGroupsJsonHandler = new Hono()
  .get(
    '/tag_groups.json',
    describeRoute({
      operationId: 'listTagGroups',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    tag_groups: Type.Optional(
                      Type.Array(
                        Type.Object({
                          id: Type.Optional(Type.Integer()),
                          name: Type.Optional(Type.String()),
                          one_per_topic: Type.Optional(Type.Boolean()),
                          parent_tag_name: Type.Optional(Type.Array(Type.Any())),
                          permissions: Type.Optional(
                            Type.Object({ staff: Type.Optional(Type.Integer()) }),
                          ),
                          tag_names: Type.Optional(Type.Array(Type.Any())),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'tags',
        },
      },
      summary: 'Get a list of tag groups',
      tags: ['Tags'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tag_groups.json',
    describeRoute({
      operationId: 'createTagGroup',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      tag_group: Type.Object({
                        id: Type.Integer(),
                        name: Type.String(),
                        one_per_topic: Type.Boolean(),
                        parent_tag_name: Type.Array(Type.Any()),
                        permissions: Type.Object({}),
                        tag_names: Type.Array(Type.Any()),
                      }),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
          description: 'tag group created',
        },
      },
      summary: 'Creates a tag group',
      tags: ['Tags'],
    }),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ name: Type.String() }, { additionalProperties: false })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
