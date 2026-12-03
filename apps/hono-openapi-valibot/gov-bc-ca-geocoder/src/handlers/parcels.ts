import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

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
    v.object({
      siteID: v.string(),
      outputFormat: v.optional(
        v.picklist(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz']),
        'json',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
