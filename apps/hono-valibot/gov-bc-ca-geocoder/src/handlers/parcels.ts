import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const parcelsHandler = new Hono().get(
  '/parcels/pids/:siteID.:outputFormat',
  sValidator(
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
