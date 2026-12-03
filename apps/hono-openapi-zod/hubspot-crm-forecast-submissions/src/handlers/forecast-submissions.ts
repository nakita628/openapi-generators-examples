import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      after: z
        .string()
        .meta({ examples: [null] })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(100)
        .meta({ examples: [null] })
        .exactOptional(),
      occurredAfter: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ examples: [null] })
        .exactOptional(),
      occurredBefore: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ examples: [null] })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
