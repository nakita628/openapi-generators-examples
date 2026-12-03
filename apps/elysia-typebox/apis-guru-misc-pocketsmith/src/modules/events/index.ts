import { Elysia, t } from 'elysia'
import { CategorySchema, ErrorSchema, EventSchema, ScenarioSchema } from '../../components/schemas'
import { EventsModel } from './model'

export const events = new Elysia()
  .model({
    Category: CategorySchema,
    Error: ErrorSchema,
    Event: EventSchema,
    Scenario: ScenarioSchema,
  })
  .get('/events/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: EventsModel.getEventsByIdParams,
    response: { 200: 'Event', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Events'],
      summary: 'Get event',
      description: 'Gets a particular event by its ID.',
      operationId: 'getEventsById',
    },
  })
  .put('/events/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: EventsModel.putEventsByIdParams,
    body: EventsModel.putEventsByIdBody,
    response: {
      200: 'Event',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      409: 'Error',
      422: 'Error',
    },
    detail: {
      tags: ['Events'],
      summary: 'Update event',
      description: 'Updates an event by its ID.',
      operationId: 'putEventsById',
    },
  })
  .delete('/events/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EventsModel.deleteEventsByIdParams,
    query: EventsModel.deleteEventsByIdQuery,
    response: { 204: t.Void(), 400: 'Error', 403: 'Error', 404: 'Error', 409: 'Error' },
    detail: {
      tags: ['Events'],
      summary: 'Delete event',
      description: 'Deletes an event by its ID.',
      operationId: 'deleteEventsById',
    },
  })
