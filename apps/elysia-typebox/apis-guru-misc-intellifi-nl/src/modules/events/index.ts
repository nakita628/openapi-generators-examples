import { Elysia } from 'elysia'
import {
  EventSchema,
  EventTopicActionSchema,
  EventTopicArgumentSchema,
  EventTopicResourceTypeSchema,
  IdReadOnlySchema,
  ResponseEnvelopeSchema,
  TimeCreatedSchema,
  TimeEventSchema,
  TimeExpireSchema,
  UrlSchema,
} from '../../components/schemas'
import { EventsModel } from './model'

export const events = new Elysia()
  .model({
    Event: EventSchema,
    EventTopicAction: EventTopicActionSchema,
    EventTopicArgument: EventTopicArgumentSchema,
    EventTopicResourceType: EventTopicResourceTypeSchema,
    IdReadOnly: IdReadOnlySchema,
    ResponseEnvelope: ResponseEnvelopeSchema,
    TimeCreated: TimeCreatedSchema,
    TimeEvent: TimeEventSchema,
    TimeExpire: TimeExpireSchema,
    Url: UrlSchema,
  })
  .get('/events', ({ query }) => { throw new Error('Not implemented') }, {
    query: EventsModel.getEventsQuery,
    response: { 200: EventsModel.getEventsResponse200 },
    detail: { tags: ['events'], summary: 'Get all events', operationId: 'getEvents' },
  })
  .get('/events/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: EventsModel.getEventByIdParams,
    response: { 200: 'Event' },
    detail: { tags: ['events'], summary: 'Get event', operationId: 'getEventById' },
  })
