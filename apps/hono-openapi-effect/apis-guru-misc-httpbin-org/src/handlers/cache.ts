import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const cacheHandler = new Hono()
  .get(
    '/cache',
    describeRoute({
      responses: { '200': { description: 'Cached response' }, '304': { description: 'Modified' } },
      summary:
        'Returns a 304 if an If-Modified-Since header or If-None-Match is present. Returns the same as a GET otherwise.',
      tags: ['Response inspection'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'if-modified-since': Schema.optionalKey(Schema.String),
          'if-none-match': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cache/:value',
    describeRoute({
      responses: { '200': { description: 'Cache control set' } },
      summary: 'Sets a Cache-Control header for n seconds.',
      tags: ['Response inspection'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          value: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
