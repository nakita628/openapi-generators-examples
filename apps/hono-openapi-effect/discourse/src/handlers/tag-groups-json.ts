import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      tag_groups: Schema.Array(
                        Schema.StructWithRest(
                          Schema.Struct({
                            id: Schema.Number.check(Schema.isInt()),
                            name: Schema.String,
                            tags: Schema.Array(
                              Schema.StructWithRest(
                                Schema.Struct({
                                  id: Schema.Number.check(Schema.isInt()),
                                  name: Schema.String,
                                  slug: Schema.String,
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              ).check(
                                Schema.makeFilter((input) =>
                                  Object.keys(input).every((key) =>
                                    ['id', 'name', 'slug'].includes(key),
                                  ),
                                ),
                              ),
                            ),
                            parent_tag: Schema.Array(
                              Schema.StructWithRest(
                                Schema.Struct({
                                  id: Schema.Number.check(Schema.isInt()),
                                  name: Schema.String,
                                  slug: Schema.String,
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              ).check(
                                Schema.makeFilter((input) =>
                                  Object.keys(input).every((key) =>
                                    ['id', 'name', 'slug'].includes(key),
                                  ),
                                ),
                              ),
                            ),
                            one_per_topic: Schema.Boolean,
                            permissions: Schema.Record(
                              Schema.String,
                              Schema.Number.check(Schema.isInt()),
                            ),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              [
                                'id',
                                'name',
                                'tags',
                                'parent_tag',
                                'one_per_topic',
                                'permissions',
                              ].includes(key),
                            ),
                          ),
                        ),
                      ),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['tag_groups'].includes(key)),
                    ),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      tag_group: Schema.Struct({
                        id: Schema.Number.check(Schema.isInt()),
                        name: Schema.String,
                        tags: Schema.Array(
                          Schema.Struct({
                            id: Schema.Number.check(Schema.isInt()),
                            name: Schema.String,
                            slug: Schema.String,
                          }),
                        ),
                        parent_tag: Schema.Array(
                          Schema.Struct({
                            id: Schema.Number.check(Schema.isInt()),
                            name: Schema.String,
                            slug: Schema.String,
                          }),
                        ),
                        one_per_topic: Schema.Boolean,
                        permissions: Schema.Struct({}),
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
        },
      },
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
