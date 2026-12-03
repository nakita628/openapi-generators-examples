import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import { GenericErrorResponseResponse, ListCallEventsResponseResponse } from '../components'

export const callEventsHandler = new Hono().get(
  '/call_events',
  describeRoute({
    description:
      'Filters call events by given filter parameters. Events are ordered by `event_timestamp`. If filter for `call_leg_id` or `call_session_id` is not present, it only filters events from the last 24 hours.\n\n**Note**: Only one `filter[event_timestamp]` can be passed.\n',
    operationId: 'listCallEvents',
    responses: { '200': ListCallEventsResponseResponse, default: GenericErrorResponseResponse },
    summary: 'List call events',
    tags: ['Debugging'],
  }),
  validator(
    'query',
    v.object({
      'filter[call_leg_id]': v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      'filter[call_session_id]': v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      'filter[status]': v.optional(
        v.pipe(v.picklist(['delivered', 'failed']), v.metadata({ examples: ['delivered'] })),
      ),
      'filter[type]': v.optional(
        v.pipe(v.picklist(['command', 'webhook']), v.metadata({ examples: ['webhook'] })),
      ),
      'filter[event_timestamp][gt]': v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['2019-03-29T11:10:00Z'] })),
      ),
      'filter[event_timestamp][gte]': v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['2019-03-29T11:10:00Z'] })),
      ),
      'filter[event_timestamp][lt]': v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['2019-03-29T11:10:00Z'] })),
      ),
      'filter[event_timestamp][lte]': v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['2019-03-29T11:10:00Z'] })),
      ),
      'filter[event_timestamp][eq]': v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['2019-03-29T11:10:00Z'] })),
      ),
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
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
