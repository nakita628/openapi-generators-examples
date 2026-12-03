import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { MagazinesQueryOrderbySchema, SearchQuerySortSchema, MagazinesSchema } from '../components'

export const magazinesHandler = new Hono().get(
  '/magazines',
  describeRoute({
    tags: ['magazines'],
    operationId: 'getMagazines',
    responses: {
      '200': {
        description: 'Returns magazines collection',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(MagazinesSchema)) },
        },
      },
      '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
    },
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        page: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        ),
        limit: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        ),
        q: Schema.optionalKey(Schema.String),
        order_by: Schema.optionalKey(MagazinesQueryOrderbySchema),
        sort: Schema.optionalKey(SearchQuerySortSchema),
        letter: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
