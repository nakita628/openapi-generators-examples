import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const parcelsHandler = new Hono().get(
  '/parcels/pids/:siteID.:outputFormat',
  sValidator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        siteID: Schema.String,
        outputFormat: Schema.Literals([
          'json',
          'geojson',
          'xhtml',
          'kml',
          'gml',
          'csv',
          'shpz',
        ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('json'))),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
