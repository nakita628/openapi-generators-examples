import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'

export const parcelsHandler = new Hono().get(
  '/parcels/pids/:siteID.:outputFormat',
  describeRoute({
    description: 'Represents all parcel identifiers associated with an individual site',
    responses: {
      '200': {
        description:
          'A comma-separated string containing all the parcel identifiers associated with the requested siteID',
      },
    },
    summary: 'Get a comma-separated string of all pids for a given site',
    tags: ['parcels'],
  }),
  validator(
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
