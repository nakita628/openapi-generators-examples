import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const relatedTagsHandler = new Hono().get(
  '/related_tags/:tag',
  describeRoute({
    description: 'Returns a list of `related_tags` for the given `tag`.\n',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  given_tag: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['blockchain'] }),
                  ),
                  related_tags: Schema.optionalKey(
                    Schema.Array(
                      Schema.String.annotate({ jsonSchemaExamples: ['cryptocurrency'] }),
                    ),
                  ),
                }),
              ),
            ),
          },
        },
        description: 'OK',
      },
    },
    summary: 'Get Related Tags',
    tags: ['Misc'],
  }),
  validator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({ tag: Schema.String.annotate({ jsonSchemaExamples: ['blockchain'] }) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
