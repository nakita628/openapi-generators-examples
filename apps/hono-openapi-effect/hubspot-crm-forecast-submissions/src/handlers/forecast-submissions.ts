import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  CollectionResponseForecastSubmissionEventForwardPagingSchema,
  ErrorResponse,
} from '../components'

export const forecastSubmissionsHandler = new Hono().get(
  '/forecast-submissions/2026-09/events',
  describeRoute({
    tags: ['Basic'],
    summary: 'List events',
    description:
      'Retrieve a list of forecast submission events from your HubSpot account. This endpoint allows you to filter events by their occurrence date and paginate through results. Useful for tracking and analyzing forecast submissions over time.',
    operationId: 'get-/forecast-submissions/2026-09/events',
    responses: {
      '200': {
        description: 'successful operation',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                CollectionResponseForecastSubmissionEventForwardPagingSchema,
              ),
            ),
            example: null,
          },
        },
      },
      default: ErrorResponse,
    },
    security: [
      { oauth2: ['crm.schemas.forecasts.read'] },
      { oauth2: ['crm.objects.forecasts.read'] },
    ],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        after: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
        limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32())
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(100)))
          .annotate({ jsonSchemaExamples: [null] }),
        occurredAfter: Schema.optionalKey(
          Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({ jsonSchemaExamples: [null] }),
        ),
        occurredBefore: Schema.optionalKey(
          Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({ jsonSchemaExamples: [null] }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
