import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'

export const eventsHandler = new Hono().get(
  '/events',
  describeRoute({
    description:
      'The events resource provides information about road events (e.g. accidents, construction, special events). The response is a list of event elements matching the filtering parameters if any are provided. ',
    responses: { '200': { description: 'List of packages' } },
    summary: 'Lists road events',
    tags: ['resources'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        format: Schema.Literals(['json', 'xml']).pipe(
          Schema.withDecodingDefaultType(Effect.succeed('json')),
        ),
        status: Schema.Literals(['ALL', 'ACTIVE', 'ARCHIVED']).pipe(
          Schema.withDecodingDefaultType(Effect.succeed('ALL')),
        ),
        severity: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('MAJOR'))),
        jurisdiction: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('drivebc.ca')),
        ),
        event_type: Schema.Literals([
          'CONSTRUCTION',
          'SPECIAL_EVENT',
          'INCIDENT',
          'WEATHER_CONDITION',
          'ROAD_CONDITION',
        ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('INCIDENT'))),
        created: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('>2015-09-01T12:00:00Z')),
        ),
        updated: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('>2015-09-01T12:00:00Z')),
        ),
        road_name: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Highway 99'))),
        area_id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('drivebc.ca/1'))),
        bbox: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('-130,48,-116,60'))),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
