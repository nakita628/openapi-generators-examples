import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    tag_groups: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          name: Schema.optionalKey(Schema.String),
                          one_per_topic: Schema.optionalKey(Schema.Boolean),
                          parent_tag_name: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                          permissions: Schema.optionalKey(
                            Schema.Struct({
                              staff: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                            }),
                          ),
                          tag_names: Schema.optionalKey(Schema.Array(Schema.Unknown)),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      tag_group: Schema.Struct({
                        id: Schema.Number.check(Schema.isInt()),
                        name: Schema.String,
                        one_per_topic: Schema.Boolean,
                        parent_tag_name: Schema.Array(Schema.Unknown),
                        permissions: Schema.Struct({}),
                        tag_names: Schema.Array(Schema.Unknown),
                      }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['tag_group'].includes(key)),
                    ),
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
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(Schema.Struct({ name: Schema.String }), [
          Schema.Record(Schema.String, Schema.Unknown),
        ]).check(
          Schema.makeFilter((input) => Object.keys(input).every((key) => ['name'].includes(key))),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
