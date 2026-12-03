import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const suggestHandler = new Hono().get(
  '/suggest/v1/:type',
  describeRoute({
    description: '',
    operationId: 'Get suggestions',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  options: [
                    { id: '310M200US42660', name: 'Seattle Metro Area (WA)', type: 'regions.msa' },
                    { id: '1600000US5363000', name: 'Seattle, WA', type: 'regions.place' },
                  ],
                },
              },
            },
          },
        },
        description: 'OK',
        headers: {},
      },
    },
    summary: 'Get suggestions',
    tags: [],
  }),
  validator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        type: Schema.Literals(['entity', 'category', 'publisher', 'dataset', 'question']),
      }),
    ),
  ),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        query: Schema.String,
        limit: Schema.String.check(
          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(5))),
        variable_id: Schema.optionalKey(Schema.String),
        app_token: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  validator(
    'header',
    Schema.toStandardSchemaV1(Schema.Struct({ 'x-app-token': Schema.optionalKey(Schema.String) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
