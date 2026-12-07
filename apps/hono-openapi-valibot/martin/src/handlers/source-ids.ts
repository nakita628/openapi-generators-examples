import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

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
    validator('param', v.object({ source_ids: v.string() })),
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
      v.object({
        source_ids: v.string(),
        z: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', format: 'int32', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        x: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', format: 'int32', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        y: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', format: 'int32', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
