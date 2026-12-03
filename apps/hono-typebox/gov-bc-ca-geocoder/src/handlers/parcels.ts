import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const parcelsHandler = new Hono().get(
  '/parcels/pids/:siteID.:outputFormat',
  tbValidator(
    'param',
    Type.Object({
      siteID: Type.String(),
      outputFormat: Type.Optional(
        Type.Union(
          [
            Type.Literal('json'),
            Type.Literal('geojson'),
            Type.Literal('xhtml'),
            Type.Literal('kml'),
            Type.Literal('gml'),
            Type.Literal('csv'),
            Type.Literal('shpz'),
          ],
          { default: 'json' },
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
