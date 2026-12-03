import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const sourceIdsHandler = new Hono()
  .get(
    '/:source_ids',
    describeRoute({
      operationId: 'get_source_info',
      responses: {
        '200': {
          content: { 'application/json': {} },
          description: 'TileJSON 3.0.0 metadata for the requested source(s)',
        },
        '404': { description: 'No matching source' },
      },
      tags: ['crate::srv'],
    }),
    validator('param', z.object({ source_ids: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:source_ids/:z/:x/:y',
    describeRoute({
      operationId: 'get_tile',
      responses: {
        '200': { description: 'Encoded vector or raster tile' },
        '204': { description: 'Source(s) returned an empty tile' },
        '304': { description: 'ETag matched If-None-Match' },
        '404': { description: 'No matching source' },
        '406': { description: 'No supported tile format in Accept header' },
      },
      tags: ['crate::srv'],
    }),
    validator(
      'param',
      z.object({
        source_ids: z.string(),
        z: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0),
        ),
        x: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0),
        ),
        y: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
