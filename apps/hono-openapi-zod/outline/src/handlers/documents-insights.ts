import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  DocumentInsightSchema,
  NotFoundResponse,
  ValidationResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const documentsInsightsHandler = new Hono().post(
  '/documents.insights',
  describeRoute({
    tags: ['Documents'],
    summary: 'Retrieve insights for a document',
    description:
      'Retrieve a chronologically sorted array of activity rollups (views, comments, reactions, revisions, editors) for a document. Recent activity is returned as daily rollups, while older activity is aggregated into weekly rollups. Insights must be enabled on the document. Defaults to the last 30 days when no date range is provided.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(z.object({ data: z.array(DocumentInsightSchema).exactOptional() })),
          },
        },
      },
      '400': ValidationResponse,
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '404': NotFoundResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'documentsInsights',
  }),
  validator(
    'json',
    z.object({
      id: z.uuid().meta({ description: 'Unique identifier for the document.' }),
      startDate: z.iso
        .datetime({ offset: true })
        .meta({ description: 'Start of the insights window (inclusive). Defaults to 30 days ago.' })
        .exactOptional(),
      endDate: z.iso
        .datetime({ offset: true })
        .meta({ description: 'End of the insights window (inclusive). Defaults to today.' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
