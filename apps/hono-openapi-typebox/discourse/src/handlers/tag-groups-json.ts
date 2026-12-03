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
      summary: 'Get a list of tag groups',
      tags: ['Tags'],
      operationId: 'listTagGroups',
      responses: {
        '200': {
          description: 'tags',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      tag_groups: Type.Array(
                        Type.Object(
                          {
                            id: Type.Integer(),
                            name: Type.String(),
                            tags: Type.Array(
                              Type.Object(
                                { id: Type.Integer(), name: Type.String(), slug: Type.String() },
                                { additionalProperties: false },
                              ),
                            ),
                            parent_tag: Type.Array(
                              Type.Object(
                                { id: Type.Integer(), name: Type.String(), slug: Type.String() },
                                { additionalProperties: false },
                              ),
                            ),
                            one_per_topic: Type.Boolean(),
                            permissions: Type.Record(Type.String(), Type.Integer()),
                          },
                          { additionalProperties: false },
                        ),
                      ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tag_groups.json',
    describeRoute({
      summary: 'Creates a tag group',
      tags: ['Tags'],
      operationId: 'createTagGroup',
      responses: {
        '200': {
          description: 'tag group created',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      tag_group: Type.Object({
                        id: Type.Integer(),
                        name: Type.String(),
                        tags: Type.Array(
                          Type.Object({
                            id: Type.Integer(),
                            name: Type.String(),
                            slug: Type.String(),
                          }),
                        ),
                        parent_tag: Type.Array(
                          Type.Object({
                            id: Type.Integer(),
                            name: Type.String(),
                            slug: Type.String(),
                          }),
                        ),
                        one_per_topic: Type.Boolean(),
                        permissions: Type.Object({}),
                      }),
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
      'json',
      toStandardSchemaV1(Type.Object({ name: Type.String() }, { additionalProperties: false })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
