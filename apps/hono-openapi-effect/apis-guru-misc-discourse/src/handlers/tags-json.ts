import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const tagsJsonHandler = new Hono().get(
  '/tags.json',
  describeRoute({
    operationId: 'listTags',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  extras: Schema.optionalKey(
                    Schema.Struct({ categories: Schema.optionalKey(Schema.Array(Schema.Unknown)) }),
                  ),
                  tags: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        id: Schema.optionalKey(Schema.String),
                        pm_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        target_tag: Schema.optionalKey(Schema.NullOr(Schema.String)),
                        text: Schema.optionalKey(Schema.String),
                      }),
                    ),
                  ),
                }),
              ),
            ),
          },
        },
        description: 'notifications',
      },
    },
    summary: 'Get a list of tags',
    tags: ['Tags'],
  }),
  (c) => { throw new Error('Not implemented') },
)
