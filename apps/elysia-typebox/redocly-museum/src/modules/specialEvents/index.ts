import { Elysia, t } from 'elysia'
import {
  DateSchema,
  EventDatesSchema,
  EventDescriptionSchema,
  EventIdSchema,
  EventLocationSchema,
  EventNameSchema,
  EventPriceSchema,
  SpecialEventSchema,
  SpecialEventCollectionSchema,
  SpecialEventFieldsSchema,
} from '../../components/schemas'
import { SpecialEventsModel } from './model'

export const specialEvents = new Elysia()
  .model({
    Date: DateSchema,
    EventDates: EventDatesSchema,
    EventDescription: EventDescriptionSchema,
    EventId: EventIdSchema,
    EventLocation: EventLocationSchema,
    EventName: EventNameSchema,
    EventPrice: EventPriceSchema,
    SpecialEvent: SpecialEventSchema,
    SpecialEventCollection: SpecialEventCollectionSchema,
    SpecialEventFields: SpecialEventFieldsSchema,
  })
  .get('/special-events', ({ query }) => { throw new Error('Not implemented') }, {
    query: SpecialEventsModel.listSpecialEventsQuery,
    response: { 200: 'SpecialEventCollection', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Events'],
      summary: 'List special events',
      description: 'Return a list of upcoming special events at the museum.',
      operationId: 'listSpecialEvents',
    },
  })
  .post('/special-events', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SpecialEvent',
    response: { 201: 'SpecialEvent', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Events'],
      summary: 'Create special events',
      description: 'Creates a new special event for the museum.',
      operationId: 'createSpecialEvent',
    },
  })
  .get('/special-events/:eventId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpecialEventsModel.getSpecialEventParams,
    response: { 200: 'SpecialEvent', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Events'],
      summary: 'Get special event',
      description: 'Get details about a special event.',
      operationId: 'getSpecialEvent',
    },
  })
  .delete('/special-events/:eventId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpecialEventsModel.deleteSpecialEventParams,
    response: { 204: t.Void(), 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Events'],
      summary: 'Delete special event',
      description:
        'Delete a special event from the collection. Allows museum to cancel planned events.',
      operationId: 'deleteSpecialEvent',
    },
  })
  .patch('/special-events/:eventId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SpecialEventsModel.updateSpecialEventParams,
    body: 'SpecialEventFields',
    response: { 200: 'SpecialEvent', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Events'],
      summary: 'Update special event',
      description: 'Update the details of a special event.',
      operationId: 'updateSpecialEvent',
    },
  })
