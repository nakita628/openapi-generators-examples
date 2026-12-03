import { Elysia } from 'elysia'
import {
  _400Schema,
  _401Schema,
  _403Schema,
  _404Schema,
  _405Schema,
  _409Schema,
  _422Schema,
  _429Schema,
  _500Schema,
  _503Schema,
  UsageEventSchema,
} from '../../components/schemas'
import { UsageEventsModel } from './model'

export const usageEvents = new Elysia()
  .model({
    _400: _400Schema,
    _401: _401Schema,
    _403: _403Schema,
    _404: _404Schema,
    _405: _405Schema,
    _409: _409Schema,
    _422: _422Schema,
    _429: _429Schema,
    _500: _500Schema,
    _503: _503Schema,
    UsageEvent: UsageEventSchema,
  })
  .post('/usage_events', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UsageEventsModel.create_a_usage_eventHeaders,
    body: UsageEventsModel.create_a_usage_eventBody,
    response: {
      200: UsageEventsModel.create_a_usage_eventResponse200,
      400: '_400',
      401: '_401',
      403: '_403',
      404: '_404',
      405: '_405',
      409: '_409',
      422: '_422',
      429: '_429',
      500: '_500',
      503: '_503',
    },
    detail: {
      tags: ['usage_events'],
      summary: 'Ingest a usage event',
      description:
        'This endpoint ingests a usage event into Chargebee.  \n**See also**\n\n* [Limits for Usage-based Billing in Chargebee](https://www.chargebee.com/docs/billing/2.0/usage-based-billing/understanding-usages#usage-based-billing-limits)\n',
      operationId: 'create_a_usage_event',
      security: [{ BasicAuth: [] }],
    },
  })
