import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import {
  PaginationSchema,
  SortingSchema,
  DocumentFilterSchema,
  DocumentSchema,
  PolicySchema,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const documentsListHandler = new Hono().post(
  '/documents.list',
  describeRoute({
    tags: ['Documents'],
    summary: 'List all documents',
    description:
      'This method will list all published documents and draft documents belonging to the current user.',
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
    operationId: 'documentsList',
  }),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      (() => {
        const M0 = PaginationSchema
        const M1 = SortingSchema
        const M2 = Schema.Struct({
          filters: Schema.optionalKey(
            Schema.Array(DocumentFilterSchema).annotate({
              description:
                'Structured filter expression, evaluated as an AND of top-level entries. Cannot be combined with the deprecated `collectionId`, `userId`, `parentDocumentId` or `statusFilter` parameters.',
            }),
          ),
          collectionId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description:
                'Optionally filter to a specific collection. Deprecated – prefer the `filters` parameter.',
              jsonSchemaDeprecated: true,
            }),
          ),
          userId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description:
                'Optionally filter to documents created by a specific user. Deprecated – prefer the `filters` parameter.',
              jsonSchemaDeprecated: true,
            }),
          ),
          backlinkDocumentId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          parentDocumentId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description:
                'Optionally filter to child documents of a specific parent. Deprecated – prefer the `filters` parameter.',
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
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
                Schema.decodeUnknownEffect(M2)(input),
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
