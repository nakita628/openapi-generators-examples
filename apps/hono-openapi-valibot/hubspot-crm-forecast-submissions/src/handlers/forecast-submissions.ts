import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
            schema: resolver(CollectionResponseForecastSubmissionEventForwardPagingSchema),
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
    v.object({
      after: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      limit: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          '100',
        ),
        v.metadata({ examples: [null], default: 100 }),
      ),
      occurredAfter: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      occurredBefore: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
