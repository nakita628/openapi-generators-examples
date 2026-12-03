import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'page[number]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'page[size]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
      'id?': 'string.uuid',
      'time_frame?': "'1h' | '3h' | '24h' | '3d' | '7d' | '30d'",
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
