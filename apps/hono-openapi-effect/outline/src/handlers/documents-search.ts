import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import {
  PaginationSchema,
  DocumentFilterSchema,
  DocumentSchema,
  PolicySchema,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const documentsSearchHandler = new Hono().post(
  '/documents.search',
  describeRoute({
    tags: ['Documents'],
    summary: 'Search all documents',
    description:
      "This methods allows you to search your workspace's documents with keywords. Note that search results will be restricted to those accessible by the current access token.",
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  data: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        context: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'A short snippet of context from the document that includes the search query.',
                            jsonSchemaExamples: ['At Acme Inc our hiring practices are inclusive'],
                          }),
                        ),
                        ranking: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isBetween({
                              minimum: -3.4028234663852886e38,
                              maximum: 3.4028234663852886e38,
                            }),
                          ).annotate({
                            description:
                              'The ranking used to order search results based on relevance.',
                            jsonSchemaExamples: [1.1844109],
                          }),
                        ),
                        document: Schema.optionalKey(DocumentSchema),
                      }),
                    ),
                  ),
                  policies: Schema.optionalKey(Schema.Array(PolicySchema)),
                  pagination: Schema.optionalKey(PaginationSchema),
                }),
              ),
            ),
          },
        },
      },
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'documentsSearch',
  }),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      (() => {
        const M0 = PaginationSchema
        const M1 = Schema.Struct({
          query: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['hiring'] })),
          filters: Schema.optionalKey(
            Schema.Array(DocumentFilterSchema).annotate({
              description:
                'Structured filter expression, evaluated as an AND of top-level entries. Cannot be combined with the deprecated `collectionId`, `userId`, `documentId`, `dateFilter` or `statusFilter` parameters.',
            }),
          ),
          userId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description:
                'Any documents that have not been edited by the user identifier will be filtered out. Deprecated – prefer the `filters` parameter.',
              jsonSchemaDeprecated: true,
            }),
          ),
          collectionId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description:
                'A collection to search within. Deprecated – prefer the `filters` parameter.',
              jsonSchemaDeprecated: true,
            }),
          ),
          documentId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description:
                'A document to search within. Deprecated – prefer the `filters` parameter.',
              jsonSchemaDeprecated: true,
            }),
          ),
          statusFilter: Schema.optionalKey(
            Schema.Array(Schema.Literals(['draft', 'archived', 'published'])).annotate({
              description:
                'Document statuses to include in results. Deprecated – prefer the `filters` parameter.',
              jsonSchemaDeprecated: true,
            }),
          ),
          dateFilter: Schema.optionalKey(
            Schema.Literals(['day', 'week', 'month', 'year']).annotate({
              description:
                'Any documents that have not been updated within the specified period will be filtered out. Deprecated – prefer the `filters` parameter with a date field and an ISO 8601 duration value.',
              jsonSchemaExamples: ['month'],
              jsonSchemaDeprecated: true,
            }),
          ),
          shareId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Filter results to the collection or document referenced by the shareId',
            }),
          ),
          snippetMinWords: Schema.Number.pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ).annotate({ description: 'Minimum number of words to show in search result snippets' }),
          snippetMaxWords: Schema.Number.pipe(
            Schema.withDecodingDefault(Effect.succeed(30)),
          ).annotate({ description: 'Maximum number of words to show in search result snippets' }),
          sort: Schema.optionalKey(
            Schema.Literals(['relevance', 'createdAt', 'updatedAt', 'title']).annotate({
              description: 'Specifies the attributes by which search results will be sorted',
            }),
          ),
          direction: Schema.optionalKey(
            Schema.Literals(['ASC', 'DESC']).annotate({
              description: 'Specifies the sort order with respect to sort field',
            }),
          ),
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
