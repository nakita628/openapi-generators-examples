import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'

export const getRecentChangesHandler = new Hono().get(
  '/getRecentChanges',
  describeRoute({
    description:
      'getRecentChangesGet the recently changed pathways.<br>Note: the recent changes table only retains items for a limited time (2 months), so there is no guarantee that you will get all changes when the timestamp points to a date that is more than 2 months in the past.',
    responses: { '200': { description: 'everything ok' } },
    tags: ['History', 'All functions'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        timestamp: Schema.String,
        format: Schema.Literals(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).pipe(
          Schema.withDecodingDefaultType(Effect.succeed('xml')),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
