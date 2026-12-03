import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  IndexNotFoundResponse,
  IndexInSameAppResponse,
  IndexAlreadyExistsResponse,
} from '../components'

export const accountCopyIndexHandler = new Hono().get(
  '/accountCopyIndex',
  describeRoute({
    tags: ['search'],
    operationId: 'accountCopyIndex',
    summary:
      'Copies the given `sourceIndexName` records, rules and synonyms to an other Algolia application for the given `destinationIndexName`',
    description:
      'Copies the given `sourceIndexName` records, rules and synonyms to an other Algolia application for the given `destinationIndexName`.\n',
    responses: {
      '400': IndexInSameAppResponse,
      '403': IndexAlreadyExistsResponse,
      '404': IndexNotFoundResponse,
    },
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        sourceIndexName: Schema.String,
        destinationAppID: Schema.String,
        destinationApiKey: Schema.String,
        destinationIndexName: Schema.String,
        batchSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(1000))),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
