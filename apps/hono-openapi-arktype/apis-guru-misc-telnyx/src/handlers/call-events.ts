import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'filter[call_leg_id]?': 'string.uuid',
      'filter[call_session_id]?': 'string.uuid',
      'filter[status]?': "'delivered' | 'failed'",
      'filter[type]?': "'command' | 'webhook'",
      'filter[event_timestamp][gt]?': 'string',
      'filter[event_timestamp][gte]?': 'string',
      'filter[event_timestamp][lt]?': 'string',
      'filter[event_timestamp][lte]?': 'string',
      'filter[event_timestamp][eq]?': 'string',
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
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
