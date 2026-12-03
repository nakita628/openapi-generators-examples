import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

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
    type({
      siteID: 'string',
      outputFormat: "'json' | 'geojson' | 'xhtml' | 'kml' | 'gml' | 'csv' | 'shpz'",
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
