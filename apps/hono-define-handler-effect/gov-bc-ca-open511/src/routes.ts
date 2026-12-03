import { defineHandler } from 'hono/factory'
import { Effect, Schema } from 'effect'

export const getAreasHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['json', 'xml']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('json')),
      ),
    }),
  ),
})

export const getEventsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
})

export const getJurisdictionHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['json', 'xml']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('json')),
      ),
    }),
  ),
})

export const getJurisdictiongeographyHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['json', 'xml']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('json')),
      ),
    }),
  ),
})
