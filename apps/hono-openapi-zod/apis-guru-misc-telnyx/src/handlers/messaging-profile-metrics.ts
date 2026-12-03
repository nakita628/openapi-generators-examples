import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import { GenericErrorResponseResponse, ListMessagingProfileMetricsResponse } from '../components'

export const messagingProfileMetricsHandler = new Hono().get(
  '/messaging_profile_metrics',
  describeRoute({
    operationId: 'listMessagingProfileMetrics',
    responses: {
      '200': ListMessagingProfileMetricsResponse,
      default: GenericErrorResponseResponse,
    },
    summary: 'List messaging profile metrics',
    tags: ['Messaging Profiles'],
  }),
  validator(
    'query',
    z.object({
      'page[number]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      'page[size]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .default(20)
        .exactOptional(),
      id: z.uuid().exactOptional(),
      time_frame: z.enum(['1h', '3h', '24h', '3d', '7d', '30d']).default('24h').exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
