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
  EventSchema,
} from '../../components/schemas'
import { EventsModel } from './model'

export const events = new Elysia()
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
    Event: EventSchema,
  })
  .get('/events', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: EventsModel.list_eventsQuery,
    headers: EventsModel.list_eventsHeaders,
    response: {
      200: EventsModel.list_eventsResponse200,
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
      tags: ['events'],
      summary: 'List events',
      description: 'Retrieves list of events.\n',
      operationId: 'list_events',
      security: [{ BasicAuth: [] }],
    },
  })
  .get('/events/:event-id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EventsModel.retrieve_an_eventParams,
    headers: EventsModel.retrieve_an_eventHeaders,
    response: {
      200: EventsModel.retrieve_an_eventResponse200,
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
      tags: ['events'],
      summary: 'Retrieve an event',
      description:
        'Retrieves a specific event identified by a unique event identifier.  \n**Note:**\nOnly events that are less than 90 days old will be retrieved.\n',
      operationId: 'retrieve_an_event',
      security: [{ BasicAuth: [] }],
    },
  })
