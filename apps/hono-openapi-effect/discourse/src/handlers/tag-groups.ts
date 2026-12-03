import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    tag_group: Schema.optionalKey(
                      Schema.Struct({
                        id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        name: Schema.optionalKey(Schema.String),
                        tag_names: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                        parent_tag_name: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                        one_per_topic: Schema.optionalKey(Schema.Boolean),
                        permissions: Schema.optionalKey(
                          Schema.Struct({
                            everyone: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          }),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.String),
                    tag_group: Schema.optionalKey(
                      Schema.Struct({
                        id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        name: Schema.optionalKey(Schema.String),
                        tag_names: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                        parent_tag_name: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                        one_per_topic: Schema.optionalKey(Schema.Boolean),
                        permissions: Schema.optionalKey(
                          Schema.Struct({
                            everyone: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          }),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
