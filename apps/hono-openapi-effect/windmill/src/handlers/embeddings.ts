import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { HubScriptKindSchema } from '../components'

export const embeddingsHandler = new Hono().get(
  '/embeddings/query_hub_scripts',
  describeRoute({
    summary: 'query hub scripts by similarity',
    operationId: 'queryHubScripts',
    tags: ['script'],
    responses: {
      '200': {
        description: 'script details',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Array(
                  Schema.Struct({
                    ask_id: Schema.Number,
                    id: Schema.Number,
                    version_id: Schema.Number,
                    summary: Schema.String,
                    description: Schema.optionalKey(Schema.String),
                    app: Schema.String,
                    kind: HubScriptKindSchema,
                    score: Schema.Number,
                  }),
                ),
              ),
            ),
          },
        },
      },
    },
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        text: Schema.String,
        kind: Schema.optionalKey(Schema.String),
        limit: Schema.optionalKey(
          Schema.String.check(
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
        ),
        app: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
