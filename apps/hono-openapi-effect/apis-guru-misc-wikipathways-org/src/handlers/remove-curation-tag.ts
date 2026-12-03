import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'

export const removeCurationTagHandler = new Hono().get(
  '/removeCurationTag',
  describeRoute({
    description: 'removeCurationTagRemove a curation tag from a pathway.',
    responses: { '200': { description: 'everything ok' } },
    tags: ['All functions', 'Search'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        pwId: Schema.String,
        tagName: Schema.String,
        auth: Schema.String,
        username: Schema.String,
        format: Schema.Literals(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).pipe(
          Schema.withDecodingDefaultType(Effect.succeed('xml')),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
