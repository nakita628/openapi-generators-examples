import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'page[number]': v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
          '1',
        ),
        v.metadata({ default: 1 }),
      ),
      'page[size]': v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(250),
          ),
          '20',
        ),
        v.metadata({ default: 20 }),
      ),
      id: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      time_frame: v.optional(v.picklist(['1h', '3h', '24h', '3d', '7d', '30d']), '24h'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
