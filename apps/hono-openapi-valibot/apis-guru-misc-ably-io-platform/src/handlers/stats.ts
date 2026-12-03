import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ErrorResponse } from '../components'

export const statsHandler = new Hono().get(
  '/stats',
  describeRoute({
    description:
      'The Ably system can be queried to obtain usage statistics for a given application, and results are provided aggregated across all channels in use in the application in the specified period. Stats may be used to track usage against account quotas.',
    operationId: 'getStats',
    responses: {
      '2XX': {
        content: { 'application/json': { schema: resolver(v.object({})) } },
        description: 'OK',
      },
      default: ErrorResponse,
    },
    summary: 'Retrieve usage statistics for an application',
    tags: ['Stats'],
  }),
  validator(
    'query',
    v.object({
      format: v.optional(v.picklist(['json', 'jsonp', 'msgpack', 'html'])),
      start: v.optional(v.string()),
      limit: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          '100',
        ),
        v.metadata({ default: 100 }),
      ),
      end: v.optional(v.string(), 'now'),
      direction: v.optional(v.picklist(['forwards', 'backwards']), 'backwards'),
      unit: v.optional(v.picklist(['minute', 'hour', 'day', 'month']), 'minute'),
    }),
  ),
  validator('header', v.partial(v.object({ 'x-ably-version': v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
