import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  ScopeTypeSchema,
  ReplaceAllObjectsWithTransformationResponseSchema,
  IndexNotFoundResponse,
} from '../components'

export const replaceAllObjectsWithTransformationHandler = new Hono().get(
  '/replaceAllObjectsWithTransformation',
  describeRoute({
    tags: ['search'],
    operationId: 'replaceAllObjectsWithTransformation',
    summary: 'Replace all records in an index',
    description:
      "Replace all records in your index with a new set of records by using the Transformation pipeline in the Push connector (https://www.algolia.com/doc/guides/sending-and-managing-data/send-and-update-your-data/connectors/push).\n\nThis method replaces all records without downtime. It performs these operations:\n  1. Copy settings, synonyms, and rules from your original index to a temporary index.\n  2. Add your new records to the temporary index.\n  3. Replace your original index with the temporary index.\n\nNotes:\n- Use the `safe` parameter to run these (asynchronous) operations in sequence.\n- The method waits for every ingestion event of the pushed records to succeed before replacing your original index. If ingestion of any record batch fails (for example, the event status is `failed` or `critical`), the method throws an error, leaves your original index untouched, and tries to delete the temporary index.\n- This operation is rate-limited.\n- This method creates a temporary index, which temporarily doubles your record count.\n- Algolia doesn't count the three days with the highest number of records toward your monthly usage.\n- If you're on a legacy plan (before July 2020), this method counts two operations toward your usage (in addition to the number of records): `copySettings` and `moveIndex`.\n- The API key you use for this operation must have access to the index `YourIndex` and the temporary index `YourIndex_tmp`.\n",
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(ReplaceAllObjectsWithTransformationResponseSchema),
            ),
          },
        },
      },
      '400': IndexNotFoundResponse,
    },
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        indexName: Schema.String,
        objects: Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Struct({}))),
        ),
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
        scopes: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(ScopeTypeSchema)),
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
