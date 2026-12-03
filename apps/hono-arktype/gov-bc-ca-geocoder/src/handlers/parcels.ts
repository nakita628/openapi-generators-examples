import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const parcelsHandler = new Hono().get(
  '/parcels/pids/:siteID.:outputFormat',
  sValidator(
    'param',
    type({
      siteID: 'string',
      outputFormat: "'json' | 'geojson' | 'xhtml' | 'kml' | 'gml' | 'csv' | 'shpz'",
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
