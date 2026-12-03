import { Elysia } from 'elysia'
import { EventsModel } from './model'

export const events = new Elysia()
  .get('/events', () => { throw new Error('Not implemented') }, {
    response: {
      200: EventsModel.getEventsResponse200,
      400: EventsModel.getEventsResponse400,
      401: EventsModel.getEventsResponse401,
      403: EventsModel.getEventsResponse403,
      429: EventsModel.getEventsResponse429,
      500: EventsModel.getEventsResponse500,
    },
    detail: {
      tags: ['Events'],
      summary: 'Get events',
      description: 'Endpoint to list events.',
      operationId: 'getEvents',
    },
  })
  .post('/events', ({ body }) => { throw new Error('Not implemented') }, {
    body: EventsModel.trackJourneyEventBody,
    response: {
      201: EventsModel.trackJourneyEventResponse201,
      400: EventsModel.trackJourneyEventResponse400,
      401: EventsModel.trackJourneyEventResponse401,
      403: EventsModel.trackJourneyEventResponse403,
      429: EventsModel.trackJourneyEventResponse429,
      500: EventsModel.trackJourneyEventResponse500,
    },
    detail: {
      tags: ['Events'],
      summary: 'Track event',
      description:
        'Endpoint used to track an event for a user or an account.\n\nThis endpoint is moved to [Track](#operation/trackEvent).',
      operationId: 'trackJourneyEvent',
    },
  })
