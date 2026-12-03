import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const parcelsHandler = new Hono().get(
  '/parcels/pids/:siteID.:outputFormat',
  sValidator(
    'param',
    z.object({
      siteID: z.string(),
      outputFormat: z
        .enum(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz'])
        .default('json'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
