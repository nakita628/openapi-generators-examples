import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import {
  PaginationSchema,
  SortingSchema,
  CollectionFilterSchema,
  CollectionSchema,
  CollectionStatusSchema,
  PolicySchema,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const collectionsListHandler = new Hono().post(
  '/collections.list',
  describeRoute({
    tags: ['Collections'],
    summary: 'List all collections',
    description: 'List all collections that the authenticated user has access to.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  data: Schema.optionalKey(Schema.Array(CollectionSchema)),
                  pagination: Schema.optionalKey(PaginationSchema),
                  policies: Schema.optionalKey(Schema.Array(PolicySchema)),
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
    operationId: 'collectionsList',
  }),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      (() => {
        const M0 = PaginationSchema
        const M1 = SortingSchema
        const M2 = Schema.Struct({
          filters: Schema.optionalKey(
            Schema.Array(CollectionFilterSchema).annotate({
              description:
                'Structured filter expression, evaluated as an AND of top-level entries. Cannot be combined with the deprecated `query` or `statusFilter` parameters.',
            }),
          ),
          query: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If set, will filter the results by collection name. Deprecated – prefer the `filters` parameter.',
              jsonSchemaDeprecated: true,
            }),
          ),
          statusFilter: Schema.optionalKey(
            Schema.Array(CollectionStatusSchema).annotate({
              description:
                'An optional array of statuses to filter by. Deprecated – prefer the `filters` parameter.',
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
