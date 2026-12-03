import { Elysia, t } from 'elysia'
import {
  ErrorResponseContentSchema,
  ErrorResponseContentBaseSchema,
  EventFilterSchema,
  EventParameterInfoSchema,
  EventParameterTypesSchema,
  EventSeveritiesSchema,
  EventSourceTypesSchema,
  EventStatusCodesSchema,
  OverviewEventSchema,
  OverviewEventPagedResultsPublicSchema,
  PagedResultsPublicContinuationTokenSchema,
} from '../../components/schemas'
import { EventsModel } from './model'

export const events = new Elysia()
  .model({
    ErrorResponseContent: ErrorResponseContentSchema,
    ErrorResponseContentBase: ErrorResponseContentBaseSchema,
    EventFilter: EventFilterSchema,
    EventParameterInfo: EventParameterInfoSchema,
    EventParameterTypes: EventParameterTypesSchema,
    EventSeverities: EventSeveritiesSchema,
    EventSourceTypes: EventSourceTypesSchema,
    EventStatusCodes: EventStatusCodesSchema,
    OverviewEvent: OverviewEventSchema,
    OverviewEventPagedResultsPublic: OverviewEventPagedResultsPublicSchema,
    PagedResultsPublicContinuationToken: PagedResultsPublicContinuationTokenSchema,
  })
  .post('/events/paged', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: EventsModel.postEventsPagedQuery,
    body: 'EventFilter',
    response: {
      200: 'OverviewEventPagedResultsPublic',
      204: t.Void(),
      400: 'ErrorResponseContent',
      404: 'ErrorResponseContent',
      500: 'ErrorResponseContent',
    },
    detail: {
      tags: ['Events'],
      summary: 'Get overview event paged.',
      description:
        'Get overview event paged. If there are more results, you also get a continuation token which you can add to the event filter.',
      operationId: 'postEventsPaged',
    },
  })
  .get('/events/:eventId/overview', ({ params }) => { throw new Error('Not implemented') }, {
    params: EventsModel.getEventsByEventIdOverviewParams,
    response: {
      200: 'OverviewEvent',
      400: 'ErrorResponseContent',
      404: 'ErrorResponseContent',
      500: 'ErrorResponseContent',
    },
    detail: {
      tags: ['Events'],
      summary: 'Get overview event',
      description: 'Get overview event by id.',
      operationId: 'getEventsByEventIdOverview',
    },
  })
  .get('/events/:eventId/parameters', ({ params }) => { throw new Error('Not implemented') }, {
    params: EventsModel.getEventsByEventIdParametersParams,
    response: {
      200: EventsModel.getEventsByEventIdParametersResponse200,
      400: 'ErrorResponseContent',
      404: 'ErrorResponseContent',
      500: 'ErrorResponseContent',
    },
    detail: {
      tags: ['Events'],
      summary: 'Get event parameters',
      description: 'Get parameters of an event by id.',
      operationId: 'getEventsByEventIdParameters',
    },
  })
