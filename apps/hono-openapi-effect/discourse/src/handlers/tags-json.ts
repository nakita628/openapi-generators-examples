import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'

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
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  tags: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        text: Schema.optionalKey(Schema.String),
                        name: Schema.optionalKey(Schema.String),
                        count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        pm_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        target_tag: Schema.optionalKey(Schema.NullOr(Schema.String)),
                      }),
                    ),
                  ),
                  extras: Schema.optionalKey(
                    Schema.Struct({ categories: Schema.optionalKey(Schema.Array(Schema.Unknown)) }),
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
