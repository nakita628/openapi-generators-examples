import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { KeywordSchema } from '../components'

export const keywordHandler = new Hono().get(
  '/keyword/:keywordId',
  describeRoute({
    summary: 'Get keyword',
    description: 'Returns a single keyword in JSON format.\n',
    tags: ['other'],
    responses: {
      '200': {
        description: 'Keyword returned',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(KeywordSchema)) },
        },
      },
    },
  }),
  validator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        keywordId: Schema.String.check(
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
          .annotate({ jsonSchemaExamples: [1] }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
