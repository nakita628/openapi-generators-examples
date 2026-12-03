import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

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
    validator('param', type({ source_ids: 'string' })),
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
      type({
        source_ids: 'string',
        z: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
        x: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
        y: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
