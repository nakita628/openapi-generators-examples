import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const cityHandler = new Hono().get(
  '/city',
  describeRoute({
    description: 'Get City name by using latitude and longitude',
    responses: {
      '200': {
        content: {
          'application/json; charset=utf-8': {
            examples: {
              '0': { value: '{"country":"","region":"","city":"","latitude":"","longitude":""}' },
            },
            schema: resolver(Schema.toStandardSchemaV1(Schema.String)),
          },
        },
        description: 'Get response from longitude latitude lookup',
      },
    },
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        key: Schema.String,
        lng: Schema.String.check(
          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        ).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
        lat: Schema.String.check(
          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        ).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
        format: Schema.optionalKey(Schema.Literals(['json', 'xml'])),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
