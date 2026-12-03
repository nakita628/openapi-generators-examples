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

export const documentsSearchTitlesHandler = new Hono().post(
  '/documents.search_titles',
  describeRoute({
    tags: ['Documents'],
    summary: 'Search document titles',
    description:
      'This method allows you to search document titles with keywords. Unlike documents.search, this only searches titles and returns faster results.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  data: Schema.optionalKey(Schema.Array(DocumentSchema)),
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
    operationId: 'documentsSearchTitles',
  }),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      (() => {
        const M0 = PaginationSchema
        const M1 = Schema.Struct({
          query: Schema.String.annotate({
            description: 'Search query to match against document titles',
          }),
          filters: Schema.optionalKey(
            Schema.Array(DocumentFilterSchema).annotate({
              description:
                'Structured filter expression, evaluated as an AND of top-level entries. Cannot be combined with the deprecated `collectionId`, `userId`, `documentId`, `dateFilter` or `statusFilter` parameters.',
            }),
          ),
          collectionId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description:
                'Filter to a specific collection. Deprecated – prefer the `filters` parameter.',
              jsonSchemaDeprecated: true,
            }),
          ),
          userId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description:
                'Filter results based on user. Deprecated – prefer the `filters` parameter.',
              jsonSchemaDeprecated: true,
            }),
          ),
          documentId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description:
                'Filter results based on content within a document and its children. Deprecated – prefer the `filters` parameter.',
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
              jsonSchemaDeprecated: true,
            }),
          ),
          shareId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Filter results for the collection or document referenced by the shareId',
            }),
          ),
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
