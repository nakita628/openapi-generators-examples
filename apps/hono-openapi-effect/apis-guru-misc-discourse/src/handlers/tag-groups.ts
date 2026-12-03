import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const tagGroupsHandler = new Hono()
  .get(
    '/tag_groups/:id.json',
    describeRoute({
      operationId: 'getTagGroup',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    tag_group: Schema.optionalKey(
                      Schema.Struct({
                        id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        name: Schema.optionalKey(Schema.String),
                        one_per_topic: Schema.optionalKey(Schema.Boolean),
                        parent_tag_name: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                        permissions: Schema.optionalKey(
                          Schema.Struct({
                            everyone: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          }),
                        ),
                        tag_names: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'notifications',
        },
      },
      summary: 'Get a single tag group',
      tags: ['Tags'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tag_groups/:id.json',
    describeRoute({
      operationId: 'updateTagGroup',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.String),
                    tag_group: Schema.optionalKey(
                      Schema.Struct({
                        id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        name: Schema.optionalKey(Schema.String),
                        one_per_topic: Schema.optionalKey(Schema.Boolean),
                        parent_tag_name: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                        permissions: Schema.optionalKey(
                          Schema.Struct({
                            everyone: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          }),
                        ),
                        tag_names: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Tag group updated',
        },
      },
      summary: 'Update tag group',
      tags: ['Tags'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
