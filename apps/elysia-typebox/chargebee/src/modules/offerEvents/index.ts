import { Elysia, t } from 'elysia'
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
} from '../../components/schemas'
import { OfferEventsModel } from './model'

export const offerEvents = new Elysia()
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
  })
  .post('/offer_events', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: OfferEventsModel.create_an_offer_eventHeaders,
    body: OfferEventsModel.create_an_offer_eventBody,
    response: {
      204: t.Void(),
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
      tags: ['offer_events'],
      summary: 'Create an offer event',
      description:
        'The Create Offer Event API records user interactions with an offer for tracking and analytics purposes.\n\nUse this API to log user-triggered engagement events such as:\n\n* `viewed` - when an offer is displayed to the user.\n* `dismissed` - when the user closes or ignores the offer. These events are essential for accurate offer performance reporting and funnel analysis. Make sure to send them as they happen.\n\n**Note:** System-driven events like accepted and fulfilled are captured automatically by the growth system through fulfillment workflows. You do not need to post these.\n',
      operationId: 'create_an_offer_event',
      security: [{ BasicAuth: [] }],
    },
  })
