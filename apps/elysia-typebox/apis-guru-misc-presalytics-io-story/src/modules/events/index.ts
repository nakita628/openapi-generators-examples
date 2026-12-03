import { Elysia } from 'elysia'
import {
  BaseModelSchema,
  EventSchema,
  ManageEventSchema,
  ProblemDetailSchema,
} from '../../components/schemas'
import { EventsModel } from './model'

export const events = new Elysia()
  .model({
    BaseModel: BaseModelSchema,
    Event: EventSchema,
    ManageEvent: ManageEventSchema,
    ProblemDetail: ProblemDetailSchema,
  })
  .get('/:id/events', ({ params }) => { throw new Error('Not implemented') }, {
    params: EventsModel.story_id_events_getParams,
    response: { 200: EventsModel.story_id_events_getResponse200, 401: 'ProblemDetail' },
    detail: {
      tags: ['Events'],
      summary: 'Events: List Events',
      description: 'Get a list of Events available to users of this story',
      operationId: 'story_id_events_get',
    },
  })
  .post('/:id/events', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: EventsModel.story_id_events_postParams,
    body: 'ManageEvent',
    response: {
      200: EventsModel.story_id_events_postResponse200,
      400: 'ProblemDetail',
      401: 'ProblemDetail',
      404: 'ProblemDetail',
    },
    detail: {
      tags: ['Events'],
      summary: 'Events: Manage Events',
      description: "Add a message to the Story's conversation",
      operationId: 'story_id_events_post',
    },
  })
