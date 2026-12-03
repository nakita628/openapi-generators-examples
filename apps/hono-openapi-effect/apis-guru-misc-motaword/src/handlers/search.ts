import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { AsyncOperationStatusSchema, SearchEverywhereResultSchema } from '../components'

export const searchHandler = new Hono()
  .get(
    '/search',
    describeRoute({
      description:
        'Search through everything in your account, from projects to documents, from source strings to translations...',
      operationId: 'searchEverywhere',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SearchEverywhereResultSchema)),
            },
          },
          description: 'Search result for multiple entities and paging',
        },
      },
      summary: 'Search everything in your account',
      tags: ['Search'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String,
          'include[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['projects', 'documents', 'strings']))),
            ),
          ),
          page: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(1n))),
          per_page: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(10n))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/search/documents/reindex',
    describeRoute({
      operationId: 'reindexDocuments',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AsyncOperationStatusSchema)),
            },
          },
          description: 'Async operation status. Use the key to query status of this operation.',
        },
      },
      summary: 'Reindex for search all of the client source and translation documents.',
      tags: ['Search'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/documents/reindex/status',
    describeRoute({
      operationId: 'checkDocumentsReindex',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AsyncOperationStatusSchema)),
            },
          },
          description: 'Async operation status. Use the key to query status of this operation.',
        },
      },
      summary: 'Check reindex status of the client source and translation documents.',
      tags: ['Search'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ async_request_key: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
