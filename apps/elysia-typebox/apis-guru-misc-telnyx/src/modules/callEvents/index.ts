import { Elysia } from 'elysia'
import {
  CallEventSchema,
  ErrorSchema,
  ErrorsSchema,
  PaginationMetaSchema,
} from '../../components/schemas'
import { CallEventsModel } from './model'

export const callEvents = new Elysia()
  .model({
    CallEvent: CallEventSchema,
    Error: ErrorSchema,
    Errors: ErrorsSchema,
    PaginationMeta: PaginationMetaSchema,
  })
  .get('/call_events', ({ query }) => { throw new Error('Not implemented') }, {
    query: CallEventsModel.listCallEventsQuery,
    response: { 200: CallEventsModel.listCallEventsResponse200, default: 'Errors' },
    detail: {
      tags: ['Debugging'],
      summary: 'List call events',
      description:
        'Filters call events by given filter parameters. Events are ordered by `event_timestamp`. If filter for `call_leg_id` or `call_session_id` is not present, it only filters events from the last 24 hours.\n\n**Note**: Only one `filter[event_timestamp]` can be passed.\n',
      operationId: 'listCallEvents',
    },
  })
