import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const childrenHandler = new Hono().get(
  '/children/:sha1/:count/:cursor',
  describeRoute({
    description:
      'Return children from a given SHA1.  A number of element to return and an offset must be given. If not set it will be the 100 first elements. A cursor must be given to paginate over. The starting cursor is 0.',
    operationId: 'get_children',
    responses: {
      '200': { description: 'Success' },
      '400': { description: 'SHA1 value incorrect, expecting a SHA1 value in hex format' },
      '404': { description: 'The SHA1 value has no known child.' },
    },
    tags: ['default'],
  }),
  validator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        sha1: Schema.String,
        count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        cursor: Schema.String,
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
