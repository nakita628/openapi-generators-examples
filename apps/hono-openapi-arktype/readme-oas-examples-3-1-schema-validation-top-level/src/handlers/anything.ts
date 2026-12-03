import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const anythingHandler = new Hono().get(
  '/anything/numbers',
  describeRoute({
    summary: 'Number validation',
    description:
      'This operation has a top-level `jsonSchemaDialect` set to abide by [JSON Schema Draft 04](https://json-schema.org/specification-links.html#draft-4).',
    responses: { '200': { description: 'OK' } },
  }),
  validator(
    'query',
    type({
      'id-exclusive-required': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number > 10 & number < 20 & number % 2'),
      'id-exclusive-required-schema-v4': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number > 10 & number < 20 & number % 2'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
